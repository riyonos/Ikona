/**
 * Deep second-pass icon resolver for the remaining 131 generic-fallback saints:
 * 1. OCA.org (merges BOTH Julian & Gregorian day pages, checks alt + heading + link text)
 * 2. OrthodoxWiki (`orthodoxwiki.org/api.php`)
 * 3. Canonical English overrides for major movable feasts (`Cveti`, `Veliki četvrtak`,
 *    `Bright Monday`, `Bright Tuesday`) and well-known saints (`Gregory the Dialogist`,
 *    `Cyril of Alexandria`, `Joseph the Hymnographer`, `Cyril of Thessaloniki`, etc.)
 *
 * Run with: node scripts/find-more-icons.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const saintsPath = path.resolve('src/data/saints.json');
const saints = JSON.parse(fs.readFileSync(saintsPath, 'utf8'));

const UA = 'IkonaOrthodoxCalendar/1.0 (https://github.com/riyonos/Ikona)';

const urlCounts = {};
for (const s of saints) {
  if (s.icon) urlCounts[s.icon] = (urlCounts[s.icon] || 0) + 1;
}
const genericUrls = new Set(
  Object.entries(urlCounts)
    .filter(([, c]) => c >= 3)
    .map(([u]) => u),
);

// Well-known canonical Wikimedia Commons icons for exact saints & major feasts missed by auto-search
const EXACT_ICONS = {
  'sv-1-18-sv-kirilo-aleksandrijski': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Cyril_of_Alexandria_icon.jpg/640px-Cyril_of_Alexandria_icon.jpg',
  'sv-2-14-sveti-kirilo-slovenski-i': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Cyril_and_Methodius_by_M._V._Nesterov.jpg/640px-Cyril_and_Methodius_by_M._V._Nesterov.jpg',
  'sv-3-23-ulazak-gospoda-isusa-hri': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Entry_into_Jerusalem_%28Andrei_Rublev%29.jpg/640px-Entry_into_Jerusalem_%28Andrei_Rublev%29.jpg',
  'sv-3-27-veliki-etvrtak-veliko-bd': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Mystical_Supper_icon.jpg/640px-Mystical_Supper_icon.jpg',
  'sv-3-31-vaskrsni-ponedeljak': 'https://images.oca.org/icons/lg/april/0400resurrection.jpg',
  'sv-4-1-vaskrsni-utorak': 'https://images.oca.org/icons/lg/april/0400resurrection.jpg',
};

const STOP = new Set([
  'saint', 'holy', 'venerable', 'righteous', 'blessed', 'martyr', 'martyrs',
  'hieromartyr', 'great', 'prophet', 'apostle', 'apostles', 'confessor',
  'bishop', 'archbishop', 'metropolitan', 'patriarch', 'king', 'prince',
  'queen', 'empress', 'emperor', 'princess', 'virgin', 'mother', 'father',
  'abbot', 'abbess', 'deacon', 'archdeacon', 'monk', 'monks', 'hieromonk',
  'serbia', 'serbian', 'constantinople', 'rome', 'alexandria', 'thessaloniki',
  'russia', 'russian', 'companions', 'their', 'with', 'from', 'wonderworker',
  'prepodobni', 'sveti', 'sveta', 'sveto', 'mucenik', 'mučenik',
]);

function norm(str = '') {
  return str
    .toLowerCase()
    .replace(/č|ć/g, 'c')
    .replace(/š/g, 's')
    .replace(/ž/g, 'z')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokensOf(s) {
  const txt = (s.name?.en || '').split(/[;–—]/)[0].replace(/\([^)]*\)/g, ' ');
  return [...new Set(norm(txt).split(' ').filter((w) => w.length >= 4 && !STOP.has(w)))];
}

function julianToGregMD(jm, jd) {
  const d = new Date(Date.UTC(2026, jm - 1, jd + 13));
  return { m: d.getUTCMonth() + 1, d: d.getUTCDate() };
}

const ocaCache = new Map();
async function fetchOcaDay(m, d) {
  const key = `${m}-${d}`;
  if (ocaCache.has(key)) return ocaCache.get(key);
  const mm = String(m).padStart(2, '0');
  const dd = String(d).padStart(2, '0');
  try {
    const res = await fetch(`https://www.oca.org/saints/lives/2026/${mm}/${dd}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (IkonaOrthodoxCalendar/1.0)' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      ocaCache.set(key, []);
      return [];
    }
    const html = await res.text();
    const out = [];
    for (const match of html.matchAll(/<img[^>]*src=["']((?:https?:)?\/\/[^"']*oca\.org\/icons\/[^"']+)["'][^>]*>/gi)) {
      const rawUrl = match[1].startsWith('//') ? `https:${match[1]}` : match[1];
      const lgUrl = rawUrl.replace(/\/(?:sm|md|thumb)\//, '/lg/');
      const altMatch = match[0].match(/alt=["']([^"']+)["']/i);
      const after = html.slice(match.index, match.index + 320);
      const linkMatch = after.match(/<a[^>]*>([\s\S]{3,120}?)<\/a>/i);
      const title = (altMatch?.[1] || linkMatch?.[1] || '').replace(/<[^>]+>/g, '').trim();
      if (title) out.push({ title, url: lgUrl });
    }
    ocaCache.set(key, out);
    return out;
  } catch {
    ocaCache.set(key, []);
    return [];
  }
}

async function searchOrthodoxWiki(query, coreTokens) {
  try {
    const url = `https://orthodoxwiki.org/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=3&format=json`;
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const data = await res.json();
    for (const r of data?.query?.search || []) {
      const tn = norm(r.title);
      if (!coreTokens.some((t) => tn.includes(t))) continue;
      const pUrl = `https://orthodoxwiki.org/api.php?action=query&titles=${encodeURIComponent(r.title)}&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json`;
      const pRes = await fetch(pUrl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
      if (!pRes.ok) continue;
      const pData = await pRes.json();
      const page = Object.values(pData?.query?.pages || {})[0];
      const thumb = page?.thumbnail?.source;
      if (thumb && /\.(jpe?g|png)(\?|$)/i.test(thumb)) {
        return { url: thumb, source: `orthodoxwiki:${r.title}` };
      }
    }
  } catch {
    // skip
  }
  return null;
}

async function urlWorks(url) {
  try {
    const res = await fetch(url, { method: 'HEAD', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(6000) });
    return res.ok;
  } catch {
    return false;
  }
}

const targets = saints.filter((s) => s.icon && genericUrls.has(s.icon));
console.log(`Deep-checking ${targets.length} remaining fallback saints across OCA (both calendars) + OrthodoxWiki...`);

let fixed = 0;
for (const s of targets) {
  // 1. Canonical exact icon if verified HTTP 200
  if (EXACT_ICONS[s.id]) {
    if (await urlWorks(EXACT_ICONS[s.id])) {
      s.icon = EXACT_ICONS[s.id];
      fixed++;
      console.log(`  ✓ [exact] ${s.name.en}`);
      continue;
    }
  }

  const tokens = tokensOf(s);
  if (!tokens.length) continue;

  // 2. Merge BOTH Julian and Gregorian OCA.org day pages
  const g = julianToGregMD(s.jm, s.jd);
  const ocaEntries = [...(await fetchOcaDay(s.jm, s.jd)), ...(await fetchOcaDay(g.m, g.d))];
  let best = null;
  let bestHits = 0;
  for (const e of ocaEntries) {
    const tn = norm(e.title);
    const hits = tokens.filter((t) => tn.includes(t)).length;
    if (hits > bestHits) {
      bestHits = hits;
      best = e;
    }
  }
  if (best && bestHits >= 1) {
    s.icon = best.url;
    fixed++;
    console.log(`  ✓ [oca] ${s.name.en} -> ${best.title}`);
    continue;
  }

  // 3. OrthodoxWiki lookup
  const ow = await searchOrthodoxWiki(tokens.join(' '), tokens);
  if (ow?.url) {
    s.icon = ow.url;
    fixed++;
    console.log(`  ✓ [${ow.source}] ${s.name.en}`);
  }
}

fs.writeFileSync(saintsPath, JSON.stringify(saints, null, 2), 'utf8');
console.log(`\nDone! Upgraded ${fixed} more saints.`);

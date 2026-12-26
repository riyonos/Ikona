/**
 * Checks OCA (Orthodox Church in America) `oca.org/saints/lives/2026/MM/DD`
 * for saints in `src/data/saints.json` that are still using a generic fallback
 * icon (3+ uses). Strictly verifies saint name token match before assigning!
 *
 * Run with: node scripts/find-oca-icons.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const saintsPath = path.resolve('src/data/saints.json');
const saints = JSON.parse(fs.readFileSync(saintsPath, 'utf8'));

const urlCounts = {};
for (const s of saints) {
  if (s.icon) urlCounts[s.icon] = (urlCounts[s.icon] || 0) + 1;
}
const genericUrls = new Set(
  Object.entries(urlCounts)
    .filter(([, c]) => c >= 3)
    .map(([u]) => u),
);

const STOP = new Set([
  'saint', 'holy', 'venerable', 'righteous', 'blessed', 'martyr', 'martyrs',
  'hieromartyr', 'great', 'prophet', 'apostle', 'apostles', 'confessor',
  'bishop', 'archbishop', 'metropolitan', 'patriarch', 'king', 'prince',
  'queen', 'empress', 'emperor', 'princess', 'virgin', 'mother', 'father',
  'abbot', 'abbess', 'deacon', 'archdeacon', 'monk', 'monks', 'hieromonk',
  'serbia', 'serbian', 'constantinople', 'rome', 'alexandria', 'thessaloniki',
  'russia', 'russian', 'companions', 'their', 'with', 'from', 'wonderworker',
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

// Convert Julian (jm, jd) to approximate Gregorian (month, day) for 2026 (+13 days)
function julianToGregMD(jm, jd) {
  const d = new Date(Date.UTC(2026, jm - 1, jd + 13));
  return { m: d.getUTCMonth() + 1, d: d.getUTCDate() };
}

const pageCache = new Map();
async function fetchOcaDay(jm, jd) {
  // OCA uses Revised Julian (= Gregorian date for fixed feasts!)
  const key = `${jm}-${jd}`;
  if (pageCache.has(key)) return pageCache.get(key);
  const mm = String(jm).padStart(2, '0');
  const dd = String(jd).padStart(2, '0');
  const url = `https://www.oca.org/saints/lives/2026/${mm}/${dd}`;
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (IkonaOrthodoxCalendar/1.0)' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      pageCache.set(key, []);
      return [];
    }
    const html = await res.text();
    const entries = [];
    for (const m of html.matchAll(/<img[^>]*src=["']((?:https?:)?\/\/[^"']*oca\.org\/icons\/[^"']+)["'][^>]*>/gi)) {
      const tag = m[0];
      const rawUrl = m[1].startsWith('//') ? `https:${m[1]}` : m[1];
      const lgUrl = rawUrl.replace(/\/(?:sm|md|thumb)\//, '/lg/');
      const altMatch = tag.match(/alt=["']([^"']+)["']/i);
      const after = html.slice(m.index, m.index + 320);
      const linkMatch = after.match(/<a[^>]*>([\s\S]{3,120}?)<\/a>/i);
      const title = (altMatch?.[1] || linkMatch?.[1] || '').replace(/<[^>]+>/g, '').trim();
      if (title) entries.push({ title, url: lgUrl });
    }
    pageCache.set(key, entries);
    return entries;
  } catch {
    pageCache.set(key, []);
    return [];
  }
}

const targets = saints.filter((s) => s.icon && genericUrls.has(s.icon));
console.log(`Checking OCA.org for ${targets.length} fallback saints...`);

let found = 0;
for (let i = 0; i < targets.length; i++) {
  const s = targets[i];
  const tokens = tokensOf(s);
  if (!tokens.length) continue;

  // Try both Julian date (OCA fixed calendar matches Julian date!) and +13 fallback
  const entries = await fetchOcaDay(s.jm, s.jd);
  const g = julianToGregMD(s.jm, s.jd);
  const all = entries.length ? entries : await fetchOcaDay(g.m, g.d);

  let best = null;
  let bestHits = 0;
  for (const e of all) {
    const tn = norm(e.title);
    const hits = tokens.filter((t) => tn.includes(t)).length;
    if (hits > bestHits) {
      bestHits = hits;
      best = e;
    }
  }

  if (best && bestHits >= 1) {
    s.icon = best.url;
    found++;
    console.log(`  ✓ [${s.jm}/${s.jd}] ${s.name.en} -> OCA: ${best.title}`);
  }
}

fs.writeFileSync(saintsPath, JSON.stringify(saints, null, 2), 'utf8');
console.log(`\nDone! Found ${found} additional authentic OCA icons.`);

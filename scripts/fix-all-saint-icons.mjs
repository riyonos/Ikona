/**
 * Multi-source verified Orthodox icon resolver for `src/data/saints.json`.
 *
 * Audits all 633 saints:
 * - Targets all saints currently reusing a generic fallback icon (3+ uses).
 * - Searches English Wikipedia, Serbian Wikipedia, Russian Wikipedia, and
 *   Wikimedia Commons File search using BOTH English and Serbian saint names.
 * - Filters out maps, buildings, photos, flags, coins, graves, wide landscapes,
 *   and non-matching filenames.
 * - Leaves all existing good unique icons untouched.
 *
 * Run with: node scripts/fix-all-saint-icons.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const saintsPath = path.resolve('src/data/saints.json');
const saints = JSON.parse(fs.readFileSync(saintsPath, 'utf8'));

const UA = 'IkonaOrthodoxCalendar/1.0 (https://github.com/riyonos/Ikona)';

// Identify generic fallback icons used by 3+ saints
const urlCounts = {};
for (const s of saints) {
  if (s.icon) urlCounts[s.icon] = (urlCounts[s.icon] || 0) + 1;
}
const genericUrls = new Set(
  Object.entries(urlCounts)
    .filter(([, c]) => c >= 3)
    .map(([u]) => u),
);

const STOP_WORDS = new Set([
  'saint', 'holy', 'venerable', 'righteous', 'blessed', 'martyr', 'martyrs',
  'hieromartyr', 'great', 'prophet', 'apostle', 'apostles', 'confessor',
  'bishop', 'archbishop', 'metropolitan', 'patriarch', 'king', 'prince',
  'queen', 'empress', 'emperor', 'princess', 'virgin', 'mother', 'father',
  'abbot', 'abbess', 'deacon', 'archdeacon', 'monk', 'monks', 'hieromonk',
  'unmercenary', 'stylite', 'ascetic', 'wonderworker', 'equal', 'companions',
  'their', 'with', 'from', 'that', 'this', 'feast', 'serbia', 'serbian',
  'constantinople', 'rome', 'alexandria', 'antioch', 'jerusalem', 'thessaloniki',
  'russia', 'russian', 'greek', 'byzantine', 'orth', 'orthodox', 'icon',
  'translation', 'relics', 'dormition', 'synaxis', 'apodosis', 'forefeast',
  'sveti', 'sveta', 'sveto', 'prepodobni', 'prepodobna', 'mucenik', 'mučenik',
  'velikomucenik', 'velikomučenik', 'svestenomucenik', 'sveštenomučenik',
  'prorok', 'apostol', 'blazeni', 'blaženi', 'blazena', 'blažena', 'car',
  'carica', 'kralj', 'knez', 'despot', 'episkop', 'mitropolit', 'patrijarh',
  'света', 'свети', 'свето', 'преподобни', 'преподобна', 'мученик', 'мученица',
  'великомученик', 'свештеномученик', 'пророк', 'апостол', 'блажени', 'блажена',
  'епископ', 'митрополит', 'патријарх', 'цар', 'царица', 'краљ', 'кнез',
]);

const SKIP_FILE_RE = /(map|flag|coat_of_arms|coin|stamp|grave|tomb|cemetery|church|cathedral|monastery|abbey|chapel|building|exterior|interior|street|sign|logo|diagram|chart|plaque|memorial|monument|statue_base|book_cover|manuscript_text|calendar|menaion_icon.*(january|february|march|april|may|june|july|august|september|october|november|december))/i;
const GOOD_EXT_RE = /\.(jpe?g|png)(\?|$)/i;

function norm(str = '') {
  return str
    .toLowerCase()
    .replace(/č|ć/g, 'c')
    .replace(/š/g, 's')
    .replace(/ž/g, 'z')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9а-яёђјљњћџ\s]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getCoreTokens(saint) {
  const enClean = (saint.name?.en || '')
    .split(/[;–—]/)[0]
    .replace(/\([^)]*\)/g, ' ');
  const srClean = (saint.name?.sr || '')
    .split(/[;–—]/)[0]
    .replace(/\([^)]*\)/g, ' ');
  const raw = [...norm(enClean).split(' '), ...norm(srClean).split(' ')];
  return [...new Set(raw.filter((w) => w.length >= 4 && !STOP_WORDS.has(w)))];
}

function buildSearchName(saint) {
  return (saint.name?.en || '')
    .split(/[;–—]/)[0]
    .replace(/\([^)]*\)/g, '')
    .replace(/^(Holy\s+|Saint\s+|Venerable\s+|Righteous\s+|Blessed\s+|Equal-to-the-Apostles\s+)+/i, '')
    .replace(/^(Great-Martyr|Hieromartyr|Protomartyr|Martyrs?|Prophet|Apostles?|Virgin-Martyr|Confessor|Deacon|Archdeacon|Abbot|Abbess|Hieromonk|Empress|Emperor|King|Queen|Prince|Princess|Despot|Metropolitan|Archbishop|Patriarch|Bishop)\s+/i, '')
    .trim();
}

async function fetchJson(url) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function searchWikiSummary(lang, query, coreTokens) {
  const searchUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=3&format=json`;
  const data = await fetchJson(searchUrl);
  const results = data?.query?.search || [];
  for (const r of results) {
    const titleNorm = norm(r.title);
    if (!coreTokens.some((tok) => titleNorm.includes(tok))) continue;
    const sumUrl = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(r.title)}`;
    const sum = await fetchJson(sumUrl);
    const thumb = sum?.thumbnail?.source || sum?.originalimage?.source;
    if (!thumb || !GOOD_EXT_RE.test(thumb)) continue;
    if (SKIP_FILE_RE.test(decodeURIComponent(thumb))) continue;
    const w = sum?.thumbnail?.width || sum?.originalimage?.width || 0;
    const h = sum?.thumbnail?.height || sum?.originalimage?.height || 0;
    if (w && h && h < w * 0.62) continue;
    if (genericUrls.has(thumb)) continue;
    // Upgrade thumbnail size cleanly if Wikimedia
    const cleanUrl = thumb.replace(/\/\d+px-/, '/640px-');
    return { url: cleanUrl, source: `${lang}.wikipedia:${r.title}` };
  }
  return null;
}

async function searchCommonsFiles(query, coreTokens) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query)}&gsrlimit=6&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=640&format=json`;
  const data = await fetchJson(url);
  const pages = Object.values(data?.query?.pages || {});
  let best = null;
  let bestScore = 0;

  for (const page of pages) {
    const info = page?.imageinfo?.[0];
    if (!info) continue;
    const mime = info.mime || '';
    if (!['image/jpeg', 'image/png'].includes(mime)) continue;
    const title = page.title || '';
    const tNorm = norm(title);
    if (SKIP_FILE_RE.test(title)) continue;
    const hits = coreTokens.filter((tok) => tNorm.includes(tok)).length;
    if (hits === 0) continue;
    const w = info.width || 0;
    const h = info.height || 0;
    if (w < 200 || h < 200) continue;
    if (h < w * 0.65) continue;
    const thumbUrl = info.thumburl || info.url;
    if (!thumbUrl || genericUrls.has(thumbUrl)) continue;

    let score = hits * 3;
    if (/icon|fresco|икон|фреск|menologion/i.test(title)) score += 3;
    if (h >= w) score += 2;
    if (/photo|modern|painting/i.test(title)) score -= 1;

    if (score > bestScore) {
      bestScore = score;
      best = { url: thumbUrl, source: `commons:${title}` };
    }
  }
  return best;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

// Keep known-accurate canonical saint icons from being treated as fallback
const KEEP_ON_OWN = new Map([
  ['sv-simeon-mirotocivi', 'Simeon_Nemanja_Decani_detalj1.jpg'],
  ['sv-sava', 'Saint_Sava'],
]);

const targets = saints.filter((s) => {
  if (!s.icon) return true;
  if (!genericUrls.has(s.icon)) return false;
  const keepSub = KEEP_ON_OWN.get(s.id);
  if (keepSub && s.icon.includes(keepSub)) return false;
  return true;
});

console.log(`Total saints: ${saints.length} | Generic-fallback targets to upgrade: ${targets.length}`);

let fixed = 0;
let kept = 0;

for (let i = 0; i < targets.length; i++) {
  const s = targets[i];
  const coreTokens = getCoreTokens(s);
  const shortName = buildSearchName(s);
  if (!shortName || coreTokens.length === 0) {
    kept++;
    continue;
  }

  let match =
    (await searchCommonsFiles(`${shortName} Orthodox icon`, coreTokens)) ||
    (await searchCommonsFiles(`${shortName} icon fresco`, coreTokens)) ||
    (await searchWikiSummary('en', `${shortName} saint`, coreTokens)) ||
    (await searchWikiSummary('sr', s.name.sr.split(/[;–—]/)[0], coreTokens)) ||
    (await searchWikiSummary('ru', `${shortName} святой`, coreTokens));

  if (match?.url) {
    s.icon = match.url;
    fixed++;
    console.log(`  [${i + 1}/${targets.length}] ✓ ${s.name.en} -> ${match.source}`);
  } else {
    kept++;
  }

  if ((i + 1) % 25 === 0) {
    fs.writeFileSync(saintsPath, JSON.stringify(saints, null, 2), 'utf8');
    console.log(`  ...saved checkpoint (${fixed} upgraded so far)`);
  }
  await sleep(120); // Polite pacing for Wikimedia API
}

fs.writeFileSync(saintsPath, JSON.stringify(saints, null, 2), 'utf8');
console.log(`\nDONE! Upgraded ${fixed} / ${targets.length} generic-fallback saint icons (${kept} kept fallback).`);

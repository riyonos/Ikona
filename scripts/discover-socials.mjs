/**
 * Deeply crawls every parish's official website (homepage + up to 4 key subpages)
 * to discover verified Facebook, Instagram, Google Calendar/.ics, and /events links.
 * Also checks JSON-LD `sameAs` and escaped URLs inside Wix/Squarespace/WP scripts.
 *
 * Run with: node scripts/discover-socials.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const parishesPath = path.resolve('src/data/parishes.json');
const parishes = JSON.parse(fs.readFileSync(parishesPath, 'utf8'));

function decodeHtml(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/\\u002F/gi, '/')
    .replace(/\\\//g, '/')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .trim();
}

const JUNK_FB = /(sharer|share\.php|dialog|plugins|tr\?|wix|squarespace|wordpress|elementor|godaddy|weebly|shopify|cloudflare|privacy|policies|help|legal|serborth\.org|istocnik)/i;
const JUNK_IG = /(wix|squarespace|wordpress|elementor|godaddy|weebly|shopify|\/p\/|\/reel\/|\/tv\/|\/stories\/|\/explore\/|\/accounts\/|\/developer\/|\/legal\/)/i;

const GENERIC_HANDLES = new Set([
  'home', 'pages', 'groups', 'events', 'profile.php', 'people', 'share',
  'sharer', 'watch', 'reel', 'reels', 'photo', 'photos', 'login', 'privacy',
  'policies', 'help', 'settings', 'about', 'wix', 'squarespace', 'wordpress',
  'facebook', 'instagram', 'meta', 'google', 'youtube', 'twitter', 'tiktok',
  'orthodox', 'serborth', 'spc', 'spcp', 'serbianorthodoxchurch',
]);

function normalizeFb(raw) {
  let u = decodeHtml(raw).replace(/[)"'<>\\,;]+$/g, '');
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  try {
    const parsed = new URL(u);
    if (!/(^|\.)(facebook|fb)\.com$/i.test(parsed.hostname)) return null;
    if (JUNK_FB.test(u)) return null;
    const p = parsed.pathname.replace(/\/+$/, '');
    if (!p || p === '') return null;
    if (p.toLowerCase() === '/profile.php') {
      const id = parsed.searchParams.get('id');
      if (!id) return null;
      return `https://www.facebook.com/profile.php?id=${id}`;
    }
    const segs = p.split('/').filter(Boolean);
    const first = segs[0].toLowerCase();
    if (first === 'pages' || first === 'groups' || first === 'people') {
      if (segs.length < 2) return null;
      return `https://www.facebook.com${p}`;
    }
    if (GENERIC_HANDLES.has(first)) return null;
    if (first.length < 3) return null;
    // Strip tracking query params
    return `https://www.facebook.com/${segs[0]}`;
  } catch {
    return null;
  }
}

function normalizeIg(raw) {
  let u = decodeHtml(raw).replace(/[)"'<>\\,;]+$/g, '');
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  try {
    const parsed = new URL(u);
    if (!/(^|\.)instagram\.com$/i.test(parsed.hostname)) return null;
    if (JUNK_IG.test(u)) return null;
    const segs = parsed.pathname.split('/').filter(Boolean);
    if (segs.length === 0) return null;
    const handle = segs[0].toLowerCase();
    if (GENERIC_HANDLES.has(handle) || handle.length < 3) return null;
    if (!/^[a-z0-9._]+$/i.test(segs[0])) return null;
    return `https://www.instagram.com/${segs[0]}/`;
  } catch {
    return null;
  }
}

function extractFromHtml(html, baseUrl) {
  const norm = decodeHtml(html);
  const fbs = [];
  const igs = [];
  let calendarUrl = null;
  let eventsUrl = null;

  for (const m of norm.matchAll(/https?:\/\/(?:www\.|m\.|en-gb\.)?(?:facebook|fb)\.com\/[A-Za-z0-9._\-/%?=&]+/gi)) {
    const c = normalizeFb(m[0]);
    if (c) fbs.push(c);
  }
  for (const m of norm.matchAll(/https?:\/\/(?:www\.)?instagram\.com\/[A-Za-z0-9._\-/]+/gi)) {
    const c = normalizeIg(m[0]);
    if (c) igs.push(c);
  }

  const gcalMatch = norm.match(/calendar\.google\.com\/calendar\/(?:u\/\d+\/)?(?:embed|ical)[^"'\s<>\\]*/i);
  const icsMatch = norm.match(/https?:\/\/[^"'\s<>\\]+\.ics(?:\?[^"'\s<>\\]*)?/i);
  if (gcalMatch) {
    calendarUrl = gcalMatch[0].startsWith('http') ? gcalMatch[0] : `https://${gcalMatch[0]}`;
  } else if (icsMatch && !icsMatch[0].includes('example.com')) {
    calendarUrl = icsMatch[0];
  }

  const evMatch = norm.match(/href=["']((?:https?:\/\/[^"']*)?\/(?:events|calendar|upcoming-events|parish-calendar)\/?)["']/i);
  if (evMatch) {
    try {
      eventsUrl = evMatch[1].startsWith('http') ? evMatch[1] : new URL(evMatch[1], baseUrl).toString();
    } catch {
      // ignore
    }
  }

  return { fbs, igs, calendarUrl, eventsUrl };
}

function findSubpages(html, baseUrl) {
  const links = new Set();
  let baseHost = '';
  try {
    baseHost = new URL(baseUrl).hostname.replace(/^www\./, '');
  } catch {
    return [];
  }
  const kw = /\/(contact|about|connect|follow|social|links|events|calendar|news|bulletin|parish-life|community)/i;
  for (const m of html.matchAll(/href=["']([^"'#]+)["']/gi)) {
    const raw = decodeHtml(m[1]);
    if (/^(mailto:|tel:|javascript:)/i.test(raw)) continue;
    try {
      const resolved = new URL(raw, baseUrl);
      if (resolved.hostname.replace(/^www\./, '') !== baseHost) continue;
      if (/\.(pdf|jpg|jpeg|png|gif|webp|svg|zip|mp3|mp4|doc|docx)$/i.test(resolved.pathname)) continue;
      if (kw.test(resolved.pathname)) {
        links.add(resolved.toString());
      }
    } catch {
      // ignore
    }
  }
  return [...links].slice(0, 4);
}

async function fetchHtml(url) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('html') && !ct.includes('xml') && !ct.includes('text')) return null;
    return await res.text();
  } catch {
    return null;
  }
}

// Prefer social URLs that match parish city or name tokens
function pickBest(urls, parish) {
  if (!urls.length) return undefined;
  const unique = [...new Set(urls)];
  if (unique.length === 1) return unique[0];
  const tokens = `${parish.name.en} ${parish.city} ${parish.region}`
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !['the', 'and', 'saint', 'church', 'serbian', 'orthodox', 'parish', 'cathedral', 'monastery', 'mission'].includes(t));
  let best = unique[0];
  let bestScore = -1;
  for (const u of unique) {
    const lu = u.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (lu.includes(tok)) score += 2;
    }
    if (lu.includes('st')) score += 0.5;
    if (score > bestScore) {
      bestScore = score;
      best = u;
    }
  }
  return best;
}

const beforeFb = parishes.filter((p) => p.facebook).length;
const beforeIg = parishes.filter((p) => p.instagram).length;
const beforeCal = parishes.filter((p) => p.calendarUrl).length;
const beforeEv = parishes.filter((p) => p.eventsUrl).length;

let addedFb = 0;
let addedIg = 0;
let addedCal = 0;
let addedEv = 0;

async function processParish(parish) {
  if (!parish.website || !/^https?:\/\//i.test(parish.website)) return;
  if (parish.facebook && parish.instagram && parish.calendarUrl && parish.eventsUrl) return;

  const homeHtml = await fetchHtml(parish.website);
  if (!homeHtml) return;

  const allFbs = [];
  const allIgs = [];
  let cal = parish.calendarUrl;
  let ev = parish.eventsUrl;

  const hData = extractFromHtml(homeHtml, parish.website);
  allFbs.push(...hData.fbs);
  allIgs.push(...hData.igs);
  if (!cal && hData.calendarUrl) cal = hData.calendarUrl;
  if (!ev && hData.eventsUrl) ev = hData.eventsUrl;

  // Always check key subpages if still missing FB or IG or calendar
  if ((!parish.facebook && allFbs.length === 0) || (!parish.instagram && allIgs.length === 0) || !cal) {
    const subpages = findSubpages(homeHtml, parish.website);
    for (const sub of subpages) {
      const sHtml = await fetchHtml(sub);
      if (!sHtml) continue;
      const sData = extractFromHtml(sHtml, sub);
      allFbs.push(...sData.fbs);
      allIgs.push(...sData.igs);
      if (!cal && sData.calendarUrl) cal = sData.calendarUrl;
      if (!ev && sData.eventsUrl) ev = sData.eventsUrl;
    }
  }

  if (!parish.facebook && allFbs.length > 0) {
    const chosen = pickBest(allFbs, parish);
    if (chosen) {
      parish.facebook = chosen;
      addedFb++;
      console.log(`  +FB [${parish.city}, ${parish.region}] ${parish.name.en} -> ${chosen}`);
    }
  }
  if (!parish.instagram && allIgs.length > 0) {
    const chosen = pickBest(allIgs, parish);
    if (chosen) {
      parish.instagram = chosen;
      addedIg++;
      console.log(`  +IG [${parish.city}, ${parish.region}] ${parish.name.en} -> ${chosen}`);
    }
  }
  if (!parish.calendarUrl && cal) {
    parish.calendarUrl = cal;
    addedCal++;
    console.log(`  +CAL [${parish.city}, ${parish.region}] ${parish.name.en} -> ${cal}`);
  }
  if (!parish.eventsUrl && ev) {
    parish.eventsUrl = ev;
    addedEv++;
  }
}

console.log(`Before: FB=${beforeFb}, IG=${beforeIg}, CAL=${beforeCal}, EV=${beforeEv}`);
const CONCURRENCY = 8;
const withWeb = parishes.filter((p) => p.website);
for (let i = 0; i < withWeb.length; i += CONCURRENCY) {
  await Promise.all(withWeb.slice(i, i + CONCURRENCY).map(processParish));
}

fs.writeFileSync(parishesPath, JSON.stringify(parishes, null, 2), 'utf8');
console.log(`\nDone!`);
console.log(`After: FB=${parishes.filter((p) => p.facebook).length} (+${addedFb}), IG=${parishes.filter((p) => p.instagram).length} (+${addedIg}), CAL=${parishes.filter((p) => p.calendarUrl).length} (+${addedCal}), EV=${parishes.filter((p) => p.eventsUrl).length} (+${addedEv})`);

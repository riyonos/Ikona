/**
 * Enriches `src/data/parishes.json`:
 * 1. Includes the 10 serborth.org rows missing embedded Directions coords (geocoded via Nominatim)
 * 2. Crawls each parish's OWN official website to extract verified:
 *    - Facebook page link
 *    - Instagram page link
 *    - Embedded Google Calendar / .ics feed / events page URL
 *
 * Run with: node scripts/enrich-parishes.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const parishesPath = path.resolve('src/data/parishes.json');
const existing = JSON.parse(fs.readFileSync(parishesPath, 'utf8'));
const existingById = new Map(existing.map((p) => [p.id, p]));

function decodeHtml(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function titleCase(str) {
  return str
    .toLowerCase()
    .replace(/\b([a-z])/g, (c) => c.toUpperCase())
    .replace(/\bOf\b/g, 'of')
    .replace(/\bThe\b/g, 'the')
    .replace(/\bAnd\b/g, 'and')
    .replace(/\bSt\./g, 'St.');
}

function mapDiocese(raw = '') {
  const s = raw.toLowerCase();
  if (s.includes('canada')) return 'canada';
  if (s.includes('west')) return 'west';
  if (s.includes('midwest') || s.includes('gracanica') || s.includes('gračanica')) return 'midwest';
  return 'east';
}

async function geocodeAddress(query) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'IkonaOrthodoxCalendar/1.0 (https://expo.dev/accounts/sdebelnogich-dev/projects/Ikona)' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data) || !data[0]) return null;
    return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
  } catch {
    return null;
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

// 1. Check all 138 serborth.org rows and geocode any missing ones
console.log('Step 1: Fetching serborth.org for missing rows...');
const serbHtml = await fetch('https://www.serborth.org/parishes.html', {
  headers: { 'User-Agent': 'Mozilla/5.0 (IkonaParishDirectory/1.0)' },
}).then((r) => r.text());

const rows = [...serbHtml.matchAll(/<tr class="sm-pd-item"([^>]*)>([\s\S]*?)<\/tr>/gi)];
let addedMissing = 0;

for (const [, attrs, inner] of rows) {
  const idMatch = inner.match(/type=details(?:&amp;|&)id=(\d+)/i);
  const id = idMatch ? `serborth-${idMatch[1]}` : null;
  if (!id || existingById.has(id)) continue;

  const nameMatch = inner.match(/class="sm-pd-name"[^>]*>([\s\S]*?)<\/a>/i);
  const placeMatch = inner.match(/class="sm-pd-c-place"[^>]*>([\s\S]*?)<\/td>/i);
  const dioceseMatch = attrs.match(/data-diocese="([^"]*)"/i);
  const statePlaceMatch = attrs.match(/data-place="([^"]*)"/i);
  const webMatch = inner.match(/href="(https?:\/\/(?!www\.google\.com\/maps)[^"]+)"/i);
  if (!nameMatch) continue;

  const address = placeMatch ? decodeHtml(placeMatch[1].replace(/<[^>]+>/g, '')) : '';
  const placeParts = decodeHtml(statePlaceMatch?.[1] || '').split(' ');
  const region = (placeParts[0] || '').toUpperCase();
  const city = titleCase(placeParts.slice(1).join(' ')) || '';
  const cleanName = titleCase(decodeHtml(nameMatch[1].replace(/<[^>]+>/g, '')));
  const diocese = mapDiocese(decodeHtml(dioceseMatch?.[1] || ''));

  const q = address && !address.toLowerCase().includes('p.o.')
    ? address
    : [city, region, 'USA'].filter(Boolean).join(', ');
  if (!q) continue;

  await sleep(1100); // Respect Nominatim 1 req/sec policy
  const coords = await geocodeAddress(q);
  if (!coords) {
    console.log(`  - Could not geocode: ${cleanName} (${q})`);
    continue;
  }

  const parish = {
    id,
    name: { sr: cleanName, en: cleanName },
    diocese,
    city,
    region,
    country: diocese === 'canada' ? 'CA' : 'US',
    address,
    lat: coords.lat,
    lng: coords.lng,
    website: webMatch ? decodeHtml(webMatch[1]) : undefined,
  };
  existing.push(parish);
  existingById.set(id, parish);
  addedMissing++;
  console.log(`  + Added: ${cleanName} (${city}, ${region})`);
}
console.log(`Added ${addedMissing} previously missing serborth.org parishes (total: ${existing.length})`);

// 2. Crawl each parish's OWN official website for Facebook, Instagram, and event/calendar links
console.log('\nStep 2: Scanning official parish websites for socials & event calendars...');
let fbCount = 0;
let igCount = 0;
let calCount = 0;
let evCount = 0;

function pickSocial(html, domainRegex, excludeRegex) {
  const matches = [...html.matchAll(/href=["'](https?:\/\/[^"']+)["']/gi)].map((m) => decodeHtml(m[1]));
  for (const url of matches) {
    if (domainRegex.test(url) && !excludeRegex.test(url)) return url;
  }
  return undefined;
}

async function scanWebsite(parish) {
  if (!parish.website || !parish.website.startsWith('http')) return;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(parish.website, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (IkonaParishDirectory/1.0)' },
    });
    clearTimeout(timer);
    if (!res.ok) return;
    const html = await res.text();

    const fb = pickSocial(
      html,
      /^https?:\/\/(?:www\.|m\.)?(?:facebook|fb)\.com\/[A-Za-z0-9._\-/?=&]+/i,
      /\/(sharer|share|dialog|plugins|tr\?)/i,
    );
    const ig = pickSocial(
      html,
      /^https?:\/\/(?:www\.)?instagram\.com\/[A-Za-z0-9._-]+\/?/i,
      /\/(p|reel|explore|accounts)\//i,
    );

    if (fb && !parish.facebook) {
      parish.facebook = fb;
      fbCount++;
    }
    if (ig && !parish.instagram) {
      parish.instagram = ig;
      igCount++;
    }

    // Detect Google Calendar embeds or .ics feeds
    const gcalMatch = html.match(/calendar\.google\.com\/calendar\/(?:u\/\d+\/)?(?:embed|ical)[^"'\s<>]*/i);
    const icsMatch = html.match(/https?:\/\/[^"'\s<>]+\.ics(?:\?[^"'\s<>]*)?/i);
    if (gcalMatch) {
      parish.calendarUrl = gcalMatch[0].startsWith('http') ? decodeHtml(gcalMatch[0]) : `https://${decodeHtml(gcalMatch[0])}`;
      calCount++;
    } else if (icsMatch) {
      parish.calendarUrl = decodeHtml(icsMatch[0]);
      calCount++;
    }

    // Detect /events or /calendar page links on the same domain
    const evMatch = html.match(/href=["']((?:https?:\/\/[^"']*)?\/(?:events|calendar|upcoming-events|parish-calendar)\/?)["']/i);
    if (evMatch) {
      const rawUrl = evMatch[1];
      parish.eventsUrl = rawUrl.startsWith('http')
        ? rawUrl
        : new URL(rawUrl, parish.website).toString();
      evCount++;
    }
  } catch {
    // unreachable site
  }
}

const CONCURRENCY = 10;
for (let i = 0; i < existing.length; i += CONCURRENCY) {
  await Promise.all(existing.slice(i, i + CONCURRENCY).map(scanWebsite));
}

fs.writeFileSync(parishesPath, JSON.stringify(existing, null, 2), 'utf8');
console.log(`\nDone!`);
console.log(`  Total parishes: ${existing.length}`);
console.log(`  Verified Facebook links added: ${fbCount}`);
console.log(`  Verified Instagram links added: ${igCount}`);
console.log(`  Google Calendar / .ics feeds detected: ${calCount}`);
console.log(`  /events or /calendar pages detected: ${evCount}`);

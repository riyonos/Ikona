/**
 * Crawls the official Serbian Orthodox Church in North America directory
 * (https://www.serborth.org/parishes.html) to build `src/data/parishes.json`
 * with real parish names, dioceses, addresses, coordinates, phones, emails, and websites.
 *
 * Run with: node scripts/sync-parishes.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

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

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 64);
}

async function fetchSerborthParishes() {
  const res = await fetch('https://www.serborth.org/parishes.html', {
    headers: { 'User-Agent': 'Mozilla/5.0 (IkonaParishDirectory/1.0)' },
  });
  const html = await res.text();
  const rows = [...html.matchAll(/<tr class="sm-pd-item"([^>]*)>([\s\S]*?)<\/tr>/gi)];

  const parishes = [];
  for (const [, attrs, inner] of rows) {
    const idMatch = inner.match(/type=details(?:&amp;|&)id=(\d+)/i);
    const nameMatch = inner.match(/class="sm-pd-name"[^>]*>([\s\S]*?)<\/a>/i);
    const placeMatch = inner.match(/class="sm-pd-c-place"[^>]*>([\s\S]*?)<\/td>/i);
    const dioceseMatch = attrs.match(/data-diocese="([^"]*)"/i);
    const statePlaceMatch = attrs.match(/data-place="([^"]*)"/i);
    const coordMatch = inner.match(/destination=([-]?[0-9.]+)(?:%2C|,)([-]?[0-9.]+)/i);
    const webMatch = inner.match(/href="(https?:\/\/(?!www\.google\.com\/maps)[^"]+)"/i);
    const fbMatch = inner.match(/href="(https?:\/\/(?:www\.)?(?:facebook|fb)\.com\/[^"]+)"/i);
    const igMatch = inner.match(/href="(https?:\/\/(?:www\.)?instagram\.com\/[^"]+)"/i);

    if (!nameMatch || !coordMatch) continue;

    const rawName = decodeHtml(nameMatch[1].replace(/<[^>]+>/g, ''));
    const address = placeMatch ? decodeHtml(placeMatch[1].replace(/<[^>]+>/g, '')) : '';
    const diocese = mapDiocese(decodeHtml(dioceseMatch?.[1] || ''));
    const lat = parseFloat(coordMatch[1]);
    const lng = parseFloat(coordMatch[2]);
    if (Number.isNaN(lat) || Number.isNaN(lng)) continue;

    const placeParts = decodeHtml(statePlaceMatch?.[1] || '').split(' ');
    const region = (placeParts[0] || '').toUpperCase();
    const city = titleCase(placeParts.slice(1).join(' ')) || '';
    const country = diocese === 'canada' || ['ON', 'BC', 'AB', 'QC', 'MB', 'SK', 'NS', 'NB'].includes(region)
      ? 'CA'
      : 'US';

    const cleanName = titleCase(rawName);
    parishes.push({
      id: idMatch ? `serborth-${idMatch[1]}` : slugify(`${cleanName}-${city}`),
      name: { sr: cleanName, en: cleanName },
      diocese,
      city,
      region,
      country,
      address,
      lat,
      lng,
      website: webMatch ? decodeHtml(webMatch[1]) : undefined,
      facebook: fbMatch ? decodeHtml(fbMatch[1]) : undefined,
      instagram: igMatch ? decodeHtml(igMatch[1]) : undefined,
    });
  }

  return parishes;
}

const parishes = await fetchSerborthParishes();
console.log(`Parsed ${parishes.length} real parishes with GPS coordinates from serborth.org!`);

const outPath = path.resolve('src/data/parishes.json');
fs.writeFileSync(outPath, JSON.stringify(parishes, null, 2), 'utf8');
console.log(`Wrote ${outPath}`);

const byDiocese = parishes.reduce((acc, p) => {
  acc[p.diocese] = (acc[p.diocese] || 0) + 1;
  return acc;
}, {});
console.log('By diocese:', byDiocese);

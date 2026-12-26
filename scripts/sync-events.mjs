/**
 * Scans public parish websites from `src/data/parishes.json` for real upcoming events
 * via The Events Calendar REST API (`/wp-json/tribe/events/v1/events`) and RSS/iCal feeds.
 * Outputs `src/data/parishEvents.json`.
 */
import fs from 'node:fs';
import path from 'node:path';

const parishes = JSON.parse(fs.readFileSync(path.resolve('src/data/parishes.json'), 'utf8'));
const withWeb = parishes.filter((p) => p.website && p.website.startsWith('http'));
console.log(`Checking ${withWeb.length} parish websites for public event APIs...`);

const events = [];
const CONCURRENCY = 12;

function decodeHtml(str = '') {
  return str
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function checkParish(parish) {
  const base = parish.website.replace(/\/+$/, '');
  const nowIso = new Date().toISOString().slice(0, 10);
  try {
    const url = `${base}/wp-json/tribe/events/v1/events?per_page=8&start_date=${nowIso}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'IkonaEventAggregator/1.0' },
    });
    clearTimeout(timer);
    if (!res.ok) return;
    const data = await res.json();
    if (!Array.isArray(data?.events) || data.events.length === 0) return;

    console.log(`  ✓ ${parish.name.en} (${parish.city}, ${parish.region}): ${data.events.length} events`);
    for (const ev of data.events) {
      const title = decodeHtml(ev.title || '');
      const desc = decodeHtml(ev.description || ev.excerpt || '');
      if (!title || !ev.start_date) continue;
      events.push({
        id: `${parish.id}-ev-${ev.id}`,
        parishId: parish.id,
        title: { sr: title, en: title },
        description: { sr: desc.slice(0, 320), en: desc.slice(0, 320) },
        startIso: ev.start_date.replace(' ', 'T'),
        endIso: ev.end_date ? ev.end_date.replace(' ', 'T') : undefined,
        sourceType: 'website',
        sourceLabel: new URL(base).hostname.replace(/^www\./, ''),
        sourceUrl: ev.url || parish.website,
      });
    }
  } catch {
    // Skip unreachable or non-WP sites
  }
}

for (let i = 0; i < withWeb.length; i += CONCURRENCY) {
  await Promise.all(withWeb.slice(i, i + CONCURRENCY).map(checkParish));
}

events.sort((a, b) => new Date(a.startIso).getTime() - new Date(b.startIso).getTime());
console.log(`\nTotal REAL upcoming events found: ${events.length}`);

const outPath = path.resolve('src/data/parishEvents.json');
fs.writeFileSync(outPath, JSON.stringify(events, null, 2), 'utf8');
console.log(`Wrote ${outPath}`);

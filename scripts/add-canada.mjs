/**
 * Scrapes all Canadian Serbian Orthodox parishes from istocnik.ca/en/churches/
 * and parses detected Google Calendar / .ics feeds from parishes.json.
 */
import fs from 'node:fs';
import path from 'node:path';

const parishesPath = path.resolve('src/data/parishes.json');
const parishes = JSON.parse(fs.readFileSync(parishesPath, 'utf8'));
const existingIds = new Set(parishes.map((p) => p.id));

function decodeHtml(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#39;|&rsquo;/g, "'")
    .replace(/&ndash;|&#8211;/g, '–')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function geocode(query) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'IkonaOrthodoxCalendar/1.0 (https://expo.dev/accounts/sdebelnogich-dev/projects/Ikona)' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.[0]) return null;
    return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
  } catch {
    return null;
  }
}

// 1. Collect Canadian church post links from istocnik.ca pages 1..3
console.log('Step 1: Fetching Canadian Diocese directory from istocnik.ca...');
const churchUrls = new Set();
for (let page = 1; page <= 4; page++) {
  const url = page === 1
    ? 'https://www.istocnik.ca/en/churches/'
    : `https://www.istocnik.ca/en/churches?page=${page}`;
  try {
    const html = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }).then((r) => r.text());
    const matches = [...html.matchAll(/<h3[^>]*class="title"[^>]*>\s*<a[^>]+href="([^"]+)"/gi)];
    if (matches.length === 0) {
      // Fallback: match any post-item-mid link
      const fb = [...html.matchAll(/href="(https:\/\/www\.istocnik\.ca\/en\/[^"?#]+)"/gi)];
      for (const m of fb) {
        if (!m[1].endsWith('/churches') && !m[1].includes('/category/') && !m[1].includes('/news') && !m[1].includes('/contact') && !m[1].includes('/about')) {
          if (m[1].match(/st-|sv-|holy-|church|parish|monastery|cathedral|crkva|manastir|hram|hamilton|toronto|mississauga|ottawa|montreal|calgary|edmonton|vancouver|winnipeg|regina|kitchener|london|windsor|niagara|oakville|milton|burnaby|surrey|kelowna|lethbridge|saskatoon|sudbury|thunder-bay|halifax/i)) {
            churchUrls.add(m[1]);
          }
        }
      }
      break;
    }
    for (const m of matches) churchUrls.add(m[1]);
  } catch {
    break;
  }
}
console.log(`Found ${churchUrls.size} candidate Canadian church pages.`);

let addedCa = 0;
for (const url of churchUrls) {
  try {
    const html = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }).then((r) => r.text());
    const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const title = titleMatch ? decodeHtml(titleMatch[1].replace(/<[^>]+>/g, '')) : '';
    if (!title) continue;

    // Extract Canadian postal code + address snippet
    const text = decodeHtml(html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '));
    const addrMatch = text.match(/(\d{1,5}\s+[A-Za-z0-9.\s]+,\s*[A-Za-z\s.'-]+,\s*(?:ON|BC|AB|QC|MB|SK|NS|NB|NL|PE|Ontario|British Columbia|Alberta|Quebec|Manitoba|Saskatchewan|Nova Scotia)[^.,]{0,12}[A-Z]\d[A-Z]\s?\d[A-Z]\d)/i);
    const webMatch = html.match(/href="(https?:\/\/(?!www\.istocnik\.ca|istocnik\.ca|www\.facebook|facebook\.com|www\.instagram|instagram\.com|twitter\.com|www\.youtube|youtube\.com|fonts\.googleapis|cdnjs)[^"]+)"/i);
    const fbMatch = html.match(/href="(https?:\/\/(?:www\.)?(?:facebook|fb)\.com\/[^"]+)"/i);
    const igMatch = html.match(/href="(https?:\/\/(?:www\.)?instagram\.com\/[^"]+)"/i);

    const address = addrMatch ? decodeHtml(addrMatch[1]) : '';
    const provMatch = (address || title + ' ' + text).match(/\b(ON|BC|AB|QC|MB|SK|NS|NB)\b/);
    const region = provMatch ? provMatch[1] : 'ON';
    const id = `ca-${url.split('/').pop().slice(0, 48)}`;
    if (existingIds.has(id)) continue;

    const cityMatch = address ? address.match(/,\s*([^,]+),\s*(?:ON|BC|AB|QC|MB|SK|NS|NB)/i) : null;
    const city = cityMatch ? cityMatch[1].trim() : title.split(/[-–]/).pop().trim().slice(0, 28);

    const geoQuery = address || `${title}, ${region}, Canada`;
    await sleep(1100);
    const coords = await geocode(geoQuery);
    if (!coords) {
      console.log(`  - Could not geocode: ${title} (${geoQuery})`);
      continue;
    }

    parishes.push({
      id,
      name: { sr: title, en: title },
      diocese: 'canada',
      city,
      region,
      country: 'CA',
      address: address || `${city}, ${region}, Canada`,
      lat: coords.lat,
      lng: coords.lng,
      website: webMatch ? decodeHtml(webMatch[1]) : url,
      facebook: fbMatch ? decodeHtml(fbMatch[1]) : undefined,
      instagram: igMatch ? decodeHtml(igMatch[1]) : undefined,
    });
    existingIds.add(id);
    addedCa++;
    console.log(`  + Added CA: ${title} (${city}, ${region})`);
  } catch {}
}

fs.writeFileSync(parishesPath, JSON.stringify(parishes, null, 2), 'utf8');
console.log(`\nAdded ${addedCa} Canadian parishes. Total parishes: ${parishes.length}`);
console.log('\nDetected calendar feeds in parishes.json:');
for (const p of parishes.filter((x) => x.calendarUrl)) {
  console.log(`  - ${p.name.en} (${p.city}, ${p.region}): ${p.calendarUrl}`);
}

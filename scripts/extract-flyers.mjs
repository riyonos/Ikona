/**
 * Public Parish Website Flyer Vision Extractor
 *
 * Scans public parish websites (/events, /calendar, /news, homepage) for event
 * flyer images (JPG/PNG/WebP) and uses the Gemini Interactions API to read
 * text embedded in the flyer image (title, date, time, venue, price, description).
 *
 * NOTE: Only accesses PUBLIC parish websites — never scrapes behind Facebook/Instagram
 * login walls. Requires GEMINI_API_KEY env var (exits cleanly if unset).
 *
 * Run locally or in GitHub Actions:
 *   GEMINI_API_KEY=your_key node scripts/extract-flyers.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.log('GEMINI_API_KEY not set — skipping public flyer vision extraction.');
  process.exit(0);
}

const parishes = JSON.parse(fs.readFileSync(path.resolve('src/data/parishes.json'), 'utf8'));
const outPath = path.resolve('src/data/flyerEvents.json');
const existing = fs.existsSync(outPath) ? JSON.parse(fs.readFileSync(outPath, 'utf8')) : [];
const existingByUrl = new Map(existing.map((e) => [e.flyerImageUrl, e]));

const FLYER_HINT_RE = /(flyer|event|fest|serbfest|bazaar|bake|dinner|party|nova[-_]?godina|christmas|bozic|slava|picnic|concert|choir|folklore|kolo|gala|banquet|fundrais|poster|announcement|upcoming|202[6-8])/i;
const SKIP_IMG_RE = /(logo|icon|avatar|emoji|favicon|badge|spinner|pixel|button|arrow|facebook|instagram|twitter|youtube|paypal|donate|stripe|gravatar|widget|map|cross\.png)/i;

function resolveImgUrls(html, baseUrl) {
  const urls = new Set();
  for (const m of html.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)) {
    const raw = m[1].replace(/&amp;/g, '&').trim();
    if (!raw || raw.startsWith('data:')) continue;
    if (!/\.(jpe?g|png|webp)(\?|$)/i.test(raw)) continue;
    if (SKIP_IMG_RE.test(raw)) continue;
    if (!FLYER_HINT_RE.test(raw)) continue;
    try {
      urls.add(new URL(raw, baseUrl).toString());
    } catch {
      // ignore invalid URL
    }
  }
  return [...urls].slice(0, 3);
}

async function analyzeFlyer(imageUrl, parish) {
  try {
    const imgRes = await fetch(imageUrl, {
      headers: { 'User-Agent': 'IkonaEventAggregator/1.0' },
      signal: AbortSignal.timeout(8000),
    });
    if (!imgRes.ok) return null;
    const ct = (imgRes.headers.get('content-type') || '').split(';')[0].trim();
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(ct)) return null;

    const buf = Buffer.from(await imgRes.arrayBuffer());
    // Skip tiny thumbnails (< 25KB) and oversized files (> 6MB)
    if (buf.length < 25_000 || buf.length > 6_000_000) return null;

    const prompt = `You are reading an image from the website of "${parish.name.en}" (${parish.city}, ${parish.region}).
If this image is an event flyer/poster for a community event (party, festival, dinner, bake sale, bazaar, concert, folklore, fundraiser, Serbian New Year, Christmas program, etc.) with a specific date, return ONLY valid JSON:
{"isEvent":true,"title":"...","startIso":"YYYY-MM-DDTHH:MM:00","description":"concise details including venue, time, tickets/price, entertainment"}
If it is NOT an event flyer, is a past event before ${new Date().toISOString().slice(0, 10)}, or has no clear date, return ONLY:
{"isEvent":false}`;

    const MODEL_CANDIDATES = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-4-hydrogen'];
    let apiRes = null;
    for (const model of MODEL_CANDIDATES) {
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
        method: 'POST',
        headers: {
          'x-goog-api-key': API_KEY,
          'Content-Type': 'application/json',
          'Api-Revision': '2026-05-20',
        },
        body: JSON.stringify({
          model,
          input: [
            { type: 'text', text: prompt },
            { type: 'image', data: buf.toString('base64'), mime_type: ct },
          ],
        }),
        signal: AbortSignal.timeout(25000),
      });
      if (res.ok) {
        apiRes = res;
        break;
      }
      if (res.status !== 429 && res.status !== 404) return null;
    }
    if (!apiRes) return null;
    const data = await apiRes.json();
    const rawText = (data?.output_text || data?.outputs?.[0]?.text || '').trim();
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const parsed = JSON.parse(jsonMatch[0]);
    if (!parsed.isEvent || !parsed.title || !parsed.startIso) return null;
    return parsed;
  } catch {
    return null;
  }
}

const now = new Date();
const collected = existing.filter((e) => new Date(e.startIso) >= now);
const targets = parishes.filter((p) => p.eventsUrl || p.website).slice(0, 120);
let found = 0;

const MAX_FLYER_CALLS_PER_RUN = 40; // Plenty of headroom on 500 RPD Flash-Lite free tier
let apiCalls = 0;

for (const parish of targets) {
  if (apiCalls >= MAX_FLYER_CALLS_PER_RUN) break;
  const pageUrl = parish.eventsUrl || parish.website;
  try {
    const res = await fetch(pageUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (IkonaEventAggregator/1.0)' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) continue;
    const html = await res.text();
    const imgUrls = resolveImgUrls(html, pageUrl);
    for (const imgUrl of imgUrls) {
      if (apiCalls >= MAX_FLYER_CALLS_PER_RUN) break;
      if (existingByUrl.has(imgUrl)) continue;
      apiCalls++;
      const info = await analyzeFlyer(imgUrl, parish);
      if (!info) continue;
      const startDate = new Date(info.startIso);
      if (Number.isNaN(startDate.getTime()) || startDate < now) continue;

      const host = new URL(pageUrl).hostname.replace(/^www\./, '');
      const ev = {
        id: `${parish.id}-flyer-${info.startIso.slice(0, 10)}-${found}`,
        parishId: parish.id,
        title: { sr: info.title, en: info.title },
        description: { sr: info.description || info.title, en: info.description || info.title },
        startIso: info.startIso,
        sourceType: 'website',
        sourceLabel: host,
        sourceUrl: pageUrl,
        flyerImageUrl: imgUrl,
      };
      collected.push(ev);
      existingByUrl.set(imgUrl, ev);
      found++;
      console.log(`  ✓ Flyer event [${parish.city}, ${parish.region}]: ${info.title} (${info.startIso})`);
    }
  } catch {
    // skip unreachable site
  }
}

fs.writeFileSync(outPath, JSON.stringify(collected, null, 2), 'utf8');
console.log(`Flyer extraction complete. New: ${found}, Total active flyer events: ${collected.length}`);

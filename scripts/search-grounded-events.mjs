/**
 * Gemini Google Search Grounding Event Finder
 *
 * Uses the Gemini Interactions API with built-in `google_search` + `url_context`
 * tools to discover upcoming Serbian Orthodox parish community events indexed
 * publicly on the web (parish websites, Eventbrite, news, public Facebook/event
 * snippets, etc.) — no login walls or scraping.
 *
 * Requires GEMINI_API_KEY env var (exits cleanly if unset).
 *
 * Run locally or in GitHub Actions:
 *   GEMINI_API_KEY=your_key node scripts/search-grounded-events.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.log('GEMINI_API_KEY not set — skipping Google Search grounded event discovery.');
  process.exit(0);
}

const parishes = JSON.parse(fs.readFileSync(path.resolve('src/data/parishes.json'), 'utf8'));
const outPath = path.resolve('src/data/groundedEvents.json');
const existing = fs.existsSync(outPath) ? JSON.parse(fs.readFileSync(outPath, 'utf8')) : [];

const now = new Date();
const todayIso = now.toISOString().slice(0, 10);
const year = now.getUTCFullYear();
const nextYear = now.getUTCMonth() >= 10 ? year + 1 : year;

const QUERIES = [
  {
    label: `Srpska Nova Godina / Serbian New Year ${nextYear} (US)`,
    prompt: `Search Google for "Srpska Nova Godina" ${nextYear} OR "Serbian New Year" ${nextYear} parties, dinners, and celebrations hosted by Serbian Orthodox churches in the United States (e.g. Chicago, Milwaukee, Pittsburgh, Aliquippa, Cleveland, Detroit, Atlanta, Phoenix, Los Angeles, San Diego, Seattle, Miami, New York, New Jersey, Columbus, Indianapolis, Kansas City, St. Louis). Only include events on or after ${todayIso}.`,
  },
  {
    label: `Srpska Nova Godina / Serbian New Year ${nextYear} (Canada)`,
    prompt: `Search Google for "Srpska Nova Godina" ${nextYear} OR "Serbian New Year" ${nextYear} celebrations, parties, concerts, or dinners hosted by Serbian Orthodox churches in Canada (Toronto, Mississauga, Hamilton, Niagara Falls, Kitchener, London, Windsor, Ottawa, Montreal, Vancouver, Calgary, Edmonton, Winnipeg, Regina). Only include events on or after ${todayIso}.`,
  },
  {
    label: 'Eastern & Midwest US community events',
    prompt: `Search Google for upcoming Serbian Orthodox Church community events on or after ${todayIso} in Eastern & Midwestern US: bake sale, bazaar, pig roast, fish fry, winter fest, folklore concert, kolo, choir concert, fundraiser, banquet, gala, youth event, Sveti Sava academy/celebration, St. Sava Day program. Exclude routine Sunday Liturgy/Vespers schedules.`,
  },
  {
    label: 'Western US & Canada community events',
    prompt: `Search Google for upcoming Serbian Orthodox Church community events on or after ${todayIso} in Western US (CA, AZ, NV, WA, OR, CO, TX, MT) and Canada: bake sale, bazaar, Serbfest, concert, folklore/kolo, choir, fundraiser, banquet, gala, youth event, Sveti Sava academy/celebration, St. Sava Day program. Exclude routine Sunday Liturgy/Vespers schedules.`,
  },
  {
    label: 'Eventbrite / public event listings',
    prompt: `Search Google for site:eventbrite.com OR site:facebook.com/events "Serbian Orthodox" OR "Srpska Nova Godina" OR "Serbian New Year" OR "Sveti Sava" ${nextYear} in the US or Canada happening on or after ${todayIso}.`,
  },
];

function extractResponseText(data) {
  if (typeof data?.output_text === 'string' && data.output_text.trim()) {
    return data.output_text.trim();
  }
  const chunks = [];
  for (const step of data?.steps || []) {
    if (step?.type === 'model_output') {
      for (const block of step?.content || []) {
        if (block?.type === 'text' && block?.text) chunks.push(block.text);
      }
    }
  }
  return chunks.join('\n').trim();
}

function matchParish(parishName = '', city = '', state = '') {
  const hay = `${parishName} ${city} ${state}`.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  const cityLow = (city || '').toLowerCase().trim();
  const stateLow = (state || '').toLowerCase().trim();

  let best = null;
  let bestScore = 0;

  for (const p of parishes) {
    let score = 0;
    const pCity = p.city.toLowerCase();
    const pReg = p.region.toLowerCase();
    const pName = p.name.en.toLowerCase();

    if (cityLow && (pCity.includes(cityLow) || cityLow.includes(pCity))) score += 5;
    if (stateLow && (pReg === stateLow || pReg.includes(stateLow))) score += 3;

    const words = parishName
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !['saint', 'church', 'serbian', 'orthodox', 'parish', 'cathedral', 'sts'].includes(w));

    for (const w of words) {
      if (pName.includes(w)) score += 3;
      if (hay.includes(pCity)) score += 1;
    }

    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  }
  return bestScore >= 4 ? best : null;
}

function detectSourceType(url = '') {
  if (/facebook\.com|fb\.com/i.test(url)) return 'facebook';
  if (/instagram\.com/i.test(url)) return 'instagram';
  return 'website';
}

function normalizeStartIso(raw = '') {
  const s = String(raw).trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s)) return s.slice(0, 19).padEnd(19, ':00');
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return `${s}T18:00:00`;
  const parsed = new Date(s);
  if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 19);
  return null;
}

const collected = existing.filter((e) => new Date(e.startIso) >= now);
const seenKeys = new Set(
  collected.map((e) => `${e.parishId}:${(e.title?.en || '').toLowerCase()}:${e.startIso.slice(0, 10)}`),
);
let added = 0;

for (const q of QUERIES) {
  console.log(`\nSearching: ${q.label}...`);
  const prompt = `${q.prompt}

Return ONLY a JSON array (no markdown fences, no commentary before/after). Each item must have:
{"title":"...","parishName":"...","city":"...","region":"2-letter state/province code","startIso":"YYYY-MM-DDTHH:MM:00","description":"concise details including venue/time/price if mentioned","sourceUrl":"https://..."}
Only include events with a real sourceUrl and a date on or after ${todayIso}. If truly none are found, return [].`;

  try {
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: {
        'x-goog-api-key': API_KEY,
        'Content-Type': 'application/json',
        'Api-Revision': '2026-05-20',
      },
      body: JSON.stringify({
        model: 'gemini-4-hydrogen',
        input: prompt,
        tools: [{ type: 'google_search' }, { type: 'url_context' }],
      }),
      signal: AbortSignal.timeout(60000),
    });
    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      console.log(`  ! HTTP ${res.status} for ${q.label}: ${errBody.slice(0, 400)}`);
      continue;
    }
    const data = await res.json();
    const raw = extractResponseText(data);
    console.log(`  raw response length: ${raw.length}`);
    const arrMatch = raw.match(/\[[\s\S]*\]/);
    if (!arrMatch) {
      console.log(`  ! No JSON array found in response: ${raw.slice(0, 300)}`);
      continue;
    }

    let list = [];
    try {
      list = JSON.parse(arrMatch[0]);
    } catch (e) {
      console.log(`  ! JSON parse failed: ${e.message} | snippet: ${arrMatch[0].slice(0, 250)}`);
      continue;
    }
    if (!Array.isArray(list)) continue;
    console.log(`  candidates returned: ${list.length}`);

    for (const item of list) {
      const startIso = normalizeStartIso(item?.startIso);
      if (!item?.title || !startIso || !item?.sourceUrl) {
        console.log(`  - Skipped incomplete item: ${JSON.stringify(item).slice(0, 160)}`);
        continue;
      }
      if (!/^https?:\/\//i.test(item.sourceUrl)) continue;
      const startDate = new Date(startIso);
      if (Number.isNaN(startDate.getTime()) || startDate < now) {
        console.log(`  - Skipped past/invalid date: ${item.title} (${startIso})`);
        continue;
      }

      const parish = matchParish(item.parishName, item.city, item.region);
      if (!parish) {
        console.log(`  - Unmatched parish: ${item.parishName} (${item.city}, ${item.region}) | ${item.title}`);
        continue;
      }

      const dedupeKey = `${parish.id}:${item.title.toLowerCase()}:${startIso.slice(0, 10)}`;
      if (seenKeys.has(dedupeKey)) continue;
      seenKeys.add(dedupeKey);

      let sourceLabel = 'Web Search';
      try {
        sourceLabel = new URL(item.sourceUrl).hostname.replace(/^www\./, '');
      } catch {
        // ignore
      }

      collected.push({
        id: `${parish.id}-search-${startIso.slice(0, 10)}-${added}`,
        parishId: parish.id,
        title: { sr: item.title, en: item.title },
        description: {
          sr: item.description || `${parish.name.en} — ${parish.city}, ${parish.region}`,
          en: item.description || `${parish.name.en} — ${parish.city}, ${parish.region}`,
        },
        startIso,
        sourceType: detectSourceType(item.sourceUrl),
        sourceLabel,
        sourceUrl: item.sourceUrl,
      });
      added++;
      console.log(`  ✓ [${parish.city}, ${parish.region}] ${item.title} (${startIso}) -> ${item.sourceUrl}`);
    }
  } catch (err) {
    console.log(`  ! Error for ${q.label}: ${err.message}`);
  }
}

fs.writeFileSync(outPath, JSON.stringify(collected, null, 2), 'utf8');
console.log(`\nGoogle Search grounding complete. New: ${added}, Total active grounded events: ${collected.length}`);

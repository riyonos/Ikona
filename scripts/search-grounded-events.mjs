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

const QUERIES = [
  {
    region: 'Eastern US',
    prompt: `Find upcoming Serbian Orthodox Church community events in the Eastern United States (PA, OH, NY, NJ, FL, GA, MA, NC, VA, WV, MD) happening on or after ${todayIso} (next 120 days). Focus ONLY on social/community events: Srpska Nova Godina / Serbian New Year parties, Christmas celebrations/dinners, bake sales, bazaars, Serbfest, picnics, pig roasts, fish fries, concerts, choir/folklore/kolo festivals, fundraisers, kids/youth events. Skip routine Liturgy/Vespers schedules.`,
  },
  {
    region: 'Midwestern US',
    prompt: `Find upcoming Serbian Orthodox Church community events in the Midwestern United States (IL, IN, WI, MI, MN, MO, NE, IA, KS) happening on or after ${todayIso} (next 120 days). Focus ONLY on social/community events: Srpska Nova Godina / Serbian New Year parties, Christmas celebrations/dinners, bake sales, bazaars, Serbfest, picnics, pig roasts, fish fries, concerts, choir/folklore/kolo festivals, fundraisers, kids/youth events. Skip routine Liturgy/Vespers schedules.`,
  },
  {
    region: 'Western US',
    prompt: `Find upcoming Serbian Orthodox Church community events in the Western United States (CA, AZ, NV, WA, OR, CO, MT, UT, NM, TX) happening on or after ${todayIso} (next 120 days). Focus ONLY on social/community events: Srpska Nova Godina / Serbian New Year parties, Christmas celebrations/dinners, bake sales, bazaars, Serbfest, picnics, concerts, choir/folklore/kolo festivals, fundraisers, kids/youth events. Skip routine Liturgy/Vespers schedules.`,
  },
  {
    region: 'Canada',
    prompt: `Find upcoming Serbian Orthodox Church community events in Canada (Ontario, Toronto, Mississauga, Hamilton, Niagara, Ottawa, Montreal, Vancouver, Calgary, Edmonton, Winnipeg, Regina) happening on or after ${todayIso} (next 120 days). Focus ONLY on social/community events: Srpska Nova Godina / Serbian New Year parties, Christmas celebrations/dinners, bake sales, bazaars, Serbfest, picnics, concerts, choir/folklore/kolo festivals, fundraisers, kids/youth events. Skip routine Liturgy/Vespers schedules.`,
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

    if (cityLow && pCity.includes(cityLow)) score += 5;
    if (stateLow && (pReg === stateLow || pReg.includes(stateLow))) score += 3;

    const words = parishName
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !['saint', 'church', 'serbian', 'orthodox', 'parish', 'cathedral'].includes(w));

    for (const w of words) {
      if (pName.includes(w)) score += 3;
      if (hay.includes(pCity)) score += 1;
    }

    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  }
  return bestScore >= 6 ? best : null;
}

function detectSourceType(url = '') {
  if (/facebook\.com|fb\.com/i.test(url)) return 'facebook';
  if (/instagram\.com/i.test(url)) return 'instagram';
  return 'website';
}

const collected = existing.filter((e) => new Date(e.startIso) >= now);
const seenKeys = new Set(
  collected.map((e) => `${e.parishId}:${(e.title?.en || '').toLowerCase()}:${e.startIso.slice(0, 10)}`),
);
let added = 0;

for (const q of QUERIES) {
  console.log(`Searching (${q.region})...`);
  const prompt = `${q.prompt}

Return ONLY a JSON array (no markdown fences) of verified events found in search results. Each item must have:
{"title":"...","parishName":"...","city":"...","region":"2-letter state/province code","startIso":"YYYY-MM-DDTHH:MM:00","description":"concise details including venue/time/price if mentioned","sourceUrl":"https://..."}
Only include events with a real sourceUrl and a specific upcoming date on or after ${todayIso}. If none found, return [].`;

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
      signal: AbortSignal.timeout(45000),
    });
    if (!res.ok) {
      console.log(`  ! HTTP ${res.status} for ${q.region}`);
      continue;
    }
    const data = await res.json();
    const raw = extractResponseText(data);
    const arrMatch = raw.match(/\[[\s\S]*\]/);
    if (!arrMatch) continue;

    const list = JSON.parse(arrMatch[0]);
    if (!Array.isArray(list)) continue;

    for (const item of list) {
      if (!item?.title || !item?.startIso || !item?.sourceUrl) continue;
      if (!/^https?:\/\//i.test(item.sourceUrl)) continue;
      const startDate = new Date(item.startIso);
      if (Number.isNaN(startDate.getTime()) || startDate < now) continue;

      const parish = matchParish(item.parishName, item.city, item.region);
      if (!parish) {
        console.log(`  - Unmatched parish: ${item.parishName} (${item.city}, ${item.region})`);
        continue;
      }

      const dedupeKey = `${parish.id}:${item.title.toLowerCase()}:${item.startIso.slice(0, 10)}`;
      if (seenKeys.has(dedupeKey)) continue;
      seenKeys.add(dedupeKey);

      let sourceLabel = 'Web Search';
      try {
        sourceLabel = new URL(item.sourceUrl).hostname.replace(/^www\./, '');
      } catch {
        // ignore
      }

      collected.push({
        id: `${parish.id}-search-${item.startIso.slice(0, 10)}-${added}`,
        parishId: parish.id,
        title: { sr: item.title, en: item.title },
        description: {
          sr: item.description || `${parish.name.en} — ${parish.city}, ${parish.region}`,
          en: item.description || `${parish.name.en} — ${parish.city}, ${parish.region}`,
        },
        startIso: item.startIso,
        sourceType: detectSourceType(item.sourceUrl),
        sourceLabel,
        sourceUrl: item.sourceUrl,
      });
      added++;
      console.log(`  ✓ [${parish.city}, ${parish.region}] ${item.title} (${item.startIso})`);
    }
  } catch (err) {
    console.log(`  ! Error for ${q.region}: ${err.message}`);
  }
}

fs.writeFileSync(outPath, JSON.stringify(collected, null, 2), 'utf8');
console.log(`Google Search grounding complete. New: ${added}, Total active grounded events: ${collected.length}`);

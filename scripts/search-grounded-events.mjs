/**
 * Gemini Google Search Grounding Event Finder
 *
 * Uses the Gemini Interactions API with built-in `google_search` + `url_context`
 * tools and ALL 100 bilingual (English & Serbian) event keywords across ALL
 * 35 US states, 7 Canadian provinces, and 144 parish cities dynamically read
 * from `src/data/parishes.json`.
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

// Dynamically pull EVERY US state, Canadian province, and parish city from parishes.json
const US_STATES = [...new Set(parishes.filter((p) => p.country === 'US').map((p) => p.region).filter(Boolean))].sort();
const CA_PROVS = [...new Set(parishes.filter((p) => p.country === 'CA').map((p) => p.region).filter(Boolean))].sort();
const US_CITIES = [...new Set(parishes.filter((p) => p.country === 'US').map((p) => `${p.city}, ${p.region}`))].sort();
const CA_CITIES = [...new Set(parishes.filter((p) => p.country === 'CA').map((p) => `${p.city}, ${p.region}`))].sort();

// 100 bilingual (EN / SR) Serbian Orthodox event keyword groups — searched across ALL states, provinces & cities
const KEYWORD_GROUPS = [
  {
    label: 'Festivals & Fairs',
    terms: 'Serbfest, SrbFest, Србфест, Serbian Festival, Srpski festival, Winter Fest, Zimski festival, Summer Festival, Fall Festival, Spring Festival, Ethnic Night, Etničko veče, Cultural Festival, Serbian Days, Dani srpske kulture, Church Fair, Bazaar, Crkveni vašar, Harvest Festival',
  },
  {
    label: 'Holidays, New Year & Slava',
    terms: `Srpska Nova Godina, Српска Нова Година, Serbian New Year ${nextYear}, Doček, Дочек, Badnje Veče, Badnji dan, Božić celebration, Christmas bazaar, Sveti Sava, Savindan, Svetosavska akademija, St. Sava Day, Parish Slava, Crkvena slava, Hramovna slava, Easter celebration, Vaskrs picnic, Easter egg hunt, Vrbica, Vidovdan`,
  },
  {
    label: 'Food, Dinners & Cookouts',
    terms: 'Fish Fry, Riblja večera, Pig Roast, Prase na ražnju, Pečenje, Lamb Roast, Jagnje na ražnju, Paprikash, Paprikaš, Паприкаш, Goulash, Gulaš, Sarma dinner, Ćevapi, Cevapi, BBQ, Grill Night, Roštilj, Pancake Breakfast, Palačinke, Kolo Srpskih Sestara luncheon, KSS dinner',
  },
  {
    label: 'Bake Sales & Markets',
    terms: 'Bake Sale, Prodaja kolača, Pastry Sale, Kolači sale, Burek sale, Pita sale, Strudel, Štrudla, Krofne, Donut sale, Craft Fair, Artisan Market, Sajam rukotvorina, Flea Market, Rummage Sale, Book Sale, Takeout dinner, Drive-Thru dinner, food pre-order, order deadline',
  },
  {
    label: 'Music, Choirs & Folklore',
    terms: 'Kolo, Folklore Night, Folklorno veče, Folklore Festival, Smotra folklora, Choir Concert, Koncert hora, Choir Festival, Carol Sing, Tamburitza, Tamburica Night, Live Music, Muzika uživo, Gusle, Guslarsko veče, Classical Concert, Benefit Concert, Christmas Concert, Easter Concert',
  },
  {
    label: 'Parties, Galas, Youth, Sports & Fundraising',
    terms: 'Banquet, Gala, Zabava, Party, Veselje, Wine Tasting, Rakija, Trivia, Game Night, Bingo, Movie Night, Maskenbal, Youth Night, Kids party, Dečija proslava, Materice, Oci, Summer Camp, Church School program, Picnic, Golf tournament, Bowling, Soccer tournament, Basketball, Chess, 5K run, Fundraiser, Auction, Raffle, Food drive, Toy drive, Blood drive, Srbi za Srbe, Lecture, Predavanje, Retreat, Sabor, Book Club, Art Show, Icon workshop, Senior Club, Pilgrimage, Annual meeting',
  },
];

// Build search tasks covering ALL 35 US states, ALL 7 Canadian provinces, ALL 144 cities
const QUERIES = [
  ...KEYWORD_GROUPS.map((g) => ({
    label: `[US & CA] ${g.label}`,
    prompt: `Search Google for upcoming Serbian Orthodox Church events on or after ${todayIso} matching ANY of these English or Serbian terms: ${g.terms}.
Search across ALL US states (${US_STATES.join(', ')}) and ALL Canadian provinces (${CA_PROVS.join(', ')}), including major & parish cities such as: ${US_CITIES.slice(0, 35).join('; ')}; ${CA_CITIES.join('; ')}.
Exclude routine weekly Sunday Liturgy/Vespers schedules.`,
  })),
  {
    label: '[ALL US CITIES] Public event platforms',
    prompt: `Search Google for site:eventbrite.com OR site:facebook.com/events OR site:allevents.in "Serbian Orthodox" OR "Srpska Nova Godina" OR "Serbian New Year" OR "Sveti Sava" OR "Serbfest" OR "paprikash" OR "bake sale" OR "kolo" OR "folklore" ${nextYear} across ALL US states (${US_STATES.join(', ')}) and cities (${US_CITIES.join(', ')}) on or after ${todayIso}.`,
  },
  {
    label: '[ALL CANADA CITIES] Public event platforms',
    prompt: `Search Google for site:eventbrite.ca OR site:eventbrite.com OR site:facebook.com/events "Serbian Orthodox" OR "Srpska Nova Godina" OR "Serbian New Year" OR "Sveti Sava" OR "Serbfest" OR "paprikash" OR "bake sale" OR "kolo" OR "folklore" ${nextYear} across ALL Canadian provinces (${CA_PROVS.join(', ')}) and cities (${CA_CITIES.join(', ')}) on or after ${todayIso}.`,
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

console.log(`Loaded ${parishes.length} parishes across ${US_STATES.length} US states, ${CA_PROVS.length} CA provinces, ${US_CITIES.length + CA_CITIES.length} cities.`);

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

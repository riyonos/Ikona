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

// 200 bilingual (EN / SR) Serbian Orthodox event keywords across 10 categories — searched across ALL states, provinces & cities
const KEYWORD_GROUPS = [
  {
    label: 'Festivals & Fairs',
    terms: 'Serbfest, SrbFest, Србфест, Serbian Festival, Srpski festival, Winter Fest, Zimski festival, Summer Festival, Fall Festival, Spring Festival, Ethnic Night, Etničko veče, Cultural Festival, Serbian Days, Dani srpske kulture, Church Fair, Bazaar, Crkveni vašar, Harvest Festival, Taste of Serbia, Ukus Srbije, Serbian Food Festival, Orthodox Heritage Day, Street Festival, Block Party, Community Carnival, Family Fest',
  },
  {
    label: 'Holidays, New Year & Slava',
    terms: `Srpska Nova Godina, Српска Нова Година, Serbian New Year ${nextYear}, Doček, Дочек, Mali Božić, Badnje Veče, Badnji dan, Božić celebration, Christmas bazaar, Sveti Sava, Savindan, Svetosavska akademija, St. Sava Day, Parish Slava, Crkvena slava, Hramovna slava, Easter celebration, Vaskrs picnic, Tucanje jajima, Vrbica, Vidovdan, Bogojavljenje, Đurđevdan, Nikoljdan, Velika Gospojina, Preobraženje, Poklade, Thanksgiving dinner`,
  },
  {
    label: 'Food, Dinners & Cookouts',
    terms: 'Fish Fry, Riblja večera, Pig Roast, Prase na ražnju, Pečenje, Lamb Roast, Jagnje na ražnju, Paprikash, Paprikaš, Паприкаш, Pileći paprikaš, Goulash, Gulaš, Sarma dinner, Ćevapi, Cevapi, Pljeskavica, Karađorđeva šnicla, Prebranac, Pasulj, Riblja čorba, Mućkalica, Proja, Kajmak, Ražnjići, BBQ, Grill Night, Roštilj, Pancake Breakfast, Palačinke, Kolo Srpskih Sestara luncheon, KSS dinner, Slavska trpeza',
  },
  {
    label: 'Bake Sales & Markets',
    terms: 'Bake Sale, Prodaja kolača, Pastry Sale, Kolači sale, Burek sale, Pita sale, Gibanica, Zeljanica, Strudel, Štrudla, Krofne, Kiflice, Baklava, Orahnjača, Vanilice, Slavski kolač, Žito pre-order, Craft Fair, Artisan Market, Sajam rukotvorina, Flea Market, Rummage Sale, Book Sale, Farmers Market, Pijaca, Takeout dinner, Drive-Thru dinner, Frozen sarma, food pre-order, order deadline, Vendor Fair, Yard Sale',
  },
  {
    label: 'Music, Choirs & Folklore',
    terms: 'Kolo, Folklore Night, Folklorno veče, Folklore Festival, Smotra folklora, Youth folklore, Choir Concert, Koncert hora, Choir Festival, Carol Sing, Tamburitza, Tamburica Night, Live Music, Muzika uživo, Gusle, Guslarsko veče, Harmonika, Accordion Night, Kafana Night, Starogradska muzika, Frula, Byzantine Chant, Trubači, Brass Band, Classical Concert, Benefit Concert, Christmas Concert, Easter Concert, DJ Night, Žurka',
  },
  {
    label: 'Parties, Galas & Social Nights',
    terms: 'Banquet, Svečana večera, Gala, Zabava, Party, Veselje, Dinner Dance, Formal Ball, Cocktail Party, Anniversary, Jubilej, Kumovi dinner, Newcomers Mixer, Wine Tasting, Rakija Tasting, Trivia, Game Night, Bingo, Movie Night, Maskenbal, Costume Party, Karaoke, Comedy Night, Tablić, Garden Party, After-Hours Social',
  },
  {
    label: 'Youth, Kids & Families',
    terms: 'Youth Night, Veče mladih, Kids party, Dečija proslava, Materice, Oci, Detinjci, Summer Camp, Letnji kamp, Church School program, Sunday School, Veronauka, Young Professionals Meetup, Family Fun Day, Porodični dan, Parent-Child Workshop, Graduation, Scholarship, Orthodox Youth Day, Back-to-School BBQ, Kids Movie Night, Teen Retreat, Playgroup, Egg Decorating, Talent Show, Youth Choir, Harvest Kids Day',
  },
  {
    label: 'Sports, Outdoor & Tournaments',
    terms: 'Golf Outing, Golf Tournament, Bowling Night, Kuglanje, Soccer Tournament, Futsal, Basketball Tournament, Košarkaški turnir, Tennis, Pickleball, Volleyball, Odbojkaški turnir, Chess Tournament, Šahovski turnir, 5K Run, Charity Walk, Church Picnic, Camping, Fishing Day, Table Tennis, Ping-Pong, Bocce, Cornhole, Hiking, Bike Ride, Softball, Billiards, Darts, Ski Trip, Beach Day, Field Day, Watch Party',
  },
  {
    label: 'Fundraising, Charity & Drives',
    terms: 'Fundraiser, Benefit Dinner, Humanitarna večera, Auction, Silent Auction, Raffle, 50-50, Tombola, Food Drive, Toy Drive, Coat Drive, Blood Drive, Building Fund, Hall Renovation, Serbian Relief, Kosovo Charity, Srbi za Srbe, Trojka iz Bloka, Volunteer Day, Radna akcija, Bake-Off, Chili Cook-Off, Car Wash, Scholarship Fundraiser, Clothing Drive, School Supply Drive, Soup Kitchen, Disaster Relief, Stewardship Night',
  },
  {
    label: 'Culture, Education & Club Life',
    terms: 'Lecture, Predavanje, Guest Speaker, Spiritual Retreat, Seminar, Conference, Sabor, Diocesan Assembly, Book Club, Književno veče, Art Show, Iconography Exhibit, Izložba ikona, Icon Workshop, Language Class, Serbian School, Srpska škola, Senior Club, Klub penzionera, Pilgrimage, Hodočašće, Bus Tour, Men\'s Club, Annual Parish Meeting, Skupština, Photography Exhibit, History Night, Cooking Class, Embroidery, Health Fair, Networking, Poetry Reading, Monastery Visit, Theater Play, Predstava, Open House',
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
  // Classic generateContent response shape
  for (const cand of data?.candidates || []) {
    for (const part of cand?.content?.parts || []) {
      if (typeof part?.text === 'string' && part.text) chunks.push(part.text);
    }
  }
  // Interactions API response shape
  for (const step of data?.steps || []) {
    if (step?.type === 'model_output') {
      for (const block of step?.content || []) {
        if (block?.type === 'text' && block?.text) chunks.push(block.text);
      }
    }
  }
  return chunks.join('\n').trim();
}

const SERBIAN_CHURCH_SIGNAL_RE =
  /(serb|срп|srps|orthodox|правосл|parish|парохиј|cathedral|саборн|monastery|манастир|crkv|цркв|hram|храм|saint|sveti|свети|\bst\.?\s|\bsv\.?\s|\bsts\.?\s|slava|слава|kss|kolo srpskih|srbi za srbe|savindan|svetosav|vidovdan|serbfest|srbfest)/i;

function getHost(url = '') {
  try {
    return new URL(url).hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    return '';
  }
}

function matchParish(parishName = '', city = '', state = '', sourceUrl = '', title = '', description = '') {
  const combined = `${title} ${description} ${parishName} ${sourceUrl}`;
  const itemHost = getHost(sourceUrl);

  // 1. Direct official website host match = guaranteed parish affiliation
  if (itemHost) {
    for (const p of parishes) {
      const pHost = getHost(p.website || '');
      if (pHost && itemHost === pHost) return p;
    }
  }

  // 2. Must show explicit Serbian / Orthodox / parish affiliation (blocks random city DJ nights / fishing tournaments)
  if (!SERBIAN_CHURCH_SIGNAL_RE.test(combined)) return null;

  const cityLow = (city || '').toLowerCase().trim();
  const stateLow = (state || '').toLowerCase().trim();

  let best = null;
  let bestScore = 0;

  for (const p of parishes) {
    let score = 0;
    let nameHits = 0;
    const pCity = p.city.toLowerCase();
    const pReg = p.region.toLowerCase();
    const pName = p.name.en.toLowerCase();

    const cityMatch = Boolean(cityLow && (pCity.includes(cityLow) || cityLow.includes(pCity)));
    const stateMatch = Boolean(stateLow && (pReg === stateLow || pReg.includes(stateLow)));

    if (cityMatch) score += 5;
    if (stateMatch) score += 3;

    const words = parishName
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !['saint', 'church', 'serbian', 'orthodox', 'parish', 'cathedral', 'sts'].includes(w));

    for (const w of words) {
      if (pName.includes(w)) {
        nameHits++;
        score += 4;
      }
    }

    // Require BOTH a real parish name match AND location match (never match on city alone)
    if (nameHits === 0 || (!cityMatch && !stateMatch)) continue;

    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  }
  return bestScore >= 7 ? best : null;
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

const MODEL_CANDIDATES = ['gemini-2.5-flash-lite', 'gemini-2.0-flash', 'gemini-2.0-flash-001'];
let activeModel = MODEL_CANDIDATES[0];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function callGemini(prompt) {
  let lastErr = '';
  for (const model of [activeModel, ...MODEL_CANDIDATES.filter((m) => m !== activeModel)]) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'x-goog-api-key': API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          tools: [{ google_search: {} }],
        }),
        signal: AbortSignal.timeout(60000),
      },
    );
    if (res.ok) {
      if (model !== activeModel) {
        console.log(`  ↳ Switched to working model: ${model}`);
        activeModel = model;
      }
      return await res.json();
    }
    const errBody = await res.text().catch(() => '');
    lastErr = `HTTP ${res.status} (${model}): ${errBody.slice(0, 260)}`;
    console.log(`  ! ${lastErr}`);
    if (res.status === 429 || res.status === 404 || res.status === 400) continue;
    throw new Error(lastErr);
  }
  throw new Error(lastErr);
}

console.log(`Loaded ${parishes.length} parishes across ${US_STATES.length} US states, ${CA_PROVS.length} CA provinces, ${US_CITIES.length + CA_CITIES.length} cities.`);
console.log(`Model candidates: ${MODEL_CANDIDATES.join(' -> ')}`);

let quotaExhausted = false;
for (let qi = 0; qi < QUERIES.length; qi++) {
  const q = QUERIES[qi];
  if (quotaExhausted) break;
  if (qi > 0) await sleep(4500); // Stay under 15 RPM free-tier limit for Flash-Lite
  console.log(`\nSearching: ${q.label}...`);
  const prompt = `${q.prompt}

Return ONLY a JSON array (no markdown fences, no commentary before/after). Each item must have:
{"title":"...","parishName":"...","city":"...","region":"2-letter state/province code","startIso":"YYYY-MM-DDTHH:MM:00","description":"concise details including venue/time/price if mentioned","sourceUrl":"https://..."}
STRICT RULE: Every event MUST be explicitly hosted by, co-hosted by, held at, or directly affiliated with a Serbian Orthodox parish/church/monastery (or its KSS, choir, folklore, youth, or men's club). NEVER return generic unrelated city events (e.g. random DJ nights, fishing tournaments, or festivals not tied to a Serbian Orthodox parish). Only include events with a real sourceUrl and a date on or after ${todayIso}. If truly none are found, return [].`;

  try {
    const data = await callGemini(prompt);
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

      const parish = matchParish(
        item.parishName,
        item.city,
        item.region,
        item.sourceUrl,
        item.title,
        item.description,
      );
      if (!parish) {
        console.log(`  - Rejected (no verified parish link): ${item.parishName} (${item.city}, ${item.region}) | ${item.title}`);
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
    if (/HTTP 429/.test(err.message)) {
      console.log('  ! All candidate models returned HTTP 429 (quota exhausted). Check https://aistudio.google.com/rate-limit');
      quotaExhausted = true;
    }
  }
}

fs.writeFileSync(outPath, JSON.stringify(collected, null, 2), 'utf8');
console.log(`\nGoogle Search grounding complete. New: ${added}, Total active grounded events: ${collected.length}`);

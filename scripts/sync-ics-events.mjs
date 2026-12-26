/**
 * Parses real live `.ics` and public Google Calendar feeds found on parish websites
 * in `src/data/parishes.json` and writes upcoming events to `src/data/parishEvents.json`.
 *
 * Run with: node scripts/sync-ics-events.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const parishes = JSON.parse(fs.readFileSync(path.resolve('src/data/parishes.json'), 'utf8'));

function extractIcsUrls(calendarUrl) {
  if (!calendarUrl) return [];
  const cleaned = calendarUrl.replace(/&#038;/g, '&').replace(/&amp;/g, '&');

  // Direct webcal:// or .ics URL embedded in cid=
  const cidMatch = cleaned.match(/[?&]cid=([^&]+)/i);
  if (cidMatch) {
    const decoded = decodeURIComponent(cidMatch[1]).replace(/^webcal:\/\//i, 'https://');
    if (decoded.endsWith('.ics')) return [decoded];
  }

  if (cleaned.endsWith('.ics')) return [cleaned.replace(/^webcal:\/\//i, 'https://')];

  // Google Calendar embed URL -> extract all `src=` calendar IDs -> public basic.ics feed
  const srcs = [...cleaned.matchAll(/[?&]src=([^&]+)/gi)].map((m) => decodeURIComponent(m[1]));
  return srcs.map((id) => {
    const calId = id.includes('@') ? id : Buffer.from(id, 'base64').toString('utf8');
    return `https://calendar.google.com/calendar/ical/${encodeURIComponent(calId)}/public/basic.ics`;
  });
}

function unfoldIcs(raw) {
  return raw.replace(/\r?\n[ \t]/g, '');
}

function unescapeIcs(str = '') {
  return str
    .replace(/\\n/gi, '\n')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\')
    .trim();
}

function parseIcsDate(val = '') {
  const clean = val.trim();
  const m = clean.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})Z?)?/);
  if (!m) return null;
  const [, y, mo, d, h = '00', mi = '00', s = '00'] = m;
  return `${y}-${mo}-${d}T${h}:${mi}:${s}`;
}

function isCommunityEvent(title = '') {
  const s = title.trim();
  const lower = s.toLowerCase();

  // Strictly require a real community/social/program keyword — exclude pure services & feast names
  const excludeOnlyRe =
    /\b(royal\s+hours|festal\s+divine|festal\s+christmas\s+matins|protomartyr\s+stephen|three\s+holy\s+hierarchs|meeting\s+of\s+the\s+lord|christmas\s+eve\s+service|new\s+year[’']s\s+day|vrbica)\b/i;
  if (excludeOnlyRe.test(lower)) return false;

  const hasCommunityKeyword =
    /(party|fest|festival|serbfest|bake\s*sale|bake|bazaar|picnic|banquet|dinner|luncheon|lunch|breakfast|brunch|fish\s*fry|pig\s*roast|roast|bbq|cookout|ethnic|concert|music|choir|carol\s+sing|folklore|folklor|kolo|dance|academy|program|jam|youth|kids|children|camp|golf|bowling|bingo|raffle|fundraiser|auction|movie|game\s+night|social|fellowship|gathering|doček|docek|celeb|gala|cocktail|tasting|wine|beer|club|workshop|lecture|talk|retreat|conference|book\s+club|meeting|assembly|board|rehearsal|practice|order|deadline|volunteer|drive|food|charity|tour|trip|market|craft|kumovi)/i.test(lower);

  return hasCommunityKeyword;
}

const now = new Date();
const horizon = new Date(now.getTime() + 120 * 24 * 60 * 60 * 1000); // Next 120 days
const events = [];
const seenKeys = new Set();

for (const parish of parishes) {
  if (!parish.calendarUrl) continue;
  const icsUrls = extractIcsUrls(parish.calendarUrl);
  for (const icsUrl of icsUrls) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(icsUrl, {
        signal: controller.signal,
        headers: { 'User-Agent': 'IkonaEventAggregator/1.0' },
      });
      clearTimeout(timer);
      if (!res.ok) continue;

      const text = unfoldIcs(await res.text());
      const blocks = text.split('BEGIN:VEVENT').slice(1);
      let added = 0;

      for (const block of blocks) {
        const endIdx = block.indexOf('END:VEVENT');
        const body = endIdx > -1 ? block.slice(0, endIdx) : block;

        const sumMatch = body.match(/^SUMMARY(?:;[^:]*)?:(.*)$/m);
        const descMatch = body.match(/^DESCRIPTION(?:;[^:]*)?:(.*)$/m);
        const startMatch = body.match(/^DTSTART(?:;[^:]*)?:(.*)$/m);
        const endMatch = body.match(/^DTEND(?:;[^:]*)?:(.*)$/m);
        const uidMatch = body.match(/^UID(?:;[^:]*)?:(.*)$/m);

        const title = sumMatch ? unescapeIcs(sumMatch[1]) : '';
        const startIso = startMatch ? parseIcsDate(startMatch[1]) : null;
        if (!title || !startIso) continue;
        if (!isCommunityEvent(title)) continue;

        const startDate = new Date(startIso);
        if (Number.isNaN(startDate.getTime()) || startDate < now || startDate > horizon) continue;

        const dedupeKey = `${parish.id}:${title.toLowerCase()}:${startIso.slice(0, 10)}`;
        if (seenKeys.has(dedupeKey)) continue;
        seenKeys.add(dedupeKey);

        const desc = descMatch ? unescapeIcs(descMatch[1]).slice(0, 320) : '';
        const endIso = endMatch ? parseIcsDate(endMatch[1]) || undefined : undefined;
        const sourceUrl = parish.eventsUrl || parish.website || icsUrl;
        const sourceLabel = parish.website
          ? new URL(parish.website).hostname.replace(/^www\./, '')
          : 'Google Calendar';

        events.push({
          id: uidMatch ? `${parish.id}-${uidMatch[1].trim().slice(0, 28)}` : `${parish.id}-${added}-${startIso.slice(0, 10)}`,
          parishId: parish.id,
          title: { sr: title, en: title },
          description: { sr: desc || `${parish.name.en} — ${parish.city}, ${parish.region}`, en: desc || `${parish.name.en} — ${parish.city}, ${parish.region}` },
          startIso,
          endIso,
          sourceType: 'website',
          sourceLabel,
          sourceUrl,
        });
        added++;
      }

      if (added > 0) {
        console.log(`  ✓ ${parish.name.en} (${parish.city}, ${parish.region}): ${added} upcoming events`);
      }
    } catch {
      // Skip inaccessible feed
    }
  }
}

// Merge curated flyer/manual events, public-website flyer extractions, and Google Search grounded events
for (const extraFile of [
  'src/data/manualEvents.json',
  'src/data/flyerEvents.json',
  'src/data/groundedEvents.json',
]) {
  const extraPath = path.resolve(extraFile);
  if (!fs.existsSync(extraPath)) continue;
  const extras = JSON.parse(fs.readFileSync(extraPath, 'utf8'));
  for (const ev of extras) {
    const startDate = new Date(ev.startIso);
    if (Number.isNaN(startDate.getTime()) || startDate < now) continue;
    const dedupeKey = `${ev.parishId}:${(ev.title?.en || '').toLowerCase()}:${ev.startIso.slice(0, 10)}`;
    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);
    events.push({
      id: ev.id,
      parishId: ev.parishId,
      title: ev.title,
      description: ev.description,
      startIso: ev.startIso,
      endIso: ev.endIso,
      sourceType: ev.sourceType || 'website',
      sourceLabel: ev.sourceLabel,
      sourceUrl: ev.sourceUrl,
    });
  }
}

events.sort((a, b) => new Date(a.startIso).getTime() - new Date(b.startIso).getTime());
const outPath = path.resolve('src/data/parishEvents.json');
fs.writeFileSync(outPath, JSON.stringify(events, null, 2), 'utf8');
console.log(`\nTotal REAL upcoming events (next 120 days + flyers): ${events.length}`);
console.log(`Wrote ${outPath}`);

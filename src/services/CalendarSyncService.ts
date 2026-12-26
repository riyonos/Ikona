/**
 * Granular Native Calendar Sync (`.ics` generator + native/web share/export)
 *
 * Supports filtering between:
 *   - EVERY_DAY: All 365/366 days with Saint name and Fasting rule
 *   - CURATED: Only Crvena Slova, Major Feasts, Zadušnice, Tagged Slave, and Fasting Seasons
 */
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import type { TaggedSlavaGuest } from '../context/AppContext';
import { gregorianToJdn, jdnToGregorian } from '../engine/dates';
import { FAST_SHORT_LABELS, SEASON_NAMES } from '../engine/fasting';
import { getDayInfo } from '../engine/liturgicalDay';
import { localizeBi, type AppScript } from '../i18n/transliterate';

export type CalendarSyncFilter = 'CURATED' | 'EVERY_DAY';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function icsDate(jdn: number): string {
  const { y, m, d } = jdnToGregorian(jdn);
  return `${y}${pad2(m)}${pad2(d)}`;
}

function escapeIcs(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export interface GenerateIcsOptions {
  year: number;
  filter: CalendarSyncFilter;
  script: AppScript;
  mySlavaId: string;
  taggedSlave: TaggedSlavaGuest[];
}

export function generateLiturgicalIcs(opts: GenerateIcsOptions): { icsContent: string; eventCount: number } {
  const startJdn = gregorianToJdn(opts.year, 1, 1);
  const endJdn = gregorianToJdn(opts.year, 12, 31);

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ikona Digital Cathedral//Orthodox Liturgical Calendar//SR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Ikona Православни Календар',
  ];

  let eventCount = 0;

  for (let jdn = startJdn; jdn <= endJdn; jdn++) {
    const info = getDayInfo(jdn);
    const hasMySlava = info.saints.some((s) => s.id === opts.mySlavaId);
    const matchingTags = opts.taggedSlave.filter((tag) => info.saints.some((s) => s.id === tag.saintId));
    const isSeasonStart =
      info.fast.season !== 'NONE' &&
      info.fast.season !== 'WED_FRI' &&
      getDayInfo(jdn - 1).fast.season !== info.fast.season;

    const include =
      opts.filter === 'EVERY_DAY' ||
      info.isCrvenoSlovo ||
      info.isZadusnica ||
      hasMySlava ||
      matchingTags.length > 0 ||
      isSeasonStart;

    if (!include) continue;

    const saintName = localizeBi(info.primarySaint.name, opts.script);
    const fastLabel = localizeBi(FAST_SHORT_LABELS[info.fast.type], opts.script);
    const seasonLabel = localizeBi(SEASON_NAMES[info.fast.season], opts.script);

    const prefix = hasMySlava ? '[Крсна слава] ' : info.isCrvenoSlovo ? '✚ ' : '';
    const summary = `${prefix}${saintName} (${fastLabel})`;

    const descParts = [
      `${seasonLabel} — ${localizeBi(info.fast.reason, opts.script)}`,
      `Стари календар: ${info.julian.d}.${info.julian.m}.${info.julian.y}.`,
    ];
    if (matchingTags.length > 0) {
      descParts.push(`Славе пријатеља: ${matchingTags.map((m) => m.contactName).join(', ')}`);
    }

    lines.push(
      'BEGIN:VEVENT',
      `UID:ikona-${opts.year}-${jdn}@ikona.app`,
      `DTSTAMP:${opts.year}0101T000000Z`,
      `DTSTART;VALUE=DATE:${icsDate(jdn)}`,
      `DTEND;VALUE=DATE:${icsDate(jdn + 1)}`,
      `SUMMARY:${escapeIcs(summary)}`,
      `DESCRIPTION:${escapeIcs(descParts.join('\n'))}`,
      'END:VEVENT',
    );
    eventCount++;
  }

  lines.push('END:VCALENDAR');
  return { icsContent: lines.join('\r\n'), eventCount };
}

export async function exportLiturgicalIcs(opts: GenerateIcsOptions): Promise<{ eventCount: number; shared: boolean }> {
  const { icsContent, eventCount } = generateLiturgicalIcs(opts);
  const fileName = `ikona-kalendar-${opts.year}-${opts.filter.toLowerCase()}.ics`;

  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return { eventCount, shared: true };
  }

  try {
    const file = new File(Paths.cache, fileName);
    file.write(icsContent);
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(file.uri, {
        mimeType: 'text/calendar',
        dialogTitle: 'Ikona Orthodox Calendar (.ics)',
        UTI: 'public.calendar-event',
      });
      return { eventCount, shared: true };
    }
  } catch {}
  return { eventCount, shared: false };
}

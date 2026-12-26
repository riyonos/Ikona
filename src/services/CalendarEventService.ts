/**
 * CalendarEventService
 *
 * Helpers for parish events:
 * - Export a single event as an `.ics` calendar file (with church name, full address,
 *   event description, and source URL) using expo-file-system + expo-sharing.
 * - Open turn-by-turn directions in the device's maps app.
 * - Share event details via the native share sheet.
 */
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { Linking, Platform, Share } from 'react-native';
import type { Parish, ParishEvent } from '../data/parishes';

function toIcsDate(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
}

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export async function addParishEventToCalendar(
  event: ParishEvent,
  parish: Parish,
  title: string,
  description: string,
  parishName: string,
): Promise<boolean> {
  try {
    const start = toIcsDate(event.startIso);
    const end = event.endIso
      ? toIcsDate(event.endIso)
      : toIcsDate(new Date(new Date(event.startIso).getTime() + 2 * 60 * 60 * 1000).toISOString());

    const fullDesc = `${parishName}\n${parish.address}\n\n${description}\n\nSource: ${event.sourceUrl}`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Ikona//Serbian Orthodox Parish Events//EN',
      'BEGIN:VEVENT',
      `UID:${event.id}@ikona.app`,
      `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${escapeIcs(`${title} — ${parishName}`)}`,
      `LOCATION:${escapeIcs(`${parishName}, ${parish.address}`)}`,
      `DESCRIPTION:${escapeIcs(fullDesc)}`,
      `URL:${event.sourceUrl}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const uri = `${FileSystem.cacheDirectory}ikona-event-${event.id}.ics`;
    await FileSystem.writeAsStringAsync(uri, ics, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, {
        mimeType: 'text/calendar',
        dialogTitle: title,
      });
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export async function openParishDirections(parish: Parish): Promise<void> {
  // Include church name + address so Google/Apple Maps resolves the actual church listing when available
  const query = encodeURIComponent(`${parish.name.en}, ${parish.address}`);
  const url =
    Platform.OS === 'ios'
      ? `https://maps.apple.com/?q=${query}`
      : `https://www.google.com/maps/search/?api=1&query=${query}`;
  try {
    await Linking.openURL(url);
  } catch {}
}

export async function shareParishEvent(
  event: ParishEvent,
  parish: Parish,
  title: string,
  description: string,
  parishName: string,
): Promise<void> {
  const when = new Date(event.startIso).toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
  try {
    await Share.share({
      title,
      message: `${title}\n${parishName}\n${when}\n${parish.address}\n\n${description}\n\n${event.sourceUrl}`,
    });
  } catch {}
}

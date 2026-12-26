/**
 * Pure calendar arithmetic built on the Julian Day Number (JDN).
 * Works for any proleptic date; the app exposes 1900–2100.
 *
 * All "day" values in the app are represented as a `DayKey` — the integer
 * JDN — which makes ranges, offsets and comparisons trivial and timezone-free.
 */

export interface YMD {
  y: number;
  m: number; // 1–12
  d: number; // 1–31
}

export const MIN_YEAR = 1900;
export const MAX_YEAR = 2100;

/** Gregorian Y-M-D → Julian Day Number */
export function gregorianToJdn(y: number, m: number, d: number): number {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return (
    d +
    Math.floor((153 * mm + 2) / 5) +
    365 * yy +
    Math.floor(yy / 4) -
    Math.floor(yy / 100) +
    Math.floor(yy / 400) -
    32045
  );
}

/** Julian-calendar Y-M-D → Julian Day Number */
export function julianToJdn(y: number, m: number, d: number): number {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - 32083;
}

/** Julian Day Number → Gregorian Y-M-D */
export function jdnToGregorian(jdn: number): YMD {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  return {
    d: e - Math.floor((153 * m + 2) / 5) + 1,
    m: m + 3 - 12 * Math.floor(m / 10),
    y: 100 * b + d - 4800 + Math.floor(m / 10),
  };
}

/** Julian Day Number → Julian-calendar Y-M-D */
export function jdnToJulian(jdn: number): YMD {
  const c = jdn + 32082;
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  return {
    d: e - Math.floor((153 * m + 2) / 5) + 1,
    m: m + 3 - 12 * Math.floor(m / 10),
    y: d - 4800 + Math.floor(m / 10),
  };
}

/** 0 = Sunday … 6 = Saturday */
export function weekday(jdn: number): number {
  return (jdn + 1) % 7;
}

export function todayJdn(now: Date = new Date()): number {
  return gregorianToJdn(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

export function daysInGregorianMonth(y: number, m: number): number {
  return gregorianToJdn(m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1, 1) - gregorianToJdn(y, m, 1);
}

/** Difference (in days) between Julian and Gregorian calendars on that day. 13 for 1900-03-14…2100-03-13. */
export function calendarOffset(jdn: number): number {
  const j = jdnToJulian(jdn);
  // Interpret the Julian label as if it were Gregorian; the gap is the calendar offset.
  return jdn - gregorianToJdn(j.y, j.m, j.d);
}

/** ISO yyyy-mm-dd (Gregorian) */
export function jdnToIso(jdn: number): string {
  const { y, m, d } = jdnToGregorian(jdn);
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function isoToJdn(iso: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  return gregorianToJdn(Number(m[1]), Number(m[2]), Number(m[3]));
}

/** Converts a JDN to a JS Date at a given local hour/minute. */
export function jdnToDate(jdn: number, hour = 0, minute = 0): Date {
  const { y, m, d } = jdnToGregorian(jdn);
  return new Date(y, m - 1, d, hour, minute, 0, 0);
}

export function clampYear(y: number): number {
  return Math.min(MAX_YEAR, Math.max(MIN_YEAR, y));
}

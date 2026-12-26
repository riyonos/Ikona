/**
 * PaschalionEngine — deterministic, offline computation of the Orthodox
 * Paschal cycle for 1900–2100.
 *
 *  - Orthodox Pascha via the Meeus Julian algorithm (result converted to Gregorian)
 *  - Western Pascha via the Anonymous Gregorian (Meeus/Jones/Butcher) algorithm
 *  - Movable feasts, anchored Sundays/Saturdays, Zadušnice
 *  - Weekly Octoechos tone (Glas 1–8) and Sunday Matins Eothinon (1–11)
 *  - Liturgical week titles
 */
import { ANCHORED_FEASTS, MOVABLE_FEASTS, type AnchoredFeast, type MovableFeast } from '../data/movable';
import type { Bi } from '../data/types';
import { gregorianToJdn, jdnToGregorian, jdnToJulian, julianToJdn, weekday } from './dates';

const paschaCache = new Map<number, number>();
const westernCache = new Map<number, number>();

/** Orthodox Pascha (JDN) for a given Gregorian year — Meeus Julian algorithm. */
export function orthodoxPascha(year: number): number {
  const cached = paschaCache.get(year);
  if (cached !== undefined) return cached;
  const a = year % 4;
  const b = year % 7;
  const c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const day = ((d + e + 114) % 31) + 1;
  const jdn = julianToJdn(year, month, day);
  paschaCache.set(year, jdn);
  return jdn;
}

/** Western (Gregorian) Easter (JDN) — Anonymous Gregorian algorithm. */
export function westernEaster(year: number): number {
  const cached = westernCache.get(year);
  if (cached !== undefined) return cached;
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  const jdn = gregorianToJdn(year, month, day);
  westernCache.set(year, jdn);
  return jdn;
}

/** Pascha governing a given day's Paschal cycle (the most recent Pascha on/before the day's Triodion window). */
export function paschaForYearOf(jdn: number): number {
  return orthodoxPascha(jdnToGregorian(jdn).y);
}

export interface PaschaComparison {
  year: number;
  orthodox: number;
  western: number;
  /** Days between the two (0 = same day) */
  gapDays: number;
  /** Orthodox Pascha expressed in the Julian calendar */
  orthodoxJulian: { m: number; d: number };
}

export function comparePascha(year: number): PaschaComparison {
  const o = orthodoxPascha(year);
  const w = westernEaster(year);
  const j = jdnToJulian(o);
  return { year, orthodox: o, western: w, gapDays: o - w, orthodoxJulian: { m: j.m, d: j.d } };
}

export interface MovableKeyDates {
  pascha: number;
  triodion: number;
  mesopusna: number;
  siropusna: number;
  cleanMonday: number;
  lazarusSaturday: number;
  palmSunday: number;
  greatFriday: number;
  ascension: number;
  pentecost: number;
  allSaints: number;
  apostlesFastStart: number;
  /** Petrovdan — Julian 29 June */
  petrovdan: number;
  zadusnice: { id: string; jdn: number; name: Bi }[];
}

export function keyDates(year: number): MovableKeyDates {
  const p = orthodoxPascha(year);
  const zad: { id: string; jdn: number; name: Bi }[] = [];
  for (const mf of MOVABLE_FEASTS) {
    if (mf.zadusnica) zad.push({ id: mf.id, jdn: p + mf.offset, name: mf.name });
  }
  for (const af of ANCHORED_FEASTS) {
    if (af.zadusnica) zad.push({ id: af.id, jdn: anchoredJdn(af, year), name: af.name });
  }
  zad.sort((a, b) => a.jdn - b.jdn);
  return {
    pascha: p,
    triodion: p - 70,
    mesopusna: p - 56,
    siropusna: p - 49,
    cleanMonday: p - 48,
    lazarusSaturday: p - 8,
    palmSunday: p - 7,
    greatFriday: p - 2,
    ascension: p + 39,
    pentecost: p + 49,
    allSaints: p + 56,
    apostlesFastStart: p + 57,
    petrovdan: julianToJdn(year, 6, 29),
    zadusnice: zad,
  };
}

/**
 * Resolves an anchored feast for the anchor that falls in Gregorian `year`.
 * (Julian Dec 25 = Gregorian Jan 7, so Christmas-anchored Sundays fall in the
 *  preceding December/early January of the same Gregorian year cycle.)
 */
export function anchoredJdn(af: AnchoredFeast, gregorianYear: number): number {
  // Find the Julian-calendar year whose anchor lands in this Gregorian year.
  let anchor = julianToJdn(gregorianYear, af.jm, af.jd);
  if (jdnToGregorian(anchor).y > gregorianYear) anchor = julianToJdn(gregorianYear - 1, af.jm, af.jd);
  let cursor = anchor - 1;
  let found = 0;
  while (true) {
    if (weekday(cursor) === af.weekday) {
      found++;
      if (found === af.nth) return cursor;
    }
    cursor--;
  }
}

export interface MovableHit {
  id: string;
  name: Bi;
  rank: MovableFeast['rank'];
  category: MovableFeast['category'];
  iconQuery: string;
  icon?: string;
  readings?: MovableFeast['readings'];
  zadusnica?: boolean;
}

/** All movable / anchored commemorations that fall on a given day. */
export function movableFeastsOn(jdn: number): MovableHit[] {
  const year = jdnToGregorian(jdn).y;
  const p = orthodoxPascha(year);
  const hits: MovableHit[] = [];
  const off = jdn - p;
  for (const mf of MOVABLE_FEASTS) {
    if (mf.offset === off) hits.push(mf);
  }
  for (const af of ANCHORED_FEASTS) {
    // Christmas anchors land in December (prev. Julian year label) — check both years.
    if (anchoredJdn(af, year) === jdn || anchoredJdn(af, year + 1) === jdn) hits.push(af);
  }
  return hits;
}

/**
 * Weekly Octoechos tone. Tone 1 begins on Thomas Sunday and the cycle of 8
 * runs uninterrupted until Palm Sunday of the following year.
 * Returns null during Bright Week (each day has its own tone).
 */
export function toneFor(jdn: number): number | null {
  const year = jdnToGregorian(jdn).y;
  let p = orthodoxPascha(year);
  if (jdn >= p && jdn < p + 7) return null;
  if (jdn < p) p = orthodoxPascha(year - 1);
  const thomas = p + 7;
  const weeks = Math.floor((jdn - thomas) / 7);
  return (weeks % 8) + 1;
}

/** Sunday Matins resurrectional Gospel number (Eothinon 1–11), or null for non-Sundays / Pascha. */
export function eothinonFor(jdn: number): number | null {
  if (weekday(jdn) !== 0) return null;
  const year = jdnToGregorian(jdn).y;
  const p = orthodoxPascha(year);
  const pentecostarion: Record<number, number> = { 7: 1, 14: 3, 21: 4, 28: 7, 35: 8, 42: 10, 49: 9 };
  const off = jdn - p;
  if (off === 0 || off === -7) return null;
  if (pentecostarion[off] !== undefined) return pentecostarion[off];
  const base = jdn >= p + 56 ? p + 56 : orthodoxPascha(year - 1) + 56;
  return (Math.floor((jdn - base) / 7) % 11) + 1;
}

const ORD_EN = (n: number) => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

/** Human title of the liturgical week (Седмица) a day belongs to. */
export function weekTitle(jdn: number): Bi {
  const year = jdnToGregorian(jdn).y;
  const p = orthodoxPascha(year);
  const off = jdn - p;
  const isSun = weekday(jdn) === 0;

  if (off >= -70 && off < -63) return { sr: 'Седмица митара и фарисеја (трапава)', en: 'Week of the Publican & Pharisee (fast-free)' };
  if (off >= -63 && off < -56) return { sr: 'Седмица блудног сина', en: 'Week of the Prodigal Son' };
  if (off >= -56 && off < -49) return off === -56 ? { sr: 'Месопусна недеља', en: 'Meatfare Sunday' } : { sr: 'Сиропусна (Бела) седмица', en: 'Cheesefare Week' };
  if (off === -49) return { sr: 'Сиропусна недеља – Беле покладе', en: 'Cheesefare (Forgiveness) Sunday' };
  if (off > -49 && off < -7) {
    const w = Math.floor((off + 48) / 7) + 1; // 1..6
    if (isSun) {
      const names: Bi[] = [
        { sr: 'Прва недеља Великог поста – Православља', en: '1st Sunday of Lent – Orthodoxy' },
        { sr: 'Друга недеља Великог поста – Св. Григорија Паламе', en: '2nd Sunday of Lent – St. Gregory Palamas' },
        { sr: 'Трећа недеља Великог поста – Крстопоклона', en: '3rd Sunday of Lent – Veneration of the Cross' },
        { sr: 'Четврта недеља Великог поста – Св. Јована Лествичника', en: '4th Sunday of Lent – St. John Climacus' },
        { sr: 'Пета недеља Великог поста – Св. Марије Египћанке', en: '5th Sunday of Lent – St. Mary of Egypt' },
      ];
      return names[Math.max(0, Math.min(4, Math.floor((off + 42) / 7)))];
    }
    return { sr: `${w}. седмица Великог поста`, en: `${ORD_EN(w)} Week of Great Lent` };
  }
  if (off >= -7 && off < 0) return off === -7 ? { sr: 'Цвети', en: 'Palm Sunday' } : { sr: 'Страсна седмица', en: 'Holy Week' };
  if (off >= 0 && off < 7) return { sr: 'Светла (Васкршња) седмица', en: 'Bright Week' };
  if (off >= 7 && off < 49) {
    const w = Math.floor(off / 7) + 1;
    const sundays: Record<number, Bi> = {
      2: { sr: 'Томина недеља', en: 'Thomas Sunday' },
      3: { sr: 'Недеља Мироносица', en: 'Sunday of the Myrrhbearers' },
      4: { sr: 'Недеља о расслабљеном', en: 'Sunday of the Paralytic' },
      5: { sr: 'Недеља о Самарјанки', en: 'Sunday of the Samaritan Woman' },
      6: { sr: 'Недеља о слепом', en: 'Sunday of the Blind Man' },
      7: { sr: 'Недеља Светих Отаца Првог васељенског сабора', en: 'Sunday of the Fathers of Nicaea' },
    };
    if (isSun && sundays[w]) return sundays[w];
    return { sr: `${w}. седмица по Васкрсу`, en: `${ORD_EN(w)} Week of Pascha` };
  }
  if (off >= 49 && off < 56) return off === 49 ? { sr: 'Педесетница – Тројице', en: 'Pentecost' } : { sr: 'Тројичина седмица (трапава)', en: 'Trinity Week (fast-free)' };

  // Weeks after Pentecost (continuing into the next Gregorian year until the Triodion)
  const pent = off >= 56 ? p + 49 : orthodoxPascha(year - 1) + 49;
  const n = Math.floor((jdn - (pent + 7)) / 7) + 1;
  return isSun
    ? { sr: `${n}. недеља по Духовима`, en: `${ORD_EN(n)} Sunday after Pentecost` }
    : { sr: `${n}. седмица по Духовима`, en: `${ORD_EN(n)} Week after Pentecost` };
}

/** Offset of a day relative to its year's Pascha (negative = before). */
export function paschaOffset(jdn: number): number {
  return jdn - orthodoxPascha(jdnToGregorian(jdn).y);
}

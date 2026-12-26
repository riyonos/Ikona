/**
 * Fasting resolver — determines the exact dietary rule for any day,
 * following the Serbian Orthodox (SPC) calendar practice.
 *
 * Precedence (highest first):
 *   1. Fast-free periods (Trapave sedmice) and Cheesefare week (BELI_MRS)
 *   2. Great Lent / Holy Week special days
 *   3. Single strict fast days (Krstovdan, Usekovanje, Vozdviženje)
 *   4. The four multi-day fasting seasons
 *   5. Regular Wednesday / Friday
 *   …each adjusted by feast relaxations (fish on Great Feasts, oil on Crveno slovo).
 */
import type { Bi, FastType, FeastRank } from '../data/types';
import { jdnToGregorian, jdnToJulian, julianToJdn, weekday } from './dates';
import { orthodoxPascha } from './paschalion';

export type FastSeason =
  | 'NONE'
  | 'WED_FRI'
  | 'GREAT_LENT'
  | 'HOLY_WEEK'
  | 'APOSTLES'
  | 'DORMITION'
  | 'NATIVITY'
  | 'SINGLE'
  | 'SVETKE'
  | 'PUBLICAN'
  | 'CHEESEFARE'
  | 'BRIGHT'
  | 'TRINITY';

export interface FastInfo {
  type: FastType;
  season: FastSeason;
  /** True during Trapave sedmice (fast-free weeks) */
  fastFree: boolean;
  /** True when this is a "fasting day" for notification purposes */
  isFastDay: boolean;
  /** Short explanation of why this rule applies today */
  reason: Bi;
}

/** Strictest → most lenient */
export const FAST_ORDER: FastType[] = ['STROGI_POST', 'SUHOJEDENJE', 'NA_VODI', 'NA_ULJU', 'RIBA', 'BELI_MRS', 'MRS'];

export const FAST_LABELS: Record<FastType, Bi> = {
  MRS: { sr: 'Мрс', en: 'Meat' },
  BELI_MRS: { sr: 'Бели мрс', en: 'Dairy' },
  RIBA: { sr: 'Риба', en: 'Fish' },
  NA_ULJU: { sr: 'На уљу', en: 'Oil' },
  NA_VODI: { sr: 'На води', en: 'Water' },
  SUHOJEDENJE: { sr: 'На води', en: 'Water' },
  STROGI_POST: { sr: 'На води', en: 'Water' },
};

export const FAST_SHORT_LABELS: Record<FastType, Bi> = {
  MRS: { sr: 'Мрс', en: 'Meat' },
  BELI_MRS: { sr: 'Бели мрс', en: 'Dairy' },
  RIBA: { sr: 'Риба', en: 'Fish' },
  NA_ULJU: { sr: 'На уљу', en: 'Oil' },
  NA_VODI: { sr: 'На води', en: 'Water' },
  SUHOJEDENJE: { sr: 'На води', en: 'Water' },
  STROGI_POST: { sr: 'На води', en: 'Water' },
};

function relax(a: FastType, b: FastType): FastType {
  return FAST_ORDER.indexOf(a) >= FAST_ORDER.indexOf(b) ? a : b;
}

export const SEASON_NAMES: Record<FastSeason, Bi> = {
  NONE: { sr: 'Мрсан дан', en: 'Regular day' },
  WED_FRI: { sr: 'Среда и петак', en: 'Wednesday & Friday fast' },
  GREAT_LENT: { sr: 'Васкршњи (Велики) пост', en: 'Great Lent' },
  HOLY_WEEK: { sr: 'Страсна седмица', en: 'Holy Week' },
  APOSTLES: { sr: 'Петровски пост', en: 'Apostles’ Fast' },
  DORMITION: { sr: 'Госпојински пост', en: 'Dormition Fast' },
  NATIVITY: { sr: 'Божићни пост', en: 'Nativity Fast' },
  SINGLE: { sr: 'Једнодневни строги пост', en: 'Single-day strict fast' },
  SVETKE: { sr: 'Божићне светке – трапава седмица', en: 'Christmastide – fast-free' },
  PUBLICAN: { sr: 'Трапава седмица (Митар и фарисеј)', en: 'Fast-free week (Publican & Pharisee)' },
  CHEESEFARE: { sr: 'Бела (сирна) седмица', en: 'Cheesefare Week' },
  BRIGHT: { sr: 'Светла седмица – трапава', en: 'Bright Week – fast-free' },
  TRINITY: { sr: 'Тројичина седмица – трапава', en: 'Trinity Week – fast-free' },
};

export interface FastContext {
  /** Highest rank among the day's fixed commemorations */
  rank: FeastRank;
}

const jkey = (m: number, d: number) => m * 100 + d;

/** Fixed Great Feasts (Julian m*100+d) that relax a fast to fish. */
const FISH_FEASTS = new Set([
  jkey(2, 2), // Sretenje
  jkey(3, 25), // Blagovesti
  jkey(6, 24), // Rođenje sv. Jovana
  jkey(6, 29), // Petrovdan
  jkey(8, 6), // Preobraženje
  jkey(8, 15), // Uspenje
  jkey(9, 8), // Mala Gospojina
  jkey(11, 21), // Vavedenje
  jkey(12, 6), // Sv. Nikola (fish permitted for the slava in the Nativity fast)
]);

/** Fixed feasts that are never fast days (Theophany). */
const NO_FAST_FEASTS = new Set([jkey(1, 6)]);

const R = (sr: string, en: string): Bi => ({ sr, en });

export function resolveFast(jdn: number, ctx: FastContext): FastInfo {
  const wd = weekday(jdn);
  const isWedFri = wd === 3 || wd === 5;
  const isWeekend = wd === 0 || wd === 6;
  const j = jdnToJulian(jdn);
  const jk = jkey(j.m, j.d);
  const year = jdnToGregorian(jdn).y;
  const p = orthodoxPascha(year);
  const off = jdn - p;

  const out = (type: FastType, season: FastSeason, reason: Bi, fastFree = false): FastInfo => ({
    type,
    season,
    fastFree,
    isFastDay: FAST_ORDER.indexOf(type) <= FAST_ORDER.indexOf('RIBA'),
    reason,
  });

  // ── 1. Fast-free periods ───────────────────────────────────────────────
  if ((j.m === 12 && j.d >= 25) || (j.m === 1 && j.d <= 4)) {
    return out('MRS', 'SVETKE', R('Од Божића до Крстовдана нема поста ни средом ни петком.', 'From Christmas until Theophany Eve there is no Wednesday/Friday fast.'), true);
  }
  if (off >= -69 && off <= -64) {
    return out('MRS', 'PUBLICAN', R('Седмица после Недеље о митару и фарисеју је трапава – без поста.', 'The week after the Publican & Pharisee is fast-free.'), true);
  }
  if (off >= -55 && off <= -49) {
    return out('BELI_MRS', 'CHEESEFARE', R('Бела седмица: месо се више не једе, а млечно и јаја су дозвољени сваког дана, и средом и петком.', 'Cheesefare week: meat is set aside, while dairy and eggs are allowed every day, including Wed & Fri.'), true);
  }
  if (off >= 0 && off <= 6) {
    return out('MRS', 'BRIGHT', R('Светла седмица – радост Васкрсења, пост је разрешен свих седам дана.', 'Bright Week – the joy of the Resurrection; no fasting all seven days.'), true);
  }
  if (off >= 50 && off <= 56) {
    return out('MRS', 'TRINITY', R('Седмица после Духова је трапава – без поста.', 'The week after Pentecost is fast-free.'), true);
  }

  // ── 2. Great Lent & Holy Week ──────────────────────────────────────────
  if (off >= -48 && off <= -1) {
    const holy = off >= -6;
    const season: FastSeason = holy ? 'HOLY_WEEK' : 'GREAT_LENT';
    if (jk === jkey(3, 25)) {
      return holy
        ? out('NA_ULJU', season, R('Благовести у Страсној седмици – разрешење на уље и вино.', 'Annunciation in Holy Week – oil and wine permitted.'))
        : out('RIBA', season, R('Благовести – разрешење на рибу и у Великом посту.', 'Annunciation – fish permitted even during Great Lent.'));
    }
    if (off === -2) return out('STROGI_POST', season, R('Велики петак – потпуни пост, без хране до изношења плаштанице.', 'Great Friday – total fast; nothing is eaten, at least until the Epitaphios.'));
    if (off === -1) return out('NA_VODI', season, R('Велика субота – строги пост без уља.', 'Great Saturday – strict fast without oil.'));
    if (off === -3) return out('NA_ULJU', season, R('Велики четвртак – спомен Тајне вечере, уље и вино.', 'Great Thursday – the Mystical Supper; oil and wine.'));
    if (off >= -6 && off <= -4) return out('SUHOJEDENJE', season, R('Страсна седмица – сухоједење: хлеб, сирово воће и поврће.', 'Holy Week – dry eating: bread, raw fruit and vegetables.'));
    if (off === -7) return out('RIBA', season, R('Цвети – разрешење на рибу.', 'Palm Sunday – fish permitted.'));
    if (off === -8) return out('NA_ULJU', season, R('Лазарева субота – уље и вино (по обичају и рибља икра).', 'Lazarus Saturday – oil, wine (and by custom, fish roe).'));
    if (off === -48 || off === -47) return out('STROGI_POST', season, R('Почетак Великог поста – уздржање од сваке хране у прва два дана, ко може.', 'The first days of Great Lent – total abstinence, for those who are able.'));
    if (off >= -46 && off <= -44) return out('SUHOJEDENJE', season, R('Прва седмица поста – сухоједење.', 'First week of Lent – dry eating (xerophagy).'));
    if (isWeekend) return out('NA_ULJU', season, R('Суботом и недељом у Великом посту – уље и вино.', 'Saturdays and Sundays in Lent – oil and wine permitted.'));
    if (jk === jkey(3, 9) || ctx.rank !== 'black') return out('NA_ULJU', season, R('Празник светитеља у посту – разрешење на уље.', 'A saint’s feast during the fast – oil permitted.'));
    return out('NA_VODI', season, R('Радни дан Великог поста – пост на води.', 'A weekday of Great Lent – strict fast without oil.'));
  }

  // ── 3. Single strict fast days ─────────────────────────────────────────
  if (jk === jkey(1, 5)) {
    return isWeekend
      ? out('NA_ULJU', 'SINGLE', R('Крстовдан у суботу/недељу – пост на уљу.', 'Theophany Eve on a weekend – oil permitted.'))
      : out('NA_VODI', 'SINGLE', R('Крстовдан – строги пост уочи Богојављења.', 'Theophany Eve (Krstovdan) – strict fast.'));
  }
  if (jk === jkey(8, 29)) {
    return isWeekend
      ? out('NA_ULJU', 'SINGLE', R('Усековање главе Св. Јована – пост на уљу (викенд).', 'Beheading of St. John – oil permitted (weekend).'))
      : out('NA_VODI', 'SINGLE', R('Усековање главе Св. Јована Крститеља – строги пост.', 'Beheading of St. John the Baptist – strict fast.'));
  }
  if (jk === jkey(9, 14)) {
    return out('NA_ULJU', 'SINGLE', R('Воздвижење Часног Крста – строги пост, уз разрешење на уље.', 'Elevation of the Cross – strict fast with oil permitted.'));
  }

  // ── 4. Multi-day fasting seasons ───────────────────────────────────────
  // Apostles' Fast: Monday after All Saints → Julian 28 June
  const apStart = p + 57;
  const apEnd = julianToJdn(year, 6, 28);
  if (jdn >= apStart && jdn <= apEnd) {
    let t: FastType = wd === 3 || wd === 5 ? 'NA_VODI' : wd === 1 ? 'NA_ULJU' : 'RIBA';
    if (FISH_FEASTS.has(jk)) t = relax(t, 'RIBA');
    else if (ctx.rank !== 'black') t = relax(t, 'NA_ULJU');
    return out(t, 'APOSTLES', R(
      t === 'RIBA' ? 'Петровски пост – уторком, четвртком, суботом и недељом риба.' : t === 'NA_ULJU' ? 'Петровски пост – пост на уљу.' : 'Петровски пост – среда и петак на води.',
      t === 'RIBA' ? 'Apostles’ Fast – fish on Tue, Thu, Sat and Sun.' : t === 'NA_ULJU' ? 'Apostles’ Fast – oil permitted.' : 'Apostles’ Fast – Wednesday/Friday without oil.',
    ));
  }

  // Dormition Fast: Julian 1–14 August
  if (j.m === 8 && j.d >= 1 && j.d <= 14) {
    if (jk === jkey(8, 6)) return out('RIBA', 'DORMITION', R('Преображење – разрешење на рибу у Госпојинском посту.', 'Transfiguration – fish permitted during the Dormition Fast.'));
    let t: FastType = isWeekend ? 'NA_ULJU' : 'NA_VODI';
    if (ctx.rank !== 'black') t = relax(t, 'NA_ULJU');
    return out(t, 'DORMITION', R(
      t === 'NA_ULJU' ? 'Госпојински пост – суботом, недељом и на празник уље и вино.' : 'Госпојински пост – строги пост, на води.',
      t === 'NA_ULJU' ? 'Dormition Fast – oil and wine on weekends and feasts.' : 'Dormition Fast – strict, without oil.',
    ));
  }

  // Nativity Fast: Julian 15 November – 24 December
  if ((j.m === 11 && j.d >= 15) || (j.m === 12 && j.d <= 24)) {
    let t: FastType;
    let reason: Bi;
    if (j.m === 12 && j.d === 24) {
      t = isWeekend ? 'NA_ULJU' : 'NA_VODI';
      reason = R('Бадњи дан – строги пост уочи Божића.', 'Christmas Eve (Badnji dan) – strict fast.');
    } else if (j.m === 12 && j.d >= 20) {
      t = isWeekend ? 'NA_ULJU' : 'NA_VODI';
      reason = R('Последњи дани Божићног поста – строжи пост.', 'Final days of the Nativity Fast – stricter fasting.');
    } else if (j.m === 12 && j.d >= 7) {
      t = isWeekend ? 'RIBA' : wd === 2 || wd === 4 ? 'NA_ULJU' : 'NA_VODI';
      reason = R('Божићни пост – риба само суботом и недељом.', 'Nativity Fast – fish only on Saturdays and Sundays.');
    } else {
      t = isWedFri ? 'NA_VODI' : wd === 1 ? 'NA_ULJU' : 'RIBA';
      reason = R('Божићни пост – риба уторком, четвртком, суботом и недељом.', 'Nativity Fast – fish on Tue, Thu, Sat and Sun.');
    }
    if (FISH_FEASTS.has(jk)) {
      t = relax(t, 'RIBA');
      reason = R('Празник у Божићном посту – разрешење на рибу.', 'Feast during the Nativity Fast – fish permitted.');
    } else if (ctx.rank !== 'black' && !(j.m === 12 && j.d === 24)) {
      t = relax(t, isWedFri ? 'NA_ULJU' : 'RIBA');
    }
    return out(t, 'NATIVITY', reason);
  }

  // ── 5. Regular Wednesday & Friday ──────────────────────────────────────
  if (isWedFri) {
    if (NO_FAST_FEASTS.has(jk)) return out('MRS', 'NONE', R('Богојављење – нема поста.', 'Theophany – no fast.'));
    if (FISH_FEASTS.has(jk) || ctx.rank === 'great') return out('RIBA', 'WED_FRI', R('Велики празник у среду/петак – разрешење на рибу.', 'Great Feast on Wednesday/Friday – fish permitted.'));
    if (ctx.rank === 'red') return out('NA_ULJU', 'WED_FRI', R('Црвено слово у среду/петак – разрешење на уље и вино.', 'Red-letter feast on Wednesday/Friday – oil and wine permitted.'));
    return out(
      'NA_VODI',
      'WED_FRI',
      wd === 3
        ? R('Среда – спомен издаје Христове; пост на води.', 'Wednesday – remembering the betrayal of Christ; fast without oil.')
        : R('Петак – спомен страдања Христовог; пост на води.', 'Friday – remembering the Crucifixion; fast without oil.'),
    );
  }

  return out('MRS', 'NONE', R('Мрсан дан – нема поста.', 'Regular day – no fasting.'));
}

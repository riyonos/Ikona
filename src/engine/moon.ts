import type { Bi } from '../data/types';

const SYNODIC = 29.530588853;
/** JDN (fractional) of the reference new moon 2000-01-06 18:14 UTC */
const REF_NEW_MOON = 2451550.26;

export interface MoonInfo {
  /** 0..7: new, waxing crescent, first quarter, waxing gibbous, full, waning gibbous, last quarter, waning crescent */
  index: number;
  /** Age in days since new moon */
  age: number;
  /** 0..1 illuminated fraction */
  illumination: number;
  name: Bi;
}

const NAMES: Bi[] = [
  { sr: 'Млад месец', en: 'New Moon' },
  { sr: 'Растући срп', en: 'Waxing Crescent' },
  { sr: 'Прва четврт', en: 'First Quarter' },
  { sr: 'Растући месец', en: 'Waxing Gibbous' },
  { sr: 'Пун месец', en: 'Full Moon' },
  { sr: 'Опадајући месец', en: 'Waning Gibbous' },
  { sr: 'Последња четврт', en: 'Last Quarter' },
  { sr: 'Опадајући срп', en: 'Waning Crescent' },
];

/** Moon phase at local noon of the given day. */
export function moonPhase(jdn: number): MoonInfo {
  const age = (((jdn - REF_NEW_MOON) % SYNODIC) + SYNODIC) % SYNODIC;
  const index = Math.floor((age / SYNODIC) * 8 + 0.5) % 8;
  const illumination = (1 - Math.cos((2 * Math.PI * age) / SYNODIC)) / 2;
  return { index, age, illumination, name: NAMES[index] };
}

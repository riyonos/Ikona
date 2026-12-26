import type { Bi } from '../data/types';
import type { YMD } from '../engine/dates';
import { localizeBi, type AppScript } from './transliterate';

export const MONTHS_LONG: Bi[] = [
  { sr: 'Јануар', en: 'January' },
  { sr: 'Фебруар', en: 'February' },
  { sr: 'Март', en: 'March' },
  { sr: 'Април', en: 'April' },
  { sr: 'Мај', en: 'May' },
  { sr: 'Јун', en: 'June' },
  { sr: 'Јул', en: 'July' },
  { sr: 'Август', en: 'August' },
  { sr: 'Септембар', en: 'September' },
  { sr: 'Октобар', en: 'October' },
  { sr: 'Новембар', en: 'November' },
  { sr: 'Децембар', en: 'December' },
];

export const MONTHS_SHORT: Bi[] = [
  { sr: 'јан', en: 'Jan' },
  { sr: 'феб', en: 'Feb' },
  { sr: 'мар', en: 'Mar' },
  { sr: 'апр', en: 'Apr' },
  { sr: 'мај', en: 'May' },
  { sr: 'јун', en: 'Jun' },
  { sr: 'јул', en: 'Jul' },
  { sr: 'авг', en: 'Aug' },
  { sr: 'сеп', en: 'Sep' },
  { sr: 'окт', en: 'Oct' },
  { sr: 'нов', en: 'Nov' },
  { sr: 'дец', en: 'Dec' },
];

export const WEEKDAYS_LONG: Bi[] = [
  { sr: 'Недеља', en: 'Sunday' },
  { sr: 'Понедељак', en: 'Monday' },
  { sr: 'Уторак', en: 'Tuesday' },
  { sr: 'Среда', en: 'Wednesday' },
  { sr: 'Четвртак', en: 'Thursday' },
  { sr: 'Петак', en: 'Friday' },
  { sr: 'Субота', en: 'Saturday' },
];

export const WEEKDAYS_SHORT: Bi[] = [
  { sr: 'Нед', en: 'Sun' },
  { sr: 'Пон', en: 'Mon' },
  { sr: 'Уто', en: 'Tue' },
  { sr: 'Сре', en: 'Wed' },
  { sr: 'Чет', en: 'Thu' },
  { sr: 'Пет', en: 'Fri' },
  { sr: 'Суб', en: 'Sat' },
];

export function formatYMD(ymd: YMD, script: AppScript, short = false): string {
  const m = localizeBi((short ? MONTHS_SHORT : MONTHS_LONG)[ymd.m - 1], script);
  if (script === 'en') {
    return `${m} ${ymd.d}, ${ymd.y}`;
  }
  return `${ymd.d}. ${m.toLowerCase()} ${ymd.y}.`;
}

export function formatDayMonth(m: number, d: number, script: AppScript, short = true): string {
  const mStr = localizeBi((short ? MONTHS_SHORT : MONTHS_LONG)[m - 1], script);
  if (script === 'en') return `${mStr} ${d}`;
  return `${d}. ${mStr.toLowerCase()}`;
}

export const UI_STRINGS = {
  appName: { sr: 'ИКОНА', en: 'IKONA' },
  appTitle: { sr: 'ИКОНА', en: 'IKONA' },
  appSubtitle: { sr: 'Православни календар и молитвеник', en: 'Orthodox Liturgical Calendar & Atlas' },
  tabToday: { sr: 'Данас', en: 'Today' },
  tabCalendar: { sr: 'Календар', en: 'Calendar' },
  tabSlava: { sr: 'Слава', en: 'Slava' },
  tabPrayers: { sr: 'Молитвеник', en: 'Prayers' },
  tabAtlas: { sr: 'Светитељи', en: 'Saints' },
  tabMap: { sr: 'Мапа', en: 'Map' },
  newStyle: { sr: 'Нови (грегоријански)', en: 'New Style (Gregorian)' },
  oldStyle: { sr: 'Стари (јулијански)', en: 'Old Style (Julian)' },
  toneLabel: { sr: 'Глас', en: 'Tone' },
  brightWeekTone: { sr: 'Светла седмица', en: 'Bright Week' },
  crvenoSlovo: { sr: 'Црвено слово', en: 'Red Letter Feast' },
  greatFeast: { sr: 'Велики празник', en: 'Great Feast' },
  zadusniceBadge: { sr: 'Задушнице', en: 'Zadušnice (All Souls)' },
  mySlava: { sr: 'Моја Крсна слава', en: 'My Family Slava' },
  myNameDay: { sr: 'Мој имендан', en: 'My Name Day' },
  otherSaintsToday: { sr: 'Остали светитељи дана', en: 'Also Commemorated Today' },
  readingsTitle: { sr: 'Дневна богослужбена читања', en: 'Liturgical Readings by Service' },
  matins: { sr: 'Јутрење', en: 'Matins' },
  liturgy: { sr: 'Литургија', en: 'Liturgy' },
  vespers: { sr: 'Вечерње', en: 'Vespers' },
  apostleLabel: { sr: 'Апостол', en: 'Epistle (Apostol)' },
  gospelLabel: { sr: 'Јеванђеље', en: 'Gospel' },
  prologueTitle: { sr: 'Охридски пролог – Житије и расуђивање', en: 'Prologue of Ohrid – Life & Reflection' },
  lifeLabel: { sr: 'Житије светих', en: 'Life of the Saint' },
  hymnOfPraiseLabel: { sr: 'Песма похвална', en: 'Hymn of Praise' },
  reflectionLabel: { sr: 'Расуђивање', en: 'Spiritual Reflection' },
  troparionLabel: { sr: 'Тропар', en: 'Troparion' },
  kontakionLabel: { sr: 'Кондак', en: 'Kontakion' },
  tapForFastGuide: { sr: 'Додирни за водич кроз пост', en: 'Tap for Fasting Guide' },
  jumpToToday: { sr: 'Данас', en: 'Today' },
  paschalionTitle: { sr: 'Пасхалија', en: 'Paschalion' },
} as const;

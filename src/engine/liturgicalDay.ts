/**
 * Liturgical day aggregator (`getDayInfo`) — combines:
 *   - Gregorian & Julian dates + weekday
 *   - Paschalion movable feasts & weekly Tone / Eothinon
 *   - Fixed Menaion saints from `saints.json` (with fallback synthesized commemoration
 *     so every single calendar day of the year has a primary commemoration)
 *   - Automated Fasting & Trapave sedmice resolution
 *   - Service readings (Matins, Liturgy Apostle & Gospel, Vespers)
 *   - Daily Troparia & Kontakia
 */
import { HYMNS } from '../data/hymns';
import { COMMON_READINGS_BY_CATEGORY, PASSAGE_BY_ID } from '../data/passages';
import rawSaints from '../data/saints.json';
import type { Bi, FeastRank, Hymn, Passage, SaintCategory, SaintEntry } from '../data/types';
import { jdnToGregorian, jdnToJulian, weekday, type YMD } from './dates';
import { resolveFast, type FastInfo } from './fasting';
import { moonPhase, type MoonInfo } from './moon';
import { eothinonFor, movableFeastsOn, toneFor, weekTitle, type MovableHit } from './paschalion';

export const ALL_SAINTS: SaintEntry[] = rawSaints as SaintEntry[];
export const KRSNE_SLAVE: SaintEntry[] = ALL_SAINTS.filter((s) => s.slava);

const SAINTS_BY_JKEY = new Map<number, SaintEntry[]>();
for (const s of ALL_SAINTS) {
  const k = s.jm * 100 + s.jd;
  const list = SAINTS_BY_JKEY.get(k) ?? [];
  list.push(s);
  SAINTS_BY_JKEY.set(k, list);
}
for (const list of SAINTS_BY_JKEY.values()) {
  list.sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
}

const RANK_SCORE: Record<FeastRank, number> = { great: 3, red: 2, black: 1 };

const WEEKDAY_SAINTS: { name: Bi; category: SaintCategory; iconQuery: string; icon: string }[] = [
  { name: { sr: 'Васкрсење Господње – Недеља', en: 'The Resurrection of the Lord – Sunday' }, category: 'lord', iconQuery: 'Anastasis Byzantine icon', icon: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/ResurrectionYaroslavlSchool.jpg/500px-ResurrectionYaroslavlSchool.jpg' },
  { name: { sr: 'Сабор Светих Небеских Сила Бестелесних (Понедељак)', en: 'Synaxis of the Bodiless Powers of Heaven (Monday)' }, category: 'angels', iconQuery: 'Archangel Michael Byzantine icon', icon: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Saint_Michael_%28Yaroslavl%2C_13th_c.%2C_GTG%29.jpg/500px-Saint_Michael_%28Yaroslavl%2C_13th_c.%2C_GTG%29.jpg' },
  { name: { sr: 'Свети Јован Претеча и Крститељ Господњи (Уторак)', en: 'Saint Jovan Preteča i Krstitelj (Tuesday)' }, category: 'baptist', iconQuery: 'Saint John the Baptist icon', icon: 'https://upload.wikimedia.org/wikipedia/commons/4/41/John_the_Baptist_%2815th_c.%2C_Rublev_museum%29_detail.jpg' },
  { name: { sr: 'Пресвета Богородица и Часни Крст Господњи (Среда)', en: 'The Most Holy Theotokos and the Precious Cross (Wednesday)' }, category: 'theotokos', iconQuery: 'Theotokos Hodegetria Byzantine icon', icon: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Mary_%26_Child_Icon_Sinai_13th_century.jpg/960px-Mary_%26_Child_Icon_Sinai_13th_century.jpg' },
  { name: { sr: 'Свети славни Апостоли и Свети Николај Чудотворац (Четвртак)', en: 'The Holy Apostles and Saint Nikolaj the Wonderworker (Thursday)' }, category: 'apostle', iconQuery: 'Saint Nicholas Byzantine icon', icon: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Icon_c_1500_St_Nicholas.JPG/500px-Icon_c_1500_St_Nicholas.JPG' },
  { name: { sr: 'Часни и Животворни Крст Господњи (Петак)', en: 'The Precious and Life-Giving Cross of the Lord (Friday)' }, category: 'lord', iconQuery: 'Crucifixion Byzantine icon', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Feast_of_the_Cross_Nouharad_Last_XV_c.jpg' },
  { name: { sr: 'Сви Свети Мученици и Преподобни Оци, и помен упокојених (Субота)', en: 'All Holy Martyrs, Venerable Fathers, and Commemoration of the Departed (Saturday)' }, category: 'martyr', iconQuery: 'All Saints Orthodox icon', icon: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Twelve_Apostles.jpg/500px-Twelve_Apostles.jpg' },
];

export interface ResolvedReadings {
  matins?: Passage;
  apostle?: Passage;
  gospel?: Passage;
  vespers: Passage[];
}

export interface DayLiturgicalInfo {
  jdn: number;
  gregorian: YMD;
  julian: YMD;
  weekday: number; // 0 = Sun .. 6 = Sat
  weekTitle: Bi;
  tone: number | null;
  eothinon: number | null;
  moon: MoonInfo;
  rank: FeastRank;
  isCrvenoSlovo: boolean;
  isZadusnica: boolean;
  movable: MovableHit[];
  saints: SaintEntry[];
  primarySaint: SaintEntry;
  secondarySaints: SaintEntry[];
  fast: FastInfo;
  readings: ResolvedReadings;
  hymns: Hymn[];
  prologue: {
    life: Bi;
    hymn: Bi;
    reflection: Bi;
  };
}

export function getDayInfo(jdn: number): DayLiturgicalInfo {
  const gregorian = jdnToGregorian(jdn);
  const julian = jdnToJulian(jdn);
  const wd = weekday(jdn);
  const wTitle = weekTitle(jdn);
  const tone = toneFor(jdn);
  const eoth = eothinonFor(jdn);
  const moon = moonPhase(jdn);

  const movable = movableFeastsOn(jdn);
  const fixedSaints = SAINTS_BY_JKEY.get(julian.m * 100 + julian.d) ?? [];

  // Convert movable feasts into synthesized SaintEntry items so they participate in hero display
  const movableAsSaints: SaintEntry[] = movable.map((m) => ({
    id: m.id,
    jm: julian.m,
    jd: julian.d,
    name: m.name,
    rank: m.rank,
    category: m.category,
    priority: m.rank === 'great' ? 15 : m.rank === 'red' ? 11 : 7,
    iconQuery: m.iconQuery,
    icon: m.icon,
    readings: m.readings,
  }));

  const combined = [...movableAsSaints, ...fixedSaints].sort(
    (a, b) => RANK_SCORE[b.rank] - RANK_SCORE[a.rank] || (b.priority ?? 0) - (a.priority ?? 0),
  );

  const fallbackMeta = WEEKDAY_SAINTS[wd];
  const fallbackSaint: SaintEntry = {
    id: `weekday-${wd}-${julian.m}-${julian.d}`,
    jm: julian.m,
    jd: julian.d,
    name: fallbackMeta.name,
    rank: wd === 0 ? 'red' : 'black',
    category: fallbackMeta.category,
    iconQuery: fallbackMeta.iconQuery,
    icon: fallbackMeta.icon,
  };

  const primarySaint = combined[0] ?? fallbackSaint;
  const secondarySaints = combined.slice(1);

  let topRank: FeastRank = 'black';
  for (const item of combined) {
    if (RANK_SCORE[item.rank] > RANK_SCORE[topRank]) topRank = item.rank;
  }

  const isCrvenoSlovo = topRank === 'great' || topRank === 'red' || wd === 0;
  const isZadusnica = movable.some((m) => m.zadusnica);

  const fast = resolveFast(jdn, { rank: topRank });

  // Resolve Readings
  const rRefs = primarySaint.readings ?? COMMON_READINGS_BY_CATEGORY[primarySaint.category];
  const matinsId = wd === 0 && eoth ? `eothinon-${eoth}` : rRefs.matins ?? COMMON_READINGS_BY_CATEGORY[primarySaint.category].matins;
  const apostleId = rRefs.apostle ?? COMMON_READINGS_BY_CATEGORY[primarySaint.category].apostle;
  const gospelId = rRefs.gospel ?? COMMON_READINGS_BY_CATEGORY[primarySaint.category].gospel;
  const vespersIds = rRefs.vespers ?? COMMON_READINGS_BY_CATEGORY[primarySaint.category].vespers ?? ['wis-3-1-9'];

  const readings: ResolvedReadings = {
    matins: matinsId ? PASSAGE_BY_ID[matinsId] : undefined,
    apostle: apostleId ? PASSAGE_BY_ID[apostleId] : undefined,
    gospel: gospelId ? PASSAGE_BY_ID[gospelId] : undefined,
    vespers: vespersIds.map((id) => PASSAGE_BY_ID[id]).filter((p): p is Passage => Boolean(p)),
  };

  // Resolve Hymns (Troparion & Kontakion)
  const hymns: Hymn[] = [];
  if (wd === 0 && tone) {
    const rt = HYMNS.find((h) => h.id === `res-trop-${tone}`);
    const rk = HYMNS.find((h) => h.id === `res-kont-${tone}`);
    if (rt) hymns.push(rt);
    if (rk) hymns.push(rk);
  }
  for (const item of combined) {
    const matched = HYMNS.filter((h) => h.refId === item.id);
    for (const m of matched) {
      if (!hymns.some((existing) => existing.id === m.id)) hymns.push(m);
    }
  }
  if (hymns.length === 0 && primarySaint.troparion) {
    hymns.push({
      id: `inline-trop-${primarySaint.id}`,
      kind: 'troparion',
      tone: primarySaint.tone ?? tone ?? 4,
      feast: primarySaint.name,
      feastType: 'saint',
      text: primarySaint.troparion,
    });
  }
  if (hymns.length === 0) {
    const t = tone ?? 1;
    const rt = HYMNS.find((h) => h.id === `res-trop-${t}`);
    if (rt) hymns.push(rt);
  }

  // Resolve Prologue of Ohrid life, hymn of praise, and reflection
  const prologue = {
    life: primarySaint.life ?? {
      sr: `${primarySaint.name.sr}.\n\nОвога дана Света Православна Црква молитвено прославља спомен угодника Божијих који својим животом, вером, трпљењем и љубављу посведочише Јеванђеље Христово и наследише непролазно Царство Небеско. Њиховим светим молитвама нека Господ укрепи и спасе душе наше.`,
      en: `${primarySaint.name.en}.\n\nOn this day the Holy Orthodox Church prayerfully commemorates the saints of God who by their life, faith, patience, and love bore witness to the Gospel of Christ and inherited the unfading Kingdom of Heaven. Through their holy prayers may the Lord strengthen and save our souls.`,
    },
    hymn: primarySaint.hymn ?? {
      sr: 'Свети угодници Божији у небеској слави,\nМолите се Христу за род хришћански,\nДа у миру, покајању и љубави чистој\nПрославимо Пресвету Тројицу у векове!',
      en: 'O holy saints of God in heavenly glory,\nPray unto Christ for the Christian people,\nThat in peace, repentance, and pure love\nWe may glorify the Most Holy Trinity forever!',
    },
    reflection: primarySaint.reflection ?? {
      sr: 'Сваки дан у црквеном календару јесте живо јеванђеље и позив да, гледајући на подвиг светитеља, очистимо срце молитвом, праштањем и милосрђем.',
      en: 'Every day of the Church calendar is a living Gospel and a call to purify our hearts through prayer, forgiveness, and mercy as we behold the example of the saints.',
    },
  };

  return {
    jdn,
    gregorian,
    julian,
    weekday: wd,
    weekTitle: wTitle,
    tone,
    eothinon: eoth,
    moon,
    rank: topRank,
    isCrvenoSlovo,
    isZadusnica,
    movable,
    saints: combined.length > 0 ? combined : [fallbackSaint],
    primarySaint,
    secondarySaints,
    fast,
    readings,
    hymns,
    prologue,
  };
}

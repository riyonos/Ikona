import type { Bi, FeastRank, ReadingRefs, SaintCategory } from './types';

/**
 * Movable feasts of the Paschal cycle (Triodion / Pentecostarion).
 * `offset` is the number of days relative to Orthodox Pascha.
 */
export interface MovableFeast {
  id: string;
  offset: number;
  name: Bi;
  rank: FeastRank;
  category: SaintCategory;
  iconQuery: string;
  icon?: string;
  readings?: ReadingRefs;
  /** Marks one of the four annual Zadušnice */
  zadusnica?: boolean;
}

const ICONS = {
  christPantocrator: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Christ_enthroned_and_the_three_hierarchs.tif/lossy-page1-960px-Christ_enthroned_and_the_three_hierarchs.tif.jpg',
  anastasis: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/ResurrectionYaroslavlSchool.jpg/500px-ResurrectionYaroslavlSchool.jpg',
  palmSunday: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/%D0%92%D1%85%D0%BE%D0%B4_%D0%93%D0%BE%D1%81%D0%BF%D0%BE%D0%B4%D0%B5%D0%BD%D1%8C_%D0%B2_%D0%98%D0%B5%D1%80%D1%83%D1%81%D0%B0%D0%BB%D0%B8%D0%BC_XIV.jpg/500px-%D0%92%D1%85%D0%BE%D0%B4_%D0%93%D0%BE%D1%81%D0%BF%D0%BE%D0%B4%D0%B5%D0%BD%D1%8C_%D0%B2_%D0%98%D0%B5%D1%80%D1%83%D1%81%D0%B0%D0%BB%D0%B8%D0%BC_XIV.jpg',
  lazarusSaturday: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/%D0%A1%D0%B2%D1%98%D0%B5%D1%82%D0%BB%D0%BE%D0%BF%D0%B8%D1%81_%D0%BC%D0%BE%D0%B7%D0%B0%D0%B8%D0%BA%D0%B0_%D0%BA%D0%BE%D1%98%D0%B8_%D0%BF%D1%80%D0%B8%D0%BA%D0%B0%D0%B7%D1%83%D1%98%D0%B5_%D1%87%D0%B5%D1%82%D0%B2%D0%B5%D1%80%D0%BE%D0%B4%D0%BD%D0%B5%D0%B2%D0%BD%D0%BE%D0%B3_%D0%9B%D0%B0%D0%B7%D0%B0%D1%80%D0%B0_%D0%B8%D0%B7_%D0%92%D0%B8%D1%82%D0%B0%D0%BD%D0%B8%D1%98%D0%B5%2C_%D0%A5%D1%80%D0%B0%D0%BC_%D0%A1%D0%B2._%D0%A1%D0%B0%D0%B2%D0%B5%2C_%D0%91%D0%B8%D0%BE%D0%B3%D1%80%D0%B0%D0%B4.jpg/500px-thumbnail.jpg',
  crucifixion: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Meister_der_Schule_von_Nowgorod_002.jpg/500px-Meister_der_Schule_von_Nowgorod_002.jpg',
  preciousCross: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Feast_of_the_Cross_Nouharad_Last_XV_c.jpg',
  mysticalSupper: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Communion_of_the_Apostles_Transfiguration_Cathedral_%28Mirozh_monastery%2C_Pskov%29.jpg/500px-Communion_of_the_Apostles_Transfiguration_Cathedral_%28Mirozh_monastery%2C_Pskov%29.jpg',
  triumphOfOrthodoxy: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/The_Restoration_of_the_Icons_-_Google_Art_Project.jpg/500px-The_Restoration_of_the_Icons_-_Google_Art_Project.jpg',
  thomasSunday: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/The_confession_of_Saint_Thomas_%28icon%29.jpg/500px-The_confession_of_Saint_Thomas_%28icon%29.jpg',
  myrrhbearers: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Zheny_mironosicy_u_Groba_Gospodnja.jpg/500px-Zheny_mironosicy_u_Groba_Gospodnja.jpg',
  midPentecost: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Prepoloveniye_%28meso-pentecost%29.png',
  ascension: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Ascension_%281410-20s%2C_GTG%29.jpg/500px-Ascension_%281410-20s%2C_GTG%29.jpg',
  trinity: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Russian_-_Great_Deesis_with_Prophets_-_Walters_37625.jpg/960px-Russian_-_Great_Deesis_with_Prophets_-_Walters_37625.jpg',
  stTheodore: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Saint_Theodore_Tiro_from_Candia.jpg',
  stDemetrius: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Dimitar_Molerov_Saint_Demetrius_Icon_1860_Saint_Demetrius_Church_Teshovo_Detail.jpg',
  theotokos: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Mary_%26_Child_Icon_Sinai_13th_century.jpg/960px-Mary_%26_Child_Icon_Sinai_13th_century.jpg',
  apostles: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Twelve_Apostles.jpg/500px-Twelve_Apostles.jpg',
};

export const MOVABLE_FEASTS: MovableFeast[] = [
  {
    id: 'triod-mytar',
    offset: -70,
    name: { sr: 'Недеља о митару и фарисеју – почетак Триода', en: 'Sunday of the Publican and the Pharisee – Triodion begins' },
    rank: 'black',
    category: 'lord',
    iconQuery: 'Publican and Pharisee icon',
    icon: ICONS.christPantocrator,
    readings: { apostle: '2tim-3-10-15', gospel: 'lk-18-10-14' },
  },
  {
    id: 'triod-bludni',
    offset: -63,
    name: { sr: 'Недеља о блудном сину', en: 'Sunday of the Prodigal Son' },
    rank: 'black',
    category: 'lord',
    iconQuery: 'Prodigal Son Orthodox icon',
    icon: ICONS.christPantocrator,
    readings: { apostle: '1cor-6-12-20', gospel: 'lk-15-11-32' },
  },
  {
    id: 'zimske-zadusnice',
    offset: -57,
    name: { sr: 'Зимске задушнице – Месопусна субота', en: 'Zimske Zadušnice – Meatfare Saturday of Souls' },
    rank: 'black',
    category: 'righteous',
    iconQuery: 'Second Coming Orthodox icon',
    icon: ICONS.anastasis,
    zadusnica: true,
  },
  {
    id: 'mesopusna',
    offset: -56,
    name: { sr: 'Месопусна недеља – о Страшном суду', en: 'Mesopusna Nedelja – Meatfare Sunday of the Last Judgment' },
    rank: 'black',
    category: 'lord',
    iconQuery: 'Last Judgment Byzantine icon',
    icon: ICONS.christPantocrator,
    readings: { apostle: '1cor-8-8-9-2', gospel: 'mt-25-31-46' },
  },
  {
    id: 'siropusna',
    offset: -49,
    name: { sr: 'Сиропусна (Бела) недеља – Беле покладе, Праштање', en: 'Bela Nedelja (Bele Poklade) – Forgiveness Sunday' },
    rank: 'black',
    category: 'lord',
    iconQuery: 'Expulsion from Paradise Orthodox icon',
    icon: ICONS.christPantocrator,
    readings: { apostle: 'rom-13-11-14', gospel: 'mt-6-14-21' },
  },
  {
    id: 'cisti-ponedeljak',
    offset: -48,
    name: { sr: 'Чисти понедељак – почетак Великог поста', en: 'Čisti Ponedeljak – Clean Monday (Great Lent begins)' },
    rank: 'black',
    category: 'lord',
    iconQuery: 'Great Lent Orthodox icon',
    icon: ICONS.christPantocrator,
  },
  {
    id: 'todorova-subota',
    offset: -43,
    name: { sr: 'Тодорова субота – Св. Теодор Тирон', en: 'Todorova Subota – Saint Teodor Tiron' },
    rank: 'red',
    category: 'greatmartyr',
    iconQuery: 'Saint Theodore Tyron icon',
    icon: ICONS.stTheodore,
  },
  {
    id: 'nedelja-pravoslavlja',
    offset: -42,
    name: { sr: 'Недеља Православља', en: 'Nedelja Pravoslavlja – Sunday of Orthodoxy' },
    rank: 'red',
    category: 'lord',
    iconQuery: 'Triumph of Orthodoxy icon',
    icon: ICONS.triumphOfOrthodoxy,
    readings: { apostle: 'heb-11-24-40', gospel: 'jn-1-43-51' },
  },
  {
    id: 'krstopoklona',
    offset: -28,
    name: { sr: 'Крстопоклона недеља', en: 'Krstopoklona Nedelja – Veneration of the Cross' },
    rank: 'red',
    category: 'lord',
    iconQuery: 'Veneration of the Cross icon',
    icon: ICONS.preciousCross,
    readings: { apostle: 'heb-4-14-5-6', gospel: 'mk-8-34-9-1' },
  },
  {
    id: 'lazareva-subota',
    offset: -8,
    name: { sr: 'Лазарева субота – Врбица', en: 'Lazareva Subota – Vrbica' },
    rank: 'red',
    category: 'lord',
    iconQuery: 'Raising of Lazarus Byzantine icon',
    icon: ICONS.lazarusSaturday,
    readings: { apostle: 'heb-12-28-13-8', gospel: 'jn-11-1-45' },
  },
  {
    id: 'cveti',
    offset: -7,
    name: { sr: 'Цвети – Улазак Господа Исуса Христа у Јерусалим', en: 'Cveti – Entry of Our Lord into Jerusalem (Palm Sunday)' },
    rank: 'great',
    category: 'lord',
    iconQuery: 'Entry into Jerusalem Byzantine icon',
    icon: ICONS.palmSunday,
    readings: { apostle: 'phil-4-4-9', gospel: 'jn-12-1-18' },
  },
  {
    id: 'veliki-ponedeljak',
    offset: -6,
    name: { sr: 'Велики понедељак – Страсна седмица', en: 'Veliki Ponedeljak – Great and Holy Monday' },
    rank: 'black',
    category: 'lord',
    iconQuery: 'Bridegroom icon Orthodox',
    icon: ICONS.christPantocrator,
  },
  {
    id: 'veliki-cetvrtak',
    offset: -3,
    name: { sr: 'Велики четвртак – Тајна вечера', en: 'Veliki Četvrtak – Great and Holy Thursday (Mystical Supper)' },
    rank: 'red',
    category: 'lord',
    iconQuery: 'Last Supper Byzantine icon',
    icon: ICONS.mysticalSupper,
    readings: { apostle: '1cor-11-23-32', gospel: 'mt-26-1-20' },
  },
  {
    id: 'veliki-petak',
    offset: -2,
    name: { sr: 'Велики петак – Страдање Господње', en: 'Veliki Petak – Great and Holy Friday (Passion of the Lord)' },
    rank: 'red',
    category: 'lord',
    iconQuery: 'Crucifixion Byzantine icon',
    icon: ICONS.crucifixion,
    readings: { gospel: 'jn-19-25-37', vespers: ['is-52-13-54-1'] },
  },
  {
    id: 'velika-subota',
    offset: -1,
    name: { sr: 'Велика субота', en: 'Velika Subota – Great and Holy Saturday' },
    rank: 'red',
    category: 'lord',
    iconQuery: 'Epitaphios lamentation icon',
    icon: ICONS.anastasis,
    readings: { apostle: 'rom-6-3-11', gospel: 'mt-28-1-20' },
  },
  {
    id: 'vaskrs',
    offset: 0,
    name: { sr: 'ВАСКРСЕЊЕ ГОСПОДА ИСУСА ХРИСТА – ВАСКРС', en: 'VASKRS – THE RESURRECTION OF OUR LORD JESUS CHRIST' },
    rank: 'great',
    category: 'lord',
    iconQuery: 'Anastasis Chora icon',
    icon: ICONS.anastasis,
    readings: { apostle: 'acts-1-1-8', gospel: 'jn-1-1-17' },
  },
  {
    id: 'vaskrsni-ponedeljak',
    offset: 1,
    name: { sr: 'Васкрсни понедељак', en: 'Vaskrsni Ponedeljak – Bright Monday' },
    rank: 'red',
    category: 'lord',
    iconQuery: 'Anastasis icon',
    icon: ICONS.anastasis,
  },
  {
    id: 'vaskrsni-utorak',
    offset: 2,
    name: { sr: 'Васкрсни уторак', en: 'Vaskrsni Utorak – Bright Tuesday' },
    rank: 'red',
    category: 'lord',
    iconQuery: 'Anastasis icon',
    icon: ICONS.anastasis,
  },
  {
    id: 'tomina-nedelja',
    offset: 7,
    name: { sr: 'Томина недеља – Антипасха', en: 'Tomina Nedelja – Antipascha (Saint Toma Sunday)' },
    rank: 'black',
    category: 'apostle',
    iconQuery: 'Incredulity of Thomas Byzantine icon',
    icon: ICONS.thomasSunday,
    readings: { apostle: 'acts-5-12-20', gospel: 'eothinon-9' },
  },
  {
    id: 'pobusani-ponedeljak',
    offset: 8,
    name: { sr: 'Побусани понедељак – помен упокојенима', en: 'Pobusani Ponedeljak – Commemoration of the Departed' },
    rank: 'black',
    category: 'righteous',
    iconQuery: 'Anastasis Chora fresco',
    icon: ICONS.anastasis,
  },
  {
    id: 'mironosice',
    offset: 14,
    name: { sr: 'Недеља светих Мироносица', en: 'Nedelja Svetih Mironosica – Sunday of the Myrrh-bearing Women' },
    rank: 'black',
    category: 'women',
    iconQuery: 'Myrrhbearers icon',
    icon: ICONS.myrrhbearers,
  },
  {
    id: 'prepolovljenje',
    offset: 24,
    name: { sr: 'Преполовљење Педесетнице', en: 'Prepolovljenje – Mid-Pentecost' },
    rank: 'black',
    category: 'lord',
    iconQuery: 'Mid-Pentecost icon',
    icon: ICONS.midPentecost,
  },
  {
    id: 'vaznesenje',
    offset: 39,
    name: { sr: 'Вазнесење Господње – Спасовдан', en: 'Spasovdan – Ascension of Our Lord' },
    rank: 'great',
    category: 'lord',
    iconQuery: 'Ascension of Christ Byzantine icon',
    icon: ICONS.ascension,
    readings: { matins: 'mk-16-9-20', apostle: 'acts-1-1-12', gospel: 'lk-24-36-53' },
  },
  {
    id: 'duhovske-zadusnice',
    offset: 48,
    name: { sr: 'Летње (Духовске) задушнице', en: 'Duhovske Zadušnice – Saturday of Souls before Pentecost' },
    rank: 'black',
    category: 'righteous',
    iconQuery: 'Saturday of Souls Orthodox icon',
    icon: ICONS.trinity,
    zadusnica: true,
  },
  {
    id: 'duhovi',
    offset: 49,
    name: { sr: 'Силазак Светог Духа на апостоле – Тројице (Духови)', en: 'Trojice (Duhovi) – Descent of the Holy Spirit (Pentecost)' },
    rank: 'great',
    category: 'lord',
    iconQuery: 'Pentecost Byzantine icon',
    icon: ICONS.trinity,
    readings: { matins: 'jn-20-19-23', apostle: 'acts-2-1-11', gospel: 'jn-7-37-52' },
  },
  {
    id: 'duhovski-ponedeljak',
    offset: 50,
    name: { sr: 'Духовски понедељак – Дан Светог Духа', en: 'Duhovski Ponedeljak – Monday of the Holy Spirit' },
    rank: 'red',
    category: 'lord',
    iconQuery: 'Pentecost icon Novgorod',
    icon: ICONS.trinity,
    readings: { apostle: 'eph-5-9-19', gospel: 'mt-18-10-20' },
  },
  {
    id: 'svi-sveti',
    offset: 56,
    name: { sr: 'Недеља Свих Светих', en: 'Nedelja Svih Svetih – Sunday of All Saints' },
    rank: 'black',
    category: 'righteous',
    iconQuery: 'All Saints Orthodox icon',
    icon: ICONS.apostles,
    readings: { apostle: 'heb-11-33-12-2', gospel: 'mt-10-32-38' },
  },
];

/** Feasts anchored to a fixed Julian date (e.g. "Sunday before Christmas"). */
export interface AnchoredFeast {
  id: string;
  /** Julian anchor month/day */
  jm: number;
  jd: number;
  /** Weekday wanted (0=Sun … 6=Sat) */
  weekday: number;
  /** How many matching weekdays BEFORE the anchor (1 = the closest one strictly before) */
  nth: number;
  name: Bi;
  rank: FeastRank;
  category: SaintCategory;
  iconQuery: string;
  icon?: string;
  zadusnica?: boolean;
}

export const ANCHORED_FEASTS: AnchoredFeast[] = [
  {
    id: 'detinjci',
    jm: 12, jd: 25, weekday: 0, nth: 3,
    name: { sr: 'Детињци', en: 'Detinjci – Children’s Sunday' },
    rank: 'black', category: 'martyr', iconQuery: 'Massacre of the Innocents icon',
    icon: ICONS.theotokos,
  },
  {
    id: 'materice',
    jm: 12, jd: 25, weekday: 0, nth: 2,
    name: { sr: 'Материце – Недеља праотаца', en: 'Materice – Mothers’ Sunday (Sunday of the Forefathers)' },
    rank: 'black', category: 'righteous', iconQuery: 'Holy Forefathers icon',
    icon: ICONS.theotokos,
  },
  {
    id: 'oci',
    jm: 12, jd: 25, weekday: 0, nth: 1,
    name: { sr: 'Оци – Недеља светих отаца', en: 'Oci – Fathers’ Sunday (Sunday of the Holy Fathers)' },
    rank: 'black', category: 'righteous', iconQuery: 'Genealogy of Christ icon',
    icon: ICONS.christPantocrator,
  },
  {
    id: 'miholjske-zadusnice',
    jm: 9, jd: 29, weekday: 6, nth: 1,
    name: { sr: 'Михољске задушнице', en: 'Miholjske Zadušnice – Autumn Saturday of Souls' },
    rank: 'black', category: 'righteous', iconQuery: 'Saturday of Souls Orthodox icon',
    icon: ICONS.anastasis,
    zadusnica: true,
  },
  {
    id: 'mitrovske-zadusnice',
    jm: 10, jd: 26, weekday: 6, nth: 1,
    name: { sr: 'Митровске задушнице – Димитријевска субота', en: 'Mitrovske Zadušnice – Saint Dimitrije Saturday of Souls' },
    rank: 'black', category: 'righteous', iconQuery: 'Saint Demetrius of Thessaloniki icon',
    icon: ICONS.stDemetrius,
    zadusnica: true,
  },
];

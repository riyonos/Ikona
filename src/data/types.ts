/**
 * Shared data contracts for the Ikona liturgical dataset.
 *
 * Serbian text is ALWAYS authored in Cyrillic (`sr`). The Latin-script variant
 * is derived at runtime through deterministic transliteration (see
 * `src/i18n/transliterate.ts`), which guarantees Ћирилица and Latinica never drift.
 */

/** Bilingual string: Serbian (Cyrillic) + English. */
export interface Bi {
  sr: string;
  en: string;
}

export type FastType =
  | 'MRS'
  | 'BELI_MRS'
  | 'RIBA'
  | 'NA_ULJU'
  | 'NA_VODI'
  | 'SUHOJEDENJE'
  | 'STROGI_POST';

/**
 * great  – Great Feast (12 Great Feasts, Pascha-adjacent) — always Crveno slovo
 * red    – Crveno slovo (red-letter day: major saints, Krsne slave)
 * black  – Regular commemoration
 */
export type FeastRank = 'great' | 'red' | 'black';

/** Menaion "common" category — drives default readings & hymn selection. */
export type SaintCategory =
  | 'lord'
  | 'theotokos'
  | 'baptist'
  | 'apostle'
  | 'hierarch'
  | 'martyr'
  | 'greatmartyr'
  | 'venerable'
  | 'angels'
  | 'prophet'
  | 'women'
  | 'unmercenary'
  | 'equal'
  | 'righteous';

export interface ReadingRefs {
  /** Passage id (see passages.ts) for the Matins Gospel */
  matins?: string;
  /** Passage id for the Liturgy Epistle (Апостол) */
  apostle?: string;
  /** Passage id for the Liturgy Gospel (Јеванђеље) */
  gospel?: string;
  /** Passage ids for the Vespers Old-Testament readings (паримеји) */
  vespers?: string[];
}

export interface SaintEntry {
  /** Stable kebab-case id, e.g. "sv-nikola" */
  id: string;
  /** Julian (Old Style) month 1–12 */
  jm: number;
  /** Julian (Old Style) day 1–31 */
  jd: number;
  name: Bi;
  rank: FeastRank;
  category: SaintCategory;
  /** True if commonly celebrated as a Krsna Slava */
  slava?: boolean;
  /** Optional traditional Krsna Slava name, e.g. "Никољдан", "Ђурђевдан" */
  slavaName?: Bi;
  /** Higher = shown first among same-day commemorations (default 0) */
  priority?: number;
  /** Canonical Wikimedia Commons search query, e.g. "Saint Nicholas Byzantine icon" */
  iconQuery?: string;
  /** Resolved Wikimedia Commons image URL (filled by scripts/sync-saint-icons.ts) */
  icon?: string;
  /** Commons file title used for attribution, e.g. "File:...jpg" */
  iconFile?: string;
  /** Prologue-style life (Житије) — paragraphs separated by \n\n */
  life?: Bi;
  /** Hymn of praise (Песма похвална) */
  hymn?: Bi;
  /** Reflection (Расуђивање) */
  reflection?: Bi;
  troparion?: Bi;
  kontakion?: Bi;
  /** Tone (глас) of the troparion */
  tone?: number;
  readings?: ReadingRefs;
}

export interface Passage {
  id: string;
  /** e.g. { sr: "Јн. 1, 1–17", en: "John 1:1–17" } */
  ref: Bi;
  /** Full text, verses separated by spaces; paragraphs by \n\n */
  text: Bi;
}

export type PrayerCategory =
  | 'morning'
  | 'evening'
  | 'communion_pre'
  | 'communion_post'
  | 'family'
  | 'akathist'
  | 'canon'
  | 'daily';

export interface Prayer {
  id: string;
  category: PrayerCategory;
  title: Bi;
  /** Paragraphs separated by \n\n */
  text: Bi;
  source?: Bi;
}

export type HymnKind = 'troparion' | 'kontakion';
export type HymnFeastType = 'resurrection' | 'lord' | 'theotokos' | 'saint' | 'triodion';

export interface Hymn {
  id: string;
  kind: HymnKind;
  tone: number;
  /** Feast / saint the hymn belongs to */
  feast: Bi;
  feastType: HymnFeastType;
  /** Links to SaintEntry.id or MovableFeast id where applicable */
  refId?: string;
  text: Bi;
}

export interface Diocese {
  id: string;
  name: Bi;
  seat: Bi;
  church: Bi;
  region: Bi;
}

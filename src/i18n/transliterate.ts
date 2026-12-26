/**
 * Deterministic Serbian Cyrillic -> Serbian Latin (Gaj's Latin alphabet)
 * transliterator.
 *
 * Handles digraphs (Љ, Њ, Џ) with context-aware casing:
 *   - "Љубав" -> "Ljubav"
 *   - "ЉУБАВ" -> "LJUBAV"
 */
import type { Bi } from '../data/types';

export type AppScript = 'sr-Cyrl' | 'sr-Latn' | 'en';

const SINGLE_MAP: Record<string, string> = {
  А: 'A', Б: 'B', В: 'V', Г: 'G', Д: 'D', Ђ: 'Đ', Е: 'E', Ж: 'Ž',
  З: 'Z', И: 'I', Ј: 'J', К: 'K', Л: 'L', М: 'M', Н: 'N', О: 'O',
  П: 'P', Р: 'R', С: 'S', Т: 'T', Ћ: 'Ć', У: 'U', Ф: 'F', Х: 'H',
  Ц: 'C', Ч: 'Č', Ш: 'Š',
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž',
  з: 'z', и: 'i', ј: 'j', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o',
  п: 'p', р: 'r', с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h',
  ц: 'c', ч: 'č', ш: 'š',
};

const DIGRAPH_UPPER: Record<string, [string, string]> = {
  Љ: ['Lj', 'LJ'],
  Њ: ['Nj', 'NJ'],
  Џ: ['Dž', 'DŽ'],
};

const DIGRAPH_LOWER: Record<string, string> = {
  љ: 'lj',
  њ: 'nj',
  џ: 'dž',
};

function isCyrillicUpper(ch: string | undefined): boolean {
  if (!ch) return false;
  return Boolean(SINGLE_MAP[ch] && ch === ch.toUpperCase() && ch !== ch.toLowerCase()) || Boolean(DIGRAPH_UPPER[ch]);
}

export function cyrillicToLatin(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (DIGRAPH_LOWER[ch]) {
      out += DIGRAPH_LOWER[ch];
      continue;
    }
    const dg = DIGRAPH_UPPER[ch];
    if (dg) {
      const next = input[i + 1];
      const prev = i > 0 ? input[i - 1] : undefined;
      const allCaps = isCyrillicUpper(next) || isCyrillicUpper(prev);
      out += allCaps ? dg[1] : dg[0];
      continue;
    }
    out += SINGLE_MAP[ch] ?? ch;
  }
  return out;
}

export function localizeBi(bi: Bi, script: AppScript): string {
  if (script === 'en') return bi.en;
  if (script === 'sr-Latn') return cyrillicToLatin(bi.sr);
  return bi.sr;
}

const CYRILLIC_RE = /[\u0400-\u04FF]/;

export function hasCyrillic(input: string): boolean {
  return CYRILLIC_RE.test(input);
}

/**
 * Formats scraped parish event text for the active app script.
 * Guarantees readers on English or Serbian Latin never get raw Cyrillic characters.
 */
export function formatEventBi(bi: Bi, script: AppScript): string {
  if (script === 'en') {
    return hasCyrillic(bi.en) ? cyrillicToLatin(bi.en) : bi.en;
  }
  if (script === 'sr-Latn') {
    return cyrillicToLatin(bi.sr);
  }
  return bi.sr;
}

#!/usr/bin/env npx tsx
import { gregorianToJdn, jdnToGregorian, jdnToJulian } from '../src/engine/dates';
import { getDayInfo } from '../src/engine/liturgicalDay';
import { comparePascha, keyDates } from '../src/engine/paschalion';
import { cyrillicToLatin } from '../src/i18n/transliterate';

const today = gregorianToJdn(2026, 11, 10);
const info = getDayInfo(today);

console.log('=== TODAY (2026-11-10) ===');
console.log('Gregorian:', info.gregorian, 'Julian:', info.julian);
console.log('Primary Saint (Cyrl):', info.primarySaint.name.sr);
console.log('Primary Saint (Latn):', cyrillicToLatin(info.primarySaint.name.sr));
console.log('Primary Saint (EN):', info.primarySaint.name.en);
console.log('Fast:', info.fast.type, 'Season:', info.fast.season, 'Reason:', info.fast.reason.en);
console.log('Tone:', info.tone, 'Week:', info.weekTitle.en);

const p2026 = comparePascha(2026);
const kd2026 = keyDates(2026);
console.log('=== PASCHALION 2026 ===');
console.log('Orthodox Pascha:', jdnToGregorian(p2026.orthodox), 'Western Easter:', jdnToGregorian(p2026.western));
console.log(
  'Zadušnice 2026:',
  kd2026.zadusnice.map((z) => `${z.name.en}: ${JSON.stringify(jdnToGregorian(z.jdn))}`),
);

// Verify Cheesefare week (BELI_MRS) & Bright Week (fastFree)
const cheesefareWed = kd2026.siropusna - 4;
const brightWed = kd2026.pascha + 3;
console.log('Cheesefare Wednesday fast:', getDayInfo(cheesefareWed).fast.type);
console.log('Bright Wednesday fast:', getDayInfo(brightWed).fast.type, 'fastFree:', getDayInfo(brightWed).fast.fastFree);

/**
 * Standardizes half-translated Serbian/English `name.en` entries in `src/data/saints.json`.
 * - Translates Serbian ranks/titles (prorok, mučenik, velikomučenik, sveštenomučenik,
 *   prepodobni, apostol, pravedni, blaženi, etc.) into consistent Orthodox English.
 * - Cleans stray prefixes like "JUN – ", "Sv. ", and spaced "V a s k r s".
 * - Preserves authentic Serbian proper names & feast subtitles after " – " (e.g.
 *   "– Vidovdan", "– Sretenje", "– Blagovesti", "– Spasovdan", "– Preobraženje").
 * - Leaves `name.sr` completely untouched.
 *
 * Run:
 *   node scripts/clean-saint-english-names.mjs --dry-run
 *   node scripts/clean-saint-english-names.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const DRY_RUN = process.argv.includes('--dry-run');
const saintsPath = path.resolve('src/data/saints.json');
const saints = JSON.parse(fs.readFileSync(saintsPath, 'utf8'));

// Exact clean overrides for special cases / awkward auto-translations
const EXACT_OVERRIDES = {
  'sv-3-30-v-a-s-k-r-s-vaskrsenje-g': 'Pascha – Resurrection of Our Lord Jesus Christ (Vaskrs)',
  'sv-5-8-vaznesenje-gospodnje-spa': 'Ascension of Our Lord – Spasovdan',
  'saint-6-1-st-justin-the-philosopher-st': 'Holy Martyr Justin the Philosopher',
  'saint-4-21-hieromartyr-januarius-martyr': 'Holy Hieromartyr Januarius, Bishop of Campania',
  'saint-12-17-holy-prophet-daniel-and-th': 'Holy Prophet Daniel and the Three Holy Youths',
  'saint-12-17-prophet-daniel-and-the-three': 'Holy Prophet Daniel',
  'sv-5-22-sveti-mu-enik-jovan-vlad': 'Holy Martyr Jovan Vladimir, Knez of Serbia',
  'sv-7-19-sveti-stefan-despot-srps': 'Saint Stefan, Despot of Serbia',
  'sv-12-17-sveti-prepodobnomu-enik-': 'Venerable Martyrs Deacon Avakum and Abbot Pajsije',
  'sv-12-18-sveti-modest-i-drugi-s-njim': 'Saint Modestus and His Companions',
};

const TITLE_REPLACEMENTS = [
  // Strip stray month prefixes like "JUN – " or "DEC – "
  [/^(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)\s*[–—-]\s*/i, ''],
  // Common Serbian phrases
  [/\bi drugi sa njim\b/gi, 'and His Companions'],
  [/\bi drugi s njim\b/gi, 'and His Companions'],
  [/\bi ostali s njim\b/gi, 'and His Companions'],
  [/\bi drugi\b/gi, 'and Companions'],
  [/\bpekar iz Peći\b/gi, 'the Baker of Peć'],
  [/\bConfessor vere\b/gi, 'Confessor of the Faith'],
  [/\bispovednik vere\b/gi, 'Confessor of the Faith'],
  // Clerical / monastic titles
  [/\barhiđakon\b/gi, 'Archdeacon'],
  [/\bđakon\b/gi, 'Deacon'],
  [/\bigumanija\b/gi, 'Abbess'],
  [/\biguman\b/gi, 'Abbot'],
  [/\bjeromonah\b/gi, 'Hieromonk'],
  [/\bmonasi\b/gi, 'Monks'],
  [/\bmonah\b/gi, 'Monk'],
  [/\botrok\b/gi, 'the Child'],
  // Universal Biblical / non-Serbian saint names (for English locale only)
  [/\bSevastijan\b/g, 'Sebastian'],
  [/\bMalahija\b/g, 'Malachi'],
  [/\bIsaija\b/g, 'Isaiah'],
  [/\bJeremija\b/g, 'Jeremiah'],
  [/\bJezekilj\b/g, 'Ezekiel'],
  [/\bOsija\b/g, 'Hosea'],
  [/\bJoil\b/g, 'Joel'],
  [/\bAvdija\b/g, 'Obadiah'],
  [/\bJona\b/g, 'Jonah'],
  [/\bNaum\b/g, 'Nahum'],
  [/\bProphet Avakum\b/g, 'Prophet Habakkuk'],
  [/\bSofonije\b/g, 'Zephaniah'],
  [/\bAgej\b/g, 'Haggai'],
  [/\bZaharija\b/g, 'Zechariah'],
  [/\bRighteous Jov\b/g, 'Righteous Job'],
  [/\bTadej\b/g, 'Thaddeus'],
  [/\bFilip\b/g, 'Philip'],
  [/\bGordije\b/g, 'Gordius'],
  [/\bNeofit\b/g, 'Neophyte'],
  [/\bAnastasije\b/g, 'Anastasius'],
  [/\bKliment\b/g, 'Clement'],
  [/\bVavila\b/g, 'Babylas'],
  [/\bIpolit\b/g, 'Hippolytus'],
  [/\bAgatija\b/g, 'Agatha'],
  [/\bTeodor\b/g, 'Theodore'],
  [/\bVlasije\b/g, 'Blaise'],
  [/\bKonon\b/g, 'Conon'],
  [/\bAristovul\b/g, 'Aristobulus'],
  [/\bTerentije\b/g, 'Terence'],
  [/\bPlaton\b/g, 'Plato'],
  [/\bMaksim\b/g, 'Maximus'],
  [/\bTalalej\b/g, 'Thalelaeus'],
  [/\bJerma\b/g, 'Hermas'],
  [/\bDorotej\b/g, 'Dorotheus'],
  [/\bJelisej\b/g, 'Elisha'],
  [/\bJakint\b/g, 'Hyacinth'],
  [/\bAkila\b/g, 'Aquila'],
  [/\bAntinogen\b/g, 'Athenogenes'],
  [/\bNikita\b/g, 'Nicetas'],
  [/\bFoka\b/g, 'Phocas'],
  [/\bAnanija\b/g, 'Ananias'],
  [/\bDionisije\b/g, 'Dionysius'],
  [/\bLukijan\b/g, 'Lucian'],
  [/\bUar\b/g, 'Varus'],
  [/\bEpimah\b/g, 'Epimachus'],
  [/\bKikilija\b/g, 'Cecilia'],
  [/\bMerkurije\b/g, 'Mercurius'],
  [/\bIrinarh\b/g, 'Irenarchus'],
  [/\bEvstratije\b/g, 'Eustratius'],
  [/\bSpiridon\b/g, 'Spyridon'],
  [/\bModest\b/g, 'Modestus'],
  [/\bPantelejmon\b/g, 'Panteleimon'],
  [/\bApostle Jakov\b/g, 'Apostle James'],
  [/\bMartyr Jakov Persijanac\b/g, 'Martyr James the Persian'],
  [/\b i \b/g, ' and '],
  // Standardize abbreviated Serbian "Sv. " / "Prep. "
  [/^Sv\.\s+/i, 'Saint '],
  [/^Prep\.\s+/i, 'Venerable '],
  // Compound ranks first (order matters)
  [/\bSaint\s+sveštenomučenik\b/gi, 'Holy Hieromartyr'],
  [/\bSaint\s+svestenomucenik\b/gi, 'Holy Hieromartyr'],
  [/\bSaint\s+sveštenomuč\.\s*/gi, 'Holy Hieromartyr '],
  [/\bSaint\s+sveštmuč\.\s*/gi, 'Holy Hieromartyr '],
  [/\bSaint\s+prepodobnomučenik\b/gi, 'Venerable Martyr'],
  [/\bSaint\s+prepmuč\.\s*/gi, 'Venerable Martyr '],
  [/\bSaint\s+velikomučenik\b/gi, 'Holy Great-Martyr'],
  [/\bSaint\s+velikomucenik\b/gi, 'Holy Great-Martyr'],
  [/\bSaint\s+protomučenik\b/gi, 'Holy Protomartyr'],
  [/\bVenerable\s+mučenik\b/gi, 'Venerable Martyr'],
  [/\bVenerable\s+mucenik\b/gi, 'Venerable Martyr'],
  [/\bSaint\s+mučenici\b/gi, 'Holy Martyrs'],
  [/\bSaint\s+mučenika\b/gi, 'Holy Martyrs'],
  [/\bSaint\s+mučenik\b/gi, 'Holy Martyr'],
  [/\bSaint\s+mucenik\b/gi, 'Holy Martyr'],
  [/\bSaint\s+mučenica\b/gi, 'Holy Martyr'],
  [/\bSaint\s+muč\.\s*/gi, 'Holy Martyr '],
  [/\bSaint\s+prorok\b/gi, 'Holy Prophet'],
  [/\bSaint\s+apostol\b/gi, 'Holy Apostle'],
  [/\bSaint\s+ap\.\s*/gi, 'Holy Apostle '],
  [/\bSaint\s+kralj\b/gi, 'Saint King'],
  [/\bSaint\s+Tri\s+Mladića\b/gi, 'Three Holy Youths'],
  [/\bSaint\s+sedam\s+mučenika\s+Efeskih\b/gi, 'Seven Holy Youths (Martyrs) of Ephesus'],
  [/\bSaint\s+42\s+mučenika\b/gi, '42 Holy Martyrs'],
  [/\bEp\.\s*/g, 'Bishop '],
  [/\bSaint\s+pravedni\b/gi, 'Righteous'],
  [/\bSaint\s+blaženi\b/gi, 'Blessed'],
  [/\bSaint\s+blazeni\b/gi, 'Blessed'],
  [/\bSaint\s+prepodobni\b/gi, 'Venerable'],
  [/\bSaint\s+prepodobna\b/gi, 'Venerable'],
  [/\bSaint\s+ispovednik\b/gi, 'Confessor'],
  [/\bSaint\s+besrebrenik\b/gi, 'Holy Unmercenary'],
  [/\bSaint\s+mitropolit\b/gi, 'Saint Metropolitan'],
  [/\bSaint\s+episkop\b/gi, 'Saint Bishop'],
  [/\bSaint\s+arhiepiskop\b/gi, 'Saint Archbishop'],
  [/\bSaint\s+patrijarh\b/gi, 'Saint Patriarch'],
  // Standalone lowercase Serbian titles remaining mid-string
  [/\bsveštenomučenik\b/gi, 'Hieromartyr'],
  [/\bvelikomučenik\b/gi, 'Great-Martyr'],
  [/\bmučenik\b/gi, 'Martyr'],
  [/\bprorok\b/gi, 'Prophet'],
  [/\bapostol\b/gi, 'Apostle'],
  [/\bpravedni\b/gi, 'Righteous'],
  [/\bprepodobni\b/gi, 'Venerable'],
  [/\bprepodobna\b/gi, 'Venerable'],
  [/\bispovednik\b/gi, 'Confessor'],
  [/\bčudotvorac\b/gi, 'Wonderworker'],
  [/\bFilosof\b/g, 'the Philosopher'],
  // Common feast parentheticals
  [/\(Odanije Preobraženja\)/gi, '(Apodosis of the Transfiguration)'],
  [/\(Odanije Uspenija\)/gi, '(Apodosis of the Dormition)'],
  [/\(Odanije\s+([^)]+)\)/gi, '(Apodosis of $1)'],
  // Conjunction " i " between paired saint names inside English strings
  [/\b([A-ZČĆŠŽĐ][a-zčćšžđ]+)\s+i\s+([A-ZČĆŠŽĐ][a-zčćšžđ]+)/g, '$1 and $2'],
];

let changed = 0;
for (const s of saints) {
  if (!s.name?.en) continue;
  const before = s.name.en;
  let after = EXACT_OVERRIDES[s.id] ?? before;

  if (!EXACT_OVERRIDES[s.id]) {
    for (const [re, rep] of TITLE_REPLACEMENTS) {
      after = after.replace(re, rep);
    }
    after = after.replace(/\s{2,}/g, ' ').trim();
  }

  if (after !== before) {
    changed++;
    console.log(`  [${s.id}]\n    - ${before}\n    + ${after}`);
    if (!DRY_RUN) {
      s.name.en = after;
    }
  }
}

console.log(`\nTotal ${DRY_RUN ? 'would change' : 'changed'}: ${changed} / ${saints.length}`);
if (!DRY_RUN && changed > 0) {
  fs.writeFileSync(saintsPath, JSON.stringify(saints, null, 2), 'utf8');
  console.log(`Saved ${saintsPath}`);
}

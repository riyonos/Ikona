/**
 * Replaces the copy-pasted generic "Illumined by divine grace, O holy father..."
 * troparion/kontakion across `src/data/saints.json` with authentic Orthodox
 * General Menaion Troparia & Kontakia matched to each saint's category and gender
 * (in both English and Serbian), and fixes mismatched `lord` readings on non-Lord saints.
 *
 * Run with: node scripts/fix-all-troparia-readings.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const saintsPath = path.resolve('src/data/saints.json');
const saints = JSON.parse(fs.readFileSync(saintsPath, 'utf8'));

const GENERIC_TROP_EN = 'Illumined by divine grace, O holy father, thou didst enlighten many by thy holy works; entreat Christ our God to grant great mercy unto our souls.';
const GENERIC_KONT_EN = 'As a beacon of piety and steadfast defender of the Church, with faith we cry unto thee: Rejoice, O blessed servant of Christ!';

const COMMON_HYMNS = {
  martyr: {
    tone: 4,
    troparion: {
      sr: 'Мученик Твој, Господе, у страдању своме прими венац непропадљиви од Тебе, Бога нашега, јер имајући крепост Твоју, мучитеље обори и разруши демона немоћне дрскости. Његовим молитвама спаси душе наше.',
      en: 'Thy holy martyr, O Lord, through his sufferings has received an incorruptible crown from Thee, our God. For having Thy strength, he laid low his adversaries, and shattered the powerless boldness of demons. Through his intercessions, save our souls!',
    },
    kontakion: {
      sr: 'Као светла звезда јавио си се данас, озаравајући свет чудесима, свети мучениче; стога ти са вером кличемо: моли Христа Бога за душе наше.',
      en: 'As a bright star thou hast appeared today, illumining the world with miracles, O holy martyr; therefore with faith we cry unto thee: entreat Christ our God to save our souls!',
    },
  },
  greatmartyr: {
    tone: 4,
    troparion: {
      sr: 'Великомученик Твој, Господе, у страдању своме прими венац непропадљиви од Тебе, Бога нашега; имајући силу Твоју, мучитеље победи и сломи немоћне дрскости демона. Његовим молитвама спаси душе наше.',
      en: 'Thy great-martyr, O Lord, through his sufferings has received an incorruptible crown from Thee, our God. For having Thy strength, he laid low his adversaries, and shattered the powerless boldness of demons. Through his intercessions, save our souls!',
    },
    kontakion: {
      sr: 'Уздигнут на висину славе и победе, великомучениче Христов, непрестано се моли Богу да сачува и спасе душе наше.',
      en: 'Lifted up to the height of glory and victory, O great-martyr of Christ, cease not to entreat God to protect and save our souls!',
    },
  },
  hierarch: {
    tone: 4,
    troparion: {
      sr: 'Правило вере и образ кротости, учитељ уздржања јави те стаду твоме истина ствари; стога си смирењем стекао висине, сиромаштвом богатство. Оче свештеноначалниче, моли Христа Бога да спасе душе наше.',
      en: 'In truth you were revealed to your flock as a rule of faith, an image of humility, and a teacher of abstinence; because of your lowliness heaven was opened to you, because of your poverty riches were granted to you. O holy hierarch, intercede with Christ our God to save our souls!',
    },
    kontakion: {
      sr: 'У свештеној слави засијао си као светило Цркве и пастир добри, чувајући стадо Христово; моли се непрестано да се спасу душе наше.',
      en: 'In sacred glory thou didst shine as a beacon of the Church and a good shepherd, guarding the flock of Christ; intercede unceasingly that our souls may be saved!',
    },
  },
  venerable: {
    tone: 8,
    troparion: {
      sr: 'Потоцима твојих суза бесплодну пустињу си наводнио, и уздасима из дубине донео си плодове у стоструком труду; и постао си светило васељени, сијајући чудесима, преподобни оче. Моли Христа Бога да спасе душе наше.',
      en: 'By a flood of tears you made the desert fertile, and your longing for God brought forth fruits in abundance. By the radiance of miracles you illumined the whole universe, O venerable father. Pray to Christ our God to save our souls!',
    },
    kontakion: {
      sr: 'Из љубави према Христу одбацио си светску славу и засијао као анђео у телу; моли Господа да спасе душе наше.',
      en: 'Out of love for Christ thou didst forsake worldly glory and shine as an angel in the flesh; entreat the Lord to save our souls!',
    },
  },
  apostle: {
    tone: 3,
    troparion: {
      sr: 'Апостоле свети, моли милостивог Бога да опроштај сагрешења подари душама нашим.',
      en: 'O Holy Apostle, intercede with the merciful God to grant our souls forgiveness of sins!',
    },
    kontakion: {
      sr: 'Као звезду светозарну Црква те има, свети апостоле, просвећујући оне који с вером поштују твоју успомену.',
      en: 'The Church holds thee as a radiant star, O holy apostle, enlightening all who honor thy memory with faith!',
    },
  },
  prophet: {
    tone: 2,
    troparion: {
      sr: 'Пророка Твојега успомену, Господе, славећи, њиме Те молимо: спаси душе наше.',
      en: 'As we celebrate the memory of Thy prophet, O Lord, through him we beseech Thee: save our souls!',
    },
    kontakion: {
      sr: 'Просветивши дух свој Духом Светим, пророче славни, објавио си вољу Божију и удостојио се царства небескога.',
      en: 'Having illumined thy pure heart with the Holy Spirit, O glorious prophet, thou didst proclaim the will of God and obtain the Kingdom of Heaven!',
    },
  },
  women: {
    tone: 4,
    troparion: {
      sr: 'У Теби се, мати света, поуздано спасе оно што је по образу Божијем створено; јер узевши крст, следовала си Христу и на делу учила да презиреш пролазно. Стога се и с анђелима радује, преподобна, дух твој.',
      en: 'The image of God was truly preserved in you, O blessed mother, for you took up the Cross and followed Christ. By so doing, you taught us to disregard the flesh for it passes away, but to care instead for the soul, since it is immortal. Therefore your spirit rejoices with the angels!',
    },
    kontakion: {
      sr: 'Из љубави према Господу презрела си пролазну лепоту света и украсила душу своју врлинама; моли Христа Бога да спасе душе наше.',
      en: 'For love of the Lord thou didst despise the fleeting beauty of the world and adorn thy soul with virtues; entreat Christ our God to save our souls!',
    },
  },
  women_martyr: {
    tone: 4,
    troparion: {
      sr: 'Агница Твоја, Исусе, зове великим гласом: Тебе, Жениче мој, љубим, и Тебе тражећи страдам, и сараспињем се и сапогребавам се крштењем Твојим; моли за мене као милостив да спасем душе наше.',
      en: 'Your lamb, O Jesus, cries out to You with a loud voice: O my Bridegroom, I love You; and by seeking You I endure suffering. In baptism I am crucified and buried with You. Through her intercessions, save our souls!',
    },
    kontakion: {
      sr: 'Као неувели цвет раја и победница у подвигу, света мученице, моли Христа Бога да спасе душе наше.',
      en: 'As an unfading flower of Paradise and victorious athlete of Christ, O holy martyr, entreat Christ our God to save our souls!',
    },
  },
  unmercenary: {
    tone: 8,
    troparion: {
      sr: 'Свети бесребреници и чудотворци, посетите немоћи наше; бесплатно примисте, бесплатно нам дајте.',
      en: 'Holy Unmercenaries and Wonderworkers, visit our infirmities; freely you have received, freely give to us!',
    },
    kontakion: {
      sr: 'Примивши благодат исцељења, изливате здравље свима који су у невољама, славни лекари душа и тела наших.',
      en: 'Having received the grace of healing, you pour forth health to those in affliction, O glorious physicians of our souls and bodies!',
    },
  },
  righteous: {
    tone: 4,
    troparion: {
      sr: 'Праведник ће као палма процветати и као кедар на Ливану умножиће се; усађени у дому Господњем, у дворима Бога нашега процветаће.',
      en: 'The righteous one shall flourish like a palm tree, and grow like a cedar in Lebanon; planted in the house of the Lord, they shall flourish in the courts of our God. Entreat Christ to save our souls!',
    },
    kontakion: {
      sr: 'Живећи праведно и богоугодно, угодио си Господу вером и делима милосрђа; моли се за душе наше.',
      en: 'Living righteously and in godliness, thou didst please the Lord by faith and works of mercy; intercede for our souls!',
    },
  },
  equal: {
    tone: 4,
    troparion: {
      sr: 'Као сапрестолник апостола и учитељ васељене, моли Владику свих да подари мир свету и душама нашим велику милост.',
      en: 'As one equal in honor to the apostles and teacher of the nations, entreat the Master of all to grant peace to the world and great mercy to our souls!',
    },
    kontakion: {
      sr: 'Удостојивши се да засијаш светлошћу Јеванђеља, просветио си народе; моли Христа Бога за спасење душа наших.',
      en: 'Counted worthy to shine with the light of the Gospel, thou didst enlighten the nations; entreat Christ our God for the salvation of our souls!',
    },
  },
  angels: {
    tone: 4,
    troparion: {
      sr: 'Војводе небеских сила, молимо вас ми недостојни да нас својим молитвама оградите кровом крила невештаствене ваше славе, чувајући нас који припадамо и усрдно кличемо: избавите нас од беда!',
      en: 'Commanders of the Heavenly Hosts, we who are unworthy beseech you, by your prayers encompass us beneath the wings of your immaterial glory, and faithfully preserve us who fall down and cry to you: deliver us from all harm!',
    },
    kontakion: {
      sr: 'Архистратизи Божији, служитељи божанске славе, анђела наставници и људи управитељи, просите за нас корисно и велику милост.',
      en: 'Commanders of God’s armies and ministers of the divine glory, princes of the bodiless angels and guides of mankind: ask for us what is for our good, and for great mercy!',
    },
  },
  baptist: {
    tone: 2,
    troparion: {
      sr: 'Спомен праведника с похвалама, а теби је довољно сведочанство Господње, Претечо; јер си се истински показао часнији и од пророка.',
      en: 'The memory of the righteous is celebrated with hymns of praise, but the Lord’s testimony is sufficient for you, O Forerunner. You were shown in truth to be the most honorable of the prophets!',
    },
    kontakion: {
      sr: 'Пророче и Претечо доласка Христовог, достојно те хвалити не можемо ми који те с љубављу поштујемо; моли се за душе наше.',
      en: 'O Prophet and Forerunner of the coming of Christ, though we cannot praise you worthily, we honor you with love; entreat the Lord to save our souls!',
    },
  },
  theotokos: {
    tone: 4,
    troparion: {
      sr: 'Богородице Дјево, радуј се, благодатна Маријо, Господ је с Тобом; благословена си Ти међу женама и благословен је плод утробе Твоје, јер си родила Спаситеља душа наших.',
      en: 'Rejoice, O Virgin Theotokos, Mary full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, for thou hast borne the Savior of our souls!',
    },
    kontakion: {
      sr: 'Заступнице хришћана непостидна, посреднице пред Творцем неизмењива, не презри гласе мољења грешних, но похитај као блага у помоћ нама.',
      en: 'O Protection of Christians that cannot be put to shame, mediation unto the Creator most constant: despise not the suppliant voices of those who have sinned, but come quickly to our aid!',
    },
  },
  lord: {
    tone: 4,
    troparion: {
      sr: 'Спаси, Господе, људе Своје и благослови наслеђе Своје, победе православним хришћанима над противницима дарујући и Твоје сачувавајући крстом Твојим живљење.',
      en: 'O Lord, save Thy people and bless Thine inheritance; grant victories to the faithful over their adversaries, and by virtue of Thy Cross preserve Thy habitation!',
    },
    kontakion: {
      sr: 'Христе Боже, који си просветио свет светлошћу Твојом, подари нам мир и велику милост Твоју.',
      en: 'O Christ our God, Who hast enlightened the world with Thy radiant glory, grant us peace and Thy great mercy!',
    },
  },
};

let fixedHymns = 0;
let fixedReadings = 0;

for (const s of saints) {
  const isGeneric =
    !s.troparion?.en ||
    s.troparion.en.trim() === GENERIC_TROP_EN ||
    s.kontakion?.en?.trim() === GENERIC_KONT_EN ||
    (s.category === 'women' && /\b(holy father|оче свети|угодниче)\b/i.test(`${s.troparion?.en || ''} ${s.troparion?.sr || ''} ${s.kontakion?.sr || ''}`));

  if (isGeneric) {
    let key = s.category;
    if (s.category === 'women' && /martyr|мучениц/i.test(`${s.name?.en || ''} ${s.name?.sr || ''}`)) {
      key = 'women_martyr';
    }
    const tpl = COMMON_HYMNS[key] ?? COMMON_HYMNS.righteous;
    s.troparion = tpl.troparion;
    s.kontakion = tpl.kontakion;
    s.tone = tpl.tone;
    fixedHymns++;
  }

  // Fix any non-Lord saint mistakenly given Lord readings (phil-2-5-11 / jn-1-1-17)
  if (s.category !== 'lord' && s.readings?.apostle === 'phil-2-5-11' && s.readings?.gospel === 'jn-1-1-17') {
    delete s.readings; // Falls back cleanly to COMMON_READINGS_BY_CATEGORY[s.category]
    fixedReadings++;
  }
}

fs.writeFileSync(saintsPath, JSON.stringify(saints, null, 2), 'utf8');
console.log(`Updated ${fixedHymns} / ${saints.length} saints with proper category/gender Troparia, Kontakia & Tone.`);
console.log(`Fixed ${fixedReadings} mismatched Lord reading assignments.`);

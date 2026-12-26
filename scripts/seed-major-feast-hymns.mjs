/**
 * Seeds authentic, exact traditional Orthodox Troparia, Kontakia, and Tones
 * (both Serbian & English) for the major Great Feasts and most-celebrated
 * Serbian Krsne Slave in `src/data/saints.json`.
 *
 * Run with: node scripts/seed-major-feast-hymns.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const saintsPath = path.resolve('src/data/saints.json');
const saints = JSON.parse(fs.readFileSync(saintsPath, 'utf8'));

const BESPOKE = {
  rozhdestvo: {
    tone: 4,
    troparion: {
      sr: 'Рођење Твоје, Христе Боже наш, обасја свет светлошћу разума; јер у њему они који служаху звездама, од звезде су научени да се клањају Теби, Сунцу правде, и да Те познају с висине Истока. Господе, слава Ти!',
      en: 'Thy Nativity, O Christ our God, hath shone to the world the light of wisdom. For by it, those who worshipped the stars were taught by a star to adore Thee, the Sun of Righteousness, and to know Thee, the Orient from on High. O Lord, glory to Thee!',
    },
    kontakion: {
      sr: 'Дјева данас Надсуштаственога рађа, и земља пећину Неприступноме приноси; анђели са пастирима славослове, а мудраци са звездом путују; јер се нас ради роди Дете младо, превечни Бог.',
      en: 'Today the Virgin giveth birth to the Transcendent One, and the earth offereth a cave to the Unapproachable One. Angels with shepherds glorify Him, and the wise men journey with a star; since for our sake the Eternal God was born as a little Child.',
    },
  },
  stevanjdan: {
    tone: 4,
    troparion: {
      sr: 'Подвигом добрим подвизао си се, првомучениче Христов и апостоле, и разобличио си злобу мучитеља. Каменовањем убијен, примио си венац са висине од деснице Божије; стога ти кличемо: Слава Ономе који те је укрепио!',
      en: 'A royal diadem hath crowned thine head for the contests thou didst endure for Christ our God, O first-suffering martyr; for having rebuked the folly of thy persecutors, thou didst behold thy Savior at the right hand of the Father. Entreat Him always for our souls!',
    },
    kontakion: {
      sr: 'Владика је јуче у телу дошао к нама, а слуга данас из тела излази; јуче се Царујући у телу роди, а данас слуга каменовањем скончава, ради Њега се свршава, првомученик и божанствени Стефан.',
      en: 'Yesterday the Master visited us in the flesh; today His servant departeth from the flesh. Yesterday He who reigneth was born in the flesh; today His servant is stoned to death, perfected as the divine protomartyr Stephen.',
    },
  },
  bogojavljenje: {
    tone: 1,
    troparion: {
      sr: 'Крштавајући се Теби, Господе, у Јордану, показа се поклоњење Тројице; јер глас Родитеља сведочаше за Тебе, називајући Те љубљеним Сином, и Дух у виду голуба потврђиваше истинитост речи. Христе Боже, који си се јавио и свет просветио, слава Ти!',
      en: 'When Thou, O Lord, wast baptized in the Jordan, the worship of the Trinity was made manifest. For the voice of the Father bore witness to Thee, calling Thee His beloved Son; and the Spirit, in the form of a dove, confirmed the truthfulness of His word. O Christ our God, Who hast revealed Thyself and enlightened the world, glory to Thee!',
    },
    kontakion: {
      sr: 'Јавио си се данас васељени, и светлост Твоја, Господе, обележи се на нама, који Те с разумом опевамо: дошао си и јавио си се, Светлости неприступна!',
      en: 'Today Thou hast appeared unto the universe, and Thy light, O Lord, hath shone upon us, who with understanding praise Thee: Thou hast come and revealed Thyself, O Light unapproachable!',
    },
  },
  jovanjdan: {
    tone: 2,
    troparion: {
      sr: 'Спомен праведника с похвалама, а теби је довољно сведочанство Господње, Претечо; јер си се истински показао часнији и од пророка, пошто си се удостојио да у водама крстиш Онога кога си проповедао.',
      en: 'The memory of the righteous is celebrated with hymns of praise, but the Lord’s testimony is sufficient for you, O Forerunner. You were shown in truth to be the most honorable of the prophets, for you were deemed worthy to baptize in the streams of the Jordan Him whom you proclaimed.',
    },
    kontakion: {
      sr: 'Јорданове струје устрашише се од доласка Твога, Христе, а Јован се с радошћу крштаваше; моли Христа Бога за душе наше.',
      en: 'The streams of Jordan trembled at Thy coming, O Christ, while John gladly baptized Thee. Intercede with Christ our God for our souls!',
    },
  },
  'sv-sava': {
    tone: 3,
    troparion: {
      sr: 'Пута који води у живот, наставник и првопрестолник и учитељ био си; јер прво дошавши, светитељу Саво, отачаство своје просветио си и препородивши га Духом Светим, као дрва маслинова у мисленом рају насадио си свеосвећена чеда твоја. Зато, као сапрестолника апостола и светитеља поштујући те, молимо се: моли Христа Бога да нам дарује велику милост!',
      en: 'Thou wast the guide of the path that leadeth unto life, the first hierarch and teacher, O Saint Sava. Having first enlightened thy homeland and regenerated it by the Holy Spirit, thou didst plant thy children like olive trees in the spiritual paradise. Therefore, honoring thee as equal to the apostles and hierarchs, we pray: entreat Christ our God to grant us great mercy!',
    },
    kontakion: {
      sr: 'Као великог првосвештеника и саученика апостола, Црква српска слави те, светитељу Саво; но као онај који имаш слободу пред Господом, чувај нас од свих беда који ти кличемо: Радуј се, оче Саво богомудри!',
      en: 'As the great first hierarch and companion of the apostles, the Serbian Church doth glorify thee, O Saint Sava. Having boldness before the Lord, guard us from all adversities as we cry unto thee: Rejoice, O divinely wise Father Sava!',
    },
  },
  sretenje: {
    tone: 1,
    troparion: {
      sr: 'Радуј се, благодатна Богородице Дјево, јер из Тебе засија Сунце правде, Христос Бог наш, просвећујући оне у тами. Весели се и ти, старче праведни, који си у наручје примио Ослободитеља душа наших, Који нам дарује и васкрсење.',
      en: 'Rejoice, O Virgin Theotokos, full of grace! From thee shone the Sun of Righteousness, Christ our God, enlightening those who sat in darkness. Rejoice and be glad, O righteous elder, thou didst accept in thine arms the Redeemer of our souls, Who granteth us the Resurrection!',
    },
    kontakion: {
      sr: 'Утробу Дјевичину осветио си рођењем Твојим, и руке Симеонове благословио си, као што је доликовало, предухитривши и сада спасао си нас, Христе Боже.',
      en: 'By Thy Nativity Thou didst sanctify the Virgin’s womb and didst bless Simeon’s hands, O Christ God. Now Thou hast come and saved us through love; grant peace to all Orthodox Christians!',
    },
  },
  'sv-3-23-ulazak-gospoda-isusa-hri': {
    tone: 1,
    troparion: {
      sr: 'Опште васкрсење пре Твога страдања уверавајући, из мртвих си подигао Лазара, Христе Боже. Зато и ми, као деца знаке победе носећи, Теби победиоцу смрти кличемо: Осана на висинама, благословен који долази у име Господње!',
      en: 'By raising Lazarus from the dead before Thy Passion, Thou didst confirm the universal resurrection, O Christ God. Like the children with palms of victory, we cry out to Thee, O Vanquisher of death: Hosanna in the highest! Blessed is He that cometh in the name of the Lord!',
    },
    kontakion: {
      sr: 'На престолу на небу, на ждребету на земљи ношен, Христе Боже, примио си хвалу анђела и песму деце која Ти клицаху: Благословен си Ти који долазиш да позовеш Адама!',
      en: 'Sitting on Thy throne in heaven, carried on a foal upon the earth, O Christ God, accept the praise of angels and the songs of children crying: Blessed art Thou Who comest to recall Adam!',
    },
  },
  blagovesti: {
    tone: 4,
    troparion: {
      sr: 'Данас је почетак нашега спасења и откривење од века скривене тајне: Син Божији постаје Син Дјеве, и Гаврило благодат благовести. Стога и ми с њим Богородици закликнимо: Радуј се, благодатна, Господ је с Тобом!',
      en: 'Today is the beginning of our salvation, and the revelation of the eternal mystery. The Son of God becometh the Son of the Virgin as Gabriel announceth the coming of grace. Together with him let us cry to the Theotokos: Rejoice, O full of grace, the Lord is with thee!',
    },
    kontakion: {
      sr: 'Теби, Војвоткињи која се бори за нас, ми, слуге Твоје, избавивши се од зала, узносимо победне и захвалне песме, Богородице.',
      en: 'To thee, the Champion Leader, we thy servants dedicate a feast of victory and thanksgiving as ones rescued out of sufferings, O Theotokos!',
    },
  },
  'sv-3-30-v-a-s-k-r-s-vaskrsenje-g': {
    tone: 5,
    troparion: {
      sr: 'Христос васкрсе из мртвих, смрћу смрт уништи, и онима у гробовима живот дарова!',
      en: 'Christ is risen from the dead, trampling down death by death, and upon those in the tombs bestowing life!',
    },
    kontakion: {
      sr: 'Ако и у гроб сиђе, Бесмртни, но адову си разорио силу, и васкрсао си као Победилац, Христе Боже, женама мироносицама рекавши: Радујте се! И Твојим апостолима мир дарујући, онима који падоше васкрсење подајеш.',
      en: 'Thou didst descend into the tomb, O Immortal, yet Thou didst destroy the power of death. In victory didst Thou arise, O Christ God, proclaiming, “Rejoice!” to the Myrrh-bearing Women, granting peace to Thine apostles, and bestowing resurrection on the fallen!',
    },
  },
  'sv-5-8-vaznesenje-gospodnje-spa': {
    tone: 4,
    troparion: {
      sr: 'Вазнео си се у слави, Христе Боже наш, радост учинивши ученицима обећањем Светога Духа, потврдивши их благословом да си Ти Син Божији, Избавитељ света.',
      en: 'Thou hast ascended in glory, O Christ our God, granting joy to Thy disciples by the promise of the Holy Spirit. Through the blessing they were assured that Thou art the Son of God, the Redeemer of the world!',
    },
    kontakion: {
      sr: 'Испунивши домострој за нас и сјединивши земаљско с небеским, вазнео си се у слави, Христе Боже наш, никако се не удаљујући, но остајући неразлучно.',
      en: 'When Thou didst fulfill the dispensation for our sake, and unite earth to heaven, Thou didst ascend in glory, O Christ our God, not being parted from those who love Thee, but remaining with them!',
    },
  },
  djurdjevdan: {
    tone: 4,
    troparion: {
      sr: 'Као ослободитељ заробљених и заштитник убогих, лекар немоћних и царева победник, победоносче великомучениче Георгије, моли Христа Бога да спасе душе наше.',
      en: 'As the deliverer of captives and defender of the poor, physician of the sick, and champion of kings, O victorious Great-Martyr George, intercede with Christ our God to save our souls!',
    },
    kontakion: {
      sr: 'Обрађен од Бога, показао си се као часни земљоделац побожности, сабирајући себи снопље врлина; јер сејавши у сузама, у радости си пожњео.',
      en: 'God raised thee as His own gardener of godliness, gathering for thyself the sheaves of virtue; having sown in tears, thou hast reaped with joy, O Great-Martyr George!',
    },
  },
  'sv-vasilije-ostroski': {
    tone: 4,
    troparion: {
      sr: 'Од младости си се сав Господу предао, пребивајући у молитвама, труду и постовима, оче богоносни; пример си био стаду своме, зато те Бог и прославио даром исцељења, оче Василије Острошки. Моли Христа Бога да спасе душе наше!',
      en: 'From youth thou gavest thyself wholly unto the Lord, abiding in prayers, labors, and fasts, O God-bearing Father. Thou wast an example of virtue unto thy flock; therefore God glorified thee with the gift of healing, O Father Basil of Ostrog. Entreat Christ our God to save our souls!',
    },
    kontakion: {
      sr: 'Оче свети, Василије чудотворче, ти си заштитник верних и брзи помоћник у свим невољама; исцељујеш болесне и крепиш слабе; моли Христа Бога за спасење душа наших!',
      en: 'O holy Father, wonderworker Basil, thou art a protector of the faithful and swift helper in every affliction; healing the sick and strengthening the weak, entreat Christ our God for the salvation of our souls!',
    },
  },
  preobrazenje: {
    tone: 7,
    troparion: {
      sr: 'Преобразио си се на гори, Христе Боже, показавши ученицима Твојим славу Твоју, колико могаху. Нека засија и нама грешнима светлост Твоја вечна, молитвама Богородице, Дародавче светлости, слава Ти!',
      en: 'Thou wast transfigured on the mountain, O Christ God, revealing Thy glory to Thy disciples as far as they could bear it. Let Thine everlasting light also shine upon us sinners, through the prayers of the Theotokos. O Giver of Light, glory to Thee!',
    },
    kontakion: {
      sr: 'На гори си се преобразио, и колико су могли ученици Твоји видеше славу Твоју, Христе Боже, да када Те виде распетога, разумеју да је страдање добровољно.',
      en: 'On the mountain Thou wast transfigured, O Christ God, and Thy disciples beheld Thy glory as far as they could see it; so that when they would behold Thee crucified, they would understand that Thy suffering was voluntary!',
    },
  },
  uspenje: {
    tone: 1,
    troparion: {
      sr: 'У рођењу си девство сачувала, у уснућу свет ниси оставила, Богородице. Прешла си у живот, будући Мајка Живота, и молитвама Твојим избављаш од смрти душе наше.',
      en: 'In giving birth thou didst preserve thy virginity; in falling asleep thou didst not forsake the world, O Theotokos. Thou wast translated to life, O Mother of Life, and by thy prayers thou dost deliver our souls from death!',
    },
    kontakion: {
      sr: 'Нити гроб, нити смрт могоше задржати Богородицу, неуспављиву у молитвама и у заступништвима непоколебљиву наду.',
      en: 'Neither the tomb nor death could hold the Theotokos, who is constant in prayer and our firm hope in her intercessions!',
    },
  },
  'sveta-petka': {
    tone: 8,
    troparion: {
      sr: 'Пустињски и тиховатељни живот заволевши, и за Христом Жеником својим усрдно пошавши, Његов благи јарам у младости својој узела си, преподобна мати Параскево; моли Христа Бога да спасе душе наше!',
      en: 'Having loved the still life of the desert and zealously followed Christ thy Bridegroom, in thy youth thou didst take up His gentle yoke, O Venerable Mother Paraskeva. Entreat Christ our God to save our souls!',
    },
    kontakion: {
      sr: 'Светилом побожности засијала си у Цркви Христовој, преподобна Параскево; моли Господа да нам подари мир и велику милост!',
      en: 'As a beacon of piety thou hast shone in the Church of Christ, O Venerable Paraskeva; entreat the Lord to grant us peace and great mercy!',
    },
  },
  vidovdan: {
    tone: 3,
    troparion: {
      sr: 'Возљубивши красоту славе Божије, на земљи си угодник Његов постао и талент теби дати својим трудом си умножио, блажени кнеже Лазаре; моли Христа Бога да спасе душе наше!',
      en: 'Having loved the beauty of God’s glory, thou didst become His faithful servant upon earth, multiplying the talent entrusted to thee by thy sacrifice, O blessed Prince Lazar. Entreat Christ our God to save our souls!',
    },
    kontakion: {
      sr: 'Земаљско си царство оставио и небеско наследио, великомучениче кнеже Лазаре; моли се за народ свој и за мир целога света.',
      en: 'Thou didst exchange an earthly kingdom for the Kingdom of Heaven, O Great-Martyr Prince Lazar; intercede for thy people and for the peace of the whole world!',
    },
  },
  mitrovdan: {
    tone: 3,
    troparion: {
      sr: 'Великог те је у невољама нашла поборника васељена, страстотрпче, који си незнабошце победио. Као што си Лијеву гордост уништио и на подвиг охрабрио Нестора, тако, свети Димитрије, моли Христа Бога да нам дарује велику милост!',
      en: 'The world has found in thee a great champion in time of peril, O passion-bearer, as thou didst put the Gentiles to flight. Even as thou didst humble the pride of Lyaios and give courage to Nestor, so also, O Saint Demetrius, entreat Christ our God to grant us great mercy!',
    },
    kontakion: {
      sr: 'Потоцима крви твоје, Димитрије, Бог је обагро Цркву, давши ти непобедиву моћ и чувајући град твој неповређен.',
      en: 'God dyed the Church purple with the streams of thy blood, O Demetrius, granting thee invincible might and keeping thy city unharmed!',
    },
  },
  arandjelovdan: {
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
};

let updated = 0;
for (const s of saints) {
  const b = BESPOKE[s.id];
  if (!b) continue;
  s.tone = b.tone;
  s.troparion = b.troparion;
  s.kontakion = b.kontakion;
  updated++;
  console.log(`  ✓ ${s.id} (${s.name.en}) — Tone ${b.tone}`);
}

fs.writeFileSync(saintsPath, JSON.stringify(saints, null, 2), 'utf8');
console.log(`\nSeeded bespoke authentic hymns for ${updated} major feasts & Krsne Slave.`);

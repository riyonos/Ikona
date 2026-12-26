/**
 * Batch 2: Seeds 20 more authentic traditional Orthodox Troparia, Kontakia, and
 * exact Tones (Serbian & English) for major feasts and Krsne Slave.
 */
import fs from 'node:fs';
import path from 'node:path';

const saintsPath = path.resolve('src/data/saints.json');
const saints = JSON.parse(fs.readFileSync(saintsPath, 'utf8'));

const MORE_HYMNS = {
  obrezanje: {
    tone: 1,
    troparion: {
      sr: 'На престолу огњеном на висини седећи са Беспочетним Оцем и Божанственим Духом, благоволио си да се родиш на земљи од Дјеве Мајке, Исусе; стога и обрезан би као човек осмога дана. Слава преблагом савету Твоме!',
      en: 'Throned on high with the Eternal Father and Thy divine Spirit, O Jesus, Thou didst will to be born on earth of the unwedded handmaiden, Thy Mother. Therefore Thou wast circumcised as a man eight days old. Glory to Thy most gracious counsel!',
    },
    kontakion: {
      sr: 'Свеопшти Господ трпи обрезање и помиловањем својим одсеца грехове смртних; даје спасење данас свету.',
      en: 'The Lord of all accepteth circumcision and in His goodness cutteth off the sins of mortals; today He giveth salvation to the world!',
    },
  },
  'sv-vasilije-veliki': {
    tone: 1,
    troparion: {
      sr: 'По свој земљи оде глас твој, који прими реч твоју, којом си богодолично учио, природу бића си објаснио, људске обичаје украсио, царско свештенство, оче преподобни Василије; моли Христа Бога да спасе душе наше.',
      en: 'Thy proclamation hath gone out into all the earth, which received thy word; thereby thou didst teach as becometh God, explain the nature of created things, and adorn the manners of men. O royal priesthood, venerable Father Basil, entreat Christ our God to save our souls!',
    },
    kontakion: {
      sr: 'Јавио си се као непоколебљиви темељ Цркве, дајући свим људима неодузимљиво господство и запечативши га својим учењем, преподобни Василије.',
      en: 'Thou wast revealed as the sure foundation of the Church, granting all men a lordship which cannot be taken away, sealing it with thy teaching, O heavenly-minded Basil!',
    },
  },
  'sv-ignjatije': {
    tone: 4,
    troparion: {
      sr: 'Као саучесник апостола и наследник њиховога престола, у делима си нашао улаз у богосозерцање, богонадахнути. Због тога си реч истине право тумачио и због вере до крви пострадао, свештеномучениче Игњатије.',
      en: 'By sharing in the ways of the Apostles and succeeding to their throne, thou didst find through thy deeds an entry to divine vision, O inspired one. Therefore, rightly dividing the word of truth, thou didst endure unto blood for the faith, O Hieromartyr Ignatius!',
    },
    kontakion: {
      sr: 'Светли дан твојих светлоносних подвига проповеда унапред свима Онога који је у пећини рођен; јер желећи да се њиме насладиш, похитао си да будеш поједен од зверова, богоносни Игњатије.',
      en: 'The bright day of thy radiant contests proclaimeth in advance Him Who was born in the cave; for desiring to enjoy Him, thou didst hasten to be devoured by wild beasts, O God-bearing Ignatius!',
    },
  },
  'sv-tri-jerarha': {
    tone: 4,
    troparion: {
      sr: 'Као равни апостолима и учитељи васељене, молите Владику свих да мир подари свету и душама нашим велику милост.',
      en: 'As ones equal in honor to the Apostles and teachers of the world, entreat the Master of all to grant peace to the world and great mercy to our souls!',
    },
    kontakion: {
      sr: 'Свештене и божанске проповеднике, врх учитеља, Господе, примио си у уживање добара Твојих и упокојење; јер њихове трудове и смрт примио си више од сваке жртве свеспаљенице.',
      en: 'Thou hast taken up to Thy blessedness and rest, O Lord, the sacred and godlike heralds, the chiefs of the teachers; for Thou hast accepted their labors and death as above every burnt offering!',
    },
  },
  'sv-simeon-mirotocivi': {
    tone: 3,
    troparion: {
      sr: 'Божанствене благодати био си сасуд, преподобни оче наш Симеоне; јер си примио силу од Господа и свету оставио мироточиве мошти, оче преподобни; моли Христа Бога да спасе душе наше.',
      en: 'A vessel of divine grace thou didst become, O our venerable Father Simeon; for having received strength from the Lord, thou didst leave the world thy myrrh-streaming relics. Entreat Christ our God to save our souls!',
    },
    kontakion: {
      sr: 'Земаљско си царство оставио ради љубави Христове и у монашком лику анђеоски поживео; стога ти певамо: Радуј се, Симеоне Мироточиви!',
      en: 'Thou didst leave an earthly kingdom for the love of Christ and lived an angelic life as a monk; therefore we sing to thee: Rejoice, O Simeon the Myrrh-Streaming!',
    },
  },
  'sv-marko': {
    tone: 3,
    troparion: {
      sr: 'Апостоле свети и јеванђелисто Марко, моли милостивог Бога да опроштај сагрешења подари душама нашим.',
      en: 'O Holy Apostle and Evangelist Mark, intercede with the merciful God to grant our souls forgiveness of sins!',
    },
    kontakion: {
      sr: 'Примивши благодат Духа с висине, покидао си мреже мудраца и уловио све народе, приводећи их Владици своме, славни Марко.',
      en: 'Having received the grace of the Spirit from on high, thou didst break the snares of the wise and draw all nations to thy Master, O glorious Mark!',
    },
  },
  'sv-kirilo-metodije': {
    tone: 4,
    troparion: {
      sr: 'Као равни апостолима и учитељи словенских земаља, Кирило и Методије богомудри, молите Владику свих да све словенске народе утврди у православљу и једномислију.',
      en: 'O divinely wise Cyril and Methodius, equals of the Apostles and teachers of the Slavic lands, entreat the Master of all to confirm all Slavic peoples in Orthodoxy and like-mindedness!',
    },
    kontakion: {
      sr: 'Свештену двојицу просветитеља наших почаствујмо, који су нам преводом божанскога Писма отворили извор богопознања.',
      en: 'Let us honor the sacred pair of our enlighteners, who by translating the divine Scriptures opened for us the fountain of the knowledge of God!',
    },
  },
  'sv-konstantin-jelena': {
    tone: 8,
    troparion: {
      sr: 'Крста Твојега образ на небу видевши и као Павле позив не од људи примивши, међу царевима апостол Твој, Господе, царски град у руке Твоје положи; спаси га свагда у миру, молитвама Богородице.',
      en: 'Having seen the image of Thy Cross in heaven, and like Paul having received a call not from men, Thine apostle among kings, O Lord, placed the imperial city in Thy hands; keep it ever in peace through the prayers of the Theotokos!',
    },
    kontakion: {
      sr: 'Константин данас са мајком Јеленом јавља Крст, свечасно дрво, посрамљујући све неверне и дарујући вернима победу.',
      en: 'Today Constantine with his mother Helen revealeth the Cross, the most precious Wood, putting all unbelievers to shame and granting victory to the faithful!',
    },
  },
  'rodjenje-jovana': {
    tone: 4,
    troparion: {
      sr: 'Пророче и Претечо доласка Христовог, достојно те хвалити не можемо ми који те с љубављу поштујемо; јер нероткиње неплодност и оца безгласје разреши се славним и часним твојим рођењем.',
      en: 'O Prophet and Forerunner of the coming of Christ, though we cannot praise thee worthily, we honor thee with love; for the barrenness of thy mother and the silence of thy father were loosed at thy glorious birth!',
    },
    kontakion: {
      sr: 'Раније нероткиња данас Христовог Претечу рађа, и он је испуњење свакога пророчанства.',
      en: 'Today the formerly barren woman giveth birth to Christ’s Forerunner, who is the fulfillment of every prophecy!',
    },
  },
  petrovdan: {
    tone: 4,
    troparion: {
      sr: 'Апостола првопрестолници и васељене учитељи, Владику свих молите да мир свету дарује и душама нашим велику милост.',
      en: 'O leaders of the Apostles and teachers of the world, entreat the Master of all to grant peace to the world and great mercy to our souls!',
    },
    kontakion: {
      sr: 'Тврде и богопроповедане проповеднике, врх ученика Твојих, Господе, примио си у уживање добара Твојих и упокојење.',
      en: 'O Lord, Thou hast taken up to eternal rest and to the enjoyment of Thy blessings the two divinely inspired heralds, the leaders of Thy disciples!',
    },
  },
  ilindan: {
    tone: 4,
    troparion: {
      sr: 'У телу анђео, пророка темељ, други Претеча доласка Христовога, Илија славни, посла благодат одозго Јелисеју да болести одгони и губавце очишћује.',
      en: 'The incarnate angel and cornerstone of the prophets, the second forerunner of the coming of Christ, the glorious Elijah, sent down grace from above to Elisha to dispel sickness and cleanse lepers!',
    },
    kontakion: {
      sr: 'Пророче и прозорљивче великих дела Бога нашега, Илија великоимени, који си речју својом зауставио облаке, моли за нас јединога Човекољупца.',
      en: 'O Prophet and foreseer of the great works of our God, O Elijah of great renown, who by thy word didst stay the rain clouds, intercede for us with the only Lover of mankind!',
    },
  },
  'sv-pantelejmon': {
    tone: 3,
    troparion: {
      sr: 'Страстотрпче свети и исцелитељу Пантелејмоне, моли милостивога Бога да опроштај сагрешења подари душама нашим.',
      en: 'O Holy Passion-bearer and Healer Panteleimon, intercede with the merciful God to grant our souls forgiveness of sins!',
    },
    kontakion: {
      sr: 'Подражавалац Милостивога будући, и благодат исцељења од Њега примивши, страстотрпче и мучениче Христа Бога, молитвама твојим душевне болести наше исцели.',
      en: 'Being an imitator of the Merciful One and having received the grace of healing from Him, O passion-bearer and martyr of Christ God, by thy prayers heal our spiritual infirmities!',
    },
  },
  usekovanje: {
    tone: 2,
    troparion: {
      sr: 'Спомен праведника с похвалама, а теби је довољно сведочанство Господње, Претечо; јер си се истински показао часнији и од пророка.',
      en: 'The memory of the righteous is celebrated with hymns of praise, but the Lord’s testimony is sufficient for you, O Forerunner. You were shown in truth to be the most honorable of the prophets!',
    },
    kontakion: {
      sr: 'Славно усековање Претече би домострој неки божанствени, да и онима у аду проповеда долазак Спаситељев.',
      en: 'The glorious beheading of the Forerunner became a divine dispensation, that he might also preach to those in Hades the coming of the Savior!',
    },
  },
  'rodjenje-bogorodice': {
    tone: 4,
    troparion: {
      sr: 'Рођење Твоје, Богородице Дјево, радост објави свој васељени; јер из Тебе засија Сунце правде, Христос Бог наш.',
      en: 'Thy Nativity, O Virgin Theotokos, hath proclaimed joy to the whole universe; for from thee shone forth the Sun of Righteousness, Christ our God!',
    },
    kontakion: {
      sr: 'Јоаким и Ана од срамоте бездетности, и Адам и Ева од пропадљивости смрти ослободише се, Пречиста, у светом рођењу Твоме.',
      en: 'By thy Nativity, O Most Pure Virgin, Joachim and Anna are freed from barrenness; Adam and Eve from the corruption of death!',
    },
  },
  vozdvizenje: {
    tone: 1,
    troparion: {
      sr: 'Спаси, Господе, људе Своје и благослови наслеђе Своје, победе православним хришћанима над противницима дарујући и Твоје сачувавајући крстом Твојим живљење.',
      en: 'O Lord, save Thy people and bless Thine inheritance; grant victories to the faithful over their adversaries, and by virtue of Thy Cross preserve Thy habitation!',
    },
    kontakion: {
      sr: 'Узнесивши се на Крст добровољно, истоименоме Твоме новом живљењу милости Твоје даруј, Христе Боже.',
      en: 'As Thou wast voluntarily raised upon the Cross for our sake, grant mercy to those who are called by Thy Name, O Christ God!',
    },
  },
  'sv-luka': {
    tone: 5,
    troparion: {
      sr: 'Апостолских дела списатеља и Христа Јеванђелија тајнописца, непоновљивог Луку прославимо, који је написао оно што спашава душе наше.',
      en: 'Let us praise with sacred hymns Luke, the holy Apostle, recorder of the Acts and the ineffable Gospel of Christ, the physician who healeth our souls!',
    },
    kontakion: {
      sr: 'Ученик постаде божанствене Речи, са Павлом сву земљу просветивши, богонадахнути Луко.',
      en: 'Thou didst become a disciple of the divine Word, enlightening the whole earth together with Paul, O divinely inspired Luke!',
    },
  },
  'sv-kozma-damjan': {
    tone: 8,
    troparion: {
      sr: 'Свети бесребреници и чудотворци Козмо и Дамјане, посетите немоћи наше; бесплатно примисте, бесплатно нам дајте.',
      en: 'Holy Unmercenaries and Wonderworkers Cosmas and Damian, visit our infirmities; freely you have received, freely give to us!',
    },
    kontakion: {
      sr: 'Примивши благодат исцељења, изливате здравље онима који су у невољама, лекари славни и чудотворци.',
      en: 'Having received the grace of healing, you pour forth health to those in affliction, O glorious physicians and wonderworkers!',
    },
  },
  'sv-jovan-zlatousti': {
    tone: 8,
    troparion: {
      sr: 'Уста твоја као светлост огња засијавши, васељену просветише; не среброљубља свету ризнице положише, висину нам смиреноумља показаше. Оче Јоване Златоусти, моли Слова, Христа Бога, да спасе душе наше.',
      en: 'Grace shining forth from thy lips like a beacon has enlightened the universe. It has shown to the world the riches of poverty; it has revealed to us the heights of humility. O Father John Chrysostom, intercede with Christ the Word to save our souls!',
    },
    kontakion: {
      sr: 'Са небеса си примио божанствену благодат, и устима твојим учиш све да се клањају у Тројици јединоме Богу, Јоване Златоусти свеблажени.',
      en: 'Thou hast received divine grace from heaven, and with thy lips thou teachest all men to worship the One God in Trinity, O all-blessed John Chrysostom!',
    },
  },
  'sv-matej': {
    tone: 3,
    troparion: {
      sr: 'Усрдно оставивши царину, следовао си Владици Христу који те је позвао, славни апостоле Матеју; моли Христа Бога да спасе душе наше.',
      en: 'With zeal thou didst cast aside the customs table and follow Christ the Master Who called thee, O glorious Apostle Matthew. Entreat Christ our God to save our souls!',
    },
    kontakion: {
      sr: 'Јарам царине одбацивши, изашао си под јарам правде, јавивши се као прекрасни трговац, богонадахнути Матеју.',
      en: 'Casting aside the yoke of the tax booth, thou didst take up the yoke of righteousness and prove thyself a noble merchant, O divinely inspired Matthew!',
    },
  },
  vavedenje: {
    tone: 4,
    troparion: {
      sr: 'Данас је предображење благовољења Божијега и проповед спасења људи: у храму Божијем јасно се Дјева јавља и Христа свима предсказује.',
      en: 'Today is the prelude of the good will of God, of the preaching of the salvation of mankind. The Virgin appeareth in the temple of God, in anticipation proclaiming Christ to all!',
    },
    kontakion: {
      sr: 'Пречисти храм Спаситељев, многоцена одаја и Дјева, свештена ризница славе Божије, данас се уводи у дом Господњи.',
      en: 'The most pure Temple of the Savior, the precious Chamber and Virgin, the sacred Treasure of the glory of God, is presented today to the house of the Lord!',
    },
  },
  'sv-andrej': {
    tone: 4,
    troparion: {
      sr: 'Као првозвани од апостола и врховнога брат, Владици свих, Андреју, моли се да мир свету дарује и душама нашим велику милост.',
      en: 'As the first-called of the Apostles and brother of their leader, O Andrew, entreat the Master of all to grant peace to the world and great mercy to our souls!',
    },
    kontakion: {
      sr: 'Храбрости истоименога и проповедника божанственога, Црква пева првозванога Андреја, похвалимо га сви!',
      en: 'Let us praise Andrew, the herald of God, the namesake of courage, the first-called of the Savior’s disciples and brother of Peter!',
    },
  },
};

let count = 0;
for (const s of saints) {
  const b = MORE_HYMNS[s.id];
  if (!b) continue;
  s.tone = b.tone;
  s.troparion = b.troparion;
  s.kontakion = b.kontakion;
  count++;
}
fs.writeFileSync(saintsPath, JSON.stringify(saints, null, 2), 'utf8');
console.log(`Seeded ${count} additional bespoke major feast/Slava hymns (total bespoke now: ${18 + count + 4}).`);

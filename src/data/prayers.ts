/**
 * Prayer book (Молитвослов) content for Ikona.
 *
 * Serbian (`sr`) is authored in Cyrillic only (ekavian, following the
 * Молитвослов СПЦ); the Latin script is derived at runtime by transliteration.
 * English (`en`) follows standard Orthodox prayer-book wording
 * (Jordanville / OCA tradition). Paragraphs are separated by a blank line.
 */
import type { Bi, Prayer } from './types';

const MOLITVOSLOV: Bi = { sr: "Молитвослов СПЦ", en: "Orthodox Prayer Book" };
const LITURGY: Bi = { sr: "Божанствена Литургија", en: "Divine Liturgy" };
const TREBNIK: Bi = { sr: "Требник СПЦ", en: "Book of Needs (Euchologion)" };
const CHRYSOSTOM: Bi = { sr: "Св. Јован Златоусти", en: "St. Jovan Zlatousti (John Chrysostom)" };
const BASIL: Bi = { sr: "Св. Василије Велики", en: "St. Vasilije Veliki (Basil the Great)" };
const MACARIUS: Bi = { sr: "Св. Макарије Велики", en: "St. Makarije Veliki" };
const SIMEON_SONG: Bi = { sr: "Песма Симеона Богопримца (Лк. 2, 29–32)", en: "Song of Simeon (Luke 2:29–32)" };
const AKATHIST_BOOK: Bi = { sr: "Акатистник", en: "Book of Akathists" };
const CANON_BOOK: Bi = { sr: "Канонник / Молитвослов СПЦ", en: "Book of Canons / Orthodox Prayer Book" };

export const PRAYERS: Prayer[] = [
  // ───────────────────────────── DAILY ─────────────────────────────
  {
    id: "daily-trisveto",
    category: "daily",
    title: { sr: "Трисвето (почетне молитве)", en: "The Trisagion Prayers" },
    text: {
      sr: `У име Оца и Сина и Светога Духа. Амин.

Слава Теби, Боже наш, слава Теби.

Свети Боже, Свети Крепки, Свети Бесмртни, помилуј нас. (трипут)

Слава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин.

Пресвета Тројице, помилуј нас; Господе, очисти грехе наше; Владико, опрости безакоња наша; Свети, посети и исцели немоћи наше, имена Твога ради.

Господе, помилуј. (трипут)

Слава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин.

Оче наш који си на небесима, да се свети име Твоје, да дође Царство Твоје, да буде воља Твоја и на земљи као на небу. Хлеб наш насушни дај нам данас, и опрости нам дугове наше као што и ми опраштамо дужницима својим, и не уведи нас у искушење, но избави нас од злога.

Јер је Твоје Царство и сила и слава, Оца и Сина и Светога Духа, сада и увек и у векове векова. Амин.`,
      en: `In the name of the Father, and of the Son, and of the Holy Spirit. Amen.

Glory to Thee, our God, glory to Thee.

Holy God, Holy Mighty, Holy Immortal, have mercy on us. (Thrice)

Glory to the Father, and to the Son, and to the Holy Spirit, both now and ever, and unto the ages of ages. Amen.

O Most Holy Trinity, have mercy on us. O Lord, cleanse us from our sins. O Master, pardon our transgressions. O Holy One, visit and heal our infirmities, for Thy name's sake.

Lord, have mercy. (Thrice)

Glory to the Father, and to the Son, and to the Holy Spirit, both now and ever, and unto the ages of ages. Amen.

Our Father, Who art in heaven, hallowed be Thy name. Thy kingdom come, Thy will be done, on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from the evil one.

For Thine is the kingdom, and the power, and the glory, of the Father, and of the Son, and of the Holy Spirit, now and ever, and unto the ages of ages. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "daily-oce-nas",
    category: "daily",
    title: { sr: "Оче наш (Молитва Господња)", en: "Our Father (The Lord's Prayer)" },
    text: {
      sr: `Оче наш који си на небесима, да се свети име Твоје, да дође Царство Твоје, да буде воља Твоја и на земљи као на небу. Хлеб наш насушни дај нам данас, и опрости нам дугове наше као што и ми опраштамо дужницима својим, и не уведи нас у искушење, но избави нас од злога.

Јер је Твоје Царство и сила и слава, Оца и Сина и Светога Духа, сада и увек и у векове векова. Амин.`,
      en: `Our Father, Who art in heaven, hallowed be Thy name. Thy kingdom come, Thy will be done, on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from the evil one.

For Thine is the kingdom, and the power, and the glory, of the Father, and of the Son, and of the Holy Spirit, now and ever, and unto the ages of ages. Amen.`,
    },
    source: { sr: "Јеванђеље по Матеју 6, 9–13", en: "Gospel of Matthew 6:9–13" },
  },
  {
    id: "daily-simvol-vere",
    category: "daily",
    title: { sr: "Символ вере", en: "The Symbol of Faith (Nicene Creed)" },
    text: {
      sr: `Верујем у једнога Бога Оца, Сведржитеља, Творца неба и земље, и свега видљивога и невидљивога.

И у једнога Господа Исуса Христа, Сина Божијега, Јединороднога, од Оца рођенога пре свих векова; Светлост од Светлости, Бога истинитога од Бога истинитога, рођенога, не створенога, једносушнога Оцу, кроз Кога је све постало;

Који је ради нас људи и ради нашега спасења сишао с небеса, и оваплотио се од Духа Светога и Марије Дјеве, и постао човек;

И Који је распет за нас у време Понтија Пилата, и страдао, и био погребен;

И Који је васкрсао у трећи дан по Писму;

И Који се вазнео на небеса, и седи са десне стране Оца;

И Који ће опет доћи са славом, да суди живима и мртвима, и Његовом Царству неће бити краја.

И у Духа Светога, Господа, Животворнога, Који од Оца исходи, Коме се заједно са Оцем и Сином клањамо и Њега заједно славимо, Који је говорио кроз пророке.

У једну, свету, саборну и апостолску Цркву.

Исповедам једно крштење за отпуштење грехова.

Чекам васкрсење мртвих,

И живот будућега века. Амин.`,
      en: `I believe in one God, the Father Almighty, Maker of heaven and earth, and of all things visible and invisible.

And in one Lord Jesus Christ, the Son of God, the Only-begotten, begotten of the Father before all ages; Light of Light, true God of true God, begotten, not made, of one essence with the Father, by Whom all things were made;

Who for us men and for our salvation came down from heaven, and was incarnate of the Holy Spirit and the Virgin Mary, and became man;

And was crucified for us under Pontius Pilate, and suffered, and was buried;

And arose again on the third day according to the Scriptures;

And ascended into heaven, and sits at the right hand of the Father;

And He shall come again with glory to judge the living and the dead, Whose kingdom shall have no end.

And in the Holy Spirit, the Lord, the Giver of Life, Who proceeds from the Father, Who with the Father and the Son together is worshipped and glorified, Who spoke by the prophets.

In one Holy, Catholic, and Apostolic Church.

I acknowledge one baptism for the remission of sins.

I look for the resurrection of the dead,

And the life of the age to come. Amen.`,
    },
    source: { sr: "Никејско-цариградски Символ вере (325. и 381. г.)", en: "Nicene-Constantinopolitan Creed (AD 325 and 381)" },
  },
  {
    id: "daily-isusova-molitva",
    category: "daily",
    title: { sr: "Исусова молитва", en: "The Jesus Prayer" },
    text: {
      sr: `Господе Исусе Христе, Сине Божији, помилуј ме грешнога.

(Жене говоре: „помилуј ме грешну“.)

Ова кратка молитва изговара се тихо и сабрано, у свако време и на сваком месту, по речи апостола: „Непрестано се молите“ (1. Сол. 5, 17).`,
      en: `Lord Jesus Christ, Son of God, have mercy on me, a sinner.

This short prayer is said quietly and attentively, at any time and in any place, according to the word of the Apostle: "Pray without ceasing" (1 Thessalonians 5:17).`,
    },
    source: { sr: "Светоотачко предање", en: "Patristic tradition (Philokalia)" },
  },
  {
    id: "daily-bogorodice-djevo",
    category: "daily",
    title: { sr: "Богородице Дјево", en: "Rejoice, O Virgin Theotokos" },
    text: {
      sr: `Богородице Дјево, радуј се, благодатна Маријо, Господ је с Тобом; благословена си Ти међу женама и благословен је плод утробе Твоје, јер си родила Спаса душа наших.`,
      en: `Rejoice, O Virgin Theotokos, Mary full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, for thou hast borne the Saviour of our souls.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "daily-dostojno-jest",
    category: "daily",
    title: { sr: "Достојно јест", en: "It Is Truly Meet" },
    text: {
      sr: `Достојно је ваистину да блаженом зовемо Тебе, Богородице, увек блажену и сасвим непорочну и Мајку Бога нашега.

Часнију од херувима и неупоредиво славнију од серафима, Тебе која си без истлења Бога Логоса родила, ваистину Богородицу, величамо.`,
      en: `It is truly meet to bless thee, O Theotokos, ever-blessed and most pure, and the Mother of our God.

More honourable than the Cherubim, and more glorious beyond compare than the Seraphim, without defilement thou gavest birth to God the Word: true Theotokos, we magnify thee.`,
    },
    source: LITURGY,
  },
  {
    id: "daily-care-nebeski",
    category: "daily",
    title: { sr: "Молитва Духу Светом (Царе небески)", en: "Prayer to the Holy Spirit (O Heavenly King)" },
    text: {
      sr: `Царе небески, Утешитељу, Душе истине, Који си свуда и све испуњаваш, Ризницо добара и Даваоче живота, дођи и усели се у нас, и очисти нас од сваке нечистоте, и спаси, Благи, душе наше.`,
      en: `O Heavenly King, the Comforter, the Spirit of Truth, Who art everywhere present and fillest all things, Treasury of blessings and Giver of life: come and abide in us, and cleanse us from every impurity, and save our souls, O Good One.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "daily-pre-jela",
    category: "daily",
    title: { sr: "Молитва пре јела", en: "Prayer Before Meals" },
    text: {
      sr: `Оче наш који си на небесима, да се свети име Твоје, да дође Царство Твоје, да буде воља Твоја и на земљи као на небу. Хлеб наш насушни дај нам данас, и опрости нам дугове наше као што и ми опраштамо дужницима својим, и не уведи нас у искушење, но избави нас од злога.

Очи свију у Тебе, Господе, уздају се, и Ти им дајеш храну у право време; отвараш руку Своју и испуњаваш све што живи по благовољењу Своме.

Слава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин. Господе, помилуј. (трипут)

Христе Боже, благослови јело и пиће слугама Твојим, јер си свет увек, сада и увек и у векове векова. Амин.`,
      en: `Our Father, Who art in heaven, hallowed be Thy name. Thy kingdom come, Thy will be done, on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from the evil one.

The eyes of all look to Thee with hope, O Lord, and Thou givest them their food in due season. Thou openest Thy hand and fillest every living thing with Thy good pleasure.

Glory to the Father, and to the Son, and to the Holy Spirit, both now and ever, and unto the ages of ages. Amen. Lord, have mercy. (Thrice)

O Christ our God, bless the food and drink of Thy servants, for Thou art holy, always, now and ever, and unto the ages of ages. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "daily-posle-jela",
    category: "daily",
    title: { sr: "Молитва после јела", en: "Prayer After Meals" },
    text: {
      sr: `Благодаримо Ти, Христе Боже наш, што си нас наситио земаљских Твојих добара; немој нас лишити ни небеског Царства Твога, него као што си међу ученике Своје дошао, Спасе, дајући им мир, дођи и к нама и спаси нас. Амин.`,
      en: `We thank Thee, O Christ our God, that Thou hast satisfied us with Thine earthly gifts; deprive us not of Thy heavenly Kingdom. But as Thou didst come among Thy disciples, O Saviour, and gavest them peace, come to us also and save us. Amen.`,
    },
    source: MOLITVOSLOV,
  },

  // ───────────────────────────── MORNING ─────────────────────────────
  {
    id: "morning-ustajuci-od-sna",
    category: "morning",
    title: { sr: "Устајући од сна", en: "Having Risen from Sleep" },
    text: {
      sr: `Устајући од сна, припадамо Ти, Благи, и анђелску песму кличемо Ти, Силни: Свет, свет, свет јеси Боже, Богородице ради помилуј нас.

Слава Оцу и Сину и Светоме Духу.

Из постеље и сна подигао си ме, Господе; ум мој просвети и срце, и уста моја отвори да певам Тебе, Света Тројице: Свет, свет, свет јеси Боже, Богородице ради помилуј нас.

И сада и увек и у векове векова. Амин.

Изненада ће Судија доћи, и свачија ће се дела открити; но са страхом кличимо у поноћи: Свет, свет, свет јеси Боже, Богородице ради помилуј нас.

Господе, помилуј. (дванаест пута)`,
      en: `Having risen from sleep, we fall down before Thee, O Blessed One, and sing to Thee, O Mighty One, the angelic hymn: Holy, Holy, Holy art Thou, O God; through the Theotokos have mercy on us.

Glory to the Father, and to the Son, and to the Holy Spirit.

From my bed and sleep Thou hast raised me up, O Lord: enlighten my mind and my heart, and open my lips that I may praise Thee, O Holy Trinity: Holy, Holy, Holy art Thou, O God; through the Theotokos have mercy on us.

Both now and ever, and unto the ages of ages. Amen.

The Judge shall come suddenly, and the deeds of every man shall be revealed; but with fear we cry at midnight: Holy, Holy, Holy art Thou, O God; through the Theotokos have mercy on us.

Lord, have mercy. (Twelve times)`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "morning-sveta-trojica",
    category: "morning",
    title: { sr: "Молитва Светој Тројици", en: "Prayer to the Holy Trinity" },
    text: {
      sr: `Устајући од сна, благодарим Ти, Света Тројице, што се због многе доброте и дуготрпљења Свога ниси разгневио на мене лењивога и грешнога, нити си ме погубио са безакоњима мојим, него си ме човекољубиво, као и обично, подигао, мене који лежах у очајању, да Ти рано појем и славим власт Твоју.

И сада просвети очи мисли моје, отвори уста моја да се учим речима Твојим, и да разумем заповести Твоје, и да творим вољу Твоју, и да Ти појем у исповедању срца, и да опевам пресвето име Твоје, Оца и Сина и Светога Духа, сада и увек и у векове векова. Амин.`,
      en: `Having risen from sleep, I thank Thee, O Holy Trinity, for through Thy great goodness and long-suffering Thou wast not wroth with me, an idler and sinner, nor hast Thou destroyed me in mine iniquities; but Thou hast shown Thy usual love for mankind, and when I was prostrate in despair, Thou hast raised me to keep the morning watch and glorify Thy majesty.

And now enlighten my mind's eye, open my mouth to study Thy words and understand Thy commandments, to do Thy will and sing to Thee in heartfelt adoration, and praise Thine all-holy name, of the Father, and of the Son, and of the Holy Spirit, now and ever, and unto the ages of ages. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "morning-sv-vasilije",
    category: "morning",
    title: { sr: "Јутарња молитва Св. Василија Великог", en: "Morning Prayer of St. Basil the Great" },
    text: {
      sr: `Сведржитељу Господе, Боже сила и свакога тела, Који живиш на висинама и на смерне гледаш, Који испитујеш срца и утробе и јасно унапред знаш тајне људске; беспочетна и присносушна Светлости, у Које нема промене ни сенке мењања: Ти, бесмртни Царе, прими молитве наше које Ти у овај час, уздајући се у мноштво милосрђа Твога, из нечистих уста приносимо; и опрости нам грехе наше, учињене делом, речју и мишљу, свесно или несвесно, и очисти нас од сваке нечистоте тела и духа.

И дај нам да будним срцем и трезвеном мишљу прођемо сву ноћ садашњега живота, очекујући долазак светлога и јавнога дана Јединороднога Сина Твога, Господа и Бога и Спаса нашега Исуса Христа, у који ће Судија свих доћи са славом да сваком да по делима његовим; да не будемо нађени као лежећи и лењиви, него као бодри и подигнути на дело, спремни да уђемо са Њим у радост и божанску дворану славе Његове, где је непрестани глас оних који празнују и неисказана сладост оних који гледају неизрециву лепоту лица Твога.

Јер си Ти истинита Светлост, која просвећује и освећује све, и Тебе пева сва твар у векове векова. Амин.`,
      en: `O Lord Almighty, God of hosts and of all flesh, Who dwellest on high and lookest down on things that are lowly, Who searchest the heart and inward parts, and clearly foreknowest the secrets of men; O unoriginate and everlasting Light, with Whom there is no variableness, neither shadow of turning: do Thou, O Immortal King, receive our supplications which we, daring because of the multitude of Thy compassions, offer Thee at the present time from defiled lips; and forgive us our sins, in deed, word, and thought, whether committed knowingly or in ignorance; and cleanse us from every defilement of flesh and spirit.

And grant us to pass through the whole night of this present life with watchful heart and sober thought, ever expecting the coming of the bright and appointed day of Thine Only-begotten Son, our Lord and God and Saviour Jesus Christ, whereon the Judge of all shall come with glory to reward each according to his deeds. May we not be found fallen and idle, but watching, and upright in activity, ready to accompany Him into the joy and divine chamber of His glory, where there is the ceaseless sound of those that keep festival, and the unspeakable delight of those that behold the ineffable beauty of Thy countenance.

For Thou art the true Light that enlighteneth and sanctifieth all, and all creation doth hymn Thee unto the ages of ages. Amen.`,
    },
    source: BASIL,
  },
  {
    id: "morning-andjeo-cuvar",
    category: "morning",
    title: { sr: "Молитва анђелу чувару (јутарња)", en: "Prayer to the Guardian Angel (Morning)" },
    text: {
      sr: `Свети анђеле, који стојиш пред мојом окајаном душом и мојим страсним животом, не остави мене грешнога, нити одступи од мене због моје неуздржљивости. Не дај места зломе демону да овлада мноме насиљем овога смртнога тела; укрепи моју јадну и слабу руку и упути ме на пут спасења.

Да, свети анђеле Божији, чувару и заштитниче јадне душе моје и тела, опрости ми све чиме сам те ожалостио у све дане живота свога, и ако сам што згрешио у ову прошлу ноћ, заклони ме у овај дан, и сачувај ме од сваког искушења противничког, да не прогневим Бога ниједним грехом; и моли се за мене Господу, да ме утврди у страху Своме и учини ме достојним слугом Своје доброте. Амин.`,
      en: `O holy Angel, attending my wretched soul and mine afflicted life, forsake me not, a sinner, neither depart from me for mine inconstancy. Give no place to the evil demon to subdue me with the oppression of this mortal body; but take me by my wretched and outstretched hand, and lead me in the way of salvation.

Yea, O holy Angel of God, the guardian and protector of my hapless soul and body, forgive me all things whatsoever wherewith I have troubled thee, all the days of my life, and if I have sinned in anything this past night, protect me on this present day, and guard me from every temptation of the enemy, that I may not anger God by any sin. And intercede with the Lord for me, that He may strengthen me in His fear, and make me a worthy servant of His goodness. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "morning-bogorodica",
    category: "morning",
    title: { sr: "Молитва Пресветој Богородици (јутарња)", en: "Prayer to the Most Holy Theotokos (Morning)" },
    text: {
      sr: `Пресвета Владичице моја Богородице, светим Твојим и свесилним молитвама отерај од мене, смиренога и окајанога слуге Твога, униније, заборав, неразумност, немарност и све гадне, лукаве и хулне помисли из окајанога мога срца и из помраченога ума мога; и угаси пламен страсти мојих, јер сам сиромашан и окајан.

И избави ме од многих и љутих успомена и намера, и од свих дејстава злих ослободи ме. Јер си благословена од свих нараштаја, и прославља се пречасно име Твоје у векове векова. Амин.`,
      en: `O my most holy Lady Theotokos, through thy holy and all-powerful prayers, banish from me, thy lowly and wretched servant, despondency, forgetfulness, folly, carelessness, and all filthy, evil and blasphemous thoughts from my wretched heart and from my darkened mind; and quench the flame of my passions, for I am poor and wretched.

And deliver me from many and cruel memories and deeds, and free me from all their evil effects. For blessed art thou by all generations, and glorified is thy most honourable name unto the ages of ages. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "morning-za-zive-i-upokojene",
    category: "morning",
    title: { sr: "Молитва за живе и упокојене", en: "Prayer for the Living and the Departed" },
    text: {
      sr: `Спаси, Господе, и помилуј оца мога духовног (име), родитеље моје (имена), сроднике, старешине, добротворе и све православне хришћане, и даруј им сва добра која су за спасење и живот вечни.

Упокој, Господе, душе уснулих слугу Твојих: родитеља мојих, сродника и добротвора (имена), и свих православних хришћана, и опрости им сва сагрешења, вољна и невољна, и даруј им Царство небеско. Амин.`,
      en: `Save, O Lord, and have mercy on my spiritual father (name), my parents (names), relatives, superiors, benefactors, and all Orthodox Christians, and grant them all things needful for salvation and eternal life.

Give rest, O Lord, to the souls of Thy departed servants: my parents, relatives and benefactors (names), and all Orthodox Christians, and forgive them all their sins, voluntary and involuntary, and grant them the Kingdom of Heaven. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "morning-pred-posao",
    category: "morning",
    title: { sr: "Молитва пред почетак сваког посла", en: "Prayer Before Beginning Any Work" },
    text: {
      sr: `Царе небески, Утешитељу, Душе истине, Који си свуда и све испуњаваш, Ризницо добара и Даваоче живота, дођи и усели се у нас, и очисти нас од сваке нечистоте, и спаси, Благи, душе наше.

Господе Исусе Христе, Сине Јединородни беспочетнога Оца Твога, Ти си рекао пречистим устима Својим: „Без Мене не можете чинити ништа.“ Господе мој, Господе, с вером обухвативши душом и срцем Тобом изречено, припадам доброти Твојој: помози ми грешноме да ово дело које почињем, Тобом самим и свршим, у име Оца и Сина и Светога Духа. Амин.`,
      en: `O Heavenly King, the Comforter, the Spirit of Truth, Who art everywhere present and fillest all things, Treasury of blessings and Giver of life: come and abide in us, and cleanse us from every impurity, and save our souls, O Good One.

O Lord Jesus Christ, Only-begotten Son of Thine unoriginate Father, Thou hast said with Thy most pure lips: "Without Me ye can do nothing." O my Lord, my Lord, in faith having embraced Thy words with my soul and heart, I fall down before Thy goodness: help me, a sinner, to accomplish through Thee Thyself this work which I am about to begin, in the name of the Father, and of the Son, and of the Holy Spirit. Amen.`,
    },
    source: MOLITVOSLOV,
  },

  // ───────────────────────────── EVENING ─────────────────────────────
  {
    id: "evening-sv-makarije",
    category: "evening",
    title: { sr: "Вечерња молитва Св. Макарија Великог", en: "Evening Prayer of St. Macarius the Great" },
    text: {
      sr: `Вечни Боже и Царе свакога створења, Који си ме удостојио да доживим и до овога часа, опрости ми грехе које сам учинио у овај дан делом, речју и мишљу; и очисти, Господе, смирену душу моју од сваке нечистоте тела и духа.

И дај ми, Господе, да ову ноћ проведем у сну мирно, да бих, уставши са смирене постеље своје, угађао пресветом имену Твоме у све дане живота свога, и победио непријатеље који ратују против мене, телесне и бестелесне.

И избави ме, Господе, од сујетних помисли које ме скрнаве, и од злих похота. Јер је Твоје Царство и сила и слава, Оца и Сина и Светога Духа, сада и увек и у векове векова. Амин.`,
      en: `O Eternal God and King of all creation, Who hast vouchsafed me to arrive at this hour, forgive me the sins that I have committed this day in deed, word, and thought; and cleanse, O Lord, my humble soul from every defilement of flesh and spirit.

And grant me, O Lord, to pass the sleep of this night in peace, that, rising from my lowly bed, I may please Thy most holy name all the days of my life, and vanquish the enemies, both bodily and bodiless, that war against me.

And deliver me, O Lord, from vain thoughts that defile me, and from evil desires. For Thine is the kingdom, and the power, and the glory, of the Father, and of the Son, and of the Holy Spirit, now and ever, and unto the ages of ages. Amen.`,
    },
    source: MACARIUS,
  },
  {
    id: "evening-zlatoust-24",
    category: "evening",
    title: { sr: "Молитва Св. Јована Златоуста (24 молитве, према броју часова дана и ноћи)", en: "Prayer of St. John Chrysostom (24 Petitions, for the Hours of the Day and Night)" },
    text: {
      sr: `1. Господе, не лиши ме небеских Твојих добара.

2. Господе, избави ме вечних мука.

3. Господе, ако сам умом или мишљу, речју или делом сагрешио, опрости ми.

4. Господе, избави ме сваког незнања и заборава, и малодушности и окамењене неосетљивости.

5. Господе, избави ме од сваког искушења.

6. Господе, просвети срце моје, које је помрачила зла жеља.

7. Господе, ја сам као човек сагрешио, а Ти као Бог милостив помилуј ме, видећи немоћ душе моје.

8. Господе, пошљи благодат Твоју у помоћ мени, да прославим име Твоје свето.

9. Господе Исусе Христе, упиши мене, слугу Твога, у књигу живота и даруј ми добар крај.

10. Господе Боже мој, иако ништа добро нисам учинио пред Тобом, дај ми по благодати Твојој да положим почетак добра.

11. Господе, ороси срце моје росом благодати Твоје.

12. Господе неба и земље, помени ме, грешног слугу Твога, хладнога и нечистога, у Царству Твоме. Амин.

13. Господе, прими ме у покајању.

14. Господе, не остави ме.

15. Господе, не уведи ме у напаст.

16. Господе, дај ми добру мисао.

17. Господе, дај ми сузе и сећање на смрт и умиљење.

18. Господе, дај ми мисао о исповедању грехова мојих.

19. Господе, дај ми смиреност, целомудреност и послушност.

20. Господе, дај ми трпљење, великодушност и кротост.

21. Господе, усади у мене корен добра, страх Твој у срце моје.

22. Господе, удостој ме да Те љубим из све душе своје и мисли и да у свему творим вољу Твоју.

23. Господе, заклони ме од неких људи и демона и страсти, и од сваке друге непристојне ствари.

24. Господе, Ти знаш да чиниш како хоћеш; нека буде воља Твоја и у мени грешноме, јер си благословен у векове. Амин.`,
      en: `1. O Lord, deprive me not of Thy heavenly good things.

2. O Lord, deliver me from eternal torments.

3. O Lord, if I have sinned in mind or thought, in word or deed, forgive me.

4. O Lord, deliver me from every ignorance and forgetfulness, from despondency and stony insensibility.

5. O Lord, deliver me from every temptation.

6. O Lord, enlighten my heart which evil desire hath darkened.

7. O Lord, as a man I have sinned, but do Thou, as the generous God, have mercy on me, seeing the infirmity of my soul.

8. O Lord, send Thy grace to my help, that I may glorify Thy holy name.

9. O Lord Jesus Christ, write me, Thy servant, in the Book of Life, and grant me a good end.

10. O Lord my God, even if I have done nothing good before Thee, yet grant me by Thy grace to make a good beginning.

11. O Lord, sprinkle into my heart the dew of Thy grace.

12. O Lord of heaven and earth, remember me, Thy sinful servant, cold of heart and impure, in Thy Kingdom. Amen.

13. O Lord, receive me in repentance.

14. O Lord, forsake me not.

15. O Lord, lead me not into temptation.

16. O Lord, grant me good thoughts.

17. O Lord, grant me tears, and remembrance of death, and compunction.

18. O Lord, grant me the thought of confessing my sins.

19. O Lord, grant me humility, chastity, and obedience.

20. O Lord, grant me patience, magnanimity, and meekness.

21. O Lord, implant in me the root of good, Thy fear in my heart.

22. O Lord, vouchsafe me to love Thee with all my soul and mind, and in all things to do Thy will.

23. O Lord, shelter me from certain men, and demons, and passions, and from every other unbefitting thing.

24. O Lord, Thou knowest that Thou doest as Thou wilt; let Thy will be done in me, a sinner, for blessed art Thou unto the ages. Amen.`,
    },
    source: CHRYSOSTOM,
  },
  {
    id: "evening-andjeo-cuvar",
    category: "evening",
    title: { sr: "Молитва анђелу чувару (вечерња)", en: "Prayer to the Guardian Angel (Evening)" },
    text: {
      sr: `Анђеле Христов, свети чувару мој и заштитниче душе и тела мога, опрости ми све што сам сагрешио у данашњи дан, и избави ме од сваког лукавства противничког непријатеља, да ниједним грехом не прогневим Бога мога.

Него се моли за мене, грешнога и недостојнога слугу, да ме покажеш достојним доброте и милости Свесвете Тројице и Матере Господа мога Исуса Христа и свих светих. Амин.`,
      en: `O Angel of Christ, my holy guardian and protector of my soul and body, forgive me all wherein I have sinned this day, and deliver me from all the wiles of the enemy, that I may not anger my God by any sin.

But pray for me, a sinful and unworthy servant, that thou mayest show me worthy of the kindness and mercy of the All-holy Trinity, and of the Mother of my Lord Jesus Christ, and of all the Saints. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "evening-sto-sagresih",
    category: "evening",
    title: { sr: "Господе Боже наш, што сагреших данас", en: "O Lord Our God, Wherein I Have Sinned Today" },
    text: {
      sr: `Господе Боже наш, што сагреших у дан овај речју, делом и мишљу, као благ и човекољубац опрости ми.

Мирни и безметежни сан дај ми. Анђела Твога чувара пошљи, да ме заклања и чува од свакога зла. Јер си Ти чувар душа и тела наших, и Теби славу узносимо, Оцу и Сину и Светоме Духу, сада и увек и у векове векова. Амин.`,
      en: `O Lord our God, as Thou art good and the Lover of mankind, forgive me wherein I have sinned today in word, deed, and thought.

Grant me peaceful and undisturbed sleep. Send Thy guardian angel to protect and keep me from all evil. For Thou art the guardian of our souls and bodies, and unto Thee we ascribe glory, to the Father, and to the Son, and to the Holy Spirit, now and ever, and unto the ages of ages. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "evening-bogorodica",
    category: "evening",
    title: { sr: "Молитва Пресветој Богородици (вечерња)", en: "Prayer to the Most Holy Theotokos (Evening)" },
    text: {
      sr: `Благога Цара блага Мати, пречиста и благословена Богородице Маријо, милост Сина Твога и Бога нашега излиј на страсну душу моју, и молитвама Твојим упути ме на добра дела, да преостало време живота свога без порока проведем и Тобом рај нађем, Богородице Дјево, једина чиста и благословена.`,
      en: `O good Mother of the good King, most pure and blessed Theotokos Mary, do thou pour out the mercy of thy Son and our God upon my passionate soul, and by thine intercessions guide me unto good works, that I may pass the remaining time of my life without blemish, and attain paradise through thee, O Virgin Theotokos, who alone art pure and blessed.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "evening-casni-krst",
    category: "evening",
    title: { sr: "Молитва Часном Крсту", en: "Prayer to the Precious Cross" },
    text: {
      sr: `Да васкрсне Бог и да се расточе непријатељи Његови, и да беже од лица Његова који Га мрзе. Као што ишчезава дим, нека ишчезну; као што се топи восак од лица огња, тако нека погину демони од лица оних који љубе Бога и знаменују се крсним знаком и с весељем говоре:

Радуј се, пречасни и животворни Крсте Господњи, који прогониш демоне силом на теби распетога Господа нашега Исуса Христа, Који је сишао у ад и сатро силу ђавољу, и даровао нам тебе, Крст Свој часни, за прогањање свакога противника.

О пречасни и животворни Крсте Господњи, помажи ми са Светом Госпођом Дјевом Богородицом и са свима светима, увек, сада и увек и у векове векова. Амин.`,
      en: `Let God arise, let His enemies be scattered, and let them that hate Him flee from before His face. As smoke vanisheth, so let them vanish; as wax melteth before the fire, so let the demons perish from the presence of them that love God and who sign themselves with the sign of the Cross and say in gladness:

Rejoice, most precious and life-giving Cross of the Lord, for thou drivest away the demons by the power of our Lord Jesus Christ Who was crucified on thee, Who went down to hades and trampled on the power of the devil, and gave us thee, His precious Cross, for the driving away of every adversary.

O most precious and life-giving Cross of the Lord, help me together with the holy Lady Virgin Theotokos, and with all the Saints, unto the ages. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "evening-u-ruke-tvoje",
    category: "evening",
    title: { sr: "У руке Твоје, Господе", en: "Into Thy Hands, O Lord" },
    text: {
      sr: `У руке Твоје, Господе Исусе Христе, Боже мој, предајем дух свој; Ти ме благослови, Ти ме помилуј и живот вечни даруј ми. Амин.`,
      en: `Into Thy hands, O Lord Jesus Christ, my God, I commend my spirit. Do Thou bless me, have mercy on me, and grant me life eternal. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "evening-nyne-otpustas",
    category: "evening",
    title: { sr: "Ниње отпушташ (Песма Симеонова)", en: "Now Lettest Thou (Song of Simeon)" },
    text: {
      sr: `Сада отпушташ слугу Твога, Владико, по речи Твојој, у миру; јер видеше очи моје спасење Твоје, које си уготовио пред лицем свих народа, светлост да просвети незнабошце, и славу народа Твога Израиља.`,
      en: `Lord, now lettest Thou Thy servant depart in peace, according to Thy word; for mine eyes have seen Thy salvation, which Thou hast prepared before the face of all people; a light to enlighten the Gentiles, and the glory of Thy people Israel.`,
    },
    source: SIMEON_SONG,
  },

  // ───────────────────────────── BEFORE HOLY COMMUNION ─────────────────────────────
  {
    id: "communion-pre-verujem",
    category: "communion_pre",
    title: { sr: "Верујем, Господе, и исповедам", en: "I Believe, O Lord, and I Confess" },
    text: {
      sr: `Верујем, Господе, и исповедам да си Ти ваистину Христос, Син Бога Живога, Који си дошао у свет да спасеш грешнике, од којих сам први ја. Још верујем да је ово само пречисто Тело Твоје, и ово сама часна Крв Твоја.

Зато Ти се молим: помилуј ме и опрости ми сагрешења моја, вољна и невољна, која учиних речју и делом, знањем и незнањем, и удостој ме да се неосуђено причестим пречистим Тајнама Твојим, за опроштење грехова и за живот вечни. Амин.

Нека ми не буде на суд или на осуду причешће светих Тајни Твојих, Господе, него на исцељење душе и тела. Амин.`,
      en: `I believe, O Lord, and I confess that Thou art truly the Christ, the Son of the living God, Who didst come into the world to save sinners, of whom I am first. I believe also that this is truly Thine own most pure Body, and that this is truly Thine own precious Blood.

Therefore I pray Thee: have mercy upon me and forgive my transgressions, voluntary and involuntary, in word and in deed, in knowledge and in ignorance; and make me worthy to partake without condemnation of Thy most pure Mysteries, for the remission of sins and unto life everlasting. Amen.

May the communion of Thy holy Mysteries be neither to my judgment nor to my condemnation, O Lord, but to the healing of soul and body. Amen.`,
    },
    source: CHRYSOSTOM,
  },
  {
    id: "communion-pre-zlatoust",
    category: "communion_pre",
    title: { sr: "Молитва Св. Јована Златоустог пред причешће", en: "Prayer of St. John Chrysostom Before Communion" },
    text: {
      sr: `Господе Боже мој, знам да нисам достојан нити подобан да уђеш под кров дома душе моје, јер је сав пуст и порушен, и немаш код мене место достојно да главу приклониш. Али као што си се са небеске висине ради нас смирио, смири се и сада до смирености моје; и као што си благоволео да у пећини и у јаслама бесловесних лежиш, благоволи и у јасле бесловесне душе моје ући и у моје оскврњено тело.

И као што ниси одбио да уђеш и обедујеш са грешницима у дому Симона губавог, благоволи ући и у дом смирене душе моје, губаве и грешне. И као што ниси одбацио блудницу и грешницу, подобну мени, која је пришла и додирнула Те, тако се смилуј и на мене грешнога, који прилазим и додирујем Те. И као што се ниси згадио на њена оскврњена и нечиста уста која су Те целивала, тако се не згади ни на моја, још оскврњенија и нечистија од њених, ни на моје гадне и нечисте усне, ни на мој скврни и нечисти језик.

Него нека ми буде угљен пресветога Тела Твога и часне Крви Твоје на освећење и просвећење и здравље смирене душе моје и тела, на олакшање бремена мојих многих сагрешења, на сачување од сваког ђавољег дејства, на одбијање и забрану мога злог и лукавог обичаја, на умртвљење страсти, на испуњење заповести Твојих, на умножење божанске благодати Твоје и на наслеђе Царства Твога.

Јер не прилазим Ти с презирањем, Христе Боже, него се уздам у Твоју неизрециву доброту, и да не бих, дуго се удаљавајући од причешћа Твога, постао плен мисленог вука. Зато Ти се молим: Ти, Владико, Који си једини свет, освети моју душу и тело, ум и срце, утробу и бубреге, и сав ме обнови; укорени страх Твој у удове моје и учини неизбрисивим освећење Твоје у мени.

И буди ми помоћник и заштитник, управљајући у миру живот мој, и удостој ме да станем с десне стране Твоје са светима Твојим, молитвама и мољењима пречисте Твоје Матере, бестелесних слугу Твојих и пречистих Сила и свих светих, који су Ти од века угодили. Амин.`,
      en: `O Lord my God, I know that I am not worthy, nor sufficient, that Thou shouldest come under the roof of the house of my soul, for all is desolate and fallen, and Thou hast not with me a place worthy to lay Thy head. But as from the heights of heaven Thou didst humble Thyself for our sake, so now humble Thyself to my lowliness; and as Thou didst consent to lie in a cave and in a manger of dumb beasts, so also consent to lie in the manger of my irrational soul, and to enter into my defiled body.

And as Thou didst not disdain to enter and to dine with sinners in the house of Simon the leper, so consent also to enter into the house of my humble soul, leprous and sinful. And as Thou didst not reject the harlot and sinner like me, when she approached and touched Thee, so also be compassionate with me, a sinner, approaching and touching Thee. And as Thou didst not abhor her defiled and unclean mouth kissing Thee, nor do Thou abhor my mouth, more defiled and unclean than hers, nor my abominable and unclean lips, nor my polluted and most unclean tongue.

But let the fiery coal of Thy most pure Body and of Thy precious Blood be unto me for the sanctification and enlightenment and health of my humble soul and body, for a lightening of the burden of my many transgressions, for a protection against every diabolical habit, for a restraint and a check on my evil and wicked way of life, for the mortification of the passions, for the keeping of Thy commandments, for an increase of Thy divine grace, and for the inheritance of Thy Kingdom.

For it is not with disdain that I approach Thee, O Christ God, but as one taking courage in Thine ineffable goodness, and that I may not, by long abstaining from Thy Communion, become the prey of the spiritual wolf. Wherefore, I pray Thee, O Master, Who alone art holy: sanctify my soul and body, my mind and heart, my reins and inward parts, and renew me entirely. Root Thy fear in my members, and make Thy sanctification indelible in me.

And be unto me a helper and defender, guiding my life in peace, and vouchsafing me also to stand at Thy right hand with Thy Saints: through the prayers and supplications of Thy most pure Mother, of Thy bodiless servants, of the immaculate Powers, and of all the Saints who from all ages have been pleasing unto Thee. Amen.`,
    },
    source: CHRYSOSTOM,
  },
  {
    id: "communion-pre-vasilije",
    category: "communion_pre",
    title: { sr: "Молитва Св. Василија Великог пред причешће", en: "Prayer of St. Basil the Great Before Communion" },
    text: {
      sr: `Владико Господе Исусе Христе, Боже наш, Изворе живота и бесмртности, Творче свега видљивога и невидљивога, савечни и собеспочетни Сине беспочетнога Оца, Који си због велике доброте у последње дане тело узео, и распео се и погребен био за нас неблагодарне и зломисле, и Својом Крвљу обновио нашу грехом искварену природу: Ти сам, бесмртни Царе, прими и моје, грешнога, покајање, и пригни ухо Своје к мени и чуј речи моје.

Јер сагреших, Господе, сагреших небу и пред Тобом, и нисам достојан да погледам на висину славе Твоје, јер сам прогневио доброту Твоју, преступајући заповести Твоје и не слушајући наредбе Твоје. Али Ти, Господе, незлобиви, дуготрпељиви и многомилостиви, ниси ме предао да погинем са безакоњима мојим, него на сваки начин очекујеш обраћење моје. Јер си Ти, Човекољупче, рекао кроз пророка Свога: „Не желим смрт грешника, него да се обрати и буде жив.“ Јер не желиш, Владико, да погубиш дело руку Својих, нити Ти је мила пропаст људи, него хоћеш да се сви спасу и дођу у познање истине.

Зато и ја, иако сам недостојан неба и земље и овога пролазнога живота, јер сам се сав потчинио греху и постао роб сладострашћа и унаказио лик Твој, ипак, као дело и створење Твоје, не очајавам за своје спасење, окајани, него, уздајући се у Твоје неизмерно милосрђе, приступам.

Прими, дакле, и мене, Човекољубиви Христе, као блудницу, као разбојника, као цариника и као блуднога сина, и узми са мене тешко бреме грехова мојих, Ти Који узимаш грех света и исцељујеш немоћи људи, Који призиваш к Себи уморне и обремењене и одмараш их, Који ниси дошао да позовеш праведнике, него грешнике на покајање. И очисти ме од сваке нечистоте тела и духа, и научи ме да творим светињу у страху Твоме, да бих, чисте савести примајући део светиња Твојих, сјединио се са светим Телом и Крвљу Твојом, и имао Тебе да живиш и пребиваш у мени, са Оцем и Светим Твојим Духом.

Да, Господе Исусе Христе, Боже мој, нека ми не буде на суд причешће пречистих и животворних Тајни Твојих, нити да постанем немоћан душом и телом недостојно се причешћујући, него ми дај да до последњег издисаја свога неосуђено примам део светиња Твојих, за заједницу Духа Светога, за путну храну живота вечнога, и за добар одговор на страшном суду Твоме, да бих и ја са свима изабранима Твојим постао заједничар непролазних добара Твојих, која си припремио онима који Те љубе, Господе, у којима се прослављаш у векове. Амин.`,
      en: `O Master, Lord Jesus Christ our God, Source of life and immortality, Creator of all things visible and invisible, the co-eternal and co-unoriginate Son of the unoriginate Father, Who out of Thy great goodness didst in the latter days clothe Thyself in flesh, and wast crucified and buried for us ungrateful and evil-minded ones, and didst renew by Thine own Blood our nature corrupted by sin: do Thou Thyself, O immortal King, accept my repentance, sinner though I be, and incline Thine ear unto me, and hear my words.

For I have sinned, O Lord, I have sinned against heaven and before Thee, and I am not worthy to gaze upon the height of Thy glory; for I have provoked Thy goodness, transgressing Thy commandments and not obeying Thine ordinances. But Thou, O Lord, being forbearing, long-suffering and plenteous in mercy, hast not given me over to perish in my sins, awaiting my conversion in every way. For Thou hast said, O Lover of mankind, through Thy prophet: "I desire not the death of the sinner, but that he should return and live." For Thou dost not desire, O Master, to destroy the work of Thy hands, neither hast Thou pleasure in the destruction of men, but Thou desirest that all be saved and come to the knowledge of the truth.

Wherefore, I also, although unworthy of heaven and earth and of this transitory life, having wholly submitted myself to sin and made myself a slave to pleasure, and having defaced Thine image, yet being Thy work and creation, wretch that I am, I do not despair of my salvation, but, taking courage in Thine immeasurable compassion, I draw nigh.

Receive me also, O Christ, Lover of mankind, as Thou didst receive the harlot, the thief, the publican, and the prodigal; and take away the heavy burden of my sins, Thou that takest away the sin of the world and healest the infirmities of men, Who callest the weary and heavy-laden unto Thee and givest them rest; Who camest not to call the righteous, but sinners to repentance. And cleanse me from every defilement of flesh and spirit; teach me to accomplish holiness in fear of Thee, that with the clear witness of my conscience, receiving a portion of Thy holy things, I may be united with Thy holy Body and Blood, and may have Thee dwelling and abiding in me, with the Father and Thy Holy Spirit.

Yea, O Lord Jesus Christ my God, let not the communion of Thine immaculate and life-creating Mysteries be unto me for judgment, nor let me become infirm in soul and body from partaking of them unworthily; but grant me, even unto my last breath, to receive without condemnation a portion of Thy holy things, unto communion of the Holy Spirit, as a provision for life eternal, and for an acceptable defence at Thy dread judgment seat; so that I also, together with all Thine elect, may become a partaker of Thine incorruptible good things, which Thou hast prepared for them that love Thee, O Lord, in whom Thou art glorified unto the ages. Amen.`,
    },
    source: BASIL,
  },
  {
    id: "communion-pre-vecere-tvoje",
    category: "communion_pre",
    title: { sr: "Вечере Твоје тајне", en: "Of Thy Mystical Supper" },
    text: {
      sr: `Вечере Твоје тајне данас, Сине Божји, мене причесника прими; јер нећу непријатељима Твојим тајну казати, нити ћу Те пољубити као Јуда, него као разбојник исповедам Те: Помени ме, Господе, у Царству Своме.`,
      en: `Of Thy Mystical Supper, O Son of God, accept me today as a communicant; for I will not speak of Thy Mystery to Thine enemies, neither like Judas will I give Thee a kiss; but like the thief will I confess Thee: Remember me, O Lord, in Thy Kingdom.`,
    },
    source: LITURGY,
  },
  {
    id: "communion-pre-evo-pristupam",
    category: "communion_pre",
    title: { sr: "Ево, приступам Божанственом Причешћу", en: "Behold, I Approach for Divine Communion" },
    text: {
      sr: `Ево, приступам Божанственом Причешћу; Творче, не опали ме причешћем, јер си Ти огањ који сагорева недостојне, него ме очисти од сваке нечистоте.

Божанствену Крв видећи, ужасни се, човече, јер је угљен који сагорева недостојне; Тело Божије и обожује ме и храни: обожује дух, а ум храни чудесно.`,
      en: `Behold, I approach for Divine Communion. O Creator, let me not be burnt by communicating, for Thou art fire which burneth the unworthy; but cleanse me from every stain.

Tremble, O man, beholding the deifying Blood, for it is a coal that burneth the unworthy. The Body of God both deifieth and nourisheth me: it deifieth the spirit and wondrously nourisheth the mind.`,
    },
    source: { sr: "Св. Симеон Метафраст", en: "St. Symeon Metaphrastes" },
  },

  // ───────────────────────────── AFTER HOLY COMMUNION ─────────────────────────────
  {
    id: "communion-post-blagodarim",
    category: "communion_post",
    title: { sr: "Благодарствена молитва после причешћа", en: "Thanksgiving Prayer After Holy Communion" },
    text: {
      sr: `Слава Теби, Боже! Слава Теби, Боже! Слава Теби, Боже!

Благодарим Те, Господе Боже мој, што ме ниси одбацио грешнога, него си ме удостојио да будем причесник светиња Твојих. Благодарим Те што си мене недостојнога удостојио да се причестим пречистим и небеским Твојим Даровима.

Но, Владико Човекољупче, Који си ради нас умро и васкрсао, и даровао нам ове страшне и животворне Тајне на доброчинство и освећење душа и тела наших, дај да ми и оне буду на исцељење душе и тела, на одбијање свакога противника, на просвећење очију срца мога, на мир душевних сила мојих, на веру непостидну, на љубав нелицемерну, на испуњење мудрости, на чување заповести Твојих, на умножење божанске благодати Твоје и на присвајање Царства Твога; да, њима у светињи Твојој чуван, увек памтим благодат Твоју, и да не живим више себи, него Теби, нашем Владици и Добротвору.

И тако, када из овога живота пређем у нади живота вечнога, нека достигнем у вечни покој, где је непрестани глас оних који празнују и бескрајна сладост оних који гледају неизрециву лепоту лица Твога. Јер си Ти истинска жеља и неисказана радост оних који Те љубе, Христе Боже наш, и Тебе пева сва твар у векове. Амин.`,
      en: `Glory to Thee, O God! Glory to Thee, O God! Glory to Thee, O God!

I thank Thee, O Lord my God, that Thou hast not rejected me, a sinner, but hast vouchsafed me to be a communicant of Thy holy things. I thank Thee that Thou hast vouchsafed me, the unworthy, to partake of Thy most pure and heavenly Gifts.

But, O Master, Lover of mankind, Who for our sakes didst die and rise again, and didst bestow upon us these awesome and life-creating Mysteries for the well-being and sanctification of our souls and bodies, grant that these may be even unto me for the healing of soul and body, for the repelling of every adversary, for the enlightenment of the eyes of my heart, for the peace of my spiritual powers, for faith unashamed, for love unfeigned, for the fulfilling of wisdom, for the keeping of Thy commandments, for an increase of Thy divine grace, and for the attainment of Thy Kingdom; that being preserved by them in Thy holiness, I may always remember Thy grace and live no longer for myself, but for Thee, our Master and Benefactor.

And thus, when I shall have passed from this life in hope of life eternal, may I attain unto everlasting rest, where the voice of those that keep festival is unceasing, and the delight is endless of those that behold the ineffable beauty of Thy countenance. For Thou art the true desire and the unutterable joy of them that love Thee, O Christ our God, and all creation doth hymn Thee unto the ages. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "communion-post-vasilije",
    category: "communion_post",
    title: { sr: "Благодарствена молитва Св. Василија Великог", en: "Thanksgiving Prayer of St. Basil the Great" },
    text: {
      sr: `Владико Христе Боже, Царе векова и Творче свега, благодарим Те за сва добра која си ми даровао, и за причешће пречистих и животворних Твојих Тајни.

Молим Те, дакле, Благи и Човекољупче: сачувај ме под кровом Твојим и у сенци крила Твојих, и дај ми да до последњег издисаја свога чисте савести достојно се причешћујем светињама Твојим, за опроштење грехова и за живот вечни.

Јер си Ти хлеб живота, извор светиње, Даватељ добара, и Теби славу узносимо, са Оцем и Светим Духом, сада и увек и у векове векова. Амин.`,
      en: `O Master, Christ our God, King of the ages and Creator of all things, I thank Thee for all the good things which Thou hast bestowed upon me, and for the communion of Thy most pure and life-giving Mysteries.

I pray Thee, therefore, O Good One and Lover of mankind: keep me under Thy protection and in the shadow of Thy wings; and grant me, even unto my last breath, to partake worthily, with a pure conscience, of Thy holy things, for the remission of sins and unto life eternal.

For Thou art the Bread of Life, the Source of holiness, the Giver of good things, and unto Thee do we send up glory, together with the Father and the Holy Spirit, now and ever, and unto the ages of ages. Amen.`,
    },
    source: BASIL,
  },
  {
    id: "communion-post-nyne-otpustas",
    category: "communion_post",
    title: { sr: "Ниње отпушташ (после причешћа)", en: "Now Lettest Thou (After Communion)" },
    text: {
      sr: `Сада отпушташ слугу Твога, Владико, по речи Твојој, у миру; јер видеше очи моје спасење Твоје, које си уготовио пред лицем свих народа, светлост да просвети незнабошце, и славу народа Твога Израиља.

Свети Боже, Свети Крепки, Свети Бесмртни, помилуј нас. (трипут)

Слава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин.`,
      en: `Lord, now lettest Thou Thy servant depart in peace, according to Thy word; for mine eyes have seen Thy salvation, which Thou hast prepared before the face of all people; a light to enlighten the Gentiles, and the glory of Thy people Israel.

Holy God, Holy Mighty, Holy Immortal, have mercy on us. (Thrice)

Glory to the Father, and to the Son, and to the Holy Spirit, both now and ever, and unto the ages of ages. Amen.`,
    },
    source: SIMEON_SONG,
  },
  {
    id: "communion-post-bogorodica",
    category: "communion_post",
    title: { sr: "Молитва Пресветој Богородици после причешћа", en: "Prayer to the Most Holy Theotokos After Communion" },
    text: {
      sr: `Пресвета Владичице Богородице, светлости помрачене душе моје, надо, покрове, прибежиште, утехо и радости моја, благодарим Ти што си ме недостојнога удостојила да будем причесник пречистог Тела и часне Крви Сина Твога.

Него, Ти која си родила истиниту Светлост, просвети мислене очи срца мога; која си родила Извор бесмртности, оживи мене умртвљенога грехом; милосрднога Бога милосрдна Мати, помилуј ме и дај ми умиљење и скрушеност у срцу моме, и смиреност у мислима мојим, и ослобођење из ропства помисли мојих.

И удостој ме да до последњег издисаја неосуђено примам освећење пречистих Тајни, на исцељење душе и тела; и дај ми сузе покајања и исповедања, да Те певам и славим у све дане живота свога, јер си благословена и препрослављена у векове. Амин.`,
      en: `O Most holy Lady Theotokos, light of my darkened soul, my hope, protection, refuge, consolation, and my joy: I thank thee that thou hast vouchsafed me, who am unworthy, to be a partaker of the most pure Body and precious Blood of thy Son.

O thou who gavest birth to the true Light, do thou enlighten the spiritual eyes of my heart; thou who gavest birth to the Source of immortality, revive me who am dead in sin; thou who art the loving-hearted Mother of the merciful God, have mercy on me, and grant me compunction and contrition in my heart, and humility in my thoughts, and the recall of my thoughts from captivity.

And vouchsafe me, until my last breath, to receive without condemnation the sanctification of the most pure Mysteries, for the healing of both soul and body. And grant me tears of repentance and confession, that I may hymn and glorify thee all the days of my life, for blessed and most glorified art thou unto the ages. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  // ───────────────────────────── FAMILY & SPECIAL NEEDS ─────────────────────────────
  {
    id: "family-deca",
    category: "family",
    title: { sr: "Молитва родитеља за децу", en: "Prayer of Parents for Their Children" },
    text: {
      sr: `Господе Исусе Христе, Сине Божији, који си благословио децу и рекао: „Пустите децу нека долазе к Мени и не браните им, јер је таквих Царство небеско", прими од нас недостојних слугу Твојих срдачну молитву за децу нашу.

Покриј их покровом Твоје доброте, сачувај их од сваке зле помисли и сваког искушења непријатељског, отвори им ум и срце за примање науке Твоје и заповести Твојих.

Даруј им здравље телесно и чистоту душевну, да узрастају у премудрости, љубави и страху Твоме, на радост родитељима и на славу светога имена Твога. Амин.`,
      en: `O Lord Jesus Christ, Son of God, Who didst bless little children and say: "Let the little children come to Me, and do not forbid them; for of such is the kingdom of heaven," receive from us, Thine unworthy servants, our heartfelt prayer for our children.

Shelter them beneath the canopy of Thy goodness, preserve them from every evil thought and every assault of the enemy, and open their minds and hearts to receive Thy teaching and Thy commandments.

Grant them bodily health and purity of soul, that they may grow in wisdom, love, and the fear of Thee, to the joy of their parents and to the glory of Thy holy name. Amen.`,
    },
    source: MOLITVOSLOV,
  },
  {
    id: "family-supruznici",
    category: "family",
    title: { sr: "Молитва за супружнике и породичну слогу", en: "Prayer for Spouses and Family Harmony" },
    text: {
      sr: `Свеблаги Господе, који си у Кани Галилејској благословио брак присуством Својим, благослови и дом наш миром, љубављу и једномислијем.

Сачувај завет наш неоскрнављен, научи нас да носимо бремена једно другоме у трпљењу и кротости, и да никада сунце не зађе у гневу нашем.

Испуни житнице наше сваким изобиљем, да имајући свагда свако задовољство изобилујемо у сваком добром делу, прослављајући Оца и Сина и Светога Духа. Амин.`,
      en: `O All-good Lord, Who at Cana of Galilee didst bless marriage by Thy presence, bless also our home with peace, love, and oneness of mind.

Preserve our covenant undefiled; teach us to bear one another's burdens in patience and meekness, and never let the sun go down upon our wrath.

Fill our storehouses with every abundance, that always having all sufficiency in all things, we may abound unto every good work, glorifying the Father, and the Son, and the Holy Spirit. Amen.`,
    },
    source: TREBNIK,
  },
  {
    id: "family-putnici",
    category: "family",
    title: { sr: "Молитва за путнике", en: "Prayer for Travelers" },
    text: {
      sr: `Господе Исусе Христе Боже наш, који си истинити и живи Пут, који си изволео да путујеш са хранитељем Твојим Јосифом и Пречистом Дјевом Матером Твојом у Египат, и који си са Луком и Клеопом у Емаус путовао:

И сада, Владико, смерно Ти се молимо, путуј и са слугама Твојим, и пошаљи им, као некада слузи Товији, анђела чувара и путовођу, који ће их чувати и избављати од сваког злог случаја, да се у миру и здрављу врате дому своме и прославе пречасно и величанствено име Твоје. Амин.`,
      en: `O Lord Jesus Christ our God, Who art the true and living Way, Who wast pleased to journey into Egypt with Thy guardian Joseph and Thine All-pure Virgin Mother, and Who didst walk to Emmaus with Luke and Cleopas:

Even now, O Master, we humbly pray Thee, journey with Thy servants, and send unto them, as once unto Thy servant Tobias, a guardian angel and guide, preserving and delivering them from every untoward circumstance, that in peace and health they may return to their home and glorify Thy most honorable and majestic name. Amen.`,
    },
    source: TREBNIK,
  },
  {
    id: "family-bolesni",
    category: "family",
    title: { sr: "Молитва за болесне", en: "Prayer for the Sick" },
    text: {
      sr: `Владико Сведржитељу, Свети Царе, који караш а не погубљујеш, који утврђујеш пале и подижеш оборене, и телесне немоћи људске исправљаш:

Молимо Ти се, Боже наш, посети милошћу Твојом слугу Твога који болује; опрости му свако сагрешење вољно и невољно.

О, Господе, исцељујућу силу Твоју са неба пошаљи, дотакни се тела, угаси грозницу, укроти страдање и сваку скривену немоћ; буди Лекар слуге Твога, подигни га са постеље болесничке и са одра страдања читавог и потпуно здравог. Амин.`,
      en: `O Sovereign Master, Holy King, Who chastisest and dost not put to death, Who confirmest the falling and raisest up the cast down, and Who healest the bodily afflictions of mankind:

We pray Thee, O our God, visit in Thy mercy Thy servant who is ill; forgive every transgression, voluntary and involuntary.

Yea, O Lord, send down from heaven Thy healing power, touch the body, quench the fever, soothe the suffering and every hidden infirmity; be Thou the Physician of Thy servant, raising him from the bed of sickness and from the couch of affliction whole and complete. Amen.`,
    },
    source: TREBNIK,
  },
  {
    id: "family-upokojeni",
    category: "family",
    title: { sr: "Молитва за упокојене (Задушнице и помен)", en: "Prayer for the Departed (Zadušnice & Memorial)" },
    text: {
      sr: `Помени, Господе Боже наш, у вери и нади на живот вечни уснуле слуге Твоје, оце, матере, браћу и сестре наше, и као Благ и Човекољубив, опраштајући грехе и безакоња која учинише речју, делом или мишљу, настани их у месту светлом, у месту цветном, у месту одмора, одакле одбеже свака болест, жалост и уздисање.

Јер си Ти васкрсење, живот и покој уснулих слугу Твојих, Христе Боже наш, и Теби славу узносимо, са беспочетним Твојим Оцем и Пресветим и Благим и Животворним Твојим Духом, сада и увек и у векове векова.

Вечан им спомен и Царство небеско! Амин.`,
      en: `Remember, O Lord our God, in the faith and hope of life eternal, Thy servants who have fallen asleep, our fathers, mothers, brothers, and sisters; and as Thou art Good and the Lover of mankind, forgiving the sins and transgressions they committed in word, deed, or thought, establish them in a place of light, a place of verdure, a place of repose, whence all sickness, sorrow, and sighing have fled away.

For Thou art the Resurrection, the Life, and the Repose of Thy departed servants, O Christ our God, and unto Thee do we send up glory, together with Thine eternal Father, and Thine All-holy, Good, and Life-creating Spirit, now and ever, and unto the ages of ages.

Memory eternal! Amen.`,
    },
    source: TREBNIK,
  },
  {
    id: "family-slava",
    category: "family",
    title: { sr: "Молитва на дан Крсне славе", en: "Household Prayer on the Feast of the Family Slava" },
    text: {
      sr: `Господе Исусе Христе Боже наш, прими ову скромну жртву хвале и благодарности коју Ти данас у дому нашем приносимо у част и спомен светога угодника Твога, нашега крсног заштитника и молитвеника пред престолом Твојим.

Благослови овај славски колач, жито и вино, и све укућане и госте који се сабраше у име Твоје. Сачувај породицу нашу у православној вери, миру, здрављу и сваком напретку, а претке наше који нам ову свету славу у наслеђе оставише упокој у Царству Твоме.

Молитвама светога заштитника нашега, Господе Исусе Христе Боже наш, помилуј и спаси нас. Амин.`,
      en: `O Lord Jesus Christ our God, receive this humble sacrifice of praise and thanksgiving which we offer unto Thee today in our home in honor and memory of Thy holy saint, our patron and intercessor before Thy throne.

Bless this Slava bread (kolač), wheat (žito), and wine, and all the members of this household and the guests gathered in Thy name. Preserve our family in the Orthodox faith, in peace, health, and every good progress, and grant rest in Thy Kingdom to our ancestors who handed down to us this holy Slava.

Through the prayers of our holy patron, O Lord Jesus Christ our God, have mercy on us and save us. Amen.`,
    },
    source: TREBNIK,
  },
  // ───────────────────────────── AKATHISTS ─────────────────────────────
  {
    id: "akathist-bogorodica",
    category: "akathist",
    title: { sr: "Акатист Пресветој Богородици (Благовештенски)", en: "Akathist to the Most Holy Theotokos" },
    text: {
      sr: `Кондак 1: Изабраној од свих родова Богородици и Царици, Војвоткињи која нас избавља од зала, узносимо песме благодарне ми, слуге Твоје, Богородице; а Ти, пошто имаш моћ непобедиву, од сваке нас опасности избави, да Ти кличемо: Радуј се, Невесто Неневестна!

Икос 1: Анђео првопрестоник би послан са неба да рекне Богородици: Радуј се! И видећи Тебе, Господе, како се бестелесним гласом оваплоћујеш, удивљен стајаше и клицаше јој овако:
Радуј се, Ти кроз коју ће засијати радост!
Радуј се, Ти кроз коју ће ишчезнути проклетство!
Радуј се, палога Адама подизање!
Радуј се, суза Евиних избављење!
Радуј се, висино недостижна људским помислима!
Радуј се, дубино несагледива и анђелским очима!
Радуј се, јер си Царев престо!
Радуј се, јер носиш Онога који све држи!
Радуј се, Звездо која Сунце јављаш!
Радуј се, утробо Божанскога оваплоћења!
Радуј се, Ти кроз коју се обнавља твар!
Радуј се, Ти кроз коју се поклањамо Творцу!
Радуј се, Невесто Неневестна!

Кондак 2: Видећи себе у чистоти, Света смело рече Гаврилу: Необични ми се чини глас твој и тешко прихватљив души мојој, јер како говориш о рођењу из безсеменог зачећа, кличући: Алилуја!

Кондак 13: О, Свеопевана Мати, која си родила од свих светих најсветију Реч, примивши овај садашњи принос, од сваке напасти избави све, и будуће муке ослободи оне који Ти кличу: Алилуја! (трипут)`,
      en: `Kontakion 1: To thee, the Champion Leader, we thy servants dedicate a feast of victory and of thanksgiving as ones rescued out of sufferings, O Theotokos: but as thou art one with might which is invincible, from all dangers that can be do thou deliver us, that we may cry to thee: Rejoice, O Unwedded Bride!

Ikos 1: An Archangel was sent from Heaven to say to the Theotokos: Rejoice! And beholding Thee, O Lord, taking bodily form at the sound of his bodiless voice, he was amazed and with his corporeal voice stood crying to her such things as these:
Rejoice, thou through whom joy shall shine forth!
Rejoice, thou through whom the curse shall cease!
Rejoice, recall of fallen Adam!
Rejoice, redemption of the tears of Eve!
Rejoice, height unattainable to human thoughts!
Rejoice, depth indiscernible even to the eyes of angels!
Rejoice, thou who art the King's throne!
Rejoice, thou who bearest Him Who beareth all!
Rejoice, star that causest the Sun to appear!
Rejoice, womb of the divine incarnation!
Rejoice, thou through whom creation is renewed!
Rejoice, thou through whom we worship the Creator!
Rejoice, O Unwedded Bride!

Kontakion 2: Beholding herself in chastity, the Holy One spake boldly unto Gabriel: The strange sound of thy voice appeareth hard for my soul to accept; for how speakest thou of conception without seed, crying: Alleluia!

Kontakion 13: O All-hymned Mother, who gavest birth to the Word, Holistic of all saints, accepting this present offering, deliver all from every calamity, and free from future torment those who cry unto Thee: Alleluia! (Thrice)`,
    },
    source: AKATHIST_BOOK,
  },
  {
    id: "akathist-nikola",
    category: "akathist",
    title: { sr: "Акатист Светом Оцу Николају Чудотворцу", en: "Akathist to St. Nikolaj the Wonderworker" },
    text: {
      sr: `Кондак 1: Изабрани чудотворче и дивни служитељу Христов, који у свету изливаш скупоцено миро милости и неисцрпно море чудеса, похваљујемо те с љубављу, светитељу Николаје; а ти, имајући слободу пред Господом, од свих нас невоља ослободи, да ти кличемо: Радуј се, Николаје, велики чудотворче!

Икос 1: Творац све твари показа те анђелом у телу, предвидевши плодну доброту твоје душе, преблажени Николаје; зато те научимо прослављати овако:
Радуј се, очишћени од мајчине утробе!
Радуј се, посвећени до краја живота!
Радуј се, правила вере и образа кротости!
Радуј се, утехо онима који тугују и тихо пристаниште буром витланих!
Радуј се, брзи помоћниче свима који те призивају!
Радуј се, Николаје, велики чудотворче!

Кондак 13: О, свеблажени и пречудни оче Николаје, утехо свих ожалошћених, прими овај наш принос и умоли Господа да се избавимо геене огњене ми који му твојим заступништвом певамо: Алилуја!`,
      en: `Kontakion 1: O chosen wonderworker and superb servant of Christ, who pourest out into all the world the priceless myrrh of mercy and an inexhaustible sea of miracles, we praise thee with love, O Saint Nicholas; and as thou hast boldness toward the Lord, free us from all misfortunes, that we may cry to thee: Rejoice, O Nicholas, great wonderworker!

Ikos 1: The Creator of all creation revealed thee to be an angel in the flesh, foreseeing the fruitful goodness of thy soul, O most blessed Nicholas; wherefore we have learned to glorify thee thus:
Rejoice, thou who wast purified from thy mother's womb!
Rejoice, thou who wast sanctified unto the end of thy life!
Rejoice, rule of faith and image of meekness!
Rejoice, consolation of the sorrowing and calm haven of the storm-tossed!
Rejoice, speedy helper of all who call upon thee!
Rejoice, O Nicholas, great wonderworker!

Kontakion 13: O all-blessed and most wondrous Father Nicholas, consolation of all the afflicted, accept our present offering and entreat the Lord that we who through thine intercession sing unto Him: Alleluia! may be delivered from the fiery Gehenna.`,
    },
    source: AKATHIST_BOOK,
  },
  // ───────────────────────────── CANONS ─────────────────────────────
  {
    id: "canon-pokajni",
    category: "canon",
    title: { sr: "Покајни канон Господу Исусу Христу", en: "Canon of Repentance to Our Lord Jesus Christ" },
    text: {
      sr: `Песма 1, глас 6. Ирмос: Као по суху пешачивши Израиљ по бездану стопама, гонитеља фараона виде потопљена, па клицаше: Певајмо Богу победничку песму!

Припев: Помилуј ме, Боже, помилуј ме!

Сада приступам ја грешни иобремењени к Теби, Владико и Боже мој; не усуђујем се да погледам на небо, само се молим говорећи: Дај ми, Господе, ум да плачем због дела мојих горко.

О, тешко мени грешноме! Ја сам беднији од свих људи, покајања у мени нема; дај ми, Господе, сузе да плачем због дела мојих горко.

Слава: Безуман је био, човече, надахнути савет мој, у лењости потроших време своје; зато се тргни, душо, и завапи Господу: Помилуј ме, Једини Безгрешни!

И сада: Невесто Божија, Пречиста Богородице, са вишњим силама моли Сина Свога да се избавим од будуће осуде и вечне муке.

Песма 3. Ирмос: Нема светога као што си Ти, Господе Боже мој, који си узвисио рог верних Својих, Благи, и утврдио нас на камену исповедања Твога.

Када се поставе престоли на Страшноме суду, тада ће се обелоданити дела свих људи; тешко тада грешнима који се шаљу у муку! И знајући то, душо моја, покај се од злих дела својих.

Молитва на крају канона: Владико Христе Боже, који си страдањима Својим страсти моје исцелио и ранама Својим ране моје излечио, даруј мени, који сам Ти много сагрешио, сузе умиљења; сједини моје тело са миомиром Животворног Тела Твога, и наслади душу моју часном Крвљу Твојом од горчине којом ме противник напоји. Амин.`,
      en: `Ode 1, Tone 6. Irmos: Traversing the deep on foot as though it were dry land, Israel beheld the persecutor Pharaoh drowned, and cried aloud: Let us chant unto God a hymn of victory!

Refrain: Have mercy on me, O God, have mercy on me!

Now do I, the sinful and heavy-laden, draw nigh unto Thee, my Master and my God; I dare not look up to heaven, I only pray, saying: Grant me, O Lord, understanding to weep bitterly over my deeds.

Woe is me, the sinner! Wretched am I above all men, there is no repentance in me; grant me, O Lord, tears to weep bitterly over my deeds.

Glory: Senseless, O wretched man, hath my counsel been; in slothfulness have I squandered my time; arise therefore, O my soul, and cry aloud to the Lord: Have mercy on me, O Thou Who alone art sinless!

Both now: O Bride of God, All-pure Theotokos, together with the powers on high entreat thy Son that I may be delivered from future condemnation and eternal torment.

Ode 3. Irmos: There is none holy as Thou, O Lord my God, Who hast exalted the horn of Thy faithful, O Good One, and established us upon the rock of Thy confession.

When the thrones are set at the Dread Judgment, then shall the deeds of all men be laid bare; woe then to the sinners who are sent away to torment! Knowing this, O my soul, repent of thine evil deeds.

Closing Prayer: O Master Christ God, Who by Thy sufferings hast healed my passions and by Thy wounds hast cured my wounds: grant tears of compunction unto me who have sinned greatly against Thee; mingle my body with the fragrance of Thy Life-giving Body, and sweeten my soul with Thy precious Blood from the bitterness wherewith the adversary hath given me to drink. Amen.`,
    },
    source: CANON_BOOK,
  },
  {
    id: "canon-bogorodica",
    category: "canon",
    title: { sr: "Молебни канон Пресветој Богородици (у свакој тузи душевних)", en: "Supplicatory Canon (Paraklesis) to the Most Holy Theotokos" },
    text: {
      sr: `Песма 1, глас 8. Ирмос: Воду прошавши као по суху, и из египатског зла избегавши, Израиљац клицаше: Избавитељу и Богу нашем појмо!

Припев: Пресвета Богородице, спаси нас!

Многим искушењима обузет, прибегавам к Теби тражећи спасење; о, Мати Божије Речи и Дјево, од тегоба и невоља спаси ме!

Напади страсти узнемиравају ме и испуњавају душу моју великом тугом; умири је, Дјево, тишином Сина и Бога Твога, Свенепорочна!

Слава: Спаситеља и Бога молим да родила си, Дјево, од невоља избави ме; јер прибегавајући сада к Теби пружам и душу и мисли своје.

И сада: Болесно тело и душу моју удостој Божанске посете и промисла Свога, једина Богомајко, као Блага и Родитељка Благога!`,
      en: `Ode 1, Tone 8. Irmos: Having crossed the water as though it were dry land, and escaped the malice of the Egyptians, the Israelite cried aloud: Unto our Redeemer and our God let us sing!

Refrain: Most Holy Theotokos, save us!

Distressed by many temptations, I flee unto thee seeking salvation; O Mother of the Word and Virgin, from ordeals and afflictions save me!

Assaults of the passions trouble me and fill my soul with great despondency; calm it, O Maiden, with the peace of thy Son and God, O All-blameless one!

Glory: Unto the Savior and God to Whom thou gavest birth, O Virgin, I pray: deliver me from calamities; for fleeing now unto thee I lift up both my soul and my thoughts.

Both now: Vouchsafe unto my ailing body and soul divine visitation and thy care, O thou who alone art the Mother of God, as one good and the Birthgiver of the Good One!`,
    },
    source: CANON_BOOK,
  },
];


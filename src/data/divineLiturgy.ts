/**
 * The Divine Liturgy of St. John Chrysostom
 *
 * Source: "The Divine Liturgy Prayer Book : English, Church Slavonic & Serbian
 * of St. John Chrysostom", Compiled by V. Rev. Bozidar Dragicevich (1922–2002).
 *
 * Parallel liturgical edition featuring:
 * - Serbian (Српски, Cyrillic)
 * - Church Slavonic (Црквенословенски, Cyrillic + phonetic romanization for diaspora choirs)
 * - English (Standard Orthodox liturgical translation)
 *
 * Roles:
 * - priest (Свештеник / Иерей)
 * - deacon (Ђакон / Диакон)
 * - choir (Хор и народ / Лик)
 * - rubric (Литургијске напомене и упутства)
 */

export type LiturgyRole = 'priest' | 'deacon' | 'choir' | 'rubric';

export interface LiturgyItem {
  id: string;
  role: LiturgyRole;
  sr: string;
  en: string;
  cs: string;
  csPhonetic?: string;
  rubric?: {
    sr: string;
    en: string;
  };
}

export interface LiturgySubSection {
  id: string;
  title: {
    sr: string;
    en: string;
    cs?: string;
  };
  items: LiturgyItem[];
}

export interface LiturgyMovement {
  id: string;
  number: number;
  title: {
    sr: string;
    en: string;
  };
  subtitle: {
    sr: string;
    en: string;
  };
  subsections: LiturgySubSection[];
}

export const DIVINE_LITURGY_METADATA = {
  title: {
    sr: "Божанствена Литургија Светог Јована Златоустог",
    en: "The Divine Liturgy of St. John Chrysostom",
    cs: "Божественная Литургия святаго Иоанна Златоустаго",
  },
  compiler: {
    sr: "Приредио протојереј-ставрофор Божидар Драгићевић (1922–2002)",
    en: "Compiled by V. Rev. Bozidar Dragicevich (1922–2002)",
  },
  edition: {
    sr: "Српски • Црквенословенски • Енглески",
    en: "Serbian • Church Slavonic • English",
  },
  description: {
    sr: "Потпуни паралелни текст Божанствене Литургије Светог Јована Златоустог, из славног молитвослова о. Божидара Драгићевића, намењен вернима, појцима и свештенству.",
    en: "Complete parallel text of the Divine Liturgy of St. John Chrysostom from the renowned prayer book compiled by V. Rev. Bozidar Dragicevich, serving worshippers, choirs, and clergy.",
  },
};

export const DIVINE_LITURGY_MOVEMENTS: LiturgyMovement[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // MOVEMENT 1: LITURGY OF THE CATECHUMENS (ЛИTУРГИЈА ОГЛАШЕНИХ / ENARXIS)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "enarxis",
    number: 1,
    title: {
      sr: "Литургија оглашених",
      en: "Liturgy of the Catechumens",
    },
    subtitle: {
      sr: "Почетни возглас, Јектеније, Антифони, Вход и Света Читања",
      en: "Enarxis, Litanies, Antiphons, Little Entrance & Scripture",
    },
    subsections: [
      {
        id: "opening-doxology",
        title: {
          sr: "Почетни возглас",
          en: "The Opening Doxology",
          cs: "Начальный возглас",
        },
        items: [
          {
            id: "dox-1",
            role: "deacon",
            sr: "Благослови, владико!",
            en: "Bless, Master!",
            cs: "Благослови, владыко!",
            csPhonetic: "Blagoslovi, vladiko!",
            rubric: {
              sr: "Ђакон улази у олтар, поклања се и окренут свештенику говори:",
              en: "The deacon, bowing towards the Holy Table, addresses the priest:",
            },
          },
          {
            id: "dox-2",
            role: "priest",
            sr: "Благословено Царство Оца и Сина и Светога Духа, сада и увек и у векове векова.",
            en: "Blessed is the kingdom of the Father, and of the Son, and of the Holy Spirit, now and ever, and unto the ages of ages.",
            cs: "Благословено Царство Отца и Сына и Святаго Духа, ныне и присно и во веки веков.",
            csPhonetic: "Blagosloveno Carstvo Otca i Sina i Svjatago Duha, ninje i prisno i vo vjeki vjekov.",
            rubric: {
              sr: "Свештеник, правећи знак крста Светим Јеванђељем над антиминсом, говори:",
              en: "The priest, making the sign of the cross over the antimension with the Gospel Book, chants:",
            },
          },
          {
            id: "dox-3",
            role: "choir",
            sr: "Амин.",
            en: "Amen.",
            cs: "Аминь.",
            csPhonetic: "Amin.",
          },
        ],
      },
      {
        id: "great-litany",
        title: {
          sr: "Велика јектенија (Мирна јектенија)",
          en: "The Great Litany of Peace",
          cs: "Великая ектения",
        },
        items: [
          {
            id: "gl-1",
            role: "deacon",
            sr: "У миру Господу се помолимо.",
            en: "In peace let us pray to the Lord.",
            cs: "Миром Господу помолимся.",
            csPhonetic: "Mirom Gospodu pomolimsja.",
          },
          {
            id: "gl-2",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-3",
            role: "deacon",
            sr: "За вишњи мир и спасење душа наших, Господу се помолимо.",
            en: "For the peace from above, and for the salvation of our souls, let us pray to the Lord.",
            cs: "О свышнем мире и спасении душ наших, Господу помолимся.",
            csPhonetic: "O svišnjem mirje i spasenii duš naših, Gospodu pomolimsja.",
          },
          {
            id: "gl-4",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-5",
            role: "deacon",
            sr: "За мир свега света, за непоколебљивост светих Божијих Цркава и за сједињење свих, Господу се помолимо.",
            en: "For the peace of the whole world, for the good estate of the holy churches of God, and for the union of all, let us pray to the Lord.",
            cs: "О мире всего мира, благостоянии святых Божиих Церквей и соединении всех, Господу помолимся.",
            csPhonetic: "O mirje vsego mira, blagostojanii svjatih Božijih Cerkvej i sojedinjenii vsjeh, Gospodu pomolimsja.",
          },
          {
            id: "gl-6",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-7",
            role: "deacon",
            sr: "За овај свети храм и за оне који са вером, побожношћу и страхом Божијим улазе у њега, Господу се помолимо.",
            en: "For this holy house, and for those who enter with faith, reverence, and the fear of God, let us pray to the Lord.",
            cs: "О святем храме сем и с верою, благоговением и страхом Божиим входящих в онь, Господу помолимся.",
            csPhonetic: "O svjatjem hramje sem i s vjeroju, blagogovjenijem i strahom Božijim vhodjaščih v onj, Gospodu pomolimsja.",
          },
          {
            id: "gl-8",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-9",
            role: "deacon",
            sr: "За нашег Архиепископа и Митрополита (или Епископа) [име], за часно презвитерство, у Христу ђаконство, за сав клир и верни народ, Господу се помолимо.",
            en: "For our Bishop (or Metropolitan) [Name], for the venerable priesthood, the diaconate in Christ, for all the clergy and the people, let us pray to the Lord.",
            cs: "О архиепископе (епископе) нашем [имя], честнем пресвитерстве, во Христе диаконстве, о всем причте и людех, Господу помолимся.",
            csPhonetic: "O arhijepiskopje (jepiskopje) našem [imja], čestnjem prezviterstvje, vo Hristje diakonstvje, o vsjem pričtje i ljudjeh, Gospodu pomolimsja.",
          },
          {
            id: "gl-10",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-11",
            role: "deacon",
            sr: "За нашу отаџбину, за њене владаре и за све оне на власти, Господу се помолимо.",
            en: "For our country, its authorities, and for all in civil service, let us pray to the Lord.",
            cs: "О богохранимей стране нашей, властех и воинстве ея, Господу помолимся.",
            csPhonetic: "O bogohranimjej stranje našej, vlasteh i voinstvje jeja, Gospodu pomolimsja.",
          },
          {
            id: "gl-12",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-13",
            role: "deacon",
            sr: "За овај град (или село), за сваки град, крај и за оне који са вером живе у њима, Господу се помолимо.",
            en: "For this city (or village), for every city and country, and for the faithful dwelling therein, let us pray to the Lord.",
            cs: "О граде сем (веси сей), всяком граде, стране, и верою живущих в них, Господу помолимся.",
            csPhonetic: "O gradje sem (vjesi sej), vsjakom gradje, stranje, i vjeroju živuščih v nih, Gospodu pomolimsja.",
          },
          {
            id: "gl-14",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-15",
            role: "deacon",
            sr: "За погодно време, за изобиље плодова земаљских и за мирна времена, Господу се помолимо.",
            en: "For seasonable weather, for abundance of the fruits of the earth, and for peaceful times, let us pray to the Lord.",
            cs: "О благорастворении воздухов, о изобилии плодов земных и временех мирных, Господу помолимся.",
            csPhonetic: "O blagorastvorenii vozduhov, o izobilii plodov zemnih i vremjeneh mirnih, Gospodu pomolimsja.",
          },
          {
            id: "gl-16",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-17",
            role: "deacon",
            sr: "За оне који плове, путују, за болне, заробљене и за њихово спасење, Господу се помолимо.",
            en: "For those who travel by sea, land, and air, for the sick, the suffering, captives, and for their salvation, let us pray to the Lord.",
            cs: "О плавающих, путешествующих, недугующих, страждущих, плененных и о спасении их, Господу помолимся.",
            csPhonetic: "O plavajuščih, putešestvujuščih, nedugujuščih, stražduščih, pljenenih i o spasenii ih, Gospodu pomolimsja.",
          },
          {
            id: "gl-18",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-19",
            role: "deacon",
            sr: "Да нас избави од сваке невоље, гнева и нужде, Господу се помолимо.",
            en: "For our deliverance from all tribulation, wrath, danger, and necessity, let us pray to the Lord.",
            cs: "О избавитися нам от всякия скорби, гнева и нужды, Господу помолимся.",
            csPhonetic: "O izbavitisja nam ot vsjakija skorbi, gnjeva i nuždi, Gospodu pomolimsja.",
          },
          {
            id: "gl-20",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-21",
            role: "deacon",
            sr: "Заштити, спаси, помилуј и сачувај нас, Боже, благодаћу Твојом.",
            en: "Help us, save us, have mercy on us, and keep us, O God, by Thy grace.",
            cs: "Заступи, спаси, помилуй и сохрани нас, Боже, Твоею благодатию.",
            csPhonetic: "Zastupi, spasi, pomiluj i sohrani nas, Bože, Tvojeju blagodatiju.",
          },
          {
            id: "gl-22",
            role: "choir",
            sr: "Господе, помилуј.",
            en: "Lord, have mercy.",
            cs: "Господи, помилуй.",
            csPhonetic: "Gospodi, pomiluj.",
          },
          {
            id: "gl-23",
            role: "deacon",
            sr: "Поменувши Пресвету, Пречисту, Преблагословену, Славну Владичицу нашу Богородицу и Приснодјеву Марију са свима Светима, сами себе и једни друге и сав живот свој Христу Богу предајмо.",
            en: "Commemorating our all-holy, pure, most blessed and glorious Lady, the Theotokos and ever-virgin Mary, with all the saints, let us commend ourselves and one another, and all our life unto Christ our God.",
            cs: "Пресвятую, Пречистую, Преблагословенную, Славную Владычицу нашу Богородицу и Приснодеву Марию со всеми святыми помянувше, сами себе и друг друга, и весь живот наш Христу Богу предадим.",
            csPhonetic: "Presvjatuju, Prečistuju, Preblagoslovenuju, Slavnuju Vladičicu našu Bogorodicu i Prisnodjevu Mariju so vsjemi svjatimi pomjanuvše, sami sebe i drug druga, i vesj život naš Hristu Bogu predadim.",
          },
          {
            id: "gl-24",
            role: "choir",
            sr: "Теби, Господе.",
            en: "To Thee, O Lord.",
            cs: "Тебе, Господи.",
            csPhonetic: "Tebje, Gospodi.",
          },
          {
            id: "gl-25",
            role: "priest",
            sr: "Јер Теби приличи свака слава, част и поклоњење, Оцу и Сину и Светоме Духу, сада и увек и у векове векова.",
            en: "For unto Thee are due all glory, honor, and worship: to the Father, and to the Son, and to the Holy Spirit, now and ever, and unto the ages of ages.",
            cs: "Яко подобает Тебе всякая слава, честь и поклонение, Отцу и Сыну и Святому Духу, ныне и присно и во веки веков.",
            csPhonetic: "Jako podobajet Tebje vsjakaja slava, čestj i poklonenije, Otcu i Sinu i Svjatomu Duhu, ninje i prisno i vo vjeki vjekov.",
          },
          {
            id: "gl-26",
            role: "choir",
            sr: "Амин.",
            en: "Amen.",
            cs: "Аминь.",
            csPhonetic: "Amin.",
          },
        ],
      },
      {
        id: "antiphons",
        title: {
          sr: "Антифони и песма \"Јединородни Сине\"",
          en: "The Antiphons & Hymn \"Only-Begotten Son\"",
          cs: "Антифоны и песнь \"Единородный Сыне\"",
        },
        items: [
          {
            id: "ant-1",
            role: "choir",
            sr: "Благослови, душо моја, Господа, и све што је у мени, свето име Његово! Благословен јеси, Господе! Благослови, душо моја, Господа, и не заборављај сва уздарја Његова. Молитвама Богородице, Спаситељу, спаси нас!",
            en: "Bless the Lord, O my soul, and all that is within me, bless His holy name! Blessed art Thou, O Lord! Bless the Lord, O my soul, and forget not all His benefits. Through the prayers of the Theotokos, O Savior, save us!",
            cs: "Благослови, душе моя, Господа, и вся внутренняя моя, имя святое Его. Благословен еси, Господи. Молитвами Богородицы, Спасе, спаси нас!",
            csPhonetic: "Blagoslovi, duše moja, Gospoda, i vsja vnutrenjaja moja, imja svjatoje Jego. Blagosloven jesi, Gospodi. Molitvami Bogorodici, Spase, spasi nas!",
            rubric: {
              sr: "Први антифон (Псалам 102/103). Поје се на почетку Литургије:",
              en: "The First Antiphon (Psalm 103). Chanted by the choir:",
            },
          },
          {
            id: "ant-2",
            role: "deacon",
            sr: "Опет и опет у миру Господу се помолимо. Заштити, спаси, помилуј и сачувај нас, Боже, благодаћу Твојом.",
            en: "Again and again in peace let us pray to the Lord. Help us, save us, have mercy on us, and keep us, O God, by Thy grace.",
            cs: "Паки и паки миром Господу помолимся. Заступи, спаси, помилуй и сохрани нас, Боже, Твоею благодатию.",
            csPhonetic: "Paki i paki mirom Gospodu pomolimsja. Zastupi, spasi, pomiluj i sohrani nas, Bože, Tvojeju blagodatiju.",
          },
          {
            id: "ant-3",
            role: "priest",
            sr: "Јер је Твоја моћ, и Твоје је Царство и сила и слава, Оца и Сина и Светога Духа, сада и увек и у векове векова.",
            en: "For Thine is the majesty, and Thine is the kingdom, and the power, and the glory: of the Father, and of the Son, and of the Holy Spirit, now and ever, and unto the ages of ages.",
            cs: "Яко Твоя держава, и Твое есть Царство, и сила, и слава, Отца и Сына и Святаго Духа, ныне и присно и во веки веков.",
            csPhonetic: "Jako Tvoja deržava, i Tvoje jestj Carstvo, i sila, i slava, Otca i Sina i Svjatago Duha, ninje i prisno i vo vjeki vjekov.",
          },
          {
            id: "ant-4",
            role: "choir",
            sr: "Јединородни Сине и Речи Божија, Који си бесмртан, и Који си изволео ради нашега спасења да се оваплотиш од Свете Богородице и Приснодјеве Марије, и непроменљиво постао човек; Који си се распео, Христе Боже, и смрћу смрт сатро; Који си један од Свете Тројице, прослављан заједно са Оцем и Светим Духом, спаси нас!",
            en: "Only-begotten Son and immortal Word of God, Who for our salvation didst will to be incarnate of the holy Theotokos and ever-virgin Mary, Who without change didst become man, and wast crucified, O Christ our God, trampling down death by death, Who art one of the Holy Trinity, glorified with the Father and the Holy Spirit: save us!",
            cs: "Единородный Сыне и Слове Божий, безсмертен Сый, и изволивый спасения нашего ради воплотитися от Святыя Богородицы и Приснодевы Марии, непреложно вочеловечивыйся, распныйся же, Христе Боже, смертию смерть поправый, Един Сый Святыя Троицы, спрославляемый Отцу и Святому Духу, спаси нас.",
            csPhonetic: "Jedinorodnij Sine i Slove Božij, bezsmjerten Sij, i izvolivij spasenija našego radi voplotitisja ot Svjatija Bogorodici i Prisnodjevi Mariji, nepreložno vočelovječivijsja, raspnijsja že, Hriste Bože, smertiju smertj popravij, Jedin Sij Svjatija Troici, sproslavljajemij Otcu i Svjatomu Duhu, spasi nas.",
            rubric: {
              sr: "Химна цара Јустинијана на завршетку Другог антифона:",
              en: "The ancient Hymn of Emperor Justinian chanted after the Second Antiphon:",
            },
          },
          {
            id: "ant-5",
            role: "choir",
            sr: "У Царству Твоме помени нас, Господе, када дођеш у Царство Твоје.\nБлажени сиромашни духом, јер је њихово Царство небеско.\nБлажени који плачу, јер ће се утешити.\nБлажени кротки, јер ће наследити земљу.\nБлажени гладни и жедни правде, јер ће се наситити.\nБлажени милостиви, јер ће бити помиловани.\nБлажени чисти срцем, јер ће Бога видети.\nБлажени миротворци, јер ће се синовима Божијим назвати.\nБлажени прогнани правде ради, јер је њихово Царство небеско.",
            en: "In Thy Kingdom remember us, O Lord, when Thou comest into Thy Kingdom.\nBlessed are the poor in spirit, for theirs is the kingdom of heaven.\nBlessed are those who mourn, for they shall be comforted.\nBlessed are the meek, for they shall inherit the earth.\nBlessed are those who hunger and thirst for righteousness, for they shall be satisfied.\nBlessed are the merciful, for they shall obtain mercy.\nBlessed are the pure in heart, for they shall see God.\nBlessed are the peacemakers, for they shall be called sons of God.\nBlessed are those who are persecuted for righteousness' sake, for theirs is the kingdom of heaven.",
            cs: "Во Царствии Твоем помяни нас, Господи, егда приидеши во Царствии Твоем.\nБлажени нищии духом, яко тех есть Царство Небесное.\nБлажени плачущии, яко тии утешатся.\nБлажени кротцыи, яко тии наследят землю.\nБлажени алчущии и жаждущии правды, яко тии насытятся.\nБлажени милостивии, яко тии помиловани будут.\nБлажени чистии сердцем, яко тии Бога узрят.\nБлажени миротворцы, яко тии сынове Божии нарекутся.\nБлажени изгнани правды ради, яко тех есть Царство Небесное.",
            csPhonetic: "Vo Carstvii Tvojem pomjani nas, Gospodi, jegda priideši vo Carstvii Tvojem.\nBlaženi niščii duhom, jako tjeh jestj Carstvo Nebesnoje.\nBlaženi plačuščii, jako tii utješatsja.\nBlaženi krotcii, jako tii nasljedjat zemlju.\nBlaženi alčuščii i žažduščii pravdi, jako tii nasitjatsja.\nBlaženi milostivii, jako tii pomilovani budut.\nBlaženi čistii serdcem, jako tii Boga uzrjat.\nBlaženi mirotvorci, jako tii sinovje Božii narekutsja.\nBlaženi izgnani pravdi radi, jako tjeh jestj Carstvo Nebesnoje.",
            rubric: {
              sr: "Трећи антифон — Блаженства (Матеј 5, 3–12):",
              en: "The Third Antiphon — The Beatitudes (Matthew 5:3–12):",
            },
          },
        ],
      },
      {
        id: "little-entrance",
        title: {
          sr: "Мали вход и Трисвета песма",
          en: "The Little Entrance & The Trisagion",
          cs: "Малый вход и Трисвятое",
        },
        items: [
          {
            id: "entr-1",
            role: "deacon",
            sr: "Премудрост, усправно стојмо!",
            en: "Wisdom! Let us attend! (Stand upright!)",
            cs: "Премудрость, прости!",
            csPhonetic: "Premudrostj, prosti!",
            rubric: {
              sr: "Ђакон са Светим Јеванђељем на улазу у Царске двери уздиже Јеванђеље и возглашава:",
              en: "The deacon, elevating the Holy Gospel in the Royal Doors, proclaims:",
            },
          },
          {
            id: "entr-2",
            role: "choir",
            sr: "Ходите, поклонимо се и припаднимо Христу! Спаси нас, Сине Божији, (Који си васкрсао из мртвих / диван у светима), нас који Ти певамо: Алилуја!",
            en: "Come, let us worship and fall down before Christ! O Son of God, (Who art risen from the dead / wondrous in Thy saints), save us who sing to Thee: Alleluia!",
            cs: "Приидите, поклонимся и припадем ко Христу. Спаси ны, Сыне Божий, (воскресый из мертвых / дивен во святых), поющия Ти: Аллилуиа.",
            csPhonetic: "Priidite, poklonimsja i pripadjem ko Hristu. Spasi ni, Sine Božij, (voskresij iz mertvih / divjen vo svjatih), pojuščija Ti: Alliluia.",
            rubric: {
              sr: "Входна песма (Интроит):",
              en: "The Entrance Hymn (Introit):",
            },
          },
          {
            id: "entr-3",
            role: "priest",
            sr: "Јер си свет, Боже наш, и Теби славу узносимо, Оцу и Сину и Светоме Духу, сада и увек...",
            en: "For holy art Thou, O our God, and unto Thee do we send up glory: to the Father, and to the Son, and to the Holy Spirit, now and ever...",
            cs: "Яко свят еси, Боже наш, и Тебе славу возсылаем, Отцу и Сыну и Святому Духу, ныне и присно...",
            csPhonetic: "Jako svjat jesi, Bože naš, i Tebje slavu vozsilajem, Otcu i Sinu i Svjatomu Duhu, ninje i prisno...",
          },
          {
            id: "entr-4",
            role: "deacon",
            sr: "...и у векове векова.",
            en: "...and unto ages of ages.",
            cs: "...и во веки веков.",
            csPhonetic: "...i vo vjeki vjekov.",
          },
          {
            id: "entr-5",
            role: "choir",
            sr: "Свети Боже, Свети Крепки, Свети Бесмртни, помилуј нас. (трипут)\nСлава Оцу и Сину и Светоме Духу, и сада и увек и у векове векова. Амин.\nСвети Бесмртни, помилуј нас.\nСвети Боже, Свети Крепки, Свети Бесмртни, помилуј нас.",
            en: "Holy God, Holy Mighty, Holy Immortal, have mercy on us. (Thrice)\nGlory to the Father, and to the Son, and to the Holy Spirit, both now and ever, and unto the ages of ages. Amen.\nHoly Immortal, have mercy on us.\nHoly God, Holy Mighty, Holy Immortal, have mercy on us.",
            cs: "Святый Боже, Святый Крепкий, Святый Безсмертный, помилуй нас. (трижды)\nСлава Отцу и Сыну и Святому Духу, и ныне и присно и во веки веков. Аминь.\nСвятый Безсмертный, помилуй нас.\nСвятый Боже, Святый Крепкий, Святый Безсмертный, помилуй нас.",
            csPhonetic: "Svjatij Bože, Svjatij Krjepkij, Svjatij Bezsmjertnij, pomiluj nas. (triždi)\nSlava Otcu i Sinu i Svjatomu Duhu, i ninje i prisno i vo vjeki vjekov. Amin.\nSvjatij Bezsmjertnij, pomiluj nas.\nSvjatij Bože, Svjatij Krjepkij, Svjatij Bezsmjertnij, pomiluj nas.",
            rubric: {
              sr: "Трисвета песма (Трисватое). На велике празнике (Васкрс, Божић, Богојавље) уместо Трисветог пева се: \"Који се год у Христа крстисте, у Христа се обукосте. Алилуја!\"",
              en: "The Trisagion Hymn. On Great Feasts of the Lord, instead of the Trisagion: \"As many as have been baptized into Christ have put on Christ. Alleluia!\"",
            },
          },
        ],
      },
      {
        id: "scripture-readings",
        title: {
          sr: "Света Читања (Апостол и Јеванђеље)",
          en: "Scripture Readings (Epistle & Gospel)",
          cs: "Чтение Апостола и Евангелия",
        },
        items: [
          {
            id: "scr-1",
            role: "deacon",
            sr: "Пазимо! Премудрост!",
            en: "Let us attend! Wisdom!",
            cs: "Вонмем! Премудрость!",
            csPhonetic: "Vonmem! Premudrostj!",
          },
          {
            id: "scr-2",
            role: "rubric",
            sr: "Чтец поје прокимен дана. Затим чита одређени део из посланица Светих Апостола или Дела Апостолских. По завршетку, свештеник благосиља: \"Мир теби, који читаш!\"",
            en: "The Reader chants the Prokeimenon of the day, then reads the appointed passage from the Holy Apostles. The priest concludes: \"Peace be to thee that readest!\"",
            cs: "Чтец глаголет прокимен и чтет Апостол. Иерей: \"Мир ти, чтущему!\"",
          },
          {
            id: "scr-3",
            role: "choir",
            sr: "Алилуја, Алилуја, Алилуја!",
            en: "Alleluia, Alleluia, Alleluia!",
            cs: "Аллилуиа, Аллилуиа, Аллилуиа!",
            csPhonetic: "Alliluia, Alliluia, Alliluia!",
          },
          {
            id: "scr-4",
            role: "priest",
            sr: "Премудрост, усправно стојмо! Чујмо Свето Јеванђеље! Мир свима!",
            en: "Wisdom! Stand upright! Let us hear the Holy Gospel! Peace be unto all!",
            cs: "Премудрость, прости, услышим Святаго Евангелия. Мир всем.",
            csPhonetic: "Premudrostj, prosti, uslišim Svjatago Jevangelija. Mir vsjem.",
          },
          {
            id: "scr-5",
            role: "choir",
            sr: "И духу твоме.",
            en: "And to thy spirit.",
            cs: "И духови твоему.",
            csPhonetic: "I duhovi tvojemu.",
          },
          {
            id: "scr-6",
            role: "deacon",
            sr: "Читање Светог Јеванђеља од [Матеја / Марка / Луке / Јована].",
            en: "The Reading from the Holy Gospel according to [Matthew / Mark / Luke / John].",
            cs: "От [Матфея / Марка / Луки / Иоанна] святаго Евангелия чтение.",
            csPhonetic: "Ot [Matfeja / Marka / Luki / Ioanna] svjatago Jevangelija čtenije.",
          },
          {
            id: "scr-7",
            role: "choir",
            sr: "Слава Теби, Господе, слава Теби!",
            en: "Glory to Thee, O Lord, glory to Thee!",
            cs: "Слава Тебе, Господи, слава Тебе.",
            csPhonetic: "Slava Tebje, Gospodi, slava Tebje.",
          },
          {
            id: "scr-8",
            role: "rubric",
            sr: "Ђакон (или свештеник) чита свештени одељак Светог Јеванђеља за тај дан. По завршетку читања хор поново пева славословље Христу Спаситељу:",
            en: "The Deacon (or Priest) proclaims the appointed Gospel reading. At the conclusion, the choir glorifies the Lord:",
            cs: "Диакон чтет святое Евангелие:",
          },
          {
            id: "scr-9",
            role: "choir",
            sr: "Слава Теби, Господе, слава Теби!",
            en: "Glory to Thee, O Lord, glory to Thee!",
            cs: "Слава Тебе, Господи, слава Тебе.",
            csPhonetic: "Slava Tebje, Gospodi, slava Tebje.",
          },
        ],
      },
      {
        id: "catechumens-dismissal",
        title: {
          sr: "Јектенија за оглашене и њихов отпуст",
          en: "Litany & Dismissal of the Catechumens",
          cs: "Ектения об оглашенных",
        },
        items: [
          {
            id: "cat-1",
            role: "deacon",
            sr: "Оглашени, помолите се Господу. Верни, за оглашене се помолимо, да их Господ помилује, научи речи истине, и открије им Јеванђеље правде...",
            en: "Pray to the Lord, ye catechumens. Ye faithful, let us pray for the catechumens, that the Lord may have mercy on them, teach them the word of truth, and reveal unto them the Gospel of righteousness...",
            cs: "Помолитеся, оглашеннии, Господеви. Вернии, о оглашенных помолимся, да Господь помилует их, огласит их словом истины, открыет им Евангелие правды...",
            csPhonetic: "Pomolitesja, oglašenii, Gospodevi. Vernii, o oglašenih pomolimsja, da Gospodj pomilujet ih, oglasit ih slovom istini, otkrijet im Jevangelije pravdi...",
          },
          {
            id: "cat-2",
            role: "deacon",
            sr: "Сви оглашени, изиђите! Оглашени, изиђите! Нико од оглашених да не остане! А ми верни, опет и опет у миру Господу се помолимо!",
            en: "All that are catechumens, depart! Catechumens, depart! Let no catechumen remain! Let us, the faithful, again and again in peace pray to the Lord!",
            cs: "Елицы оглашеннии, изыдите; оглашеннии, изыдите; елицы оглашеннии, изыдите; да никто от оглашенных, елицы вернии, паки и паки миром Господу помолимся.",
            csPhonetic: "Jelici oglašenii, izidite; oglašenii, izidite; jelici oglašenii, izidite; da nikto ot oglašenih, jelici vernii, paki i paki mirom Gospodu pomolimsja.",
            rubric: {
              sr: "Древни возглас којим се завршава Литургија оглашених и започиње света Литургија верних:",
              en: "The ancient solemn dismissal concluding the Liturgy of the Catechumens:",
            },
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // MOVEMENT 2: LITURGY OF THE FAITHFUL (ЛИTУРГИЈА ВЕРНИХ)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "faithful",
    number: 2,
    title: {
      sr: "Литургија верних",
      en: "Liturgy of the Faithful",
    },
    subtitle: {
      sr: "Херувимска песма, Велики вход, Прозбена јектенија и Симбол вере",
      en: "Cherubic Hymn, Great Entrance, Supplication & The Creed",
    },
    subsections: [
      {
        id: "cherubic-hymn",
        title: {
          sr: "Херувимска песма и Велики вход",
          en: "The Cherubic Hymn & The Great Entrance",
          cs: "Херувимская песнь и Великий вход",
        },
        items: [
          {
            id: "cher-1",
            role: "choir",
            sr: "Ми, који Херувиме тајанствено сликамо, и Животворној Тројици Трисвету песму певамо, сваку сада животну одложимо бригу...",
            en: "Let us who mystically represent the Cherubim, and who sing the thrice-holy hymn to the life-creating Trinity, now lay aside all earthly cares...",
            cs: "Иже Херувимы тайно образующе, и Животворящей Троице Трисвятую песнь припевающе, всякое ныне житейское отложим попечение...",
            csPhonetic: "Iže Heruvimi tajno obrazujušče, i Životvorjaščej Troice Trisvjatuju pesnj pripjevajušče, vsjakoje ninje žitejskoje otložim popečenije...",
            rubric: {
              sr: "Свештеник кади читав олтар и храм, изговарајући псалам 50 и побожне молитве покајања:",
              en: "The priest censes the altar and the whole temple, praying Psalm 50 silently:",
            },
          },
          {
            id: "cher-2",
            role: "priest",
            sr: "Све вас, православне хришћане, да помене Господ Бог у Царству Своме, свагда, сада и увек и у векове векова!",
            en: "All of you Orthodox Christians, may the Lord God remember in His Kingdom, always, now and ever, and unto the ages of ages!",
            cs: "Всех вас православных христиан да помянет Господь Бог во Царствии Своем, всегда, ныне и присно и во веки веков.",
            csPhonetic: "Vsjeh vas pravoslavnih hristian da pomjanet Gospodj Bog vo Carstvii Svojem, vsegda, ninje i prisno i vo vjeki vjekov.",
            rubric: {
              sr: "Свештеник и ђакон излазе на Велики вход noseći Свете Дарове (дискос и путир), и помињу Цркву, архијереја и сав народ Божији:",
              en: "The Great Entrance: The clergy process carrying the Holy Gifts (Diskos and Chalice), offering commemorations:",
            },
          },
          {
            id: "cher-3",
            role: "choir",
            sr: "Амин. Да примимо Цара свих, Кога невидљиво прате анђелски чинови. Алилуја, Алилуја, Алилуја!",
            en: "Amen. That we may receive the King of all, Who comes invisibly upborne by the angelic hosts. Alleluia, Alleluia, Alleluia!",
            cs: "Аминь. Яко да Царя всех подымем, ангельскими невидимо дориносима чинми. Аллилуиа, Аллилуиа, Аллилуиа.",
            csPhonetic: "Amin. Jako da Carja vsjeh podimjem, angeljskimi nevidimo dorinosima činmi. Alliluia, Alliluia, Alliluia.",
          },
        ],
      },
      {
        id: "kiss-of-peace",
        title: {
          sr: "Целив мира и Љубав",
          en: "The Kiss of Peace",
          cs: "Целование мира",
        },
        items: [
          {
            id: "peace-1",
            role: "priest",
            sr: "Мир свима!",
            en: "Peace be unto all!",
            cs: "Мир всем.",
            csPhonetic: "Mir vsjem.",
          },
          {
            id: "peace-2",
            role: "choir",
            sr: "И духу твоме.",
            en: "And to thy spirit.",
            cs: "И духови твоему.",
            csPhonetic: "I duhovi tvojemu.",
          },
          {
            id: "peace-3",
            role: "deacon",
            sr: "Љубимо једни друге, да бисмо једнодушно исповедали:",
            en: "Let us love one another, that with one mind we may confess:",
            cs: "Возлюбим друг друга, да единомыслием исповемы:",
            csPhonetic: "Vozljubim drug druga, da jedinomislijem ispovjemi:",
          },
          {
            id: "peace-4",
            role: "choir",
            sr: "Оца и Сина и Светога Духа: Тројицу Једносуштну и Нераздељиву!",
            en: "The Father, and the Son, and the Holy Spirit: the Trinity, one in essence, and undivided!",
            cs: "Отца и Сына и Святаго Духа, Троицу Единосущную и Нераздельную.",
            csPhonetic: "Otca i Sina i Svjatago Duha, Troicu Jedinosuščnuju i Nerazdeljnuju.",
          },
          {
            id: "peace-5",
            role: "priest",
            sr: "Христос посреди нас!",
            en: "Christ is in our midst!",
            cs: "Христос посреде нас!",
            csPhonetic: "Hristos posredje nas!",
            rubric: {
              sr: "Свештеници се љубе у рамена, а верни се поздрављају свештеним поздравом љубави:",
              en: "The clergy exchange the sacred kiss of peace, followed by the faithful:",
            },
          },
          {
            id: "peace-6",
            role: "choir",
            sr: "Јесте и биће!",
            en: "He is and shall be!",
            cs: "И есть, и будет!",
            csPhonetic: "I jestj, i budjet!",
          },
        ],
      },
      {
        id: "the-creed",
        title: {
          sr: "Симбол вере (Никејско-Цариградски)",
          en: "The Symbol of Faith (The Nicene Creed)",
          cs: "Символ веры",
        },
        items: [
          {
            id: "creed-1",
            role: "deacon",
            sr: "Двери, двери! Са премудрошћу пазимо!",
            en: "The doors! The doors! In wisdom let us attend!",
            cs: "Двери, двери, премудростию вонмем!",
            csPhonetic: "Dveri, dveri, premudrostiju vonmem!",
            rubric: {
              sr: "Ђакон возглашава пре читања светог Симбола вере:",
              en: "The deacon proclaims before the solemn confession of the Creed:",
            },
          },
          {
            id: "creed-2",
            role: "choir",
            sr: "Верујем у једнога Бога Оца, Сведржитеља, Творца неба и земље и свега видљивог и невидљивог.\n\nИ у једнога Господа Исуса Христа, Сина Божијег, Јединородног, од Оца рођеног пре свих векова; Светлост од Светлости, Бога истинитог од Бога истинитог, рођеног, не створеног, једносуштног Оцу, кроз Кога је све постало;\n\nКоји је ради нас људи и ради нашега спасења сишао с небеса, и оваплотио се од Духа Светога и Марије Дјеве и постао човек;\n\nИ Који је распет за нас у време Понтија Пилата, и страдао и био погребен;\n\nИ Који је васкрсао у трећи дан по Писму;\n\nИ Који се вазнео на небеса и седи с десне стране Оца;\n\nИ Који ће опет доћи са славом да суди живима и мртвима, и Његовом Царству неће бити краја.\n\nИ у Духа Светога, Господа, Животворног, Који од Оца исходи, Који се са Оцем и Сином заједно поштује и заједно слави, Који је говорио кроз пророке.\n\nУ једну, свету, саборну и апостолску Цркву.\n\nИсповедам једно крштење за опроштење грехова.\n\nЧекам васкрсење мртвих.\n\nИ живот будућега века. Амин.",
            en: "I believe in one God, the Father Almighty, Maker of heaven and earth, and of all things visible and invisible.\n\nAnd in one Lord Jesus Christ, the Son of God, the only-begotten, begotten of the Father before all worlds; Light of Light, true God of true God; begotten, not made, of one essence with the Father, by Whom all things were made;\n\nWho for us men and for our salvation came down from heaven, and was incarnate of the Holy Spirit and the Virgin Mary, and became man;\n\nAnd was crucified also for us under Pontius Pilate, and suffered and was buried;\n\nAnd the third day He rose again, according to the Scriptures;\n\nAnd ascended into heaven, and sitteth at the right hand of the Father;\n\nAnd He shall come again, with glory, to judge both the living and the dead, Whose kingdom shall have no end.\n\nAnd in the Holy Spirit, the Lord, the Giver of Life, Who proceedeth from the Father; Who with the Father and the Son together is worshipped and glorified, Who spake by the prophets.\n\nIn one holy, catholic, and apostolic Church.\n\nI acknowledge one baptism for the remission of sins.\n\nI look for the resurrection of the dead,\n\nAnd the life of the world to come. Amen.",
            cs: "Верую во единаго Бога Отца, Вседержителя, Творца небу и земли, видимым же всем и невидимым.\n\nИ во единаго Господа Иисуса Христа, Сына Божия, Единороднаго, Иже от Отца рожденнаго прежде всех век; Света от Света, Бога истинна от Бога истинна, рожденна, несотворенна, единосущна Отцу, Имже вся быша.\n\nНас ради человек и нашего ради спасения сшедшаго с небес и воплотившагося от Духа Свята и Марии Девы, и вочеловечшася.\n\nРаспятаго же за ны при Понтийстем Пилате, и страдавша, и погребенна.\n\nИ воскресшаго в третий день по Писанием.\n\nИ возшедшаго на небеса, и седяща одесную Отца.\n\nИ паки грядущаго со славою судити живым и мертвым, Егоже Царствию не будет конца.\n\nИ в Духа Святаго, Господа, Животворящаго, Иже от Отца исходящаго, Иже со Отцем и Сыном спокланяема и сславима, глаголавшаго пророки.\n\nВо едину Святую, Соборную и Апостольскую Церковь.\n\nИсповедую едино крещение во оставление грехов.\n\nЧаю воскресения мертвых,\n\nИ жизни будущаго века. Аминь.",
            csPhonetic: "Vjeruju vo jedinago Boga Otca, Vsederžitelja, Tvorca nebu i zemli, vidimim že vsjem i nevidimim.\n\nI vo jedinago Gospoda Iisusa Hrista, Sina Božija, Jedinorodnago, Iže ot Otca roždennago prežde vsjeh vjek; Svjeta ot Svjeta, Boga istinna ot Boga istinna, roždenna, nesotvorenna, jedinosuščna Otcu, Imže vsja biša.\n\nNas radi čelovjek i našego radi spasenija sšedšago s nebes i voplotivšagosja ot Duha Svjata i Marii Djevi, i vočelovječšasja.\n\nRaspjatago že za ni pri Pontijstem Pilatje, i stradavša, i pogrebenna.\n\nI voskresšago v tretij denj po Pisanijem.\n\nI vozšedšago na nebesa, i sedjašča odesnuju Otca.\n\nI paki grjaduščago so slavoju suditi živim i mertvim, Jegože Carstviju ne budjet konca.\n\nI v Duha Svjatago, Gospoda, Životvorjaščago, Iže ot Otca ishodjaščago, Iže so Otcem i Sinom spoklanjajema i sslavima, glagolavšago proroki.\n\nVo jedinu Svjatuju, Sobornuju i Apostoljskuju Cerkovj.\n\nIspovjeduju jedino kreščenije vo ostavljenije grjehov.\n\nČaju voskresenija mertvih,\n\nI žizni buduščago vjeka. Amin.",
            rubric: {
              sr: "Цео сабрани народ заједно са појцима побожно и свечано исповеда веру Светих Отаца:",
              en: "The entire congregation recites the Symbol of Faith together in one accord:",
            },
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // MOVEMENT 3: THE ANAPHORA (ЕВХАРИСТИЈСКИ КАНОН)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "anaphora",
    number: 3,
    title: {
      sr: "Евхаристијски канон (Анафора)",
      en: "The Eucharistic Canon (Anaphora)",
    },
    subtitle: {
      sr: "Приношење, Серафимска химна, Освећење Дарова и Молитва Господња",
      en: "The Holy Oblation, Epiklesis, Diptychs & The Lord's Prayer",
    },
    subsections: [
      {
        id: "anaphora-dialogue",
        title: {
          sr: "Уводни евхаристијски дијалог",
          en: "Opening Eucharistic Dialogue",
          cs: "Начало святаго возношения",
        },
        items: [
          {
            id: "ad-1",
            role: "deacon",
            sr: "Стојмо смерно, стојмо са страхом, пазимо да свето узношење у миру принесемо!",
            en: "Let us stand aright! Let us stand with fear! Let us attend, that we may offer the holy oblation in peace!",
            cs: "Станем добре, станем со страхом, вонмем, святое возношение в мире приносити.",
            csPhonetic: "Stanem dobrje, stanem so strahom, vonmem, svjatoje voznošenije v mirje prinositi.",
          },
          {
            id: "ad-2",
            role: "choir",
            sr: "Милост мира, жртву хвале!",
            en: "A mercy of peace, a sacrifice of praise!",
            cs: "Милость мира, жертву хваления.",
            csPhonetic: "Milostj mira, žertvu hvalenija.",
          },
          {
            id: "ad-3",
            role: "priest",
            sr: "Благодат Господа нашег Исуса Христа, и љубав Бога и Оца, и заједница Светога Духа да буде са свима вама!",
            en: "The grace of our Lord Jesus Christ, and the love of God the Father, and the communion of the Holy Spirit be with you all!",
            cs: "Благодать Господа нашего Иисуса Христа, и любы Бога и Отца, и причастие Святаго Духа буди со всеми вами.",
            csPhonetic: "Blagodatj Gospoda našego Iisusa Hrista, i ljubi Boga i Otca, i pričastije Svjatago Duha budi so vsjemi vami.",
          },
          {
            id: "ad-4",
            role: "choir",
            sr: "И са духом твојим.",
            en: "And with thy spirit.",
            cs: "И со духом твоим.",
            csPhonetic: "I so duhom tvojim.",
          },
          {
            id: "ad-5",
            role: "priest",
            sr: "Горе имајмо срца!",
            en: "Let us lift up our hearts!",
            cs: "Горе имеим сердца.",
            csPhonetic: "Gorje imjeim serdca.",
          },
          {
            id: "ad-6",
            role: "choir",
            sr: "Имамо их ка Господу.",
            en: "We lift them up unto the Lord.",
            cs: "Имамы ко Господу.",
            csPhonetic: "Imami ko Gospodu.",
          },
          {
            id: "ad-7",
            role: "priest",
            sr: "Благодаримо Господу!",
            en: "Let us give thanks unto the Lord!",
            cs: "Благодарим Господа.",
            csPhonetic: "Blagodarim Gospoda.",
          },
          {
            id: "ad-8",
            role: "choir",
            sr: "Достојно је и праведно клањати се Оцу и Сину и Светоме Духу, Тројици Једносуштној и Нераздељивој!",
            en: "It is meet and right to worship Father, Son, and Holy Spirit: the Trinity, one in essence, and undivided!",
            cs: "Достойно и праведно есть покланятися Отцу и Сыну и Святому Духу, Троице Единосущней и Нераздельней.",
            csPhonetic: "Dostojno i pravedno jestj poklanjatisja Otcu i Sinu i Svjatomu Duhu, Troice Jedinosuščnjej i Nerazdeljnjej.",
          },
        ],
      },
      {
        id: "sanctus-consecration",
        title: {
          sr: "Серафимска химна и Освећење Дарова",
          en: "The Triumphal Hymn & Words of Institution",
          cs: "Победная песнь и Таинство Тела и Крови",
        },
        items: [
          {
            id: "sc-1",
            role: "priest",
            sr: "Победничку песму појући, кличући, узвикујући и говорећи:",
            en: "Singing the triumphal hymn, shouting, crying aloud, and saying:",
            cs: "Победную песнь поюще, вопиюще, взывающе и глаголюще:",
            csPhonetic: "Pobjednuju pesnj pojušče, vopijušče, vzivajušče i glagoljušče:",
          },
          {
            id: "sc-2",
            role: "choir",
            sr: "Свет, Свет, Свет је Господ Саваот! Пуно је небо и земља славе Твоје! Осана на висинама! Благословен Који долази у име Господње! Осана на висинама!",
            en: "Holy, Holy, Holy, Lord of Sabaoth! Heaven and earth are full of Thy glory! Hosanna in the highest! Blessed is He that cometh in the name of the Lord! Hosanna in the highest!",
            cs: "Свят, Свят, Свят Господь Саваоф, исполнь небо и земля славы Твоея; осанна в вышних, благословен Грядый во имя Господне, осанна в вышних.",
            csPhonetic: "Svjat, Svjat, Svjat Gospodj Savaof, ispolnj nebo i zemlja slavi Tvojeja; osanna v višnih, blagosloven Grjadij vo imja Gospodnje, osanna v višnih.",
          },
          {
            id: "sc-3",
            role: "priest",
            sr: "ПРИМИТЕ, ЈЕДИТЕ, ОВО ЈЕ ТЕЛО МОЈЕ, КОЈЕ СЕ ЗА ВАС ЛОМИ НА ОПРОШТЕЊЕ ГРЕХОВА!",
            en: "TAKE, EAT; THIS IS MY BODY, WHICH IS BROKEN FOR YOU FOR THE REMISSION OF SINS!",
            cs: "ПРИИМИТЕ, ЯДИТЕ, СИЕ ЕСТЬ ТЕЛО МОЕ, ЕЖЕ ЗА ВЫ ЛОМИМОЕ ВО ОСТАВЛЕНИЕ ГРЕХОВ.",
            csPhonetic: "PRIIMITE, JADITE, SIJE JESTJ TJELO MOJE, JEŽE ZA VI LOMIMOJE VO OSTAVLJENIJE GRJEHOV.",
            rubric: {
              sr: "Речи Спаситељеве на Тајној вечери за хлеб:",
              en: "The Words of Institution over the Holy Bread:",
            },
          },
          {
            id: "sc-4",
            role: "choir",
            sr: "Амин.",
            en: "Amen.",
            cs: "Аминь.",
            csPhonetic: "Amin.",
          },
          {
            id: "sc-5",
            role: "priest",
            sr: "ПИЈТЕ ИЗ ЊЕ СВИ, ОВО ЈЕ КРВ МОЈА НОВОГА ЗАВЕТА, КОЈА СЕ ЗА ВАС И ЗА МНОГЕ ПРОЛИВА НА ОПРОШТЕЊЕ ГРЕХОВА!",
            en: "DRINK OF IT, ALL OF YOU; THIS IS MY BLOOD OF THE NEW TESTAMENT, WHICH IS SHED FOR YOU AND FOR MANY FOR THE REMISSION OF SINS!",
            cs: "ПИЙТЕ ОТ НЕЯ ВСИ, СИЯ ЕСТЬ КРОВЬ МОЯ НОВАГО ЗАВЕТА, ЯЖЕ ЗА ВЫ И ЗА МНОГИ ИЗЛИВАЕМАЯ ВО ОСТАВЛЕНИЕ ГРЕХОВ.",
            csPhonetic: "PIJTE OT NEJA VSI, SIJA JESTJ KROVJ MOJA NOVAGO ZAVJETA, JAŽE ZA VI I ZA MNOGI IZLIVAJEMAJA VO OSTAVLJENIJE GRJEHOV.",
            rubric: {
              sr: "Речи Спаситељеве на Тајној вечери за чашу:",
              en: "The Words of Institution over the Holy Cup:",
            },
          },
          {
            id: "sc-6",
            role: "choir",
            sr: "Амин.",
            en: "Amen.",
            cs: "Аминь.",
            csPhonetic: "Amin.",
          },
          {
            id: "sc-7",
            role: "priest",
            sr: "Твоје од Твојих, Теби приносећи због свега и за све!",
            en: "Thine own of Thine own we offer unto Thee, in behalf of all, and for all!",
            cs: "Твоя от Твоих Тебе приносяще о всех и за вся.",
            csPhonetic: "Tvoja ot Tvoih Tebje prinosjašče o vsjeh i za vsja.",
            rubric: {
              sr: "Свештеник укршта руке и уздиже дискос и путир са Светим Даровима над престолом:",
              en: "The priest elevates the Diskos and Chalice in the form of a cross:",
            },
          },
          {
            id: "sc-8",
            role: "choir",
            sr: "Тебе певамо, Тебе благосиљамо, Теби благодаримо, Господе, и молимо Ти се, Боже наш!",
            en: "We praise Thee, we bless Thee, we give thanks unto Thee, O Lord, and we pray unto Thee, O our God!",
            cs: "Тебе поем, Тебе благословим, Тебе благодарим, Господи, и молимтися, Боже наш.",
            csPhonetic: "Tebje pojem, Tebje blagoslovim, Tebje blagodarim, Gospodi, i molimtisja, Bože naš.",
            rubric: {
              sr: "Света Епиклеза: Свештеник и ђакон у олтару са страхом се клањају и моле Светога Духа да сиђе и претвори Хлеб у Пречисто Тело Христово, а Вино у Часну Крв Христову.",
              en: "The Epiklesis: The invocation of the Holy Spirit to consecrate the Bread into the Holy Body of Christ, and the Wine into His Precious Blood.",
            },
          },
        ],
      },
      {
        id: "megalynarion-our-father",
        title: {
          sr: "Песма Богородици и Молитва Господња",
          en: "Hymn to the Theotokos & The Lord's Prayer",
          cs: "Песнь Богородице и Отче наш",
        },
        items: [
          {
            id: "mo-1",
            role: "priest",
            sr: "Особито за Пресвету, Пречисту, Преблагословену, Славну Владичицу нашу Богородицу и Приснодјеву Марију!",
            en: "Especially for our all-holy, pure, most blessed and glorious Lady, the Theotokos and ever-virgin Mary!",
            cs: "Изрядно о Пресвятей, Пречистей, Преблагословенней, Славней Владычице нашей Богородице и Приснодеве Марии.",
            csPhonetic: "Izrjadno o Presvjatjej, Prečistjej, Preblagoslovennjej, Slavnjej Vladičice našej Bogorodicje i Prisnodjevje Mariji.",
          },
          {
            id: "mo-2",
            role: "choir",
            sr: "Достојно је ваистину блаженом звати Тебе, Богородицу, Присноблажену и Пренепорочну и Матер Бога нашега! Часнију од Херувима и славнију неупоредиво од Серафима, Тебе што Бога Реч непорочно роди, истинску Богородицу, ми Те величамо!",
            en: "It is truly meet to bless thee, O Theotokos, who art ever blessed and all-blameless, and the Mother of our God! More honorable than the Cherubim, and more glorious beyond compare than the Seraphim, who without defilement barest God the Word, true Theotokos, we magnify thee!",
            cs: "Достойно есть яко воистину блажити Тя Богородицу, Присноблаженную и Пренепорочную и Матерь Бога нашего. Честнейшую Херувим и славнейшую без сравнения Серафим, без истления Бога Слова рождшую, сущую Богородицу Тя величаем.",
            csPhonetic: "Dostojno jestj jako voistinu blažiti Tja Bogorodicu, Prisnoblaženuju i Preneporočnuju i Materj Boga našego. Čestnjajšuju Heruvim i slavnjajšuju bez sravnenija Serafim, bez istljenija Boga Slova roždšuju, suščuju Bogorodicu Tja veličajem.",
            rubric: {
              sr: "Достојно јест (Axion Estin) — Величаније Пресвете Богородице:",
              en: "The Megalynarion (Axion Estin) chanted in honor of the Mother of God:",
            },
          },
          {
            id: "mo-3",
            role: "priest",
            sr: "И удостој нас, Владико, да смело и неосуђено смемо призивати Тебе, Небескога Бога Оца, и говорити:",
            en: "And vouchsafe, O Master, that with boldness and without condemnation we may dare to call upon Thee, the heavenly God, as Father, and to say:",
            cs: "И сподоби нас, Владыко, со дерзновением, неосужденно смети призывати Тебе, Небеснаго Бога Отца, и глаголати:",
            csPhonetic: "I spodobi nas, Vladiko, so derznovenijem, neosuždenno smjeti prizivati Tebe, Nebesnago Boga Otca, i glagolati:",
          },
          {
            id: "mo-4",
            role: "choir",
            sr: "Оче наш који си на небесима, да се свети име Твоје; да дође Царство Твоје; да буде воља Твоја и на земљи као на небу; хлеб наш насушни дај нам данас; и опрости нам дугове наше као што и ми опраштамо дужницима својим; и не уведи нас у искушење, но избави нас од злога.",
            en: "Our Father, Who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done, on earth as it is in heaven; give us this day our daily bread; and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from the evil one.",
            cs: "Отче наш, Иже еси на небесех, да святится имя Твое, да приидет Царствие Твое, да будет воля Твоя, яко на небеси и на земли. Хлеб наш насущный даждь нам днесь; и остави нам долги наша, якоже и мы оставляем должником нашим; и не введи нас во искушение, но избави нас от лукаваго.",
            csPhonetic: "Otče naš, Iže jesi na nebjeseh, da svjatitsja imja Tvoje, da priidet Carstvije Tvoje, da budjet volja Tvoja, jako na nebjesi i na zemli. Hljeb naš nasuščnij daždj nam dnjesj; i ostavi nam dolgi naša, jakože i mi ostavljajem dolžnikom našim; i ne vvedi nas vo iskušenije, no izbavi nas ot lukavago.",
            rubric: {
              sr: "Сав народ побожно заједно пева Молитву Господњу:",
              en: "The congregation chants the Lord's Prayer together:",
            },
          },
          {
            id: "mo-5",
            role: "priest",
            sr: "Јер је Твоје Царство и сила и слава, Оца и Сина и Светога Духа, сада и увек и у векове векова.",
            en: "For Thine is the kingdom, and the power, and the glory, of the Father, and of the Son, and of the Holy Spirit, now and ever, and unto the ages of ages.",
            cs: "Яко Твое есть Царство и сила и слава, Отца и Сына и Святаго Духа, ныне и присно и во веки веков.",
            csPhonetic: "Jako Tvoje jestj Carstvo i sila i slava, Otca i Sina i Svjatago Duha, ninje i prisno i vo vjeki vjekov.",
          },
          {
            id: "mo-6",
            role: "choir",
            sr: "Амин.",
            en: "Amen.",
            cs: "Аминь.",
            csPhonetic: "Amin.",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // MOVEMENT 4: HOLY COMMUNION & THANKSGIVING (ПРИЧЕШЋЕ И ЗАБЛАГОДАРЕЊЕ)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "communion",
    number: 4,
    title: {
      sr: "Свето Причешће и Заблагодарење",
      en: "Holy Communion & Thanksgiving",
    },
    subtitle: {
      sr: "Уздизање Светиња, Молитва пред причешће, Причешћивање и Заамвона молитва",
      en: "Elevation, Pre-Communion Prayer, Holy Mysteries & Dismissal",
    },
    subsections: [
      {
        id: "elevation-communion",
        title: {
          sr: "Уздизање Светиња и Молитва пред Причешће",
          en: "Elevation & Pre-Communion Prayer",
          cs: "Возношение Святынь и Причащение",
        },
        items: [
          {
            id: "el-1",
            role: "priest",
            sr: "СВЕТИЊЕ СВЕТИМА!",
            en: "HOLY THINGS ARE FOR THE HOLY!",
            cs: "СВЯТАЯ СВЯТЫМ!",
            csPhonetic: "SVJATAJA SVJATIM!",
            rubric: {
              sr: "Свештеник уздиже свети Хлеб над дискосом:",
              en: "The priest elevates the consecrated Lamb above the diskos:",
            },
          },
          {
            id: "el-2",
            role: "choir",
            sr: "Један је Свет, један је Господ, Исус Христос, у славу Бога Оца. Амин.",
            en: "One is Holy, One is Lord: Jesus Christ, to the glory of God the Father. Amen.",
            cs: "Един Свят, Един Господь, Иисус Христос, во славу Бога Отца. Аминь.",
            csPhonetic: "Jedin Svjat, Jedin Gospodj, Iisus Hristos, vo slavu Boga Otca. Amin.",
          },
          {
            id: "el-3",
            role: "choir",
            sr: "Хвалите Господа са небеса, хвалите Га на висинама! Алилуја, Алилуја, Алилуја!",
            en: "Praise the Lord from the heavens, praise Him in the highest! Alleluia, Alleluia, Alleluia!",
            cs: "Хвалите Господа с небес, хвалите Его в вышних. Аллилуиа, Аллилуиа, Аллилуиа.",
            csPhonetic: "Hvalite Gospoda s nebes, hvalite Jego v višnih. Alliluia, Alliluia, Alliluia.",
            rubric: {
              sr: "Причастен (Причасна песма недеље):",
              en: "The Communion Hymn (Koinonikon):",
            },
          },
          {
            id: "el-4",
            role: "deacon",
            sr: "Са страхом Божијим, вером и љубављу приступите!",
            en: "With fear of God, with faith and love draw near!",
            cs: "Со страхом Божиим и верою приступите.",
            csPhonetic: "So strahom Božijim i vjeroju pristupite.",
            rubric: {
              sr: "Ђакон отвара Царске двери и износи Свети Путир пред народ:",
              en: "The deacon opens the Royal Doors and brings forth the Holy Chalice:",
            },
          },
          {
            id: "el-5",
            role: "choir",
            sr: "Благословен Који долази у име Господње! Бог је Господ и јави се нама!",
            en: "Blessed is He that cometh in the name of the Lord! God is the Lord, and hath appeared unto us!",
            cs: "Благословен Грядый во имя Господне, Бог Господь и явися нам.",
            csPhonetic: "Blagosloven Grjadij vo imja Gospodnje, Bog Gospodj i javisja nam.",
          },
          {
            id: "el-6",
            role: "priest",
            sr: "Верујем, Господе, и исповедам да си Ти заиста Христос, Син Бога живога, Који си дошао у свет да грешнике спасеш, од којих сам први ја.\n\nЈош верујем да је ово само пречисто Тело Твоје, и ово сама часна Крв Твоја. Стога Ти се молим: помилуј ме и опрости ми сагрешења моја, хотимична и нехотимична, учињена речју, делом, свесно и несвесно; и удостој ме да се неосуђено причестим пречистим Тајнама Твојим на опроштење грехова и на живот вечни.\n\nПрими ме данас, Сине Божији, за причасника Тајне Вечере Твоје; јер нећу казати тајну непријатељима Твојим, нити ћу Ти дати целив као Јуда, већ као разбојник исповедам Те: Помени ме, Господе, у Царству Твоме!\n\nДа ми причешћивање светим Тајнама Твојим, Господе, не буде на суд или на осуду, већ на исцељење душе и тела. Амин.",
            en: "I believe, O Lord, and I confess that Thou art truly the Christ, the Son of the living God, Who camest into the world to save sinners, of whom I am first.\n\nI believe also that this is truly Thine own most pure Body, and that this is truly Thine own precious Blood. Therefore I pray Thee: have mercy upon me and forgive my transgressions both voluntary and involuntary, of word and of deed, of knowledge and of ignorance; and make me worthy to partake without condemnation of Thine immaculate Mysteries, unto the remission of sins and unto life everlasting.\n\nOf Thy Mystical Supper, O Son of God, receive me today as a communicant; for I will not speak of Thy Mystery to Thine enemies, neither will I give Thee a kiss as did Judas, but like the thief will I confess Thee: Remember me, O Lord, in Thy Kingdom!\n\nMay the communion of Thy holy Mysteries be not unto me for judgment or condemnation, O Lord, but unto the healing of soul and body. Amen.",
            cs: "Верую, Господи, и исповедую, яко Ты еси воистину Христос, Сын Бога живаго, пришедый в мир грешныя спасти, от нихже первый есмь аз.\n\nЕще верую, яко сие есть самое пречистое Тело Твое, и сия есть самая честная Кровь Твоя. Молюся убо Тебе: помилуй мя, и прости ми прегрешения моя, вольная и невольная, яже словом, яже делом, яже ведением и неведением, и сподоби мя неосужденно причаститися пречистых Твоих Таинств, во оставление грехов, и в жизнь вечную.\n\nВечери Твоея тайныя днесь, Сыне Божий, причастника мя приими; не бо врагом Твоим тайну повем, ни лобзания Ти дам яко Иуда, но яко разбойник исповедаю Тя: помяни мя, Господи, во Царствии Твоем.\n\nДа не в суд или во осуждение будет мне причащение святых Твоих Таин, Господи, но во исцеление души и тела. Аминь.",
            csPhonetic: "Vjeruju, Gospodi, i ispovjeduju, jako Ti jesi voistinu Hristos, Sin Boga živago, prišedij v mir grješnija spasti, ot nihže pervij jesmj az.\n\nJešče vjeruju, jako sije jestj samoje prečistoje Tjelo Tvoje, i sija jestj samaja čestnaja Krovj Tvoja. Moljusja ubo Tebje: pomiluj mja, i prosti mi pregrješenija moja, voljnaja i nevoljnaja, jaže slovom, jaže djelom, jaže vjedjenijem i nevjedjenijem, i spodobi mja neosuždenno pričastitisja prečistih Tvoih Tainstv, vo ostavljenije grjehov, i v žiznj vječnuju.\n\nVečeri Tvojeja tajnija dnjesj, Sine Božij, pričastnika mja priimi; ne bo vragom Tvoim tajnu povjem, ni lobzanija Ti dam jako Iuda, no jako razbojnik ispovjedaju Tja: pomjani mja, Gospodi, vo Carstvii Tvojem.\n\nDa ne v sud ili vo osuždenije budjet mnje pričščenije svjatih Tvoih Tain, Gospodi, no vo iscjeljenije duši i tjela. Amin.",
            rubric: {
              sr: "Молитва Светог Јована Златоустог коју свештеник и сви који се причешћују изговарају пред Причешће:",
              en: "The Pre-Communion Prayer of St. John Chrysostom recited by the clergy and faithful before partaking:",
            },
          },
          {
            id: "el-7",
            role: "choir",
            sr: "Тело Христово примите, извора бесмртнога окусите!",
            en: "Receive the Body of Christ; taste the fountain of immortality!",
            cs: "Тело Христово приимите, Источника безсмертнаго вкусите.",
            csPhonetic: "Tjelo Hristovo priimite, Istočnika bezsmjertnago vkusite.",
            rubric: {
              sr: "Поје се док се верни причешћују Светим Тајнама:",
              en: "Chanted while the faithful receive Holy Communion:",
            },
          },
        ],
      },
      {
        id: "post-communion-dismissal",
        title: {
          sr: "Заблагодарење, Заамвона молитва и Отпуст",
          en: "Thanksgiving, Ambo Prayer & Dismissal",
          cs: "Благодарение, заамвонная молитва и отпуст",
        },
        items: [
          {
            id: "post-1",
            role: "choir",
            sr: "Видесмо светлост истинску, примисмо Духа Небескога, нађосмо веру истиниту, клањајући се нераздељивој Тројици, јер нас је Она спасла!",
            en: "We have seen the True Light, we have received the Heavenly Spirit, we have found the true faith, worshipping the undivided Trinity, for He hath saved us!",
            cs: "Видехом свет истинный, прияхом Духа Небеснаго, обретохом веру истинную, Нераздельней Троице покланяемся: Та бо нас спасла есть.",
            csPhonetic: "Vidjehom svjet istinnij, prijahom Duha Nebesnago, obrjetohoom vjeru istinnuju, Nerazdeljnjej Troice poklanjajemsja: Ta bo nas spasla jestj.",
          },
          {
            id: "post-2",
            role: "choir",
            sr: "Нека се испуне уста наша хвале Твоје, Господе, да певамо славу Твоју, јер си нас удостојио да се причестимо светим Твојим, божанским, бесмртним и животворним Тајнама. Сачувај нас у Твојој светињи, да се сав дан учимо правди Твојој. Алилуја, Алилуја, Алилуја!",
            en: "Let our mouths be filled with Thy praise, O Lord, that we may sing of Thy glory; for Thou hast made us worthy to partake of Thy holy, divine, immortal, and life-creating Mysteries. Keep us in Thy holiness, that all the day long we may meditate upon Thy righteousness. Alleluia, Alleluia, Alleluia!",
            cs: "Да исполнятся уста наша хваления Твоего, Господи, яко да поем славу Твою, яко сподобил еси нас причаститися Святым Твоим, божественным, безсмертным и животворящим Тайнам; соблюди нас во Твоей святыне, весь день поучатися правде Твоей. Аллилуиа, Аллилуиа, Аллилуиа.",
            csPhonetic: "Da ispolnjatsja usta naša hvalenija Tvojego, Gospodi, jako da pojem slavu Tvoju, jako spodobil jesi nas pričastitisja Svjatim Tvoim, božestvennim, bezsmjertnim i životvorjaščim Tajnam; sobljudi nas vo Tvojej svjatinje, vesj denj poučatisja pravdje Tvojej. Alliluia, Alliluia, Alliluia.",
          },
          {
            id: "post-3",
            role: "deacon",
            sr: "Са миром изиђимо! Господу се помолимо!",
            en: "Let us depart in peace! Let us pray to the Lord!",
            cs: "С миром изыдем. Господу помолимся.",
            csPhonetic: "S mirom izidjem. Gospodu pomolimsja.",
          },
          {
            id: "post-4",
            role: "priest",
            sr: "Господе, Који благосиљаш оне који Тебе благосиљају, и освећујеш оне који се у Тебе уздају: спаси народ Свој и благослови наслеђе Своје; сачувај пуноћу Цркве Своје; освети оне који љубе лепоту дома Твога; Ти њих заузврат прослави божанском силом Твојом, и не остави нас који се у Тебе надамо.\n\nДаруј мир свету Твоме, Црквама Твојим, свештеницима, владарима нашим и свему народу Твоме. Јер сваки добри дар и сваки савршени поклон одозго је, силази од Тебе, Оца светлости; и Теби славу и благодарност и поклоњење узносимо, Оцу и Сину и Светоме Духу, сада и увек и у векове векова.",
            en: "O Lord, Who blessest them that bless Thee, and sanctifiest them that put their trust in Thee: save Thy people and bless Thine inheritance; preserve the fulness of Thy Church; sanctify them that love the beauty of Thy house; glorify them in return by Thy divine power, and forsake us not that put our hope in Thee.\n\nGrant peace to Thy world, to Thy churches, to the priests, to our civil authorities, and to all Thy people. For every good gift and every perfect gift is from above, coming down from Thee, the Father of lights; and unto Thee do we send up glory, thanksgiving, and worship: to the Father, and to the Son, and to the Holy Spirit, now and ever, and unto the ages of ages.",
            cs: "Благословляяй благословящия Тя, Господи, и освящаяй на Тя уповающия, спаси люди Твоя и благослови достояние Твое, исполнение Церкве Твоея сохрани, освяти любящия благолепие дому Твоего: Ты тех возпрослави божественною Твоею силою, и не остави нас уповающих на Тя.\n\nМир мирови Твоему даруй, церквам Твоим, иереем, властем и всем людем Твоим. Яко всякое даяние благо, и всяк дар совершен свыше есть, сходяй от Тебе, Отца светов, и Тебе славу, и благодарение, и поклонение возсылаем, Отцу и Сыну и Святому Духу, ныне и присно и во веки веков.",
            csPhonetic: "Blagoslovljajaj blagoslovjaščija Tja, Gospodi, i osvjaščajaj na Tja upovajuščija, spasi ljudi Tvoja i blagoslovi dostojanije Tvoje, ispolnenije Cerkve Tvojeja sohrani, osvjati ljubjaščija blagoljepije domu Tvojego: Ti tjeh vozproslavi božestvennoju Tvojeju siloju, i ne ostavi nas upovajuščih na Tja.\n\nMir mirovi Tvojemu daruj, cerkvam Tvoim, ierejem, vlastem i vsjem ljudem Tvoim. Jako vsjakoje dajanije blago, i vsjak dar soveršen sviše jestj, shodjaj ot Tebe, Otca svjetov, i Tebje slavu, i blagodarenije, i poklonenije vozsilajem, Otcu i Sinu i Svjatomu Duhu, ninje i prisno i vo vjeki vjekov.",
            rubric: {
              sr: "Заамвона молитва (Молитва иза амвона): Свештеник силази са солеје међу народ и чита:",
              en: "The Prayer Behind the Ambo: The priest descends from the solea among the people:",
            },
          },
          {
            id: "post-5",
            role: "choir",
            sr: "Нека је благословено име Господње од сада и до века! (трипут)",
            en: "Blessed be the name of the Lord, from this time forth and forevermore! (Thrice)",
            cs: "Буди имя Господне благословено от ныне и до века. (трижды)",
            csPhonetic: "Budi imja Gospodnje blagosloveno ot ninje i do vjeka. (triždi)",
          },
          {
            id: "post-6",
            role: "priest",
            sr: "Христос, истинити Бог наш, молитвама Пречисте Своје Матере, светих славних и свехвалних Апостола, светог оца нашег Јована Златоустог, архиепископа цариградског, и свих Светих, да нас помилује и спасе као благ и човекољубив!\n\nМолитвама светих отаца наших, Господе Исусе Христе, Боже наш, помилуј нас!",
            en: "May He Who is our true God, Christ, through the prayers of His most pure Mother, of the holy, glorious, and all-laudable Apostles, of our father among the saints, John Chrysostom, archbishop of Constantinople, and of all the Saints, have mercy upon us and save us, for He is good and the Lover of mankind!\n\nThrough the prayers of our holy fathers, O Lord Jesus Christ our God, have mercy on us!",
            cs: "Христос истинный Бог наш, молитвами Пречистыя Своея Матере, святых славных и всехвальных Апостол, иже во святых отца нашего Иоанна, архиепископа Константинопольскаго, Златоустаго, и всех святых, помилует и спасет нас, яко Благ и Человеколюбец.\n\nМолитвами святых отец наших, Господи Иисусе Христе, Боже наш, помилуй нас.",
            csPhonetic: "Hristos istinnij Bog naš, molitvami Prečistija Svojeja Matere, svjatih slavnih i vsehvaljnih Apostol, iže vo svjatih otca našego Ioanna, arhijepiskopa Konstantinopoljskago, Zlatoustago, i vsjeh svjatih, pomilujet i spaset nas, jako Blag i Čelovjekoljubec.\n\nMolitvami svjatih otec naših, Gospodi Iisuse Hriste, Bože naš, pomiluj nas.",
            rubric: {
              sr: "Свештени отпуст и благослов народу:",
              en: "The Dismissal and Final Blessing:",
            },
          },
          {
            id: "post-7",
            role: "choir",
            sr: "Амин.",
            en: "Amen.",
            cs: "Аминь.",
            csPhonetic: "Amin.",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // MOVEMENT 5: SUPPLEMENTAL PRAYERS & HYMNS (ДОДАТНЕ МОЛИТВЕ И ПЕСМЕ)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "supplemental",
    number: 5,
    title: {
      sr: "Додатне молитве и песме о. Божидара",
      en: "Supplemental Prayers & Hymns of Fr. Bozidar",
    },
    subtitle: {
      sr: "Благодарствене молитве после причешћа и духовне песме",
      en: "Thanksgiving Prayers after Holy Communion & Sacred Hymns",
    },
    subsections: [
      {
        id: "post-communion-prayers",
        title: {
          sr: "Благодарност после Светог Причешћа",
          en: "Thanksgiving after Holy Communion",
          cs: "Благодарственные молитвы по Святом Причащении",
        },
        items: [
          {
            id: "thk-1",
            role: "priest",
            sr: "Слава Теби, Боже! Слава Теби, Боже! Слава Теби, Боже!\n\nБлагодарим Ти, Господе Боже мој, што ме ниси одбацио мене грешнога, него си ме удостојио да будем причасник Светиња Твојих. Благодарим Ти што си ме недостојног удостојио да се причестим пречистим и небеским Твојим Даровима. Али, човекољубиви Владико, Који си ради нас умро и васкрсао, и ове нам страшне и животворне Тајне даровао на добро и освећење душа и тела наших: дај да оне буду и мени на исцељење душе и тела, на одагнање свакога противника, на просветљење очију срца мога, на мир душевних сила мојих, на веру непостидну, на љубав нелицемерну, на испуњење премудрошћу, на испуњење заповести Твојих, на умножење божанске благодати Твоје и на задобијање Царства Твога.",
            en: "Glory to Thee, O God! Glory to Thee, O God! Glory to Thee, O God!\n\nI thank Thee, O Lord my God, that Thou hast not rejected me, a sinner, but hast vouchsafed me to become a communicant of Thy Holy Things. I thank Thee that Thou hast vouchsafed me, who am unworthy, to partake of Thine immaculate and heavenly Gifts. But, O Master Who lovest mankind, Who for our sake didst die and rise again, and gavest us these Thy dread and life-creating Mysteries for the well-being and sanctification of our souls and bodies: grant that they may be to me also for the healing of soul and body, for the averting of every adversary, for the enlightenment of the eyes of my heart, for the peace of my spiritual powers, for a faith unashamed, for a love unfeigned, for the fulfilling of wisdom, for the keeping of Thy commandments, for the increase of Thy divine grace, and for the attainment of Thy Kingdom.",
            cs: "Слава Тебе, Боже! Слава Тебе, Боже! Слава Тебе, Боже!\n\nБлагодарю Тя, Господи Боже мой, яко не отринул еси мене грешнаго, но общника мя быти святынь Твоих сподобил еси. Благодарю Тя, яко мене недостойнаго причаститися пречистых Твоих и небесных Даров сподобил еси. Но, Владыко Человеколюбче, нас ради умерый же и воскресый, и даровавый нам страшная сия и животворящая Таинства во благодеяние и освящение душ и телес наших: даждь быти сим и мне во исцеление души же и тела, во отгнание всякаго сопротивнаго, в просвещение очес сердца моего, в мир душевных моих сил, в веру непостыдну, в любовь нелицемерну, во исполнение премудрости, в соблюдение заповедей Твоих, в приложение божественныя Твоея благодати, и Царствия Твоего присвоение.",
            csPhonetic: "Slava Tebje, Bože! Slava Tebje, Bože! Slava Tebje, Bože!\n\nBlagodarju Tja, Gospodi Bože moj, jako ne otrinul jesi mene grješnago, no obščnika mja biti svjatinj Tvoih spodobil jesi. Blagodarju Tja, jako mene nedostojnago pričastitisja prečistih Tvoih i nebesnih Darov spodobil jesi. No, Vladiko Čelovjekoljubče, nas radi umerij že i voskresij, i darovavij nam strašnaja sija i životvorjaščaja Tainstva vo blagodjejanije i osvjaščenije duš i tjeles naših: daždj biti sim i mnje vo iscjeljenije duši že i tjela, vo otgnanije vsjakago protivnago, v prosvješčenije očes serdca mojego, v mir duševnih moih sil, v vjeru nepostidnu, v ljubovj nelicemjernu, vo ispolnjenije premudrosti, v sobljudjenije zapovjedjej Tvoih, v priloženije božestvennija Tvojeja blagodati, i Carstvija Tvojego prisvojenije.",
            rubric: {
              sr: "Прва благодарствена молитва Светог Василија Великог коју свештеник и причасници читају после богослужења:",
              en: "The First Thanksgiving Prayer of St. Basil the Great after Holy Communion:",
            },
          },
          {
            id: "thk-2",
            role: "priest",
            sr: "Молитва Светог Јована Златоустог:\n\nИз уста твојих као светлост огња засија благодат, која васељену просвети; ризнице несреброљубља свету стече, висину нам смиреноумља показа. Но учећи нас речима својим, оче Јоване Златоусти, моли Реч, Христа Бога, да спасе душе наше!",
            en: "Prayer to St. John Chrysostom:\n\nGrace shining forth from thy mouth like a beacon hath illumined the universe, and disclosed to the world treasures of uncovetousness, and shown us the height of humility; but while instructing us by thy words, O Father John Chrysostom, intercede with the Word, Christ our God, that our souls may be saved!",
            cs: "Молитва святому Иоанну Златоустому:\n\nУст твоих якоже светлость огня возсиявши благодать, вселенную просвети: не сребролюбия мирови сокровища сниска, высоту нам смиренномудрия показа, но твоими словесы наказуя, отче Иоанне Златоусте, моли Слова Христа Бога спастися душам нашим.",
            csPhonetic: "Ust tvoih jakože svjetlostj ognja vozsijavši blagodatj, vselennuju prosvjeti: ne srebrobljubija mirovi sokrovišča sniska, visotu nam smirenomudrija pokaza, no tvoimi slovesi nakazuja, otče Ioanne Zlatouste, moli Slova Hrista Boga spastisja dušam našim.",
          },
        ],
      },
    ],
  },
];

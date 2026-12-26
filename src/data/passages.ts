import type { Passage, ReadingRefs, SaintCategory } from './types';

export const PASSAGES: Passage[] = [
  // ───────────────────────────── FEASTS & MOVABLE ─────────────────────────────
  {
    id: 'jn-1-1-17',
    ref: { sr: 'Јн. 1, 1–17', en: 'John 1:1–17' },
    text: {
      sr: 'У почетку беше Реч, и Реч беше у Бога, и Бог беше Реч. Она беше у почетку у Бога. Све је кроз Њу постало, и без Ње ништа није постало што је постало. У Њој беше живот, и живот беше светлост људима. И светлост светли у тами, и тама је не обузе.\n\nИ Реч постаде тело и усели се у нас пуна благодати и истине; и видесмо славу Њену, славу као Јединороднога од Оца. Јер се Закон даде преко Мојсија, а благодат и истина постаде кроз Исуса Христа.',
      en: 'In the beginning was the Word, and the Word was with God, and the Word was God. The same was in the beginning with God. All things were made through Him, and without Him was not anything made that has been made. In Him was life, and the life was the light of men. And the light shines in the darkness, and the darkness did not overcome it.\n\nAnd the Word became flesh, and dwelt among us, full of grace and truth; and we beheld His glory, glory as of the Only-begotten from the Father. For the Law was given through Moses; grace and truth came through Jesus Christ.',
    },
  },
  {
    id: 'acts-1-1-8',
    ref: { sr: 'Дела 1, 1–8', en: 'Acts 1:1–8' },
    text: {
      sr: 'Прву сам ти књигу написао, о Теофиле, о свему што поче Исус чинити и учити до дана када се вазнесе, пошто Духом Светим даде заповести апостолима које изабра, којима и по страдању Своме показа Себе жива многим истинитим доказима, јављајући им се четрдесет дана и говорећи о Царству Божијем.\n\nНего ћете примити силу када сиђе Дух Свети на вас; и бићете ми сведоци у Јерусалиму и по свој Јудеји и Самарији и све до краја земље.',
      en: 'The first account I made, O Theophilus, of all that Jesus began both to do and to teach, until the day in which He was received up, after He had given commandment through the Holy Spirit unto the Apostles whom He had chosen; to whom He also showed Himself alive after His passion by many infallible proofs, appearing unto them over forty days, and speaking the things concerning the Kingdom of God.\n\nBut you shall receive power when the Holy Spirit has come upon you; and you shall be My witnesses both in Jerusalem, and in all Judea and Samaria, and unto the uttermost part of the earth.',
    },
  },
  {
    id: 'mt-1-18-25',
    ref: { sr: 'Мт. 1, 18–25', en: 'Matthew 1:18–25' },
    text: {
      sr: 'А рођење Исуса Христа било је овако: када је мати Његова Марија била обручена за Јосифа, а још док се нису били састали, нађе се да је зачела од Духа Светога. А Јосиф муж њен, будући праведан и не хотећи је јавно изобличити, намисли да је тајно отпусти. Но док је он тако мислио, гле, јави му се у сну анђео Господњи говорећи: Јосифе, сине Давидов, не бој се узети Марију жену своју; јер оно што се у њој зачело од Духа је Светога. Па ће родити Сина, и надени му име Исус; јер ће Он спасти народ Свој од греха њихових.',
      en: 'Now the birth of Jesus Christ was as follows: When His mother Mary had been betrothed to Joseph, before they came together she was found with child of the Holy Spirit. And Joseph her husband, being a righteous man, and not willing to make her a public example, was minded to put her away privately. But while he thought on these things, behold, an angel of the Lord appeared unto him in a dream, saying: Joseph, thou son of David, fear not to take unto thee Mary thy wife: for that which is conceived in her is of the Holy Spirit. And she shall bring forth a Son, and thou shalt call His name Jesus: for He shall save His people from their sins.',
    },
  },
  {
    id: 'gal-4-4-7',
    ref: { sr: 'Гал. 4, 4–7', en: 'Galatians 4:4–7' },
    text: {
      sr: 'А када дође пуноћа времена, посла Бог Сина Свога, који се роди од жене, који би под законом, да искупи оне који су под законом, да примимо усиновљење. А пошто сте синови, посла Бог Духа Сина Свога у срца ваша, који вапије: Ава, Оче! Тако више ниси роб него син; а ако си син, и наследник си Божији кроз Христа.',
      en: 'But when the fullness of the time came, God sent forth His Son, born of a woman, born under the law, that He might redeem them that were under the law, that we might receive the adoption of sons. And because you are sons, God sent forth the Spirit of His Son into our hearts, crying, Abba, Father! So that thou art no longer a bondservant, but a son; and if a son, then an heir through God.',
    },
  },
  {
    id: 'mt-2-1-12',
    ref: { sr: 'Мт. 2, 1–12', en: 'Matthew 2:1–12' },
    text: {
      sr: 'А када се Исус роди у Витлејему Јудејскоме, у дане Ирода цара, гле, дођоше мудраци од Истока у Јерусалим и рекоше: Где је Цар јудејски што се роди? Јер смо видели Његову звезду на Истоку и дођосмо да Му се поклонимо.\n\nИ ушавши у кућу, видеше Дете са Маријом матером Његовом, и падоше и поклонише Му се; па отворише ризнице своје и принесоше Му дарове: злато, тамјан и смирну.',
      en: 'Now when Jesus was born in Bethlehem of Judea in the days of Herod the king, behold, Wise Men from the East came to Jerusalem, saying, Where is He that is born King of the Jews? for we saw His star in the East, and are come to worship Him.\n\nAnd they came into the house and saw the young Child with Mary His mother; and they fell down and worshipped Him; and opening their treasures they offered unto Him gifts: gold and frankincense and myrrh.',
    },
  },
  {
    id: 'is-9-6-7',
    ref: { sr: 'Ис. 9, 6–7', en: 'Isaiah 9:6–7' },
    text: {
      sr: 'Јер нам се роди Дете, Син нам се даде, Коме је власт на рамену, и име ће Му бити: Дивни Саветник, Бог Силни, Отац Вечни, Кнез Мира. Без краја ће расти власт и мир на престолу Давидовом и у царству Његовом, да се утврди и подупре судом и правдом од сада и до века.',
      en: 'For unto us a Child is born, unto us a Son is given; and the government shall be upon His shoulder: and His name shall be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace. Of the increase of His government and of peace there shall be no end, upon the throne of David, and upon His kingdom, to establish it, and to uphold it with judgment and with righteousness from henceforth even forever.',
    },
  },
  {
    id: 'mic-5-2-4',
    ref: { sr: 'Мих. 5, 2–4', en: 'Micah 5:2–4' },
    text: {
      sr: 'А ти, Витлејеме Ефрато, ако и јеси најмањи међу хиљадама Јудиним, из тебе ће ми изаћи Онај који ће бити Владар у Израиљу, чији су изласци од почетка, од вечних времена. И стајаће и пашће у сили Господњој, у величанству имена Господа Бога Свога.',
      en: 'But thou, Bethlehem Ephrathah, which art little to be among the thousands of Judah, out of thee shall One come forth unto Me that is to be Ruler in Israel; whose goings forth are from of old, from everlasting. And He shall stand, and shall feed His flock in the strength of the Lord, in the majesty of the name of the Lord His God.',
    },
  },
  {
    id: 'mk-1-9-11',
    ref: { sr: 'Мк. 1, 9–11', en: 'Mark 1:9–11' },
    text: {
      sr: 'И догоди се у оне дане да дође Исус из Назарета Галилејскога, и крсти Га Јован у Јордану. И одмах излазећи из воде виде небеса где се отварају и Духа као голуба где силази на Њега. И глас дође с небеса: Ти си Син Мој љубљени, који је по Мојој вољи.',
      en: 'And it came to pass in those days, that Jesus came from Nazareth of Galilee, and was baptized by John in the Jordan. And straightway coming up out of the water, He saw the heavens rent asunder, and the Spirit as a dove descending upon Him: And a voice came out of the heavens, Thou art My beloved Son, in Thee I am well pleased.',
    },
  },
  {
    id: 'tit-2-11-14',
    ref: { sr: 'Тит. 2, 11–14; 3, 4–7', en: 'Titus 2:11–14; 3:4–7' },
    text: {
      sr: 'Јер се јави благодат Божија спасоносна свима људима, која нас учи да се одрекнемо безбожности и светских жеља, и да разборито, праведно и побожно поживимо у садашњем веку, чекајући блажену наду и јављање славе великога Бога и Спаса нашега Исуса Христа. А када се јави доброта и човекољубље Бога, Спаса нашега, не за дела праведна која ми учинисмо, него по Својој милости спасе нас бањом поновнога рођења и обновљења Духом Светим.',
      en: 'For the saving grace of God hath appeared to all men, instructing us, to the intent that, denying ungodliness and worldly lusts, we should live soberly and righteously and godly in this present world; looking for the blessed hope and appearing of the glory of our great God and Savior Jesus Christ. But when the kindness of God our Savior, and His love toward man, appeared, not by works done in righteousness, which we did ourselves, but according to His mercy He saved us, through the washing of regeneration and renewing of the Holy Spirit.',
    },
  },
  {
    id: 'mt-3-13-17',
    ref: { sr: 'Мт. 3, 13–17', en: 'Matthew 3:13–17' },
    text: {
      sr: 'Тада дође Исус из Галилеје на Јордан Јовану да Га овај крсти. А Јован Му брањаше говорећи: Ти треба мене да крстиш, а Ти ли долазиш мени? А Исус одговори и рече му: Остави сада, јер тако нам треба испунити сваку правду. Тада Га остави. И крстивши се Исус изиђе одмах из воде; и гле, отворише Му се небеса, и виде Духа Божијега где силази као голуб и долази на Њега. И гле, глас са небеса који говори: Ово је Син Мој љубљени који је по Мојој вољи.',
      en: 'Then cometh Jesus from Galilee to the Jordan unto John, to be baptized of him. But John would have hindered Him, saying, I have need to be baptized of Thee, and comest Thou to me? But Jesus answering said unto him, Suffer it now: for thus it becometh us to fulfill all righteousness. Then he suffered Him. And Jesus, when He was baptized, went up straightway from the water: and lo, the heavens were opened unto Him, and He saw the Spirit of God descending as a dove, and coming upon Him; and lo, a voice out of the heavens, saying, This is My beloved Son, in Whom I am well pleased.',
    },
  },
  {
    id: 'is-12-3-6',
    ref: { sr: 'Ис. 12, 3–6', en: 'Isaiah 12:3–6' },
    text: {
      sr: 'Зато ћете с радошћу црпсти воду из извора спасења. И у тај ћете дан рећи: Хвалите Господа, призивајте име Његово, јављајте међу народима дела Његова, напомињите да је високо име Његово. Појте Господу, јер учини велике ствари; нека се зна по свој земљи!',
      en: 'Therefore with joy shall ye draw water out of the wells of salvation. And in that day shall ye say, Give thanks unto the Lord, call upon His name, declare His doings among the peoples, make mention that His name is exalted. Sing unto the Lord; for He hath done excellent things: let this be known in all the earth!',
    },
  },
  {
    id: 'heb-7-7-17',
    ref: { sr: 'Јевр. 7, 7–17', en: 'Hebrews 7:7–17' },
    text: {
      sr: 'А без свакога спора мање бива благословено од већега. И овде десетак узимају људи који умиру, а онде онај за кога се сведочи да је жив. Јер се о Нашему Господу сведочи: Ти си свештеник вавек по чину Мелхиседекову.',
      en: 'But without any dispute the lesser is blessed of the better. And here men that die receive tithes; but there One, of whom it is witnessed that He liveth. For it is witnessed of our Lord: Thou art a priest forever after the order of Melchizedek.',
    },
  },
  {
    id: 'lk-2-22-40',
    ref: { sr: 'Лк. 2, 22–40', en: 'Luke 2:22–40' },
    text: {
      sr: 'И када се навршише дани очишћења њихова по закону Мојсијеву, донесоше Га у Јерусалим да Га представе Господу. И гле, беше у Јерусалиму човек по имену Симеон, и тај човек беше праведан и побожан, који чекаше утеху Израиљеву, и Дух Свети беше у њему. И он Га узе у наручје своје, па благослови Бога и рече: Сада отпушташ у миру слугу Свога, Господе, по речи Својој; јер видеше очи моје Спасење Твоје, које си уготовио пред лицем свих народа, светлост да просвећује незнабошце и славу народа Твога Израиља.',
      en: 'And when the days of their purification according to the law of Moses were fulfilled, they brought Him up to Jerusalem, to present Him to the Lord. And behold, there was a man in Jerusalem whose name was Simeon; and this man was righteous and devout, looking for the consolation of Israel: and the Holy Spirit was upon him. Then he took Him up in his arms, and blessed God, and said: Lord, now lettest Thou Thy servant depart in peace, according to Thy word: for mine eyes have seen Thy salvation, which Thou hast prepared before the face of all peoples; a light for revelation to the Gentiles, and the glory of Thy people Israel.',
    },
  },
  {
    id: 'lk-1-39-56',
    ref: { sr: 'Лк. 1, 39–49, 56', en: 'Luke 1:39–49, 56' },
    text: {
      sr: 'А у те дане уста Марија и отиде брзо у горњи крај, у град Јудин. И уђе у кућу Захаријину, и поздрави Јелисавету. И рече Марија: Велича душа моја Господа; и обрадова се дух мој Богу, Спасу мојему, што погледа на смирење слушкиње Своје; јер гле, од сада ће ме звати блаженом сви нараштаји; јер ми учини велика дела Силни, и свето је име Његово.',
      en: 'And Mary arose in those days and went into the hill country with haste, into a city of Judah; and entered into the house of Zacharias and saluted Elizabeth. And Mary said: My soul doth magnify the Lord, and my spirit hath rejoiced in God my Savior. For He hath looked upon the low estate of His handmaiden: for behold, from henceforth all generations shall call me blessed. For He that is mighty hath done to me great things; and holy is His name.',
    },
  },
  {
    id: 'heb-2-11-18',
    ref: { sr: 'Јевр. 2, 11–18', en: 'Hebrews 2:11–18' },
    text: {
      sr: 'Јер и Онај који освећује и они који се освећују, сви су од Једнога; зато се не стиди да их назива браћом. Зато пошто деца имају заједницу у крви и месу, и Он на исти начин узе учешћа у томе, да смрћу сатре онога који има моћ смрти, то јест ђавола, и да ослободи оне који због страха од смрти целога живота беху кривци за ропство.',
      en: 'For both He that sanctifieth and they that are sanctified are all of One: for which cause He is not ashamed to call them brethren. Since then the children are sharers in flesh and blood, He also Himself in like manner partook of the same; that through death He might bring to naught him that had the power of death, that is, the devil; and might deliver all them who through fear of death were all their lifetime subject to bondage.',
    },
  },
  {
    id: 'lk-1-24-38',
    ref: { sr: 'Лк. 1, 24–38', en: 'Luke 1:24–38' },
    text: {
      sr: 'А у шести месец посла Бог анђела Гаврила у град галилејски по имену Назарет, девици обрученој за мужа по имену Јосифа из дома Давидова; и девици беше име Марија. И ушавши к њој анђео рече: Радуј се, благодатна! Господ је с тобом, благословена си ти међу женама! И рече јој анђео: Не бој се, Марија, јер си нашла благодат у Бога. И ево зачећеш у утроби и родићеш Сина, и наденућеш Му име Исус. А Марија рече: Ево слушкиње Господње; нека ми буде по речи твојој.',
      en: 'Now in the sixth month the angel Gabriel was sent from God unto a city of Galilee, named Nazareth, to a virgin betrothed to a man whose name was Joseph, of the house of David; and the virgin’s name was Mary. And he came in unto her, and said, Rejoice, thou that art highly favored, the Lord is with thee: blessed art thou among women! And the angel said unto her, Fear not, Mary: for thou hast found favor with God. And behold, thou shalt conceive in thy womb, and bring forth a Son, and shalt call His name Jesus. And Mary said, Behold, the handmaid of the Lord; be it unto me according to thy word.',
    },
  },
  {
    id: 'lk-9-28-36',
    ref: { sr: 'Лк. 9, 28–36', en: 'Luke 9:28–36' },
    text: {
      sr: 'А око осам дана после ових речи узе Он Петра и Јована и Јакова и изиђе на гору да се помоли Богу. И док се мољаше, постаде изглед лица Његова другачији, и одело Његово бело и сјајно. И гле, два човека говораху с Њим, а то беху Мојсије и Илија, који се показаше у слави и говораху о исходу Његову који је Он имао да испуни у Јерусалиму. И дође глас из облака говорећи: Ово је Син Мој изабрани; Њега послушајте.',
      en: 'And it came to pass about eight days after these sayings, that He took with Him Peter and John and James, and went up into the mountain to pray. And as He was praying, the fashion of His countenance was altered, and His raiment became white and dazzling. And behold, there talked with Him two men, who were Moses and Elijah; who appeared in glory, and spake of His departure which He was about to accomplish at Jerusalem. And a voice came out of the cloud, saying, This is My Son, My Chosen: hear ye Him.',
    },
  },
  {
    id: '2pet-1-10-19',
    ref: { sr: '2. Пет. 1, 10–19', en: '2 Peter 1:10–19' },
    text: {
      sr: 'Јер вам не објависмо силу и долазак Господа нашега Исуса Христа следујући измишљеним бајкама, него смо сами били очевици величанства Његова. Јер Он прими од Бога Оца част и славу када дође к Њему такав глас од велелепне славе: Ово је Син Мој љубљени, који је по Мојој вољи. И овај глас ми чусмо где сиђе с неба када бесмо с Њим на светој гори.',
      en: 'For we did not follow cunningly devised fables, when we made known unto you the power and coming of our Lord Jesus Christ, but we were eyewitnesses of His majesty. For He received from God the Father honor and glory, when there was borne such a voice to Him by the Majestic Glory, This is My beloved Son, in Whom I am well pleased: and this voice we ourselves heard borne out of heaven, when we were with Him in the holy mount.',
    },
  },
  {
    id: 'mt-17-1-9',
    ref: { sr: 'Мт. 17, 1–9', en: 'Matthew 17:1–9' },
    text: {
      sr: 'И после шест дана узе Исус Петра и Јакова и Јована, брата његова, и изведе их на гору високу саме. И преобрази се пред њима, и засија се лице Његово као сунце, а хаљине Његове постадоше беле као светлост. И гле, јавише им се Мојсије и Илија где с Њим говоре. А Петар одговарајући рече Исусу: Господе, добро нам је овде бити! Док он још говораше, гле, облак сјајан заклони их, и гле, глас из облака говораше: Ово је Син Мој љубљени, који је по Мојој вољи; Њега послушајте.',
      en: 'And after six days Jesus taketh with Him Peter, and James, and John his brother, and bringeth them up into a high mountain apart: and He was transfigured before them; and His face did shine as the sun, and His garments became white as the light. And behold, there appeared unto them Moses and Elijah talking with Him. And Peter answered, and said unto Jesus, Lord, it is good for us to be here! While he was yet speaking, behold, a bright cloud overshadowed them: and behold, a voice out of the cloud, saying, This is My beloved Son, in Whom I am well pleased; hear ye Him.',
    },
  },
  {
    id: 'ex-24-12-18',
    ref: { sr: 'Изл. 24, 12–18', en: 'Exodus 24:12–18' },
    text: {
      sr: 'Тада рече Господ Мојсију: Изиђи к Мени на гору, и остани овде, и даћу ти плоче од камена, закон и заповести, које сам написао да их учиш. И уста Мојсије и изиђе на гору Божију. И стаде слава Господња на гори Синајској, и покри је облак за шест дана; а у седми дан викну Господ Мојсија исред облака. И уђе Мојсије усред облака, и изиђе на гору; и оста Мојсије на гори четрдесет дана и четрдесет ноћи.',
      en: 'And the Lord said unto Moses, Come up to Me into the mount, and be there: and I will give thee the tables of stone, and the law and the commandment, which I have written, that thou mayest teach them. And Moses rose up, and went up into the mount of God. And the glory of the Lord abode upon mount Sinai, and the cloud covered it six days: and the seventh day He called unto Moses out of the midst of the cloud. And Moses entered into the midst of the cloud, and went up into the mount: and Moses was in the mount forty days and forty nights.',
    },
  },
  {
    id: 'phil-2-5-11',
    ref: { sr: 'Фил. 2, 5–11', en: 'Philippians 2:5–11' },
    text: {
      sr: 'Јер нека буде у вама иста мисао која и у Христу Исусу, Који будући у обличју Божијем, није сматрао за отимање то што је једнак са Богом, него је Себе понизио узевши обличје слуге, поставши истоветан људима, и изгледом нађе се као човек; понизио је Себе поставши послушан до смрти, и то до смрти на крсту. Зато и Бог Њега преузвиси, и дарова Му Име које је изнад свакога имена, да се у Име Исусово поклони свако колено оних који су на небу и на земљи и под земљом.',
      en: 'Have this mind in you, which was also in Christ Jesus: Who, existing in the form of God, counted not the being on an equality with God a thing to be grasped, but emptied Himself, taking the form of a servant, being made in the likeness of men; and being found in fashion as a man, He humbled Himself, becoming obedient even unto death, yea, the death of the Cross. Wherefore also God highly exalted Him, and gave unto Him the name which is above every name; that in the name of Jesus every knee should bow, of things in heaven and things on earth and things under the earth.',
    },
  },
  {
    id: 'lk-10-38-42',
    ref: { sr: 'Лк. 10, 38–42; 11, 27–28', en: 'Luke 10:38–42; 11:27–28' },
    text: {
      sr: 'А док су они путовали, Он уђе у једно село, а нека жена, по имену Марта, прими Га у кућу своју. И у ње беше сестра по имену Марија, која и седе код ногу Исусових и слушаше беседу Његову. А Исус одговарајући рече јој: Марта, Марта, бринеш се и узнемираваш за много, а само је једно потребно. Али је Марија добри део изабрала, који се неће одузети од ње.\n\nИ док Он то говораше, подиже глас једна жена из народа и рече Му: Блажена утроба која Те је носила, и дојке које си сисао! А Он рече: Ваистину, блажени су они који слушају реч Божију и држе је.',
      en: 'Now as they went on their way, He entered into a certain village: and a certain woman named Martha received Him into her house. And she had a sister called Mary, who also sat at the Lord’s feet, and heard His word. But the Lord answered and said unto her, Martha, Martha, thou art anxious and troubled about many things: but one thing is needful: for Mary hath chosen the good part, which shall not be taken away from her.\n\nAnd it came to pass, as He said these things, a certain woman out of the multitude lifted up her voice, and said unto Him, Blessed is the womb that bare Thee, and the breasts which Thou didst suck! But He said, Yea rather, blessed are they that hear the word of God, and keep it.',
    },
  },
  {
    id: 'jn-12-28-36',
    ref: { sr: 'Јн. 12, 28–36', en: 'John 12:28–36' },
    text: {
      sr: 'Оче, прослави име Твоје! Тада дође глас с неба: И прославио сам и опет ћу прославити. Исус рече: Сад је суд овоме свету; сад ће кнез овога света бити избачен напоље. А када ја будем подигнут са земље, све ћу привући Себи. Док светлост имате, верујте у светлост, да будете синови светлости.',
      en: 'Father, glorify Thy name. There came therefore a voice out of heaven, saying, I have both glorified it, and will glorify it again. Jesus said, Now is the judgment of this world: now shall the prince of this world be cast out. And I, if I be lifted up from the earth, will draw all men unto Myself. While ye have the light, believe on the light, that ye may become sons of light.',
    },
  },
  {
    id: '1cor-1-18-24',
    ref: { sr: '1. Кор. 1, 18–24', en: '1 Corinthians 1:18–24' },
    text: {
      sr: 'Јер је реч о Крсту лудост онима који гину, а нама који се спасавамо сила Божија. Јер Јевреји знаке траже, и Јелини мудрост ишту; а ми проповедамо Христа распетога, Јеврејима саблазан, а Јелинима лудост; онима пак позванима, и Јеврејима и Јелинима, Христа, Божију силу и Божију премудрост.',
      en: 'For the word of the Cross is to them that perish foolishness; but unto us who are saved it is the power of God. For seeing that Jews ask for signs, and Greeks seek after wisdom: but we preach Christ crucified, unto Jews a stumblingblock, and unto Gentiles foolishness; but unto them that are called, both Jews and Greeks, Christ the power of God, and the wisdom of God.',
    },
  },
  {
    id: 'jn-19-6-35',
    ref: { sr: 'Јн. 19, 6–11, 13–20, 25–28, 30–35', en: 'John 19:6–11, 13–20, 25–28, 30–35' },
    text: {
      sr: 'Тада им Га предаде да се распне. А они узеше Исуса и одведоше. И носећи крст Свој изиђе на место звано Лобања, а јеврејски Голгота; онде Га распеше. А стајаху код крста Исусова мати Његова, и сестра матере Његове Марија Клеопова, и Марија Магдалина. Исус, дакле, видевши матер и ученика кога љубљаше где стоји поред, рече матери Својој: Жено, ето ти сина! По том рече ученику: Ето ти матере! А кад Исус окуси оцат рече: Сврши се! И преклонивши главу предаде дух. Него један од војника прободе Му ребра копљем; и одмах изиђе крв и вода.',
      en: 'Then therefore he delivered Him unto them to be crucified. They took Jesus therefore: and He went out, bearing the Cross for Himself, unto the place called The Place of a Skull, which is called in Hebrew, Golgotha: where they crucified Him. But there were standing by the Cross of Jesus His mother, and His mother’s sister, Mary the wife of Clopas, and Mary Magdalene. When Jesus therefore saw His mother, and the disciple standing by whom He loved, He saith unto His mother, Woman, behold thy son! Then saith He to the disciple, Behold thy mother! When Jesus therefore had received the vinegar, He said, It is finished: and He bowed His head, and gave up His spirit. Howbeit one of the soldiers with a spear pierced His side, and straightway there came out blood and water.',
    },
  },
  {
    id: 'rom-13-11-14',
    ref: { sr: 'Рим. 13, 11–14; 14, 1–4', en: 'Romans 13:11–14; 14:1–4' },
    text: {
      sr: 'И ово чините знајући време, да је већ час да устанемо од сна, јер нам је сада спасење ближе него када поверовасмо. Ноћ поодмаче, а дан се приближи. Одбацимо, дакле, дела таме и обуцимо се у оружје светлости. Као по дану пристојно да ходимо, не у пировању и пијанству, не у разврату и бестидности, не у свађи и зависти; него се обуците у Господа Исуса Христа, и старање за тело не претварајте у похоте.',
      en: 'And this, knowing the season, that already it is time for you to awake out of sleep: for now is salvation nearer to us than when we first believed. The night is far spent, and the day is at hand: let us therefore cast off the works of darkness, and let us put on the armor of light. Let us walk honestly, as in the day; not in revelling and drunkenness, not in chambering and wantonness, not in strife and envying. But put ye on the Lord Jesus Christ, and make not provision for the flesh, to fulfill the lusts thereof.',
    },
  },
  {
    id: 'lk-1-57-80',
    ref: { sr: 'Лк. 1, 57–68, 76, 80', en: 'Luke 1:57–68, 76, 80' },
    text: {
      sr: 'А Јелисавети дође време да роди, и роди сина. И у осми дан дођоше да обрежу дете, и хтедоше да му надену име оца његова Захарије; и одговоривши мати његова рече: Не, него да му буде име Јован. А Захарија заискавши табличицу написа говорећи: Јован му је име. И одмах му се отворише уста и језик његов, и говораше благосиљајући Бога: Благословен Господ Бог Израиљев што посети и избави народ Свој! И ти, дете, назваћеш се Пророк Вишњега; јер ћеш ићи напред пред лицем Господњим да Му приправиш пут.',
      en: 'Now Elizabeth’s time was fulfilled that she should be delivered; and she brought forth a son. And it came to pass on the eighth day, that they came to circumcise the child; and they would have called him Zacharias, after the name of his father. And his mother answered and said, Not so; but he shall be called John. And he asked for a writing tablet, and wrote, saying, His name is John. And his mouth was opened immediately, and his tongue loosed, and he spake, blessing God: Blessed be the Lord, the God of Israel; for He hath visited and wrought redemption for His people! Yea and thou, child, shalt be called the Prophet of the Most High: for thou shalt go before the face of the Lord to make ready His ways.',
    },
  },
  {
    id: 'acts-13-25-32',
    ref: { sr: 'Дела 13, 25–32', en: 'Acts 13:25–32' },
    text: {
      sr: 'А кад Јован свршаваше трку своју, говораше: Ко мислите да сам ја? Ја нисам Он. Него, ево иде за мном Онај коме ја нисам достојан одрешити обућу на ногама. Браћо, синови рода Авраамова, и који се међу вама боје Бога, вама је послана реч овога спасења. И ми вам јављамо добру вест да је Бог обећање дано оцима испунио нама, деци њиховој, васкрсавши Исуса.',
      en: 'And as John was fulfilling his course, he said, What suppose ye that I am? I am not He. But behold, there cometh One after me the shoes of Whose feet I am not worthy to unloose. Brethren, children of the stock of Abraham, and those among you that fear God, to us is the word of this salvation sent forth. And we bring you good tidings of the promise made unto the fathers, that God hath fulfilled the same unto our children, in that He raised up Jesus.',
    },
  },
  {
    id: 'mk-6-14-30',
    ref: { sr: 'Мк. 6, 14–30', en: 'Mark 6:14–30' },
    text: {
      sr: 'А цар Ирод чу за Исуса, јер беше се прочуло име Његово, и рече: Јован Крститељ уста из мртвих, и зато чини чудеса. Јер сам Ирод посла те ухватише Јована и свезаше га у тамници због Иродијаде, жене Филипа брата својега. А Јован говораше Ироду: Није ти допуштено имати жену брата својега. И кад чуше ученици његови, дођоше и узеше тело његово и положише га у гроб.',
      en: 'And king Herod heard of Jesus; for His name had become known: and he said, John the Baptizer is risen from the dead, and therefore do these powers work in him. For Herod himself had sent forth and laid hold upon John, and bound him in prison for the sake of Herodias, his brother Philip’s wife; for John said unto Herod, It is not lawful for thee to have thy brother’s wife. And when his disciples heard thereof, they came and took up his corpse, and laid it in a tomb.',
    },
  },
  {
    id: '2cor-11-21-12-9',
    ref: { sr: '2. Кор. 11, 21 – 12, 9', en: '2 Corinthians 11:21–12:9' },
    text: {
      sr: 'Слуге ли су Христове? Као безуман говорим: ја сам још више; више сам се трудио, више боја поднео, више пута био у тамницама, често у смртној опасности. И рече ми Господ: Доста ти је благодат Моја; јер се сила Моја у немоћи показује савршена. Зато ћу се најрадије хвалити својим немоћима, да се усели у мене сила Христова.',
      en: 'Are they ministers of Christ?—I speak as one beside himself—I more; in labors more abundantly, in prisons more abundantly, in stripes above measure, in deaths oft. And the Lord hath said unto me, My grace is sufficient for thee: for My power is made perfect in weakness. Most gladly therefore will I rather glory in my weaknesses, that the power of Christ may rest upon me.',
    },
  },
  {
    id: 'mt-16-13-19',
    ref: { sr: 'Мт. 16, 13–19', en: 'Matthew 16:13–19' },
    text: {
      sr: 'А кад дође Исус у крајеве Кесарије Филипове, питаше ученике Своје говорећи: Шта говоре људи, ко је Син Човечији? А Симон Петар одговори и рече: Ти си Христос, Син Бога живога. А Исус одговарајући рече му: Блажен си, Симоне, сине Јонин! Јер тело и крв не открише ти то, него Отац Мој који је на небесима. А и Ја теби кажем да си ти Петар, и на томе камену сазидаћу Цркву Своју, и врата пакла неће је надвладати.',
      en: 'Now when Jesus came into the parts of Caesarea Philippi, He asked His disciples, saying, Who do men say that the Son of Man is? And Simon Peter answered and said, Thou art the Christ, the Son of the living God. And Jesus answered and said unto him, Blessed art thou, Simon Bar-Jonah: for flesh and blood hath not revealed it unto thee, but My Father Who is in heaven. And I also say unto thee, that thou art Peter, and upon this rock I will build My Church; and the gates of Hades shall not prevail against it.',
    },
  },
  {
    id: 'jn-12-1-18',
    ref: { sr: 'Јн. 12, 1–18', en: 'John 12:1–18' },
    text: {
      sr: 'А Исус на шест дана пре Пасхе дође у Витанију где беше Лазар који умре, кога Он подиже из мртвих. А сутрадан многи народ који беше дошао на празник, чувши да Исус иде у Јерусалим, узеше гране од палми и изиђоше Му у сусрет, и клицаху: Осана! Благословен Који долази у име Господње, Цар Израиљев!',
      en: 'Jesus therefore six days before the Passover came to Bethany, where Lazarus was, whom Jesus raised from the dead. On the morrow a great multitude that had come to the feast, when they heard that Jesus was coming to Jerusalem, took the branches of the palm trees, and went forth to meet Him, and cried out, Hosanna! Blessed is He that cometh in the name of the Lord, even the King of Israel!',
    },
  },
  {
    id: 'phil-4-4-9',
    ref: { sr: 'Фил. 4, 4–9', en: 'Philippians 4:4–9' },
    text: {
      sr: 'Радујте се свагда у Господу, и опет велим: радујте се! Благост ваша нека буде позната свима људима. Господ је близу. Не брините се ни за што, него у свему молитвом и мољењем са захвалношћу казујте Богу жеље ваше. И мир Божији, који превазилази сваки ум, сачуваће срца ваша и мисли ваше у Христу Исусу.',
      en: 'Rejoice in the Lord always: again I will say, Rejoice! Let your gentleness be known to all men. The Lord is at hand. In nothing be anxious; but in everything by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall guard your hearts and your thoughts in Christ Jesus.',
    },
  },
  {
    id: 'jn-11-1-45',
    ref: { sr: 'Јн. 11, 1–45', en: 'John 11:1–45' },
    text: {
      sr: 'А беше неки болесник, Лазар из Витаније, из села Марије и Марте сестре њене. И дошавши Исус нађе га да већ четири дана лежи у гробу. Рече јој Исус: Ја сам васкрсење и живот; који верује у Мене ако и умре живеће. И све који верују у Мене неће умрети вавек. Верујеш ли ово? Рече Му она: Да, Господе, ја верујем да си Ти Христос Син Божији који долази у свет. И то рекавши, викну гласом великим: Лазаре, изађи напоље! И изиђе умрли.',
      en: 'Now a certain man was sick, Lazarus of Bethany, of the village of Mary and her sister Martha. So when Jesus came, He found that he had been in the tomb four days already. Jesus said unto her, I am the Resurrection, and the Life: he that believeth on Me, though he die, yet shall he live; and whosoever liveth and believeth on Me shall never die. Believest thou this? She saith unto Him, Yea, Lord: I have believed that Thou art the Christ, the Son of God, even He that cometh into the world. And when He had thus spoken, He cried with a loud voice, Lazarus, come forth! He that was dead came forth.',
    },
  },
  {
    id: 'heb-12-28-13-8',
    ref: { sr: 'Јевр. 12, 28 – 13, 8', en: 'Hebrews 12:28–13:8' },
    text: {
      sr: 'Зато, примајући Царство непоколебиво, да имамо благодат којом ћемо служити угодно Богу са поштовањем и побожношћу. Братољубље нека остаје међу вама. Сећајте се својих старешина који вам проповедаше реч Божију; гледајући на свршетак њихова живота, подражавајте веру њихову. Исус Христос је исти јуче и данас и у векове.',
      en: 'Wherefore, receiving a kingdom that cannot be shaken, let us have grace, whereby we may offer service well-pleasing to God with reverence and awe. Let love of the brethren continue. Remember them that had the rule over you, men that spake unto you the word of God; and considering the issue of their life, imitate their faith. Jesus Christ is the same yesterday and today, yea and forever.',
    },
  },
  {
    id: 'lk-24-36-53',
    ref: { sr: 'Лк. 24, 36–53 (Зач. 114)', en: 'Luke 24:36–53' },
    text: {
      sr: 'А док они о томе говораху, сам Исус стаде међу њих и рече им: Мир вам! И изведе их напоље до Витаније, и подигавши руке Своје благослови их. И док их благосиљаше, одступи од њих и узношаше се на небо. А они Му се поклонише и вратише се у Јерусалим са радошћу великом. И беху свагда у храму хвалећи и благосиљајући Бога. Амин.',
      en: 'And as they spake these things, He Himself stood in the midst of them, and saith unto them, Peace be unto you! And He led them out until they were over against Bethany: and He lifted up His hands, and blessed them. And it came to pass, while He blessed them, He parted from them, and was carried up into heaven. And they worshipped Him, and returned to Jerusalem with great joy: and were continually in the temple, blessing God. Amen.',
    },
  },
  {
    id: 'acts-1-1-12',
    ref: { sr: 'Дела 1, 1–12', en: 'Acts 1:1–12' },
    text: {
      sr: 'И ово рекавши, док они гледаху, подиже се, и облак Га узе испред очију њихових. И док гледаху за Њим како иде на небо, гле, два човека стадоше пред њих у белим хаљинама, који и рекоше: Људи Галилејци, што стојите и гледате на небо? Овај Исус који се од вас вазнесе на небо, тако ће исто доћи као што Га видесте да одлази на небо. Тада се вратише у Јерусалим с горе зване Маслинска.',
      en: 'And when He had said these things, as they were looking, He was taken up; and a cloud received Him out of their sight. And while they were looking steadfastly into heaven as He went, behold, two men stood by them in white apparel; who also said, Ye men of Galilee, why stand ye looking into heaven? This Jesus, Who was received up from you into heaven, shall so come in like manner as ye beheld Him going into heaven. Then returned they unto Jerusalem from the mount called Olivet.',
    },
  },
  {
    id: 'jn-7-37-52',
    ref: { sr: 'Јн. 7, 37–52; 8, 12', en: 'John 7:37–52; 8:12' },
    text: {
      sr: 'А у последњи велики дан празника стајаше Исус и викаше говорећи: Ко је жедан нека дође Мени и пије! Који у Мене верује, као што Писмо рече, из утробе његове потећи ће реке воде живе. А ово рече за Духа Кога су имали примити они који верују у Име Његово.\n\nИсус им пак опет проговори и рече: Ја сам Светлост свету; ко иде за Мном неће ходити у тами, него ће имати светлост живота.',
      en: 'Now on the last day, the great day of the feast, Jesus stood and cried, saying, If any man thirst, let him come unto Me and drink! He that believeth on Me, as the Scripture hath said, from within him shall flow rivers of living water. But this spake He of the Spirit, which they that believed on Him were to receive.\n\nAgain therefore Jesus spake unto them, saying, I am the Light of the world: he that followeth Me shall not walk in the darkness, but shall have the light of life.',
    },
  },
  {
    id: 'acts-2-1-11',
    ref: { sr: 'Дела 2, 1–11', en: 'Acts 2:1–11' },
    text: {
      sr: 'И када се наврши Педесетница, беху сви апостоли једнодушно на истом месту. И уједанпут настаде хука са неба као дување силнога ветра, и напуни сву кућу где сеђаху; и показаше им се раздељени језици као огњени, и сиђе по један на свакога од њих. И испунише се сви Духа Светога и стадоше говорити другим језицима, као што им Дух даваше да казују.',
      en: 'And when the day of Pentecost was now come, they were all together in one place. And suddenly there came from heaven a sound as of the rushing of a mighty wind, and it filled all the house where they were sitting. And there appeared unto them tongues parting asunder, like as of fire; and it sat upon each one of them. And they were all filled with the Holy Spirit, and began to speak with other tongues, as the Spirit gave them utterance.',
    },
  },
  {
    id: 'jn-19-25-37',
    ref: { sr: 'Јн. 19, 25–37', en: 'John 19:25–37' },
    text: {
      sr: 'А стајаху код крста Исусова мати Његова, и сестра матере Његове Марија Клеопова, и Марија Магдалина. Када Исус окуси оцат рече: Сврши се! И преклонивши главу предаде дух. И који је видео посведочио је, и истинито је сведочанство његово, и он зна да истину говори да и ви верујете.',
      en: 'There were standing by the Cross of Jesus His mother, and His mother’s sister, Mary the wife of Clopas, and Mary Magdalene. When Jesus therefore had received the vinegar, He said, It is finished: and He bowed His head, and gave up His spirit. And he that hath seen hath borne witness, and his witness is true: and he knoweth that he saith true, that ye also may believe.',
    },
  },
  {
    id: 'lk-18-10-14',
    ref: { sr: 'Лк. 18, 10–14', en: 'Luke 18:10–14' },
    text: {
      sr: 'Рече Господ причу ову: Два човека уђоше у храм да се моле Богу, један фарисеј а други цариник. Фарисеј ставши мољаше се у себи овако: Боже, хвалим Те што нисам као остали људи: грабљивци, неправедници, прељубници или као овај цариник. А цариник издалека стајаше, и не хтеде ни очију уздигнути небу, него се бијаше у прса своја говорећи: Боже, милостив буди мени грешноме! Кажем вам, овај отиде оправдан кући својој, а не онај. Јер сваки који себе узвисује понизиће се, а који себе понизује узвисиће се.',
      en: 'The Lord spoke this parable: Two men went up into the temple to pray; the one a Pharisee, and the other a Publican. The Pharisee stood and prayed thus with himself: God, I thank Thee, that I am not as the rest of men, extortioners, unjust, adulterers, or even as this Publican. But the Publican, standing afar off, would not lift up so much as his eyes unto heaven, but smote his breast, saying: God, be merciful to me a sinner! I say unto you, this man went down to his house justified rather than the other: for every one that exalteth himself shall be humbled; but he that humbleth himself shall be exalted.',
    },
  },
  {
    id: 'lk-15-11-32',
    ref: { sr: 'Лк. 15, 11–32', en: 'Luke 15:11–32' },
    text: {
      sr: 'Рече Господ причу ову: Један човек имађаше два сина. И рече млађи од њих оцу: Оче, дај ми део имања што припада мени. И после неколико дана покупи млађи син све своје и отиде у далеку земљу, и онде просу имање своје живећи развратно. А када дође себи рече: Устаћу и идем оцу своме, па ћу му рећи: Оче, сагреших небу и теби, и већ нисам достојан назвати се син твој! А док је још далеко био, угледа га отац његов и сажали му се, и потрчавши загрли га и целива га. Јер овај син мој беше мртав, и оживе; и изгубљен беше, и нађе се.',
      en: 'The Lord spoke this parable: A certain man had two sons: and the younger of them said to his father, Father, give me the portion of thy substance that falleth to me. And not many days after, the younger son gathered all together and took his journey into a far country; and there he wasted his substance with riotous living. But when he came to himself he said, I will arise and go to my father, and will say unto him, Father, I have sinned against heaven, and in thy sight: I am no more worthy to be called thy son! But while he was yet afar off, his father saw him, and was moved with compassion, and ran, and fell on his neck, and kissed him. For this my son was dead, and is alive again; he was lost, and is found.',
    },
  },
  {
    id: 'mt-25-31-46',
    ref: { sr: 'Мт. 25, 31–46', en: 'Matthew 25:31–46' },
    text: {
      sr: 'Када дође Син Човечији у слави Својој и сви свети анђели са Њим, тада ће сести на престо славе Своје. И сабраће се пред Њим сви народи, и разлучиће их једне од других као пастир што разлучује овце од јараца. Тада ће рећи Цар онима што Му стоје са десне стране: Ходите, благословени Оца Мога, примите Царство које вам је припремљено од постања света. Јер огладнех, и дадосте Ми да једем; ожеднех, и напојисте Ме; странац бејах, и примисте Ме. Заиста вам кажем: кад учинисте једноме од ове Моје најмање браће, Мени учинисте.',
      en: 'When the Son of Man shall come in His glory, and all the holy Angels with Him, then shall He sit on the throne of His glory: and before Him shall be gathered all the nations: and He shall separate them one from another, as the shepherd separateth the sheep from the goats. Then shall the King say unto them on His right hand, Come, ye blessed of My Father, inherit the Kingdom prepared for you from the foundation of the world: for I was hungry, and ye gave Me meat: I was thirsty, and ye gave Me drink: I was a stranger, and ye took Me in. Verily I say unto you, Inasmuch as ye did it unto one of these My brethren, even these least, ye did it unto Me.',
    },
  },
  {
    id: 'mt-6-14-21',
    ref: { sr: 'Мт. 6, 14–21', en: 'Matthew 6:14–21' },
    text: {
      sr: 'Јер ако опростите људима сагрешења њихова, опростиће и вама Отац ваш небески. Ако ли не опростите људима сагрешења њихова, ни Отац ваш неће опростити вама сагрешења ваша. А када постите, не будите суморни као лицемери. Не сабирајте себи блага на земљи, где мољац и рђа квари; него сабирајте себи блага на небу. Јер где је благо ваше, онде ће бити и срце ваше.',
      en: 'For if ye forgive men their trespasses, your heavenly Father will also forgive you. But if ye forgive not men their trespasses, neither will your Father forgive your trespasses. Moreover when ye fast, be not, as the hypocrites, of a sad countenance. Lay not up for yourselves treasures upon the earth, where moth and rust consume; but lay up for yourselves treasures in heaven: for where thy treasure is, there will thy heart be also.',
    },
  },
  {
    id: '2tim-3-10-15',
    ref: { sr: '2. Тим. 3, 10–15', en: '2 Timothy 3:10–15' },
    text: {
      sr: 'А ти си следовао мојој науци, живљењу, настројењу, вери, дуготрпљењу, љубави, истрајности. А и сви који хоће да живе побожно у Христу Исусу биће гоњени. А ти стој у ономе што си научио и у шта си уверен, знајући од кога си се научио, и што из малена знаш Света писма, која те могу умудрити на спасење вером у Христа Исуса.',
      en: 'But thou didst follow my teaching, conduct, purpose, faith, longsuffering, love, patience. Yea, and all that would live godly in Christ Jesus shall suffer persecution. But abide thou in the things which thou hast learned and hast been assured of, knowing of whom thou hast learned them; and that from a babe thou hast known the sacred writings which are able to make thee wise unto salvation through faith which is in Christ Jesus.',
    },
  },
  {
    id: '1cor-6-12-20',
    ref: { sr: '1. Кор. 6, 12–20', en: '1 Corinthians 6:12–20' },
    text: {
      sr: 'Све ми је слободно, али све не користи; све ми је слободно, али не دام да ишта овлада мноме. Или не знате да је тело ваше храм Светога Духа који је у вама, кога имате од Бога, и нисте своји? Јер сте купљени скупо. Прославите, дакле, Бога у телу своме и у духу своме, јер су Божији.',
      en: 'All things are lawful for me; but not all things are expedient. All things are lawful for me; but I will not be brought under the power of any. Or know ye not that your body is a temple of the Holy Spirit which is in you, which ye have from God, and ye are not your own? For ye were bought with a price: glorify God therefore in your body and in your spirit, which are God’s.',
    },
  },
  {
    id: '1cor-8-8-9-2',
    ref: { sr: '1. Кор. 8, 8 – 9, 2', en: '1 Corinthians 8:8–9:2' },
    text: {
      sr: 'А јело нас не поставља пред Бога: јер нити добијамо ако једемо, нити губимо ако не једемо. Али се чувајте да како ова ваша слобода не постане спотицање слабима. Зато, ако јело саблажњава брата мојега, нећу јести меса до века, да не саблазним брата својега.',
      en: 'But food will not commend us to God: neither, if we eat not, are we the worse; nor, if we eat, are we the better. But take heed lest by any means this liberty of yours become a stumblingblock to the weak. Wherefore, if meat causeth my brother to stumble, I will eat no flesh forevermore, that I cause not my brother to stumble.',
    },
  },
  {
    id: 'heb-11-24-40',
    ref: { sr: 'Јевр. 11, 24–26, 32–40', en: 'Hebrews 11:24–26, 32–40' },
    text: {
      sr: 'Вером Мојсије, кад одрасте, одби да се назива син кћери фараонове, и волео је да страда с народом Божијим него да има привремену греховну насладу, сматрајући поругу Христову за веће богатство од свега блага мисирскога. Који вером победише царства, чинише правду, добише обећања, затворише уста лавовима, угасише силу огњену, ојачаше од немоћи.',
      en: 'By faith Moses, when he was grown up, refused to be called the son of Pharaoh’s daughter; choosing rather to share ill treatment with the people of God, than to enjoy the pleasures of sin for a season; accounting the reproach of Christ greater riches than the treasures of Egypt. Who through faith subdued kingdoms, wrought righteousness, obtained promises, stopped the mouths of lions, quenched the power of fire, from weakness were made strong.',
    },
  },
  {
    id: 'jn-1-43-51',
    ref: { sr: 'Јн. 1, 43–51', en: 'John 1:43–51' },
    text: {
      sr: 'Сутрадан хтеде Исус изићи у Галилеју, и нађе Филипа и рече му: Хајде за Мном! Филип нађе Натанаила и рече му: Нашли смо Онога за кога писа Мојсије у Закону и Пророци: Исуса, сина Јосифова, из Назарета. Исус виде Натанаила где долази к Њему и рече за њега: Ево правог Израиљца у коме нема лукавства! Одговори Натанаило: Рави, Ти си Син Божији, Ти си Цар Израиљев!',
      en: 'On the morrow Jesus was minded to go forth into Galilee, and He findeth Philip: and Jesus saith unto him, Follow Me! Philip findeth Nathanael, and saith unto him, We have found Him, of Whom Moses in the Law, and the Prophets, wrote, Jesus of Nazareth, the son of Joseph. Jesus saw Nathanael coming to Him, and saith of him, Behold, an Israelite indeed, in whom is no guile! Nathanael answered Him, Rabbi, Thou art the Son of God; Thou art King of Israel!',
    },
  },
  {
    id: 'heb-4-14-5-6',
    ref: { sr: 'Јевр. 4, 14 – 5, 6', en: 'Hebrews 4:14–5:6' },
    text: {
      sr: 'Имајући, дакле, великога Првосвештеника, који је прошао небеса, Исуса Сина Божијега, држимо се исповедања. Јер немамо Првосвештеника који не може саосећати са нашим слабостима, него Који је у свему искушан као и ми, осим греха. Приступајмо, дакле, слободно престолу благодати, да примимо милост и нађемо благодат за благовремену помоћ.',
      en: 'Having then a great High Priest, Who hath passed through the heavens, Jesus the Son of God, let us hold fast our confession. For we have not a High Priest that cannot be touched with the feeling of our infirmities; but One that hath been in all points tempted like as we are, yet without sin. Let us therefore draw near with boldness unto the throne of grace, that we may receive mercy, and may find grace to help us in time of need.',
    },
  },
  {
    id: 'mk-8-34-9-1',
    ref: { sr: 'Мк. 8, 34 – 9, 1', en: 'Mark 8:34–9:1' },
    text: {
      sr: 'И дозвавши народ са ученицима Својим рече им: Ко хоће за Мном да иде нека се одрекне себе и узме крст свој, и за Мном иде. Јер ко хоће душу своју да сачува, изгубиће је; а ко изгуби душу своју Мене ради и Јеванђеља оној ће је сачувати. Јер каква је корист човеку ако сав свет добије а души својој науди?',
      en: 'And He called unto Him the multitude with His disciples, and said unto them, If any man would come after Me, let him deny himself, and take up his cross, and follow Me. For whosoever would save his life shall lose it; and whosoever shall lose his life for My sake and the Gospel’s shall save it. For what doth it profit a man, to gain the whole world, and forfeit his soul?',
    },
  },
  {
    id: '1cor-11-23-32',
    ref: { sr: '1. Кор. 11, 23–32', en: '1 Corinthians 11:23–32' },
    text: {
      sr: 'Јер ја примих од Господа што вам и предадох, да Господ Исус оне ноћи у коју би предан узе хлеб, и захваливши преломи и рече: Узмите, једите, ово је Тело Моје, које се за вас ломи; ово чините у Мој спомен. Исто тако и чашу, по вечери, говорећи: Ова је чаша Нови завет у Мојој Крви; ово чините, кад год пијете, у Мој спомен. Јер кад год једете овај хлеб и чашу ову пијете, смрт Господњу објављујете, докле не дође.',
      en: 'For I received of the Lord that which also I delivered unto you, that the Lord Jesus in the night in which He was betrayed took bread; and when He had given thanks, He brake it, and said, Take, eat: this is My Body, which is broken for you: this do in remembrance of Me. In like manner also the cup, after supper, saying, This cup is the new covenant in My Blood: this do, as often as ye drink it, in remembrance of Me. For as often as ye eat this bread, and drink the cup, ye proclaim the Lord’s death till He come.',
    },
  },
  {
    id: 'mt-26-1-20',
    ref: { sr: 'Мт. 26, 17–30', en: 'Matthew 26:17–30' },
    text: {
      sr: 'А кад би увече, седе за трпезу са дванаесторицом ученика. И док јеђаху, узе Исус хлеб и благословивши преломи га, и даваше ученицима, и рече: Узмите, једите; ово је Тело Моје. И узе чашу и заблагодаривши даде им говорећи: Пијте из ње сви; јер ово је Крв Моја Новога Завета која се пролива за многе ради отпуштења грехова.',
      en: 'Now when evening was come, He was sitting at meat with the twelve disciples. And as they were eating, Jesus took bread, and blessed, and brake it; and He gave to the disciples, and said, Take, eat; this is My Body. And He took a cup, and gave thanks, and gave to them, saying, Drink ye all of it; for this is My Blood of the covenant, which is poured out for many unto remission of sins.',
    },
  },
  {
    id: 'is-52-13-54-1',
    ref: { sr: 'Ис. 52, 13 – 53, 12', en: 'Isaiah 52:13–53:12' },
    text: {
      sr: 'Презрен беше и одбачен између људи, боник и вичан болестима. А Он болести наше носи и немоћи наше узе на Себе. Али Он би рањен за наше преступе, избијен за наша безакоња; кар беше на Њему нашега мира ради, и раном Његовом ми се исцелисмо. Мучен би и злостављан, али не отвори уста Својих; као јагње на заклање вођен би и као овца нема пред оним који је стриже не отвори уста Својих.',
      en: 'He was despised, and rejected of men; a man of sorrows, and acquainted with grief. Surely He hath borne our griefs, and carried our sorrows. But He was wounded for our transgressions, He was bruised for our iniquities; the chastisement of our peace was upon Him; and with His stripes we are healed. He was oppressed, yet when He was afflicted He opened not His mouth; as a lamb that is led to the slaughter, and as a sheep that before its shearers is dumb, so He opened not His mouth.',
    },
  },
  {
    id: 'rom-6-3-11',
    ref: { sr: 'Рим. 6, 3–11', en: 'Romans 6:3–11' },
    text: {
      sr: 'Или зар не знате да сви који се крстисмо у Христа Исуса, у смрт Његову се крстисмо? Тако се с Њим погребосмо кроз крштење у смрт, да би, као што Христос устаде из мртвих славом Очевом, тако и ми ходили у новом животу. А ако умресмо са Христом, верујемо да ћемо и живети са Њим, знајући да Христос уставши из мртвих више не умире; смрт више не влада Њиме.',
      en: 'Or are ye ignorant that all we who were baptized into Christ Jesus were baptized into His death? We were buried therefore with Him through baptism into death: that like as Christ was raised from the dead through the glory of the Father, so we also might walk in newness of life. But if we died with Christ, we believe that we shall also live with Him; knowing that Christ being raised from the dead dieth no more; death no more hath dominion over Him.',
    },
  },
  {
    id: 'mt-28-1-20',
    ref: { sr: 'Мт. 28, 1–20', en: 'Matthew 28:1–20' },
    text: {
      sr: 'А по суботи, у освит првога дана недеље, дође Марија Магдалина и друга Марија да погледају гроб. И гле, земља се затресе веома; јер анђео Господњи сиђе с неба и приступивши одвали камен од врата гробних и сеђаше на њему. А анђео одговарајући рече женама: Не бојте се ви; јер знам да Исуса распетога тражите. Није овде; јер устаде као што је казао.\n\nИ приступивши Исус рече им: Даде ми се свака власт на небу и на земљи. Идите, дакле, и научите све народе крстећи их у име Оца и Сина и Светога Духа, учећи их да држе све што сам вам заповедио; и ево, Ја сам са вама у све дане до свршетка века. Амин.',
      en: 'Now late on the Sabbath day, as it began to dawn toward the first day of the week, came Mary Magdalene and the other Mary to see the sepulchre. And behold, there was a great earthquake; for an Angel of the Lord descended from heaven, and came and rolled away the stone, and sat upon it. And the Angel answered and said unto the women, Fear not ye; for I know that ye seek Jesus, Who hath been crucified. He is not here; for He is risen, even as He said.\n\nAnd Jesus came to them and spake unto them, saying, All authority hath been given unto Me in heaven and on earth. Go ye therefore, and make disciples of all the nations, baptizing them into the name of the Father and of the Son and of the Holy Spirit: teaching them to observe all things whatsoever I commanded you: and lo, I am with you always, even unto the end of the world. Amen.',
    },
  },
  {
    id: 'acts-5-12-20',
    ref: { sr: 'Дела 5, 12–20', en: 'Acts 5:12–20' },
    text: {
      sr: 'А рукама апостолским чињаху се многи знаци и чудеса у народу; и беху сви једнодушно у трему Соломонову. И све више се умножаваху они који вероваху у Господа, мноштво људи и жена, тако да су и на улице износили болеснике и метаху их на постељама и носилима, да би, кад прође Петар, барем сенка његова осенила кога од њих.',
      en: 'And by the hands of the Apostles were many signs and wonders wrought among the people; and they were all with one accord in Solomon’s porch. And believers were the more added to the Lord, multitudes both of men and women: insomuch that they even carried out the sick into the streets, and laid them on beds and couches, that, as Peter came by, at the least his shadow might overshadow some one of them.',
    },
  },
  {
    id: 'mk-16-9-20',
    ref: { sr: 'Мк. 16, 9–20 (Васкрсно 3.)', en: 'Mark 16:9–20 (3rd Matins Gospel)' },
    text: {
      sr: 'А Исус уставши рано у први дан недеље јави се најпре Марији Магдалини, из које беше истерао седам демона. И најпосле се јави њима једанаесторици док беху за трпезом, и прекори их за неверје њихово и тврдокорност срца што не вероваше онима који су Га видели да је устао. И рече им: Идите по свему свету и проповедајте Јеванђеље сваком створењу. Који поверује и крсти се биће спасен.',
      en: 'Now when He was risen early on the first day of the week, He appeared first to Mary Magdalene, from whom He had cast out seven demons. And afterward He was manifested unto the eleven themselves as they sat at meat; and He upbraided them with their unbelief and hardness of heart, because they believed not them that had seen Him after He was risen. And He said unto them, Go ye into all the world, and preach the Gospel to the whole creation. He that believeth and is baptized shall be saved.',
    },
  },
  {
    id: 'jn-20-19-23',
    ref: { sr: 'Јн. 20, 19–23', en: 'John 20:19–23' },
    text: {
      sr: 'А увече онога првог дана недеље, када врата беху затворена где се беху ученици сакупили од страха јудејскога, дође Исус и стаде на средину и рече им: Мир вам! И ово рекавши показа им руке и ребра Своја. Исус им, дакле, опет рече: Мир вам! Као што Отац посла Мене, и Ја шаљем вас. И ово рекавши дуну и рече им: Примите Дух Свети! Којима опростите грехе, опраштају им се; и којима задржите, задржани су.',
      en: 'When therefore it was evening, on that day, the first day of the week, and when the doors were shut where the disciples were, for fear of the Jews, Jesus came and stood in the midst, and saith unto them, Peace be unto you! And when He had said this, He showed unto them His hands and His side. Jesus therefore said to them again, Peace be unto you: as the Father hath sent Me, even so send I you. And when He had said this, He breathed on them, and saith unto them, Receive ye the Holy Spirit: whose soever sins ye forgive, they are forgiven unto them; whose soever sins ye retain, they are retained.',
    },
  },
  {
    id: 'eph-5-9-19',
    ref: { sr: 'Еф. 5, 8–19', en: 'Ephesians 5:8–19' },
    text: {
      sr: 'Као деца светлости ходите, јер је плод Духа у свакој доброти и правди и истини, испитујући шта је угодно Господу. И не опијајте се вином, у чему је разврат, него се испуњавајте Духом, говорећи међу собом у псалмима и химнама и песмама духовним, певајући и појући Господу у срцу своме.',
      en: 'Walk as children of light—for the fruit of the Spirit is in all goodness and righteousness and truth—proving what is well-pleasing unto the Lord. And be not drunken with wine, wherein is riot, but be filled with the Spirit; speaking one to another in psalms and hymns and spiritual songs, singing and making melody with your heart to the Lord.',
    },
  },
  {
    id: 'mt-18-10-20',
    ref: { sr: 'Мт. 18, 10–20', en: 'Matthew 18:10–20' },
    text: {
      sr: 'Гледајте да не презрете једнога од малих ових; јер вам кажем да анђели њихови на небесима свагда гледају лице Оца Мога небескога. Јер је Син Човечији дошао да спасе изгубљено. Јер где су два или три сабрана у Име Моје, онде сам и Ја међу њима.',
      en: 'See that ye despise not one of these little ones; for I say unto you, that in heaven their Angels do always behold the face of My Father Who is in heaven. For the Son of Man came to save that which was lost. For where two or three are gathered together in My name, there am I in the midst of them.',
    },
  },
  {
    id: 'heb-11-33-12-2',
    ref: { sr: 'Јевр. 11, 33 – 12, 2', en: 'Hebrews 11:33–12:2' },
    text: {
      sr: 'Зато и ми, имајући око себе толики облак сведока, одбацимо свако бреме и грех који нас лако заплиће, и са истрајношћу трчимо трку која нам предстоји, гледајући на Начелника и Савршитеља вере, Исуса, Који уместо предстојеће Му радости претрпе крст, презревши срамоту, и седе с десне стране престола Божијег.',
      en: 'Therefore let us also, seeing we are compassed about with so great a cloud of witnesses, lay aside every weight, and the sin which doth so easily beset us, and let us run with patience the race that is set before us, looking unto Jesus the Author and Perfecter of our faith, Who for the joy that was set before Him endured the Cross, despising shame, and hath sat down at the right hand of the throne of God.',
    },
  },
  {
    id: 'mt-10-32-38',
    ref: { sr: 'Мт. 10, 32–33, 37–38; 19, 27–30', en: 'Matthew 10:32–33, 37–38; 19:27–30' },
    text: {
      sr: 'Сваки, дакле, који призна Мене пред људима, признаћу и Ја њега пред Оцем Својим који је на небесима. Ко љуби оца или матер већма него Мене, није Мене достојан. И ко не узме крста својега и не пође за Мном, није Мене достојан. И сваки који је оставио кућу, или браћу, или сестре, или оца, или матер, или жену, или децу, или земљу, Имена Мојега ради, примиће сто пута онолико, и наследиће живот вечни.',
      en: 'Every one therefore who shall confess Me before men, him will I also confess before My Father Who is in heaven. He that loveth father or mother more than Me is not worthy of Me. And he that doth not take his cross and follow after Me, is not worthy of Me. And every one that hath left houses, or brethren, or sisters, or father, or mother, or wife, or children, or lands, for My name’s sake, shall receive a hundredfold, and shall inherit eternal life.',
    },
  },

  // ───────────────────────────── MENAION COMMONS (SAINTS BY CATEGORY) ─────────────────────────────
  {
    id: 'heb-13-17-21',
    ref: { sr: 'Јевр. 13, 17–21', en: 'Hebrews 13:17–21' },
    text: {
      sr: 'Слушајте старешине своје и повинујте им се, јер они бдију над душама вашим пошто ће за њих одговарати, да би то с радошћу чинили, а не уздишући, јер вам ово не би било од користи. А Бог мира, Који подиже из мртвих Великога Пастира оваца, крвљу Завета вечнога, Господа нашега Исуса, нека вас усаврши у сваком добром делу, да чините вољу Његову.',
      en: 'Obey them that have the rule over you, and submit to them: for they watch in behalf of your souls, as they that shall give account; that they may do this with joy, and not with grief: for this were unprofitable for you. Now the God of peace, Who brought again from the dead the great Shepherd of the sheep with the blood of an eternal covenant, even our Lord Jesus, make you perfect in every good thing to do His will.',
    },
  },
  {
    id: 'jn-10-9-16',
    ref: { sr: 'Јн. 10, 9–16', en: 'John 10:9–16' },
    text: {
      sr: 'Рече Господ: Ја сам врата; ако ко уђе кроза Ме спашће се, и ући ће и изићи ће, и пашу ће наћи. Лопов не долази за друго него да украде и закоље и упропасти; Ја дођох да живот имају и да га имају у изобиљу. Ја сам Пастир добри. Пастир добри душу своју полаже за овце.',
      en: 'The Lord said: I am the Door; by Me if any man enter in, he shall be saved, and shall go in and go out, and shall find pasture. The thief cometh not, but that he may steal, and kill, and destroy: I came that they may have life, and may have it abundantly. I am the Good Shepherd: the Good Shepherd layeth down His life for the sheep.',
    },
  },
  {
    id: 'jn-10-1-9',
    ref: { sr: 'Јн. 10, 1–9', en: 'John 10:1–9' },
    text: {
      sr: 'Заиста, заиста вам кажем: ко не улази на врата у тор овчији него прелази на другом месту, он је лопов и разбојник; а који улази на врата пастир је овцама. Вратар му отвара, и овце глас његов слушају, и своје овце зове по имену и изводи их. Ја сам врата овцама.',
      en: 'Verily, verily, I say unto you, He that entereth not by the door into the fold of the sheep, but climbeth up some other way, the same is a thief and a robber. But he that entereth in by the door is the shepherd of the sheep. To him the porter openeth; and the sheep hear his voice: and he calleth his own sheep by name, and leadeth them out. I am the Door of the sheep.',
    },
  },
  {
    id: '2tim-2-1-10',
    ref: { sr: '2. Тим. 2, 1–10', en: '2 Timothy 2:1–10' },
    text: {
      sr: 'Чедо Тимотеје, јачај у благодати која је у Христу Исусу; и ти због тога поднеси зле патње као добар војник Исуса Христа. Ниједан војник се не уплиће у послове обичног живота, да би угодио војводи. А и ако се ко бори, не добија венац ако се не бори по правилу. Памти Исуса Христа, васкрслога из мртвих, од семена Давидова, по јеванђељу мојему.',
      en: 'Thou therefore, my child, be strengthened in the grace that is in Christ Jesus. Suffer hardship with me, as a good soldier of Christ Jesus. No soldier on service entangleth himself in the affairs of this life; that he may please him who enrolled him as a soldier. And if also a man contend in the games, he is not crowned, except he have contended lawfully. Remember Jesus Christ, risen from the dead, of the seed of David, according to my Gospel.',
    },
  },
  {
    id: 'lk-21-12-19',
    ref: { sr: 'Лк. 21, 12–19', en: 'Luke 21:12–19' },
    text: {
      sr: 'Рече Господ Својим ученицима: Чувајте се од људи; јер ће дићи руке на вас и гониће вас и предаваће вас у зборнице и у тамнице, и водиће вас пред цареве и владаре због Имена Мога. А то ће вам се догодити за сведочанство. Јер ћу вам Ја дати уста и премудрост којој се неће моћи супротставити нити одговорити сви ваши противници. Трпљењем својим спасавајте душе своје.',
      en: 'The Lord said to His disciples: Beware of men: they shall lay their hands on you, and shall persecute you, delivering you up to the synagogues and prisons, bringing you before kings and governors for My name’s sake. It shall turn out unto you for a testimony. For I will give you a mouth and wisdom, which all your adversaries shall not be able to withstand or to gainsay. In your patience ye shall win your souls.',
    },
  },
  {
    id: 'mt-10-16-22',
    ref: { sr: 'Мт. 10, 16–22', en: 'Matthew 10:16–22' },
    text: {
      sr: 'Ево, Ја вас шаљем као овце међу вукове: будите, дакле, мудри као змије и безазлени као голубови. А кад вас предаду, не брините се како ћете или шта ћете говорити; јер ће вам се у онај час дати шта ћете казати. Јер нећете ви говорити, него ће Дух Оца вашега говорити из вас. Али који претрпи до краја, тај ће се спасти.',
      en: 'Behold, I send you forth as sheep in the midst of wolves: be ye therefore wise as serpents, and harmless as doves. But when they deliver you up, be not anxious how or what ye shall speak: for it shall be given you in that hour what ye shall speak. For it is not ye that speak, but the Spirit of your Father that speaketh in you. But he that endureth to the end, the same shall be saved.',
    },
  },
  {
    id: 'gal-5-22-6-2',
    ref: { sr: 'Гал. 5, 22 – 6, 2', en: 'Galatians 5:22–6:2' },
    text: {
      sr: 'Браћо, плод Духа јесте: љубав, радост, мир, дуготрпљење, благост, доброта, верност, кротост, уздржање. Против таквих нема закона. А који су Христови, распеше тело са страстима и жељама. Ако Духом живимо, по Духу и да ходимо. Носите бремена један другога, и тако испуните закон Христов.',
      en: 'Brethren, the fruit of the Spirit is love, joy, peace, longsuffering, kindness, goodness, faithfulness, meekness, self-control; against such there is no law. And they that are of Christ Jesus have crucified the flesh with the passions and the lusts thereof. If we live by the Spirit, by the Spirit let us also walk. Bear ye one another’s burdens, and so fulfill the law of Christ.',
    },
  },
  {
    id: 'mt-11-27-30',
    ref: { sr: 'Мт. 11, 27–30', en: 'Matthew 11:27–30' },
    text: {
      sr: 'Све је Мени предао Отац Мој, и нико не зна Сина до Отац; нити Оца ко зна до Син, и ако коме Син хоће открити. Ходите к Мени сви који сте уморни и натоварени, и Ја ћу вас одморити. Узмите јарам Мој на себе и научите се од Мене; јер сам Ја кротак и смирен срцем, и наћи ћете покој душама својим. Јер јарам је Мој благ, и бреме је Моје лако.',
      en: 'All things have been delivered unto Me of My Father: and no one knoweth the Son, save the Father; neither doth any know the Father, save the Son, and he to whomsoever the Son willeth to reveal Him. Come unto Me, all ye that labor and are heavy laden, and I will give you rest. Take My yoke upon you, and learn of Me; for I am meek and humble in heart: and ye shall find rest unto your souls. For My yoke is easy, and My burden is light.',
    },
  },
  {
    id: 'heb-2-2-10',
    ref: { sr: 'Јевр. 2, 2–10', en: 'Hebrews 2:2–10' },
    text: {
      sr: 'Јер ако је реч казана преко анђела била тврда, и сваки преступ и непослушност прими праведну одмазду, како ћемо ми побећи ако не маримо за толико спасење? Учинио си га мало мањим од анђела, славом и чашћу венчао си га, и поставио си га над делима руку Твојих; све си покорио под ноге његове.',
      en: 'For if the word spoken through Angels proved steadfast, and every transgression and disobedience received a just recompense of reward; how shall we escape, if we neglect so great a salvation? Thou madest him a little lower than the Angels; Thou crownedst him with glory and honor, and didst set him over the works of Thy hands: Thou didst put all things in subjection under his feet.',
    },
  },
  {
    id: 'lk-10-16-21',
    ref: { sr: 'Лк. 10, 16–21', en: 'Luke 10:16–21' },
    text: {
      sr: 'Рече Господ Својим ученицима: Ко вас слуша Мене слуша, и ко се вас одриче Мене се одриче; а ко се одриче Мене одриче се Онога који је Мене послао. И рече им: Гледах сатану где паде са неба као муња. Ево дајем вам власт да стајете на змије и скорпије и на сваку силу непријатељску, и ништа вам неће наудити. Али се томе не радујте што вам се духови покоравају, него се радујте што су имена ваша написана на небесима.',
      en: 'The Lord said to His disciples: He that heareth you heareth Me; and he that rejecteth you rejecteth Me; and he that rejecteth Me rejecteth Him that sent Me. And He said unto them, I beheld Satan fallen as lightning from heaven. Behold, I have given you authority to tread upon serpents and scorpions, and over all the power of the enemy: and nothing shall in any wise hurt you. Nevertheless in this rejoice not, that the spirits are subject unto you; but rejoice that your names are written in heaven.',
    },
  },
  {
    id: 'mt-13-24-30',
    ref: { sr: 'Мт. 13, 24–30, 36–43', en: 'Matthew 13:24–30, 36–43' },
    text: {
      sr: 'Који сеје добро семе оно је Син Човечији; а њива је свет; а добро семе синови су Царства, а кукољ синови су злога; а жетеоци су анђели. Послаће Син Човечији анђеле Своје, и сабраће из Царства Његова све саблазни и оне који чине безакоње. Тада ће се праведници засијати као сунце у Царству Оца свога.',
      en: 'He that soweth the good seed is the Son of Man; and the field is the world; and the good seed, these are the sons of the Kingdom; and the tares are the sons of the evil one; and the reapers are Angels. The Son of Man shall send forth His Angels, and they shall gather out of His Kingdom all things that cause stumbling, and them that do iniquity. Then shall the righteous shine forth as the sun in the Kingdom of their Father.',
    },
  },
  {
    id: '1cor-4-9-16',
    ref: { sr: '1. Кор. 4, 9–16', en: '1 Corinthians 4:9–16' },
    text: {
      sr: 'Јер мислим да Бог нас апостоле показа последње, као осуђене на смрт; јер постадосмо призор свету, и анђелима, и људима. Ми луди Христа ради, а ви мудри у Христу; ми слаби, а ви јаки; ви славни, а ми презрени. Када нас грде, благосиљамо; када нас гоне, трпимо; када хуле на нас, молимо. Молим вас, дакле, угледајте се на мене као и ја на Христа.',
      en: 'For I think that God hath set forth us the Apostles last of all, as men doomed to death: for we are made a spectacle unto the world, both to Angels and men. We are fools for Christ’s sake, but ye are wise in Christ; we are weak, but ye are strong; ye have glory, but we have dishonor. Being reviled, we bless; being persecuted, we endure; being defamed, we entreat. I beseech you therefore, be ye imitators of me, even as I also am of Christ.',
    },
  },
  {
    id: 'mt-9-36-10-8',
    ref: { sr: 'Мт. 9, 36 – 10, 8', en: 'Matthew 9:36–10:8' },
    text: {
      sr: 'А видевши народ, сажали Му се на њих, јер беху сметени и расејани као овце без пастира. Тада рече ученицима Својим: Жетве је много, а посленика мало. Молите се, дакле, Господару од жетве да изведе посленике на жетву Своју. И дозвавши Својих дванаест ученика, даде им власт над духовима нечистим. Болесне исцељујте, губаве чистите, мртве дижите, демоне изгоните; забадава сте добили, забадава и дајите.',
      en: 'But when He saw the multitudes, He was moved with compassion for them, because they were distressed and scattered, as sheep not having a shepherd. Then saith He unto His disciples, The harvest indeed is plenteous, but the laborers are few. Pray ye therefore the Lord of the harvest, that He send forth laborers into His harvest. And He called unto Him His twelve disciples, and gave them authority over unclean spirits. Heal the sick, raise the dead, cleanse the lepers, cast out demons: freely ye received, freely give.',
    },
  },
  {
    id: 'jn-21-15-25',
    ref: { sr: 'Јн. 21, 15–25 (Васкрсно 11.)', en: 'John 21:15–25 (11th Matins Gospel)' },
    text: {
      sr: 'А када обедоваше, рече Исус Симону Петру: Симоне Јонин, љубиш ли ме више него ови? Рече Му: Да, Господе, Ти знаш да Те волим. Рече му Исус: Напасај јагањце Моје! Рече му опет по други пут: Симоне Јонин, љубиш ли ме? Рече Му: Да, Господе, Ти знаш да Те волим. Рече му Исус: Паси овце Моје!',
      en: 'So when they had broken their fast, Jesus saith to Simon Peter, Simon, son of John, lovest thou Me more than these? He saith unto Him, Yea, Lord; Thou knowest that I love Thee. He saith unto him, Feed My lambs. He saith to him again a second time, Simon, son of John, lovest thou Me? He saith unto Him, Yea, Lord; Thou knowest that I love Thee. He saith unto him, Tend My sheep.',
    },
  },
  {
    id: 'jas-5-10-20',
    ref: { sr: 'Јак. 5, 10–20', en: 'James 5:10–20' },
    text: {
      sr: 'Браћо, за углед страдања и дуготрпљења узмите пророке који говорише у име Господње. Гле, блаженима називамо оне који претрпеше. Много је моћна усрдна молитва праведника. Илија беше човек сличан нама, и молитвом се помоли Богу да не буде кише, и не паде киша на земљу три године и шест месеци; и опет се помоли, и небо даде кишу, и земља изнесе род свој.',
      en: 'Brethren, take as an example of suffering and of patience, the Prophets who spake in the name of the Lord. Behold, we call them blessed that endured. The supplication of a righteous man availeth much in its working. Elijah was a man of like passions with us, and he prayed fervently that it might not rain; and it rained not on the earth for three years and six months. And he prayed again; and the heaven gave rain, and the earth brought forth her fruit.',
    },
  },
  {
    id: 'mt-23-29-39',
    ref: { sr: 'Мт. 23, 29–39', en: 'Matthew 23:29–39' },
    text: {
      sr: 'Јерусалиме, Јерусалиме, који убијаш пророке и засипаш камењем послане теби, колико пута хтедох да скупим чеда твоја као што кокош скупља пилиће своје под крила и не хтедосте! Јер вам кажем: Нећете ме видети од сада док не кажете: Благословен који долази у име Господње!',
      en: 'O Jerusalem, Jerusalem, that killeth the Prophets, and stoneth them that are sent unto her! How often would I have gathered thy children together, even as a hen gathereth her chickens under her wings, and ye would not! For I say unto you, Ye shall not see Me henceforth, till ye shall say, Blessed is He that cometh in the name of the Lord!',
    },
  },
  {
    id: 'gal-3-23-4-5',
    ref: { sr: 'Гал. 3, 23 – 4, 5', en: 'Galatians 3:23–4:5' },
    text: {
      sr: 'Јер сте ви сви синови Божији вером у Христа Исуса; јер који се год у Христа крстисте, у Христа се обукосте. Нема више Јудејца ни Јелина, нема више роба ни слободнога, нема више мушког ни женског, јер сте ви сви један у Христу Исусу. А кад сте ви Христови, онда сте семе Авраамово и по обећању наследници.',
      en: 'For ye are all sons of God, through faith, in Christ Jesus. For as many of you as were baptized into Christ did put on Christ. There can be neither Jew nor Greek, there can be neither bond nor free, there can be no male and female; for ye all are one in Christ Jesus. And if ye are Christ’s, then are ye Abraham’s seed, heirs according to promise.',
    },
  },
  {
    id: 'mk-5-24-34',
    ref: { sr: 'Мк. 5, 24–34', en: 'Mark 5:24–34' },
    text: {
      sr: 'И једна жена која је дванаест година боловала од течења крви, и много претрпела од многих лекара, чувши за Исуса, дође у народу остраг и дотакну се хаљине Његове. Јер говораше: Ако се само дотакнем хаљина Његових, оздравићу. И одмах пресахну извор крви њене. А Он јој рече: Кћери, вера твоја спасла те је; иди с миром, и буди здрава од болести своје!',
      en: 'And a woman, who had an issue of blood twelve years, and had suffered many things of many physicians, having heard the things concerning Jesus, came in the crowd behind, and touched His garment. For she said, If I touch but His garments, I shall be made whole. And straightway the fountain of her blood was dried up. And He said unto her, Daughter, thy faith hath made thee whole; go in peace, and be whole of thy plague!',
    },
  },
  {
    id: '1cor-12-27-13-8',
    ref: { sr: '1. Кор. 12, 27 – 13, 8', en: '1 Corinthians 12:27–13:8' },
    text: {
      sr: 'А ви сте тело Христово, и уди понаособ. Старајте се, пак, за веће дарове. А показаћу вам још узвишенији пут. Ако језике човечије и анђелске говорим, а љубави немам, онда сам као звоно које јечи, или кимвал који звечи. Љубав дуго трпи, благотворна је, љубав не завиди, не горди се, не надима се, не тражи своје, све сноси, све верује, свему се нада, све трпи. Љубав никад не престаје.',
      en: 'Now ye are the Body of Christ, and severally members thereof. Desire earnestly the greater gifts. And moreover a most excellent way show I unto you. If I speak with the tongues of men and of Angels, but have not love, I am become sounding brass, or a clanging cymbal. Love suffereth long, and is kind; love envieth not; love vaunteth not itself, is not puffed up, seeketh not its own, beareth all things, believeth all things, hopeth all things, endureth all things. Love never faileth.',
    },
  },
  {
    id: 'mt-10-1-8',
    ref: { sr: 'Мт. 10, 1, 5–8', en: 'Matthew 10:1, 5–8' },
    text: {
      sr: 'У оно време дозва Исус Својих дванаест ученика и даде им власт над духовима нечистим да их изгоне, и да исцељују од сваке болести и сваке немоћи. А идући проповедајте и казујте да се приближило Царство небеско. Болесне исцељујте, губаве чистите, мртве дижите, демоне изгоните; забадава сте добили, забадава и дајите.',
      en: 'At that time Jesus called unto Him His twelve disciples, and gave them authority over unclean spirits, to cast them out, and to heal all manner of disease and all manner of sickness. And as ye go, preach, saying, The Kingdom of heaven is at hand. Heal the sick, raise the dead, cleanse the lepers, cast out demons: freely ye received, freely give.',
    },
  },
  {
    id: 'acts-26-1-5-12-20',
    ref: { sr: 'Дела 26, 1–5, 12–20', en: 'Acts 26:1–5, 12–20' },
    text: {
      sr: 'Усред дана на путу видех с неба, царе, светлост већу од сијања сунчанога, која обасја мене и оне који иђаху са мном. И чух глас који ми говори: Савле, Савле, зашто ме гониш? А ја рекох: Ко си Ти, Господе? А Он рече: Ја сам Исус кога ти гониш. Него устани и стани на ноге своје; јер ти се зато јавих да те поставим за служитеља и сведока.',
      en: 'At midday, O king, I saw on the way a light from heaven, above the brightness of the sun, shining round about me and them that journeyed with me. And I heard a voice saying unto me, Saul, Saul, why persecutest thou Me? And I said, Who art Thou, Lord? And the Lord said, I am Jesus Whom thou persecutest. But arise, and stand upon thy feet: for to this end have I appeared unto thee, to appoint thee a minister and a witness.',
    },
  },
  {
    id: 'lk-8-16-21',
    ref: { sr: 'Лк. 8, 16–21', en: 'Luke 8:16–21' },
    text: {
      sr: 'Нико пак упаливши светиљку не покрива је судом нити је меће под постељу, него је меће на свећњак да који улазе виде светлост. Јер нема ништа тајно што неће бити јавно, ни сакривено што се неће дознати и на видело изићи. Мати Моја и браћа Моја они су који слушају реч Божију и извршују је.',
      en: 'No man, when he hath lighted a lamp, covereth it with a vessel, or putteth it under a bed; but putteth it on a stand, that they that enter in may see the light. For nothing is hid, that shall not be made manifest; nor anything secret, that shall not be known and come to light. My mother and My brethren are these that hear the word of God, and do it.',
    },
  },
  {
    id: 'acts-19-1-8',
    ref: { sr: 'Дела 19, 1–8', en: 'Acts 19:1–8' },
    text: {
      sr: 'А Павле, прошавши горње крајеве, дође у Ефес и нађе неке ученике. А Петар и Павле им рекоше: Јован је крстио крштењем покајања, говорећи народу да верују у Онога који за њим иде, то јест, у Христа Исуса. А када то чуше, крстише се у име Господа Исуса. И када Павле положи руке на њих, сиђе Дух Свети на њих.',
      en: 'And it came to pass, that Paul having passed through the upper country came to Ephesus, and found certain disciples. And Paul said, John baptized with the baptism of repentance, saying unto the people that they should believe on Him that should come after him, that is, on Jesus. And when they heard this, they were baptized into the name of the Lord Jesus. And when Paul had laid his hands upon them, the Holy Spirit came on them.',
    },
  },
  {
    id: 'jn-1-29-34',
    ref: { sr: 'Јн. 1, 29–34', en: 'John 1:29–34' },
    text: {
      sr: 'Сутрадан виде Јован Исуса где долази к њему, и рече: Гле, Јагње Божије које узима на се грехе света! Ово је Онај за кога ја рекох: За мном иде Човек који преда мном постаде, јер пре мене беше. И ја сам видео и засведочио да је Он Син Божији.',
      en: 'On the morrow John seeth Jesus coming unto him, and saith, Behold, the Lamb of God, that taketh away the sin of the world! This is He of Whom I said, After me cometh a Man Who is become before me: for He was before me. And I have seen, and have borne witness that this is the Son of God.',
    },
  },

  // ───────────────────────────── EOTHINA (11 SUNDAY MATINS GOSPELS) ─────────────────────────────
  {
    id: 'eothinon-1',
    ref: { sr: 'Мт. 28, 16–20 (Васкрсно 1.)', en: 'Matthew 28:16–20 (1st Matins Gospel)' },
    text: {
      sr: 'А једанаест ученика отидоше у Галилеју, на гору куда им је заповедио Исус. И приступивши Исус рече им: Даде ми се свака власт на небу и на земљи. Идите, дакле, и научите све народе крстећи их у име Оца и Сина и Светога Духа, учећи их да држе све што сам вам заповедио; и ево, Ја сам са вама у све дане до свршетка века. Амин.',
      en: 'The eleven disciples went into Galilee, unto the mountain where Jesus had appointed them. And Jesus came to them and spake unto them, saying, All authority hath been given unto Me in heaven and on earth. Go ye therefore, and make disciples of all the nations, baptizing them into the name of the Father and of the Son and of the Holy Spirit: teaching them to observe all things whatsoever I commanded you: and lo, I am with you always, even unto the end of the world. Amen.',
    },
  },
  {
    id: 'eothinon-2',
    ref: { sr: 'Мк. 16, 1–8 (Васкрсно 2.)', en: 'Mark 16:1–8 (2nd Matins Gospel)' },
    text: {
      sr: 'И пошто прође субота, Марија Магдалина и Марија Јаковљева и Саломија купише мирисе да дођу и да помажу Исуса. И ушавши у гроб видеше младића обучена у белу хаљину где седи с десне стране. А он им рече: Не плашите се! Исуса тражите Назарећанина, распетога. Устаде, није овде!',
      en: 'And when the Sabbath was past, Mary Magdalene, and Mary the mother of James, and Salome, bought spices, that they might come and anoint Him. And entering into the tomb, they saw a young man sitting on the right side, arrayed in a white robe. And he saith unto them, Be not amazed: ye seek Jesus, the Nazarene, Who hath been crucified: He is risen; He is not here!',
    },
  },
  {
    id: 'eothinon-3',
    ref: { sr: 'Мк. 16, 9–20 (Васкрсно 3.)', en: 'Mark 16:9–20 (3rd Matins Gospel)' },
    text: {
      sr: 'А Исус уставши рано у први дан недеље јави се најпре Марији Магдалини. И рече ученицима: Идите по свему свету и проповедајте Јеванђеље сваком створењу. А они изишавши проповедаху свуда, и Господ их потпомагаше и потврђиваше реч знацима који су се потом показивали. Амин.',
      en: 'Now when He was risen early on the first day of the week, He appeared first to Mary Magdalene. And He said to the disciples: Go ye into all the world, and preach the Gospel to the whole creation. And they went forth, and preached everywhere, the Lord working with them, and confirming the word by the signs that followed. Amen.',
    },
  },
  {
    id: 'eothinon-4',
    ref: { sr: 'Лк. 24, 1–12 (Васкрсно 4.)', en: 'Luke 24:1–12 (4th Matins Gospel)' },
    text: {
      sr: 'А у први дан недеље дођоше жене врло рано на гроб носећи мирисе што приправише. И гле, два човека стадоше пред њих у сјајним хаљинама и рекоше им: Шта тражите Живога међу мртвима? Није овде, него устаде! Опомените се како вам је говорио док је још био у Галилеји.',
      en: 'But on the first day of the week, at early dawn, the women came unto the tomb, bringing the spices which they had prepared. And behold, two men stood by them in dazzling apparel and said unto them, Why seek ye the Living among the dead? He is not here, but is risen: remember how He spake unto you when He was yet in Galilee.',
    },
  },
  {
    id: 'eothinon-5',
    ref: { sr: 'Лк. 24, 12–35 (Васкрсно 5.)', en: 'Luke 24:12–35 (5th Matins Gospel)' },
    text: {
      sr: 'И гле, двојица од њих иђаху у онај дан у село које се зваше Емаус. И сам Исус приближи се и иђаше с њима. И када седе с њима за трпезу, узе хлеб и благословивши преломи га и даде им. Тада им се отворише очи и познаше Га; и Он постаде невидљив за њих. И они рекоше један другоме: Не гораше ли срце наше у нама док нам говораше путем и док нам објашњаваше Писма?',
      en: 'And behold, two of them were going that very day to a village named Emmaus. And Jesus Himself drew near, and went with them. And when He had sat down with them to meat, He took the bread and blessed; and breaking it He gave to them. And their eyes were opened, and they knew Him; and He vanished out of their sight. And they said one to another, Was not our heart burning within us, while He spake to us in the way, while He opened to us the Scriptures?',
    },
  },
  {
    id: 'eothinon-6',
    ref: { sr: 'Лк. 24, 36–53 (Васкрсно 6.)', en: 'Luke 24:36–53 (6th Matins Gospel)' },
    text: {
      sr: 'Сам Исус стаде међу ученике и рече им: Мир вам! Погледајте руке Моје и ноге Моје: Ја сам главом! Тада им отвори ум да разумеју Писма. И рече им: Тако је писано, и тако је требало да Христос пострада и да устане из мртвих трећи дан, и да се проповеда покајање у име Његово и опроштење грехова по свим народима.',
      en: 'Jesus Himself stood in the midst of the disciples, and saith unto them, Peace be unto you! See My hands and My feet, that it is I Myself! Then opened He their mind, that they might understand the Scriptures; and He said unto them, Thus it is written, that the Christ should suffer, and rise again from the dead the third day; and that repentance and remission of sins should be preached in His name unto all the nations.',
    },
  },
  {
    id: 'eothinon-7',
    ref: { sr: 'Јн. 20, 1–10 (Васкрсно 7.)', en: 'John 20:1–10 (7th Matins Gospel)' },
    text: {
      sr: 'А у први дан недеље дође Марија Магдалина на гроб рано, још док беше мрак, и виде да је камен одваљен од гроба. Онда отрча и дође Симону Петру и другоме ученику кога љубљаше Исус. Изиђе, дакле, Петар и други ученик и пођоше на гроб. И видеше хаљине саме где леже, и убрус који беше на глави Његовој; и видеше и вероваше.',
      en: 'Now on the first day of the week cometh Mary Magdalene early, while it was yet dark, unto the tomb, and seeth the stone taken away from the tomb. She runneth therefore, and cometh to Simon Peter, and to the other disciple whom Jesus loved. Peter therefore went forth, and the other disciple, and they went toward the tomb. And they beheld the linen cloths lying, and the napkin that was upon His head; and they saw, and believed.',
    },
  },
  {
    id: 'eothinon-8',
    ref: { sr: 'Јн. 20, 11–18 (Васкрсно 8.)', en: 'John 20:11–18 (8th Matins Gospel)' },
    text: {
      sr: 'А Марија стајаше напољу код гроба и плакаше. Обазре се натраг и виде Исуса где стоји, и не знађаше да је Исус. Рече јој Исус: Марија! А она обазревши се рече Му: Равуни! што значи: Учитељу! Дође Марија Магдалина јављајући ученицима да је видела Господа и да јој је ово казао.',
      en: 'But Mary was standing without at the tomb weeping. She turned herself back, and beholdeth Jesus standing, and knew not that it was Jesus. Jesus saith unto her, Mary! She turneth herself, and saith unto Him in Hebrew, Rabboni! which is to say, Teacher! Mary Magdalene cometh and telleth the disciples, I have seen the Lord; and that He had said these things unto her.',
    },
  },
  {
    id: 'eothinon-9',
    ref: { sr: 'Јн. 20, 19–31 (Васкрсно 9.)', en: 'John 20:19–31 (9th Matins Gospel)' },
    text: {
      sr: 'И после осам дана опет беху унутра ученици Његови и Тома с њима. Дође Исус кад беху врата затворена, и стаде на средину и рече: Мир вам! По том рече Томи: Пружи прст свој амо и види руке Моје; и пружи руку своју и метни у ребра Моја, и не буди неверан него веран! И одговори Тома и рече Му: Господ мој и Бог мој! Рече му Исус: Пошто си ме видео, поверовао си; блажени који не видеше а вероваше.',
      en: 'And after eight days again His disciples were within, and Thomas with them. Jesus cometh, the doors being shut, and stood in the midst, and said, Peace be unto you! Then saith He to Thomas, Reach hither thy finger, and see My hands; and reach hither thy hand, and put it into My side: and be not faithless, but believing! Thomas answered and said unto Him, My Lord and my God! Jesus saith unto him, Because thou hast seen Me, thou hast believed: blessed are they that have not seen, and yet have believed.',
    },
  },
  {
    id: 'eothinon-10',
    ref: { sr: 'Јн. 21, 1–14 (Васкрсно 10.)', en: 'John 21:1–14 (10th Matins Gospel)' },
    text: {
      sr: 'После овога јави се Исус опет ученицима на мору Тиверијадском. Рече им Исус: Баците мрежу са десне стране лађе, и наћи ћете. Онда бацише, и већ не могаху извући је од мноштва рибе. Тада онај ученик кога љубљаше Исус рече Петру: То је Господ! Дође онда Исус, и узе хлеб и даде им, и рибу такође.',
      en: 'After these things Jesus manifested Himself again to the disciples at the sea of Tiberias. Jesus said unto them, Cast the net on the right side of the boat, and ye shall find. They cast therefore, and now they were not able to draw it for the multitude of fishes. That disciple therefore whom Jesus loved saith unto Peter, It is the Lord! Jesus cometh, and taketh the bread, and giveth them, and the fish likewise.',
    },
  },
  {
    id: 'eothinon-11',
    ref: { sr: 'Јн. 21, 15–25 (Васкрсно 11.)', en: 'John 21:15–25 (11th Matins Gospel)' },
    text: {
      sr: 'А када обедоваше, рече Исус Симону Петру: Симоне Јонин, љубиш ли ме више него ови? Рече Му: Да, Господе, Ти знаш да Те волим. Рече му Исус: Напасај јагањце Моје! И ово рекавши, рече му: Хајде за Мном!',
      en: 'So when they had broken their fast, Jesus saith to Simon Peter, Simon, son of John, lovest thou Me more than these? He saith unto Him, Yea, Lord; Thou knowest that I love Thee. He saith unto him, Feed My lambs! And when He had spoken this, He saith unto him, Follow Me!',
    },
  },

  // ───────────────────────────── VESPERS OLD TESTAMENT PAROEMIAE ─────────────────────────────
  {
    id: 'wis-3-1-9',
    ref: { sr: 'Прем. Сол. 3, 1–9', en: 'Wisdom of Solomon 3:1–9' },
    text: {
      sr: 'Душе су праведника у руци Божијој, и неће их се дотаћи мука. У очима безумника чини се да су умрли, и одлазак њихов сматра се за несрећу, а они су у миру. Јер ако су пред људима и били кажњавани, нада је њихова пуна бесмртности. Као злато у топионици испита их, и као свеплодну жртву прими их. Који се у Њега уздају разумеће истину, и верни ће у љубави остати код Њега, јер је благодат и милост изабранима Његовим.',
      en: 'The souls of the righteous are in the hand of God, and there shall no torment touch them. In the sight of the unwise they seemed to die: and their departure is taken for misery, but they are in peace. For though they be punished in the sight of men, yet is their hope full of immortality. As gold in the furnace hath He tried them, and received them as a burnt offering. They that put their trust in Him shall understand the truth: and such as be faithful in love shall abide with Him: for grace and mercy is to His saints.',
    },
  },
  {
    id: 'prov-10-31-11-12',
    ref: { sr: 'Прич. Сол. 10, 7; 3, 13–16', en: 'Proverbs 10:7; 3:13–16' },
    text: {
      sr: 'Спомен праведника је са похвалама, и благослов Господњи је на глави његовој. Блажен је човек који нађе мудрост, и смртник који стекне разум; јер је боље њоме трговати него трговати сребром, и добитак је на њој бољи од чистога злата. Дуг јој је живот у десници, а у левици богатство и слава; путеви су њени путеви мили и све стазе њене мирне.',
      en: 'The memory of the righteous is praised, and the blessing of the Lord is upon his head. Happy is the man that findeth wisdom, and the man that getteth understanding. For the gaining of it is better than the gaining of silver, and the profit thereof than fine gold. Length of days is in her right hand; in her left hand are riches and honor. Her ways are ways of pleasantness, and all her paths are peace.',
    },
  },
  {
    id: 'is-6-1-12',
    ref: { sr: 'Ис. 6, 1–6', en: 'Isaiah 6:1–6' },
    text: {
      sr: 'Видех Господа где седи на престолу високом и уздигнутом, и скут Му испуњаваше храм. Серафими стајаху изнад Њега, сваки их имађаше шест крила, и викаху један другоме говорећи: Свет, свет, свет је Господ Саваот; пуна је сва земља славе Његове!',
      en: 'I saw the Lord sitting upon a throne, high and lifted up; and His train filled the temple. Above Him stood the Seraphim: each one had six wings; and one cried unto another, and said, Holy, holy, holy, is the Lord of hosts: the whole earth is full of His glory!',
    },
  },
];

export const PASSAGE_BY_ID: Record<string, Passage> = Object.fromEntries(PASSAGES.map((p) => [p.id, p]));

export const COMMON_READINGS_BY_CATEGORY: Record<SaintCategory, ReadingRefs> = {
  lord: { matins: 'eothinon-1', apostle: 'phil-2-5-11', gospel: 'jn-1-1-17', vespers: ['is-6-1-12'] },
  theotokos: { matins: 'lk-1-39-56', apostle: 'phil-2-5-11', gospel: 'lk-10-38-42', vespers: ['prov-10-31-11-12'] },
  baptist: { matins: 'mk-1-9-11', apostle: 'acts-19-1-8', gospel: 'jn-1-29-34', vespers: ['is-12-3-6'] },
  apostle: { matins: 'jn-21-15-25', apostle: '1cor-4-9-16', gospel: 'mt-9-36-10-8', vespers: ['prov-10-31-11-12'] },
  hierarch: { matins: 'jn-10-1-9', apostle: 'heb-13-17-21', gospel: 'jn-10-9-16', vespers: ['prov-10-31-11-12'] },
  martyr: { matins: 'lk-21-12-19', apostle: '2tim-2-1-10', gospel: 'lk-21-12-19', vespers: ['wis-3-1-9'] },
  greatmartyr: { matins: 'mt-10-16-22', apostle: '2tim-2-1-10', gospel: 'lk-21-12-19', vespers: ['wis-3-1-9'] },
  venerable: { matins: 'mt-11-27-30', apostle: 'gal-5-22-6-2', gospel: 'mt-11-27-30', vespers: ['wis-3-1-9'] },
  angels: { matins: 'mt-13-24-30', apostle: 'heb-2-2-10', gospel: 'lk-10-16-21', vespers: ['is-6-1-12'] },
  prophet: { matins: 'mt-23-29-39', apostle: 'jas-5-10-20', gospel: 'mt-23-29-39', vespers: ['is-6-1-12'] },
  women: { matins: 'mk-5-24-34', apostle: 'gal-3-23-4-5', gospel: 'mk-5-24-34', vespers: ['wis-3-1-9'] },
  unmercenary: { matins: 'mt-10-1-8', apostle: '1cor-12-27-13-8', gospel: 'mt-10-1-8', vespers: ['wis-3-1-9'] },
  equal: { matins: 'jn-10-1-9', apostle: 'acts-26-1-5-12-20', gospel: 'jn-10-1-9', vespers: ['prov-10-31-11-12'] },
  righteous: { matins: 'lk-8-16-21', apostle: 'gal-3-23-4-5', gospel: 'lk-8-16-21', vespers: ['wis-3-1-9'] },
};

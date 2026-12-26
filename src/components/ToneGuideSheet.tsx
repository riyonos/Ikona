/**
 * Interactive "Tone Guide" Modal Bottom Sheet (`ToneGuideSheet`)
 *
 * Explains:
 * 1. What the currently active/selected liturgical Tone (Glas) is:
 *    - Spiritual character, ethos & mood
 *    - Theological theme (Resurrection, victory over Hades, divine peace, repentance)
 *    - Key Sunday Resurrectional Troparion (Васкршњи тропар)
 * 2. What "Tone" (Glas) and the Octoechos (Осмогласник) are in general in Orthodox tradition:
 *    - The 8-tone system codified by Saint John of Damascus
 *    - The 8-week repeating liturgical cycle from Thomas Sunday to Great Lent
 *    - How Saturday Great Vespers initiates the tone of the upcoming week
 * 3. Quick Tone Switcher (Tone 1..8 & Bright Week) to explore all modes interactively.
 */
import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import type { Bi } from '../data/types';
import { FONTS } from '../theme/theme';
import { BottomSheet } from './BottomSheet';

interface ToneData {
  number: number;
  name: Bi;
  byzantineMode: Bi;
  character: Bi;
  theme: Bi;
  troparion: Bi;
  troparionRef: Bi;
}

export const TONE_DETAILS: Record<number, ToneData> = {
  1: {
    number: 1,
    name: { sr: 'Први глас', en: 'First Tone' },
    byzantineMode: { sr: 'Доријски (Први)', en: 'Dorian (Mode 1)' },
    character: {
      sr: 'Властелински, свечан, величанствен и пун васкршњег тријумфа. Као први међу гласовима, поставља камен темељац читавог недељног богослужбеног круга.',
      en: 'Majestic, solemn, celebratory, and triumphant. As the primary mode, it lays the cornerstone for the entire liturgical week.',
    },
    theme: {
      sr: 'Васкрсење Христово из мртвих, рушење паклених врата и ослобођење праотаца из тамнице Ада. Почиње Томином недељом после Пасхе.',
      en: 'The Resurrection of Christ, the shattering of the gates of Hades, and the liberation of the righteous. It begins on Thomas Sunday after Pascha.',
    },
    troparion: {
      sr: 'Камену запечаћену од Јудеја, и војницима који чуваху пречисто Тело Твоје, васкрсао си у трећи дан, Спаситељу, дарујући свету живот. Зато Ти небеске силе клицаху, Даваоче живота: Слава васкрсењу Твоме, Христе, слава Царству Твоме, слава домостроју Твоме, Једини Човекољубче!',
      en: 'Though the stone was sealed by the Jews and soldiers guarded Thy most pure Body, Thou didst arise on the third day, O Savior, granting life unto the world. Wherefore the heavenly powers cried out unto Thee, O Giver of life: Glory to Thy resurrection, O Christ! Glory to Thy kingdom! Glory to Thy dispensation, O only Lover of mankind!',
    },
    troparionRef: { sr: 'Васкршњи тропар 1. гласа', en: 'Sunday Resurrectional Troparion (Tone 1)' },
  },
  2: {
    number: 2,
    name: { sr: 'Други глас', en: 'Second Tone' },
    byzantineMode: { sr: 'Лидијски (Други)', en: 'Lydian (Mode 2)' },
    character: {
      sr: 'Кротак, умилан, молебан, тих и пун наде. Његов дубоки молитвени тон побуђује душу на скрушено славословље и уздање у Божије милосрђе.',
      en: 'Gentle, tender, supplicatory, and deeply peaceful. Its sweet melodic character inspires humble trust in God’s unfailing mercy.',
    },
    theme: {
      sr: 'Христово добровољно понижење, силазак у Ад као Бесмртни Живот и јављање женама мироносицама са речима: „Радујте се!"',
      en: 'The voluntary self-emptying of Christ, His descent into Hades as Life Immortal, and His greeting to the Myrrh-bearing women: "Rejoice!"',
    },
    troparion: {
      sr: 'Када си сишао к смрти, Животе Бесмртни, тада си Ад умртвио блистањем Божанства; а када си и умрле из дубина земаљских васкрсао, све силе небеске клицаху: Животодавче, Христе Боже наш, слава Теби!',
      en: 'When Thou didst descend unto death, O Life Immortal, then didst Thou slay Hades with the lightning of Thy divinity. And when Thou didst raise the dead from the depths of the earth, all the heavenly hosts cried aloud: O Giver of life, Christ our God, glory to Thee!',
    },
    troparionRef: { sr: 'Васкршњи тропар 2. гласа', en: 'Sunday Resurrectional Troparion (Tone 2)' },
  },
  3: {
    number: 3,
    name: { sr: 'Трећи глас', en: 'Third Tone' },
    byzantineMode: { sr: 'Фригијски (Трећи)', en: 'Phrygian (Mode 3)' },
    character: {
      sr: 'Храбар, полетан, снажан, мужеван и радостан. Одликује се ритмичном енергијом која позива сву творевину на неустрашиву песму победе.',
      en: 'Bold, vibrant, courageous, and joyful. Marked by rhythmic energy that calls the whole creation to fearless praise.',
    },
    theme: {
      sr: 'Победоносна сила Спаситељеве мишице којом је смрћу смрт сатро и постао прворођени из мртвих, избавивши род људски из трулежности.',
      en: 'The victorious might of Christ who by death trampled death, becoming the firstborn of the dead and redeeming mankind from corruption.',
    },
    troparion: {
      sr: 'Нека се веселе небеса, нека се радују земаљски, јер Господ учини победу мишицом Својом: смрћу сатре смрт, прворођени из мртвих постаде, из утробе Ада избави нас, и даде свету велику милост.',
      en: 'Let the heavens rejoice, let the earth be glad; for the Lord hath done mightily with His arm. He hath trampled down death by death, and become the first-born from the dead; from the belly of Hades hath He delivered us, and granted the world great mercy.',
    },
    troparionRef: { sr: 'Васкршњи тропар 3. гласа', en: 'Sunday Resurrectional Troparion (Tone 3)' },
  },
  4: {
    number: 4,
    name: { sr: 'Четврти глас', en: 'Fourth Tone' },
    byzantineMode: { sr: 'Плагални фригијски (Четврти)', en: 'Plagal of Phrygian (Mode 4)' },
    character: {
      sr: 'Светао, сверадостан, милозвучан и прозрачан. Посебно је омиљен у православној химнографији; многи тропари великих празника написани су управо у овом гласу.',
      en: 'Luminous, serene, universally joyful, and harmonious. Revered in hymnography; many Great Feast and Saint troparia are composed in Tone 4.',
    },
    theme: {
      sr: 'Светла проповед анђела о празном гробу. Претварање женске прародитељске клетве у благослов и апостолска проповед о васкрсењу.',
      en: 'The bright angelic proclamation of the empty tomb. The ancestral sorrow of Eve transformed into blessing through the Resurrection.',
    },
    troparion: {
      sr: 'Светлу проповед васкрсења сазнавши од анђела, Господње ученице одбацише прародитељску пресуду, и апостолима похвално говораху: Сатрвена је смрт, васкрсе Христос Бог, дарујући свету велику милост.',
      en: 'Having learned the joyful proclamation of the Resurrection from the angel, the women disciples cast away the ancestral curse, and proudly announced to the apostles: Death is overthrown! Christ God is risen, granting the world great mercy.',
    },
    troparionRef: { sr: 'Васкршњи тропар 4. гласа', en: 'Sunday Resurrectional Troparion (Tone 4)' },
  },
  5: {
    number: 5,
    name: { sr: 'Пети глас', en: 'Fifth Tone' },
    byzantineMode: { sr: 'Први плагални (Пети)', en: 'Plagal of First (Mode 5)' },
    character: {
      sr: 'Дубок, молитвен, умилитељан и покајнички обасјан надом. Спаја тајанственост Крста са силом бесмртног живота.',
      en: 'Deeply prayerful, contemplative, and penitential yet illuminated with resurrectional hope.',
    },
    theme: {
      sr: 'Сабеспочетна Реч Оцу и Духу, Његово добровољно прикивање на Крст и отимање људског рода из чељусти мрачнога Ада.',
      en: 'The Word co-eternal with the Father and Spirit, His voluntary ascent upon the Cross in the flesh, and the redemption of the dead.',
    },
    troparion: {
      sr: 'Сабеспочетну Реч Оцу и Духу, рођену од Дјеве за наше спасење, опевајмо верни и поклонимо се; јер је благоизволео да се телом попне на Крст и смрт претрпи, и да васкрсне умрле славним васкрсењем Својим.',
      en: 'Let us the faithful praise and worship the Word, co-eternal with the Father and the Spirit, born of the Virgin for our salvation; for He was pleased to ascend the Cross in the flesh, to endure death, and to raise the dead by His glorious resurrection.',
    },
    troparionRef: { sr: 'Васкршњи тропар 5. гласа', en: 'Sunday Resurrectional Troparion (Tone 5)' },
  },
  6: {
    number: 6,
    name: { sr: 'Шести глас', en: 'Sixth Tone' },
    byzantineMode: { sr: 'Други плагални (Шести)', en: 'Plagal of Second (Mode 6)' },
    character: {
      sr: 'Скрушен, вапајан, дирљив и драматичан. Подсећа на богослужења Великог петка која се у зору претварају у непобедиву васкршњу светлост.',
      en: 'Penitential, poignant, heart-touching, and dramatic. Recalls Great Friday turning into the quiet glory of Holy Saturday.',
    },
    theme: {
      sr: 'Стражарење анђелских сила крај Христовог гроба, успаваност војника и сусрет васкрслог Господа са Пречистом Дјевом и вернима.',
      en: 'The angelic hosts witnessing the tomb, the petrified guards, and the Lord conquering Hades without taint of corruption.',
    },
    troparion: {
      sr: 'Ангелске силе беху на гробу Твоме, а чувари се обазреше као мртви, и Марија стајаше крај гроба тражећи пречисто Тело Твоје. Запленио си Ад не окусивши од њега муке; срео си Дјеву, дарујући живот. Васкрсли из мртвих, Господе, слава Теби!',
      en: 'The angelic powers were before Thy tomb, and the guards were as dead men; Mary stood in the sepulcher seeking Thy purest Body. Thou didst despoil Hades without being tempted by it; Thou didst meet the Virgin, granting life. O Lord, who didst rise from the dead, glory to Thee!',
    },
    troparionRef: { sr: 'Васкршњи тропар 6. гласа', en: 'Sunday Resurrectional Troparion (Tone 6)' },
  },
  7: {
    number: 7,
    name: { sr: 'Седми глас', en: 'Seventh Tone' },
    byzantineMode: { sr: 'Варис – Тешки глас (Седми)', en: 'Barys / Grave (Mode 7)' },
    character: {
      sr: 'Тежак, узвишен, величанствено строг и свештен. Због своје архаичне дубине и достојанства назива се и „Тешки глас" (грч. Варис).',
      en: 'Grave, austere, stately, noble, and deeply dignified. Anciently referred to as the "Grave Mode" (Barys).',
    },
    theme: {
      sr: 'Срушена сила смрти, отварање раја покајаном разбојнику и прослављање Даваоца вечног живота.',
      en: 'The annihilation of death through the Cross, the thief entering Paradise, and the apostles sent forth to proclaim life.',
    },
    troparion: {
      sr: 'Разрушио си Крстом Твојим смрт, отворио си разбојнику рај, мироносицама си плач претворио у радост, и апостолима Твојим заповедио да проповедају да си васкрсао, Христе Боже, дарујући свету велику милост.',
      en: 'Thou hast destroyed death by Thy Cross; Thou hast opened Paradise to the thief; Thou hast turned the sorrow of the Myrrh-bearers into joy, and hast commanded Thine apostles to preach that Thou art risen, O Christ God, granting the world great mercy.',
    },
    troparionRef: { sr: 'Васкршњи тропар 7. гласа', en: 'Sunday Resurrectional Troparion (Tone 7)' },
  },
  8: {
    number: 8,
    name: { sr: 'Осми глас', en: 'Eighth Tone' },
    byzantineMode: { sr: 'Четврти плагални (Осми)', en: 'Plagal of Fourth (Mode 8)' },
    character: {
      sr: 'Свеобухватан, саборни, тријумфални, преиспуњен миром и благодаћу. Симболизује Вечни осми дан будућега века.',
      en: 'All-encompassing, universal, triumphant, serene, and peaceful. Symbolizes the Eternal Eighth Day of the Kingdom.',
    },
    theme: {
      sr: 'Тродневно погребење Милосрдног Господа којим нас је избавио од страсти и постао вечно Васкрсење и Живот рода људског.',
      en: 'The three-day burial of the Compassionate Lord by which He delivered us from passions and established our Resurrection.',
    },
    troparion: {
      sr: 'С висине си сишао, Милосрдни, примио си тродневно погребење да нас ослободиш од страдања. Животе и Васкрсење наше, Господе, слава Теби!',
      en: 'From on high didst Thou descend, O Compassionate One; Thou didst endure three days in the tomb, that Thou mightest free us from our passions. Our Life and Resurrection, O Lord, glory to Thee!',
    },
    troparionRef: { sr: 'Васкршњи тропар 8. гласа', en: 'Sunday Resurrectional Troparion (Tone 8)' },
  },
};

export const ToneGuideSheet: React.FC = () => {
  const { theme, t, toneSheetOpen, closeToneSheet, activeTone } = useApp();
  const [prevToneSheetOpen, setPrevToneSheetOpen] = useState<boolean>(toneSheetOpen);
  const [prevActiveTone, setPrevActiveTone] = useState<number | null>(activeTone);
  const [selectedToneNum, setSelectedToneNum] = useState<number>(activeTone ?? 1);

  // Synchronously update selected tone whenever sheet opens or activeTone changes
  if (toneSheetOpen && !prevToneSheetOpen) {
    setPrevToneSheetOpen(true);
    setPrevActiveTone(activeTone);
    setSelectedToneNum(activeTone ?? 1);
  } else if (!toneSheetOpen && prevToneSheetOpen) {
    setPrevToneSheetOpen(false);
  } else if (prevActiveTone !== activeTone) {
    setPrevActiveTone(activeTone);
    setSelectedToneNum(activeTone ?? 1);
  }

  const displayedToneNum = selectedToneNum;
  const currentToneData = TONE_DETAILS[displayedToneNum] ?? TONE_DETAILS[1];
  const isBrightWeek = activeTone === null;

  if (!toneSheetOpen) return null;

  return (
    <BottomSheet visible={toneSheetOpen} onClose={closeToneSheet}>
      {/* Header Row (no top-right X; grab bar + bottom Close Guide pill) */}
      <View style={styles.headerRow}>
        <View style={styles.headerTitleWrap}>
          <View style={[styles.tonePillBadge, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
            <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
              <Path d="M9 18V5l12-2v13" stroke={theme.gold} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
              <Circle cx="6" cy="18" r="3" stroke={theme.gold} strokeWidth={1.8} />
              <Circle cx="18" cy="16" r="3" stroke={theme.gold} strokeWidth={1.8} />
            </Svg>
            <Text numberOfLines={1} style={[styles.tonePillBadgeText, { color: theme.gold }]}>
              {isBrightWeek
                ? t({ sr: 'СВЕТЛА СЕДМИЦА', en: 'BRIGHT WEEK' })
                : `${t({ sr: 'ГЛАС', en: 'TONE' })} ${displayedToneNum}.`}
            </Text>
          </View>
          <Text style={[styles.sheetHeadline, { color: theme.textPrimary }]}>
            {isBrightWeek
              ? t({ sr: 'Светла седмица (Сви гласови)', en: 'Bright Week (All Modes)' })
              : t(currentToneData.name)}
          </Text>
        </View>
      </View>

      {/* Quick Tone Selector Switcher */}
      <View style={styles.selectorBar}>
        <View style={styles.tonesRow}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
            const isActive = displayedToneNum === num;
            return (
              <Pressable
                key={num}
                onPress={() => setSelectedToneNum(num)}
                style={[
                  styles.toneSelectorChip,
                  {
                    backgroundColor: isActive ? theme.gold : theme.surfaceElevated,
                    borderColor: isActive ? theme.gold : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.toneSelectorChipText,
                    { color: isActive ? '#121214' : theme.textPrimary },
                  ]}
                >
                  {num}.
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Tone Character Card (compact — fits without scrolling) */}
      <View style={[styles.sectionBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
        <Text style={[styles.sectionEyebrow, { color: theme.gold }]}>
          {t({ sr: 'КАРАКТЕР И ТЕМА ГЛАСА', en: 'CHARACTER & THEME' })}
        </Text>
        <Text style={[styles.modeSubtitle, { color: theme.slate }]}>
          {t(currentToneData.byzantineMode)}
        </Text>
        <Text style={[styles.bodyText, { color: theme.textPrimary }]}>
          {t(currentToneData.character)}
        </Text>
      </View>

      {/* Resurrectional Troparion */}
      <View style={[styles.sectionBox, { backgroundColor: theme.bg, borderColor: theme.goldBorder }]}>
        <Text style={[styles.sectionEyebrow, { color: theme.gold }]}>
          {t(currentToneData.troparionRef).toUpperCase()}
        </Text>
        <Text style={[styles.troparionText, { color: theme.textPrimary }]}>
          {t(currentToneData.troparion)}
        </Text>
      </View>

      {/* Brief Octoechos note */}
      <View style={[styles.sectionBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
        <Text style={[styles.sectionEyebrow, { color: theme.slate }]}>
          {t({ sr: 'ОСМОГЛАСНИК', en: 'THE OCTOECHOS' })}
        </Text>
        <Text style={[styles.bodyText, { color: theme.textSecondary }]}>
          {t({
            sr: 'Систем од 8 гласова почиње на Томину недељу и мења се сваке суботе увече на Великој вечерњи до Великог поста.',
            en: 'The 8-tone cycle begins on Thomas Sunday and advances each Saturday evening at Great Vespers until Great Lent.',
          })}
        </Text>
      </View>

      <Pressable
        onPress={closeToneSheet}
        style={[styles.closeButton, { backgroundColor: theme.gold }]}
      >
        <Text numberOfLines={1} style={styles.closeButtonText}>
          {t({ sr: 'Затвори водич', en: 'Close Guide' })}
        </Text>
      </Pressable>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeButton: {
    height: 46,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontFamily: FONTS.sansBold,
    fontSize: 14,
    color: '#121214',
    includeFontPadding: false,
  },
  headerTitleWrap: {
    gap: 12,
    flex: 1,
    paddingTop: 2,
  },
  tonePillBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    gap: 5,
    marginBottom: 4,
  },
  tonePillBadgeText: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    letterSpacing: 0.8,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  sheetHeadline: {
    fontFamily: FONTS.sansBold,
    fontSize: 19,
    lineHeight: 24,
    includeFontPadding: false,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectorBar: {
    paddingHorizontal: 18,
    gap: 7,
    marginTop: 2,
    marginBottom: 4,
  },
  selectorLabel: {
    fontFamily: FONTS.sansMedium,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  tonesRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    gap: 6,
    paddingVertical: 2,
  },
  toneSelectorChip: {
    flex: 1,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 0,
  },
  toneSelectorChipText: {
    fontFamily: FONTS.sansBold,
    fontSize: 12.5,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  bodyScroll: {
    paddingHorizontal: 18,
    gap: 12,
  },
  sectionBox: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 6,
    marginBottom: 10,
  },
  sectionEyebrow: {
    fontFamily: FONTS.sansBold,
    fontSize: 10.5,
    letterSpacing: 0.8,
    includeFontPadding: false,
  },
  modeSubtitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  bodyText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    includeFontPadding: false,
  },
  troparionText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13.5,
    lineHeight: 21,
    fontStyle: 'italic',
    includeFontPadding: false,
  },
  generalGuideBox: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
    marginBottom: 24,
  },
  generalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  generalHeaderTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 15,
    includeFontPadding: false,
  },
  generalParagraph: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    includeFontPadding: false,
  },
});

/**
 * Saint Detail Sub-Page Modal (`SaintDetailModal`)
 *
 * Dedicated sub-page displaying a highlighted saint commemoration:
 * - Portrait icon with authentic Byzantine styling
 * - Feast rank, category, and Slava badges
 * - Full saint title & name in active script
 * - Gregorian and Julian calendar commemoration dates
 * - Day's fasting rule badge
 * - Complete Life of the Saint (Житије светитеља)
 * - Troparion & Kontakion with Tone indicator
 * - Hymn of Praise & Reflection (when available)
 * - Liturgical Scripture Readings
 * - Direct shortcut to open the full liturgical day view
 */
import React, { useEffect, useMemo } from 'react';
import {
  BackHandler,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import { COMMON_READINGS_BY_CATEGORY, PASSAGE_BY_ID } from '../data/passages';
import type { Bi, SaintCategory } from '../data/types';
import { jdnToGregorian, jdnToJulian } from '../engine/dates';
import { getDayInfo } from '../engine/liturgicalDay';
import { formatYMD } from '../i18n/strings';
import { SaintIconFrame } from '../services/IconographyService';
import { FONTS } from '../theme/theme';
import { FastingBadge } from './FastingIcons';
import { SlavaKolacIcon } from './SlavaKolacIcon';

const CATEGORY_LABELS: Record<SaintCategory, Bi> = {
  lord: { sr: 'ГОСПОДЊИ ПРАЗНИК', en: 'FEAST OF THE LORD' },
  theotokos: { sr: 'БОГОРОДИЧИН ПРАЗНИК', en: 'FEAST OF THE THEOTOKOS' },
  baptist: { sr: 'ПРЕТЕЧА И КРСТИТЕЉ', en: 'FORERUNNER & BAPTIST' },
  apostle: { sr: 'СВЕТИ АПОСТОЛ', en: 'HOLY APOSTLE' },
  hierarch: { sr: 'СВЕТИТЕЉ – ЈЕРАРХ', en: 'HOLY HIERARCH' },
  martyr: { sr: 'СВЕТИ МУЧЕНИК', en: 'HOLY MARTYR' },
  greatmartyr: { sr: 'ВЕЛИКОМУЧЕНИК', en: 'GREAT MARTYR' },
  venerable: { sr: 'ПРЕПОДОБНИ', en: 'VENERABLE FATHER' },
  angels: { sr: 'БЕСТЕЛЕСНЕ СИЛЕ', en: 'BODILESS HOSTS' },
  prophet: { sr: 'СВЕТИ ПРОРОК', en: 'HOLY PROPHET' },
  women: { sr: 'СВЕТА ЖЕНА', en: 'HOLY WOMAN' },
  unmercenary: { sr: 'БЕСРЕБРЕНИК', en: 'HOLY UNMERCENARY' },
  equal: { sr: 'РАВНОАПОСТОЛНИ', en: 'EQUAL-TO-THE-APOSTLES' },
  righteous: { sr: 'ПРАВЕДНИ', en: 'RIGHTEOUS' },
};

const COMMON_TROP_PREFIXES = [
  'Thy holy martyr, O Lord',
  'Thy great-martyr, O Lord',
  'In truth you were revealed to your flock',
  'By a flood of tears you made the desert fertile',
  'O Holy Apostle, intercede with the merciful God',
  'As we celebrate the memory of Thy prophet',
  'The image of God was truly preserved in you',
  'Your lamb, O Jesus, cries out to You',
  'Holy Unmercenaries and Wonderworkers, visit our infirmities',
  'The righteous one shall flourish like a palm tree',
  'As one equal in honor to the apostles and teacher',
  'Commanders of the Heavenly Hosts, we who are unworthy',
  'The memory of the righteous is celebrated with hymns',
  'Rejoice, O Virgin Theotokos, Mary full of grace',
  'O Lord, save Thy people and bless Thine inheritance',
];

function isCommonHymn(enText?: string): boolean {
  if (!enText) return false;
  return COMMON_TROP_PREFIXES.some((p) => enText.startsWith(p));
}

export interface SaintDetailModalProps {
  bottomOffset?: number;
}

export const SaintDetailModal: React.FC<SaintDetailModalProps> = ({ bottomOffset = 0 }) => {
  const {
    theme,
    script,
    t,
    selectedSaintDetail,
    closeSaintDetail,
    openDayDetail,
    openFastingSheet,
  } = useApp();
  const insets = useSafeAreaInsets();

  const saint = selectedSaintDetail?.saint ?? null;
  const jdn = selectedSaintDetail?.jdn ?? null;

  const dayInfo = useMemo(() => (jdn !== null ? getDayInfo(jdn) : null), [jdn]);

  const gregDate = useMemo(() => (jdn !== null ? jdnToGregorian(jdn) : null), [jdn]);
  const julianDate = useMemo(() => (jdn !== null ? jdnToJulian(jdn) : null), [jdn]);

  const catLabel = saint ? (CATEGORY_LABELS[saint.category] ?? { sr: 'СВЕТИТЕЉ', en: 'SAINT' }) : { sr: 'СВЕТИТЕЉ', en: 'SAINT' };
  const readings = saint ? (saint.readings ?? COMMON_READINGS_BY_CATEGORY[saint.category]) : null;

  const handleOpenFullDay = () => {
    if (jdn !== null) {
      closeSaintDetail();
      openDayDetail(jdn);
    }
  };

  useEffect(() => {
    if (!saint || jdn === null) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      closeSaintDetail();
      return true;
    });
    return () => sub.remove();
  }, [saint, jdn, closeSaintDetail]);

  if (!saint || jdn === null) return null;

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg, paddingTop: insets.top, bottom: bottomOffset }]}>
          {/* Navigation Bar */}
          <View style={[styles.navBar, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
            <View pointerEvents="none" style={styles.navTitleWrap}>
              <Text style={[styles.navTitle, { color: theme.textPrimary }]} numberOfLines={1}>
                {t({ sr: 'Спомен светитеља', en: 'Commemoration' })}
              </Text>
            </View>

            <Pressable
              onPress={closeSaintDetail}
              style={({ pressed }) => [
                styles.backBtn,
                {
                  backgroundColor: theme.bg,
                  borderColor: theme.border,
                  opacity: pressed ? 0.65 : 1,
                },
              ]}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Back"
            >
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M15 6L9 12L15 18"
                  stroke={theme.textPrimary}
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text style={[styles.backBtnText, { color: theme.textPrimary }]}>
                {t({ sr: 'Назад', en: 'Back' })}
              </Text>
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            {/* Saint Hero Card */}
            <View style={[styles.heroCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={styles.iconContainer}>
                <SaintIconFrame saint={saint} size={112} />
              </View>

              {/* Badges Row */}
              <View style={styles.badgesRow}>
                {saint.slava && (
                  <View style={[styles.slavaBadge, { backgroundColor: 'rgba(212, 175, 55, 0.15)', borderColor: theme.gold }]}>
                    <SlavaKolacIcon size={13} color={theme.gold} />
                    <Text style={[styles.slavaBadgeText, { color: theme.gold }]}>
                      {t({ sr: 'КРСНА СЛАВА', en: 'KRSNA SLAVA' })}
                    </Text>
                  </View>
                )}

                {saint.rank === 'great' && (
                  <View style={[styles.rankBadge, { backgroundColor: 'rgba(212, 175, 55, 0.16)', borderColor: theme.gold }]}>
                    <View style={[styles.badgeDot, { backgroundColor: theme.gold }]} />
                    <Text style={[styles.rankBadgeText, { color: theme.gold }]}>
                      {t({ sr: 'ВЕЛИКИ ПРАЗНИК', en: 'GREAT FEAST' })}
                    </Text>
                  </View>
                )}

                {saint.rank === 'red' && (
                  <View style={[styles.rankBadge, { backgroundColor: 'rgba(200, 16, 46, 0.14)', borderColor: theme.crimson }]}>
                    <View style={[styles.badgeDot, { backgroundColor: theme.crimson }]} />
                    <Text style={[styles.rankBadgeText, { color: theme.crimson }]}>
                      {t({ sr: 'ЦРВЕНО СЛОВО', en: 'RED LETTER' })}
                    </Text>
                  </View>
                )}

                <View style={[styles.categoryBadge, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                  <Text style={[styles.categoryBadgeText, { color: theme.textSecondary }]}>
                    {t(catLabel)}
                  </Text>
                </View>
              </View>

              {/* Full Saint Name */}
              <Text style={[styles.saintName, { color: theme.textPrimary }]}>
                {t(saint.name)}
              </Text>

              {/* Dates Strip */}
              {gregDate && julianDate && (
                <View style={[styles.datesStrip, { borderTopColor: theme.border }]}>
                  <Text style={[styles.gregorianText, { color: theme.textPrimary }]}>
                    {formatYMD(gregDate, script)}
                  </Text>
                  <Text style={[styles.julianText, { color: theme.textSecondary }]}>
                    ({formatYMD(julianDate, script)} {t({ sr: 'с.к.', en: 'O.S.' })})
                  </Text>
                </View>
              )}

              {/* Fasting Pill if available */}
              {dayInfo && (
                <View style={styles.fastingRow}>
                  <FastingBadge
                    type={dayInfo.fast.type}
                    compact
                    onPress={() => openFastingSheet({ jdn: dayInfo.jdn, fast: dayInfo.fast })}
                  />
                </View>
              )}
            </View>

            {/* Life of the Saint (Житије) */}
            {saint.life && (
              <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.cardAccentBar, { backgroundColor: theme.gold }]} />
                  <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
                    {t({ sr: 'Житије светитеља', en: 'Life of the Saint' })}
                  </Text>
                </View>
                <Text style={[styles.bodyText, { color: theme.textPrimary }]}>
                  {t(saint.life)}
                </Text>
              </View>
            )}

            {/* Troparion & Kontakion */}
            {(saint.troparion || saint.kontakion) && (
              <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.cardAccentBar, { backgroundColor: theme.gold }]} />
                  <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
                    {t({ sr: 'Тропар и кондак', en: 'Troparion & Kontakion' })}
                  </Text>
                  {isCommonHymn(saint.troparion?.en) && (
                    <View style={[styles.commonTag, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                      <Text style={[styles.commonTagText, { color: theme.textMuted }]}>
                        {t({ sr: 'Општи', en: 'Common' })}
                      </Text>
                    </View>
                  )}
                  {saint.tone && (
                    <View style={[styles.toneTag, { backgroundColor: 'rgba(212, 175, 55, 0.12)', borderColor: theme.gold }]}>
                      <Text style={[styles.toneTagText, { color: theme.gold }]}>
                        {t({ sr: `Глас ${saint.tone}.`, en: `Tone ${saint.tone}.` })}
                      </Text>
                    </View>
                  )}
                </View>

                {saint.troparion && (
                  <View style={styles.hymnBlock}>
                    <Text style={[styles.hymnLabel, { color: theme.gold }]}>
                      {t({ sr: 'Тропар', en: 'Troparion' })}
                    </Text>
                    <Text style={[styles.hymnText, { color: theme.textPrimary }]}>
                      {t(saint.troparion)}
                    </Text>
                  </View>
                )}

                {saint.kontakion && (
                  <View style={[styles.hymnBlock, { borderTopWidth: 1, borderTopColor: theme.border, paddingTop: 12 }]}>
                    <Text style={[styles.hymnLabel, { color: theme.gold }]}>
                      {t({ sr: 'Кондак', en: 'Kontakion' })}
                    </Text>
                    <Text style={[styles.hymnText, { color: theme.textPrimary }]}>
                      {t(saint.kontakion)}
                    </Text>
                  </View>
                )}
              </View>
            )}

            {/* Hymn of Praise (Песма похвална) */}
            {saint.hymn && (
              <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.cardAccentBar, { backgroundColor: theme.gold }]} />
                  <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
                    {t({ sr: 'Песма похвална', en: 'Hymn of Praise' })}
                  </Text>
                </View>
                <Text style={[styles.poetryText, { color: theme.textPrimary }]}>
                  {t(saint.hymn)}
                </Text>
              </View>
            )}

            {/* Reflection (Расуђивање) */}
            {saint.reflection && (
              <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.cardAccentBar, { backgroundColor: theme.gold }]} />
                  <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
                    {t({ sr: 'Расуђивање', en: 'Reflection' })}
                  </Text>
                </View>
                <Text style={[styles.bodyText, { color: theme.textPrimary }]}>
                  {t(saint.reflection)}
                </Text>
              </View>
            )}

            {/* Liturgical Readings */}
            {readings && (readings.apostle || readings.gospel || readings.matins) && (
              <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.cardAccentBar, { backgroundColor: theme.gold }]} />
                  <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
                    {t({ sr: 'Богослужбена читања', en: 'Liturgical Readings' })}
                  </Text>
                </View>

                {readings.apostle && PASSAGE_BY_ID[readings.apostle] && (
                  <View style={styles.readingRow}>
                    <Text style={[styles.readingRef, { color: theme.gold }]}>
                      {t({ sr: 'Апостол: ', en: 'Epistle: ' })}
                      <Text style={{ color: theme.textPrimary }}>
                        {t(PASSAGE_BY_ID[readings.apostle].ref)}
                      </Text>
                    </Text>
                  </View>
                )}

                {readings.gospel && PASSAGE_BY_ID[readings.gospel] && (
                  <View style={styles.readingRow}>
                    <Text style={[styles.readingRef, { color: theme.gold }]}>
                      {t({ sr: 'Јеванђеље: ', en: 'Gospel: ' })}
                      <Text style={{ color: theme.textPrimary }}>
                        {t(PASSAGE_BY_ID[readings.gospel].ref)}
                      </Text>
                    </Text>
                  </View>
                )}
              </View>
            )}

            {/* Shortcut Button to view full day */}
            <Pressable
              onPress={handleOpenFullDay}
              style={({ pressed }) => [
                styles.fullDayBtn,
                {
                  backgroundColor: pressed ? theme.surfaceElevated : theme.surface,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.fullDayBtnText, { color: theme.gold }]}>
                {t({ sr: 'Погледај целокупан дан', en: 'View Entire Liturgical Day' })}
              </Text>
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                <Path d="M9 18l6-6-6-6" stroke={theme.gold} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </Pressable>
          </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 30,
  },
  navBar: {
    height: 52,
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  backBtn: {
    zIndex: 10,
    elevation: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    gap: 4,
  },
  backBtnText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    includeFontPadding: false,
  },
  navTitleWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 15,
    includeFontPadding: false,
  },
  closeBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  content: {
    padding: 16,
    gap: 14,
    paddingBottom: 40,
  },
  heroCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    marginVertical: 4,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  slavaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  slavaBadgeText: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    letterSpacing: 0.8,
  },
  rankBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  rankBadgeText: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    letterSpacing: 0.8,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  categoryBadgeText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 10,
    letterSpacing: 0.6,
  },
  saintName: {
    fontFamily: FONTS.sansBold,
    fontSize: 20,
    lineHeight: 26,
    textAlign: 'center',
    includeFontPadding: false,
  },
  datesStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderTopWidth: 1,
    paddingTop: 10,
    width: '100%',
    justifyContent: 'center',
  },
  gregorianText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
  },
  julianText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12.5,
  },
  fastingRow: {
    alignItems: 'center',
    marginTop: 2,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  cardAccentBar: {
    width: 3,
    height: 14,
    borderRadius: 2,
  },
  cardTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    letterSpacing: 0.3,
    flex: 1,
  },
  toneTag: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 5,
    borderWidth: 1,
  },
  toneTagText: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    letterSpacing: 0.6,
  },
  commonTag: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 5,
    borderWidth: 1,
    marginRight: 6,
  },
  commonTagText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 10,
    includeFontPadding: false,
  },
  bodyText: {
    fontFamily: FONTS.serifRegular,
    fontSize: 15,
    lineHeight: 23,
  },
  poetryText: {
    fontFamily: FONTS.serifItalic,
    fontSize: 15,
    lineHeight: 23,
  },
  hymnBlock: {
    gap: 4,
  },
  hymnLabel: {
    fontFamily: FONTS.sansBold,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  hymnText: {
    fontFamily: FONTS.serifItalic,
    fontSize: 14.5,
    lineHeight: 22,
  },
  readingRow: {
    paddingVertical: 2,
  },
  readingRef: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13.5,
  },
  fullDayBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
    marginTop: 4,
  },
  fullDayBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
  },
});

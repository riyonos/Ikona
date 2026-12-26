/**
 * Tab 1: Today ("Данас" - The Digital Cathedral Dashboard)
 *
 * - Hero Header: Weighted horizontal day carousel with previous and next days
 *   peeking ~20px from screen edges. Fast deceleration and snappy lock-on.
 * - Persistent Fixed-Height Card Header with invisible "Reset to Today" button
 *   when on today, ensuring identical card dimensions regardless of date.
 * - Contained 3-Pill Row: Fasting, Tone, and Moon pills anchored inside
 *   3 equal, center-justified flex: 1 slot containers (16.7%, 50%, 83.3%).
 * - Saint of the Day Hero Card: Portrait Byzantine Saint icon frame, Crveno Slovo badge,
 *   primary Saint name, Saint biography / description of the day, secondary commemorations.
 * - Liturgical Readings by Service: Segmented control for Matins, Liturgy, and Vespers.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  PixelRatio,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { DaySaintHeroCard } from '../../components/DaySaintHeroCard';
import { FastingBadge } from '../../components/FastingIcons';
import { MoonPill, TonePill } from '../../components/MoonIcons';
import { useApp } from '../../context/AppContext';
import { todayJdn } from '../../engine/dates';
import { getDayInfo } from '../../engine/liturgicalDay';
import { formatYMD, UI_STRINGS, WEEKDAYS_LONG } from '../../i18n/strings';
import { prefetchSaintIcon } from '../../services/IconographyService';
import { FONTS } from '../../theme/theme';

type ServiceTab = 'matins' | 'liturgy' | 'vespers';

export const DayViewBody: React.FC<{ jdn: number }> = ({ jdn }) => {
  const { theme, t } = useApp();

  const [serviceTab, setServiceTab] = useState<ServiceTab>('liturgy');

  const info = useMemo(() => getDayInfo(jdn), [jdn]);

  return (
    <>
      {/* Saint of the Day Hero Card */}
      <DaySaintHeroCard info={info} />

      {/* Daily Troparion & Kontakion Preview */}
      {info.hymns.length > 0 && (
        <View
          style={[
            styles.sectionCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
            theme.cardShadow,
          ]}
        >
          <Text style={[styles.sectionEyebrow, { color: theme.gold }]}>
            {t({ sr: 'ДНЕВНИ ТРОПАР И КОНДАК', en: 'DAILY TROPARION & KONTAKION' })}
          </Text>
          {info.hymns.slice(0, 2).map((hymn) => (
            <View key={hymn.id} style={[styles.hymnBlock, { borderTopColor: theme.border }]}>
              <View style={styles.hymnMetaRow}>
                <Text style={[styles.hymnKindTag, { color: theme.gold }]}>
                  {hymn.kind === 'troparion' ? t(UI_STRINGS.troparionLabel) : t(UI_STRINGS.kontakionLabel)} • {t(UI_STRINGS.toneLabel)} {hymn.tone}.
                </Text>
              </View>
              <Text style={[styles.serifBody, { color: theme.textPrimary }]}>{t(hymn.text)}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Liturgical Readings by Service */}
      <View
        style={[
          styles.sectionCard,
          { backgroundColor: theme.surface, borderColor: theme.border },
          theme.cardShadow,
        ]}
      >
        <Text style={[styles.sectionEyebrow, { color: theme.gold }]}>
          {t(UI_STRINGS.readingsTitle).toUpperCase()}
        </Text>

        <View style={[styles.segmentedBar, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          {(
            [
              { key: 'matins', label: UI_STRINGS.matins },
              { key: 'liturgy', label: UI_STRINGS.liturgy },
              { key: 'vespers', label: UI_STRINGS.vespers },
            ] as const
          ).map((seg) => {
            const active = serviceTab === seg.key;
            return (
              <Pressable
                key={seg.key}
                onPress={() => setServiceTab(seg.key)}
                style={[
                  styles.segmentBtn,
                  active && { backgroundColor: theme.surface, borderColor: theme.goldBorder, borderWidth: 1 },
                ]}
              >
                <Text style={[styles.segmentText, { color: active ? theme.gold : theme.textSecondary }]}>
                  {t(seg.label)}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {serviceTab === 'matins' && info.readings.matins && (
          <View style={styles.readingBlock}>
            <Text style={[styles.readingRef, { color: theme.slate }]}>
              {t({ sr: 'Јутрење Јеванђеље', en: 'Matins Gospel' })} — {t(info.readings.matins.ref)}
            </Text>
            <Text style={[styles.serifBody, { color: theme.textPrimary }]}>{t(info.readings.matins.text)}</Text>
          </View>
        )}

        {serviceTab === 'liturgy' && (
          <View style={styles.readingsStack}>
            {info.readings.apostle && (
              <View style={styles.readingBlock}>
                <Text style={[styles.readingRef, { color: theme.slate }]}>
                  {t(UI_STRINGS.apostleLabel)} — {t(info.readings.apostle.ref)}
                </Text>
                <Text style={[styles.serifBody, { color: theme.textPrimary }]}>{t(info.readings.apostle.text)}</Text>
              </View>
            )}
            {info.readings.gospel && (
              <View style={[styles.readingBlock, { borderTopWidth: 1, borderTopColor: theme.border, paddingTop: 12 }]}>
                <Text style={[styles.readingRef, { color: theme.gold }]}>
                  {t(UI_STRINGS.gospelLabel)} — {t(info.readings.gospel.ref)}
                </Text>
                <Text style={[styles.serifBody, { color: theme.textPrimary }]}>{t(info.readings.gospel.text)}</Text>
              </View>
            )}
          </View>
        )}

        {serviceTab === 'vespers' && (
          <View style={styles.readingsStack}>
            {info.readings.vespers.map((passage) => (
              <View key={passage.id} style={styles.readingBlock}>
                <Text style={[styles.readingRef, { color: theme.slate }]}>
                  {t({ sr: 'Паримеј на вечерњу', en: 'Vespers Old Testament Reading' })} — {t(passage.ref)}
                </Text>
                <Text style={[styles.serifBody, { color: theme.textPrimary }]}>{t(passage.text)}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </>
  );
};

const DayHeroCard: React.FC<{
  jdn: number;
  today: number;
  onReset: () => void;
}> = React.memo(({ jdn, today, onReset }) => {
  const { theme, script, t, openFastingSheet } = useApp();
  const info = useMemo(() => getDayInfo(jdn), [jdn]);
  const isToday = jdn === today;

  return (
    <View
      style={[
        styles.heroCard,
        {
          backgroundColor: theme.surface,
          borderColor: info.isCrvenoSlovo ? theme.crimson + '45' : theme.border,
        },
        theme.cardShadow,
      ]}
    >
      {/* Top Header Row: Moon icon in top-left, Today tag / Reset button in top-right */}
      <View style={styles.cardHeaderRow}>
        <MoonPill moon={info.moon} />

        {isToday ? (
          <View style={[styles.todayTag, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
            <Text style={[styles.todayTagText, { color: theme.gold }]}>
              {t({ sr: 'ДАНАС', en: 'TODAY' })}
            </Text>
          </View>
        ) : (
          <Pressable
            onPress={onReset}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={[
              styles.resetBtn,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
              },
            ]}
          >
            <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
              <Path
                d="M3 12a9 9 0 1 0 2.64-6.36L3 8"
                stroke={theme.gold}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Path
                d="M3 3v5h5"
                stroke={theme.gold}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
            <Text style={[styles.resetBtnText, { color: theme.gold }]}>
              {t({ sr: 'Данас', en: 'Today' })}
            </Text>
          </Pressable>
        )}
      </View>

      {/* Middle Date Headline Column: Day (Sunday) in the middle above the date */}
      <View style={styles.cardMiddleCol}>
        <View style={styles.weekdayRow}>
          <Text style={[styles.weekdayEyebrow, { color: info.isCrvenoSlovo ? theme.crimson : theme.gold }]}>
            {t(WEEKDAYS_LONG[info.weekday]).toUpperCase()}
          </Text>
          {info.isCrvenoSlovo && (
            <View style={[styles.crimsonDot, { backgroundColor: theme.crimson }]} />
          )}
        </View>

        <Text style={[styles.gregorianHeadline, { color: info.isCrvenoSlovo ? theme.crimson : theme.textPrimary }]}>
          {formatYMD(info.gregorian, script)}
        </Text>
        <Text style={[styles.julianSubline, { color: theme.textSecondary }]}>
          {formatYMD(info.julian, script)}
        </Text>
        <Text style={[styles.weekTitleText, { color: theme.textSecondary }]} numberOfLines={1}>
          {t(info.weekTitle)}
        </Text>
      </View>

      {/* Bottom Corner Pills Row: Fasting on bottom-left, Tone on bottom-right */}
      <View style={[styles.bottomPillsRow, { borderTopColor: theme.border }]}>
        <FastingBadge
          type={info.fast.type}
          compact
          onPress={() => openFastingSheet({ jdn: info.jdn, fast: info.fast })}
        />

        <TonePill tone={info.tone} />
      </View>
    </View>
  );
});

DayHeroCard.displayName = 'DayHeroCard';

export default function TodayScreen() {
  const { theme, selectedJdn, setSelectedJdn } = useApp();
  const { width: SCREEN_WIDTH } = useWindowDimensions();

  const today = useMemo(() => todayJdn(), []);
  const flatListRef = useRef<FlatList<number>>(null);
  const lastSwipeJdnRef = useRef<number>(selectedJdn);

  // Snap every dimension to an exact physical pixel so 180-item snapToInterval
  // never accumulates subpixel rounding drift on high-DPI Android phones.
  const CARD_GAP = PixelRatio.roundToNearestPixel(12);
  const CARD_WIDTH = PixelRatio.roundToNearestPixel(Math.min(SCREEN_WIDTH - 64, 340));
  const ITEM_SPAN = PixelRatio.roundToNearestPixel(CARD_WIDTH + CARD_GAP);
  const SIDE_PADDING = PixelRatio.roundToNearestPixel((SCREEN_WIDTH - ITEM_SPAN) / 2);

  const RADIUS = 180;
  const days = useMemo(() => {
    const arr: number[] = [];
    for (let i = -RADIUS; i <= RADIUS; i++) {
      arr.push(today + i);
    }
    return arr;
  }, [today]);

  // Exact pixel snap positions: guarantees item `i` lands at x = SIDE_PADDING (dead-center)
  // on Android & iOS with zero snapToInterval/snapToAlignment offset bugs.
  const snapOffsets = useMemo(
    () => days.map((_, i) => i * ITEM_SPAN),
    [days, ITEM_SPAN],
  );

  const handleResetToToday = () => {
    lastSwipeJdnRef.current = today;
    setSelectedJdn(today);
    flatListRef.current?.scrollToOffset({
      offset: RADIUS * ITEM_SPAN,
      animated: true,
    });
  };

  const handleMomentumEnd = (offsetX: number) => {
    const index = Math.round(offsetX / ITEM_SPAN);
    const clampedIndex = Math.max(0, Math.min(days.length - 1, index));
    const targetJdn = days[clampedIndex];
    if (targetJdn !== undefined && targetJdn !== selectedJdn) {
      lastSwipeJdnRef.current = targetJdn;
      setSelectedJdn(targetJdn);
    }
  };

  // Prefetch icons for surrounding days so swiping never flashes or waits
  useEffect(() => {
    for (let offset = -5; offset <= 5; offset++) {
      const info = getDayInfo(selectedJdn + offset);
      prefetchSaintIcon(info.primarySaint.icon);
      info.secondarySaints.forEach((s) => prefetchSaintIcon(s.icon));
    }
  }, [selectedJdn]);

  // Update day info instantaneously as the user crosses halfway toward the next card
  const handleScroll = (offsetX: number) => {
    const index = Math.round(offsetX / ITEM_SPAN);
    const clampedIndex = Math.max(0, Math.min(days.length - 1, index));
    const targetJdn = days[clampedIndex];
    if (targetJdn !== undefined && targetJdn !== lastSwipeJdnRef.current) {
      lastSwipeJdnRef.current = targetJdn;
      setSelectedJdn(targetJdn);
    }
  };

  // Sync horizontal carousel only when selectedJdn changed externally (e.g. Calendar tab)
  useEffect(() => {
    if (lastSwipeJdnRef.current === selectedJdn) return;
    lastSwipeJdnRef.current = selectedJdn;
    const targetIdx = selectedJdn - today + RADIUS;
    if (targetIdx >= 0 && targetIdx < days.length) {
      flatListRef.current?.scrollToOffset({
        offset: targetIdx * ITEM_SPAN,
        animated: false,
      });
    }
  }, [selectedJdn, today, days.length, ITEM_SPAN]);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Smooth native-snapping Day Carousel - Always centered */}
      <View style={styles.carouselContainer}>
        <FlatList
          ref={flatListRef}
          data={days}
          keyExtractor={(item) => String(item)}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToOffsets={snapOffsets}
          snapToAlignment="start"
          decelerationRate="fast"
          disableIntervalMomentum
          contentContainerStyle={{
            paddingHorizontal: SIDE_PADDING,
            paddingVertical: 4,
          }}
          initialScrollIndex={RADIUS}
          getItemLayout={(_, index) => ({
            length: ITEM_SPAN,
            offset: ITEM_SPAN * index,
            index,
          })}
          onScrollToIndexFailed={(info) => {
            setTimeout(() => {
              flatListRef.current?.scrollToOffset({
                offset: info.index * ITEM_SPAN,
                animated: false,
              });
            }, 50);
          }}
          onScroll={(e) => {
            handleScroll(e.nativeEvent.contentOffset.x);
          }}
          scrollEventThrottle={32}
          onMomentumScrollEnd={(e) => {
            handleMomentumEnd(e.nativeEvent.contentOffset.x);
          }}
          renderItem={({ item, index }) => (
            <View style={{ width: ITEM_SPAN, paddingHorizontal: CARD_GAP / 2 }}>
              <Pressable
                disabled={item === selectedJdn}
                pointerEvents={item === selectedJdn ? 'box-none' : 'auto'}
                onPress={() => {
                  if (item !== selectedJdn) {
                    lastSwipeJdnRef.current = item;
                    setSelectedJdn(item);
                    flatListRef.current?.scrollToOffset({
                      offset: index * ITEM_SPAN,
                      animated: true,
                    });
                  }
                }}
                style={{ width: CARD_WIDTH }}
              >
                <DayHeroCard jdn={item} today={today} onReset={handleResetToToday} />
              </Pressable>
            </View>
          )}
        />
      </View>

      <View style={styles.bodyWrap}>
        <DayViewBody jdn={selectedJdn} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingTop: 12,
    gap: 14,
    paddingBottom: 36,
  },
  carouselContainer: {
    width: '100%',
  },
  bodyWrap: {
    paddingHorizontal: 16,
    gap: 14,
  },
  heroCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  cardHeaderRow: {
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  todayTag: {
    paddingHorizontal: 10,
    height: 30,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayTagText: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    letterSpacing: 0.8,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    height: 30,
    borderRadius: 999,
    borderWidth: 1,
    gap: 5,
  },
  resetBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  cardMiddleCol: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 2,
  },
  weekdayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 2,
  },
  weekdayEyebrow: {
    fontFamily: FONTS.sansBold,
    fontSize: 12,
    letterSpacing: 1.2,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  gregorianHeadline: {
    fontFamily: FONTS.sansBold,
    fontSize: 22,
    lineHeight: 28,
    includeFontPadding: false,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  julianSubline: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  weekTitleText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    textAlign: 'center',
    includeFontPadding: false,
    marginTop: 2,
  },
  bottomPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    borderTopWidth: 1,
    paddingTop: 10,
    marginTop: 4,
  },
  saintCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  saintTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  saintTitleCol: {
    flex: 1,
    justifyContent: 'flex-start',
    minHeight: 88,
  },
  rankBadgeRow: {
    height: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  identifierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    gap: 6,
  },
  identifierDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  identifierBadgeText: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  crimsonDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  primarySaintName: {
    fontFamily: FONTS.sansBold,
    fontSize: 18,
    lineHeight: 23,
    minHeight: 46,
    includeFontPadding: false,
  },
  saintBioBox: {
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  saintBioHeader: {
    fontFamily: FONTS.sansBold,
    fontSize: 10.5,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  saintBioText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    includeFontPadding: false,
  },
  secondaryBox: {
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  secondaryHeader: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 2,
    includeFontPadding: false,
  },
  secondaryList: {
    gap: 7,
  },
  secondarySaintItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
    gap: 10,
  },
  secondarySaintTextCol: {
    flex: 1,
    gap: 3,
  },
  secondarySaintName: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    lineHeight: 18,
    includeFontPadding: false,
  },
  subSlavaTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 4,
    borderWidth: 1,
  },
  subSlavaTagText: {
    fontFamily: FONTS.sansBold,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  secondarySaintText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 19,
    includeFontPadding: false,
  },
  sectionCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  sectionEyebrow: {
    fontFamily: FONTS.sansBold,
    fontSize: 11,
    letterSpacing: 1,
    includeFontPadding: false,
  },
  hymnBlock: {
    borderTopWidth: 1,
    paddingTop: 10,
    gap: 4,
  },
  hymnMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hymnKindTag: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    includeFontPadding: false,
  },
  segmentedBar: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: 11,
    borderWidth: 1,
  },
  segmentBtn: {
    flex: 1,
    height: 34,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  readingsStack: {
    gap: 12,
  },
  readingBlock: {
    gap: 6,
  },
  readingRef: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  serifBody: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14.5,
    lineHeight: 22,
    includeFontPadding: false,
  },
});

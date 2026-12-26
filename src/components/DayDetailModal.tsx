/**
 * Day Detail Sub-Page Modal (`DayDetailModal`)
 *
 * Opens as a full-screen sub-page when the user clicks "Open Full Readings & Day"
 * from the Calendar page or Saints page, keeping the Today tab untouched and
 * allowing the user to go back cleanly.
 */
import React, { useEffect, useMemo } from 'react';
import { BackHandler, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { DayViewBody } from '../app/(tabs)/index';
import { useApp } from '../context/AppContext';
import { getDayInfo } from '../engine/liturgicalDay';
import { formatYMD, WEEKDAYS_LONG } from '../i18n/strings';
import { FONTS } from '../theme/theme';
import { FastingBadge } from './FastingIcons';
import { MoonPill, TonePill } from './MoonIcons';

export interface DayDetailModalProps {
  bottomOffset?: number;
}

export const DayDetailModal: React.FC<DayDetailModalProps> = ({ bottomOffset = 0 }) => {
  const {
    theme,
    script,
    t,
    detailDayJdn,
    closeDayDetail,
    openFastingSheet,
  } = useApp();
  const insets = useSafeAreaInsets();

  const info = useMemo(() => (detailDayJdn !== null ? getDayInfo(detailDayJdn) : null), [detailDayJdn]);

  useEffect(() => {
    if (detailDayJdn === null) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      closeDayDetail();
      return true;
    });
    return () => sub.remove();
  }, [detailDayJdn, closeDayDetail]);

  if (detailDayJdn === null || !info) return null;

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg, paddingTop: insets.top, bottom: bottomOffset }]}>
        {/* Sub-page Top Navigation Bar with Back Button */}
        <View style={[styles.navBar, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
          <Pressable
            onPress={closeDayDetail}
            style={[styles.backBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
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

          <Text style={[styles.navTitle, { color: theme.textPrimary }]} numberOfLines={1}>
            {formatYMD(info.gregorian, script)}
          </Text>

          <View style={styles.navSpacer} />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Day Header Card */}
          <View style={[styles.heroCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <View style={styles.dateCenterCol}>
              <Text style={[styles.weekdayEyebrow, { color: info.isCrvenoSlovo ? theme.crimson : theme.gold }]}>
                {t(WEEKDAYS_LONG[info.weekday]).toUpperCase()}
              </Text>
              <Text style={[styles.gregorianHeadline, { color: theme.textPrimary }]}>
                {formatYMD(info.gregorian, script)}
              </Text>
              <Text style={[styles.julianSubline, { color: theme.textSecondary }]}>
                {formatYMD(info.julian, script)}
              </Text>
            </View>

            <View style={[styles.liturgicalMetaStrip, { borderTopColor: theme.border }]}>
              <Text style={[styles.weekTitleText, { color: theme.textPrimary }]}>{t(info.weekTitle)}</Text>

              <View style={styles.compactPillsRow}>
                <FastingBadge
                  type={info.fast.type}
                  compact
                  onPress={() => openFastingSheet({ jdn: info.jdn, fast: info.fast })}
                />
                <TonePill tone={info.tone} />
                <MoonPill moon={info.moon} />
              </View>
            </View>
          </View>

          <DayViewBody jdn={detailDayJdn} />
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
    zIndex: 20,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    gap: 4,
  },
  backBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  navTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 15,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  navSpacer: {
    width: 72,
  },
  content: {
    padding: 16,
    gap: 14,
    paddingBottom: 38,
  },
  heroCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 15,
    gap: 10,
  },
  dateCenterCol: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  weekdayEyebrow: {
    fontFamily: FONTS.sansBold,
    fontSize: 11.5,
    letterSpacing: 1.1,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  gregorianHeadline: {
    fontFamily: FONTS.sansBold,
    fontSize: 22,
    lineHeight: 28,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  julianSubline: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  liturgicalMetaStrip: {
    borderTopWidth: 1,
    paddingTop: 10,
    gap: 8,
  },
  weekTitleText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13.5,
    textAlign: 'center',
    includeFontPadding: false,
  },
  compactPillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 11,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    gap: 6,
  },
  metaChipLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  metaChipText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});

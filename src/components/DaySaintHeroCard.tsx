/**
 * Shared Day Saint Hero Card (`DaySaintHeroCard`)
 *
 * Used uniformly on:
 * 1. Today Screen (`src/app/(tabs)/index.tsx`)
 * 2. Calendar Screen in Grid Mode (`src/app/(tabs)/calendar.tsx`)
 *
 * Features:
 * - Left: Portrait Saint Icon Frame (size 88, authentic 3:4 aspect ratio)
 * - Category badge row: standardized tags (COMMEMORATION, GREAT FEAST, RED LETTER, KRSNA SLAVA, ZADUŠNICE)
 * - Saint Title: allows up to 4 lines of text (`numberOfLines={4}`)
 * - Expandable Saint Biography with uniform collapsed height regardless of day
 * - Secondary Commemorated Saints (sub-mentions) with portrait icons & 1-tap dedicated detail modal
 * - Optional "Full Day Readings" action button
 */
import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import type { SaintEntry } from '../data/types';
import type { DayLiturgicalInfo } from '../engine/liturgicalDay';
import { UI_STRINGS } from '../i18n/strings';
import { SaintIconFrame } from '../services/IconographyService';
import { FONTS } from '../theme/theme';
import { ExpandableSaintBio } from './ExpandableSaintBio';
import { FastingGlyph } from './FastingIcons';

const BookLineIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 16 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 6C10.2 4.6 7.5 4.2 4.5 5V18.5C7.5 17.7 10.2 18.1 12 19.5C13.8 18.1 16.5 17.7 19.5 18.5V5C16.5 4.2 13.8 4.6 12 6Z"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Line x1="12" y1="6" x2="12" y2="19.5" stroke={color} strokeWidth={1.6} />
  </Svg>
);

export interface DaySaintHeroCardProps {
  info: DayLiturgicalInfo;
  showReadingsAction?: boolean;
  showFastBadge?: boolean;
  onOpenReadings?: () => void;
}

export const DaySaintHeroCard: React.FC<DaySaintHeroCardProps> = ({
  info,
  showReadingsAction = false,
  showFastBadge = false,
  onOpenReadings,
}) => {
  const { theme, t, mySlavaId, myNameDayId, openSaintDetail, openFastingSheet } = useApp();

  const isMySlava = info.saints.some((s: SaintEntry) => s.id === mySlavaId);
  const isMyNameDay = info.saints.some((s: SaintEntry) => s.id === myNameDayId);

  // Standardized identifier tags for the day summary card
  const categoryBadges = useMemo(() => {
    const badges: {
      id: string;
      label: string;
      accent: string;
      bg: string;
      border: string;
      dotColor: string;
    }[] = [];

    if (info.isZadusnica) {
      badges.push({
        id: 'zadusnica',
        label: t({ sr: 'ЗАДУШНИЦЕ', en: 'ZADUŠNICE' }),
        accent: theme.gold,
        bg: theme.goldSoft,
        border: theme.goldBorder,
        dotColor: theme.gold,
      });
    } else if (info.rank === 'great') {
      badges.push({
        id: 'great',
        label: t(UI_STRINGS.greatFeast).toUpperCase(),
        accent: theme.crimson,
        bg: theme.crimsonSoft,
        border: theme.crimson + '60',
        dotColor: theme.crimson,
      });
    } else if (info.isCrvenoSlovo) {
      badges.push({
        id: 'crveno',
        label: t(UI_STRINGS.crvenoSlovo).toUpperCase(),
        accent: theme.crimson,
        bg: theme.crimsonSoft,
        border: theme.crimson + '60',
        dotColor: theme.crimson,
      });
    } else {
      badges.push({
        id: 'commemoration',
        label: t({ sr: 'СПОМЕН', en: 'COMMEMORATION' }),
        accent: theme.textSecondary,
        bg: theme.surfaceElevated,
        border: theme.border,
        dotColor: theme.slate,
      });
    }

    if (isMySlava) {
      badges.push({
        id: 'mySlava',
        label: t({ sr: 'МОЈА КРСНА СЛАВА', en: 'MY KRSNA SLAVA' }),
        accent: theme.gold,
        bg: theme.goldSoft,
        border: theme.goldBorder,
        dotColor: theme.gold,
      });
    } else if (isMyNameDay) {
      badges.push({
        id: 'myNameDay',
        label: t({ sr: 'МОЈ ИМЕНДАН', en: 'MY NAME DAY' }),
        accent: theme.gold,
        bg: theme.goldSoft,
        border: theme.goldBorder,
        dotColor: theme.gold,
      });
    } else if (info.saints.some((s: SaintEntry) => s.slava)) {
      badges.push({
        id: 'slava',
        label: t({ sr: 'КРСНА СЛАВА', en: 'KRSNA SLAVA' }),
        accent: theme.gold,
        bg: theme.goldSoft,
        border: theme.goldBorder,
        dotColor: theme.gold,
      });
    }

    return badges;
  }, [info, isMySlava, isMyNameDay, theme, t]);

  return (
    <View
      style={[
        styles.saintCard,
        {
          backgroundColor: theme.surface,
          borderColor: info.isCrvenoSlovo ? theme.crimson + '55' : theme.border,
        },
        theme.cardShadow,
      ]}
    >
      <View style={styles.saintTopRow}>
        <SaintIconFrame saint={info.primarySaint} size={88} />

        <View style={styles.saintTitleCol}>
          <View style={styles.rankBadgeRow}>
            {categoryBadges.map((b) => (
              <View
                key={b.id}
                style={[
                  styles.identifierBadge,
                  {
                    backgroundColor: b.bg,
                    borderColor: b.border,
                  },
                ]}
              >
                <View style={[styles.identifierDot, { backgroundColor: b.dotColor }]} />
                <Text style={[styles.identifierBadgeText, { color: b.accent }]}>
                  {b.label}
                </Text>
              </View>
            ))}
          </View>

          <Text style={[styles.primarySaintName, { color: theme.textPrimary }]} numberOfLines={3}>
            {t(info.primarySaint.name)}
          </Text>
        </View>

        {showFastBadge && (
          <Pressable
            onPress={() => openFastingSheet({ jdn: info.jdn, fast: info.fast })}
            hitSlop={8}
            style={[
              styles.fastIconBtn,
              { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
            ]}
            accessibilityRole="button"
            accessibilityLabel={t(info.fast.reason)}
          >
            <FastingGlyph type={info.fast.type} size={20} />
          </Pressable>
        )}
      </View>

      {/* Description of the Day / Biography of the Saint (Uniform size, expandable) */}
      <ExpandableSaintBio bio={info.prologue.life} />

      {/* Secondary Commemorated Saints (Sub-mentions) */}
      {info.secondarySaints.length > 0 && (
        <View style={[styles.secondaryBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          <Text style={[styles.secondaryHeader, { color: theme.textSecondary }]}>
            {t(UI_STRINGS.otherSaintsToday)}
          </Text>
          <View style={styles.secondaryList}>
            {info.secondarySaints.map((sec: SaintEntry) => (
              <Pressable
                key={sec.id}
                style={({ pressed }) => [
                  styles.secondarySaintItem,
                  {
                    backgroundColor: pressed ? theme.surfaceElevated : theme.surface,
                    borderColor: theme.border,
                  },
                ]}
                onPress={() => openSaintDetail(sec, info.jdn)}
              >
                <SaintIconFrame saint={sec} size={38} />
                <View style={styles.secondarySaintTextCol}>
                  <Text style={[styles.secondarySaintName, { color: theme.textPrimary }]} numberOfLines={2}>
                    {t(sec.name)}
                  </Text>
                  {sec.slava && (
                    <View style={[styles.subSlavaTag, { backgroundColor: 'rgba(212, 175, 55, 0.12)', borderColor: theme.gold }]}>
                      <Text style={[styles.subSlavaTagText, { color: theme.gold }]}>
                        {t({ sr: 'СЛАВА', en: 'SLAVA' })}
                      </Text>
                    </View>
                  )}
                </View>
                <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                  <Path d="M9 18l6-6-6-6" stroke={theme.textSecondary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      {/* Optional Full Day Readings Action */}
      {showReadingsAction && onOpenReadings && (
        <View style={styles.actionBtnRow}>
          <Pressable
            onPress={onOpenReadings}
            style={[styles.primaryActionBtn, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}
          >
            <BookLineIcon color={theme.gold} size={16} />
            <Text style={[styles.actionBtnText, { color: theme.gold }]}>
              {t({ sr: 'Читања и Пролог дана', en: 'Full Day Readings' })}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  saintCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  saintTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  saintTitleCol: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 6,
    gap: 8,
  },
  rankBadgeRow: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
    minHeight: 22,
    gap: 6,
  },
  identifierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    height: 22,
    borderRadius: 6,
    borderWidth: 1,
    gap: 5,
  },
  identifierDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  identifierBadgeText: {
    fontFamily: FONTS.sansBold,
    fontSize: 9.5,
    letterSpacing: 0.8,
    includeFontPadding: false,
    textTransform: 'uppercase',
  },
  primarySaintName: {
    fontFamily: FONTS.sansBold,
    fontSize: 16,
    lineHeight: 21,
    minHeight: 63,
    includeFontPadding: false,
  },
  fastIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  secondaryBox: {
    padding: 10,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  secondaryHeader: {
    fontFamily: FONTS.sansBold,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    includeFontPadding: false,
    paddingHorizontal: 2,
  },
  secondaryList: {
    gap: 6,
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
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subSlavaTagText: {
    fontFamily: FONTS.sansBold,
    fontSize: 9,
    letterSpacing: 0.5,
    includeFontPadding: false,
  },
  actionBtnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: 2,
  },
  primaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    height: 36,
    borderRadius: 9,
    borderWidth: 1,
    gap: 7,
  },
  actionBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});

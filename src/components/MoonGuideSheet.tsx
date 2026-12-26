/**
 * "Phases of the Moon" Modal Bottom Sheet (`MoonGuideSheet`)
 *
 * Displays:
 * 1. Current liturgical moon phase for today:
 *    - Monoline vector icon representation
 *    - Phase Name (Cyrillic, Serbian Latinica, English)
 *    - Illumination percentage and phase index (e.g., Phase 1 / 8)
 * 2. 8-Phase Visual Tracker:
 *    - Read-only visual tracker highlighting today's fixed phase in the cycle.
 *    - Non-interactive (prevents user tampering with liturgical lunar calculation).
 */
import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useApp } from '../context/AppContext';
import type { Bi } from '../data/types';
import { FONTS } from '../theme/theme';
import { BottomSheet } from './BottomSheet';
import { MoonPhaseIcon } from './MoonIcons';

interface MoonPhaseDetail {
  index: number;
  name: Bi;
}

export const MOON_PHASE_DETAILS: Record<number, MoonPhaseDetail> = {
  0: { index: 0, name: { sr: 'Млад месец', en: 'New Moon' } },
  1: { index: 1, name: { sr: 'Растући срп', en: 'Waxing Crescent' } },
  2: { index: 2, name: { sr: 'Прва четврт', en: 'First Quarter' } },
  3: { index: 3, name: { sr: 'Растући месец', en: 'Waxing Gibbous' } },
  4: { index: 4, name: { sr: 'Пун месец', en: 'Full Moon' } },
  5: { index: 5, name: { sr: 'Опадајући месец', en: 'Waning Gibbous' } },
  6: { index: 6, name: { sr: 'Последња четврт', en: 'Last Quarter' } },
  7: { index: 7, name: { sr: 'Опадајући срп', en: 'Waning Crescent' } },
};

export const MoonGuideSheet: React.FC = () => {
  const { theme, t, moonSheetOpen, closeMoonSheet, activeMoon } = useApp();

  if (!moonSheetOpen) return null;

  // The phase is strictly bound to the active day's liturgical calculation (read-only)
  const currentPhase = (activeMoon?.index ?? 0) % 8;
  const detail = MOON_PHASE_DETAILS[currentPhase] ?? MOON_PHASE_DETAILS[0];
  const illuminationPercent = Math.round(
    ((1 - Math.cos((2 * Math.PI * currentPhase) / 8)) / 2) * 100
  );

  return (
    <BottomSheet visible={moonSheetOpen} onClose={closeMoonSheet}>
      {/* Modal Header (no top-right X; grab bar + bottom Close Guide pill) */}
      <View style={styles.headerRow}>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.eyebrow, { color: theme.gold }]}>
            {t({ sr: 'МЕСЕЧЕВЕ МЕНЕ', en: 'PHASES OF THE MOON' })}
          </Text>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            {t(detail.name)}
          </Text>
        </View>
      </View>

      {/* 8-Phase Indicator Row (read-only: visual tracker of today's lunar phase) */}
      <View style={[styles.phaseSelectorRow, { borderColor: theme.border, backgroundColor: theme.bg }]}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((ph) => {
          const active = currentPhase === ph;
          return (
            <View
              key={ph}
              style={[
                styles.phaseChip,
                active && {
                  backgroundColor: theme.surfaceElevated,
                  borderColor: theme.gold,
                  borderWidth: 1.5,
                },
              ]}
            >
              <MoonPhaseIcon phase={ph} size={18} color={active ? theme.gold : theme.slate} />
            </View>
          );
        })}
      </View>

      {/* Active Phase Hero Banner */}
      <View
        style={[
          styles.heroBanner,
          {
            backgroundColor: theme.bg,
            borderColor: theme.goldBorder,
          },
        ]}
      >
        <View style={[styles.heroIconCircle, { backgroundColor: theme.surface }]}>
          <MoonPhaseIcon phase={currentPhase} size={36} color={theme.gold} />
        </View>

        <View style={styles.heroTextCol}>
          <Text style={[styles.heroPhaseName, { color: theme.textPrimary }]}>
            {t(detail.name)}
          </Text>
          <Text style={[styles.heroMetaText, { color: theme.slate }]}>
            {illuminationPercent}% {t({ sr: 'осветљеност', en: 'illumination' })} • {t({ sr: 'Месечева мена', en: 'Phase' })} {currentPhase + 1} / 8
          </Text>
        </View>
      </View>

      <Pressable
        onPress={closeMoonSheet}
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
    flex: 1,
  },
  eyebrow: {
    fontFamily: FONTS.sansBold,
    fontSize: 10.5,
    letterSpacing: 0.8,
    includeFontPadding: false,
    marginBottom: 2,
  },
  title: {
    fontFamily: FONTS.sansBold,
    fontSize: 20,
    letterSpacing: 0.2,
    includeFontPadding: false,
  },
  closeBtn: {
    padding: 6,
    borderRadius: 16,
  },
  phaseSelectorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  phaseChip: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 14,
    marginBottom: 12,
  },
  heroIconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTextCol: {
    flex: 1,
  },
  heroPhaseName: {
    fontFamily: FONTS.sansBold,
    fontSize: 18,
    letterSpacing: 0.2,
    includeFontPadding: false,
  },
  heroMetaText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12.5,
    marginTop: 2,
    includeFontPadding: false,
  },
});

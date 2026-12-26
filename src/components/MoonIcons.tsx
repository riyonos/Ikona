/**
 * Moon Phase Icons & Unified Liturgical Pills
 *
 * Provides:
 * 1. `MoonPhaseIcon`: Accurate astronomical monoline vector icon for all 8 lunar phases (0..7).
 * 2. `MoonPill`: Clickable 34px-height icon pill depicting the correct phase that opens `MoonGuideSheet`.
 * 3. `TonePill`: Clickable 34px-height pill with musical tone glyph and label matching `FastingBadge`.
 */
import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import type { MoonInfo } from '../engine/moon';
import { UI_STRINGS } from '../i18n/strings';
import { FONTS } from '../theme/theme';

export interface MoonPhaseIconProps {
  phase: number; // 0..7
  size?: number;
  color?: string;
  fillColor?: string;
}

export const MoonPhaseIcon: React.FC<MoonPhaseIconProps> = ({
  phase,
  size = 18,
  color,
  fillColor,
}) => {
  const { theme } = useApp();
  const strokeColor = color ?? theme.slate;
  const fill = fillColor ?? strokeColor;
  const sw = 1.5;

  // ViewBox 0 0 24 24, center (12, 12), radius r=8
  const renderPhaseFill = () => {
    switch (phase % 8) {
      case 0:
        // New Moon (Млад месец): completely dark / subtle outline only
        return null;

      case 1:
        // Waxing Crescent (Растући срп): Right crescent illuminated
        return (
          <Path
            d="M12 4 A8 8 0 0 1 12 20 A4.5 8 0 0 0 12 4 Z"
            fill={fill}
            stroke={fill}
            strokeWidth={0.5}
          />
        );

      case 2:
        // First Quarter (Прва четврт): Exact right half illuminated
        return (
          <Path
            d="M12 4 A8 8 0 0 1 12 20 Z"
            fill={fill}
          />
        );

      case 3:
        // Waxing Gibbous (Растући месец): More than half illuminated on right
        return (
          <Path
            d="M12 4 A8 8 0 0 1 12 20 A4.5 8 0 0 1 12 4 Z"
            fill={fill}
          />
        );

      case 4:
        // Full Moon (Пун месец): Entire disk illuminated
        return (
          <Circle
            cx="12"
            cy="12"
            r="7.5"
            fill={fill}
          />
        );

      case 5:
        // Waning Gibbous (Опадајући месец): More than half illuminated on left
        return (
          <Path
            d="M12 4 A8 8 0 0 0 12 20 A4.5 8 0 0 0 12 4 Z"
            fill={fill}
          />
        );

      case 6:
        // Last Quarter (Последња четврт): Exact left half illuminated
        return (
          <Path
            d="M12 4 A8 8 0 0 0 12 20 Z"
            fill={fill}
          />
        );

      case 7:
        // Waning Crescent (Опадајући срп): Left crescent illuminated
        return (
          <Path
            d="M12 4 A8 8 0 0 0 12 20 A4.5 8 0 0 1 12 4 Z"
            fill={fill}
            stroke={fill}
            strokeWidth={0.5}
          />
        );

      default:
        return null;
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="8" stroke={strokeColor} strokeWidth={sw} />
      {renderPhaseFill()}
    </Svg>
  );
};

export const ToneIcon: React.FC<{ color?: string; size?: number }> = ({ color, size = 15 }) => {
  const { theme } = useApp();
  const c = color ?? theme.gold;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="7.5" cy="16.5" r="3" stroke={c} strokeWidth={1.5} />
      <Path d="M10.5 16.5V5.5C10.5 4.7 11.2 4 12 4H18.5" stroke={c} strokeWidth={1.5} strokeLinecap="round" />
      <Line x1="18.5" y1="4" x2="18.5" y2="12" stroke={c} strokeWidth={1.5} strokeLinecap="round" />
      <Circle cx="15.5" cy="12" r="3" stroke={c} strokeWidth={1.5} />
    </Svg>
  );
};

export interface MoonPillProps {
  moon: MoonInfo;
  onPress?: () => void;
  style?: ViewStyle;
}

export const MoonPill: React.FC<MoonPillProps> = ({ moon, onPress, style }) => {
  const { theme, openMoonSheet } = useApp();

  const handlePress = () => {
    if (onPress) onPress();
    else openMoonSheet(moon);
  };

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={moon.name.en}
      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
      style={({ pressed }) => [
        styles.moonPill,
        {
          backgroundColor: theme.surfaceElevated,
          borderColor: theme.border,
          opacity: pressed ? 0.78 : 1,
        },
        style,
      ]}
    >
      <View style={[styles.iconCircle, { backgroundColor: theme.surface }]}>
        <MoonPhaseIcon phase={moon.index} size={15} color={theme.slate} />
      </View>
    </Pressable>
  );
};

export interface TonePillProps {
  tone: number | null;
  onPress?: () => void;
  style?: ViewStyle;
}

export const TonePill: React.FC<TonePillProps> = ({ tone, onPress, style }) => {
  const { theme, t, openToneSheet } = useApp();

  const handlePress = () => {
    if (onPress) onPress();
    else openToneSheet(tone);
  };

  const label = tone ? `${t(UI_STRINGS.toneLabel)} ${tone}.` : t(UI_STRINGS.brightWeekTone);

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
      style={({ pressed }) => [
        styles.tonePill,
        {
          backgroundColor: theme.surfaceElevated,
          borderColor: theme.border,
          opacity: pressed ? 0.78 : 1,
        },
        style,
      ]}
    >
      <View style={[styles.iconCircle, { backgroundColor: theme.surface }]}>
        <ToneIcon color={theme.gold} size={14} />
      </View>
      <Text style={[styles.pillText, { color: theme.gold }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  // Exact 34px height matching FastingBadge (compact)
  moonPill: {
    height: 34,
    width: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tonePill: {
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 4,
    paddingRight: 10,
    borderRadius: 999,
    borderWidth: 1,
    gap: 6,
    maxWidth: '96%',
  },
  iconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    letterSpacing: 0.2,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});

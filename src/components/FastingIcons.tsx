/**
 * Custom Monoline Vector Fasting Icons (`FastingIcons`)
 *
 * 24x24 viewBox, 1.5px stroke width, rounded caps/joins, clean minimalist
 * Apple-style glyphs inheriting unified theme accent colors (#D4AF37 gold,
 * #7A9A95 slate, or #C8102E crimson) inside a subtle 10% opacity rounded
 * circle/pill container.
 */
import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import type { FastType } from '../data/types';
import { FAST_LABELS, FAST_SHORT_LABELS } from '../engine/fasting';
import { FONTS, type ThemeColors } from '../theme/theme';

export { FAST_LABELS, FAST_SHORT_LABELS };

export function fastAccentColor(type: FastType, theme: ThemeColors): { stroke: string; bg: string } {
  switch (type) {
    case 'STROGI_POST':
      return { stroke: theme.crimson, bg: theme.crimsonSoft };
    case 'NA_VODI':
    case 'RIBA':
      return { stroke: theme.slate, bg: theme.slateSoft };
    case 'MRS':
    case 'BELI_MRS':
    case 'NA_ULJU':
    case 'SUHOJEDENJE':
    default:
      return { stroke: theme.gold, bg: theme.goldSoft };
  }
}

export interface FastingGlyphProps {
  type: FastType;
  size?: number;
  color?: string;
}

export const FastingGlyph: React.FC<FastingGlyphProps> = ({ type, size = 20, color }) => {
  const { theme } = useApp();
  const stroke = color ?? fastAccentColor(type, theme).stroke;
  const sw = 1.5;

  switch (type) {
    case 'MRS':
      // Clean monoline poultry drumstick silhouette (plump meat + bone shaft + double bone knobs)
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          {/* Plump drumstick meat body */}
          <Path
            d="M14.5 4.2C11.8 4.2 9.6 6.2 9.4 8.9C9.3 10.2 8.7 11.4 7.7 12.4L9.2 13.9L11.6 16.3C12.6 15.3 13.8 14.7 15.1 14.6C17.8 14.4 19.8 12.2 19.8 9.5C19.8 6.5 17.5 4.2 14.5 4.2Z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bone shaft */}
          <Path
            d="M7.9 12.6L5.7 14.8M11.4 16.1L9.2 18.3"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          {/* Double rounded bone ends */}
          <Circle cx="4.8" cy="15.8" r="1.5" stroke={stroke} strokeWidth={sw} />
          <Circle cx="8.2" cy="19.2" r="1.5" stroke={stroke} strokeWidth={sw} />
        </Svg>
      );

    case 'BELI_MRS':
      // Minimalist wedge of artisan cheese paired with a clean whole egg outline
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          {/* Cheese wedge */}
          <Path
            d="M3 14.5L12.5 8.5L15 14.5H3Z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M3 14.5V18.5H15V14.5"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Circle cx="8.2" cy="16.5" r="0.9" stroke={stroke} strokeWidth={sw} />
          <Circle cx="11.8" cy="16.3" r="0.7" stroke={stroke} strokeWidth={sw} />
          {/* Whole egg outline */}
          <Path
            d="M18.2 6.5C16.3 6.5 15 9.3 15 11.5C15 13.6 16.4 15 18.2 15C20 15 21.4 13.6 21.4 11.5C21.4 9.3 20.1 6.5 18.2 6.5Z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );

    case 'RIBA':
      // Stylized, clean geometric Ichthys / whole fish profile
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M2.5 12C5.8 7.5 11.5 6.8 16.5 9.8L21.2 7.2V16.8L16.5 14.2C11.5 17.2 5.8 16.5 2.5 12Z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path d="M8.5 9.5C9.5 11 9.5 13 8.5 14.5" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <Circle cx="6.2" cy="11.3" r="0.8" fill={stroke} />
        </Svg>
      );

    case 'NA_ULJU':
      // Minimalist Mediterranean olive oil cruet / amphora with a single olive leaf stroke
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M10 4.5H14M11 4.5V7.5L8.2 11.2C7.2 12.6 7 14.5 7.6 16.2C8.3 18.2 10 19.5 12 19.5C14 19.5 15.7 18.2 16.4 16.2C17 14.5 16.8 12.6 15.8 11.2L13 7.5V4.5"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Handle */}
          <Path
            d="M14 6.5H16.2C17.4 6.5 18.2 7.5 18 8.7L17.2 11"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Olive leaf */}
          <Path
            d="M10.2 14.8C11.2 13.2 13.2 12.8 14.5 13.5C13.6 15.1 11.6 15.5 10.2 14.8Z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );

    case 'NA_VODI':
      // Clean minimalist water droplet outline
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 3.5C12 3.5 6 10.2 6 14.5C6 17.8 8.7 20.5 12 20.5C15.3 20.5 18 17.8 18 14.5C18 10.2 12 3.5 12 3.5Z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M9.3 14.8C9.3 16.4 10.5 17.6 12 17.8"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
        </Svg>
      );

    case 'SUHOJEDENJE':
      // Minimalist wheat stalk / bread ear outline
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Line x1="12" y1="4" x2="12" y2="20.5" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <Path
            d="M12 7.5C9.5 7.5 8 6 8 4.5C10.5 4.5 12 6 12 7.5ZM12 7.5C14.5 7.5 16 6 16 4.5C13.5 4.5 12 6 12 7.5Z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M12 11.8C9.2 11.8 7.5 10.2 7.5 8.5C10.3 8.5 12 10.1 12 11.8ZM12 11.8C14.8 11.8 16.5 10.2 16.5 8.5C13.7 8.5 12 10.1 12 11.8Z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M12 16C9.2 16 7.5 14.4 7.5 12.7C10.3 12.7 12 14.3 12 16ZM12 16C14.8 16 16.5 14.4 16.5 12.7C13.7 12.7 12 14.3 12 16Z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );

    case 'STROGI_POST':
      // Clean 3-bar Orthodox Cross outline
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Line x1="12" y1="3" x2="12" y2="21" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <Line x1="9.2" y1="6" x2="14.8" y2="6" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <Line x1="6.8" y1="9.8" x2="17.2" y2="9.8" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <Line x1="9" y1="15.2" x2="15" y2="17.4" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
  }
};

export interface FastingBadgeProps {
  type: FastType;
  compact?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

export const FastingBadge: React.FC<FastingBadgeProps> = ({ type, compact = false, onPress, style }) => {
  const { theme, t } = useApp();
  const { stroke, bg } = fastAccentColor(type, theme);
  const label = t(compact ? FAST_SHORT_LABELS[type] : FAST_LABELS[type]);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.badge,
        {
          backgroundColor: bg,
          borderColor: stroke + '40',
          opacity: pressed ? 0.78 : 1,
        },
        compact && styles.badgeCompact,
        style,
      ]}
    >
      <View style={[styles.iconCircle, { backgroundColor: theme.surface }]}>
        <FastingGlyph type={type} size={compact ? 15 : 18} color={stroke} />
      </View>
      <Text style={[styles.badgeText, { color: theme.textPrimary }, compact && styles.badgeTextCompact]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 12,
    borderRadius: 999,
    borderWidth: 1,
    gap: 8,
  },
  badgeCompact: {
    paddingVertical: 4,
    paddingLeft: 4,
    paddingRight: 9,
    gap: 6,
  },
  iconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    letterSpacing: 0.2,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  badgeTextCompact: {
    fontSize: 11.5,
  },
});

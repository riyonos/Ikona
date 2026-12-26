/**
 * Cathedral Top Bar ("Икона")
 *
 * Clean, centered header bar:
 * - Left: Orthodox cross emblem + centered app title ("ИКОНА" / "IKONA") with no subtitle.
 * - Right: Minimalist user icon button (no text label) that opens the Profile sheet.
 */
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import { UI_STRINGS } from '../i18n/strings';
import { FONTS } from '../theme/theme';
import { OrthodoxCrossIcon } from './OrthodoxCrossIcon';

const UserProfileIcon: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="8" r="3.8" stroke={color} strokeWidth={1.8} />
    <Path
      d="M5 19.5C5 16.2 8.1 14 12 14C15.9 14 19 16.2 19 19.5"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </Svg>
);

export interface CathedralTopBarProps {
  title?: string;
}

export const CathedralTopBar: React.FC<CathedralTopBarProps> = ({ title }) => {
  const { theme, t, openProfile } = useApp();

  return (
    <View style={[styles.bar, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
      <View style={styles.brandRow}>
        <View style={[styles.crossBadge, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
          <OrthodoxCrossIcon color={theme.gold} />
        </View>
        <Text style={[styles.brandTitle, { color: theme.textPrimary }]}>
          {title ?? t(UI_STRINGS.appTitle)}
        </Text>
      </View>

      <Pressable
        onPress={openProfile}
        style={[styles.userIconBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
        accessibilityRole="button"
        accessibilityLabel={t({ sr: 'Профил', en: 'Profile' })}
      >
        <UserProfileIcon color={theme.textPrimary} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56,
    borderBottomWidth: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  crossBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 18,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  userIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

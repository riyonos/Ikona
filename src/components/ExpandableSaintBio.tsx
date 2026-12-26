/**
 * Expandable Saint Biography Card Component (`ExpandableSaintBio`)
 *
 * Implements a fixed-size preview within the parent card that can be
 * smoothly expanded by the user to read the full, long-form factual biography /
 * summary of the saint or feast of the day.
 */
import React, { useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  UIManager,
  View,
  type ViewStyle,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import type { Bi } from '../data/types';
import { FONTS } from '../theme/theme';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export interface ExpandableSaintBioProps {
  title?: Bi;
  bio: Bi;
  style?: ViewStyle;
  collapsedLines?: number;
}

export const ExpandableSaintBio: React.FC<ExpandableSaintBioProps> = ({
  title,
  bio,
  style,
  collapsedLines = 3,
}) => {
  const { theme, t } = useApp();
  const [expanded, setExpanded] = useState(false);

  const bioText = t(bio);
  // All authentic bios are long, but ensure toggle button is always rendered for consistent height
  const isLong = true;

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded((prev) => !prev);
  };

  const headerLabel = title
    ? t(title)
    : t({ sr: 'О ПРАЗНИКУ И ЖИТИЈЕ СВЕТИТЕЉА', en: 'ABOUT THE FEAST & SAINT BIOGRAPHY' });

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.bg,
          borderColor: theme.border,
        },
        style,
      ]}
    >
      <View style={styles.headerRow}>
        <Text style={[styles.sectionLabel, { color: theme.gold }]}>
          {headerLabel}
        </Text>
      </View>

      <Text
        style={[
          styles.bioBody,
          { color: theme.textPrimary },
          !expanded && styles.collapsedBioBody,
        ]}
        numberOfLines={expanded ? undefined : collapsedLines}
      >
        {bioText}
      </Text>

      {isLong && (
        <Pressable
          onPress={toggleExpand}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={({ pressed }) => [
            styles.toggleBtn,
            {
              backgroundColor: theme.surfaceElevated,
              borderColor: theme.goldBorder,
              opacity: pressed ? 0.78 : 1,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel={
            expanded
              ? t({ sr: 'Сажми житије', en: 'Show Less' })
              : t({ sr: 'Прочитај цело житије', en: 'Read Full Biography' })
          }
        >
          <Text style={[styles.toggleBtnText, { color: theme.gold }]}>
            {expanded
              ? t({ sr: 'Сажми', en: 'Show Less' })
              : t({ sr: 'Прочитај више', en: 'Read More' })}
          </Text>
          <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
            <Path
              d={expanded ? 'M6 15L12 9L18 15' : 'M6 9L12 15L18 9'}
              stroke={theme.gold}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionLabel: {
    fontFamily: FONTS.sansBold,
    fontSize: 10.5,
    letterSpacing: 0.8,
    includeFontPadding: false,
  },
  bioBody: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 20.5,
    includeFontPadding: false,
  },
  collapsedBioBody: {
    minHeight: 62,
  },
  toggleBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
    marginTop: 2,
  },
  toggleBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    letterSpacing: 0.2,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});

/**
 * "Digital Cathedral" Minimalism — Theme & Typography tokens.
 *
 * Dark Mode (Default/Hero):
 *   - Primary Background: Deep Obsidian (#121214)
 *   - Elevated Surface / Cards: Matte Charcoal (#1C1C1F) with 1px subtle borders (#2C2C30)
 *   - Primary Accent: Muted Champagne / Byzantine Gold (#D4AF37)
 *   - Secondary Accent: Soft Liturgical Slate (#7A9A95)
 *   - Crveno Slovo: Deep Liturgical Crimson (#C8102E)
 *   - Text Primary: Warm Alabaster (#F4F4F6), Text Secondary: Muted Stone (#9A9AA0)
 *
 * Light Mode:
 *   - Primary Background: Warm Alabaster (#FAF8F5)
 *   - Surface Cards: (#FFFFFF), Border: (#E5E4DF)
 *   - Primary Accent: (#B58E24), Crveno Slovo: (#B80D27), Text Primary: (#18181B)
 */

import type { ViewStyle } from 'react-native';

export type ThemeMode = 'dark' | 'light';
export type ThemePreference = 'system' | 'dark' | 'light';

export interface ThemeColors {
  mode: ThemeMode;
  bg: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  gold: string;
  goldSoft: string;
  goldBorder: string;
  slate: string;
  slateSoft: string;
  crimson: string;
  crimsonSoft: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  pillBg: string;
  cardShadow: ViewStyle;
}

export const DARK_THEME: ThemeColors = {
  mode: 'dark',
  bg: '#121214',
  surface: '#1C1C1F',
  surfaceElevated: '#232328',
  border: '#2C2C30',
  gold: '#D4AF37',
  goldSoft: 'rgba(212, 175, 55, 0.12)',
  goldBorder: 'rgba(212, 175, 55, 0.25)',
  slate: '#7A9A95',
  slateSoft: 'rgba(122, 154, 149, 0.14)',
  crimson: '#C8102E',
  crimsonSoft: 'rgba(200, 16, 46, 0.15)',
  textPrimary: '#F4F4F6',
  textSecondary: '#9A9AA0',
  textMuted: '#686870',
  pillBg: '#1C1C1F',
  cardShadow: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 3,
  },
};

export const LIGHT_THEME: ThemeColors = {
  mode: 'light',
  bg: '#F3EFE7',
  surface: '#FFFFFF',
  surfaceElevated: '#EBE5DC',
  border: '#DDD6CB',
  gold: '#B58E24',
  goldSoft: 'rgba(181, 142, 36, 0.11)',
  goldBorder: 'rgba(181, 142, 36, 0.28)',
  slate: '#587873',
  slateSoft: 'rgba(88, 120, 115, 0.12)',
  crimson: '#B80D27',
  crimsonSoft: 'rgba(184, 13, 39, 0.11)',
  textPrimary: '#18181B',
  textSecondary: '#5E5E66',
  textMuted: '#8C8C94',
  pillBg: '#EDE7DE',
  cardShadow: {
    shadowColor: '#2B261F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.09,
    shadowRadius: 7,
    elevation: 2.5,
  },
};

export const FONTS = {
  sansRegular: 'Inter_400Regular',
  sansMedium: 'Inter_500Medium',
  sansSemiBold: 'Inter_600SemiBold',
  sansBold: 'Inter_700Bold',
  serifRegular: 'Inter_400Regular',
  serifSemiBold: 'Inter_600SemiBold',
  serifBold: 'Inter_700Bold',
  serifItalic: 'Inter_500Medium',
} as const;

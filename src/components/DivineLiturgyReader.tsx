/**
 * Interactive Divine Liturgy Reader Component
 *
 * "The Divine Liturgy Prayer Book : English, Church Slavonic & Serbian
 * of St. John Chrysostom", Compiled by V. Rev. Bozidar Dragicevich (1922–2002).
 *
 * Features:
 * - Tri-lingual mode (All 3 languages stacked parallel) and dedicated single-language modes (SR, CS, EN).
 * - Church Slavonic phonetic guide toggle (matching Fr. Dragicevich's diaspora choir transliterations).
 * - Movement quick-jump selector (Catechumens, Faithful, Anaphora, Communion, Supplemental).
 * - Liturgical role badges: Priest (Свештеник), Deacon (Ђакон), Choir (Хор/Народ), Rubrics (Напомене).
 * - Instant full-text search across all 3 languages.
 * - Dynamic font sizing and warm contrast support.
 */

import React, { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import {
  DIVINE_LITURGY_METADATA,
  DIVINE_LITURGY_MOVEMENTS,
  type LiturgyMovement,
  type LiturgyRole,
} from '../data/divineLiturgy';
import type { Bi } from '../data/types';
import { FONTS } from '../theme/theme';
import { OrthodoxCrossIcon } from './OrthodoxCrossIcon';

export type LiturgyLangMode = 'all3' | 'sr' | 'cs' | 'en';

export const LITURGY_LANG_OPTIONS: {
  id: LiturgyLangMode;
  label: Bi;
  desc: Bi;
}[] = [
  {
    id: 'all3',
    label: { sr: 'Сва 3 језика (паралелно)', en: 'All 3 Languages (Parallel)' },
    desc: {
      sr: 'Српски, црквенословенски и енглески паралелно',
      en: 'Serbian, Church Slavonic & English stacked parallel',
    },
  },
  {
    id: 'sr',
    label: { sr: 'Српски језик', en: 'Serbian' },
    desc: {
      sr: 'Савремени богослужбени српски превод',
      en: 'Contemporary Serbian liturgical translation',
    },
  },
  {
    id: 'cs',
    label: { sr: 'Црквенословенски', en: 'Church Slavonic' },
    desc: {
      sr: 'Традиционални црквенословенски текст',
      en: 'Traditional Church Slavonic liturgical text',
    },
  },
  {
    id: 'en',
    label: { sr: 'Енглески језик', en: 'English' },
    desc: {
      sr: 'Превод протојереја Божидара Драгићевића',
      en: 'Translation by V. Rev. Bozidar Dragicevich',
    },
  },
];

const SearchIconSvg: React.FC<{ color: string; size?: number }> = ({ color, size = 15 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="11" cy="11" r="7" stroke={color} strokeWidth={1.8} />
    <Line x1="16.5" y1="16.5" x2="21.5" y2="21.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

const ClearCloseSvg: React.FC<{ color: string; size?: number }> = ({ color, size = 14 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line x1="6" y1="6" x2="18" y2="18" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Line x1="6" y1="18" x2="18" y2="6" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const DivineLiturgyReader: React.FC = () => {
  const { theme, t, readerFontSize, setReaderFontSize } = useApp();

  const [langMode, setLangMode] = useState<LiturgyLangMode>('all3');
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [selectedMovementId, setSelectedMovementId] = useState<string | 'all'>('all');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showPhonetic, setShowPhonetic] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedLangOption = useMemo(
    () => LITURGY_LANG_OPTIONS.find((opt) => opt.id === langMode) ?? LITURGY_LANG_OPTIONS[0],
    [langMode]
  );

  const selectedMovement = useMemo(() => {
    if (selectedMovementId === 'all') return null;
    return DIVINE_LITURGY_MOVEMENTS.find((m) => m.id === selectedMovementId) || null;
  }, [selectedMovementId]);

  const selectedTitle = selectedMovement
    ? `${selectedMovement.number}. ${t(selectedMovement.title)}`
    : t({ sr: 'Све радње (Цела Литургија)', en: 'All Movements (Complete Liturgy)' });

  const toggleLangDropdown = () => {
    setIsLangDropdownOpen((prev) => {
      if (!prev) setIsDropdownOpen(false);
      return !prev;
    });
  };

  const toggleSectionDropdown = () => {
    setIsDropdownOpen((prev) => {
      if (!prev) setIsLangDropdownOpen(false);
      return !prev;
    });
  };

  // Filter movements and items based on search query and selected movement
  const displayedMovements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return DIVINE_LITURGY_MOVEMENTS.map((mov) => {
      if (selectedMovementId !== 'all' && mov.id !== selectedMovementId) {
        return null;
      }

      if (!q) return mov;

      const filteredSub = mov.subsections
        .map((sub) => {
          const matchingItems = sub.items.filter((item) => {
            return (
              item.sr.toLowerCase().includes(q) ||
              item.en.toLowerCase().includes(q) ||
              item.cs.toLowerCase().includes(q) ||
              (item.csPhonetic && item.csPhonetic.toLowerCase().includes(q)) ||
              (item.rubric &&
                (item.rubric.sr.toLowerCase().includes(q) ||
                  item.rubric.en.toLowerCase().includes(q)))
            );
          });

          if (matchingItems.length > 0) {
            return { ...sub, items: matchingItems };
          }
          return null;
        })
        .filter(Boolean) as LiturgyMovement['subsections'];

      if (filteredSub.length > 0) {
        return { ...mov, subsections: filteredSub };
      }
      return null;
    }).filter(Boolean) as LiturgyMovement[];
  }, [selectedMovementId, searchQuery]);

  const getRoleBadge = (role: LiturgyRole) => {
    switch (role) {
      case 'priest':
        return {
          label: { sr: 'СВЕШТЕНИК', en: 'PRIEST', cs: 'ИЕРЕЙ' },
          bg: theme.goldSoft,
          border: theme.goldBorder,
          text: theme.gold,
        };
      case 'deacon':
        return {
          label: { sr: 'ЂАКОН', en: 'DEACON', cs: 'ДИАКОН' },
          bg: 'rgba(224, 150, 40, 0.14)',
          border: 'rgba(224, 150, 40, 0.35)',
          text: '#E09628',
        };
      case 'choir':
        return {
          label: { sr: 'ХОР И НАРОД', en: 'CHOIR & PEOPLE', cs: 'ЛИК И ЛЮДИЕ' },
          bg: theme.slateSoft,
          border: theme.slate,
          text: theme.slate,
        };
      case 'rubric':
      default:
        return {
          label: { sr: 'НАПОМЕНА', en: 'RUBRIC', cs: 'УСТАВ' },
          bg: 'rgba(154, 154, 160, 0.12)',
          border: 'rgba(154, 154, 160, 0.25)',
          text: theme.textSecondary,
        };
    }
  };

  return (
    <View style={styles.container}>
      {/* ── Book Hero Card ── */}
      <View style={[styles.heroCard, { backgroundColor: theme.surface, borderColor: theme.goldBorder }]}>
        <View style={styles.heroTopRow}>
          <View style={[styles.crossBadge, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
            <OrthodoxCrossIcon color={theme.gold} width={18} height={22} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.heroEditionTag, { color: theme.gold }]}>
              {t(DIVINE_LITURGY_METADATA.edition)}
            </Text>
            <Text style={[styles.heroBookTitle, { color: theme.textPrimary }]}>
              {t(DIVINE_LITURGY_METADATA.title)}
            </Text>
          </View>
        </View>

        <Text style={[styles.heroCompilerText, { color: theme.gold }]}>
          {t(DIVINE_LITURGY_METADATA.compiler)}
        </Text>

        <Text style={[styles.heroDescText, { color: theme.textSecondary }]}>
          {t(DIVINE_LITURGY_METADATA.description)}
        </Text>
      </View>

      {/* ── Language Mode Dropdown ── */}
      <View style={styles.dropdownWrapper}>
        <Pressable
          onPress={toggleLangDropdown}
          style={[
            styles.dropdownTrigger,
            {
              backgroundColor: theme.surface,
              borderColor: isLangDropdownOpen ? theme.gold : theme.border,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel={t({ sr: 'Изабери језик Литургије', en: 'Select Liturgy Language' })}
        >
          <View style={styles.dropdownTriggerLeft} pointerEvents="none">
            <Text style={[styles.dropdownTriggerEyebrow, { color: theme.gold }]}>
              {t({ sr: 'ЈЕЗИК ЛИТУРГИЈЕ', en: 'LITURGY LANGUAGE' })}
            </Text>
            <Text
              style={[styles.dropdownTriggerTitle, { color: theme.textPrimary }]}
              numberOfLines={1}
            >
              {t(selectedLangOption.label)}
            </Text>
          </View>
          <View
            style={[
              styles.dropdownChevronWrap,
              { backgroundColor: isLangDropdownOpen ? theme.goldSoft : theme.bg },
            ]}
            pointerEvents="none"
          >
            <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
              <Path
                d={isLangDropdownOpen ? 'M18 15L12 9L6 15' : 'M6 9L12 15L18 9'}
                stroke={theme.gold}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>
        </Pressable>

        {isLangDropdownOpen && (
          <View
            style={[
              styles.dropdownMenu,
              {
                backgroundColor: theme.surface,
                borderColor: theme.goldBorder,
              },
              theme.cardShadow,
            ]}
          >
            {LITURGY_LANG_OPTIONS.map((opt, idx) => {
              const isSelected = langMode === opt.id;
              return (
                <Pressable
                  key={opt.id}
                  onPress={() => {
                    setLangMode(opt.id);
                    setIsLangDropdownOpen(false);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={t(opt.label)}
                  style={[
                    styles.dropdownItem,
                    idx > 0 && { borderTopWidth: 1, borderTopColor: theme.border },
                    isSelected && { backgroundColor: theme.goldSoft },
                  ]}
                >
                  <View style={styles.dropdownItemTextCol} pointerEvents="none">
                    <Text
                      style={[
                        styles.dropdownItemTitle,
                        { color: isSelected ? theme.gold : theme.textPrimary },
                      ]}
                    >
                      {t(opt.label)}
                    </Text>
                    <Text
                      style={[
                        styles.dropdownItemSubtitle,
                        { color: theme.textSecondary },
                      ]}
                      numberOfLines={1}
                    >
                      {t(opt.desc)}
                    </Text>
                  </View>
                  {isSelected && (
                    <Text style={[styles.dropdownCheckmark, { color: theme.gold }]} pointerEvents="none">✓</Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        )}
      </View>

      {/* ── CS Latin Phonetics Checkbox & Font Sizing Row ── */}
      <View style={styles.phoneticsAndFontRow}>
        <Pressable
          onPress={() => {
            if (langMode === 'all3' || langMode === 'cs') {
              setShowPhonetic((prev) => !prev);
            }
          }}
          hitSlop={8}
          disabled={langMode !== 'all3' && langMode !== 'cs'}
          style={[
            styles.checkboxRow,
            (langMode !== 'all3' && langMode !== 'cs') && { opacity: 0.38 },
          ]}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: showPhonetic }}
          accessibilityLabel={t({ sr: 'ЦС латинична фонетика', en: 'CS Latin Phonetics' })}
        >
          <View
            style={[
              styles.checkboxBox,
              {
                borderColor: showPhonetic && (langMode === 'all3' || langMode === 'cs') ? theme.gold : theme.border,
                backgroundColor: showPhonetic && (langMode === 'all3' || langMode === 'cs') ? theme.goldSoft : theme.surface,
              },
            ]}
            pointerEvents="none"
          >
            {showPhonetic && (langMode === 'all3' || langMode === 'cs') && (
              <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M20 6L9 17L4 12"
                  stroke={theme.gold}
                  strokeWidth={2.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            )}
          </View>
          <Text
            style={[
              styles.checkboxLabel,
              {
                color: showPhonetic && (langMode === 'all3' || langMode === 'cs')
                  ? theme.textPrimary
                  : theme.textSecondary,
              },
            ]}
            pointerEvents="none"
          >
            {t({ sr: 'ЦС латинична фонетика', en: 'CS Latin Phonetics' })}
          </Text>
        </Pressable>

        <View style={[styles.fontSizeGroup, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Pressable
            onPress={() => setReaderFontSize(Math.max(14, readerFontSize - 1))}
            style={styles.fontSizeBtn}
            accessibilityLabel="Decrease font size"
          >
            <Text style={[styles.fontSizeBtnText, { color: theme.textSecondary }]}>A−</Text>
          </Pressable>
          <Text style={[styles.fontSizeVal, { color: theme.gold }]}>{readerFontSize}</Text>
          <Pressable
            onPress={() => setReaderFontSize(Math.min(26, readerFontSize + 1))}
            style={styles.fontSizeBtn}
            accessibilityLabel="Increase font size"
          >
            <Text style={[styles.fontSizeBtnText, { color: theme.textSecondary }]}>A+</Text>
          </Pressable>
        </View>
      </View>

      {/* ── Search within Divine Liturgy ── */}
      <View style={[styles.searchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <SearchIconSvg color={theme.textMuted} size={16} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder={t({
            sr: 'Претражи Литургију (српски, црквенослов., енглески)...',
            en: 'Search Liturgy (Serbian, Slavonic, English)...',
          })}
          placeholderTextColor={theme.textMuted}
          style={[styles.searchInput, { color: theme.textPrimary }]}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
            <ClearCloseSvg color={theme.textMuted} size={14} />
          </Pressable>
        )}
      </View>

      {/* ── Liturgy Section Dropdown ── */}
      <View style={styles.dropdownWrapper}>
        <Pressable
          onPress={toggleSectionDropdown}
          style={[
            styles.dropdownTrigger,
            {
              backgroundColor: theme.surface,
              borderColor: isDropdownOpen ? theme.gold : theme.border,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel={t({ sr: 'Изабери део Литургије', en: 'Select Liturgy Section' })}
        >
          <View style={styles.dropdownTriggerLeft} pointerEvents="none">
            <Text style={[styles.dropdownTriggerEyebrow, { color: theme.gold }]}>
              {t({ sr: 'ДЕО ЛИТУРГИЈЕ', en: 'LITURGY SECTION' })}
            </Text>
            <Text
              style={[styles.dropdownTriggerTitle, { color: theme.textPrimary }]}
              numberOfLines={1}
            >
              {selectedTitle}
            </Text>
          </View>
          <View
            style={[
              styles.dropdownChevronWrap,
              { backgroundColor: isDropdownOpen ? theme.goldSoft : theme.bg },
            ]}
            pointerEvents="none"
          >
            <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
              <Path
                d={isDropdownOpen ? 'M18 15L12 9L6 15' : 'M6 9L12 15L18 9'}
                stroke={theme.gold}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>
        </Pressable>

        {isDropdownOpen && (
          <View
            style={[
              styles.dropdownMenu,
              {
                backgroundColor: theme.surface,
                borderColor: theme.goldBorder,
              },
              theme.cardShadow,
            ]}
          >
            {/* Option 1: All Movements */}
            <Pressable
              onPress={() => {
                setSelectedMovementId('all');
                setIsDropdownOpen(false);
              }}
              accessibilityRole="button"
              accessibilityLabel={t({ sr: 'Све радње (Цела Литургија)', en: 'All Movements (Complete Liturgy)' })}
              style={[
                styles.dropdownItem,
                selectedMovementId === 'all' && { backgroundColor: theme.goldSoft },
              ]}
            >
              <View style={styles.dropdownItemTextCol} pointerEvents="none">
                <Text
                  style={[
                    styles.dropdownItemTitle,
                    { color: selectedMovementId === 'all' ? theme.gold : theme.textPrimary },
                  ]}
                >
                  {t({ sr: 'Све радње (Цела Литургија)', en: 'All Movements (Complete Liturgy)' })}
                </Text>
              </View>
              {selectedMovementId === 'all' && (
                <Text style={[styles.dropdownCheckmark, { color: theme.gold }]} pointerEvents="none">✓</Text>
              )}
            </Pressable>

            {/* Options 2-6: Individual Movements */}
            {DIVINE_LITURGY_MOVEMENTS.map((mov) => {
              const isSelected = selectedMovementId === mov.id;
              return (
                <Pressable
                  key={mov.id}
                  onPress={() => {
                    setSelectedMovementId(mov.id);
                    setIsDropdownOpen(false);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`${mov.number}. ${t(mov.title)}`}
                  style={[
                    styles.dropdownItem,
                    { borderTopWidth: 1, borderTopColor: theme.border },
                    isSelected && { backgroundColor: theme.goldSoft },
                  ]}
                >
                  <View style={styles.dropdownItemTextCol} pointerEvents="none">
                    <Text
                      style={[
                        styles.dropdownItemNumber,
                        { color: isSelected ? theme.gold : theme.textSecondary },
                      ]}
                    >
                      {t({ sr: `ДЕО ${mov.number}`, en: `PART ${mov.number}` })}
                    </Text>
                    <Text
                      style={[
                        styles.dropdownItemTitle,
                        { color: isSelected ? theme.gold : theme.textPrimary },
                      ]}
                    >
                      {mov.number}. {t(mov.title)}
                    </Text>
                    <Text
                      style={[
                        styles.dropdownItemSubtitle,
                        { color: theme.textSecondary },
                      ]}
                      numberOfLines={1}
                    >
                      {t(mov.subtitle)}
                    </Text>
                  </View>
                  {isSelected && (
                    <Text style={[styles.dropdownCheckmark, { color: theme.gold }]} pointerEvents="none">✓</Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        )}
      </View>

      {/* ── Render Movements & Subsections ── */}
      {displayedMovements.map((mov) => (
        <View key={mov.id} style={styles.movementContainer}>
          {/* Movement Header Banner */}
          <View style={[styles.movementBanner, { backgroundColor: theme.surfaceElevated, borderColor: theme.goldBorder }]}>
            <Text style={[styles.movementBannerNumber, { color: theme.gold }]}>
              {t({ sr: `ДЕО ${mov.number}`, en: `PART ${mov.number}` })}
            </Text>
            <Text style={[styles.movementBannerTitle, { color: theme.textPrimary }]}>
              {t(mov.title)}
            </Text>
            <Text style={[styles.movementBannerSubtitle, { color: theme.textSecondary }]}>
              {t(mov.subtitle)}
            </Text>
          </View>

          {/* Subsections & Dialogue Items */}
          {mov.subsections.map((sub) => (
            <View key={sub.id} style={styles.subsectionBlock}>
              <View style={styles.subsectionHeader}>
                <View style={[styles.subsectionDivider, { backgroundColor: theme.goldBorder }]} />
                <Text style={[styles.subsectionTitle, { color: theme.gold }]}>
                  {t(sub.title)}
                </Text>
                <View style={[styles.subsectionDivider, { backgroundColor: theme.goldBorder }]} />
              </View>

              {sub.items.map((item) => {
                const badge = getRoleBadge(item.role);

                return (
                  <View
                    key={item.id}
                    style={[
                      styles.itemCard,
                      {
                        backgroundColor: theme.surface,
                        borderColor: item.role === 'priest' ? theme.goldBorder : theme.border,
                      },
                    ]}
                  >
                    {/* Role Badge and Rubric */}
                    <View style={styles.itemMetaRow}>
                      <View
                        style={[
                          styles.roleBadge,
                          { backgroundColor: badge.bg, borderColor: badge.border },
                        ]}
                      >
                        <Text style={[styles.roleBadgeText, { color: badge.text }]}>
                          {t(badge.label)}
                        </Text>
                      </View>
                    </View>

                    {item.rubric && (
                      <View style={[styles.rubricBox, { borderLeftColor: theme.gold }]}>
                        <Text style={[styles.rubricText, { color: theme.textSecondary }]}>
                          {t(item.rubric)}
                        </Text>
                      </View>
                    )}

                    {/* Content rendering based on language mode */}
                    {langMode === 'all3' && (
                      <View style={styles.all3Stack}>
                        {/* 1. Serbian */}
                        <View style={styles.langBlock}>
                          <Text style={[styles.langLabel, { color: theme.gold }]}>
                            Српски (Serbian):
                          </Text>
                          <Text
                            style={[
                              styles.liturgyText,
                              {
                                color: theme.textPrimary,
                                fontSize: readerFontSize,
                                lineHeight: readerFontSize * 1.5,
                              },
                            ]}
                          >
                            {item.sr}
                          </Text>
                        </View>

                        {/* 2. Church Slavonic */}
                        <View style={styles.langBlock}>
                          <Text style={[styles.langLabel, { color: '#E09628' }]}>
                            Церковнославянскій (Church Slavonic):
                          </Text>
                          <Text
                            style={[
                              styles.liturgyText,
                              styles.slavonicText,
                              {
                                color: theme.textPrimary,
                                fontSize: readerFontSize * 0.98,
                                lineHeight: readerFontSize * 1.5,
                              },
                            ]}
                          >
                            {item.cs}
                          </Text>
                          {showPhonetic && item.csPhonetic && (
                            <Text
                              style={[
                                styles.phoneticText,
                                {
                                  color: theme.slate,
                                  fontSize: Math.max(12, readerFontSize * 0.85),
                                  lineHeight: readerFontSize * 1.35,
                                },
                              ]}
                            >
                              {item.csPhonetic}
                            </Text>
                          )}
                        </View>

                        {/* 3. English */}
                        <View style={styles.langBlock}>
                          <Text style={[styles.langLabel, { color: theme.slate }]}>
                            English:
                          </Text>
                          <Text
                            style={[
                              styles.liturgyText,
                              {
                                color: theme.textSecondary,
                                fontSize: readerFontSize * 0.94,
                                lineHeight: readerFontSize * 1.48,
                              },
                            ]}
                          >
                            {item.en}
                          </Text>
                        </View>
                      </View>
                    )}

                    {langMode === 'sr' && (
                      <Text
                        style={[
                          styles.liturgyText,
                          {
                            color: theme.textPrimary,
                            fontSize: readerFontSize,
                            lineHeight: readerFontSize * 1.52,
                          },
                        ]}
                      >
                        {item.sr}
                      </Text>
                    )}

                    {langMode === 'cs' && (
                      <View>
                        <Text
                          style={[
                            styles.liturgyText,
                            styles.slavonicText,
                            {
                              color: theme.textPrimary,
                              fontSize: readerFontSize,
                              lineHeight: readerFontSize * 1.54,
                            },
                          ]}
                        >
                          {item.cs}
                        </Text>
                        {showPhonetic && item.csPhonetic && (
                          <Text
                            style={[
                              styles.phoneticText,
                              {
                                color: theme.slate,
                                fontSize: Math.max(13, readerFontSize * 0.88),
                                lineHeight: readerFontSize * 1.38,
                              },
                            ]}
                          >
                            {item.csPhonetic}
                          </Text>
                        )}
                      </View>
                    )}

                    {langMode === 'en' && (
                      <Text
                        style={[
                          styles.liturgyText,
                          {
                            color: theme.textPrimary,
                            fontSize: readerFontSize,
                            lineHeight: readerFontSize * 1.52,
                          },
                        ]}
                      >
                        {item.en}
                      </Text>
                    )}
                  </View>
                );
              })}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 24,
  },
  heroCard: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 14,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  crossBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEditionTag: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  heroBookTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 16.5,
    letterSpacing: -0.2,
  },
  heroCompilerText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12.5,
    marginBottom: 6,
  },
  heroDescText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    lineHeight: 17,
  },
  phoneticsAndFontRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    gap: 12,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 6,
    flexShrink: 1,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxLabel: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12.5,
  },
  fontSizeGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  fontSizeBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  fontSizeBtnText: {
    fontFamily: FONTS.sansBold,
    fontSize: 12,
  },
  fontSizeVal: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    minWidth: 20,
    textAlign: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 14,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    padding: 0,
  },
  dropdownWrapper: {
    marginBottom: 16,
  },
  dropdownTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
  },
  dropdownTriggerLeft: {
    flex: 1,
    marginRight: 10,
  },
  dropdownTriggerEyebrow: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  dropdownTriggerTitle: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13.5,
  },
  dropdownChevronWrap: {
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropdownMenu: {
    marginTop: 6,
    borderRadius: 10,
    borderWidth: 1,
    overflow: 'hidden',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  dropdownItemTextCol: {
    flex: 1,
    marginRight: 12,
  },
  dropdownItemNumber: {
    fontFamily: FONTS.sansBold,
    fontSize: 9.5,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  dropdownItemTitle: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13.5,
  },
  dropdownItemSubtitle: {
    fontFamily: FONTS.sansRegular,
    fontSize: 11.5,
    marginTop: 2,
  },
  dropdownCheckmark: {
    fontFamily: FONTS.sansBold,
    fontSize: 15,
  },
  movementContainer: {
    marginBottom: 20,
  },
  movementBanner: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 14,
  },
  movementBannerNumber: {
    fontFamily: FONTS.sansBold,
    fontSize: 10.5,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  movementBannerTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 17,
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  movementBannerSubtitle: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
  },
  subsectionBlock: {
    marginBottom: 16,
  },
  subsectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 12,
  },
  subsectionDivider: {
    flex: 1,
    height: 1,
  },
  subsectionTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 13.5,
    letterSpacing: 0.2,
    textAlign: 'center',
  },
  itemCard: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
  itemMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
  },
  roleBadgeText: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    letterSpacing: 0.6,
  },
  rubricBox: {
    borderLeftWidth: 2.5,
    paddingLeft: 10,
    marginBottom: 10,
  },
  rubricText: {
    fontFamily: FONTS.serifItalic,
    fontSize: 12,
    lineHeight: 17,
    fontStyle: 'italic',
  },
  all3Stack: {
    gap: 12,
  },
  langBlock: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(150, 150, 150, 0.15)',
    paddingBottom: 8,
  },
  langLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 0.4,
    marginBottom: 3,
  },
  liturgyText: {
    fontFamily: FONTS.sansRegular,
  },
  slavonicText: {
    fontFamily: FONTS.serifRegular,
  },
  phoneticText: {
    fontFamily: FONTS.sansRegular,
    marginTop: 4,
    fontStyle: 'italic',
  },
});

/**
 * Tab 4: Saints Index ("Светитељи / Saints")
 *
 * Full-text searchable index of all Saints throughout the liturgical year
 * with portrait icons, date header (Gregorian red/primary + Julian muted, no weekday),
 * Saint title, Feast/Slava rank subtitle, fasting rule icon on the right,
 * and butter-smooth AnimatedAccordion expandable biographies with 1-tap Day Detail.
 */
import React, { useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';
import { AnimatedAccordion } from '../../components/AnimatedAccordion';
import { BottomSheet } from '../../components/BottomSheet';
import { FastingGlyph } from '../../components/FastingIcons';
import { useApp } from '../../context/AppContext';
import type { Bi, FeastRank, SaintCategory, SaintEntry } from '../../data/types';
import { jdnToGregorian, julianToJdn, todayJdn } from '../../engine/dates';
import { resolveFast } from '../../engine/fasting';
import { ALL_SAINTS } from '../../engine/liturgicalDay';
import { MONTHS_SHORT, UI_STRINGS } from '../../i18n/strings';
import { SaintIconFrame } from '../../services/IconographyService';
import { FONTS } from '../../theme/theme';

const BookLineIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 15 }) => (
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

const FilterIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 18 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line x1="4" y1="7" x2="20" y2="7" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="7" y1="12" x2="17" y2="12" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="10" y1="17" x2="14" y2="17" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

const RANK_FILTERS: { key: FeastRank | 'all'; label: Bi }[] = [
  { key: 'all', label: { sr: 'Сви дани', en: 'All Days' } },
  { key: 'great', label: { sr: 'Велики празници', en: 'Great Feasts' } },
  { key: 'red', label: { sr: 'Црвено слово', en: 'Red Letter' } },
  { key: 'black', label: { sr: 'Обични дани', en: 'Regular' } },
];

const CATEGORY_FILTERS: { key: SaintCategory | 'all'; label: Bi }[] = [
  { key: 'all', label: { sr: 'Све категорије', en: 'All Categories' } },
  { key: 'lord', label: { sr: 'Господњи', en: 'Lord' } },
  { key: 'theotokos', label: { sr: 'Богородични', en: 'Theotokos' } },
  { key: 'baptist', label: { sr: 'Крститељ', en: 'Baptist' } },
  { key: 'angels', label: { sr: 'Анђели', en: 'Angels' } },
  { key: 'prophet', label: { sr: 'Пророци', en: 'Prophets' } },
  { key: 'apostle', label: { sr: 'Апостоли', en: 'Apostles' } },
  { key: 'hierarch', label: { sr: 'Јерарси', en: 'Hierarchs' } },
  { key: 'martyr', label: { sr: 'Мученици', en: 'Martyrs' } },
  { key: 'greatmartyr', label: { sr: 'Великомученици', en: 'Great Martyrs' } },
  { key: 'venerable', label: { sr: 'Преподобни', en: 'Venerable' } },
  { key: 'unmercenary', label: { sr: 'Бесребреници', en: 'Unmercenaries' } },
  { key: 'equal', label: { sr: 'Равноапостолни', en: 'Equal to Apostles' } },
  { key: 'righteous', label: { sr: 'Праведни', en: 'Righteous' } },
  { key: 'women', label: { sr: 'Свете жене', en: 'Holy Women' } },
];

export default function SaintsScreen() {
  const { theme, t, openDayDetail, openFastingSheet } = useApp();

  const [query, setQuery] = useState('');
  const [onlySlave, setOnlySlave] = useState(false);
  const [selectedRank, setSelectedRank] = useState<FeastRank | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<SaintCategory | 'all'>('all');
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [expandedSaintId, setExpandedSaintId] = useState<string | null>(null);
  const listRef = useRef<FlatList<SaintEntry>>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const collapsedHeightsRef = useRef<Record<string, number>>({});

  const activeFilterCount =
    (onlySlave ? 1 : 0) +
    (selectedRank !== 'all' ? 1 : 0) +
    (selectedCategory !== 'all' ? 1 : 0);

  const resetFilters = () => {
    setOnlySlave(false);
    setSelectedRank('all');
    setSelectedCategory('all');
  };

  const curYear = useMemo(() => jdnToGregorian(todayJdn()).y, []);

  // Sort saints chronologically through the civil year (Jan 1 -> Dec 31 Gregorian)
  const sortedSaints = useMemo(() => {
    return [...ALL_SAINTS].sort((a, b) => {
      const gA = jdnToGregorian(julianToJdn(curYear, a.jm, a.jd));
      const gB = jdnToGregorian(julianToJdn(curYear, b.jm, b.jd));
      if (gA.m !== gB.m) return gA.m - gB.m;
      if (gA.d !== gB.d) return gA.d - gB.d;
      return (b.priority ?? 0) - (a.priority ?? 0);
    });
  }, [curYear]);

  const filteredSaints = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedSaints.filter((s) => {
      if (onlySlave && !s.slava) return false;
      if (selectedRank === 'great' && s.rank !== 'great') return false;
      if (selectedRank === 'red' && s.rank !== 'red' && s.rank !== 'great') return false;
      if (selectedRank === 'black' && s.rank !== 'black') return false;
      if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
      if (!q) return true;
      const g = jdnToGregorian(julianToJdn(curYear, s.jm, s.jd));
      return (
        t(s.name).toLowerCase().includes(q) ||
        s.name.sr.toLowerCase().includes(q) ||
        s.name.en.toLowerCase().includes(q) ||
        (s.slavaName && t(s.slavaName).toLowerCase().includes(q)) ||
        (s.slavaName && s.slavaName.sr.toLowerCase().includes(q)) ||
        `${g.d}.${g.m}`.includes(q) ||
        `${s.jd}.${s.jm}`.includes(q)
      );
    });
  }, [sortedSaints, query, onlySlave, selectedRank, selectedCategory, curYear, t]);

  const handleToggleSaint = (id: string, index: number) => {
    const isOpening = expandedSaintId !== id;
    setExpandedSaintId(isOpening ? id : null);
    if (scrollTimerRef.current) {
      clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }
    if (isOpening) {
      scrollTimerRef.current = setTimeout(() => {
        // Compute exact pixel offset from measured collapsed row heights above this card
        // so FlatList never mis-estimates with an expanded card's height and jumps.
        let offset = 0;
        for (let i = 0; i < index; i++) {
          const item = filteredSaints[i];
          offset += (collapsedHeightsRef.current[item.id] ?? 92) + 10;
        }
        listRef.current?.scrollToOffset({
          offset,
          animated: true,
        });
      }, 240);
    }
  };

  const renderSaintItem = ({ item: saint, index }: { item: SaintEntry; index: number }) => {
    const jdn = julianToJdn(curYear, saint.jm, saint.jd);
    const greg = jdnToGregorian(jdn);
    const fast = resolveFast(jdn, { rank: saint.rank });
    const isExpanded = expandedSaintId === saint.id;
    const isCrveno = saint.rank === 'red' || saint.rank === 'great';

    return (
      <View
        onLayout={(e) => {
          if (!isExpanded) {
            collapsedHeightsRef.current[saint.id] = e.nativeEvent.layout.height;
          }
        }}
        style={[
          styles.saintRowCard,
          {
            backgroundColor: isExpanded ? theme.surfaceElevated : theme.surface,
            borderColor: isExpanded
              ? theme.gold
              : isCrveno
                ? theme.crimson + '40'
                : theme.border,
          },
          theme.cardShadow,
        ]}
      >
        <Pressable onPress={() => handleToggleSaint(saint.id, index)} style={styles.saintTopRow}>
          {/* Left: Portrait Saint Icon Frame */}
          <SaintIconFrame saint={saint} size={50} />

          {/* Middle Column */}
          <View style={styles.saintTextCol}>
            {/* Top Row: Gregorian Date (red if Crveno Slovo) + Julian Date in muted gray (no weekday) */}
            <View style={styles.dateHeaderRow}>
              <Text style={[styles.dateGregText, { color: isCrveno ? theme.crimson : theme.textPrimary }]}>
                {greg.d}. {t(MONTHS_SHORT[greg.m - 1])}
              </Text>
              <Text style={[styles.dateJulText, { color: theme.textMuted }]}>
                ({saint.jd}. {t(MONTHS_SHORT[saint.jm - 1])})
              </Text>
              {saint.slava && (
                <View style={[styles.slavaTagBadge, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
                  <Text style={[styles.slavaTagText, { color: theme.gold }]}>
                    {t({ sr: 'КРСНА СЛАВА', en: 'SLAVA' })}
                  </Text>
                </View>
              )}
            </View>

            {/* Title: Saint Name */}
            <Text
              style={[
                styles.saintName,
                { color: isCrveno ? theme.crimson : theme.textPrimary },
              ]}
              numberOfLines={isExpanded ? undefined : 2}
            >
              {t(saint.name)}
            </Text>

            {/* Subtitle: Feast rank */}
            {saint.rank === 'great' ? (
              <Text style={[styles.saintSubtitle, { color: theme.crimson }]}>
                {t(UI_STRINGS.greatFeast)}
              </Text>
            ) : saint.rank === 'red' ? (
              <Text style={[styles.saintSubtitle, { color: theme.crimson }]}>
                {t(UI_STRINGS.crvenoSlovo)}
              </Text>
            ) : null}
          </View>

          {/* Right Column: Fasting Icon Button */}
          <View style={styles.rightTagWrap}>
            <Pressable
              onPress={() => openFastingSheet({ jdn, fast })}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              style={[
                styles.fastingIconBtn,
                {
                  backgroundColor: theme.surfaceElevated,
                  borderColor: theme.border,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel={t(fast.reason)}
            >
              <FastingGlyph type={fast.type} size={20} />
            </Pressable>
          </View>
        </Pressable>

        {/* Butter-smooth AnimatedAccordion Body */}
        <AnimatedAccordion expanded={isExpanded}>
          <View style={[styles.expandedBioWrap, { borderTopColor: theme.border }]}>
            <Text style={[styles.expandedBioText, { color: saint.life ? theme.textPrimary : theme.textMuted }]}>
              {saint.life
                ? t(saint.life)
                : t({
                    sr: 'Детаљно житије овог светитеља тренутно није доступно.',
                    en: 'A detailed biography for this saint is not available yet.',
                  })}
            </Text>
            <View style={styles.expandedActionRow}>
              <Pressable
                onPress={() => openDayDetail(jdn)}
                style={[styles.openDayBtn, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}
              >
                <BookLineIcon color={theme.gold} size={15} />
                <Text numberOfLines={1} style={[styles.openDayBtnText, { color: theme.gold }]}>
                  {t({ sr: 'Читања и Пролог дана', en: 'Full Day Readings' })}
                </Text>
              </Pressable>
            </View>
          </View>
        </AnimatedAccordion>
      </View>
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      <View style={styles.headerArea}>
        <View style={styles.searchRow}>
          <View
            style={[
              styles.searchContainer,
              { backgroundColor: theme.surface, borderColor: theme.border },
              theme.cardShadow,
            ]}
          >
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={t({
                sr: 'Претрага',
                en: 'Search',
              })}
              placeholderTextColor={theme.textMuted}
              style={[styles.searchInput, { color: theme.textPrimary }]}
            />
            {query.length > 0 && (
              <Pressable
                onPress={() => setQuery('')}
                hitSlop={8}
                style={styles.searchClearBtn}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
              >
                <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                  <Path d="M18 6L6 18M6 6L18 18" stroke={theme.textSecondary} strokeWidth={2.2} strokeLinecap="round" />
                </Svg>
              </Pressable>
            )}
          </View>

          <Pressable
            onPress={() => setFilterSheetOpen(true)}
            style={[
              styles.filterBtn,
              {
                backgroundColor: activeFilterCount > 0 ? theme.goldSoft : theme.surface,
                borderColor: activeFilterCount > 0 ? theme.gold : theme.border,
              },
              theme.cardShadow,
            ]}
            accessibilityRole="button"
            accessibilityLabel={t({ sr: 'Филтери', en: 'Filters' })}
          >
            <FilterIcon color={activeFilterCount > 0 ? theme.gold : theme.textSecondary} size={18} />
            {activeFilterCount > 0 && (
              <View style={[styles.filterBadgeDot, { backgroundColor: theme.gold }]}>
                <Text style={styles.filterBadgeDotText}>{activeFilterCount}</Text>
              </View>
            )}
          </Pressable>
        </View>
      </View>

      {/* Unified Filter Bottom Sheet (grab bar + no scroll + no top-right Close) */}
      <BottomSheet visible={filterSheetOpen} onClose={() => setFilterSheetOpen(false)}>
        <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>
          {t({ sr: 'Филтери светитеља', en: 'Filter Saints' })}
        </Text>

        {/* Krsna Slava Filter */}
        <View style={styles.modalSection}>
          <Text style={[styles.modalSectionLabel, { color: theme.textSecondary }]}>
            {t({ sr: 'КРСНА СЛАВА', en: 'KRSNA SLAVA' })}
          </Text>
          <View style={styles.chipWrap}>
            <Pressable
              onPress={() => setOnlySlave((v) => !v)}
              style={[
                styles.modalChip,
                {
                  backgroundColor: onlySlave ? theme.goldSoft : theme.bg,
                  borderColor: onlySlave ? theme.gold : theme.border,
                },
              ]}
            >
              <Text
                numberOfLines={1}
                style={[styles.modalChipText, { color: onlySlave ? theme.gold : theme.textSecondary }]}
              >
                {t({ sr: 'Само крсне славе', en: 'Krsne Slave only' })}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Feast Rank Filter */}
        <View style={styles.modalSection}>
          <Text style={[styles.modalSectionLabel, { color: theme.textSecondary }]}>
            {t({ sr: 'РАНГ ПРАЗНИКА', en: 'FEAST RANK' })}
          </Text>
          <View style={styles.chipWrap}>
            {RANK_FILTERS.map((opt) => {
              const active = selectedRank === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => setSelectedRank(opt.key)}
                  style={[
                    styles.modalChip,
                    {
                      backgroundColor: active ? theme.goldSoft : theme.bg,
                      borderColor: active ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    numberOfLines={1}
                    style={[styles.modalChipText, { color: active ? theme.gold : theme.textSecondary }]}
                  >
                    {t(opt.label)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Saint Category Filter */}
        <View style={styles.modalSection}>
          <Text style={[styles.modalSectionLabel, { color: theme.textSecondary }]}>
            {t({ sr: 'КАТЕГОРИЈА', en: 'CATEGORY' })}
          </Text>
          <View style={styles.chipWrap}>
            {CATEGORY_FILTERS.map((opt) => {
              const active = selectedCategory === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => setSelectedCategory(opt.key)}
                  style={[
                    styles.modalChip,
                    {
                      backgroundColor: active ? theme.goldSoft : theme.bg,
                      borderColor: active ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    numberOfLines={1}
                    style={[styles.modalChipText, { color: active ? theme.gold : theme.textSecondary }]}
                  >
                    {t(opt.label)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.modalFooter}>
          <Pressable
            onPress={resetFilters}
            style={[styles.modalSecondaryBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
          >
            <Text numberOfLines={1} style={[styles.modalSecondaryBtnText, { color: theme.textPrimary }]}>
              {t({ sr: 'Поништи', en: 'Reset' })}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setFilterSheetOpen(false)}
            style={[styles.modalPrimaryBtn, { backgroundColor: theme.gold }]}
          >
            <Text numberOfLines={1} style={styles.modalPrimaryBtnText}>
              {t({
                sr: `Прикажи (${filteredSaints.length})`,
                en: `Show (${filteredSaints.length})`,
              })}
            </Text>
          </Pressable>
        </View>
      </BottomSheet>

      <FlatList
        ref={listRef}
        data={filteredSaints}
        keyExtractor={(item) => item.id}
        renderItem={renderSaintItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        initialNumToRender={16}
        maxToRenderPerBatch={20}
        windowSize={7}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>
              {t({ sr: 'Нема резултата', en: 'No results' })}
            </Text>
          </View>
        }
        onScrollToIndexFailed={(info) => {
          listRef.current?.scrollToOffset({
            offset: info.averageItemLength * info.index,
            animated: true,
          });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  headerArea: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    gap: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    paddingVertical: 0,
    paddingHorizontal: 0,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  searchClearBtn: {
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadgeDot: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadgeDotText: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    color: '#121214',
    includeFontPadding: false,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: '78%',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderTopWidth: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 16,
    includeFontPadding: false,
  },
  modalResetText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
  },
  modalBody: {
    padding: 18,
    gap: 18,
  },
  modalSection: {
    gap: 8,
  },
  modalSectionLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.8,
    includeFontPadding: false,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  modalChip: {
    paddingHorizontal: 11,
    height: 31,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalChipText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    includeFontPadding: false,
  },
  modalFooter: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 6,
  },
  emptyWrap: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 14,
    includeFontPadding: false,
  },
  modalSecondaryBtn: {
    height: 44,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSecondaryBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13.5,
    includeFontPadding: false,
  },
  modalPrimaryBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalPrimaryBtnText: {
    fontFamily: FONTS.sansBold,
    fontSize: 13.5,
    color: '#121214',
    includeFontPadding: false,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 36,
    gap: 10,
  },
  saintRowCard: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  saintTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 12,
  },
  saintTextCol: {
    flex: 1,
    justifyContent: 'center',
    gap: 2,
  },
  dateHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateGregText: {
    fontFamily: FONTS.sansBold,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  dateJulText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  slavaTagBadge: {
    paddingHorizontal: 5,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slavaTagText: {
    fontFamily: FONTS.sansBold,
    fontSize: 8.5,
    letterSpacing: 0.5,
    includeFontPadding: false,
  },
  saintName: {
    fontFamily: FONTS.sansBold,
    fontSize: 14.5,
    lineHeight: 19,
    includeFontPadding: false,
  },
  saintSubtitle: {
    fontFamily: FONTS.sansMedium,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  rightTagWrap: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  fastingIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expandedBioWrap: {
    borderTopWidth: 1,
    padding: 12,
    gap: 8,
  },
  expandedBioText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    includeFontPadding: false,
  },
  expandedActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  openDayBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
  },
  openDayBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});

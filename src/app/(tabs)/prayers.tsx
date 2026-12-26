/**
 * Tab 3: Context-Aware Prayer Book & Hymns ("Молитвеник и Тропари")
 *
 * - Time-of-Day Smart Surface: Surfaces Morning Prayers (Јутарње молитве) in the AM,
 *   Evening Prayers (Вечерње молитве) at night, plus today's Troparion & Kontakion.
 * - Mode Buttons: Side-by-side buttons for "Prayer Book" and "Troparia & Kontakia",
 *   plus a dedicated Bookmark Ribbon SVG button for Saved prayers.
 * - Reader Mode: Adjustable font size, line height, and warm night-reading contrast.
 */
import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Svg, { Circle, Ellipse, Line, Path } from 'react-native-svg';
import { DivineLiturgyReader } from '../../components/DivineLiturgyReader';
import { useApp } from '../../context/AppContext';
import { HYMNS } from '../../data/hymns';
import { PRAYERS } from '../../data/prayers';
import type { Bi, Hymn, Prayer, PrayerCategory } from '../../data/types';
import { localizeBi, type AppScript } from '../../i18n/transliterate';
import { FONTS } from '../../theme/theme';

type SectionMode = 'prayers' | 'liturgy' | 'hymns' | 'bookmarks';

const BookmarkRibbonIcon: React.FC<{ color: string; filled?: boolean; size?: number }> = ({
  color,
  filled = false,
  size = 18,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M6.5 4.5C6.5 3.7 7.2 3 8 3H16C16.8 3 17.5 3.7 17.5 4.5V20.5L12 16.5L6.5 20.5V4.5Z"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={filled ? color : 'none'}
    />
  </Svg>
);

const GlobeIcon: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.7} />
    <Ellipse cx="12" cy="12" rx="4" ry="9" stroke={color} strokeWidth={1.5} />
    <Line x1="3.5" y1="12" x2="20.5" y2="12" stroke={color} strokeWidth={1.5} />
  </Svg>
);

const READER_SCRIPT_OPTIONS: { key: AppScript; label: string }[] = [
  { key: 'en', label: 'English' },
  { key: 'sr-Cyrl', label: 'Српски (ћирилица)' },
  { key: 'sr-Latn', label: 'Srpski (latinica)' },
];

const SCRIPT_BADGE_LABELS: Record<AppScript, string> = {
  en: 'EN',
  'sr-Cyrl': 'ЋИР',
  'sr-Latn': 'LAT',
};

const WarmMoonIcon: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20.4 14.8A8.5 8.5 0 0 1 9.2 3.6A8.5 8.5 0 1 0 20.4 14.8Z"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const PRAYER_CATEGORIES: { key: PrayerCategory | 'all'; label: Bi }[] = [
  { key: 'all', label: { sr: 'Све молитве', en: 'All Prayers' } },
  { key: 'morning', label: { sr: 'Јутарње', en: 'Morning' } },
  { key: 'evening', label: { sr: 'Вечерње', en: 'Evening' } },
  { key: 'daily', label: { sr: 'Основне', en: 'Daily' } },
  { key: 'communion_pre', label: { sr: 'Пред причешће', en: 'Pre-Communion' } },
  { key: 'communion_post', label: { sr: 'После причешћа', en: 'Post-Communion' } },
  { key: 'family', label: { sr: 'За породицу и славу', en: 'Family & Slava' } },
  { key: 'akathist', label: { sr: 'Акатисти', en: 'Akathists' } },
  { key: 'canon', label: { sr: 'Канони', en: 'Canons' } },
];

export default function PrayersScreen() {
  const {
    theme,
    script,
    t,
    bookmarkedPrayers,
    toggleBookmarkPrayer,
    readerFontSize,
    setReaderFontSize,
    readerWarmContrast,
    setReaderWarmContrast,
  } = useApp();

  const [section, setSection] = useState<SectionMode>('prayers');
  const [selectedCategory, setSelectedCategory] = useState<PrayerCategory | 'all'>('all');
  const [selectedTone, setSelectedTone] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePrayer, setActivePrayer] = useState<Prayer | null>(null);
  const [activeHymn, setActiveHymn] = useState<Hymn | null>(null);
  const [readerScriptOverride, setReaderScriptOverride] = useState<AppScript | null>(null);
  const [showReaderLangDialog, setShowReaderLangDialog] = useState(false);

  const activeReaderScript: AppScript = readerScriptOverride ?? script;
  const rt = (bi: Bi) => localizeBi(bi, activeReaderScript);
  const closeReader = () => {
    setActivePrayer(null);
    setActiveHymn(null);
    setReaderScriptOverride(null);
    setShowReaderLangDialog(false);
  };

  const filteredPrayers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRAYERS.filter((p) => {
      if (section === 'bookmarks' && !bookmarkedPrayers.includes(p.id)) return false;
      if (section === 'prayers' && selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        t(p.title).toLowerCase().includes(q) ||
        t(p.text).toLowerCase().includes(q) ||
        p.title.sr.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q)
      );
    });
  }, [section, selectedCategory, searchQuery, bookmarkedPrayers, t]);

  const filteredHymns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HYMNS.filter((h) => {
      if (selectedTone !== null && h.tone !== selectedTone) return false;
      if (!q) return true;
      return (
        t(h.feast).toLowerCase().includes(q) ||
        t(h.text).toLowerCase().includes(q) ||
        h.feast.sr.toLowerCase().includes(q) ||
        h.feast.en.toLowerCase().includes(q)
      );
    });
  }, [selectedTone, searchQuery, t]);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Section Buttons: Scrollable full-name tabs + Fixed Saved Bookmark button */}
      <View style={styles.sectionButtonsRow}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.sectionScrollContent}
          style={styles.sectionScrollWrap}
        >
          <Pressable
            onPress={() => setSection('prayers')}
            style={[
              styles.sectionMainBtn,
              {
                backgroundColor: section === 'prayers' ? theme.goldSoft : theme.surface,
                borderColor: section === 'prayers' ? theme.gold : theme.border,
              },
            ]}
          >
            <Text
              numberOfLines={1}
              style={[styles.sectionMainBtnText, { color: section === 'prayers' ? theme.gold : theme.textSecondary }]}
            >
              {t({ sr: 'Молитвослов', en: 'Prayer Book' })}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setSection('liturgy')}
            style={[
              styles.sectionMainBtn,
              {
                backgroundColor: section === 'liturgy' ? theme.goldSoft : theme.surface,
                borderColor: section === 'liturgy' ? theme.gold : theme.border,
              },
            ]}
          >
            <Text
              numberOfLines={1}
              style={[styles.sectionMainBtnText, { color: section === 'liturgy' ? theme.gold : theme.textSecondary }]}
            >
              {t({ sr: 'Литургија', en: 'Liturgy' })}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setSection('hymns')}
            style={[
              styles.sectionMainBtn,
              {
                backgroundColor: section === 'hymns' ? theme.goldSoft : theme.surface,
                borderColor: section === 'hymns' ? theme.gold : theme.border,
              },
            ]}
          >
            <Text
              numberOfLines={1}
              style={[styles.sectionMainBtnText, { color: section === 'hymns' ? theme.gold : theme.textSecondary }]}
            >
              {t({ sr: 'Тропари', en: 'Troparia' })}
            </Text>
          </Pressable>
        </ScrollView>

        <Pressable
          onPress={() => setSection(section === 'bookmarks' ? 'prayers' : 'bookmarks')}
          style={[
            styles.bookmarkSymbolBtn,
            {
              backgroundColor: section === 'bookmarks' ? theme.goldSoft : theme.surface,
              borderColor: section === 'bookmarks' ? theme.gold : theme.border,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel={t({ sr: 'Сачуване молитве', en: 'Saved Prayers' })}
        >
          <BookmarkRibbonIcon
            color={section === 'bookmarks' ? theme.gold : theme.textSecondary}
            filled={section === 'bookmarks'}
            size={18}
          />
        </Pressable>
      </View>

      {/* Divine Liturgy Section */}
      {section === 'liturgy' && <DivineLiturgyReader />}

      {section !== 'liturgy' && (
        <View
          style={[
            styles.searchContainer,
            { backgroundColor: theme.surface, borderColor: theme.border },
            theme.cardShadow,
          ]}
        >
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={t({ sr: 'Претражи молитве, тропаре, светитеље...', en: 'Search prayers, troparia, saints...' })}
            placeholderTextColor={theme.textMuted}
            style={[styles.searchInput, { color: theme.textPrimary }]}
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery('')}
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
      )}

      {/* Category or Tone Filters */}
      {section === 'prayers' && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {PRAYER_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <Pressable
                key={cat.key}
                onPress={() => setSelectedCategory(cat.key)}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: active ? theme.goldSoft : theme.surface,
                    borderColor: active ? theme.gold : theme.border,
                  },
                ]}
              >
                <Text numberOfLines={1} style={[styles.filterChipText, { color: active ? theme.gold : theme.textSecondary }]}>
                  {t(cat.label)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}

      {section === 'hymns' && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          <Pressable
            onPress={() => setSelectedTone(null)}
            style={[
              styles.filterChip,
              {
                backgroundColor: selectedTone === null ? theme.goldSoft : theme.surface,
                borderColor: selectedTone === null ? theme.gold : theme.border,
              },
            ]}
          >
            <Text style={[styles.filterChipText, { color: selectedTone === null ? theme.gold : theme.textSecondary }]}>
              {t({ sr: 'Сви гласови', en: 'All Tones' })}
            </Text>
          </Pressable>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((tone) => {
            const active = selectedTone === tone;
            return (
              <Pressable
                key={tone}
                onPress={() => setSelectedTone(tone)}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: active ? theme.goldSoft : theme.surface,
                    borderColor: active ? theme.gold : theme.border,
                  },
                ]}
              >
                <Text numberOfLines={1} style={[styles.filterChipText, { color: active ? theme.gold : theme.textSecondary }]}>
                  {t({ sr: `Глас ${tone}.`, en: `Tone ${tone}` })}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}

      {/* Prayers List */}
      {(section === 'prayers' || section === 'bookmarks') && (
        <View style={styles.listStack}>
          {filteredPrayers.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 36 }}>
              <Text style={{ fontFamily: FONTS.sansMedium, fontSize: 14, color: theme.textMuted }}>
                {t({ sr: 'Нема резултата', en: 'No results' })}
              </Text>
            </View>
          ) : (
            filteredPrayers.map((prayer) => {
            const saved = bookmarkedPrayers.includes(prayer.id);
            return (
              <Pressable
                key={prayer.id}
                onPress={() => setActivePrayer(prayer)}
                style={[styles.itemCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
              >
                <View style={styles.itemHeaderRow}>
                  <Text style={[styles.itemTitle, { color: theme.textPrimary }]}>{t(prayer.title)}</Text>
                  <Pressable onPress={() => toggleBookmarkPrayer(prayer.id)} hitSlop={8} style={styles.bookmarkHit}>
                    <BookmarkRibbonIcon color={saved ? theme.gold : theme.textMuted} filled={saved} size={18} />
                  </Pressable>
                </View>
                {prayer.source && (
                  <Text style={[styles.itemMeta, { color: theme.gold }]}>{t(prayer.source)}</Text>
                )}
                <Text style={[styles.itemPreview, { color: theme.textSecondary }]} numberOfLines={3}>
                  {t(prayer.text)}
                </Text>
              </Pressable>
            );
          })
          )}
        </View>
      )}

      {/* Hymns List */}
      {section === 'hymns' && (
        <View style={styles.listStack}>
          {filteredHymns.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 36 }}>
              <Text style={{ fontFamily: FONTS.sansMedium, fontSize: 14, color: theme.textMuted }}>
                {t({ sr: 'Нема резултата', en: 'No results' })}
              </Text>
            </View>
          ) : (
            filteredHymns.map((hymn) => (
            <Pressable
              key={hymn.id}
              onPress={() => setActiveHymn(hymn)}
              style={[styles.itemCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
            >
              <View style={styles.itemHeaderRow}>
                <Text style={[styles.itemTitle, { color: theme.textPrimary }]}>{t(hymn.feast)}</Text>
                <View style={[styles.toneBadge, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
                  <Text numberOfLines={1} style={[styles.toneBadgeText, { color: theme.gold }]}>
                    {hymn.kind === 'troparion' ? t({ sr: 'Тропар', en: 'Troparion' }) : t({ sr: 'Кондак', en: 'Kontakion' })} • {t({ sr: 'Гл.', en: 'Tone' })} {hymn.tone}
                  </Text>
                </View>
              </View>
              <Text style={[styles.itemPreview, { color: theme.textPrimary }]} numberOfLines={3}>
                {t(hymn.text)}
              </Text>
            </Pressable>
          ))
          )}
        </View>
      )}

      {/* Distraction-Free Reader Modal */}
      <Modal
        visible={Boolean(activePrayer || activeHymn)}
        transparent
        animationType="slide"
        onRequestClose={closeReader}
      >
        <View style={styles.readerBackdrop}>
          <View
            style={[
              styles.readerSheet,
              {
                backgroundColor: readerWarmContrast ? '#191612' : theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            {/* Reader Controls Bar */}
            <View style={[styles.readerToolbar, { borderBottomColor: theme.border }]}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.fontControls}
              >
                <Pressable
                  onPress={() => setReaderFontSize(readerFontSize - 2)}
                  style={[styles.toolBtn, { borderColor: theme.border, backgroundColor: theme.bg }]}
                >
                  <Text style={[styles.toolBtnText, { color: theme.textPrimary }]}>A−</Text>
                </Pressable>
                <Pressable
                  onPress={() => setReaderFontSize(readerFontSize + 2)}
                  style={[styles.toolBtn, { borderColor: theme.border, backgroundColor: theme.bg }]}
                >
                  <Text style={[styles.toolBtnText, { color: theme.textPrimary }]}>A+</Text>
                </Pressable>
                <Pressable
                  onPress={() => setReaderWarmContrast(!readerWarmContrast)}
                  style={[
                    styles.toolBtn,
                    {
                      borderColor: readerWarmContrast ? theme.gold : theme.border,
                      backgroundColor: readerWarmContrast ? theme.goldSoft : theme.bg,
                    },
                  ]}
                >
                  <WarmMoonIcon color={readerWarmContrast ? theme.gold : theme.textSecondary} />
                  <Text numberOfLines={1} style={[styles.toolBtnText, { color: readerWarmContrast ? theme.gold : theme.textSecondary }]}>
                    {t({ sr: 'Топло', en: 'Warm' })}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setShowReaderLangDialog(true)}
                  style={[
                    styles.toolBtn,
                    {
                      borderColor: readerScriptOverride ? theme.gold : theme.border,
                      backgroundColor: readerScriptOverride ? theme.goldSoft : theme.bg,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Select reading language"
                >
                  <GlobeIcon color={readerScriptOverride ? theme.gold : theme.textSecondary} />
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.toolBtnText,
                      { color: readerScriptOverride ? theme.gold : theme.textPrimary },
                    ]}
                  >
                    {SCRIPT_BADGE_LABELS[activeReaderScript]}
                  </Text>
                </Pressable>
              </ScrollView>

              <Pressable
                onPress={closeReader}
                style={[styles.closeReaderBtn, { backgroundColor: theme.gold }]}
              >
                <Text numberOfLines={1} style={styles.closeReaderText}>{t({ sr: 'Затвори', en: 'Close' })}</Text>
              </Pressable>
            </View>

            <ScrollView contentContainerStyle={styles.readerScroll}>
              {activePrayer && (
                <>
                  <Text style={[styles.readerTitle, { color: readerWarmContrast ? '#F4EADB' : theme.textPrimary }]}>
                    {rt(activePrayer.title)}
                  </Text>
                  {activePrayer.source && (
                    <Text style={[styles.readerSource, { color: theme.gold }]}>{rt(activePrayer.source)}</Text>
                  )}
                  <Text
                    style={[
                      styles.readerBody,
                      {
                        fontSize: readerFontSize,
                        lineHeight: Math.round(readerFontSize * 1.48),
                        color: readerWarmContrast ? '#F4EADB' : theme.textPrimary,
                      },
                    ]}
                  >
                    {rt(activePrayer.text)}
                  </Text>
                </>
              )}

              {activeHymn && (
                <>
                  <Text style={[styles.readerSource, { color: theme.gold }]}>
                    {activeHymn.kind === 'troparion' ? rt({ sr: 'Тропар', en: 'Troparion' }) : rt({ sr: 'Кондак', en: 'Kontakion' })} • {rt({ sr: 'Глас', en: 'Tone' })} {activeHymn.tone}.
                  </Text>
                  <Text style={[styles.readerTitle, { color: readerWarmContrast ? '#F4EADB' : theme.textPrimary }]}>
                    {rt(activeHymn.feast)}
                  </Text>
                  <Text
                    style={[
                      styles.readerBody,
                      {
                        fontSize: readerFontSize,
                        lineHeight: Math.round(readerFontSize * 1.48),
                        color: readerWarmContrast ? '#F4EADB' : theme.textPrimary,
                      },
                    ]}
                  >
                    {rt(activeHymn.text)}
                  </Text>
                </>
              )}
            </ScrollView>

            {showReaderLangDialog && (
              <Pressable
                style={styles.langDialogBackdrop}
                onPress={() => setShowReaderLangDialog(false)}
              >
                <Pressable
                  style={[
                    styles.langDialogCard,
                    { backgroundColor: theme.surface, borderColor: theme.border },
                  ]}
                  onPress={() => {}}
                >
                  <Text style={[styles.langDialogTitle, { color: theme.textPrimary }]}>
                    {t({ sr: 'Језик', en: 'Language' })}
                  </Text>
                  <View style={styles.langDialogList}>
                    {READER_SCRIPT_OPTIONS.map((opt) => {
                      const active = activeReaderScript === opt.key;
                      return (
                        <Pressable
                          key={opt.key}
                          onPress={() => {
                            setReaderScriptOverride(opt.key === script ? null : opt.key);
                            setShowReaderLangDialog(false);
                          }}
                          style={[
                            styles.langDialogOption,
                            {
                              backgroundColor: active ? theme.goldSoft : theme.bg,
                              borderColor: active ? theme.gold : theme.border,
                            },
                          ]}
                        >
                          <Text
                            numberOfLines={1}
                            style={[
                              styles.langDialogOptionText,
                              { color: active ? theme.gold : theme.textPrimary },
                            ]}
                          >
                            {opt.label}
                          </Text>
                          {active && (
                            <Text style={[styles.langDialogCheck, { color: theme.gold }]}>✓</Text>
                          )}
                        </Pressable>
                      );
                    })}
                  </View>
                </Pressable>
              </Pressable>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 36 },
  sectionButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionScrollWrap: {
    flex: 1,
  },
  sectionScrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionMainBtn: {
    height: 42,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    flexShrink: 0,
  },
  sectionMainBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  bookmarkSymbolBtn: {
    width: 42,
    height: 42,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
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
  filterScroll: { gap: 8, paddingVertical: 2 },
  filterChip: {
    paddingHorizontal: 12,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChipText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  listStack: { gap: 10 },
  itemCard: { borderRadius: 14, borderWidth: 1, padding: 14, gap: 6 },
  itemHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  itemTitle: { fontFamily: FONTS.sansBold, fontSize: 16.5, flex: 1, includeFontPadding: false },
  bookmarkHit: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  itemMeta: { fontFamily: FONTS.sansSemiBold, fontSize: 11.5, includeFontPadding: false },
  itemPreview: { fontFamily: FONTS.sansRegular, fontSize: 14, lineHeight: 20, includeFontPadding: false },
  toneBadge: {
    paddingHorizontal: 8,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toneBadgeText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  readerBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.78)', justifyContent: 'flex-end' },
  readerSheet: { height: '88%', borderTopLeftRadius: 24, borderTopRightRadius: 24, borderTopWidth: 1 },
  readerToolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56,
    borderBottomWidth: 1,
  },
  fontControls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  toolBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 11,
    height: 34,
    borderRadius: 8,
    borderWidth: 1,
    gap: 5,
  },
  toolBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  closeReaderBtn: {
    paddingHorizontal: 14,
    height: 34,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeReaderText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    color: '#121214',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  readerScroll: { padding: 20, gap: 12, paddingBottom: 40 },
  readerTitle: { fontFamily: FONTS.sansBold, fontSize: 21, lineHeight: 27, includeFontPadding: false },
  readerSource: { fontFamily: FONTS.sansSemiBold, fontSize: 12.5, includeFontPadding: false },
  readerBody: { fontFamily: FONTS.sansRegular, includeFontPadding: false },
  langDialogBackdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  langDialogCard: {
    width: '100%',
    maxWidth: 300,
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  langDialogTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 16,
    includeFontPadding: false,
  },
  langDialogList: {
    gap: 8,
  },
  langDialogOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 11,
    borderWidth: 1,
  },
  langDialogOptionText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    includeFontPadding: false,
  },
  langDialogCheck: {
    fontFamily: FONTS.sansBold,
    fontSize: 15,
    includeFontPadding: false,
  },
});

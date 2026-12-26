/**
 * Tab: Slava ("Слава" — Dedicated Family Krsna Slava, Traditions & Tracker)
 *
 * Dedicated tab for:
 * - Family Krsna Slava hero card with icon, countdown days, and Troparion/Kontakion modal.
 * - Slava preparation interactive checklist (Wheat/Koljivo, Bread/Kolač, Candle, Censer, Wine, List).
 * - Friends & Family Slava Tracker with searchable guest saint picker.
 * - Serbian Orthodox Slava customs & traditions guide.
 */
import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';
import { AnimatedAccordion } from '../../components/AnimatedAccordion';
import { useApp, type SlavaChecklistState } from '../../context/AppContext';
import { HYMNS } from '../../data/hymns';
import type { Bi } from '../../data/types';
import {
  jdnToGregorian,
  julianToJdn,
  todayJdn,
} from '../../engine/dates';
import { ALL_SAINTS, KRSNE_SLAVE } from '../../engine/liturgicalDay';
import { formatDayMonth, formatYMD } from '../../i18n/strings';
import { SaintIconFrame } from '../../services/IconographyService';
import { FONTS } from '../../theme/theme';

const CHECKLIST_ITEMS: { key: keyof SlavaChecklistState; label: Bi }[] = [
  { key: 'zito', label: { sr: 'Славско жито (кољиво)', en: 'Slava Wheat (Koljivo)' } },
  { key: 'kolac', label: { sr: 'Славски колач', en: 'Festive Slava Bread (Kolač)' } },
  { key: 'sveca', label: { sr: 'Воштана славска свећа', en: 'Beeswax Slava Candle' } },
  { key: 'tamjan', label: { sr: 'Тамјан, брикет и кадионица', en: 'Frankincense & Censer' } },
  { key: 'vino', label: { sr: 'Црвено вино', en: 'Red Wine' } },
  { key: 'spisak', label: { sr: 'Списак имена за освећење и госте', en: 'Family Names & Guest List' } },
];

export default function SlavaScreen() {
  const {
    theme,
    script,
    t,
    mySlavaId,
    openProfile,
    checklist,
    toggleChecklistItem,
    taggedSlave,
    addTaggedSlava,
    removeTaggedSlava,
  } = useApp();

  const today = useMemo(() => todayJdn(), []);
  const [showSlavaHymnModal, setShowSlavaHymnModal] = useState(false);
  const [showFriendSlavaModal, setShowFriendSlavaModal] = useState(false);
  const [friendSlavaSearch, setFriendSlavaSearch] = useState('');
  const [traditionsExpanded, setTraditionsExpanded] = useState(false);

  // Guest tagger inputs
  const [guestName, setGuestName] = useState('');
  const [guestSaintId, setGuestSaintId] = useState('');
  const [guestNote, setGuestNote] = useState('');

  const curYear = useMemo(() => jdnToGregorian(today).y, [today]);

  const mySlavaSaint = useMemo(
    () =>
      mySlavaId
        ? KRSNE_SLAVE.find((s) => s.id === mySlavaId) ?? ALL_SAINTS.find((s) => s.id === mySlavaId) ?? null
        : null,
    [mySlavaId],
  );

  const guestSaint = useMemo(
    () =>
      guestSaintId
        ? KRSNE_SLAVE.find((s) => s.id === guestSaintId) ?? ALL_SAINTS.find((s) => s.id === guestSaintId) ?? null
        : null,
    [guestSaintId],
  );

  // Calculate next occurrence of My Family Slava and countdown days
  const nextSlavaJdn = useMemo(() => {
    if (!mySlavaSaint) return null;
    let candidate = julianToJdn(curYear, mySlavaSaint.jm, mySlavaSaint.jd);
    if (candidate < today) {
      candidate = julianToJdn(curYear + 1, mySlavaSaint.jm, mySlavaSaint.jd);
    }
    return candidate;
  }, [today, curYear, mySlavaSaint]);

  const daysUntilSlava = nextSlavaJdn !== null ? nextSlavaJdn - today : null;

  const slavaHymns = useMemo(
    () => (mySlavaSaint ? HYMNS.filter((h) => h.refId === mySlavaSaint.id) : []),
    [mySlavaSaint],
  );

  // Filtered list for the searchable Friend Slava picker modal
  const filteredFriendSaints = useMemo(() => {
    const q = friendSlavaSearch.trim().toLowerCase();
    if (!q) return KRSNE_SLAVE;
    return ALL_SAINTS.filter((s) => {
      const g = jdnToGregorian(julianToJdn(curYear, s.jm, s.jd));
      const slavaTitle = s.slavaName ? t(s.slavaName).toLowerCase() : '';
      const slavaSr = s.slavaName ? s.slavaName.sr.toLowerCase() : '';
      return (
        t(s.name).toLowerCase().includes(q) ||
        s.name.sr.toLowerCase().includes(q) ||
        s.name.en.toLowerCase().includes(q) ||
        slavaTitle.includes(q) ||
        slavaSr.includes(q) ||
        `${g.d}.${g.m}`.includes(q) ||
        `${s.jd}.${s.jm}`.includes(q)
      );
    });
  }, [friendSlavaSearch, curYear, t]);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* 1. Personal Family Slava Hero Card */}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.goldBorder, ...theme.cardShadow }]}>
        {mySlavaSaint && nextSlavaJdn !== null ? (
          <>
            <View style={styles.slavaHeaderRow}>
              <SaintIconFrame saint={mySlavaSaint} size={76} />
              <View style={styles.selectedHeaderTextCol}>
                <Text style={[styles.sectionEyebrow, { color: theme.gold }]}>
                  {t({ sr: 'МОЈА ПОРОДИЧНА КРСНА СЛАВА', en: 'MY FAMILY KRSNA SLAVA' })}
                </Text>
                <Text style={[styles.slavaTitle, { color: theme.textPrimary }]}>
                  {mySlavaSaint.slavaName ? t(mySlavaSaint.slavaName) : t(mySlavaSaint.name)}
                </Text>
                <Text style={[styles.slavaCountdown, { color: theme.slate }]}>
                  {daysUntilSlava === 0
                    ? t({ sr: 'Срећна Крсна слава данас!', en: 'Blessed Feast Day Today!' })
                    : t({
                        sr: `За ${daysUntilSlava} дана • ${formatYMD(jdnToGregorian(nextSlavaJdn), script, true)}`,
                        en: `In ${daysUntilSlava} days • ${formatYMD(jdnToGregorian(nextSlavaJdn), script, true)}`,
                      })}
                </Text>
              </View>
            </View>

            {/* Slava Troparion & Kontakion Action Button */}
            <Pressable
              onPress={() => setShowSlavaHymnModal(true)}
              style={[styles.primaryActionBtn, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}
            >
              <Text numberOfLines={1} style={[styles.slavaActionText, { color: theme.gold }]}>
                {t({ sr: 'Тропар и Кондак славе', en: 'Slava Troparion & Kontakion' })}
              </Text>
            </Pressable>
          </>
        ) : (
          <View style={{ gap: 10 }}>
            <Text style={[styles.sectionEyebrow, { color: theme.gold }]}>
              {t({ sr: 'МОЈА ПОРОДИЧНА КРСНА СЛАВА', en: 'MY FAMILY KRSNA SLAVA' })}
            </Text>
            <Text style={[styles.slavaCountdown, { color: theme.textSecondary }]}>
              {t({
                sr: 'Нисте још изабрали вашу Крсну славу.',
                en: 'You have not selected your Krsna Slava yet.',
              })}
            </Text>
            <Pressable
              onPress={openProfile}
              style={[styles.primaryActionBtn, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}
            >
              <Text numberOfLines={1} style={[styles.slavaActionText, { color: theme.gold }]}>
                {t({ sr: 'Изабери Крсну славу', en: 'Select Krsna Slava' })}
              </Text>
            </Pressable>
          </View>
        )}

        {/* Preparation Checklist */}
        <View style={[styles.checklistBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          <Text style={[styles.subHeader, { color: theme.textSecondary }]}>
            {t({ sr: 'ПОДСЕТНИК ЗА ПРИПРЕМУ СЛАВЕ', en: 'SLAVA PREPARATION CHECKLIST' })}
          </Text>
          <View style={styles.checklistGrid}>
            {CHECKLIST_ITEMS.map((item) => {
              const checked = checklist[item.key];
              return (
                <Pressable
                  key={item.key}
                  onPress={() => toggleChecklistItem(item.key)}
                  style={[
                    styles.checkItem,
                    {
                      backgroundColor: checked ? theme.goldSoft : theme.surface,
                      borderColor: checked ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.checkboxSquare,
                      {
                        borderColor: checked ? theme.gold : theme.border,
                        backgroundColor: checked ? theme.gold : 'transparent',
                      },
                    ]}
                  />
                  <Text
                    style={[
                      styles.checkLabel,
                      {
                        color: checked ? theme.textPrimary : theme.textSecondary,
                        textDecorationLine: checked ? 'line-through' : 'none',
                      },
                    ]}
                  >
                    {t(item.label)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>

      {/* 2. Friends & Family Slava Tracker */}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border, ...theme.cardShadow }]}>
        <Text style={[styles.sectionEyebrow, { color: theme.gold }]}>
          {t({ sr: 'КАЛЕНДАР СЛАВА ПРИЈАТЕЉА И РОДБИНЕ', en: 'FRIENDS & FAMILY SLAVA TRACKER' })}
        </Text>

        {taggedSlave.length > 0 && (
          <View style={styles.guestStack}>
            {taggedSlave.map((guest) => {
              const saint = KRSNE_SLAVE.find((s) => s.id === guest.saintId) ?? ALL_SAINTS.find((s) => s.id === guest.saintId);
              return (
                <View key={guest.id} style={[styles.guestRow, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={[styles.guestName, { color: theme.textPrimary }]}>{guest.contactName}</Text>
                    <Text style={[styles.guestSaint, { color: theme.gold }]}>
                      {saint?.slavaName ? t(saint.slavaName) : saint ? t(saint.name) : guest.saintId}
                    </Text>
                    {guest.note && <Text style={[styles.guestNote, { color: theme.textSecondary }]}>{guest.note}</Text>}
                  </View>
                  <Pressable
                    onPress={() => removeTaggedSlava(guest.id)}
                    style={styles.removeGuestBtn}
                    hitSlop={8}
                    accessibilityLabel={t({ sr: 'Уклони', en: 'Remove' })}
                  >
                    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                      <Line x1="18" y1="6" x2="6" y2="18" stroke={theme.crimson} strokeWidth={2} strokeLinecap="round" />
                      <Line x1="6" y1="6" x2="18" y2="18" stroke={theme.crimson} strokeWidth={2} strokeLinecap="round" />
                    </Svg>
                  </Pressable>
                </View>
              );
            })}
          </View>
        )}

        {/* Friend Slava Tagger Form */}
        <View style={[styles.addGuestBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          <Text style={[styles.subHeader, { color: theme.textSecondary }]}>
            {t({ sr: 'ДОДАЈ ДОМАЋИНА / ПРИЈАТЕЉА', en: 'TAG A FRIEND OR RELATIVE TO A FEAST' })}
          </Text>
          <TextInput
            value={guestName}
            onChangeText={setGuestName}
            placeholder={t({ sr: 'Име (нпр. Кум Никола)', en: 'Name (e.g., Kum Nikola)' })}
            placeholderTextColor={theme.textMuted}
            style={[styles.input, { color: theme.textPrimary, borderColor: theme.border, backgroundColor: theme.surface }]}
          />
          <TextInput
            value={guestNote}
            onChangeText={setGuestNote}
            placeholder={t({ sr: 'Напомена (опционо)', en: 'Note (optional)' })}
            placeholderTextColor={theme.textMuted}
            style={[styles.input, { color: theme.textPrimary, borderColor: theme.border, backgroundColor: theme.surface }]}
          />

          {/* Searchable Saint / Slava Picker Trigger Button */}
          <Pressable
            onPress={() => setShowFriendSlavaModal(true)}
            style={[styles.friendPickerBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            {guestSaint ? (
              <>
                <SaintIconFrame saint={guestSaint} size={40} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[styles.friendPickerLabel, { color: theme.textSecondary }]}>
                    {t({ sr: 'Крсна слава домаћина', en: "Host's Krsna Slava" })}
                  </Text>
                  <Text style={[styles.friendPickerName, { color: theme.textPrimary }]}>
                    {guestSaint.slavaName ? t(guestSaint.slavaName) : t(guestSaint.name)}
                  </Text>
                  <Text style={[styles.friendPickerDate, { color: theme.gold }]}>
                    {formatDayMonth(jdnToGregorian(julianToJdn(curYear, guestSaint.jm, guestSaint.jd)).m, jdnToGregorian(julianToJdn(curYear, guestSaint.jm, guestSaint.jd)).d, script, false)} ({formatDayMonth(guestSaint.jm, guestSaint.jd, script)})
                  </Text>
                </View>
              </>
            ) : (
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.friendPickerLabel, { color: theme.textSecondary }]}>
                  {t({ sr: 'Крсна слава домаћина', en: "Host's Krsna Slava" })}
                </Text>
                <Text style={[styles.friendPickerName, { color: theme.textMuted }]}>
                  {t({ sr: 'Изаберите славу...', en: 'Choose a Krsna Slava...' })}
                </Text>
              </View>
            )}
            <View style={[styles.friendPickerChangeBadge, { backgroundColor: theme.goldSoft }]}>
              <Text numberOfLines={1} style={[styles.friendPickerChangeText, { color: theme.gold }]}>
                {guestSaint ? t({ sr: 'Измени', en: 'Change' }) : t({ sr: 'Изабери', en: 'Select' })}
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => {
              if (!guestName.trim() || !guestSaintId) return;
              addTaggedSlava(guestName, guestSaintId, guestNote);
              setGuestName('');
              setGuestSaintId('');
              setGuestNote('');
            }}
            style={[
              styles.primaryBtn,
              {
                backgroundColor: theme.gold,
                opacity: guestName.trim() && guestSaintId ? 1 : 0.5,
              },
            ]}
          >
            <Text numberOfLines={1} style={styles.primaryBtnText}>
              {t({ sr: 'Сачувај у календар слава', en: 'Add to Slava Tracker' })}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* 3. Slava Customs & Liturgical Guide (Accordion) */}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border, ...theme.cardShadow }]}>
        <Pressable
          onPress={() => setTraditionsExpanded((v) => !v)}
          style={styles.traditionsHeaderRow}
        >
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[styles.sectionEyebrow, { color: theme.gold }]}>
              {t({ sr: 'ОБИЧАЈИ И ПОРЕДАК', en: 'TRADITIONS & LITURGICAL ORDER' })}
            </Text>
            <Text style={[styles.traditionsTitle, { color: theme.textPrimary }]}>
              {t({ sr: 'Четири славска знамења', en: 'The Four Sacred Slava Symbols' })}
            </Text>
          </View>
          <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
            <Path
              d={traditionsExpanded ? 'M6 15L12 9L18 15' : 'M6 9L12 15L18 9'}
              stroke={theme.gold}
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Pressable>

        <AnimatedAccordion expanded={traditionsExpanded}>
          <View style={styles.traditionsBody}>
            <View style={[styles.traditionItem, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <Text style={[styles.traditionName, { color: theme.gold }]}>
                {t({ sr: '1. Славски колач', en: '1. Festive Slava Bread (Kolač)' })}
              </Text>
              <Text style={[styles.traditionDesc, { color: theme.textSecondary }]}>
                {t({
                  sr: 'Представља Хлеб Живота – самога Господа Исуса Христа. Меси се од чистог пшеничног брашна и освештане водице, украшен знаком крста и словима ИС ХС НИ КА.',
                  en: 'Represents the Bread of Life — our Lord Jesus Christ. Kneaded from pure wheat flour and blessed water, adorned with the Cross and the seal IS XS NI KA.',
                })}
              </Text>
            </View>

            <View style={[styles.traditionItem, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <Text style={[styles.traditionName, { color: theme.gold }]}>
                {t({ sr: '2. Славско жито (кољиво)', en: '2. Slava Wheat (Koljivo)' })}
              </Text>
              <Text style={[styles.traditionDesc, { color: theme.textSecondary }]}>
                {t({
                  sr: 'Симбол васкрсења и вечног живота. Спрема се за све светитеље, укључујући и Светог Архангела Михаила и Светог Илију, јер су пред Богом сви живи.',
                  en: 'Symbol of resurrection and eternal life. Prepared for all saints, including Saint Archangel Michael and Saint Elijah, because before God all are alive.',
                })}
              </Text>
            </View>

            <View style={[styles.traditionItem, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <Text style={[styles.traditionName, { color: theme.gold }]}>
                {t({ sr: '3. Воштана славска свећа', en: '3. Beeswax Slava Candle' })}
              </Text>
              <Text style={[styles.traditionDesc, { color: theme.textSecondary }]}>
                {t({
                  sr: 'Симболише светлост Христову која обасјава свакога човека и чистоту приноса од чистог пчелињег воска.',
                  en: 'Symbolizes the Light of Christ illuminating every human being, offered from pure beeswax.',
                })}
              </Text>
            </View>

            <View style={[styles.traditionItem, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <Text style={[styles.traditionName, { color: theme.gold }]}>
                {t({ sr: '4. Црвено вино', en: '4. Red Wine' })}
              </Text>
              <Text style={[styles.traditionDesc, { color: theme.textSecondary }]}>
                {t({
                  sr: 'Симболише Крв Христову која се излила за спасење света. Вином се прелива славски колач и жито приликом свештеничког резања колача.',
                  en: 'Symbolizes the Precious Blood of Christ poured out for the salvation of the world. Used to cross the bread and wheat during the priestly rite.',
                })}
              </Text>
            </View>
          </View>
        </AnimatedAccordion>
      </View>

      {/* Slava Troparion & Kontakion Modal */}
      {mySlavaSaint && (
        <Modal visible={showSlavaHymnModal} transparent animationType="slide" onRequestClose={() => setShowSlavaHymnModal(false)}>
          <View style={styles.modalBackdrop}>
            <View style={[styles.modalCard, { backgroundColor: theme.surface, borderColor: theme.border, maxHeight: '82%' }]}>
              <Text style={[styles.slavaTitle, { color: theme.textPrimary }]}>
                {mySlavaSaint.slavaName ? t(mySlavaSaint.slavaName) : t(mySlavaSaint.name)}
              </Text>

              <ScrollView contentContainerStyle={{ gap: 10 }} showsVerticalScrollIndicator={false}>
                {slavaHymns.length > 0 ? (
                  slavaHymns.map((h) => (
                    <View key={h.id} style={[styles.hymnModalBlock, { borderTopColor: theme.border }]}>
                      <Text style={[styles.hymnKindTag, { color: theme.gold }]}>
                        {h.kind.toUpperCase()} • {t({ sr: 'ГЛАС', en: 'TONE' })} {h.tone}
                      </Text>
                      <Text style={[styles.hymnText, { color: theme.textPrimary }]}>{t(h.text)}</Text>
                    </View>
                  ))
                ) : (
                  <Text style={[styles.hymnText, { color: theme.textPrimary }]}>
                    {mySlavaSaint.troparion
                      ? t(mySlavaSaint.troparion)
                      : t({
                          sr: 'Боже отаца наших, који увек поступаш са нама по Својој кротости, не удаљи милост Своју од нас, него молитвама светитеља Твога у миру уреди живот наш.',
                          en: 'O God of our fathers, Who always dealest with us according to Thy gentleness, take not Thy mercy away from us, but through the prayers of Thy saint guide our life in peace.',
                        })}
                  </Text>
                )}
              </ScrollView>

              <Pressable onPress={() => setShowSlavaHymnModal(false)} style={[styles.primaryBtn, { backgroundColor: theme.gold }]}>
                <Text numberOfLines={1} style={styles.primaryBtnText}>{t({ sr: 'Затвори', en: 'Close' })}</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      )}

      {/* Searchable Friend Slava Picker Modal */}
      <Modal visible={showFriendSlavaModal} transparent animationType="slide" onRequestClose={() => setShowFriendSlavaModal(false)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, { backgroundColor: theme.surface, borderColor: theme.border, maxHeight: '84%' }]}>
            <Text style={[styles.slavaTitle, { color: theme.textPrimary }]}>
              {t({ sr: 'Изабери славу пријатеља', en: "Select Friend's Slava" })}
            </Text>
            <View style={[styles.searchContainer, { borderColor: theme.border, backgroundColor: theme.bg }]}>
              <TextInput
                value={friendSlavaSearch}
                onChangeText={setFriendSlavaSearch}
                placeholder={t({
                  sr: 'Претражи славу или светитеља...',
                  en: 'Search Slava or saint...',
                })}
                placeholderTextColor={theme.textMuted}
                style={[styles.searchInput, { color: theme.textPrimary }]}
              />
              {friendSlavaSearch.length > 0 && (
                <Pressable
                  onPress={() => setFriendSlavaSearch('')}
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
            <ScrollView contentContainerStyle={{ gap: 8 }} showsVerticalScrollIndicator={false}>
              {filteredFriendSaints.map((s) => {
                const active = s.id === guestSaintId;
                const g = jdnToGregorian(julianToJdn(curYear, s.jm, s.jd));
                return (
                  <Pressable
                    key={s.id}
                    onPress={() => {
                      setGuestSaintId(s.id);
                      setShowFriendSlavaModal(false);
                      setFriendSlavaSearch('');
                    }}
                    style={[
                      styles.pickerRow,
                      {
                        backgroundColor: active ? theme.goldSoft : theme.bg,
                        borderColor: active ? theme.gold : theme.border,
                      },
                    ]}
                  >
                    <SaintIconFrame saint={s} size={42} />
                    <View style={{ flex: 1, justifyContent: 'center', gap: 2 }}>
                      <Text style={{ color: active ? theme.gold : theme.textPrimary, fontFamily: FONTS.sansSemiBold, fontSize: 14, includeFontPadding: false }}>
                        {s.slavaName ? t(s.slavaName) : t(s.name)}
                      </Text>
                      <Text style={{ color: theme.textSecondary, fontFamily: FONTS.sansRegular, fontSize: 11.5, includeFontPadding: false }}>
                        {formatDayMonth(g.m, g.d, script)} ({formatDayMonth(s.jm, s.jd, script)})
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
            <Pressable
              onPress={() => {
                setShowFriendSlavaModal(false);
                setFriendSlavaSearch('');
              }}
              style={[styles.primaryBtn, { backgroundColor: theme.gold }]}
            >
              <Text style={styles.primaryBtnText}>{t({ sr: 'Затвори', en: 'Close' })}</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16, gap: 14, paddingBottom: 36 },
  card: { borderRadius: 18, borderWidth: 1, padding: 15, gap: 12 },
  sectionEyebrow: {
    fontFamily: FONTS.sansBold,
    fontSize: 10.5,
    letterSpacing: 0.8,
    includeFontPadding: false,
  },
  slavaHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  selectedHeaderTextCol: { flex: 1, gap: 4 },
  slavaTitle: { fontFamily: FONTS.sansBold, fontSize: 17, lineHeight: 22, includeFontPadding: false },
  slavaCountdown: { fontFamily: FONTS.sansSemiBold, fontSize: 12.5, includeFontPadding: false },
  primaryActionBtn: {
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slavaActionText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  checklistBox: { padding: 12, borderRadius: 12, borderWidth: 1, gap: 8 },
  subHeader: { fontFamily: FONTS.sansBold, fontSize: 10.5, letterSpacing: 0.8, includeFontPadding: false },
  checklistGrid: { gap: 6 },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 38,
    paddingHorizontal: 10,
    borderRadius: 9,
    borderWidth: 1,
    gap: 10,
  },
  checkboxSquare: {
    width: 15,
    height: 15,
    borderRadius: 4,
    borderWidth: 1.5,
  },
  checkLabel: { fontFamily: FONTS.sansMedium, fontSize: 13, flex: 1, includeFontPadding: false, textAlignVertical: 'center' },
  guestStack: { gap: 6 },
  guestRow: { flexDirection: 'row', alignItems: 'center', padding: 11, borderRadius: 11, borderWidth: 1, gap: 8 },
  guestName: { fontFamily: FONTS.sansSemiBold, fontSize: 14, includeFontPadding: false },
  guestSaint: { fontFamily: FONTS.sansMedium, fontSize: 13, includeFontPadding: false },
  guestNote: { fontFamily: FONTS.sansRegular, fontSize: 12, includeFontPadding: false },
  removeGuestBtn: { width: 30, height: 30, alignItems: 'center', justifyContent: 'center' },
  addGuestBox: { padding: 12, borderRadius: 12, borderWidth: 1, gap: 8 },
  friendPickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    gap: 10,
  },
  friendPickerLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  friendPickerName: {
    fontFamily: FONTS.sansBold,
    fontSize: 13.5,
    includeFontPadding: false,
  },
  friendPickerDate: {
    fontFamily: FONTS.sansRegular,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  friendPickerChangeBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  friendPickerChangeText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  input: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    paddingHorizontal: 11,
    paddingVertical: 0,
    height: 40,
    borderRadius: 9,
    borderWidth: 1,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 42,
    borderRadius: 10,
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
  primaryBtn: { height: 42, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  primaryBtnText: { fontFamily: FONTS.sansSemiBold, fontSize: 13, color: '#121214', includeFontPadding: false, textAlignVertical: 'center' },
  traditionsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  traditionsTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 15,
    includeFontPadding: false,
  },
  traditionsBody: {
    paddingTop: 8,
    gap: 8,
  },
  traditionItem: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    gap: 4,
  },
  traditionName: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
  },
  traditionDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    lineHeight: 17,
    includeFontPadding: false,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: { borderRadius: 18, borderWidth: 1, padding: 18, gap: 12 },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
    gap: 10,
  },
  hymnModalBlock: { borderTopWidth: 1, paddingTop: 8, gap: 4 },
  hymnKindTag: { fontFamily: FONTS.sansBold, fontSize: 10.5, letterSpacing: 0.8, includeFontPadding: false },
  hymnText: { fontFamily: FONTS.sansRegular, fontSize: 13, lineHeight: 19, includeFontPadding: false },
});

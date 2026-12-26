/**
 * Profile & Settings Modal ("Профил")
 *
 * Opened by tapping the top-left brand or top-right user icon in CathedralTopBar.
 * - Header: "Профил / Profile" (no subtitle)
 * - Single Family Krsna Slava with "Edit Slava" button that opens searchable list
 * - Personal Imendan with "Edit Imendan" button that opens searchable list
 * - Language ("Језик / Language"): Ћирилица, Latinica, English (no subtitles)
 * - Theme ("Тема / Theme"): Тамна тема / Dark Theme, Светла тема / Light Theme (no subtitles)
 * - Smart Notifications with monochrome black-circle / gray-slider toggles (auto-applied)
 */
import React, { useMemo, useState } from 'react';
import {
  LayoutAnimation,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';
import { FastingGlyph } from '../components/FastingIcons';
import { MoonPhaseIcon } from '../components/MoonIcons';
import { useApp, type MorningBriefingFilter } from '../context/AppContext';
import { jdnToGregorian, julianToJdn, todayJdn } from '../engine/dates';
import { ALL_SAINTS, KRSNE_SLAVE, getDayInfo } from '../engine/liturgicalDay';
import { MONTHS_SHORT, WEEKDAYS_SHORT, formatDayMonth } from '../i18n/strings';
import type { AppScript } from '../i18n/transliterate';
import { exportLiturgicalIcs, type CalendarSyncFilter } from '../services/CalendarSyncService';
import { SaintIconFrame } from '../services/IconographyService';
import { pinWidget } from '../services/WidgetBridge';
import { FONTS } from '../theme/theme';

const CloseIcon: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <Line x1="3.5" y1="3.5" x2="12.5" y2="12.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="12.5" y1="3.5" x2="3.5" y2="12.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

const MonoToggle: React.FC<{
  value: boolean;
  onValueChange: (next: boolean) => void;
}> = ({ value, onValueChange }) => (
  <Pressable
    onPress={() => onValueChange(!value)}
    hitSlop={8}
    accessibilityRole="switch"
    accessibilityState={{ checked: value }}
    style={[
      styles.toggleTrack,
      {
        backgroundColor: value ? '#9E9B95' : '#D5D2CB',
        alignItems: value ? 'flex-end' : 'flex-start',
      },
    ]}
  >
    <View style={[styles.toggleThumb, { backgroundColor: value ? '#121214' : '#52504C' }]} />
  </Pressable>
);

export const ProfileModal: React.FC = () => {
  const {
    theme,
    themePreference,
    setThemePreference,
    script,
    setScript,
    t,
    profileOpen,
    closeProfile,
    mySlavaId,
    setMySlavaId,
    myNameDayId,
    setMyNameDayId,
    notifications,
    updateNotifications,
    taggedSlave,
  } = useApp();

  const [slavaSearch, setSlavaSearch] = useState('');
  const [showSlavaList, setShowSlavaList] = useState(false);
  const [nameDaySearch, setNameDaySearch] = useState('');
  const [showNameDayList, setShowNameDayList] = useState(false);

  // Calendar sync state
  const [syncFilter, setSyncFilter] = useState<CalendarSyncFilter>('CURATED');
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const curYear = useMemo(() => jdnToGregorian(todayJdn()).y, []);

  // Widget preview & pin state
  const [widgetSize, setWidgetSize] = useState<'4x1' | '2x1'>('4x1');
  const [widgetStyle, setWidgetStyle] = useState<'adaptive' | 'dark' | 'material'>('adaptive');
  const [pinFeedback, setPinFeedback] = useState<string | null>(null);

  const todayJdnVal = useMemo(() => todayJdn(), []);
  const todayInfo = useMemo(() => getDayInfo(todayJdnVal), [todayJdnVal]);
  const todaySaint = todayInfo.primarySaint;

  const handlePinWidget = async () => {
    const key = `${widgetSize}_${widgetStyle}` as const;
    const ok = await pinWidget(key);
    if (ok) {
      setPinFeedback(
        t({
          sr: 'Захтев за додавање виџета је послат систему.',
          en: 'Widget pin request sent to launcher.',
        }),
      );
    } else {
      setPinFeedback(
        t({
          sr: 'Дуго притисните почетни екран телефона и изаберите Ikona виџет.',
          en: 'Touch & hold home screen to add Ikona widget.',
        }),
      );
    }
    setTimeout(() => setPinFeedback(null), 4000);
  };

  const handleExportIcs = async () => {
    try {
      setIsExporting(true);
      const res = await exportLiturgicalIcs({
        year: curYear,
        filter: syncFilter,
        script,
        mySlavaId,
        taggedSlave,
      });
      setSyncFeedback(
        t({
          sr: `Успешно извезено ${res.eventCount} догађаја у календар.`,
          en: `Successfully exported ${res.eventCount} calendar events.`,
        }),
      );
      setTimeout(() => setSyncFeedback(null), 4000);
    } catch {
      setSyncFeedback(
        t({
          sr: 'Грешка при извозу календара.',
          en: 'Failed to export calendar.',
        }),
      );
      setTimeout(() => setSyncFeedback(null), 4000);
    } finally {
      setIsExporting(false);
    }
  };

  const mySlavaSaint = useMemo(
    () => (mySlavaId ? KRSNE_SLAVE.find((s) => s.id === mySlavaId) ?? ALL_SAINTS.find((s) => s.id === mySlavaId) ?? null : null),
    [mySlavaId],
  );

  const myNameDaySaint = useMemo(
    () => (myNameDayId ? ALL_SAINTS.find((s) => s.id === myNameDayId) ?? null : null),
    [myNameDayId],
  );

  const nextSlavaInfo = useMemo(() => {
    if (!mySlavaSaint) return null;
    const today = todayJdn();
    let jdn = julianToJdn(curYear, mySlavaSaint.jm, mySlavaSaint.jd);
    if (jdn < today) {
      jdn = julianToJdn(curYear + 1, mySlavaSaint.jm, mySlavaSaint.jd);
    }
    return {
      jdn,
      greg: jdnToGregorian(jdn),
      daysLeft: jdn - today,
    };
  }, [curYear, mySlavaSaint]);

  const filteredSlave = useMemo(() => {
    const q = slavaSearch.trim().toLowerCase();
    if (!q) return KRSNE_SLAVE;
    return KRSNE_SLAVE.filter((s) => {
      const slavaTitle = s.slavaName ? t(s.slavaName).toLowerCase() : '';
      const slavaSr = s.slavaName ? s.slavaName.sr.toLowerCase() : '';
      const greg = jdnToGregorian(julianToJdn(curYear, s.jm, s.jd));
      return (
        t(s.name).toLowerCase().includes(q) ||
        s.name.sr.toLowerCase().includes(q) ||
        s.name.en.toLowerCase().includes(q) ||
        slavaTitle.includes(q) ||
        slavaSr.includes(q) ||
        `${greg.d}.${greg.m}`.includes(q) ||
        `${s.jd}.${s.jm}`.includes(q)
      );
    });
  }, [slavaSearch, curYear, t]);

  const filteredAllSaints = useMemo(() => {
    const q = nameDaySearch.trim().toLowerCase();
    if (!q) return ALL_SAINTS.slice(0, 40);
    return ALL_SAINTS.filter(
      (s) =>
        t(s.name).toLowerCase().includes(q) ||
        s.name.sr.toLowerCase().includes(q) ||
        s.name.en.toLowerCase().includes(q) ||
        `${s.jd}.${s.jm}`.includes(q),
    ).slice(0, 40);
  }, [nameDaySearch, t]);

  if (!profileOpen) return null;

  return (
    <Modal visible={profileOpen} transparent animationType="slide" onRequestClose={closeProfile}>
      <View style={styles.backdrop}>
        <View style={[styles.sheet, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          {/* Header: Just "Profile" */}
          <View style={[styles.headerBar, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
            <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
              {t({ sr: 'Профил', en: 'Profile' })}
            </Text>
            <Pressable
              onPress={closeProfile}
              style={[styles.closeBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
              accessibilityRole="button"
              accessibilityLabel={t({ sr: 'Затвори', en: 'Close' })}
            >
              <CloseIcon color={theme.textPrimary} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {/* 1. Family Krsna Slava (Single Selection + Search) */}
            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>
                {t({ sr: 'Крсна слава', en: 'Krsna Slava' })}
              </Text>

              {mySlavaSaint && nextSlavaInfo ? (
                <View style={styles.selectedSlavaRow}>
                  <SaintIconFrame saint={mySlavaSaint} size={56} />
                  <View style={styles.selectedTextCol}>
                    <Text style={[styles.selectedSlavaTitle, { color: theme.textPrimary }]}>
                      {mySlavaSaint.slavaName ? t(mySlavaSaint.slavaName) : t(mySlavaSaint.name)}
                    </Text>
                    <Text style={[styles.selectedSlavaDates, { color: theme.gold }]}>
                      {formatDayMonth(nextSlavaInfo.greg.m, nextSlavaInfo.greg.d, script, false)} {nextSlavaInfo.greg.y}.
                    </Text>
                    <Text style={[styles.selectedSlavaCountdown, { color: theme.textSecondary }]}>
                      {nextSlavaInfo.daysLeft === 0
                        ? t({ sr: 'Данас је ваша Крсна слава', en: 'Today is your Krsna Slava' })
                        : t({
                            sr: `За ${nextSlavaInfo.daysLeft} дана`,
                            en: `In ${nextSlavaInfo.daysLeft} days`,
                          })}
                    </Text>
                  </View>
                </View>
              ) : (
                <Text style={[styles.selectedSlavaCountdown, { color: theme.textMuted }]}>
                  {t({ sr: 'Није изабрано', en: 'Not selected' })}
                </Text>
              )}

              <Pressable
                onPress={() => {
                  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                  setShowSlavaList((v) => !v);
                }}
                style={[styles.editActionBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
              >
                <Text style={[styles.editActionBtnText, { color: theme.textPrimary }]}>
                  {t({ sr: 'Измени славу', en: 'Edit Slava' })}
                </Text>
              </Pressable>

              {showSlavaList && (
                <View style={styles.pickerContainer}>
                  <View style={[styles.searchBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                    <TextInput
                      value={slavaSearch}
                      onChangeText={setSlavaSearch}
                      placeholder={t({
                        sr: 'Претражи славу...',
                        en: 'Search Slava...',
                      })}
                      placeholderTextColor={theme.textMuted}
                      style={[styles.searchInput, { color: theme.textPrimary }]}
                    />
                    {slavaSearch.length > 0 && (
                      <Pressable
                        onPress={() => setSlavaSearch('')}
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
                  <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                    {filteredSlave.map((s) => {
                      const active = s.id === mySlavaId;
                      const greg = jdnToGregorian(julianToJdn(curYear, s.jm, s.jd));
                      return (
                        <Pressable
                          key={s.id}
                          onPress={() => {
                            setMySlavaId(s.id);
                            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                            setShowSlavaList(false);
                            setSlavaSearch('');
                          }}
                          style={[
                            styles.pickerRow,
                            {
                              backgroundColor: active ? theme.goldSoft : theme.bg,
                              borderColor: active ? theme.gold : theme.border,
                            },
                          ]}
                        >
                          <SaintIconFrame saint={s} size={38} />
                          <View style={styles.pickerTextCol}>
                            <Text style={[styles.pickerRowTitle, { color: active ? theme.gold : theme.textPrimary }]}>
                              {s.slavaName ? t(s.slavaName) : t(s.name)}
                            </Text>
                            <Text style={[styles.pickerRowMeta, { color: theme.textSecondary }]}>
                              {formatDayMonth(greg.m, greg.d, script, false)} ({formatDayMonth(s.jm, s.jd, script)})
                            </Text>
                          </View>
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>
              )}
            </View>

            {/* 2. Personal Imendan */}
            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>
                {t({ sr: 'Имендан', en: 'Imendan' })}
              </Text>
              {myNameDaySaint ? (
                <View style={styles.selectedSlavaRow}>
                  <SaintIconFrame saint={myNameDaySaint} size={48} />
                  <View style={styles.selectedTextCol}>
                    <Text style={[styles.selectedNameDayTitle, { color: theme.textPrimary }]}>
                      {t(myNameDaySaint.name)}
                    </Text>
                    <Text style={[styles.selectedSlavaCountdown, { color: theme.textSecondary }]}>
                      {formatDayMonth(myNameDaySaint.jm, myNameDaySaint.jd, script)}
                    </Text>
                  </View>
                </View>
              ) : (
                <Text style={[styles.selectedSlavaCountdown, { color: theme.textMuted }]}>
                  {t({ sr: 'Није изабрано', en: 'Not selected' })}
                </Text>
              )}

              <Pressable
                onPress={() => {
                  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                  setShowNameDayList((v) => !v);
                }}
                style={[styles.editActionBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
              >
                <Text style={[styles.editActionBtnText, { color: theme.textPrimary }]}>
                  {t({ sr: 'Измени имендан', en: 'Edit Imendan' })}
                </Text>
              </Pressable>

              {showNameDayList && (
                <View style={styles.pickerContainer}>
                  <View style={[styles.searchBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                    <TextInput
                      value={nameDaySearch}
                      onChangeText={setNameDaySearch}
                      placeholder={t({
                        sr: 'Претражи светитеља...',
                        en: 'Search saint...',
                      })}
                      placeholderTextColor={theme.textMuted}
                      style={[styles.searchInput, { color: theme.textPrimary }]}
                    />
                    {nameDaySearch.length > 0 && (
                      <Pressable
                        onPress={() => setNameDaySearch('')}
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
                  <ScrollView style={styles.pickerScroll} nestedScrollEnabled>
                    {filteredAllSaints.map((s) => {
                      const active = s.id === myNameDayId;
                      return (
                        <Pressable
                          key={s.id}
                          onPress={() => {
                            setMyNameDayId(s.id);
                            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                            setShowNameDayList(false);
                            setNameDaySearch('');
                          }}
                          style={[
                            styles.pickerRow,
                            {
                              backgroundColor: active ? theme.goldSoft : theme.bg,
                              borderColor: active ? theme.gold : theme.border,
                            },
                          ]}
                        >
                          <SaintIconFrame saint={s} size={34} />
                          <View style={styles.pickerTextCol}>
                            <Text style={[styles.pickerRowTitle, { color: active ? theme.gold : theme.textPrimary }]}>
                              {t(s.name)}
                            </Text>
                          </View>
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>
              )}
            </View>

            {/* 3. Language ("Језик / Language") — No Subtitles */}
            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>
                {t({ sr: 'Језик', en: 'Language' })}
              </Text>
              <View style={styles.optionRowGroup}>
                {(
                  [
                    { key: 'sr-Cyrl', label: 'Ћирилица' },
                    { key: 'sr-Latn', label: 'Latinica' },
                    { key: 'en', label: 'English' },
                  ] as { key: AppScript; label: string }[]
                ).map((opt) => {
                  const active = script === opt.key;
                  return (
                    <Pressable
                      key={opt.key}
                      onPress={() => setScript(opt.key)}
                      style={[
                        styles.cleanOptionPill,
                        {
                          backgroundColor: active ? theme.goldSoft : theme.bg,
                          borderColor: active ? theme.gold : theme.border,
                        },
                      ]}
                    >
                      <Text style={[styles.cleanOptionText, { color: active ? theme.gold : theme.textPrimary }]}>
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* 4. Theme ("Тема / Theme") — Device, Dark, Light */}
            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>
                {t({ sr: 'Тема', en: 'Theme' })}
              </Text>
              <View style={styles.optionRowGroup}>
                <Pressable
                  onPress={() => setThemePreference('system')}
                  style={[
                    styles.cleanOptionPill,
                    {
                      backgroundColor: themePreference === 'system' ? theme.goldSoft : theme.bg,
                      borderColor: themePreference === 'system' ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.cleanOptionText,
                      { color: themePreference === 'system' ? theme.gold : theme.textPrimary },
                    ]}
                  >
                    {t({ sr: 'Уређај', en: 'Device' })}
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => setThemePreference('dark')}
                  style={[
                    styles.cleanOptionPill,
                    {
                      backgroundColor: themePreference === 'dark' ? theme.goldSoft : theme.bg,
                      borderColor: themePreference === 'dark' ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.cleanOptionText,
                      { color: themePreference === 'dark' ? theme.gold : theme.textPrimary },
                    ]}
                  >
                    {t({ sr: 'Тамна тема', en: 'Dark Theme' })}
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => setThemePreference('light')}
                  style={[
                    styles.cleanOptionPill,
                    {
                      backgroundColor: themePreference === 'light' ? theme.goldSoft : theme.bg,
                      borderColor: themePreference === 'light' ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.cleanOptionText,
                      { color: themePreference === 'light' ? theme.gold : theme.textPrimary },
                    ]}
                  >
                    {t({ sr: 'Светла тема', en: 'Light Theme' })}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* 5. Notifications (Auto-applied, Monochrome Toggles) */}
            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>
                {t({ sr: 'Обавештења', en: 'Notifications' })}
              </Text>

              {/* Morning Briefing */}
              <View style={styles.notifBlock}>
                <View style={styles.notifTopRow}>
                  <View style={styles.notifTextCol}>
                    <Text style={[styles.notifTitle, { color: theme.textPrimary }]}>
                      {t({ sr: 'Јутарњи извештај (07:30)', en: 'Morning Briefing (07:30)' })}
                    </Text>
                    <Text style={[styles.notifDesc, { color: theme.textSecondary }]}>
                      {t({ sr: 'Празник дана и правило поста', en: 'Daily feast and fasting rule' })}
                    </Text>
                  </View>
                  <MonoToggle
                    value={notifications.morningEnabled}
                    onValueChange={(morningEnabled) => updateNotifications({ morningEnabled })}
                  />
                </View>

                {notifications.morningEnabled && (
                  <View style={styles.filterPillsRow}>
                    {(
                      [
                        { key: 'EVERY_DAY', label: { sr: 'Сваког дана', en: 'Every Day' } },
                        { key: 'CRVENA_AND_FASTS', label: { sr: 'Црвена слова', en: 'Red Letters' } },
                        { key: 'MAJOR_ONLY', label: { sr: 'Велики празници', en: 'Major Feasts' } },
                      ] as { key: MorningBriefingFilter; label: { sr: string; en: string } }[]
                    ).map((opt) => {
                      const active = notifications.morningFilter === opt.key;
                      return (
                        <Pressable
                          key={opt.key}
                          onPress={() => updateNotifications({ morningFilter: opt.key })}
                          style={[
                            styles.filterPill,
                            {
                              backgroundColor: active ? theme.goldSoft : theme.bg,
                              borderColor: active ? theme.gold : theme.border,
                            },
                          ]}
                        >
                          <Text
                            numberOfLines={1}
                            style={[styles.filterPillText, { color: active ? theme.gold : theme.textSecondary }]}
                          >
                            {t(opt.label)}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                )}
              </View>

              {/* Evening Meal-Prep */}
              <View style={[styles.notifTopRow, styles.notifDivider, { borderTopColor: theme.border }]}>
                <View style={styles.notifTextCol}>
                  <Text style={[styles.notifTitle, { color: theme.textPrimary }]}>
                    {t({ sr: 'Вечерњи подсетник за пост (20:00)', en: 'Evening Fast Reminder (20:00)' })}
                  </Text>
                  <Text style={[styles.notifDesc, { color: theme.textSecondary }]}>
                    {t({
                      sr: 'Вече уочи среде, петка или строгог поста',
                      en: 'Evening before Wednesday, Friday, or strict fast',
                    })}
                  </Text>
                </View>
                <MonoToggle
                  value={notifications.eveningPrepEnabled}
                  onValueChange={(eveningPrepEnabled) => updateNotifications({ eveningPrepEnabled })}
                />
              </View>

              {/* Trapave Sedmice Suppression */}
              <View style={[styles.notifTopRow, styles.notifDivider, { borderTopColor: theme.border }]}>
                <View style={styles.notifTextCol}>
                  <Text style={[styles.notifTitle, { color: theme.textPrimary }]}>
                    {t({
                      sr: 'Искључи у трапавим седмицама',
                      en: 'Pause on Fast-Free Weeks',
                    })}
                  </Text>
                  <Text style={[styles.notifDesc, { color: theme.textSecondary }]}>
                    {t({
                      sr: 'Без подсетника за пост током трапавих седмица',
                      en: 'Suppresses fast alerts during fast-free weeks',
                    })}
                  </Text>
                </View>
                <MonoToggle
                  value={notifications.suppressTrapaveSedmice}
                  onValueChange={(suppressTrapaveSedmice) => updateNotifications({ suppressTrapaveSedmice })}
                />
              </View>

              {/* Slava & Zadusnice Alerts */}
              <View style={[styles.notifTopRow, styles.notifDivider, { borderTopColor: theme.border }]}>
                <View style={styles.notifTextCol}>
                  <Text style={[styles.notifTitle, { color: theme.textPrimary }]}>
                    {t({
                      sr: 'Славе и Задушнице',
                      en: 'Slava & Zadušnice',
                    })}
                  </Text>
                  <Text style={[styles.notifDesc, { color: theme.textSecondary }]}>
                    {t({
                      sr: 'Подсетник вече пре и ујутру',
                      en: 'Evening-before and morning-of reminders',
                    })}
                  </Text>
                </View>
                <MonoToggle
                  value={notifications.slavaAndZadusniceAlerts}
                  onValueChange={(slavaAndZadusniceAlerts) => updateNotifications({ slavaAndZadusniceAlerts })}
                />
              </View>
            </View>

            {/* 6. Calendar Sync (.ics export) under notifications */}
            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>
                {t({ sr: 'Синхронизација календара', en: 'Calendar Sync' })}
              </Text>
              <Text style={[styles.syncDesc, { color: theme.textSecondary }]}>
                {t({
                  sr: 'Извезите православне празнике, Задушнице, постове и обележене славе директно у Google или системски календар телефона (.ics).',
                  en: 'Export Orthodox feasts, Zadušnice, fasting seasons, and tagged Slave directly to Google or Phone Calendar (.ics).',
                })}
              </Text>

              <View style={styles.syncOptionsCol}>
                {(
                  [
                    {
                      key: 'CURATED',
                      label: { sr: 'Црвена слова, Задушнице и славе', en: 'Crvena Slova, Zadušnice & Slave' },
                    },
                    {
                      key: 'EVERY_DAY',
                      label: { sr: 'Сваки дан у години (365 дана)', en: 'Every Day of the Year (365 Days)' },
                    },
                  ] as const
                ).map((opt) => {
                  const active = syncFilter === opt.key;
                  return (
                    <Pressable
                      key={opt.key}
                      onPress={() => setSyncFilter(opt.key)}
                      style={[
                        styles.syncFilterPill,
                        {
                          backgroundColor: active ? theme.goldSoft : theme.bg,
                          borderColor: active ? theme.gold : theme.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.syncFilterPillText,
                          { color: active ? theme.gold : theme.textPrimary },
                        ]}
                      >
                        {t(opt.label)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Pressable
                onPress={handleExportIcs}
                disabled={isExporting}
                style={[
                  styles.syncExportBtn,
                  {
                    backgroundColor: theme.gold,
                    opacity: isExporting ? 0.7 : 1,
                  },
                ]}
              >
                <Text style={styles.syncExportBtnText}>
                  {isExporting
                    ? t({ sr: 'Извожење...', en: 'Exporting...' })
                    : t({
                        sr: `Извези ${curYear}. годину (.ics)`,
                        en: `Export ${curYear} .ics Calendar`,
                      })}
                </Text>
              </Pressable>

              {syncFeedback && (
                <Text style={[styles.syncFeedbackText, { color: theme.gold }]}>
                  {syncFeedback}
                </Text>
              )}
            </View>

            {/* 7. Home Screen Widgets */}
            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>
                {t({ sr: 'ВИЏЕТИ ЗА ПОЧЕТНИ ЕКРАН', en: 'HOME SCREEN WIDGETS' })}
              </Text>
              <Text style={[styles.syncDesc, { color: theme.textSecondary }]}>
                {t({
                  sr: 'Икона виџети за почетни екран долазе у 2 величине (4x1 и 2x1) и 3 стила: Прилагодљива тема апликације (мења се аутоматски са режимом телефона), Литургијска тамна (опсидијан и злато), и Material You (динамичке боје позадине).',
                  en: 'Ikona home screen widgets come in 2 sizes (4x1 & 2x1) and 3 styles: App Adaptive (automatically follows device theme), Monastic Obsidian Dark (gold & obsidian), and Material You (wallpaper dynamic colors).',
                })}
              </Text>

              {/* Style selector chips */}
              <View style={styles.widgetSelectorRow}>
                {(
                  [
                    { key: 'adaptive', label: { sr: 'Тема (ауто)', en: 'Adaptive' } },
                    { key: 'dark', label: { sr: 'Опсидијан', en: 'Dark' } },
                    { key: 'material', label: { sr: 'Material You', en: 'Material You' } },
                  ] as const
                ).map((s) => {
                  const active = widgetStyle === s.key;
                  return (
                    <Pressable
                      key={s.key}
                      onPress={() => setWidgetStyle(s.key)}
                      style={[
                        styles.widgetFilterChip,
                        {
                          backgroundColor: active ? theme.goldSoft : theme.bg,
                          borderColor: active ? theme.gold : theme.border,
                        },
                      ]}
                    >
                      <Text style={[styles.widgetFilterChipText, { color: active ? theme.gold : theme.textPrimary }]}>
                        {t(s.label)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {/* Size selector chips */}
              <View style={styles.widgetSelectorRow}>
                {(
                  [
                    { key: '4x1', label: { sr: '4x1 Широки', en: '4x1 Wide' } },
                    { key: '2x1', label: { sr: '2x1 Компактни', en: '2x1 Compact' } },
                  ] as const
                ).map((sz) => {
                  const active = widgetSize === sz.key;
                  return (
                    <Pressable
                      key={sz.key}
                      onPress={() => setWidgetSize(sz.key)}
                      style={[
                        styles.widgetFilterChip,
                        {
                          backgroundColor: active ? theme.goldSoft : theme.bg,
                          borderColor: active ? theme.gold : theme.border,
                        },
                      ]}
                    >
                      <Text style={[styles.widgetFilterChipText, { color: active ? theme.gold : theme.textPrimary }]}>
                        {t(sz.label)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {/* Live Preview Box */}
              <View
                style={[
                  styles.widgetPreviewBox,
                  {
                    backgroundColor:
                      widgetStyle === 'dark'
                        ? '#141418'
                        : widgetStyle === 'material'
                          ? '#272A2D'
                          : theme.surfaceElevated,
                    borderColor:
                      widgetStyle === 'dark'
                        ? '#423820'
                        : widgetStyle === 'material'
                          ? '#3E4246'
                          : theme.border,
                  },
                ]}
              >
                {widgetSize === '4x1' ? (
                  <View style={styles.widgetPreview4x1}>
                    <SaintIconFrame saint={todaySaint} size={48} />
                    <View style={styles.widgetPreviewCol}>
                      <View style={styles.widgetPreviewTopRow}>
                        <Text
                          style={[
                            styles.widgetPreviewWeekday,
                            {
                              color:
                                widgetStyle === 'dark'
                                  ? '#F5F2EB'
                                  : widgetStyle === 'material'
                                    ? '#E2E2E6'
                                    : theme.textPrimary,
                            },
                          ]}
                        >
                          {t(WEEKDAYS_SHORT[todayInfo.weekday])}, {todayInfo.gregorian.d}. {t(MONTHS_SHORT[todayInfo.gregorian.m - 1])}
                        </Text>
                        <Text
                          style={[
                            styles.widgetPreviewJulian,
                            {
                              color:
                                widgetStyle === 'dark'
                                  ? '#8E887E'
                                  : widgetStyle === 'material'
                                    ? '#909094'
                                    : theme.textMuted,
                            },
                          ]}
                        >
                          ({todayInfo.julian.d}. {t(MONTHS_SHORT[todayInfo.julian.m - 1])})
                        </Text>
                      </View>
                      <Text
                        style={[
                          styles.widgetPreviewSaintName,
                          {
                            color: todayInfo.isCrvenoSlovo
                              ? theme.crimson
                              : widgetStyle === 'dark'
                                ? '#F5F2EB'
                                : widgetStyle === 'material'
                                  ? '#E2E2E6'
                                  : theme.textPrimary,
                          },
                        ]}
                        numberOfLines={1}
                      >
                        {t(todayInfo.primarySaint.name)}
                      </Text>
                    </View>
                    <View style={styles.widgetPreviewIconsRow}>
                      <View
                        style={[
                          styles.widgetPreviewIconPill,
                          {
                            backgroundColor:
                              widgetStyle === 'dark'
                                ? '#232328'
                                : widgetStyle === 'material'
                                  ? '#34383C'
                                  : theme.bg,
                            borderColor:
                              widgetStyle === 'dark'
                                ? '#423820'
                                : widgetStyle === 'material'
                                  ? '#3E4246'
                                  : theme.border,
                          },
                        ]}
                      >
                        <MoonPhaseIcon phase={todayInfo.moon.index} size={15} color="#7A9A95" />
                      </View>
                      <View
                        style={[
                          styles.widgetPreviewIconPill,
                          {
                            backgroundColor:
                              widgetStyle === 'dark'
                                ? '#232328'
                                : widgetStyle === 'material'
                                  ? '#34383C'
                                  : theme.bg,
                            borderColor:
                              widgetStyle === 'dark'
                                ? '#423820'
                                : widgetStyle === 'material'
                                  ? '#3E4246'
                                  : theme.border,
                          },
                        ]}
                      >
                        <FastingGlyph type={todayInfo.fast.type} size={17} />
                      </View>
                    </View>
                  </View>
                ) : (
                  <View style={styles.widgetPreview2x1}>
                    <SaintIconFrame saint={todaySaint} size={40} />
                    <View style={styles.widgetPreviewCol}>
                      <Text
                        style={[
                          styles.widgetPreviewWeekday,
                          {
                            color:
                              widgetStyle === 'dark'
                                ? '#F5F2EB'
                                : widgetStyle === 'material'
                                  ? '#E2E2E6'
                                  : theme.textPrimary,
                          },
                        ]}
                      >
                        {t(WEEKDAYS_SHORT[todayInfo.weekday])}
                      </Text>
                      <Text
                        style={[
                          styles.widgetPreviewDate,
                          {
                            color:
                              widgetStyle === 'dark'
                                ? '#F5F2EB'
                                : widgetStyle === 'material'
                                  ? '#E2E2E6'
                                  : theme.textPrimary,
                          },
                        ]}
                      >
                        {todayInfo.gregorian.d}. {t(MONTHS_SHORT[todayInfo.gregorian.m - 1])}
                      </Text>
                      <Text
                        style={[
                          styles.widgetPreviewJulian,
                          {
                            color:
                              widgetStyle === 'dark'
                                ? '#8E887E'
                                : widgetStyle === 'material'
                                  ? '#909094'
                                  : theme.textMuted,
                          },
                        ]}
                      >
                        ({todayInfo.julian.d}. {t(MONTHS_SHORT[todayInfo.julian.m - 1])})
                      </Text>
                    </View>
                    <View style={styles.widgetPreviewIconsCol}>
                      <View
                        style={[
                          styles.widgetPreviewIconPillSm,
                          {
                            backgroundColor:
                              widgetStyle === 'dark'
                                ? '#232328'
                                : widgetStyle === 'material'
                                  ? '#34383C'
                                  : theme.bg,
                            borderColor:
                              widgetStyle === 'dark'
                                ? '#423820'
                                : widgetStyle === 'material'
                                  ? '#3E4246'
                                  : theme.border,
                          },
                        ]}
                      >
                        <FastingGlyph type={todayInfo.fast.type} size={14} />
                      </View>
                      <View
                        style={[
                          styles.widgetPreviewIconPillSm,
                          {
                            backgroundColor:
                              widgetStyle === 'dark'
                                ? '#232328'
                                : widgetStyle === 'material'
                                  ? '#34383C'
                                  : theme.bg,
                            borderColor:
                              widgetStyle === 'dark'
                                ? '#423820'
                                : widgetStyle === 'material'
                                  ? '#3E4246'
                                  : theme.border,
                          },
                        ]}
                      >
                        <MoonPhaseIcon phase={todayInfo.moon.index} size={13} color="#7A9A95" />
                      </View>
                    </View>
                  </View>
                )}
              </View>

              {/* Pin Button */}
              <Pressable
                onPress={handlePinWidget}
                style={[styles.syncExportBtn, { backgroundColor: theme.gold, marginTop: 12 }]}
              >
                <Text style={styles.syncExportBtnText}>
                  {t({
                    sr: `Додај ${widgetSize} на почетни екран`,
                    en: `Pin ${widgetSize} to Home Screen`,
                  })}
                </Text>
              </Pressable>

              {pinFeedback && (
                <Text style={[styles.syncFeedbackText, { color: theme.gold, marginTop: 8 }]}>
                  {pinFeedback}
                </Text>
              )}
            </View>

            {/* Creator Credit */}
            <View style={styles.creatorFooter}>
              <Text style={[styles.creatorText, { color: theme.textMuted }]}>
                {t({
                  sr: 'Икона v1.0.0 • Аутор: Stefan Debelnogich',
                  en: 'Ikona v1.0.0 • Created by Stefan Debelnogich',
                })}
              </Text>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  creatorFooter: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  creatorText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    includeFontPadding: false,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    justifyContent: 'flex-end',
  },
  sheet: {
    height: '90%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    overflow: 'hidden',
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    height: 58,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 18,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 42,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 15,
    gap: 12,
  },
  sectionHeader: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    letterSpacing: 0.4,
    includeFontPadding: false,
  },
  selectedSlavaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  selectedTextCol: {
    flex: 1,
    justifyContent: 'center',
    gap: 2,
  },
  selectedSlavaTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 16,
    lineHeight: 21,
    includeFontPadding: false,
  },
  selectedNameDayTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 15,
    lineHeight: 20,
    includeFontPadding: false,
  },
  selectedSlavaDates: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  selectedSlavaCountdown: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    includeFontPadding: false,
  },
  editActionBtn: {
    height: 40,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editActionBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  pickerContainer: {
    gap: 8,
    marginTop: 2,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 42,
    borderRadius: 11,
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
  pickerScroll: {
    maxHeight: 250,
  },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 9,
    borderRadius: 11,
    borderWidth: 1,
    marginBottom: 6,
  },
  pickerTextCol: {
    flex: 1,
    justifyContent: 'center',
    gap: 2,
  },
  pickerRowTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13.5,
    includeFontPadding: false,
  },
  pickerRowMeta: {
    fontFamily: FONTS.sansRegular,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  optionRowGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  cleanOptionPill: {
    flex: 1,
    height: 42,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  cleanOptionText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  notifBlock: {
    gap: 10,
  },
  notifTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  notifTextCol: {
    flex: 1,
    justifyContent: 'center',
    gap: 2,
  },
  notifDivider: {
    borderTopWidth: 1,
    paddingTop: 12,
  },
  notifTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    includeFontPadding: false,
  },
  notifDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    lineHeight: 16,
    includeFontPadding: false,
  },
  filterPillsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  filterPill: {
    flex: 1,
    height: 36,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  filterPillText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    includeFontPadding: false,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  toggleTrack: {
    width: 46,
    height: 26,
    borderRadius: 13,
    paddingHorizontal: 3,
    justifyContent: 'center',
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  syncDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12.5,
    lineHeight: 18,
    includeFontPadding: false,
  },
  syncOptionsCol: {
    gap: 8,
  },
  syncFilterPill: {
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncFilterPillText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  syncExportBtn: {
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncExportBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    color: '#121214',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  syncFeedbackText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12.5,
    includeFontPadding: false,
    textAlign: 'center',
  },
  widgetSelectorRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  widgetFilterChip: {
    flex: 1,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  widgetFilterChipText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  widgetPreviewBox: {
    marginTop: 12,
    borderRadius: 16,
    borderWidth: 1,
    padding: 10,
  },
  widgetPreview4x1: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  widgetPreview2x1: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  widgetPreviewCol: {
    flex: 1,
    justifyContent: 'center',
  },
  widgetPreviewTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  widgetPreviewWeekday: {
    fontFamily: FONTS.sansBold,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  widgetPreviewDate: {
    fontFamily: FONTS.sansBold,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  widgetPreviewJulian: {
    fontFamily: FONTS.sansRegular,
    fontSize: 10.5,
    includeFontPadding: false,
  },
  widgetPreviewSaintName: {
    fontFamily: FONTS.sansBold,
    fontSize: 12.5,
    marginTop: 2,
    includeFontPadding: false,
  },
  widgetPreviewIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  widgetPreviewIconsCol: {
    alignItems: 'center',
    gap: 4,
  },
  widgetPreviewIconPill: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  widgetPreviewIconPillSm: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

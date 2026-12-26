/**
 * First-Launch Onboarding Wizard
 *
 * 4-step welcome flow for brand-new installs:
 *   1. Welcome & Krsna Slava (searchable list + "I don't have a Slava")
 *   2. Name Day / Imendan (searchable list + "I don't have one")
 *   3. Language & Theme Sync (English / Serbian Cyrillic / Serbian Latin + System / Light / Dark)
 *   4. Notification Settings (Morning briefing, Evening prep, Slava & Zadušnice alerts)
 */
import * as Notifications from 'expo-notifications';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import type { SaintEntry } from '../data/types';
import { jdnToGregorian, julianToJdn, todayJdn } from '../engine/dates';
import { ALL_SAINTS, KRSNE_SLAVE } from '../engine/liturgicalDay';
import { formatDayMonth } from '../i18n/strings';
import type { AppScript } from '../i18n/transliterate';
import { SaintIconFrame } from '../services/IconographyService';
import { FONTS, type ThemePreference } from '../theme/theme';

const TOTAL_STEPS = 5;

const SCRIPT_OPTIONS: { key: AppScript; label: string }[] = [
  { key: 'en', label: 'English' },
  { key: 'sr-Cyrl', label: 'Српски (ћирилица)' },
  { key: 'sr-Latn', label: 'Srpski (latinica)' },
];

const THEME_OPTIONS: { key: ThemePreference; sr: string; en: string }[] = [
  { key: 'system', sr: 'Прати систем', en: 'System' },
  { key: 'light', sr: 'Светла', en: 'Light' },
  { key: 'dark', sr: 'Тамна', en: 'Dark' },
];

export const OnboardingWizard: React.FC = () => {
  const {
    theme,
    script,
    setScript,
    themePreference,
    setThemePreference,
    t,
    mySlavaId,
    setMySlavaId,
    myNameDayId,
    setMyNameDayId,
    notifications,
    updateNotifications,
    completeOnboarding,
  } = useApp();
  const insets = useSafeAreaInsets();

  const [step, setStep] = useState(0);
  const [slavaQuery, setSlavaQuery] = useState('');
  const [nameDayQuery, setNameDayQuery] = useState('');

  const curYear = useMemo(() => jdnToGregorian(todayJdn()).y, []);

  const filteredSlave = useMemo(() => {
    const q = slavaQuery.trim().toLowerCase();
    if (!q) return KRSNE_SLAVE;
    return KRSNE_SLAVE.filter((s) => {
      const greg = jdnToGregorian(julianToJdn(curYear, s.jm, s.jd));
      const slavaTitle = s.slavaName ? t(s.slavaName).toLowerCase() : '';
      const slavaSr = s.slavaName ? s.slavaName.sr.toLowerCase() : '';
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
  }, [slavaQuery, curYear, t]);

  const filteredSaints = useMemo(() => {
    const q = nameDayQuery.trim().toLowerCase();
    if (!q) return ALL_SAINTS.slice(0, 50);
    return ALL_SAINTS.filter((s) => {
      const greg = jdnToGregorian(julianToJdn(curYear, s.jm, s.jd));
      return (
        t(s.name).toLowerCase().includes(q) ||
        s.name.sr.toLowerCase().includes(q) ||
        s.name.en.toLowerCase().includes(q) ||
        `${greg.d}.${greg.m}`.includes(q) ||
        `${s.jd}.${s.jm}`.includes(q)
      );
    }).slice(0, 50);
  }, [nameDayQuery, curYear, t]);

  const goNext = async () => {
    if (step === 3 && Platform.OS !== 'web') {
      try {
        const perm = await Notifications.getPermissionsAsync();
        if (perm.status !== 'granted') {
          await Notifications.requestPermissionsAsync();
        }
      } catch {}
    }
    if (step < TOTAL_STEPS - 1) setStep((s) => s + 1);
    else completeOnboarding();
  };

  const goBack = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const renderSaintRow = (
    item: SaintEntry,
    selectedId: string,
    onSelect: (id: string) => void,
    useSlavaName = false,
  ) => {
    const active = selectedId === item.id;
    const greg = jdnToGregorian(julianToJdn(curYear, item.jm, item.jd));
    return (
      <Pressable
        onPress={() => onSelect(item.id)}
        style={[
          styles.listRow,
          {
            backgroundColor: active ? theme.goldSoft : theme.surface,
            borderColor: active ? theme.gold : theme.border,
          },
        ]}
      >
        <SaintIconFrame saint={item} size={42} />
        <View style={styles.listRowText}>
          <Text
            style={[styles.listRowTitle, { color: active ? theme.gold : theme.textPrimary }]}
            numberOfLines={2}
          >
            {useSlavaName && item.slavaName ? t(item.slavaName) : t(item.name)}
          </Text>
          <Text style={[styles.listRowDate, { color: theme.textSecondary }]}>
            {formatDayMonth(greg.m, greg.d, script, false)} ({formatDayMonth(item.jm, item.jd, script)})
          </Text>
        </View>
        <View
          style={[
            styles.radioOuter,
            { borderColor: active ? theme.gold : theme.border },
          ]}
        >
          {active && <View style={[styles.radioInner, { backgroundColor: theme.gold }]} />}
        </View>
      </Pressable>
    );
  };

  return (
    <View
      style={[
        styles.overlay,
        {
          backgroundColor: theme.bg,
          paddingTop: insets.top + 12,
          paddingBottom: Math.max(insets.bottom, 16) + 12,
        },
      ]}
    >
      {/* Top Bar: Back + Progress Dots (hidden on Welcome splash step 0) */}
      {step > 0 && (
        <View style={styles.topRow}>
          <Pressable
            onPress={goBack}
            style={[styles.backBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
              <Path
                d="M15 6L9 12L15 18"
                stroke={theme.textPrimary}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
            <Text numberOfLines={1} style={[styles.backBtnText, { color: theme.textPrimary }]}>
              {t({ sr: 'Назад', en: 'Back' })}
            </Text>
          </Pressable>

          <View style={styles.dotsRow}>
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  {
                    width: i === step ? 22 : 7,
                    backgroundColor: i <= step ? theme.gold : theme.border,
                  },
                ]}
              />
            ))}
          </View>

          <View style={styles.topSpacer} />
        </View>
      )}

      {/* Step 0: Welcome Page (Logo + Trilingual Greeting + Center Arrow) */}
      {step === 0 && (
        <View style={styles.welcomeBody}>
          <View style={styles.welcomeCenter}>
            <Image
              source={require('../../assets/splash-icon.png')}
              style={styles.welcomeLogo}
              resizeMode="contain"
            />
            <View style={styles.welcomeTextStack}>
              <Text style={[styles.welcomePrimary, { color: theme.textPrimary }]}>
                Welcome to Ikona
              </Text>
              <Text style={[styles.welcomeSecondary, { color: theme.gold }]}>
                Добро дошли у Икону
              </Text>
              <Text style={[styles.welcomeTertiary, { color: theme.textSecondary }]}>
                Dobro došli u Ikonu
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Step 1: Language & Theme */}
      {step === 1 && (
        <ScrollView contentContainerStyle={styles.scrollStepBody} showsVerticalScrollIndicator={false}>
          <View style={styles.headerBlock}>
            <Text style={[styles.eyebrow, { color: theme.gold }]}>
              {t({ sr: 'ИЗГЛЕД И ЈЕЗИК', en: 'LANGUAGE & THEME' })}
            </Text>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              {t({ sr: 'Прилагодите Икону', en: 'Make Ikona yours' })}
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {t({
                sr: 'Промене се одмах примењују и увек их можете изменити у профилу.',
                en: 'Changes apply live. You can always adjust these later in Profile.',
              })}
            </Text>
          </View>

          <View style={styles.sectionBlock}>
            <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
              {t({ sr: 'ЈЕЗИК И ПИСМО', en: 'LANGUAGE & SCRIPT' })}
            </Text>
            {SCRIPT_OPTIONS.map((opt) => {
              const active = script === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => setScript(opt.key)}
                  style={[
                    styles.optionCard,
                    {
                      backgroundColor: active ? theme.goldSoft : theme.surface,
                      borderColor: active ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.optionTitle, { color: active ? theme.gold : theme.textPrimary }]}>
                      {opt.label}
                    </Text>
                  </View>
                  <View style={[styles.radioOuter, { borderColor: active ? theme.gold : theme.border }]}>
                    {active && <View style={[styles.radioInner, { backgroundColor: theme.gold }]} />}
                  </View>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.sectionBlock}>
            <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
              {t({ sr: 'ТЕМА', en: 'THEME' })}
            </Text>
            <View style={styles.themeRow}>
              {THEME_OPTIONS.map((opt) => {
                const active = themePreference === opt.key;
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => setThemePreference(opt.key)}
                    style={[
                      styles.themeBtn,
                      {
                        backgroundColor: active ? theme.goldSoft : theme.surface,
                        borderColor: active ? theme.gold : theme.border,
                      },
                    ]}
                  >
                    <Text
                      numberOfLines={1}
                      style={[styles.themeBtnText, { color: active ? theme.gold : theme.textSecondary }]}
                    >
                      {t({ sr: opt.sr, en: opt.en })}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </ScrollView>
      )}

      {/* Step 2: Krsna Slava */}
      {step === 2 && (
        <View style={styles.stepBody}>
          <View style={styles.headerBlock}>
            <Text style={[styles.eyebrow, { color: theme.gold }]}>
              {t({ sr: 'КРСНА СЛАВА', en: 'KRSNA SLAVA' })}
            </Text>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              {t({ sr: 'Која је ваша Крсна слава?', en: "What's your Krsna Slava?" })}
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {t({
                sr: 'Изаберите породичну славу да бисмо вас подсећали и припремали тропар.',
                en: 'Pick your family Slava so Ikona can track your countdown and reminders.',
              })}
            </Text>
          </View>

          <View style={[styles.searchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <TextInput
              value={slavaQuery}
              onChangeText={setSlavaQuery}
              placeholder={t({ sr: 'Претражи славу или светитеља...', en: 'Search Slava or saint...' })}
              placeholderTextColor={theme.textMuted}
              style={[styles.searchInput, { color: theme.textPrimary }]}
            />
          </View>

          <FlatList
            data={filteredSlave}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => renderSaintRow(item, mySlavaId, setMySlavaId, true)}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <View style={{ alignItems: 'center', paddingVertical: 32 }}>
                <Text style={{ fontFamily: FONTS.sansMedium, fontSize: 14, color: theme.textMuted }}>
                  {t({ sr: 'Нема резултата', en: 'No results' })}
                </Text>
              </View>
            }
          />

          <Pressable
            onPress={() => {
              setMySlavaId('');
              goNext();
            }}
            style={[styles.skipBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <Text numberOfLines={1} style={[styles.skipBtnText, { color: theme.textSecondary }]}>
              {t({ sr: 'Немам Крсну славу', en: "I don't have a Slava" })}
            </Text>
          </Pressable>
        </View>
      )}

      {/* Step 3: Name Day / Imendan */}
      {step === 3 && (
        <View style={styles.stepBody}>
          <View style={styles.headerBlock}>
            <Text style={[styles.eyebrow, { color: theme.gold }]}>
              {t({ sr: 'ИМЕНДАН', en: 'NAME DAY' })}
            </Text>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              {t({ sr: 'Који је ваш имендан?', en: "What's your Name Day?" })}
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {t({
                sr: 'Претражите светитеља по чијем имену славите имендан.',
                en: 'Search for your patron saint to highlight your Name Day (Imendan).',
              })}
            </Text>
          </View>

          <View style={[styles.searchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <TextInput
              value={nameDayQuery}
              onChangeText={setNameDayQuery}
              placeholder={t({ sr: 'Претражи светитеља...', en: 'Search saint...' })}
              placeholderTextColor={theme.textMuted}
              style={[styles.searchInput, { color: theme.textPrimary }]}
            />
          </View>

          <FlatList
            data={filteredSaints}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => renderSaintRow(item, myNameDayId, setMyNameDayId, false)}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <View style={{ alignItems: 'center', paddingVertical: 32 }}>
                <Text style={{ fontFamily: FONTS.sansMedium, fontSize: 14, color: theme.textMuted }}>
                  {t({ sr: 'Нема резултата', en: 'No results' })}
                </Text>
              </View>
            }
          />

          <Pressable
            onPress={() => {
              setMyNameDayId('');
              goNext();
            }}
            style={[styles.skipBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <Text numberOfLines={1} style={[styles.skipBtnText, { color: theme.textSecondary }]}>
              {t({ sr: 'Немам имендан', en: "I don't have one" })}
            </Text>
          </Pressable>
        </View>
      )}

      {/* Step 4: Notifications */}
      {step === 4 && (
        <ScrollView contentContainerStyle={styles.scrollStepBody} showsVerticalScrollIndicator={false}>
          <View style={styles.headerBlock}>
            <Text style={[styles.eyebrow, { color: theme.gold }]}>
              {t({ sr: 'ОБАВЕШТЕЊА', en: 'NOTIFICATIONS' })}
            </Text>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              {t({ sr: 'Останите у току', en: 'Daily reminders' })}
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {t({
                sr: 'Изаберите која обавештења желите да примате.',
                en: 'Choose which gentle reminders you would like to receive.',
              })}
            </Text>
          </View>

          <View style={[styles.notifCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <View style={styles.notifRow}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.optionTitle, { color: theme.textPrimary }]}>
                  {t({ sr: 'Јутарњи преглед', en: 'Morning Briefing' })}
                </Text>
                <Text style={[styles.optionSub, { color: theme.textSecondary }]}>
                  {t({
                    sr: 'Данашњи празник, светитељ и правило поста.',
                    en: "Today's feast, saint, and fasting rule.",
                  })}
                </Text>
              </View>
              <Switch
                value={notifications.morningEnabled}
                onValueChange={(v) => updateNotifications({ morningEnabled: v })}
                trackColor={{ false: theme.border, true: theme.goldSoft }}
                thumbColor={notifications.morningEnabled ? theme.gold : theme.textMuted}
              />
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.notifRow}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.optionTitle, { color: theme.textPrimary }]}>
                  {t({ sr: 'Вечерња припрема', en: 'Evening Prep' })}
                </Text>
                <Text style={[styles.optionSub, { color: theme.textSecondary }]}>
                  {t({
                    sr: 'Подсетник за сутрашњи пост или празник.',
                    en: "Heads-up for tomorrow's fast or feast.",
                  })}
                </Text>
              </View>
              <Switch
                value={notifications.eveningPrepEnabled}
                onValueChange={(v) => updateNotifications({ eveningPrepEnabled: v })}
                trackColor={{ false: theme.border, true: theme.goldSoft }}
                thumbColor={notifications.eveningPrepEnabled ? theme.gold : theme.textMuted}
              />
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.notifRow}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.optionTitle, { color: theme.textPrimary }]}>
                  {t({ sr: 'Славе и задушнице', en: 'Slava & Zadušnice' })}
                </Text>
                <Text style={[styles.optionSub, { color: theme.textSecondary }]}>
                  {t({
                    sr: 'Подсетници за вашу славу, имендан и задушнице.',
                    en: 'Alerts for your Slava, Name Day, and Soul Saturdays.',
                  })}
                </Text>
              </View>
              <Switch
                value={notifications.slavaAndZadusniceAlerts}
                onValueChange={(v) => updateNotifications({ slavaAndZadusniceAlerts: v })}
                trackColor={{ false: theme.border, true: theme.goldSoft }}
                thumbColor={notifications.slavaAndZadusniceAlerts ? theme.gold : theme.textMuted}
              />
            </View>
          </View>
        </ScrollView>
      )}

      {/* Footer Action: Center Arrow on Welcome, Primary Button on Steps 1-4 */}
      <View style={styles.footer}>
        {step === 0 ? (
          <View style={styles.welcomeFooterCenter}>
            <Pressable
              onPress={goNext}
              style={[styles.welcomeArrowBtn, { backgroundColor: theme.gold }]}
              accessibilityRole="button"
              accessibilityLabel="Continue"
            >
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M5 12H19M13 6L19 12L13 18"
                  stroke="#121214"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </Pressable>
          </View>
        ) : (
          <Pressable onPress={goNext} style={[styles.primaryBtn, { backgroundColor: theme.gold }]}>
            <Text numberOfLines={1} style={styles.primaryBtnText}>
              {step < TOTAL_STEPS - 1
                ? t({ sr: 'Даље', en: 'Next' })
                : t({ sr: 'Заврши и отвори Икону', en: 'Finish & Open Ikona' })}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
    paddingHorizontal: 18,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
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
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 34,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    gap: 2,
  },
  backBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 7,
    borderRadius: 4,
  },
  topSpacer: {
    width: 36,
  },
  welcomeBody: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeCenter: {
    alignItems: 'center',
    gap: 24,
  },
  welcomeLogo: {
    width: 148,
    height: 148,
  },
  welcomeTextStack: {
    alignItems: 'center',
    gap: 8,
  },
  welcomePrimary: {
    fontFamily: FONTS.serifBold,
    fontSize: 30,
    textAlign: 'center',
    includeFontPadding: false,
  },
  welcomeSecondary: {
    fontFamily: FONTS.serifSemiBold,
    fontSize: 22,
    textAlign: 'center',
    includeFontPadding: false,
  },
  welcomeTertiary: {
    fontFamily: FONTS.serifRegular,
    fontSize: 20,
    textAlign: 'center',
    includeFontPadding: false,
  },
  welcomeFooterCenter: {
    alignItems: 'center',
    paddingBottom: 14,
  },
  welcomeArrowBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBody: {
    flex: 1,
    gap: 12,
  },
  scrollStepBody: {
    gap: 18,
    paddingBottom: 20,
  },
  headerBlock: {
    gap: 5,
    marginTop: 6,
  },
  eyebrow: {
    fontFamily: FONTS.sansBold,
    fontSize: 11,
    letterSpacing: 1,
    includeFontPadding: false,
  },
  title: {
    fontFamily: FONTS.serifBold,
    fontSize: 28,
    lineHeight: 33,
    includeFontPadding: false,
  },
  subtitle: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 19,
    includeFontPadding: false,
  },
  searchBox: {
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  searchInput: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    paddingVertical: 0,
    includeFontPadding: false,
  },
  listContent: {
    gap: 8,
    paddingBottom: 8,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 13,
    borderWidth: 1,
  },
  listRowText: {
    flex: 1,
    gap: 2,
  },
  listRowTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    includeFontPadding: false,
  },
  listRowDate: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    includeFontPadding: false,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  skipBtn: {
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  skipBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
  },
  sectionBlock: {
    gap: 8,
  },
  sectionLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.8,
    includeFontPadding: false,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 13,
    borderWidth: 1,
  },
  optionTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14.5,
    includeFontPadding: false,
  },
  optionSub: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    includeFontPadding: false,
  },
  themeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  themeBtn: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  themeBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
  },
  notifCard: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  notifRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
  },
  divider: {
    height: 1,
  },
  footer: {
    paddingTop: 10,
  },
  primaryBtn: {
    height: 48,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontFamily: FONTS.sansBold,
    fontSize: 14.5,
    color: '#121214',
    includeFontPadding: false,
  },
});

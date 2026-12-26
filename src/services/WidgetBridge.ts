/**
 * WidgetBridge
 *
 * Bridges the liturgical engine, Menaion saints, fasting rules, moon phases,
 * and user language/theme settings to Android Native AppWidgets (4x1 & 2x1)
 * across all 3 styles (App Adaptive, App Obsidian Dark, and Material You).
 */
import { NativeModules, Platform } from 'react-native';
import { jdnToGregorian, todayJdn } from '../engine/dates';
import { getDayInfo } from '../engine/liturgicalDay';
import { MONTHS_SHORT, WEEKDAYS_LONG, WEEKDAYS_SHORT } from '../i18n/strings';
import { localizeBi, type AppScript } from '../i18n/transliterate';
import type { ThemeMode } from '../theme/theme';
import { resolveSaintIconUrl } from './iconResolver';

const { IkonaWidgetModule } = NativeModules;

export interface WidgetDayPayload {
  dateKey: string; // "YYYY-MM-DD"
  weekdayName: string; // "Среда" / "Wednesday"
  weekdayShort: string; // "Сре" / "Wed"
  gregorianDate: string; // "29. нов" / "29. Nov"
  julianDate: string; // "(16. нов)" / "(16. Nov)"
  saintName: string; // Saint commemoration title
  isCrvenoSlovo: boolean;
  isGreatFeast: boolean;
  isSlava: boolean;
  slavaLabel: string; // "СЛАВА" / "SLAVA"
  fastType: string; // "NA_VODI", "NA_ULJU", "RIBA", "BELI_MRS", "MRS"
  fastReason: string;
  moonPhaseIndex: number; // 0..7
  iconUrl: string;
}

export interface WidgetSyncPayload {
  today: WidgetDayPayload;
  upcomingDays: WidgetDayPayload[];
  themeMode: ThemeMode;
  script: AppScript;
}

export async function buildWidgetDayPayload(jdn: number, script: AppScript): Promise<WidgetDayPayload> {
  const info = getDayInfo(jdn);
  const greg = jdnToGregorian(jdn);
  const dateKey = `${greg.y}-${String(greg.m).padStart(2, '0')}-${String(greg.d).padStart(2, '0')}`;

  const t = (bi: Parameters<typeof localizeBi>[0]) => localizeBi(bi, script);

  const weekdayName = t(WEEKDAYS_LONG[info.weekday]);
  const weekdayShort = t(WEEKDAYS_SHORT[info.weekday]);
  const gregorianDate = `${info.gregorian.d}. ${t(MONTHS_SHORT[info.gregorian.m - 1])}`;
  const julianDate = `(${info.julian.d}. ${t(MONTHS_SHORT[info.julian.m - 1])})`;
  const saintName = t(info.primarySaint.name);
  const isCrvenoSlovo = info.isCrvenoSlovo;
  const isGreatFeast = info.rank === 'great';
  const isSlava = info.primarySaint.slava === true;
  const slavaLabel = t({ sr: 'СЛАВА', en: 'SLAVA' });
  const fastType = info.fast.type;
  const fastReason = t(info.fast.reason);
  const moonPhaseIndex = info.moon.index;

  let iconUrl = '';
  try {
    const resolved = await resolveSaintIconUrl(info.primarySaint);
    if (resolved) iconUrl = resolved;
  } catch {}

  return {
    dateKey,
    weekdayName,
    weekdayShort,
    gregorianDate,
    julianDate,
    saintName,
    isCrvenoSlovo,
    isGreatFeast,
    isSlava,
    slavaLabel,
    fastType,
    fastReason,
    moonPhaseIndex,
    iconUrl,
  };
}

export async function syncWidgetData(script: AppScript, themeMode: ThemeMode): Promise<void> {
  if (Platform.OS !== 'android' || !IkonaWidgetModule?.updateWidgetData) return;

  try {
    const curJdn = todayJdn();
    const today = await buildWidgetDayPayload(curJdn, script);

    // Pre-calculate next 14 days
    const upcomingDays: WidgetDayPayload[] = [];
    for (let offset = 1; offset <= 14; offset++) {
      const nextDay = await buildWidgetDayPayload(curJdn + offset, script);
      upcomingDays.push(nextDay);
    }

    const payload: WidgetSyncPayload = {
      today,
      upcomingDays,
      themeMode,
      script,
    };

    await IkonaWidgetModule.updateWidgetData(JSON.stringify(payload));
  } catch (e) {
    console.warn('[WidgetBridge] Failed to sync widget data:', e);
  }
}

export async function pinWidget(
  widgetKey: '4x1_adaptive' | '4x1_dark' | '4x1_material' | '2x1_adaptive' | '2x1_dark' | '2x1_material',
): Promise<boolean> {
  if (Platform.OS !== 'android' || !IkonaWidgetModule?.pinWidget) return false;
  try {
    return await IkonaWidgetModule.pinWidget(widgetKey);
  } catch {
    return false;
  }
}

export function syncNativeThemePreference(preference: 'system' | 'light' | 'dark'): void {
  if (Platform.OS !== 'android' || !IkonaWidgetModule?.setThemePreference) return;
  try {
    IkonaWidgetModule.setThemePreference(preference);
  } catch {}
}

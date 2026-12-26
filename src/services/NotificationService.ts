/**
 * Smart Push Notification Engine (Preview Generator + Local Scheduler)
 *
 * Implements:
 *   1. Morning Liturgical & Fasting Briefing (Default 7:30 AM)
 *      Configurable for Every Day, Crvena Slova + Fasting Days, or Major Feasts Only.
 *   2. Evening Meal-Prep Fast Alert (Default 8:00 PM night before)
 *      Alerts the evening before a Wednesday/Friday or strict fast day.
 *   3. Smart Trapave Sedmice Suppression
 *      Automatically suppresses Wednesday/Friday fast reminders during fast-free weeks
 *      (Bright Week, Christmastide, Publican & Pharisee week, Trinity week, Cheesefare week).
 *   4. Slava, Name Day & Zadušnice Evening-before and Morning-of Reminders.
 */
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { NotificationSettings, TaggedSlavaGuest } from '../context/AppContext';
import type { Bi } from '../data/types';
import { jdnToDate, todayJdn, weekday } from '../engine/dates';
import { FAST_LABELS, SEASON_NAMES } from '../engine/fasting';
import { getDayInfo } from '../engine/liturgicalDay';
import { localizeBi, type AppScript } from '../i18n/transliterate';

export interface ScheduledAlertItem {
  id: string;
  jdn: number;
  fireDate: Date;
  kind: 'morning' | 'evening_prep' | 'slava' | 'zadusnice' | 'suppressed_trapava';
  title: Bi;
  body: Bi;
}

export function buildUpcomingAlerts(
  fromJdn: number,
  daysAhead: number,
  settings: NotificationSettings,
  mySlavaId: string,
  myNameDayId: string,
  taggedSlave: TaggedSlavaGuest[],
): ScheduledAlertItem[] {
  const alerts: ScheduledAlertItem[] = [];

  for (let offset = 0; offset < daysAhead; offset++) {
    const jdn = fromJdn + offset;
    const info = getDayInfo(jdn);
    const tomorrowJdn = jdn + 1;
    const tomorrow = getDayInfo(tomorrowJdn);
    const wdTomorrow = weekday(tomorrowJdn);

    // 1. Morning Liturgical & Fasting Briefing
    if (settings.morningEnabled) {
      const passesFilter =
        settings.morningFilter === 'EVERY_DAY' ||
        (settings.morningFilter === 'CRVENA_AND_FASTS' && (info.isCrvenoSlovo || info.fast.isFastDay)) ||
        (settings.morningFilter === 'MAJOR_ONLY' && info.rank === 'great');

      if (passesFilter) {
        const fastText = FAST_LABELS[info.fast.type];
        alerts.push({
          id: `morning-${jdn}`,
          jdn,
          fireDate: jdnToDate(jdn, settings.morningHour, settings.morningMinute),
          kind: 'morning',
          title: {
            sr: `${info.isCrvenoSlovo ? '✚ ' : ''}${info.primarySaint.name.sr}`,
            en: `${info.isCrvenoSlovo ? '✚ ' : ''}${info.primarySaint.name.en}`,
          },
          body: {
            sr: `${fastText.sr} • ${SEASON_NAMES[info.fast.season].sr}. ${info.fast.reason.sr}`,
            en: `${fastText.en} • ${SEASON_NAMES[info.fast.season].en}. ${info.fast.reason.en}`,
          },
        });
      }
    }

    // 2. Evening Meal-Prep Fast Alert (night before a fast day) + Trapave Sedmice Suppression
    if (settings.eveningPrepEnabled) {
      const isTomorrowWedFri = wdTomorrow === 3 || wdTomorrow === 5;
      if (tomorrow.fast.fastFree && isTomorrowWedFri && settings.suppressTrapaveSedmice) {
        // Record suppressed notice so user can verify Smart Trapave Sedmice Suppression in UI
        alerts.push({
          id: `suppressed-${tomorrowJdn}`,
          jdn,
          fireDate: jdnToDate(jdn, settings.eveningHour, settings.eveningMinute),
          kind: 'suppressed_trapava',
          title: {
            sr: `Без поста сутра (${SEASON_NAMES[tomorrow.fast.season].sr})`,
            en: `Fast Alert Suppressed (${SEASON_NAMES[tomorrow.fast.season].en})`,
          },
          body: {
            sr: `Аутоматски искључен подсетник за среду/петак: ${tomorrow.fast.reason.sr}`,
            en: `Wednesday/Friday fast alert automatically suppressed: ${tomorrow.fast.reason.en}`,
          },
        });
      } else if (tomorrow.fast.isFastDay) {
        const tFast = FAST_LABELS[tomorrow.fast.type];
        alerts.push({
          id: `evening-${tomorrowJdn}`,
          jdn,
          fireDate: jdnToDate(jdn, settings.eveningHour, settings.eveningMinute),
          kind: 'evening_prep',
          title: {
            sr: `Припрема за сутрашњи пост: ${tFast.sr}`,
            en: `Meal-Prep Alert for Tomorrow: ${tFast.en}`,
          },
          body: {
            sr: `Сутра (${tomorrow.primarySaint.name.sr}): ${tomorrow.fast.reason.sr}`,
            en: `Tomorrow (${tomorrow.primarySaint.name.en}): ${tomorrow.fast.reason.en}`,
          },
        });
      }
    }

    // 3. Slava, Name Day & Zadušnice Alerts
    if (settings.slavaAndZadusniceAlerts) {
      if (tomorrow.isZadusnica) {
        alerts.push({
          id: `zadusnice-${tomorrowJdn}`,
          jdn,
          fireDate: jdnToDate(jdn, 18, 30),
          kind: 'zadusnice',
          title: {
            sr: 'Сутра су Задушнице – помен упокојенима',
            en: 'Tomorrow is Zadušnice (Saturday of Souls)',
          },
          body: {
            sr: `${tomorrow.primarySaint.name.sr}. Припремите жито (кољиво), свеће и списак имена за помен.`,
            en: `${tomorrow.primarySaint.name.en}. Prepare wheat (koljivo), candles, and names of the departed for commemoration.`,
          },
        });
      }

      const isMySlavaTomorrow = tomorrow.saints.some((s) => s.id === mySlavaId);
      const isMyNameDayTomorrow = tomorrow.saints.some((s) => s.id === myNameDayId);
      const taggedTomorrow = taggedSlave.filter((tag) => tomorrow.saints.some((s) => s.id === tag.saintId));

      if (isMySlavaTomorrow || isMyNameDayTomorrow || taggedTomorrow.length > 0) {
        const whoSr = [
          isMySlavaTomorrow ? 'Ваша Крсна слава' : null,
          isMyNameDayTomorrow ? 'Ваш Имендан' : null,
          ...taggedTomorrow.map((t) => `Слава: ${t.contactName}`),
        ]
          .filter(Boolean)
          .join(' • ');
        const whoEn = [
          isMySlavaTomorrow ? 'Your Family Slava' : null,
          isMyNameDayTomorrow ? 'Your Name Day' : null,
          ...taggedTomorrow.map((t) => `Slava: ${t.contactName}`),
        ]
          .filter(Boolean)
          .join(' • ');

        alerts.push({
          id: `slava-${tomorrowJdn}`,
          jdn,
          fireDate: jdnToDate(jdn, 19, 0),
          kind: 'slava',
          title: {
            sr: `Подсетник за славу: ${tomorrow.primarySaint.name.sr}`,
            en: `Slava Reminder: ${tomorrow.primarySaint.name.en}`,
          },
          body: {
            sr: `${whoSr} (${FAST_LABELS[tomorrow.fast.type].sr})`,
            en: `${whoEn} (${FAST_LABELS[tomorrow.fast.type].en})`,
          },
        });
      }
    }
  }

  return alerts;
}

export async function syncLocalNotifications(
  settings: NotificationSettings,
  script: AppScript,
  mySlavaId: string,
  myNameDayId: string,
  taggedSlave: TaggedSlavaGuest[],
): Promise<{ scheduled: number; permissionGranted: boolean }> {
  if (Platform.OS === 'web') {
    const items = buildUpcomingAlerts(todayJdn(), 14, settings, mySlavaId, myNameDayId, taggedSlave).filter(
      (i) => i.kind !== 'suppressed_trapava',
    );
    return { scheduled: items.length, permissionGranted: true };
  }

  try {
    const perm = await Notifications.getPermissionsAsync();
    let granted = perm.granted;
    if (!granted) {
      const req = await Notifications.requestPermissionsAsync();
      granted = req.granted;
    }
    if (!granted) return { scheduled: 0, permissionGranted: false };

    await Notifications.cancelAllScheduledNotificationsAsync();
    const items = buildUpcomingAlerts(todayJdn(), 14, settings, mySlavaId, myNameDayId, taggedSlave).filter(
      (i) => i.kind !== 'suppressed_trapava' && i.fireDate.getTime() > Date.now(),
    );

    for (const item of items) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: localizeBi(item.title, script),
          body: localizeBi(item.body, script),
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: item.fireDate,
        },
      });
    }
    return { scheduled: items.length, permissionGranted: true };
  } catch {
    return { scheduled: 0, permissionGranted: false };
  }
}

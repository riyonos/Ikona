/**
 * LiveEventsService
 *
 * Keeps parish community events fresh on installed APKs with zero rebuilds:
 * 1. Immediately returns cached events from AsyncStorage (or bundled parishEvents.json)
 * 2. When LIVE_EVENTS_URL is configured (after pushing the repo to GitHub),
 *    fetches the latest JSON updated daily by `.github/workflows/sync-events.yml`,
 *    saves it to AsyncStorage, and returns the fresh list.
 * 3. Falls back cleanly to cached/bundled events when offline.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { PARISH_EVENTS, type ParishEvent } from '../data/parishes';

const CACHE_KEY = '@ikona/live-events/v1';

/**
 * Set this to your GitHub repo's raw URL after pushing:
 * Example: 'https://raw.githubusercontent.com/<username>/Ikona/master/src/data/parishEvents.json'
 */
export const LIVE_EVENTS_URL =
  'https://raw.githubusercontent.com/riyonos/Ikona/master/src/data/parishEvents.json';

export async function fetchLiveParishEvents(): Promise<ParishEvent[]> {
  if (!LIVE_EVENTS_URL) {
    return PARISH_EVENTS;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(LIVE_EVENTS_URL, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('Invalid events payload');

    const nowMs = Date.now() - 24 * 60 * 60 * 1000; // keep events from last 24h onward
    const fresh = (data as ParishEvent[]).filter(
      (ev) => ev?.id && ev?.parishId && ev?.startIso && new Date(ev.startIso).getTime() >= nowMs,
    );

    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(fresh));
    return fresh;
  } catch {
    try {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed as ParishEvent[];
      }
    } catch {}
    return PARISH_EVENTS;
  }
}

export function useLiveParishEvents(): ParishEvent[] {
  const [events, setEvents] = useState<ParishEvent[]>(PARISH_EVENTS);

  useEffect(() => {
    let active = true;
    // Load cached copy immediately if available, then refresh in background
    AsyncStorage.getItem(CACHE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setEvents(parsed as ParishEvent[]);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!LIVE_EVENTS_URL) return;
        fetchLiveParishEvents().then((fresh) => {
          if (active && fresh.length > 0) setEvents(fresh);
        });
      });

    return () => {
      active = false;
    };
  }, []);

  return events;
}

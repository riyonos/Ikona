/**
 * LocationService
 *
 * Requests foreground location permission ONLY when the user opens the Map tab.
 * Provides Haversine distance calculation in miles for sorting parishes & events
 * closest-first with zero external API calls.
 */
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

export interface UserCoords {
  lat: number;
  lng: number;
}

const EARTH_RADIUS_MILES = 3958.8;

export function distanceMiles(a: UserCoords, b: UserCoords): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * EARTH_RADIUS_MILES * Math.asin(Math.sqrt(h));
}

export function formatDistance(miles: number): string {
  if (miles < 1) return '<1 mi';
  if (miles < 100) return `${Math.round(miles)} mi`;
  return `${Math.round(miles).toLocaleString()} mi`;
}

export function useUserLocation(): UserCoords | null {
  const [coords, setCoords] = useState<UserCoords | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    let active = true;

    (async () => {
      try {
        const perm = await Location.requestForegroundPermissionsAsync();
        if (perm.status !== 'granted' || !active) return;

        // Try last known position first for instant sorting
        const last = await Location.getLastKnownPositionAsync();
        if (last && active) {
          setCoords({ lat: last.coords.latitude, lng: last.coords.longitude });
        }

        const current = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        if (current && active) {
          setCoords({ lat: current.coords.latitude, lng: current.coords.longitude });
        }
      } catch {
        // Permission denied or location unavailable — silently keep default sorting
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  return coords;
}

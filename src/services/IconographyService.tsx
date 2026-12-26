/**
 * IconographyService & SaintIconFrame
 *
 * 3-tier authentic Byzantine Icon system:
 *   1. Pre-seeded verified Wikimedia Commons public-domain URLs in `saints.json`
 *   2. Runtime Wikimedia Commons API resolver with in-memory & AsyncStorage cache
 *   3. Unified visual frame (`borderRadius: 12`, `1px` muted gold border `#D4AF37` at 25% opacity)
 *      with a custom SVG Byzantine Christogram (`IC XC NI KA`) / Halo Monogram fallback
 *      so a broken image state never appears.
 */
import React, { useEffect, useState } from 'react';
import { Animated, Image, StyleSheet, View, type ViewStyle } from 'react-native';
import Svg, { Circle, G, Line, Path, Text as SvgText } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import type { SaintEntry } from '../data/types';
import { CATEGORY_DEFAULT_ICON, resolveSaintIconUrl } from './iconResolver';

export { CATEGORY_DEFAULT_ICON, resolveSaintIconUrl };

const IMAGE_HEADERS = { 'User-Agent': 'IkonaOrthodoxCalendar/1.0 (https://ikona.app)' };
const loadedUriCache = new Set<string>();

export function prefetchSaintIcon(url?: string | null): void {
  if (!url || loadedUriCache.has(url)) return;
  Image.prefetch(url)
    .then((ok) => {
      if (ok) loadedUriCache.add(url);
    })
    .catch(() => {});
}

export const ByzantineChristogram: React.FC<{ size?: number; color?: string }> = ({ size = 76, color = '#D4AF37' }) => (
  <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    {/* Outer & inner nimbus (halo) rings */}
    <Circle cx="50" cy="50" r="44" stroke={color} strokeWidth="1.2" strokeOpacity="0.65" />
    <Circle cx="50" cy="50" r="38" stroke={color} strokeWidth="0.8" strokeDasharray="2 3" strokeOpacity="0.45" />
    {/* Cross arms inside halo */}
    <Line x1="50" y1="12" x2="50" y2="88" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <Line x1="38" y1="24" x2="62" y2="24" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    <Line x1="18" y1="44" x2="82" y2="44" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <Line x1="36" y1="68" x2="64" y2="75" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    {/* Decorative diamond center */}
    <Path d="M50 38L56 44L50 50L44 44Z" stroke={color} strokeWidth="1.1" fill="none" />
    {/* IC XC NI KA */}
    <G>
      <SvgText x="27" y="37" fill={color} fontSize="9.5" fontWeight="600" textAnchor="middle" letterSpacing="1">
        ІС
      </SvgText>
      <SvgText x="73" y="37" fill={color} fontSize="9.5" fontWeight="600" textAnchor="middle" letterSpacing="1">
        ХС
      </SvgText>
      <SvgText x="27" y="61" fill={color} fontSize="9" fontWeight="600" textAnchor="middle" letterSpacing="1">
        НІ
      </SvgText>
      <SvgText x="73" y="61" fill={color} fontSize="9" fontWeight="600" textAnchor="middle" letterSpacing="1">
        КА
      </SvgText>
    </G>
  </Svg>
);

export interface SaintIconFrameProps {
  saint: SaintEntry;
  size?: number;
  width?: number;
  height?: number;
  style?: ViewStyle;
}

export const SaintIconFrame: React.FC<SaintIconFrameProps> = ({
  saint,
  size = 88,
  width: propWidth,
  height: propHeight,
  style,
}) => {
  const { theme } = useApp();
  const [resolvedMap, setResolvedMap] = useState<{ id: string; url: string } | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);
  const [retryState, setRetryState] = useState<{ id: string; attempt: number } | null>(null);

  useEffect(() => {
    let active = true;
    if (!saint.icon) {
      resolveSaintIconUrl(saint).then((resolved) => {
        if (active && resolved) {
          setResolvedMap({ id: saint.id, url: resolved });
        }
      });
    }
    return () => {
      active = false;
    };
  }, [saint]);

  const frameWidth = propWidth ?? size;
  const frameHeight = propHeight ?? Math.round(frameWidth * 1.33);

  const uri =
    resolvedMap?.id === saint.id ? resolvedMap.url : (saint.icon ?? null);
  const failed = failedId === saint.id;
  const retryAttempt = retryState?.id === saint.id ? retryState.attempt : 0;

  const [fadeAnim] = useState(() => new Animated.Value(uri && loadedUriCache.has(uri) ? 1 : 0));
  const [loadedUri, setLoadedUri] = useState<string | null>(null);
  const isLoaded = Boolean(uri && !failed && (loadedUriCache.has(uri) || loadedUri === uri));

  useEffect(() => {
    if (!uri || failed) {
      fadeAnim.setValue(0);
      return;
    }
    fadeAnim.setValue(loadedUriCache.has(uri) ? 1 : 0);
  }, [uri, failed, fadeAnim]);

  const handleLoad = () => {
    if (!uri) return;
    loadedUriCache.add(uri);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setLoadedUri(uri);
    });
  };

  return (
    <View
      style={[
        styles.frame,
        {
          width: frameWidth,
          height: frameHeight,
          backgroundColor: theme.goldSoft,
          borderColor: theme.goldBorder,
        },
        style,
      ]}
    >
      {/* Keep golden monogram underneath while loading so a black box never appears */}
      {(!isLoaded || !uri || failed) && (
        <ByzantineChristogram size={Math.round(frameWidth * 0.72)} color={theme.gold} />
      )}

      {uri && !failed && (
        <Animated.View style={[styles.imageLayer, { opacity: fadeAnim }]}>
          <Image
            key={`${uri}-${retryAttempt}`}
            source={{
              uri,
              headers: IMAGE_HEADERS,
            }}
            style={styles.image}
            resizeMode="cover"
            fadeDuration={0}
            onLoad={handleLoad}
            onError={() => {
              // On first launch, Wikimedia can transiently fail/rate-limit once.
              // Retry the actual saint icon once before falling back to a generic category icon.
              if (retryAttempt < 1) {
                setTimeout(() => {
                  setRetryState({ id: saint.id, attempt: 1 });
                }, 800);
                return;
              }
              const catFallback = CATEGORY_DEFAULT_ICON[saint.category];
              if (catFallback && uri !== catFallback) {
                setResolvedMap({ id: saint.id, url: catFallback });
              } else {
                setFailedId(saint.id);
              }
            }}
          />
          <View style={styles.vignette} pointerEvents="none" />
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  vignette: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 18, 20, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.22)',
    borderRadius: 12,
  },
});

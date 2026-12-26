/**
 * ChurchMapView
 *
 * Real interactive cartographic map powered by Leaflet + CartoDB Dark Matter / Positron
 * inside react-native-webview:
 * - Zero Google Maps API key, zero Google Maps visual clutter
 * - Matches Ikona's obsidian-and-gold (dark) / parchment-and-gold (light) aesthetic
 * - Smooth pinch-to-zoom, pan, street-level zoom, gold church pins, and clustering
 * - Tap any church pin to filter the upcoming events list below
 */
import React, { useEffect, useMemo, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import { useApp } from '../context/AppContext';
import type { Parish } from '../data/parishes';
import { FONTS } from '../theme/theme';

const TypedWebView = WebView as unknown as React.ComponentType<Record<string, unknown>>;

export interface ChurchMapViewProps {
  parishes: Parish[];
  selectedParishId: string | null;
  onSelectParish: (id: string | null) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const ChurchMapView: React.FC<ChurchMapViewProps> = ({
  parishes,
  selectedParishId,
  onSelectParish,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const { theme } = useApp();
  const webViewRef = useRef<{ injectJavaScript: (script: string) => void } | null>(null);
  const isDark = theme.mode === 'dark';

  const pinsJson = useMemo(
    () =>
      JSON.stringify(
        parishes.map((p) => ({
          id: p.id,
          name: p.name.en,
          city: `${p.city}, ${p.region}`,
          lat: p.lat,
          lng: p.lng,
        })),
      ),
    [parishes],
  );

  // Build self-contained Leaflet + CartoDB HTML document
  const html = useMemo(() => {
    const bg = isDark ? '#181A20' : '#E8E3D8';
    // Esri World Gray Canvas: ultra-clean metro-style basemap (zero API key, no highway clutter)
    const tileUrl =
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';
    const tileFilter = isDark
      ? 'invert(92%) brightness(0.96) contrast(1.08) saturate(0)'
      : 'sepia(0.18) brightness(0.98) contrast(0.95) saturate(0.25)';
    const pinColor = isDark ? '#D4AF37' : '#B88D1D';
    const pinStroke = isDark ? '#0D0E12' : '#FFFFFF';
    const clusterBg = isDark ? 'rgba(212, 175, 55, 0.22)' : 'rgba(184, 141, 29, 0.20)';
    const clusterBorder = pinColor;
    const clusterText = isDark ? '#F5E6B3' : '#3E2E05';

    return `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    html, body, #map { width: 100%; height: 100%; background: ${bg}; overflow: hidden; }
    .leaflet-tile-pane { filter: ${tileFilter}; }
    .leaflet-control-attribution { font-size: 8px !important; opacity: 0.45; background: transparent !important; color: ${isDark ? '#888' : '#555'} !important; }
    .leaflet-control-attribution a { color: inherit !important; }
    .ikona-cluster {
      background: ${clusterBg};
      border: 1.5px solid ${clusterBorder};
      border-radius: 999px;
      color: ${clusterText};
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 11px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.35);
    }
    .ikona-pin {
      width: 14px;
      height: 14px;
      border-radius: 7px;
      background: ${pinColor};
      border: 2px solid ${pinStroke};
      box-shadow: 0 0 0 3px ${isDark ? 'rgba(212,175,55,0.22)' : 'rgba(184,141,29,0.22)'};
      transition: transform 0.15s ease;
    }
    .ikona-pin.selected {
      width: 20px;
      height: 20px;
      border-radius: 10px;
      background: #F5D76E;
      border: 2.5px solid ${pinStroke};
      box-shadow: 0 0 0 6px rgba(212,175,55,0.38);
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js"></script>
  <script>
    const map = L.map('map', {
      zoomControl: false,
      attributionControl: false,
      worldCopyJump: true,
      minZoom: 2,
      maxZoom: 18,
    }).setView([42.5, -94.0], 3);

    L.tileLayer('${tileUrl}', {
      maxZoom: 16,
      attribution: '© Esri © OpenStreetMap',
    }).addTo(map);

    const parishes = ${pinsJson};
    const markers = L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 42,
      spiderfyOnMaxZoom: true,
      iconCreateFunction: function(cluster) {
        const count = cluster.getChildCount();
        const size = count >= 50 ? 36 : count >= 15 ? 32 : 28;
        return L.divIcon({
          html: '<div class="ikona-cluster" style="width:' + size + 'px;height:' + size + 'px;">' + count + '</div>',
          className: '',
          iconSize: [size, size],
        });
      },
    });

    const markerById = {};
    let currentSelected = null;

    function makeIcon(selected) {
      const sz = selected ? 20 : 14;
      return L.divIcon({
        html: '<div class="ikona-pin' + (selected ? ' selected' : '') + '"></div>',
        className: '',
        iconSize: [sz, sz],
        iconAnchor: [sz / 2, sz / 2],
      });
    }

    parishes.forEach(function(p) {
      const m = L.marker([p.lat, p.lng], { icon: makeIcon(false) });
      m.on('click', function() {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'selectParish', id: p.id }));
      });
      markerById[p.id] = m;
      markers.addLayer(m);
    });

    map.addLayer(markers);

    window.setSelectedParish = function(id) {
      if (currentSelected && markerById[currentSelected]) {
        markerById[currentSelected].setIcon(makeIcon(false));
      }
      currentSelected = id;
      if (id && markerById[id]) {
        const m = markerById[id];
        m.setIcon(makeIcon(true));
        map.flyTo(m.getLatLng(), Math.max(map.getZoom(), 9), { duration: 0.6 });
      }
    };

    window.resetNorthAmerica = function() {
      map.flyTo([42.5, -94.0], 3, { duration: 0.6 });
    };

    window.zoomIn = function() { map.zoomIn(); };
    window.zoomOut = function() { map.zoomOut(); };

    map.on('click', function() {
      window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'selectParish', id: null }));
    });
  </script>
</body>
</html>`;
  }, [isDark, pinsJson]);

  // Sync selected parish highlight into Leaflet
  useEffect(() => {
    const idArg = selectedParishId ? `'${selectedParishId.replace(/'/g, '')}'` : 'null';
    webViewRef.current?.injectJavaScript(`window.setSelectedParish && window.setSelectedParish(${idArg}); true;`);
  }, [selectedParishId]);

  const handleMessage = (event: WebViewMessageEvent) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data?.type === 'selectParish') {
        onSelectParish(data.id ?? null);
      }
    } catch {}
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0D0E12' : '#EFECE4', borderColor: theme.border }]}>
      <TypedWebView
        key={`${isDark ? 'gray-dark-v3' : 'gray-light-v3'}-${parishes.length}`}
        ref={webViewRef}
        source={{ html }}
        originWhitelist={['*']}
        onMessage={handleMessage}
        javaScriptEnabled
        domStorageEnabled
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        onShouldStartLoadWithRequest={(req: { url?: string }) => {
          const u = req?.url ?? '';
          return u === '' || u.startsWith('about:') || u.startsWith('data:');
        }}
        style={styles.webview}
      />

      {/* Subtle Parish Count Badge */}
      <View style={[styles.regionBadge, { backgroundColor: theme.surface + 'DF', borderColor: theme.border }]}>
        <Text style={[styles.regionBadgeText, { color: theme.gold }]}>
          {parishes.length} PARISHES
        </Text>
      </View>

      {/* Top-Right: Full-Screen Toggle */}
      <Pressable
        onPress={onToggleFullscreen}
        style={[styles.ctrlBtn, styles.fullscreenBtn, { backgroundColor: theme.surface + 'EB', borderColor: theme.border }]}
        accessibilityRole="button"
        accessibilityLabel={isFullscreen ? 'Exit full screen map' : 'Full screen map'}
      >
        <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
          {isFullscreen ? (
            <Path
              d="M9 4V9H4M15 4V9H20M9 20V15H4M15 20V15H20"
              stroke={theme.textPrimary}
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <Path
              d="M4 9V4H9M20 9V4H15M4 15V20H9M20 15V20H15"
              stroke={theme.textPrimary}
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </Svg>
      </Pressable>

      {/* Bottom-Right: Reset to North America */}
      <Pressable
        onPress={() => webViewRef.current?.injectJavaScript('window.resetNorthAmerica && window.resetNorthAmerica(); true;')}
        style={[styles.ctrlBtn, styles.resetBtn, { backgroundColor: theme.surface + 'EB', borderColor: theme.border }]}
        accessibilityLabel="Center on North America"
      >
        <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="4" stroke={theme.gold} strokeWidth={1.8} />
          <Path d="M12 2V5M12 19V22M2 12H5M19 12H22" stroke={theme.gold} strokeWidth={1.8} strokeLinecap="round" />
        </Svg>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    borderBottomWidth: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  regionBadge: {
    position: 'absolute',
    top: 10,
    left: 12,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  regionBadgeText: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    letterSpacing: 0.7,
    includeFontPadding: false,
  },
  ctrlBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullscreenBtn: {
    position: 'absolute',
    top: 10,
    right: 12,
  },
  resetBtn: {
    position: 'absolute',
    bottom: 24,
    right: 12,
  },
});

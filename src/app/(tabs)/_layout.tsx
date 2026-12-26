import { Tabs, useSegments } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { CathedralTopBar } from '../../components/CathedralTopBar';
import { DayDetailModal } from '../../components/DayDetailModal';
import { SaintDetailModal } from '../../components/SaintDetailModal';
import { SlavaKolacIcon } from '../../components/SlavaKolacIcon';
import { useApp } from '../../context/AppContext';
import { UI_STRINGS } from '../../i18n/strings';

const TAB_ICON_SIZE = 29;

const TabIconToday: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={TAB_ICON_SIZE} height={TAB_ICON_SIZE} viewBox="0 0 24 24" fill="none">
    <Path
      d="M5 20V11C5 7.1 8.1 4 12 4C15.9 4 19 7.1 19 11V20H5Z"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Line x1="12" y1="7.5" x2="12" y2="15.5" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
    <Line x1="9.2" y1="10.5" x2="14.8" y2="10.5" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
  </Svg>
);

const TabIconCalendar: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={TAB_ICON_SIZE} height={TAB_ICON_SIZE} viewBox="0 0 24 24" fill="none">
    <Rect x="3.5" y="5" width="17" height="15.5" rx="2.8" stroke={color} strokeWidth={1.6} />
    <Line x1="3.5" y1="9.5" x2="20.5" y2="9.5" stroke={color} strokeWidth={1.5} />
    <Line x1="8" y1="3" x2="8" y2="6.5" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
    <Line x1="16" y1="3" x2="16" y2="6.5" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
    <Circle cx="12" cy="14.8" r="1.6" fill={color} />
  </Svg>
);

const TabIconSlava: React.FC<{ color: string }> = ({ color }) => (
  <SlavaKolacIcon color={color} size={TAB_ICON_SIZE} strokeWidth={1.5} />
);

const TabIconPrayers: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={TAB_ICON_SIZE} height={TAB_ICON_SIZE} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 6C10.2 4.6 7.5 4.2 4.5 5V18.5C7.5 17.7 10.2 18.1 12 19.5C13.8 18.1 16.5 17.7 19.5 18.5V5C16.5 4.2 13.8 4.6 12 6Z"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Line x1="12" y1="6" x2="12" y2="19.5" stroke={color} strokeWidth={1.5} />
  </Svg>
);

const TabIconAtlas: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={TAB_ICON_SIZE} height={TAB_ICON_SIZE} viewBox="0 0 24 24" fill="none">
    {/* Halo ring + Saint bust silhouette */}
    <Circle cx="12" cy="9.5" r="6.2" stroke={color} strokeWidth={1.4} strokeDasharray="2 1.5" />
    <Circle cx="12" cy="9.5" r="3" stroke={color} strokeWidth={1.6} />
    <Path
      d="M6.2 19.8C6.5 16.8 8.9 15 12 15C15.1 15 17.5 16.8 17.8 19.8"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
    />
  </Svg>
);

const TabIconMap: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={TAB_ICON_SIZE} height={TAB_ICON_SIZE} viewBox="0 0 24 24" fill="none">
    <Rect x="3.5" y="3.5" width="17" height="17" rx="4" stroke={color} strokeWidth={1.6} />
    <Path
      d="M3.5 11.5L20.5 7.5M9.5 3.5L13 20.5"
      stroke={color}
      strokeWidth={1.4}
      strokeLinecap="round"
    />
    <Circle cx="15" cy="14" r="2" fill={color} />
  </Svg>
);

const TabIconWrapper: React.FC<{ focused: boolean; children: React.ReactNode }> = ({
  focused,
  children,
}) => {
  const { theme } = useApp();
  return (
    <View
      style={[
        styles.iconPill,
        focused && { backgroundColor: theme.goldSoft },
      ]}
    >
      {children}
    </View>
  );
};

export default function TabsLayout() {
  const { theme, t, closeDayDetail, closeSaintDetail } = useApp();
  const insets = useSafeAreaInsets();
  const segments = useSegments();

  const tabBarBottomPad = Math.max(insets.bottom - 2, 6);
  const tabBarHeight = 56 + tabBarBottomPad;

  const activeSegment = (segments as string[])[1] ?? 'index';
  const titleMap: Record<string, string> = {
    index: t(UI_STRINGS.tabToday),
    calendar: t(UI_STRINGS.tabCalendar),
    prayers: t(UI_STRINGS.tabPrayers),
    atlas: t(UI_STRINGS.tabAtlas),
    slava: t(UI_STRINGS.tabSlava),
    map: t(UI_STRINGS.tabMap),
  };
  const activeTitle = titleMap[activeSegment] ?? t(UI_STRINGS.tabToday);

  return (
    <View style={[styles.shell, { backgroundColor: theme.surface }]}>
      <View style={{ paddingTop: insets.top, backgroundColor: theme.surface }}>
        <CathedralTopBar title={activeTitle} />
      </View>
      <Tabs
        screenListeners={{
          tabPress: () => {
            closeDayDetail();
            closeSaintDetail();
          },
        }}
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: theme.gold,
          tabBarInactiveTintColor: theme.textSecondary,
          tabBarStyle: {
            backgroundColor: theme.surface,
            borderTopColor: theme.border,
            borderTopWidth: 1,
            height: tabBarHeight,
            paddingTop: 2,
            paddingBottom: tabBarBottomPad,
          },
          tabBarItemStyle: {
            justifyContent: 'center',
            alignItems: 'center',
          },
          tabBarButton: ({ children, onPress, onLongPress, accessibilityState, style }) => (
            <Pressable
              onPress={onPress}
              onLongPress={onLongPress}
              accessibilityRole="tab"
              accessibilityState={accessibilityState}
              android_ripple={{ color: 'transparent' }}
              style={({ pressed }) => [
                style,
                styles.tabButton,
                pressed && styles.tabButtonPressed,
              ]}
            >
              {({ pressed }) => (
                <View
                  style={[
                    pressed && {
                      backgroundColor:
                        theme.mode === 'dark'
                          ? 'rgba(212, 175, 55, 0.34)'
                          : 'rgba(212, 175, 55, 0.28)',
                      borderRadius: 12,
                    },
                  ]}
                >
                  {children}
                </View>
              )}
            </Pressable>
          ),
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: t(UI_STRINGS.tabToday),
            tabBarIcon: ({ color, focused }) => (
              <TabIconWrapper focused={focused}>
                <TabIconToday color={String(color ?? theme.textSecondary)} />
              </TabIconWrapper>
            ),
          }}
        />
        <Tabs.Screen
          name="calendar"
          options={{
            title: t(UI_STRINGS.tabCalendar),
            tabBarIcon: ({ color, focused }) => (
              <TabIconWrapper focused={focused}>
                <TabIconCalendar color={String(color ?? theme.textSecondary)} />
              </TabIconWrapper>
            ),
          }}
        />
        <Tabs.Screen
          name="prayers"
          options={{
            title: t(UI_STRINGS.tabPrayers),
            tabBarIcon: ({ color, focused }) => (
              <TabIconWrapper focused={focused}>
                <TabIconPrayers color={String(color ?? theme.textSecondary)} />
              </TabIconWrapper>
            ),
          }}
        />
        <Tabs.Screen
          name="atlas"
          options={{
            title: t(UI_STRINGS.tabAtlas),
            tabBarIcon: ({ color, focused }) => (
              <TabIconWrapper focused={focused}>
                <TabIconAtlas color={String(color ?? theme.textSecondary)} />
              </TabIconWrapper>
            ),
          }}
        />
        <Tabs.Screen
          name="slava"
          options={{
            title: t(UI_STRINGS.tabSlava),
            tabBarIcon: ({ color, focused }) => (
              <TabIconWrapper focused={focused}>
                <TabIconSlava color={String(color ?? theme.textSecondary)} />
              </TabIconWrapper>
            ),
          }}
        />
        <Tabs.Screen
          name="map"
          options={{
            title: t(UI_STRINGS.tabMap),
            tabBarIcon: ({ color, focused }) => (
              <TabIconWrapper focused={focused}>
                <TabIconMap color={String(color ?? theme.textSecondary)} />
              </TabIconWrapper>
            ),
          }}
        />
      </Tabs>
      <DayDetailModal bottomOffset={tabBarHeight} />
      <SaintDetailModal bottomOffset={tabBarHeight} />
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabButtonPressed: {
    transform: [{ scale: 0.96 }],
  },
  iconPill: {
    width: 56,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

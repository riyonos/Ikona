import {
  CormorantGaramond_500Medium,
  CormorantGaramond_500Medium_Italic,
  CormorantGaramond_600SemiBold,
  CormorantGaramond_700Bold,
} from '@expo-google-fonts/cormorant-garamond';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { router, Stack } from 'expo-router';
import * as Linking from 'expo-linking';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Image, LogBox, StyleSheet, useColorScheme, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FastingGuideSheet } from '../components/FastingGuideSheet';
import { MoonGuideSheet } from '../components/MoonGuideSheet';
import { OnboardingWizard } from '../components/OnboardingWizard';
import { ProfileModal } from '../components/ProfileModal';
import { ToneGuideSheet } from '../components/ToneGuideSheet';
import { AppProvider, useApp } from '../context/AppContext';
import { todayJdn } from '../engine/dates';

LogBox.ignoreAllLogs();

SplashScreen.preventAutoHideAsync().catch(() => {});

const InnerShell: React.FC = () => {
  const {
    theme,
    isHydrated,
    hasCompletedOnboarding,
    setSelectedJdn,
    closeDayDetail,
    closeFastingSheet,
    closeToneSheet,
    closeMoonSheet,
    closeProfile,
    closeSaintDetail,
  } = useApp();

  useEffect(() => {
    if (isHydrated) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [isHydrated]);

  useEffect(() => {
    const handleDeepLink = (event: { url: string }) => {
      const url = event.url;
      if (url && (url.includes('today') || url.startsWith('ikona://'))) {
        setSelectedJdn(todayJdn());
        closeDayDetail();
        closeFastingSheet();
        closeToneSheet();
        closeMoonSheet();
        closeProfile();
        closeSaintDetail();
        router.replace('/(tabs)');
      }
    };

    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url });
    });

    const sub = Linking.addEventListener('url', handleDeepLink);
    return () => sub.remove();
  }, [
    setSelectedJdn,
    closeDayDetail,
    closeFastingSheet,
    closeToneSheet,
    closeMoonSheet,
    closeProfile,
    closeSaintDetail,
  ]);

  return (
    <View style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.bg } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <FastingGuideSheet />
      <ToneGuideSheet />
      <MoonGuideSheet />
      <ProfileModal />
      {isHydrated && !hasCompletedOnboarding && <OnboardingWizard />}
    </View>
  );
};

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    CormorantGaramond_500Medium,
    CormorantGaramond_500Medium_Italic,
    CormorantGaramond_600SemiBold,
    CormorantGaramond_700Bold,
  });

  const systemScheme = useColorScheme();
  const [initialThemeMode, setInitialThemeMode] = useState<'light' | 'dark'>(() =>
    systemScheme === 'light' ? 'light' : 'dark'
  );

  useEffect(() => {
    AsyncStorage.getItem('@ikona/state/v1')
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw);
          const pref = parsed.themePreference ?? parsed.themeMode;
          if (pref === 'light') setInitialThemeMode('light');
          else if (pref === 'dark') setInitialThemeMode('dark');
        }
      })
      .catch(() => {});
  }, []);

  const splashBg = initialThemeMode === 'light' ? '#F3EFE7' : '#121214';

  if (!loaded && !error) {
    return (
      <View style={[styles.splashRoot, { backgroundColor: splashBg }]}>
        <StatusBar style={initialThemeMode === 'dark' ? 'light' : 'dark'} />
        <Image
          source={require('../../assets/splash-icon.png')}
          style={styles.splashLogo}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AppProvider>
        <InnerShell />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  splashRoot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashLogo: {
    width: 160,
    height: 160,
  },
});

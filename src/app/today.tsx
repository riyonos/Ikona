import { Redirect } from 'expo-router';
import React from 'react';

export default function TodayRedirect() {
  return <Redirect href="/(tabs)" />;
}

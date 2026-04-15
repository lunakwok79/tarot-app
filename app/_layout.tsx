import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <>
      <StatusBar style="light" backgroundColor="#0A0514" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0A0514' } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="spread" />
      </Stack>
    </>
  );
}

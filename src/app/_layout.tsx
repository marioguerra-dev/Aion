import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { QueryClientProvider } from '@tanstack/react-query';

import { queryClient } from '@/config/query-client';
import { useAppBootstrap } from '@/hooks/use-app-bootstrap';
import { colors } from '@/theme';

// Keep the splash visible until settings + i18n are ready.
void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const ready = useAppBootstrap();

  useEffect(() => {
    if (ready) {
      void SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      />
    </QueryClientProvider>
  );
}

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { VisitedProvider } from '@/lib/visited';
import { colors } from '@/lib/theme';

export default function RootLayout() {
  return (
    <VisitedProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.text },
          contentStyle: { backgroundColor: colors.background },
          headerBackButtonDisplayMode: 'minimal',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="state/[stateId]" options={{ title: '' }} />
        <Stack.Screen name="town/[townId]" options={{ title: '' }} />
        <Stack.Screen name="place/[placeId]" options={{ title: '' }} />
      </Stack>
    </VisitedProvider>
  );
}

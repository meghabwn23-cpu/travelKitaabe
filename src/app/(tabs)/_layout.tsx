import { Tabs } from 'expo-router';
import { ColorValue, Text } from 'react-native';

import { colors } from '@/lib/theme';

function TabIcon({ symbol, color }: { symbol: string; color: ColorValue }) {
  return <Text style={{ fontSize: 22, color }}>{symbol}</Text>;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        headerTitleStyle: { color: colors.text },
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Explore',
          headerTitle: 'travelKitaabe',
          tabBarIcon: ({ color }) => <TabIcon symbol="🧭" color={color} />,
        }}
      />
      <Tabs.Screen
        name="visited"
        options={{
          title: 'My visited places',
          tabBarLabel: 'Visited',
          tabBarIcon: ({ color }) => <TabIcon symbol="📍" color={color} />,
        }}
      />
    </Tabs>
  );
}

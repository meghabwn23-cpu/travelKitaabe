import { Tabs } from 'expo-router';

import { Icon } from '@/components/Icon';
import { colors } from '@/lib/theme';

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
          tabBarIcon: ({ color }) => <Icon name="explore" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="visited"
        options={{
          title: 'My places',
          tabBarLabel: 'My places',
          tabBarIcon: ({ color }) => <Icon name="heartFill" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}

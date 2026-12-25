import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { PlaceRow } from '@/components/PlaceRow';
import { getState } from '@/data/places';
import { colors } from '@/lib/theme';

export default function StateScreen() {
  const { stateId } = useLocalSearchParams<{ stateId: string }>();
  const state = getState(stateId);

  if (!state) {
    return <Text style={styles.missing}>State not found.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container} contentInsetAdjustmentBehavior="automatic">
      <Stack.Screen options={{ title: state.name }} />
      <Text style={styles.crumb}>India › {state.name}</Text>
      <Text style={styles.heading}>Top {state.places.length} places to visit</Text>
      {state.places.map((place) => (
        <PlaceRow key={place.id} place={place} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  crumb: { fontSize: 13, color: colors.muted },
  heading: { fontSize: 22, fontWeight: '700', color: colors.text, marginTop: 4, marginBottom: 14 },
  missing: { padding: 24, fontSize: 16, color: colors.muted },
});

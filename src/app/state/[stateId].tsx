import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { CoverCard } from '@/components/CoverCard';
import { townCover } from '@/data/covers';
import { getState, placesIn } from '@/data/places';
import { colors, countOf } from '@/lib/theme';

export default function StateScreen() {
  const { stateId } = useLocalSearchParams<{ stateId: string }>();
  const state = getState(stateId);
  if (!state) return <Text style={styles.missing}>State not found.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container} contentInsetAdjustmentBehavior="automatic">
      <Stack.Screen options={{ title: state.name }} />
      <Text style={styles.tagline}>{state.tagline}</Text>
      <Text style={styles.count}>
        {countOf(state.towns.length, 'town')} · {countOf(placesIn(state).length, 'place')}
      </Text>
      <View style={styles.grid}>
        {state.towns.map((town) => (
          <CoverCard
            key={town.id}
            title={town.name}
            detail={countOf(town.places.length, 'place')}
            photo={townCover(town)}
            href={{ pathname: '/town/[townId]', params: { townId: town.id } }}
            style={styles.town}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  missing: { padding: 24, fontSize: 16, color: colors.muted },
  tagline: { fontSize: 17, lineHeight: 24, color: colors.text },
  count: { fontSize: 14, color: colors.muted, marginTop: 4, marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  town: { flexGrow: 1, flexBasis: '45%', height: 190 },
});

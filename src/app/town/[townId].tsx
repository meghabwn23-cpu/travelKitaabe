import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text } from 'react-native';

import { PlaceCard } from '@/components/PlaceCard';
import { getTown } from '@/data/places';
import { colors, countOf } from '@/lib/theme';

export default function TownScreen() {
  const { townId } = useLocalSearchParams<{ townId: string }>();
  const found = getTown(townId);
  if (!found) return <Text style={styles.missing}>Town not found.</Text>;
  const { town, state } = found;

  return (
    <>
      <Stack.Screen options={{ title: town.name }} />
      <FlatList
        data={town.places}
        keyExtractor={(place) => place.id}
        contentContainerStyle={styles.container}
        contentInsetAdjustmentBehavior="automatic"
        initialNumToRender={5}
        ListHeaderComponent={
          <Text style={styles.count}>
            {countOf(town.places.length, 'place')} in {town.name}, {state.name}
          </Text>
        }
        renderItem={({ item }) => <PlaceCard place={item} where={item.city !== town.name ? item.city : undefined} />}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  missing: { padding: 24, fontSize: 16, color: colors.muted },
  count: { fontSize: 15, color: colors.muted, marginBottom: 12 },
});

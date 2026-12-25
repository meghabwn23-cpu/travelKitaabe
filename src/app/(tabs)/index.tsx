import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { PlaceRow } from '@/components/PlaceRow';
import { india, searchPlaces } from '@/data/places';
import { colors } from '@/lib/theme';

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchPlaces(query), [query]);
  const searching = query.trim().length > 0;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
    >
      <TextInput
        style={styles.search}
        placeholder="Search places, cities or states"
        placeholderTextColor={colors.muted}
        value={query}
        onChangeText={setQuery}
        clearButtonMode="while-editing"
        autoCorrect={false}
        returnKeyType="search"
      />

      {searching ? (
        <View>
          <Text style={styles.section}>
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </Text>
          {results.length === 0 && (
            <Text style={styles.empty}>No places match “{query.trim()}”. Try another name or city.</Text>
          )}
          {results.map(({ place, state }) => (
            <PlaceRow key={place.id} place={place} subtitle={`${place.city} · ${state.name}`} />
          ))}
        </View>
      ) : (
        <View>
          <Text style={styles.section}>Browse {india.name} by state</Text>
          {india.states.map((state) => (
            <Link
              key={state.id}
              href={{ pathname: '/state/[stateId]', params: { stateId: state.id } }}
              asChild
            >
              <Pressable style={({ pressed }) => [styles.stateCard, pressed && { opacity: 0.8 }]}>
                <Text style={styles.stateName}>
                  {state.icon} {state.name}
                </Text>
                <Text style={styles.stateTagline}>{state.tagline}</Text>
                <Text style={styles.stateCount}>{state.places.length} places to visit ›</Text>
              </Pressable>
            </Link>
          ))}
          <Text style={styles.more}>More states coming soon.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  search: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
  },
  section: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 20,
    marginBottom: 10,
  },
  empty: { fontSize: 15, color: colors.muted },
  stateCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
  },
  stateName: { fontSize: 26, fontWeight: '700', color: '#000' },
  stateTagline: { fontSize: 15, color: '#FFE8D6', marginTop: 4 },
  stateCount: { fontSize: 14, color: '#fff', marginTop: 14, fontWeight: '600' },
  more: { fontSize: 14, color: colors.muted, textAlign: 'center', marginTop: 8 },
});

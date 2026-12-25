import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { PlaceRow } from '@/components/PlaceRow';
import { india, searchPlaces } from '@/data/places';
import { colors } from '@/lib/theme';
import { useVisited } from '@/lib/visited';

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchPlaces(query), [query]);
  const searching = query.trim().length > 0;
  const [openStateId, setOpenStateId] = useState<string | null>(null);
  const { isVisited, isWanted } = useVisited();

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
          {india.states.map((state) => {
            const open = openStateId === state.id;
            return (
              <View key={state.id} style={styles.stateCard}>
                <Pressable
                  onPress={() => setOpenStateId(open ? null : state.id)}
                  style={({ pressed }) => pressed && { opacity: 0.8 }}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: open }}
                >
                  <Text style={styles.stateName}>
                    {state.icon} {state.name}
                  </Text>
                  <Text style={styles.stateTagline}>{state.tagline}</Text>
                  <View style={styles.dropdownRow}>
                    <Text style={styles.stateCount}>{state.places.length} places to visit</Text>
                    <Text style={styles.stateCount}>{open ? '▲' : '▼'}</Text>
                  </View>
                </Pressable>
                {open && (
                  <View style={styles.dropdown}>
                    {state.places.map((place, i) => (
                      <Link
                        key={place.id}
                        href={{ pathname: '/place/[placeId]', params: { placeId: place.id } }}
                        asChild
                      >
                        <Pressable
                          style={({ pressed }) => [
                            styles.dropdownItem,
                            i > 0 && styles.dropdownDivider,
                            pressed && { opacity: 0.6 },
                          ]}
                        >
                          <View style={{ flex: 1 }}>
                            <Text style={styles.dropdownName}>
                              {i + 1}. {place.name}
                              {isVisited(place.id) ? '  ✓' : isWanted(place.id) ? '  ♥' : ''}
                            </Text>
                            <Text style={styles.dropdownCity}>{place.city}</Text>
                          </View>
                          <Text style={styles.chevron}>›</Text>
                        </Pressable>
                      </Link>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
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
  dropdownRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dropdown: { backgroundColor: colors.card, borderRadius: 12, marginTop: 14, overflow: 'hidden' },
  dropdownItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 14 },
  dropdownDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  dropdownName: { fontSize: 16, fontWeight: '600', color: colors.text },
  dropdownCity: { fontSize: 13, color: colors.muted, marginTop: 2 },
  chevron: { fontSize: 22, color: colors.muted },
  more: { fontSize: 14, color: colors.muted, textAlign: 'center', marginTop: 8 },
});

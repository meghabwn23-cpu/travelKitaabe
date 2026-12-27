import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { PlaceRow } from '@/components/PlaceRow';
import { india, placesIn, searchPlaces } from '@/data/places';
import { colors } from '@/lib/theme';
import { useVisited } from '@/lib/visited';

const countPlaces = (n: number) => `${n} ${n === 1 ? 'place' : 'places'} to visit`;

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchPlaces(query), [query]);
  const searching = query.trim().length > 0;
  const [openStateId, setOpenStateId] = useState<string | null>(null);
  const [openTownId, setOpenTownId] = useState<string | null>(null);
  const { isVisited, isWanted } = useVisited();

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
    >
      <TextInput
        style={styles.search}
        placeholder="Search places, towns or states"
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
            <Text style={styles.empty}>No places match “{query.trim()}”. Try another name or town.</Text>
          )}
          {results.map(({ place, town, state }) => (
            <PlaceRow key={place.id} place={place} subtitle={`${town.name} · ${state.name}`} />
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
                  onPress={() => {
                    setOpenStateId(open ? null : state.id);
                    setOpenTownId(null);
                  }}
                  style={({ pressed }) => pressed && { opacity: 0.8 }}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: open }}
                >
                  <Text style={styles.stateName}>
                    {state.icon} {state.name}
                  </Text>
                  <Text style={styles.stateTagline}>{state.tagline}</Text>
                  <View style={styles.dropdownRow}>
                    <Text style={styles.stateCount}>{state.towns.length} towns · {countPlaces(placesIn(state).length)}</Text>
                    <Text style={styles.stateCount}>{open ? '▲' : '▼'}</Text>
                  </View>
                </Pressable>
                {open && (
                  <View style={styles.dropdown}>
                    {state.towns.map((town, i) => {
                      const townOpen = openTownId === town.id;
                      return (
                        <View key={town.id} style={i > 0 && styles.dropdownDivider}>
                          <Pressable
                            onPress={() => setOpenTownId(townOpen ? null : town.id)}
                            style={({ pressed }) => [styles.dropdownItem, pressed && { opacity: 0.6 }]}
                            accessibilityRole="button"
                            accessibilityState={{ expanded: townOpen }}
                          >
                            <View style={{ flex: 1 }}>
                              <Text style={styles.townName}>{town.name}</Text>
                              <Text style={styles.dropdownCity}>{countPlaces(town.places.length)}</Text>
                            </View>
                            <Text style={styles.townArrow}>{townOpen ? '▲' : '▼'}</Text>
                          </Pressable>
                          {townOpen &&
                            town.places.map((place) => (
                              <Link
                                key={place.id}
                                href={{ pathname: '/place/[placeId]', params: { placeId: place.id } }}
                                asChild
                              >
                                <Pressable
                                  style={({ pressed }) => [
                                    styles.dropdownItem,
                                    styles.placeItem,
                                    styles.dropdownDivider,
                                    pressed && { opacity: 0.6 },
                                  ]}
                                >
                                  <View style={{ flex: 1 }}>
                                    <Text style={styles.dropdownName}>
                                      {place.name}
                                      {isVisited(place.id) ? '  ✓' : isWanted(place.id) ? '  ♥' : ''}
                                    </Text>
                                    {place.city !== town.name && (
                                      <Text style={styles.dropdownCity}>{place.city}</Text>
                                    )}
                                  </View>
                                  <Text style={styles.chevron}>›</Text>
                                </Pressable>
                              </Link>
                            ))}
                        </View>
                      );
                    })}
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
  townName: { fontSize: 17, fontWeight: '700', color: colors.text },
  townArrow: { fontSize: 13, color: colors.muted },
  placeItem: { paddingLeft: 28, backgroundColor: colors.background },
  dropdownName: { fontSize: 16, fontWeight: '600', color: colors.text },
  dropdownCity: { fontSize: 13, color: colors.muted, marginTop: 2 },
  chevron: { fontSize: 22, color: colors.muted },
  more: { fontSize: 14, color: colors.muted, textAlign: 'center', marginTop: 8 },
});

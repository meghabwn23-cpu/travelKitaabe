import { Link } from 'expo-router';
import { type ReactNode, useMemo, useState } from 'react';
import { FlatList, Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { CoverCard } from '@/components/CoverCard';
import { Icon } from '@/components/Icon';
import { PlaceCard } from '@/components/PlaceCard';
import { PlaceRow } from '@/components/PlaceRow';
import { categories, type CategoryId, placesInCategory } from '@/data/categories';
import { stateCover, townCover } from '@/data/covers';
import { type FoundPlace, getPlace, india, placesIn, searchPlaces } from '@/data/places';
import { colors, countOf } from '@/lib/theme';
import { useVisited } from '@/lib/visited';

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState<CategoryId | null>(null);
  const searching = query.trim().length > 0;
  const { wantToVisit } = useVisited();

  // Search wins over a chosen category; with neither, `results` is null and the home page shows.
  const results = useMemo(
    () => (searching ? searchPlaces(query) : categoryId ? placesInCategory(categoryId) : null),
    [searching, query, categoryId],
  );
  const wanted = wantToVisit.map((e) => getPlace(e.placeId)).filter((f): f is FoundPlace => !!f);

  return (
    <View style={styles.screen}>
      <View style={styles.top}>
        <View style={styles.searchBox}>
          <Icon name="search" size={19} color={colors.muted} />
          <TextInput
            style={styles.search}
            placeholder="Search places, towns or states"
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={(text) => {
              setQuery(text);
              setCategoryId(null);
            }}
            autoCorrect={false}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} hitSlop={12} accessibilityRole="button" accessibilityLabel="Clear search">
              <Icon name="close" size={19} color={colors.muted} />
            </Pressable>
          )}
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.chips}
        >
          {categories.map((c) => {
            const active = c.id === categoryId;
            return (
              <Pressable
                key={c.id}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => {
                  Keyboard.dismiss();
                  setQuery('');
                  setCategoryId(active ? null : c.id);
                }}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
              >
                <Icon name={c.icon} size={16} color={active ? '#fff' : colors.primary} />
                <Text style={[styles.chipText, active && { color: '#fff' }]}>{c.name}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {results ? (
        <FlatList
          key={categoryId ?? 'search'}
          data={results}
          keyExtractor={({ place }) => place.id}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          initialNumToRender={6}
          ListHeaderComponent={
            results.length > 0 ? <Text style={styles.count}>{countOf(results.length, 'place')}</Text> : undefined
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>No places match “{query.trim()}”</Text>
              <Text style={styles.emptyText}>Check the spelling, or try a town such as Udaipur or Manali.</Text>
            </View>
          }
          renderItem={({ item: { place, town, state } }) =>
            searching ? (
              <PlaceRow place={place} subtitle={`${town.name}, ${state.name}`} />
            ) : (
              <PlaceCard place={place} where={town.name} />
            )
          }
        />
      ) : (
        <ScrollView contentContainerStyle={styles.home} keyboardDismissMode="on-drag">
          <Text style={styles.heading}>Explore by state</Text>
          <View style={styles.states}>
            {india.states.map((state) => (
              <CoverCard
                key={state.id}
                title={state.name}
                tagline={state.tagline}
                detail={`${countOf(state.towns.length, 'town')} · ${countOf(placesIn(state).length, 'place')}`}
                photo={stateCover(state)}
                href={{ pathname: '/state/[stateId]', params: { stateId: state.id } }}
                style={styles.stateCard}
              />
            ))}
          </View>

          {wanted.length > 0 && (
            <Row title="Want to visit">
              {wanted.map(({ place, town }) => (
                <PlaceCard key={place.id} place={place} where={town.name} small />
              ))}
            </Row>
          )}

          {india.states.map((state) => (
            <Row key={state.id} title={`Towns in ${state.name}`} stateId={state.id}>
              {state.towns.map((town) => (
                <CoverCard
                  key={town.id}
                  title={town.name}
                  detail={countOf(town.places.length, 'place')}
                  photo={townCover(town)}
                  href={{ pathname: '/town/[townId]', params: { townId: town.id } }}
                  style={styles.townCard}
                />
              ))}
            </Row>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

function Row({ title, stateId, children }: { title: string; stateId?: string; children: ReactNode }) {
  return (
    <View>
      <View style={styles.rowHead}>
        <Text style={[styles.heading, { flex: 1 }]}>{title}</Text>
        {stateId && (
          <Link href={{ pathname: '/state/[stateId]', params: { stateId } }} style={styles.seeAll}>
            See all
          </Link>
        )}
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rowItems}>
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  top: { paddingTop: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 16,
    paddingHorizontal: 16,
    borderRadius: 26,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  search: { flex: 1, minWidth: 0, paddingVertical: 14, fontSize: 16, color: colors.text },
  chips: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 15, fontWeight: '600', color: colors.text },
  list: { padding: 16 },
  count: { fontSize: 14, color: colors.muted, marginBottom: 10 },
  empty: { alignItems: 'center', paddingTop: 50, paddingHorizontal: 20 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.text, textAlign: 'center' },
  emptyText: { fontSize: 15, lineHeight: 21, color: colors.muted, textAlign: 'center', marginTop: 6 },
  home: { paddingTop: 18, paddingBottom: 32 },
  heading: { fontSize: 21, fontWeight: '800', color: colors.text, paddingHorizontal: 16 },
  states: { paddingHorizontal: 16, paddingTop: 12, gap: 12 },
  stateCard: { height: 190 },
  rowHead: { flexDirection: 'row', alignItems: 'baseline', marginTop: 28 },
  seeAll: { fontSize: 15, fontWeight: '600', color: colors.primary, paddingHorizontal: 16, paddingVertical: 6 },
  rowItems: { paddingHorizontal: 16, paddingTop: 10, gap: 12 },
  townCard: { width: 150, height: 180 },
});

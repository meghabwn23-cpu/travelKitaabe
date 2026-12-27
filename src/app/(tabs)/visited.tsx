import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PlaceRow } from '@/components/PlaceRow';
import { type FoundPlace, getPlace } from '@/data/places';
import { formatDate } from '@/lib/diary';
import { colors } from '@/lib/theme';
import { useVisited } from '@/lib/visited';

type ListId = 'visited' | 'want';

export default function MyPlacesScreen() {
  const { visited, wantToVisit, loaded } = useVisited();
  const [list, setList] = useState<ListId>('visited');

  const visitedEntries = Object.entries(visited)
    .map(([id, rec]) => ({ found: getPlace(id), rec }))
    .filter((e): e is { found: FoundPlace; rec: typeof e.rec } => !!e.found)
    .sort((a, b) =>
      (b.rec.visitDate ?? b.rec.visitedAt.slice(0, 10)).localeCompare(a.rec.visitDate ?? a.rec.visitedAt.slice(0, 10)),
    );

  const wantEntries = wantToVisit
    .map((e) => ({ found: getPlace(e.placeId), entry: e }))
    .filter((e): e is { found: FoundPlace; entry: typeof e.entry } => !!e.found);

  if (!loaded) return null;

  return (
    <ScrollView contentContainerStyle={styles.container} contentInsetAdjustmentBehavior="automatic">
      <View style={styles.switcher} accessibilityRole="tablist">
        <SwitchButton
          label={`Visited (${visitedEntries.length})`}
          active={list === 'visited'}
          onPress={() => setList('visited')}
        />
        <SwitchButton
          label={`Want to visit (${wantEntries.length})`}
          active={list === 'want'}
          onPress={() => setList('want')}
        />
      </View>

      {list === 'visited' ? (
        visitedEntries.length === 0 ? (
          <Empty
            icon="🗺️"
            title="No visited places yet"
            text="Open a place and tap “Mark as visited” to start your travel diary."
          />
        ) : (
          visitedEntries.map(({ found, rec }) => {
            const date = rec.visitDate ? formatDate(rec.visitDate) : 'no date';
            const photos = rec.photos.length
              ? ` · ${rec.photos.length} ${rec.photos.length === 1 ? 'photo' : 'photos'}`
              : '';
            return (
              <PlaceRow
                key={found.place.id}
                place={found.place}
                subtitle={`${found.town.name} · Visited ${date}${photos}`}
              />
            );
          })
        )
      ) : wantEntries.length === 0 ? (
        <Empty
          icon="💭"
          title="Your Want to visit list is empty"
          text="Dreaming of a trip? Open any place and tap “♡ Want to visit” to save it here."
        />
      ) : (
        <>
          <Text style={styles.tip}>When you visit one, tap “Mark as visited” and it moves to Visited.</Text>
          {wantEntries.map(({ found }) => (
            <PlaceRow key={found.place.id} place={found.place} subtitle={`${found.town.name} · ${found.state.name}`} />
          ))}
        </>
      )}
    </ScrollView>
  );
}

function SwitchButton({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable
      style={[styles.switchBtn, active && styles.switchBtnActive]}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
    >
      <Text style={[styles.switchText, active && styles.switchTextActive]}>{label}</Text>
    </Pressable>
  );
}

function Empty({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <View style={styles.emptyBox}>
      <Text style={styles.emptyIcon}>{icon}</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyText}>{text}</Text>
      <Link href="/" style={styles.link}>
        Explore places
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flexGrow: 1 },
  switcher: {
    flexDirection: 'row',
    backgroundColor: colors.border,
    borderRadius: 12,
    padding: 3,
    marginBottom: 14,
  },
  switchBtn: { flex: 1, paddingVertical: 9, borderRadius: 10, alignItems: 'center' },
  switchBtnActive: { backgroundColor: colors.card },
  switchText: { fontSize: 15, fontWeight: '600', color: colors.muted },
  switchTextActive: { color: colors.primary },
  tip: { fontSize: 13, color: colors.muted, marginBottom: 10 },
  emptyBox: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 60 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontSize: 19, fontWeight: '600', color: colors.text, marginTop: 12, textAlign: 'center' },
  emptyText: { fontSize: 15, color: colors.muted, textAlign: 'center', marginTop: 6, maxWidth: 290 },
  link: { marginTop: 18, fontSize: 16, color: colors.primary, fontWeight: '600' },
});

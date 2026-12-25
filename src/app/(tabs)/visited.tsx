import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { PlaceRow } from '@/components/PlaceRow';
import { getPlace } from '@/data/places';
import { formatDate } from '@/lib/diary';
import { colors } from '@/lib/theme';
import { useVisited } from '@/lib/visited';

export default function VisitedScreen() {
  const { visited, loaded } = useVisited();

  const entries = Object.entries(visited)
    .map(([id, rec]) => ({ found: getPlace(id), rec }))
    .filter((e): e is { found: NonNullable<ReturnType<typeof getPlace>>; rec: typeof e.rec } => !!e.found)
    .sort((a, b) =>
      (b.rec.visitDate ?? b.rec.visitedAt.slice(0, 10)).localeCompare(a.rec.visitDate ?? a.rec.visitedAt.slice(0, 10)),
    );

  if (!loaded) return null;

  return (
    <ScrollView contentContainerStyle={styles.container} contentInsetAdjustmentBehavior="automatic">
      {entries.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyIcon}>🗺️</Text>
          <Text style={styles.emptyTitle}>No visited places yet</Text>
          <Text style={styles.emptyText}>
            Open a place and tap “Mark as visited” to add it here.
          </Text>
          <Link href="/" style={styles.link}>
            Explore places
          </Link>
        </View>
      ) : (
        <>
          <Text style={styles.count}>
            {entries.length} {entries.length === 1 ? 'place' : 'places'} visited
          </Text>
          {entries.map(({ found, rec }) => {
            const date = rec.visitDate ? formatDate(rec.visitDate) : 'no date';
            const photos = rec.photos.length
              ? ` · ${rec.photos.length} ${rec.photos.length === 1 ? 'photo' : 'photos'}`
              : '';
            return (
              <PlaceRow
                key={found.place.id}
                place={found.place}
                subtitle={`${found.place.city} · Visited ${date}${photos}`}
              />
            );
          })}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flexGrow: 1 },
  count: { fontSize: 13, color: colors.muted, marginBottom: 10 },
  emptyBox: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontSize: 19, fontWeight: '600', color: colors.text, marginTop: 12 },
  emptyText: { fontSize: 15, color: colors.muted, textAlign: 'center', marginTop: 6, maxWidth: 280 },
  link: { marginTop: 18, fontSize: 16, color: colors.primary, fontWeight: '600' },
});

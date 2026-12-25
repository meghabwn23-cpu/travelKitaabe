import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Place } from '@/data/places';
import { colors } from '@/lib/theme';
import { useVisited } from '@/lib/visited';

export function PlaceRow({ place, subtitle }: { place: Place; subtitle?: string }) {
  const { isVisited, isWanted } = useVisited();
  const visited = isVisited(place.id);
  const wanted = !visited && isWanted(place.id);
  return (
    <Link href={{ pathname: '/place/[placeId]', params: { placeId: place.id } }} asChild>
      <Pressable style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{place.name}</Text>
          <Text style={styles.sub}>{subtitle ?? place.city}</Text>
          <Text style={styles.summary} numberOfLines={2}>
            {place.summary}
          </Text>
        </View>
        {visited && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>✓ Visited</Text>
          </View>
        )}
        {wanted && (
          <View style={[styles.badge, styles.wantBadge]}>
            <Text style={[styles.badgeText, styles.wantBadgeText]}>♥ Want</Text>
          </View>
        )}
        <Text style={styles.chevron}>›</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
  },
  pressed: { opacity: 0.7 },
  name: { fontSize: 17, fontWeight: '600', color: colors.text },
  sub: { fontSize: 13, color: colors.primary, marginTop: 2 },
  summary: { fontSize: 14, color: colors.muted, marginTop: 4 },
  badge: {
    backgroundColor: colors.successSoft,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: { fontSize: 12, color: colors.success, fontWeight: '600' },
  wantBadge: { backgroundColor: colors.primarySoft },
  wantBadgeText: { color: colors.primary },
  chevron: { fontSize: 24, color: colors.muted },
});

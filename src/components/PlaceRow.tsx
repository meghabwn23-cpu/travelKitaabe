import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CoverImage } from '@/components/CoverImage';
import { SaveButton } from '@/components/SaveButton';
import { mainPhoto } from '@/data/covers';
import type { Place } from '@/data/places';
import { colors } from '@/lib/theme';

/** Compact row with a small photo, for search results and My places. */
export function PlaceRow({ place, subtitle }: { place: Place; subtitle: string }) {
  return (
    <View style={styles.row}>
      <Link href={{ pathname: '/place/[placeId]', params: { placeId: place.id } }} asChild>
        <Pressable style={styles.link} accessibilityRole="button">
          <View style={styles.photo}>
            <CoverImage photo={mainPhoto(place.id)} />
          </View>
          <View style={styles.text}>
            <Text style={styles.name} numberOfLines={2}>
              {place.name}
            </Text>
            <Text style={styles.sub} numberOfLines={2}>
              {subtitle}
            </Text>
          </View>
        </Pressable>
      </Link>
      <SaveButton place={place} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
    paddingRight: 10,
    overflow: 'hidden',
  },
  link: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  photo: { width: 88, height: 88, backgroundColor: colors.border },
  text: { flex: 1, paddingHorizontal: 12 },
  name: { fontSize: 16, fontWeight: '700', color: colors.text },
  sub: { fontSize: 13, color: colors.muted, marginTop: 3 },
});

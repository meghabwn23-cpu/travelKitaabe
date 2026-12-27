import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CoverImage } from '@/components/CoverImage';
import { SaveButton } from '@/components/SaveButton';
import { categoryOf } from '@/data/categories';
import { mainPhoto } from '@/data/covers';
import type { Place } from '@/data/places';
import { colors } from '@/lib/theme';

/** Photo card for a place. `small` is the size used in sideways-scrolling rows. */
export function PlaceCard({ place, where, small }: { place: Place; where?: string; small?: boolean }) {
  const label = [categoryOf(place)?.label, where].filter(Boolean).join(' · ');
  return (
    <View style={[styles.card, small && styles.small]}>
      <Link href={{ pathname: '/place/[placeId]', params: { placeId: place.id } }} asChild>
        <Pressable style={({ pressed }) => pressed && { opacity: 0.8 }} accessibilityRole="button">
          <View style={[styles.photo, small && styles.smallPhoto]}>
            <CoverImage photo={mainPhoto(place.id)} />
          </View>
          <View style={styles.body}>
            <Text style={[styles.name, small && styles.smallName]} numberOfLines={small ? 1 : 2}>
              {place.name}
            </Text>
            <Text style={styles.label} numberOfLines={1}>
              {label}
            </Text>
            {!small && (
              <Text style={styles.summary} numberOfLines={2}>
                {place.summary}
              </Text>
            )}
          </View>
        </Pressable>
      </Link>
      <View style={styles.save}>
        <SaveButton place={place} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 16,
  },
  small: { width: 210, marginBottom: 0 },
  photo: { height: 200, backgroundColor: colors.border },
  smallPhoto: { height: 135 },
  body: { padding: 14 },
  name: { fontSize: 19, fontWeight: '700', color: colors.text },
  smallName: { fontSize: 16 },
  label: { fontSize: 13, fontWeight: '600', color: colors.primary, marginTop: 3 },
  summary: { fontSize: 15, lineHeight: 21, color: colors.muted, marginTop: 6 },
  save: { position: 'absolute', top: 10, right: 10 },
});

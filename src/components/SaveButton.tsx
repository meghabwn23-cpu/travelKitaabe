import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import type { Place } from '@/data/places';
import { colors } from '@/lib/theme';
import { useVisited } from '@/lib/visited';

/** One-tap heart for the Want to visit list. A visited place shows a green tick instead. */
export function SaveButton({ place }: { place: Place }) {
  const { loaded, isVisited, isWanted, addToWant, removeFromWant } = useVisited();
  if (isVisited(place.id)) {
    return (
      <View style={styles.circle} accessible accessibilityLabel="Visited">
        <Icon name="check" size={22} color={colors.success} />
      </View>
    );
  }
  const wanted = isWanted(place.id);
  return (
    <Pressable
      style={({ pressed }) => [styles.circle, pressed && { opacity: 0.6 }]}
      onPress={() => (wanted ? removeFromWant(place.id) : addToWant(place.id))}
      disabled={!loaded}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityState={{ selected: wanted }}
      accessibilityLabel={wanted ? `Remove ${place.name} from Want to visit` : `Save ${place.name} to Want to visit`}
    >
      <Icon name={wanted ? 'heartFill' : 'heart'} size={20} color={wanted ? colors.primary : colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

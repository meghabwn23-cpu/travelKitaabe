import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import type { PlacePhoto } from '@/data/photos';
import { colors } from '@/lib/theme';

/** Fills its parent with a photo, or a plain picture icon when there is no free photo yet. */
export function CoverImage({ photo }: { photo: PlacePhoto | undefined }) {
  if (photo) {
    return <Image source={photo.source} style={StyleSheet.absoluteFill} contentFit="cover" transition={200} />;
  }
  return (
    <View style={[StyleSheet.absoluteFill, styles.empty]}>
      <Icon name="photo" size={30} color={colors.muted} />
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' },
});

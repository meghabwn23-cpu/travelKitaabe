import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { CoverImage } from '@/components/CoverImage';
import type { PlacePhoto } from '@/data/photos';
import { photoFade } from '@/lib/theme';

/** Swipeable photos across the top of a place page. */
export function PhotoCarousel({ photos }: { photos: PlacePhoto[] }) {
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  if (photos.length === 0) {
    return (
      <View style={{ height: 160 }}>
        <CoverImage photo={undefined} />
      </View>
    );
  }
  return (
    <View>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={32}
        onScroll={(e) => {
          const next = Math.round(e.nativeEvent.contentOffset.x / width);
          setIndex(Math.min(Math.max(next, 0), photos.length - 1));
        }}
      >
        {photos.map((photo) => (
          <View key={photo.link} style={[styles.slide, { width }]} accessible accessibilityLabel={photo.caption}>
            <CoverImage photo={photo} />
            <LinearGradient colors={photoFade} style={styles.fade} />
            <Text style={styles.caption} numberOfLines={2}>
              {photo.caption}
            </Text>
          </View>
        ))}
      </ScrollView>
      {photos.length > 1 && (
        <View style={styles.counter} pointerEvents="none">
          <Text style={styles.counterText}>
            {index + 1} / {photos.length}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  slide: { height: 320, justifyContent: 'flex-end' },
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 110 },
  caption: { color: '#fff', fontSize: 14, lineHeight: 19, padding: 16, paddingRight: 80 },
  counter: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  counterText: { color: '#fff', fontSize: 13, fontWeight: '600' },
});

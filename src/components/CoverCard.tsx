import { type Href, Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, type StyleProp, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { CoverImage } from '@/components/CoverImage';
import type { PlacePhoto } from '@/data/photos';
import { colors, photoFade } from '@/lib/theme';

type Props = {
  title: string;
  detail: string;
  tagline?: string;
  photo: PlacePhoto | undefined;
  href: Href;
  style?: StyleProp<ViewStyle>;
};

/** Photo card with its name on the picture, used for states and towns. */
export function CoverCard({ title, detail, tagline, photo, href, style }: Props) {
  return (
    <Link href={href} asChild>
      <Pressable style={StyleSheet.flatten([styles.card, style])} accessibilityRole="button">
        <CoverImage photo={photo} />
        <LinearGradient colors={photoFade} style={styles.fade} />
        <View style={styles.text}>
          <Text style={[styles.title, tagline ? styles.big : null]}>{title}</Text>
          {tagline && <Text style={styles.tagline}>{tagline}</Text>}
          <Text style={styles.detail}>{detail}</Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 18, overflow: 'hidden', justifyContent: 'flex-end', backgroundColor: colors.border },
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '95%' },
  text: { padding: 14 },
  title: { fontSize: 18, fontWeight: '700', color: '#fff' },
  big: { fontSize: 26, fontWeight: '800' },
  tagline: { fontSize: 15, color: '#fff', marginTop: 2 },
  detail: { fontSize: 13, fontWeight: '600', color: '#FFE8D6', marginTop: 4 },
});

import { Image } from 'expo-image';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { GuideProduct, getBuyingGuide, guideLastChecked, guideSources } from '@/data/buyingGuide';
import type { Place } from '@/data/places';
import { Fact } from '@/data/practical';
import { formatDate } from '@/lib/diary';
import { colors } from '@/lib/theme';

function usedSources(products: GuideProduct[]): string[] {
  const facts: Fact[] = products.flatMap((p) => [p.moreAbout ?? null, p.spotFake, p.priceRange, p.market]);
  return [...new Set(facts.filter((f): f is NonNullable<Fact> => !!f).map((f) => f.source))];
}

function Row({ label, fact }: { label: string; fact: Fact }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      {fact ? <Text style={styles.value}>{fact.value}</Text> : <Text style={styles.missing}>Not confirmed</Text>}
    </View>
  );
}

export function BuyingGuide({ place }: { place: Place }) {
  const products = getBuyingGuide(place);
  if (!products?.length) return null;
  const sources = usedSources(products);

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Authentic things to buy</Text>
      {products.map((p) => (
        <View key={p.name} style={styles.card}>
          {p.photo && (
            <View>
              <Image source={p.photo.source} style={styles.photo} contentFit="cover" transition={200} />
              <Text style={styles.caption}>{p.photo.caption}</Text>
            </View>
          )}
          <View style={styles.body}>
            <Text style={styles.name}>{p.name}</Text>
            <View style={styles.row}>
              <Text style={styles.label}>What it is</Text>
              <Text style={styles.value}>{p.whatItIs}</Text>
              {p.moreAbout && <Text style={[styles.value, styles.more]}>{p.moreAbout.value}</Text>}
            </View>
            <Row label="How to spot a fake" fact={p.spotFake} />
            <Row label="Fair price (approximate, in ₹)" fact={p.priceRange} />
            <Row label="Where to buy" fact={p.market} />
          </View>
        </View>
      ))}

      <Text style={styles.footer}>
        Prices are approximate. Last checked {formatDate(guideLastChecked(place.id))}.
        {sources.length === 0 ? ' No official source confirmed these details yet.' : ' Sources (tap to open):'}
      </Text>
      {sources.map((id) => (
        <Text key={id} style={styles.sourceLink} onPress={() => Linking.openURL(guideSources[id].url)}>
          {guideSources[id].name}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 20 },
  title: { fontSize: 20, fontWeight: '800', color: colors.text, marginBottom: 10 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
    overflow: 'hidden',
  },
  photo: { width: '100%', height: 190, backgroundColor: colors.border },
  caption: { fontSize: 12, color: colors.muted, paddingHorizontal: 14, paddingTop: 6 },
  body: { padding: 14, paddingTop: 10 },
  name: { fontSize: 17, fontWeight: '700', color: colors.text, marginBottom: 2 },
  row: { paddingVertical: 7, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  more: { marginTop: 4 },
  label: { fontSize: 13, fontWeight: '600', color: colors.muted },
  value: { fontSize: 15, color: colors.text, marginTop: 2, lineHeight: 21 },
  missing: { fontSize: 15, color: colors.muted, marginTop: 2, fontStyle: 'italic' },
  footer: { fontSize: 12, color: colors.muted, lineHeight: 17, marginTop: 2 },
  sourceLink: { fontSize: 12, color: colors.primary, lineHeight: 18, textDecorationLine: 'underline' },
});

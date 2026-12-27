import { Stack, useLocalSearchParams } from 'expo-router';
import { type ReactNode, useState } from 'react';
import {
  ActionSheetIOS,
  Alert,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BuyingGuide } from '@/components/BuyingGuide';
import { Diary } from '@/components/Diary';
import { Icon } from '@/components/Icon';
import { PhotoCarousel } from '@/components/PhotoCarousel';
import { PlaceCard } from '@/components/PlaceCard';
import { PracticalCard } from '@/components/PracticalCard';
import { SaveButton } from '@/components/SaveButton';
import { getBuyingGuide } from '@/data/buyingGuide';
import { categoryOf } from '@/data/categories';
import { placePhotos } from '@/data/photos';
import { getPlace } from '@/data/places';
import { practicalDetails } from '@/data/practical';
import { MapsApp, openDirections } from '@/lib/maps';
import { colors } from '@/lib/theme';
import { useVisited } from '@/lib/visited';

type TabId = 'about' | 'plan' | 'shop' | 'diary';

export default function PlaceScreen() {
  const { placeId } = useLocalSearchParams<{ placeId: string }>();
  const found = getPlace(placeId);
  const { loaded, visited, markVisited, unmarkVisited } = useVisited();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<TabId>('about');
  const [showCredits, setShowCredits] = useState(false);

  if (!found) {
    return <Text style={styles.missing}>Place not found.</Text>;
  }
  const { place, town, state } = found;
  const record = visited[place.id];
  const photos = placePhotos[place.id] ?? [];
  const products = getBuyingGuide(place);
  const creditPhotos = [...photos, ...products.flatMap((p) => (p.photo ? [p.photo] : []))].filter(
    (photo, i, all) => all.findIndex((other) => other.link === photo.link) === i,
  );
  const hours = practicalDetails[place.id]?.openingHours?.value;
  const nearby = town.places.filter((p) => p.id !== place.id);

  const tabs: { id: TabId; label: string }[] = [
    { id: 'about', label: 'About' },
    { id: 'plan', label: 'Plan' },
    ...(products.length ? [{ id: 'shop' as const, label: 'Shopping' }] : []),
    ...(record ? [{ id: 'diary' as const, label: 'My diary' }] : []),
  ];

  const remove = () => {
    unmarkVisited(place.id);
    setTab('about');
  };

  const confirmUnmark = () => {
    const extras: string[] = [];
    if (record?.photos.length) {
      extras.push(`${record.photos.length} memory ${record.photos.length === 1 ? 'photo' : 'photos'}`);
    }
    if (record?.note) extras.push('your note');
    if (record?.visitDate) extras.unshift('visit date');
    const extraText = extras.length
      ? ` Your diary (${extras.join(', ')}) will also be deleted.`
      : '';
    Alert.alert('Remove from visited?', `${place.name} will be removed from your Visited list.${extraText}`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: remove },
    ]);
  };

  const openIn = (app: MapsApp) => {
    openDirections(place.location, app).catch(() =>
      Alert.alert('Could not open maps', 'Please check that a maps app or web browser is available.'),
    );
  };

  const chooseMapsApp = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          title: `Directions to ${place.name}`,
          options: ['Apple Maps', 'Google Maps', 'Cancel'],
          cancelButtonIndex: 2,
        },
        (i) => {
          if (i === 0) openIn('apple');
          if (i === 1) openIn('google');
        },
      );
    } else {
      Alert.alert(`Directions to ${place.name}`, 'Open in:', [
        { text: 'Apple Maps', onPress: () => openIn('apple') },
        { text: 'Google Maps', onPress: () => openIn('google') },
        { text: 'Cancel', style: 'cancel' },
      ]);
    }
  };

  const share = () => {
    const { lat, lng } = place.location;
    Share.share({
      message: `${place.name}, ${town.name}, ${state.name}\nhttps://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    }).catch(() => Alert.alert('Could not share', 'Please try again.'));
  };

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: place.name }} />
      <ScrollView
        contentContainerStyle={styles.container}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
      >
        <View>
          <PhotoCarousel photos={photos} />
          <View style={styles.photoButtons}>
            <Pressable style={styles.round} onPress={share} hitSlop={6} accessibilityRole="button" accessibilityLabel="Share">
              <Icon name="share" size={19} color={colors.text} />
            </Pressable>
            <SaveButton place={place} />
          </View>
        </View>

        <View style={styles.body}>
          <Text style={styles.crumb}>
            {state.name} › {town.name}
          </Text>
          <Text style={styles.title} accessibilityRole="header">
            {place.name}
          </Text>
          <Text style={styles.category}>{categoryOf(place)?.label}</Text>
          <Text style={styles.hook}>{place.hook}</Text>

          <View style={styles.facts}>
            <Fact icon="pin" text={place.city} />
            {hours && <Fact icon="clock" text={hours} />}
          </View>
        </View>

        <View style={styles.tabs} accessibilityRole="tablist">
          {tabs.map((t) => (
            <Pressable
              key={t.id}
              style={[styles.tab, tab === t.id && styles.tabActive]}
              onPress={() => setTab(t.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: tab === t.id }}
            >
              <Text style={[styles.tabText, tab === t.id && styles.tabTextActive]}>{t.label}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.body}>
          {tab === 'about' && (
            <>
              <Section title="Things to explore">
                {place.explore.map((item, i) => (
                  <View key={i} style={styles.exploreRow}>
                    <View style={styles.exploreNum}>
                      <Text style={styles.exploreNumText}>{i + 1}</Text>
                    </View>
                    <Text style={styles.exploreText}>{item}</Text>
                  </View>
                ))}
              </Section>

              <View style={styles.factCard}>
                <Text style={styles.factTitle}>Did you know?</Text>
                {place.didYouKnow.map((fact, i) => (
                  <View key={i} style={styles.bulletRow}>
                    <Text style={styles.factBullet}>•</Text>
                    <Text style={styles.factText}>{fact}</Text>
                  </View>
                ))}
              </View>

              <Section title="History">
                {place.history.map((p, i) => (
                  <Text key={i} style={styles.paragraph}>
                    {p}
                  </Text>
                ))}
              </Section>
            </>
          )}
          {tab === 'plan' && <PracticalCard placeId={place.id} />}
          {tab === 'shop' && <BuyingGuide place={place} />}
          {/* Stays mounted while hidden, so an unsaved note survives a look at another tab. */}
          {record && (
            <View style={tab !== 'diary' && { display: 'none' }}>
              <Diary place={place} record={record} />
            </View>
          )}
        </View>

        {tab !== 'diary' && nearby.length > 0 && (
          <View>
            <Text style={[styles.sectionTitle, { paddingHorizontal: 16 }]}>More in {town.name}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.nearby}>
              {nearby.map((p) => (
                <PlaceCard key={p.id} place={p} small />
              ))}
            </ScrollView>
          </View>
        )}

        {creditPhotos.length > 0 && (
          <View style={styles.credits}>
            <Pressable
              style={styles.creditsHead}
              onPress={() => setShowCredits(!showCredits)}
              accessibilityRole="button"
              accessibilityState={{ expanded: showCredits }}
            >
              <Text style={styles.creditsTitle}>Photo credits (Wikimedia Commons)</Text>
              <Icon name={showCredits ? 'up' : 'down'} size={14} color={colors.muted} />
            </Pressable>
            {showCredits &&
              creditPhotos.map((photo, i) => (
                <Text key={i} style={styles.creditLine} onPress={() => Linking.openURL(photo.link)}>
                  {photo.caption}: {photo.credit}, {photo.license}
                </Text>
              ))}
          </View>
        )}
      </ScrollView>

      {/* Always within reach of the thumb */}
      <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <Pressable
          style={({ pressed }) => [styles.barBtn, record ? styles.visitedBtn : styles.visitBtn, (pressed || !loaded) && { opacity: 0.6 }]}
          onPress={() => {
            if (record) return confirmUnmark();
            markVisited(place.id);
            setTab('diary');
          }}
          disabled={!loaded}
          accessibilityRole="button"
          accessibilityLabel={record ? 'Visited. Tap to remove' : 'Mark as visited'}
        >
          <Icon name={record ? 'check' : 'checkEmpty'} size={20} color={record ? colors.success : colors.primary} />
          <Text style={[styles.barText, { color: record ? colors.success : colors.primary }]}>
            {record ? 'Visited' : 'Mark visited'}
          </Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.barBtn, styles.directionsBtn, pressed && { opacity: 0.7 }]}
          onPress={chooseMapsApp}
          accessibilityRole="button"
          accessibilityLabel={`Directions to ${place.location.label}`}
        >
          <Icon name="directions" size={20} color="#fff" />
          <Text style={[styles.barText, { color: '#fff' }]}>Directions</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Fact({ icon, text }: { icon: 'pin' | 'clock'; text: string }) {
  return (
    <View style={styles.fact}>
      <Icon name={icon} size={18} color={colors.primary} />
      <Text style={styles.factLine}>{text}</Text>
    </View>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { paddingBottom: 28 },
  body: { padding: 16 },
  missing: { padding: 24, fontSize: 16, color: colors.muted },

  photoButtons: { position: 'absolute', top: 12, right: 12, flexDirection: 'row', gap: 10 },
  round: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  crumb: { fontSize: 14, color: colors.muted },
  title: { fontSize: 28, fontWeight: '800', color: colors.text, marginTop: 2 },
  category: { fontSize: 14, fontWeight: '600', color: colors.primary, marginTop: 4 },
  hook: { fontSize: 17, lineHeight: 25, color: colors.text, marginTop: 12 },
  facts: { marginTop: 14, gap: 8 },
  fact: { flexDirection: 'row', gap: 10 },
  factLine: { flex: 1, fontSize: 15, lineHeight: 21, color: colors.text },

  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.border, paddingHorizontal: 8 },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
    marginBottom: -1,
  },
  tabActive: { borderBottomColor: colors.primary },
  tabText: { fontSize: 15, fontWeight: '600', color: colors.muted },
  tabTextActive: { color: colors.primary },

  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: colors.text, marginBottom: 12 },
  paragraph: { fontSize: 16, color: colors.text, lineHeight: 25, marginBottom: 12 },

  factCard: { marginBottom: 24, backgroundColor: '#FFF7D6', borderRadius: 16, padding: 16 },
  factTitle: { fontSize: 18, fontWeight: '800', color: '#7A5A00', marginBottom: 8 },
  factBullet: { fontSize: 16, color: '#7A5A00', width: 16 },
  factText: { flex: 1, fontSize: 15, color: '#5C4400', lineHeight: 22 },
  bulletRow: { flexDirection: 'row', marginBottom: 6 },

  exploreRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12, gap: 10 },
  exploreNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exploreNumText: { fontSize: 13, fontWeight: '700', color: colors.primary },
  exploreText: { flex: 1, fontSize: 16, color: colors.text, lineHeight: 23 },

  nearby: { paddingHorizontal: 16, gap: 12 },
  credits: { marginHorizontal: 16, marginTop: 24 },
  creditsHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 },
  creditsTitle: { fontSize: 13, fontWeight: '600', color: colors.muted },
  creditLine: { fontSize: 12, color: colors.muted, lineHeight: 17, marginBottom: 5 },

  bar: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 10,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  barBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    minHeight: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barText: { fontSize: 16, fontWeight: '700' },
  visitBtn: { borderWidth: 1.5, borderColor: colors.primary },
  visitedBtn: { backgroundColor: colors.successSoft },
  directionsBtn: { backgroundColor: colors.primary },
});

import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ReactNode, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { getPlace } from '@/data/places';
import { formatMB, MAX_PHOTO_BYTES, photoUri, PhotoTooLargeError, savePhoto } from '@/lib/photos';
import { colors } from '@/lib/theme';
import { useVisited } from '@/lib/visited';

export default function PlaceScreen() {
  const { placeId } = useLocalSearchParams<{ placeId: string }>();
  const found = getPlace(placeId);
  const { visited, markVisited, unmarkVisited, addPhoto, removePhoto } = useVisited();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: 'error' | 'info'; text: string } | null>(null);

  if (!found) {
    return <Text style={styles.missing}>Place not found.</Text>;
  }
  const { place, state } = found;
  const record = visited[place.id];

  const confirmUnmark = () => {
    const photoNote = record?.photos.length
      ? ` Your ${record.photos.length} memory ${record.photos.length === 1 ? 'photo' : 'photos'} will also be deleted.`
      : '';
    Alert.alert('Remove from visited?', `${place.name} will be removed from My visited places.${photoNote}`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => unmarkVisited(place.id) },
    ]);
  };

  const pickPhotos = async () => {
    setMessage(null);
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsMultipleSelection: true,
      selectionLimit: 10,
    });
    if (result.canceled) return;

    setBusy(true);
    const tooLarge: string[] = [];
    let added = 0;
    let failed = 0;
    for (const asset of result.assets) {
      try {
        const fileName = await savePhoto(place.id, asset.uri, asset.fileSize);
        addPhoto(place.id, fileName);
        added++;
      } catch (e) {
        if (e instanceof PhotoTooLargeError) {
          tooLarge.push(formatMB(e.bytes));
        } else {
          console.warn('Could not save photo', e);
          failed++;
        }
      }
    }
    setBusy(false);

    if (tooLarge.length > 0) {
      const which =
        tooLarge.length === 1
          ? `That photo is ${tooLarge[0]}`
          : `${tooLarge.length} photos were too large (${tooLarge.join(', ')})`;
      setMessage({
        kind: 'error',
        text: `${which}. Each photo must be ${MAX_PHOTO_BYTES / (1024 * 1024)} MB or smaller, so it was not added.${
          added ? ` ${added} other ${added === 1 ? 'photo was' : 'photos were'} added.` : ''
        }`,
      });
    } else if (failed > 0) {
      setMessage({ kind: 'error', text: 'Some photos could not be saved. Please try again.' });
    }
  };

  const confirmDeletePhoto = (fileName: string) => {
    Alert.alert('Delete this photo?', 'It will be removed from this app. Your original stays in your photo library.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => removePhoto(place.id, fileName) },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} contentInsetAdjustmentBehavior="automatic">
      <Stack.Screen options={{ title: place.name }} />

      <Text style={styles.crumb}>
        India › {state.name} › {place.city}
      </Text>
      <Text style={styles.title}>{place.name}</Text>
      <Text style={styles.summary}>{place.summary}</Text>

      {record ? (
        <Pressable style={[styles.button, styles.visitedButton]} onPress={confirmUnmark}>
          <Text style={[styles.buttonText, { color: colors.success }]}>
            ✓ Visited on{' '}
            {new Date(record.visitedAt).toLocaleDateString(undefined, {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </Text>
          <Text style={styles.buttonHint}>Tap to remove</Text>
        </Pressable>
      ) : (
        <Pressable
          style={({ pressed }) => [styles.button, styles.markButton, pressed && { opacity: 0.8 }]}
          onPress={() => markVisited(place.id)}
        >
          <Text style={[styles.buttonText, { color: '#fff' }]}>Mark as visited</Text>
        </Pressable>
      )}

      {record && (
        <Section title="My memories">
          <Text style={styles.note}>Add photos from your trip (optional, up to 5 MB each).</Text>
          {message && (
            <View style={[styles.message, message.kind === 'error' ? styles.messageError : styles.messageInfo]}>
              <Text style={{ color: message.kind === 'error' ? colors.danger : colors.text, fontSize: 14 }}>
                {message.text}
              </Text>
            </View>
          )}
          <View style={styles.grid}>
            {record.photos.map((fileName) => (
              <View key={fileName} style={styles.photoWrap}>
                <Image source={{ uri: photoUri(place.id, fileName) }} style={styles.photo} contentFit="cover" />
                <Pressable
                  style={styles.deleteBtn}
                  onPress={() => confirmDeletePhoto(fileName)}
                  hitSlop={8}
                  accessibilityLabel="Delete photo"
                >
                  <Text style={styles.deleteText}>✕</Text>
                </Pressable>
              </View>
            ))}
            <Pressable style={styles.addTile} onPress={pickPhotos} disabled={busy}>
              {busy ? (
                <ActivityIndicator color={colors.primary} />
              ) : (
                <>
                  <Text style={styles.addPlus}>＋</Text>
                  <Text style={styles.addText}>Add photos</Text>
                </>
              )}
            </Pressable>
          </View>
        </Section>
      )}

      <Section title="History">
        {place.history.map((p, i) => (
          <Text key={i} style={styles.paragraph}>
            {p}
          </Text>
        ))}
      </Section>

      <Section title="Things to explore">
        {place.explore.map((item, i) => (
          <View key={i} style={styles.bulletRow}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))}
      </Section>

      <Section title="Authentic things to buy">
        {place.buy.map((item) => (
          <View key={item.name} style={styles.buyCard}>
            <Text style={styles.buyName}>{item.name}</Text>
            <Text style={styles.buyDesc}>{item.description}</Text>
          </View>
        ))}
      </Section>
    </ScrollView>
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
  container: { padding: 16, paddingBottom: 40 },
  missing: { padding: 24, fontSize: 16, color: colors.muted },
  crumb: { fontSize: 13, color: colors.muted },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginTop: 4 },
  summary: { fontSize: 16, color: colors.muted, marginTop: 6, lineHeight: 22 },
  button: { borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 18 },
  markButton: { backgroundColor: colors.primary },
  visitedButton: { backgroundColor: colors.successSoft, borderWidth: 1, borderColor: '#BBF7D0' },
  buttonText: { fontSize: 17, fontWeight: '600' },
  buttonHint: { fontSize: 12, color: colors.muted, marginTop: 2 },
  section: { marginTop: 26 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: colors.text, marginBottom: 10 },
  paragraph: { fontSize: 16, color: colors.text, lineHeight: 24, marginBottom: 10 },
  bulletRow: { flexDirection: 'row', marginBottom: 8 },
  bullet: { fontSize: 16, color: colors.primary, width: 18 },
  bulletText: { flex: 1, fontSize: 16, color: colors.text, lineHeight: 22 },
  buyCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 8,
  },
  buyName: { fontSize: 16, fontWeight: '600', color: colors.text },
  buyDesc: { fontSize: 14, color: colors.muted, marginTop: 3, lineHeight: 20 },
  note: { fontSize: 14, color: colors.muted, marginBottom: 10 },
  message: { borderRadius: 10, padding: 12, marginBottom: 10 },
  messageError: { backgroundColor: colors.dangerSoft },
  messageInfo: { backgroundColor: colors.primarySoft },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  photoWrap: { width: 104, height: 104 },
  photo: { width: '100%', height: '100%', borderRadius: 10 },
  deleteBtn: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  addTile: {
    width: 104,
    height: 104,
    borderRadius: 10,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  addPlus: { fontSize: 26, color: colors.primary },
  addText: { fontSize: 13, color: colors.primary, marginTop: 2 },
});

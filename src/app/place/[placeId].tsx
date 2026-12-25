import DateTimePicker from '@react-native-community/datetimepicker';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ReactNode, useEffect, useState } from 'react';
import {
  ActionSheetIOS,
  ActivityIndicator,
  Alert,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { PracticalCard } from '@/components/PracticalCard';
import { placePhotos } from '@/data/photos';
import { getPlace } from '@/data/places';
import { formatDate, isValidVisitDate, NOTE_MAX, parseISODate, toISODate } from '@/lib/diary';
import { MapsApp, openDirections } from '@/lib/maps';
import { formatMB, MAX_PHOTO_BYTES, photoUri, PhotoTooLargeError, savePhoto } from '@/lib/photos';
import { colors } from '@/lib/theme';
import { useVisited } from '@/lib/visited';

export default function PlaceScreen() {
  const { placeId } = useLocalSearchParams<{ placeId: string }>();
  const found = getPlace(placeId);
  const {
    loaded,
    visited,
    markVisited,
    unmarkVisited,
    addPhoto,
    removePhoto,
    setNote,
    deleteNote,
    setVisitDate,
    deleteVisitDate,
    isWanted,
    addToWant,
    removeFromWant,
  } = useVisited();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: 'error' | 'info'; text: string } | null>(null);
  const record = found ? visited[found.place.id] : undefined;
  const savedNote = record?.note ?? '';
  const [draft, setDraft] = useState(savedNote);

  // Keep the text box in step if the saved note changes (e.g. after loading).
  useEffect(() => setDraft(savedNote), [savedNote]);

  const [editingDate, setEditingDate] = useState(false);
  const [pendingDate, setPendingDate] = useState(new Date());
  const [dateError, setDateError] = useState<string | null>(null);

  if (!found) {
    return <Text style={styles.missing}>Place not found.</Text>;
  }
  const { place, state } = found;
  const wanted = isWanted(place.id);
  const photos = placePhotos[place.id] ?? [];
  const hero = photos[0];
  const gallery = photos.slice(1);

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

  const noteChanged = draft.trim() !== savedNote;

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

  const startEditDate = () => {
    setDateError(null);
    setPendingDate((record?.visitDate && parseISODate(record.visitDate)) || new Date());
    setEditingDate(true);
  };

  const saveDate = () => {
    const iso = toISODate(pendingDate);
    if (!isValidVisitDate(iso)) {
      setDateError('The visit date can’t be in the future. Please pick today or an earlier day.');
      return;
    }
    setVisitDate(place.id, iso);
    setEditingDate(false);
  };

  const confirmDeleteDate = () => {
    Alert.alert('Delete the visit date?', 'You can add a date again at any time.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteVisitDate(place.id) },
    ]);
  };

  const confirmDeleteNote = () => {
    Alert.alert('Delete your note?', 'This can’t be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteNote(place.id);
          setDraft('');
        },
      },
    ]);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      contentInsetAdjustmentBehavior="automatic"
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
    >
      <Stack.Screen options={{ title: place.name }} />

      {/* Big photo at the top */}
      {hero && (
        <View style={styles.hero}>
          <Image source={hero.source} style={StyleSheet.absoluteFill} contentFit="cover" transition={200} />
          <View style={styles.heroShade} />
          <View style={styles.heroText}>
            <Text style={styles.heroCrumb}>
              {state.name} › {place.city}
            </Text>
            <Text style={styles.heroTitle}>{place.name}</Text>
          </View>
        </View>
      )}

      <View style={styles.body}>
        {!hero && (
          <>
            <Text style={styles.crumb}>
              India › {state.name} › {place.city}
            </Text>
            <Text style={styles.title}>{place.name}</Text>
          </>
        )}

        <Text style={styles.hook}>{place.hook}</Text>

        <Pressable
          style={({ pressed }) => [styles.directionsBtn, pressed && { opacity: 0.7 }]}
          onPress={chooseMapsApp}
          accessibilityRole="button"
          accessibilityHint="Choose Apple Maps or Google Maps"
        >
          <Text style={styles.directionsText}>📍 Get directions</Text>
          <Text style={styles.directionsTo}>To {place.location.label}</Text>
        </Pressable>

        {record ? (
          <Pressable style={[styles.button, styles.visitedButton]} onPress={confirmUnmark}>
            <Text style={[styles.buttonText, { color: colors.success }]}>✓ You’ve visited this place</Text>
            <Text style={styles.buttonHint}>Tap to remove</Text>
          </Pressable>
        ) : (
          <>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.markButton,
                (pressed || !loaded) && { opacity: 0.6 },
              ]}
              onPress={() => markVisited(place.id)}
              disabled={!loaded}
            >
              <Text style={[styles.buttonText, { color: '#fff' }]}>Mark as visited</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                wanted ? styles.wantedButton : styles.wantButton,
                (pressed || !loaded) && { opacity: 0.6 },
              ]}
              onPress={() => (wanted ? removeFromWant(place.id) : addToWant(place.id))}
              disabled={!loaded}
              accessibilityRole="button"
              accessibilityState={{ selected: wanted }}
            >
              <Text style={[styles.buttonText, { color: colors.primary }]}>
                {wanted ? '♥ On your Want to visit list' : '♡ Want to visit'}
              </Text>
              {wanted && <Text style={styles.buttonHint}>Tap to remove</Text>}
            </Pressable>
            <Text style={styles.markHint}>Been here? Mark it to start your travel diary.</Text>
          </>
        )}

        {record && (
          <View style={styles.diary}>
            <Text style={styles.diaryTitle}>📔 My travel diary</Text>
            <Text style={styles.note}>Just for you, saved on this phone.</Text>

            {/* Visit date */}
            <Text style={styles.diaryLabel}>Visit date</Text>
            {editingDate ? (
              <View>
                <DateTimePicker
                  value={pendingDate}
                  mode="date"
                  display="inline"
                  maximumDate={new Date()}
                  accentColor={colors.primary}
                  themeVariant="light"
                  onValueChange={(_e, date) => setPendingDate(date)}
                />
                <View style={styles.rowButtons}>
                  <Pressable style={styles.secondaryBtn} onPress={() => setEditingDate(false)}>
                    <Text style={styles.secondaryText}>Cancel</Text>
                  </Pressable>
                  <Pressable style={styles.saveBtn} onPress={saveDate}>
                    <Text style={styles.saveText}>Save date</Text>
                  </Pressable>
                </View>
                {dateError && <Text style={styles.errorText}>{dateError}</Text>}
              </View>
            ) : (
              <View style={styles.dateRow}>
                <Text style={record.visitDate ? styles.dateValue : styles.dateEmpty}>
                  {record.visitDate ? `📅 ${formatDate(record.visitDate)}` : 'No date added'}
                </Text>
                <View style={styles.rowButtons}>
                  <Pressable style={styles.linkBtn} onPress={startEditDate} hitSlop={6}>
                    <Text style={styles.linkText}>{record.visitDate ? 'Change' : 'Add date'}</Text>
                  </Pressable>
                  {record.visitDate && (
                    <Pressable style={styles.linkBtn} onPress={confirmDeleteDate} hitSlop={6}>
                      <Text style={[styles.linkText, { color: colors.danger }]}>Delete</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            )}

            {/* Note */}
            <Text style={styles.diaryLabel}>My experience</Text>
            <TextInput
              style={styles.noteInput}
              value={draft}
              onChangeText={setDraft}
              placeholder="What did you love? Any tips for next time?"
              placeholderTextColor={colors.muted}
              multiline
              maxLength={NOTE_MAX}
              textAlignVertical="top"
            />
            <View style={styles.noteFooter}>
              <Text style={styles.noteCount}>
                {draft.length}/{NOTE_MAX}
              </Text>
              <View style={styles.rowButtons}>
                {savedNote && !noteChanged && (
                  <Pressable style={styles.linkBtn} onPress={confirmDeleteNote} hitSlop={6}>
                    <Text style={[styles.linkText, { color: colors.danger }]}>Delete note</Text>
                  </Pressable>
                )}
                {noteChanged ? (
                  <>
                    <Pressable style={styles.secondaryBtn} onPress={() => setDraft(savedNote)}>
                      <Text style={styles.secondaryText}>Undo</Text>
                    </Pressable>
                    <Pressable style={styles.saveBtn} onPress={() => setNote(place.id, draft)}>
                      <Text style={styles.saveText}>Save</Text>
                    </Pressable>
                  </>
                ) : savedNote ? (
                  <Text style={styles.savedText}>Saved ✓</Text>
                ) : null}
              </View>
            </View>

            {/* Photos */}
            <Text style={styles.diaryLabel}>Memory photos</Text>
            <Text style={styles.note}>Optional, up to 5 MB each.</Text>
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
          </View>
        )}

        <View style={styles.factCard}>
          <Text style={styles.factTitle}>💡 Did you know?</Text>
          {place.didYouKnow.map((fact, i) => (
            <View key={i} style={styles.bulletRow}>
              <Text style={styles.factBullet}>•</Text>
              <Text style={styles.factText}>{fact}</Text>
            </View>
          ))}
        </View>

        <PracticalCard placeId={place.id} />

        <Section title="📜 History">
          {place.history.map((p, i) => (
            <Text key={i} style={styles.paragraph}>
              {p}
            </Text>
          ))}
        </Section>

        {gallery.length > 0 && (
          <Section title="🖼️ Gallery">
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.galleryScroll}>
              {gallery.map((photo, i) => (
                <View key={i} style={styles.galleryItem}>
                  <Image source={photo.source} style={styles.galleryImage} contentFit="cover" transition={200} />
                  <Text style={styles.galleryCaption} numberOfLines={2}>
                    {photo.caption}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </Section>
        )}

        <Section title="🧭 Things to explore">
          {place.explore.map((item, i) => (
            <View key={i} style={styles.exploreRow}>
              <View style={styles.exploreNum}>
                <Text style={styles.exploreNumText}>{i + 1}</Text>
              </View>
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </Section>

        <Section title="🛍️ Authentic things to buy">
          {place.buy.map((item) => (
            <View key={item.name} style={styles.buyCard}>
              <Text style={styles.buyName}>{item.name}</Text>
              <Text style={styles.buyDesc}>{item.description}</Text>
            </View>
          ))}
        </Section>

        {photos.length > 0 && (
          <View style={styles.credits}>
            <Text style={styles.creditsTitle}>Photo credits (Wikimedia Commons)</Text>
            {photos.map((photo, i) => (
              <Text key={i} style={styles.creditLine} onPress={() => Linking.openURL(photo.link)}>
                {photo.caption}: {photo.credit}, {photo.license}
              </Text>
            ))}
          </View>
        )}
      </View>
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
  container: { paddingBottom: 40 },
  body: { padding: 16 },
  missing: { padding: 24, fontSize: 16, color: colors.muted },

  hero: { height: 300, justifyContent: 'flex-end', backgroundColor: colors.border },
  heroShade: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(0,0,0,0.25)' },
  heroText: { padding: 16, paddingTop: 40, backgroundColor: 'rgba(0,0,0,0.35)' },
  heroCrumb: { fontSize: 13, color: '#FFE8D6', fontWeight: '600', letterSpacing: 0.3 },
  heroTitle: { fontSize: 32, fontWeight: '800', color: '#fff', marginTop: 2 },

  crumb: { fontSize: 13, color: colors.muted },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginTop: 4 },
  hook: {
    fontSize: 18,
    lineHeight: 26,
    color: colors.text,
    fontWeight: '500',
    fontStyle: 'italic',
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    paddingLeft: 12,
    marginTop: 4,
  },

  directionsBtn: {
    marginTop: 16,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  directionsText: { fontSize: 17, fontWeight: '700', color: colors.primary },
  directionsTo: { fontSize: 13, color: colors.muted, marginTop: 2 },
  button: { borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 18 },
  markButton: { backgroundColor: colors.primary },
  wantButton: { backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.primary, marginTop: 10 },
  wantedButton: { backgroundColor: colors.primarySoft, borderWidth: 1.5, borderColor: colors.primary, marginTop: 10 },
  visitedButton: { backgroundColor: colors.successSoft, borderWidth: 1, borderColor: '#BBF7D0' },
  buttonText: { fontSize: 17, fontWeight: '600' },
  buttonHint: { fontSize: 12, color: colors.muted, marginTop: 2 },
  markHint: { fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: 6 },

  section: { marginTop: 28 },
  sectionTitle: { fontSize: 21, fontWeight: '800', color: colors.text, marginBottom: 12 },
  paragraph: { fontSize: 16, color: colors.text, lineHeight: 25, marginBottom: 12 },

  factCard: {
    marginTop: 28,
    backgroundColor: '#FFF7D6',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F5E2A0',
  },
  factTitle: { fontSize: 18, fontWeight: '800', color: '#7A5A00', marginBottom: 8 },
  factBullet: { fontSize: 16, color: '#B88A00', width: 16 },
  factText: { flex: 1, fontSize: 15, color: '#5C4400', lineHeight: 22 },

  bulletRow: { flexDirection: 'row', marginBottom: 6 },
  bulletText: { flex: 1, fontSize: 16, color: colors.text, lineHeight: 22 },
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

  galleryScroll: { marginHorizontal: -16, paddingLeft: 16 },
  galleryItem: { width: 240, marginRight: 12 },
  galleryImage: { width: 240, height: 170, borderRadius: 14, backgroundColor: colors.border },
  galleryCaption: { fontSize: 13, color: colors.muted, marginTop: 6, lineHeight: 18 },

  buyCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    padding: 14,
    marginBottom: 10,
  },
  buyName: { fontSize: 16, fontWeight: '700', color: colors.text },
  buyDesc: { fontSize: 14, color: colors.muted, marginTop: 4, lineHeight: 20 },

  note: { fontSize: 14, color: colors.muted, marginBottom: 10 },
  diary: {
    marginTop: 24,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  diaryTitle: { fontSize: 21, fontWeight: '800', color: colors.text },
  diaryLabel: { fontSize: 15, fontWeight: '700', color: colors.text, marginTop: 16, marginBottom: 8 },
  dateRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  dateValue: { fontSize: 16, color: colors.text, flexShrink: 1 },
  dateEmpty: { fontSize: 15, color: colors.muted, fontStyle: 'italic', flexShrink: 1 },
  rowButtons: { flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'flex-end' },
  linkBtn: { paddingVertical: 4 },
  linkText: { fontSize: 15, fontWeight: '600', color: colors.primary },
  secondaryBtn: {
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  secondaryText: { color: colors.text, fontWeight: '600', fontSize: 15 },
  errorText: { color: colors.danger, fontSize: 14, marginTop: 8 },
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

  noteInput: {
    minHeight: 90,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    color: colors.text,
    lineHeight: 21,
  },
  noteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    minHeight: 36,
  },
  noteCount: { fontSize: 12, color: colors.muted },
  saveBtn: { backgroundColor: colors.primary, borderRadius: 10, paddingHorizontal: 18, paddingVertical: 8 },
  saveText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  savedText: { color: colors.success, fontWeight: '600', fontSize: 14 },

  credits: { marginTop: 32, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.border },
  creditsTitle: { fontSize: 12, fontWeight: '700', color: colors.muted, marginBottom: 6 },
  creditLine: { fontSize: 11, color: colors.muted, lineHeight: 16, marginBottom: 3 },
});

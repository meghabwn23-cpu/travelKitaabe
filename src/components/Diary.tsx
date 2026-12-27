import DateTimePicker from '@react-native-community/datetimepicker';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import type { Place } from '@/data/places';
import { formatDate, isValidVisitDate, NOTE_MAX, parseISODate, toISODate } from '@/lib/diary';
import { formatMB, MAX_PHOTO_BYTES, photoUri, PhotoTooLargeError, savePhoto } from '@/lib/photos';
import { colors } from '@/lib/theme';
import { useVisited, type VisitRecord } from '@/lib/visited';

/** The private diary for a visited place: date, note and memory photos. */
export function Diary({ place, record }: { place: Place; record: VisitRecord }) {
  const { addPhoto, removePhoto, setNote, deleteNote, setVisitDate, deleteVisitDate } = useVisited();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: 'error' | 'info'; text: string } | null>(null);
  const savedNote = record.note ?? '';
  const [draft, setDraft] = useState(savedNote);

  // Keep the text box in step if the saved note changes (e.g. after loading).
  useEffect(() => setDraft(savedNote), [savedNote]);

  const [editingDate, setEditingDate] = useState(false);
  const [pendingDate, setPendingDate] = useState(new Date());
  const [dateError, setDateError] = useState<string | null>(null);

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

  const startEditDate = () => {
    setDateError(null);
    setPendingDate((record.visitDate && parseISODate(record.visitDate)) || new Date());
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
      <View style={styles.diary}>
        <Text style={styles.diaryTitle}>My travel diary</Text>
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
            {!!savedNote && !noteChanged && (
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
  );
}

const styles = StyleSheet.create({
  note: { fontSize: 14, color: colors.muted, marginBottom: 10 },
  diary: {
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
});

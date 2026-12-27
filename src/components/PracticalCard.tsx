import { Linking, StyleSheet, Text, View } from 'react-native';

import { Fact, PRACTICAL_LAST_CHECKED, practicalDetails, sources } from '@/data/practical';
import { formatDate } from '@/lib/diary';
import { colors } from '@/lib/theme';

const ROWS = [
  { key: 'bestTime', label: 'Best time to visit' },
  { key: 'openingHours', label: 'Opening hours' },
  { key: 'feeIndian', label: 'Entry fee (Indian visitors)' },
  { key: 'feeForeign', label: 'Entry fee (foreign visitors)' },
  { key: 'timeNeeded', label: 'How long to spend' },
] as const;

export function PracticalCard({ placeId }: { placeId: string }) {
  const details = practicalDetails[placeId];
  if (!details) return null;
  const missing = ROWS.filter((r) => !details[r.key]).map((r) => r.label);

  const usedSources = [
    ...new Set(ROWS.map((r) => details[r.key]).filter((f): f is NonNullable<Fact> => !!f).map((f) => f.source)),
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Practical details</Text>
      {ROWS.map(({ key, label }) => {
        const fact = details[key];
        return fact ? (
          <View key={key} style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{fact.value}</Text>
          </View>
        ) : null;
      })}
      {missing.length > 0 && (
        <View style={styles.row}>
          <Text style={styles.label}>Not confirmed</Text>
          <Text style={styles.missing}>{missing.join(', ')}</Text>
        </View>
      )}
      {details.note && <Text style={styles.note}>{details.note}</Text>}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Last checked {formatDate(details.lastChecked ?? PRACTICAL_LAST_CHECKED)}. Hours and fees can change, so check before you go.
        </Text>
        {usedSources.length > 0 ? (
          <>
            <Text style={[styles.footerText, { marginTop: 6 }]}>Sources (tap to open):</Text>
            {usedSources.map((id) => (
              <Text key={id} style={styles.sourceLink} onPress={() => Linking.openURL(sources[id].url)}>
                {sources[id].name}
              </Text>
            ))}
          </>
        ) : (
          <Text style={[styles.footerText, { marginTop: 6 }]}>
            No official source confirmed these details yet.
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  title: { fontSize: 18, fontWeight: '800', color: colors.text, marginBottom: 6 },
  row: { paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  label: { fontSize: 13, fontWeight: '600', color: colors.muted },
  value: { fontSize: 15, color: colors.text, marginTop: 2, lineHeight: 21 },
  missing: { fontSize: 15, color: colors.muted, marginTop: 2 },
  note: { fontSize: 14, color: colors.text, marginTop: 10, lineHeight: 20 },
  footer: { marginTop: 12 },
  footerText: { fontSize: 12, color: colors.muted, lineHeight: 17 },
  sourceLink: { fontSize: 12, color: colors.primary, lineHeight: 18, textDecorationLine: 'underline' },
});

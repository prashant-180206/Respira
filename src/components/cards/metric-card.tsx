import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/common/surface';
import { Label, Body, Mono } from '@/components/common/typography';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

export function MetricCard({ label, value, unit, note, accent }: { label: string; value: string | number; unit?: string; note?: string; accent?: string }) {
  const t = useTheme();
  return (
    <Card style={styles.card}>
      <Label muted>{label}</Label>
      <View style={styles.valueRow}>
        <Mono style={[styles.value, { color: accent || t.text }]}>{String(value)}</Mono>
        {unit ? <Label muted style={{ marginLeft: 4, marginBottom: 4 }}>{unit}</Label> : null}
      </View>
      {note ? <Label muted style={{ marginTop: 4 }}>{note}</Label> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 140 },
  valueRow: { flexDirection: 'row', alignItems: 'flex-end', marginTop: Spacing.two },
  value: { fontSize: 28, lineHeight: 32, fontWeight: '600' },
});

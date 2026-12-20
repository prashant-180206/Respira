import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/ui/typography';
import { Chip, SectionHeader, Divider, ProgressBar } from '@/components/ui/primitives';
import { MetricCard } from '@/components/cards/metric-card';
import { BarChart, DualLineBars } from '@/components/charts/simple-charts';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';

const ranges = ['Day', 'Week', 'Month'] as const;
const week = [
  { label: 'Mon', value: 14.8 }, { label: 'Tue', value: 15.1 }, { label: 'Wed', value: 14.4 },
  { label: 'Thu', value: 14.9 }, { label: 'Fri', value: 13.8 }, { label: 'Sat', value: 14.2 }, { label: 'Sun', value: 14.1 },
];
const balance = [
  { label: 'Mon', left: 56, right: 44 }, { label: 'Tue', left: 60, right: 40 }, { label: 'Wed', left: 52, right: 48 },
  { label: 'Thu', left: 58, right: 42 }, { label: 'Fri', left: 49, right: 51 }, { label: 'Sat', left: 55, right: 45 }, { label: 'Sun', left: 58, right: 42 },
];

export default function RespiratoryScreen() {
  const t = useTheme();
  const [range, setRange] = useState<(typeof ranges)[number]>('Week');
  return (
    <Screen>
      <Label muted>RESPIRATORY INSIGHTS</Label>
      <Title style={{ marginTop: 2 }}>Breathing patterns</Title>
      <Body muted style={{ marginTop: 6 }}>Bilateral nasal pressure analysis (demo data). Not a diagnosis.</Body>

      <View style={styles.rangeRow}>
        {ranges.map(r => (
          <Pressable key={r} onPress={() => setRange(r)} style={[styles.rangeChip, { backgroundColor: range===r ? t.primary : t.backgroundElement, borderColor: range===r ? t.primary : t.border }]}>
            <Label weight="600" style={{ color: range===r ? t.white : t.textSecondary }}>{r}</Label>
          </Pressable>
        ))}
      </View>

      <View style={styles.grid}>
        <MetricCard label="Avg breathing rate" value={14.2} unit="bpm" note="Within resting range (demo)" accent={t.primary} />
        <MetricCard label="Regularity" value="92%" note="Stable pattern" accent={t.success} />
      </View>
      <View style={[styles.grid, { marginTop: Spacing.three }]}>
        <MetricCard label="Inhalation" value={1.8} unit="s" note="Average" />
        <MetricCard label="Exhalation" value={2.4} unit="s" note="Average" />
      </View>

      <Card style={{ marginTop: Spacing.five }}>
        <SectionHeader title="Breathing rate trend" subtitle={`${range} view · breaths per minute`} />
        <BarChart data={week} color={t.primary} suffix=" bpm" />
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Left / right nasal distribution" subtitle="Relative signal balance (not airflow volume)" />
        <View style={styles.balanceRow}>
          <View style={{ flex: 58, backgroundColor: t.chartLeft, height: 12, borderTopLeftRadius: 999, borderBottomLeftRadius: 999 }} />
          <View style={{ flex: 42, backgroundColor: t.chartRight, height: 12, borderTopRightRadius: 999, borderBottomRightRadius: 999 }} />
        </View>
        <View style={styles.rowBetween}><Label style={{ color: t.chartLeft }} weight="600">Left 58%</Label><Label style={{ color: t.chartRight }} weight="600">Right 42%</Label></View>
        <Divider />
        <DualLineBars data={balance} leftColor={t.chartLeft} rightColor={t.chartRight} />
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Breathing cycle" subtitle="Inhalation / exhalation timing (demo)" />
        <Label muted>Inhalation 1.8s</Label>
        <View style={{ marginTop: 6 }}><ProgressBar value={43} color={t.primary} /></View>
        <View style={{ height: Spacing.three }} />
        <Label muted>Exhalation 2.4s</Label>
        <View style={{ marginTop: 6 }}><ProgressBar value={57} color={t.secondary} /></View>
        <Label muted style={{ marginTop: Spacing.three }}>I:E ratio 1 : 1.3 (typical resting demo)</Label>
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Nasal cycle observation" subtitle="Dominance shift over time (demo)" />
        <Body muted style={{ lineHeight: 22 }}>The left nostril showed higher relative signal for most of this session, with a brief shift toward balance around mid-session. This represents relative pressure dominance, not calibrated airflow volume.</Body>
      </Card>

      <Card style={{ marginTop: Spacing.four, marginBottom: Spacing.four }}>
        <SectionHeader title="Possible airflow reduction indicators" subtitle="Not a diagnosis" />
        <View style={styles.rowBetween}><Label muted>Flagged events (last overnight)</Label><Chip label="3 events" tone="warning" /></View>
        <Divider />
        <View style={styles.rowBetween}><Label muted>Longest event</Label><Mono>24 sec</Mono></View>
        <View style={{ height: Spacing.two }} />
        <View style={styles.rowBetween}><Label muted>Signal quality during events</Label><Mono>Good</Mono></View>
        <Label muted style={{ marginTop: Spacing.three, lineHeight: 18 }}>These are possible airflow reduction events detected from nasal pressure patterns. They are not confirmed sleep apnea events.</Label>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  rangeRow: { flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.four, marginBottom: Spacing.four },
  rangeChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, borderWidth: 1 },
  grid: { flexDirection: 'row', gap: Spacing.three },
  balanceRow: { flexDirection: 'row', marginBottom: Spacing.two },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});

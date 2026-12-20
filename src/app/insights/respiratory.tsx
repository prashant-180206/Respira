import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/common/screen';
import { Card } from '@/components/common/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/common/typography';
import { Chip, SectionHeader, Divider, ProgressBar } from '@/components/common/primitives';
import { MetricCard } from '@/components/cards/metric-card';
import { BarChart, DualLineBars } from '@/components/charts/simple-charts';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

const ranges = ['Day', 'Week', 'Month'] as const;
const week = [
  { label: 'Mon', value: 15 }, { label: 'Tue', value: 15 }, { label: 'Wed', value: 14 },
  { label: 'Thu', value: 15 }, { label: 'Fri', value: 14 }, { label: 'Sat', value: 14 }, { label: 'Sun', value: 14 },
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
      <Label muted>BREATHING DETAILS</Label>
      <Title style={{ marginTop: 2 }}>How you breathe</Title>
      <Body muted style={{ marginTop: 6 }}>Simple details from your nasal sensor. Demo data.</Body>

      <View style={styles.rangeRow}>
        {ranges.map(r => (
          <Pressable key={r} onPress={() => setRange(r)} style={[styles.rangeChip, { backgroundColor: range===r ? t.primary : t.backgroundElement, borderColor: range===r ? t.primary : t.border }]}>
            <Label weight="600" style={{ color: range===r ? t.white : t.textSecondary }}>{r}</Label>
          </Pressable>
        ))}
      </View>

      <View style={styles.grid}>
        <MetricCard label="Breaths per minute" value={14} unit="bpm" note="Calm resting pace" accent={t.primary} />
        <MetricCard label="Breathing steadiness" value="92%" note="Mostly even" accent={t.success} />
      </View>
      <View style={[styles.grid, { marginTop: Spacing.three }]}>
        <MetricCard label="Breathing in" value="1.8" unit="sec" note="Average" />
        <MetricCard label="Breathing out" value="2.4" unit="sec" note="Average" />
      </View>

      <Card style={{ marginTop: Spacing.five }}>
        <SectionHeader title="Breathing pace over time" subtitle={`${range} view`} />
        <BarChart data={week} color={t.primary} suffix=" bpm" />
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Left and right nose balance" subtitle="Which side did more breathing" />
        <View style={styles.balanceRow}>
          <View style={{ flex: 58, backgroundColor: t.chartLeft, height: 12, borderTopLeftRadius: 999, borderBottomLeftRadius: 999 }} />
          <View style={{ flex: 42, backgroundColor: t.chartRight, height: 12, borderTopRightRadius: 999, borderBottomRightRadius: 999 }} />
        </View>
        <View style={styles.rowBetween}><Label style={{ color: t.chartLeft }} weight="600">Left side 58%</Label><Label style={{ color: t.chartRight }} weight="600">Right side 42%</Label></View>
        <Divider />
        <DualLineBars data={balance} leftColor={t.chartLeft} rightColor={t.chartRight} />
        <Label muted style={{ marginTop: Spacing.three, lineHeight: 18 }}>It's normal for one side to be more open at times. This shows balance, not exact air volume.</Label>
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Breathing rhythm" subtitle="In and out timing" />
        <Label muted>Breathing in (1.8 sec)</Label>
        <View style={{ marginTop: 6 }}><ProgressBar value={43} color={t.primary} /></View>
        <View style={{ height: Spacing.three }} />
        <Label muted>Breathing out (2.4 sec)</Label>
        <View style={{ marginTop: 6 }}><ProgressBar value={57} color={t.secondary} /></View>
        <Label muted style={{ marginTop: Spacing.three }}>Your breathing out is a bit longer than breathing in, which is common when relaxed.</Label>
      </Card>

      <Card style={{ marginTop: Spacing.four, marginBottom: Spacing.four }}>
        <SectionHeader title="Breathing slowdowns noticed" subtitle="Simple explanation" />
        <View style={styles.rowBetween}><Label muted>Short slowdowns (last sleep)</Label><Chip label="3 noticed" tone="warning" /></View>
        <Divider />
        <Body muted style={{ lineHeight: 22 }}>We noticed a few short moments where breathing slowed down during sleep. This is only a breathing observation from the nasal sensor, not a medical diagnosis. If you're concerned, contact the Bhide Foundation.</Body>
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

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/ui/typography';
import { Chip, SectionHeader, Divider, ProgressBar } from '@/components/ui/primitives';
import { MetricCard } from '@/components/cards/metric-card';
import { BarChart, Timeline } from '@/components/charts/simple-charts';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { airflowEvents } from '@/mocks/sessions';

const nightTrend = [
  { label: 'Dec 14', value: 4 }, { label: 'Dec 15', value: 2 }, { label: 'Dec 16', value: 2 },
  { label: 'Dec 17', value: 1 }, { label: 'Dec 18', value: 5 }, { label: 'Dec 19', value: 3 }, { label: 'Dec 20', value: 0 },
];

export default function SleepScreen() {
  const t = useTheme();
  return (
    <Screen>
      <Label muted>SLEEP INSIGHTS</Label>
      <Title style={{ marginTop: 2 }}>Overnight breathing</Title>
      <Body muted style={{ marginTop: 6 }}>Overnight respiratory patterns from nasal pressure (demo). Not sleep staging or apnea diagnosis.</Body>

      <View style={styles.grid}>
        <MetricCard label="Recording duration" value={7.2} unit="hrs" note="Valid signal" />
        <MetricCard label="Possible events" value={3} note="Airflow reductions" accent={t.warning} />
      </View>
      <View style={[styles.grid, { marginTop: Spacing.three }]}>
        <MetricCard label="Avg breathing rate" value={13.6} unit="bpm" note="Overnight" accent={t.primary} />
        <MetricCard label="Regularity" value="88%" note="Mostly regular" accent={t.success} />
      </View>

      <Card style={{ marginTop: Spacing.five }}>
        <SectionHeader title="Overnight timeline" subtitle="Dec 19, 11:05 PM – Dec 20, 06:17 AM" />
        <View style={styles.timelineBar}>
          <View style={{ flex: 20, backgroundColor: t.primarySoft }} />
          <View style={{ flex: 2, backgroundColor: t.warning }} />
          <View style={{ flex: 25, backgroundColor: t.primarySoft }} />
          <View style={{ flex: 3, backgroundColor: t.warning }} />
          <View style={{ flex: 20, backgroundColor: t.primarySoft }} />
          <View style={{ flex: 1, backgroundColor: t.warning }} />
          <View style={{ flex: 29, backgroundColor: t.primarySoft }} />
        </View>
        <View style={styles.rowBetween}>
          <Label muted>11:05 PM</Label><Label muted>06:17 AM</Label>
        </View>
        <View style={{ flexDirection: 'row', gap: Spacing.four, marginTop: Spacing.three }}>
          <Legend color={t.primarySoft} label="Regular breathing" border />
          <Legend color={t.warning} label="Possible event" />
        </View>
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Flagged events" subtitle="Possible airflow reduction events (demo)" />
        {airflowEvents.map((e, i) => (
          <View key={e.id}>
            {i > 0 ? <Divider /> : null}
            <View style={styles.rowBetween}>
              <View>
                <Body weight="600">{e.time}</Body>
                <Label muted style={{ marginTop: 2 }}>Duration {e.durationSec}s · Signal {e.quality}</Label>
              </View>
              <Chip label={e.severity} tone={e.severity === 'Moderate' ? 'warning' : 'default'} />
            </View>
          </View>
        ))}
        <Label muted style={{ marginTop: Spacing.three, lineHeight: 18 }}>Labels indicate possible airflow reduction patterns only. Not a sleep apnea diagnosis.</Label>
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Night-to-night comparison" subtitle="Possible events per night (demo)" />
        <BarChart data={nightTrend} color={t.chartEvent} suffix=" events" />
      </Card>

      <Card style={{ marginTop: Spacing.four, marginBottom: Spacing.four }}>
        <SectionHeader title="Recording quality" subtitle="Last overnight session" />
        <View style={styles.rowBetween}><Label muted>Signal availability</Label><Mono>96%</Mono></View>
        <View style={{ marginTop: 6 }}><ProgressBar value={96} color={t.success} /></View>
        <View style={{ height: Spacing.three }} />
        <View style={styles.rowBetween}><Label muted>Overall quality</Label><Chip label="Good" tone="success" /></View>
        <Label muted style={{ marginTop: Spacing.three, lineHeight: 18 }}>Sleep staging (REM/deep/light) is not shown because nasal pressure alone cannot reliably determine sleep stages.</Label>
      </Card>
    </Screen>
  );
}

function Legend({ color, label, border }: { color: string; label: string; border?: boolean }) {
  const t = useTheme();
  return <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: color, marginRight: 6, borderWidth: border ? 1 : 0, borderColor: t.border }} /><Label muted>{label}</Label></View>;
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', gap: Spacing.three, marginTop: Spacing.four },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  timelineBar: { height: 28, borderRadius: 8, overflow: 'hidden', flexDirection: 'row', marginBottom: 8 },
});

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Screen } from '@/components/common/screen';
import { Card } from '@/components/common/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/common/typography';
import { Chip, SectionHeader, Divider, ProgressBar } from '@/components/common/primitives';
import { MetricCard } from '@/components/cards/metric-card';
import { BarChart } from '@/components/charts/simple-charts';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { airflowEvents } from '@/mocks/sessions';

const nightTrend = [
  { label: 'Dec 14', value: 4 }, { label: 'Dec 15', value: 2 }, { label: 'Dec 16', value: 2 },
  { label: 'Dec 17', value: 1 }, { label: 'Dec 18', value: 5 }, { label: 'Dec 19', value: 3 },
];

export default function SleepScreen() {
  const t = useTheme();
  return (
    <Screen>
      <Label muted>SLEEP BREATHING</Label>
      <Title style={{ marginTop: 2 }}>Breathing during sleep</Title>
      <Body muted style={{ marginTop: 6 }}>A simple look at how you breathed while sleeping. Demo data.</Body>

      <View style={styles.grid}>
        <MetricCard label="Recording time" value={7.2} unit="hrs" note="Sensor worn during sleep" />
        <MetricCard label="Breathing slowdowns" value={3} note="Short moments noticed" accent={t.warning} />
      </View>
      <View style={[styles.grid, { marginTop: Spacing.three }]}>
        <MetricCard label="Breaths per minute" value={14} unit="bpm" note="While sleeping" accent={t.primary} />
        <MetricCard label="Breathing steadiness" value="88%" note="Mostly steady" accent={t.success} />
      </View>

      <Card style={{ marginTop: Spacing.five }}>
        <SectionHeader title="Overnight view" subtitle="Last night (demo)" />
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
        <View style={{ flexDirection: 'row', gap: Spacing.four, marginTop: Spacing.three, flexWrap: 'wrap' }}>
          <Legend color={t.primarySoft} label="Steady breathing" border />
          <Legend color={t.warning} label="Short slowdown" />
        </View>
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Moments noticed" subtitle="Short breathing slowdowns (demo)" />
        {airflowEvents.map((e, i) => (
          <View key={e.id}>
            {i > 0 ? <Divider /> : null}
            <View style={styles.rowBetween}>
              <View>
                <Body weight="600">{e.time}</Body>
                <Label muted style={{ marginTop: 2 }}>Lasted about {e.durationSec} seconds</Label>
              </View>
              <Chip label={e.severity === 'Moderate' ? 'Noticeable' : 'Mild'} tone={e.severity === 'Moderate' ? 'warning' : 'default'} />
            </View>
          </View>
        ))}
        <Label muted style={{ marginTop: Spacing.three, lineHeight: 18 }}>These are simple breathing observations from the nasal sensor. They are not a medical diagnosis.</Label>
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Night-to-night comparison" subtitle="Slowdowns noticed per night" />
        <BarChart data={nightTrend} color={t.chartEvent} suffix=" moments" />
      </Card>

      <Card style={{ marginTop: Spacing.four, marginBottom: Spacing.four }}>
        <SectionHeader title="How good was the recording?" subtitle="Last night" />
        <View style={styles.rowBetween}><Label muted>Sensor signal</Label><Mono>96%</Mono></View>
        <View style={{ marginTop: 6 }}><ProgressBar value={96} color={t.success} /></View>
        <View style={{ height: Spacing.three }} />
        <View style={styles.rowBetween}><Label muted>Overall quality</Label><Chip label="Good" tone="success" /></View>
        <Label muted style={{ marginTop: Spacing.three, lineHeight: 18 }}>A good signal means the sensor was worn well and the reading is more reliable.</Label>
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

import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/ui/typography';
import { Chip, SectionHeader, Divider, StatusDot } from '@/components/ui/primitives';
import { MetricCard } from '@/components/cards/metric-card';
import { BarChart } from '@/components/charts/simple-charts';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

const hrvTrend = [
  { label: 'Mon', value: 38 }, { label: 'Tue', value: 41 }, { label: 'Wed', value: 39 },
  { label: 'Thu', value: 44 }, { label: 'Fri', value: 36 }, { label: 'Sat', value: 40 }, { label: 'Sun', value: 42 },
];

export default function HRVScreen() {
  const t = useTheme();
  const [connected, setConnected] = useState(false);

  return (
    <Screen>
      <Label muted>HRV & RECOVERY</Label>
      <Title style={{ marginTop: 2 }}>Heart rate variability</Title>
      <Body muted style={{ marginTop: 6 }}>HRV requires heartbeat timing from a compatible ECG/PPG device. Nasal pressure cannot calculate HRV.</Body>

      <Card style={{ marginTop: Spacing.four }}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Heading>ECG/PPG device</Heading>
            <Label muted style={{ marginTop: 4 }}>{connected ? 'Polar H10 (demo) · Connected' : 'No compatible device connected'}</Label>
          </View>
          <StatusDot color={connected ? t.success : t.textSecondary} label={connected ? 'Connected' : 'Disconnected'} />
        </View>
        <View style={{ marginTop: Spacing.four }}>
          <Button
            label={connected ? 'Disconnect demo device' : 'Simulate device connection'}
            variant={connected ? 'outline' : 'secondary'}
            onPress={() => { setConnected(v => !v); if (!connected) Alert.alert('Demo device connected', 'Showing mock HRV values. Real HRV requires a compatible ECG/PPG device.'); }}
          />
        </View>
      </Card>

      {!connected ? (
        <Card style={{ marginTop: Spacing.four, backgroundColor: t.secondarySoft, borderColor: t.secondarySoft }}>
          <Heading style={{ color: t.secondary }}>HRV unavailable</Heading>
          <Body muted style={{ marginTop: 6, lineHeight: 22 }}>
            Connect a compatible ECG/PPG heart monitor to view RMSSD, SDNN, and heart-rate trends. The nasal sensor measures breathing pressure only.
          </Body>
        </Card>
      ) : (
        <>
          <View style={styles.grid}>
            <MetricCard label="RMSSD" value={42} unit="ms" note="+6% vs last week" accent={t.chartHrv} />
            <MetricCard label="SDNN" value={61} unit="ms" note="7-day average" accent={t.chartHrv} />
          </View>
          <View style={[styles.grid, { marginTop: Spacing.three }]}>
            <MetricCard label="Resting HR" value={64} unit="bpm" note="From demo device" accent={t.chartHeart} />
            <MetricCard label="Readiness" value="Good" note="Estimate only" accent={t.success} />
          </View>

          <Card style={{ marginTop: Spacing.five }}>
            <SectionHeader title="RMSSD trend" subtitle="Last 7 days (demo)" />
            <BarChart data={hrvTrend} color={t.chartHrv} suffix=" ms" />
          </Card>

          <Card style={{ marginTop: Spacing.four }}>
            <SectionHeader title="Breathing & HRV comparison" subtitle="Demo overlay summary" />
            <View style={styles.rowBetween}><Label muted>Avg breathing rate</Label><Mono>14.2 bpm</Mono></View>
            <Divider />
            <View style={styles.rowBetween}><Label muted>Avg RMSSD</Label><Mono>42 ms</Mono></View>
            <Divider />
            <View style={styles.rowBetween}><Label muted>Observation</Label><Label style={{ color: t.success }} weight="600">Calmer sessions align with higher HRV</Label></View>
            <Label muted style={{ marginTop: Spacing.three, lineHeight: 18 }}>This is an illustrative comparison. Real correlation requires synchronized ECG/PPG and respiratory recordings.</Label>
          </Card>
        </>
      )}

      <Card style={{ marginTop: Spacing.four, marginBottom: Spacing.four }}>
        <SectionHeader title="Relaxation insights" subtitle="Breathing-based estimate" />
        <Body muted style={{ lineHeight: 22 }}>
          Slow, regular breathing sessions can support relaxation. This section shows breathing-pattern estimates only and is separate from measured HRV.
        </Body>
        <View style={{ marginTop: Spacing.three, flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          <Chip label="Estimate only" tone="warning" />
          <Chip label="Not HRV" tone="default" />
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  grid: { flexDirection: 'row', gap: Spacing.three, marginTop: Spacing.four },
});

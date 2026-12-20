import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/common/screen';
import { Card } from '@/components/common/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/common/typography';
import { Chip, SectionHeader, Divider, ProgressBar } from '@/components/common/primitives';
import { MetricCard } from '@/components/cards/metric-card';
import { BarChart } from '@/components/charts/simple-charts';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { respiratorySessions, airflowEvents } from '@/mocks/sessions';

export default function SessionDetailScreen() {
  const t = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = respiratorySessions.find(s => s.id === id) || respiratorySessions[0];
  const qualityColor = session.signalQuality === 'Good' ? t.success : session.signalQuality === 'Okay' ? t.warning : t.danger;
  const qualityPct = session.signalQuality === 'Good' ? 94 : session.signalQuality === 'Okay' ? 78 : 55;

  return (
    <Screen>
      <Label muted>CHECK DETAILS</Label>
      <Title style={{ marginTop: 2 }}>{session.type}</Title>
      <Body muted style={{ marginTop: 6 }}>{session.date} · {session.startTime} · Demo data</Body>

      <Card style={{ marginTop: Spacing.four }}>
        <View style={styles.rowBetween}>
          <Body weight="600">Sensor signal</Body>
          <Chip label={session.signalQuality} tone={session.signalQuality === 'Good' ? 'success' : session.signalQuality === 'Okay' ? 'warning' : 'danger'} />
        </View>
        <View style={{ marginTop: Spacing.three }}><ProgressBar value={qualityPct} color={qualityColor} /></View>
        <Label muted style={{ marginTop: 6 }}>{qualityPct}% good signal</Label>
      </Card>

      <View style={styles.grid}>
        <MetricCard label="How long" value={session.durationMin >= 60 ? (session.durationMin/60).toFixed(1) : session.durationMin} unit={session.durationMin >= 60 ? 'hrs' : 'min'} />
        <MetricCard label="Breaths per minute" value={session.avgBreathingRate} unit="bpm" accent={t.primary} />
      </View>
      <View style={[styles.grid, { marginTop: Spacing.three }]}>
        <MetricCard label="Steadiness" value={`${session.regularityPct}%`} accent={t.success} />
        <MetricCard label="Slowdowns" value={session.events} note="Short moments noticed" accent={session.events > 0 ? t.warning : t.text} />
      </View>

      <Card style={{ marginTop: Spacing.five }}>
        <SectionHeader title="Left and right nose balance" subtitle="Simple view" />
        <View style={styles.balanceRow}>
          <View style={{ flex: session.leftPct, backgroundColor: t.chartLeft, height: 14, borderTopLeftRadius: 999, borderBottomLeftRadius: 999 }} />
          <View style={{ flex: session.rightPct, backgroundColor: t.chartRight, height: 14, borderTopRightRadius: 999, borderBottomRightRadius: 999 }} />
        </View>
        <View style={styles.rowBetween}>
          <Label style={{ color: t.chartLeft }} weight="600">Left side {session.leftPct}%</Label>
          <Label style={{ color: t.chartRight }} weight="600">Right side {session.rightPct}%</Label>
        </View>
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Breathing snapshot" subtitle="Simple demo view" />
        <BarChart
          data={[{label:'1',value:40},{label:'2',value:55},{label:'3',value:70},{label:'4',value:60},{label:'5',value:45},{label:'6',value:65},{label:'7',value:75},{label:'8',value:58},{label:'9',value:42},{label:'10',value:50}]}
          color={t.chartLeft} height={120}
        />
        <Label muted style={{ marginTop: Spacing.two }}>For a real-time view, use the Live tab.</Label>
      </Card>

      {session.events > 0 ? (
        <Card style={{ marginTop: Spacing.four }}>
          <SectionHeader title="Slowdowns noticed" subtitle="Demo" />
          {airflowEvents.slice(0, session.events).map((e, i) => (
            <View key={e.id}>
              {i > 0 ? <Divider /> : null}
              <View style={styles.rowBetween}>
                <View><Body weight="600">{e.time}</Body><Label muted>Lasted about {e.durationSec} seconds</Label></View>
                <Chip label={e.severity === 'Moderate' ? 'Noticeable' : 'Mild'} tone={e.severity === 'Moderate' ? 'warning' : 'default'} />
              </View>
            </View>
          ))}
        </Card>
      ) : null}

      <Card style={{ marginTop: Spacing.four, marginBottom: Spacing.four }}>
        <SectionHeader title="Notes" />
        <Body muted style={{ lineHeight: 22 }}>{session.notes || 'No notes for this check.'}</Body>
        <Divider />
        <Label muted>Source: Respira nasal sensor (demo data).</Label>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  grid: { flexDirection: 'row', gap: Spacing.three, marginTop: Spacing.four },
  balanceRow: { flexDirection: 'row', marginBottom: Spacing.two },
});

import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/ui/typography';
import { Chip, SectionHeader, ProgressBar, Divider } from '@/components/ui/primitives';
import { MetricCard } from '@/components/cards/metric-card';
import { ObservationCard, SessionCard } from '@/components/cards/list-cards';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';
import { dashboardMock as d } from '@/mocks/dashboard';
import { respiratorySessions } from '@/mocks/sessions';

export default function HomeScreen() {
  const t = useTheme();
  const recent = respiratorySessions.slice(0, 2);

  return (
    <Screen>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Label muted>{d.greeting}</Label>
          <Title style={{ marginTop: 2 }}>{d.user.name}</Title>
          <Label muted style={{ marginTop: 4 }}>{d.dateLabel}</Label>
        </View>
        <Pressable onPress={() => router.push('/(tabs)/profile')} style={[styles.avatar, { backgroundColor: t.primarySoft, borderColor: t.primary }]}>
          <Body weight="600" style={{ color: t.primaryDark }}>{d.user.avatar}</Body>
        </Pressable>
      </View>

      <Label muted style={styles.demoBanner}>Demo data · For illustration only</Label>

      <Card style={{ marginTop: Spacing.four }}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Label muted>NASAL SENSOR</Label>
            <Heading style={{ marginTop: 4 }}>{d.device.name}</Heading>
            <Label muted style={{ marginTop: 4 }}>Last sync: {d.device.lastSync}</Label>
          </View>
          <Chip label="Connected" tone="success" />
        </View>
        <View style={[styles.rowBetween, { marginTop: Spacing.four }]}>
          <View style={{ flex: 1, marginRight: 16 }}>
            <Label muted>Battery</Label>
            <View style={{ marginTop: 6 }}><ProgressBar value={d.device.batteryPct} color={t.primary} /></View>
            <Label muted style={{ marginTop: 4 }}>{d.device.batteryPct}%</Label>
          </View>
          <Pressable onPress={() => router.push('/(tabs)/monitor')} style={({pressed})=>[styles.smallAction,{backgroundColor:t.primary, opacity:pressed?0.85:1}]}>
            <Label style={{ color: t.white }} weight="600">Open Monitor</Label>
          </Pressable>
        </View>
      </Card>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Respiratory overview" subtitle="Latest breathing summary" right={<LinkText onPress={() => router.push('/insights/respiratory')} />} />
        <View style={styles.metricGrid}>
          <MetricCard label="Avg breathing rate" value={d.respiratory.avgRate} unit="bpm" note="Resting range (demo)" accent={t.primary} />
          <MetricCard label="Regularity" value={`${d.respiratory.regularity}%`} note="Last session" accent={t.success} />
        </View>
        <Card style={{ marginTop: Spacing.three }}>
          <View style={styles.rowBetween}>
            <Label muted>Left / right distribution</Label>
            <Mono>{d.respiratory.leftPct}% / {d.respiratory.rightPct}%</Mono>
          </View>
          <View style={styles.balanceBar}>
            <View style={{ flex: d.respiratory.leftPct, backgroundColor: t.chartLeft }} />
            <View style={{ flex: d.respiratory.rightPct, backgroundColor: t.chartRight }} />
          </View>
          <View style={styles.rowBetween}>
            <View style={styles.legendItem}><View style={[styles.dot,{backgroundColor:t.chartLeft}]} /><Label muted>Left nostril</Label></View>
            <View style={styles.legendItem}><View style={[styles.dot,{backgroundColor:t.chartRight}]} /><Label muted>Right nostril</Label></View>
          </View>
          <Label muted style={{ marginTop: Spacing.three }}>Last session: {d.respiratory.lastSession}</Label>
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Sleep overview" subtitle="Last overnight recording" right={<LinkText onPress={() => router.push('/insights/sleep')} />} />
        <View style={styles.metricGrid}>
          <MetricCard label="Recording duration" value={d.sleep.durationHrs} unit="hrs" note="Valid overnight signal" />
          <MetricCard label="Possible events" value={d.sleep.events} note="Airflow reductions (demo)" accent={t.warning} />
        </View>
        <Card style={{ marginTop: Spacing.three }}>
          <View style={styles.rowBetween}>
            <Label muted>Signal quality</Label>
            <Chip label={d.sleep.quality} tone="success" />
          </View>
          <Body muted style={{ marginTop: Spacing.two, lineHeight: 22 }}>{d.sleep.summary}</Body>
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="HRV overview" subtitle="External ECG/PPG required" right={<LinkText onPress={() => router.push('/insights/hrv')} />} />
        <View style={styles.metricGrid}>
          <MetricCard label="RMSSD" value={d.hrv.rmssd} unit="ms" note={d.hrv.trend} accent={t.chartHrv} />
          <MetricCard label="Resting HR" value={d.hrv.restingHr} unit="bpm" note="From mock device" accent={t.chartHeart} />
        </View>
        <Card style={{ marginTop: Spacing.three, backgroundColor: t.secondarySoft, borderColor: t.secondarySoft }}>
          <Body weight="600" style={{ color: t.secondary }}>No cardiac device connected</Body>
          <Label style={{ color: t.textSecondary, marginTop: 4, lineHeight: 18 }}>HRV needs heartbeat timing from a compatible ECG/PPG device. Nasal pressure cannot calculate HRV.</Label>
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Metabolic overview" subtitle="Lab-derived values" right={<LinkText onPress={() => router.push('/insights/metabolic')} />} />
        <View style={styles.metricGrid}>
          <MetricCard label="Fasting glucose" value={d.metabolic.glucose} unit="mg/dL" note={`Lab date: ${d.metabolic.date}`} />
          <MetricCard label="HOMA-IR" value={((d.metabolic.glucose * d.metabolic.insulin) / 405).toFixed(1)} note="Calculated from lab inputs" accent={t.chartMetabolic} />
        </View>
        <Card style={{ marginTop: Spacing.three }}>
          <View style={styles.rowBetween}><Label muted>Fasting insulin</Label><Mono>{d.metabolic.insulin} µIU/mL</Mono></View>
          <Divider />
          <View style={styles.rowBetween}><Label muted>HbA1c</Label><Mono>{d.metabolic.hba1c}%</Mono></View>
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Weekly breathing trend" subtitle="Average breaths per minute (demo)" />
        <Card>
          <View style={styles.chartRow}>
            {d.weeklyBreathing.map((p) => {
              const h = ((p.value - 12) / 4) * 100;
              return (
                <View key={p.day} style={styles.barCol}>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, { height: `${Math.max(10, h)}%`, backgroundColor: t.primary }]} />
                  </View>
                  <Label muted style={{ marginTop: 6 }}>{p.day}</Label>
                  <Mono style={{ fontSize: 10, color: t.textSecondary }}>{p.value}</Mono>
                </View>
              );
            })}
          </View>
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Important observations" subtitle="Based on demo data" />
        {d.observations.map((o) => <ObservationCard key={o.id} text={o.text} tone={o.tone} />)}
      </View>

      <View style={{ marginTop: Spacing.six, marginBottom: Spacing.four }}>
        <SectionHeader title="Recent sessions" right={<LinkText onPress={() => router.push('/(tabs)/reports')} />} />
        {recent.map((s) => (
          <SessionCard key={s.id} session={s} onPress={() => router.push({ pathname: '/reports/[id]', params: { id: s.id } })} />
        ))}
      </View>
    </Screen>
  );
}

function LinkText({ onPress }: { onPress: () => void }) {
  const t = useTheme();
  return <Pressable onPress={onPress}><Label style={{ color: t.primary }} weight="600">See all</Label></Pressable>;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  demoBanner: { marginTop: Spacing.three, backgroundColor: 'transparent' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  smallAction: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: Radius.md },
  metricGrid: { flexDirection: 'row', gap: Spacing.three },
  balanceBar: { height: 10, borderRadius: 999, overflow: 'hidden', flexDirection: 'row', marginTop: Spacing.three, marginBottom: Spacing.two },
  legendItem: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  chartRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 180 },
  barCol: { alignItems: 'center', flex: 1 },
  barTrack: { height: 130, width: 18, borderRadius: 999, backgroundColor: '#EEF2F7', justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', borderRadius: 999 },
});

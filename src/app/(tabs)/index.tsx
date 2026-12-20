import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/common/screen';
import { Card } from '@/components/common/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/common/typography';
import { Chip, SectionHeader, ProgressBar } from '@/components/common/primitives';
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
        <View style={[styles.avatar, { backgroundColor: t.primarySoft, borderColor: t.primary }]}>
          <Body weight="600" style={{ color: t.primaryDark }}>{d.user.avatar}</Body>
        </View>
      </View>

      <Label muted style={{ marginTop: Spacing.three }}>Sample data shown for demo</Label>

      <Card style={{ marginTop: Spacing.four }}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Label muted>NASAL SENSOR</Label>
            <Heading style={{ marginTop: 4 }}>{d.device.name}</Heading>
            <Label muted style={{ marginTop: 4 }}>Last connected: {d.device.lastSync}</Label>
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
            <Label style={{ color: t.white }} weight="600">Start check</Label>
          </Pressable>
        </View>
      </Card>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Your breathing" subtitle="From your last check" right={<LinkText onPress={() => router.push('/insights/respiratory')} />} />
        <View style={styles.metricGrid}>
          <MetricCard label="Breaths per minute" value={d.breathing.breathsPerMin} unit="bpm" note="Normal resting pace (demo)" accent={t.primary} />
          <MetricCard label="Breathing steadiness" value={`${d.breathing.regularity}%`} note="How even your breathing was" accent={t.success} />
        </View>
        <Card style={{ marginTop: Spacing.three }}>
          <View style={styles.rowBetween}>
            <Label muted>Left / right nose balance</Label>
            <Mono>{d.breathing.leftPct}% / {d.breathing.rightPct}%</Mono>
          </View>
          <View style={styles.balanceBar}>
            <View style={{ flex: d.breathing.leftPct, backgroundColor: t.chartLeft }} />
            <View style={{ flex: d.breathing.rightPct, backgroundColor: t.chartRight }} />
          </View>
          <View style={styles.rowBetween}>
            <View style={styles.legendItem}><View style={[styles.dot,{backgroundColor:t.chartLeft}]} /><Label muted>Left side</Label></View>
            <View style={styles.legendItem}><View style={[styles.dot,{backgroundColor:t.chartRight}]} /><Label muted>Right side</Label></View>
          </View>
          <Body muted style={{ marginTop: Spacing.three, lineHeight: 22 }}>{d.breathing.summary}</Body>
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Last night's sleep" subtitle="Breathing during sleep" right={<LinkText onPress={() => router.push('/insights/sleep')} />} />
        <View style={styles.metricGrid}>
          <MetricCard label="Recording time" value={d.sleep.durationHrs} unit="hrs" note="Sensor worn while sleeping" />
          <MetricCard label="Breathing slowdowns" value={d.sleep.events} note="Short pauses/slowdowns noticed" accent={t.warning} />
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
        <SectionHeader title="This week at a glance" subtitle="Breaths per minute (demo)" />
        <Card>
          <View style={styles.chartRow}>
            {d.weeklyBreathing.map((p) => {
              const h = ((p.value - 10) / 8) * 100;
              return (
                <View key={p.day} style={styles.barCol}>
                  <View style={[styles.barTrack, { backgroundColor: t.backgroundElement }]}>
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
        <SectionHeader title="What we noticed" subtitle="Simple notes from demo data" />
        {d.observations.map((o) => <ObservationCard key={o.id} text={o.text} tone={o.tone} />)}
      </View>

      <View style={{ marginTop: Spacing.six, marginBottom: Spacing.four }}>
        <SectionHeader title="Recent checks" right={<LinkText onPress={() => router.push('/(tabs)/reports')} />} />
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
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  smallAction: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: Radius.md },
  metricGrid: { flexDirection: 'row', gap: Spacing.three },
  balanceBar: { height: 10, borderRadius: 999, overflow: 'hidden', flexDirection: 'row', marginTop: Spacing.three, marginBottom: Spacing.two },
  legendItem: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  chartRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 180 },
  barCol: { alignItems: 'center', flex: 1 },
  barTrack: { height: 130, width: 18, borderRadius: 999, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', borderRadius: 999 },
});

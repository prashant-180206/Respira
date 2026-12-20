import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Card } from '@/components/common/surface';
import { Body, Label, Mono } from '@/components/common/typography';
import { Chip } from '@/components/common/primitives';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { RespiratorySession, ReportItem } from '@/types';

export function SessionCard({ session, onPress }: { session: RespiratorySession; onPress?: () => void }) {
  const qTone = session.signalQuality === 'Good' ? 'success' : session.signalQuality === 'Okay' ? 'warning' : 'danger';
  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.85 }}>
      <Card style={{ marginBottom: Spacing.three }}>
        <View style={styles.rowBetween}>
          <View>
            <Body weight="600">{session.type}</Body>
            <Label muted style={{ marginTop: 2 }}>{session.date} · {session.startTime}</Label>
          </View>
          <Chip label={`Signal ${session.signalQuality.toLowerCase()}`} tone={qTone as any} />
        </View>
        <View style={[styles.statsRow, { marginTop: Spacing.three }]}>
          <Stat label="How long" value={session.durationMin >= 60 ? `${(session.durationMin/60).toFixed(1)} hrs` : `${session.durationMin} min`} />
          <Stat label="Breaths/min" value={`${session.avgBreathingRate}`} />
          <Stat label="Slowdowns" value={`${session.events}`} />
        </View>
      </Card>
    </Pressable>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1 }}>
      <Label muted>{label}</Label>
      <Mono style={{ marginTop: 2, fontSize: 15 }}>{value}</Mono>
    </View>
  );
}

export function ReportCard({ report, onPress }: { report: ReportItem; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.85 }}>
      <Card style={{ marginBottom: Spacing.three }}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Body weight="600">{report.title}</Body>
            <Label muted style={{ marginTop: 2 }}>{report.period}</Label>
          </View>
          <Chip label={report.type} tone="primary" />
        </View>
        <Label muted style={{ marginTop: Spacing.two, lineHeight: 18 }}>{report.summary}</Label>
      </Card>
    </Pressable>
  );
}

export function ObservationCard({ text, tone }: { text: string; tone: 'success' | 'warning' | 'info' | 'danger' }) {
  const t = useTheme();
  const map = { success: t.success, warning: t.warning, info: t.secondary, danger: t.danger } as const;
  const bg = { success: t.successSoft, warning: t.warningSoft, info: t.secondarySoft, danger: t.dangerSoft } as const;
  return (
    <View style={[styles.obs, { backgroundColor: bg[tone], borderColor: bg[tone] }]}>
      <View style={[styles.obsDot, { backgroundColor: map[tone] }]} />
      <Label style={{ flex: 1, color: t.text, lineHeight: 18 }}>{text}</Label>
    </View>
  );
}

const styles = StyleSheet.create({
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  statsRow: { flexDirection: 'row', gap: Spacing.three },
  obs: { flexDirection: 'row', padding: Spacing.three, borderRadius: Radius.md, borderWidth: 1, marginBottom: Spacing.two },
  obsDot: { width: 6, height: 6, borderRadius: 3, marginTop: 5, marginRight: 10 },
});

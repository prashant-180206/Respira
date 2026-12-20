import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/ui/typography';
import { Chip, SectionHeader } from '@/components/ui/primitives';
import { SessionCard, ReportCard } from '@/components/cards/list-cards';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';
import { respiratorySessions } from '@/mocks/sessions';
import type { ReportItem } from '@/types';

const reports: ReportItem[] = [
  { id: 'r1', title: 'Daily health summary', period: 'Dec 20, 2026', type: 'Daily', summary: 'Respiratory rate stable at 14.2 bpm. No overnight recording today. HRV unavailable.' },
  { id: 'r2', title: 'Weekly respiratory report', period: 'Dec 14 – Dec 20, 2026', type: 'Weekly', summary: 'Average 14.3 bpm, regularity 89%. 3 overnight recordings, 10 flagged events total (demo).' },
  { id: 'r3', title: 'Monthly trends report', period: 'December 2026', type: 'Monthly', summary: 'Breathing rate trend stable. Lab HOMA-IR 2.1 (calculated from lab inputs). ' },
];

const filters = ['All', 'Breathing', 'Overnight', 'Relaxation'] as const;

export default function ReportsScreen() {
  const t = useTheme();
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const filtered = useMemo(() => filter === 'All' ? respiratorySessions : respiratorySessions.filter(s => s.type === filter), [filter]);

  return (
    <Screen>
      <View style={styles.rowBetween}>
        <View>
          <Label muted>REPORTS</Label>
          <Title style={{ marginTop: 2 }}>History & reports</Title>
        </View>
        <Pressable onPress={() => router.push('/reports/preview')} style={({pressed})=>[styles.previewBtn,{backgroundColor:t.primarySoft, opacity:pressed?0.8:1}]}>
          <Label style={{ color: t.primaryDark }} weight="600">PDF preview</Label>
        </Pressable>
      </View>
      <Body muted style={{ marginTop: 6 }}>Review sessions, trends, and export-ready report layouts (demo).</Body>

      <View style={{ marginTop: Spacing.five }}>
        <SectionHeader title="Generated reports" subtitle="Demo report layouts" />
        {reports.map((r) => <ReportCard key={r.id} report={r} onPress={() => router.push('/reports/preview')} />)}
      </View>

      <View style={{ marginTop: Spacing.five }}>
        <SectionHeader title="Session history" subtitle="All recorded sessions (demo)" />
        <View style={styles.filterRow}>
          {filters.map((f) => {
            const active = filter === f;
            return (
              <Pressable key={f} onPress={() => setFilter(f)} style={[styles.filterChip, { backgroundColor: active ? t.primary : t.backgroundElement, borderColor: active ? t.primary : t.border }]}>
                <Label style={{ color: active ? t.white : t.textSecondary }} weight="600">{f}</Label>
              </Pressable>
            );
          })}
        </View>
        {filtered.map((s) => (
          <SessionCard key={s.id} session={s} onPress={() => router.push({ pathname: '/reports/[id]', params: { id: s.id } })} />
        ))}
        {filtered.length === 0 && (
          <Card><Body muted>No sessions for this filter.</Body></Card>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  previewBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: Radius.md },
  filterRow: { flexDirection: 'row', gap: Spacing.two, marginBottom: Spacing.three, flexWrap: 'wrap' },
  filterChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, borderWidth: 1 },
});

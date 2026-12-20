import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/common/screen';
import { Card } from '@/components/common/surface';
import { Title, Body, Label } from '@/components/common/typography';
import { SectionHeader } from '@/components/common/primitives';
import { SessionCard } from '@/components/cards/list-cards';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';
import { respiratorySessions } from '@/mocks/sessions';

const filters = ['All', 'Breathing check', 'Overnight sleep'] as const;

export default function ReportsScreen() {
  const t = useTheme();
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const filtered = useMemo(() => filter === 'All' ? respiratorySessions : respiratorySessions.filter(s => s.type === filter), [filter]);

  return (
    <Screen>
      <Label muted>HISTORY</Label>
      <Title style={{ marginTop: 2 }}>Your past checks</Title>
      <Body muted style={{ marginTop: 6 }}>See your previous breathing checks and sleep recordings. (Demo)</Body>

      <Card style={{ marginTop: Spacing.five, backgroundColor: t.primarySoft, borderColor: t.primarySoft }}>
        <Body weight="600" style={{ color: t.primaryDark }}>Simple tip</Body>
        <Label style={{ color: t.textSecondary, marginTop: 4, lineHeight: 18 }}>Tap a check to see easy details like breaths per minute, steadiness, and left/right nose balance.</Label>
      </Card>

      <View style={{ marginTop: Spacing.five }}>
        <SectionHeader title="Saved checks" subtitle="Demo history" />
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
          <Card><Body muted>No checks found for this filter.</Body></Card>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  filterRow: { flexDirection: 'row', gap: Spacing.two, marginBottom: Spacing.three, flexWrap: 'wrap' },
  filterChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, borderWidth: 1 },
});

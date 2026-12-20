import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/ui/typography';
import { Chip } from '@/components/ui/primitives';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';

const items = [
  { key: 'respiratory', title: 'Respiratory', desc: 'Breathing rate, regularity, and left/right nasal comparison.', badge: 'Live + history', route: '/insights/respiratory', colorKey: 'chartLeft' as const },
  { key: 'sleep', title: 'Sleep', desc: 'Overnight breathing summary and possible airflow reduction events.', badge: 'Overnight', route: '/insights/sleep', colorKey: 'chartEvent' as const },
  { key: 'hrv', title: 'HRV & Recovery', desc: 'Heart rate variability from compatible ECG/PPG devices.', badge: 'External device', route: '/insights/hrv', colorKey: 'chartHrv' as const },
  { key: 'metabolic', title: 'Metabolic Health', desc: 'Lab results, HOMA-IR calculation, and historical trends.', badge: 'Lab-based', route: '/insights/metabolic', colorKey: 'chartMetabolic' as const },
];

export default function InsightsScreen() {
  const t = useTheme();
  return (
    <Screen>
      <Label muted>INSIGHTS</Label>
      <Title style={{ marginTop: 2 }}>Health analytics</Title>
      <Body muted style={{ marginTop: 6 }}>Explore respiratory, sleep, HRV, and metabolic information. All values shown are demo data.</Body>

      <View style={{ marginTop: Spacing.five }}>
        {items.map((item) => (
          <Pressable key={item.key} onPress={() => router.push(item.route as any)} style={({ pressed }) => pressed && { opacity: 0.85 }}>
            <Card style={{ marginBottom: Spacing.three }}>
              <View style={styles.row}>
                <View style={[styles.iconBox, { backgroundColor: (t as any)[item.colorKey] + '1A' }]}>
                  <View style={[styles.iconDot, { backgroundColor: (t as any)[item.colorKey] }]} />
                </View>
                <View style={{ flex: 1, paddingRight: Spacing.two }}>
                  <View style={styles.rowBetween}>
                    <Heading>{item.title}</Heading>
                    <Mono style={{ color: t.textSecondary }}>›</Mono>
                  </View>
                  <Label muted style={{ marginTop: 4, lineHeight: 18 }}>{item.desc}</Label>
                  <View style={{ marginTop: Spacing.three }}>
                    <Chip label={item.badge} tone="default" />
                  </View>
                </View>
              </View>
            </Card>
          </Pressable>
        ))}
      </View>

      <Card style={{ marginTop: Spacing.two, backgroundColor: t.secondarySoft, borderColor: t.secondarySoft }}>
        <Body weight="600" style={{ color: t.secondary }}>About these insights</Body>
        <Label style={{ color: t.textSecondary, marginTop: 6, lineHeight: 18 }}>
          Respiratory insights come from the nasal pressure sensor (demo). HRV requires a compatible ECG/PPG device. Metabolic values come from lab inputs. No screen provides a diagnosis.
        </Label>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  iconBox: { width: 44, height: 44, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.three },
  iconDot: { width: 14, height: 14, borderRadius: 7 },
});

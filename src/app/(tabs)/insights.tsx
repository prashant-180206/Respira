import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/common/screen';
import { Card } from '@/components/common/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/common/typography';
import { Chip } from '@/components/common/primitives';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';

const items = [
  { key: 'respiratory', title: 'Breathing', desc: 'See how fast you breathe, how steady it is, and which side of your nose is doing more work.', badge: 'Nasal sensor', route: '/insights/respiratory', colorKey: 'chartLeft' as const },
  { key: 'sleep', title: 'Sleep breathing', desc: 'See how your breathing was during sleep and notice any short slowdowns.', badge: 'Overnight', route: '/insights/sleep', colorKey: 'chartEvent' as const },
];

export default function InsightsScreen() {
  const t = useTheme();
  return (
    <Screen>
      <Label muted>INSIGHTS</Label>
      <Title style={{ marginTop: 2 }}>Your breathing insights</Title>
      <Body muted style={{ marginTop: 6 }}>Simple information from your nasal sensor. All values shown here are demo data.</Body>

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

      <Card style={{ marginTop: Spacing.two, backgroundColor: t.primarySoft, borderColor: t.primarySoft }}>
        <Body weight="600" style={{ color: t.primaryDark }}>Only about your nasal sensor</Body>
        <Label style={{ color: t.textSecondary, marginTop: 6, lineHeight: 18 }}>
          This app focuses on breathing through your nose. It uses the Respira nasal sensor to show easy-to-understand breathing information. It does not give a medical diagnosis.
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

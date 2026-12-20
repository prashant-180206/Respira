import React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';
import { Body, Label } from './typography';

export function SectionHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) {
  return (
    <View style={styles.sectionRow}>
      <View style={{ flex: 1 }}>
        <Body weight="600" style={{ fontSize: 18 }}>{title}</Body>
        {subtitle ? <Label muted style={{ marginTop: 2 }}>{subtitle}</Label> : null}
      </View>
      {right}
    </View>
  );
}

export function Chip({ label, tone = 'default' }: { label: string; tone?: 'default'|'primary'|'success'|'warning'|'danger'|'info' }) {
  const t = useTheme();
  const map = {
    default: { bg: t.backgroundElement, fg: t.textSecondary },
    primary: { bg: t.primarySoft, fg: t.primaryDark },
    success: { bg: t.successSoft, fg: t.success },
    warning: { bg: t.warningSoft, fg: t.warning },
    danger: { bg: t.dangerSoft, fg: t.danger },
    info: { bg: t.secondarySoft, fg: t.secondary },
  } as const;
  const s = map[tone];
  return (
    <View style={[styles.chip, { backgroundColor: s.bg }]}>
      <Label style={{ color: s.fg, fontSize: 11 }} weight="600">{label}</Label>
    </View>
  );
}

export function StatusDot({ color, label }: { color: string; label: string }) {
  const t = useTheme();
  return (
    <View style={styles.dotRow}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Label muted style={{ color: t.textSecondary }}>{label}</Label>
    </View>
  );
}

export function Divider() {
  const t = useTheme();
  return <View style={{ height: 1, backgroundColor: t.border, marginVertical: Spacing.three }} />;
}

export function ProgressBar({ value, color, track }: { value: number; color: string; track?: string }) {
  const t = useTheme();
  const pct = Math.max(0, Math.min(100, value));
  return (
    <View style={[styles.track, { backgroundColor: track || t.backgroundElement }]}>
      <View style={[styles.fill, { width: `${pct}%`, backgroundColor: color }]} />
    </View>
  );
}

export function Row({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  sectionRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: Spacing.three },
  chip: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radius.pill, alignSelf: 'flex-start' },
  dotRow: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  track: { height: 8, borderRadius: 999, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 999 },
  row: { flexDirection: 'row', alignItems: 'center' },
});

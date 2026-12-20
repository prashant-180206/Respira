import React from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import { Badge, BadgeText } from '@/components/ui/badge';
import { Divider as GSDivider } from '@/components/ui/divider';
import { Progress, ProgressFilledTrack } from '@/components/ui/progress';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';
import { Body, Label } from './typography';

export function SectionHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) {
  return (
    <HStack className="items-start justify-between mb-3">
      <View style={{ flex: 1 }}>
        <Body weight="600" style={{ fontSize: 18 }}>{title}</Body>
        {subtitle ? <Label muted style={{ marginTop: 2 }}>{subtitle}</Label> : null}
      </View>
      {right}
    </HStack>
  );
}

export function Chip({ label, tone = 'default' }: { label: string; tone?: 'default'|'primary'|'success'|'warning'|'danger'|'info' }) {
  const t = useTheme();
  const map = {
    default: { bg: t.backgroundElement, fg: t.textSecondary, variant: 'secondary' as const },
    primary: { bg: t.primarySoft, fg: t.primaryDark, variant: 'default' as const },
    success: { bg: t.successSoft, fg: t.success, variant: 'secondary' as const },
    warning: { bg: t.warningSoft, fg: t.warning, variant: 'secondary' as const },
    danger: { bg: t.dangerSoft, fg: t.danger, variant: 'destructive' as const },
    info: { bg: t.secondarySoft, fg: t.secondary, variant: 'secondary' as const },
  } as const;
  const s = map[tone];
  return (
    <Badge variant={s.variant} className="rounded-full px-2.5 py-1" style={{ backgroundColor: s.bg }}>
      <BadgeText className="normal-case tracking-normal" style={{ color: s.fg, fontSize: 11, fontWeight: '600' }}>{label}</BadgeText>
    </Badge>
  );
}

export function StatusDot({ color, label }: { color: string; label: string }) {
  return (
    <HStack className="items-center">
      <View style={{ width: 8, height: 8, borderRadius: 4, marginRight: 6, backgroundColor: color }} />
      <Label muted>{label}</Label>
    </HStack>
  );
}

export function Divider() {
  return <GSDivider className="my-3 bg-border" />;
}

export function ProgressBar({ value, color, track }: { value: number; color: string; track?: string }) {
  const t = useTheme();
  const pct = Math.max(0, Math.min(100, value));
  return (
    <Progress value={pct} className="h-2 rounded-full" style={{ backgroundColor: track || t.backgroundElement }}>
      <ProgressFilledTrack className="rounded-full" style={{ backgroundColor: color }} />
    </Progress>
  );
}

export function Row({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <HStack className="items-center" style={style}>{children}</HStack>;
}

export { HStack, VStack };

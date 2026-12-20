import React from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Fonts } from '@/constants/theme';

type Props = TextProps & { muted?: boolean; color?: string; weight?: '400'|'500'|'600'|'700'; align?: 'left'|'center'|'right'; };

export function Title({ style, muted, color, weight = '600', align, ...p }: Props) {
  const t = useTheme();
  return <Text {...p} style={[styles.title, { color: color || (muted ? t.textSecondary : t.text), fontFamily: Fonts.sans, fontWeight: weight, textAlign: align }, style]} />;
}
export function Heading({ style, muted, color, weight = '600', align, ...p }: Props) {
  const t = useTheme();
  return <Text {...p} style={[styles.heading, { color: color || (muted ? t.textSecondary : t.text), fontFamily: Fonts.sans, fontWeight: weight, textAlign: align }, style]} />;
}
export function Body({ style, muted, color, weight = '400', align, ...p }: Props) {
  const t = useTheme();
  return <Text {...p} style={[styles.body, { color: color || (muted ? t.textSecondary : t.text), fontFamily: Fonts.sans, fontWeight: weight, textAlign: align }, style]} />;
}
export function Label({ style, muted, color, weight = '500', align, ...p }: Props) {
  const t = useTheme();
  return <Text {...p} style={[styles.label, { color: color || (muted ? t.textSecondary : t.text), fontFamily: Fonts.sans, fontWeight: weight, textAlign: align }, style]} />;
}
export function Mono({ style, muted, color, weight = '500', align, ...p }: Props) {
  const t = useTheme();
  return <Text {...p} style={[styles.mono, { color: color || (muted ? t.textSecondary : t.text), fontFamily: Fonts.mono as any, fontWeight: weight, textAlign: align }, style]} />;
}

const styles = StyleSheet.create({
  title: { fontSize: 28, lineHeight: 34, letterSpacing: -0.3 },
  heading: { fontSize: 18, lineHeight: 24 },
  body: { fontSize: 15, lineHeight: 22 },
  label: { fontSize: 12, lineHeight: 16, letterSpacing: 0.2 },
  mono: { fontSize: 13, lineHeight: 18, fontVariant: ['tabular-nums'] as any },
});

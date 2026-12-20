import React from 'react';
import { StyleSheet, View, type ViewProps, type ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Shadow, Spacing } from '@/constants/theme';

type Props = ViewProps & {
  padded?: boolean;
  tone?: 'surface' | 'soft' | 'transparent';
  style?: ViewStyle | ViewStyle[];
};

export function Card({ padded = true, tone = 'surface', style, ...props }: Props) {
  const t = useTheme();
  const bg = tone === 'soft' ? t.backgroundElement : tone === 'transparent' ? 'transparent' : t.surface;
  const border = tone === 'transparent' ? 'transparent' : t.border;
  return (
    <View
      {...props}
      style={[
        styles.card,
        { backgroundColor: bg, borderColor: border },
        tone === 'surface' && (Shadow.card as any),
        padded && styles.padded,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: Radius.xl, borderWidth: 1, overflow: 'hidden' },
  padded: { padding: Spacing.four },
});

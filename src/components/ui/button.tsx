import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'md' | 'sm';
  icon?: React.ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
  align?: 'center' | 'start';
};

export function Button({ label, onPress, variant = 'primary', size = 'md', icon, disabled, style, align='center' }: Props) {
  const t = useTheme();
  const bg =
    variant === 'primary' ? t.primary :
    variant === 'secondary' ? t.primarySoft :
    variant === 'danger' ? t.dangerSoft :
    'transparent';
  const border = variant === 'outline' ? t.border : variant === 'secondary' ? t.primarySoft : variant === 'danger' ? t.dangerSoft : 'transparent';
  const color =
    variant === 'primary' ? t.white :
    variant === 'secondary' ? t.primaryDark :
    variant === 'danger' ? t.danger :
    variant === 'outline' ? t.text :
    t.primary;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: bg, borderColor: border, opacity: disabled ? 0.5 : pressed ? 0.85 : 1, justifyContent: align === 'center' ? 'center' : 'flex-start' },
        size === 'sm' ? styles.sm : styles.md,
        style,
      ]}
    >
      {icon ? <View style={{ marginRight: 8 }}>{icon}</View> : null}
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', borderRadius: Radius.md, borderWidth: 1 },
  md: { paddingHorizontal: Spacing.five, paddingVertical: 14, minHeight: 48 },
  sm: { paddingHorizontal: Spacing.three, paddingVertical: 8, minHeight: 36 },
  label: { fontSize: 15, fontWeight: '600' },
});

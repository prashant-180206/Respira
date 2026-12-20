import React from 'react';
import { ViewStyle } from 'react-native';
import { Button as GSButton, ButtonText, ButtonSpinner } from '@/components/ui/button';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'md' | 'sm';
  icon?: React.ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
  loading?: boolean;
};

const variantMap = {
  primary: 'default',
  secondary: 'secondary',
  outline: 'outline',
  ghost: 'ghost',
  danger: 'destructive',
} as const;

const sizeMap = { md: 'default', sm: 'sm' } as const;

export function Button({ label, onPress, variant = 'primary', size = 'md', icon, disabled, style, loading }: Props) {
  return (
    <GSButton
      variant={variantMap[variant] as any}
      size={sizeMap[size] as any}
      onPress={onPress}
      isDisabled={disabled || loading}
      style={style}
    >
      {loading ? <ButtonSpinner /> : icon}
      <ButtonText>{label}</ButtonText>
    </GSButton>
  );
}

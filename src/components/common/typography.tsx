import React from 'react';
import { TextProps } from 'react-native';
import { Heading as GSHeading } from '@/components/ui/heading';
import { Text as GSText } from '@/components/ui/text';

type Props = TextProps & { muted?: boolean; color?: string; weight?: '400'|'500'|'600'|'700'; align?: 'left'|'center'|'right'; className?: string; };

export function Title({ muted, color, weight = '600', align, className, style, ...p }: Props) {
  return <GSHeading {...p} size="2xl" bold={weight === '700' || weight === '600'} className={`${muted ? 'text-muted-foreground' : 'text-foreground'} ${className || ''}`} style={[{ color, textAlign: align, fontWeight: weight } as any, style]} />;
}
export function Heading({ muted, color, weight = '600', align, className, style, ...p }: Props) {
  return <GSHeading {...p} size="lg" bold={weight === '700' || weight === '600'} className={`${muted ? 'text-muted-foreground' : 'text-foreground'} ${className || ''}`} style={[{ color, textAlign: align, fontWeight: weight } as any, style]} />;
}
export function Body({ muted, color, weight = '400', align, className, style, ...p }: Props) {
  return <GSText {...p} size="md" className={`${muted ? 'text-muted-foreground' : 'text-foreground'} ${className || ''}`} style={[{ color, textAlign: align, fontWeight: weight }, style]} />;
}
export function Label({ muted, color, weight = '500', align, className, style, ...p }: Props) {
  return <GSText {...p} size="xs" className={`${muted ? 'text-muted-foreground' : 'text-foreground'} ${className || ''}`} style={[{ color, textAlign: align, fontWeight: weight }, style]} />;
}
export function Mono({ muted, color, weight = '500', align, className, style, ...p }: Props) {
  return <GSText {...p} size="sm" className={`${muted ? 'text-muted-foreground' : 'text-foreground'} ${className || ''}`} style={[{ color, textAlign: align, fontWeight: weight, fontVariant: ['tabular-nums'] as any }, style]} />;
}

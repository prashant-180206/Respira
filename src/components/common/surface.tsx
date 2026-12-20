import React from 'react';
import { ViewProps } from 'react-native';
import { Card as GSCard } from '@/components/ui/card';

type Props = ViewProps & {
  padded?: boolean;
  tone?: 'surface' | 'soft' | 'transparent';
  className?: string;
};

export function Card({ padded = true, tone = 'surface', className, style, ...props }: Props) {
  const toneClass =
    tone === 'soft' ? 'bg-muted border-border/60' :
    tone === 'transparent' ? 'bg-transparent border-transparent shadow-transparent' :
    'bg-card border-border';
  return (
    <GSCard
      {...props}
      size="default"
      className={`rounded-2xl border ${toneClass} ${padded ? 'p-4' : 'p-0'} ${className || ''}`}
      style={style}
    />
  );
}

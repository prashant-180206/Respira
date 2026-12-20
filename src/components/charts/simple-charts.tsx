import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';
import { Label, Mono } from '@/components/ui/typography';

export function BarChart({ data, color, height = 160, suffix }: { data: { label: string; value: number }[]; color: string; height?: number; suffix?: string }) {
  const t = useTheme();
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <View>
      <View style={[styles.row, { height }]}>
        {data.map((d) => {
          const h = (d.value / max) * (height - 30);
          return (
            <View key={d.label} style={styles.col}>
              <View style={styles.track}>
                <View style={[styles.bar, { height: Math.max(4, h), backgroundColor: color }]} />
              </View>
              <Label muted style={{ marginTop: 6, fontSize: 10 }}>{d.label}</Label>
            </View>
          );
        })}
      </View>
      <View style={styles.legendRow}>
        <Mono style={{ fontSize: 11, color: t.textSecondary }}>Max: {max}{suffix || ''}</Mono>
      </View>
    </View>
  );
}

export function DualLineBars({ data, leftColor, rightColor, height = 140 }: { data: { label: string; left: number; right: number }[]; leftColor: string; rightColor: string; height?: number }) {
  const t = useTheme();
  const max = Math.max(...data.flatMap(d => [d.left, d.right]), 1);
  return (
    <View>
      <View style={[styles.row, { height }]}>
        {data.map((d) => (
          <View key={d.label} style={styles.col}>
            <View style={[styles.dualTrack]}>
              <View style={[styles.dualBar, { height: Math.max(4, (d.left / max) * (height - 28)), backgroundColor: leftColor }]} />
              <View style={[styles.dualBar, { height: Math.max(4, (d.right / max) * (height - 28)), backgroundColor: rightColor }]} />
            </View>
            <Label muted style={{ marginTop: 6, fontSize: 10 }}>{d.label}</Label>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: Spacing.four, marginTop: Spacing.two }}>
        <LegendDot color={leftColor} label="Left nostril" />
        <LegendDot color={rightColor} label="Right nostril" />
      </View>
    </View>
  );
}

export function Timeline({ events }: { events: { time: string; label: string; tone?: 'warning'|'info' }[] }) {
  const t = useTheme();
  return (
    <View style={{ paddingVertical: 4 }}>
      {events.map((e, i) => (
        <View key={i} style={styles.timelineRow}>
          <View style={styles.timelineLeft}>
            <Mono style={{ fontSize: 11, color: t.textSecondary, width: 64 }}>{e.time}</Mono>
            <View style={styles.timelineRail}>
              <View style={[styles.timelineDot, { backgroundColor: e.tone === 'warning' ? t.warning : t.primary }]} />
              {i < events.length - 1 ? <View style={[styles.timelineLine, { backgroundColor: t.border }]} /> : null}
            </View>
          </View>
          <Label style={{ flex: 1, paddingBottom: 14, color: t.text }}>{e.label}</Label>
        </View>
      ))}
    </View>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  const t = useTheme();
  return <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color, marginRight: 6 }} /><Label muted>{label}</Label></View>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  col: { alignItems: 'center', flex: 1 },
  track: { width: 18, flex: 1, justifyContent: 'flex-end', backgroundColor: '#EEF2F7', borderRadius: 999, overflow: 'hidden' },
  bar: { width: '100%', borderRadius: 999 },
  dualTrack: { flex: 1, flexDirection: 'row', alignItems: 'flex-end', gap: 3 },
  dualBar: { width: 10, borderRadius: 999 },
  legendRow: { marginTop: Spacing.two },
  timelineRow: { flexDirection: 'row', alignItems: 'flex-start' },
  timelineLeft: { flexDirection: 'row', alignItems: 'flex-start', width: 96 },
  timelineRail: { width: 20, alignItems: 'center' },
  timelineDot: { width: 10, height: 10, borderRadius: 5, marginTop: 3 },
  timelineLine: { width: 2, flex: 1, minHeight: 24, marginTop: 2 },
});

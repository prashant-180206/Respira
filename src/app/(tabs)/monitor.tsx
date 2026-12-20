import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/ui/typography';
import { Chip, SectionHeader, ProgressBar, StatusDot } from '@/components/ui/primitives';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';
import { waveformSeed } from '@/mocks/sessions';
import type { ConnectionState, RecordingState } from '@/types';

export default function MonitorScreen() {
  const t = useTheme();
  const [conn, setConn] = useState<ConnectionState>('connected');
  const [rec, setRec] = useState<RecordingState>('idle');
  const [seconds, setSeconds] = useState(0);
  const [tick, setTick] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (rec === 'recording') {
      timer.current = setInterval(() => { setSeconds((s) => s + 1); setTick((x) => x + 1); }, 1000);
    } else if (timer.current) { clearInterval(timer.current); timer.current = null; }
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [rec]);

  const waveform = useMemo(() => {
    const shift = tick % waveformSeed.length;
    return [...waveformSeed.slice(shift), ...waveformSeed.slice(0, shift)];
  }, [tick]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  const statusColor = conn === 'connected' ? t.success : conn === 'connecting' || conn === 'searching' ? t.warning : conn === 'lost' ? t.danger : t.textSecondary;
  const statusLabel = ({ disconnected: 'Disconnected', searching: 'Searching', connecting: 'Connecting', connected: 'Connected', lost: 'Connection lost' } as const)[conn];

  const simulateConnect = () => {
    if (conn === 'connected') { setConn('disconnected'); setRec('idle'); return; }
    setConn('searching');
    setTimeout(() => setConn('connecting'), 900);
    setTimeout(() => setConn('connected'), 1900);
  };
  const start = () => { if (conn !== 'connected') return; setSeconds(0); setRec('recording'); };
  const stop = () => Alert.alert('Stop recording?', 'This will end the current simulated session.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Stop', style: 'destructive', onPress: () => setRec('completed') },
  ]);

  const leftNow = waveform[waveform.length - 1]?.left ?? 0;
  const rightNow = waveform[waveform.length - 1]?.right ?? 0;

  return (
    <Screen>
      <View style={styles.headerRow}>
        <View>
          <Label muted>LIVE MONITOR</Label>
          <Title style={{ marginTop: 2 }}>Bilateral breathing</Title>
        </View>
        <Chip label={rec === 'recording' ? 'Recording' : rec === 'paused' ? 'Paused' : rec === 'completed' ? 'Completed' : 'Idle'} tone={rec === 'recording' ? 'success' : rec === 'paused' ? 'warning' : 'default'} />
      </View>
      <Label muted style={{ marginTop: 6 }}>Demo simulation · not real sensor data</Label>

      <Card style={{ marginTop: Spacing.four }}>
        <View style={styles.rowBetween}>
          <View>
            <Heading>Respira Nasal Sensor</Heading>
            <Label muted style={{ marginTop: 4 }}>Independent left/right pressure channels</Label>
          </View>
          <StatusDot color={statusColor} label={statusLabel} />
        </View>
        <View style={styles.rowBetween}>
          <Label muted style={{ marginTop: Spacing.three }}>Signal quality</Label>
          <Label muted style={{ marginTop: Spacing.three }}>{conn === 'connected' ? 'Good' : '—'}</Label>
        </View>
        <View style={{ marginTop: 6 }}><ProgressBar value={conn === 'connected' ? 86 : conn === 'connecting' ? 40 : 0} color={conn === 'connected' ? t.success : t.warning} /></View>
        <View style={{ flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.four }}>
          <Button label={conn === 'connected' ? 'Disconnect (sim)' : conn === 'searching' || conn === 'connecting' ? 'Connecting…' : 'Connect (sim)'} onPress={simulateConnect} variant="secondary" size="sm" disabled={conn === 'searching' || conn === 'connecting'} />
          <Button label="Simulate lost" onPress={() => { setConn('lost'); setRec('idle'); }} variant="outline" size="sm" />
        </View>
      </Card>

      <View style={[styles.statsRow, { marginTop: Spacing.four }]}>
        <MiniStat label="Duration" value={`${mm}:${ss}`} />
        <MiniStat label="Breath rate" value={rec === 'idle' ? '—' : '14'} unit="bpm" />
        <MiniStat label="Quality" value={conn === 'connected' ? 'Good' : '—'} />
      </View>

      <Card style={{ marginTop: Spacing.four }}>
        <View style={styles.rowBetween}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={[styles.legendDot,{backgroundColor:t.chartLeft}]} /><Body weight="600">Left nostril</Body></View>
          <Mono style={{ color: t.chartLeft }}>{leftNow.toFixed(1)}</Mono>
        </View>
        <Waveform data={waveform.map(p => p.left)} color={t.chartLeft} bg={t.backgroundElement} />
        <Label muted>Relative pressure signal (demo)</Label>
      </Card>

      <Card style={{ marginTop: Spacing.three }}>
        <View style={styles.rowBetween}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={[styles.legendDot,{backgroundColor:t.chartRight}]} /><Body weight="600">Right nostril</Body></View>
          <Mono style={{ color: t.chartRight }}>{rightNow.toFixed(1)}</Mono>
        </View>
        <Waveform data={waveform.map(p => p.right)} color={t.chartRight} bg={t.backgroundElement} />
        <Label muted>Relative pressure signal (demo)</Label>
      </Card>

      <Card style={{ marginTop: Spacing.three }}>
        <SectionHeader title="Breathing indicators" subtitle="Derived from simulated signal" />
        <View style={styles.rowBetween}><Label muted>Inhalation</Label><Mono>1.8 s</Mono></View>
        <View style={{ height: Spacing.two }} />
        <View style={styles.rowBetween}><Label muted>Exhalation</Label><Mono>2.4 s</Mono></View>
        <View style={{ height: Spacing.two }} />
        <View style={styles.rowBetween}><Label muted>Left / right balance</Label><Mono style={{ color: t.chartLeft }}>58%</Mono><Mono muted> / </Mono><Mono style={{ color: t.chartRight }}>42%</Mono></View>
      </Card>

      <View style={{ marginTop: Spacing.five, gap: Spacing.three }}>
        {rec === 'idle' || rec === 'completed' ? (
          <Button label={conn === 'connected' ? 'Start recording' : 'Connect sensor to start'} onPress={start} disabled={conn !== 'connected'} />
        ) : null}
        {rec === 'recording' ? (
          <View style={{ flexDirection: 'row', gap: Spacing.three }}>
            <View style={{ flex: 1 }}><Button label="Pause" onPress={() => setRec('paused')} variant="secondary" /></View>
            <View style={{ flex: 1 }}><Button label="Stop" onPress={stop} variant="danger" /></View>
          </View>
        ) : null}
        {rec === 'paused' ? (
          <View style={{ flexDirection: 'row', gap: Spacing.three }}>
            <View style={{ flex: 1 }}><Button label="Resume" onPress={() => setRec('recording')} /></View>
            <View style={{ flex: 1 }}><Button label="Stop" onPress={stop} variant="danger" /></View>
          </View>
        ) : null}
      </View>

      {rec === 'completed' ? (
        <Card style={{ marginTop: Spacing.four, borderColor: t.primarySoft, backgroundColor: t.primarySoft }}>
          <Heading style={{ color: t.primaryDark }}>Session complete (demo)</Heading>
          <Label style={{ color: t.textSecondary, marginTop: 4 }}>Duration {mm}:{ss} · Avg 14 bpm · Balance 58/42 · Quality Good</Label>
          <View style={{ flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.three }}>
            <Button label="Save session" onPress={() => { Alert.alert('Saved (demo)', 'Session stored in demo state for this milestone.'); setRec('idle'); setSeconds(0); }} size="sm" />
            <Button label="Discard" onPress={() => { setRec('idle'); setSeconds(0); }} variant="outline" size="sm" />
          </View>
        </Card>
      ) : null}

      <View style={{ height: Spacing.six }} />
    </Screen>
  );
}

function MiniStat({ label, value, unit }: { label: string; value: string; unit?: string }) {
  const t = useTheme();
  return (
    <View style={[styles.miniStat, { backgroundColor: t.surface, borderColor: t.border }]}>
      <Label muted>{label}</Label>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 4 }}>
        <Mono style={{ fontSize: 20, color: t.text }}>{value}</Mono>
        {unit ? <Label muted style={{ marginLeft: 4, marginBottom: 2 }}>{unit}</Label> : null}
      </View>
    </View>
  );
}

function Waveform({ data, color, bg }: { data: number[]; color: string; bg: string }) {
  const max = 100;
  return (
    <View style={[styles.wave, { backgroundColor: bg }]}>
      {data.map((v, i) => {
        const h = Math.max(4, (v / max) * 90);
        return <View key={i} style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
          <View style={{ width: 3, height: h, borderRadius: 2, backgroundColor: color, opacity: 0.35 + (i / data.length) * 0.65 }} />
        </View>;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statsRow: { flexDirection: 'row', gap: Spacing.three },
  miniStat: { flex: 1, padding: Spacing.three, borderRadius: Radius.lg, borderWidth: 1 },
  legendDot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  wave: { height: 120, borderRadius: Radius.md, marginVertical: Spacing.three, flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 6, paddingVertical: 8, gap: 2, overflow: 'hidden' },
});

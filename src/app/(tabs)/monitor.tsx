import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/common/screen';
import { Card } from '@/components/common/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/common/typography';
import { Chip, SectionHeader, ProgressBar, StatusDot } from '@/components/common/primitives';
import { Button } from '@/components/common/button';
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
  const statusLabel = ({ disconnected: 'Not connected', searching: 'Looking for sensor', connecting: 'Connecting', connected: 'Connected', lost: 'Connection lost' } as const)[conn];

  const simulateConnect = () => {
    if (conn === 'connected') { setConn('disconnected'); setRec('idle'); return; }
    setConn('searching');
    setTimeout(() => setConn('connecting'), 900);
    setTimeout(() => setConn('connected'), 1900);
  };
  const start = () => { if (conn !== 'connected') return; setSeconds(0); setRec('recording'); };
  const stop = () => Alert.alert('Stop this check?', 'This will end the current breathing check.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Stop', style: 'destructive', onPress: () => setRec('completed') },
  ]);

  const leftNow = waveform[waveform.length - 1]?.left ?? 0;
  const rightNow = waveform[waveform.length - 1]?.right ?? 0;
  const breathingNow = rec === 'idle' ? '—' : '14';
  const quality = conn === 'connected' ? 'Good' : '—';

  return (
    <Screen>
      <View style={styles.headerRow}>
        <View>
          <Label muted>LIVE CHECK</Label>
          <Title style={{ marginTop: 2 }}>Nasal breathing</Title>
        </View>
        <Chip label={rec === 'recording' ? 'Recording' : rec === 'paused' ? 'Paused' : rec === 'completed' ? 'Finished' : 'Ready'} tone={rec === 'recording' ? 'success' : rec === 'paused' ? 'warning' : 'default'} />
      </View>
      <Body muted style={{ marginTop: 6 }}>See how you are breathing through your left and right nose in real time. (Demo)</Body>

      <Card style={{ marginTop: Spacing.four }}>
        <View style={styles.rowBetween}>
          <View>
            <Heading>Respira Nasal Sensor</Heading>
            <Label muted style={{ marginTop: 4 }}>Measures left and right nose breathing</Label>
          </View>
          <StatusDot color={statusColor} label={statusLabel} />
        </View>
        <View style={styles.rowBetween}>
          <Label muted style={{ marginTop: Spacing.three }}>Signal quality</Label>
          <Label muted style={{ marginTop: Spacing.three }}>{quality}</Label>
        </View>
        <View style={{ marginTop: 6 }}><ProgressBar value={conn === 'connected' ? 86 : conn === 'connecting' ? 40 : 0} color={conn === 'connected' ? t.success : t.warning} /></View>
        <View style={{ flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.four }}>
          <Button label={conn === 'connected' ? 'Disconnect (demo)' : conn === 'searching' || conn === 'connecting' ? 'Connecting…' : 'Connect sensor (demo)'} onPress={simulateConnect} variant="secondary" size="sm" disabled={conn === 'searching' || conn === 'connecting'} />
          <Button label="Simulate issue" onPress={() => { setConn('lost'); setRec('idle'); }} variant="outline" size="sm" />
        </View>
      </Card>

      <View style={[styles.statsRow, { marginTop: Spacing.four }]}>
        <MiniStat label="Time" value={`${mm}:${ss}`} />
        <MiniStat label="Breaths/min" value={breathingNow} />
        <MiniStat label="Signal" value={quality} />
      </View>

      <Card style={{ marginTop: Spacing.four }}>
        <View style={styles.rowBetween}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={[styles.legendDot,{backgroundColor:t.chartLeft}]} /><Body weight="600">Left side</Body></View>
          <Mono style={{ color: t.chartLeft }}>{leftNow.toFixed(0)}</Mono>
        </View>
        <Waveform data={waveform.map(p => p.left)} color={t.chartLeft} bg={t.backgroundElement} />
        <Label muted>Breathing signal from left nose (demo)</Label>
      </Card>

      <Card style={{ marginTop: Spacing.three }}>
        <View style={styles.rowBetween}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={[styles.legendDot,{backgroundColor:t.chartRight}]} /><Body weight="600">Right side</Body></View>
          <Mono style={{ color: t.chartRight }}>{rightNow.toFixed(0)}</Mono>
        </View>
        <Waveform data={waveform.map(p => p.right)} color={t.chartRight} bg={t.backgroundElement} />
        <Label muted>Breathing signal from right nose (demo)</Label>
      </Card>

      <Card style={{ marginTop: Spacing.three }}>
        <SectionHeader title="What this means" subtitle="Simple breathing guide" />
        <View style={styles.rowBetween}><Label muted>Breathing in</Label><Mono>about 1.8 sec</Mono></View>
        <View style={{ height: Spacing.two }} />
        <View style={styles.rowBetween}><Label muted>Breathing out</Label><Mono>about 2.4 sec</Mono></View>
        <View style={{ height: Spacing.two }} />
        <View style={styles.rowBetween}><Label muted>More air from</Label><Label weight="600" style={{ color: t.primary }}>Left side (58%)</Label></View>
        <Label muted style={{ marginTop: Spacing.three, lineHeight: 18 }}>It's normal for one side of the nose to be a bit more open than the other.</Label>
      </Card>

      <View style={{ marginTop: Spacing.five, gap: Spacing.three }}>
        {rec === 'idle' || rec === 'completed' ? (
          <Button label={conn === 'connected' ? 'Start breathing check' : 'Connect sensor to start'} onPress={start} disabled={conn !== 'connected'} />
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
          <Heading style={{ color: t.primaryDark }}>Check finished (demo)</Heading>
          <Label style={{ color: t.textSecondary, marginTop: 4, lineHeight: 18 }}>Time {mm}:{ss} · 14 breaths/min · Left 58% / Right 42% · Signal Good</Label>
          <View style={{ flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.three }}>
            <Button label="Save" onPress={() => { Alert.alert('Saved (demo)', 'This breathing check was saved for demo.'); setRec('idle'); setSeconds(0); }} size="sm" />
            <Button label="Discard" onPress={() => { setRec('idle'); setSeconds(0); }} variant="outline" size="sm" />
          </View>
        </Card>
      ) : null}

      <View style={{ height: Spacing.six }} />
    </Screen>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  const t = useTheme();
  return (
    <View style={[styles.miniStat, { backgroundColor: t.surface, borderColor: t.border }]}>
      <Label muted>{label}</Label>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 4 }}>
        <Mono style={{ fontSize: 20, color: t.text }}>{value}</Mono>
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

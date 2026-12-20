import React, { useMemo, useState } from 'react';
import { Alert, StyleSheet, TextInput, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/ui/typography';
import { Chip, SectionHeader, Divider } from '@/components/ui/primitives';
import { MetricCard } from '@/components/cards/metric-card';
import { BarChart } from '@/components/charts/simple-charts';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';
import { Radius, Spacing } from '@/constants/theme';

type Entry = { id: string; date: string; glucose: number; glucoseUnit: 'mg/dL' | 'mmol/L'; insulin: number; hba1c?: number };

const initial: Entry[] = [
  { id: 'l1', date: '2026-10-15', glucose: 98, glucoseUnit: 'mg/dL', insulin: 10.2, hba1c: 5.5 },
  { id: 'l2', date: '2026-11-14', glucose: 96, glucoseUnit: 'mg/dL', insulin: 9.4, hba1c: 5.4 },
  { id: 'l3', date: '2026-12-12', glucose: 95, glucoseUnit: 'mg/dL', insulin: 9.0, hba1c: 5.4 },
];

function calcHoma(glucose: number, insulin: number, unit: 'mg/dL'|'mmol/L') {
  return unit === 'mg/dL' ? (glucose * insulin) / 405 : (glucose * insulin) / 22.5;
}

export default function MetabolicScreen() {
  const t = useTheme();
  const [entries, setEntries] = useState<Entry[]>(initial);
  const [glucose, setGlucose] = useState('');
  const [insulin, setInsulin] = useState('');
  const [hba1c, setHba1c] = useState('');
  const [unit, setUnit] = useState<'mg/dL' | 'mmol/L'>('mg/dL');
  const [date, setDate] = useState('2026-12-20');

  const latest = entries[entries.length - 1];
  const homa = calcHoma(latest.glucose, latest.insulin, latest.glucoseUnit);
  const trend = entries.map(e => ({ label: e.date.slice(5), value: Number(calcHoma(e.glucose, e.insulin, e.glucoseUnit).toFixed(2)) }));

  const canSave = Number(glucose) > 0 && Number(insulin) > 0 && date.length >= 8;

  const addEntry = () => {
    if (!canSave) { Alert.alert('Missing values', 'Enter glucose, insulin, and date.'); return; }
    const entry: Entry = { id: `l${Date.now()}`, date, glucose: Number(glucose), glucoseUnit: unit, insulin: Number(insulin), hba1c: hba1c ? Number(hba1c) : undefined };
    setEntries([...entries, entry]);
    setGlucose(''); setInsulin(''); setHba1c('');
    Alert.alert('Saved (demo)', `HOMA-IR: ${calcHoma(entry.glucose, entry.insulin, entry.glucoseUnit).toFixed(2)} (calculated from lab inputs).`);
  };

  return (
    <Screen>
      <Label muted>METABOLIC HEALTH</Label>
      <Title style={{ marginTop: 2 }}>Lab-based profile</Title>
      <Body muted style={{ marginTop: 6 }}>Values come from lab inputs. Nasal pressure cannot detect insulin resistance.</Body>

      <View style={styles.grid}>
        <MetricCard label="Fasting glucose" value={latest.glucose} unit={latest.glucoseUnit} note={`Lab: ${latest.date}`} />
        <MetricCard label="Fasting insulin" value={latest.insulin} unit="µIU/mL" note="Lab value" />
      </View>
      <View style={[styles.grid, { marginTop: Spacing.three }]}>
        <MetricCard label="HOMA-IR" value={homa.toFixed(2)} note="Calculated" accent={t.chartMetabolic} />
        <MetricCard label="HbA1c" value={latest.hba1c ?? '—'} unit={latest.hba1c ? '%' : undefined} note="If available" />
      </View>

      <Card style={{ marginTop: Spacing.five }}>
        <SectionHeader title="HOMA-IR calculation" subtitle="Transparent formula" />
        <Body muted style={{ lineHeight: 22 }}>
          {latest.glucoseUnit === 'mg/dL'
            ? 'HOMA-IR = (Fasting glucose [mg/dL] × Fasting insulin [µIU/mL]) / 405'
            : 'HOMA-IR = (Fasting glucose [mmol/L] × Fasting insulin [µIU/mL]) / 22.5'}
        </Body>
        <View style={[styles.calcBox, { backgroundColor: t.backgroundElement }]}>
          <Mono style={{ color: t.text }}>({latest.glucose} × {latest.insulin}) / {latest.glucoseUnit === 'mg/dL' ? 405 : 22.5} = {homa.toFixed(2)}</Mono>
        </View>
        <Label muted style={{ marginTop: Spacing.two }}>Calculated from lab values. For clinician interpretation.</Label>
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="HOMA-IR trend" subtitle="From saved lab entries (demo)" />
        <BarChart data={trend} color={t.chartMetabolic} />
      </Card>

      <Card style={{ marginTop: Spacing.four }}>
        <SectionHeader title="Add laboratory result" subtitle="Stored locally for demo" />
        <Label muted>Glucose unit</Label>
        <View style={{ flexDirection: 'row', gap: Spacing.two, marginTop: 6, marginBottom: Spacing.three }}>
          {(['mg/dL','mmol/L'] as const).map(u => (
            <Button key={u} label={u} size="sm" variant={unit===u?'primary':'outline'} onPress={() => setUnit(u)} />
          ))}
        </View>
        <Field label={`Fasting glucose (${unit})`} value={glucose} onChange={setGlucose} placeholder={unit==='mg/dL'?'e.g. 95':'e.g. 5.3'} keyboard="decimal-pad" />
        <Field label="Fasting insulin (µIU/mL)" value={insulin} onChange={setInsulin} placeholder="e.g. 9.0" keyboard="decimal-pad" />
        <Field label="HbA1c % (optional)" value={hba1c} onChange={setHba1c} placeholder="e.g. 5.4" keyboard="decimal-pad" />
        <Field label="Test date (YYYY-MM-DD)" value={date} onChange={setDate} placeholder="2026-12-20" />
        <View style={{ marginTop: Spacing.three }}>
          <Button label="Calculate & save (demo)" onPress={addEntry} />
        </View>
      </Card>

      <Card style={{ marginTop: Spacing.four, marginBottom: Spacing.four }}>
        <SectionHeader title="Lab history" />
        {[...entries].reverse().map((e, i) => {
          const h = calcHoma(e.glucose, e.insulin, e.glucoseUnit);
          return (
            <View key={e.id}>
              {i > 0 ? <Divider /> : null}
              <View style={styles.rowBetween}>
                <View>
                  <Body weight="600">{e.date}</Body>
                  <Label muted style={{ marginTop: 2 }}>Glucose {e.glucose} {e.glucoseUnit} · Insulin {e.insulin} µIU/mL</Label>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Mono style={{ color: t.chartMetabolic }}>{h.toFixed(2)}</Mono>
                  <Label muted>HOMA-IR</Label>
                </View>
              </View>
            </View>
          );
        })}
      </Card>
    </Screen>
  );
}

function Field({ label, value, onChange, placeholder, keyboard }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; keyboard?: any }) {
  const t = useTheme();
  return (
    <View style={{ marginBottom: Spacing.three }}>
      <Label muted style={{ marginBottom: 6 }}>{label}</Label>
      <TextInput value={value} onChangeText={onChange} placeholder={placeholder} placeholderTextColor={t.textSecondary}
        keyboardType={keyboard || 'default'}
        style={{ borderWidth: 1, borderColor: t.border, backgroundColor: t.surface, borderRadius: Radius.md, paddingHorizontal: 12, paddingVertical: 12, color: t.text, fontSize: 15 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', gap: Spacing.three, marginTop: Spacing.four },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  calcBox: { marginTop: Spacing.three, padding: Spacing.three, borderRadius: Radius.md },
});

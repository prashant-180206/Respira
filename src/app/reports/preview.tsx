import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/ui/typography';
import { Chip, SectionHeader, Divider } from '@/components/ui/primitives';
import { useTheme } from '@/hooks/use-theme';
import { Brand, Radius, Spacing } from '@/constants/theme';

export default function ReportPreviewScreen() {
  const t = useTheme();
  return (
    <Screen>
      <Label muted>PDF PREVIEW</Label>
      <Title style={{ marginTop: 2 }}>Report layout</Title>
      <Body muted style={{ marginTop: 6 }}>Preview of an export-ready report. Generation uses local mock data in this milestone.</Body>

      <Card style={{ marginTop: Spacing.four, padding: 0 }}>
        <View style={[styles.reportHeader, { backgroundColor: t.primarySoft, borderBottomColor: t.border }]}>
          <View>
            <Label style={{ color: t.primaryDark }} weight="700">{Brand.name.toUpperCase()}</Label>
            <Heading style={{ marginTop: 4 }}>Respiratory Health Report</Heading>
            <Label muted style={{ marginTop: 4 }}>Weekly summary · Dec 14 – Dec 20, 2026</Label>
          </View>
          <Chip label="DEMO" tone="warning" />
        </View>

        <View style={{ padding: Spacing.four }}>
          <SectionHeader title="Patient / profile" />
          <Row label="Name" value="Aarav Sharma" />
          <Row label="Report date" value="2026-12-20" />
          <Row label="Data source" value="Simulated nasal pressure sensor" />
          <Divider />

          <SectionHeader title="Key metrics" />
          <View style={styles.metricGrid}>
            <Mini label="Avg breathing rate" value="14.3 bpm" />
            <Mini label="Regularity" value="89%" />
            <Mini label="L/R balance" value="56% / 44%" />
            <Mini label="Flagged events" value="10 (demo)" />
          </View>
          <Divider />

          <SectionHeader title="Respiratory summary" />
          <Body muted style={{ lineHeight: 22 }}>
            Breathing rate remained within a stable resting range across the week. Left/right nasal signal showed natural variation. Possible airflow reduction events were flagged during overnight recordings; these are not diagnoses.
          </Body>
          <Divider />

          <SectionHeader title="HRV & metabolic" />
          <Row label="HRV" value="Not available (no ECG/PPG connected)" />
          <Row label="Latest HOMA-IR" value="2.1 (from lab inputs)" />
          <Row label="Fasting glucose" value="95 mg/dL (2026-12-12)" />
          <Divider />

          <SectionHeader title="Disclaimer" />
          <Label muted style={{ lineHeight: 18 }}>
            This report contains demonstration data for the Respira UI milestone. It is not a medical diagnosis. HRV requires compatible ECG/PPG data. Metabolic values are calculated from user-entered lab results.
          </Label>
        </View>
      </Card>

      <View style={{ marginTop: Spacing.four, marginBottom: Spacing.four }}>
        <Card style={{ backgroundColor: t.backgroundElement }}>
          <Body weight="600">Export</Body>
          <Label muted style={{ marginTop: 4 }}>PDF generation/download can be connected in a later phase. This screen validates the report layout and content.</Label>
        </Card>
      </View>
    </Screen>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  const t = useTheme();
  return (
    <View style={styles.row}>
      <Label muted style={{ width: 110 }}>{label}</Label>
      <Label style={{ flex: 1, color: t.text }}>{value}</Label>
    </View>
  );
}
function Mini({ label, value }: { label: string; value: string }) {
  const t = useTheme();
  return (
    <View style={[styles.mini, { backgroundColor: t.backgroundElement, borderColor: t.border }]}>
      <Label muted>{label}</Label>
      <Mono style={{ marginTop: 4 }}>{value}</Mono>
    </View>
  );
}

const styles = StyleSheet.create({
  reportHeader: { padding: Spacing.four, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  row: { flexDirection: 'row', paddingVertical: 4 },
  metricGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  mini: { width: '48%', padding: Spacing.three, borderRadius: Radius.md, borderWidth: 1 },
});

import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/surface';
import { Title, Heading, Body, Label, Mono } from '@/components/ui/typography';
import { Chip, SectionHeader, Divider } from '@/components/ui/primitives';
import { useTheme } from '@/hooks/use-theme';
import { Brand, Radius, Spacing } from '@/constants/theme';

export default function ProfileScreen() {
  const t = useTheme();
  const [notif, setNotif] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [dark, setDark] = useState(false);

  return (
    <Screen>
      <Label muted>PROFILE</Label>
      <Title style={{ marginTop: 2 }}>Settings</Title>
      <Body muted style={{ marginTop: 6 }}>Manage your profile, devices, and preferences.</Body>

      <Card style={{ marginTop: Spacing.five }}>
        <View style={styles.row}>
          <View style={[styles.avatar, { backgroundColor: t.primarySoft, borderColor: t.primary }]}>
            <Heading style={{ color: t.primaryDark }}>A</Heading>
          </View>
          <View style={{ flex: 1 }}>
            <Heading>Aarav Sharma</Heading>
            <Label muted style={{ marginTop: 2 }}>aarav.sharma@example.com</Label>
            <View style={{ marginTop: Spacing.two, flexDirection: 'row', gap: 8 }}>
              <Chip label="Demo profile" tone="default" />
              <Chip label="Light theme" tone="primary" />
            </View>
          </View>
        </View>
      </Card>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Personal information" />
        <Card>
          <InfoRow label="Name" value="Aarav Sharma" />
          <Divider />
          <InfoRow label="Date of birth" value="1994-08-12" />
          <Divider />
          <InfoRow label="Gender" value="Male" />
          <Divider />
          <InfoRow label="Height / Weight" value="176 cm / 72 kg" />
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Connected devices" subtitle="Simulated for this milestone" />
        <Card>
          <DeviceRow name="Respira Nasal Sensor" status="Connected" tone="success" />
          <Divider />
          <DeviceRow name="ECG/PPG Heart Monitor" status="Not connected" tone="default" />
          <Divider />
          <DeviceRow name="Pulse Oximeter" status="Not connected" tone="default" />
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Notifications" />
        <Card>
          <ToggleRow label="Recording reminders" value={reminders} onChange={setReminders} />
          <Divider />
          <ToggleRow label="Reports & observations" value={notif} onChange={setNotif} />
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Preferences" />
        <Card>
          <ToggleRow label="Dark theme (coming soon)" value={dark} onChange={(v) => { setDark(v); Alert.alert('Theme preference', 'Dark theme is planned. Light theme is the primary design for this milestone.'); }} />
          <Divider />
          <InfoRow label="Units" value="Metric (bpm, mg/dL)" />
          <Divider />
          <InfoRow label="Date format" value="YYYY-MM-DD" />
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Privacy & data" />
        <Card>
          <ActionRow label="Export my data" onPress={() => Alert.alert('Export (demo)', 'Data export will be available when backend integration is added.')} />
          <Divider />
          <ActionRow label="Delete my data" tone="danger" onPress={() => Alert.alert('Delete request (demo)', 'Data deletion request flow will be connected in a later phase.')} />
          <Divider />
          <ActionRow label="Privacy policy" onPress={() => Alert.alert('Privacy policy', 'Placeholder. Actual policy will be provided by the product team.')} />
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six, marginBottom: Spacing.four }}>
        <SectionHeader title="About" />
        <Card>
          <InfoRow label="App" value={Brand.name} />
          <Divider />
          <InfoRow label="Version" value="1.0.0 (UI milestone)" />
          <Divider />
          <InfoRow label="Tagline" value={Brand.tagline} />
          <View style={{ marginTop: Spacing.three, padding: Spacing.three, backgroundColor: t.warningSoft, borderRadius: Radius.md }}>
            <Label style={{ color: t.warning, lineHeight: 18 }} weight="600">Disclaimer</Label>
            <Label style={{ color: t.textSecondary, marginTop: 4, lineHeight: 18 }}>
              Respira is a demonstration UI for physiological monitoring. It does not provide medical diagnosis. All shown metrics are mock/demo data in this milestone.
            </Label>
          </View>
        </Card>
      </View>
    </Screen>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.rowBetween}>
      <Label muted>{label}</Label>
      <Label style={{ flex: 1, textAlign: 'right', marginLeft: 12 }}>{value}</Label>
    </View>
  );
}
function DeviceRow({ name, status, tone }: { name: string; status: string; tone: 'success'|'default' }) {
  return (
    <View style={styles.rowBetween}>
      <Body style={{ flex: 1, paddingRight: 12 }}>{name}</Body>
      <Chip label={status} tone={tone} />
    </View>
  );
}
function ToggleRow({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  const t = useTheme();
  return (
    <View style={styles.rowBetween}>
      <Body style={{ flex: 1, paddingRight: 12 }}>{label}</Body>
      <Switch value={value} onValueChange={onChange} trackColor={{ false: t.border, true: t.primary }} thumbColor={t.white} />
    </View>
  );
}
function ActionRow({ label, onPress, tone }: { label: string; onPress: () => void; tone?: 'danger' }) {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.rowBetween, pressed && { opacity: 0.7 }]}>
      <Body style={{ color: tone === 'danger' ? t.danger : t.text }}>{label}</Body>
      <Mono muted>›</Mono>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 24 },
  avatar: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', borderWidth: 1, marginRight: Spacing.three },
});

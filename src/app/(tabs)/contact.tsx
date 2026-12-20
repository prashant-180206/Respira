import React from 'react';
import { Alert, Linking, Pressable, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/common/screen';
import { Card } from '@/components/common/surface';
import { Title, Heading, Body, Label } from '@/components/common/typography';
import { Chip, SectionHeader, Divider } from '@/components/common/primitives';
import { useTheme, useThemeMode } from '@/hooks/use-theme';
import { Brand, Radius, Spacing } from '@/constants/theme';

const CONTACT = {
  org: 'Bhide Foundation for Sleep and Healthcare consultation',
  phone: '+91 98765 43210',
  email: 'care@bhidefoundation.org',
  website: 'https://www.bhidefoundation.org',
  address: 'Bhide Foundation, Pune, Maharashtra, India',
  hours: 'Mon – Sat, 9:00 AM – 6:00 PM',
};

export default function ContactScreen() {
  const t = useTheme();
  const { preference, setPreference } = useThemeMode();

  const open = async (url: string) => {
    try {
      const ok = await Linking.canOpenURL(url);
      if (ok) await Linking.openURL(url);
      else Alert.alert('Unable to open', 'Please use the details shown on this screen.');
    } catch {
      Alert.alert('Unable to open', 'Please use the details shown on this screen.');
    }
  };

  return (
    <Screen>
      <Label muted>CONTACT US</Label>
      <Title style={{ marginTop: 2 }}>We’re here to help</Title>
      <Body muted style={{ marginTop: 6 }}>Reach out to us for help with the Respira nasal sensor or your breathing reports.</Body>

      <Card style={{ marginTop: Spacing.five }}>
        <View style={styles.row}>
          <View style={[styles.logo, { backgroundColor: t.primarySoft, borderColor: t.primary }]}>
            <Heading style={{ color: t.primaryDark }}>BF</Heading>
          </View>
          <View style={{ flex: 1 }}>
            <Heading>{CONTACT.org}</Heading>
            <View style={{ marginTop: Spacing.two, flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              <Chip label="Sleep & healthcare" tone="primary" />
              <Chip label="Consultation" tone="default" />
            </View>
          </View>
        </View>
      </Card>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="Contact details" />
        <Card>
          <ContactRow label="Phone" value={CONTACT.phone} action="Call" onPress={() => open(`tel:${CONTACT.phone.replace(/\s/g, '')}`)} />
          <Divider />
          <ContactRow label="Email" value={CONTACT.email} action="Email" onPress={() => open(`mailto:${CONTACT.email}`)} />
          <Divider />
          <ContactRow label="Website" value={CONTACT.website.replace('https://', '')} action="Open" onPress={() => open(CONTACT.website)} />
          <Divider />
          <InfoRow label="Address" value={CONTACT.address} />
          <Divider />
          <InfoRow label="Hours" value={CONTACT.hours} />
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="App appearance" subtitle="Choose light or dark mode" />
        <Card>
          <View style={styles.themeRow}>
            {(['system', 'light', 'dark'] as const).map((opt) => {
              const active = preference === opt;
              const label = opt === 'system' ? 'System' : opt === 'light' ? 'Light' : 'Dark';
              return (
                <Pressable key={opt} onPress={() => setPreference(opt)} style={[styles.themeChip, { backgroundColor: active ? t.primary : t.backgroundElement, borderColor: active ? t.primary : t.border }]}>
                  <Label style={{ color: active ? t.white : t.textSecondary }} weight="600">{label}</Label>
                </Pressable>
              );
            })}
          </View>
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six }}>
        <SectionHeader title="When to contact us" />
        <Card style={{ backgroundColor: t.primarySoft, borderColor: t.primarySoft }}>
          <Bullet text="You need help setting up or wearing the nasal sensor." />
          <Bullet text="You have questions about your breathing or sleep report." />
          <Bullet text="You want to book a consultation with the foundation." />
        </Card>
      </View>

      <View style={{ marginTop: Spacing.six, marginBottom: Spacing.four }}>
        <SectionHeader title="About this app" />
        <Card>
          <InfoRow label="App" value={Brand.name} />
          <Divider />
          <InfoRow label="What it does" value="Shows easy breathing information from your nasal sensor." />
          <View style={{ marginTop: Spacing.three, padding: Spacing.three, backgroundColor: t.warningSoft, borderRadius: Radius.md }}>
            <Label style={{ color: t.warning, lineHeight: 18 }} weight="600">Important note</Label>
            <Label style={{ color: t.textSecondary, marginTop: 4, lineHeight: 18 }}>
              {Brand.name} shows breathing information to help you understand your breathing. It does not give a medical diagnosis. For medical advice, please contact a healthcare professional.
            </Label>
          </View>
        </Card>
      </View>
    </Screen>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  const t = useTheme();
  return (
    <View style={styles.rowBetween}>
      <Label muted style={{ width: 70 }}>{label}</Label>
      <Label style={{ flex: 1, textAlign: 'right', color: t.text }}>{value}</Label>
    </View>
  );
}

function ContactRow({ label, value, action, onPress }: { label: string; value: string; action: string; onPress: () => void }) {
  const t = useTheme();
  return (
    <View style={styles.rowBetween}>
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Label muted>{label}</Label>
        <Body style={{ marginTop: 2 }}>{value}</Body>
      </View>
      <Pressable onPress={onPress} style={({ pressed }) => [styles.actionBtn, { backgroundColor: t.primarySoft, opacity: pressed ? 0.8 : 1 }]}>
        <Label style={{ color: t.primaryDark }} weight="600">{action}</Label>
      </Pressable>
    </View>
  );
}

function Bullet({ text }: { text: string }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', marginBottom: 8 }}>
      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: t.primary, marginTop: 6, marginRight: 10 }} />
      <Body muted style={{ flex: 1, lineHeight: 22 }}>{text}</Body>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 24 },
  logo: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1, marginRight: Spacing.three },
  actionBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radius.md },
  themeRow: { flexDirection: 'row', gap: Spacing.two },
  themeChip: { flex: 1, paddingVertical: 10, borderRadius: Radius.md, borderWidth: 1, alignItems: 'center' },
});

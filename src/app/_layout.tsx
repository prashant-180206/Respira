import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Colors } from '@/constants/theme';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { ThemePreferenceProvider, useThemePreference } from '@/hooks/theme-context';
import '@/global.css';

SplashScreen.preventAutoHideAsync();

function RootNav() {
  const { resolved } = useThemePreference();
  const base = resolved === 'dark' ? DarkTheme : DefaultTheme;
  const c = Colors[resolved];
  const theme = {
    ...base,
    colors: { ...base.colors, background: c.background, card: c.surface, text: c.text, border: c.border, primary: c.primary },
  };

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <GluestackUIProvider mode={resolved}>
      <ThemeProvider value={theme}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.background } }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="insights/respiratory" options={{ headerShown: true, title: 'Breathing Details', headerStyle: { backgroundColor: c.surface }, headerTintColor: c.text }} />
          <Stack.Screen name="insights/sleep" options={{ headerShown: true, title: 'Sleep Breathing', headerStyle: { backgroundColor: c.surface }, headerTintColor: c.text }} />
          <Stack.Screen name="reports/[id]" options={{ headerShown: true, title: 'Check Details', headerStyle: { backgroundColor: c.surface }, headerTintColor: c.text }} />
        </Stack>
      </ThemeProvider>
    </GluestackUIProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemePreferenceProvider>
      <RootNav />
    </ThemePreferenceProvider>
  );
}

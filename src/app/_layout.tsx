import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { Colors } from '@/constants/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  const base = colorScheme === 'dark' ? DarkTheme : DefaultTheme;
  const c = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const theme = {
    ...base,
    colors: { ...base.colors, background: c.background, card: c.surface, text: c.text, border: c.border, primary: c.primary },
  };

  return (
    <ThemeProvider value={theme}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="insights/respiratory" options={{ headerShown: true, title: 'Respiratory', headerStyle: { backgroundColor: c.surface }, headerTintColor: c.text }} />
        <Stack.Screen name="insights/sleep" options={{ headerShown: true, title: 'Sleep', headerStyle: { backgroundColor: c.surface }, headerTintColor: c.text }} />
        <Stack.Screen name="insights/hrv" options={{ headerShown: true, title: 'HRV & Recovery', headerStyle: { backgroundColor: c.surface }, headerTintColor: c.text }} />
        <Stack.Screen name="insights/metabolic" options={{ headerShown: true, title: 'Metabolic Health', headerStyle: { backgroundColor: c.surface }, headerTintColor: c.text }} />
        <Stack.Screen name="reports/[id]" options={{ headerShown: true, title: 'Session Details', headerStyle: { backgroundColor: c.surface }, headerTintColor: c.text }} />
        <Stack.Screen name="reports/preview" options={{ headerShown: true, title: 'Report Preview', headerStyle: { backgroundColor: c.surface }, headerTintColor: c.text }} />
      </Stack>
    </ThemeProvider>
  );
}

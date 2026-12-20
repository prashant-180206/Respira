import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { Colors } from '@/constants/theme';
import { useThemePreference } from '@/hooks/theme-context';

export default function TabsLayout() {
  const { resolved } = useThemePreference();
  const c = Colors[resolved];
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: c.tabIconDefault,
        tabBarStyle: { backgroundColor: c.surface, borderTopColor: c.border, height: Platform.select({ ios: 88, default: 64 }) },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color }) => <SymbolView name={{ ios: 'house.fill', android: 'home', web: 'home' }} tintColor={color} size={22} /> }} />
      <Tabs.Screen name="monitor" options={{ title: 'Live', tabBarIcon: ({ color }) => <SymbolView name={{ ios: 'waveform.path.ecg', android: 'monitor_heart', web: 'show_chart' }} tintColor={color} size={22} /> }} />
      <Tabs.Screen name="insights" options={{ title: 'Insights', tabBarIcon: ({ color }) => <SymbolView name={{ ios: 'chart.xyaxis.line', android: 'insights', web: 'bar_chart' }} tintColor={color} size={22} /> }} />
      <Tabs.Screen name="reports" options={{ title: 'History', tabBarIcon: ({ color }) => <SymbolView name={{ ios: 'clock.fill', android: 'history', web: 'history' }} tintColor={color} size={22} /> }} />
      <Tabs.Screen name="contact" options={{ title: 'Contact', tabBarIcon: ({ color }) => <SymbolView name={{ ios: 'phone.fill', android: 'call', web: 'call' }} tintColor={color} size={22} /> }} />
    </Tabs>
  );
}

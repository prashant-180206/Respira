import { Colors } from '@/constants/theme';
import { useThemePreference } from '@/hooks/theme-context';

export function useTheme() {
  const { resolved } = useThemePreference();
  return Colors[resolved];
}

export function useThemeMode() {
  return useThemePreference();
}

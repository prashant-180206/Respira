/**
 * Respira design tokens (semantic). Light theme primary.
 * Centralise branding so name/tagline can change later.
 */
import { Platform } from 'react-native';
import '@/global.css';

export const Brand = {
  name: 'Respira',
  tagline: 'Understand Your Body. Beyond Breathing.',
} as const;

export const Colors = {
  light: {
    text: '#152238',
    textSecondary: '#738096',
    background: '#F7F9FC',
    backgroundElement: '#EEF2F7',
    backgroundSelected: '#E6EBF2',
    surface: '#FFFFFF',
    border: '#E8EDF3',
    primary: '#16A6A0',
    primaryDark: '#117E7A',
    primarySoft: '#E6F7F6',
    secondary: '#527CE8',
    secondarySoft: '#EBF1FF',
    success: '#269B70',
    successSoft: '#EAF7F2',
    warning: '#D99A36',
    warningSoft: '#FBF4E6',
    danger: '#D65C63',
    dangerSoft: '#FBEDEE',
    // chart semantic
    chartLeft: '#16A6A0',
    chartRight: '#527CE8',
    chartHeart: '#E07A7A',
    chartHrv: '#8B6FD6',
    chartEvent: '#D99A36',
    chartMetabolic: '#269B70',
    white: '#FFFFFF',
    overlay: 'rgba(21,34,56,0.35)',
    tint: '#16A6A0',
    icon: '#738096',
    tabIconDefault: '#8A96A8',
    tabIconSelected: '#16A6A0',
  },
  dark: {
    text: '#F2F5F9',
    textSecondary: '#A7B3C3',
    background: '#0F1722',
    backgroundElement: '#182233',
    backgroundSelected: '#223049',
    surface: '#151E2C',
    border: '#263247',
    primary: '#2BC4BD',
    primaryDark: '#16A6A0',
    primarySoft: '#153536',
    secondary: '#7A9BFF',
    secondarySoft: '#1B2742',
    success: '#4CC89A',
    successSoft: '#16352C',
    warning: '#F0B85A',
    warningSoft: '#3A2E14',
    danger: '#F07D84',
    dangerSoft: '#3A1E22',
    chartLeft: '#2BC4BD',
    chartRight: '#7A9BFF',
    chartHeart: '#F08A8A',
    chartHrv: '#A992F0',
    chartEvent: '#F0B85A',
    chartMetabolic: '#4CC89A',
    white: '#FFFFFF',
    overlay: 'rgba(0,0,0,0.45)',
    tint: '#2BC4BD',
    icon: '#A7B3C3',
    tabIconDefault: '#7E8A9A',
    tabIconSelected: '#2BC4BD',
  },
} as const;

export type AppColors = typeof Colors.light;
export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: { sans: 'System', serif: 'Georgia', rounded: 'System', mono: 'Menlo' },
  default: { sans: 'normal', serif: 'serif', rounded: 'normal', mono: 'monospace' },
  web: {
    sans: "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "Inter, system-ui, sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
  },
});

export const Spacing = {
  half: 2, one: 4, two: 8, three: 12, four: 16, five: 20, six: 24, seven: 32, eight: 40, nine: 48,
} as const;

export const Radius = { sm: 8, md: 12, lg: 16, xl: 20, pill: 999 } as const;

export const Shadow = {
  card: Platform.select({
    ios: { shadowColor: '#152238', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 12 },
    android: { elevation: 2 },
    default: { boxShadow: '0 2px 10px rgba(21,34,56,0.06)' } as any,
  }),
};

export const BottomTabInset = Platform.select({ ios: 88, android: 80 }) ?? 80;
export const MaxContentWidth = 920;

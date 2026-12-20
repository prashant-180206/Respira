import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

export type ThemePreference = 'system' | 'light' | 'dark';
type Ctx = { preference: ThemePreference; setPreference: (p: ThemePreference) => void; resolved: 'light' | 'dark' };

const ThemeContext = createContext<Ctx>({ preference: 'system', setPreference: () => {}, resolved: 'light' });

export function ThemePreferenceProvider({ children }: { children: React.ReactNode }) {
  const system = useRNColorScheme();
  const [preference, setPreference] = useState<ThemePreference>('system');
  const resolved = preference === 'system' ? (system === 'dark' ? 'dark' : 'light') : preference;
  const value = useMemo(() => ({ preference, setPreference, resolved }), [preference, resolved]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemePreference() {
  return useContext(ThemeContext);
}

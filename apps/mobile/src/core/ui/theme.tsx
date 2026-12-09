import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { darkColors, lightColors, radius, spacing, typography, type ColorTokens } from './tokens';

export interface Theme {
  scheme: 'light' | 'dark';
  colors: ColorTokens;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
}

const buildTheme = (scheme: 'light' | 'dark'): Theme => ({
  scheme,
  colors: scheme === 'dark' ? darkColors : lightColors,
  spacing,
  radius,
  typography,
});

const ThemeContext = createContext<Theme>(buildTheme('light'));

/** Follows the OS appearance. A user override (Settings) can plug in here later. */
export function AppThemeProvider({ children }: { children: ReactNode }) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const theme = useMemo(() => buildTheme(scheme), [scheme]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);

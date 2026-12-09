import { DarkTheme, DefaultTheme, type NativeStackNavigationOptions } from 'expo-router';
import type { BottomTabNavigationOptions } from 'expo-router/tabs';
import { useMemo } from 'react';

import { useTheme, useThemedStyles } from '@/core/ui';

import { createNavigationStyles } from './navigation.styles';

/** Every stack in the app renders its own headers (or none). */
export const stackScreenOptions: NativeStackNavigationOptions = { headerShown: false };

/** Shared look for bottom tab bars, driven by design tokens. */
export function useTabScreenOptions(): BottomTabNavigationOptions {
  const { colors } = useTheme();
  const styles = useThemedStyles(createNavigationStyles);
  return useMemo(
    () => ({
      headerShown: false,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textSecondary,
      tabBarStyle: styles.tabBar,
    }),
    [colors, styles],
  );
}

/** React Navigation theme derived from our tokens, so screen backgrounds match during transitions. */
export function useNavigationTheme() {
  const theme = useTheme();
  return useMemo(() => {
    const base = theme.scheme === 'dark' ? DarkTheme : DefaultTheme;
    return { ...base, colors: { ...base.colors, background: theme.colors.background } };
  }, [theme]);
}

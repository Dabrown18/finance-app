import { StyleSheet } from 'react-native';

import type { ColorTokens, Theme } from '../../theme';

type ColorStyles = Record<keyof ColorTokens, { color: string }>;

export const createTextStyles = (theme: Theme) => ({
  variant: StyleSheet.create(theme.typography),
  color: StyleSheet.create(
    Object.fromEntries(
      Object.entries(theme.colors).map(([name, value]) => [name, { color: value }]),
    ) as ColorStyles,
  ),
});

import { useMemo } from 'react';

import type { Theme } from './theme';
import { useTheme } from './theme-provider';

/**
 * Turns a module-level style factory into theme-aware styles.
 *
 *   // button.styles.ts
 *   export const createButtonStyles = (theme: Theme) => StyleSheet.create({ ... });
 *
 *   // button.tsx
 *   const styles = useThemedStyles(createButtonStyles);
 *
 * The factory runs once per theme (light/dark), not on every render.
 * Define factories at module level so their identity is stable.
 */
export function useThemedStyles<T>(factory: (theme: Theme) => T): T {
  const theme = useTheme();
  return useMemo(() => factory(theme), [factory, theme]);
}

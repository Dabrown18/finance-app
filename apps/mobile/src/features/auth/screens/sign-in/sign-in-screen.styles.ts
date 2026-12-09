import { StyleSheet } from 'react-native';

import type { Theme } from '@/core/ui';

export const createSignInScreenStyles = ({ spacing }: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      gap: spacing.lg,
    },
    header: {
      gap: spacing.xs,
    },
    form: {
      gap: spacing.md,
    },
  });

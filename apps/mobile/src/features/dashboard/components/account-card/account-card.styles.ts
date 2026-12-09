import { StyleSheet } from 'react-native';

import type { Theme } from '@/core/ui';

export const createAccountCardStyles = ({ spacing }: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: spacing.md,
    },
    details: {
      flex: 1,
      gap: spacing.xs,
    },
  });

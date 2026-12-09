import { StyleSheet } from 'react-native';

import type { Theme } from '@/core/ui';

export const createHomeScreenStyles = ({ spacing }: Theme) =>
  StyleSheet.create({
    header: {
      gap: spacing.xs,
    },
    accounts: {
      gap: spacing.sm,
    },
  });

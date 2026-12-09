import { StyleSheet } from 'react-native';

import type { Theme } from '@/core/ui';

export const createProfileScreenStyles = ({ spacing }: Theme) =>
  StyleSheet.create({
    devRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: spacing.md,
    },
    devText: {
      flex: 1,
      gap: spacing.xs,
    },
  });

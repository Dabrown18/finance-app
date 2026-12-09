import { StyleSheet } from 'react-native';

import type { Theme } from '../../theme';

export const createScreenStyles = ({ colors, spacing }: Theme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    keyboardAvoider: {
      flex: 1,
    },
    content: {
      flexGrow: 1,
      padding: spacing.md,
      gap: spacing.md,
    },
  });

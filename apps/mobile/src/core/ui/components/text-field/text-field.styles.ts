import { StyleSheet } from 'react-native';

import type { Theme } from '../../theme';

export const createTextFieldStyles = ({ colors, spacing, radius, typography }: Theme) =>
  StyleSheet.create({
    container: {
      gap: spacing.xs,
    },
    input: {
      ...typography.body,
      minHeight: 48,
      paddingHorizontal: spacing.md,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      color: colors.textPrimary,
    },
    inputError: {
      borderColor: colors.negative,
    },
  });

import { StyleSheet } from 'react-native';

import type { Theme } from '../../theme';

export const createCardStyles = ({ colors, spacing, radius }: Theme) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.md,
      gap: spacing.sm,
    },
  });

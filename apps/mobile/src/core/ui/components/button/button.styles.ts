import { StyleSheet } from 'react-native';

import type { Theme } from '../../theme';

export const createButtonStyles = ({ colors, spacing, radius }: Theme) =>
  StyleSheet.create({
    base: {
      minHeight: 48, // minimum touch target
      paddingHorizontal: spacing.lg,
      borderRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primary: {
      backgroundColor: colors.primary,
    },
    secondary: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.border,
    },
    pressed: {
      opacity: 0.85,
    },
    disabled: {
      opacity: 0.5,
    },
  });

import { StyleSheet } from 'react-native';

import type { Theme } from '../../theme';

export const createOfflineBannerStyles = ({ colors, spacing, radius }: Theme) =>
  StyleSheet.create({
    container: {
      marginHorizontal: spacing.md,
      marginTop: spacing.sm,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.negative,
    },
  });

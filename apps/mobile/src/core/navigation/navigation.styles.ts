import { StyleSheet } from 'react-native';

import type { Theme } from '@/core/ui';

export const createNavigationStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    tabBar: {
      backgroundColor: colors.surface,
      borderTopColor: colors.border,
    },
  });

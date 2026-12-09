import { View, type ViewProps } from 'react-native';

import { useTheme } from '../theme';

export function Card({ style, ...rest }: ViewProps) {
  const { colors, spacing, radius } = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: colors.surface,
          borderRadius: radius.lg,
          borderWidth: 1,
          borderColor: colors.border,
          padding: spacing.md,
          gap: spacing.sm,
        },
        style,
      ]}
      {...rest}
    />
  );
}

import { ActivityIndicator, Pressable, type PressableProps } from 'react-native';

import { useTheme, useThemedStyles } from '../../theme';
import { Text } from '../text';
import { createButtonStyles } from './button.styles';

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  title: string;
  variant?: 'primary' | 'secondary';
  loading?: boolean;
}

export function Button({ title, variant = 'primary', loading = false, disabled, style, ...rest }: ButtonProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createButtonStyles);
  const isPrimary = variant === 'primary';
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={(state) => [
        styles.base,
        styles[variant],
        state.pressed && styles.pressed,
        isDisabled && styles.disabled,
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.textInverse : colors.primary} />
      ) : (
        <Text variant="label" color={isPrimary ? 'textInverse' : 'textPrimary'}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

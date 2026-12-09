import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { useTheme } from '../theme';
import type { ColorTokens, TypographyVariant } from '../tokens';

export interface TextProps extends RNTextProps {
  variant?: TypographyVariant;
  color?: keyof ColorTokens;
}

export function Text({ variant = 'body', color = 'textPrimary', style, ...rest }: TextProps) {
  const theme = useTheme();
  return (
    <RNText
      // Respect the user's OS font size (accessibility), but cap it so layouts don't break.
      maxFontSizeMultiplier={1.6}
      style={[theme.typography[variant], { color: theme.colors[color] }, style]}
      {...rest}
    />
  );
}

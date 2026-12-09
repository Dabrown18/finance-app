import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { useThemedStyles, type ColorTokens, type TypographyVariant } from '../../theme';
import { createTextStyles } from './text.styles';

export interface TextProps extends RNTextProps {
  variant?: TypographyVariant;
  color?: keyof ColorTokens;
}

export function Text({ variant = 'body', color = 'textPrimary', style, ...rest }: TextProps) {
  const styles = useThemedStyles(createTextStyles);
  return (
    <RNText
      // Respect the user's OS font size (accessibility), but cap it so layouts don't break.
      maxFontSizeMultiplier={1.6}
      style={[styles.variant[variant], styles.color[color], style]}
      {...rest}
    />
  );
}

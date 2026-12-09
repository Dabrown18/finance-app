import { View, type ViewProps } from 'react-native';

import { useThemedStyles } from '../../theme';
import { createCardStyles } from './card.styles';

export type CardProps = ViewProps;

export function Card({ style, ...rest }: CardProps) {
  const styles = useThemedStyles(createCardStyles);
  return <View style={[styles.container, style]} {...rest} />;
}

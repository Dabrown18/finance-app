import { View } from 'react-native';

import { useIsOnline } from '@/core/network';

import { useThemedStyles } from '../../theme';
import { Text } from '../text';
import { createOfflineBannerStyles } from './offline-banner.styles';

/** Rendered by every Screen; shows nothing while online. */
export function OfflineBanner() {
  const isOnline = useIsOnline();
  const styles = useThemedStyles(createOfflineBannerStyles);
  if (isOnline) return null;

  return (
    <View style={styles.container} accessibilityRole="alert" accessibilityLiveRegion="polite" testID="offline-banner">
      <Text variant="label">You&apos;re offline</Text>
      <Text variant="caption" color="textSecondary">
        Showing saved data. It will refresh when you reconnect.
      </Text>
    </View>
  );
}

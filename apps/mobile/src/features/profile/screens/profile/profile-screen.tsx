import { Switch, View } from 'react-native';

import { networkStatus, useIsSimulatedOffline } from '@/core/network';
import { selectCurrentUser } from '@/core/session';
import { useAppSelector } from '@/core/store';
import { Button, Card, Screen, Text, useThemedStyles } from '@/core/ui';
import { useLogoutMutation } from '@/features/auth';

import { createProfileScreenStyles } from './profile-screen.styles';

export function ProfileScreen() {
  const styles = useThemedStyles(createProfileScreenStyles);
  const user = useAppSelector(selectCurrentUser);
  const [logout, { isLoading }] = useLogoutMutation();
  const simulatedOffline = useIsSimulatedOffline();

  return (
    <Screen>
      <Text variant="display">Profile</Text>
      <Card>
        <Text variant="title">
          {user?.firstName} {user?.lastName}
        </Text>
        <Text color="textSecondary">{user?.email}</Text>
      </Card>

      {__DEV__ ? (
        <Card>
          <View style={styles.devRow}>
            <View style={styles.devText}>
              <Text variant="label">Simulate offline</Text>
              <Text variant="caption" color="textSecondary">
                Dev builds only. Survives app restarts.
              </Text>
            </View>
            <Switch
              value={simulatedOffline}
              onValueChange={networkStatus.setSimulatedOffline}
              accessibilityLabel="Simulate offline"
              testID="simulate-offline-switch"
            />
          </View>
        </Card>
      ) : null}

      <Button
        title="Sign out"
        variant="secondary"
        loading={isLoading}
        onPress={() => logout()}
        testID="sign-out"
      />
    </Screen>
  );
}

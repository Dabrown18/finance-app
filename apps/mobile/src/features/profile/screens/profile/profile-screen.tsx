import { selectCurrentUser } from '@/core/session';
import { useAppSelector } from '@/core/store';
import { Button, Card, Screen, Text } from '@/core/ui';
import { useLogoutMutation } from '@/features/auth';

export function ProfileScreen() {
  const user = useAppSelector(selectCurrentUser);
  const [logout, { isLoading }] = useLogoutMutation();

  return (
    <Screen>
      <Text variant="display">Profile</Text>
      <Card>
        <Text variant="title">
          {user?.firstName} {user?.lastName}
        </Text>
        <Text color="textSecondary">{user?.email}</Text>
      </Card>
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

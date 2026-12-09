import { selectCurrentUser } from '@/core/session';
import { useAppSelector } from '@/core/store';
import { Card, Screen, Text } from '@/core/ui';

export default function HomeRoute() {
  const user = useAppSelector(selectCurrentUser);
  return (
    <Screen scroll>
      <Text variant="display">Hi, {user?.firstName}</Text>
      <Card>
        <Text variant="title">Dashboard</Text>
        <Text color="textSecondary">Balances and recent activity arrive in Phase 9.</Text>
      </Card>
    </Screen>
  );
}

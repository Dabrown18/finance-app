import { Card, Screen, Text } from '@/core/ui';

export default function ActivityRoute() {
  return (
    <Screen>
      <Text variant="display">Activity</Text>
      <Card>
        <Text color="textSecondary">Transaction history (paginated, virtualized) arrives in Phase 9.</Text>
      </Card>
    </Screen>
  );
}

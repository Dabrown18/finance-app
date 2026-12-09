import { Card, Screen, Text } from '@/core/ui';

export default function PaymentsRoute() {
  return (
    <Screen>
      <Text variant="display">Payments</Text>
      <Card>
        <Text color="textSecondary">Scheduled and installment payments arrive in Phase 10.</Text>
      </Card>
    </Screen>
  );
}

import { memo } from 'react';
import { View } from 'react-native';

import { formatCents } from '@/core/format';
import { Card, Text, useThemedStyles } from '@/core/ui';

import type { Account } from '../../accounts-api';
import { createAccountCardStyles } from './account-card.styles';

interface AccountCardProps {
  account: Account;
}

export const AccountCard = memo(function AccountCard({ account }: AccountCardProps) {
  const styles = useThemedStyles(createAccountCardStyles);
  const isOwed = account.balanceCents < 0;

  return (
    <Card accessible accessibilityLabel={`${account.name}, ending ${account.mask}, ${formatCents(account.balanceCents)}`}>
      <View style={styles.row}>
        <View style={styles.details}>
          <Text variant="label">{account.name}</Text>
          <Text variant="caption" color="textSecondary">
            •••• {account.mask}
          </Text>
        </View>
        <Text variant="title" color={isOwed ? 'negative' : 'textPrimary'}>
          {formatCents(account.balanceCents)}
        </Text>
      </View>
    </Card>
  );
});

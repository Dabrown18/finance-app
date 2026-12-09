import { View } from 'react-native';

import { toApiError } from '@/core/api';
import { formatTime } from '@/core/format';
import { selectCurrentUser } from '@/core/session';
import { useAppSelector } from '@/core/store';
import { Button, Card, Screen, Text, useThemedStyles } from '@/core/ui';

import { useGetAccountsQuery } from '../../accounts-api';
import { AccountCard } from '../../components/account-card';
import { createHomeScreenStyles } from './home-screen.styles';

export function HomeScreen() {
  const styles = useThemedStyles(createHomeScreenStyles);
  const user = useAppSelector(selectCurrentUser);
  const { data: accounts, error, isLoading, isFetching, fulfilledTimeStamp, refetch } =
    useGetAccountsQuery();

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text variant="display">Hi, {user?.firstName}</Text>
        {fulfilledTimeStamp ? (
          <Text variant="caption" color="textSecondary" testID="accounts-updated-at">
            {isFetching ? 'Refreshing…' : `Updated ${formatTime(fulfilledTimeStamp)}`}
          </Text>
        ) : null}
      </View>

      {isLoading ? <Text color="textSecondary">Loading accounts…</Text> : null}

      {/* Only show the error when there's nothing to fall back on. With cached data, stale beats empty. */}
      {error && !accounts ? (
        <Card>
          <Text color="negative">{toApiError(error)?.message}</Text>
          <Button title="Try again" variant="secondary" onPress={refetch} />
        </Card>
      ) : null}

      {accounts ? (
        <View style={styles.accounts}>
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </View>
      ) : null}
    </Screen>
  );
}

import { useState } from 'react';
import { View } from 'react-native';

import { toApiError } from '@/core/api';
import { env } from '@/core/config';
import { kvStorage, StorageKeys } from '@/core/storage';
import { Button, Card, Screen, Text, TextField, useThemedStyles } from '@/core/ui';

import { useLoginMutation } from '../../auth-api';
import { createSignInScreenStyles } from './sign-in-screen.styles';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignInScreen() {
  const styles = useThemedStyles(createSignInScreenStyles);
  const [email, setEmail] = useState(() => kvStorage.getString(StorageKeys.lastSignInEmail) ?? '');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [login, { isLoading, error }] = useLoginMutation();

  const onSubmit = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setEmailError(null);
    const result = await login({ email: normalizedEmail, password });
    if ('data' in result) kvStorage.setString(StorageKeys.lastSignInEmail, normalizedEmail);
    // On success the session slice flips to signedIn and the router guard
    // swaps the (auth) stack for the (app) tabs — no manual navigation needed.
  };

  return (
    <Screen scroll>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text variant="display">Welcome back</Text>
          <Text color="textSecondary">Sign in to manage your accounts.</Text>
        </View>

        <View style={styles.form}>
          <TextField
            label="Email"
            value={email}
            onChangeText={setEmail}
            error={emailError}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="username"
            testID="sign-in-email"
          />
          <TextField
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="current-password"
            textContentType="password"
            onSubmitEditing={onSubmit}
            testID="sign-in-password"
          />
          {error ? (
            <Text color="negative" accessibilityRole="alert">
              {toApiError(error)?.message}
            </Text>
          ) : null}
          <Button
            title="Sign in"
            onPress={onSubmit}
            loading={isLoading}
            disabled={!email || !password}
            testID="sign-in-submit"
          />
        </View>

        {env.useMockApi ? (
          <Card>
            <Text variant="label">Mock API mode</Text>
            <Text variant="caption" color="textSecondary">
              Demo account: demo@finance.test / demo1234 (fictional data only).
            </Text>
          </Card>
        ) : null}
      </View>
    </Screen>
  );
}

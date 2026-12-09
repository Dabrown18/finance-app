import { Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Provider } from 'react-redux';

import { stackScreenOptions, useNavigationTheme } from '@/core/navigation';
import { selectSessionStatus, sessionApi } from '@/core/session';
import { store, useAppDispatch, useAppSelector } from '@/core/store';
import { AppThemeProvider } from '@/core/ui';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AppThemeProvider>
        <RootNavigator />
      </AppThemeProvider>
    </Provider>
  );
}

function RootNavigator() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectSessionStatus);
  const navigationTheme = useNavigationTheme();

  // Launch: try to restore a session from the stored refresh token.
  useEffect(() => {
    dispatch(sessionApi.endpoints.restoreSession.initiate());
  }, [dispatch]);

  // Keep the native splash up until we know which stack to show — no flash of the sign-in screen.
  useEffect(() => {
    if (status !== 'restoring') SplashScreen.hideAsync();
  }, [status]);

  if (status === 'restoring') return null;

  const isSignedIn = status === 'signedIn';

  return (
    <ThemeProvider value={navigationTheme}>
      <Stack screenOptions={stackScreenOptions}>
        {/* Protected routes: when a guard flips, Expo Router removes those screens and redirects. */}
        <Stack.Protected guard={isSignedIn}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>
        <Stack.Protected guard={!isSignedIn}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}

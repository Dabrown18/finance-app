import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Provider } from 'react-redux';

import { selectSessionStatus, sessionApi } from '@/core/session';
import { store, useAppDispatch, useAppSelector } from '@/core/store';
import { AppThemeProvider, useTheme } from '@/core/ui';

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
  const theme = useTheme();

  // Launch: try to restore a session from the stored refresh token.
  useEffect(() => {
    dispatch(sessionApi.endpoints.restoreSession.initiate());
  }, [dispatch]);

  // Keep the native splash up until we know which stack to show — no flash of the sign-in screen.
  useEffect(() => {
    if (status !== 'restoring') SplashScreen.hideAsync();
  }, [status]);

  if (status === 'restoring') return null;

  const navTheme = theme.scheme === 'dark' ? DarkTheme : DefaultTheme;
  const isSignedIn = status === 'signedIn';

  return (
    <ThemeProvider
      value={{ ...navTheme, colors: { ...navTheme.colors, background: theme.colors.background } }}>
      <Stack screenOptions={{ headerShown: false }}>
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

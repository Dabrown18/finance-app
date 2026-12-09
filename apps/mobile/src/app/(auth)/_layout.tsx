import { Stack } from 'expo-router';

import { stackScreenOptions } from '@/core/navigation';

export default function AuthLayout() {
  return <Stack screenOptions={stackScreenOptions} />;
}

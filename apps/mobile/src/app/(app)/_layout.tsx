import { Tabs } from 'expo-router';

import { renderTabIcon, useTabScreenOptions } from '@/core/navigation';

export default function AppTabsLayout() {
  const screenOptions = useTabScreenOptions();

  return (
    <Tabs screenOptions={screenOptions}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: renderTabIcon({ ios: 'house.fill', android: 'home' }) }}
      />
      <Tabs.Screen
        name="activity"
        options={{ title: 'Activity', tabBarIcon: renderTabIcon({ ios: 'list.bullet', android: 'list' }) }}
      />
      <Tabs.Screen
        name="payments"
        options={{
          title: 'Payments',
          tabBarIcon: renderTabIcon({ ios: 'calendar', android: 'calendar_month' }),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: renderTabIcon({ ios: 'person.crop.circle', android: 'person' }),
        }}
      />
    </Tabs>
  );
}

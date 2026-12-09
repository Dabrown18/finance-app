import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue } from 'react-native';

export type TabIconName = SymbolViewProps['name'];

interface TabIconProps {
  name: TabIconName;
  color: ColorValue;
  size: number;
}

/** SF Symbol on iOS, Material Symbol on Android. */
export function TabIcon({ name, color, size }: TabIconProps) {
  return <SymbolView name={name} tintColor={color} size={size} />;
}

/** Adapts TabIcon to the `tabBarIcon` render-prop that navigators expect. */
export function renderTabIcon(name: TabIconName) {
  function TabBarIcon({ color, size }: { color: ColorValue; size: number }) {
    return <TabIcon name={name} color={color} size={size} />;
  }
  return TabBarIcon;
}

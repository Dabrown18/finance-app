import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useTheme } from '../theme';

export interface ScreenProps {
  children: ReactNode;
  /** Use for forms and short content. Long lists should use FlatList instead (virtualized). */
  scroll?: boolean;
  edges?: Edge[];
}

export function Screen({ children, scroll = false, edges = ['top', 'left', 'right'] }: ScreenProps) {
  const { colors, spacing } = useTheme();
  const contentStyle = { padding: spacing.md, gap: spacing.md, flexGrow: 1 };

  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scroll ? (
          <ScrollView contentContainerStyle={contentStyle} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        ) : (
          <View style={contentStyle}>{children}</View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useThemedStyles } from '../../theme';
import { OfflineBanner } from '../offline-banner';
import { createScreenStyles } from './screen.styles';

export interface ScreenProps {
  children: ReactNode;
  /** Use for forms and short content. Long lists should use FlatList instead (virtualized). */
  scroll?: boolean;
  edges?: Edge[];
}

export function Screen({ children, scroll = false, edges = ['top', 'left', 'right'] }: ScreenProps) {
  const styles = useThemedStyles(createScreenStyles);

  return (
    <SafeAreaView edges={edges} style={styles.safeArea}>
      <OfflineBanner />
      <KeyboardAvoidingView
        style={styles.keyboardAvoider}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scroll ? (
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        ) : (
          <View style={styles.content}>{children}</View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

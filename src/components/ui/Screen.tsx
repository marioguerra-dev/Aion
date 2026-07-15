import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';

import type { PropsWithChildren } from 'react';

interface ScreenProps extends PropsWithChildren {
  /** Wraps content in a ScrollView. Use for screens taller than the viewport. */
  scroll?: boolean;
}

/**
 * Base container for every screen: themed background, safe-area padding and
 * consistent horizontal margins.
 */
export function Screen({ children, scroll = false }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const containerStyle = [styles.container, { paddingTop: insets.top + spacing.md }];

  if (scroll) {
    return (
      <ScrollView
        style={styles.background}
        contentContainerStyle={[...containerStyle, styles.scrollContent]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    );
  }

  return <View style={[styles.background, ...containerStyle]}>{children}</View>;
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    paddingHorizontal: spacing.lg,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
});

import { Pressable, StyleSheet, View } from 'react-native';

import { colors, opacity, radius, shadows, spacing } from '@/theme';

import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

interface CardProps extends PropsWithChildren {
  /** Raised surface with stronger contrast, for highlighted content. */
  elevated?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function Card({ children, elevated = false, onPress, style }: CardProps) {
  const containerStyle = [styles.base, elevated && styles.elevated, style];

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [...containerStyle, pressed && { opacity: opacity.pressed }]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={containerStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    ...shadows.card,
  },
  elevated: {
    backgroundColor: colors.surfaceElevated,
    ...shadows.raised,
  },
});

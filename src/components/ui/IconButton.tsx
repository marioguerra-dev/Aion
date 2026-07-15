import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { colors, opacity, radius } from '@/theme';

import type { ColorToken } from '@/theme';
import type { ComponentProps } from 'react';

interface IconButtonProps {
  icon: ComponentProps<typeof Ionicons>['name'];
  onPress: () => void;
  /** Required: icon-only controls must describe themselves. */
  accessibilityLabel: string;
  color?: ColorToken;
  size?: number;
}

export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  color = 'textPrimary',
  size = 22,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.base, pressed && { opacity: opacity.pressed }]}
    >
      <Ionicons name={icon} size={size} color={colors[color]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    padding: 8,
  },
});

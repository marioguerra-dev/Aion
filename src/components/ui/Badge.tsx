import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing, withAlpha } from '@/theme';

import { AppText } from './AppText';

import type { ColorToken } from '@/theme';

interface BadgeProps {
  label: string;
  /** Semantic color token; drives text color and the soft background. */
  color?: ColorToken;
}

export function Badge({ label, color = 'accent' }: BadgeProps) {
  return (
    <View style={[styles.base, { backgroundColor: withAlpha(colors[color], 0.16) }]}>
      <AppText variant="label" color={color}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
});

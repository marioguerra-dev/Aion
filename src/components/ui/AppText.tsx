import { StyleSheet, Text } from 'react-native';

import { colors, textVariants } from '@/theme';

import type { ColorToken, TextVariant } from '@/theme';
import type { TextProps } from 'react-native';

interface AppTextProps extends TextProps {
  variant?: TextVariant;
  color?: ColorToken;
}

/**
 * Themed text. Always use this instead of the raw `Text` so typography and
 * color stay bound to design tokens.
 */
export function AppText({ variant = 'body', color = 'textPrimary', style, ...rest }: AppTextProps) {
  return (
    <Text style={[styles.base, textVariants[variant], { color: colors[color] }, style]} {...rest} />
  );
}

const styles = StyleSheet.create({
  base: {
    // System font by default; a custom font family plugs in here later.
  },
});

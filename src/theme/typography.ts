import type { TextStyle } from 'react-native';

export const fontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

/**
 * Text variants consumed by the `AppText` component. Add a variant here
 * instead of overriding font styles inline in screens.
 */
export const textVariants = {
  display: { fontSize: 32, lineHeight: 38, fontWeight: fontWeights.bold },
  title: { fontSize: 24, lineHeight: 30, fontWeight: fontWeights.bold },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: fontWeights.semibold },
  body: { fontSize: 16, lineHeight: 24, fontWeight: fontWeights.regular },
  bodySmall: { fontSize: 14, lineHeight: 20, fontWeight: fontWeights.regular },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: fontWeights.regular },
  label: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: fontWeights.bold,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
} satisfies Record<string, TextStyle>;

export type TextVariant = keyof typeof textVariants;

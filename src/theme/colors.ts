/**
 * Semantic color tokens for the AION dark theme.
 *
 * Components must consume these tokens (or a `ColorToken` name) instead of
 * hardcoding hex values. See docs/DESIGN_SYSTEM.md.
 */
export const colors = {
  background: '#0B0F14',
  surface: '#151C25',
  surfaceElevated: '#1D2733',
  border: '#28333F',

  textPrimary: '#F2F6FA',
  textSecondary: '#94A3B3',
  textMuted: '#5E6C7B',

  accent: '#5B8CFF',
  onAccent: '#0B0F14',

  success: '#3DD68C',
  warning: '#F5A524',
  danger: '#F4645F',

  streak: '#FF7A45',
  points: '#FFC94D',

  overlay: 'rgba(4, 8, 12, 0.6)',
} as const;

export type ColorToken = keyof typeof colors;

/**
 * Derives a translucent variant of a `#RRGGBB` color. Used for soft badge and
 * highlight backgrounds so we don't multiply near-identical hex tokens.
 */
export function withAlpha(hex: string, alpha: number): string {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

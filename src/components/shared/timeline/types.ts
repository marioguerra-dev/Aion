import type { ColorToken } from '@/theme';
import type { ReactNode } from 'react';

export interface TimelineBadge {
  /** Already-translated label — the Timeline never touches i18n keys. */
  label: string;
  color?: ColorToken;
}

export interface TimelineEntry {
  id: string;
  /** Preformatted, locale-aware time string (use `formatTime`). */
  time: string;
  title: string;
  subtitle?: string;
  badge?: TimelineBadge;
  /** Marker (dot) color. Defaults to `accent`. */
  color?: ColorToken;
  /** Optional extra content rendered below the text (e.g. suggestions). */
  content?: ReactNode;
}

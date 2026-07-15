import type { ColorToken } from '@/theme';
import type { Priority } from '@/types/priority';

interface PriorityMeta {
  /** i18n key inside the `common` namespace. */
  labelKey: `priority.${Priority}`;
  /** Semantic color token — resolved through the theme, never a raw hex. */
  colorToken: ColorToken;
  /** Lower rank = more severe. Used for sorting. */
  rank: number;
}

/**
 * Single source of truth for how priorities are presented. Components should
 * read from here instead of mapping priorities to labels/colors themselves.
 */
export const priorityConfig: Record<Priority, PriorityMeta> = {
  critical: { labelKey: 'priority.critical', colorToken: 'danger', rank: 0 },
  urgent: { labelKey: 'priority.urgent', colorToken: 'warning', rank: 1 },
  important: { labelKey: 'priority.important', colorToken: 'accent', rank: 2 },
  normal: { labelKey: 'priority.normal', colorToken: 'textSecondary', rank: 3 },
  optional: { labelKey: 'priority.optional', colorToken: 'textMuted', rank: 4 },
};

/** Sort comparator: most severe priority first. */
export function comparePriority(a: Priority, b: Priority): number {
  return priorityConfig[a].rank - priorityConfig[b].rank;
}

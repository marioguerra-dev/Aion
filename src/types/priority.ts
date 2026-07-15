/**
 * Priority levels used across AION (tasks, pending items, timeline entries).
 * Ordered from most to least severe. Presentation metadata (label, color)
 * lives in `src/config/priorities.ts` — never inline it in components.
 */
export type Priority = 'critical' | 'urgent' | 'important' | 'normal' | 'optional';

/** All priorities, ordered from most to least severe. */
export const PRIORITIES: readonly Priority[] = [
  'critical',
  'urgent',
  'important',
  'normal',
  'optional',
];

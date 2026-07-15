import type { Priority } from '@/types/priority';

/** An activity the user can pick during a free-time block. */
export interface FreeTimeSuggestion {
  id: string;
  /** User content — never machine-translated. */
  name: string;
  /** Days since the user last practiced this activity, when known. */
  daysInactive?: number;
}

interface TimelineEntryBase {
  id: string;
  /** ISO datetime of when the entry starts. */
  startsAt: string;
}

export type TodayTimelineEntry =
  | (TimelineEntryBase & { kind: 'event'; title: string })
  | (TimelineEntryBase & { kind: 'task'; title: string; priority: Priority; dueDate?: string })
  | (TimelineEntryBase & { kind: 'workout'; title: string; description?: string })
  | (TimelineEntryBase & {
      kind: 'freeTime';
      durationMinutes: number;
      suggestions: FreeTimeSuggestion[];
    });

export interface TodayPendingItem {
  id: string;
  title: string;
  priority: Priority;
  /** ISO date of the deadline, when there is one. */
  dueDate?: string;
}

export interface StaleProject {
  id: string;
  name: string;
  /** ISO datetime of the last recorded activity. */
  lastActivityAt: string;
}

/** Everything the Today screen needs, in one aggregate. */
export interface TodayOverview {
  userName: string;
  /** ISO datetime representing "today" for this overview. */
  date: string;
  workoutStreakDays: number;
  points: number;
  topPriority: TodayPendingItem;
  timeline: TodayTimelineEntry[];
  staleProject: StaleProject;
  /**
   * Recommendation text in the user's language. Today it comes from mocks;
   * in the future it is produced by the AI assistant, which receives the
   * preferred locale explicitly (docs/features/ai-assistant.md).
   */
  recommendation: string;
}

import type { TodayOverview } from '../types';
import type { SupportedLocale } from '@/i18n/config';

const DAY_MS = 24 * 60 * 60 * 1000;

function at(base: Date, hours: number, minutes: number): string {
  const date = new Date(base);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

/**
 * The recommendation simulates future AI output, which answers in the app
 * language — so it is the one mock field keyed by locale.
 */
const recommendationByLocale: Record<SupportedLocale, string> = {
  'pt-BR':
    'Resolva primeiro a fatura, faça seu treino e, se ainda sobrar 30 minutos, avance na próxima ação do AION.',
  'en-US':
    'Handle the bill first, get your workout done and, if you still have 30 minutes left, push the next action of AION forward.',
};

/**
 * Mock data for the Today screen while there is no backend.
 *
 * Titles, project and activity names are user content: they stay exactly as
 * the user wrote them regardless of the interface language (see
 * docs/INTERNATIONALIZATION.md).
 */
export function buildTodayOverviewMock(
  locale: SupportedLocale,
  now: Date = new Date(),
): TodayOverview {
  return {
    userName: 'Mario',
    date: now.toISOString(),
    workoutStreakDays: 6,
    points: 430,
    topPriority: {
      id: 'pending-credit-card-bill',
      title: 'Pagar fatura do cartão',
      priority: 'critical',
      dueDate: now.toISOString(),
    },
    timeline: [
      {
        id: 'timeline-work',
        kind: 'event',
        startsAt: at(now, 8, 30),
        title: 'Trabalho',
      },
      {
        id: 'timeline-credit-card-bill',
        kind: 'task',
        startsAt: at(now, 12, 0),
        title: 'Pagar fatura do cartão',
        priority: 'critical',
        dueDate: now.toISOString(),
      },
      {
        id: 'timeline-workout-b',
        kind: 'workout',
        startsAt: at(now, 18, 30),
        title: 'Treino B',
        description: 'Peito, ombros e tríceps',
      },
      {
        id: 'timeline-free-time',
        kind: 'freeTime',
        startsAt: at(now, 20, 0),
        durationMinutes: 90,
        suggestions: [
          { id: 'suggestion-coding', name: 'Programação' },
          { id: 'suggestion-violin', name: 'Violino', daysInactive: 12 },
          { id: 'suggestion-reading', name: 'Leitura' },
        ],
      },
    ],
    staleProject: {
      id: 'project-aion',
      name: 'AION',
      lastActivityAt: new Date(now.getTime() - 9 * DAY_MS).toISOString(),
    },
    recommendation: recommendationByLocale[locale],
  };
}

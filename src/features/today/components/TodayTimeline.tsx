import { useTranslation } from 'react-i18next';

import { Timeline } from '@/components/shared/timeline';
import { priorityConfig } from '@/config/priorities';
import { useLocale } from '@/i18n';
import { formatDuration, formatTime, isSameDay } from '@/shared/format';

import { FreeTimeSuggestions } from './FreeTimeSuggestions';

import type { TodayTimelineEntry } from '../types';
import type { TimelineEntry } from '@/components/shared/timeline';

interface TodayTimelineProps {
  entries: TodayTimelineEntry[];
}

/**
 * Adapts the Today domain entries to the presentation-only shared Timeline:
 * formats times for the current locale, translates badges and picks marker
 * colors per entry kind.
 */
export function TodayTimeline({ entries }: TodayTimelineProps) {
  const { t } = useTranslation('today');
  const { t: tCommon } = useTranslation('common');
  const locale = useLocale();

  const timelineEntries: TimelineEntry[] = entries.map((entry) => {
    const base = {
      id: entry.id,
      time: formatTime(new Date(entry.startsAt), locale),
    };

    switch (entry.kind) {
      case 'event':
        return { ...base, title: entry.title, color: 'textMuted' as const };
      case 'task': {
        const meta = priorityConfig[entry.priority];
        const dueToday = entry.dueDate ? isSameDay(new Date(entry.dueDate), new Date()) : false;
        return {
          ...base,
          title: entry.title,
          subtitle: dueToday ? t('priorityCard.dueToday') : undefined,
          badge: { label: tCommon(meta.labelKey), color: meta.colorToken },
          color: meta.colorToken,
        };
      }
      case 'workout':
        return {
          ...base,
          title: entry.title,
          subtitle: entry.description,
          badge: { label: t('timeline.kind.workout'), color: 'streak' as const },
          color: 'streak' as const,
        };
      case 'freeTime':
        return {
          ...base,
          title: t('timeline.freeTime.available', {
            duration: formatDuration(tCommon, entry.durationMinutes),
          }),
          badge: { label: t('timeline.kind.freeTime'), color: 'success' as const },
          color: 'success' as const,
          content: <FreeTimeSuggestions suggestions={entry.suggestions} />,
        };
    }
  });

  return <Timeline entries={timelineEntries} />;
}

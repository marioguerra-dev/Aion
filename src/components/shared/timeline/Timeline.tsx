import { View } from 'react-native';

import { TimelineItem } from './TimelineItem';

import type { TimelineEntry } from './types';

interface TimelineProps {
  entries: TimelineEntry[];
}

/**
 * Vertical timeline of moments in a day (or any chronological sequence).
 * Presentation-only: callers format times (locale-aware) and provide
 * translated badge labels. Reused by Today now; Agenda/Calendar later.
 */
export function Timeline({ entries }: TimelineProps) {
  return (
    <View>
      {entries.map((entry, index) => (
        <TimelineItem key={entry.id} entry={entry} isLast={index === entries.length - 1} />
      ))}
    </View>
  );
}

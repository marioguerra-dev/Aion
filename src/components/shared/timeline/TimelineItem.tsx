import { StyleSheet, View } from 'react-native';

import { AppText, Badge } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';

import type { TimelineEntry } from './types';

interface TimelineItemProps {
  entry: TimelineEntry;
  isLast: boolean;
}

/**
 * A single row of the Timeline: time column, colored marker with a connecting
 * line, and a content card. Extra feature-specific content is injected via
 * `entry.content`.
 */
export function TimelineItem({ entry, isLast }: TimelineItemProps) {
  const markerColor = colors[entry.color ?? 'accent'];

  return (
    <View style={styles.row}>
      <AppText variant="bodySmall" color="textSecondary" style={styles.time}>
        {entry.time}
      </AppText>

      <View style={styles.markerColumn}>
        <View style={[styles.dot, { backgroundColor: markerColor }]} />
        {isLast ? null : <View style={styles.line} />}
      </View>

      <View style={styles.content}>
        {entry.badge ? <Badge label={entry.badge.label} color={entry.badge.color} /> : null}
        <AppText variant="heading">{entry.title}</AppText>
        {entry.subtitle ? (
          <AppText variant="bodySmall" color="textSecondary">
            {entry.subtitle}
          </AppText>
        ) : null}
        {entry.content}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  time: {
    width: 48,
    textAlign: 'right',
    paddingTop: 2,
    fontVariant: ['tabular-nums'],
  },
  markerColumn: {
    alignItems: 'center',
    width: 12,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: radius.pill,
    marginTop: spacing.xs,
  },
  line: {
    flex: 1,
    width: 2,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  content: {
    flex: 1,
    gap: spacing.xs,
    paddingBottom: spacing.xl,
  },
});

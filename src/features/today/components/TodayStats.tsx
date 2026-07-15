import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, Card } from '@/components/ui';
import { useLocale } from '@/i18n';
import { formatNumber } from '@/shared/format';
import { colors, spacing } from '@/theme';

interface TodayStatsProps {
  workoutStreakDays: number;
  points: number;
}

/** Streak and points at a glance. */
export function TodayStats({ workoutStreakDays, points }: TodayStatsProps) {
  const { t } = useTranslation('today');
  const locale = useLocale();

  return (
    <View style={styles.row}>
      <Card style={styles.stat}>
        <Ionicons name="flame" size={20} color={colors.streak} />
        <AppText variant="bodySmall" color="textSecondary">
          {t('stats.workoutStreak', { count: workoutStreakDays })}
        </AppText>
      </Card>
      <Card style={styles.stat}>
        <Ionicons name="star" size={20} color={colors.points} />
        <AppText variant="bodySmall" color="textSecondary">
          {t('stats.points', {
            count: points,
            formatted: formatNumber(points, locale),
          })}
        </AppText>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  stat: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
});

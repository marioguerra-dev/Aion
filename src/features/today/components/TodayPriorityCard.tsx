import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';

import { AppText, Badge, Card, Section } from '@/components/ui';
import { priorityConfig } from '@/config/priorities';
import { isSameDay } from '@/shared/format';
import { spacing } from '@/theme';

import type { TodayPendingItem } from '../types';

interface TodayPriorityCardProps {
  item: TodayPendingItem;
}

/** The single most important pending item of the day. */
export function TodayPriorityCard({ item }: TodayPriorityCardProps) {
  const { t } = useTranslation('today');
  const { t: tCommon } = useTranslation('common');
  const meta = priorityConfig[item.priority];
  const dueToday = item.dueDate ? isSameDay(new Date(item.dueDate), new Date()) : false;

  return (
    <Section title={t('priorityCard.title')}>
      <Card elevated style={styles.card}>
        <Badge label={tCommon(meta.labelKey)} color={meta.colorToken} />
        <AppText variant="heading">{item.title}</AppText>
        {dueToday ? (
          <AppText variant="bodySmall" color={meta.colorToken}>
            {t('priorityCard.dueToday')}
          </AppText>
        ) : null}
      </Card>
    </Section>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
});

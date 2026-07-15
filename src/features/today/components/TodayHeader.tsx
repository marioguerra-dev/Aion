import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { useLocale } from '@/i18n';
import { formatFullDate, getDayPeriod } from '@/shared/format';
import { spacing } from '@/theme';

interface TodayHeaderProps {
  userName: string;
  /** ISO datetime of "today". */
  date: string;
}

/** Greeting (by time of day) and the current date, localized. */
export function TodayHeader({ userName, date }: TodayHeaderProps) {
  const { t } = useTranslation('today');
  const locale = useLocale();
  const parsedDate = new Date(date);

  return (
    <View style={styles.base}>
      <AppText variant="display">
        {t(`greeting.${getDayPeriod(parsedDate)}`, { name: userName })}
      </AppText>
      <AppText variant="bodySmall" color="textSecondary">
        {formatFullDate(parsedDate, locale)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    gap: spacing.xs,
    marginTop: spacing.md,
  },
});

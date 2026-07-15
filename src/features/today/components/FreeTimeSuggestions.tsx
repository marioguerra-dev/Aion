import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { spacing } from '@/theme';

import type { FreeTimeSuggestion } from '../types';

interface FreeTimeSuggestionsProps {
  suggestions: FreeTimeSuggestion[];
}

/** Activity suggestions shown inside a free-time block of the timeline. */
export function FreeTimeSuggestions({ suggestions }: FreeTimeSuggestionsProps) {
  const { t } = useTranslation('today');

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <View style={styles.base}>
      <AppText variant="label" color="textMuted">
        {t('timeline.freeTime.suggestionsTitle')}
      </AppText>
      {suggestions.map((suggestion) => (
        <View key={suggestion.id} style={styles.item}>
          <AppText variant="bodySmall">• {suggestion.name}</AppText>
          {suggestion.daysInactive !== undefined ? (
            <AppText variant="caption" color="warning">
              {t('timeline.freeTime.inactive', { count: suggestion.daysInactive })}
            </AppText>
          ) : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});

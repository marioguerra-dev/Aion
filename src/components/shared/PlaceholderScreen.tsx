import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, EmptyState, Screen } from '@/components/ui';

interface PlaceholderScreenProps {
  /** Already-translated screen title (usually from the navigation namespace). */
  title: string;
}

/**
 * Temporary screen for areas of AION that exist in navigation but whose
 * feature phase hasn't started yet (see docs/ROADMAP.md).
 */
export function PlaceholderScreen({ title }: PlaceholderScreenProps) {
  const { t } = useTranslation('common');

  return (
    <Screen>
      <AppText variant="title">{title}</AppText>
      <View style={styles.body}>
        <EmptyState
          title={t('comingSoon.title')}
          description={t('comingSoon.description')}
          icon="construct-outline"
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    justifyContent: 'center',
  },
});

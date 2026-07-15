import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/theme';

import { AppText } from './AppText';

import type { ComponentProps } from 'react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: ComponentProps<typeof Ionicons>['name'];
}

export function EmptyState({ title, description, icon = 'planet-outline' }: EmptyStateProps) {
  const { t } = useTranslation('common');

  return (
    <View style={styles.base}>
      <Ionicons name={icon} size={40} color={colors.textMuted} />
      <AppText variant="heading">{title ?? t('states.emptyTitle')}</AppText>
      <AppText variant="bodySmall" color="textSecondary" style={styles.description}>
        {description ?? t('states.emptyDescription')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  description: {
    textAlign: 'center',
  },
});

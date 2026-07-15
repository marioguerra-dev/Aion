import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/theme';

import { AppText } from './AppText';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({ title, description, onRetry }: ErrorStateProps) {
  const { t } = useTranslation('common');

  return (
    <View style={styles.base}>
      <Ionicons name="alert-circle-outline" size={40} color={colors.danger} />
      <AppText variant="heading">{title ?? t('states.errorTitle')}</AppText>
      <AppText variant="bodySmall" color="textSecondary" style={styles.description}>
        {description ?? t('states.errorDescription')}
      </AppText>
      {onRetry ? <Button label={t('states.retry')} onPress={onRetry} variant="secondary" /> : null}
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

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';

import { AppText, Button, Card } from '@/components/ui';
import { spacing } from '@/theme';

/**
 * Entry point for the future AI assistant (Phase 7 of the roadmap). Honest
 * placeholder: pressing it only reveals that the assistant is coming.
 */
export function AskAiCard() {
  const { t } = useTranslation('today');
  const [pressed, setPressed] = useState(false);

  return (
    <Card style={styles.card}>
      <AppText variant="bodySmall" color="textMuted">
        “{t('askAi.placeholder')}”
      </AppText>
      <Button label={t('askAi.button')} onPress={() => setPressed(true)} variant="secondary" />
      {pressed ? (
        <AppText variant="caption" color="textSecondary" style={styles.comingSoon}>
          {t('askAi.comingSoon')}
        </AppText>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  comingSoon: {
    textAlign: 'center',
  },
});

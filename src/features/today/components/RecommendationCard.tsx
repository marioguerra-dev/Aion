import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, Card, Section } from '@/components/ui';
import { colors, spacing } from '@/theme';

interface RecommendationCardProps {
  /** Recommendation text, already in the user's language. */
  text: string;
}

/** Suggested plan for the day (mocked today, AI-generated in the future). */
export function RecommendationCard({ text }: RecommendationCardProps) {
  const { t } = useTranslation('today');

  return (
    <Section title={t('recommendation.title')}>
      <Card elevated style={styles.card}>
        <View style={styles.icon}>
          <Ionicons name="sparkles" size={18} color={colors.accent} />
        </View>
        <AppText style={styles.text}>{text}</AppText>
      </Card>
    </Section>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  icon: {
    paddingTop: spacing.xs,
  },
  text: {
    flex: 1,
  },
});

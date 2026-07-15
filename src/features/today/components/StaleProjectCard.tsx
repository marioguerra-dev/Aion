import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppText, Card, Section } from '@/components/ui';
import { formatRelativeTime } from '@/shared/format';
import { colors, spacing } from '@/theme';

import type { StaleProject } from '../types';

interface StaleProjectCardProps {
  project: StaleProject;
}

/** Highlights the project that has gone the longest without activity. */
export function StaleProjectCard({ project }: StaleProjectCardProps) {
  const { t } = useTranslation('today');
  const { t: tCommon } = useTranslation('common');

  return (
    <Section title={t('staleProject.title')}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <Ionicons name="time-outline" size={20} color={colors.warning} />
          <AppText variant="heading">{project.name}</AppText>
        </View>
        <AppText variant="bodySmall" color="textSecondary">
          {t('staleProject.lastActivity', {
            relativeTime: formatRelativeTime(tCommon, new Date(project.lastActivityAt)),
          })}
        </AppText>
      </Card>
    </Section>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});

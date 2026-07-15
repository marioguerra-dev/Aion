import { useTranslation } from 'react-i18next';

import { ErrorState, LoadingState, Screen, Section } from '@/components/ui';

import { AskAiCard } from '../components/AskAiCard';
import { RecommendationCard } from '../components/RecommendationCard';
import { StaleProjectCard } from '../components/StaleProjectCard';
import { TodayHeader } from '../components/TodayHeader';
import { TodayPriorityCard } from '../components/TodayPriorityCard';
import { TodayStats } from '../components/TodayStats';
import { TodayTimeline } from '../components/TodayTimeline';
import { useTodayOverview } from '../hooks/use-today-overview';

/**
 * Home of AION: answers "what do I need to do today?" at a glance.
 * Composition only — data comes from `useTodayOverview`.
 */
export function TodayScreen() {
  const { t } = useTranslation('today');
  const { data, isPending, isError, refetch } = useTodayOverview();

  if (isPending) {
    return (
      <Screen>
        <LoadingState />
      </Screen>
    );
  }

  if (isError || !data) {
    return (
      <Screen>
        <ErrorState onRetry={() => void refetch()} />
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <TodayHeader userName={data.userName} date={data.date} />
      <TodayStats workoutStreakDays={data.workoutStreakDays} points={data.points} />
      <TodayPriorityCard item={data.topPriority} />
      <Section title={t('timeline.title')}>
        <TodayTimeline entries={data.timeline} />
      </Section>
      <StaleProjectCard project={data.staleProject} />
      <RecommendationCard text={data.recommendation} />
      <AskAiCard />
    </Screen>
  );
}

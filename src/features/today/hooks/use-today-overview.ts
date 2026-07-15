import { useQuery } from '@tanstack/react-query';

import { useLocale } from '@/i18n';

import { getTodayRepository } from '../repositories/today-repository';

/**
 * Loads the Today overview for the current locale. The locale is part of the
 * query key so switching languages refetches locale-dependent content
 * (e.g. the recommendation).
 */
export function useTodayOverview() {
  const locale = useLocale();

  return useQuery({
    queryKey: ['today-overview', locale],
    queryFn: () => getTodayRepository().getTodayOverview(locale),
  });
}

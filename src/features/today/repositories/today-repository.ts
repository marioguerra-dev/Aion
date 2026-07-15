import { buildTodayOverviewMock } from '../mocks/today.mock';

import type { TodayOverview } from '../types';
import type { SupportedLocale } from '@/i18n/config';

/**
 * Data boundary of the Today feature. Screens and hooks depend on this
 * interface only, so swapping the mock for a Supabase-backed implementation
 * doesn't touch the UI (see docs/ARCHITECTURE.md).
 */
export interface TodayRepository {
  getTodayOverview(locale: SupportedLocale): Promise<TodayOverview>;
}

class MockTodayRepository implements TodayRepository {
  getTodayOverview(locale: SupportedLocale): Promise<TodayOverview> {
    return Promise.resolve(buildTodayOverviewMock(locale));
  }
}

const todayRepository: TodayRepository = new MockTodayRepository();

/**
 * Swap point: when the backend lands, return a SupabaseTodayRepository here
 * (based on config/env) and nothing else changes.
 */
export function getTodayRepository(): TodayRepository {
  return todayRepository;
}

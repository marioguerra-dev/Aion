import type { TFunction } from 'i18next';

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
const MONTH_MS = 30 * DAY_MS;
const YEAR_MS = 365 * DAY_MS;

/**
 * Localized "time since" formatting (e.g. "há 9 dias" / "9 days ago").
 *
 * Uses i18next plural keys from the `common` namespace instead of
 * `Intl.RelativeTimeFormat`, which is not guaranteed to be available on
 * Hermes across platforms. Central utility — do not re-implement relative
 * time in components.
 */
export function formatRelativeTime(
  t: TFunction<'common'>,
  date: Date,
  now: Date = new Date(),
): string {
  const elapsed = now.getTime() - date.getTime();

  if (elapsed < MINUTE_MS) {
    return t('relativeTime.justNow');
  }
  if (elapsed < HOUR_MS) {
    return t('relativeTime.minute', { count: Math.floor(elapsed / MINUTE_MS) });
  }
  if (elapsed < DAY_MS) {
    return t('relativeTime.hour', { count: Math.floor(elapsed / HOUR_MS) });
  }
  if (elapsed < MONTH_MS) {
    return t('relativeTime.day', { count: Math.floor(elapsed / DAY_MS) });
  }
  if (elapsed < YEAR_MS) {
    return t('relativeTime.month', { count: Math.floor(elapsed / MONTH_MS) });
  }
  return t('relativeTime.year', { count: Math.floor(elapsed / YEAR_MS) });
}

import type { TFunction } from 'i18next';

/**
 * Localized duration in minutes (e.g. 90 → "1h30", 45 → "45 min",
 * 120 → "2 horas" / "2 hours").
 */
export function formatDuration(t: TFunction<'common'>, totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0 && minutes > 0) {
    return t('duration.hoursMinutes', {
      hours,
      minutes: String(minutes).padStart(2, '0'),
    });
  }
  if (hours > 0) {
    return t('duration.hours', { count: hours });
  }
  return t('duration.minutes', { count: minutes });
}

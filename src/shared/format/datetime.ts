/**
 * Locale-aware date/time formatting built on `Intl`. Never concatenate date
 * parts manually — see docs/INTERNATIONALIZATION.md.
 */

export type DayPeriod = 'morning' | 'afternoon' | 'evening';

/** e.g. pt-BR: "15 de julho de 2026" — en-US: "July 15, 2026" */
export function formatFullDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/** e.g. pt-BR: "15/07/2026" — en-US: "07/15/2026" */
export function formatShortDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

/** e.g. pt-BR: "19:30" — en-US: "7:30 PM" (12/24h follows the locale). */
export function formatTime(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

/** Maps an hour of day to the greeting period used by the Today screen. */
export function getDayPeriod(date: Date): DayPeriod {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) {
    return 'morning';
  }
  if (hour >= 12 && hour < 18) {
    return 'afternoon';
  }
  return 'evening';
}

/** True when both dates fall on the same calendar day (device timezone). */
export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

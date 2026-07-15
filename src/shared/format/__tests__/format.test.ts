import {
  formatDuration,
  formatFullDate,
  formatNumber,
  formatRelativeTime,
  formatShortDate,
  getDayPeriod,
} from '@/shared/format';
import { createTestI18n } from '@/test/test-utils';

const date = new Date(2026, 6, 15, 19, 30); // July 15, 2026 19:30 local time

describe('formatFullDate', () => {
  it('formats for pt-BR', () => {
    expect(formatFullDate(date, 'pt-BR')).toBe('15 de julho de 2026');
  });

  it('formats for en-US', () => {
    expect(formatFullDate(date, 'en-US')).toBe('July 15, 2026');
  });
});

describe('formatShortDate', () => {
  it('respects locale day/month order', () => {
    expect(formatShortDate(date, 'pt-BR')).toBe('15/07/2026');
    expect(formatShortDate(date, 'en-US')).toBe('07/15/2026');
  });
});

describe('formatNumber', () => {
  it('uses locale separators', () => {
    expect(formatNumber(1250.5, 'pt-BR')).toBe('1.250,5');
    expect(formatNumber(1250.5, 'en-US')).toBe('1,250.5');
  });
});

describe('getDayPeriod', () => {
  it('maps hours to greeting periods', () => {
    expect(getDayPeriod(new Date(2026, 6, 15, 8, 0))).toBe('morning');
    expect(getDayPeriod(new Date(2026, 6, 15, 13, 0))).toBe('afternoon');
    expect(getDayPeriod(new Date(2026, 6, 15, 20, 0))).toBe('evening');
    expect(getDayPeriod(new Date(2026, 6, 15, 2, 0))).toBe('evening');
  });
});

describe('formatRelativeTime', () => {
  const now = new Date(2026, 6, 15, 12, 0);

  it('localizes elapsed time in pt-BR', () => {
    const t = createTestI18n('pt-BR').getFixedT(null, 'common');
    expect(formatRelativeTime(t, new Date(2026, 6, 15, 11, 58), now)).toBe('há 2 minutos');
    expect(formatRelativeTime(t, new Date(2026, 6, 6, 12, 0), now)).toBe('há 9 dias');
    expect(formatRelativeTime(t, new Date(2026, 6, 15, 11, 59, 30), now)).toBe('agora mesmo');
  });

  it('localizes elapsed time in en-US', () => {
    const t = createTestI18n('en-US').getFixedT(null, 'common');
    expect(formatRelativeTime(t, new Date(2026, 6, 15, 11, 58), now)).toBe('2 minutes ago');
    expect(formatRelativeTime(t, new Date(2026, 6, 6, 12, 0), now)).toBe('9 days ago');
    expect(formatRelativeTime(t, new Date(2026, 6, 14, 12, 0), now)).toBe('1 day ago');
  });
});

describe('formatDuration', () => {
  it('formats hours and minutes', () => {
    const t = createTestI18n('pt-BR').getFixedT(null, 'common');
    expect(formatDuration(t, 90)).toBe('1h30');
    expect(formatDuration(t, 45)).toBe('45 min');
    expect(formatDuration(t, 120)).toBe('2 horas');
  });

  it('pluralizes hours in en-US', () => {
    const t = createTestI18n('en-US').getFixedT(null, 'common');
    expect(formatDuration(t, 60)).toBe('1 hour');
    expect(formatDuration(t, 120)).toBe('2 hours');
  });
});

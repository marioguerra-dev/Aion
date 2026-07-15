import { DEFAULT_LOCALE, resolveLocale } from '@/i18n/config';

describe('resolveLocale', () => {
  it('uses a manual preference even when the device differs', () => {
    expect(resolveLocale('pt-BR', ['en-US'])).toBe('pt-BR');
    expect(resolveLocale('en-US', ['pt-BR'])).toBe('en-US');
  });

  it('matches the device language exactly when preference is system', () => {
    expect(resolveLocale('system', ['en-US'])).toBe('en-US');
    expect(resolveLocale('system', ['pt-BR'])).toBe('pt-BR');
  });

  it('matches related locales by base language', () => {
    expect(resolveLocale('system', ['en-GB'])).toBe('en-US');
    expect(resolveLocale('system', ['pt-PT'])).toBe('pt-BR');
  });

  it('falls back to the default locale for unsupported languages', () => {
    expect(resolveLocale('system', ['fr-FR'])).toBe(DEFAULT_LOCALE);
    expect(resolveLocale('system', [])).toBe(DEFAULT_LOCALE);
  });

  it('respects the device language order', () => {
    expect(resolveLocale('system', ['fr-FR', 'en-US', 'pt-BR'])).toBe('en-US');
  });
});

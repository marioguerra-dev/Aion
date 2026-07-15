import { useTranslation } from 'react-i18next';

import { DEFAULT_LOCALE } from './config';

import type { SupportedLocale } from './config';

/**
 * Current interface locale, reactive to language changes. Use this (not the
 * global i18n instance) whenever a component needs the locale for `Intl`
 * formatting or locale-dependent data fetching.
 */
export function useLocale(): SupportedLocale {
  const { i18n } = useTranslation();
  return (i18n.resolvedLanguage as SupportedLocale | undefined) ?? DEFAULT_LOCALE;
}

import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { logger } from '@/shared/logger';

import { DEFAULT_LOCALE, NAMESPACES, resolveLocale } from './config';
import { resources } from './resources';

import type { LanguagePreference } from './config';

export {
  DEFAULT_LOCALE,
  LOCALE_DISPLAY_NAMES,
  LOCALE_ENGLISH_NAMES,
  NAMESPACES,
  SUPPORTED_LOCALES,
  resolveLocale,
} from './config';
export type { LanguagePreference, Namespace, SupportedLocale } from './config';
export { useLocale } from './use-locale';

/** Language tags reported by the device, in order of user preference. */
export function getDeviceLanguageTags(): string[] {
  return getLocales().map((locale) => locale.languageTag);
}

/**
 * Initializes the global i18next instance. Called once during app bootstrap,
 * after the persisted language preference has been rehydrated.
 */
export async function initI18n(preference: LanguagePreference): Promise<void> {
  await i18n.use(initReactI18next).init({
    resources,
    lng: resolveLocale(preference, getDeviceLanguageTags()),
    fallbackLng: DEFAULT_LOCALE,
    ns: NAMESPACES,
    defaultNS: 'common',
    interpolation: {
      // React already escapes interpolated values.
      escapeValue: false,
    },
    saveMissing: __DEV__,
    missingKeyHandler: (lngs, ns, key) => {
      logger.warn('Missing translation key', { languages: lngs, namespace: ns, key });
    },
  });
}

/** Applies a language preference to the running app (no restart required). */
export async function applyLanguagePreference(preference: LanguagePreference): Promise<void> {
  await i18n.changeLanguage(resolveLocale(preference, getDeviceLanguageTags()));
}

export default i18n;

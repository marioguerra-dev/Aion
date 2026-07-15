export const SUPPORTED_LOCALES = ['pt-BR', 'en-US'] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: SupportedLocale = 'pt-BR';

/**
 * `system` = follow the device language (resolved against SUPPORTED_LOCALES).
 * A manual choice always wins over the device language.
 */
export type LanguagePreference = SupportedLocale | 'system';

export const NAMESPACES = ['common', 'navigation', 'today', 'profile'] as const;

export type Namespace = (typeof NAMESPACES)[number];

/**
 * Endonyms shown in the language picker. Intentionally NOT translated —
 * each language is always displayed in its own language.
 */
export const LOCALE_DISPLAY_NAMES: Record<SupportedLocale, string> = {
  'pt-BR': 'Português (Brasil)',
  'en-US': 'English (United States)',
};

/**
 * English names used when describing the user's language to external systems
 * (e.g. the future AI assistant context — see docs/features/ai-assistant.md).
 */
export const LOCALE_ENGLISH_NAMES: Record<SupportedLocale, string> = {
  'pt-BR': 'Portuguese (Brazil)',
  'en-US': 'English (United States)',
};

function matchSupportedLocale(languageTag: string): SupportedLocale | undefined {
  const exact = SUPPORTED_LOCALES.find(
    (locale) => locale.toLowerCase() === languageTag.toLowerCase(),
  );
  if (exact) {
    return exact;
  }
  const language = languageTag.split('-')[0]?.toLowerCase();
  return SUPPORTED_LOCALES.find((locale) => locale.split('-')[0]?.toLowerCase() === language);
}

/**
 * Resolves the locale the app should use:
 * 1. A manual preference always wins.
 * 2. Otherwise the device languages are matched against SUPPORTED_LOCALES
 *    (exact tag first, then base language — e.g. `en-GB` → `en-US`).
 * 3. Falls back to DEFAULT_LOCALE.
 */
export function resolveLocale(
  preference: LanguagePreference,
  deviceLanguageTags: readonly string[],
): SupportedLocale {
  if (preference !== 'system') {
    return preference;
  }
  for (const tag of deviceLanguageTags) {
    const match = matchSupportedLocale(tag);
    if (match) {
      return match;
    }
  }
  return DEFAULT_LOCALE;
}

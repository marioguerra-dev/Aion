import enUsCommon from './locales/en-US/common.json';
import enUsNavigation from './locales/en-US/navigation.json';
import enUsProfile from './locales/en-US/profile.json';
import enUsToday from './locales/en-US/today.json';
import ptBrCommon from './locales/pt-BR/common.json';
import ptBrNavigation from './locales/pt-BR/navigation.json';
import ptBrProfile from './locales/pt-BR/profile.json';
import ptBrToday from './locales/pt-BR/today.json';

import type { SupportedLocale } from './config';

/**
 * Translations are bundled statically: the catalog is small and this keeps
 * startup synchronous. Revisit (lazy namespaces) only if bundle size becomes
 * a real problem.
 */
export const resources = {
  'pt-BR': {
    common: ptBrCommon,
    navigation: ptBrNavigation,
    today: ptBrToday,
    profile: ptBrProfile,
  },
  'en-US': {
    common: enUsCommon,
    navigation: enUsNavigation,
    today: enUsToday,
    profile: enUsProfile,
  },
} as const satisfies Record<SupportedLocale, Record<string, object>>;

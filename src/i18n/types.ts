import 'i18next';

import type common from './locales/pt-BR/common.json';
import type navigation from './locales/pt-BR/navigation.json';
import type profile from './locales/pt-BR/profile.json';
import type today from './locales/pt-BR/today.json';

/**
 * Types t() against the pt-BR catalog (the reference locale) so unknown keys
 * and wrong namespaces fail at compile time.
 */
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      common: typeof common;
      navigation: typeof navigation;
      today: typeof today;
      profile: typeof profile;
    };
  }
}

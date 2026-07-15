import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react-native';
import { createInstance } from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { DEFAULT_LOCALE, NAMESPACES } from '@/i18n/config';
import { resources } from '@/i18n/resources';

import type { SupportedLocale } from '@/i18n/config';
import type { i18n as I18nInstance } from 'i18next';
import type { ReactElement } from 'react';

/** Isolated i18next instance so tests never share language state. */
export function createTestI18n(locale: SupportedLocale = DEFAULT_LOCALE): I18nInstance {
  const instance = createInstance();
  void instance.use(initReactI18next).init({
    resources,
    lng: locale,
    fallbackLng: DEFAULT_LOCALE,
    ns: NAMESPACES,
    defaultNS: 'common',
    interpolation: { escapeValue: false },
  });
  return instance;
}

const safeAreaMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

interface RenderWithProvidersOptions {
  locale?: SupportedLocale;
  i18nInstance?: I18nInstance;
}

/**
 * Renders UI with the app providers (safe area, i18n and TanStack Query with
 * retries off). Async because RNTL v14's `render` is async.
 */
export async function renderWithProviders(
  ui: ReactElement,
  options: RenderWithProvidersOptions = {},
) {
  const i18nInstance = options.i18nInstance ?? createTestI18n(options.locale);
  const queryClient = new QueryClient({
    // gcTime: Infinity avoids garbage-collection timers keeping Jest alive.
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });

  const result = await render(
    <SafeAreaProvider initialMetrics={safeAreaMetrics}>
      <I18nextProvider i18n={i18nInstance}>
        <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
      </I18nextProvider>
    </SafeAreaProvider>,
  );

  return { ...result, i18nInstance, queryClient };
}

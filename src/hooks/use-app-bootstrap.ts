import { useEffect, useState } from 'react';

import { applyLanguagePreference, initI18n } from '@/i18n';
import { logger } from '@/shared/logger';
import { useSettingsStore } from '@/stores/settings-store';

/**
 * Prepares the app before the first render: rehydrates persisted settings,
 * starts i18n with the resolved locale and keeps the language in sync with
 * the user's preference from then on.
 */
export function useAppBootstrap(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      try {
        await useSettingsStore.persist.rehydrate();
        await initI18n(useSettingsStore.getState().languagePreference);
      } catch (error) {
        logger.error('App bootstrap failed', { error });
      } finally {
        if (!cancelled) {
          setReady(true);
        }
      }
    }

    void bootstrap();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(
    () =>
      useSettingsStore.subscribe((state, previous) => {
        if (state.languagePreference !== previous.languagePreference) {
          void applyLanguagePreference(state.languagePreference).catch((error: unknown) => {
            logger.error('Failed to apply language preference', { error });
          });
        }
      }),
    [],
  );

  return ready;
}

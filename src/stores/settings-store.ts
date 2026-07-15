import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { LanguagePreference } from '@/i18n/config';

interface SettingsState {
  /** `system` follows the device language; a manual choice always wins. */
  languagePreference: LanguagePreference;
  setLanguagePreference: (preference: LanguagePreference) => void;
}

export const SETTINGS_STORAGE_KEY = 'aion-settings';

/**
 * Global user settings. Zustand is reserved for state genuinely shared across
 * modules — keep screen-local state in the screens themselves.
 */
export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      languagePreference: 'system',
      setLanguagePreference: (languagePreference) => set({ languagePreference }),
    }),
    {
      name: SETTINGS_STORAGE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

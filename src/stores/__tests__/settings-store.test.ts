import AsyncStorage from '@react-native-async-storage/async-storage';

import { SETTINGS_STORAGE_KEY, useSettingsStore } from '@/stores/settings-store';

async function flushPersistence() {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

describe('settings store', () => {
  beforeEach(() => {
    useSettingsStore.setState({ languagePreference: 'system' });
  });

  it('defaults to following the device language', () => {
    expect(useSettingsStore.getState().languagePreference).toBe('system');
  });

  it('updates and persists a manual language preference', async () => {
    useSettingsStore.getState().setLanguagePreference('en-US');

    expect(useSettingsStore.getState().languagePreference).toBe('en-US');

    await flushPersistence();
    const persisted = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
    expect(persisted).toContain('en-US');
  });
});

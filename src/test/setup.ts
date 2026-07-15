// Official AsyncStorage in-memory mock.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Deterministic device locale for tests; override per test when needed.
jest.mock('expo-localization', () => ({
  getLocales: jest.fn(() => [
    {
      languageTag: 'pt-BR',
      languageCode: 'pt',
      regionCode: 'BR',
    },
  ]),
}));

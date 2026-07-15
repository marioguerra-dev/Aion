const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

module.exports = defineConfig([
  expoConfig,
  // Disables stylistic rules that would conflict with Prettier.
  prettierConfig,
  {
    ignores: ['dist/**', '.expo/**', 'coverage/**', 'node_modules/**'],
  },
  {
    rules: {
      'no-console': 'error',
    },
  },
  {
    // The logger's console transport is the single allowed console consumer.
    files: ['src/shared/logger/**'],
    rules: {
      'no-console': 'off',
    },
  },
  {
    // Calling instance methods on the i18next default export is intentional.
    files: ['src/i18n/**'],
    rules: {
      'import/no-named-as-default-member': 'off',
    },
  },
  {
    // jest.mock factories conventionally use require().
    files: ['src/test/setup.ts'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
]);

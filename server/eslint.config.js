import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['uploads/**']),
  {
    files: ['src/**/*.js', 'test/**/*.js', 'eslint.config.js'],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: {
        AbortSignal: 'readonly',
        Buffer: 'readonly',
        URL: 'readonly',
        clearTimeout: 'readonly',
        console: 'readonly',
        fetch: 'readonly',
        process: 'readonly',
        setTimeout: 'readonly',
      },
    },
    rules: {
      'no-unused-vars': ['error', { args: 'all', argsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['test/**/*.js'],
    languageOptions: { globals: { structuredClone: 'readonly' } },
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'MemberExpression[object.name=/^(test|describe|it|suite|t)$/]:matches([property.name=/^(only|skip|todo|runOnly)$/], [property.value=/^(only|skip|todo|runOnly)$/])',
          message: 'Foundation tests must run without focus, skip or TODO directives.',
        },
      ],
    },
  },
]);

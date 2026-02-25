import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parser: tseslint.parser,
    },
    rules: {
      // mirrors .prettierrc: singleQuote: true
      quotes: ['error', 'single', { avoidEscape: true }],
      // mirrors .prettierrc: jsxSingleQuote: false
      'jsx-quotes': ['error', 'prefer-double'],
      // mirrors .prettierrc: trailingComma: "all"
      'comma-dangle': ['error', 'always-multiline'],
      // mirrors .prettierrc: bracketSpacing: true
      'object-curly-spacing': ['error', 'always'],
      // mirrors .prettierrc: endOfLine: "lf"
      'linebreak-style': ['error', 'unix'],
      // mirrors .prettierrc: printWidth: 120
      'max-len': ['warn', { code: 120, ignoreUrls: true, ignoreStrings: true, ignoreTemplateLiterals: true }],
      'react-hooks/incompatible-library': 'off',
    },
  },
]);

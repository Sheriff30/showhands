import pluginVitest from '@vitest/eslint-plugin';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import { globalIgnores } from 'eslint/config';
import skipFormatting from 'eslint-config-prettier/flat';
import pluginOxlint from 'eslint-plugin-oxlint';
import pluginVue from 'eslint-plugin-vue';

export default defineConfigWithVueTs(
  { name: 'app/files-to-lint', files: ['**/*.{vue,ts}'] },
  globalIgnores(['**/dist/**', '**/coverage/**']),
  ...pluginVue.configs['flat/recommended'],
  vueTsConfigs.recommendedTypeChecked,
  {
    name: 'app/rules',
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/consistent-type-imports': 'error',
      // What `src/api` exports are plain functions kept together: none of them uses `this`.
      '@typescript-eslint/unbound-method': 'off',
      'vue/block-order': ['error', { order: ['script', 'template'] }],
      'vue/block-lang': ['error', { script: { lang: 'ts' } }],
      'vue/component-api-style': ['error', ['script-setup']],
      'vue/define-macros-order': [
        'error',
        { order: ['defineOptions', 'defineProps', 'defineModel', 'defineEmits', 'defineSlots'] },
      ],
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/multi-word-component-names': 'off',
      'vue/no-static-inline-styles': 'error',
      'vue/no-unused-refs': 'error',
      'vue/no-v-html': 'error',
      'vue/prefer-true-attribute-shorthand': 'error',
      // A prop left out is simply undefined, and the types say so.
      'vue/require-default-prop': 'off',
      'vue/v-for-delimiter-style': ['error', 'in'],
    },
  },
  {
    ...pluginVitest.configs.recommended,
    files: ['src/**/*.test.ts'],
    rules: {
      ...pluginVitest.configs.recommended.rules,
      'vitest/valid-expect': ['error', { maxArgs: 2 }],
      // Stand-ins for async functions have nothing to wait for.
      '@typescript-eslint/require-await': 'off',
    },
  },
  // These add to interfaces that a library owns.
  { files: ['**/*.d.ts'], rules: { '@typescript-eslint/consistent-type-definitions': 'off' } },
  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),
  skipFormatting,
);

import astro from 'eslint-plugin-astro';
import ts from 'typescript-eslint';

export default [
  { ignores: ['dist/', 'dist-drafts/', '.astro/', 'test-results/', 'playwright-report/'] },
  ...ts.configs.recommended,
  ...astro.configs.recommended,
];

import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const dir = new URL('./src/content/journal/', import.meta.url);
const published = readdirSync(dir).some(
  (f) => f.endsWith('.md') && /^draft: false$/m.test(readFileSync(new URL(f, dir), 'utf8')),
);
// DRAFTS=1 builds draft articles for local review and tests, into a directory that is never deployed.
const drafts = process.env.DRAFTS === '1';

export default defineConfig({
  outDir: drafts ? './dist-drafts' : './dist',
  site: 'https://jyothiprajith1323.github.io',
  trailingSlash: 'always',
  // An empty journal page stays out of the sitemap.
  integrations: [sitemap({ filter: (page) => published || drafts || !page.endsWith('/journal/') })],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
    },
  },
});

import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'src/content/journal';
const all = readdirSync(dir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const text = readFileSync(join(dir, f), 'utf8');
    return {
      slug: f.slice(0, -3),
      title: /^title: (.+)$/m.exec(text)![1]!,
      draft: !/^draft: false$/m.test(text),
    };
  });
const drafts = all.filter((a) => a.draft);
const published = all.filter((a) => !a.draft);
const preview = 'http://127.0.0.1:4322';

const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

test('production output contains no trace of any draft', () => {
  const files = walk('dist').filter((f) => /\.(html|xml)$/.test(f));
  expect(files.length).toBeGreaterThan(10);
  for (const f of files) {
    const text = readFileSync(f, 'utf8');
    for (const d of drafts) {
      expect(text, f).not.toContain(d.slug);
      expect(text, f).not.toContain(d.title);
    }
  }
});

test('feed is valid and the journal is hidden until something is published', async ({ page }) => {
  const feed = await page.request.get('/rss.xml');
  expect(feed.headers()['content-type']).toContain('xml');
  expect((await feed.text()).match(/<item>/g)?.length ?? 0).toBe(published.length);
  await page.goto('/');
  await expect(page.locator('#nav a[href="/journal/"]')).toHaveCount(published.length ? 1 : 0);
  await page.goto('/journal/');
  await expect(page.locator('h1')).toHaveCount(1);
});

test('draft preview links index, category, project and feed', async ({ page }) => {
  await page.goto(`${preview}/journal/`);
  for (const a of all)
    await expect(page.getByRole('link', { name: a.title, exact: true })).toBeVisible();
  await page.locator('.tags a').first().click();
  await expect(page.locator('h2 a').first()).toBeVisible();
  await page.goto(`${preview}/projects/termexplorer/`);
  await expect(page.getByRole('heading', { name: 'Related articles' })).toBeVisible();
  const feed = await (await page.request.get(`${preview}/rss.xml`)).text();
  expect(feed.match(/<item>/g)?.length).toBe(all.length);
});

for (const { slug } of all) {
  const url = `${preview}/journal/${slug}/`;

  test(`${slug} reads cleanly in both themes`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(url);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    }
    expect(errors).toEqual([]);
  });

  test(`${slug} fits narrow screens and has working contents`, async ({ page }) => {
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(url);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(over, `${width}px`).toBeLessThanOrEqual(0);
    }
    const targets = await page
      .locator('.toc-wide a')
      .evaluateAll((links) =>
        links.map((a) => !!document.getElementById(a.getAttribute('href')!.slice(1))),
      );
    expect(targets.length).toBeGreaterThan(2);
    expect(targets.every(Boolean)).toBe(true);
    await page.setViewportSize({ width: 390, height: 800 });
    await page.getByText('On this page').first().click();
    await expect(page.locator('.toc-small a').first()).toBeVisible();
  });
}

test('code blocks have a language label and a working copy button', async ({ page }) => {
  await page.goto(`${preview}/journal/pseudo-terminals-on-linux/`);
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (t: string) => {
          document.body.dataset['copied'] = t;
        },
      },
    });
  });
  const block = page.locator('.code').first();
  await expect(block.locator('.code-bar span')).toHaveText('c');
  await block.getByRole('button', { name: 'Copy' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-copied', /posix_openpt/);
  await expect(page.locator('#copy-status')).toHaveText('Code copied');
});

test('the contents mark the section being read', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${preview}/journal/pseudo-terminals-on-linux/`);
  const current = page.locator('.toc-wide a[aria-current]');
  await expect(current).toHaveCount(1);
  const last = page.locator('.toc-wide a').last();
  await last.click();
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await expect(last).toHaveAttribute('aria-current', 'location');
});

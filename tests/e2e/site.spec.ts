import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = [
  '/',
  '/projects/',
  '/projects/termexplorer/',
  '/projects/terminus-os/',
  '/projects/rustbound/',
  '/projects/reconai/',
  '/projects/codex-advisor/',
  '/projects/leafbaton/',
  '/projects/ridge-browser/',
  '/projects/systems-lab/',
  '/about/',
  '/experience/',
  '/resume/',
  '/contact/',
  '/journal/',
  '/404.html',
];
const widths = [320, 360, 375, 390, 414, 480, 640, 720, 768, 820, 1024, 1280, 1440, 1920, 2560];

for (const route of routes) {
  test(`${route} renders cleanly`, async ({ page, request }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    await page.goto(route);

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    expect((await page.title()).length).toBeGreaterThan(10);
    for (const sel of ['meta[name=description]', 'meta[property="og:image"]']) {
      await expect(page.locator(sel)).toHaveCount(1);
    }
    // The 404 page and an empty journal are noindex.
    if (route !== '/404.html' && route !== '/journal/') {
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
        'href',
        `https://jyothiprajith1323.github.io${route}`,
      );
    }

    const internal = await page
      .locator('a[href^="/"]')
      .evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href')!))]);
    for (const href of internal) expect((await request.get(href)).status(), href).toBe(200);
    expect(errors).toEqual([]);
  });

  test(`${route} passes axe in both themes`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme });
      await page.goto(route);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      expect(
        violations.map((v) => `${colorScheme} ${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`),
      ).toEqual([]);
    }
  });

  test(`${route} has no horizontal overflow`, async ({ page }) => {
    await page.goto(route);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(extra, `width ${width}`).toBeLessThanOrEqual(0);
    }
  });
}

test('theme follows the system, toggles and persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await bg()).toBe('rgb(17, 17, 17)');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  // The reveal transition applies the theme in its own frame.
  await expect.poll(bg).toBe('rgb(240, 240, 237)');
  await page.goto('/about/');
  expect(await bg()).toBe('rgb(240, 240, 237)');
  await page.reload();
  expect(await bg()).toBe('rgb(240, 240, 237)');
  await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible();
});

test('mobile menu works from the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  const about = page.getByRole('navigation').getByRole('link', { name: 'About' });
  await expect(about).toBeHidden();
  await menu.press('Enter');
  await expect(about).toBeVisible();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(about).toBeHidden();
  await expect(menu).toBeFocused();
  await menu.click();
  await about.click();
  await expect(page).toHaveURL('/about/');
});

test('skip link is the first focus stop', async ({ page, browserName }) => {
  // WebKit only tabs to links with Alt held.
  await page.goto('/');
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
});

test('navigation and content work without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 375, height: 800 },
  });
  await page.goto('/');
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Work' })).toBeVisible();
  await page.close();
});

test('unknown address serves the custom 404', async ({ page }) => {
  const response = await page.goto('/nope/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('404');
});

test('sitemap, robots and social image exist', async ({ request }) => {
  for (const path of [
    '/sitemap-index.xml',
    '/robots.txt',
    '/favicon.svg',
    '/images/social-preview.png',
  ]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test('resume prints dark ink on white, even from a dark system theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', media: 'print' });
  await page.goto('/resume/');
  const colors = await page.evaluate(() => {
    const style = getComputedStyle(document.body);
    return [style.color, style.backgroundColor];
  });
  expect(colors).toEqual(['rgb(0, 0, 0)', 'rgb(255, 255, 255)']);
  await expect(page.locator('header')).toBeHidden();
});

test('flagship shows a described capture and its release', async ({ page }) => {
  await page.goto('/projects/');
  const lead = page.locator('article.lead');
  await expect(lead.getByRole('link', { name: /Release v1\.1\.0/ })).toHaveAttribute(
    'href',
    'https://github.com/jyothiprajith1323/TermExplorer/releases/tag/v1.1.0',
  );
  const img = lead.getByRole('img');
  await expect(img).toHaveAttribute('alt', /TermExplorer/);
  await expect
    .poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0))
    .toBe(true);
});

test('every image has alternative text and explicit dimensions', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const bad = await page
      .locator('img')
      .evaluateAll((imgs) =>
        imgs
          .filter(
            (i) => !i.hasAttribute('alt') || !i.getAttribute('width') || !i.getAttribute('height'),
          )
          .map((i) => i.outerHTML),
      );
    expect(bad, route).toEqual([]);
  }
});

test('lists every project and serves the resume PDF', async ({ page, request }) => {
  await page.goto('/projects/');
  for (const name of [
    'TermExplorer',
    'Terminus-OS',
    'Rustbound',
    'ReconAI',
    'Zolqari (formerly Codex Advisor)',
    'Leafbaton',
    'Ridge Browser',
    'SYSTEMS.LAB',
  ])
    await expect(page.getByRole('heading', { level: 3, name })).toBeVisible();
  const pdf = await request.get('/resume.pdf');
  expect(pdf.headers()['content-type']).toContain('pdf');
});

import { expect, test, type Page } from '@playwright/test';

const watchTransition = (page: Page) =>
  page.addInitScript(() => {
    addEventListener('pagereveal', (e) => {
      document.documentElement.dataset['vt'] = String(
        !!(e as Event & { viewTransition?: unknown }).viewTransition,
      );
    });
  });

test('navigation uses a view transition with unique names, and history still works', async ({
  page,
}) => {
  await watchTransition(page);
  await page.goto('/projects/');
  const names = await page.evaluate(() =>
    [...document.querySelectorAll('*')]
      .map((el) => getComputedStyle(el).viewTransitionName)
      .filter((n) => n && n !== 'none'),
  );
  expect(new Set(names).size).toBe(names.length);
  await page.getByRole('link', { name: 'Codex Advisor', exact: true }).click();
  await expect(page).toHaveURL(/codex-advisor/);
  await expect(page.locator('h1')).toContainText('Codex Advisor');
  await page.goBack();
  await expect(page).toHaveURL(/projects\/$/);
});

test('reduced motion turns page transitions off', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await watchTransition(page);
  await page.goto('/');
  await page.goto('/about/');
  await page.locator('#nav a[href="/experience/"]').click();
  await expect(page).toHaveURL(/experience/);
  await expect(page.locator('html')).not.toHaveAttribute('data-vt', 'true');
});

test('back to top returns to the start of the page', async ({ page }) => {
  await page.goto('/about/');
  await page.getByRole('link', { name: 'Back to top' }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test('command menu opens by keyboard, filters, navigates and restores focus', async ({ page }) => {
  await page.goto('/about/');
  const open = page.getByRole('button', { name: 'Open command menu' });
  await open.focus();
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog', { name: 'Command menu' });
  await expect(dialog).toBeVisible();
  await expect(page.getByLabel('Filter commands')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  await page.keyboard.type('codex');
  await expect(page.getByRole('status').filter({ hasText: '1 result' })).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await expect(dialog.getByRole('link', { name: /Codex Advisor/ })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/codex-advisor/);
});

test('command menu switches theme and keeps it across pages', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/about/');
  await page.keyboard.press('Control+k');
  await page.getByRole('button', { name: /Switch color theme/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/experience/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('startup sequence plays once per session, never blocks and always ends', async ({ page }) => {
  await page.goto('/');
  const screen = page.locator('.boot-screen');
  await expect(page.locator('html')).toHaveClass(/boot/);
  await page.getByRole('link', { name: 'Explore my work' }).click({ timeout: 5000 });
  await expect(page).toHaveURL(/projects/);
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/boot/);
  await expect(screen).toBeHidden();
});

test('startup sequence removes itself', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.boot-screen')).toBeHidden({ timeout: 4000 });
});

test('reduced motion skips startup and pointer effects', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/boot/);
  await page.locator('.art').hover();
  await expect(page.locator('.art circle.hot')).toHaveCount(0);
});

test('the hero mark answers the pointer and settles when it leaves', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('.boot-screen')).toBeHidden({ timeout: 4000 });
  await page.locator('.art svg').first().hover();
  await expect(page.locator('.art circle.hot')).toHaveCount(1);
  await page.mouse.move(5, 5);
  await expect(page.locator('.art circle.hot')).toHaveCount(0);
});

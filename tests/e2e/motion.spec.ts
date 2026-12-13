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

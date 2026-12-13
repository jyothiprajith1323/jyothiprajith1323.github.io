import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4321' },
  webServer: [
    {
      // --ignore-lock stops Astro from daemonizing when it thinks an agent launched it.
      command: 'npm run preview -- --host 127.0.0.1 --port 4321 --ignore-lock',
      url: 'http://127.0.0.1:4321',
      reuseExistingServer: !process.env['CI'],
    },
    {
      // Draft articles, for testing article pages that are not published.
      command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4322 --ignore-lock',
      env: { DRAFTS: '1' },
      url: 'http://127.0.0.1:4322',
      timeout: 180_000,
      reuseExistingServer: !process.env['CI'],
    },
  ],
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'webkit', use: devices['Desktop Safari'] },
  ],
});

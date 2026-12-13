// Regenerates public/resume.pdf from the built /resume/ page. Run `npm run build` first.
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';

const url = 'http://127.0.0.1:4329/resume/';
const server = spawn(
  'npx',
  ['astro', 'preview', '--host', '127.0.0.1', '--port', '4329', '--ignore-lock'],
  { stdio: 'ignore', detached: true },
);
try {
  for (let i = 0; i < 100 && !(await fetch(url).catch(() => null))?.ok; i++)
    await new Promise((r) => setTimeout(r, 200));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(url);
  // Relative links would point at localhost inside the file.
  await page.evaluate(() => {
    for (const a of document.querySelectorAll('a[href^="/"]'))
      a.setAttribute('href', `https://jyothiprajith1323.github.io${a.getAttribute('href')}`);
  });
  await page.pdf({
    path: 'public/resume.pdf',
    format: 'A4',
    margin: { top: '12mm', bottom: '12mm', left: '14mm', right: '14mm' },
  });
  await browser.close();
} finally {
  process.kill(-server.pid);
}

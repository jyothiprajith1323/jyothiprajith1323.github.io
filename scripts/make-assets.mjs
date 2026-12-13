// Regenerates public/favicon.svg and public/images/social-preview.png.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const rows = ['..#.###.', '..#.#..#', '..#.#..#', '..#.###.', '#.#.#...', '###.#..r'];
const dots = (ink) =>
  rows
    .flatMap((row, y) =>
      [...row].map((c, x) =>
        c === '.'
          ? ''
          : `<circle cx="${x * 10 + 5}" cy="${y * 10 + 5}" r="4.4" fill="${c === 'r' ? '#d71920' : ink}"/>`,
      ),
    )
    .join('');

writeFileSync(
  'public/favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -16 92 92"><rect x="-6" y="-16" width="92" height="92" rx="18" fill="#181818"/>${dots('#f5f5f2')}</svg>\n`,
);

const font = (file) =>
  `data:font/woff2;base64,${readFileSync(`node_modules/@fontsource/${file}`).toString('base64')}`;
const html = `<style>
@font-face{font-family:D;src:url(${font('doto/files/doto-latin-800-normal.woff2')})}
@font-face{font-family:M;src:url(${font('jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2')})}
body{margin:0;width:1200px;height:630px;background:#111;color:#f5f5f2;font:26px M;padding:72px;box-sizing:border-box}
h1{font:800 138px/1 D;margin:40px 0}svg{position:absolute;right:72px;top:72px}p{color:#c4c4c0}
</style><svg width="208" viewBox="0 0 80 60">${dots('#f5f5f2')}</svg>
<p>jyothiprajith1323.github.io</p><h1>Jyothi<br>Prajith.</h1><p>Systems Software · Rust · C · Linux · Developer Tools</p>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/images/social-preview.png' });
await browser.close();

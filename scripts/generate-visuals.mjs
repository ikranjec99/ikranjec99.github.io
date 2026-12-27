import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { browserOptions } from './browser.mjs';

// Render the existing procedural art to a small, transparent no-JS poster.
const browser = await chromium.launch({ ...browserOptions(), headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent('<canvas id="poster"></canvas>');
  await page.addScriptTag({ content: await readFile('src/scripts/system-scene.js', 'utf8') });
  const posters = await page.evaluate(`(() => {
    const canvas = document.getElementById('poster');
    const renderer = canvasRenderer(canvas);
    function render(width, height) {
      renderer.resize(width, height);
      renderer.draw({ ...INITIAL, clock: 0, active: null });
      return canvas.toDataURL('image/webp', .84);
    }
    return { desktop: render(800, 770), mobile: render(480, 462) };
  })()`);
  await writeFile('public/system-architecture.webp', Buffer.from(posters.desktop.split(',')[1], 'base64'));
  await writeFile('public/system-architecture-mobile.webp', Buffer.from(posters.mobile.split(',')[1], 'base64'));

  const logo = 'data:image/svg+xml;base64,' + (await readFile('public/favicon.svg')).toString('base64');
  const apple = await page.evaluate(async (src) => {
    const canvas = document.createElement('canvas');canvas.width=canvas.height=180;
    const ctx = canvas.getContext('2d');ctx.fillStyle='#22213a';ctx.fillRect(0,0,180,180);
    const icon = new Image();icon.src=src;await icon.decode();ctx.drawImage(icon,0,0,180,180);
    return canvas.toDataURL('image/png');
  }, logo);
  await writeFile('public/apple-touch-icon.png', Buffer.from(apple.split(',')[1], 'base64'));

  const poster = posters.desktop;
  const fontUrl = new URL(import.meta.resolve('@fontsource-variable/inter/files/inter-latin-standard-normal.woff2'));
  const font = (await readFile(fontUrl)).toString('base64');
  await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
    @font-face{font-family:Inter;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
    *{box-sizing:border-box}body{margin:0;background:#080b16;color:#eef0fc;font-family:Inter,sans-serif}
    .card{position:relative;width:1200px;height:630px;display:grid;grid-template-columns:1.04fr .96fr;align-items:center;padding:68px;overflow:hidden;background:radial-gradient(ellipse at 82% 35%,#30284f,transparent 58%),radial-gradient(ellipse at 4% 95%,#162337,transparent 48%),#080b16}
    .copy{position:relative;z-index:1}.brand{display:flex;align-items:center;gap:14px;color:#b3a5ff;font-size:21px;font-weight:650;margin-bottom:44px}.mark{width:52px;height:52px;display:block}
    h1{font-size:66px;line-height:1.02;letter-spacing:-.06em;margin:0 0 18px;font-weight:740}h2{font-size:29px;letter-spacing:-.025em;line-height:1.25;color:#b3a5ff;margin:0;font-weight:600}.stack{font-size:22px;color:#a6b0ca;line-height:1.5;margin:24px 0 0}.url{position:absolute;bottom:40px;left:68px;font-size:18px;color:#a6b0ca}.rule{position:absolute;bottom:80px;left:68px;right:68px;height:1px;background:#34314c}.scene{width:560px;height:539px;object-fit:contain;position:absolute;right:24px;top:24px}
  </style></head><body><main class="card"><div class="copy"><div class="brand"><img class="mark" src="${logo}" alt="">Software engineering</div><h1>Ivan Kranjec</h1><h2>Full-stack Software Engineer</h2><p class="stack">.NET · C# · React · TypeScript</p></div><img class="scene" src="${poster}" alt="Layered system architecture"><div class="rule"></div><span class="url">ikranjec99.github.io</span></main></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'public/social-preview.png' });
} finally {
  await browser.close();
}

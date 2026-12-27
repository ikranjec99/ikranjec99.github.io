import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const widths = [320, 390, 480, 600, 720, 768, 801, 1024, 1440, 2560];
for (const width of widths) {
  test(`responsive homepage and experience at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/about/']) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('main h1')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      await expect(page.locator('header a[href*="github.com"], header a[href*="linkedin.com"], footer a[href*="github.com"], footer a[href*="linkedin.com"]')).toHaveCount(0);
      await expect(page.locator('#contact .contact-actions a')).toHaveCount(2);
      if (width <= 800) {
        await expect(page.locator('.mobile-nav')).toBeVisible();
        await page.locator('.mobile-nav summary').click();
        await expect(page.locator('.mobile-nav nav')).toBeVisible();
        expect(await page.locator('.mobile-nav nav').evaluate(el => el.getBoundingClientRect().right <= innerWidth)).toBe(true);
        await page.keyboard.press('Escape');
        await expect(page.locator('.mobile-nav nav')).not.toBeVisible();
      } else {
        await expect(page.locator('.desktop-nav')).toBeVisible();
      }
      if (path === '/') {
        await expect(page.locator('.career-fact')).toHaveCount(3);
        // Reduced-motion and mobile visitors should see the ready-made poster
        // before any expensive rendering context is created.
        await expect(page.locator('[data-system-poster]')).toBeVisible();
        await expect(page.locator('[data-system-fallback]')).toBeHidden();
        const columns = await page.locator('.career-snapshot').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
        expect(columns).toBe(width <= 720 ? 1 : 3);
        await expect(page.locator('[data-stack-explorer]')).toHaveAttribute('data-enhanced', 'true');
        const tabs = page.getByRole('tab');
        // Every toolkit category must fit, including long labels on narrow phones.
        for (const tab of await tabs.all()) {
          await tab.click();
          await expect(tab).toHaveAttribute('aria-selected', 'true');
          await expect(page.getByRole('tabpanel')).toHaveCount(1);
          expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
        }
      }
    }
  });
}

test('navigation stays on the relevant page and tracks contact', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/about/');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(nav.getByRole('link', { name: 'Experience' })).toHaveAttribute('aria-current', 'location');
  await nav.getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/about\/#contact$/);
  await expect(nav.getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'location');
  await nav.getByRole('link', { name: 'Toolkit' }).click();
  await expect(page).toHaveURL(/\/#stack$/);
  await expect(nav.getByRole('link', { name: 'Toolkit' })).toHaveAttribute('aria-current', 'location');
});

test('toolkit keyboard navigation and interactive architecture', async ({ page }) => {
  const threeRequests = [];
  page.on('request', request => { if (request.url().includes('/three-engine.')) threeRequests.push(request.url()); });
  await page.goto('/');
  await expect(page.locator('[data-system-poster]')).toBeVisible();
  await expect(page.locator('[data-system-fallback]')).toBeHidden();
  expect(threeRequests).toEqual([]);
  const tab = page.getByRole('tab', { name: /^Backend/ });
  await tab.focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('tab', { name: /^Frontend/ })).toBeFocused();
  await expect(page.getByRole('tab', { name: /^Frontend/ })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(page.getByRole('tab', { name: /^AI-assisted engineering/ })).toBeFocused();
  await page.keyboard.press('Home');
  await expect(tab).toBeFocused();
  const stage = page.getByRole('group', { name: 'Interactive layered system architecture' });
  await stage.focus();
  const canvas = page.locator('[data-system-fallback]');
  await expect(canvas).toBeVisible();
  await expect(page.locator('[data-system-poster]')).toBeHidden();
  const before = await canvas.evaluate(el => el.toDataURL());
  await page.keyboard.press('ArrowRight');
  expect(await canvas.evaluate(el => el.toDataURL())).not.toBe(before);
  expect(threeRequests).toEqual([]); // Reduced motion still enables rotation without importing WebGL.
});

test('no JavaScript: poster, content and full toolkit remain available', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('[data-system-poster]')).toBeVisible();
    await expect.poll(() => page.locator('[data-system-poster]').evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
    await expect(page.locator('.stack-panel:visible')).toHaveCount(7);
    await expect(page.getByRole('heading', { name: 'Experience.' })).toBeVisible();
  } finally { await context.close(); }
});

test('SEO metadata, share image and no public CV download', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://ikranjec99.github.io/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://ikranjec99.github.io/social-preview.png');
  expect((await request.get('/social-preview.png')).ok()).toBe(true);
  expect((await request.get('/sitemap.xml')).ok()).toBe(true);
  expect((await request.get('/favicon.svg')).ok()).toBe(true);
  expect((await request.get('/apple-touch-icon.png')).ok()).toBe(true);
  const desktopPoster = await request.get('/system-architecture.webp');
  const mobilePoster = await request.get('/system-architecture-mobile.webp');
  expect(desktopPoster.ok()).toBe(true);
  expect(mobilePoster.ok()).toBe(true);
  expect((await desktopPoster.body()).length).toBeLessThan(180_000);
  expect((await mobilePoster.body()).length).toBeLessThan(100_000);
  expect((await request.get('/ivan-kranjec-cv.pdf')).status()).toBe(404);
  expect((await request.get('/cv/')).status()).toBe(404);
});

test('local variable font is preloaded and Croatian glyphs load on demand', async ({ page, request }) => {
  const fontRequests = new Set();
  page.on('request', req => {
    if (req.url().endsWith('.woff2')) fontRequests.add(req.url());
  });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const preload = page.locator('link[rel="preload"][as="font"]');
  await expect(preload).toHaveCount(1);
  await expect(preload).toHaveAttribute('crossorigin', 'anonymous');
  const latinUrl = await preload.evaluate(link => link.href);
  expect([...fontRequests]).toEqual([latinUrl]);
  expect(latinUrl).toContain('inter-latin-standard-normal');
  const latin = await request.get(latinUrl);
  expect(latin.ok()).toBe(true);
  expect((await latin.body()).length).toBeLessThan(80_000);

  const loaded = await page.evaluate(async () => {
    const faces = await document.fonts.load('600 18px Inter', 'ČĆĐŠŽčćđšž');
    return faces.map(face => ({ status: face.status, weight: face.weight }));
  });
  expect(loaded).toEqual([{ status: 'loaded', weight: '100 900' }]);
  const extendedUrl = [...fontRequests].find(url => url.includes('inter-latin-ext-standard-normal'));
  expect(extendedUrl).toBeDefined();
  const extended = await request.get(extendedUrl);
  expect(extended.ok()).toBe(true);
  expect((await extended.body()).length).toBeLessThan(140_000);
  expect((await request.get('/fonts/InterVariable.woff2')).status()).toBe(404);
});

test('employer progression and professional recognition', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.timeline-employer')).toHaveCount(2);
  await expect(page.locator('.timeline-row')).toHaveCount(4);
  await expect(page.locator('.profile-recognition')).toContainText('BipStar');
  await page.goto('/about/');
  await expect(page.locator('.resume-group')).toHaveCount(2);
  await expect(page.locator('.resume-item')).toHaveCount(4);
  await expect(page.locator('.recognition')).toContainText('Q3 2026');
});

test('custom 404 recovers gracefully from removed pages', async ({ page }) => {
  const response = await page.goto('/blog/previous-article/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page is no longer available.');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await page.getByRole('link', { name: 'Return home' }).click();
  await expect(page).toHaveURL(/\/$/);
});

for (const path of ['/', '/about/', '/404.html']) {
  test(`accessibility scan: ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
  });
}

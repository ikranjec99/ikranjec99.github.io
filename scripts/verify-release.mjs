import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, resolve, sep } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const site = 'https://ikranjec99.github.io';
const pages = new Map([
  ['/', { path: 'index.html', markers: ['data-system-poster', 'data-stack-explorer', 'timeline-employer', 'BipStar'] }],
  ['/about/', { path: 'about/index.html', markers: ['resume-group', 'Q3 2026'] }],
]);
const retiredRoutes = ['/cv/', '/ivan-kranjec-cv.pdf', '/blog/', '/blog/previous-article/', '/work/', '/projects/'];
const requiredAssets = new Map([
  ['favicon.svg', 10_000], ['apple-touch-icon.png', 25_000],
  ['system-architecture.webp', 180_000], ['system-architecture-mobile.webp', 100_000],
  ['social-preview.png', 750_000], ['profile-picture.webp', 100_000],
  ['robots.txt', 10_000], ['sitemap.xml', 10_000], ['fonts/OFL.txt', 15_000],
]);

// Never print the personal data itself in terminal logs or CI reports.
function verifyPrivacy(html, label) {
  const decoded = html.replace(/&#(x[\da-f]+|\d+);/gi, (original, entity) => {
    const value = entity[0].toLowerCase() === 'x' ? Number.parseInt(entity.slice(1), 16) : Number(entity);
    return value <= 0x10ffff ? String.fromCodePoint(value) : original;
  }).replace(/&commat;/gi, '@');
  assert(!/\b(?:mailto|tel)\s*:/i.test(decoded), `${label}: direct contact link found`);
  assert(!/[\w.%+-]+@[\w.-]+\.[a-z]{2,}/i.test(decoded), `${label}: email address found`);
  assert(!/\+385(?:[\s().-]*\d){7,12}/.test(decoded), `${label}: phone number found`);
  assert(!/\b(?:href|src)\s*=\s*["'][^"']*\.(?:pdf|docx?|vcf|odt)(?:[?#][^"']*)?["']/i.test(decoded), `${label}: document link found`);
}

function verifyPage(html, route) {
  verifyPrivacy(html, route);
  assert(html.includes('Ivan Kranjec'), `${route}: identity missing`);
  assert(html.includes(`href="${site}${route}"`), `${route}: canonical URL missing`);
  for (const marker of pages.get(route).markers) assert(html.includes(marker), `${route}: expected portfolio content missing`);
}

function verifyNotFound(html) {
  verifyPrivacy(html, '404 page');
  assert(html.includes('This page is no longer available'), 'Custom 404 content missing');
  assert(html.includes('noindex, follow'), '404 must not be indexed');
}

function verifySitemap(xml) {
  const urls = Array.from(xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g), match => match[1]);
  assert.deepEqual(urls.sort(), [...pages.keys()].map(route => site + route).sort(), 'Sitemap must list only the current pages');
}

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? listFiles(path) : path;
  }));
  return nested.flat();
}

async function verifyDist() {
  const root = resolve('dist');
  const files = (await listFiles(root)).map(path => relative(root, path).split(sep).join('/'));
  assert.deepEqual(files.filter(path => path.endsWith('.html')).sort(), ['404.html', ...Array.from(pages.values(), page => page.path)].sort(), 'Unexpected generated HTML route');
  assert(!files.some(path => /\.(?:pdf|docx?|vcf|odt|rtf)$/i.test(path) || /^(?:cv|blog|blogs|projects|work)\//i.test(path)), 'Retired content or private document found in release');
  for (const [route, page] of pages) verifyPage(await readFile(join(root, page.path), 'utf8'), route);
  verifyNotFound(await readFile(join(root, '404.html'), 'utf8'));
  for (const [asset, maxBytes] of requiredAssets) {
    const size = (await stat(join(root, asset))).size;
    assert(size > 0 && size <= maxBytes, `${asset}: invalid size or budget exceeded`);
  }
  verifySitemap(await readFile(join(root, 'sitemap.xml'), 'utf8'));

  const fonts = files.filter(path => path.endsWith('.woff2'));
  assert.equal(fonts.length, 2, 'Only the two Inter subsets should be published');
  for (const [subset, budget] of [['inter-latin-standard-normal', 80_000], ['inter-latin-ext-standard-normal', 140_000]]) {
    const file = fonts.find(path => path.startsWith(`astro/${subset}.`));
    assert(file, `${subset}: compiled font missing`);
    assert((await stat(join(root, file))).size <= budget, `${subset}: font budget exceeded`);
  }
  // The SVG optimizer uses temporarily overridden selector dependencies. Test a
  // real stylesheet query in addition to the static build, which may not invoke
  // SVGO when every existing image is already pre-rendered.
  const { optimize } = await import('svgo');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><style>g .mark { fill: #b3a5ff }</style><g><rect class="mark" width="24" height="24"/></g></svg>';
  const { data } = optimize(svg, { multipass: true });
  assert(data.startsWith('<svg') && data.includes('#b3a5ff'), 'SVG optimizer selector compatibility check failed');
  console.log('Release artifact verified: 2 indexable pages, custom 404, privacy, required assets, sitemap, font budgets, and SVG optimizer compatibility.');
}

async function verifyDeployment(base) {
  const root = new URL(base.endsWith('/') ? base : `${base}/`);
  assert(['https:', 'http:'].includes(root.protocol), 'Deployment URL must be HTTP(S)');
  async function get(path, status = 200) {
    const response = await fetch(new URL(path.replace(/^\//, ''), root), { signal: AbortSignal.timeout(10_000), cache: 'no-store' });
    assert.equal(response.status, status, `${path}: unexpected HTTP status`);
    return response;
  }
  for (const route of pages.keys()) {
    const html = await (await get(route)).text();
    verifyPage(html, route);
    const font = html.match(/<link[^>]+rel="preload"[^>]+href="([^"]*inter-latin-standard-normal\.[^"]+\.woff2)"/i)?.[1];
    assert(font, `${route}: font preload missing`);
    assert((await (await get(font)).arrayBuffer()).byteLength <= 80_000, `${route}: font budget exceeded`);
  }
  for (const [asset, maxBytes] of requiredAssets) {
    const response = await get(asset);
    const size = (await response.arrayBuffer()).byteLength;
    assert(size > 0 && size <= maxBytes, `${asset}: invalid size or budget exceeded`);
  }
  verifySitemap(await (await get('sitemap.xml')).text());
  for (const route of retiredRoutes) verifyNotFound(await (await get(route, 404)).text());
  console.log('Deployment verified: public pages, local assets, privacy, sitemap, and retired routes.');
}

const urlIndex = process.argv.indexOf('--url');
try {
  if (urlIndex === -1) {
    await verifyDist();
  } else {
    const url = process.argv[urlIndex + 1];
    assert(url, '--url requires a deployment URL');
    // GitHub Pages may take a short time to serve the new artifact everywhere.
    const attempts = process.argv.includes('--once') ? 1 : 6;
    for (let attempt = 1; attempt <= attempts; attempt++) {
      try {
        await verifyDeployment(url);
        break;
      } catch (error) {
        if (attempt === attempts) throw error;
        console.log(`Deployment check attempt ${attempt}/${attempts} did not pass; retrying shortly.`);
        await delay(10_000);
      }
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

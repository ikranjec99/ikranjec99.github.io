# Ivan Kranjec — Portfolio

A CV-focused software engineering portfolio built with Astro, TypeScript, and native CSS, featuring professional experience, education, and an interactive technology explorer.

[Live portfolio](https://ikranjec99.github.io/)

## Local development

Use Node.js 26 LTS to match the GitHub Pages build environment.

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Content

- `src/config/home.ts` — Professional summary and home page metadata
- `src/config/about.ts` — Work experience, education, and languages
- `src/config/technologies.ts` — Technology categories and skills
- `src/config/shared.ts` — Identity, navigation, and professional links

The portfolio is a responsive static website deployed to GitHub Pages. Professional experience, skills and education are sourced from the CV. Completed years of full-time experience are calculated at build time from September 2021. The interactive layered system architecture displays its pre-rendered artwork immediately, then initializes a drawing context when the visitor interacts. Capable desktop devices progressively load the locally bundled, pinned Three.js renderer; mobile, data-saving, and reduced-motion visitors use an on-demand Canvas projection. Without JavaScript the artwork remains available. Animation pauses off-screen and on constrained devices.

## Browser checks

```bash
npx playwright install chromium firefox webkit
npm run build
npm run test:site
npm run lighthouse
npm run audit:dependencies
```

The website does not publish a downloadable CV or private contact information. To update the architecture poster and social sharing image, run `npm run generate:visuals` before building. The checked-in images keep local development functional without a browser download.

Inter is self-hosted via the pinned Fontsource variable-font package. The build includes only Latin and Latin Extended (including Croatian characters), preserving variable weight and optical sizing. The main Latin subset is preloaded; Latin Extended is downloaded only when its characters are needed. Both assets receive content-hashed filenames from the build. The font license is included in `public/fonts/OFL.txt`.

GitHub Actions runs responsive, keyboard, progressive-enhancement, accessibility, and metadata checks in Chromium, Firefox, and WebKit. It also runs Lighthouse CI against the built homepage and experience page, with locally stored reports and performance budgets, and a separate audit that fails when high or critical dependency issues are reported. Run `npm run test:chromium` for a quicker local regression check. The custom `404.html` handles retired project/blog URLs without restoring those pages.

## Release checks

```bash
npm run build
npm run verify:dist
npm run test:site
npm run lighthouse
npm run audit:dependencies
npm run audit:privacy-history
```

The artifact verifier checks the generated pages, sitemap, public asset budgets, and absence of direct contact details, private documents, and retired sections. It also exercises SVGO with a styled SVG. Temporary, scoped npm overrides pin the patched CSS selector and DOM utilities in SVGO's dependency tree while its upstream package ranges remain unpatched. Review and remove these overrides once compatible upstream versions are released, then rerun the dependency audit and release checks. The history auditor is separate and read-only; it reports historical contact matches and affected refs without printing addresses. Review its findings privately before any history cleanup.

The deployment workflow waits for the full reusable quality workflow and only deploys from `master`. It verifies the artifact before publishing, then checks the public Pages URL, including the custom 404 response for retired routes. To verify an existing deployment manually, run `npm run verify:deployment`. Weekly Dependabot updates for npm and GitHub Actions will begin once the configuration reaches the default branch. Review updates through CI; they are not automatically merged.

## Links

- [GitHub](https://github.com/ikranjec99)
- [LinkedIn](https://www.linkedin.com/in/ikranjec99)

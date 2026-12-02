# Site validation and browser QA

The project is a static HTML/CSS/JavaScript site. The public voicebank catalogue data is maintained in `assets/js/main.js`.

## Generate the sitemap

```sh
node scripts/generate-sitemap.mjs
```

This generates `sitemap.xml` from the four public directory pages and all public voicebank records in the catalogue.

## Validate links and canonical declarations

```sh
node scripts/validate-site.mjs
```

Checks required page metadata, unique titles/descriptions/canonicals, duplicate HTML IDs, local file references, voicebank record IDs, sitemap coverage, and the robots.txt sitemap reference.

## Run Chromium accessibility and responsive QA

Install Node dependencies and Chromium, then run:

```sh
npm install --no-save playwright @axe-core/playwright
npx playwright install chromium
node scripts/browser-qa.mjs
```

The browser suite exercises every public route at 1440px desktop and 390px mobile widths, checks keyboard access to the skip link, page overflow, JavaScript errors and local 404s, and runs axe-core against WCAG 2.2 AA. Screenshots and a JSON report are written to `qa-artifacts/`.

The GitHub Actions workflow `.github/workflows/browser-qa.yml` runs these checks on pushes and pull requests and uploads the visual QA artifacts.

# Playwright SDET Framework (Portfolio Sample)

A sample test automation framework in **Playwright + TypeScript**, demonstrating the patterns I use as a Lead SDET:

- Page Object Model with reusable components
- Custom fixtures for test data and authenticated state
- UI tests and API tests (Playwright request context) in one suite
- Data-driven tests, parallel execution, and trace/video on failure
- GitHub Actions CI with HTML reporting

> Portfolio sample code written for demonstration. It tests the public Playwright demo site (playwright.dev) and a public test API — it contains no employer code or data.

## Run it
```bash
npm install
npx playwright install --with-deps chromium
npm test          # UI + API tests
npm run test:ui   # UI only
npm run test:api  # API only
npm run report    # open the HTML report
```

## Structure
```
pages/      Page objects (POM)
tests/      UI specs
tests/api/  API specs
fixtures/   Custom Playwright fixtures
.github/workflows/  CI pipeline
```

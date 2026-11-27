# Playwright + TypeScript test framework

[![tests](https://github.com/eageordie/playwright-ts-framework/actions/workflows/tests.yml/badge.svg)](https://github.com/eageordie/playwright-ts-framework/actions/workflows/tests.yml)

UI and API test automation framework. The UI suite covers a demo e-commerce shop
([saucedemo.com](https://www.saucedemo.com)), the API suite covers a public REST API
([dummyjson.com](https://dummyjson.com)).

## Stack

- Playwright Test, TypeScript
- Page Object Model for UI, typed API clients for REST
- Custom fixtures (pages, API clients, logged-in state)
- Allure and Playwright HTML reports
- GitHub Actions: API + Chromium / Firefox / WebKit in parallel jobs, nightly run on weekdays

## What is covered

**UI**
- login: valid user, locked user, wrong credentials, required fields, access without a session
- products: sorting by name and price, cart badge, cart kept after reload
- checkout: full order, item total / tax / total calculation, required customer fields

**API**
- auth: login, JWT, access with and without a token
- products: pagination, schema and types, 404, search, category filter, create / update / delete
- carts: totals calculated from catalogue prices and quantities, carts by user, unknown user

## Project structure

```
src/
  pages/      page objects (BasePage, LoginPage, InventoryPage, CartPage, CheckoutPage)
  api/        API clients and response types
  fixtures/   test fixtures: pages, API clients, logged-in user
  data/       test users, customers, products
tests/
  ui/         UI specs
  api/        API specs
.github/workflows/tests.yml
```

## Running locally

```bash
npm ci
npx playwright install

npm test              # everything
npm run test:api      # API only
npm run test:ui       # UI in three browsers
npm run test:smoke    # tests tagged @smoke
npx playwright test --project=chromium --headed
```

Reports:

```bash
npm run report         # Playwright HTML report
npm run allure:report  # Allure (needs Java)
```

On failure the run keeps a screenshot, video and Playwright trace
(`npx playwright show-trace test-results/<test>/trace.zip`).

Base URLs and demo credentials can be overridden with environment variables:
`UI_BASE_URL`, `API_BASE_URL`, `UI_PASSWORD`, `API_USERNAME`, `API_PASSWORD`.

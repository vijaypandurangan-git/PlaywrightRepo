# Playwright Framework Showcase (JavaScript)

## Project Purpose
This repository is a **framework design showcase** for Quality Engineering interviews and portfolio demonstrations.
It intentionally focuses on architecture, maintainability, and clean automation patterns using [automationexercise.com](https://automationexercise.com), rather than high test volume.

## Tech Stack
- Playwright + Playwright Test Runner
- JavaScript (CommonJS)
- dotenv for environment management
- Playwright `request.newContext()` for API layer
- ESLint + Prettier
- HTML reporting

## Framework Philosophy
- Keep the framework simple, readable, and maintainable.
- Use lightweight action-oriented Page Objects.
- Keep assertions in test files, not inside POMs.
- Centralize test data in JSON for clarity and scalability.
- Prefer explicit fixtures for repeated setup patterns.

## Folder Structure
```text
.
├── .github/
│   └── workflows/
├── api/
├── config/
├── fixtures/
├── pages/
├── test-data/
├── tests/
├── utils/
├── Dockerfile
├── eslint.config.js
├── playwright.config.js
└── package.json
```

## Implemented Scenarios (Only 4)
1. Register User
2. Login User
3. Search Product
4. Add Products to Cart

## Key Design Decisions
- **Environment config** is loaded via `config/env.js` and `.env`.
- **Custom fixtures** provide:
  - `loggedInUser`: reusable authenticated user setup
  - `apiContext`: reusable Playwright API request context
- **API layer** is kept independent in `api/` for clean UI/API separation.
- **Test data** is centralized in `test-data/*.json`.
- **POM methods** only perform actions and expose locators.

## Placeholder Selectors Notice
Selectors in this project are intentionally placeholders (for example: `data-test=login-btn`, `#email-input`, `.product-card`) to emphasize framework structure over brittle, site-specific locators.

## Setup
1. Install Node.js 20+.
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Create environment file:
   ```bash
   cp .env.example .env
   ```
4. Install Playwright browser:
   ```bash
   npx playwright install chromium
   ```

## Run Commands
- Run all tests:
  ```bash
  npm test
  ```
- Run smoke-tagged tests:
  ```bash
  npm run test:smoke
  ```
- Open HTML report:
  ```bash
  npm run report
  ```
- Lint:
  ```bash
  npm run lint
  ```
- Format:
  ```bash
  npm run format
  ```

## CI
A GitHub Actions workflow is included at `.github/workflows/playwright.yml` to run lint + Playwright tests and upload the HTML report artifact.

## Docker
Run inside Docker:
```bash
docker build -t playwright-framework-showcase .
docker run --rm playwright-framework-showcase
```

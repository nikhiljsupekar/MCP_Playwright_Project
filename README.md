# MCP Playwright Project

This project demonstrates how to build and run browser automation tests with Playwright and TypeScript using a clean page-object-based structure.

## What this project implements

- A Playwright test setup with TypeScript and the @playwright/test runner
- Page Object Model (POM) classes for reusable UI interactions
- A sample SauceDemo login flow covering successful authentication
- Test data loaded from JSON files instead of hard-coded values
- A simple fixture-based structure to keep tests organized and maintainable

## Project structure

- src/pages/ - Page Object classes such as LoginPage and InventoryPage
- src/fixtures/ - Shared test fixtures
- src/utils/ - Helper utilities for future test logic
- tests/ - End-to-end spec files
- tests/data/ - External JSON test data
- specs/ - Planning documents and test scenarios

## How the implementation works

1. Playwright opens the application in a browser.
2. Tests interact with the UI through page objects rather than inline selectors.
3. Authentication steps are encapsulated in page methods like loginAs().
4. Assertions validate expected UI state such as the inventory page being visible.
5. Test data is loaded from JSON so scenarios are easy to extend.

## Example flow

The current example validates the SauceDemo login flow:
- Open the login page
- Enter the standard user credentials
- Submit the login form
- Confirm that the inventory page appears

## Tech stack

- Playwright
- TypeScript
- Node.js
- @playwright/test

## Running tests

Run the test suite with:

```bash
npx playwright test
```

For a single browser run:

```bash
npx playwright test --project=chromium
```

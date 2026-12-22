# Playwright Automation Framework

## Overview
This project contains an automation testing framework developed using Playwright and TypeScript.

## Technologies Used
- Playwright
- TypeScript
- Node.js
- Git and GitHub

## Installation

Clone the repository:

```bash
git clone https://github.com/mallikarjuna748/PlaywrightFramework.git
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Execute Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Open HTML report:

```bash
npx playwright show-report
```

## Project Structure

- `.github/workflows` - GitHub Actions workflows
- `pages` - Page Object Model classes
- `tests` - Automation test cases
- `playwright.config.ts` - Playwright configuration
- `package.json` - Project dependencies and scripts
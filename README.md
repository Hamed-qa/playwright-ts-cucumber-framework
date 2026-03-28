# Playwright-Cucumber BDD Framework (TypeScript)

A professional test automation framework using Playwright with Cucumber BDD in TypeScript, featuring comprehensive reporting with Allure.

## Project Structure

```
playwright-ts/
├── src/
│   ├── features/          # Feature files (Gherkin scenarios)
│   ├── steps/             # Step definitions
│   ├── pages/             # Page Object Model (web elements)
│   ├── config/            # Environment configuration (baseUrl, browser, etc.)
│   ├── data/              # Test data
│   ├── screenshots/       # Screenshots for failed tests only
│   ├── support/           # Hooks, Allure reporter, and utilities
│   └── utils/             # Actions and Assertions helper classes
├── scripts/               # Utility scripts (history, env, executor, email)
├── allure-results/        # Allure raw results
├── allure-report/         # Generated Allure HTML report
├── cucumber.js            # Cucumber configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Dependencies and scripts
├── .env                   # Email credentials (not committed)
└── README.md              # This file
```

## Installation

```bash
npm install
```

## Configuration

- **Base URL**: `https://tutorialsninja.com/demo/index.php?route=common/home`
- **Browser**: Configurable (Chromium, Firefox, WebKit)
- **Settings**: Located in `src/config/config.ts`

## Running Tests

### Run on specific browser:

```bash
# Run on Chromium (default)
npm run test:chromium

# Run on Firefox
npm run test:firefox

# Run on WebKit (Safari)
npm run test:webkit

# Run on ALL browsers sequentially
npm run test:all
```

### Run default tests:

```bash
npm test
```

### Run by tag:

```bash
# Run only smoke tests
npm run test:smoke

# Run only regression tests
npm run test:regression
```

### Run ad-hoc with any tag expression:

```bash
npx cucumber-js --tags @smoke
npx cucumber-js --tags "@smoke or @regression"
npx cucumber-js --tags "@smoke and not @regression"
```

### Tagging scenarios:

Add tags above `Scenario` or `Feature` in your `.feature` files:

```gherkin
@smoke
Scenario: Verify home page loads successfully
  Given I am on the home page
  Then I should see the logo

@regression
Scenario: Search for a product
  Given I am on the home page
  When I search for "MacBook"
  Then I should see search results
```

> Tags at **Feature level** apply to all scenarios in that file.

## Generate Allure Report

```bash
npm run report
```

The report will automatically open in your browser with historical trend data across runs.

## Send Email Report

After running tests, send an HTML summary email:

```bash
npm run report:send
```

### Email Configuration

Create a `.env` file in the project root (already in `.gitignore`):

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_TO=recipient@example.com
```

> For Gmail, generate an **App Password** via Google Account → Security → 2-Step Verification → App passwords.

The email includes:
- ✅ / ❌ overall status
- Passed / Failed / Broken / Skipped counts
- Pass rate percentage
- Total execution duration

## Features

### Core Features
- ✅ Playwright with Cucumber BDD
- ✅ TypeScript for type safety
- ✅ Page Object Model pattern
- ✅ Multi-browser support (Chromium, Firefox, WebKit)
- ✅ Tag-based test execution (`@smoke`, `@regression`, custom tags)
- ✅ Automatic screenshots for failed tests only
- ✅ Allure HTML reports with rich metadata
- ✅ Test history and trend analysis
- ✅ Email reporting via nodemailer
- ✅ Centralized configuration
- ✅ Test data management
- ✅ Hooks for setup/teardown

### Utility Classes
- **Actions.ts**: Reusable methods for web element interactions
  - Click, double-click, right-click
  - Fill, type, clear
  - Scroll, hover, drag-and-drop
  - File upload, alerts handling
  - Wait operations

- **Assertions.ts**: Reusable methods for verifications
  - Visibility checks
  - Text and value assertions
  - Attribute validations
  - Element state checks
  - URL and title verifications

### Allure Report Features
- 📊 Test execution overview with graphs
- 📈 Historical trends across multiple runs
- 🏷️ Test categorization (Product defects, Timeout issues, etc.)
- 🖼️ Screenshots attached to failed tests
- 🔍 Detailed step-by-step execution
- 🌐 Browser information in metadata
- ⏱️ Execution time tracking
- 📝 Environment details (Browser, Framework, Node version, etc.)

## Console Output

During test execution, you'll see:

```
🧪 Starting Test: Verify home page loads successfully

✅ Test Passed: Verify home page loads successfully

🧪 Starting Test: Search for a product

❌ Test Failed: Search for a product
```

## Test Execution Behavior

- Tests continue running even if one fails
- Browser automatically closes after each test
- Screenshots captured only for failed tests
- `allure-results` is cleaned before each run (history preserved automatically)
- All results aggregated in Allure report

## TypeScript Benefits

- 🔒 Type safety and compile-time error checking
- 🎯 Better IDE autocomplete and IntelliSense
- 📚 Self-documenting code with interfaces
- 🛡️ Reduced runtime errors
- 🔧 Easier refactoring

## Project Best Practices

1. **Separation of Concerns**: Page objects, step definitions, and utilities are separated
2. **Type Safety**: TypeScript ensures type correctness
3. **Reusability**: Common actions and assertions in utility classes
4. **Maintainability**: Centralized configuration and locators
5. **Readability**: Clear Gherkin scenarios and descriptive method names
6. **Reporting**: Comprehensive Allure reports with metadata and history
7. **Tagging**: Organize and filter tests with Cucumber tags

## Supported Browsers

- **Chromium** (Chrome, Edge)
- **Firefox**
- **WebKit** (Safari)

## Requirements

- Node.js v14 or higher
- npm or yarn
- TypeScript 5.x

## Author

Hamed ABID

## License

ISC

# Titanos TV Automated Tests (Playwright + POM)

A robust, production-ready test automation framework for [Titanos TV](https://app.titanos.tv/) using Playwright and the Page Object Model (POM) pattern. Tests simulate TV remote control navigation using keyboard events (arrow keys, Enter, Escape).

## Prerequisites

- **Node.js** (v16+ recommended)
- **npm** (comes with Node.js)

## Quick Setup

### 1. Install dependencies and Playwright browsers

```powershell
npm install
npx playwright install
```

### 2. Run tests

```powershell
npm test
```

## Available Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests in headless mode |
| `npm run test:headed` | Run tests in visible browser (Chrome) |
| `npm run test:debug` | Run tests in debug mode with step-through |
| `npm run allure:report` | Generate Allure HTML report from test results |
| `npm run allure:open` | Open Allure report in browser |

## Project Structure

```
TitanOStv/
├── config/                          # Configuration files
│   └── test-config.js              # Centralized test settings & constants
├── pom/                             # Page Object Models
│   ├── HomePage.js                 # Home page interactions
│   ├── AppsPage.js                 # Apps page interactions
│   ├── SearchPage.js               # Search page interactions
│   └── ChannelsPage.js             # Channels page interactions
├── tests/
│   ├── fixtures/                    # Test data and fixtures
│   │   └── test-data.js            # Test data constants
│   ├── helpers/                     # Test utility functions
│   │   └── test-helpers.js         # Reusable test helpers
│   └── navigation.spec.js          # Feature tests (4 scenarios)
├── utils/
│   └── Controller.js               # Remote control simulator (arrow keys, OK, long-press)
├── playwright.config.js             # Playwright test configuration
├── jsconfig.json                    # JavaScript module configuration
├── .editorconfig                    # Editor consistency rules
├── .gitignore                       # Git ignore rules
├── package.json                     # Project dependencies
└── README.md                        # This file
```

## Framework Features

### Page Object Model (POM)
- **Encapsulated locators** — All selectors live in POM classes
- **Reusable methods** — Common page interactions exposed as methods
- **Maintainable** — Update selectors in one place, fixes all tests

### Remote Control Simulation
Tests use keyboard events to mimic TV remote control:
- **Arrow keys** — Navigate (Up, Down, Left, Right)
- **Enter** — Select/OK
- **Long-press Enter** — Context menu (hold for 1.2s)
- **Escape** — Back button

### Test Configuration
Centralized constants in `config/test-config.js`:
```javascript
- Base URLs for all pages
- Timeout settings
- Remote control configurations
- Search terms
- Viewport dimensions
```

### Test Data Management
Fixtures in `tests/fixtures/test-data.js`:
```javascript
- Favorite apps list
- Test categories
- Channel names
- Search queries
```

### Test Helpers
Utility functions in `tests/helpers/test-helpers.js`:
- `waitForPageReady()` — Wait for page navigation
- `isVisible()` — Check element visibility
- `exists()` — Check element in DOM
- `navigateWithArrows()` — Send arrow key sequences
- `takeScreenshot()` — Debug screenshots

## Test Coverage

### Test 1: Delete Favourite Apps
Verifies users can delete apps from the favourites row using long-press context menu (Watch TV is protected).

### Test 2: Add App to Favourites
Confirms apps can be added to the home page favourites from the apps page.

### Test 3: Open Search Category
Tests opening content categories from the search page.

### Test 4: Channels Availability
Validates the channels page is accessible and functional.

## Reports

### Playwright HTML Report
```powershell
npx playwright show-report
```

### Allure Report
```powershell
npm run allure:report
npm run allure:open
```

Reports include:
- Test overview (pass/fail counts, duration)
- Detailed test steps
- Failure analysis & error messages
- Test timeline & statistics

## Configuration Files

### `jsconfig.json`
- Enables path aliases: `@pom/*`, `@utils/*`, `@config/*`
- Improves IDE autocomplete and navigation
- Configures ES modules

### `.editorconfig`
- Enforces consistent code style across editors
- 2-space indentation, LF line endings, UTF-8 charset

### `.gitignore`
- Excludes build artifacts, test results, node_modules
- Ignores IDE configs, OS files, environment files

### `playwright.config.js`
- Chrome (Chromium) as default browser
- Headed mode (visible browser) for better debugging
- Allure + HTML reporters enabled
- 1280x720 viewport (TV-like resolution)

## Custom Controller

The `Controller` class provides clean abstractions for remote control:

```javascript
// Basic navigation
await controller.up();
await controller.down();
await controller.left();
await controller.right();

// Selection
await controller.ok();        // Press Enter
await controller.longOk(1200); // Hold Enter for 1.2s

// Go back
await controller.back();       // Press Escape

// Advanced: Key sequence
await controller.sequence(['RIGHT', 'DOWN', 'OK'], 100); // Navigate & click
```

## Best Practices

1. **Locators in POMs** — Never use `page.locator()` in tests; only in POM classes
2. **Test configuration** — Use constants from `config/test-config.js`
3. **Test data** — Keep fixture data in `tests/fixtures/`
4. **Reusable helpers** — Add common operations to `tests/helpers/`
5. **Meaningful test names** — Tests describe what they verify
6. **Assertions in tests** — Keep expect() calls in test code, not POMs

## Troubleshooting

### Tests fail with "element not found"
- Check if Titanos TV page structure changed
- Update selectors in POM classes
- Use debug mode: `npm run test:debug`

### Browser doesn't open in headed mode
- Ensure Chrome is installed
- Try: `npx playwright install chromium`

### Allure report won't open
- Check if Java is installed (Allure requires Java 8+)
- Reinstall Allure: `npm install --save-dev allure-playwright`

## Notes

- Tests use **real UI selectors** from the live Titanos TV site
- Page structure changes may require selector updates
- Headless mode can be enabled in `playwright.config.js` if needed
- All times are in milliseconds (1000ms = 1 second)

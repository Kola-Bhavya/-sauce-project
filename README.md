# Sauce Demo E2E Automation Tests

A comprehensive end-to-end test automation suite for the [Sauce Demo](https://www.saucedemo.com/) e-commerce website, built with Playwright and TypeScript using the Page Object Model (POM) design pattern.

---

## Table of Contents

- [About the Project](#about-the-project)
- [What is Sauce Demo](#what-is-sauce-demo)
- [Why This Project](#why-this-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Page Object Model Architecture](#page-object-model-architecture)
- [Test Cases](#test-cases)
- [Running Tests](#running-tests)
- [Reports](#reports)
- [CI/CD Integration](#cicd-integration)
- [Test Flow Diagram](#test-flow-diagram)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## About the Project

This project automates the complete user journey of the Sauce Demo e-commerce website — from logging in, browsing products, adding items to cart, proceeding through checkout, and completing an order. The tests validate UI elements, user interactions, data integrity, and error handling across all pages.

### What is Sauce Demo

Sauce Demo is a free test website provided by [Sauce Labs](https://saucelabs.com/) specifically designed for testing automation frameworks. It simulates a real e-commerce store with:

- **Login Page** — Multiple user types (standard, locked out, problem, performance glitch, error, visual)
- **Inventory Page** — 6 products with names, descriptions, and prices
- **Cart Page** — Add/remove items, view cart contents
- **Checkout Pages** — Two-step checkout (personal info → order summary)
- **Checkout Complete** — Order confirmation with success message

### Why This Project

- Practice Playwright automation with real website interactions
- Demonstrate Page Object Model design pattern
- Showcase TypeScript integration with Playwright
- Generate professional Allure test reports
- Serve as a reference framework for test automation projects

---

## Features

- **Page Object Model (POM)** — Clean separation between test logic and page interactions
- **TypeScript** — Full type safety with strict mode enabled
- **Allure Reporting** — Detailed reports with test steps, IDs, and execution history
- **Chromium Testing** — Fast and reliable browser automation
- **Environment Configuration** — `.env` file for URLs, credentials, and timeouts
- **Failure Artifacts** — Automatic screenshots, videos, and traces on test failure
- **Parallel Execution** — Tests run in parallel for faster feedback
- **CI/CD Ready** — GitHub Actions workflow included
- **49 Test Cases** — Covering login, inventory, cart, checkout, and complete order flow

---

## Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| [Playwright](https://playwright.dev/) | Browser automation framework | ^1.40.0 |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe JavaScript | ^5.0.0 |
| [Allure Playwright](https://docs.qameta.io/allure/) | Test reporting | ^3.9.0 |
| [dotenv](https://github.com/motdotla/dotenv) | Environment variable management | ^17.4.2 |
| [Node.js](https://nodejs.org/) | JavaScript runtime | 16+ |

---

## Project Structure

```
Sauce Project/
├── config/
│   └── env.ts                          # Environment configuration loader
├── tests/
│   ├── pages/                          # Page Object Model classes
│   │   ├── LoginPage.ts               # Login page interactions
│   │   ├── InventoryPage.ts           # Products/inventory page
│   │   ├── CartPage.ts                # Shopping cart page
│   │   ├── CheckoutPage.ts            # Checkout process (step 1 & 2)
│   │   ├── CheckoutCompletePage.ts    # Order completion page
│   │   └── index.ts                   # Barrel exports for all pages
│   └── specs/                          # Test specification files
│       ├── login.spec.ts              # Login tests (10 cases)
│       ├── inventory.spec.ts          # Inventory tests (8 cases)
│       ├── cart.spec.ts               # Cart tests (10 cases)
│       ├── checkout.spec.ts           # Checkout tests (10 cases)
│       ├── checkout-complete.spec.ts  # Order complete tests (8 cases)
│       └── swag-mcp-mode-e2e.spec.ts # Full E2E flow (3 cases)
├── .github/
│   └── workflows/
│       └── playwright.yml             # GitHub Actions CI/CD workflow
├── allure-results/                     # Allure raw test results
├── playwright-report/                  # HTML test report
├── test-results/                       # Screenshots, videos, traces
├── .env                               # Environment variables (do not commit)
├── .gitignore                         # Git ignore rules
├── package.json                       # Dependencies and npm scripts
├── playwright.config.ts               # Playwright configuration
├── tsconfig.json                      # TypeScript configuration
└── README.md                          # This file
```

---

## Prerequisites

Before running this project, ensure you have:

- **Node.js** version 16 or higher — [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** — [Download](https://git-scm.com/)
- **Allure CLI** (optional, for Allure reports) — [Installation Guide](https://docs.qameta.io/allure/#_installing_a_commandline)

Verify your installation:

```bash
node --version    # Should output v16.x.x or higher
npm --version     # Should output 8.x.x or higher
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/sauce-project.git
cd sauce-project
```

### 2. Install dependencies

```bash
npm install
```

This installs all required packages including Playwright, TypeScript, Allure reporter, and dotenv.

### 3. Install Playwright browsers

```bash
npx playwright install chromium
```

This downloads the Chromium browser binary. To install with system dependencies (recommended for CI):

```bash
npx playwright install --with-deps chromium
```

### 4. Verify installation

```bash
npx playwright --version
```

---

## Configuration

### Environment Variables (`.env`)

The project uses a `.env` file to manage configuration. A default file is already included:

```env
# Application URL
TEST_ENV=qa
BASE_URL=https://www.saucedemo.com

# Test Users (Sauce Demo provides these built-in accounts)
STANDARD_USER=standard_user
LOCKED_OUT_USER=locked_out_user
PROBLEM_USER=problem_user
PERFORMANCE_GLITCH_USER=performance_glitch_user
ERROR_USER=error_user
VISUAL_USER=visual_user
PASSWORD=secret_sauce

# Browser Settings
HEADLESS=true
BROWSER=chromium

# Timeouts (in milliseconds)
ACTION_TIMEOUT=10000
NAVIGATION_TIMEOUT=30000
```

### Configuration Breakdown

| Variable | Description | Default |
|----------|-------------|---------|
| `TEST_ENV` | Test environment name | `qa` |
| `BASE_URL` | Sauce Demo website URL | `https://www.saucedemo.com` |
| `STANDARD_USER` | Standard user username | `standard_user` |
| `LOCKED_OUT_USER` | Locked out user username | `locked_out_user` |
| `PROBLEM_USER` | Problem user username | `problem_user` |
| `PERFORMANCE_GLITCH_USER` | Performance glitch user | `performance_glitch_user` |
| `ERROR_USER` | Error user username | `error_user` |
| `VISUAL_USER` | Visual user username | `visual_user` |
| `PASSWORD` | Password for all users | `secret_sauce` |
| `HEADLESS` | Run browser headless (`true`/`false`) | `true` |
| `BROWSER` | Browser to use | `chromium` |
| `ACTION_TIMEOUT` | Timeout for actions (ms) | `10000` |
| `NAVIGATION_TIMEOUT` | Timeout for navigation (ms) | `30000` |

### Playwright Configuration (`playwright.config.ts`)

```typescript
// Key settings:
- testDir: './tests'                    // Test files location
- fullyParallel: true                   // Run tests in parallel
- retries: 0 (local) / 2 (CI)         // Retry failed tests
- workers: undefined (local) / 1 (CI)  // Parallel workers
- reporter: HTML + Allure               // Test reporters
- screenshots: on failure               // Capture on failure
- traces: on-first-retry                // Trace on retry
```

---

## Page Object Model Architecture

This project follows the **Page Object Model (POM)** design pattern, where each web page is represented as a class. This provides:

- **Separation of concerns** — Test logic separated from page interactions
- **Reusability** — Page methods can be used across multiple tests
- **Maintainability** — UI changes only require updating one file
- **Readability** — Tests read like human-readable workflows

### LoginPage (`tests/pages/LoginPage.ts`)

Handles all interactions with the Sauce Demo login page.

```typescript
class LoginPage {
  // Locators
  usernameInput    // [data-test="username"]
  passwordInput    // [data-test="password"]
  loginButton      // [data-test="login-button"]

  // Methods
  goto()                    // Navigate to login page
  login(username, password) // Enter credentials and click login
  loginAsStandardUser()     // Quick login as standard_user
  loginAsLockedOutUser()    // Quick login as locked_out_user
  loginAsProblemUser()      // Quick login as problem_user
  loginAsPerformanceGlitchUser() // Quick login as performance_glitch_user
  loginAsErrorUser()        // Quick login as error_user
  loginAsVisualUser()       // Quick login as visual_user
  getPageTitle()            // Get page title text
}
```

### InventoryPage (`tests/pages/InventoryPage.ts`)

Manages the products listing page and cart interactions.

```typescript
class InventoryPage {
  // Locators
  cartLink         // [data-test="shopping-cart-link"]
  cartBadge        // .shopping_cart_badge
  productsTitle    // .title
  inventoryItems   // .inventory_item

  // Methods
  addItemToCart(itemName)        // Add product by name
  removeItemFromCart(itemName)   // Remove product by name
  goToCart()                     // Click cart icon
  getCartItemCount()             // Get cart badge number
  getProductNames()              // Get all product names
  getProductPrice(itemName)      // Get product price by name
  isItemInCart(itemName)         // Check if item is in cart
}
```

### CartPage (`tests/pages/CartPage.ts`)

Handles the shopping cart page operations.

```typescript
class CartPage {
  // Locators
  checkoutButton            // [data-test="checkout"]
  continueShoppingButton    // [data-test="continue-shopping"]
  cartItems                 // .cart_item
  cartTitle                 // .title

  // Methods
  getItemQuantity(itemName)      // Get item quantity in cart
  getItemDescription(itemName)   // Get item description
  getItemName()                  // Get first item name
  getItemPrice()                 // Get first item price
  getAllItemNames()              // Get all item names
  removeItem(itemName)           // Remove item from cart
  checkout()                     // Click checkout button
  continueShopping()             // Click continue shopping
  getCartItemCount()             // Get total items in cart
  isCartEmpty()                  // Check if cart is empty
}
```

### CheckoutPage (`tests/pages/CheckoutPage.ts`)

Manages both checkout steps (personal info and order summary).

```typescript
class CheckoutPage {
  // Locators
  firstNameInput      // [data-test="firstName"]
  lastNameInput       // [data-test="lastName"]
  postalCodeInput     // [data-test="postalCode"]
  continueButton      // [data-test="continue"]
  cancelButton        // [data-test="cancel"]
  finishButton        // [data-test="finish"]

  // Methods
  fillPersonalInfo(firstName, lastName, postalCode) // Fill form
  continue()                    // Click continue
  cancel()                      // Click cancel
  finish()                      // Click finish
  getOrderItemQuantity()        // Get item quantity
  getOrderItemDescription()     // Get item description
  getOrderItemName()            // Get item name
  getOrderItemPrice()           // Get item price
  getSubtotal()                 // Get order subtotal
  getTax()                      // Get tax amount
  getTotal()                    // Get total amount
  getPaymentInfo()              // Get payment details
  getShippingInfo()             // Get shipping details
  getErrorMessage()             // Get error message text
}
```

### CheckoutCompletePage (`tests/pages/CheckoutCompletePage.ts`)

Handles the order completion confirmation page.

```typescript
class CheckoutCompletePage {
  // Locators
  completeHeader      // [data-test="complete-header"]
  completeText        // [data-test="complete-text"]
  backHomeButton      // [data-test="back-to-products"]
  ponyExpressImage    // .pony_express

  // Methods
  getSuccessMessage()             // Get "Thank you" message
  getCompleteText()               // Get completion description
  goBackHome()                    // Click back home button
  isOnCompletePage()              // Check if on complete page
  isPonyExpressImageVisible()     // Check if image is visible
}
```

---

## Test Cases

### Login Tests (`login.spec.ts`) — 10 Cases

| ID | Description | What It Validates |
|----|-------------|-------------------|
| TC-LOGIN-001 | Login with valid standard user | Successful login redirects to inventory page |
| TC-LOGIN-002 | Login with invalid credentials | User stays on login page with error |
| TC-LOGIN-003 | Login with locked out user | Locked out user cannot access inventory |
| TC-LOGIN-004 | Login with problem user | Problem user can login successfully |
| TC-LOGIN-005 | Login with performance glitch user | Performance glitch user can login |
| TC-LOGIN-006 | Login with empty username | Error shown for missing username |
| TC-LOGIN-007 | Login with empty password | Error shown for missing password |
| TC-LOGIN-008 | Login with both fields empty | Error shown for empty form |
| TC-LOGIN-009 | Verify login form elements visible | Username, password, button are visible |
| TC-LOGIN-010 | Verify login form is enabled | All form elements are interactive |

### Inventory Tests (`inventory.spec.ts`) — 8 Cases

| ID | Description | What It Validates |
|----|-------------|-------------------|
| TC-INV-001 | Verify all 6 products displayed | All product names are present on page |
| TC-INV-002 | Add single item to cart | Cart badge shows 1, item marked as added |
| TC-INV-003 | Add multiple items to cart | Cart badge shows correct count (3) |
| TC-INV-004 | Add all 6 items to cart | All items marked as added, badge shows 6 |
| TC-INV-005 | Remove item from cart | Cart badge decrements correctly |
| TC-INV-006 | Verify product prices | All 6 product prices match expected values |
| TC-INV-007 | Navigate to cart page | Cart icon navigates to cart.html |
| TC-INV-008 | Cart badge hidden when empty | No badge visible on fresh login |

### Cart Tests (`cart.spec.ts`) — 10 Cases

| ID | Description | What It Validates |
|----|-------------|-------------------|
| TC-CART-001 | Verify cart page elements | Title, checkout button, continue shopping visible |
| TC-CART-002 | Verify empty cart | Cart shows 0 items when empty |
| TC-CART-003 | Add single item and verify | Name, price, quantity, description correct |
| TC-CART-004 | Add multiple items and verify | All 3 items listed correctly |
| TC-CART-005 | Remove item from cart | Item removed, cart count updates |
| TC-CART-006 | Continue shopping button | Returns to inventory page |
| TC-CART-007 | Checkout button | Navigates to checkout step one |
| TC-CART-008 | Verify item description | Description text contains expected content |
| TC-CART-009 | Remove all items | Cart becomes empty after removing all |
| TC-CART-010 | Cart badge updates | Badge reflects changes after remove |

### Checkout Tests (`checkout.spec.ts`) — 10 Cases

| ID | Description | What It Validates |
|----|-------------|-------------------|
| TC-CHECK-001 | Verify form elements visible | All inputs and buttons are visible |
| TC-CHECK-002 | Fill info and continue | Navigates to checkout step two |
| TC-CHECK-003 | Empty first name error | Stays on step one, shows error |
| TC-CHECK-004 | Empty last name error | Stays on step one, shows error |
| TC-CHECK-005 | Empty postal code error | Stays on step one, shows error |
| TC-CHECK-006 | Cancel checkout | Returns to cart page |
| TC-CHECK-007 | Verify order summary | Quantity, name, price correct |
| TC-CHECK-008 | Payment and shipping info | Both info sections displayed |
| TC-CHECK-009 | Verify order totals | Subtotal ($29.99), Tax ($2.40), Total ($32.39) |
| TC-CHECK-010 | Finish checkout | Navigates to checkout complete page |

### Checkout Complete Tests (`checkout-complete.spec.ts`) — 8 Cases

| ID | Description | What It Validates |
|----|-------------|-------------------|
| TC-COMPLETE-001 | Verify page elements visible | Header, text, button, image all visible |
| TC-COMPLETE-002 | Verify success message | Shows "Thank you for your order!" |
| TC-COMPLETE-003 | Verify complete text | Contains dispatch information |
| TC-COMPLETE-004 | Verify isOnCompletePage() | Method returns true on complete page |
| TC-COMPLETE-005 | Verify Pony Express image | Image is visible on page |
| TC-COMPLETE-006 | Back home button | Navigates back to inventory page |
| TC-COMPLETE-007 | Back home button text | Button text contains "back home" |
| TC-COMPLETE-008 | Cart empty after order | Cart badge hidden after completing order |

### E2E Tests (`swag-mcp-mode-e2e.spec.ts`) — 3 Cases

| ID | Description | What It Validates |
|----|-------------|-------------------|
| TC-E2E-001 | Complete shopping flow | Full journey: login → add to cart → checkout → order complete |
| TC-E2E-002 | Invalid login | Error handling with wrong credentials |
| TC-E2E-003 | Multiple items flow | Add 2 items, verify cart count |

**Total: 49 Test Cases**

---

## Running Tests

### Run All Tests

```bash
npm test
```

This runs all 49 test cases using Chromium browser in headless mode.

### Run Specific Test Suites

```bash
# Login tests only (10 cases)
npm run test:login

# Inventory tests only (8 cases)
npm run test:inventory

# Cart tests only (10 cases)
npm run test:cart

# Checkout tests only (10 cases)
npm run test:checkout

# Checkout complete tests only (8 cases)
npm run test:checkout-complete

# Full E2E flow (3 cases)
npm run test:e2e
```

### Run with Browser UI (Headed Mode)

See the browser perform actions in real-time:

```bash
npm run test:headed              # All tests headed
npm run test:login:headed        # Login tests headed
npm run test:inventory:headed    # Inventory tests headed
npm run test:cart:headed         # Cart tests headed
npm run test:checkout:headed     # Checkout tests headed
```

### Run in Debug Mode

Step through tests one action at a time:

```bash
npm run test:debug               # All tests debug
npm run test:login:debug         # Login tests debug
npm run test:cart:debug          # Cart tests debug
```

### Run with Playwright UI Mode

Interactive test runner with time-travel debugging:

```bash
npm run test:ui                  # All tests in UI mode
npm run test:login:ui            # Login tests in UI mode
```

### Run a Specific Test by ID

Use the `-g` flag to grep test names:

```bash
# Run a specific test
npx playwright test tests/specs/login.spec.ts --project=chromium -g "TC-LOGIN-001"

# Run all cart tests
npx playwright test tests/specs/cart.spec.ts --project=chromium -g "TC-CART"
```

---

## Reports

### HTML Report

After running tests, generate and view the HTML report:

```bash
npm run report
```

Opens a detailed HTML report in your default browser with:
- Test pass/fail status
- Screenshots on failure
- Video recordings on failure
- Execution timelines

### Allure Report

Allure provides rich, interactive test reports with steps, categories, and trends.

#### Step 1: Run tests (generates `allure-results/`)

```bash
npm test
```

#### Step 2: Generate Allure HTML report

```bash
npx allure generate allure-results -o allure-report
```

#### Step 3: Open the report

```bash
npx allure open allure-report
```

Or use the npm scripts:

```bash
npm run allure:generate    # Generate report
npm run allure:serve       # Generate and open in one step
npm run allure:clean       # Clean previous results
```

#### Allure Report Features

- **Test Steps** — Each `test.step()` block is tracked individually
- **Test IDs** — TC-LOGIN-001, TC-CART-001, etc. for traceability
- **Categories** — Passed, failed, broken, skipped tests grouped
- **Duration** — Time taken for each test and step
- **History** — Track test result trends over time

---

## CI/CD Integration

### GitHub Actions

The project includes a pre-configured GitHub Actions workflow (`.github/workflows/playwright.yml`):

```yaml
name: Playwright Tests

on:
  push:
    branches: [main, master]
  pull_request:
    branches: [main, master]

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
      - Checkout code
      - Setup Node.js 18
      - Install dependencies (npm ci)
      - Install Playwright browsers
      - Run tests
      - Upload HTML report (retained 30 days)
      - Upload test results (retained 30 days)
```

### How It Works

1. **Trigger** — Runs on every push or PR to main/master
2. **Setup** — Installs Node.js 18 and dependencies
3. **Browser** — Installs Chromium with system dependencies
4. **Execute** — Runs all 49 test cases
5. **Artifacts** — Uploads reports and test results for download

### Viewing CI Results

1. Go to your repository on GitHub
2. Click **Actions** tab
3. Click on the workflow run
4. Download **playwright-report** or **test-results** artifacts

---

## Test Flow Diagram

Below is the complete shopping flow tested by the E2E test:

```
┌─────────────────────────────────────────────────────────────┐
│                     TEST FLOW DIAGRAM                       │
└─────────────────────────────────────────────────────────────┘

  ┌──────────────┐
  │  LOGIN PAGE  │
  │              │
  │  Username    │
  │  Password    │
  │  [Login]     │
  └──────┬───────┘
         │
         ▼
  ┌──────────────────┐
  │ INVENTORY PAGE   │
  │                  │
  │  6 Products      │
  │  [Add to Cart]   │
  │  Cart Badge (1)  │
  └──────┬───────────┘
         │
         ▼
  ┌──────────────┐
  │  CART PAGE   │
  │              │
  │  Item Name   │
  │  Description │
  │  Price       │
  │  Quantity    │
  │  [Checkout]  │
  └──────┬───────┘
         │
         ▼
  ┌─────────────────────────┐
  │ CHECKOUT STEP ONE       │
  │                         │
  │  First Name             │
  │  Last Name              │
  │  Postal Code            │
  │  [Continue] [Cancel]    │
  └──────┬──────────────────┘
         │
         ▼
  ┌─────────────────────────┐
  │ CHECKOUT STEP TWO       │
  │                         │
  │  Order Summary          │
  │  Subtotal: $29.99       │
  │  Tax: $2.40             │
  │  Total: $32.39          │
  │  [Finish] [Cancel]      │
  └──────┬──────────────────┘
         │
         ▼
  ┌─────────────────────────┐
  │ CHECKOUT COMPLETE       │
  │                         │
  │  "Thank you for your    │
  │   order!"               │
  │  [Back Home]            │
  └─────────────────────────┘
```

---

## Troubleshooting

### Browser not installed

```
Error: browserType.launch: Executable not found
```

**Solution:**
```bash
npx playwright install chromium
npx playwright install --with-deps chromium
```

### Tests timeout

```
Error: Timeout of 30000ms exceeded
```

**Solution:** Increase timeouts in `.env`:
```env
ACTION_TIMEOUT=15000
NAVIGATION_TIMEOUT=45000
```

### Element not found

```
Error: locator.click: Target closed
```

**Solution:**
- Check if the website structure changed
- Verify selectors in page object files
- Run in headed mode to see what's happening: `npm run test:headed`

### TypeScript compilation errors

```bash
npx tsc --noEmit
```

This checks for type errors without producing output.

### Allure command not found

```bash
# Install Allure CLI globally
npm install -g allure-commandline

# Or use npx
npx allure --version
```

### Reset test results

```bash
# Clean previous results
npm run allure:clean

# Or manually
rmdir /s /q allure-results
rmdir /s /q playwright-report
rmdir /s /q test-results
```

---

## Contributing

1. Follow the existing Page Object Model structure
2. Add new page classes in `tests/pages/`
3. Export new pages in `tests/pages/index.ts`
4. Create test files in `tests/specs/`
5. Use `test.step()` blocks for Allure tracking
6. Name tests with pattern: `TC-{MODULE}-{NUMBER}: Description`
7. Ensure tests are independent and can run in any order
8. Run tests before committing:
   ```bash
   npm test
   ```

---

## License

This project is for educational and testing purposes.

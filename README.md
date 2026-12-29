# Playwright UI Automation Framework

A UI automation testing project built using **Playwright and TypeScript**, following the Page Object Model (POM) design pattern.

The project focuses on automating key e-commerce workflows on [SauceDemo](https://www.saucedemo.com/), including login, product management, cart operations, and checkout.

## Tech Stack

- **Automation Tool:** Playwright
- **Programming Language:** TypeScript
- **Design Pattern:** Page Object Model (POM)
- **Test Runner:** Playwright Test
- **Reporting:** Playwright HTML Report
- **IDE:** Visual Studio Code
- **Version Control:** Git & GitHub

## Project Structure

```text
QA-Automation-Project/
│
├── pages/
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── tests/
│   ├── ui/
│   │   ├── test-01-login.spec.ts
│   │   └── test-02-ecommerce.spec.ts
│   │   └── test-03-exceptionHandling.spec.ts
│
├── utils/
│   └── testData.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## Test Scenarios Covered

### Login
- Login with valid credentials.
- Login with invalid credentials.
- Login with a locked-out user.

### Product Management
- Verify products are displayed.
- Sort products by price (low to high and high to low).
- Sort products alphabetically.
- Verify dropdown options.

### Shopping Cart
- Add products to cart.
- Remove products from cart.
- Verify product details in cart.

### Checkout
- Validate mandatory checkout fields.
- Complete a successful checkout.

## Framework Features

- Page Object Model for maintainable and reusable code.
- Centralized test data management.
- Playwright assertions for test validation.
- Reusable page methods.
- Browser execution in headed mode.
- Configurable slow-motion execution for debugging.
- Screenshot capture on test failure.
- HTML test reporting.

## Setup and Installation

**Prerequisites:**
- Node.js
- npm
- Git

**1. Clone the repository**

```bash
git clone https://github.com/meghaelavigi-alt/Playwright-UI-Automation.git
```

**2. Navigate to the project folder**

```bash
cd Playwright-UI-Automation
```

**3. Install dependencies**

```bash
npm install
```

**4. Install Playwright browser**

```bash
npx playwright install chromium
```

## Execute Tests

Run all UI tests:

```bash
npx playwright test tests/ui/
```

Run tests sequentially:

```bash
npx playwright test tests/ui/ --workers=1
```

Run a specific test file:

```bash
npx playwright test tests/ui/login.spec.ts
```

## View HTML Report

After test execution, generate and open the report:

```bash
npx playwright show-report
```


**Author:** Megha Elavigi

**GitHub:** [meghaelavigi-alt](https://github.com/meghaelavigi-alt)

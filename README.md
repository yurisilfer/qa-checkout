# QA Web Automation Portfolio

This repository contains a web automation testing project developed to demonstrate manual testing, test documentation, and end-to-end automation using Cypress.

The project follows common QA practices, including test planning, test case documentation, the Page Object Model (POM), and automated test execution.

---

# Project Overview

The goal of this project is to validate the main user flows of a web application through manual and automated testing.

The project covers the following modules:

- Login
- Register
- Checkout

---

# Test Types

The following testing approaches were applied:

- Functional Testing
- Negative Testing
- Form Validation
- End-to-End Testing

---

# Technologies

- Cypress
- JavaScript
- Node.js
- Faker.js

---

# Design Pattern

This project uses the **Page Object Model (POM)** design pattern to improve code organization, readability, and maintainability.

---

# Project Structure

```text
QA-PORTFOLIO
│
├── cypress
│   ├── e2e
│   │   ├── checkout.cy.js
│   │   ├── login.cy.js
│   │   └── register.cy.js
│   │
│   ├── fixtures
│   │   └── example.json
│   │
│   ├── screenshots
│   │
│   └── support
│       ├── pages
│       │   ├── checkoutPage.js
│       │   ├── loginPage.js
│       │   └── registerPage.js
│       │
│       ├── commands.js
│       ├── e2e.js
│       └── loginAccess.js
│
├── documentation
│   ├── test-cases
│   │   ├── checkout.md
│   │   ├── login.md
│   │   └── register.md
│   │
│   └── test-plan.md
│
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

# Documentation

The project documentation is organized into two sections.

## Test Plan

Contains the testing strategy, project scope, objectives, environment, tools, and testing approach.

Location:

```text
documentation/test-plan.md
```

## Test Cases

Contains all manual test cases organized by feature.

- Login
- Register
- Checkout

Location:

```text
documentation/test-cases/
```

---

# Automated Tests

The automated tests were developed using Cypress and organized by feature.

Current automated suites:

- Login
- Register
- Checkout

Location:

```text
cypress/e2e/
```

---

# Running the Project

## Install dependencies

```bash
npm install
```

## Run Cypress in interactive mode

```bash
npx cypress open
```

## Run all tests in headless mode

```bash
npx cypress run
```

---

# Test Evidence

During execution, Cypress automatically generates screenshots for failed tests.

Location:

```text
cypress/screenshots/
```

Videos can also be generated when running the tests in headless mode, depending on the Cypress configuration.

---

# Project Goals

This repository was created to demonstrate practical knowledge in:

- Manual Testing
- Test Planning
- Test Case Design
- Functional Testing
- Negative Testing
- End-to-End Testing
- Test Automation
- Page Object Model (POM)
- Git & GitHub Workflow

---

# Author

**Yuri Fernandes**

QA Automation Portfolio
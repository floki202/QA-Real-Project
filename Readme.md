# QA Real Project

This is a practical end-to-end QA portfolio project designed to simulate a real software testing workflow from requirement analysis through test execution, defect reporting, API testing, database validation, and automation.

## Project Scope

The current implemented feature is:

**LOGIN-101 - User Login**

The project covers the complete QA lifecycle for this user story, including:

- Requirement Analysis
- Acceptance Criteria Review
- Manual Test Scenario Design
- Manual Test Case Design
- Azure DevOps Test Management
- Manual Test Execution
- Defect Reporting
- Requirements Traceability
- API Testing with Postman
- SQL Database Validation
- Automation Testing with Playwright
- QA Execution Summary
- QA Sign-off Decision
- Git and GitHub Version Control

## Project Goal

The goal of this project is to practice real QA activities step by step and build practical experience similar to working in a real software team.

The project focuses not only on writing test cases, but also on understanding why each test is created, how it is executed, how failures are analyzed, and how test evidence is documented.

## Tools Used

- Azure DevOps
- Git & GitHub
- Visual Studio Code
- Postman
- SQL Server Management Studio
- SQL
- Playwright

## LOGIN-101 Manual Testing Results

- Total Test Cases Executed: 7
- Passed: 6
- Failed: 1
- Blocked: 0
- Not Run: 0

### Failed Test Case

**TC_LOGIN_007 - Locked user cannot log in**

Expected behavior:

- Locked user authentication should be rejected.
- A locked-account error should be displayed.
- The user should not access the inventory page.

Actual behavior:

- The locked-out user was able to log in.
- The inventory page was accessible.

This resulted in:

**Bug 51 - LOGIN-101: Locked-out user can log in and access the inventory page**

- Severity: 1 - Critical
- Priority: 1
- State: New
- Retest Status: Not yet performed

## API Testing Results

Postman was used to test the Login API with positive and negative scenarios.

Covered scenarios:

- Valid Login
- Wrong Password
- Missing Password
- Missing Username
- Empty Username
- Empty Password

Collection Runner result:

- Requests: 6
- Automated Assertions: 18
- Passed: 18
- Failed: 0

## Database Validation

SQL Server was used to validate login-related user data.

Validation included:

- User existence
- Account status
- Last login information

Example validation user:

`emilys`

Database validation queries are stored in:

`05-SQL-Queries/Login-DB-Validation-Queries.sql`

## Playwright Automation Results

Login scenarios were automated using Playwright.

Covered scenarios:

- Open Login Page
- Valid Login
- Wrong Password
- Empty Username
- Empty Password
- Locked User Login

Tests were executed across:

- Chromium
- Firefox
- WebKit

Execution result:

- Total Automated Tests: 18
- Passed: 18
- Failed: 0

## Current LOGIN-101 Status

- Manual Execution: 7 executed, 6 Passed, 1 Failed
- API Automation: 18 Passed
- Playwright Automation: 18 Passed
- Open Defect: Bug 51
- Severity: Critical
- Priority: 1
- State: New
- Retest: Pending

### QA Decision

LOGIN-101 is **not ready for full QA sign-off** while Bug 51 remains unresolved.

Bug 51 must be fixed and `TC_LOGIN_007` must pass retesting before release consideration.

## Project Artifacts

### Requirements and Traceability

- `01-Requirements/LOGIN-101-Jira-Story.md`
- `02-Test-Cases/LOGIN-101-Requirements-Traceability-Matrix.md`
- `02-Test-Cases/LOGIN-101-Test-Coverage-Matrix.md`

### Manual Test Design

- `02-Test-Cases/login-test-cases.md`
- `02-Test-Cases/login-test-scenarios.md`

### API Testing

- `04-Postman-API/Login-API-Test-Cases.md`
- `04-Postman-API/QA Real project-login API.postman_collection.json`
- `04-Postman-API/QA Real project-login API.postman_test_run.json`

### Database Testing

- `05-SQL-Queries/Login-DB-Validation-Queries.sql`

### Automation

- `06-Automation-Playwright/tests/login.spec.js`

### Bug Reports

- `03-Bug-Reports/BUG-LOGIN-001-Invalid-Email-Format.md`
- `03-Bug-Reports/BUG-51-LOGIN-101-Locked-Out-User-Login.md`

### Test Reports

- `08-Test-Reports/LOGIN-101-Manual-Test-Execution-Report.md`
- `08-Test-Reports/Login-API-Test-Execution-Report.md`
- `08-Test-Reports/Login-DB-Test-Execution-Report.md`
- `08-Test-Reports/Login-Playwright-Automation-Execution-Report.md`
- `08-Test-Reports/LOGIN-101-QA-Execution-Summary.md`
- `08-Test-Reports/LOGIN-101-QA-Signoff-Comment.md`
# QA Real Project

## Project Overview

A practical end-to-end Software Quality Assurance portfolio project designed to simulate real-world software testing workflows, from requirement analysis and test design to test execution, defect management, API testing, database validation, automation, and QA reporting.

## Project Scope

| User Story | Feature | Current Status |
|---|---|---|
| LOGIN-101 | User Login | Testing completed; defect resolution pending |
| RESET-101 | Reset Password | Manual testing documented; further testing pending |

## Project Objectives

- Apply practical software testing methodologies.
- Identify requirement gaps through static testing.
- Design positive, negative, and boundary test scenarios.
- Execute manual and automated tests.
- Investigate failures and document defects.
- Maintain requirements traceability.
- Validate API responses and database records.
- Provide evidence-based QA release recommendations.
- Maintain professional QA documentation using Git and GitHub.

## Tools and Technologies

| Tool | Purpose |
|---|---|
| Azure DevOps | Requirements, test management, and defect tracking |
| Postman | API testing and automated assertions |
| SQL Server | Database validation |
| SSMS | SQL query execution |
| Playwright | UI automation and cross-browser testing |
| Node.js | Local training test environment |
| Express.js | Local web application and API |
| Visual Studio Code | Code and documentation management |
| Git | Version control |
| GitHub | Portfolio and artifact management |

## QA Workflow

Requirement Analysis → Static Testing → Acceptance Criteria Review → Test Design → Test Execution → Defect Reporting → Confirmation Testing → Regression Testing → API Testing → Database Validation → Automation → QA Reporting → Release Recommendation

---

# LOGIN-101 — User Login

## Manual Testing Results

| Metric | Result |
|---|---:|
| Executed | 7 |
| Passed | 6 |
| Failed | 1 |
| Blocked | 0 |
| Not Run | 0 |

### Identified Defect

**Bug 51 — Locked-out user can log in and access the inventory page**

Related test case: `TC_LOGIN_007`

Expected behavior:

- Locked user authentication should be rejected.
- A locked-account error should be displayed.
- Access to the inventory page should be prevented.

Actual behavior:

- The locked-out user was able to log in.
- The inventory page was accessible.

Defect details:

- Severity: 1 — Critical
- Priority: 1
- Recorded State: New
- Retest Status: Pending

## API Testing — Postman

Covered scenarios:

- Valid Login
- Wrong Password
- Missing Password
- Missing Username
- Empty Username
- Empty Password

Execution results:

| Metric | Result |
|---|---:|
| Requests | 6 |
| Assertions | 18 |
| Passed | 18 |
| Failed | 0 |

## Database Validation

SQL Server was used to validate login-related test data, including:

- User existence
- Account status
- Last login information

Example test user: `emilys`

Database validation queries:

`05-SQL-Queries/Login-DB-Validation-Queries.sql`

## UI Automation — Playwright

Automated scenarios:

- Open Login Page
- Valid Login
- Wrong Password
- Empty Username
- Empty Password
- Locked User Login

Supported browser projects:

- Chromium
- Firefox
- WebKit

Execution results:

| Metric | Result |
|---|---:|
| Automated Tests | 18 |
| Passed | 18 |
| Failed | 0 |

### Test Result Interpretation

The recorded automation execution passed all automated tests. However, the earlier manual execution identified Bug 51.

The automation results alone do not establish that Bug 51 has been resolved. Dedicated confirmation testing and investigation of the different execution results are required.

## LOGIN-101 QA Decision

**Not ready for full QA sign-off.**

Bug 51 requires resolution, confirmation testing, and appropriate regression testing before release consideration.

---

# RESET-101 — Reset Password

## Feature Overview

The Reset Password feature allows registered users to recover access to their accounts through a password reset link.

The feature is tested using a dedicated local training application.

## Requirement Coverage

Testing activities address the following areas:

- Account eligibility
- Password reset requests
- Generic response messages
- Reset link validity
- Reset link expiration
- Single-use reset links
- Previous link invalidation
- Password validation
- Password confirmation
- Authentication after password reset
- Session invalidation
- Post-reset navigation

## Manual Testing

Manual testing activities include:

- Requirement analysis and clarification
- Requirement baseline documentation
- Test coverage mapping
- Positive and negative testing
- Test execution
- Actual versus expected result comparison
- Defect reporting
- Test evidence documentation

Detailed execution results are documented in:

`08-Test-Reports/RESET-101-Manual-Test-Execution-Report.md`

## Identified Defect

**Bug 69 — Missing Login Redirect After Successful Password Reset**

Expected behavior:

The user should be redirected to the login page after successfully resetting the password.

Actual behavior:

The application displays a successful password change message with a manual Go to Login link instead of automatically redirecting the user.

Defect documentation:

`03-Bug-Reports/BUG-69-RESET-101-Missing-Login-Redirect.md`

Resolution and confirmation testing have not been established in the current documentation.

## Local Test Environment

A dedicated Node.js and Express.js training application is included to support practical testing of the Reset Password workflow.

The environment provides:

- Forgot Password page
- Simulated email mailbox
- Password reset links
- Password validation
- Login page
- Dashboard
- Session management
- Reset Password API endpoints

### Environment Setup

Prerequisites:

- Node.js
- npm
- Git

Clone the repository:

```bash
git clone https://github.com/floki202/QA-Real-Project.git
```

Navigate to the test environment:

```bash
cd QA-Real-Project/07-Reset-Password-Test-Environment
```

Install dependencies:

```bash
npm ci
```

Start the application:

```bash
node server.js
```

Open the application:

`http://localhost:3000/forgot-password`

### Environment Disclaimer

This application is designed exclusively for local QA training and portfolio demonstration. It uses simulated test data and email functionality and is not intended for production deployment.

## RESET-101 Testing Status

| Testing Activity | Status |
|---|---|
| Requirement Analysis | Completed |
| Requirement Baseline | Documented |
| Test Coverage Matrix | Documented |
| Manual Testing | Documented |
| Defect Reporting | Documented |
| Local Test Environment | Available |
| API Testing | Pending |
| Database Validation | Pending |
| Playwright Automation | Pending |
| Confirmation Testing | Pending |
| Final QA Sign-off | Pending |

## RESET-101 QA Decision

**Final QA sign-off is pending.**

Further testing, defect resolution, confirmation testing, and regression testing are required before a final release recommendation can be provided.

---

# Project Artifacts

## Requirements

- `01-Requirements/LOGIN-101-Jira-Story.md`
- `01-Requirements/RESET-101-Requirement-Baseline.md`

## Test Design and Traceability

- `02-Test-Cases/login-test-cases.md`
- `02-Test-Cases/login-test-scenarios.md`
- `02-Test-Cases/LOGIN-101-Requirements-Traceability-Matrix.md`
- `02-Test-Cases/LOGIN-101-Test-Coverage-Matrix.md`
- `02-Test-Cases/RESET-101-Test-Coverage-Matrix.md`

## Bug Reports

- `03-Bug-Reports/BUG-LOGIN-001-Invalid-Email-Format.md`
- `03-Bug-Reports/BUG-51-LOGIN-101-Locked-Out-User-Login.md`
- `03-Bug-Reports/BUG-69-RESET-101-Missing-Login-Redirect.md`

## API Testing

- `04-Postman-API/Login-API-Test-Cases.md`
- `04-Postman-API/QA Real project-login API.postman_collection.json`
- `04-Postman-API/QA Real project-login API.postman_test_run.json`

## Database Testing

- `05-SQL-Queries/Login-DB-Validation-Queries.sql`

## Automation Testing

- `06-Automation-Playwright/tests/login.spec.js`

## Reset Password Test Environment

- `07-Reset-Password-Test-Environment/server.js`
- `07-Reset-Password-Test-Environment/package.json`
- `07-Reset-Password-Test-Environment/package-lock.json`

## Test Reports

- `08-Test-Reports/LOGIN-101-Manual-Test-Execution-Report.md`
- `08-Test-Reports/Login-API-Test-Execution-Report.md`
- `08-Test-Reports/Login-DB-Test-Execution-Report.md`
- `08-Test-Reports/Login-Playwright-Automation-Execution-Report.md`
- `08-Test-Reports/LOGIN-101-QA-Execution-Summary.md`
- `08-Test-Reports/LOGIN-101-QA-Signoff-Comment.md`
- `08-Test-Reports/RESET-101-Manual-Test-Execution-Report.md`

---

## Quality Assurance Principles

- Never assume undocumented requirements.
- Compare actual results against expected behavior.
- Investigate failures before reporting defects.
- Maintain traceability between requirements, tests, and defects.
- Distinguish confirmation testing from regression testing.
- Report actual execution results without hiding failures.
- Make release recommendations based on documented evidence and product risk.

## Project Status

**Active — Under Continuous Development**

Additional user stories and testing activities will be added as the portfolio evolves.

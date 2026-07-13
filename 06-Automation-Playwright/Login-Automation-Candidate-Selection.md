# Login Automation Candidate Selection

## Project Name
QA Real Project

## Feature
User Login

## Related Ticket
LOGIN-101 - User Login

## Purpose

This document identifies which login test scenarios are suitable for automation using Playwright.

Automation should focus on stable, repeatable, high-value scenarios that are commonly executed during regression testing.

---

## Why Automation is Needed

Login is a critical feature because most users must login before using the system.

Automating login scenarios helps QA to:

- Run regression tests faster
- Detect login issues early
- Reduce repeated manual testing
- Validate important authentication flows
- Support future CI/CD execution

---

## Selected Automation Tool

| Tool | Reason |
|---|---|
| Playwright | Fast, modern, supports multiple browsers, suitable for UI automation, and works well with JavaScript/TypeScript |

---

## Automation Candidate Scenarios

| Automation ID | Scenario | Priority | Automation Decision | Reason |
|---|---|---|---|---|
| AUTO_LOGIN_001 | Open login page successfully | High | Automate | Basic smoke test to confirm login page is accessible |
| AUTO_LOGIN_002 | Login with valid credentials | High | Automate | Critical business flow and repeated regression scenario |
| AUTO_LOGIN_003 | Login with wrong password | High | Automate | Important negative scenario |
| AUTO_LOGIN_004 | Submit login with empty username | Medium | Automate | Common validation scenario |
| AUTO_LOGIN_005 | Submit login with empty password | Medium | Automate | Common validation scenario |
| AUTO_LOGIN_006 | Verify error message UI text | Medium | Manual first | Error message wording may change and requires review |
| AUTO_LOGIN_007 | Verify inactive user cannot login | High | Pending | Requires inactive test account |
| AUTO_LOGIN_008 | Verify locked user cannot login | High | Pending | Requires locked test account |

---

## Not Automated for Now

| Scenario | Reason |
|---|---|
| Inactive user login | Test account not available yet |
| Locked user login | Test account not available yet |
| Visual styling of error messages | Better checked manually first |
| Token validation | Covered better through API testing using Postman |

---

## Automation Scope for First Playwright Cycle

The first automation cycle will cover:

1. Open login page
2. Valid login
3. Wrong password
4. Empty username
5. Empty password

---

## Entry Criteria

Automation can start when:

- Node.js is installed
- VS Code is available
- Project folder is ready
- Login test scenarios are documented
- Test site or demo login page is available

---

## Exit Criteria

Automation cycle can be closed when:

- Playwright project is initialized
- Login test file is created
- At least one login test runs successfully
- Test result is generated
- Automation files are committed to Git

---

## QA Recommendation

Start automation with the login smoke scenario first, then continue with valid and invalid login cases.

Playwright should be used first because it is modern, fast, and easier to integrate with JavaScript-based automation projects.
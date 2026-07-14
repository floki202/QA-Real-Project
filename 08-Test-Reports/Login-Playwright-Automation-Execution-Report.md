# Login Playwright Automation Execution Report

## Project Name
QA Real Project

## Feature
User Login

## Automation Tool
Playwright

## Browser
Chromium

## Test Website
https://www.saucedemo.com/

## Test File
06-Automation-Playwright/tests/login.spec.js

## Execution Command
npx playwright test tests/login.spec.js --project=chromium --headed

## Execution Summary

| Total Automated Test Cases | Passed | Failed | Blocked | Not Run |
|---|---:|---:|---:|---:|
| 6 | 6 | 0 | 0 | 0 |

## Test Execution Details

| Automation ID | Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| AUTO_LOGIN_001 | Open login page successfully | Login page should open and login fields should be visible | Login page opened successfully and fields were visible | Passed |
| AUTO_LOGIN_002 | Login with valid credentials | User should be redirected to inventory page | User was redirected to inventory page successfully | Passed |
| AUTO_LOGIN_003 | Login with wrong password | Error message should be displayed | Error message was displayed correctly | Passed |
| AUTO_LOGIN_004 | Login with empty username | Username required error should be displayed | Username required error was displayed correctly | Passed |
| AUTO_LOGIN_005 | Login with empty password | Password required error should be displayed | Password required error was displayed correctly | Passed |
| AUTO_LOGIN_006 | Locked user cannot login | Locked user error should be displayed | Locked user error was displayed correctly | Passed |

## QA Notes

1. Playwright setup was completed successfully.
2. Chromium browser was used for the first automation cycle.
3. Six login UI automation scenarios were executed.
4. All automated login test cases passed.
5. These tests are suitable for future regression testing.

## Recommendation

The login automation suite is ready for the current training scope.

Next steps:
1. Add screenshots or traces for failed tests.
2. Add automation report review.
3. Connect automation scenarios with Jira/TFS test cases.
4. Later, run the same tests in CI/CD.
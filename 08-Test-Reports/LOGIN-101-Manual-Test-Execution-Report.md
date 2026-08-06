# LOGIN-101 Manual Test Execution Report

## Execution Context

| Field | Value |
|---|---|
| Project | QA Real Project |
| User Story | 32 - LOGIN-101 - User Login |
| Test Plan | 42 - QA Real Project Team_Stories_QA Real Project |
| Test Suite | 44 - 32 : LOGIN-101 - User Login |
| Test Configuration | Windows 10 |
| Tester | Ahmed Rashad |
| Execution Source | Azure DevOps Test Management |
| Execution Date | August 6, 2026 |

Browser and build details were not provided by Azure DevOps and are therefore not recorded.

## Execution Summary

| Total Executed | Passed | Failed | Blocked | Not Run |
|---:|---:|---:|---:|---:|
| 7 | 6 | 1 | 0 | 0 |

## Test Execution Details

| Azure ID | Test Case Title | Expected Behavior | Actual Result | Status |
|---:|---|---|---|---|
| 41 | TC_LOGIN_001 - Valid login with correct username and password | An active registered user logs in and reaches the inventory page. | Expected behavior met in the latest Suite 44 execution; no additional actual-result text was exposed. | Passed |
| 45 | TC_LOGIN_002 - Login with wrong password | Login is rejected, an error is displayed, and inventory access is prevented. | Expected behavior met in the latest Suite 44 execution; no additional actual-result text was exposed. | Passed |
| 46 | TC_LOGIN_003 - Login with missing username | Login is rejected, username-required validation is displayed, and inventory access is prevented. | Expected behavior met in the latest Suite 44 execution; no additional actual-result text was exposed. | Passed |
| 47 | TC_LOGIN_004 - Login with missing password | Login is rejected, password-required validation is displayed, and inventory access is prevented. | Expected behavior met in the latest Suite 44 execution; no additional actual-result text was exposed. | Passed |
| 48 | TC_LOGIN_005 - Login with empty username | Login is rejected, username-required validation is displayed, and inventory access is prevented. | Expected behavior met in the latest Suite 44 execution; no additional actual-result text was exposed. | Passed |
| 49 | TC_LOGIN_006 - Login with empty password | Login is rejected, password-required validation is displayed, and inventory access is prevented. | Expected behavior met in the latest Suite 44 execution; no additional actual-result text was exposed. | Passed |
| 50 | TC_LOGIN_007 - Locked user cannot log in | Authentication is rejected, locked-account feedback is displayed, and no inventory access or authenticated session is granted. | The locked-out user logged in and accessed the inventory page. No locked-account error was displayed. | Failed |

## Defect Summary

| Bug ID | Title | Severity | Priority | State | Retest |
|---:|---|---|---:|---|---|
| 51 | LOGIN-101: Locked-out user can log in and access the inventory page | 1 - Critical | 1 | New | Not yet performed |

## Overall Result

The suite completed with 6 Passed and 1 Failed. LOGIN-101 is not ready for full QA sign-off while Critical Bug 51 remains New. The defect must be fixed and TC_LOGIN_007 must be retested before release consideration.


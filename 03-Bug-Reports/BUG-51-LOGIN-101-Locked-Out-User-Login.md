# Bug Report

## Bug ID
51

## Bug Title
LOGIN-101: Locked-out user can log in and access the inventory page

## Related User Story
32 - LOGIN-101 - User Login

## Related Test Case
50 - TC_LOGIN_007 - Locked user cannot log in

## Test Management Context

- Test Plan: 42 - QA Real Project Team_Stories_QA Real Project
- Test Suite: 44 - 32 : LOGIN-101 - User Login
- Azure Test Result: `TcmResult/16.100000`

## Environment

- URL: https://www.saucedemo.com/
- Test Configuration: Windows 10
- Tester: Ahmed Rashad
- Browser: Not provided by Azure DevOps
- Build: Not provided by Azure DevOps

## Preconditions

1. The SauceDemo login page is available.
2. `locked_out_user` exists and has a locked account status.
3. The user is logged out.

## Test Data

- Username: `locked_out_user`
- Password: `secret_sauce`

## Steps to Reproduce

1. Open https://www.saucedemo.com/.
2. Enter `locked_out_user` in the username field.
3. Enter `secret_sauce` in the password field.
4. Click the Login button.
5. Verify that locked-account feedback is displayed.
6. Verify that the user remains on the login page.
7. Verify that inventory content is inaccessible.

## Expected Result

- Authentication is rejected because the account is locked.
- A locked-account error is displayed.
- The user is not redirected to `/inventory.html`.
- Inventory content is inaccessible and no authenticated session is established.

Example only, not exact requirement text: `Epic sadface: Sorry, this user has been locked out.`

## Actual Result

The locked-out user can log in and access the inventory page. Azure DevOps recorded steps 1-3 as Passed and steps 4-7 as Failed.

## Severity
1 - Critical

## Priority
1

## Current State
New

## Evidence

- Azure Test Result: `TcmResult/16.100000`
- Screenshot or screen-recording placeholder: Not yet attached to this local report.

## Retest Status
Not yet performed.


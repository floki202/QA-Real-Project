# BUG-69 - RESET-101 Missing Automatic Login Redirect

## Source of Truth

**Azure DevOps Bug ID:** 69  
**User Story:** 52 - RESET-101 - Reset Password  
**Related Test Case:** TC_RESET_001 - Successfully reset password using a registered email

> This document is a portfolio documentation snapshot.
> The authoritative defect record remains Azure DevOps Bug 69.

---

## Bug Title

RESET-101: User is not automatically redirected to the Login page after a successful password reset

---

## Description

After successfully resetting the password, the system displays a success message but does not automatically redirect the user to the Login page as required by AC10.

Instead, the user remains on the password reset success page and must manually click the "Go to Login" link.

---

## Steps to Reproduce

1. Navigate to `http://localhost:3000/forgot-password`.
2. Enter the registered email address `user@test.com`.
3. Click **Submit**.
4. Open the reset email from the QA Test Mailbox.
5. Open the valid Reset Password link.
6. Enter `Test@1234` in both **New Password** and **Confirm Password**.
7. Click **Submit**.

---

## Actual Result

The password is reset successfully and a success message is displayed.

However, the user remains on the **Password Changed Successfully** page.

A **Go to Login** link is displayed and manual navigation is required.

---

## Expected Result

After a successful password reset, the system should:

1. Display a success message.
2. Automatically redirect the user to the Login page.

---

## Acceptance Criterion

**AC10**

After a successful password reset, the system shall redirect the user to the Login page and display a success message.

---

## Environment

- OS: Windows 10
- Browser: Google Chrome
- Environment: Local QA Test Environment
- Application URL: `http://localhost:3000`

---

## Severity

**3 - Medium**

The main password reset functionality works successfully and the user's password is changed.

The defect affects the expected post-reset navigation flow, but a manual workaround is available through the **Go to Login** link.

---

## Priority

**2**

The defect should be fixed before final QA sign-off because AC10 is not fully satisfied.

---

## Test Execution Result

**TC_RESET_001: Failed**

The failure occurred because the automatic redirect required by AC10 did not occur.

Other tested behaviors within the same test case, including successful password change, new-password login, and rejection of the old password, worked successfully.

---

## Traceability

`RESET-101 → AC10 → TC_RESET_001 → Failed → Bug 69`

---

## Current Status

**State:** New  
**Retest:** Pending developer fix  
**Regression:** Pending
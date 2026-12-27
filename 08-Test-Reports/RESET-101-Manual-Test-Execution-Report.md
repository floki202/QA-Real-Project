# RESET-101 - Manual Test Execution Report

## 1. Feature Information

**User Story ID:** 52  
**Feature:** RESET-101 - Reset Password  
**Testing Type:** Manual Functional Testing  
**Environment:** Local QA Test Environment  
**OS:** Windows 10  
**Browser:** Google Chrome  

---

## 2. Test Scope

Manual testing was performed to validate the Reset Password functionality against the Acceptance Criteria defined for RESET-101.

The executed coverage included:

- Registered email password reset
- Unregistered email handling
- Generic response behavior
- Reset link expiration
- Single-use reset links
- Previous link invalidation
- Password policy validation
- Current-password reuse prevention
- Password confirmation validation
- Successful password reset flow
- Old/new password authentication behavior
- Session termination after password reset
- Locked account behavior
- Social-login-only account behavior

---

## 3. Execution Summary

| Metric | Result |
|---|---|
| Total Test Cases | 15 |
| Executed | 15 |
| Passed | 14 |
| Failed | 1 |
| Blocked | 0 |
| Not Run | 0 |

---

## 4. Failed Test Case

### TC_RESET_001
**Title:** Successfully reset password using a registered email

**Result:** Failed

The password was successfully changed and the success message was displayed.

However, after the successful reset, the system did not automatically redirect the user to the Login page as required by AC10.

The user had to manually click the **Go to Login** link.

---

## 5. Defects

### Bug 69

**Title:** RESET-101: User is not automatically redirected to the Login page after a successful password reset

**Severity:** 3 - Medium  
**Priority:** 2  
**State:** New

**Related Acceptance Criterion:** AC10  
**Related Test Case:** TC_RESET_001

Detailed defect documentation:

`03-Bug-Reports/BUG-69-RESET-101-Missing-Login-Redirect.md`

---

## 6. Acceptance Criteria Status

All defined Acceptance Criteria were covered by manual testing.

AC01 through AC09 and AC11 through AC13 behaved as expected during the related test executions.

AC10 is not fully satisfied because the required automatic redirect to the Login page does not occur after a successful password reset.

Detailed traceability is available in:

`02-Test-Cases/RESET-101-Test-Coverage-Matrix.md`

---

## 7. Test Conclusion

Manual functional test execution for RESET-101 has been completed.

All 15 planned test cases were executed.

14 test cases passed successfully.

1 test case failed due to Bug 69.

The core password reset functionality is operational, including password update, reset-link security controls, password validation, session handling, and authentication behavior.

However, AC10 remains unsatisfied while Bug 69 is open.

---

## 8. QA Status

**Manual Testing:** Completed

**Open Defects:** 1

**Retest:** Pending developer fix

**Regression Testing:** Pending

**Final QA Sign-off:** Pending

RESET-101 should not receive final QA sign-off until Bug 69 is fixed, successfully retested, and the required regression testing is completed.
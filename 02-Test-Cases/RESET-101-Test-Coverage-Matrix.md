# RESET-101 - Test Coverage Matrix

## User Story
RESET-101 - Reset Password

## Manual Test Execution Status
- Total Test Cases: 15
- Executed: 15
- Passed: 14
- Failed: 1
- Open Defects: 1

## Coverage Matrix

| Requirement / Acceptance Criteria | Test Case ID | Test Case Title | Execution Result | Defect ID | Notes |
|---|---|---|---|---|---|
| AC10 - After a successful password reset, the user should be automatically redirected to the Login page | TC_RESET_001 | Successfully reset password using a registered email | Failed | Bug 69 | Password reset succeeded, but automatic redirect to Login did not occur |
| AC01 - Password reset shall be available only for accounts using email/password authentication | TC_RESET_015 | Verify password reset behavior for a social-login-only account | Passed | N/A | Social-login-only account cannot use the standard password reset flow |
| AC02 - Password reset link shall be sent only to a registered email address | TC_RESET_001 | Successfully reset password using a registered email | Failed overall | Bug 69 | AC02-related behavior passed: reset link was sent to the registered email. Failure belongs to AC10, not AC02 |

| AC02 - Password reset link shall be sent only to a registered email address | TC_RESET_002 | Reset password request using an unregistered email | Passed | N/A | No reset email or reset link was generated for the unregistered email |
| AC03 - Same generic response shall be displayed for registered and unregistered emails | TC_RESET_001, TC_RESET_002 | Verify generic reset response for registered/unregistered emails | Passed | N/A | Same generic response was displayed in both cases without revealing account existence |
| AC04 - Reset link shall expire after 15 minutes and must not be accepted afterward | TC_RESET_003 | Reject password reset using an expired reset link | Passed | N/A | Expired reset link was rejected and password remained unchanged |
| AC05 - Reset link shall be valid for one successful password reset only | TC_RESET_004 | Reject reuse of an already used reset link | Passed | N/A | Used reset link was rejected on the second attempt |
| AC06 - Previous reset links shall be invalidated when a new reset link is requested | TC_RESET_005 | Previous reset links become invalid after requesting a new reset link | Passed | N/A | Previous reset link became invalid after issuing a newer link |
| AC07 - Password must contain at least 8 characters, uppercase, lowercase, number and special character | TC_RESET_006 | Reject password containing fewer than 8 characters | Passed | N/A | Minimum length validation passed |
| AC07 - Password must contain at least 8 characters, uppercase, lowercase, number and special character | TC_RESET_007 | Reject password without an uppercase letter | Passed | N/A | Uppercase validation passed |
| AC07 - Password must contain at least 8 characters, uppercase, lowercase, number and special character | TC_RESET_008 | Reject password without a lowercase letter | Passed | N/A | Lowercase validation passed |
| AC07 - Password must contain at least 8 characters, uppercase, lowercase, number and special character | TC_RESET_009 | Reject password without a number | Passed | N/A | Number validation passed |
| AC07 - Password must contain at least 8 characters, uppercase, lowercase, number and special character | TC_RESET_010 | Reject password without a special character | Passed | N/A | Special-character validation passed |
| AC08 - New password shall be rejected if it is the same as the current password | TC_RESET_011 | Reject a new password that is the same as the current password | Passed | N/A | Same-as-current password was rejected |
| AC09 - Password reset shall be rejected when New Password and Confirm Password do not match | TC_RESET_012 | Reject password reset when New Password and Confirm Password do not match | Passed | N/A | Password mismatch was rejected |
| AC10 - After successful reset, redirect user to Login page and display success message | TC_RESET_001 | Successfully reset password using a registered email | Failed | Bug 69 | Success message appeared, but automatic redirect to Login did not occur |
| AC11 - Old password shall be rejected and new password shall allow login after reset | TC_RESET_001 | Successfully reset password using a registered email | Passed for AC11 | N/A | New password allowed login and old password was rejected |
| AC12 - All existing user sessions shall be terminated after successful password reset | TC_RESET_013 | Terminate all active sessions after a successful password reset | Passed | N/A | Existing sessions were invalidated after reset |
| AC13 - Password reset shall not change the status of a locked account | TC_RESET_014 | Verify that a locked account remains locked after a successful password reset | Passed | N/A | Locked account remained locked after password reset |
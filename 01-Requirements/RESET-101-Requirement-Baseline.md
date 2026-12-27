# RESET-101 - Reset Password Requirement Baseline

## Source of Truth

**Azure DevOps User Story:** 52
**Title:** RESET-101 - Reset Password

> This document is a portfolio and traceability snapshot.
> The authoritative source of truth remains the Azure DevOps User Story and its Acceptance Criteria.

---

## User Story

**As a registered user, I want to reset my forgotten password using my registered email, so that I can regain access to my account securely.**

---

## Acceptance Criteria

### AC01

The password reset feature shall be available only for accounts using email/password authentication.

### AC02

The system shall send a password reset link only to a registered email address.

### AC03

The system shall display the same generic response for both registered and unregistered email addresses.

### AC04

The reset link shall expire after 15 minutes and must not be accepted afterward.

### AC05

The reset link shall be valid for one successful password reset only. Any subsequent attempt using the same link shall be rejected.

### AC06

The system shall invalidate all previous password reset links when the user requests a new reset link.

### AC07

The system shall accept a new password only if it contains at least 8 characters, including at least one uppercase letter, one lowercase letter, one number, and one special character.

### AC08

The system shall reject the new password if it is the same as the current password.

### AC09

The system shall reject the password reset if the New Password and Confirm Password fields do not match.

### AC10

After a successful password reset, the system shall redirect the user to the Login page and display a success message.

### AC11

After a successful password reset, the system shall reject the old password and allow the user to log in using the new password.

### AC12

After a successful password reset, the system shall terminate all existing user sessions on all devices.

### AC13

Resetting the password shall not change the status of a locked account.

---

## Requirement Review Notes

The following areas were clarified during static testing before test design:

* Password reset is performed using a reset link sent by email.
* Reset links are valid for 15 minutes.
* Reset links are single-use.
* Requesting a new reset link invalidates previous reset links.
* Registered and unregistered email addresses receive the same generic response to reduce account enumeration risk.
* Password policy requirements were explicitly defined.
* Successful password reset terminates existing sessions.
* Password reset does not unlock a locked account.
* Social-login-only accounts do not use the standard local password reset flow.

---

## Traceability

Detailed mapping between Acceptance Criteria, Test Cases, execution results, and defects is maintained in:

`02-Test-Cases/RESET-101-Test-Coverage-Matrix.md`

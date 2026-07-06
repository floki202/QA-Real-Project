# Bug Report

## Bug ID
BUG_LOGIN_001

## Bug Title
Login form does not validate invalid email format

## Related Test Case
TC_LOGIN_005

## Module
Login

## Environment
- OS: Windows
- Browser: Chrome
- Test Type: Manual Testing
- Build: QA Practice Build

## Severity
Medium

## Priority
High

## Preconditions
User is on the login page.

## Test Data
- Email: invalid-email
- Password: Valid@123

## Steps to Reproduce
1. Open the login page.
2. Enter invalid-email in the email field.
3. Enter Valid@123 in the password field.
4. Click the Login button.

## Expected Result
The system should display a clear validation message such as:
Invalid email format

## Actual Result
The system does not display an invalid email format validation message.

## Status
Open

## Attachment
Screenshot or screen recording should be attached if available.

## Notes
This issue may affect user input validation and can lead to poor data quality or incorrect login behavior.
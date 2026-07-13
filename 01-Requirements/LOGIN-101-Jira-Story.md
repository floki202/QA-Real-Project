# LOGIN-101 - User Login

## Ticket Type
User Story

## Priority
High

## Sprint
Sprint 1 - Authentication Module

## Status
Ready for QA

## Assigned QA
Ahmed Rashad

## Feature
User Login

## User Story

As a registered user,  
I want to login using my username and password,  
So that I can access my account securely.

## Business Description

The system should allow registered active users to login using valid credentials.  
The login process should validate the user input, authenticate the user, return an access token after successful login, and prevent invalid, inactive, or locked users from accessing the system.

## Acceptance Criteria

1. Active registered users should be able to login using valid username and password.
2. The system should reject login attempts with wrong password.
3. The system should reject login attempts when username is missing.
4. The system should reject login attempts when password is missing.
5. The system should reject login attempts when username is empty.
6. The system should reject login attempts when password is empty.
7. The system should return an access token after successful login.
8. The system should not return an access token for failed login attempts.
9. The system should allow only users with Active account status to login.
10. The system should prevent Inactive or Locked users from logging in.
11. The system should update LastLoginDate after successful login.
12. The system should not update LastLoginDate for failed login attempts or non-active users.

## QA Scope

The QA scope for this ticket includes:

- Manual Testing
- API Testing using Postman
- Database Validation using SQL Server
- Bug Reporting
- Test Execution Reporting
- Regression Testing
- Automation Candidate Selection

## Out of Scope

The following items are not covered in this ticket:

- Password reset
- User registration
- Multi-factor authentication
- OTP verification
- Remember me functionality
- Account lock after multiple failed attempts

## QA Questions

1. Should users login using username only, email only, or both?
2. What exact error message should appear for invalid credentials?
3. Should missing username and missing password have separate validation messages?
4. Should inactive users receive a different message from locked users?
5. Should LastLoginDate update only after successful login?
6. What is the access token expiry time?
7. Should failed login attempts be logged?
8. Should the login API return 400 or 401 for invalid credentials?

## Risks

1. Invalid users may access the system if authentication validation is weak.
2. Generic error messages may confuse users.
3. Access token may be returned incorrectly for failed login attempts.
4. LastLoginDate may be updated incorrectly for failed login attempts.
5. Inactive or locked users may login if account status is not validated.

## Related Test Artifacts

| Artifact Type | File / Tool |
|---|---|
| Manual Test Scenarios | 02-Test-Cases/login-test-scenarios.md |
| Manual Test Cases | 02-Test-Cases/login-test-cases.md |
| Bug Report | 03-Bug-Reports/BUG-LOGIN-001-Invalid-Email-Format.md |
| API Test Cases | 04-Postman-API/Login-API-Test-Cases.md |
| Postman Collection | 04-Postman-API/QA Real project-login API.postman_collection.json |
| SQL Queries | 05-SQL-Queries/Login-DB-Validation-Queries.sql |
| API Execution Report | 08-Test-Reports/Login-API-Test-Execution-Report.md |
| DB Execution Report | 08-Test-Reports/Login-DB-Test-Execution-Report.md |

## QA Entry Criteria

Testing can start when:

1. Login requirements are available.
2. Login API endpoint is available.
3. Test users are available.
4. Database access is available for validation.
5. Build is deployed to the QA environment.

## QA Exit Criteria

Testing can be closed when:

1. All planned test cases are executed.
2. All critical and high severity bugs are fixed or approved.
3. API test cases are executed.
4. Database validation is completed.
5. Regression testing is completed.
6. Test execution summary is prepared.
7. QA sign-off is provided.
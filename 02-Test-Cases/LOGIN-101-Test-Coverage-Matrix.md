# LOGIN-101 Test Coverage Matrix

## Project Name
QA Real Project

## Feature
User Login

## Related Requirement
LOGIN-101 - User Login

## Purpose

This document maps the LOGIN-101 acceptance criteria to the related manual, API, database, and reporting artifacts.

The purpose is to ensure that all login requirements are covered by testing activities and that no acceptance criterion is left untested.

## Coverage Matrix

| Acceptance Criteria ID | Acceptance Criteria | Manual Coverage | API Coverage | DB Coverage | Related Artifact | Status |
|---|---|---|---|---|---|---|
| AC_LOGIN_001 | Active registered users should be able to login using valid username and password | Covered | API_LOGIN_001 | DB_LOGIN_001, DB_LOGIN_004 | Login test cases, API report, DB report | Passed |
| AC_LOGIN_002 | The system should reject login attempts with wrong password | Covered | API_LOGIN_002 | Not Required | API test cases, API report | Passed |
| AC_LOGIN_003 | The system should reject login attempts when username is missing | Covered | API_LOGIN_004 | Not Required | API test cases, API report | Passed |
| AC_LOGIN_004 | The system should reject login attempts when password is missing | Covered | API_LOGIN_003 | Not Required | API test cases, API report | Passed |
| AC_LOGIN_005 | The system should reject login attempts when username is empty | Covered | API_LOGIN_005 | Not Required | API test cases, API report | Passed |
| AC_LOGIN_006 | The system should reject login attempts when password is empty | Covered | API_LOGIN_006 | Not Required | API test cases, API report | Passed |
| AC_LOGIN_007 | The system should return an access token after successful login | Covered | API_LOGIN_001 | Not Required | API execution report | Passed |
| AC_LOGIN_008 | The system should not return an access token for failed login attempts | Covered | API_LOGIN_002 to API_LOGIN_006 | Not Required | API execution report | Passed |
| AC_LOGIN_009 | The system should allow only users with Active account status to login | Partially Covered | Covered for active user | DB_LOGIN_001 | DB validation report | Passed |
| AC_LOGIN_010 | The system should prevent Inactive or Locked users from logging in | Partially Covered | Not Fully Covered | DB_LOGIN_002, DB_LOGIN_003, DB_LOGIN_005 | DB validation report | Partially Covered |
| AC_LOGIN_011 | The system should update LastLoginDate after successful login | Not Covered in API | Not Covered | DB_LOGIN_004 | DB validation report | Passed |
| AC_LOGIN_012 | The system should not update LastLoginDate for failed login attempts or non-active users | Not Covered in API | Not Covered | DB_LOGIN_005 | DB validation report | Passed |

## Coverage Summary

| Coverage Type | Total |
|---|---|
| Total Acceptance Criteria | 12 |
| Fully Covered | 10 |
| Partially Covered | 2 |
| Not Covered | 0 |

## Notes

1. API testing covered valid login, invalid password, missing fields, and empty fields.
2. Database validation covered user existence, account status, and LastLoginDate behavior.
3. Inactive and locked user login prevention is partially covered because database status was validated, but API/UI behavior for those users still needs direct execution.
4. LastLoginDate update was simulated through SQL for training purposes.
5. Future automation should focus on high-value regression scenarios such as valid login, invalid login, and empty field validation.

## QA Recommendation

The LOGIN-101 feature has strong test coverage across API and database validation.

Additional direct UI/API tests should be added for inactive and locked users if the environment provides valid test accounts for those statuses.
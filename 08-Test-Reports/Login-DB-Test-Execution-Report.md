# Login Database Test Execution Report

## Project Name
QA Real Project

## Feature
Login

## Test Type
Database Validation Testing

## Database
SQL Server

## Database Name
QA_Real_Project_DB

## Table Used
Users

## Purpose
Validate login-related user data in the database and ensure account status and login date behavior are correct.

## Execution Summary

| Total DB Test Cases | Passed | Failed | Blocked | Not Run |
|---|---|---|---|---|
| 5 | 5 | 0 | 0 | 0 |

## Test Execution Details

| Test Case ID | Scenario | SQL Validation | Expected Result | Actual Result | Status | Notes |
|---|---|---|---|---|---|---|
| DB_LOGIN_001 | Verify active user exists in database | Query user by username = emilys | User should exist and AccountStatus should be Active | User emilys exists with AccountStatus = Active | Passed | Valid login user exists |
| DB_LOGIN_002 | Verify inactive user status | Query user by username = john.doe | User should exist with AccountStatus = Inactive | User john.doe exists with AccountStatus = Inactive | Passed | Inactive user found correctly |
| DB_LOGIN_003 | Verify locked user status | Query user by username = wronguser | User should exist with AccountStatus = Locked | User wronguser exists with AccountStatus = Locked | Passed | Locked user found correctly |
| DB_LOGIN_004 | Verify LastLoginDate update after successful login | Update LastLoginDate for active user emilys | LastLoginDate should be updated for active user | LastLoginDate updated successfully for emilys | Passed | Successful login behavior simulated |
| DB_LOGIN_005 | Verify non-active users LastLoginDate remains NULL | Query users where AccountStatus is not Active | Inactive and locked users should have LastLoginDate = NULL | john.doe and wronguser have LastLoginDate = NULL | Passed | Non-active users were not updated |

## Observations

1. The active login user exists in the database.
2. Inactive and locked users are correctly stored with proper account statuses.
3. LastLoginDate was updated only for the active user.
4. Non-active users kept LastLoginDate as NULL.
5. SQL validation supports the login testing process by confirming backend data integrity.

## Final Result

All executed database validation test cases passed.

## Recommendation

The database behavior is acceptable for the tested login scenarios.  
In a real system, password values should not be stored as plain text and should be hashed securely.
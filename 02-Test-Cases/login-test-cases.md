# Login Feature Test Cases

## Feature
User Login

| Test Case ID | Test Scenario ID | Test Case Title | Preconditions | Test Steps | Test Data | Expected Result | Priority |
|---|---|---|---|---|---|---|---|
| TC_LOGIN_001 | TS_LOGIN_001 | Verify login with valid email and valid password | User is registered and on login page | 1. Enter valid registered email<br>2. Enter valid password<br>3. Click Login button | Email: valid_user@test.com<br>Password: Valid@123 | User should be logged in successfully and redirected to dashboard | High |
| TC_LOGIN_002 | TS_LOGIN_002 | Verify login with empty email field | User is on login page | 1. Leave email field empty<br>2. Enter valid password<br>3. Click Login button | Email: empty<br>Password: Valid@123 | System should display email required validation message | High |
| TC_LOGIN_003 | TS_LOGIN_003 | Verify login with empty password field | User is on login page | 1. Enter valid registered email<br>2. Leave password field empty<br>3. Click Login button | Email: valid_user@test.com<br>Password: empty | System should display password required validation message | High |
| TC_LOGIN_004 | TS_LOGIN_004 | Verify login with invalid password | User is on login page | 1. Enter valid registered email<br>2. Enter invalid password<br>3. Click Login button | Email: valid_user@test.com<br>Password: Wrong@123 | System should display invalid credentials error message | High |
| TC_LOGIN_005 | TS_LOGIN_005 | Verify login with invalid email format | User is on login page | 1. Enter invalid email format<br>2. Enter any password<br>3. Click Login button | Email: invalid-email<br>Password: Valid@123 | System should display invalid email format validation message | Medium |
| TC_LOGIN_006 | TS_LOGIN_006 | Verify password masking | User is on login page | 1. Click password field<br>2. Type password | Password: Valid@123 | Password characters should be hidden or masked | Medium |
| TC_LOGIN_007 | TS_LOGIN_007 | Verify successful login redirection | User is registered and on login page | 1. Enter valid credentials<br>2. Click Login button | Email: valid_user@test.com<br>Password: Valid@123 | User should be redirected to dashboard or home page | High |
| TC_LOGIN_008 | TS_LOGIN_008 | Verify login button behavior with empty required fields | User is on login page | 1. Leave email empty<br>2. Leave password empty<br>3. Click Login button | Email: empty<br>Password: empty | System should prevent login and display required field validation messages | Medium |
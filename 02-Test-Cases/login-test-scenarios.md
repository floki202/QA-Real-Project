# Login Feature Test Scenarios

## Feature
User Login

## Test Scenarios

| Scenario ID | Test Scenario | Requirement Covered | Priority |
|---|---|---|---|
| TS_LOGIN_001 | Verify that the user can login with valid registered email and valid password | Valid login with registered email and correct password | High |
| TS_LOGIN_002 | Verify that the system prevents login when the email field is empty | Email is required | High |
| TS_LOGIN_003 | Verify that the system prevents login when the password field is empty | Password is required | High |
| TS_LOGIN_004 | Verify that the system displays an error message for invalid email or password | Invalid credentials validation | High |
| TS_LOGIN_005 | Verify that the system displays validation for invalid email format | Invalid email format validation | Medium |
| TS_LOGIN_006 | Verify that the password field hides the entered characters | Password masking | Medium |
| TS_LOGIN_007 | Verify that the user is redirected to the dashboard after successful login | Successful login redirection | High |
| TS_LOGIN_008 | Verify that the login button behavior is correct when required fields are empty | Required fields validation | Medium |
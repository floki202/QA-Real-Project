# Login API Test Execution Report

## Project Name
QA Real Project

## Feature
Login API

## Tool Used
Postman

## API Base URL
https://dummyjson.com

## Endpoint
POST /auth/login

## Test Environment
- OS: Windows
- Tool: Postman
- Test Type: API Testing
- API Provider: DummyJSON

## Execution Summary

| Total API Test Cases | Passed | Failed | Blocked | Not Run |
|---|---|---|---|---|
| 6 | 6 | 0 | 0 | 0 |

## Test Execution Details

| Test Case ID | Scenario | Request Data | Expected Result | Actual Result | Status | Notes |
|---|---|---|---|---|---|---|
| API_LOGIN_001 | Valid Login | Valid username and valid password | API should return 200 OK and access token | 200 OK returned with accessToken and user data | Passed | Login successful |
| API_LOGIN_002 | Wrong Password | Valid username and wrong password | API should reject login and not return token | 400 Bad Request returned with message "Invalid credentials", no accessToken | Passed | Negative test handled correctly |
| API_LOGIN_003 | Missing Password | Username only, password missing | API should reject request without password | 400 Bad Request returned, no accessToken | Passed | Validation handled correctly |
| API_LOGIN_004 | Missing Username | Password only, username missing | API should reject request without username | 400 Bad Request returned with message "Username and password required", no accessToken | Passed | Message is generic |
| API_LOGIN_005 | Empty Username | Username is empty, password provided | API should reject request with empty username | 400 Bad Request returned with message "Username and password required", no accessToken | Passed | Message is generic |
| API_LOGIN_006 | Empty Password | Username provided, password is empty | API should reject request with empty password | 400 Bad Request returned with message "Username and password required", no accessToken | Passed | Message is generic |

## Observations

1. The Login API successfully returns an access token for valid credentials.
2. The API rejects invalid or incomplete login requests.
3. The API does not return accessToken for failed login attempts.
4. Some validation messages are generic, such as "Username and password required".
5. More specific validation messages could improve API clarity.

## Final Result

The Login API passed the executed API test cases.
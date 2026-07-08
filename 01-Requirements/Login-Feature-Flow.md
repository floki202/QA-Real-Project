# Login Feature Flow

## Feature
User Login

## Purpose
This document explains what happens when a user tries to login to the system.

## User Flow

1. The user opens the login page.
2. The user enters email and password.
3. The user clicks the Login button.
4. The frontend validates the input fields.
5. If the fields are valid, the frontend sends a request to the Login API.
6. The backend receives the email and password.
7. The backend checks if the user exists in the database.
8. The backend checks if the password is correct.
9. If the credentials are valid, the backend returns a success response.
10. The system redirects the user to the dashboard.
11. If the credentials are invalid, the backend returns an error response.
12. The frontend displays the error message to the user.

## Expected Login API Behavior

### Valid Login
- Request contains valid email and valid password.
- API should return success status.
- API should return user data or authentication token.
- User should be redirected to dashboard.

### Invalid Email Format
- Request contains invalid email format.
- API should return validation error.
- User should not be logged in.

### Invalid Password
- Request contains valid email and wrong password.
- API should return invalid credentials error.
- User should not be logged in.

### Empty Email or Password
- Request has missing required fields.
- API should return required field validation error.
- User should not be logged in.

## Data to Validate

When testing login, the tester may need to check:

- User exists in the database.
- User account status is active.
- Email is saved correctly.
- Last login date may be updated after successful login.
- Invalid login should not create wrong data.

## QA Notes

As a QA Engineer, I should not only test the Login button from the UI.
I should also check:

- Frontend validation.
- API response.
- Error messages.
- Status codes.
- Database data if applicable.
- Security behavior such as password masking and invalid access prevention.
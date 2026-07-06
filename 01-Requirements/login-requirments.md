# Login Feature Requirements

## Feature Name
User Login

## Description
The login feature allows registered users to access the system using their valid email and password.

## Business Rules

1. The user must enter a registered email address.
2. The user must enter the correct password.
3. The system should display an error message if the email or password is incorrect.
4. The system should not allow login with empty email or empty password.
5. The password field should hide the entered characters.
6. After successful login, the user should be redirected to the home page or dashboard.
7. The system should display a clear validation message for invalid email format.
8. The login button should be disabled or validation should appear when required fields are empty.

## Positive Scenario

### Valid Login
Given the user is on the login page  
When the user enters a valid registered email and valid password  
And clicks the Login button  
Then the system should redirect the user to the dashboard  

## Negative Scenarios

### Empty Email
Given the user is on the login page  
When the user leaves the email field empty  
And enters a password  
And clicks the Login button  
Then the system should display an email required validation message  

### Empty Password
Given the user is on the login page  
When the user enters a valid email  
And leaves the password field empty  
And clicks the Login button  
Then the system should display a password required validation message  

### Invalid Credentials
Given the user is on the login page  
When the user enters an invalid email or invalid password  
And clicks the Login button  
Then the system should display an invalid credentials error message
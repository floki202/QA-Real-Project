-- Login Database Validation Queries
-- Project: QA Real Project
-- Feature: Login
-- Database: QA_Real_Project_DB

USE QA_Real_Project_DB;
GO

-- DB_LOGIN_001
-- Verify active login user exists in database
SELECT 
    UserId,
    Username,
    Email,
    AccountStatus,
    LastLoginDate
FROM Users
WHERE Username = 'emilys';
GO

-- DB_LOGIN_002
-- Verify inactive user status in database
SELECT 
    UserId,
    Username,
    Email,
    AccountStatus,
    LastLoginDate
FROM Users
WHERE Username = 'john.doe';
GO

-- DB_LOGIN_003
-- Verify locked user status in database
SELECT 
    UserId,
    Username,
    Email,
    AccountStatus,
    LastLoginDate
FROM Users
WHERE Username = 'wronguser';
GO

-- DB_LOGIN_004
-- Simulate successful login by updating LastLoginDate for active user
UPDATE Users
SET LastLoginDate = GETDATE()
WHERE Username = 'emilys'
  AND AccountStatus = 'Active';
GO

SELECT 
    UserId,
    Username,
    Email,
    AccountStatus,
    LastLoginDate
FROM Users
WHERE Username = 'emilys';
GO

-- DB_LOGIN_005
-- Verify inactive and locked users do not have LastLoginDate updated
SELECT 
    UserId,
    Username,
    Email,
    AccountStatus,
    LastLoginDate
FROM Users
WHERE AccountStatus <> 'Active';
GO
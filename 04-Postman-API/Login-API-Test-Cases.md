# Login API Test Cases

## Feature
User Login API

## API Information

| Field | Value |
|---|---|
| API Name | Login API |
| Method | POST |
| Endpoint | /api/login |
| Content-Type | application/json |

## Purpose
This document defines the API test cases for the Login feature.

The goal is to validate that the backend handles login requests correctly for valid and invalid inputs.

## API Request Body Example

```json
{
  "email": "valid_user@test.com",
  "password": "Valid@123"
}
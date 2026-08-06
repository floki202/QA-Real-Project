# LOGIN-101 Requirements Traceability Matrix

## Scope

This matrix uses Azure DevOps User Story 32, `LOGIN-101 - User Login`, as the authoritative requirements baseline. It maps the story's ten acceptance criteria to the linked Azure DevOps Test Cases, the latest Suite 44 execution outcomes, defects, and supporting local QA artifacts.

Azure DevOps execution context:

- Test Plan: 42 - QA Real Project Team_Stories_QA Real Project
- Test Suite: 44 - 32 : LOGIN-101 - User Login
- Configuration: Windows 10
- Tester: Ahmed Rashad
- Latest result: 7 executed, 6 Passed, 1 Failed

## Traceability Matrix

| AC | Authoritative Acceptance Criterion | Azure Test Case | Latest Outcome | Defect | Supporting Local Layers |
|---|---|---|---|---|---|
| AC1 | Active registered users should be able to login using valid username and password. | 41 - TC_LOGIN_001 | Passed | None | Manual, API_LOGIN_001, DB_LOGIN_001/004, Playwright |
| AC2 | The system should reject login attempts with wrong password. | 45 - TC_LOGIN_002 | Passed | None | Manual, API_LOGIN_002, Playwright |
| AC3 | The system should reject login attempts when username is missing. | 46 - TC_LOGIN_003 | Passed | None | Manual, API_LOGIN_004, Playwright |
| AC4 | The system should reject login attempts when password is missing. | 47 - TC_LOGIN_004 | Passed | None | Manual, API_LOGIN_003 |
| AC5 | The system should reject login attempts when username is empty. | 48 - TC_LOGIN_005 | Passed | None | Manual, API_LOGIN_005, Playwright |
| AC6 | The system should reject login attempts when password is empty. | 49 - TC_LOGIN_006 | Passed | None | Manual, API_LOGIN_006, Playwright |
| AC7 | The system should not allow locked users to login. | 50 - TC_LOGIN_007 | Failed | 51 | Manual, database status validation, Playwright |
| AC8 | The system should display a proper error message for failed login attempts. | 45, 46, 47, 48, 49, 50 | Mixed: TC50 Failed | 51 | Manual, API error handling, Playwright |
| AC9 | The system should redirect the user to the inventory/home page after successful login. | 41 - TC_LOGIN_001 | Passed | None | Manual, Playwright |
| AC10 | The system should not redirect the user after failed login attempts. | 45, 46, 47, 48, 49, 50 | Mixed: TC50 Failed | 51 | Manual, Playwright |

## Baseline Note

The local Jira-style story contains 12 criteria covering additional API token and database `LastLoginDate` behavior. Those remain valuable API/database requirements, but they are not identical to the current ten-criterion Azure DevOps User Story 32 baseline. This matrix keeps the Azure criteria authoritative while retaining the local API and database artifacts as separate testing layers.

## Defect and Retest Status

- Bug 51: `LOGIN-101: Locked-out user can log in and access the inventory page`
- Severity: 1 - Critical
- Priority: 1
- State: New
- Retest: Not yet performed


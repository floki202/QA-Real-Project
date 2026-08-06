# LOGIN-101 QA Execution Summary

## Project Name
QA Real Project

## Ticket
LOGIN-101 - User Login

## Feature
User Login

## QA Owner
Ahmed Rashad

## Test Cycle
Sprint 1 - Authentication Module

## Test Status
Failed - Critical defect requires fix and retest

---

## Summary

QA testing was completed for the LOGIN-101 User Login feature.

The testing covered login requirements from multiple angles, including requirement analysis, manual test design, API testing using Postman, database validation using SQL Server, bug reporting, and execution reporting.

The main objective was to verify that active users can login successfully, invalid login attempts are rejected, failed login attempts do not return an access token, and login-related database behavior is valid.

---

## Scope Covered

The following testing activities were completed:

- Requirement analysis
- Test scenario design
- Manual test case preparation
- Bug report documentation
- API testing using Postman
- Postman collection export
- API test execution report
- SQL database validation
- SQL validation query documentation
- Database test execution report
- Test coverage mapping
- Azure DevOps manual execution for Test Plan 42 / Suite 44

---

## Tools Used

| Tool | Purpose |
|---|---|
| VS Code | Documentation, test artifacts, reports, and project structure |
| Git | Version control and commit tracking |
| Postman | API testing |
| SQL Server Management Studio | Database validation |
| Command Prompt | Git commands and project management |

---

## Test Artifacts Created

| Artifact | Location |
|---|---|
| Jira Story Simulation | 01-Requirements/LOGIN-101-Jira-Story.md |
| Test Coverage Matrix | 02-Test-Cases/LOGIN-101-Test-Coverage-Matrix.md |
| API Test Cases | 04-Postman-API/Login-API-Test-Cases.md |
| Postman Collection | 04-Postman-API/QA Real project-login API.postman_collection.json |
| SQL Validation Queries | 05-SQL-Queries/Login-DB-Validation-Queries.sql |
| API Execution Report | 08-Test-Reports/Login-API-Test-Execution-Report.md |
| DB Execution Report | 08-Test-Reports/Login-DB-Test-Execution-Report.md |
| Azure Manual Execution Report | 08-Test-Reports/LOGIN-101-Manual-Test-Execution-Report.md |
| Requirements Traceability Matrix | 02-Test-Cases/LOGIN-101-Requirements-Traceability-Matrix.md |
| Azure Bug 51 Report | 03-Bug-Reports/BUG-51-LOGIN-101-Locked-Out-User-Login.md |

---

## API Testing Summary

| Total API Test Cases | Passed | Failed | Blocked | Not Run |
|---|---|---|---|---|
| 6 | 6 | 0 | 0 | 0 |

API testing verified:

- Valid login
- Wrong password
- Missing password
- Missing username
- Empty username
- Empty password
- Access token behavior
- Error handling for invalid requests

---

## Database Testing Summary

| Total DB Test Cases | Passed | Failed | Blocked | Not Run |
|---|---|---|---|---|
| 5 | 5 | 0 | 0 | 0 |

Database validation verified:

- Active user exists
- Inactive user exists
- Locked user exists
- LastLoginDate update for active user
- LastLoginDate remains NULL for non-active users

---

## Azure DevOps Manual Testing Summary

| Total Executed | Passed | Failed | Blocked | Not Run |
|---:|---:|---:|---:|---:|
| 7 | 6 | 1 | 0 | 0 |

The latest execution used Test Plan 42, Suite 44, and the Windows 10 configuration. Test Cases 41, 45, 46, 47, 48, and 49 Passed. Test Case 50, `TC_LOGIN_007 - Locked user cannot log in`, Failed because the locked-out user could log in and access the inventory page.

---

## Coverage Summary

| Coverage Type | Total |
|---|---|
| Total Acceptance Criteria | 12 |
| Fully Covered | 10 |
| Partially Covered | 2 |
| Not Covered | 0 |

---

## Partially Covered Items

The following items are partially covered:

1. Inactive user login prevention

Reason:

Database validation confirmed that inactive and locked users exist with the correct account statuses. Direct UI execution for an inactive user still requires a suitable inactive account. Locked-user behavior is no longer pending: it was directly executed through Azure DevOps and failed, producing Critical Bug 51.

---

## Bugs / Issues

Two bug reports are now documented across the local and Azure testing layers:

| Bug ID | Title | Severity | Status |
|---|---|---|---|
| BUG-LOGIN-001 | Invalid Email Format | Medium | Documented |
| 51 | LOGIN-101: Locked-out user can log in and access the inventory page | 1 - Critical | New |

---

## QA Observations

1. Valid login behavior was verified successfully through API testing.
2. Failed login attempts did not return an access token.
3. Validation messages for missing or empty fields are generic.
4. SQL validation confirmed correct user account statuses.
5. LastLoginDate behavior was validated through database simulation.
6. More specific validation messages would improve user and API clarity.
7. Locked-user behavior was directly tested and failed. Bug 51 is New and has not yet been retested.

---

## Risks

| Risk | Impact | Recommendation |
|---|---|---|
| Generic validation messages | Medium | Improve error messages for missing username or password |
| Locked user can access inventory | Critical | Fix Bug 51 and retest TC_LOGIN_007 |
| Inactive login not directly tested through UI | Medium | Provide a suitable inactive test account |
| Password stored as plain text in training DB | High in real systems | Use password hashing in real applications |
| LastLoginDate was simulated in SQL | Low for training | Validate through real backend behavior in real projects |

---

## QA Sign-off Decision

Status: Not ready for full QA sign-off

Reason:

The API and database layers passed their documented checks. Azure DevOps manual execution completed with 6 Passed and 1 Failed. Critical Bug 51 remains New and has not yet been retested.

---

## Final Recommendation

LOGIN-101 cannot receive full QA sign-off while Critical Bug 51 remains unresolved.

Before full production release, the team should:

1. Fix Bug 51 and retest TC_LOGIN_007.
2. Improve validation messages for missing and empty fields.
3. Confirm LastLoginDate update through the real backend service.
4. Ensure passwords are securely hashed in the real database.

# OrangeHRM Free Trial Manual Test Plan

**Application inspected:** https://opensource-demo.orangehrmlive.com

**Build observed:** OrangeHRM OS 5.9

**Execution account:** Demo `Admin` / `admin123`, as displayed on the login page

**Scope:** Manual functional and UI exploration only. This plan does not include Playwright scripts or framework changes.

## Verification Status

- **VERIFIED:** Behaviour was observed in the real application during this session.
- **NOT VERIFIED:** The workflow was identified in the UI but was not executed to completion, or the result could not be confirmed without changing shared demo data or using unavailable external services.

For a NOT VERIFIED case, the Expected Result is explicitly marked as **NOT VERIFIED**; no result is assumed.

## Common Preconditions

- A working internet connection is available.
- The tester can access the OrangeHRM demo login page.
- Browser JavaScript and cookies are enabled.
- The demo credentials are entered exactly as shown on the login page.
- Shared demo data may have changed because the environment is public. Records shown in examples are observations, not guaranteed baseline data.

## Verified Test Cases

### TC-AUTH-001 - Login with valid demo credentials

- **Module:** Authentication
- **Test Scenario:** Positive login
- **Preconditions:** User is logged out and on the login page.
- **Test Data:** Username `Admin`; Password `admin123`
- **Detailed Test Steps:**
  1. Open `/web/index.php/auth/login`.
  2. Confirm the Login heading and the displayed demo credentials are visible.
  3. Enter `Admin` in Username.
  4. Enter `admin123` in Password.
  5. Select **Login**.
- **Expected Result:** The application opens `/web/index.php/dashboard/index`. The Dashboard heading is visible and the profile name `manda user` is shown. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / Smoke

### TC-AUTH-002 - Login with invalid credentials

- **Module:** Authentication
- **Test Scenario:** Negative login
- **Preconditions:** User is logged out and on the login page.
- **Test Data:** Username `wrong`; Password `wrong`
- **Detailed Test Steps:**
  1. Open the login page.
  2. Enter `wrong` in Username.
  3. Enter `wrong` in Password.
  4. Select **Login**.
  5. Observe the page and alert.
- **Expected Result:** The page remains on `/web/index.php/auth/login` and displays alert text `Invalid credentials`. **VERIFIED**
- **Priority:** High
- **Test Type:** Negative

### TC-AUTH-003 - Submit blank login form

- **Module:** Authentication
- **Test Scenario:** Required-field validation
- **Preconditions:** User is logged out and on the login page.
- **Test Data:** Username blank; Password blank
- **Detailed Test Steps:**
  1. Clear Username and Password.
  2. Select **Login**.
  3. Inspect the validation beneath each field.
- **Expected Result:** A `Required` message is shown under both Username and Password. **VERIFIED**
- **Priority:** High
- **Test Type:** Negative / Validation

### TC-AUTH-004 - Open Forgot Password page

- **Module:** Authentication / Password Reset
- **Test Scenario:** Navigation to reset workflow
- **Preconditions:** User is logged out and on the login page.
- **Test Data:** None
- **Detailed Test Steps:**
  1. Select **Forgot your password?**.
  2. Observe the page URL and heading.
- **Expected Result:** The application opens `/web/index.php/auth/requestPasswordResetCode`. The heading `Reset Password` is displayed, along with instruction `Please enter your username to identify your account to reset your password`. **VERIFIED**
- **Priority:** Medium
- **Test Type:** Positive / Navigation

### TC-AUTH-005 - Password reset with blank username

- **Module:** Authentication / Password Reset
- **Test Scenario:** Required-field validation
- **Preconditions:** The Reset Password page is open.
- **Test Data:** Username blank
- **Detailed Test Steps:**
  1. Leave Username blank.
  2. Select **Reset Password**.
  3. Observe the validation.
- **Expected Result:** `Required` is displayed below Username. **VERIFIED**
- **Priority:** High
- **Test Type:** Negative / Validation

### TC-AUTH-006 - Password reset with unknown username

- **Module:** Authentication / Password Reset
- **Test Scenario:** Unknown-username response
- **Preconditions:** The Reset Password page is open.
- **Test Data:** `username_that_does_not_exist`
- **Detailed Test Steps:**
  1. Enter `username_that_does_not_exist` in Username.
  2. Select **Reset Password**.
  3. Observe the resulting page.
- **Expected Result:** The application opens `/web/index.php/auth/sendPasswordReset` and shows the heading `Reset Password link sent successfully`, followed by `A reset password link has been sent to you via email.` and `You can follow that link and select a new password.` **VERIFIED**
- **Priority:** Medium
- **Test Type:** Negative / Security Behavior

### TC-DASH-001 - Verify Dashboard widgets and quick actions

- **Module:** Dashboard
- **Test Scenario:** Dashboard information display
- **Preconditions:** User is logged in as the demo administrator.
- **Test Data:** None
- **Detailed Test Steps:**
  1. Open Dashboard.
  2. Inspect the Time at Work, My Actions, Quick Launch, Buzz Latest Posts, Employees on Leave Today, Employee Distribution by Sub Unit, and Employee Distribution by Location panels.
  3. Confirm which controls and text are visible.
- **Expected Result:** The observed page contains the listed panels and the Quick Launch buttons `Assign Leave`, `Leave List`, `Timesheets`, `Apply Leave`, `My Leave`, and `My Timesheet`. The Employees on Leave Today panel shows `No Employees are on Leave Today` in the inspected session. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-DASH-002 - Verify Dashboard Quick Launch navigation

- **Module:** Dashboard
- **Test Scenario:** Navigation to leave and timesheet destinations
- **Preconditions:** User is on Dashboard.
- **Test Data:** None
- **Detailed Test Steps:**
  1. Select each Dashboard Quick Launch button one at a time.
  2. Return to Dashboard after each selection.
  3. Record the destination heading or URL.
- **Expected Result:** NOT VERIFIED - destinations were visible but individual button navigation was not executed.
- **Priority:** Medium
- **Test Type:** Positive / Navigation

### TC-PIM-001 - PIM employee search list

- **Module:** PIM
- **Test Scenario:** Inspect and search employee records
- **Preconditions:** User is logged in and PIM is available.
- **Test Data:** Search state default `Current Employees Only`; Employee Name blank; Employee Id blank
- **Detailed Test Steps:**
  1. Open PIM > Employee List.
  2. Confirm the `Employee Information` panel is visible.
  3. Confirm filter fields: Employee Name, Employee Id, Employment Status, Include, Supervisor Name, Job Title, and Sub Unit.
  4. Confirm **Reset**, **Search**, **Add**, and pagination controls are visible.
  5. Review the employee table columns.
- **Expected Result:** Employee Information is displayed and `(100) Records Found` was observed in the inspected page. Table columns include Id, First (& Middle) Name, Last Name, Job Title, Employment Status, Sub Unit, Supervisor, and Actions. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-PIM-002 - PIM employee search with unmatched data

- **Module:** PIM
- **Test Scenario:** Negative search
- **Preconditions:** PIM Employee List is open.
- **Test Data:** Employee Name `zzzz_no_such_employee_2991`
- **Detailed Test Steps:**
  1. Enter the test name in Employee Name.
  2. Select **Search**.
  3. Observe the table/result message.
- **Expected Result:** NOT VERIFIED - actual no-result text was not observed.
- **Priority:** Medium
- **Test Type:** Negative

### TC-PIM-003 - PIM Add Employee blank submission

- **Module:** PIM
- **Test Scenario:** Required-field validation
- **Preconditions:** User is on PIM > Add Employee.
- **Test Data:** Employee Full Name blank; Employee Id default
- **Detailed Test Steps:**
  1. Open PIM > Add Employee.
  2. Leave First Name and Last Name blank.
  3. Select **Save**.
  4. Inspect First Name and Last Name validation.
- **Expected Result:** `Required` is displayed below both First Name and Last Name. The page remains on Add Employee. **VERIFIED**
- **Priority:** High
- **Test Type:** Negative / Validation

### TC-PIM-004 - PIM Add Employee positive creation

- **Module:** PIM
- **Test Scenario:** Add employee
- **Preconditions:** User has PIM Add permission and can modify the shared demo data.
- **Test Data:** Unique first name, middle name, and last name; use the displayed default Employee Id or a unique available Id
- **Detailed Test Steps:**
  1. Open PIM > Add Employee.
  2. Enter unique values in First Name, Middle Name, and Last Name.
  3. Leave or replace Employee Id according to the test data.
  4. Leave Create Login Details unchecked unless login creation is explicitly in scope.
  5. Select **Save**.
  6. Search for the employee on PIM Employee List.
- **Expected Result:** NOT VERIFIED - not executed to avoid persistent shared-demo changes.
- **Priority:** High
- **Test Type:** Positive

### TC-PIM-005 - PIM employee profile tabs

- **Module:** PIM / My Info
- **Test Scenario:** Personal profile navigation
- **Preconditions:** User is logged in and a valid employee profile can be opened.
- **Test Data:** Employee `manda user`, empNumber observed as `7`
- **Detailed Test Steps:**
  1. Open My Info.
  2. Inspect tabs: Personal Details, Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, and Memberships.
  3. Open each tab.
  4. Return to Personal Details.
- **Expected Result:** My Info identifies `manda user`. Personal Details, Custom Fields, and Attachments sections are visible. The attachment table was observed with a `test.png` record. Tab-level content for all tabs was NOT VERIFIED. **VERIFIED, PARTIAL**
- **Priority:** High
- **Test Type:** Positive / Navigation

### TC-ADMIN-001 - Admin System Users list

- **Module:** Admin
- **Test Scenario:** Inspect system user management
- **Preconditions:** User is logged in as an administrator.
- **Test Data:** Default filter values
- **Detailed Test Steps:**
  1. Open Admin.
  2. Confirm User Management, Job, Organization, Qualifications, Nationalities, Corporate Branding, and Configuration menus.
  3. Confirm System Users filters: Username, User Role, Employee Name, and Status.
  4. Confirm **Reset**, **Search**, **Add**, and table rows.
- **Expected Result:** `(5) Records Found` was observed in the inspected session. The table contains Username, User Role, Employee Name, Status, and Actions. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-ADMIN-002 - Admin Add User blank submission

- **Module:** Admin
- **Test Scenario:** Required-field validation
- **Preconditions:** Add User page is open.
- **Test Data:** All required fields blank
- **Detailed Test Steps:**
  1. Open Admin > Add.
  2. Leave User Role, Employee Name, Status, Username, Password, and Confirm Password blank.
  3. Select **Save**.
  4. Inspect all validation messages.
- **Expected Result:** `Required` is displayed for User Role, Employee Name, Status, Username, and Password. `Passwords do not match` is displayed for Confirm Password. **VERIFIED**
- **Priority:** High
- **Test Type:** Negative / Validation

### TC-ADMIN-003 - Admin Add User mismatch and password boundaries

- **Module:** Admin
- **Test Scenario:** Password mismatch and strength boundaries
- **Preconditions:** Add User page is open.
- **Test Data:** Password `A` and confirm `A`; then mismatched `A` and `B`; if tested further, passwords at and below field limits
- **Detailed Test Steps:**
  1. Enter values for required fields according to an available employee and role.
  2. Enter unequal Password and Confirm Password values.
  3. Select **Save**.
  4. Observe validation.
- **Expected Result:** NOT VERIFIED - mismatch message was observed only with blank Password and blank Confirm Password. Specific strength and minimum/maximum boundary behavior was not tested.
- **Priority:** High
- **Test Type:** Negative / Boundary

### TC-LEAVE-001 - Inspect Leave List

- **Module:** Leave
- **Test Scenario:** Leave filter and records display
- **Preconditions:** User is logged in.
- **Test Data:** Observed defaults: From Date `2026-01-01`; To Date `2026-31-12`; Pending Approval selected
- **Detailed Test Steps:**
  1. Open Leave > Leave List.
  2. Inspect From Date, To Date, Show Leave with Status, Leave Type, Employee Name, Sub Unit, and Include Past Employees.
  3. Confirm topbar links and table columns.
- **Expected Result:** `(1) Record Found` was observed. Table columns include Date, Employee Name, Leave Type, Leave Balance (Days), Number of Days, Status, Comments, and Actions. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-LEAVE-002 - Apply Leave blank submission

- **Module:** Leave
- **Test Scenario:** Required-field validation
- **Preconditions:** Leave > Apply is open.
- **Test Data:** Leave Type blank; From Date blank; To Date blank
- **Detailed Test Steps:**
  1. Open Leave > Apply.
  2. Leave Leave Type, From Date, and To Date blank.
  3. Leave Comments blank.
  4. Select **Apply**.
- **Expected Result:** NOT VERIFIED - actual required-field messages were not captured after submission.
- **Priority:** High
- **Test Type:** Negative / Validation

### TC-LEAVE-003 - Apply Leave positive workflow

- **Module:** Leave
- **Test Scenario:** Submit leave request
- **Preconditions:** A valid leave entitlement and available leave balance exist for the logged-in employee.
- **Test Data:** Valid leave type, date range within the balance, and comment text
- **Detailed Test Steps:**
  1. Open Leave > Apply.
  2. Select a leave type.
  3. Enter valid From Date and To Date values.
  4. Enter a comment.
  5. Select **Apply**.
  6. Open My Leave or Leave List and search for the request.
- **Expected Result:** NOT VERIFIED - no available safe entitlement or balance was confirmed.
- **Priority:** High
- **Test Type:** Positive

### TC-LEAVE-004 - Apply Leave date boundaries

- **Module:** Leave
- **Test Scenario:** From-date/To-date boundary validation
- **Preconditions:** Leave Apply form is open.
- **Test Data:** To Date before From Date; From Date and To Date equal; weekend and holiday dates
- **Detailed Test Steps:**
  1. Enter a To Date earlier than From Date.
  2. Select **Apply**.
  3. Repeat with the same date for From and To.
  4. Repeat with the approved test organization's weekend/holiday dates.
- **Expected Result:** NOT VERIFIED - field-level date behavior was not executed.
- **Priority:** High
- **Test Type:** Negative / Boundary

### TC-TIME-001 - Time Employee Timesheet page

- **Module:** Time
- **Test Scenario:** Inspect timesheet actions
- **Preconditions:** User is logged in.
- **Test Data:** None
- **Detailed Test Steps:**
  1. Open Time > Timesheets > Employee Timesheets.
  2. Inspect `Select Employee`.
  3. Confirm the `Timesheets Pending Action` table.
  4. Select a visible **View** action.
- **Expected Result:** The page contains Employee Name* and **View**. `(3) Records Found` was observed with three pending timesheets in the inspected session. **VERIFIED, PARTIAL**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-TIME-002 - Timesheet View required employee

- **Module:** Time
- **Test Scenario:** Required employee selection
- **Preconditions:** Employee Timesheets page is open.
- **Test Data:** Employee Name blank
- **Detailed Test Steps:**
  1. Leave Employee Name blank.
  2. Select **View**.
- **Expected Result:** NOT VERIFIED - required validation was not observed after submission.
- **Priority:** Medium
- **Test Type:** Negative / Validation

### TC-TIME-003 - Timesheet edit, add row, and submit

- **Module:** Time
- **Test Scenario:** Timesheet entry workflow
- **Preconditions:** A valid pending or editable timesheet exists for the logged-in employee.
- **Test Data:** Valid project, activity, and time values
- **Detailed Test Steps:**
  1. Open a timesheet through **View**.
  2. Add or edit a row if permitted.
  3. Enter project/activity/time data.
  4. Save and inspect the timesheet status.
- **Expected Result:** NOT VERIFIED - no editable timesheet was opened.
- **Priority:** High
- **Test Type:** Positive

### TC-REC-001 - Recruitment Candidates list

- **Module:** Recruitment
- **Test Scenario:** Inspect candidate filtering
- **Preconditions:** User is logged in.
- **Test Data:** Default filters
- **Detailed Test Steps:**
  1. Open Recruitment > Candidates.
  2. Inspect vacancy, candidate name, keywords, hiring manager, status, and date filters.
  3. Inspect the candidate table and **Add** button.
  4. Navigate the available pages.
- **Expected Result:** `(65) Records Found` was observed. Candidate table columns include Vacancy, Candidate, Hiring Manager, Date of Application, Status, and Actions. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-REC-002 - Candidate positive creation

- **Module:** Recruitment
- **Test Scenario:** Add candidate
- **Preconditions:** Recruitment Add permission exists and a valid vacancy is available.
- **Test Data:** Unique candidate name, valid email, valid contact number, resume file within accepted limits
- **Detailed Test Steps:**
  1. Select **Add**.
  2. Complete candidate and vacancy fields.
  3. Upload a permitted resume.
  4. Select Save.
  5. Search for the candidate.
- **Expected Result:** NOT VERIFIED - data was not created and file limits/validation were not executed.
- **Priority:** High
- **Test Type:** Positive

### TC-REC-003 - Recruitment candidate search boundary

- **Module:** Recruitment
- **Test Scenario:** Empty and unmatched candidate search
- **Preconditions:** Candidates page is open.
- **Test Data:** Empty values; unmatched name `zzzz_no_candidate_2991`; keyword containing comma separators
- **Detailed Test Steps:**
  1. Search with no filters.
  2. Search with an unmatched candidate name.
  3. Search with a comma-separated keyword string.
  4. Select **Reset** and verify the page state.
- **Expected Result:** NOT VERIFIED - search execution was not completed.
- **Priority:** Medium
- **Test Type:** Negative / Boundary

### TC-PERF-001 - Employee Reviews list

- **Module:** Performance
- **Test Scenario:** Inspect employee review filters
- **Preconditions:** User is logged in.
- **Test Data:** Default filters
- **Detailed Test Steps:**
  1. Open Performance.
  2. Confirm Configure, Manage Reviews, My Trackers, and Employee Trackers menus.
  3. Inspect Employee Name, Job Title, Sub Unit, Include, Review Status, From Date, and To Date.
- **Expected Result:** The Employee Reviews page showed `No Records Found` in the inspected session. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-PERF-002 - Performance review search and date boundaries

- **Module:** Performance
- **Test Scenario:** Filter and date validation
- **Preconditions:** Employee Reviews page is open.
- **Test Data:** From Date later than To Date; equal dates; valid existing employee name
- **Detailed Test Steps:**
  1. Enter a From Date later than To Date.
  2. Select Search.
  3. Repeat with equal dates.
  4. Repeat with a valid employee name.
- **Expected Result:** NOT VERIFIED - no review records or date validation behavior were executed.
- **Priority:** Medium
- **Test Type:** Negative / Boundary

### TC-DIR-001 - Directory employee cards

- **Module:** Directory
- **Test Scenario:** Inspect directory search and employee cards
- **Preconditions:** User is logged in.
- **Test Data:** Default filters
- **Detailed Test Steps:**
  1. Open Directory.
  2. Inspect Employee Name, Job Title, and Location filters.
  3. Select **Search** with default values.
  4. Review the employee cards.
- **Expected Result:** `(103) Records Found` was observed. Employee cards include names and, for records containing it, job title and location. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-DIR-002 - Directory unmatched search

- **Module:** Directory
- **Test Scenario:** Negative directory search
- **Preconditions:** Directory page is open.
- **Test Data:** Employee Name `zzzz_no_directory_employee_2991`
- **Detailed Test Steps:**
  1. Enter the unmatched employee name.
  2. Select **Search**.
  3. Observe cards and result text.
- **Expected Result:** NOT VERIFIED - unmatched search was not executed.
- **Priority:** Medium
- **Test Type:** Negative

### TC-MAIN-001 - Maintenance administrator access

- **Module:** Maintenance
- **Test Scenario:** Critical-function credential gate
- **Preconditions:** User is logged in as `Admin`.
- **Test Data:** Password blank
- **Detailed Test Steps:**
  1. Open Maintenance.
  2. Observe the Administrator Access prompt.
  3. Leave Password blank.
  4. Select **Confirm**.
- **Expected Result:** Username is disabled and shows `Admin`. `Required` is displayed below Password. **VERIFIED**
- **Priority:** High
- **Test Type:** Security / Negative / Validation

### TC-MAIN-002 - Maintenance valid and invalid confirmation

- **Module:** Maintenance
- **Test Scenario:** Credential confirmation
- **Preconditions:** Administrator Access prompt is open.
- **Test Data:** Invalid password and valid demo password `admin123`
- **Detailed Test Steps:**
  1. Enter an invalid password and select **Confirm**.
  2. Enter `admin123` and select **Confirm**.
  3. Inspect the result of each submission.
- **Expected Result:** NOT VERIFIED - valid and invalid confirmation were not executed because the next page permits purge actions.
- **Priority:** Critical
- **Test Type:** Security / Positive / Negative

### TC-CLAIM-001 - Employee Claims list

- **Module:** Claim
- **Test Scenario:** Inspect employee claim filters and records
- **Preconditions:** User is logged in.
- **Test Data:** Default filters
- **Detailed Test Steps:**
  1. Open Claim.
  2. Inspect Employee Name, Reference Id, Event Name, Status, From Date, To Date, and Include.
  3. Confirm **Reset**, **Search**, and **Assign Claim**.
  4. Inspect the claim table.
- **Expected Result:** `(3) Records Found` was observed. The table includes Reference Id, Employee Name, Event Name, Description, Currency, Submitted Date, Status, Amount, and Actions. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-CLAIM-002 - Assign Claim workflow

- **Module:** Claim
- **Test Scenario:** Assign a claim
- **Preconditions:** Valid employee, event, currency, and claim amount are available.
- **Test Data:** Valid existing employee and claim event
- **Detailed Test Steps:**
  1. Select **Assign Claim**.
  2. Inspect required fields.
  3. Enter or leave test values according to the scenario.
  4. Submit or cancel.
- **Expected Result:** NOT VERIFIED - the Assign Claim form was not opened or submitted.
- **Priority:** High
- **Test Type:** Positive / Negative

### TC-BUZZ-001 - Buzz Newsfeed and composer

- **Module:** Buzz
- **Test Scenario:** Inspect post composer and feed controls
- **Preconditions:** User is logged in.
- **Test Data:** None
- **Detailed Test Steps:**
  1. Open Buzz.
  2. Confirm `Buzz Newsfeed`, the `What's on your mind?` field, **Post**, **Share Photos**, and **Share Video**.
  3. Confirm Most Recent, Most Liked, and Most Commented controls.
  4. Inspect existing posts and the Upcoming Anniversaries panel.
- **Expected Result:** The page contains all listed composer controls and feed sort buttons. `No Records Found` was observed in Upcoming Anniversaries. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-BUZZ-002 - Buzz blank and text post behavior

- **Module:** Buzz
- **Test Scenario:** Composer positive and negative behavior
- **Preconditions:** User is on Buzz Newsfeed.
- **Test Data:** Empty text; short unique text; maximum allowed text if the UI exposes a limit
- **Detailed Test Steps:**
  1. Leave the composer blank and select **Post**.
  2. Enter a short unique test post and select **Post**.
  3. Refresh and search the feed for the post.
  4. If a limit is exposed, test it at the boundary.
- **Expected Result:** NOT VERIFIED - no post was created in the shared demo.
- **Priority:** Medium
- **Test Type:** Positive / Negative / Boundary

### TC-BUZZ-003 - Buzz photo and video sharing

- **Module:** Buzz
- **Test Scenario:** Media sharing
- **Preconditions:** A test image and test video are available locally and media sharing is permitted.
- **Test Data:** Valid image, unsupported file type, file over the UI limit if stated
- **Detailed Test Steps:**
  1. Select **Share Photos**.
  2. Try an unsupported or over-limit file if the UI exposes the option.
  3. Cancel or repeat using a valid image.
  4. Repeat through **Share Video**.
- **Expected Result:** NOT VERIFIED - media selection and upload were not executed.
- **Priority:** Medium
- **Test Type:** Positive / Negative / Boundary

## Unverified Workflow Index

The following areas require a fresh or dedicated environment and/or additional setup before manual execution:

- PIM employee creation and duplicate Employee Id behavior
- PIM employee editing/deletion and positive profile-tab submissions
- PIM employee search no-result behavior
- PIM upload limits and attachment actions
- Admin user creation, duplicate username, employee lookup, password strength, and deletion
- Leave application, entitlements, approvals, date-range boundaries, and holiday/weekend behavior
- Time timesheet editing, project/activity selection, save, submit, and approval
- Recruitment candidate creation, status transitions, resume validation, and vacancies
- Performance KPI/tracker/review creation and review submission
- Directory employee detail navigation and filtered no-result behavior
- Maintenance valid/invalid password confirmation and purge operations
- Claim assignment and claim detail/expense workflows
- Buzz posting, commenting, liking, feed sorting, and media uploads
- All logout, session expiry, and browser back-button security flows

## General Manual Regression Checks

These checks remain NOT VERIFIED unless individually executed in a dedicated environment:

1. Logout from the profile menu and verify access to protected pages.
2. Refresh protected pages after logout.
3. Use browser back navigation after logout.
4. Switch modules and confirm state/data is not leaked between records.
5. Verify Reset buttons restore default filter values.
6. Verify pagination and sorting without assuming record count.
7. Verify Cancel buttons leave data unchanged.
8. Verify long text, special characters, leading/trailing spaces, and Unicode only with approved test data.
9. Verify all file upload controls with valid, wrong-type, 1 MB boundary, and oversize files.

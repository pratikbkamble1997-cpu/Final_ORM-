# OrangeHRM 8.2.1 Trial Manual Test Plan

**Application:** https://daddyop97-trials821.orangehrmlive.com/

**Build observed:** OrangeHRM 8.2.1

**Login account supplied for the test:** `admin`

**Scope:** Manual functional and UI scenarios only. This plan contains no automation code and does not change the application framework.

## Verification Status

- **VERIFIED:** Observed in the real trial application.
- **NOT VERIFIED:** The workflow or expected result was not executed or could not be confirmed; no assumed result is supplied.
- **PARTIALLY VERIFIED:** The page or controls were observed, but complete end-to-end behavior was not tested.

## Common Preconditions

- The tester can access the supplied trial URL.
- A supported desktop browser is available with JavaScript and cookies enabled.
- The supplied `admin` account can authenticate.
- Shared trial data may change. Employee names and record counts below are observations and must not be treated as permanent fixtures.
- Mutating test cases should be run only after confirming that creating or changing the record is permitted in the trial.

## Verified Test Cases

### TC-TRIAL-AUTH-001 - Login with valid supplied credentials

- **Module:** Authentication
- **Test Scenario:** Positive login
- **Preconditions:** User is logged out and on `/auth/login`.
- **Test Data:** Username `admin`; Password from the supplied trial credentials
- **Detailed Test Steps:**
  1. Open the supplied trial URL.
  2. Enter `admin` in Username.
  3. Enter the supplied password in Password.
  4. Select **Login**.
  5. Observe the URL and page heading.
- **Expected Result:** The application opens `/client/#/dashboard` and displays the Dashboard. The signed-in profile is `Aaron Hamilton`, with role `Regional Human Resources Manager`. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / Smoke

### TC-TRIAL-AUTH-002 - Login with blank credentials

- **Module:** Authentication
- **Test Scenario:** Required-field validation
- **Preconditions:** User is logged out and on `/auth/login`.
- **Test Data:** Username blank; Password blank
- **Detailed Test Steps:**
  1. Open `/auth/login`.
  2. Leave Username and Password blank.
  3. Select **Login**.
  4. Inspect both field-level messages.
- **Expected Result:** `Username cannot be empty` is shown for Username and `Password cannot be empty` is shown for Password. **VERIFIED**
- **Priority:** High
- **Test Type:** Negative / Validation

### TC-TRIAL-AUTH-003 - Login with invalid credentials

- **Module:** Authentication
- **Test Scenario:** Invalid credential retry behavior
- **Preconditions:** User is logged out and on `/auth/login`.
- **Test Data:** Username `wrong`; Password `wrong`
- **Detailed Test Steps:**
  1. Enter `wrong` in Username.
  2. Enter `wrong` in Password.
  3. Select **Login**.
  4. Observe the resulting URL and page.
- **Expected Result:** The application opens `/securityAuthentication/retryLogin`. The page heading is `Retry Login`, instructions mention entering username/password and retry limits, and a toast is displayed with `Invalid Credentials`. **VERIFIED**
- **Priority:** High
- **Test Type:** Negative / Security

### TC-TRIAL-AUTH-004 - Retry Login required fields

- **Module:** Authentication
- **Test Scenario:** Retry-login required validation
- **Preconditions:** The invalid-credentials Retry Login page is open.
- **Test Data:** Username blank; Password blank
- **Detailed Test Steps:**
  1. Open the Retry Login page by submitting invalid credentials.
  2. Leave both Username and Password blank.
  3. Inspect the displayed required indicators.
  4. Select **Login**.
- **Expected Result:** Username and Password are both marked with `*`, and the page displays `Required field`. **VERIFIED**
- **Priority:** High
- **Test Type:** Negative / Validation

### TC-TRIAL-AUTH-005 - Password visibility control

- **Module:** Authentication
- **Test Scenario:** Show password control
- **Preconditions:** Login page is open.
- **Test Data:** Any nonblank password value
- **Detailed Test Steps:**
  1. Enter a test password.
  2. Select the `Show Password` icon.
  3. Observe whether the password text becomes visible.
- **Expected Result:** NOT VERIFIED - visibility toggle was observed but its before/after behavior was not executed.
- **Priority:** Medium
- **Test Type:** UI / Negative

### TC-TRIAL-AUTH-006 - Keep me logged in option

- **Module:** Authentication
- **Test Scenario:** Persistent-login option
- **Preconditions:** Login page is open.
- **Test Data:** Supplied valid credentials
- **Detailed Test Steps:**
  1. Select `Keep me logged in for 30 days`.
  2. Log in with valid credentials.
  3. Close and reopen the browser/session.
- **Expected Result:** NOT VERIFIED - persistence behavior was not tested.
- **Priority:** Medium
- **Test Type:** Positive / Security

### TC-TRIAL-AUTH-007 - Logout

- **Module:** Authentication
- **Test Scenario:** End authenticated session
- **Preconditions:** User is logged in.
- **Test Data:** Current authenticated session
- **Detailed Test Steps:**
  1. Select **Log Out** in the header.
  2. Observe the redirect and login form.
  3. Attempt to open a protected module URL.
- **Expected Result:** The application redirects to `/auth/login`. Protected URL behavior after logout was NOT VERIFIED.
- **Priority:** Critical
- **Test Type:** Security / Logout

### TC-TRIAL-DASH-001 - Dashboard visible widgets and pending actions

- **Module:** Dashboard
- **Test Scenario:** Post-login dashboard information
- **Preconditions:** User is logged in as `admin`.
- **Test Data:** None
- **Detailed Test Steps:**
  1. Open Dashboard.
  2. Inspect My Actions.
  3. Inspect Quick Access.
  4. Inspect Time At Work.
  5. Inspect Latest News and the side Dashboard configuration controls.
- **Expected Result:** My Actions shows leave, attendance, appraisal, general request, and hiring requisition pending items. Quick Access shows Contract, Assign Leave, Leave List, Leave Calendar, General Request, Hiring Requisition, Timesheets, Apply Leave, My Leave, Submit Request, and My Timesheet. Time At Work shows `Not Punched In` and `0h 00m Today`. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-TRIAL-DASH-002 - Dashboard My Actions navigation

- **Module:** Dashboard
- **Test Scenario:** Pending-action navigation
- **Preconditions:** User is on Dashboard.
- **Test Data:** Existing pending items displayed on Dashboard
- **Detailed Test Steps:**
  1. Select `(4) Leave Requests to Approve`.
  2. Record the destination.
  3. Return to Dashboard and repeat for one pending attendance, appraisal, general request, and hiring requisition item.
- **Expected Result:** NOT VERIFIED - destinations were visible but individual navigation was not completed.
- **Priority:** High
- **Test Type:** Positive / Navigation

### TC-TRIAL-DASH-003 - Dashboard widget configuration

- **Module:** Dashboard
- **Test Scenario:** Widget configuration save/cancel
- **Preconditions:** User is on Dashboard.
- **Test Data:** Select/deselect a visible widget
- **Detailed Test Steps:**
  1. Open the Dashboard Configuration panel.
  2. Review Admin Configurations and My Widgets tabs.
  3. Change one widget selection.
  4. Select Cancel.
  5. Repeat and select Save.
- **Expected Result:** NOT VERIFIED - save/cancel behavior was not executed.
- **Priority:** Medium
- **Test Type:** Positive / UI

### TC-TRIAL-EMP-001 - Employee Management navigation

- **Module:** Employee Management
- **Test Scenario:** Module navigation and search controls
- **Preconditions:** User is logged in.
- **Test Data:** Default state
- **Detailed Test Steps:**
  1. Open Employee Management.
  2. Inspect top navigation links: Employee List, My Info, Directory, Buzz, and available dropdown menus.
  3. Inspect the Employee Name quick-search field.
  4. Open the filter control.
- **Expected Result:** The Employee Management page is open and exposes the Employee Name quick-search field and Filter control. Full employee-list content may use asynchronous loading. **VERIFIED, PARTIAL**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-TRIAL-EMP-002 - Employee quick search

- **Module:** Employee Management
- **Test Scenario:** Quick search valid and unmatched employee names
- **Preconditions:** Employee List is open.
- **Test Data:** Valid observed name `Aaron Hamilton`; unmatched `zzzz_no_employee_2991`
- **Detailed Test Steps:**
  1. Enter `Aaron Hamilton` in Employee Name quick search.
  2. Submit the search.
  3. Enter `zzzz_no_employee_2991`.
  4. Submit the search.
- **Expected Result:** NOT VERIFIED - search submission and no-result behavior were not completed.
- **Priority:** High
- **Test Type:** Positive / Negative

### TC-TRIAL-EMP-003 - Add employee workflow

- **Module:** Employee Management
- **Test Scenario:** Create an employee
- **Preconditions:** Mutating employee data is permitted and Add Employee control is available.
- **Test Data:** Unique first name, middle name, last name, employee ID, and optional login details
- **Detailed Test Steps:**
  1. Open Add Employee.
  2. Complete required personal and employee fields.
  3. Enable login details only if the test specifically requires a system user.
  4. Save or cancel.
  5. Search for the created employee.
- **Expected Result:** NOT VERIFIED - no employee was created and required field names/messages were not exposed completely.
- **Priority:** High
- **Test Type:** Positive

### TC-TRIAL-EMP-004 - Employee edit/delete and boundary validation

- **Module:** Employee Management
- **Test Scenario:** Edit, delete, duplicate ID, and maximum-length behavior
- **Preconditions:** A disposable employee record is available.
- **Test Data:** Unique employee ID, duplicate existing employee ID, text over visible maximum length
- **Detailed Test Steps:**
  1. Open an existing employee.
  2. Change and cancel a disposable field.
  3. Change and save a field.
  4. Attempt a duplicate employee ID.
  5. Test the documented or UI-identified maximum length.
- **Expected Result:** NOT VERIFIED - mutation workflow and validation limits were not executed.
- **Priority:** High
- **Test Type:** Positive / Negative / Boundary

### TC-TRIAL-ADMIN-001 - HR Administration menu and users page

- **Module:** HR Administration
- **Test Scenario:** Inspect system administration navigation
- **Preconditions:** User is logged in as an administrator.
- **Test Data:** Default state
- **Detailed Test Steps:**
  1. Open HR Administration.
  2. Inspect Users, Manage User Roles, Job, Organization, Announcements, Configurations, and Audit Trail navigation.
  3. Open Users.
  4. Inspect the Filter control and Add action.
- **Expected Result:** HR Administration navigation exposes Users, Manage User Roles, Job, Organization, Announcements, Configurations, and Audit Trail. The Users page exposes an Add action and filter control. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-TRIAL-ADMIN-002 - Add user

- **Module:** HR Administration
- **Test Scenario:** Create system user
- **Preconditions:** A valid employee and assigned role are available.
- **Test Data:** Unique username, password, confirm password, employee name, role, and status
- **Detailed Test Steps:**
  1. Open HR Administration > Users.
  2. Select Add.
  3. Complete the Add User form.
  4. Enter mismatched password values and submit.
  5. Enter matching values according to the UI password policy and submit.
- **Expected Result:** NOT VERIFIED - Add User form and validation messages were not completed.
- **Priority:** High
- **Test Type:** Positive / Negative / Boundary

### TC-TRIAL-ADMIN-003 - Audit trail navigation

- **Module:** HR Administration
- **Test Scenario:** Open audit trail
- **Preconditions:** User has Audit Trail permission.
- **Test Data:** Default date and user filters
- **Detailed Test Steps:**
  1. Open HR Administration > Audit Trail.
  2. Inspect filters and records.
  3. Apply a filter and reset it.
- **Expected Result:** NOT VERIFIED - audit content was not opened.
- **Priority:** Medium
- **Test Type:** Positive

### TC-TRIAL-LEAVE-001 - Leave List with pending requests

- **Module:** Leave
- **Test Scenario:** Inspect leave records and available actions
- **Preconditions:** User is logged in with leave approval permission.
- **Test Data:** Default leave list state; 34 observed records in inspected session
- **Detailed Test Steps:**
  1. Open Leave > Leave List.
  2. Inspect Search panel.
  3. Inspect table columns: Employee, Date, Leave Type, Net Leave Balance, Requested Duration, Status, and Actions.
  4. Inspect Select Action dropdowns and comment/attachment controls.
  5. Confirm pagination text `1 - 34 of 34`.
- **Expected Result:** The page displays Pending Approval leave requests and table actions. Observed sample includes `Andrew Daley`, `Fabienne Gabor`, and `Alannah Daglish`. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-TRIAL-LEAVE-002 - Leave List exports

- **Module:** Leave
- **Test Scenario:** Summary and detail export
- **Preconditions:** Leave List has displayed or filtered records.
- **Test Data:** One valid filter combination
- **Detailed Test Steps:**
  1. Apply a leave search filter.
  2. Select **Export Summary**.
  3. Repeat with **Export Detail**.
- **Expected Result:** NOT VERIFIED - exports were not downloaded or content checked.
- **Priority:** Medium
- **Test Type:** Positive

### TC-TRIAL-LEAVE-003 - Leave action approve/reject/cancel

- **Module:** Leave
- **Test Scenario:** Update pending leave status
- **Preconditions:** A disposable pending leave request is available.
- **Test Data:** Existing pending employee and leave request
- **Detailed Test Steps:**
  1. Open Leave List.
  2. Select an action for a pending request.
  3. Approve, reject, or cancel according to separate test runs.
  4. Add a comment if the UI prompts for it.
  5. Search for the updated status.
- **Expected Result:** NOT VERIFIED - no leave status was changed.
- **Priority:** Critical
- **Test Type:** Positive / Negative

### TC-TRIAL-LEAVE-004 - Apply Leave form and balances

- **Module:** Leave
- **Test Scenario:** Inspect leave application fields and balances
- **Preconditions:** User is logged in.
- **Test Data:** Observed balances: PTO `12.00`, Sick Leave - US `7.00`, FMLA - US `0.00`, Paternity leave `0.00`
- **Detailed Test Steps:**
  1. Open Leave > Apply.
  2. Inspect leave type cards.
  3. Inspect From Date*, To Date*, and Comments fields.
  4. Inspect the last leave taken link and Apply button.
- **Expected Result:** The page displays `Select a Leave Type to Proceed` until a leave type is selected. The current balances shown for the signed-in account were verified. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-TRIAL-LEAVE-005 - Apply Leave blank submission

- **Module:** Leave
- **Test Scenario:** Required-field validation
- **Preconditions:** Leave Apply page is open.
- **Test Data:** Leave type blank; From Date blank; To Date blank
- **Detailed Test Steps:**
  1. Leave the leave type unselected.
  2. Leave From Date and To Date blank.
  3. Select **Apply**.
  4. Observe validation.
- **Expected Result:** NOT VERIFIED - blank submission was not executed.
- **Priority:** High
- **Test Type:** Negative / Validation

### TC-TRIAL-LEAVE-006 - Apply Leave date and balance boundaries

- **Module:** Leave
- **Test Scenario:** Date and balance boundary tests
- **Preconditions:** A leave type with a positive balance is available.
- **Test Data:** To Date earlier than From Date; one-day range; range exceeding balance; same date; future date
- **Detailed Test Steps:**
  1. Select PTO.
  2. Enter a To Date earlier than From Date.
  3. Enter From and To as the same date.
  4. Enter a range exceeding the available balance.
  5. Enter a valid in-balance range.
- **Expected Result:** NOT VERIFIED - no leave was submitted and date/balance validation was not observed.
- **Priority:** High
- **Test Type:** Negative / Boundary

### TC-TRIAL-LEAVE-007 - Bulk Assign Leave

- **Module:** Leave
- **Test Scenario:** Bulk leave assignment
- **Preconditions:** Bulk Assign permission and disposable employee subset exist.
- **Test Data:** Valid leave type, date range, comments, employee selection
- **Detailed Test Steps:**
  1. Open Leave > Bulk Assign.
  2. Complete required fields.
  3. Cancel or submit with approved test data.
- **Expected Result:** NOT VERIFIED - the Bulk Assign form was not opened or submitted.
- **Priority:** High
- **Test Type:** Positive

### TC-TRIAL-TIME-001 - Employee Timesheets empty state

- **Module:** Time Tracking
- **Test Scenario:** Inspect employee timesheets
- **Preconditions:** User is logged in.
- **Test Data:** Default state
- **Detailed Test Steps:**
  1. Open Time Tracking > Employee Timesheets.
  2. Inspect table columns: Employee Name, Timesheet Period, Status, and Total Time.
  3. Inspect rows-per-page control.
- **Expected Result:** `No Records Found` is displayed and pagination shows `0 - 0 of 0`. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-TRIAL-TIME-002 - Employee Timesheet filter

- **Module:** Time Tracking
- **Test Scenario:** Search for employee timesheets
- **Preconditions:** Employee Timesheets page is open.
- **Test Data:** Valid employee name; unmatched name
- **Detailed Test Steps:**
  1. Open Quick Search or Filter.
  2. Enter a valid employee name.
  3. Enter an unmatched name.
  4. Reset filters.
- **Expected Result:** NOT VERIFIED - filtering controls were not fully rendered and no employee records were available.
- **Priority:** Medium
- **Test Type:** Positive / Negative

### TC-TRIAL-TIME-003 - Timesheet create/edit/submit

- **Module:** Time Tracking
- **Test Scenario:** Timesheet entry lifecycle
- **Preconditions:** An editable timesheet and project/activity configuration exist.
- **Test Data:** Valid project, activity, dates, and HH:MM values
- **Detailed Test Steps:**
  1. Open Employee or My Timesheets.
  2. Open an editable period.
  3. Add or edit project/activity rows.
  4. Enter boundary and valid durations.
  5. Save and submit.
- **Expected Result:** NOT VERIFIED - no records were available and mutation UI was not reached.
- **Priority:** Critical
- **Test Type:** Positive / Negative / Boundary

### TC-TRIAL-REC-001 - Recruitment candidates page

- **Module:** Recruitment (ATS)
- **Test Scenario:** Inspect candidate list and navigation
- **Preconditions:** User is logged in.
- **Test Data:** Default state
- **Detailed Test Steps:**
  1. Open Recruitment (ATS) > Candidates.
  2. Inspect Candidates and Vacancies tabs.
  3. Inspect candidate table rows and columns.
  4. Inspect quick search/filter controls.
- **Expected Result:** Ten candidate table rows were visible in the captured snapshot. Exact column names and candidate values were not fully resolved because page labels remained in loading/translation placeholders. **PARTIALLY VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-TRIAL-REC-002 - Candidate search and add

- **Module:** Recruitment (ATS)
- **Test Scenario:** Candidate search and creation
- **Preconditions:** A vacancy and disposable candidate test data exist.
- **Test Data:** Unique name, email, vacancy, keywords, resume
- **Detailed Test Steps:**
  1. Open Candidates.
  2. Open Add.
  3. Submit blank required fields.
  4. Submit a valid unique candidate.
  5. Search for the candidate.
- **Expected Result:** NOT VERIFIED - candidate form and field validation were not opened.
- **Priority:** High
- **Test Type:** Positive / Negative

### TC-TRIAL-REC-003 - Vacancy and applicant lifecycle

- **Module:** Recruitment (ATS)
- **Test Scenario:** Vacancy management and status transitions
- **Preconditions:** Recruiter permissions and disposable vacancy/candidate exist.
- **Test Data:** Unique vacancy title, valid manager, location, publication status
- **Detailed Test Steps:**
  1. Open Vacancies.
  2. Create a vacancy.
  3. Publish or cancel according to UI options.
  4. Move a candidate through available recruitment stages.
- **Expected Result:** NOT VERIFIED - no status transition workflow was executed.
- **Priority:** Critical
- **Test Type:** Positive / Negative

### TC-TRIAL-GOALS-001 - Goals and OKRs navigation

- **Module:** Goals
- **Test Scenario:** Inspect goal and OKR navigation
- **Preconditions:** User is logged in.
- **Test Data:** Default state
- **Detailed Test Steps:**
  1. Open Goals.
  2. Inspect Goal List, My Goals, and Goal Library.
  3. Inspect Goals and OKRs tabs.
- **Expected Result:** Goal List, My Goals, Goal Library, Goals, and OKRs are visible. **VERIFIED**
- **Priority:** Medium
- **Test Type:** Positive / UI

### TC-TRIAL-GOALS-002 - Goal creation and progress boundaries

- **Module:** Goals
- **Test Scenario:** Goal lifecycle and progress values
- **Preconditions:** A disposable employee and goal period exist.
- **Test Data:** Valid title; progress `0`, `50`, `100`; invalid negative or over-100 value if the UI permits entry
- **Detailed Test Steps:**
  1. Open Goal List or My Goals.
  2. Select Add.
  3. Enter a valid goal and submit.
  4. Update progress to boundary values.
  5. Cancel and repeat save.
- **Expected Result:** NOT VERIFIED - goal form and mutation behavior were not executed.
- **Priority:** High
- **Test Type:** Positive / Negative / Boundary

### TC-TRIAL-PERF-001 - Appraisal list

- **Module:** Performance
- **Test Scenario:** Inspect appraisals
- **Preconditions:** User is logged in.
- **Test Data:** Default filter state
- **Detailed Test Steps:**
  1. Open Performance > Appraisal List.
  2. Inspect navigation links: Appraisal List, Appraisal Cycles, My Appraisals, Competency Profiles.
  3. Inspect Quick Search and Filter controls.
  4. Inspect table columns and visible rows.
- **Expected Result:** Employee Name quick search and Filter controls are visible. Table columns include Employee Name and Appraisal Status. Visible rows include `Appraisal Cycle - Mid Year 2026-*` names. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-TRIAL-PERF-002 - Appraisal search

- **Module:** Performance
- **Test Scenario:** Employee appraisal search
- **Preconditions:** Appraisal List is open.
- **Test Data:** Valid observed employee name `Peter`; unmatched `zzzz_no_appraisal_2991`
- **Detailed Test Steps:**
  1. Enter `Peter` in Employee Name.
  2. Submit the search.
  3. Enter `zzzz_no_appraisal_2991`.
  4. Submit and reset.
- **Expected Result:** NOT VERIFIED - search and no-result behavior were not completed.
- **Priority:** Medium
- **Test Type:** Positive / Negative

### TC-TRIAL-PERF-003 - Appraisal cycle and rating workflow

- **Module:** Performance
- **Test Scenario:** Create/apply appraisal
- **Preconditions:** Valid employee, cycle, competencies, and appraisal permission exist.
- **Test Data:** Unique cycle name, date range, employee, competency/rating values
- **Detailed Test Steps:**
  1. Open Appraisal Cycles.
  2. Create or open a cycle.
  3. Assign employee/appraisers.
  4. Open My Appraisals or Appraisal List.
  5. Enter and submit ratings/comments.
- **Expected Result:** NOT VERIFIED - forms and validation were not executed.
- **Priority:** Critical
- **Test Type:** Positive / Negative / Boundary

### TC-TRIAL-DIR-001 - Corporate Directory loading state

- **Module:** Employee Management / Directory
- **Test Scenario:** Open corporate directory
- **Preconditions:** User is logged in.
- **Test Data:** None
- **Detailed Test Steps:**
  1. Open Employee Management > Directory.
  2. Observe loading and final content.
- **Expected Result:** The page was observed as `Loading` and did not finish rendering during this session. Full content and search behavior are NOT VERIFIED.
- **Priority:** Medium
- **Test Type:** UI / Loading

### TC-TRIAL-BUZZ-001 - Buzz newsfeed controls

- **Module:** Buzz
- **Test Scenario:** Inspect feed and composer controls
- **Preconditions:** User is logged in.
- **Test Data:** None
- **Detailed Test Steps:**
  1. Open Buzz.
  2. Inspect Search on buzz.
  3. Inspect Most Liked Posts and Most Commented Posts.
  4. Inspect `What's on your mind?`, **Post**, **Share Photos**, **Share Video**, and **Post Kudos**.
  5. Inspect Upcoming Anniversaries and Most Kudos.
- **Expected Result:** All listed controls and panels were visible. The Upcoming Anniversaries panel listed dated work-anniversary records. **VERIFIED**
- **Priority:** High
- **Test Type:** Positive / UI

### TC-TRIAL-BUZZ-002 - Buzz text post

- **Module:** Buzz
- **Test Scenario:** Blank and valid text post
- **Preconditions:** User is on Buzz.
- **Test Data:** Blank text; unique disposable text
- **Detailed Test Steps:**
  1. Leave `What's on your mind?` blank.
  2. Select **Post**.
  3. Enter unique test text.
  4. Select **Post**.
  5. Search or refresh to locate the post.
- **Expected Result:** NOT VERIFIED - no post was created or blank validation recorded.
- **Priority:** High
- **Test Type:** Positive / Negative

### TC-TRIAL-BUZZ-003 - Buzz media and kudos posting

- **Module:** Buzz
- **Test Scenario:** Share photo/video and post kudos
- **Preconditions:** Approved test media and kudos recipients exist.
- **Test Data:** Valid image, valid video, unsupported file, oversized file, recipient
- **Detailed Test Steps:**
  1. Select **Share Photos** and try a permitted image.
  2. Repeat with an unsupported or oversized file.
  3. Select **Share Video** and repeat valid/invalid cases.
  4. Select **Post Kudos** and complete the available recipient/message fields.
- **Expected Result:** NOT VERIFIED - no media or kudos was submitted.
- **Priority:** Medium
- **Test Type:** Positive / Negative / Boundary

### TC-TRIAL-REQUEST-001 - Request Desk submission

- **Module:** Request Desk
- **Test Scenario:** Submit a general request
- **Preconditions:** Request Desk permissions and valid category exist.
- **Test Data:** Subject, category, description, attachment
- **Detailed Test Steps:**
  1. Open Request Desk > Submit Request.
  2. Complete required fields.
  3. Attach valid and invalid file types if the UI supports uploads.
  4. Submit and search My Requests.
- **Expected Result:** NOT VERIFIED - request form was not opened.
- **Priority:** High
- **Test Type:** Positive / Negative

### TC-TRIAL-ROSTER-001 - Roster schedule

- **Module:** Roster
- **Test Scenario:** Inspect weekly shift schedule
- **Preconditions:** User has Roster access.
- **Test Data:** Default week and shift group
- **Detailed Test Steps:**
  1. Open Roster.
  2. Inspect the weekly schedule.
  3. Navigate to previous and next weeks.
  4. Inspect available shift/create controls.
- **Expected Result:** NOT VERIFIED - Roster page was only identified in side navigation.
- **Priority:** High
- **Test Type:** Positive / Navigation

### TC-TRIAL-ATT-001 - Attendance report

- **Module:** Attendance
- **Test Scenario:** Inspect attendance report
- **Preconditions:** User has attendance/report permission.
- **Test Data:** Default persisted report parameters
- **Detailed Test Steps:**
  1. Open Attendance.
  2. Inspect report name and filters.
  3. Apply a date/employee filter.
  4. Export or reset if available.
- **Expected Result:** NOT VERIFIED - report content was not opened.
- **Priority:** High
- **Test Type:** Positive

### TC-TRIAL-ONBOARD-001 - Onboarding employees

- **Module:** Onboarding
- **Test Scenario:** Inspect onboarding list
- **Preconditions:** User has onboarding permission.
- **Test Data:** Default filters
- **Detailed Test Steps:**
  1. Open Onboarding.
  2. Inspect employees and stages.
  3. Open a record if available.
- **Expected Result:** NOT VERIFIED - onboarding workflow was not opened.
- **Priority:** High
- **Test Type:** Positive

### TC-TRIAL-TRAIN-001 - Training courses

- **Module:** Training
- **Test Scenario:** Inspect course list
- **Preconditions:** User has training permission.
- **Test Data:** Default course filters
- **Detailed Test Steps:**
  1. Open Training.
  2. Inspect course list and controls.
  3. Open a course record.
- **Expected Result:** NOT VERIFIED - course workflow was not opened.
- **Priority:** Medium
- **Test Type:** Positive

### TC-TRIAL-PULSE-001 - Performance Pulse reviews

- **Module:** Performance Pulse
- **Test Scenario:** Inspect pulse reviews
- **Preconditions:** User has Performance Pulse permission.
- **Test Data:** Default filters
- **Detailed Test Steps:**
  1. Open Performance Pulse.
  2. Inspect review list and controls.
- **Expected Result:** NOT VERIFIED - page content was not opened.
- **Priority:** Medium
- **Test Type:** Positive

### TC-TRIAL-CAREER-001 - Career Development / IDP

- **Module:** Career Development
- **Test Scenario:** Inspect individual development plans
- **Preconditions:** User has career development permission.
- **Test Data:** Default filters
- **Detailed Test Steps:**
  1. Open Career Development.
  2. Inspect IDP list and controls.
- **Expected Result:** NOT VERIFIED - page content was not opened.
- **Priority:** Medium
- **Test Type:** Positive

### TC-TRIAL-INTEGRATION-001 - Integrations page

- **Module:** Integrations
- **Test Scenario:** Inspect integration configurations
- **Preconditions:** User has integration permission.
- **Test Data:** No credentials or tokens should be entered
- **Detailed Test Steps:**
  1. Open Integrations.
  2. Inspect visible integrations.
  3. Do not enter or change real credentials.
- **Expected Result:** NOT VERIFIED - page content was not opened.
- **Priority:** Medium
- **Test Type:** Positive / Security

### TC-TRIAL-SURVEY-001 - Surveys list

- **Module:** Surveys
- **Test Scenario:** Inspect surveys
- **Preconditions:** User has Survey access.
- **Test Data:** Default survey list
- **Detailed Test Steps:**
  1. Open Surveys.
  2. Inspect list and open a sample survey.
  3. Do not submit answers unless approved.
- **Expected Result:** NOT VERIFIED - survey workflow was not opened.
- **Priority:** Medium
- **Test Type:** Positive

### TC-TRIAL-VOICE-001 - Employee Voice

- **Module:** Employee Voice
- **Test Scenario:** Inspect employee voice items
- **Preconditions:** User has Employee Voice access.
- **Test Data:** Default item list
- **Detailed Test Steps:**
  1. Open Employee Voice.
  2. Inspect My List and available items.
- **Expected Result:** NOT VERIFIED - workflow was not opened.
- **Priority:** Medium
- **Test Type:** Positive

### TC-TRIAL-DISCIPLINE-001 - Discipline

- **Module:** Discipline
- **Test Scenario:** Inspect discipline records
- **Preconditions:** User has Discipline permission.
- **Test Data:** Default filters
- **Detailed Test Steps:**
  1. Open Discipline.
  2. Inspect My List and record controls.
- **Expected Result:** NOT VERIFIED - workflow was not opened.
- **Priority:** High
- **Test Type:** Positive

### TC-TRIAL-APPBUILDER-001 - App Builder

- **Module:** App Builder
- **Test Scenario:** Inspect application builder
- **Preconditions:** User has App Builder permission.
- **Test Data:** No sample application should be published
- **Detailed Test Steps:**
  1. Open App Builder.
  2. Inspect available applications and controls.
  3. Do not modify or publish applications.
- **Expected Result:** NOT VERIFIED - page content was not opened.
- **Priority:** Medium
- **Test Type:** UI

## Unverified Workflow Index

- Employee creation/edit/delete and field-level validation
- HR user creation, role/status/password validation, and audit trail filters
- Leave action mutation, bulk assignment, entitlement edge cases, date validation, and exports
- Time Tracking timesheet creation/edit/approval
- Recruitment vacancies, candidate creation, stages, and status transitions
- Goals and OKRs create/edit/progress workflows
- Performance cycles and rating submission
- Directory final content and search
- Buzz text/media/Kudos mutations
- Request Desk submission
- Roster scheduling
- Attendance reports
- Onboarding, Training, Performance Pulse, Career Development, Integrations, Surveys, Employee Voice, Discipline, and App Builder workflows
- Session protection, password keep-me-logged-in behavior, and browser back navigation


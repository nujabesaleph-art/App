## ADDED Requirements

### Requirement: Authenticate users and route by role
The system SHALL allow users to sign in with Supabase Auth and be redirected to the appropriate dashboard based on their assigned role.

#### Scenario: Successful authentication
- **WHEN** a user signs in with valid Supabase credentials
- **THEN** the system SHALL create an authenticated session and redirect the user to the dashboard for their role.

#### Scenario: Unauthorized access to protected routes
- **WHEN** an unauthenticated user attempts to access a protected route
- **THEN** the system SHALL redirect the user to the login experience.

### Requirement: Manage opportunities by role
The system SHALL allow commercial users to create opportunities they own, presales users to view assigned opportunities, and admins to view and administer all opportunities.

#### Scenario: Commercial user creates an opportunity
- **WHEN** a commercial user submits a new opportunity
- **THEN** the system SHALL persist the opportunity and associate it with the current user.

#### Scenario: Presales user views assigned opportunities
- **WHEN** a presales user opens the opportunities view
- **THEN** the system SHALL display only opportunities assigned to that user or their team scope.

#### Scenario: Admin user reviews all opportunities
- **WHEN** an admin user accesses the opportunity list
- **THEN** the system SHALL display opportunities from all commercial users and allow administrative actions.

### Requirement: Provide opportunity detail and history
The system SHALL provide a dedicated opportunity detail view that shows status, ownership, and a history log of important changes.

#### Scenario: Opportunity detail is reviewed
- **WHEN** a user opens an opportunity detail page
- **THEN** the system SHALL display the opportunity details and the associated history entries.

#### Scenario: History is updated
- **WHEN** an opportunity changes status or ownership
- **THEN** the system SHALL create a history record for the change.

### Requirement: Support notes on opportunities
The system SHALL allow users with appropriate access to add notes to an opportunity and view the note history.

#### Scenario: Note is added
- **WHEN** an authorized user submits a note for an opportunity
- **THEN** the system SHALL persist the note and display it in the opportunity timeline.

### Requirement: Upload and manage opportunity files
The system SHALL allow authorized users to upload files for an opportunity and store them in a private Supabase storage bucket.

#### Scenario: File upload succeeds
- **WHEN** an authorized user uploads a file for an opportunity
- **THEN** the system SHALL store the file in the private bucket and persist an associated file record.

#### Scenario: File access is restricted
- **WHEN** a user without access attempts to view an opportunity file
- **THEN** the system SHALL prevent access through database and storage policies.

### Requirement: Enforce secure access with database policies
The system SHALL enforce role-based access through Row Level Security policies and prevent private credentials from being exposed to the frontend.

#### Scenario: Database access is role-scoped
- **WHEN** a user queries opportunities from the application
- **THEN** the system SHALL only return rows allowed by the current role policy.

#### Scenario: Private credentials remain server-side only
- **WHEN** the frontend is built or deployed
- **THEN** the system SHALL not require service-role credentials in the client bundle.

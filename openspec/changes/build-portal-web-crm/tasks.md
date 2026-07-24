## 1. Project foundation

- [x] 1.1 Initialize the React and Vite frontend structure for the portal experience
- [x] 1.2 Create the initial routing layout with public and protected routes
- [x] 1.3 Add the environment configuration scaffold, including `.env.example` and `.gitignore` updates

## 2. Supabase backend setup

- [ ] 2.1 Create the Supabase project configuration and authentication providers
- [ ] 2.2 Provision the database tables for profiles, opportunities, notes, files, history, and notifications
- [ ] 2.3 Configure Row Level Security policies for commercial, presales, and admin roles
- [ ] 2.4 Create the private storage bucket for opportunity files and define upload rules

## 3. Authentication and role-based access

- [x] 3.1 Implement Supabase Auth login and session handling in the frontend
- [x] 3.2 Load the authenticated user profile and derive the active role
- [x] 3.3 Redirect users to the correct dashboard based on their role
- [x] 3.4 Protect routes so commercial, presales, and admin views are role-specific

## 4. Opportunity management workflows

- [x] 4.1 Build the dashboard and opportunity list views for each role
- [ ] 4.2 Implement opportunity creation and editing flows for commercial users
- [x] 4.3 Implement opportunity detail pages with status and assignment visibility
- [ ] 4.4 Add opportunity history tracking for status and ownership changes

## 5. Collaboration and file handling

- [ ] 5.1 Implement opportunity notes with create and list behavior
- [ ] 5.2 Implement file upload and download support for opportunity attachments
- [ ] 5.3 Add notification support for relevant opportunity events

## 6. Deployment and hardening

- [ ] 6.1 Configure Vercel environment variables for Supabase and app settings
- [ ] 6.2 Validate role-based access end to end in a staging environment
- [ ] 6.3 Review security, performance, and deployment readiness before launch

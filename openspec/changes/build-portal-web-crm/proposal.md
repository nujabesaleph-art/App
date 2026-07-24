## Why

The organization needs a single internal portal to manage commercial opportunities across sales, presales, and administration without relying on scattered spreadsheets or manual handoffs. A role-aware CRM experience will reduce lost context, improve visibility across the pipeline, and provide a secure foundation for collaboration.

## What Changes

- Build a new internal portal web application for opportunity management using React, Vite, and React Router.
- Integrate authentication and authorization with Supabase Auth, PostgreSQL, and Row Level Security.
- Implement role-based experiences for commercial, presales, and admin users with dedicated dashboards and access rules.
- Add capability to create opportunities, review opportunity details, leave notes, upload supporting files, and track activity history.
- Configure a private storage bucket for opportunity files and define deployment requirements for Vercel with environment variables kept out of source control.

## Capabilities

### New Capabilities
- `portal-web-crm`: An internal CRM portal for managing opportunities with role-based access, collaboration, file handling, and audit history.

### Modified Capabilities
- None.

## Impact

- New frontend application structure for the portal experience and protected routing.
- New Supabase database schema, policies, and storage configuration for secure multi-role access.
- New deployment and environment management requirements for Vercel, including a `.env.example` file and `.env` exclusion from source control.

## Context

The change introduces a new internal CRM portal that will be delivered as a React and Vite frontend backed by Supabase. The system must support three roles with different permissions, preserve secure access to opportunity data, and provide a lightweight initial implementation that can be deployed on Vercel.

## Goals / Non-Goals

**Goals:**
- Deliver a role-aware portal experience for commercial, presales, and admin users.
- Use Supabase Auth and PostgreSQL with Row Level Security as the default security model.
- Support core opportunity workflows: create, list, detail, notes, file upload, and history tracking.
- Keep the initial frontend implementation simple enough to ship quickly while remaining extensible.

**Non-Goals:**
- No full-scale ERP or marketing automation replacement.
- No complex workflow engine or external integrations in the first release.
- No public-facing customer portal or anonymous access.

## Decisions

- Use React with Vite and React Router for a fast SPA foundation, with route guards driven by the authenticated user profile and role.
- Use Supabase as the system of record for authentication, database, storage, and policy enforcement. Public Supabase variables may be exposed in the frontend, but private service-role credentials will never be shipped to the client.
- Model the domain with dedicated tables for profiles, opportunities, opportunity_notes, opportunity_files, opportunity_history, and notifications so the UI can evolve without coupling modules tightly.
- Apply Row Level Security policies at the database layer so role-based access is enforced consistently for reads and writes, not only in the UI.
- Use a private storage bucket for opportunity files and store metadata in the database to keep file references auditable and easy to query.
- Deploy the frontend on Vercel and configure environment variables there, with `.env` excluded from Git and `.env.example` committed as a safe template.

## Risks / Trade-offs

- [Role-based security complexity] → Use database-level RLS policies and keep frontend routing as a convenience layer rather than the only enforcement mechanism.
- [Initial UI scope vs. long-term extensibility] → Keep layout and styling simple at first, while structuring components and hooks so additional screens can be added later.
- [Storage and file limits] → Define reasonable file-size and format rules early and keep file metadata explicit for future cleanup operations.
- [Environment configuration drift] → Standardize Vercel environment variables and document them in `.env.example` and deployment notes.

## Migration Plan

1. Create the Supabase project and configure authentication providers.
2. Provision the database schema, storage bucket, and Row Level Security policies.
3. Implement the frontend application, protected routes, and role-aware dashboards.
4. Configure Vercel environment variables and deploy the app.
5. Validate access for each role and adjust policies based on operational feedback.

## Open Questions

- Should admin users be able to reassign opportunities directly from the UI, or should that remain a future enhancement?
- What file types and size limits are required for the initial production rollout?
- Do presales users need a dedicated workflow for accepting or declining opportunities, or is a read/update model sufficient for v1?

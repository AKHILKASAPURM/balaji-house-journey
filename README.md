# Balaji Constructions: The House Journey

## Local verification

```powershell
npm.cmd install
npm.cmd run build
npm.cmd start
```

## Launch configuration

1. Create a Supabase project and apply [`supabase/schema.sql`](supabase/schema.sql).
2. Create the owner account in Supabase Auth, then add its user UUID to `public.admin_users`.
3. Copy [`.env.example`](.env.example) to `.env.local` and provide the Supabase URL, anonymous key, service-role key, business details, and CTA URLs. Keep the service-role key only on the hosting platform/server.
4. Deploy to a Next.js-compatible host and enter the same environment variables there.

The application deliberately does not start an owner account, database, or public deployment without these launch values. This prevents hard-coded credentials and public exposure of client data.

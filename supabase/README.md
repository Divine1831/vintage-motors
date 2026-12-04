# Vintage Luxury Motors — Supabase setup

1. Create a Supabase project and copy the keys into your environment (see `/.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (public)
   - `SUPABASE_SECRET_KEY` (server-only)
2. Apply the schema: `supabase link --project-ref <ref> && supabase db push`
   (or paste `migrations/20260101000000_init_vintage_luxury_motors.sql` into the SQL editor).
3. Load showroom inventory: run `seed.sql` in the SQL editor (or `supabase db reset` locally).
   Replace the seeded stock photos with real photographs of your vehicles before going live.
4. Create an admin: Authentication → Users → Add user (email + password), then run:
   ```sql
   update auth.users
   set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'
   where email = 'owner@example.com';
   ```
   Sign in at `/admin`.

## Security model
- Browser: anon key only. RLS allows public `select` on `vehicles`; everything else is denied.
- Public forms (viewings, sell-your-car, car finder, contact) post to Next.js API routes, which
  validate, sanitize and rate-limit input, then insert with the server-only secret key.
- Admin API routes verify the Supabase access token and require the admin role.

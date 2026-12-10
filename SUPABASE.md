# Supabase setup — Vintage Luxury Motors

The dealership now stores every vehicle, viewing request, sell-your-car submission,
sourcing request and enquiry in **Supabase** using `@supabase/supabase-js`.
Drizzle ORM and the direct PostgreSQL connection have been removed.

## 1. Environment variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | public | Project URL used by browser + server clients |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Publishable key for the browser client (RLS applies) |
| `SUPABASE_SECRET_KEY` | **server only** | Secret key used by route handlers and Server Components |
| `ADMIN_EMAILS` | optional | Comma-separated emails auto-promoted to dealership admins on sign-in |

`SUPABASE_SECRET_KEY` is **never** prefixed with `NEXT_PUBLIC_`, so Next.js cannot
ship it to the browser. It is read only inside `src/lib/supabase/server.ts`, which is
imported exclusively from server code (route handlers, server components, middleware
uses the public anon key instead).

## 2. Apply the migrations

Run the SQL in `supabase/migrations/` in order, either with the CLI or by pasting
into Supabase → SQL Editor:

```bash
supabase/migrations/0001_schema.sql       # tables, indexes, updated_at trigger
supabase/migrations/0002_rls_policies.sql # row level security + admin helper
supabase/migrations/0003_seed.sql         # current showroom inventory
supabase/migrations/0004_storage.sql      # public vehicle-photos bucket
```

CLI equivalent:

```bash
npx supabase link --project-ref YOUR-PROJECT-REF
npx supabase db push
```

## 3. Create the first administrator

1. Supabase Dashboard → **Authentication → Users → Add user** and create the account
   (email + password).
2. Grant dealership rights with **either** of the following:

   **a. `ADMIN_EMAILS` allowlist** — set `ADMIN_EMAILS=you@example.com` in the
   environment, then sign in at `/admin/login`. The account is inserted into
   `public.admin_users` automatically.

   **b. SQL** — insert the row directly:

   ```sql
   insert into public.admin_users (id, email)
   select id, email from auth.users where email = 'you@example.com'
   on conflict (id) do nothing;
   ```

3. Visit `/admin/login`, sign in, and you are redirected to `/admin`.

Sign-up is not exposed publicly; only password sign-in for existing Supabase users.
Every admin mutation (vehicle create/update/delete, lead status changes) is verified
server-side in `requireAdmin()` **and** at the database by RLS.

## 4. Row level security model

| Table | Public (anon) | Authenticated admin |
| --- | --- | --- |
| `vehicles` | `select` | `insert`, `update`, `delete` |
| `viewing_requests` | `insert` | `select`, `update`, `delete` |
| `sell_car_submissions` | `insert` | `select`, `update`, `delete` |
| `car_find_requests` | `insert` | `select`, `update`, `delete` |
| `general_enquiries` | `insert` | `select`, `update`, `delete` |
| `admin_users` | none | `select`, `insert`, `delete` |
| `storage.objects` (`vehicle-photos`) | `select` | `insert`, `update`, `delete` |

Public inserts carry `with check` constraints (length limits, positive prices) so
malformed submissions are rejected at the database, not just at the API layer.

## 5. Verify the connection

```bash
curl -s http://localhost:3000/api/health | jq
```

* `database: "unconfigured"` → env vars missing.
* `schemaReady: false` → Supabase reachable but migrations not applied.
* `database: "supabase"` + `schemaReady: true` → fully connected.

## 6. Vehicle photography & fallbacks

All vehicle imagery is remote URLs stored in `vehicles.images` (gallery) and
`vehicles.cabin_images` (interior close-ups). Three safeguards keep the UI free
of broken or empty image placeholders:

| Layer | File | Behaviour |
| --- | --- | --- |
| Data normalisation | `src/lib/images.ts` | `normaliseGallery()` strips empty/non-http entries and guarantees at least one photo per vehicle |
| Render guard | `src/components/CarImage.tsx` | Ivory shimmer skeleton until decode, then a fade reveal; any load error swaps to a bundled fallback |
| Bundled fallbacks | `public/images/` | `fallback-car.jpg`, `fallback-interior.jpg`, `fallback-showroom.jpg` — served locally, so they cannot fail |

`fallbackFor(label)` picks the most appropriate fallback (interior vs. showroom
vs. exterior) based on the photo caption, so a failed cockpit photo degrades to
a cabin photograph rather than an unrelated exterior.

Adding vehicles with photography:

1. Upload photographs to the `vehicle-photos` storage bucket (see migration
   `0004_storage.sql`) — only admins may write, everyone may read.
2. Reference the public URLs in `images` / `cabin_images`, e.g.
   `https://YOUR-PROJECT.supabase.co/storage/v1/object/public/vehicle-photos/<file>.jpg`.
3. Keep 4–6 exterior angles plus interior close-ups per vehicle so galleries and
   comparison cards stay visually complete.

## 7. Client layout

| File | Runs in | Key used | Notes |
| --- | --- | --- | --- |
| `src/lib/supabase/config.ts` | shared | reads env | exports `isSupabaseConfigured()` / `missingSupabaseEnv()` |
| `src/lib/supabase/client.ts` | browser | anon | `createBrowserClient` from `@supabase/ssr` |
| `src/lib/supabase/server.ts` | server | anon (cookie session) + secret (privileged) | `getSupabaseServerClient()`, `getSupabaseAdminClient()` |
| `src/lib/supabase/auth.ts` | server | via above | session read, admin verification, allowlist promotion |
| `src/lib/data/vehicles.ts` | server | secret key | catalogue reads, vehicle CRUD, mapping to camelCase |
| `src/lib/data/requests.ts` | server | secret key | leads CRUD, dashboard statistics |
| `src/middleware.ts` | edge | anon | session refresh + `/admin` and admin mutation protection |


## Supabase catalogue and owner portal upgrade

The project uses `@supabase/supabase-js` and `@supabase/ssr`. Direct PostgreSQL/Drizzle dependencies have been removed from `package.json`.

### Environment variables

Copy `.env.example` to `.env.local` and set:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SECRET_KEY` (server only; never expose this key in browser code)
- `ADMIN_EMAILS` (optional comma-separated allowlist of owner email addresses)

### Apply the new migration

Run `supabase/migrations/0005_dynamic_catalogue.sql` in the Supabase SQL Editor after the existing migrations. It adds dynamic brands, categories, vehicle image records, publication/archive controls, and their RLS policies. It also seeds standard brands and categories without replacing existing records.

### Owner portal

- `/admin` — existing dealership dashboard
- `/admin/login` — existing Supabase Auth login
- `/owner` — owner dashboard shortcut
- `/owner/login` — owner login shortcut
- `/owner/brands` — dynamic brand management

Brand and category management APIs are protected by the existing server-side administrator guard. Vehicle photo uploads use the `vehicle-photos` Supabase Storage bucket and are limited to JPG, PNG and WebP images up to 10 MB.

Create the owner's Supabase Auth user, then add the same email to `ADMIN_EMAILS` in the server environment (or add the authenticated user to `admin_users` using the existing admin setup process). Never place the secret key in client-side environment variables.

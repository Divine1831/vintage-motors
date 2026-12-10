# Vintage Luxury Motors — upgrade package

This package is based on the uploaded existing project. It keeps the existing Next.js application, Supabase integration, public showroom, admin dashboard, and existing routes.

## Included changes

- Fixed and retained the corrected `src/lib/types.ts` contract (no literal `\\n` in the filter interface).
- Improved image delivery in `src/components/CarImage.tsx`:
  - hero and first visible vehicle cards are preloaded;
  - remaining images are lazy-loaded;
  - optimized images use a smaller quality setting;
  - loading state resets when a vehicle image URL changes;
  - failed remote images switch to a local fallback without looping back to the broken URL.
- Updated `next.config.ts` with AVIF/WebP formats, supported quality values, responsive image sizes, and a 30-day optimizer cache.
- Set the hero image size to `100vw`, so the Lexus hero does not request a small card-sized image.
- Added local SVG fallback artwork under `public/images/`, because the uploaded project did not include the JPG fallback files it referenced.
- Added public category directory and dynamic category inventory pages at `/categories` and `/categories/[slug]`.
- Added category filtering to the shared vehicle query and a Categories navigation link.

## Supabase

The project already includes Supabase migrations `0001` through `0005`. Continue using your existing Supabase project.

If the dynamic catalogue migration has not been applied yet, run `supabase/migrations/0005_dynamic_catalogue.sql` once in the Supabase SQL Editor. Do not recreate your project or delete existing data. The existing `SUPABASE.md` contains environment variable and admin setup instructions.

Required Vercel environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SECRET_KEY` (server-only; never expose it with a `NEXT_PUBLIC_` prefix)
- `ADMIN_EMAILS` (optional allowlist)

## Deploy

1. Extract this ZIP.
2. Replace the contents of your GitHub repository with the contents of the extracted `vintage-motors-main` folder.
3. Commit to the `main` branch.
4. Let Vercel deploy the new commit.
5. If the build reports an error, share the complete new build log.

## Verification note

A full production build could not be run in this environment because dependency installation timed out and the package dependencies were not present locally. The files were statically inspected, but this ZIP should be build-verified by Vercel after upload.

-- =============================================================================
-- Vintage Luxury Motors — vehicle photography storage
-- Migration: 0004_storage.sql
--
-- Creates a public bucket for showroom photographs and restricts writes to
-- dealership administrators. Photo files are referenced by public URL in the
-- `vehicles.images`, `vehicles.cabin_images` and `sell_car_submissions.photo_urls`
-- JSON columns.
-- =============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'vehicle-photos',
  'vehicle-photos',
  true,
  10485760, -- 10 MB per photograph
  array['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
)
on conflict (id) do update
  set public             = excluded.public,
      file_size_limit    = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Public read of showroom photography.
drop policy if exists "vehicle_photos_public_read" on storage.objects;
create policy "vehicle_photos_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'vehicle-photos');

-- Only dealership administrators may upload photographs.
drop policy if exists "vehicle_photos_admin_upload" on storage.objects;
create policy "vehicle_photos_admin_upload"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'vehicle-photos'
    and public.is_dealership_admin()
  );

drop policy if exists "vehicle_photos_admin_update" on storage.objects;
create policy "vehicle_photos_admin_update"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'vehicle-photos'
    and public.is_dealership_admin()
  );

drop policy if exists "vehicle_photos_admin_delete" on storage.objects;
create policy "vehicle_photos_admin_delete"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'vehicle-photos'
    and public.is_dealership_admin()
  );

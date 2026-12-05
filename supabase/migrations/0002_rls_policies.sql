-- =============================================================================
-- Vintage Luxury Motors — Row Level Security
-- Migration: 0002_rls_policies.sql
--
-- Policy summary
--   vehicles            : world-readable catalogue, writes restricted to admins
--   viewing_requests    : anyone may submit, only admins may read or change
--   sell_car_submissions: anyone may submit, only admins may read or change
--   car_find_requests   : anyone may submit, only admins may read or change
--   general_enquiries   : anyone may submit, only admins may read or change
--   admin_users         : only admins may read or modify the admin roster
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Admin helper (security definer avoids recursive RLS lookups)
-- -----------------------------------------------------------------------------
create or replace function public.is_dealership_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users a
    where a.id = auth.uid()
       or (auth.jwt() ->> 'email') is not null
          and lower(a.email) = lower(auth.jwt() ->> 'email')
  );
$$;

revoke all on function public.is_dealership_admin() from public;
grant execute on function public.is_dealership_admin() to anon, authenticated;

-- -----------------------------------------------------------------------------
-- Enable RLS
-- -----------------------------------------------------------------------------
alter table public.vehicles             enable row level security;
alter table public.viewing_requests     enable row level security;
alter table public.sell_car_submissions enable row level security;
alter table public.car_find_requests    enable row level security;
alter table public.general_enquiries    enable row level security;
alter table public.admin_users          enable row level security;

-- Force RLS even for table owners to keep service-role usage explicit.
alter table public.vehicles             force row level security;
alter table public.viewing_requests     force row level security;
alter table public.sell_car_submissions force row level security;
alter table public.car_find_requests    force row level security;
alter table public.general_enquiries    force row level security;
alter table public.admin_users          force row level security;

-- -----------------------------------------------------------------------------
-- vehicles — public catalogue
-- -----------------------------------------------------------------------------
drop policy if exists "vehicles_public_read" on public.vehicles;
create policy "vehicles_public_read"
  on public.vehicles for select
  to anon, authenticated
  using (true);

drop policy if exists "vehicles_admin_insert" on public.vehicles;
create policy "vehicles_admin_insert"
  on public.vehicles for insert
  to authenticated
  with check (public.is_dealership_admin());

drop policy if exists "vehicles_admin_update" on public.vehicles;
create policy "vehicles_admin_update"
  on public.vehicles for update
  to authenticated
  using (public.is_dealership_admin())
  with check (public.is_dealership_admin());

drop policy if exists "vehicles_admin_delete" on public.vehicles;
create policy "vehicles_admin_delete"
  on public.vehicles for delete
  to authenticated
  using (public.is_dealership_admin());

-- -----------------------------------------------------------------------------
-- Customer request ledgers — insert-only for the public
-- -----------------------------------------------------------------------------
drop policy if exists "viewing_requests_public_insert" on public.viewing_requests;
create policy "viewing_requests_public_insert"
  on public.viewing_requests for insert
  to anon, authenticated
  with check (
    char_length(full_name) between 2 and 120
    and char_length(phone) between 7 and 40
    and char_length(preferred_date) between 8 and 20
    and char_length(preferred_time) between 4 and 20
  );

drop policy if exists "viewing_requests_admin_read" on public.viewing_requests;
create policy "viewing_requests_admin_read"
  on public.viewing_requests for select
  to authenticated
  using (public.is_dealership_admin());

drop policy if exists "viewing_requests_admin_update" on public.viewing_requests;
create policy "viewing_requests_admin_update"
  on public.viewing_requests for update
  to authenticated
  using (public.is_dealership_admin())
  with check (public.is_dealership_admin());

drop policy if exists "viewing_requests_admin_delete" on public.viewing_requests;
create policy "viewing_requests_admin_delete"
  on public.viewing_requests for delete
  to authenticated
  using (public.is_dealership_admin());

drop policy if exists "sell_car_public_insert" on public.sell_car_submissions;
create policy "sell_car_public_insert"
  on public.sell_car_submissions for insert
  to anon, authenticated
  with check (
    char_length(full_name) between 2 and 120
    and char_length(phone) between 7 and 40
    and char_length(brand) between 1 and 60
    and char_length(model) between 1 and 80
    and expected_price > 0
  );

drop policy if exists "sell_car_admin_read" on public.sell_car_submissions;
create policy "sell_car_admin_read"
  on public.sell_car_submissions for select
  to authenticated
  using (public.is_dealership_admin());

drop policy if exists "sell_car_admin_update" on public.sell_car_submissions;
create policy "sell_car_admin_update"
  on public.sell_car_submissions for update
  to authenticated
  using (public.is_dealership_admin())
  with check (public.is_dealership_admin());

drop policy if exists "sell_car_admin_delete" on public.sell_car_submissions;
create policy "sell_car_admin_delete"
  on public.sell_car_submissions for delete
  to authenticated
  using (public.is_dealership_admin());

drop policy if exists "car_find_public_insert" on public.car_find_requests;
create policy "car_find_public_insert"
  on public.car_find_requests for insert
  to anon, authenticated
  with check (
    char_length(full_name) between 2 and 120
    and char_length(phone) between 7 and 40
    and char_length(desired_brand) between 1 and 60
    and char_length(desired_model) between 1 and 80
  );

drop policy if exists "car_find_admin_read" on public.car_find_requests;
create policy "car_find_admin_read"
  on public.car_find_requests for select
  to authenticated
  using (public.is_dealership_admin());

drop policy if exists "car_find_admin_update" on public.car_find_requests;
create policy "car_find_admin_update"
  on public.car_find_requests for update
  to authenticated
  using (public.is_dealership_admin())
  with check (public.is_dealership_admin());

drop policy if exists "car_find_admin_delete" on public.car_find_requests;
create policy "car_find_admin_delete"
  on public.car_find_requests for delete
  to authenticated
  using (public.is_dealership_admin());

drop policy if exists "enquiries_public_insert" on public.general_enquiries;
create policy "enquiries_public_insert"
  on public.general_enquiries for insert
  to anon, authenticated
  with check (
    char_length(full_name) between 2 and 120
    and char_length(phone) between 7 and 40
    and char_length(message) between 2 and 3000
  );

drop policy if exists "enquiries_admin_read" on public.general_enquiries;
create policy "enquiries_admin_read"
  on public.general_enquiries for select
  to authenticated
  using (public.is_dealership_admin());

drop policy if exists "enquiries_admin_update" on public.general_enquiries;
create policy "enquiries_admin_update"
  on public.general_enquiries for update
  to authenticated
  using (public.is_dealership_admin())
  with check (public.is_dealership_admin());

drop policy if exists "enquiries_admin_delete" on public.general_enquiries;
create policy "enquiries_admin_delete"
  on public.general_enquiries for delete
  to authenticated
  using (public.is_dealership_admin());

-- -----------------------------------------------------------------------------
-- admin_users — managed by admins only
-- -----------------------------------------------------------------------------
drop policy if exists "admin_users_admin_read" on public.admin_users;
create policy "admin_users_admin_read"
  on public.admin_users for select
  to authenticated
  using (public.is_dealership_admin());

drop policy if exists "admin_users_admin_insert" on public.admin_users;
create policy "admin_users_admin_insert"
  on public.admin_users for insert
  to authenticated
  with check (public.is_dealership_admin());

drop policy if exists "admin_users_admin_delete" on public.admin_users;
create policy "admin_users_admin_delete"
  on public.admin_users for delete
  to authenticated
  using (public.is_dealership_admin());

-- -----------------------------------------------------------------------------
-- Grant statements
-- -----------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;

grant select on public.vehicles to anon, authenticated;
grant insert, select, update, delete on public.viewing_requests     to anon, authenticated;
grant insert, select, update, delete on public.sell_car_submissions to anon, authenticated;
grant insert, select, update, delete on public.car_find_requests    to anon, authenticated;
grant insert, select, update, delete on public.general_enquiries    to anon, authenticated;
grant select, insert, delete on public.admin_users to authenticated;

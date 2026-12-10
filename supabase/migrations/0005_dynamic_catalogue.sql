-- Vintage Luxury Motors: dynamic catalogue management
-- Safe additive migration. Existing vehicles and JSON image fields are preserved.

create table if not exists public.brands (
  id bigint generated always as identity primary key,
  name text not null unique,
  slug text not null unique,
  origin text,
  description text not null default '',
  logo_url text,
  banner_url text,
  is_active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.categories (
  id bigint generated always as identity primary key,
  name text not null unique,
  slug text not null unique,
  description text not null default '',
  image_url text,
  is_active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vehicle_images (
  id bigint generated always as identity primary key,
  vehicle_id bigint not null references public.vehicles(id) on delete cascade,
  storage_path text not null,
  image_url text not null,
  alt_text text not null default '',
  caption text not null default '',
  image_category text not null default 'Other',
  is_cover boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.vehicles
  add column if not exists is_published boolean not null default true,
  add column if not exists is_archived boolean not null default false,
  add column if not exists category text not null default 'Luxury Cars';

create index if not exists brands_active_order_idx on public.brands(is_active, display_order);
create index if not exists categories_active_order_idx on public.categories(is_active, display_order);
create index if not exists vehicle_images_vehicle_order_idx on public.vehicle_images(vehicle_id, display_order);
create index if not exists vehicles_published_idx on public.vehicles(is_published, is_archived);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

drop trigger if exists brands_set_updated_at on public.brands;
create trigger brands_set_updated_at before update on public.brands
for each row execute function public.set_updated_at();
drop trigger if exists categories_set_updated_at on public.categories;
create trigger categories_set_updated_at before update on public.categories
for each row execute function public.set_updated_at();

alter table public.brands enable row level security;
alter table public.categories enable row level security;
alter table public.vehicle_images enable row level security;

drop policy if exists "brands_public_read_active" on public.brands;
create policy "brands_public_read_active" on public.brands
for select to anon, authenticated using (is_active = true or public.is_dealership_admin());
drop policy if exists "brands_admin_insert" on public.brands;
create policy "brands_admin_insert" on public.brands for insert to authenticated
with check (public.is_dealership_admin());
drop policy if exists "brands_admin_update" on public.brands;
create policy "brands_admin_update" on public.brands for update to authenticated
using (public.is_dealership_admin()) with check (public.is_dealership_admin());
drop policy if exists "brands_admin_delete" on public.brands;
create policy "brands_admin_delete" on public.brands for delete to authenticated
using (public.is_dealership_admin());

drop policy if exists "categories_public_read_active" on public.categories;
create policy "categories_public_read_active" on public.categories
for select to anon, authenticated using (is_active = true or public.is_dealership_admin());
drop policy if exists "categories_admin_insert" on public.categories;
create policy "categories_admin_insert" on public.categories for insert to authenticated
with check (public.is_dealership_admin());
drop policy if exists "categories_admin_update" on public.categories;
create policy "categories_admin_update" on public.categories for update to authenticated
using (public.is_dealership_admin()) with check (public.is_dealership_admin());
drop policy if exists "categories_admin_delete" on public.categories;
create policy "categories_admin_delete" on public.categories for delete to authenticated
using (public.is_dealership_admin());

drop policy if exists "vehicle_images_public_read" on public.vehicle_images;
create policy "vehicle_images_public_read" on public.vehicle_images
for select to anon, authenticated using (
  exists (select 1 from public.vehicles v where v.id = vehicle_id and v.is_published = true and v.is_archived = false)
  or public.is_dealership_admin()
);
drop policy if exists "vehicle_images_admin_insert" on public.vehicle_images;
create policy "vehicle_images_admin_insert" on public.vehicle_images for insert to authenticated
with check (public.is_dealership_admin());
drop policy if exists "vehicle_images_admin_update" on public.vehicle_images;
create policy "vehicle_images_admin_update" on public.vehicle_images for update to authenticated
using (public.is_dealership_admin()) with check (public.is_dealership_admin());
drop policy if exists "vehicle_images_admin_delete" on public.vehicle_images;
create policy "vehicle_images_admin_delete" on public.vehicle_images for delete to authenticated
using (public.is_dealership_admin());

-- Seed common categories without overwriting existing records.
insert into public.categories(name, slug, display_order) values
('SUVs','suvs',1),('Sedans','sedans',2),('Coupes','coupes',3),
('Sports Cars','sports-cars',4),('Luxury Cars','luxury-cars',5),
('Pickup Trucks','pickup-trucks',6),('Electric Vehicles','electric-vehicles',7),
('Hybrid Vehicles','hybrid-vehicles',8)
on conflict (slug) do nothing;

-- Seed brand records. Owners can add any additional brand from the portal.
insert into public.brands(name, slug, origin, display_order) values
('Mercedes-Benz','mercedes-benz','Germany',1),('Lexus','lexus','Japan',2),
('Range Rover','range-rover','United Kingdom',3),('Toyota','toyota','Japan',4),
('Porsche','porsche','Germany',5),('BMW','bmw','Germany',6),
('Audi','audi','Germany',7),('Rolls-Royce','rolls-royce','United Kingdom',8),
('Bentley','bentley','United Kingdom',9),('Ferrari','ferrari','Italy',10),
('Lamborghini','lamborghini','Italy',11),('Tesla','tesla','United States',12),
('Honda','honda','Japan',13),('Hyundai','hyundai','South Korea',14),
('Nissan','nissan','Japan',15),('Volkswagen','volkswagen','Germany',16)
on conflict (slug) do nothing;

-- Public catalogue access is limited to published, non-archived vehicles.
drop policy if exists "vehicles_public_read" on public.vehicles;
create policy "vehicles_public_read" on public.vehicles
for select to anon, authenticated
using ((is_published = true and is_archived = false) or public.is_dealership_admin());

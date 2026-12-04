-- Vintage Luxury Motors — initial Supabase schema
-- Run with `supabase db push` or paste into the Supabase SQL editor.

create extension if not exists "pgcrypto";

-- ───────────────────────── Vehicles ─────────────────────────
create table if not exists public.vehicles (
  id               bigserial primary key,
  slug             text not null unique,
  title            text not null,
  brand            text not null,
  model            text not null,
  year             integer not null check (year between 1900 and 2100),
  price            bigint not null check (price >= 0),
  negotiable       boolean not null default true,
  duty_cleared     boolean not null default true,
  monthly_payment  bigint,
  mileage          integer not null default 0 check (mileage >= 0),
  condition        text not null default 'Foreign used',
  availability     text not null default 'In stock'
                   check (availability in ('In stock', 'Reserved', 'Sold')),
  body_type        text not null,
  transmission     text not null default 'Automatic',
  fuel_type        text not null default 'Petrol',
  engine           text not null,
  exterior_color   text not null,
  interior_color   text not null,
  seats            integer default 5,
  drive_type       text default 'AWD',
  vin              text,
  description      text not null,
  features         jsonb not null default '[]'::jsonb,
  images           jsonb not null default '[]'::jsonb,
  cabin_images     jsonb not null default '[]'::jsonb,
  is_featured      boolean not null default false,
  is_new_arrival   boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index if not exists vehicles_brand_idx        on public.vehicles (brand);
create index if not exists vehicles_body_type_idx    on public.vehicles (body_type);
create index if not exists vehicles_price_idx        on public.vehicles (price);
create index if not exists vehicles_created_at_idx   on public.vehicles (created_at desc);
create index if not exists vehicles_availability_idx on public.vehicles (availability);

-- ───────────────────────── Leads ─────────────────────────
create table if not exists public.viewing_requests (
  id              bigserial primary key,
  vehicle_id      bigint references public.vehicles (id) on delete set null,
  vehicle_title   text,
  full_name       text not null,
  phone           text not null,
  email           text,
  preferred_date  text not null,
  preferred_time  text not null,
  message         text,
  status          text not null default 'Pending'
                  check (status in ('Pending', 'Confirmed', 'Completed', 'Cancelled')),
  admin_notes     text,
  created_at      timestamptz not null default now()
);

create table if not exists public.sell_car_submissions (
  id              bigserial primary key,
  full_name       text not null,
  phone           text not null,
  email           text,
  brand           text not null,
  model           text not null,
  year            integer not null,
  mileage         integer not null default 0,
  transmission    text not null,
  fuel_type       text not null,
  condition       text not null,
  expected_price  bigint not null,
  description     text,
  photo_urls      jsonb not null default '[]'::jsonb,
  status          text not null default 'Pending'
                  check (status in ('Pending', 'In Review', 'Inspected', 'Purchased', 'Declined')),
  admin_notes     text,
  created_at      timestamptz not null default now()
);

create table if not exists public.car_find_requests (
  id               bigserial primary key,
  full_name        text not null,
  phone            text not null,
  email            text,
  desired_brand    text not null,
  desired_model    text not null,
  year_preference  text,
  budget           text,
  notes            text,
  status           text not null default 'New'
                   check (status in ('New', 'Contacted', 'Sourcing', 'Found', 'Closed')),
  created_at       timestamptz not null default now()
);

create table if not exists public.general_enquiries (
  id             bigserial primary key,
  vehicle_id     bigint references public.vehicles (id) on delete set null,
  vehicle_title  text,
  full_name      text not null,
  phone          text not null,
  email          text,
  subject        text not null default 'General Showroom Enquiry',
  message        text not null,
  status         text not null default 'New'
                 check (status in ('New', 'Replied', 'Resolved')),
  created_at     timestamptz not null default now()
);

create index if not exists viewing_requests_created_idx on public.viewing_requests (created_at desc);
create index if not exists sell_car_created_idx         on public.sell_car_submissions (created_at desc);
create index if not exists car_find_created_idx         on public.car_find_requests (created_at desc);
create index if not exists enquiries_created_idx        on public.general_enquiries (created_at desc);

-- ───────────────────────── updated_at trigger ─────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists vehicles_set_updated_at on public.vehicles;
create trigger vehicles_set_updated_at
  before update on public.vehicles
  for each row execute function public.set_updated_at();

-- ───────────────────────── Admin helper ─────────────────────────
-- Admins are Supabase Auth users whose app_metadata contains {"role":"admin"}.
-- Grant with:  update auth.users
--              set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'
--              where email = 'you@example.com';
create or replace function public.is_admin()
returns boolean language sql stable as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

-- ───────────────────────── Row Level Security ─────────────────────────
alter table public.vehicles             enable row level security;
alter table public.viewing_requests     enable row level security;
alter table public.sell_car_submissions enable row level security;
alter table public.car_find_requests    enable row level security;
alter table public.general_enquiries    enable row level security;

-- Anyone can browse the showroom.
drop policy if exists "vehicles are publicly readable" on public.vehicles;
create policy "vehicles are publicly readable"
  on public.vehicles for select using (true);

-- Only admins (authenticated JWT with admin role) may modify vehicles directly.
drop policy if exists "admins manage vehicles" on public.vehicles;
create policy "admins manage vehicles"
  on public.vehicles for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Lead tables: no anon access. Public form submissions go through Next.js
-- API routes that validate input and use the server-only secret key.
-- Admins can read/update them via authenticated sessions.
drop policy if exists "admins manage viewing requests" on public.viewing_requests;
create policy "admins manage viewing requests"
  on public.viewing_requests for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins manage sell submissions" on public.sell_car_submissions;
create policy "admins manage sell submissions"
  on public.sell_car_submissions for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins manage car find requests" on public.car_find_requests;
create policy "admins manage car find requests"
  on public.car_find_requests for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins manage enquiries" on public.general_enquiries;
create policy "admins manage enquiries"
  on public.general_enquiries for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ───────────────────────── Storage (vehicle photos) ─────────────────────────
insert into storage.buckets (id, name, public)
values ('vehicle-photos', 'vehicle-photos', true)
on conflict (id) do nothing;

drop policy if exists "vehicle photos are public" on storage.objects;
create policy "vehicle photos are public"
  on storage.objects for select using (bucket_id = 'vehicle-photos');

drop policy if exists "admins upload vehicle photos" on storage.objects;
create policy "admins upload vehicle photos"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'vehicle-photos' and public.is_admin());

drop policy if exists "admins delete vehicle photos" on storage.objects;
create policy "admins delete vehicle photos"
  on storage.objects for delete to authenticated
  using (bucket_id = 'vehicle-photos' and public.is_admin());

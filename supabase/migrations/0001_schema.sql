-- =============================================================================
-- Vintage Luxury Motors — Supabase schema
-- Migration: 0001_schema.sql
--
-- Creates the dealership catalogue, customer request ledgers and the
-- administrator access table used by Supabase Auth.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Vehicles
-- -----------------------------------------------------------------------------
create table if not exists public.vehicles (
  id              bigint generated always as identity primary key,
  slug            text not null unique,
  title           text not null,
  brand           text not null,
  model           text not null,
  year            integer not null check (year between 1950 and extract(year from current_date)::int + 1),
  price           bigint not null check (price > 0),
  negotiable      boolean default true,
  duty_cleared    boolean default true,
  monthly_payment bigint,
  mileage         integer not null default 0,
  condition       text not null default 'Foreign used'
                  check (condition in ('Foreign used', 'Brand new', 'Locally used')),
  availability    text not null default 'In stock'
                  check (availability in ('In stock', 'Reserved', 'Sold')),
  body_type       text not null default 'Sedan',
  transmission    text not null default 'Automatic',
  fuel_type       text not null default 'Petrol',
  engine          text not null default '3.0L V6',
  exterior_color  text not null default 'Obsidian Black',
  interior_color  text not null default 'Black Nappa Leather',
  seats           integer default 5,
  drive_type      text default 'AWD',
  vin             text,
  description     text not null default '',
  features        jsonb not null default '[]'::jsonb,
  images          jsonb not null default '[]'::jsonb,
  cabin_images    jsonb not null default '[]'::jsonb,
  is_featured     boolean not null default false,
  is_new_arrival  boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists vehicles_brand_idx      on public.vehicles (lower(brand));
create index if not exists vehicles_body_type_idx  on public.vehicles (lower(body_type));
create index if not exists vehicles_price_idx      on public.vehicles (price);
create index if not exists vehicles_year_idx       on public.vehicles (year desc);
create index if not exists vehicles_created_idx    on public.vehicles (created_at desc);
create index if not exists vehicles_featured_idx   on public.vehicles (is_featured);
create index if not exists vehicles_arrival_idx    on public.vehicles (is_new_arrival);
create index if not exists vehicles_search_idx     on public.vehicles
  using gin (to_tsvector('english', title || ' ' || brand || ' ' || model || ' ' || description));

-- -----------------------------------------------------------------------------
-- Viewing / inspection requests
-- -----------------------------------------------------------------------------
create table if not exists public.viewing_requests (
  id             bigint generated always as identity primary key,
  vehicle_id     bigint references public.vehicles (id) on delete set null,
  vehicle_title  text,
  full_name      text not null,
  phone          text not null,
  email          text,
  preferred_date text not null,
  preferred_time text not null,
  message        text,
  status         text not null default 'Pending'
                 check (status in ('Pending', 'Confirmed', 'Completed', 'Cancelled')),
  admin_notes    text,
  created_at     timestamptz not null default now()
);

create index if not exists viewing_requests_created_idx on public.viewing_requests (created_at desc);
create index if not exists viewing_requests_status_idx  on public.viewing_requests (status);

-- -----------------------------------------------------------------------------
-- Sell your car submissions
-- -----------------------------------------------------------------------------
create table if not exists public.sell_car_submissions (
  id             bigint generated always as identity primary key,
  full_name      text not null,
  phone          text not null,
  email          text,
  brand          text not null,
  model          text not null,
  year           integer not null,
  mileage        integer not null default 0,
  transmission   text not null default 'Automatic',
  fuel_type      text not null default 'Petrol',
  condition      text not null default 'Foreign used',
  expected_price bigint not null check (expected_price > 0),
  description    text,
  photo_urls     jsonb not null default '[]'::jsonb,
  status         text not null default 'Pending'
                 check (status in ('Pending', 'In Review', 'Inspected', 'Purchased', 'Declined')),
  admin_notes    text,
  created_at     timestamptz not null default now()
);

create index if not exists sell_car_created_idx on public.sell_car_submissions (created_at desc);

-- -----------------------------------------------------------------------------
-- Bespoke sourcing ("we'll find it") requests
-- -----------------------------------------------------------------------------
create table if not exists public.car_find_requests (
  id              bigint generated always as identity primary key,
  full_name       text not null,
  phone           text not null,
  email           text,
  desired_brand   text not null,
  desired_model   text not null,
  year_preference text,
  budget          text,
  notes           text,
  status          text not null default 'New'
                  check (status in ('New', 'Contacted', 'Sourcing', 'Found', 'Closed')),
  created_at      timestamptz not null default now()
);

create index if not exists car_find_created_idx on public.car_find_requests (created_at desc);

-- -----------------------------------------------------------------------------
-- General enquiries
-- -----------------------------------------------------------------------------
create table if not exists public.general_enquiries (
  id            bigint generated always as identity primary key,
  vehicle_id    bigint references public.vehicles (id) on delete set null,
  vehicle_title text,
  full_name     text not null,
  phone         text not null,
  email         text,
  subject       text not null default 'General Showroom Enquiry',
  message       text not null,
  status        text not null default 'New'
                check (status in ('New', 'Replied', 'Resolved')),
  created_at    timestamptz not null default now()
);

create index if not exists general_enquiries_created_idx on public.general_enquiries (created_at desc);

-- -----------------------------------------------------------------------------
-- Dealership administrators
-- Mirrors Supabase Auth users. Only rows listed here may manage the showroom.
-- -----------------------------------------------------------------------------
create table if not exists public.admin_users (
  id         uuid primary key references auth.users (id) on delete cascade,
  email      text not null unique,
  role       text not null default 'admin',
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- updated_at maintenance trigger
-- -----------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists vehicles_touch_updated_at on public.vehicles;
create trigger vehicles_touch_updated_at
  before update on public.vehicles
  for each row execute function public.touch_updated_at();

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Manufacturers
create table if not exists manufacturers (
  id               uuid primary key default uuid_generate_v4(),
  name             text not null,
  location         text not null,
  area             text not null check (area in ('okhla','noida','faridabad','gurugram')),
  verified         boolean not null default false,
  established_year integer,
  description      text,
  certifications   text[] default '{}',
  photos           text[] default '{}',
  created_at       timestamptz not null default now()
);

-- Manufacturer capabilities (one row per garment type per manufacturer)
create table if not exists manufacturer_capabilities (
  id                    uuid primary key default uuid_generate_v4(),
  manufacturer_id       uuid not null references manufacturers(id) on delete cascade,
  garment_type          text not null,
  fabric_types          text[] default '{}',
  gsm_min               integer,
  gsm_max               integer,
  finishes              text[] default '{}',
  embellishments        text[] default '{}',
  moq                   integer,
  lead_time_min_weeks   integer,
  lead_time_max_weeks   integer,
  price_min             numeric(10,2),
  price_max             numeric(10,2),
  price_currency        text not null default 'INR'
);

-- Fabric suppliers
create table if not exists fabric_suppliers (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  location    text not null,
  area        text not null,
  verified    boolean not null default false,
  description text,
  created_at  timestamptz not null default now()
);

-- Fabric listings
create table if not exists fabric_listings (
  id                uuid primary key default uuid_generate_v4(),
  supplier_id       uuid not null references fabric_suppliers(id) on delete cascade,
  fabric_type       text not null,
  composition       text,
  gsm_min           integer,
  gsm_max           integer,
  moq_metres        integer,
  price_per_metre   numeric(10,2),
  lead_time_days    integer,
  colours_available text[] default '{}'
);

-- Enquiries
create table if not exists enquiries (
  id              uuid primary key default uuid_generate_v4(),
  buyer_name      text not null,
  buyer_email     text not null,
  buyer_phone     text,
  manufacturer_id uuid references manufacturers(id) on delete set null,
  supplier_id     uuid references fabric_suppliers(id) on delete set null,
  garment_type    text,
  quantity        integer,
  timeline_weeks  integer,
  budget_range    text check (budget_range in ('low','mid','high')),
  notes           text,
  status          text not null default 'new' check (status in ('new','viewed','responded','closed')),
  created_at      timestamptz not null default now()
);

-- RLS
alter table manufacturers enable row level security;
alter table manufacturer_capabilities enable row level security;
alter table fabric_suppliers enable row level security;
alter table fabric_listings enable row level security;
alter table enquiries enable row level security;

-- Public read on catalog tables
create policy "Public can read manufacturers"
  on manufacturers for select using (true);

create policy "Public can read capabilities"
  on manufacturer_capabilities for select using (true);

create policy "Public can read fabric suppliers"
  on fabric_suppliers for select using (true);

create policy "Public can read fabric listings"
  on fabric_listings for select using (true);

-- Anyone can create an enquiry
create policy "Anyone can create an enquiry"
  on enquiries for insert with check (true);

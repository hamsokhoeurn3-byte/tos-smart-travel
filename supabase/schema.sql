-- Run in Supabase: SQL Editor > New query
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  tour text,
  travel_date date,
  guests int default 1,
  notes text,
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled'))
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  message text not null
);

-- Lock the tables: only the server (service role key) can read/write.
alter table public.bookings enable row level security;
alter table public.messages enable row level security;

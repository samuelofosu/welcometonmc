-- Run this entire script in Supabase SQL Editor.
-- Public users can register and submit one review per registration.
-- Only accounts listed in admin_users can read registration and feedback records.

create extension if not exists pgcrypto;

create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 120),
  phone text not null check (char_length(trim(phone)) between 5 and 30),
  email text not null check (char_length(email) <= 254),
  organisation text check (organisation is null or char_length(organisation) <= 160),
  created_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null unique references public.registrations(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  service_rating integer not null check (service_rating between 1 and 5),
  comments text check (comments is null or char_length(comments) <= 2000),
  created_at timestamptz not null default now()
);

create or replace function public.is_nilloc_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

alter table public.registrations enable row level security;
alter table public.admin_users enable row level security;
alter table public.feedback enable row level security;

-- Remove policies if this script is run again.
drop policy if exists "Anyone can register for the event" on public.registrations;
drop policy if exists "Admins can read registrations" on public.registrations;
drop policy if exists "Admins can read admin list" on public.admin_users;
drop policy if exists "Guests can submit feedback after event" on public.feedback;
drop policy if exists "Admins can read feedback" on public.feedback;

create policy "Anyone can register for the event"
on public.registrations for insert to anon, authenticated
with check (
  char_length(trim(full_name)) between 2 and 120
  and char_length(trim(phone)) between 5 and 30
);

create policy "Admins can read registrations"
on public.registrations for select to authenticated
using (public.is_nilloc_admin());

create policy "Admins can read admin list"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

-- The official programme ends with networking at 12:07 PM GMT on 4 Dec 2026.
-- Feedback opens 30 minutes later, at 12:37 PM GMT.
create policy "Guests can submit feedback after event"
on public.feedback for insert to anon, authenticated
with check (
  now() >= timestamptz '2026-12-04 12:37:00+00'
  and exists (select 1 from public.registrations r where r.id = registration_id)
);

create policy "Admins can read feedback"
on public.feedback for select to authenticated
using (public.is_nilloc_admin());

grant usage on schema public to anon, authenticated;
grant insert on public.registrations to anon, authenticated;
grant select on public.registrations to authenticated;
grant select on public.admin_users to authenticated;
grant insert on public.feedback to anon, authenticated;
grant select on public.feedback to authenticated;

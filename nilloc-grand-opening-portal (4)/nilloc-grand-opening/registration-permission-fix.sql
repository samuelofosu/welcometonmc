-- Secure guest registration fix.
-- Run this in Supabase SQL Editor after the original schema and admin-delete migration.
-- Guests can create a registration and receive only their own confirmation details.
-- This does NOT grant public SELECT access to the registrations table.

create or replace function public.register_nilloc_guest(
  p_full_name text,
  p_phone text,
  p_email text,
  p_organisation text default null
)
returns table (
  id uuid,
  full_name text,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_id uuid;
  v_name text;
  v_created_at timestamptz;
begin
  if p_full_name is null or char_length(trim(p_full_name)) not between 2 and 120 then
    raise exception 'Please enter a valid full name.' using errcode = '22023';
  end if;
  if p_phone is null or char_length(trim(p_phone)) not between 5 and 30 then
    raise exception 'Please enter a valid contact number.' using errcode = '22023';
  end if;
  if p_email is null or char_length(trim(p_email)) > 254 then
    raise exception 'Please enter a valid email address.' using errcode = '22023';
  end if;
  if p_organisation is not null and char_length(p_organisation) > 160 then
    raise exception 'Organisation name is too long.' using errcode = '22023';
  end if;

  insert into public.registrations (full_name, phone, email, organisation)
  values (trim(p_full_name), trim(p_phone), trim(p_email), nullif(trim(p_organisation), ''))
  returning registrations.id, registrations.full_name, registrations.created_at
  into v_id, v_name, v_created_at;

  return query select v_id, v_name, v_created_at;
end;
$$;

revoke all on function public.register_nilloc_guest(text, text, text, text) from public;
grant execute on function public.register_nilloc_guest(text, text, text, text) to anon, authenticated;

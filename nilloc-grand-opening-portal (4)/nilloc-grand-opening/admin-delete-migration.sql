-- Run this in Supabase SQL Editor if you already ran the original schema.
-- Only authorised Nilloc admins can permanently delete guest registrations.
-- Linked feedback is automatically deleted through ON DELETE CASCADE.

drop policy if exists "Admins can delete registrations" on public.registrations;
create policy "Admins can delete registrations"
on public.registrations for delete to authenticated
using (public.is_nilloc_admin());

grant delete on public.registrations to authenticated;

-- Fix RLS infinite recursion pada tabel profiles
-- Masalah: policy "Admins can view all profiles" melakukan subquery ke tabel profiles itu sendiri
-- yang menyebabkan infinite recursion saat RLS dievaluasi

-- Hapus policy lama yang bermasalah
drop policy if exists "Admins can view all profiles" on profiles;
drop policy if exists "Admins can update all profiles" on profiles;
drop policy if exists "Admins can view all payment orders" on payment_orders;
drop policy if exists "Admins can update all payment orders" on payment_orders;
drop policy if exists "Admins can view all usage logs" on usage_log;

-- Buat function SECURITY DEFINER untuk cek role tanpa kena RLS
-- Function ini berjalan sebagai postgres (superuser), bypass RLS
create or replace function get_my_role()
returns text
language sql
security definer
stable
set search_path = public
as $$
  select role from profiles where user_id = auth.uid();
$$;

-- Recreate policy profiles menggunakan function (tidak recursive)
create policy "Admins can view all profiles"
  on profiles for select
  using (get_my_role() = 'admin');

create policy "Admins can update all profiles"
  on profiles for update
  using (get_my_role() = 'admin');

-- Recreate policy payment_orders untuk admin
create policy "Admins can view all payment orders"
  on payment_orders for select
  using (get_my_role() = 'admin');

create policy "Admins can update all payment orders"
  on payment_orders for update
  using (get_my_role() = 'admin');

-- Recreate policy usage_log untuk admin
create policy "Admins can view all usage logs"
  on usage_log for select
  using (get_my_role() = 'admin');

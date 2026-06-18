-- Tambah field role ke profiles
alter table profiles
  add column if not exists role text not null default 'user' check (role in ('user', 'admin'));

-- RLS: admin bisa baca semua profiles
create policy "Admins can view all profiles"
  on profiles for select
  using (
    exists (
      select 1 from profiles p
      where p.user_id = auth.uid() and p.role = 'admin'
    )
  );

-- RLS: admin bisa update semua profiles (untuk manage tier/status/role)
create policy "Admins can update all profiles"
  on profiles for update
  using (
    exists (
      select 1 from profiles p
      where p.user_id = auth.uid() and p.role = 'admin'
    )
  );

-- RLS: admin bisa baca semua payment_orders
create policy "Admins can view all payment orders"
  on payment_orders for select
  using (
    exists (
      select 1 from profiles p
      where p.user_id = auth.uid() and p.role = 'admin'
    )
  );

-- RLS: admin bisa update semua payment_orders (verify/reject)
create policy "Admins can update all payment orders"
  on payment_orders for update
  using (
    exists (
      select 1 from profiles p
      where p.user_id = auth.uid() and p.role = 'admin'
    )
  );

-- RLS: admin bisa baca semua usage_log
create policy "Admins can view all usage logs"
  on usage_log for select
  using (
    exists (
      select 1 from profiles p
      where p.user_id = auth.uid() and p.role = 'admin'
    )
  );

-- Helper function: cek apakah user saat ini adalah admin
-- (dipakai di API routes via RPC)
create or replace function is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from profiles
    where user_id = auth.uid() and role = 'admin'
  );
$$;

-- PENTING: Setelah migration, set role admin secara manual via SQL:
-- update profiles set role = 'admin' where user_id = '<your-user-uuid>';
-- Atau gunakan halaman /admin/setup (hanya jika belum ada admin sama sekali)

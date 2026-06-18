-- Seeder: Set user sebagai ADMIN
-- Ganti email di bawah dengan email akun yang ingin dijadikan admin
-- Jalankan di Supabase SQL Editor setelah semua migration selesai

do $$
declare
  v_user_id uuid;
begin
  -- Cari user berdasarkan email
  select id into v_user_id
  from auth.users
  where email = 'admin@example.com'; -- <-- GANTI dengan email kamu

  if v_user_id is null then
    raise exception 'User dengan email tersebut tidak ditemukan. Pastikan sudah signup terlebih dahulu.';
  end if;

  -- Upsert profile dengan role admin
  insert into profiles (user_id, role, tier, status, updated_at)
  values (v_user_id, 'admin', 'business', 'active', now())
  on conflict (user_id) do update
    set role       = 'admin',
        tier       = 'business',
        status     = 'active',
        expires_at = now() + interval '3650 days', -- 10 tahun
        updated_at = now();

  raise notice 'Berhasil: user % sekarang menjadi admin.', v_user_id;
end;
$$;

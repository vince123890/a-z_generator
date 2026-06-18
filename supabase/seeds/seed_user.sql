-- Seeder: Set user sebagai USER biasa (dengan tier Pro aktif untuk testing)
-- Ganti email di bawah dengan email akun yang ingin diset sebagai user
-- Jalankan di Supabase SQL Editor setelah semua migration selesai

do $$
declare
  v_user_id uuid;
begin
  -- Cari user berdasarkan email
  select id into v_user_id
  from auth.users
  where email = 'user@example.com'; -- <-- GANTI dengan email yang ingin diset

  if v_user_id is null then
    raise exception 'User dengan email tersebut tidak ditemukan. Pastikan sudah signup terlebih dahulu.';
  end if;

  -- Upsert profile dengan role user + tier Pro aktif (untuk testing)
  insert into profiles (user_id, role, tier, status, activated_at, expires_at, usage_count_this_month, updated_at)
  values (
    v_user_id,
    'user',
    'pro',
    'active',
    now(),
    now() + interval '31 days',
    0,
    now()
  )
  on conflict (user_id) do update
    set role                    = 'user',
        tier                    = 'pro',
        status                  = 'active',
        activated_at            = now(),
        expires_at              = now() + interval '31 days',
        usage_count_this_month  = 0,
        updated_at              = now();

  raise notice 'Berhasil: user % sekarang menjadi user Pro aktif.', v_user_id;
end;
$$;

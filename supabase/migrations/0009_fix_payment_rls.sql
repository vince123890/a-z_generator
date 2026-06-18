-- Fix: tambah policy UPDATE untuk user biasa pada payment_orders
-- Policy sebelumnya hanya ada insert + select untuk user sendiri, tidak ada update

create policy "Users can update their own pending orders"
  on payment_orders for update
  using (auth.uid() = user_id and status = 'pending');

-- Fix: buat storage bucket payment-proofs via SQL jika belum ada
-- (jika sudah dibuat manual di dashboard Supabase, query ini aman dijalankan ulang)
insert into storage.buckets (id, name, public)
values ('payment-proofs', 'payment-proofs', true)
on conflict (id) do nothing;

-- RLS untuk storage bucket payment-proofs
-- User hanya bisa upload ke folder miliknya sendiri
create policy "Users can upload their own proof"
  on storage.objects for insert
  with check (
    bucket_id = 'payment-proofs'
    and auth.uid()::text = (string_to_array(name, '/'))[2]
  );

create policy "Users can update their own proof"
  on storage.objects for update
  using (
    bucket_id = 'payment-proofs'
    and auth.uid()::text = (string_to_array(name, '/'))[2]
  );

-- Public read untuk semua (bukti bisa dilihat admin)
create policy "Public read payment proofs"
  on storage.objects for select
  using (bucket_id = 'payment-proofs');

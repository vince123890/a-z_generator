-- Tambah billing fields ke profiles
alter table profiles
  add column if not exists tier text not null default 'none' check (tier in ('none', 'starter', 'pro', 'business', 'beta')),
  add column if not exists status text not null default 'pending' check (status in ('pending', 'active', 'close_access', 'dormant')),
  add column if not exists activated_at timestamptz,
  add column if not exists expires_at timestamptz,
  add column if not exists last_renewed_at timestamptz,
  add column if not exists beta_user boolean not null default false,
  add column if not exists usage_count_this_month integer not null default 0,
  add column if not exists welcome_seen boolean not null default false;

-- Tabel order pembayaran
create table if not exists payment_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  tier text not null check (tier in ('starter', 'pro', 'business')),
  amount integer not null,
  unique_code text not null unique,
  status text not null default 'pending' check (status in ('pending', 'verified', 'rejected', 'expired')),
  proof_url text,
  sender_name text,
  sender_bank text,
  transfer_date text,
  admin_notes text,
  created_at timestamptz not null default now(),
  verified_at timestamptz,
  rejected_at timestamptz
);

alter table payment_orders enable row level security;

create policy "Users can view their own orders"
  on payment_orders for select
  using (auth.uid() = user_id);

create policy "Users can insert their own orders"
  on payment_orders for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own orders"
  on payment_orders for update
  using (auth.uid() = user_id);

-- Tabel usage log
create table if not exists usage_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  generated_at timestamptz not null default now(),
  tier_at_time text not null,
  product_idea_title text
);

alter table usage_log enable row level security;

create policy "Users can view their own usage"
  on usage_log for select
  using (auth.uid() = user_id);

create policy "Users can insert their own usage"
  on usage_log for insert
  with check (auth.uid() = user_id);

-- Index
create index if not exists payment_orders_user_id_idx on payment_orders (user_id, created_at desc);
create index if not exists payment_orders_status_idx on payment_orders (status, created_at desc);
create index if not exists usage_log_user_id_idx on usage_log (user_id, generated_at desc);

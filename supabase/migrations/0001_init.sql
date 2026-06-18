create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  input_idea text not null,
  result jsonb not null,
  created_at timestamptz not null default now()
);

alter table products enable row level security;

create policy "Users can view their own products"
  on products for select
  using (auth.uid() = user_id);

create policy "Users can insert their own products"
  on products for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own products"
  on products for delete
  using (auth.uid() = user_id);

create index if not exists products_user_id_created_at_idx
  on products (user_id, created_at desc);

alter table profiles
  add column if not exists core_profile jsonb;

alter table products
  add column if not exists council_analysis jsonb;

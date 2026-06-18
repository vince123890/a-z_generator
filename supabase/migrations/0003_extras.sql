alter table products
  add column if not exists email_sequence jsonb,
  add column if not exists social_content jsonb;

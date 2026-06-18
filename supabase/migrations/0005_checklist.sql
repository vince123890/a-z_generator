alter table products
  add column if not exists checklist_progress jsonb default '{}'::jsonb;

-- EcoPest Jamaica — Neon PostgreSQL schema
-- Run once against your Neon database after creating it.

create table if not exists inquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text,
  phone       text,
  parish      text,
  customer_type text,
  pest        text,
  message     text not null,
  status      text not null default 'new' check (status in ('new','contacted','quoted','closed'))
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
create index if not exists inquiries_status_idx     on inquiries (status);

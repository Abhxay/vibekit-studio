-- VibeKit Studio — Supabase PostgreSQL Schema
-- Run this entire file in your Supabase SQL editor

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ── Users ────────────────────────────────────────────
create table if not exists users (
  id            uuid primary key default gen_random_uuid(),
  email         text unique not null,
  password_hash text not null,
  created_at    timestamptz default now() not null
);

create index if not exists idx_users_email on users(email);

-- ── Pages ────────────────────────────────────────────
create table if not exists pages (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references users(id) on delete cascade,
  title       text not null,
  slug        text unique not null,
  status      text not null default 'draft' check (status in ('draft', 'published')),
  theme       text not null default 'minimal',
  content     jsonb not null default '{}',
  view_count  integer not null default 0,
  created_at  timestamptz default now() not null,
  updated_at  timestamptz default now() not null
);

create index if not exists idx_pages_user_id on pages(user_id);
create index if not exists idx_pages_slug    on pages(slug);
create index if not exists idx_pages_status  on pages(status);

-- ── Contact Submissions ───────────────────────────────
create table if not exists contact_submissions (
  id         uuid primary key default gen_random_uuid(),
  page_id    uuid not null references pages(id) on delete cascade,
  name       text not null,
  email      text not null,
  message    text not null,
  created_at timestamptz default now() not null
);

create index if not exists idx_contacts_page_id on contact_submissions(page_id);

-- ── Auto-update updated_at ────────────────────────────
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_pages_updated_at on pages;
create trigger set_pages_updated_at
  before update on pages
  for each row execute function update_updated_at();

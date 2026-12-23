-- Run this file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 100),
  description text not null check (char_length(description) between 5 and 500),
  url text,
  tech text[] not null default '{}',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;

-- Public visitors can only read published projects.
drop policy if exists "Published projects are public" on public.projects;
create policy "Published projects are public"
on public.projects for select
to anon, authenticated
using (published = true);

-- Authenticated users can manage projects. For a single-owner portfolio,
-- create only your own admin user in Supabase Auth and do not expose sign-up.
drop policy if exists "Authenticated users can insert projects" on public.projects;
create policy "Authenticated users can insert projects"
on public.projects for insert
to authenticated
with check (auth.uid() is not null);

drop policy if exists "Authenticated users can update projects" on public.projects;
create policy "Authenticated users can update projects"
on public.projects for update
to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

drop policy if exists "Authenticated users can delete projects" on public.projects;
create policy "Authenticated users can delete projects"
on public.projects for delete
to authenticated
using (auth.uid() is not null);

-- Recommended: use Supabase Dashboard > Authentication > Users to create the
-- portfolio owner account manually. Disable public sign-ups in Auth settings.

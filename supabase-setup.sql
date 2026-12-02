-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.
-- It creates the table that stores recommendations left on the portfolio.
-- Visitors can only ADD a recommendation (it starts as 'pending') and only READ
-- approved ones. Nobody can edit or delete through the website; you approve or
-- delete rows yourself in Supabase's Table Editor.

create table if not exists public.recommendations (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text not null check (char_length(name) between 1 and 100),
  role       text check (char_length(role) <= 100),
  company    text check (char_length(company) <= 100),
  relation   text check (char_length(relation) <= 100),
  text       text not null check (char_length(text) between 1 and 3000),
  date       text check (char_length(date) <= 20),
  status     text not null default 'pending' check (status in ('pending', 'approved'))
);

alter table public.recommendations enable row level security;

grant select, insert on public.recommendations to anon;

drop policy if exists "Visitors can submit pending recommendations" on public.recommendations;
create policy "Visitors can submit pending recommendations"
  on public.recommendations for insert to anon
  with check (status = 'pending');

drop policy if exists "Visitors can read approved recommendations" on public.recommendations;
create policy "Visitors can read approved recommendations"
  on public.recommendations for select to anon
  using (status = 'approved');

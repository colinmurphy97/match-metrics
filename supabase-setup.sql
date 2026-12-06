-- Match Metrics: one table that holds every user's saved games.
-- Supabase dashboard > SQL Editor > New query > paste all of this > Run.

create table if not exists public.tagger_games (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  local_id text not null,
  title text,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  unique (user_id, local_id)
);

create index if not exists tagger_games_user_updated
  on public.tagger_games (user_id, updated_at desc);

-- Row level security: each user can only ever see and change their own games.
alter table public.tagger_games enable row level security;

drop policy if exists "own games select" on public.tagger_games;
drop policy if exists "own games insert" on public.tagger_games;
drop policy if exists "own games update" on public.tagger_games;
drop policy if exists "own games delete" on public.tagger_games;

create policy "own games select" on public.tagger_games
  for select using (auth.uid() = user_id);
create policy "own games insert" on public.tagger_games
  for insert with check (auth.uid() = user_id);
create policy "own games update" on public.tagger_games
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own games delete" on public.tagger_games
  for delete using (auth.uid() = user_id);

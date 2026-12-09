-- 20261210000001: Vocabulary Practice — per-mode active-practice results.
-- Additive + reversible (rollback: drop table public.vocabulary_practice).
-- entry_id = stable CONTENT id (e.g. 'B1/B1-001'), same namespace as
-- vocabulary_progress; no FK to dictionary_entries by design.
-- Security: 4 own-rows RLS policies; anon sees nothing; forged user_id
-- rejected by with-check on insert/update.

create table if not exists public.vocabulary_practice (
  user_id    uuid        not null references auth.users(id) on delete cascade,
  entry_id   text        not null check (length(entry_id) between 1 and 64),
  mode       text        not null check (mode in
               ('meaning-recall','listening','fill-blank','sentence-building')),
  attempts   integer     not null default 0 check (attempts >= 0),
  correct    integer     not null default 0 check (correct >= 0 and correct <= attempts),
  streak     integer     not null default 0 check (streak >= 0),
  last       date        not null,                    -- UTC date of the most recent attempt in this mode
  updated_at timestamptz not null default now(),
  primary key (user_id, entry_id, mode)
);

create index if not exists vocabulary_practice_user_mode_idx
  on public.vocabulary_practice(user_id, mode, last);

-- updated_at maintenance (house pattern)
create or replace function public.set_vocabulary_practice_updated_at()
returns trigger language plpgsql set search_path = 'public' as $$
begin new.updated_at = now(); return new; end; $$;

drop trigger if exists vocabulary_practice_set_updated_at on public.vocabulary_practice;
create trigger vocabulary_practice_set_updated_at
  before update on public.vocabulary_practice
  for each row execute function public.set_vocabulary_practice_updated_at();

alter table public.vocabulary_practice enable row level security;

drop policy if exists vocabulary_practice_select on public.vocabulary_practice;
create policy vocabulary_practice_select on public.vocabulary_practice
  for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists vocabulary_practice_insert on public.vocabulary_practice;
create policy vocabulary_practice_insert on public.vocabulary_practice
  for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists vocabulary_practice_update on public.vocabulary_practice;
create policy vocabulary_practice_update on public.vocabulary_practice
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists vocabulary_practice_delete on public.vocabulary_practice;
create policy vocabulary_practice_delete on public.vocabulary_practice
  for delete to authenticated
  using (auth.uid() = user_id);

grant select, insert, update, delete on public.vocabulary_practice to authenticated;

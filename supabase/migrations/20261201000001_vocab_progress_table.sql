-- Vocabulary Library: persistent per-student learning progress.
-- Additive + reversible (rollback: drop table public.vocabulary_progress).
-- Design notes:
-- * entry_id is the Vocabulary Library CONTENT id (e.g. 'B1/B1-001'), a stable
--   bundle-level namespace that is independent of per-environment
--   dictionary_entries numeric IDs. No FK to dictionary_entries: the content
--   bundle is the source of truth for vocabulary, and the same content ids
--   must work in both staging and production.
-- * RLS restricts every row to its owner (auth.uid() = user_id). Students can
--   never read or write another student's progress. No anon policy: logged-out
--   requests see nothing.
-- * House pattern: explicit grants, updated_at maintenance trigger.

create table if not exists public.vocabulary_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  entry_id text not null check (length(entry_id) between 1 and 64),
  state text not null check (state in ('new','learning','review','mastered','lapsed')),
  streak integer not null default 0 check (streak >= 0),
  lapses integer not null default 0 check (lapses >= 0),
  due date not null,
  last date not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, entry_id)
);

create index if not exists vocabulary_progress_user_due_idx
  on public.vocabulary_progress(user_id, due);

-- updated_at maintenance (house pattern)
create or replace function public.set_vocabulary_progress_updated_at()
returns trigger language plpgsql set search_path = 'public' as $$
begin new.updated_at = now(); return new; end; $$;

drop trigger if exists vocabulary_progress_set_updated_at on public.vocabulary_progress;
create trigger vocabulary_progress_set_updated_at
  before update on public.vocabulary_progress
  for each row execute function public.set_vocabulary_progress_updated_at();

-- ---------- RLS: strictly own rows ----------
alter table public.vocabulary_progress enable row level security;

drop policy if exists vocabulary_progress_select_own on public.vocabulary_progress;
create policy vocabulary_progress_select_own on public.vocabulary_progress
  for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists vocabulary_progress_insert_own on public.vocabulary_progress;
create policy vocabulary_progress_insert_own on public.vocabulary_progress
  for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists vocabulary_progress_update_own on public.vocabulary_progress;
create policy vocabulary_progress_update_own on public.vocabulary_progress
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists vocabulary_progress_delete_own on public.vocabulary_progress;
create policy vocabulary_progress_delete_own on public.vocabulary_progress
  for delete to authenticated
  using (auth.uid() = user_id);

-- ---------- Explicit grants (house pattern) ----------
grant select, insert, update, delete on public.vocabulary_progress to authenticated;

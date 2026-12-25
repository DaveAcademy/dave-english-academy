-- Account-level interface language preference per user (NULL = no saved
-- preference; client keeps its existing local/default behaviour, Uzbek).
-- Owner-writable via the existing profiles_update_own policy; no RLS changes
-- needed (row-level policies). Mirrors 20261120000002_profile_theme.sql.

alter table public.profiles
  add column if not exists language text default null;

do $$ begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'profiles_language_check'
      and conrelid = 'public.profiles'::regclass
  ) then
    alter table public.profiles
      add constraint profiles_language_check
      check (language is null or language in ('uz', 'en'));
  end if;
end $$;

comment on column public.profiles.language is
  'Account-level interface language preference (uz/en); NULL keeps the device/default language.';

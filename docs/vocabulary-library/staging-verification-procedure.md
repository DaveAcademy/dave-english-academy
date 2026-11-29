# Staging Verification Procedure for O9 (copy-paste ready)

**Prerequisite:** SQL Editor access to a Supabase project (test project `houmgtsywbxtgsccrkpi` recommended — NOT production). No credentials exist in this environment; run where access exists.

## Step 1 — Apply migrations
Run the full contents of both files in order:
1. `supabase/migrations/20261125000001_search_dictionary_unified_v3_alternates.sql`
2. `supabase/migrations/20261125000002_dictionary_rpc_alternate_columns.sql`

## Step 2 — Verify RPC definitions
```sql
select pg_get_functiondef('public.search_dictionary_unified(text,integer)'::regprocedure);
-- expect: alternate_translations text[], usage_note text, matched_on text in RETURNS TABLE
select pg_get_functiondef('public.get_due_dictionary_reviews(bigint,integer)'::regprocedure);
-- expect: alternate_translations text[], usage_note text appended
```

## Step 3 — Create a test fixture (test project only)
```sql
insert into public.dictionary_entries (english, uzbek, part_of_speech, example, example_uzbek, difficulty, alternate_translations, usage_note)
values ('o9testword', 'sevgi (sinov)', 'noun', 'O9 fixture sentence.', 'O9 sinov gapirishi.', 'beginner',
        array['noun: sevgi (sinov)'], 'O9 verification fixture - safe to delete')
returning id;
-- note the returned id, then:
```

## Step 4 — Verify alternate search + matched_on (as an authenticated user)
```sql
-- must return the fixture row with matched_on = 'alternate' and rank 0:
select * from public.search_dictionary_unified('sevgi (sinov)', 10);
-- must return the fixture row with matched_on = 'english':
select * from public.search_dictionary_unified('o9testword', 10);
-- primary-meaning regression: an ordinary word must rank exactly as before:
select * from public.search_dictionary_unified('water', 10);
```
Authenticated check (RLS context): run the same via the app (Search tab) with a test student login.

## Step 5 — Verify Learn/Review columns
```sql
select * from public.get_next_dictionary_words(<test_student_id>, 5);
-- expect rows with alternate_translations = null, usage_note = null (lesson source)
select * from public.get_due_dictionary_reviews(<test_student_id>, 5);
-- entries sourced from dictionary_entries must carry de.alternate_translations
```

## Step 6 — UI verification (staging build)
- Search tab: `o9testword` → primary + Pill-tagged alternate + usage note visible.
- Search tab: word without alternates → identical to pre-O9 rendering.
- Learn/Review: cards render; no runtime errors.

## Step 7 — Cleanup + evidence
```sql
delete from public.dictionary_entries where english = 'o9testword';
```
Screenshot/copy the Step-4 outputs into `o9-acceptance-report.md` → O19 closes → O9 fully accepted.

## Step 8 — Student-facing UAT scenarios (after import, on staging)
1. **Browse:** Topics tab → pick `food-drink` → subtopic chips → word list renders; empty subtopic shows "coming soon".
2. **Search:** type `sevgi` → the love entry appears (alternate match, `matched_on='alternate'`); type a misspelling (`watter`) → trigram result appears.
3. **Learn:** add 2 words → daily-limit counter decrements; card shows translation, POS pill, example.
4. **Review:** grade a due card Wrong → state LAPSED, interval resets (verify in Words tab).
5. **Games:** play one Vocabulary Quiz round → score writes; alternates never leak into distractors.
6. **Favorites:** save + unsave a word → favorites list updates.
7. **Mobile (375px):** topic chips scroll horizontally; word cards ≥44px targets; SenseList stacks without overflow.
8. **Permissions:** student sees no admin routes; admin sees everything.
9. **Legacy compatibility:** open pre-O9 entries (no alternates, no usage note) → cards render exactly as before (SenseList renders nothing); no console errors.
10. **Subtopic navigation:** from a topic, open two different subtopics → correct word sets, back navigation returns to the topic grid.

**Evidence per scenario:** screenshot or screen recording + the URL/route + a PASS/FAIL note in `o9-acceptance-report.md`. **Failure condition:** any console error, wrong translation displayed, broken navigation, or layout overflow ⇒ record as FAIL with the route and step number.

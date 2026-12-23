-- Phase 2.0 STAGING cefr/verification reconciliation.
-- 1. Reverts cefr/verification on 31 non-approved rows wrongly marked by the
--    Phase 1.26 import (staging-ID-offset casualties; restores their pre-import state).
-- 2. Marks the approved entries whose staging rows still lack cefr/verification.

begin;

-- 1. revert wrongly-marked non-approved rows
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 301; -- transportation (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 303; -- taxi (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 304; -- subway (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 305; -- motorcycle (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 312; -- capital (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 313; -- downtown (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 328; -- dictionary (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 329; -- paragraph (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 330; -- grammar (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 331; -- spelling (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 332; -- brush teeth (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 339; -- wash dishes (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 346; -- drive (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 347; -- fall (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 349; -- fly (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 350; -- grow (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 353; -- keep (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 360; -- show (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 361; -- sing (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 368; -- way (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 374; -- example (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 375; -- group (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 376; -- team (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 377; -- area (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 378; -- part (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 385; -- deep (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 386; -- dark (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 393; -- safe (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 395; -- comfortable (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 396; -- popular (not in approved dataset)
update public.dictionary_entries set cefr = null, verification = 'needs_review' where id = 615; -- neighbour (not in approved dataset)

-- 2. mark approved entries still missing cefr/verification
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 291; -- B1/B1-011
update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 24; -- B1/B1-035
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 355; -- B1/B1-036
update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 318; -- B1/B1-069
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 388; -- B1/B1-129
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 334; -- B1/B1-148
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 357; -- B1/B1-180
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 391; -- B1/B1-196
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 381; -- B2/B2-015
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 380; -- B2/B2-017
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 289; -- B2/B2-037
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 290; -- B2/B2-038
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 370; -- B2/B2-043
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 390; -- B2/B2-099
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 308; -- B3/B3-011
update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 309; -- B3/B3-016
update public.dictionary_entries set cefr = 'A2', verification = 'verified' where id = 307; -- B3/B3-030
update public.dictionary_entries set cefr = 'B1', verification = 'verified' where id = 363; -- B3/B3-050
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 288; -- B3/B3-069
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 316; -- B4/B4-034
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 320; -- B4/B4-040
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 322; -- B4/B4-041
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 323; -- B4/B4-043
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 366; -- B4/B4-053
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 373; -- B4/B4-063
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 348; -- B5/B5-016
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 340; -- B6/B6-001
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 342; -- B6/B6-002
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 356; -- B6/B6-006
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 364; -- B6/B6-008
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 344; -- B6/B6-010
update public.dictionary_entries set cefr = 'A1', verification = 'verified' where id = 341; -- B6/B6-011

commit;

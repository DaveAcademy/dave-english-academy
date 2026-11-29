# Owner Review Guide — How to review the 520 proposed entries

**Purpose:** turn `approval-worksheet.csv` (520 rows) into recorded decisions. This guide is the interface; the worksheet is the decision instrument. **Every row needs exactly one decision.**

## 1. How to record decisions

Open `approval-worksheet.csv` in Excel / Google Sheets / any CSV editor. For each row:

| Column | What to do |
|---|---|
| `owner_decision` | Type exactly one of: `Approve` · `Reject` · `Amend` |
| `owner_notes` | Required for `Amend` (what to change) and optional but welcome for `Reject` (why) |

- Leave everything else untouched — columns A–N are the frozen proposal.
- **Do not edit translations in the CSV directly** — amendments are instructions, applied as a documented revision in Phase 3.
- Keep UTF-8 encoding when saving (Uzbek ʻ/ʼ characters must survive).
- You may filter/sort freely (by `batch`, `topic`, `cefr`, `source_type`) — row order doesn't matter.

### Valid examples
- `Approve` (notes empty) — accept exactly as proposed.
- `Amend` + notes: `cefr: A2 → B1` · `uzbek: use "tish shifokori"` · `topic: move to education-school/studying`
- `Reject` + notes: `too advanced for our students` — the entry is excluded from import.

### Invalid (will be flagged back to you)
- Blank decision · `ok` / `yes` / `✓` · multiple decisions in one cell · editing the proposal columns.

## 2. Suggested review order (fastest → deepest)

1. **The 4 flagged entries first** (§3) — they need real judgment.
2. **Filter `source_type = new` (239 rows)** — these are my authored words; skim translations and examples.
3. **Filter `source_type = reuse-dictionary` (196 rows)** — these already exist in your dictionary; mostly confirm CEFR and topic placement.
4. **Filter `source_type = reuse-lesson` (85 rows)** — words your lessons already teach; confirm the translation adopted from the lesson is the one you want.
5. Spot-check by topic if time is short: food-drink (80) and home-furniture (63) are the biggest.

## 3. The 4 entries that need your explicit decision

| Ref | Word | Proposed | The question |
|---|---|---|---|
| B1-027 | engagement | `fotixa toʻy` (B1) | Is `fotixa toʻy` the right anchor, or do you prefer another term (e.g. transliteration `engajman`)? |
| B1-144 | bottle | `butelka` primary, `shisha` colloquial (A1) | Lesson 96 teaches `Shisha`. Which should students learn first? |
| B1-154 | dream | verb `tush koʻrmoq` primary; noun `orzu` alternate (A2) | Confirm the sleep-dream verb is the primary meaning for display. |
| B2-105 | tip | `choychaqa` (B2) | Tipping isn't an Uzbek restaurant custom — teach it, defer it, or reject? |

These four are **excluded from approval until you decide** — an `Approve` on them also resolves the underlying question.

## 4. Open decisions that ride along with this review

While reviewing, you can also settle the batch-level issues (details in `owner-review-pack.md` §C):
- **O1** tip/choychaqa (same as B2-105) · **O3** re-place 8 misfiled words (recommended: yes) · **O10** sense-note disambiguation wording (recommended: accept) · **O11** hospital under Health (recommended: yes) · **O13** accept 5 smaller subtopics (recommended: yes) · **O15** create dict entry for `agree` (recommended: yes) · **O16** defer mind idioms (recommended: yes) · **O17** SA numbering gap (recommended: keep gap, renumber not needed).

A separate short decision list is fine — e.g. reply: `O3 approve, O10 approve, O11 approve, O13 approve, O15 approve, O16 approve, O17 keep gap`.

## 5. What happens after you return the file

1. Every row is validated (one valid decision each; amendments have instructions).
2. A dated approved revision is created; the original worksheet is preserved untouched.
3. Rejected entries are excluded; amendments applied as documented revisions.
4. Final counts, hashes and the approved-content manifest are produced (Phase 3) → O8 closes.
5. Only then does O9 implementation begin.

## 6. Minimum viable review (if time is limited)

- Decide the 4 flagged entries (§3).
- Decide the 8 batch-level issues (§4).
- `Approve` everything else in one pass, except any row that catches your eye — amend/reject those individually.
This produces a fully valid, importable decision set.

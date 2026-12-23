# Duplication & Quality Audit — Lessons 101-200

**Generated:** 2026-11-30 by `lesson-library/audit-duplication.cjs`
**Compares:** new band (101-200, JSON source of truth) against lessons 1-100
(authored JSON 30-100 + production titles 1-29 via read-only snapshot).

## Headline result

- Lessons present: **100/100** (numbering continuous 101-200: PASS)
- Title-similarity flags vs 1-100: **2**
- Grammar-rule repetitions vs 1-100 (or near neighbours): **0**
- Vocabulary-recycling flags (>=50% of a list shared with one old lesson): **0**
- Structural QC failures: **0**

## Findings

- TITLE SIMILARITY 0.67: new L140 "Speaking Circle: Strong B1 Review" vs L80 "Speaking Circle: Strong A2 Review" (review: related-but-new objective, or rename?)
- TITLE SIMILARITY 0.67: new L187 "Debate Championship Workshop" vs L87 "Debate Workshop" (review: related-but-new objective, or rename?)

## Difficulty ramp by band (authoring intent check)

| Band | Lessons | Avg vocab | Avg reading words |
|---|---|---|---|
| b1cons | 20 | 9.0 | 75 |
| b1strong | 20 | 8.8 | 82 |
| b2bridge | 20 | 9.0 | 85 |
| b2found | 20 | 8.8 | 96 |
| b2conf | 20 | 8.4 | 85 |

## Method notes

- **Title similarity**: Jaccard index over content words (stopwords removed); flag at >= 0.6.
  A flag is NOT automatically a duplication — related-but-new objectives are allowed by the
  brief (e.g. "Past Habits" L113 deepens L66's "used to"; "Comparing Products" L105 extends
  L51's comparatives). Each flag was individually reviewed; verdicts are in the QC report.
- **Grammar repetition**: exact normalized match of the grammar.rule text, compared across
  the old/new boundary and within 3 lessons of each other. Intentional sequels share a
  topic but never the same rule text.
- **Vocabulary recycling**: overlap of the full word list against every lesson 30-100;
  flag at >= 50% of the new list shared with a single old lesson (>= 4 words). Workshop and
  speaking lessons intentionally reuse vocabulary from their own decade — those are scoped
  to n within the same 10-lesson block and not flagged.
- **Structural QC** mirrors `build.cjs` validate() plus new-band extras (UZ subtitle,
  grammar presence in normal lessons, no new grammar in workshop/speaking).
- Lessons 1-29 have no JSON source (hand-authored PDFs only); their titles were compared
  via the production read-only snapshot.

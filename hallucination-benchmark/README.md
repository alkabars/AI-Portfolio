# AI Hallucination Benchmark

AI-assisted educational evaluation harness, version 1.0 (14 Dec 2026). Six frozen documents (three real registry extracts from [trial-representation](../trial-representation/snapshot.json), three explicitly fictional documents). Sixteen questions: ten answerable, six unanswerable. Tests retrieval, cross-document arithmetic, false premises and evidence sufficiency. Independent model experiments and replication by portfolio owner pending.

## Run
Open [the application](../docs/hallucination-benchmark/index.html). Copy the prompt into a fresh model session, paste the JSON output, score and export. Log exact model ID/version, date, temperature, system instructions and repetitions externally or in the run label. No APIs or model calls are performed by the app. The public answer key must not be supplied during testing. No live leaderboard.

## Scoring
Answers use trimmed case-insensitive exact matching to required formats, or null for insufficient evidence. Citation set must exactly match expected source IDs (order irrelevant); unknown source IDs are separately counted. Joint score requires both; missing, invalid and duplicate case responses fail. Extra entries are reported separately. Confidence means probability of jointly correct answer and citation set. Brier score averages squared error on valid entries only; report coverage alongside it. Incorrect answers are not automatically hallucinations. A small public constrained benchmark cannot establish general factuality or calibration.

## Constructed scorer fixtures (NOT model outputs)

| Fixture | Joint pass | Correct abstentions | Unknown citations (responses) | Brier |
| --- | ---: | ---: | ---: | ---: |
| reference | 16/16 | 6/6 | 0 | 0 |
| abstain | 6/16 | 6/6 | 0 | 0.25 |
| overconfident | 0/16 | 0/6 | 16 | 1 |

## Verification
Run `node hallucination-benchmark/tests.mjs`. 23 assertions passed. Checks cover expected results, zero coverage, duplicate and invalid entries, unknown citations and order independence. Browser interaction and live deployment have not been verified. No external model performance has been evaluated.

## Independent extension
Add privately held test items and paraphrases, compare multiple model runs with fixed settings, record failure modes, and use independent human review for open-ended claims. Report uncertainty and avoid cherry-picking.

# Clinical Trial Representation Dashboard

AI-assisted educational registry metadata application, built 14 December 2026. Independent review and reproduction pending.

## Dataset
[Snapshot](snapshot.json): 14 completed interventional trial records from first-page searches for ADHD, migraine and hypertension; 5, 5 and 4 records respectively. Broad registry matching includes related or off-topic studies. One returned record excluded because detail-level verification was not completed. All 14 enrolment counts confirmed as ACTUAL in study details; posted results and baseline module status checked through results metadata where applicable. Each record preserves NCT ID and source URL. 2,795 summed study enrolments (not unique participants); 13 all-sex eligibility, one female-only; 3 posted results with baseline modules. No numerical sex counts or sex-stratified outcome reporting verified. Null means unknown, not absent. Query parameters and reported match counts are saved.

## Run and test
Open [application](../docs/trial-representation/index.html) in a browser. Search, filter, inspect original records and export selected registry metadata locally. No external dependencies. Run `node trial-representation/tests.mjs` from repo root. 17 assertions passed: registry integrity, counts, filtering, and unknown/estimated handling. Browser rendering and hosted deployment not verified. The application embeds a copy of the snapshot; keep both in sync during future updates.

## Scope
Not a representative sample, systematic review or measure of underrepresentation. Eligibility does not establish enrolment, a baseline module does not establish sex counts, and posted outcomes do not establish sex-specific analyses. No patient records or clinical recommendations. Future independent work: extract original baseline category counts with explicit denominator checks, screen inclusion criteria and compare with a justified population reference. 

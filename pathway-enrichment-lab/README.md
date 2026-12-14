# Pathway Enrichment Lab
AI-assisted educational prototype; independent review pending.

One-sided hypergeometric probability P(X ≥ k), using a log-space probability recurrence. N=measurable background, K=pathway members within N, n=selected list, k=overlap. Inputs are fictional counts, not measured gene sets. Assumes uniform selection without replacement. Real pathway interpretation requires a justified background, annotation provenance, multiple-test correction and sensitivity analysis. Numeric underflow is possible for extremely small probabilities.

Run demo via a local HTTP server serving docs/. Run `node pathway-enrichment-lab/test.mjs` from repository root. Six assertions executed on the same calculation function before commit; browser deployment not verified.

Learning task: compare backgrounds while preserving valid counts, reproduce in scipy.stats.hypergeom.sf(k-1,N,K,n), then investigate actual annotated gene lists.

Reference: https://bioinformatics.ccr.cancer.gov/docs/bioinformatics-for-beginners-2026/Module_3_DEG_Pathway/Lesson10/

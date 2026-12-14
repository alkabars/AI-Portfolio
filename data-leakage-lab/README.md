# Data Leakage & Scientific Validation Lab
AI-assisted educational prototype. Independent implementation, reproduction and interpretation by the portfolio owner are pending.
## Method
Generate random binary labels per fictional participant and repeated rows. Compare approximately 30% row-level holdout versus participant-level holdout. A deliberately simplistic classifier memorizes training identities and falls back to the training majority. No true predictive signal exists; the experiment illustrates identity leakage, not a general ML benchmark. Group split can be imbalanced; no clinical inference or performance guarantee is made.
## Run
Open the GitHub Pages demo at docs/data-leakage-lab/ using a local HTTP server or deployed Pages. Run `node data-leakage-lab/test.mjs` from repository root. Tests are supplied, not yet executed in this session.
## Reference
https://scikit-learn.org/stable/modules/cross_validation.html (grouped cross-validation).
## Learning exercises
Explain why repeated measurements violate independent splitting; vary seed and repeats; replace holdout with GroupKFold and compare a real feature-based model; document independent contributions.

# Evidence & Model Evaluation Labs

Two self-contained educational browser applications using entirely synthetic data. Designed and implemented with ChatGPT; independent reproduction and interpretation by the portfolio owner are pending.

## Confounding Lab

[Source](../docs/evidence-lab/index.html). Two groups of 1,000 fictional cases, each split into low/high severity. Rounded integer success counts produce pooled rates and equal-weight direct standardized rates. Default A: low 90/100, high 540/900; B: low 720/900, high 50/100. A outperforms B within both strata but pooled rates are 63% versus 77%; standardization gives 75% versus 65%. This is Simpson's paradox, not evidence of a treatment effect.

## Base-Rate Lab

[Source](../docs/base-rate-lab/index.html). Deterministic rounded counts for 10,000 fictional cases. At prevalence 1%, sensitivity 95%, specificity 95%, TP=95, FP=495, FN=5, TN=9405, PPV=16.1%. At prevalence 20%, PPV=82.6%. Undefined predictive values display as undefined rather than zero.

## Run

Open either HTML file locally in a modern browser or serve the docs folder with `python -m http.server 8000 --directory docs`. No external dependencies or data uploads. All calculations are client-side.

## Verification

The calculation functions were executed against 14 named checks, including a 112-combination count-conservation sweep. Browser rendering and live GitHub Pages deployment have not been verified. See [tests](tests.mjs) for reproducible checks using the actual embedded functions.

## Learning tasks

1. Derive weighted pooled rates by hand; explain why standardization does not prove causation.
2. Derive predictive values from the confusion matrix and compare with Bayes' rule.
3. Reimplement both calculation functions independently, add edge-case tests and document your own conclusions.

No patient data, clinical decision support, independent research claims or publications.

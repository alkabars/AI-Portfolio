# AI Bias & Fairness Auditor

Self-contained browser learning application comparing binary classification metrics across two fictional groups. Created with ChatGPT; independent review, reproduction and interpretation by the portfolio owner are pending.

## Run
Open [index.html](../docs/fairness-auditor/index.html) locally or serve the docs directory. No third-party scripts, datasets, API keys or network requests are required for calculation. Export downloads only the synthetic inputs and calculated metrics.

## Default experiment
Both groups have 200 cases and 80% accuracy. Group A has TP=95, FP=35, FN=5, TN=65; Group B has TP=65, FP=5, FN=35, TN=95. Selection rates are 65% and 35%; true-positive rates are 95% and 65%; false-positive rates are 35% and 5%. Demographic parity, equal opportunity and equalized odds gaps are each 30 percentage points. Identical aggregate accuracy masks these disparities.

## Definitions
Absolute gaps compare two group rates. Equalized odds gap is the maximum of TPR and FPR gaps. Selection ratio is min/max, undefined when both are zero or either rate is undefined. Zero denominators produce null, not zero. Different-base-rates preset demonstrates equal error rates with differing selection rates. See [Fairlearn metrics](https://fairlearn.org/v0.15/user_guide/assessment/common_fairness_metrics.html).

## Verification
Run `node fairness-auditor/tests.mjs` from repository root. The embedded calculation code was tested against reference values, empty groups, invalid counts, zero denominators and 81 matrix combinations for symmetry and range. Browser rendering and live hosting have not yet been verified.

## Limitations
Synthetic aggregate counts, no real classifier, no inference or causal claims, no calibration analysis, no uncertainty intervals, no legal fairness verdict. Real audits require context, label scrutiny, sample sizes, and intersectional evaluation.

## Independent learning
Derive each metric manually; reproduce using Python; compare with Fairlearn on generated labels; explain which metrics reflect different harms; document your own findings separately.

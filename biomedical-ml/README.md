# Robustness of breast cytology classifiers under missing measurements

**Question:** How does randomly masking measurements of cell nuclei affect discrimination between benign and malignant samples in a public benchmark?

The analysis uses the Wisconsin Diagnostic Breast Cancer dataset (569 samples, 30 features; 212 malignant and 357 benign). It compares a majority baseline, logistic regression and random forest using five-fold stratified out-of-fold evaluation. Imputation and scaling are fitted only on training folds. For the missing-data experiment, 10%, 30% and 50% of feature values are independently masked in held-out data, using five seeded masks shared across models.

## Observed results

| Missing feature values | Logistic regression AUROC | Random forest AUROC |
|---|---:|---:|
| 0% | 0.9947 | 0.9871 |
| 10% | 0.9930 | 0.9869 |
| 30% | 0.9883 | 0.9832 |
| 50% | 0.9777 | 0.9729 |

Missing-data values are means over five masks. At the default 0.5 threshold with complete measurements, logistic regression identified 200/212 malignant samples and correctly classified 354/357 benign samples. Random forest identified 198/212 malignant samples and correctly classified 345/357 benign samples. This is pooled out-of-fold evaluation, not independent external validation. The majority baseline has balanced accuracy 0.5; its pooled AUROC can deviate slightly from 0.5 because fold-specific class priors differ.

## Reproduce

Use Python 3.11 or 3.12.

```bash
python -m pip install -r requirements.txt
python analyze.py
```

Results are written to `results.json`. The dataset is bundled with scikit-learn, so the experiment does not require a data API.

## Limitations

This is a small, familiar historical benchmark, not novel medical research. Missingness is artificial and random; actual missingness may be systematic or related to disease or workflow. Five masks do not establish confidence intervals for generalisation. Models are not externally validated, and feature-level measurements are not raw images. No clinical use, individual prediction or safety claim is intended. No performance-based model or threshold tuning was undertaken.

## Dataset attribution

Wolberg, W., Mangasarian, O., Street, N., & Street, W. (1993). Breast Cancer Wisconsin (Diagnostic) [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5DW2B (CC BY 4.0).

## Contribution and learning status

Initial experimental design, code, execution and documentation were generated with ChatGPT assistance in December 2026 as a learning scaffold. The numerical results were obtained by executing the analysis. Independent review, reproduction and interpretation by the portfolio owner remain outstanding. This is not represented as independently conducted research, a publication, or completed university coursework.

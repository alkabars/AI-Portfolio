# Probability Calibration Lab

AI-assisted educational prototype. 1,000 fixed synthetic outcomes, ten blocks of 100 with exactly 5,15,...,95 events. Three probability scenarios preserve binary decisions at 0.5. Brier = mean squared probability error; equal-width binned ECE = weighted absolute difference between bin mean probability and observed rate. Empty bins omitted; p=1 goes in the final bin. ECE is bin-dependent; Brier also reflects discrimination and uncertainty.

[Application](../docs/calibration-lab/index.html). Run `node calibration-lab/tests.mjs`. 19 core assertions passed in the development JavaScript environment; standalone invocation and browser interaction unverified. Independent review pending. No trained models or clinical data.

Extend with calibration fitted on separate data and evaluated on a held-out test set. [Reference](https://scikit-learn.org/stable/modules/calibration.html).

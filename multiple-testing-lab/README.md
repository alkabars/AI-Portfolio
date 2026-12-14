# Multiple Testing Lab

AI-assisted educational prototype; independent reproduction pending. Input p-values are illustrative. Raw comparisons use p <= alpha. Bonferroni adjusted p = min(1, m*p), controlling family-wise error under arbitrary dependence when individual tests are valid. Benjamini–Hochberg adjusted p-values use the reverse cumulative minimum of m*p_(i)/i, capped at 1, mapped back to original order. BH controls FDR under independence and certain positive dependence assumptions; it does not guarantee a particular realized fraction of false discoveries. Neither correction fixes biased design or invalid p-values.

[Application](../docs/multiple-testing-lab/index.html). Run `node multiple-testing-lab/tests.mjs` from repository root. Seven named core checks passed in the development JavaScript environment; standalone invocation and browser interaction not verified. No biological data or research findings.

Learning extension: simulate null and alternative hypotheses, compare empirical FDR and power under different dependence structures. Reference: [Benjamini & Hochberg (1995)](https://doi.org/10.1111/j.2517-6161.1995.tb02031.x).

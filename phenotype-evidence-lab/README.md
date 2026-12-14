# Phenotype Evidence Lab
AI-assisted educational prototype; independent review pending.

Five fictional candidates and eight fictional features. Rank candidates using Jaccard similarity, breaking ties alphabetically for display only. Complete case P1–P4 ranks A first; incomplete case P1–P2 ranks E first. This illustrates sensitivity to missing documentation and candidate annotation length, not performance of an actual diagnostic algorithm. No real disease or gene mapping, HPO terms, patient data or clinical predictions. Unknown is not confirmed absent; the toy method does not model that distinction probabilistically.

Run demo via local HTTP server serving docs/. Run `node phenotype-evidence-lab/test.mjs` from repository root. Six assertions executed on the same calculation function before commit; browser deployment not verified.

Learning task: compare Jaccard and weighted similarity, handle missingness explicitly, then examine HPO-based methods with suitable benchmarks and independent validation.

Reference: https://doi.org/10.1002/humu.24380

# Transcriptomic response to dexamethasone: donor-matched exploratory analysis

## Research question
Which genes exhibit consistent changes in RNA abundance across four paired human airway smooth-muscle cell lines after dexamethasone exposure, and how much does sequencing-depth normalization affect their apparent direction?

## Data provenance
GEO GSE52778, Himes et al. (2014), DOI: [10.1371/journal.pone.0099625](https://doi.org/10.1371/journal.pone.0099625). This analysis uses the eight untreated/dexamethasone libraries from the public [BioConnector workshop export](https://github.com/bioconnector/workshops/tree/master/data), with 64,102 gene-count rows (including legacy identifiers). This differs in row count from newer Bioconductor airway package releases. The original study used four male donors and 1 micromolar dexamethasone for 18 hours. No new biological samples were collected.

## Method
1. Validate sample identifiers, donor pairing, integer counts and unique gene IDs.
2. Compute library sizes and median-ratio size factors using genes with positive counts in all eight samples.
3. Retain genes with at least 10 counts in at least four samples.
4. Calculate the mean of four donor-specific log2(normalized count + 1) treatment-minus-control differences.
5. Compare with raw-count direction; calculate leave-one-donor-out estimates.
6. Flag descriptive candidates if absolute mean change >= 1, all four donors agree in direction and every leave-one-out mean remains in the same direction with magnitude >= 0.5.
7. Compute two-sided exact sign-flip p-values over all 16 sign configurations, assuming exchangeability of signs under the null.

## Executed results
| Measure | Value |
|---|---:|
| Input count rows | 64,102 |
| Libraries | 8 |
| Matched donors | 4 |
| Positive counts in all libraries | 18,870 |
| Genes passing count filter | 16,139 |
| Direction changed after normalization (includes ties) | 3,436 |
| Descriptive stable candidates | 1,011 |
| Increasing / decreasing | 509 / 502 |
| Minimum exact sign-flip p-value | 0.125 |

Selected candidates: ZBTB16 (ENSG00000109906; +7.134359), ALOX15B (ENSG00000179593; +6.977838), FKBP5 (ENSG00000096060; +4.035712). Effects are mean differences in log2(normalized count + 1), not DESeq2 coefficient estimates. These genes also appear in published airway glucocorticoid-response research ([2019 study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6604213/)); this comparison is contextual rather than independent validation. Computed library sizes and normalization factors also match the published [RNA-seq teaching example](https://genomicsclass.github.io/book/pages/rnaseq_gene_level.html) to displayed precision.

## Reproduce
Requires Node.js 20+; no third-party JavaScript packages.
```sh
curl -fL https://raw.githubusercontent.com/bioconnector/workshops/master/data/airway_rawcounts.csv -o airway_rawcounts.csv
curl -fL https://raw.githubusercontent.com/bioconnector/workshops/master/data/airway_metadata.csv -o airway_metadata.csv
node analyze.mjs airway_rawcounts.csv airway_metadata.csv
```
Input Git blob hashes are checked before execution. The script writes results.json and gene_effects.csv. The committed top-candidates.csv contains the 12 highest absolute-effect stable candidates. The full input files are linked rather than redistributed. The numerical analysis was executed in a JavaScript runtime against the complete GitHub-sourced files; a separate command-line run is not yet verified.

## Limitations
This is exploratory, not formal differential-expression discovery. With four pairs, the smallest attainable two-sided exact sign-flip p-value is 0.125, so none of the genes can reach p < 0.05 under this test. Candidate thresholds are descriptive, not validated statistical significance thresholds. No multiple-testing-adjusted discoveries are claimed. Median-ratio normalization assumes that most genes do not exhibit systematic shifts; pseudocounts influence low-abundance effects. A standard count-model analysis (DESeq2 or edgeR), independent data, and more donors would be appropriate extensions. Cultured airway cells and four male donors do not support generalization to patient outcomes, other tissues or sex-specific responses.

## Contribution
AI-assisted educational scaffold: ChatGPT designed, implemented, executed and documented this exploratory analysis in December 2026. Independent reproduction, interpretation and review by the portfolio owner remain outstanding. Not independent original research or a publication.

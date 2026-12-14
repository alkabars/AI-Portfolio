# Research Evidence Explorer

AI-assisted educational information-retrieval application with 24 actual PubMed citation records, retrieved 14 December 2026. Independent implementation, review and interpretation by portfolio owner pending.

## Data provenance

- **ADHD & women's health**: 8 returned of 188 reported matches, relevance ranked. Query: `(ADHD[Title] AND (women[Title] OR females[Title] OR menstrual[Title] OR sex differences[Title]))`.
- **Clinical AI reliability**: 8 returned of 19 reported matches, relevance ranked. Query: `(machine learning[Title] AND (missing data[Title] OR fairness[Title]) AND (clinical[Title] OR health[Title]))`.
- **Rare-disease genomics**: 8 returned of 30 reported matches, relevance ranked. Query: `(rare disease[Title] AND (phenotype[Title] OR genomic diagnosis[Title]))`.

The embedded JSON catalog stores titles, PMID, DOI, first author, journal, date, publication types and available indexing terms. No abstracts or article bodies are reproduced. This is a convenience sample, not a systematic search, a complete index, or a verified set of all peer-reviewed studies. Categories reflect indexed publication types, not independently assessed designs or evidence quality.

## Features

Open [the application](../docs/research-evidence-explorer/index.html) in a browser. Search local metadata using AND token matching, filter by topic and category, sort by year/title, select up to three records for comparison, export selected metadata as JSON, and open original PubMed pages. Related records use normalized exact MeSH/keyword overlap excluding a small set of generic terms; this is not a citation graph or semantic similarity model. External PubMed search links do not apply local filters. No live API, account or dependency required.

## Tests

Run `node research-evidence-explorer/tests.mjs` from repository root. Executed assertions against the actual embedded catalog and core functions: 24 records; 576 ordered pairs; all metadata, search, sorting, comparison and relatedness assertions passed. Browser rendering, download interaction and hosted deployment not verified.

## Learning tasks

1. Reproduce queries, explain selection bias and inspect omitted results.
2. Compare original papers using a study-specific risk-of-bias framework; do not rank evidence by publication type alone.
3. Implement TF-IDF or embedding-based retrieval and compare with token matching using a manually judged test set.

No clinical recommendations, claims of novel discoveries, or independent research authorship.

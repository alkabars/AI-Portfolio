# HBB single-nucleotide variant consequence analysis

Educational computational genomics project: enumerate all possible single-base substitutions in the reference coding sequence of human beta-globin, translate altered codons and compare a small, selected set of known ClinVar protein annotations.

## Results (executed locally with Biopython 1.86)

- 444 coding bases, including terminal stop; 147 translated amino acids.
- 1,332 possible single-nucleotide substitutions: 957 missense, 323 synonymous, 34 stop gained, 9 start lost, 7 stop lost and 2 stop retained.
- 12/12 selected ClinVar missense protein changes reproduced.
- BLOSUM62 scores demonstrate why substitution similarity is not a disease classification: HbS (E7V) scores -2, HbC (E7K) scores +1, while several uncertain or conflicting variants share those scores.

## Reproduce

```sh
python -m pip install -r requirements.txt
python analyze.py
```

The script generates variants.csv and results.json, verifies reference translation and asserts concordance with all 12 selected annotations. No network connection or personal genetic data is required after dependency installation.

## Sources

- NCBI RefSeq NM_000518.5: https://www.ncbi.nlm.nih.gov/nuccore/NM_000518.5
- Coding sequence and protein translation transcribed from GenScript's public RefSeq display: https://www.genscript.com/gene/homo-sapiens/3043/hbb.html (CDS 51..494).
- ClinVar variant records: https://www.ncbi.nlm.nih.gov/clinvar/variation/ (individual IDs and classifications stored in analyze.py and results.json). Selected from indexed record snapshots retrieved December 2026; classifications may change.
- Biopython translation and BLOSUM62 substitution matrix: https://biopython.org/

## Limitations and attribution

The enumerated substitutions are hypothetical, not observed mutation frequencies. The 12 selected examples are not representative, and their agreement tests annotation mechanics rather than pathogenicity prediction. No patient-level data, variant classifier, clinical recommendations, or wet-lab experiments. Intronic variants, indels, splice effects, alternative transcripts and protein structural effects are outside scope. BLOSUM62 is a sequence substitution score, not a clinical risk score. Start-lost labels describe loss of the reference ATG and do not establish whether another initiation site can function.

AI-assisted educational scaffold: the design, code, local execution and documentation were produced with ChatGPT assistance in December 2026. Independent reproduction, interpretation and review by the portfolio owner remain outstanding. Not claimed as original research or a peer-reviewed publication.

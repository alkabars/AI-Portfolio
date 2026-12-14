# DNA Sequence Alignment Lab

AI-assisted educational prototype; independent reproduction pending. Implements global Needleman–Wunsch dynamic programming with fixed linear gap penalty, match +2, mismatch -1 and gap -2. Time and space O(n*m); sequences limited to 120 bases each. One optimal traceback, diagonal preferred over up then left. Identity is exact matches divided by total alignment columns including gaps. Inputs are fictional by default; scores are not evidence of homology or variant pathogenicity. No local alignment, affine gaps, reverse complement search or statistical significance.

[Application](../docs/sequence-alignment-lab/index.html). Run `node sequence-alignment-lab/tests.mjs` from repository root. Eight named core checks passed in development JavaScript environment; standalone invocation and browser interaction not verified.

Learning extension: implement affine gap penalties and compare independently against Biopython. Reference: [Needleman & Wunsch (1970)](https://doi.org/10.1016/0022-2836(70)90057-4).

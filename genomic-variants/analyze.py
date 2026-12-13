"""Enumerate single-base coding substitutions in human HBB, and check known ClinVar examples."""
import csv
import json
from collections import Counter
from pathlib import Path
from Bio.Seq import Seq
from Bio.Align import substitution_matrices
from Bio import __version__ as bio_version

# RefSeq NM_000518.5 CDS (positions 51..494), transcribed from GenScript's RefSeq display.
CDS = ''.join('''ATGGTGCATC TGACTCCTGA GGAGAAGTCT GCCGTTACTG CCCTGTGGGG CAAGGTGAAC
GTGGATGAAG TTGGTGGTGA GGCCCTGGGC AGGCTGCTGG TGGTCTACCC TTGGACCCAG
AGGTTCTTTG AGTCCTTTGG GGATCTGTCC ACTCCTGATG CTGTTATGGG CAACCCTAAG
GTGAAGGCTC ATGGCAAGAA AGTGCTCGGT GCCTTTAGTG ATGGCCTGGC TCACCTGGAC
AACCTCAAGG GCACCTTTGC CACACTGAGT GAGCTGCACT GTGACAAGCT GCACGTGGAT
CCTGAGAACT TCAGGCTCCT GGGCAACGTG CTGGTCTGTG TGCTGGCCCA TCACTTTGGC
AAAGAATTCA CCCCACCAGT GCAGGCTGCC TATCAGAAAG TGGTGGCTGG TGTGGCTAAT
GCCCTGGCCC ACAAGTATCA C TAA'''.split())
PROTEIN = 'MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH'
# Selected records, not a representative sample; one-letter protein notation includes initiator Met.
KNOWN = [('15333','c.20A>T','E7V','Pathogenic'),('15126','c.19G>A','E7K','Pathogenic/Likely pathogenic'),('15201','c.380T>A','V127E','Conflicting classifications of pathogenicity'),('15368','c.93G>T','R31S','Uncertain significance'),('4069116','c.396G>T','Q132H','Uncertain significance'),('15261','c.8A>C','H3P','Uncertain significance'),('15566','c.100G>A','V34M','Uncertain significance'),('495980','c.151A>T','T51S','Uncertain significance'),('15267','c.134C>G','S45C','Uncertain significance'),('15353','c.22G>A','E8K','Uncertain significance'),('15323','c.5T>C','V2A','Conflicting classifications of pathogenicity'),('15278','c.286A>G','K96E','Conflicting classifications of pathogenicity')]

def run():
    assert len(CDS)==444 and str(Seq(CDS).translate(cds=True))==PROTEIN
    matrix=substitution_matrices.load('BLOSUM62')
    rows=[]
    for i,ref in enumerate(CDS):
        start=(i//3)*3
        codon=CDS[start:start+3]
        aa=str(Seq(codon).translate())
        for alt in 'ACGT':
            if alt==ref: continue
            j=i%3
            mutated=codon[:j]+alt+codon[j+1:]
            new=str(Seq(mutated).translate())
            if start==0 and mutated!='ATG': kind='start_lost'
            elif aa==new: kind='stop_retained' if aa=='*' else 'synonymous'
            elif new=='*': kind='stop_gained'
            elif aa=='*': kind='stop_lost'
            else: kind='missense'
            rows.append(dict(coding_change=f'c.{i+1}{ref}>{alt}',codon=codon,alternate_codon=mutated,protein_change=f'{aa}{i//3+1}{new}',consequence=kind,blosum62=int(matrix[aa,new]) if kind=='missense' else None))
    lookup={r['coding_change']:r for r in rows}
    assert len(lookup)==len(rows)==1332
    validated=[]
    for vid,hgvs,protein,label in KNOWN:
        r=lookup[hgvs]
        assert r['protein_change']==protein and r['consequence']=='missense', (vid,r)
        validated.append(dict(clinvar_id=vid,source=f'https://www.ncbi.nlm.nih.gov/clinvar/variation/{vid}/',classification=label,**r))
    counts=Counter(r['consequence'] for r in rows)
    assert sum(counts.values())==1332
    return rows,validated,dict(reference='NM_000518.5',protein='NP_000509.1',coding_bases=len(CDS),protein_residues=len(PROTEIN),total_substitutions=len(rows),consequences=dict(sorted(counts.items())),clinvar_checks_passed=len(validated),biopython=bio_version,examples=validated)

if __name__=='__main__':
    rows,validated,summary=run()
    root=Path(__file__).parent
    with (root/'variants.csv').open('w',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=rows[0].keys()); writer.writeheader(); writer.writerows(rows)
    (root/'results.json').write_text(json.dumps(summary,indent=2)+'\n')
    print(json.dumps({k:v for k,v in summary.items() if k!='examples'},indent=2))
    for r in validated: print(r['coding_change'],r['protein_change'],r['blosum62'],r['classification'])

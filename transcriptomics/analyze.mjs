// Reproducible paired RNA-seq exploratory analysis, Node.js 20+.
// Usage: node analyze.mjs airway_rawcounts.csv airway_metadata.csv
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function analyze(countText, metadataText) {
  const parse = t => t.trim().split(/\r?\n/).map(line=>line.split(",").map(x=>x.replace(/^"|"$/g,"")));
  const [header,...raw]=parse(countText);
  const [mh,...metadata]=parse(metadataText);
  if(header[0]!=="ensgene"||mh.join(",")!=="id,dex,celltype,geo_id") throw Error("Unexpected source schema");
  const samples=header.slice(1), records=new Map(metadata.map(r=>[r[0],r]));
  if(samples.length!==8||records.size!==8||samples.some(s=>!records.has(s))) throw Error("Sample mismatch");
  const donors=[...new Set(metadata.map(r=>r[2]))];
  if(donors.length!==4) throw Error("Unexpected donor count");
  const pairs=donors.map(d=>{
    const rows=metadata.filter(r=>r[2]===d);
    const u=rows.filter(r=>r[1]==="control"), t=rows.filter(r=>r[1]==="treated");
    if(rows.length!==2||u.length!==1||t.length!==1) throw Error("Invalid donor pairing");
    return [samples.indexOf(u[0][0]),samples.indexOf(t[0][0])];
  });
  const genes=raw.map(r=>{
    const v=r.slice(1).map(Number);
    if(v.length!==8||v.some(x=>!Number.isSafeInteger(x)||x<0)||!r[0]) throw Error("Invalid count row");
    return {id:r[0],v};
  });
  if(new Set(genes.map(g=>g.id)).size!==genes.length) throw Error("Duplicate gene IDs");
  const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
  const median=a=>{a.sort((x,y)=>x-y);const i=Math.floor(a.length/2);return a.length%2?a[i]:(a[i-1]+a[i])/2;};
  const round=x=>Number(x.toFixed(6));
  const library=samples.map((_,i)=>genes.reduce((s,g)=>s+g.v[i],0));
  // Median ratio normalization, estimated across all positive-count genes, not selected targets.
  const positive=genes.filter(g=>g.v.every(x=>x>0));
  const logs=positive.map(g=>g.v.map(Math.log));
  const centers=logs.map(mean);
  const factors=samples.map((_,i)=>Math.exp(median(logs.map((v,j)=>v[i]-centers[j]))));
  const filtered=genes.filter(g=>g.v.filter(x=>x>=10).length>=4);
  const rows=filtered.map(g=>{
    const norm=g.v.map((x,i)=>x/factors[i]);
    const diffs=pairs.map(([u,t])=>Math.log2(norm[t]+1)-Math.log2(norm[u]+1));
    const effect=mean(diffs);
    const rawEffect=mean(pairs.map(([u,t])=>Math.log2(g.v[t]+1)-Math.log2(g.v[u]+1)));
    const same=diffs.filter(x=>Math.sign(x)===Math.sign(effect)&&x!==0).length;
    const loo=diffs.map((_,i)=>mean(diffs.filter((_,j)=>j!==i)));
    // Two-sided exact paired sign-flip test of the mean; with 4 pairs, min p=2/16.
    let extreme=0;
    for(let mask=0;mask<16;mask++){
      const m=mean(diffs.map((x,i)=>((mask>>i)&1)?x:-x));
      if(Math.abs(m)>=Math.abs(effect)-1e-12) extreme++;
    }
    return {gene:g.id,mean_paired_log2_change:round(effect),raw_mean_paired_log2_change:round(rawEffect),donor_log2_changes:diffs.map(round),same_direction_pairs:same,min_abs_leave_one_out:round(Math.min(...loo.map(Math.abs))),signflip_p:extreme/16,stable_candidate:Math.abs(effect)>=1&&same===4&&loo.every(x=>Math.sign(x)===Math.sign(effect)&&Math.abs(x)>=.5)};
  });
  rows.sort((a,b)=>Math.abs(b.mean_paired_log2_change)-Math.abs(a.mean_paired_log2_change)||a.gene.localeCompare(b.gene));
  const stable=rows.filter(r=>r.stable_candidate);
  const summary={input_rows:genes.length,samples:samples.length,donor_pairs:donors.length,positive_in_all_samples:positive.length,filtered_genes:filtered.length,library_sizes:Object.fromEntries(samples.map((s,i)=>[s,library[i]])),size_factors:Object.fromEntries(samples.map((s,i)=>[s,round(factors[i])])),normalization_direction_changes:rows.filter(r=>Math.sign(r.mean_paired_log2_change)!==Math.sign(r.raw_mean_paired_log2_change)).length,stable_descriptive_candidates:stable.length,stable_up:stable.filter(r=>r.mean_paired_log2_change>0).length,stable_down:stable.filter(r=>r.mean_paired_log2_change<0).length,minimum_signflip_p:Math.min(...rows.map(r=>r.signflip_p)),top_candidates:stable.slice(0,12)};
  return {summary,rows};
}
const [counts,metadata]=process.argv.slice(2);
if(!counts||!metadata) throw Error('Supply count and metadata CSV paths');
const c=readFileSync(counts,'utf8'),m=readFileSync(metadata,'utf8');
const blobHash=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');
if(blobHash(c)!=='086e0a4afc78ad218932f13d47b23debfdc99ce6'||blobHash(m)!=='8b2453c8b047d2011efa3b0660252834467e476c') throw Error('Data version mismatch; verify source before analysis');
const {summary,rows}=analyze(c,m);
writeFileSync('results.json',JSON.stringify(summary,null,2)+'\n');
writeFileSync('gene_effects.csv','gene,mean_paired_log2_change,raw_mean_paired_log2_change,donor1,donor2,donor3,donor4,same_direction_pairs,min_abs_leave_one_out,signflip_p,stable_candidate\n'+rows.map(r=>[r.gene,r.mean_paired_log2_change,r.raw_mean_paired_log2_change,...r.donor_log2_changes,r.same_direction_pairs,r.min_abs_leave_one_out,r.signflip_p,r.stable_candidate].join(',')).join('\n')+'\n');
console.log(JSON.stringify(summary,null,2));

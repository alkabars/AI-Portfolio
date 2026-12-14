import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../docs/sequence-alignment-lab/index.html',import.meta.url),'utf8');
const script=html.split('<script>')[1].split('function run()')[0];
const align=new Function(script+';return align;')();
const cases=[["identity",()=>align("ACGT","ACGT").score===8],
["mismatch",()=>align("A","G").score===-1],
["gap",()=>align("AC","A").score===0],
["symmetry",()=>align("ACGT","AGT").score===align("AGT","ACGT").score],
["traceback",()=>{let r=align("ACTG","AG");return r.a.replace(/-/g,"")==="ACTG"&&r.b.replace(/-/g,"")==="AG"&&r.a.length===r.b.length}],
["score consistency",()=>{let r=align("ACGTT","AGCT");return [...r.a].reduce((s,c,i)=>s+(c==="-"||r.b[i]==="-"?-2:c===r.b[i]?2:-1),0)===r.score}],
["invalid alphabet",()=>{try{align("AX","A");return false}catch{return true}}],
["identity fraction",()=>align("AC","A").identity===.5]];
for(const [name,test] of cases){assert.ok(test(),name);console.log('PASS',name)}

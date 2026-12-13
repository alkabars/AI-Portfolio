import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../docs/fairness-auditor/index.html',import.meta.url),'utf8');
const code=html.split('<script>')[1].split('const presets=')[0];
const audit=new Function(code+';return audit')();
const c=(tp,fp,fn,tn)=>({tp,fp,fn,tn});
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-12);
const a=c(95,35,5,65),b=c(65,5,35,95),r=audit(a,b);
close(r.overall,.8);close(r.A.accuracy,.8);close(r.B.accuracy,.8);close(r.dp,.3);close(r.eo,.3);close(r.fp,.3);close(r.odds,.3);close(r.ratio,35/65);
const base=audit(c(80,20,20,80),c(40,30,10,120));close(base.odds,0);close(base.dp,.15);
const equal=audit(a,a);close(equal.odds,0);close(equal.dp,0);close(equal.ratio,1);
const zero=audit(c(0,0,0,0),c(0,0,0,0));assert.equal(zero.overall,null);assert.equal(zero.dp,null);assert.equal(zero.odds,null);assert.equal(zero.ratio,null);
assert.equal(audit(c(0,0,0,100),a).eo,null);assert.equal(audit(c(100,0,0,0),a).fp,null);assert.equal(audit(c(0,0,5,5),c(0,0,5,5)).ratio,null);
for(const invalid of [-1,.5,NaN,Infinity,1000001])assert.throws(()=>audit(c(invalid,0,0,0),b));
let cases=0;for(const tp of [0,1,10])for(const fp of [0,1,10])for(const fn of [0,1,10])for(const tn of [0,1,10]){const x=c(tp,fp,fn,tn);const y=audit(x,b),z=audit(b,x);for(const k of ['dp','eo','fp','odds','ratio','overall']){assert.equal(y[k],z[k]);if(y[k]!==null)assert.ok(y[k]>=0&&y[k]<=1)}cases++}
console.log('All metric, edge-case and symmetry assertions passed; '+cases+' matrix combinations.');
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const readCore=(path,name)=>{const html=readFileSync(new URL(path,import.meta.url),'utf8');const script=html.split('<script>')[1].split('</script>')[0];const code=script.split('\nconst ids=')[0];return new Function(code+';return '+name)();};
const confound=readCore('../docs/evidence-lab/index.html','confound'),baseRate=readCore('../docs/base-rate-lab/index.html','baseRate');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-12);
const c=confound(100,900,90,80,60,50);assert.equal(c.reversal,true);close(c.A.pooled,.63);close(c.B.pooled,.77);close(c.A.standard,.75);close(c.B.standard,.65);const bal=confound(500,500,90,80,60,50);assert.equal(bal.reversal,false);close(bal.pooled,.1);assert.equal(confound(100,900,80,80,50,50).reversal,false);assert.equal(confound(900,100,80,90,50,60).reversal,true);
const b=baseRate(1,95,95);assert.deepEqual([b.tp,b.fp,b.fn,b.tn],[95,495,5,9405]);close(b.ppv,95/590);close(baseRate(20,95,95).ppv,1900/2300);assert.equal(baseRate(0,100,100).ppv,null);assert.equal(baseRate(100,100,0).npv,null);assert.equal(baseRate(10,100,100).accuracy,1);
for(const p of [0,.1,1,20,50,99.9,100])for(const s of [0,50,95,100])for(const t of [0,50,95,100]){const x=baseRate(p,s,t);assert.equal(x.tp+x.tn+x.fp+x.fn,10000);assert.ok([x.tp,x.tn,x.fp,x.fn].every(k=>k>=0));}
console.log('All calculation tests passed (including 112 count-conservation cases).');

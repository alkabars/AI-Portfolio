import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../docs/multiple-testing-lab/index.html',import.meta.url),'utf8');
const script=html.split('<script>')[1].split('function run()')[0];
const adjust=new Function(script+';return adjust;')();
const cases=[["single",()=>adjust([.03],.05)[0].bh===.03],
["known BH",()=>adjust([.01,.04,.03,.002],.05).map(x=>x.bh.toFixed(3)).join(",")==="0.020,0.040,0.040,0.008"],
["ties",()=>adjust([.02,.02],.05).every(x=>x.bh===.02)],
["boundaries",()=>adjust([0,1],.05).map(x=>x.bh).join(",")==="0,1"],
["Bonferroni",()=>adjust([.04,.8],.05).map(x=>x.bonferroni).join(",")==="0.08,1"],
["invalid",()=>{try{adjust([1.1],.05);return false}catch{return true}}],
["order",()=>adjust([.9,.01],.05)[0].p===.9]];
for(const [name,test] of cases){assert.ok(test(),name);console.log('PASS',name)}

import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../docs/calibration-lab/index.html',import.meta.url),'utf8');
const {sample,evaluate}=new Function(html.split('<script>')[1].split('\n// UI')[0]+';return {sample,evaluate}')();
function calTests(check){for(const k of [2,5,10,20]){const a=evaluate(sample("calibrated"),k),b=evaluate(sample("over"),k),c=evaluate(sample("under"),k);check(a.ece<1e-10);check(a.brier<b.brier&&a.brier<c.brier);check(a.accuracy===b.accuracy&&a.accuracy===c.accuracy);check(a.bins.reduce((s,x)=>s+x.n,0)===1000)}check(evaluate([{p:1,y:1},{p:0,y:0}],10).brier===0);check(evaluate([{p:1,y:0}],10).brier===1);check(sample("calibrated").filter(x=>x.y===1).length===500)}
let n=0;calTests(v=>{assert.ok(v);n++});console.log(n+' assertions passed');

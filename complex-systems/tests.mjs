import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../docs/complex-systems/index.html',import.meta.url),'utf8');
const {graph,cascade}=new Function(html.split('<script>')[1].split('\n// UI')[0]+';return {graph,cascade}')();
function networkTests(check){for(const kind of ["ring","hub","modular"]){const a=graph(kind);check(a.every((ns,i)=>ns.every(j=>j!==i&&a[j].includes(i))&&new Set(ns).size===ns.length));for(const t of [.2,.4,.6,1]){const h=cascade(a,[0],t);check(h.length<=31&&h.every((s,i)=>!i||h[i-1].every(x=>s.includes(x))));check(JSON.stringify(h)===JSON.stringify(cascade(a,[0],t)))}}check(cascade(graph("ring"),[0],.5).at(-1).length===30);check(cascade(graph("ring"),[0],.51).at(-1).length===1);check(cascade(graph("hub"),[0],1).at(-1).length===30);check(cascade([[],[]],[0],.1).at(-1).length===1)}
let n=0;networkTests(v=>{assert.ok(v);n++});console.log(n+' assertions passed');

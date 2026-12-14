export function rankPhenotypes(observed){
 const candidates=[{id:"A",features:["P1","P2","P3","P4"]},{id:"B",features:["P1","P2","P5"]},{id:"C",features:["P1","P6","P7"]},{id:"D",features:["P2","P3","P8"]},{id:"E",features:["P1","P2"]}];
 if(!Array.isArray(observed)||observed.some(x=>!/^P[1-8]$/.test(x)))throw Error("Unknown fictional feature");
 const unique=[...new Set(observed)];
 return candidates.map(c=>{const overlap=unique.filter(x=>c.features.includes(x)).length;return {id:c.id,features:c.features,overlap,score:overlap/(new Set([...unique,...c.features]).size)};}).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
}

// AI-assisted educational simulation. No clinical data.
export function simulate(groups=100,repeats=5,seed=42){
 if(!Number.isInteger(groups)||groups<10||groups>500||!Number.isInteger(repeats)||repeats<2||repeats>20||!Number.isInteger(seed))throw Error("Invalid parameters");
 let s=seed>>>0;const rand=()=>((s=(Math.imul(1664525,s)+1013904223)>>>0)/4294967296);
 const labels=Array.from({length:groups},()=>Number(rand()<.5));
 const rows=labels.flatMap((y,id)=>Array.from({length:repeats},()=>({id,y,u:rand()})));
 const held=new Set(Array.from({length:groups},(_,i)=>i).sort((a,b)=>a-b).filter(()=>rand()<.3));
 function score(split){const train=rows.filter(r=>!split(r)),test=rows.filter(split);if(!train.length||!test.length)return null;
 const known=new Map(train.map(r=>[r.id,r.y]));const majority=Number(train.reduce((a,r)=>a+r.y,0)/train.length>=.5);
 return {train:train.length,test:test.length,overlap:new Set(test.filter(r=>known.has(r.id)).map(r=>r.id)).size,accuracy:test.reduce((a,r)=>a+Number((known.get(r.id)??majority)===r.y),0)/test.length};}
 return {row:score(r=>r.u<.3),group:score(r=>held.has(r.id))};
}

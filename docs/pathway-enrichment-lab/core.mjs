export function enrichment(N,K,n,k){
 if(![N,K,n,k].every(Number.isInteger)||N<1||N>100000||K<0||K>N||n<1||n>N||k<Math.max(0,n+K-N)||k>Math.min(K,n)||K===0)throw Error("Inconsistent counts; require a nonempty gene set and selected list.");
 function lc(a,b){b=Math.min(b,a-b);let s=0;for(let i=1;i<=b;i++)s+=Math.log(a-b+i)-Math.log(i);return s;}
 let lp=lc(K,k)+lc(N-K,n-k)-lc(N,n),p=Math.exp(lp);
 for(let x=k;x<Math.min(K,n);x++){lp+=Math.log(K-x)+Math.log(n-x)-Math.log(x+1)-Math.log(N-K-n+x+1);p+=Math.exp(lp);}
 return {expected:n*K/N,fold:k/(n*K/N),p:Math.min(1,p)};
}

// Histogram gradient boosting for log1p purchases. Bin edges and trees are fit only on earlier targets.
import { WOREDAS,REGIONS } from './geography.js';
import { createGeographyIndex } from './geography-view.js';
const geo=createGeographyIndex(WOREDAS,REGIONS);
export const geographyForGrowth=r=>geo.match(r);
export const featureNames=['Previous season','Recent mean','Orders','Registered area','Season','Rainfall','Cultivated area','Planting week','Product'];
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
export function fitBoost(rows,features){
  if(rows.length<24||new Set(rows.map(r=>r.season)).size<2)return null;
  const x=rows.map(features), y=rows.map(r=>Math.log1p(r.target)), base=mean(y);
  const residual=y.map(v=>v-base), roots=[], rate=.16;
  const cuts=featureNames.map((_,j)=>{
    const a=x.map(v=>v[j]).filter(Number.isFinite).sort((a,b)=>a-b);
    if(!a.length)return [];
    return [...new Set(Array.from({length:32},(_,k)=>a[Math.floor(k*a.length/32)]))];
  });
  function bin(v,col){
    if(v==null)return 0;
    let i=0,end=col.length;
    while(i<end){const m=(i+end)>>1;if(v>=col[m])i=m+1;else end=m}
    return i+1;
  }
  const encode=v=>cuts.map((c,j)=>bin(v[j],c)), bins=x.map(encode);
  function fit(ids,depth){
    let sum=0;
    for(const i of ids)sum+=residual[i];
    const node={value:sum/ids.length};
    if(!depth||ids.length<10)return node;
    let gain=1e-9;
    for(let j=0;j<cuts.length;j++){
      const counts=new Int32Array(34), sums=new Float64Array(34);
      for(const i of ids){const b=bins[i][j];counts[b]++;sums[b]+=residual[i]}
      let n=0,s=0;
      for(let k=0;k<=cuts[j].length;k++){
        n+=counts[k];s+=sums[k];
        const other=ids.length-n;
        if(n<5||other<5)continue;
        const improvement=s*s/n+(sum-s)**2/other-sum*sum/ids.length;
        if(improvement>gain){gain=improvement;node.j=j;node.cut=k}
      }
    }
    if(node.j!=null){
      const l=[],r=[];
      for(const i of ids)(bins[i][node.j]<=node.cut?l:r).push(i);
      node.l=fit(l,depth-1);node.r=fit(r,depth-1);
    }
    return node;
  }
  function walk(node,v,parts){
    while(node.j!=null){
      const next=v[node.j]<=node.cut?node.l:node.r;
      if(parts)parts[node.j]+=rate*(next.value-node.value);
      node=next;
    }
    return node.value;
  }
  const ids=x.map((_,i)=>i);
  for(let t=0;t<48;t++){
    const root=fit(ids,2);
    roots.push(root);
    for(const i of ids)residual[i]-=rate*walk(root,bins[i]);
  }
  return {trainingCount:x.length,predict(row,explain){
    const v=encode(features(row)), parts=explain?featureNames.map(()=>0):null;
    let log=base,intercept=base;
    for(const root of roots){log+=rate*walk(root,v,parts);intercept+=rate*root.value}
    return {log,intercept,parts};
  }};
}

// Estimate growth from matched pairs only. Regularize each local ratio toward its parent.
// Aggregate the final leaf forecasts bottom-up to maintain exact additivity.
export function fitHierarchy(rows,season){
  const groups=new Map(),prior=new Map();
  const keys=r=>{
    const g=geo.match(r);
    return [r.product,JSON.stringify([r.product,r.region]),g.status==='matched'?JSON.stringify([r.product,r.region,g.zoneKey]):null];
  };
  for(const r of rows)if(r.season===season-2)prior.set(r.key,r.target);
  for(const r of rows){
    if(r.season!==season-1||!prior.has(r.key))continue;
    for(const k of keys(r)){
      if(k===null)continue;
      if(!groups.has(k))groups.set(k,{from:0,to:0,n:0});
      const g=groups.get(k);g.from+=prior.get(r.key);g.to+=r.target;g.n++;
    }
  }
  return function(row,last){
    if(last==null)return null;
    let growth=1, paired=0;
    const parts=[last];
    for(const k of keys(row)){
      const g=groups.get(k),old=growth;
      if(g?.from>0){
        paired+=g.n;
        growth=(g.n*g.to/g.from+8*old)/(g.n+8);
      }
      parts.push(last*(growth-old));
    }
    return paired?{value:last*growth,parts}:null;
  };
}
export function explanation(prediction,signals,history){
  if(prediction.value==null)return null;
  const {actualModelId:id,value,attribution:a}=prediction;
  if(a?.log!=null){
    const parts=a.parts.map((value,j)=>[featureNames[j],value]);
    const diff=Math.log1p(value)-a.log;
    if(Math.abs(diff)>1e-8)parts.push(['Safety bound',diff]);
    return {unit:'log(1 + qtl)',base:a.intercept,parts};
  }
  if(id==='hierarchical'){
    const labels=['Previous season','Product trend','Regional adjustment','Zone adjustment'];
    const parts=a.parts.map((v,j)=>[labels[j],v]);
    if(Math.abs(value-a.value)>1e-8)parts.push(['Safety bound',value-a.value]);
    return {unit:'qtl',base:0,parts};
  }
  const used=id==='moving_average'?signals.recent:history.slice(-1);
  return {unit:'qtl',base:0,parts:id==='product_median'?[['Cohort median',value]]:
    used.map(r=>[r.season+' demand × 1/'+used.length,r.target/used.length])};
}

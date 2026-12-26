// Learned contextual labels. Entity linking and numeric values are resolved separately.
import weights from './language-weights.js';
import labels from './place-labels.js';
import {WOREDAS} from './geography.js';

const unpack=([scale,s])=>Float32Array.from(atob(s),c=>(c.charCodeAt(0)<<24>>24)*scale);
const W=unpack(weights.w), V=unpack(weights.v);
const vocab=new Map(weights.vocab.map((v,i)=>[v,i]));
const spelling=new Map(Array.from('ሐኀሃሓኃኻሠሡሢሣሤሥሦዓጸጹጺጻጼጽጾ',(c,i)=>[c,'ሀሀሀሀሀሀሰሱሲሳሴስሶአፀፁፂፃፄፅፆ'[i]]));
function normalize(word){
  return Array.from(word.normalize('NFKC').toLowerCase(),c=>spelling.get(c)||c).join('');
}
export function isAmharic(s){
  return (s.match(/[\u1200-\u135a]/gu)?.length||0)>=(Math.max(1,(s.match(/[a-z]/gi)?.length||0)*.32));
}
function predict(word,left,right){
  const x='^'+word+'$',grams=new Set(),hidden=Float32Array.from(weights.b);
  for(let n=2;n<=4;n++)for(let i=0;i<=x.length-n;i++)grams.add(x.slice(i,i+n));
  const add=(name,value)=>{
    const id=vocab.get(name);
    if(id===undefined)return 0;
    for(let j=0;j<hidden.length;j++)hidden[j]+=W[id*hidden.length+j]*value;
    return 1;
  };
  let hits=0;
  for(const g of grams)hits+=add(g,1/Math.sqrt(grams.size));
  const known=add('='+word,.65);
  if(left)add('<'+left,.29);
  if(right)add('>'+right,.29);
  const logits=Float32Array.from(weights.c);
  for(let j=0;j<hidden.length;j++)if(hidden[j]>0){
    for(let k=0;k<logits.length;k++)logits[k]+=hidden[j]*V[j*logits.length+k];
  }
  const peak=Math.max(...logits),confidence=1/logits.reduce((n,x)=>n+Math.exp(x-peak),0);
  const recognized=known||hits/grams.size>=.40&&confidence>.5;
  return {role:recognized&&confidence>.34?weights.tags[logits.indexOf(peak)]:'?',confidence,known:!!known};
}
const numberForms=[
  'zero ዜሮ','one first አንድ አንደኛ','two ሁለት ሁለቱ','three ሦስት ሶስት ሶስቱ ሦስቱ','four አራት አራቱ','five አምስት አምስቱ',
  'six ስድስት','seven ሰባት','eight ስምንት','nine ዘጠኝ','ten አስር አስሩ','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty ሃያ'
];
const numerals=new Map();
numberForms.forEach((s,i)=>s.split(' ').forEach(w=>numerals.set(normalize(w),i)));
numerals.delete('first');
const variants={
  'Amhara':['አማራው','amhara state','amara'],
  'Oromia':['oromiya','oromia state','ኦሮሚያ','ኦሮሚያው','ኦሮምያ'],
  'Tigray':['tigrai','ትግራይ'],'Somali':['ሶማሊ'],
  'North Wello':['north wollo'],'South Wello':['south wollo','ደቡብ ወሎ','ደቡብ ወሎ ዞን'],
  'Dire Dawa':['ድሬ ዳዋ','diredawa'],'Addis Ababa':['addis','አዲስአበባ'],
  'Benishangul-Gumuz':['benishangul','ቤንሻንጉል ጉሙዝ','ቤኒሻንጉል'],
  'Mekelle':['መቐለ','mekele'],'ETH.003.004.018':['ደሴ','dessie','dese'],
  'ETH.003.014.001':['ባህር ዳር','ባሕር ዳር','bahir dar','bahirdar'],
};
const products={Urea:['urea','ዩሪያ','ዩርያ','ዩሪያው'],NPS:['nps','ኤንፒኤስ','ኤን ፒ ኤስ','ኤንፒኤሱ']};
const crops={Teff:['teff','tef','ጤፍ'],Wheat:['wheat','ስንዴ'],Maize:['maize','corn','በቆሎ'],Barley:['barley','ገብስ'],Sorghum:['sorghum','ማሽላ']};
const split=s=>normalize(s).match(/eth(?:\.\d+){1,3}|et\d{2,8}|\d+(?:\.\d+)?|[\p{L}\p{M}]+|%/gu)||[];
const index=new Map();
const levelNames=['region','zone','district'];
function register(map,kind,id,name,aliases){
  for(const v of aliases){
    if(!v)continue;
    const key=split(v).join(' ');
    if(!key)continue;
    if(!map.has(key))map.set(key,new Map());
    map.get(key).set(kind+':'+id,{kind,id,name,am:labels[id]||name});
  }
}
for(const u of WOREDAS){
  register(index,'region',u.regionName,u.regionName,[u.regionName,u.regionPcode,u.regionSourceId,labels[u.regionName],...variants[u.regionName]||[]]);
  register(index,'zone',u.zonePcode,u.zoneName,[u.zoneName,u.zonePcode,u.zoneSourceId,labels[u.zoneName],u.zoneName.replace(/ \(.+\)$/,''),labels[u.zoneName]?.replace(/ \(.+\)$/,''),...variants[u.zoneName]||[]]);
  const short=u.name.replace(/ (?:town|sub city)$/i,'');
  const local=labels[u.pcode]?.replace(/ (ከተማ|ክፍለ ከተማ)$/,'');
  register(index,'district',u.pcode,u.name,[u.name,u.pcode,u.sourceId,labels[u.pcode],...variants[u.pcode]||[]]);
  for(const alias of [short,local])if(alias&&alias.length>2&&!index.has(split(alias).join(' ')))register(index,'district',u.pcode,u.name,[alias]);
}
for(const [name,list] of Object.entries(products))register(index,'fertilizer',name,name,list);
for(const [name,list] of Object.entries(crops))register(index,'grain',name,name,list);
const activeIndex=new WeakMap();
function extras(rows){
  if(activeIndex.has(rows))return activeIndex.get(rows);
  const out=new Map();
  for(const r of rows){
    if(r.geo.status!=='matched'){
      register(out,'district',r.districtId,r.district,[r.district,r.districtId]);
      register(out,'region',r.region,r.region,[r.region]);
    }
    if(r.inputs.crop&&!crops[r.inputs.crop])register(out,'grain',r.inputs.crop,r.inputs.crop,[r.inputs.crop]);
  }
  activeIndex.set(rows,out);return out;
}
function forms(t){
  const values=[t];
  if(/[\u1200-\u135a]/u.test(t)){
    const a=t.replace(/^(?:እንደ|ስለ|የ|በ|ከ|ለ|ወደ)/u,'');
    const b=t.replace(/(?:ንና|ንስ|ዎች|ስ|ን|ና|ም|ው)$/u,'');
    values.push(a,b,a.replace(/(?:ንና|ንስ|ስ|ን|ና|ም|ው)$/u,''));
  }
  return [...new Set(values)].filter(Boolean);
}
function entity(words,i,local){
  for(let size=Math.min(6,words.length-i);size>0;size--){
    const phrase=words.slice(i,i+size).join(' ');
    for(const k of forms(phrase)){
      let found=local.get(k)||index.get(k);
      if(found){
        const options=[...found.values()].map(x=>({...x,am:labels[x.id]||labels[x.name]||x.name}));
        const region=options.find(x=>x.kind==='region');
        if(region&&(k===split(region.name).join(' ')||k===normalize(region.am)))return {size,options:[region]};
        return {size,options};
      }
    }
  }
}
export function tokens(text,rows){
  const textNumbers=text.replace(/[፩-፺]+/gu,s=>String(Array.from(s).reduce((n,c)=>{
    const v=c.charCodeAt(0)-0x1368;return n+(v<10?v:(v-9)*10);
  },0))).replace(/\bw(\d{1,2})\b/gi,'week $1');
  const proper=new Set((textNumbers.match(/\b[A-Z][a-zA-Z]+\b/g)||[]).map(normalize));
  const words=split(textNumbers.replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/(\d+)(ኛው|ኛ|ኛዋ|st|th|rd|nd)/giu,'$1 ').replace(/([በለከ])(?=\d)/gu,'$1 '));
  const parts=[],local=extras(rows);
  for(let i=0;i<words.length;i++){
    const t=words[i],e=entity(words,i,local);
    if(e){
      parts.push({token:words.slice(i,i+e.size).join(' '),word:levelNames.includes(e.options[0].kind)?'place':'product',entities:e.options,follow:/ስ$/.test(words[i+e.size-1])&&!e.options.some(o=>normalize(o.am).endsWith('ስ'))});
      i+=e.size-1;continue;
    }
    const num=/^\d/.test(t)?+t:numerals.get(t);
    if(num!==undefined){parts.push({token:t,word:'number',number:num});continue}
    parts.push({token:t,word:t});
  }
  return parts.map((p,i)=>{
    if(p.entities||p.number!=null)return {...p,role:p.word};
    let pred=predict(p.word,parts[i-1]?.word,parts[i+1]?.word);
    if(!pred.known)for(const variant of forms(p.word).slice(1)){
      const other=predict(variant,parts[i-1]?.word,parts[i+1]?.word);
      if(other.known&&other.confidence>.7){pred=other;break}
    }
    return {...p,...pred,proper:proper.has(p.token),follow:/ስ$/.test(p.token)&&!vocab.has('='+p.token)&&pred.known};
  });
}
export function localName(e){
  return e.kind==='fertilizer'?products[e.id]?.[1]||e.name:e.kind==='grain'?crops[e.id]?.at(-1)||e.name:e.am;
}
export function displayName(r,dimension,am){
  const v={region:r.region,zone:r.geo.zoneName,district:r.district,product:r.product,crop:r.inputs.crop}[dimension];
  const translated=dimension==='district'?labels[r.geo.pcode]:dimension==='product'?products[v]?.[1]:dimension==='crop'?crops[v]?.at(-1):labels[v];
  return am?(translated||v||'ያልተገለጸ'):(v||'Unspecified');
}


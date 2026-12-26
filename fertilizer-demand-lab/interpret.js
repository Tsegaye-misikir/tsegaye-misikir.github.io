import {tokens,isAmharic} from './language.js';
const unique=a=>[...new Set(a)];
const dims=['region','zone','district','product','crop'];
const measures=['gap','excess','stock','demand','coverage','risk','backlog','receipts','orders','rain','area','plant','review','accuracy','uncertainty','allocation'];
const indicators=['risk','coverage','gap','excess','backlog','receipts','accuracy','review','uncertainty','allocation'];
export const identity=(r,k)=>({region:r.region,zone:r.geo.zonePcode||r.geo.zoneKey,district:r.geo.pcode||r.districtId,product:r.product,crop:r.inputs.crop})[k];
const kind=e=>({fertilizer:'product',grain:'crop'})[e.kind]||e.kind;
export const inScope=(r,filters)=>Object.entries(filters).every(([d,items])=>items.some(e=>identity(r,d)===e.id));
const errors={
  unsupported:['That request goes beyond the planning records. I can calculate demand, stock, timing, forecast errors and allocation scenarios.','ይህን ጥያቄ ለመመለስ በእቅዱ ውስጥ በቂ መረጃ የለም። ፍላጎትን፣ ክምችትን፣ የአቅርቦት ጊዜን፣ የትንበያ ስህተትንና ድልድልን ማስላት እችላለሁ።'],
  scope:['I could not find that selection in the filtered data. Check the filters, place name or administrative code.','በተመረጠው መረጃ ውስጥ የጠየቁትን አላገኘሁም። ማጣሪያዎቹን፣ የቦታውን ስም ወይም ኮዱን ያረጋግጡ።'],
  ambiguous:['More than one place matches. Include the parent region, select a filter or enter the exact P-code.','በዚህ ስም ከአንድ በላይ ቦታ አለ። ክልሉን ይጨምሩ፣ ማጣሪያ ይምረጡ ወይም የቦታውን ኮድ ያስገቡ።'],
  seasonal:['The selected measure is available for the season only. Remove the week to see it.','የተመረጠው መለኪያ ለወቅቱ ብቻ ነው የሚገኘው። የሳምንቱን ቁጥር ሳይጨምሩ ይጠይቁ።'],
  date:['Use the selected planning year and weeks 1–52. Change the season in the filters for a different year.','በተመረጠው የእቅድ ዓመት ከ1 እስከ 52 ያለውን ሳምንት ይጠቀሙ። ዓመቱን በማጣሪያው መቀየር ይችላሉ።'],
  clarify:['What would you like to measure? I could not identify a supported calculation with enough confidence. Try naming the quantity or the location.','ምን ማስላት ይፈልጋሉ? የጠየቁትን ስሌት በበቂ ሁኔታ መለየት አልቻልኩም። መለኪያውን ወይም ቦታውን ይግለጹ።'],
  allocation:['For an allocation, specify one product and the available additional stock in quintals.','ለድልድል አንድ የማዳበሪያ ዓይነትና ለመከፋፈል ያለውን ተጨማሪ ክምችት በኩንታል ይግለጹ።'],
  quantity:['I could not reliably assign the numbers. Specify the week and a separate result count of 1–50, or use the allocation view.','ቁጥሮቹን መለየት አልቻልኩም። ሳምንቱን እና የሚፈለገውን የውጤት ብዛት ከ1 እስከ 50 ለይተው ይግለጹ።'],
  accuracy:['Use the dashboard filters to select the geography and product for model evaluation. Refitting on that scope keeps validation comparable.','ሞዴሎቹን ለማነጻጸር ቦታውንና ምርቱን በላይኛው ማጣሪያ ይምረጡ። ሞዴሎቹ በተመረጠው መረጃ እንደገና ይሰለጥናሉ።'],
  missing:['There are no eligible observations for that calculation. Missing data are excluded.','ለዚህ ስሌት ብቁ መረጃ የለም። ያልተሟላ መረጃ ከስሌቱ ወጥቷል።']
};
export const problem=(what,am,detail='')=>({error:errors[what][+am]+(detail?'  '+detail:''),code:what,am});
// Compile learned roles into typed dimensions, measures and time axes. No question text is evaluated.
export function interpret(text,rows,baseWeek,report,prior=null,language='auto'){
  const am=language==='auto'?isAmharic(text):language==='am';
  const fail=(what,d)=>problem(what,am,d);
  if(!text.trim()||text.length>600)return fail('clarify');
  if(/[-−]\s*\d/.test(text)||/\d\s*[%％]/.test(text))return fail('quantity');
  const parts=tokens(text,rows);
  const roles=parts.filter(t=>!t.entities).map(t=>t.role),has=k=>roles.includes(k);
  if(has('unsupported')||parts.some(t=>t.token==='%'))return fail('unsupported');
  const locations=parts.filter(t=>t.entities),filters={};
  const add=e=>{const k=kind(e);const list=filters[k]??=[];if(!list.some(item=>item.id===e.id))list.push(e)};
  for(const t of locations)if(t.entities.length===1)add(t.entities[0]);
  for(const t of locations.filter(t=>t.entities.length>1)){
    const possible=t.entities.filter(e=>rows.some(r=>identity(r,kind(e))===e.id&&inScope(r,filters)));
    if(!possible.length)return fail('scope',t.token);
    if(possible.length!==1)return fail('ambiguous',possible.slice(0,4).map(x=>(am?x.am:x.name)+' · '+x.id).join(' / '));
    add(possible[0]);
  }
  for(const [i,t] of parts.entries()){
    if(t.entities||t.number!=null)continue;
    const unknown=!t.known&&(t.role==='?'||t.role==='O'||t.confidence<.94);
    if(/^et(?:h\.|\d)/.test(t.token)||unknown&&(
      (i>0&&t.proper)||['loc','follow'].includes(parts[i-1]?.role)||parts[i+1]?.role==='overall'||parts[i+1]?.role==='region'||parts[i+1]?.role==='district'||parts[i+1]?.role==='zone'||
      /^[በከለ][\u1200-\u135a]{2,}$/.test(t.token)&&t.role==='?'))return fail('scope',t.token);
  }
  let metrics=unique(parts.filter(t=>!t.entities&&measures.includes(t.role)&&(t.known||t.confidence>=.96)).map(t=>t.role));
  const qualifier=has('compare'),time=has('week'),timing=has('first')&&!has('risk')&&!has('high');
  const axes=dims.filter(d=>has(d)&&!filters[d]);
  const group=axes.at(-1);
  const hasSelection=locations.length>0;
  const continuation=has('follow')||parts.some(t=>t.follow);
  const follow=!!prior&&!has('overall')&&(!metrics.length||continuation)&&
    (hasSelection||axes.length||time||continuation||has('low')||has('high')||has('explain')||has('season'));
  if(!metrics.length&&!hasSelection&&!axes.length&&!time&&parts.some(t=>t.role==='?'))return fail('clarify');
  const context=follow?prior:null;
  if(context){
    const changedPlace=filters.region||filters.zone||filters.district;
    for(const [k,items] of Object.entries(context.filters)){
      if(!filters[k]&&(!changedPlace||['product','crop'].includes(k))&&k!==group)filters[k]=items;
    }
  }
  for(const [k,list] of Object.entries(filters)){
    for(const e of list)if(!rows.some(r=>inScope(r,filters)&&identity(r,k)===e.id))return fail('scope',am?e.am:e.name);
  }
  const numbers=parts.flatMap((p,i)=>p.number==null?[]:[{v:p.number,i}]);
  const weeks=[];let limit=null,budget=null;
  const anchor=context?.weeks?.at(-1)??baseWeek;
  const allocating=has('allocation')||(!metrics.length&&context?.metrics[0]==='allocation');
  if(has('previous')&&!time&&!has('accuracy'))return fail('date');
  if(has('previous')&&has('next'))return fail('date');
  const at=(i,k)=>parts[i]?.role===k;
  for(const {v,i} of numbers){
    if(allocating&&(at(i+1,'unit')||numbers.length===1&&!time||v>2200)){
      if(budget!=null)return fail('quantity');
      budget=v;continue;
    }
    if(at(i+1,'unit'))return fail('quantity');
    if(v>=1900&&v<=2200){
      if(v!==report.meta.forecastSeason&&!(has('accuracy')&&v===report.selection.holdoutSeason))return fail('date');
      continue;
    }
    const weekNumber=time&&(at(i-1,'week')||at(i+1,'week')||at(i-1,'next')||at(i-1,'previous')||
      weeks.length&&!(at(i-1,'high')||at(i-1,'low'))||numbers.length===1&&!group&&!has('high')&&!has('low'));
    if(weekNumber){
      if(!Number.isInteger(v)||v<1||v>52)return fail('date');
      if(has('next')||has('previous')){
        for(let j=1;j<=v;j++)weeks.push(anchor+(has('next')?j:-j));
      }else weeks.push(v);
    }else{
      if(limit!=null||v<1||v>50||!Number.isInteger(v)||at(i+1,'unit'))return fail('quantity');
      limit=v;
    }
  }
  if(time&&!weeks.length)weeks.push(anchor+(has('next')?1:has('previous')?-1:0));
  if(!time&&!has('season')&&context?.weeks?.length)weeks.push(...context.weeks);
  if(weeks.some(n=>n<1||n>52))return fail('date');
  if(!metrics.length&&context)metrics=context.metrics.slice();
  if(weeks.length&&metrics.includes('first')&&!timing)metrics=['backlog'];
  if(weeks.length&&metrics.some(k=>['firstReceipt','nextReceipt'].includes(k))&&!timing)metrics=['receipts'];
  if(!metrics.length&&has('count')&&group)metrics=['units'];
  if(!metrics.length&&qualifier&&hasSelection)metrics=['demand','stock','gap'];
  if(!metrics.length&&(group||hasSelection)&&has('explain'))metrics=['risk'];
  if(!metrics.length&&(has('where')||has('high'))&&hasSelection&&has('unit'))metrics=['demand'];
  if(!metrics.length)return fail('clarify');
  if(metrics.includes('accuracy')){
    if(Object.keys(filters).length||weeks.length||group||metrics.some(k=>!['accuracy','demand','uncertainty'].includes(k)))return fail('accuracy');
    metrics=['accuracy'];
  }else if(allocating){
    if(budget==null&&context?.metrics[0]==='allocation')budget=context.budget;
    if(budget==null||!Number.isFinite(budget)||budget<0||budget>1e12||new Set(rows.filter(r=>inScope(r,filters)).map(r=>r.product)).size!==1)return fail('allocation');
    metrics=['allocation'];
  }else if(timing&&metrics.includes('receipts')&&!metrics.includes('gap')){
    metrics=[has('next')?'nextReceipt':'firstReceipt'];
  }else if(timing&&metrics.some(m=>['stock','coverage','gap','backlog'].includes(m))){
    metrics=['first'];
  }else if(has('plant')&&timing&&!has('gap'))metrics=['plant'];
  else if(!qualifier&&metrics.some(m=>indicators.includes(m))){
    const direct=metrics.filter(m=>indicators.includes(m));
    metrics=direct.includes('risk')?['risk',...direct.filter(k=>k!=='risk')]:direct;
  }
  if(weeks.length&&metrics.some(k=>['rain','area','orders','review','uncertainty'].includes(k)))return fail('seasonal');
  if(weeks.length&&!timing){
    metrics=unique(metrics.map(m=>({demand:'demandWeek',gap:'backlog',stock:'balance',excess:'spareWeek',coverage:'coverageWeek'})[m]||m));
  }else if(has('season'))metrics=unique(metrics.map(m=>({demandWeek:'demand',backlog:'gap',balance:'stock',spareWeek:'excess',coverageWeek:'coverage'})[m]||m));
  if(metrics.length>4)return fail('clarify');
  const multiple=dims.find(k=>filters[k]?.length>1);
  if(has('average')&&metrics.some(k=>!['demand','stock','gap','excess','rain','area','orders','receipts','demandWeek','uncertainty','backlog','spareWeek','balance'].includes(k)))return fail('clarify');
  const locate=has('where')&&!timing&&!has('count')&&!has('accuracy')&&!has('explain')&&!has('plant');
  if(locate&&!group&&!multiple&&!filters.district)axes.push('district');
  const askCount=has('count')&&!!group&&!has('unit')&&!limit&&!has('where');
  let by=axes.at(-1)||multiple||(context?.by==='model'&&metrics[0]!=='accuracy'?null:context?.by)||((has('where')||has('high')||has('low')||limit||allocating)&&!hasSelection&&!timing?'district':'total');
  if(allocating)by='district';
  if(metrics.includes('accuracy'))by='model';
  if(filters[by]?.length===1&&!group&&!allocating)by='total';
  if(weeks.length>1&&context&&!group&&!multiple)by='total';
  if(limit!=null&&by==='total'&&limit>1&&!time)return fail('quantity');
  const ascending=has('low')||(!has('high')&&(['first','firstReceipt','nextReceipt','accuracy'].includes(metrics[0])||!!context?.ascending));
  if(weeks.length>1&&by!=='total')return fail('quantity');
  if(weeks.length>1&&!metrics.every(k=>['demandWeek','receipts','backlog','balance','spareWeek','coverageWeek','risk'].includes(k)))return fail('clarify');
  return {am,metrics,by,filters,weeks:unique(weeks),week:weeks[0]??baseWeek,limit:limit??context?.limit??(multiple?filters[multiple].length:5),
    ascending,count:askCount||!!context?.count&&!limit,explain:has('explain'),average:has('average')||!!context?.average&&!measures.some(has),follow,budget};
}

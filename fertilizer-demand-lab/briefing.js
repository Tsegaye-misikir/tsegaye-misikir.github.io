import {totals,ranked} from './operations.js';
const f=x=>Number.isFinite(x)?x.toLocaleString('en-US',{maximumFractionDigits:1}):'—';
const label=r=>r.district+' · '+r.region+' · '+r.product;
export function brief(rows,{week,year,am,synthetic,scope,model}){
  const t=totals(rows),alerts=ranked(rows).filter(r=>r.current?.backlog>0);
  const next=rows.filter(r=>r.first>week&&r.first<=week+2).sort((a,b)=>a.first-b.first||b.risk-a.risk);
  const details=alerts.slice(0,5).map(r=>label(r)+' · '+r.districtId+' · '+f(r.current.backlog)+(am?' ኩንታል':' qtl'));
  const upcoming=next.slice(0,3).map(r=>label(r)+(am?' · ሳምንት ':' · Week ')+r.first);
  return (am?[
    'የማዳበሪያ አቅርቦት ሳምንታዊ ሪፖርት  |  '+year+' እ.ኤ.አ.  ·  ሳምንት '+week,
    synthetic?'ለሙከራ ብቻ የተዘጋጀ ሰው ሠራሽ መረጃ። የእውነተኛ ክምችት ሪፖርት አይደለም።':'ተጠቃሚው ያስገባው መረጃ ገና አልተረጋገጠም።',scope,model,'',
    'የወቅቱ ግምት',
    'ከ'+f(t.n)+' የወረዳና የምርት ጥምረቶች ውስጥ '+f(t.pairs)+' የፍላጎትና የአቅርቦት መረጃ አላቸው።',
    'የተገመተ ፍላጎት '+f(t.forecast)+' ኩንታል፣ የታቀደ አቅርቦት '+f(t.stock)+' ኩንታል።',
    'ጉድለት '+f(t.gap)+' ኩንታል፣ ትርፍ '+f(t.excess)+' ኩንታል። የአንዱ ወረዳ ትርፍ ከሌላው ጉድለት አልተቀነሰም።','',
    'የሳምንቱ ማስጠንቀቂያ',
    t.scheduled?'የጊዜ ሰሌዳ ካላቸው '+f(t.scheduled)+' ጥምረቶች ውስጥ '+f(t.under)+' ጉድለት ሊያጋጥማቸው ይችላል። እስካሁን ያልተሟላ ፍላጎት '+f(t.backlog)+' ኩንታል ነው።':'የሳምንታዊ ጉድለት ግምት ለማስላት በቂ መረጃ የለም።',...details,
    'በቀጣዮቹ ሁለት ሳምንታት አዲስ ጉድለት ሊያጋጥማቸው የሚችሉ ጥምረቶች '+(t.scheduled?f(next.length):'—')+'።',...upcoming,'',
    'ተጨማሪ ማጣራት የሚያስፈልጋቸው ጥምረቶች '+f(t.review)+'። ከስርጭት ውሳኔ በፊት ክምችቱን፣ የማዳበሪያውን መድረሻ ቀንና የዘር ወቅቱን ያረጋግጡ።'
  ]:[
    'Weekly fertilizer brief  |  '+year+'  ·  Week '+week,
    synthetic?'Synthetic demonstration. All quantities are simulated.':'Unverified local records. Confirm the source before acting.',scope,model,'',
    'Season outlook',f(t.pairs)+' of '+f(t.n)+' district–product series have both a forecast and a stock plan.',
    'Those series account for '+f(t.forecast)+' qtl of projected purchases and '+f(t.stock)+' qtl of planned stock.',
    'Local gaps total '+f(t.gap)+' qtl. Surplus totals '+f(t.excess)+' qtl and is counted separately.','',
    'Alerts for this week',
    t.scheduled?f(t.under)+' of '+f(t.scheduled)+' scheduled series have a projected backlog of '+f(t.backlog)+' qtl in total.':'No complete planting and receipt schedules. Weekly risk is unknown.',...details,
    'First projected shortfalls in the next two weeks within this season · '+(t.scheduled?f(next.length):'—'),...upcoming,'',
    f(t.review)+' series need review. Confirm inventory, delivery dates and planting windows with the relevant branches before dispatch.'
  ]).join('\n');
}


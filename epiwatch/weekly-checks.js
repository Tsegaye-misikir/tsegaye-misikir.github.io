// EpiWatch build: 2026-12-22-r1
// Preserve the question's requested horizon. Reject calendar requests instead of
// quietly opening a one-week forecast or treating a calendar month as four weeks.
function ewForecastRequest(text,origin) {
  const calendar = / (?:tomorrow|months?|years?|daily|days?|ነገ|ወር|ወራት|ዓመት|ቀን) /.test(text)
  const bad = {error:['Select one forecast horizon of 1–4 weeks. Calendar months, years and daily forecasts are unavailable.',
    'ከ1 እስከ 4 ሳምንት ያለ አንድ የትንበያ ጊዜ ይምረጡ። የቀን፣ የወር ወይም የዓመት ትንበያ የለም።']}
  if(calendar) return bad
  const words = {one:1,two:2,three:3,four:4,'አንድ':1,'ሁለት':2,'ሶስት':3,'ሦስት':3,'አራት':4}
  const parts = [...text.matchAll(/ (?:በ|ከ|ለ)?(\d+|one|two|three|four|አንድ|ሁለት|ሶስት|ሦስት|አራት) (?:weeks?|ሳምንታት|ሳምንት)(?= )/gu)]
  const lead = parts.length ? (words[parts[0][1]] || Number(parts[0][1])) : 1
  let rest = parts.length ? text.replace(parts[0][0],'') : text
  if (parts.length>1 || lead<1 || lead>4 || / \d+ /.test(rest) || (parts.length && / (?:weeks?|ሳምንታት|ሳምንት) /.test(rest)))return bad
  rest=rest.replace(/ (?:ahead|later|after|በኋላ|በኋላስ)(?= )/gu,'')
  let y=Number(origin.slice(0,4)),w=Number(origin.slice(6))+lead
  const max=EpiWatchSeasonal.weeksIn(y)
  if(w>max){w-=max;y++}
  return {rest,lead,week:y+'-W'+String(w).padStart(2,'0')}
}

// These checks cover concepts in the two controlled templates. They do not
// certify translations or try to infer the intent of free-text translations.
function ewLanguageChecks(sections) {
  const issues=[]
  for(const s of sections){
    const {en,am,key}=s
    const flag=(reason,amReason)=>issues.push({section:key,reason,amReason})
    if(!am||!en||am.key!==key||en.key!==key){
      flag('Missing or misaligned section','የጎደለ ወይም ያልተዛመደ ክፍል')
      continue
    }
    const parity=(a,b)=>a.test(en.text)!==b.test(am.text)
    const dates=x=>[...((x.text+' '+x.evidence).match(/\d{4}-(?:W\d{2}|\d{2})(?:-\d\d)?/g)||[])].join(',')
    if(dates(en)!==dates(am))flag('Reporting period or order','የሪፖርት ጊዜ ወይም ቅደም ተከተል')
    if(key==='counts'){
      const motion=(t,re)=>[...t.matchAll(re)].map(m=>m[1]?1:m[2]?-1:0).join(',')
      if(motion(en.text,/\b(?:(rose)|(fell)|remained at)\b/gi)!==motion(am.text,/(ጨምሯል)|(ቀንሷል)|ቆይቷል/gu))
        flag('Direction of change','የለውጡ አቅጣጫ')
      if(parity(/Trends disagree/i,/ተቃራኒ/)||parity(/No common contributor/i,/የጋራ አቅራቢ የለም/)||parity(/No usable count/i,/ጥቅም ላይ የሚውል ቁጥር የለም/))
        flag('Caution about comparability','የንጽጽር ጥንቃቄ')
      const ordered=t=>(t.match(/[+−]?\d+(?:,\d{3})*(?:\.\d+)?%?/gu)||[]).join('|')
      if(ordered(en.text)!==ordered(am.text))flag('Order of reported values','የዕሴቶች ቅደም ተከተል')
    }
    if(key==='quality'&&parity(/Missing or excluded reports/i,/ንጽጽሩን ሊያዛቡ/))flag('Incomplete reporting caveat','የሪፖርት ክፍተት ማስጠንቀቂያ')
    if(key==='forecast'&&(parity(/indicative range/i,/አመላካች የግምት/)||parity(/did no better/i,/የተሻለ ውጤት አላሳየም/)))
      flag('Forecast range or baseline caution','የትንበያ ክልል ወይም የማነጻጸሪያ ጥንቃቄ')
  }
  return issues
}
function ewLanguageStatus(issues){
  const caption=ewText('Template checks cover dates, change direction, count order and selected caveats. A bilingual reviewer must confirm meaning.',
    'የረቂቅ ፍተሻው ቀናትን፣ የለውጥ አቅጣጫን፣ የቁጥር ቅደም ተከተልንና የተወሰኑ ማስጠንቀቂያዎችን ያካትታል። ባለሁለት ቋንቋ ገምጋሚ ትርጉሙን ማረጋገጥ አለበት።')
  return '<p class="hint">'+caption+'</p>'+issues.map(r=>'<p class="rev-warning">'+esc(r.section)+' · '+esc(ewText(r.reason,r.amReason))+'</p>').join('')
}

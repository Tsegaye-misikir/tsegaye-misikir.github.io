// EpiWatch build: 2026-12-22-r1
// UI strings only. Report language, Ask responses and source values remain independent.
const EpiWatchLanguage = (() => {
'use strict';
const key = 'epiwatch.ui.language'
let am = false
try { am = localStorage.getItem(key)==='am' } catch {}
const ui = new Map()
// # captures formatted numbers, in their original order. Pipes group synonymous labels.
const labels = `
Skip to content=ወደ ዋናው ይዘት ይሂዱ
EpiWatch Ethiopia home=የኢፒዋች ኢትዮጵያ መነሻ
Primary navigation=ዋና ምናሌ
Overview=አጠቃላይ እይታ
Data quality=የመረጃ ጥራት
Bulletins=ቡለቲኖች
Conditions=በሽታዎች
Forecasts=ትንበያዎች
Intelligence=ትንተና
Decisions=ውሳኔዎች
Methods=ዘዴዎች
Data=መረጃ
Methods & sources=ዘዴዎችና ምንጮች
Manage data=መረጃ ያስተዳድሩ
Surveillance overview=የክትትል አጠቃላይ እይታ
Epidemiological bulletin=የበሽታ ክትትል ቡለቲን
Conditions and events=በሽታዎችና ክስተቶች
Explainable forecasts=ማብራሪያ ያላቸው ትንበያዎች
Surveillance intelligence=የክትትል መረጃ ትንተና
Weekly Decision Centre=ሳምንታዊ የውሳኔ ማዕከል
Tools and capabilities=መሣሪያዎችና አገልግሎቶች
All tools=ሁሉም መሣሪያዎች
Tools=መሣሪያዎች
Weekly review tools=የሳምንቱ ግምገማ መሣሪያዎች
Seven core capabilities=ሰባቱ ዋና አገልግሎቶች
Weekly brief=ሳምንታዊ ማጠቃለያ
Priorities=ቅድሚያ የሚሰጣቸው
Back to overview=ወደ አጠቃላይ እይታ
Generate bulletin=ቡለቲን ያዘጋጁ
Export review queue=የግምገማ ዝርዝሩን ያውርዱ
Print / Save PDF=ያትሙ / በPDF ያስቀምጡ
Export comparison=ንጽጽሩን ያውርዱ
Export forecasts=ትንበያዎችን ያውርዱ
Draft bulletin=ቡለቲን ይቅረጹ
Export review=ግምገማውን ያውርዱ
Export CSV=CSV ያውርዱ
Independent research demo=ገለልተኛ የምርምር ማሳያ
Simulated counts=ምናባዊ ቁጥሮች
Data processed locally=መረጃው በዚህ መሣሪያ ይሰላል
No live health alerts=እውነተኛ የጤና ማስጠንቀቂያ አይላክም
Simulated data|Simulation|Simulated=ምናባዊ መረጃ
Varied reporting=የተለያየ የሪፖርት አቀራረብ
Local CSV=የመሣሪያው CSV
# expected reports=# የሚጠበቁ ሪፖርቶች
# indicators=# አመልካቾች
Filters=ማጣሪያዎች
Region or city=ክልል ወይም ከተማ
Zone or group=ዞን ወይም ቡድን
Woreda or local unit=ወረዳ ወይም አካባቢያዊ ክፍል
All Ethiopia=መላ ኢትዮጵያ
Ethiopia=ኢትዮጵያ
All zones=ሁሉም ዞኖች
All woredas=ሁሉም ወረዳዎች
All areas=ሁሉም አካባቢዎች
All priorities=ሁሉም ቅድሚያ የተሰጣቸው
National priorities (#)=ብሔራዊ ቅድሚያዎች (#)
reporting quality (#)=የሪፖርት ጥራት (#)
# national priority indicators=ብሔራዊ ቅድሚያ ያላቸው # አመልካቾች
Reporting quality across all priorities; counts are shown separately for each indicator.=የሪፖርት ጥራት ለሁሉም አመልካቾች በአንድነት፣ ቁጥሮች ደግሞ ለእያንዳንዱ በተናጠል ይታያሉ።
Condition=በሽታ ወይም ክስተት
Week ending period=የጊዜው የመጨረሻ ሳምንት
Week #=ሳምንት #
Week=ሳምንት
Reset filters=ማጣሪያዎችን ይመልሱ
Clear filters=ማጣሪያዎችን ያጽዱ
Immediate=ወዲያውኑ
Weekly=ሳምንታዊ
Supplementary=ተጨማሪ
Monthly=ወርሃዊ
Immediate notification=አስቸኳይ ማሳወቂያ
Weekly summary only. No alerts are sent.=ሳምንታዊ ማጠቃለያ ብቻ። ማስጠንቀቂያ አይላክም።
Weekly reporting=ሳምንታዊ ሪፖርት
Supplementary series, excluded from national totals.=በብሔራዊ ድምር የማይካተት ተጨማሪ መረጃ።
Expected reports=የሚጠበቁ ሪፖርቶች
One local unit, indicator and week=አንድ አካባቢያዊ ክፍል፣ አንድ አመልካችና አንድ ሳምንት
Reported cases=የተመዘገቡ ሕመሞች
Reported deaths=የተመዘገቡ ሞቶች
Reported events=የተመዘገቡ ክስተቶች
Deaths=ሞቶች
Cases=ሕመሞች
Events=ክስተቶች
Completeness=ሙሉነት
Timeliness=ወቅታዊነት
Reports with standard flags|Reports flagged=ለምርመራ የተለዩ ሪፖርቶች
Standard flags=የመደበኛ ፍተሻ ምልክቶች
# missing + # inconsistent=# ያልደረሱ + # የማይጣጣሙ
# received on time=# በወቅቱ የደረሱ
# of # received=ከሚጠበቁት %2 መካከል %1 ደርሰዋል
# / # received=# / # ደርሰዋል
# / # on time=# / # በወቅቱ
Including # missing and # inconsistent; flags can overlap=# ያልደረሱና # የማይጣጣሙ ያካትታል። ምልክቶች ሊደራረቡ ይችላሉ።
# reported cases=# የተመዘገቡ ሕመሞች
# deaths reported=# ሞቶች ተመዝግበዋል
# usable reports=# ለትንተና የሚውሉ ሪፖርቶች
Choose one indicator=አንድ አመልካች ይምረጡ
Priority indicators, shown separately=ቅድሚያ የተሰጣቸው አመልካቾች በተናጠል
Export disease summaries=የበሽታ ማጠቃለያዎችን ያውርዱ
All # selected indicators=የተመረጡት # አመልካቾች በሙሉ
counts and coverage=ቁጥርና ሽፋን
Disease-specific counts=የየበሽታው ቁጥር
Indicator=አመልካች
Measure=መለኪያ
Current week=ይህ ሳምንት
Previous week=ያለፈው ሳምንት
Change=ለውጥ
Received / expected|Reports received / expected=የደረሱ / የሚጠበቁ
Usable counts=ለትንተና የሚውሉ ቁጥሮች
#% reports received=#% ሪፖርቶች ደርሰዋል
# / # counts usable=# / # ቁጥሮች ለትንተና ይውላሉ
Changes compare available reports and can reflect reporting gaps. Open an indicator to compare the same reporters. A dash means no usable count; zero means a reported zero.=ለውጦቹ የደረሱ ሪፖርቶችን ያነጻጽራሉ። የሪፖርት ክፍተት ሊያንጸባርቁ ይችላሉ። ተመሳሳይ ሪፖርት አቅራቢዎችን ለማነጻጸር አመልካቹን ይክፈቱ። ሰረዝ ለትንተና የሚውል ቁጥር እንደሌለ፣ ዜሮ ደግሞ ዜሮ እንደተመዘገበ ያሳያል።
Disease signals for review=ግምገማ የሚፈልጉ የበሽታ ምልክቶች
Review required — conflicting positive reports=ግምገማ ያስፈልጋል — የሚጋጩ ሪፖርቶች አሉ
Reported, but no alert rule here:=ሪፖርት ተደርጓል፣ ግን እዚህ የማንቂያ ደንብ የለውም፦
Alert rules cover # of # national indicators in this dataset. An indicator without a rule may still need notification or investigation.=የማንቂያ ደንቦቹ ከ%2 ብሔራዊ አመልካቾች ውስጥ %1 አመልካቾችን ይሸፍናሉ። ደንብ የሌለው አመልካችም ማሳወቂያ ወይም ምርመራ ሊያስፈልገው ይችላል።
Export signal evidence=የምልክቱን ማስረጃ ያውርዱ
# indicators need review.|# indicator needs review.=የ# አመልካቾች ግምገማ ያስፈልጋል።
Simulated signals only. Weekly counts have no suspected/confirmed classification or event dates. These are review candidates, not confirmed outbreaks. Immediate notifications must follow the official reporting route.=ምናባዊ ምልክቶች ብቻ። ሳምንታዊ ቁጥሮቹ የተጠረጠሩና የተረጋገጡ ጉዳዮችን አይለዩም፣ የክስተት ቀንም የላቸውም። ምልክቶቹ ለግምገማ ብቻ ናቸው፣ ወረርሽኝ አያረጋግጡም። አስቸኳይ ማሳወቂያዎች በይፋዊው መንገድ መቅረብ አለባቸው።
View affected local units=የሚመለከታቸውን አካባቢዎች ይመልከቱ
Rule and evidence limits=የደንብና የማስረጃ ገደቦች
Source guideline=ዋና መመሪያ
No cases in available reports=በደረሱ ሪፖርቶች ውስጥ ሕመም አልተመዘገበም
Review pending=ግምገማ ይጠብቃል
Seasonal threshold not assessed=የወቅቱ መነሻ ገደብ አልተገመገመም
# local units with positive reports|# local unit with positive reports=ከዜሮ በላይ ቁጥር ያስመዘገቡ # አካባቢዎች
# reported deaths=# ሞት ተመዝግቧል
# reported events=# ክስተቶች ተመዝግበዋል
Check these against the official notification requirements.=እነዚህን ከይፋዊው የማሳወቂያ መመሪያ ጋር ያመሳክሩ።
Also needs review in this area and week:=በዚህ አካባቢና ሳምንት ይህም ግምገማ ያስፈልገዋል፦
Unchanged=አልተለወጠም
No comparable count=የሚነጻጸር ቁጥር የለም
Not applicable=አይመለከትም
Unavailable=አይገኝም
No usable count=ተጠቃሚ ቁጥር የለም
No usable case count=ለትንተና የሚውል የሕመም ቁጥር የለም
Reporting map=የሪፖርት ካርታ
Map measure=የካርታ መለኪያ
Weekly trend=ሳምንታዊ አዝማሚያ
Trend measure=የአዝማሚያ መለኪያ
View weekly trend as table=ሳምንታዊ አዝማሚያውን በሰንጠረዥ ይመልከቱ
Weekly trend data table=የሳምንታዊ አዝማሚያ ሰንጠረዥ
Choose an area to see its zones.=ዞኖቹን ለማየት አካባቢ ይምረጡ።
Choose an area to see its local units.=ወረዳዎቹን ለማየት አካባቢ ይምረጡ።
Up one level=አንድ ደረጃ ወደ ላይ
Local reporting=የአካባቢ ሪፖርት
# of # local units lack boundaries=ከ%2 አካባቢዎች %1 ድንበር የላቸውም
District explorer=ወረዳ ፍለጋ
Find a district=ወረዳ ይፈልጉ
District, zone or region=ወረዳ፣ ዞን ወይም ክልል
Sort districts=ወረዳዎችን ይደርድሩ
District name=የወረዳ ስም
Highest reported cases=ከፍተኛ ሕመም የተመዘገበባቸው
Lowest usable coverage=ዝቅተኛ የተቀባይነት ሽፋን
Districts per page=በአንድ ገጽ የሚታዩ ወረዳዎች
Previous districts|Previous=ቀዳሚ
Next districts|Next=ቀጣይ
District profile=የወረዳ መገለጫ
Browse nearby districts=አቅራቢያ ያሉ ወረዳዎችን ይመልከቱ
Disease for this district=የወረዳው በሽታ
Curve window=የግራፉ ጊዜ
Weekly epi curve=የሳምንቱ የበሽታ ስርጭት ግራፍ
View district epi curve as table=የወረዳውን የበሽታ ግራፍ በሰንጠረዥ ይመልከቱ
Export curve CSV=የግራፉን CSV ያውርዱ
Share this demo view=ይህን የማሳያ ገጽ ያጋሩ
Link to this demo view=የማሳያ ገጹ አገናኝ
Copy view link=የገጹን አገናኝ ይቅዱ
Recent weeks=የቅርብ ሳምንታት
Who reported in both periods?=በሁለቱም ጊዜያት ሪፖርት ያቀረበው ማነው?
Reporting changes and calculation=የሪፖርት ለውጥና ስሌት
Reporting coverage=የሪፖርት ሽፋን
Register & calendar=መዝገብና የጊዜ ሰሌዳ
Late reporting and contributions=የዘገዩ ሪፖርቶችና አስተዋጽኦ
up to # weeks=እስከ # ሳምንታት
Regional comparison=የክልሎች ንጽጽር
Zones and reporting groups=ዞኖችና የሪፖርት ቡድኖች
Reporting quality by area=የሪፖርት ጥራት በአካባቢ
Reporting quality by week=የሪፖርት ጥራት በሳምንት
District / local unit=ወረዳ / አካባቢያዊ ክፍል
Region / zone=ክልል / ዞን
Local unit=አካባቢያዊ ክፍል
Local reporting units=የአካባቢ ሪፖርት አቅራቢዎች
Usable coverage=የሚያገለግል ሪፖርት ሽፋን
Received=የደረሱ
Usable=የሚያገለግሉ
Sort by|Sort areas by=መደርደሪያ
Pattern analysis=የአዝማሚያ ትንተና
How the pattern scan works=አዝማሚያው እንዴት ይታያል?
Review queue=ለግምገማ የተሰለፉ
How checks work=የማጣሪያ ዘዴዎች
Search places|Search by place=ቦታ ይፈልጉ
Flag=ምልክት
All flags=ሁሉም ምልክቶች
Review status=የግምገማ ሁኔታ
Any status=ሁሉም ሁኔታዎች
Unresolved=ያልተፈታ
Overdue=ጊዜው ያለፈ
High priority=ከፍተኛ ቅድሚያ
Recheck revisions=ማሻሻያዎችን እንደገና ያረጋግጡ
In follow-up=በክትትል ላይ
Feedback pending=ምላሽ በመጠበቅ ላይ
Closed=የተዘጋ
Follow-up across weeks=የሳምንታት ክትትል
Overdue first=በመጀመሪያ ጊዜው ያለፈ
How priority and feedback are measured=ቅድሚያና ግብረመልስ እንዴት ይለካሉ?
Inspect=ይመርምሩ
Missing=ያልደረሰ
Inconsistent=የተጋጨ
Late=የዘገየ
Unusual counts=ያልተለመዱ ቁጥሮች
Repeated values=የተደጋገሙ ቁጥሮች
Repeated missing reports=በተደጋጋሚ ያልደረሱ ሪፖርቶች
Inspect report=ሪፖርቱን ይመርምሩ
Source rows=የምንጭ ረድፎች
Suggested feedback=የተጠቆመ ግብረመልስ
Copy feedback=ግብረመልስ ይቅዱ
Follow-up=ክትትል
Revise counts=ቁጥሮችን ያስተካክሉ
Owner role|Responsible role=ኃላፊነት የሚወስደው አካል
Select a role=ኃላፊነት ይምረጡ
Due date|Follow-up due=የመጨረሻ ቀን
Resolution=መፍትሔ
Awaiting a response=ምላሽ በመጠባበቅ ላይ
Missing submission explained=ያልደረሰበት ምክንያት ተገልጿል
The reporting team confirmed receipt of the feedback.=ሪፖርት አቅራቢው ቡድን ግብረመልስ መቀበሉን አረጋግጧል።
I checked the correction or explanation against the source.=ማስተካከያውን ወይም ማብራሪያውን ከምንጩ ጋር አረጋግጫለሁ።
Save follow-up=ክትትሉን ያስቀምጡ
Close issue=ጉዳዩን ይዝጉ
Mark inspected=እንደተመረመረ ምልክት ያድርጉ
Report length=የሪፖርት ጊዜ
# weeks=# ሳምንታት
# week=# ሳምንት
Both=ሁለቱም
View forecast|See forecast=ትንበያ ይመልከቱ
Save a standalone HTML report=የተለየ HTML ሪፖርት ያስቀምጡ
Download report=ሪፖርቱን ያውርዱ
Evidence & corrections=ማስረጃና ማስተካከያዎች
Source reports=የመነሻ ሪፖርቶች
Export evidence=ማስረጃ ያውርዱ
Show both=ሁለቱንም ያሳዩ
Late reporting and weekly revisions=የዘገዩ ሪፖርቶችና ሳምንታዊ ማሻሻያዎች
Trace the calculations and compare revisions=ስሌቶችን ይከታተሉ፣ ማሻሻያዎችን ያነጻጽሩ
Weekly narrative=ሳምንታዊ መግለጫ
Mark checked=እንደታየ ምልክት ያድርጉ
Reported totals=ጠቅላላ ሪፖርት
Reporting quality=የሪፖርት ጥራት
Area comparison=የአካባቢዎች ንጽጽር
Experimental weekly forecast=የሙከራ ሳምንታዊ ትንበያ
Chart and tables=ግራፍና ሰንጠረዦች
# of # narrative sections checked=ከ%2 ክፍሎች %1 ታይተዋል
Browse conditions=በሽታዎችን ያስሱ
Sources & definitions=ምንጮችና ትርጓሜዎች
Indicator register & reporting calendar=የአመልካቾች መዝገብና የሪፖርት የጊዜ ሰሌዳ
Search conditions=በሽታ ይፈልጉ
Search in English, አማርኛ or by abbreviation=በእንግሊዝኛ፣ በአማርኛ ወይም በምህጻረ ቃል ይፈልጉ
All=ሁሉም
Condition or event=በሽታ ወይም ክስተት
Reporting group=የሪፖርት ምድብ
Count=ብዛት
Standard checks=መደበኛ ማጣሪያዎች
# flagged=# ምልክት የተደረገባቸው
Bulletin=ቡሌቲን
Model recommendation=የሞዴል ምርጫ
Readiness map=የዝግጁነት ካርታ
Decision & follow-up=ውሳኔና ክትትል
View forecast as table=ትንበያውን በሰንጠረዥ ይመልከቱ
Observed #=የታየ #
Forecast #=ትንበያ #
Range #–#=ክልል #–#
Select this week=ይህን ሳምንት ይምረጡ
Explain this forecast=ይህን ትንበያ ያብራሩ
What shapes the forecast?=ትንበያውን ምን ይወስናል?
Compare inputs with training averages=ግብዓቶችን ከማሰልጠኛ አማካይ ጋር ያነጻጽሩ
How eligibility works=የብቃት መስፈርቶች
Forecast readiness=ለትንበያ ዝግጁነት
Area CSV=የአካባቢ CSV
Check every local unit=ሁሉንም አካባቢዎች ያረጋግጡ
Illustrative threshold=የምሳሌ ገደብ
At four-week mean=በአራት ሳምንት አማካይ
#% above four-week mean=ከአራት ሳምንቱ አማካይ #% በላይ
Decision=ውሳኔ
Choose…=ይምረጡ…
Verify reports=ሪፖርቶችን ያረጋግጡ
Defer decision=ውሳኔ ያስተላልፉ
Continue monitoring=ክትትሉን ይቀጥሉ
Request supervisor review=የተቆጣጣሪ ግምገማ ይጠይቁ
Reason=ምክንያት
Above threshold=ከገደቡ በላይ
Uncertainty in estimate=የግምቱ እርግጠኛነት ማነስ
Model comparison=የሞዴሎች ንጽጽር
Main forecast driver=የትንበያ ዋና ምክንያት
Source revision=የምንጭ ማሻሻያ
Woreda surveillance officer=የወረዳ ቅኝት ባለሙያ
Regional epidemiologist=የክልል ወረርሽኝ ጥናት ባለሙያ
Data quality lead=የመረጃ ጥራት ኃላፊ
Programme lead=የፕሮግራም ኃላፊ
Outcome=ውጤት
Open=ክፍት
Feedback requested=ግብረመልስ ተጠይቋል
Review completed=ግምገማ ተጠናቋል
Data corrected=መረጃው ታርሟል
Escalation acknowledged=ወደ በላይ አካል መላኩ ተረጋግጧል
Reporting team received feedback=ሪፖርት አቅራቢው ቡድን ግብረመልስ አግኝቷል
Record decision=ውሳኔውን ይመዝግቡ
Historical performance=ያለፈው አፈጻጸም
Review historical predictions=ያለፉ ትንበያዎችን ይገምግሙ
Forecast archive=የትንበያ ማህደር
Save all leads=ሁሉንም የትንበያ ጊዜያት ያስቀምጡ
Compare models=ሞዴሎችን ያነጻጽሩ
Plan resources=ሀብት ያቅዱ
Weekly draft=ሳምንታዊ ረቂቅ
Forecast lead for review=የትንበያ የጊዜ ርቀት
Investigation priorities=የምርመራ ቅድሚያዎች
Filter by review type=በግምገማ ዓይነት ያጣሩ
All review types=ሁሉም ግምገማዎች
Epidemiological=የስርጭት ጥናት
Operational=የሥራ ክንውን
Export ranks=ደረጃዎችን ያውርዱ
How are points assigned?=ነጥቦች እንዴት ይሰጣሉ?
# points=# ነጥቦች
Why this rank?=ይህ ደረጃ ለምን ተሰጠ?
Assign review=ግምገማ ይመድቡ
Check reports|Inspect reports=ሪፖርቶችን ያጣሩ
Review agenda=የግምገማ አጀንዳ
Trends disagree=አዝማሚያዎች ይለያያሉ
Review both drafts=ሁለቱንም ረቂቆች ይገምግሙ
Verify reporting issues=የሪፖርት ችግሮችን ያረጋግጡ
#-week forecast review=የ# ሳምንት ትንበያ ግምገማ
Review forecasts=ትንበያዎችን ይገምግሙ
Supply scenarios differ by # units=የአቅርቦት አማራጮች በ# አሃዶች ይለያያሉ
Check assumptions=ግምቶችን ያረጋግጡ
Open both language drafts=የሁለቱንም ቋንቋዎች ረቂቆች ይክፈቱ
Follow-up by role=ክትትል በኃላፊነት
All roles=ሁሉም ኃላፊነቶች
Woreda supervisor=የወረዳ ተቆጣጣሪ
Facility reporter=የጤና ተቋም ሪፖርት አቅራቢ
Zonal reviewer=የዞን ገምጋሚ
Regional data steward=የክልል መረጃ ተቆጣጣሪ
Other open work=ሌሎች ያልተጠናቀቁ ሥራዎች
Quality follow-up=የጥራት ክትትል
Bulletin review time=የቡሌቲን ግምገማ ጊዜ
Record time=ጊዜ ይመዝግቡ
Save demo reviews=የሙከራ ግምገማዎችን ያስቀምጡ
Save on device=በመሣሪያው ያስቀምጡ
AI-powered epidemiological reporting=በሰው ሠራሽ አስተውሎት የታገዘ የስርጭት ሪፖርት
Intelligent data quality monitoring=የመረጃ ጥራት ክትትል
Explainable AI forecasting|Explainable forecasting=ተብራርቶ የሚቀርብ ትንበያ
Automated model evaluation|Model evaluation=የሞዴሎች ግምገማ
Natural language analytics=በተፈጥሮ ቋንቋ ትንተና
Multi-disease intelligence|Multi-disease relationships=የበሽታዎች ግንኙነት
Predictive resource planning|Resource planning=የሀብት ዕቅድ
Ask EpiWatch=ኢፒዋችን ይጠይቁ
Ask about reports=ስለ ሪፖርቶች ይጠይቁ
Question about aggregate reports=ስለ ድምር ሪፖርቶች ጥያቄ
Ask=ይጠይቁ
Supported questions and limits=የሚመለሱ ጥያቄዎችና ገደቦች
Investigate|Investigation=ምርመራ
The trend reverses among the same reporters=ከተመሳሳይ ሪፖርት አቅራቢዎች ሲታይ አዝማሚያው ይቀየራል
Trace the reporting difference=የሪፖርት ልዩነቱን ይከታተሉ
Where did the change occur?=ለውጡ የታየው የት ነው?
Rank areas by absolute contribution=አካባቢዎችን በለውጡ መጠን ይደርድሩ
Overall change=ጠቅላላ ለውጥ
Evidence checks=የማስረጃ ማጣሪያ
Report quality=የሪፖርት ጥራት
Review flagged reports=ምልክት የተደረገባቸውን ሪፖርቶች ይገምግሙ
Environmental context=የአካባቢ ሁኔታ
Review priorities=ቅድሚያዎችን ይገምግሙ
Supply and staffing scenarios=የአቅርቦትና የሠራተኛ አማራጮች
Compare with past demand and plans=ካለፈው ፍላጎትና ዕቅድ ጋር ያነጻጽሩ
Planning assumptions=የዕቅድ ግምቶች
Reset assumptions=ግምቶችን ወደ መነሻ ይመልሱ
Supply units per count=የአቅርቦት አሃዶች በአንድ ጉዳይ
Supply buffer (%)=የአቅርቦት መጠባበቂያ (%)
Units on hand|Opening stock=በክምችት ያለ
Units due before week #=ከሳምንት # በፊት የሚደርስ
Staff minutes per count|Minutes per count=የሥራ ደቂቃዎች በአንድ ጉዳይ
Hours per shift=ሰዓታት በፈረቃ
Shifts available per week=በሳምንት ያሉ ፈረቃዎች
Schedule later deliveries=ለቀጣይ አቅርቦቶች ጊዜ ይመድቡ
units=አሃዶች
How estimates and defaults work=ግምቶችና መነሻ እሴቶች
Central scenario=መካከለኛ ግምት
Export all scenarios|Export scenarios=አማራጮችን ያውርዱ
Weekly resource projections=ሳምንታዊ የሀብት ግምቶች
How the method changes the plan=ዘዴው ዕቅዱን እንዴት ይለውጣል?
Planning sensitivity by method=በዘዴው መሠረት የሚታይ የዕቅድ ለውጥ
Export aligned CSV=የተጣመረ CSV ያውርዱ
Rainfall=ዝናብ
Temperature=የሙቀት መጠን
Same week=ተመሳሳይ ሳምንት
# week earlier|# weeks earlier=ከ# ሳምንት በፊት
Weekly values=ሳምንታዊ ቁጥሮች
Weekly changes=ሳምንታዊ ለውጦች
Same reporting units=ተመሳሳይ ሪፖርት አቅራቢዎች
How we match reports=ሪፖርቶችን የማጣመር ዘዴ
Positive screens (%)=አዎንታዊ ምርመራዎች (%)
Rainfall (mm)=ዝናብ (ሚሜ)
Nutrition screening denominators=በሥነ ምግብ ምርመራ የተካተቱ ሰዎች ብዛት
Compare the same weeks=ተመሳሳይ ሳምንታትን ያነጻጽሩ
Export comparison CSV=የንጽጽር CSV ያውርዱ
Contributor overlap by week=በየሳምንቱ የጋራ ሪፖርት አቅራቢዎች
Inspect aligned values and coverage=የተጣመሩ ቁጥሮችንና ሽፋንን ያጣሩ
Scenario analysis|What-if scenarios|What-if analysis|Scenarios=የአማራጮች ትንተና
What if more usable reports arrived?=ተጨማሪ ጠቃሚ ሪፖርቶች ቢደርሱ?
Target receipt (%)=የሪፖርት ተቀባይነት ግብ (%)
Inconsistent reports to correct=የሚታረሙ የተጋጩ ሪፖርቶች
Unit history=ያለፈ የአካባቢ መረጃ
Enter an average=አማካይ ያስገቡ
Hypothetical average=ግምታዊ አማካይ
How are missing counts estimated?=ያልደረሱ ቁጥሮች እንዴት ይገመታሉ?
What if demand or delivery timing changed?=ፍላጎት ወይም የአቅርቦት ጊዜ ቢለወጥ?
Adaptive blend=ተለዋዋጭ ጥምረት
Adaptive forecasting=ተለዋዋጭ ትንበያ
Weeks ahead=ቀጣይ ሳምንታት
Change in cases (%)=የታማሚዎች ብዛት ለውጥ (%)
Delivery delay (weeks)=የአቅርቦት መዘግየት (ሳምንታት)
Scheduled units=የታቀዱ አሃዶች
Compare the same scenario across models=ተመሳሳይ ግምት በተለያዩ ሞዴሎች ያነጻጽሩ
weekly balances=ሳምንታዊ ቀሪ ሂሳብ
Open resource planning=የሀብት ዕቅድ ይክፈቱ
Export all horizons=ሁሉንም የትንበያ ጊዜያት ያውርዱ
Mean absolute error=የፍጹም ስህተት አማካይ
How often did the range hold?=ክልሉ ስንት ጊዜ ትክክል ነበር?
Would the signal have been useful?=ምልክቱ ጠቃሚ ሊሆን ይችል ነበር?
Check the threshold week by week=ገደቡን በየሳምንቱ ያረጋግጡ
Compare large errors and bias=ትላልቅ ስህተቶችንና አድልዎን ያነጻጽሩ
Inspect individual predictions=እያንዳንዱን ትንበያ ይመርምሩ
Compare the same week last year=ካለፈው ዓመት ተመሳሳይ ሳምንት ጋር ያነጻጽሩ
How the comparison works=የንጽጽር ዘዴ
Reporting data=የሪፖርት መረጃ
Close=ይዝጉ
Sample CSV=የምሳሌ CSV
Condition names=የበሽታዎች ስም
Selected week CSV=የተመረጠው ሳምንት CSV
DHIS2 / IDSR exports=የDHIS2 / IDSR ውጤቶች
Simulation profile=የሙከራ መረጃ ዓይነት
Reference=ማጣቀሻ
active=በጥቅም ላይ
Reporting schedule and local data=የሪፖርት የጊዜ ሰሌዳና የአካባቢ መረጃ
Indicator register=የአመልካቾች መዝገብ
Sample roster=የምሳሌ ዝርዝር
Sample ID extract=የመለያ ምሳሌ
Optional roster CSV=አማራጭ የዝርዝር CSV
Open a local CSV=የአካባቢ CSV ይክፈቱ
Local reporting CSV=የአካባቢ ሪፖርት CSV
Restore simulation=የሙከራ መረጃውን ይመልሱ
Use CSV=CSV ይጠቀሙ
What counts as a report?=ሪፖርት ምንድን ነው?
Surveillance categories=የቅኝት ምድቦች
Review and corrections=ግምገማና ማስተካከያዎች
Population-based rates=በሕዝብ ብዛት የተመሠረቱ ምጣኔዎች
Seasonal references and district profiles=ወቅታዊ ማጣቀሻዎችና የወረዳ መገለጫዎች
Seasonal methods=ወቅታዊ ዘዴዎች
Aggregate exchange exports=የድምር መረጃ ልውውጥ
Formats and integration guide=የቅርጽና የውህደት መመሪያ
Pattern monitoring=የአዝማሚያ ክትትል
Geography=ጂኦግራፊ
Background reading=ተጨማሪ ንባብ
Definitions=ትርጓሜዎች
Export roster=ዝርዝር ያውርዱ
Local exchange format and schedule=የአካባቢ የመረጃ ልውውጥ ቅርጽና የጊዜ ሰሌዳ
scroll to read all columns=ሁሉንም ዓምዶች ለማንበብ ያንሸራትቱ
AI Surveillance Assistant|Surveillance assistant=የቅኝት ረዳት
Root Cause Analysis|Root cause analysis=የመሠረታዊ ምክንያት ትንተና
Including # missing and # inconsistent=ያልደረሱ # እና የተጋጩ # ሪፖርቶችን ያካትታል
Reported cases per #=በ# ሰዎች ሪፖርት የተደረጉ ጉዳዮች
Manage populations=የሕዝብ መረጃ ያስተዳድሩ
Export rates=ምጣኔዎችን ያውርዱ
Fictional demo populations.=ለሙከራ የተዘጋጀ ምናባዊ የሕዝብ ብዛት።
The default is # people at risk per listed local unit; these are not Ethiopian population estimates.=ለእያንዳንዱ ቦታ ለአደጋ የተጋለጡ # ሰዎች እንዳሉ ተገምቷል። ይህ የኢትዮጵያ የሕዝብ ብዛት ግምት አይደለም።
Partial reporting=ከፊል ሪፖርት
per #=በ# ሰዎች
Weekly reported-case rate=ሳምንታዊ የተመዘገቡ ጉዳዮች ምጣኔ
Cumulative reported-case rate=ድምር የተመዘገቡ ጉዳዮች ምጣኔ
Cumulative period=የድምር ጊዜ
Last # available weeks=የመጨረሻዎቹ # ሳምንታት
Year to date (available weeks)=ከዓመቱ መጀመሪያ እስከ አሁን
Compare regions and cities=ክልሎችንና ከተሞችን ያነጻጽሩ
Compare zones and groups=ዞኖችንና ቡድኖችን ያነጻጽሩ
Area=አካባቢ
Weekly cases=ሳምንታዊ ጉዳዮች
Weekly rate=ሳምንታዊ ምጣኔ
Weekly population=ሳምንታዊ የሕዝብ ብዛት
Cumulative cases=ድምር ጉዳዮች
Cumulative rate=ድምር ምጣኔ
Cumulative population=ድምር የሕዝብ ብዛት
Usable reports (weekly / cumulative)=ጠቃሚ ሪፖርቶች (ሳምንታዊ / ድምር)
Population source and validity=የሕዝብ መረጃ ምንጭና ተቀባይነት
Seasonal reference=ወቅታዊ ማጣቀሻ
Export seasonal evidence=ወቅታዊ ማስረጃ ያውርዱ
Download fictional history CSV=ምናባዊ የቀድሞ መረጃ CSV ያውርዱ
Historical eligibility for #-W#=የ#-W# የቀድሞ መረጃ ብቃት
Usable case subtotal=የሚጠቅሙ ጉዳዮች ንዑስ ድምር
Usable / expected units=ጠቃሚ / የሚጠበቁ አካባቢዎች
Eligibility=ብቃት
Evidence=ማስረጃ
Recent # weeks: comparison chart and accessible table=ያለፉት # ሳምንታት የንጽጽር ግራፍና ሰንጠረዥ
Current cases|Current week cases=የዚህ ሳምንት ጉዳዮች
Historical min–max=ቀደምት ዝቅተኛ–ከፍተኛ
Eligible years=ብቁ ዓመታት
Status=ሁኔታ
Method, limits and importing history=ዘዴ፣ ገደቦችና የቀድሞ መረጃ ማስገባት
Full method and CSV instructions=ሙሉ ዘዴና የCSV መመሪያዎች
Current week incomplete=የዚህ ሳምንት መረጃ አልተሟላም
Historical mean=ቀደምት አማካይ
Same ISO week, prior five years=የአምስቱ ያለፉ ዓመታት ተመሳሳይ የISO ሳምንት
Historical median=ቀደምት አጋማሽ
# / # eligible years=# / # ብቁ ዓመታት
Observed historical range=ቀደም ሲል የታየ ክልል
Minimum to maximum=ከዝቅተኛ እስከ ከፍተኛ
Explain forecast=ትንበያውን ያብራሩ
Review data quality=የመረጃ ጥራትን ይገምግሙ
Compare indicators=አመልካቾችን ያነጻጽሩ
Scenario Lab=የአማራጮች ሙከራ
Late records=የዘገዩ መዝገቦች
On-time counts=በወቅቱ የደረሱ ቁጥሮች
Late counts=የዘገዩ ቁጥሮች
Total=ድምር
Priority=ቅድሚያ
Cases / events=ጉዳዮች / ክስተቶች
Checks=ማጣሪያዎች
Series=ተከታታይ መረጃ
Historical error range=የቀድሞ ስህተት ክልል
Availability=ተገኝነት
Input=ግብዓት
Current=የአሁኑ
Training mean|Training average=የማሰልጠኛ አማካይ
Historical skill=የቀድሞ ብቃት
Last usable=የመጨረሻ ጠቃሚ መረጃ
Tests=ሙከራዎች
Last count MAE=የመጨረሻው ቁጥር MAE
Reference week=የማጣቀሻ ሳምንት
Target week=የዒላማ ሳምንት
Model=ሞዴል
Last count|Latest count=የመጨረሻው ቁጥር
Model absolute error=የሞዴሉ ፍጹም ስህተት
Last count absolute error=የመጨረሻው ቁጥር ፍጹም ስህተት
Report=ሪፖርት
Projected count=የተገመተ ቁጥር
Units incl. buffer=መጠባበቂያውን ጨምሮ የአሃዶች ብዛት
Arrival|Arrivals=የሚደርስ
Unit balance|Balance=ቀሪ
Staff shifts|Shifts=ፈረቃዎች
Uncovered shifts=ያልተሸፈኑ ፈረቃዎች
Projected need=የተገመተ ፍላጎት
Direction changes under alternative checks=በአማራጭ ማጣሪያዎች አቅጣጫው ይለወጣል
# of # pairs=ከ%2 ጥንዶች %1
Comparison=ንጽጽር
Raw r=ያልተስተካከለ r
Adjusted r=የተስተካከለ r
Earlier r=የቀድሞ r
Later r=የኋለኛው r
Omit # weeks=# ሳምንታት ይዝለሉ
Comparison week=የንጽጽር ሳምንት
Usable together=አብረው የሚጠቅሙ
Overlap=ተደራራቢነት
Health coverage check=የጤና ሽፋን ማጣሪያ
Health week=የጤና መረጃ ሳምንት
Earlier or same week=የቀድሞ ወይም ተመሳሳይ ሳምንት
A usable / expected=A ጠቃሚ / የሚጠበቅ
B usable / expected=B ጠቃሚ / የሚጠበቅ
A all usable=A ሁሉም ጠቃሚ
B all usable=B ሁሉም ጠቃሚ
Scheduled rosters match=የታቀዱ ዝርዝሮች ይዛመዳሉ
Screening units=ምርመራ ሰጪ ቦታዎች
Repeat visits=የተደጋገሙ ጉብኝቶች
Missing first results=ያልደረሱ የመጀመሪያ ውጤቶች
Known first results=የታወቁ የመጀመሪያ ውጤቶች
First positives=የመጀመሪያ አዎንታዊ ውጤቶች
Screening share (%)=የምርመራ ድርሻ (%)
Screening status=የምርመራ ሁኔታ
Shared usable units=የጋራ ጠቃሚ አካባቢዎች
Meets health coverage rule=የጤና ሽፋን መስፈርቱን ያሟላል
Fixed units=ቋሚ አካባቢዎች
A fixed=A ቋሚ
B fixed=B ቋሚ
Cohort check=የቡድን ማጣሪያ
Method=ዘዴ
Counts=ቁጥሮች
Units needed=የሚያስፈልጉ አሃዶች
Peak gap=ከፍተኛ እጥረት
Final stock=የመጨረሻ ክምችት
Units used=ጥቅም ላይ የዋሉ አሃዶች
Uncovered=ያልተሸፈነ
Hits=የተገኙ
Misses=ያመለጡ
False flags=የተሳሳቱ ምልክቶች
Both at or below=ሁለቱም በገደቡ ወይም ከዚያ በታች
Target=ዒላማ
Threshold=ገደብ
Mean bias=አማካይ አድልዎ
Data through=መረጃ እስከ
Reporting week=የሪፖርት ሳምንት
Choose an indicator=አመልካች ይምረጡ
Example weekly bulletin=የሳምንታዊ ቡሌቲን ምሳሌ
Geographic notes and licenses=የመልክዓ ምድር መረጃና ፈቃዶች
Group=ምድብ
Due=ቀጠሮ
Page # of #=ገጽ # ከ#
All usable counts=ሁሉም ጠቃሚ ቁጥሮች
# matched local units=# የተጣመሩ አካባቢዎች
Trends disagree.=አዝማሚያዎቹ ይለያያሉ።
Open an analysis tool=የትንተና መሣሪያ ይክፈቱ
# / # units=# / # አካባቢዎች
Units with every scheduled count usable=ሁሉም የታቀዱ ቁጥሮች የሚጠቅሙባቸው አካባቢዎች
Usable for reported cases=ለተመዘገቡ ጉዳዮች ጠቃሚ
# / # records=# / # መዝገቦች
No report received=ሪፖርት አልደረሰም
After the deadline=ከተወሰነው ጊዜ በኋላ
Duplicates=ተደጋጋሚዎች
Repeated submissions=የተደጋገሙ ሪፖርቶች
Unusable counts=የማይጠቅሙ ቁጥሮች
Outside recent range=ከቅርብ ጊዜ ክልል ውጭ
Patterns=አዝማሚያዎች
Recent history=የቅርብ ጊዜ ታሪክ
Unusual shifts=ያልተለመዱ ለውጦች
Reporting gaps=የሪፖርት ክፍተቶች
Feedback on time=በወቅቱ የደረሰ ግብረመልስ
High=ከፍተኛ
# matching reports=# የሚዛመዱ ሪፖርቶች
Bilingual review=የሁለቱ ቋንቋዎች ግምገማ
all items=ሁሉም ክፍሎች
Choose a forecast horizon=የትንበያ ጊዜ ይምረጡ
# week ahead|# weeks ahead=ከ# ሳምንት በኋላ
Lower historical error than last count=ከመጨረሻው ቁጥር ያነሰ የቀድሞ ስህተት
# historical comparisons=# ቀደምት ንጽጽሮች
No demonstrated skill over last count=ከመጨረሻው ቁጥር የተሻለ ብቃት አልታየም
Withheld=አልቀረበም
View reason=ምክንያት ይመልከቱ
Insufficient evaluation=በቂ ግምገማ የለም
Forecast eligibility and skill=የትንበያ ብቃትና አፈጻጸም
Forecast data table=የትንበያ መረጃ ሰንጠረዥ
Forecast=ትንበያ
One-week change=የአንድ ሳምንት ለውጥ
Four-week mean=የአራት ሳምንት አማካይ
Reporting completeness=የሪፖርት ምሉዕነት
Reporting timeliness=በወቅቱ የደረሱ ሪፖርቶች
Count four weeks earlier=ከአራት ሳምንታት በፊት የታየ ቁጥር
Forecast for #-W#=የ#-W# ትንበያ
Forecast readiness details=የትንበያ ዝግጁነት ዝርዝር
Awaiting review=ግምገማ በመጠባበቅ ላይ
Very high priority=በጣም ከፍተኛ ቅድሚያ
Medium priority=መካከለኛ ቅድሚያ
Experimental=ሙከራ
for review=ለግምገማ
Intelligence tools=የትንተና መሣሪያዎች
Weekly investigation=ሳምንታዊ ምርመራ
Same reporters=ተመሳሳይ ሪፖርት አቅራቢዎች
Reporting mix=የሪፖርት አቅራቢዎች ስብጥር
Next check=ቀጣይ ማጣሪያ
Projection method=የግምት ዘዴ
Planning window=የዕቅድ ጊዜ
Choose a demand scenario=የፍላጎት ግምት ይምረጡ
Lower estimate=ዝቅተኛ ግምት
Central estimate=መካከለኛ ግምት
Upper estimate=ከፍተኛ ግምት
Reference from condition filter=ከተመረጠው በሽታ የተወሰደ ማጣቀሻ
Compare with=ከዚህ ጋር ያነጻጽሩ
Environment=አካባቢ
Look back=ወደኋላ ይመልከቱ
Comparison timing=የንጽጽር ጊዜ
Nowcasting|Nowcast=የአሁኑ ሁኔታ ግምት
`
for (const line of labels.trim().split('\n')) {
  const [english,translated]=line.split('=')
  for (const variant of english.split('|')) ui.set(variant.toLowerCase(),translated)
}
let directory=null
const names=new Map()
function loadNames(){
  if (typeof geo==='undefined'||!geo?.length||geo===directory) return
  directory=geo
  names.clear()
  for (const c of catalogue) if(c.am) {
    names.set(c.name,c.am)
    names.set(displayName(c),c.am)
  }
  for(const r of geo) if(r.am) names.set(r.name,r.am)
}
function translate(s){
  if (!/[A-Za-z]/.test(s)) return s
  const exact=ui.get(s.toLowerCase())||names.get(s)
  if(exact) return exact
  if(s.includes(' · ')) return s.split(' · ').map(translate).join(' · ')
  const numbers=[]
  const template=s.toLowerCase().replace(/\d+(?:,\d{3})*(?:\.\d+)?/g,x=>{numbers.push(x);return '#'})
  const tr=ui.get(template)
  let index=0
  if(tr) return tr.replace(/%([1-9])|#/g,(mark,i)=>numbers[i?i-1:index++]??mark)
  let match
  if((match=s.match(/^([AB]\. )(.+)$/)))return match[1]+translate(match[2])
  if((match=s.match(/^Open (.+) district profile in (.+)$/))) return match[2]+' ውስጥ የ'+match[1]+' ወረዳ መገለጫ ይክፈቱ'
  if((match=s.match(/^Generate (.+) bulletin$/))) return 'የ'+translate(match[1])+' ቡሌቲን ያዘጋጁ'
  if((match=s.match(/^Review (.+) flags$/))) return 'የ'+translate(match[1])+' ምልክቶችን ይገምግሙ'
  if((match=s.match(/^Inspect (\d{4}-W\d{2})$/))) return match[1]+' ይመርምሩ'
  if((match=s.match(/^(.*?)(\s*[↑↓↕])$/)))return translate(match[1])+match[2]
  return s
}
const skip='script,style,template,textarea,pre,code,[lang]:not(html),[data-ask],#askResult,.preview,.paper,#brief,[data-ui-original]'
function visit(node){
  if(node.nodeType===3) {
    const s=node.data.trim()
    const t=translate(s)
    if(t!==s) {
      const p=node.parentElement
      // A value-less option uses visible text as its submitted value.
      if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=p.value
      node.data=node.data.replace(s,()=>t)
    }
  } else if(node.nodeType===1) {
    for(const attr of ['aria-label','title','placeholder','label']){
      const value=node.getAttribute(attr)
      if(!value)continue
      const t=translate(value)
      if(t!==value)node.setAttribute(attr,t)
    }
  }
}
function localize(root){
  if(!am||!root)return
  if(root===document.body){
    observer.takeRecords()
    document.title=translate(document.title)
  }
  loadNames()
  const el=root.nodeType===3?root.parentElement:root
  if(!el||el.closest(skip))return
  visit(root)
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{
    acceptNode:n=>n.nodeType===1&&n.matches(skip)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT
  })
  while(walker.nextNode())visit(walker.currentNode)
}
// Dialogs, sortable tables, tool panels and chart data may render outside draw().
const observer=new MutationObserver(records=>{
  if(!am)return
  for(const record of records)if(record.type==='attributes'&&!record.target.closest(skip))visit(record.target)
  for(const record of records)for(const node of record.addedNodes)if(node.isConnected&&(node.nodeType===1||node.nodeType===3))localize(node)
})
function languageChanged(){
  document.documentElement.lang=am?'am':'en'
  if(am)observer.observe(document.body,{childList:true,subtree:true,attributeFilter:['aria-label','placeholder','title']})
  else {
    observer.disconnect()
    const skipLink=document.querySelector('.skip')
    if(skipLink)skipLink.textContent='Skip to content'
  }
}
languageChanged()
document.addEventListener('click',e=>{
  if(!e.target.closest?.('#ew-language'))return
  // Keep unsent drafts in memory only. The report and brief have independent controls.
  const fields=['input[id]:not([type=file]):not([type=hidden])','textarea[id]','select[id]'].join(',')
  const saved=Array.from(document.querySelectorAll(fields),el=>[el.id,el.value,el.checked])
  const opened=Array.from(document.querySelectorAll('details[id][open]'),el=>el.id)
  am=!am
  languageChanged()
  try { localStorage.setItem(key,am?'am':'en') } catch {}
  draw()
  for (const [id,value,checked] of saved){
    const el=document.getElementById(id)
    if(!el||el.type==='file')continue
    if(el.value!==value)el.value=value
    if(checked!==undefined)el.checked=checked
  }
  for(const id of opened){const el=document.getElementById(id); if(el)el.open=true}
  document.getElementById('ew-language')?.focus({preventScroll:true})
})
return {isAm:()=>am,localize}
})()
function ewIsAm(){return EpiWatchLanguage.isAm()}
function ewText(en,am){return ewIsAm()?am:en}
function ewLocalize(root){EpiWatchLanguage.localize(root)}
function ewLanguageButton(){
  return '<button type="button" id="ew-language" lang="'+ewText('am','en')+'" aria-label="'+ewText('አማርኛ ይጠቀሙ','English interface')+'">'+ewText('አማርኛ','English')+'</button>'
}

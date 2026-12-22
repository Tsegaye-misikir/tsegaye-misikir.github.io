// EpiWatch build: 2026-12-22-r2
"use strict";
const icons={"Activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>","MapPin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","CalendarDays":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","ChevronLeft":"<path d=\"m15 18-6-6 6-6\"/>","ChevronRight":"<path d=\"m9 18 6-6-6-6\"/>","Upload":"<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>","FileChartColumn":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M8 18v-1\"/><path d=\"M12 18v-6\"/><path d=\"M16 18v-3\"/>","ClipboardCheck":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","FileText":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","Files":"<path d=\"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\"/><path d=\"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z\"/><path d=\"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1\"/>","Info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","Download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>","ArrowUpRight":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","ArrowDownRight":"<path d=\"m7 7 10 10\"/><path d=\"M17 7v10H7\"/>","ArrowRight":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","TriangleAlert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","CircleCheck":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>","Clock3":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6h4\"/>","ShieldCheck":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","Search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","Printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","CircleHelp":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>","RotateCcw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","ListFilter":"<path d=\"M2 5h20\"/><path d=\"M6 12h12\"/><path d=\"M9 19h6\"/>","ZoomIn":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>","ZoomOut":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>","Maximize2":"<path d=\"M15 3h6v6\"/><path d=\"m21 3-7 7\"/><path d=\"m3 21 7-7\"/><path d=\"M9 21H3v-6\"/>","Database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"/><path d=\"M3 12A9 3 0 0 0 21 12\"/>","FileSpreadsheet":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M8 13h2\"/><path d=\"M14 13h2\"/><path d=\"M8 17h2\"/><path d=\"M14 17h2\"/>","ChartNoAxesCombined":"<path d=\"M12 16v5\"/><path d=\"M16 14v7\"/><path d=\"M20 10v11\"/><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\"/><path d=\"M4 18v3\"/><path d=\"M8 14v7\"/>","Layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","ArrowLeft":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","NotebookTabs":"<path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><path d=\"M15 2v20\"/><path d=\"M15 7h5\"/><path d=\"M15 12h5\"/><path d=\"M15 17h5\"/>","ChartSpline":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7\"/>","ListChecks":"<path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/>","Share2":"<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>","CheckCheck":"<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>","TrendingUp":"<path d=\"M16 7h6v6\"/><path d=\"m22 7-8.5 8.5-5-5L2 17\"/>","TrendingDown":"<path d=\"M16 17h6v-6\"/><path d=\"m22 17-8.5-8.5-5 5L2 7\"/>","BookOpen":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","Plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","Minus":"<path d=\"M5 12h14\"/>","CalendarRange":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M16 2v4\"/><path d=\"M3 10h18\"/><path d=\"M8 2v4\"/><path d=\"M17 14h-6\"/><path d=\"M13 18H7\"/><path d=\"M7 14h.01\"/><path d=\"M17 18h.01\"/>"};


const catalogue=[
['Anthrax','አባ ሰንጋ',.01],
['Measles','ኩፍኝ',1],
['Human influenza caused by a new subtype','በአዲስ ንዑስ ዓይነት የሚከሰት የሰው ጉንፋን',0,'Novel influenza|Human influenza caused by new subtype'],
['Adverse events following immunization','ከክትባት በኋላ የሚከሰቱ የጤና ችግሮች',.07,'AEFI|Adverse events following immunization (AEFI)','event'],
['Neonatal and non-neonatal tetanus','የአራስ ሕፃናትና የሌሎች ዕድሜ ቡድኖች መንጋጋ ቆልፍ',.025,'Tetanus|Neonatal / Non-Neonatal Tetanus'],
['Rabies','የእብድ ውሻ በሽታ',.012],
['Smallpox','ፈንጣጣ',0,'Variola'],
['Severe acute respiratory syndrome','ከባድ ድንገተኛ የመተንፈሻ አካላት ሕመም (SARS)',0,'SARS|Severe acute respiratory syndrome (SARS)'],
['Yellow fever','ቢጫ ወባ',.002],
['Poliomyelitis (acute flaccid paralysis)','ፖሊዮ (ድንገተኛ ልፍስፍስ ሽባነት)',.025,'Polio|AFP|Acute flaccid paralysis|Poliomyelitis|AFP/Polio'],
['Chikungunya','ቺኩንጉንያ',.075],
['Cholera','ኮሌራ',.12],
['Dracunculiasis (Guinea worm)','የጊኒ ትል በሽታ',0,'Dracunculiasis|Guinea worm|Guinea worm disease'],
['Dengue fever','የዴንጊ ትኩሳት',.15,'Dengue'],
['COVID-19','ኮቪድ-19',.4,'SARS-CoV-2|COVID-19/SARS-CoV-2|COVID-19/SARS COV-2'],
['Mpox','ኤምፖክስ',.004,'Monkeypox|Monkey pox virus|Monkey pox'],
['Brucellosis','ብሩሴሎሲስ',.08],
['Rift Valley fever','የስምጥ ሸለቆ ትኩሳት',0,'RVF'],
['Viral hemorrhagic fever','ደም አፍሳሽ የቫይረስ ትኩሳት',0,'VHF|Viral haemorrhagic fever|Viral hemorrhagic fever (VHF)'],
['Maternal death','የእናቶች ሞት',.03,'Maternal deaths|Maternal mortality','death'],
['Perinatal death','በወሊድ ዙሪያ የሚከሰት ሞት',.18,'Perinatal deaths|Peri-natal death|Perinatal mortality','death'],
['Obstetric fistula','የወሊድ ፊስቱላ',.02],
['Malaria','ወባ',1],
['Diarrhea with dehydration in children under 5','ከ5 ዓመት በታች ባሉ ሕፃናት ላይ ከድርቀት ጋር የሚከሰት ተቅማጥ',2.7,'Diarrhea with dehydration in U5 children|Diarrhoea with dehydration in children under 5'],
['Acute jaundice syndrome within 14 days of illness','በ14 ቀናት ውስጥ የሚከሰት አጣዳፊ የቆዳና ዓይን ቢጫነት',.03,'AJS|Acute jaundice syndrome'],
['Severe pneumonia in children under 5','ከ5 ዓመት በታች ባሉ ሕፃናት ላይ የሚከሰት ከባድ የሳንባ ምች',1.95,'Severe pneumonia in children under 5 years age|Severe pneumonia in U5 children'],
['Dysentery','ደም የቀላቀለ ተቅማጥ',1.35,'Bloody diarrhea'],
['Relapsing fever','ተመላሽ ትኩሳት',.16],
['Meningitis','የአንጎል ሽፋን እብጠት',.09,'Meningococcal meningitis'],
['Severe acute malnutrition','ከባድ አጣዳፊ የምግብ እጥረት',1,'SAM|Severe acute malnutrition (SAM)'],
['Scabies','እከክ',2.3],
['New HIV cases','አዲስ የተመዘገቡ የኤች አይ ቪ ኢንፌክሽኖች',.48,'HIV|New HIV diagnoses|HIV new cases'],
['New hypertension cases','አዲስ የተመዘገቡ የደም ግፊት ሕመሞች',4,'Hypertension|Hypertension new cases'],
['New diabetes cases','አዲስ የተመዘገቡ የስኳር ሕመሞች',2,'Diabetes|Diabetes new cases'],
['Tuberculosis','ነቀርሳ (ቲቢ)',1.35,'TB'],
['Moderate acute malnutrition in under-fives and pregnant or lactating women','መካከለኛ አጣዳፊ የምግብ እጥረት (ከ5 ዓመት በታች፣ ነፍሰ ጡር ወይም የሚያጠቡ ሴቶች)',7,'MAM|Moderate acute malnutrition|Moderate Acute Malnutrition (MAM) in U5C /PLW'],
['Typhoid fever','ታይፎይድ',1.8,'Typhoid','condition','Other PHEM list'],
['Epidemic typhus','ታይፈስ',.7,'Typhus','condition','Other PHEM list'],
['Visceral leishmaniasis','የውስጥ አካል ሊሽማንያሲስ (ካላ አዛር)',.025,'Kala-azar|VL','condition','Regional'],
['Avian influenza in humans','በሰው ላይ የሚከሰት የወፍ ጉንፋን',0,'Avian human influenza|Avian influenza','condition','Influenza subtype'],
['Pandemic influenza A (H1N1)','ወረርሽኝ የጉንፋን ቫይረስ ኤ (H1N1)',0,'Pandemic influenza A|H1N1','condition','Influenza subtype'],
['Rubella','ሩቤላ',.08,'German measles','condition','Specialized'],
['Rotavirus disease','የሮታ ቫይረስ በሽታ',.35,'Rotavirus','condition','Specialized'],
['Severe acute respiratory infection','ከባድ አጣዳፊ የመተንፈሻ አካላት ኢንፌክሽን',.8,'SARI','condition','Sentinel'],
['Influenza-like illness','ጉንፋን መሰል ሕመም',3,'ILI','condition','Sentinel'],
['Acute febrile illness','አጣዳፊ የትኩሳት ሕመም',2.5,'AFI','condition','Sentinel'],
['Rash with fever','ሽፍታ ከትኩሳት ጋር',.8,'Rashes with fever','condition','Syndromic'],
['Chemical poisoning','የኬሚካል መመረዝ',.07,'Chemical exposure','event','Chemical surveillance'],
['Ebola disease','የኢቦላ በሽታ',0,'Ebola|Ebola virus disease|EVD','condition','VHF detail'],
['Marburg virus disease','የማርበርግ ቫይረስ በሽታ',0,'Marburg|MVD','condition','VHF detail'],
['Lassa fever','ላሳ ትኩሳት',0,'Lassa','condition','VHF detail']
].map(([name,am,scale,alias='',kind='condition',detail=''],i)=>({
name,am,scale,aliases:alias?alias.split('|'):[],kind,detail,number:i+1,
group:i<22?'Immediate':i<36?'Weekly':'Supplementary'
}))
const byCondition=new Map(catalogue.map(c=>[c.name,c]))
const normalized=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'')
const aliases=new Map(catalogue.flatMap(c=>[c.name,c.am,...c.aliases].map(t=>[normalized(t),c.name])))
const canonical=s=>aliases.get(normalized(s))
const isDeath=name=>byCondition.get(name)?.kind==='death'
const isNational=name=>byCondition.get(name)?.group!=='Supplementary'

const Engine = (() => {
const conditions = Object.freeze(catalogue.map(c=>c.name));
const columns = ['week', 'region', 'zone', 'woreda', 'condition', 'cases', 'deaths', 'status'];
const statuses = ['On time', 'Late', 'Missing'];
const originals = new WeakMap();
const key = p => [p.region, p.zone, p.woreda].join('\u001f');
const fail = message => { throw new Error(message); };
const median = a => {
a.sort((x,y) => x-y);
const mid = a.length >> 1;
return a.length % 2 ? a[mid] : (a[mid-1]+a[mid])/2;
};

function report(p, condition, week, cases, deaths, status) {
const row = {week, region:p.region, zone:p.zone, woreda:p.woreda, condition,
cases, deaths, status, flags:[]};
if (status !== statuses[0]) row.flags.push(status);
if (status !== 'Missing' && (cases === null || deaths === null || cases < 0 ||
deaths < 0 || deaths > cases || (isDeath(condition) && cases!==deaths))) {
originals.set(row, [[cases, deaths, status]]);
row.flags.push('Inconsistent');
row.cases = row.deaths = null;
}
return row;
}
function inputs(row) {
return originals.get(row) || [[row.cases, row.deaths, row.status]];
}
function duplicate(row, cases, deaths, status) {
const src = inputs(row);
const [c, d, s] = src[0];
src.push([cases, deaths, status]);
originals.set(row, src);
if (!row.flags.includes('Duplicate')) row.flags.push('Duplicate');
if (c !== cases || d !== deaths || s !== status) {
if (status === 'Late' || row.status === 'Missing') row.status = status;
row.flags = row.status === 'Late' ? ['Late'] : [];
row.flags.push('Duplicate', 'Inconsistent');
row.cases = row.deaths = null;
}
}

function append(rows, series) {
for (let i=0; i<series.length; i++) {
const row = series[i];
rows.push(row);
if (row.cases === null || i < 5) continue;
const a = [];
for (let j=Math.max(i-8,0); j<i; j++) {
if (series[j].cases !== null) a.push(series[j].cases);
}
if (a.length < 5) continue;
const m = median(a);
const mad = median(a.map(x => Math.abs(x-m)));
if (Math.abs(row.cases-m) > Math.max(6, 4*Math.sqrt(m+1), 6*mad)) {
row.flags.push('Outlier');
}
}
}
function stats(rows) {
let received=0, ontime=0, valid=0, cases=0, deaths=0, flagged=0;
const expected = rows.length;
for (const r of rows) {
if (r.status !== 'Missing') received++;
if (r.status === 'On time') ontime++;
if (r.flags.length) flagged++;
if (r.cases !== null && r.deaths !== null) {
valid++;
cases += r.cases;
deaths += r.deaths;
}
}
const rate = n => expected ? n*100/expected : null;
return {expected, received, ontime, valid, cases:valid ? cases : null,
deaths:valid ? deaths : null, flagged, completeness:rate(received), timeliness:rate(ontime)};
}


function split(line, n) {
const vals = [];
let i = 0;
const bad = () => fail('Line '+n+' needs 8 comma-separated fields. Check quotes and commas.');
if (line.length > 1024 || /[\u0000-\u001f\u007f-\u009f]/.test(line)) bad();
do {
let v = '';
if (line[i] === '"') {
i++;
while (true) {
if (i >= line.length) bad();
const ch = line[i++];
if (ch !== '"') v += ch;
else if (line[i] === '"') { v += '"'; i++; }
else break;
}
if (i<line.length && line[i]!==',') bad();
} else {
const start = i;
while (i<line.length && line[i]!==',') {
if (line[i++] === '"') bad();
}
v = line.slice(start,i);
}
vals.push(v.trim().normalize('NFC'));
i++;
} while (i<=line.length);
if (vals.length !== columns.length) bad();
return vals;
}
function weeksIn(year) {
const jan = new Date(Date.UTC(year,0,1)).getUTCDay();
return jan === 4 || (jan === 3 && new Date(Date.UTC(year,1,29)).getUTCMonth()===1) ? 53 : 52;
}
function parse(text) {
if (typeof text !== 'string' || !text.trim()) fail('The CSV is empty.');
if (text.length>32000000) fail('Use a CSV of at most 32 million characters.');
let countLines = 0;
for (const _ of text.matchAll(/\n|\r(?!\n)/g)) {
if (++countLines>300001) fail('Use a CSV with at most 300,000 data rows.');
}
const lines = text.replace(/^\uFEFF/,'').split(/\r\n|\n|\r/);
const head = split(lines[0],1).map(x=>x.toLowerCase());
const order = columns.map(x=>head.indexOf(x));
if (order.includes(-1)) fail('Use exactly these columns: '+columns.join(', ')+'.');
const areas = new Map(), series = new Map(), validWeeks = new Set();
let first, last;
for (let i=1; i<lines.length; i++) {
if (!lines[i].trim()) continue;
const fields = split(lines[i],i+1);
const [week,region,zone,woreda,label,a,b,status] = order.map(j=>fields[j]);
const bad = msg => fail('Line '+(i+1)+': '+msg);
if (!validWeeks.has(week)) {
if (!/^(19|20)\d\d-W\d\d$/.test(week) || +week.slice(6)<1 ||
+week.slice(6)>weeksIn(+week.slice(0,4))) bad('enter a valid ISO week such as 2026-W01.');
validWeeks.add(week);
if (!first || week<first) first=week;
if (!last || week>last) last=week;
}
for (const name of [region,zone,woreda]) {
if (name.length>100 || !/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .,()'’&/–-]*$/u.test(name)
|| ['__proto__','prototype','constructor'].includes(name))
bad('use plain place names of 1–100 characters starting with a letter or number.');
}
const condition=canonical(label);
if (!condition) bad('unknown condition. Use a name from the Conditions directory or a listed abbreviation.');
if (!statuses.includes(status)) bad('status must be On time, Late or Missing.');
if (status === 'Missing' && (a || b)) bad('leave both counts blank for a missing report.');
const count = s => {
if (s === '') return null;
if (!/^-?\d{1,9}$/.test(s)) bad('use whole counts of at most 9 digits, without separators.');
return Number(s);
};
let cases=count(a), deaths=count(b);
if(isDeath(condition)){if(cases===null)cases=deaths;if(deaths===null)deaths=cases;}
const place = {region,zone,woreda};
const k=key(place), group=k+'|'+condition;
if (!areas.has(k)) areas.set(k, place);
if (!series.has(group)) series.set(group, {place,condition,values:new Map()});
const v = series.get(group).values;
if (v.has(week)) duplicate(v.get(week),cases,deaths,status);
else v.set(week,report(place,condition,week,cases,deaths,status));
}
if (!first) fail('The CSV needs at least one data row.');
let year=+first.slice(0,4), w=+first.slice(6);
const weeks=[], rows=[];
while (true) {
const week=year+'-W'+String(w).padStart(2,'0');
weeks.push(week);
if (weeks.length>313 || weeks.length*series.size>300000)
fail('Choose a smaller window of up to 313 weeks and 300,000 expected reports.');
if (week===last) break;
if (++w>weeksIn(year)) { year++; w=1; }
}
for (const {place,condition,values} of series.values()) {
append(rows,weeks.map(week=>values.get(week) ||
report(place,condition,week,null,null,'Missing')));
}
return {weeks,rows,places:[...areas.values()]};
}
function csv(rows) {
const out = [columns.join(',')];
const cell = value => {
let s=String(value??'');
if (typeof value==='string' && /^\s*[=+@-]/.test(s)) s="'"+s;
return /[,"\r\n]/.test(s) ? '"'+s.replaceAll('"','""')+'"' : s;
};
for (const r of rows) {
for (const [c,d,s] of inputs(r)) {
out.push([r.week,r.region,r.zone,r.woreda,r.condition,c,d,s].map(cell).join(','));
}
}
return out.join('\r\n')+'\r\n';
}
function revise(dataset,old,next){
const i=dataset.rows.indexOf(old);
if(i<0)fail('The source changed. Reopen the record.');
const size=dataset.weeks.length, start=i-i%size;
const series=dataset.rows.slice(start,start+size);
series[i-start]=next;
for(const r of series)r.flags=r.flags.filter(f=>f!=='Outlier');
append([],series);
dataset.rows[i]=next;
}
return Object.freeze({conditions, split, parse, csv, stats, report, duplicate,revise,submissions:row=>inputs(row).map(x=>x.slice())});
})();


function simulator(places, catalogue, Engine, varied=false) {
const conditions=catalogue.map(c=>c.name)
const ids=new Map(conditions.map((name,i)=>[name,i]))
if(ids.size!==catalogue.length) throw Error('Duplicate condition in catalogue')
const weeks=Array.from({length:49},(_,i)=>'2026-W'+String(i+1).padStart(2,'0'))
const C=conditions.length,W=weeks.length,N=places.length*C
const cases=new Uint16Array(N*W),deaths=new Uint16Array(N*W),bits=new Uint8Array(N*W)
const MISSING=1,LATE=2,DUP=4,BAD=8,ODD=16
const legacy=['Malaria','Measles','Severe acute malnutrition']
function hash(s){
let h=2166136261
for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)
return h>>>0
}

const buf=new Float64Array(8)
function median(n){
for(let i=1;i<n;i++){const a=buf[i];let j=i;while(j&&buf[j-1]>a){buf[j]=buf[j-1];j--}buf[j]=a}
return (buf[n>>1]+buf[(n-1)>>1])/2
}
function isOdd(index,w){
if(w<5)return false
let n=0,peak=cases[index]
for(let i=index-N,stop=index-Math.min(w,8)*N;i>=stop;i-=N){
if(bits[i]&(MISSING|BAD))continue
buf[n++]=cases[i]
if(cases[i]>peak)peak=cases[i]
}
if(n<5||peak<=6)return false
const m=median(n),delta=Math.abs(cases[index]-m)
if(delta<=Math.max(6,4*Math.sqrt(m+1)))return false
for(let i=0;i<n;i++)buf[i]=Math.abs(buf[i]-m)
return delta>6*median(n)
}
const gaps=weeks.map((_,i)=>.011*Math.sin((i+1)*.5)+(i===23?.19:0))


const profiles=new Map()
function rates(region){
if(!profiles.has(region)){
const unit=s=>hash(s)/4294967296
const regional=unit('region|'+region)
profiles.set(region,conditions.map(name=>{
const pair=region+'|'+name,local=unit('local|'+pair)
const workload=unit('submission|'+name)**1.5
const absent=.02+.18*workload+.055*regional+.05*(local-.5)
const late=.016+.128*workload+.016*unit('late|'+name)+.03*regional+.024*local
const disruption=Math.floor(unit('start|'+pair)*46)
const invalid=.0005+.007*unit('checks|'+pair)
return weeks.map((_,w)=>{
const interruption=w>=disruption&&w<disruption+3?.09:0
return {
absent:Math.max(.005,absent+interruption+gaps[w]*.45),
late:late+interruption+.015*Math.sin(.5*w+local*6),
duplicate:.001+.009*local+.015*interruption,
invalid:invalid+.015*interruption
}
})
}))
}
return profiles.get(region)
}
const seen=new Set()
for(let p=0;p<places.length;p++){
const place=places[p],key=[place.region,place.zone,place.woreda].join('\u001f')
if(seen.has(key))throw Error('Duplicate place in directory')
seen.add(key)
const r=hash(place.region),gap=.017+.18*((r>>>8)%100)/100
const phase=(hash(key+'|phase')%1201)/100-6
const profile=varied&&rates(place.region)
for(let c=0;c<C;c++){
const spec=catalogue[c],v=legacy.indexOf(spec.name),isDeath=spec.kind==='death'
const zero=spec.scale===0||spec.name==='Smallpox'
let seed=hash(key+'|'+(v>=0?v:spec.name))
const draw=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
const scale=(.25+1.5*draw())*(.58+(r%91)/100)
for(let w=0,index=p*C+c;w<W;w++,index+=N){
const t=w+1+phase


let mean=spec.scale??1
if(v===0)mean=44+33*Math.exp(-(((t-21)/6)**2))+80*Math.exp(-(((t-42)/7)**2))+8*Math.sin(t*.46)
if(v===1)mean=.24+.7*Math.exp(-(((t-15)/4)**2))+.32*Math.exp(-(((t-38)/6)**2))
if(v===2)mean=6+3*Math.exp(-(((t-27)/9)**2))+.95*Math.cos(t*.36)
const expected=scale*mean,noise=(draw()+draw()+draw()-1.5)*2
const dispersion=v>=0?Math.sqrt(expected):Math.min(expected,Math.sqrt(expected))
let count=Math.max(0,Math.floor(expected+noise*dispersion+draw()))
if(draw()<.004&&(v>=0||mean>=1))count=10+3*count
if(zero)count=0
const ratio=v===0?.0003:v===1?.007:v===2?.002:.001
let dead=isDeath?count:Math.min(count,Math.floor(count*ratio+draw()))
const receipt=draw(),referenceMissing=receipt<gap+gaps[w]
const rate=profile&&profile[c][w]
const missing=rate?receipt<rate.absent:referenceMissing


if(missing){
if(!referenceMissing){draw();draw();draw()}
bits[index]=MISSING;continue
}


let delay,error,duplicate
if(referenceMissing){
const a=(Math.imul(22695477,seed)+1)>>>0
const b=(Math.imul(22695477,a)+1)>>>0
delay=a/4294967296;error=b/4294967296;duplicate=((Math.imul(22695477,b)+1)>>>0)/4294967296
}else{delay=draw();error=draw();duplicate=draw()}
let b=delay<(rate?rate.late:.067)?LATE:0
if(error<(rate?rate.invalid:.003)&&!zero&&!isDeath&&spec.kind!=='event'){b|=BAD;dead=count+1}
if(duplicate<(rate?rate.duplicate:.005))b|=DUP
if(count>65534)throw Error('Demo count exceeds compact range')
cases[index]=count;deaths[index]=dead
if(!(b&BAD)&&isOdd(index,w))b|=ODD
bits[index]=b
}
}
}
function select(weekList,which,matches,visit){
const offsets=weekList.map(w=>weeks.indexOf(w)).filter(i=>i>=0).map(i=>i*N)
const chosen=which==null?null:[...new Set(Array.isArray(which)?which:[which])].map(x=>ids.get(x)).filter(x=>x!==undefined)
for(const offset of offsets)for(let p=0;p<places.length;p++){
if(matches&&!matches(places[p]))continue
const start=offset+p*C
if(chosen){for(const c of chosen)visit(start+c,places[p],c)}
else for(let c=0;c<C;c++)visit(start+c,places[p],c)
}
}
function rowsFor(week,which,matches){
const result=[]
select([week],which,matches,(i,place,c)=>{
const b=bits[i],status=b&MISSING?'Missing':b&LATE?'Late':'On time'
const row=Engine.report(place,conditions[c],week,b&MISSING?null:cases[i],b&MISSING?null:deaths[i],status)
if(b&DUP)Engine.duplicate(row,cases[i],deaths[i],status)
if(b&ODD)row.flags.push('Outlier')
row.id=i
result.push(row)
})
return result
}
function blank(){return {expected:0,received:0,ontime:0,valid:0,cases:0,deaths:0,flagged:0}}
function tally(s,i,b){
s.expected++
if(b)s.flagged++
if(b&MISSING)return
s.received++
if(!(b&LATE))s.ontime++
if(!(b&BAD)){s.valid++;s.cases+=cases[i];s.deaths+=deaths[i]}
}
function finish(s){
if(!s.valid)s.cases=s.deaths=null
s.completeness=s.expected?s.received*100/s.expected:null
s.timeliness=s.expected?s.ontime*100/s.expected:null
return s
}
function statsFor(week,which,matches){
const s=blank()
select(Array.isArray(week)?week:[week],which,matches,i=>tally(s,i,bits[i]))
return finish(s)
}
function summary(weekList,which,matches,groupField){
const s=blank(),byName=new Map()
const flags={Missing:0,Late:0,Duplicate:0,Inconsistent:0,Outlier:0}
select(Array.isArray(weekList)?weekList:[weekList],which,matches,(i,place,c)=>{
const b=bits[i]
tally(s,i,b)
if(b&MISSING)flags.Missing++
if(b&LATE)flags.Late++
if(b&DUP)flags.Duplicate++
if(b&BAD)flags.Inconsistent++
if(b&ODD)flags.Outlier++
if(groupField){
const name=groupField==='condition'?conditions[c]:place[groupField]
if(!byName.has(name))byName.set(name,blank())
tally(byName.get(name),i,b)
}
})
return {now:finish(s),flags,groups:[...byName].map(([name,stats])=>({name,...finish(stats)}))}
}

function historyFor(id){
const out=[]
for(let i=id-Math.min(12,Math.floor(id/N))*N;i<=id;i+=N){
const b=bits[i], empty=b&(MISSING|BAD), flags=[]
if(b&BAD)flags.push('Inconsistent')
if(b&DUP)flags.push('Duplicate')
if(b&ODD)flags.push('Outlier')
out.push({week:weeks[Math.floor(i/N)],cases:empty?null:cases[i],deaths:empty?null:deaths[i],status:b&MISSING?'Missing':b&LATE?'Late':'On time',flags})
}
return out
}
function revise(i,r){
if(!Number.isInteger(i)||i<0||i>=cases.length)throw Error('Invalid source row.')
cases[i]=r.cases??0;deaths[i]=r.deaths??0
bits[i]=r.status==='Missing'?MISSING:r.status==='Late'?LATE:0
for(let j=i;j<=i+8*N&&j<bits.length;j+=N){
bits[j]&=~ODD
if(!(bits[j]&(MISSING|BAD))&&isOdd(j,Math.floor(j/N)))bits[j]|=ODD
}
}
return {weeks,places,conditions,rowsFor,statsFor,summary,historyFor,revise}
}

function bulletin(model, am = false) {
const {place, period, condition, simulated, now, prev, flags, groups, windowSize} = model;
const series = model.series.slice(-12);
const t = (english, amharic) => am ? amharic : english;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const meta = model.meta || {};
const kind = meta.kind || (condition === 'All conditions' ? 'aggregate' : 'condition');
const aggregate = kind === 'aggregate', deathOnly = kind === 'death';
const conditionName = am ? meta.am || meta.name || condition : meta.name || condition;
const group = meta.group || (aggregate ? 'National' : 'Weekly');
const frequency = group === 'Immediate' ? t('Immediate notification','አስቸኳይ ማሳወቂያ')
: group === 'National' ? t('National indicators','ብሔራዊ አመልካቾች')
: group === 'Supplementary' ? t('Supplementary indicator','ተጨማሪ አመልካች')
: t('Weekly reporting','ሳምንታዊ ሪፖርት');
const title = t('Epidemiological bulletin','የበሽታዎች ክትትል ሪፖርት');
const origin = simulated ? model.varied ? t('Simulated · Varied reporting','የማሳያ መረጃ · የተለያየ የሪፖርት አቀራረብ') : t('Simulated data','ለማሳያ የተዘጋጀ መረጃ') : t('Imported data','ከፋይል የገባ መረጃ');
const complete = t('Completeness','የሪፖርት ሙሉነት'), timely = t('Timeliness','ወቅታዊነት');
const deaths = t('Deaths','ሞት');
const cases = deathOnly ? deaths : aggregate ? t('Cases and events','ሕመምና ክስተቶች') : kind==='event' ? t('Events','ክስተቶች') : t('Cases','የሕመም ብዛት');
const label = aggregate ? cases : t('Reported '+cases.toLowerCase(),deathOnly?'የተመዘገበ ሞት':kind==='event'?'የተመዘገቡ ክስተቶች':'የተመዘገበ የሕመም ብዛት');
const scope = model.monthly?(model.fullMonth?t('Monthly report','ወርሃዊ ሪፖርት'):t('Partial month','የወሩ ከፊል መረጃ')):t(windowSize===1?'Weekly report':windowSize+'-week report',windowSize===1?'ሳምንታዊ ሪፖርት':'የ'+windowSize+' ሳምንታት ሪፖርት');
function summary() {
if(model.monthly)return esc(narrative(model,am)[0].text);
if (!now.valid || !Number.isFinite(now.cases)) return t('No usable counts were available. Missing or excluded counts do not imply zero.','ጥቅም ላይ የሚውል ቁጥራዊ መረጃ የለም። ያልደረሰ ወይም የተገለለ መረጃ ዜሮን አያመለክትም።');
if (!prev || !Number.isFinite(prev.cases)) return t('No comparable count is available for the preceding period. The totals reflect only the reports with usable counts.','ለቀደመው ወቅት ለንጽጽር የሚያገለግል መረጃ የለም። ድምሩ ጥቅም ላይ የዋሉትን ሪፖርቶች ብቻ ያካትታል።');
const d = now.cases - prev.cases;
const change = d===0 ? t(label+' were unchanged from the preceding period.', 'ከቀደመው ወቅት ጋር ሲነጻጸር በተመዘገበው ቁጥር ላይ ለውጥ የለም።') :
t(`${label} ${d>0?'rose':'fell'} from ${n(prev.cases)} to ${n(now.cases)} since the preceding period.`, `የተመዘገበው ቁጥር ባለፈው ወቅት ከነበረው ${n(prev.cases)} ወደ ${n(now.cases)} ${d>0?'አድጓል':'ቀንሷል'}።`);
const coverage = pct(prev.completeness)===pct(now.completeness) ?
t(`Completeness was ${pct(now.completeness)} in both periods.`,`በሁለቱም ወቅቶች የሪፖርት ሙሉነት ${pct(now.completeness)} ነበር።`) :
t(`Completeness changed from ${pct(prev.completeness)} to ${pct(now.completeness)}. Differences in reporting may affect the comparison.`,`የሪፖርት ሙሉነት ከ${pct(prev.completeness)} ወደ ${pct(now.completeness)} ተቀይሯል። የሪፖርት ልዩነት ንጽጽሩን ሊያዛባ ይችላል።`);
return change + ' ' + (model.match ? esc(matchCaption(model.match,am)) : coverage);
}
const fitted = value => Math.min(27, Math.floor(146 / (value.length*.63)));
const cell = value => {
const size = Math.min(13.5, Math.floor(108 / (n(value).length * .62)));
return `<td style="font-size:${size}px">${n(value)}</td>`;
};
const kpi = (label, value, caption) => `<div>${label}<strong style="font-size:${fitted(value)}px">${value}</strong><small>${caption}</small></div>`;
function chart() {
const m = Math.max(1,...series.map(r=>r.cases || 0));
const base=10**Math.floor(Math.log10(m));
const cap = Math.ceil(Math.ceil(m/base*2)*base/2);
const left=Math.max(54,Math.ceil(n(cap).length*7.7+12)),dx=(422-left)/(series.length||1),bw=Math.min(28,dx*0.66);
return `<svg viewBox="0 0 428 163" role="img" aria-label="${esc(series.map(s=>s.week+' '+n(s.cases)).join(', '))}" style="width:100%;height:auto;display:block" fill="#456278" font-size="12">
${(cap%2?[0,1]:[0,.5,1]).map(v=>`<path d="M${left} ${135-119*v}H422" stroke="#d9e3eb"/><text x="${left-6}" y="${139-119*v}" text-anchor="end">${n(cap*v)}</text>`).join('')}
${series.map(({cases:c,week},i)=>{
const x=left+dx*(i+.5), h=c*119/cap;
return `<g><title>${esc(week)} · ${n(c)}</title>${!Number.isFinite(c)?`<text x="${x}" y="130" text-anchor="middle">–</text>`:`<rect x="${x-bw/2}" y="${135-h}" width="${bw}" height="${h}" rx="2" fill="${i===series.length-1?'#067b73':'#548dd0'}"/>`}<text x="${x}" y="154" text-anchor="middle" font-size="10.8">${esc(week.slice(-3))}</text></g>`;
}).join('')}
</svg>`;
}
const geo = groups.length>0;
const detail = geo ? [...groups].sort((a,b)=>(b.cases??-1)-(a.cases??-1)).slice(0,6) : series.slice(-6).reverse();
return `<article class="paper" lang="${am?'am':'en'}">
<style>
.paper{display:flex;flex-direction:column;box-sizing:border-box;background:white;color:#122f46;width:790px;height:1094px;font:400 14px/1.42 DM,Eth,sans-serif;text-align:left;letter-spacing:normal;white-space:normal;font-variant-numeric:tabular-nums;print-color-adjust:exact;-webkit-print-color-adjust:exact;padding:32px 39px 27px;border-top:7px solid #067b73}
.paper *{box-sizing:border-box}
.paper .epb-row{display:flex;align-items:center;justify-content:space-between;gap:14px}
.paper .epb-line{border-bottom:1px solid #d4e0e7;padding-bottom:14px;margin-bottom:18px}
.paper .epb-brand{display:flex;align-items:center;gap:8px;letter-spacing:-.5px;font-weight:700;font-size:19px}
.paper .epb-badge{color:#854008;background:#fff2dc;border:1px solid #f3d5ad;border-radius:6px;font-size:13px;padding:4px 11px;font-weight:bold}
.paper .epb-title{font-size:28px;line-height:1.35;letter-spacing:-.65px;font-weight:bold}
.paper .epb-scope{font-size:15px;margin-top:4px;color:#39566c;overflow-wrap:anywhere}
.paper .epb-group{color:#10625f;font-size:13px;margin-top:5px}
.paper .epb-heading{font-size:16.5px;line-height:1.3;font-weight:bold;margin:0 0 8px}
.paper .epb-stat{display:grid;grid-template-columns:repeat(4,1fr);background:#f0f6fa;border-block:1px solid #dce7ee;padding:11px 0;margin:12px 0;color:#385569;font-size:13px}
.paper .epb-stat>div{padding:0 14px;border-right:1px solid #d1e1e9}
.paper .epb-stat>div:last-child{border:0}
.paper .epb-stat strong{display:block;color:#122f46;line-height:34px}
.paper .epb-stat small{display:block;font-size:12px;font-weight:400}
.paper .epb-body{font-size:14.5px;line-height:1.5;color:#29495d;border-left:3px solid #067b73;padding:1px 0 1px 13px}
.paper .epb-panel{display:grid;grid-template-columns:430px auto;gap:25px;margin:14px 0;padding-block:13px;border-block:1px solid #d4e0e7}
.paper .epb-count{padding-left:21px;border-left:1px solid #d4e0e7}
.paper .epb-flag{line-height:31px;border-bottom:1px dotted #d4e0e7;color:#39566c;font-size:13.5px}
.paper .epb-flag strong{color:#122f46}
.paper .epb-table{width:100%;border:0;border-collapse:collapse;min-width:0;table-layout:fixed;font-size:13.5px}
.paper .epb-table :is(th,td){background:#fff;text-align:right;border:0;border-bottom:1px solid #dce7ed;padding:7px 5px;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#122f46;font-size:13.5px;font-weight:400;letter-spacing:normal;text-transform:none;position:static}
.paper .epb-table th{font-weight:700;color:#39566c;font-size:12.5px;background:#eff5f8}
.paper .epb-table :is(th,td):first-child{text-align:left;width:32%}
.paper .epb-note{font-size:13px;color:#3b596d;line-height:1.5;margin-top:16px}
.paper .epb-end{font-size:13px;border-top:2px solid #067b73;font-weight:700;color:#10625f;margin-top:auto;padding-top:11px}
</style>
<div class="epb-row epb-line">
<div class="epb-brand"><svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#067b73"/><path d="M5 17h5l3-9 5 16 3-10 2 3h4" stroke="white" fill="none" stroke-width="2.2" stroke-linejoin="round"/></svg>EpiWatch <span style="color:#067b73">Ethiopia</span></div>
<div class="epb-badge">${t('Draft','ረቂቅ')} · ${origin}${model.sourceVersion?' · '+model.sourceVersion:''}</div>
</div>
<div class="epb-row">
<div class="epb-title" role="heading" aria-level="2">${title}</div>
<div style="text-align:right;color:#39566c;font-size:13px">${scope}<br><strong style="font-size:15px;color:#122f46">${esc(period)}</strong></div>
</div>
<div class="epb-scope"><strong>${esc(place)}</strong> &nbsp; / &nbsp; ${esc(conditionName)}</div>
<div class="epb-group"><strong>${frequency}</strong> · ${t('This summary sends no immediate notifications.','ይህ ማጠቃለያ አስቸኳይ ማሳወቂያ አይልክም።')}</div>
<div class="epb-stat">
${kpi(label,n(now.cases),deathOnly?t('Total for the period','የወቅቱ ድምር'):t(n((now.target||now).valid)+' usable reports',n((now.target||now).valid)+' ጥቅም ላይ የዋሉ ሪፖርቶች'))}
${deathOnly?kpi(t('Usable reports','ጥቅም ላይ የዋሉ ሪፖርቶች'),n(now.valid),t('With valid counts','ትክክለኛ ቁጥር ያላቸው')):kpi(t('Reported deaths','የተመዘገበ ሞት'),n(now.deaths),t('From usable reports','ጥቅም ላይ ከዋሉ ሪፖርቶች'))}
${kpi(complete,pct(now.completeness),t(n(now.received)+' of '+n(now.expected)+' received','ከ'+n(now.expected)+' ውስጥ '+n(now.received)+' ደርሰዋል'))}
${kpi(timely,pct(now.timeliness),t(n(now.ontime)+' of '+n(now.expected)+' on time','ከ'+n(now.expected)+' ውስጥ '+n(now.ontime)+' በወቅቱ ደርሰዋል'))}
</div>
<div class="epb-body">${summary()}</div>
<div class="epb-panel">
<div><div class="epb-heading">${t(label+' by week',cases+' በየሳምንቱ')}</div>${chart()}<div style="color:#456278;font-size:12px;text-align:right">${series.length>1 ? esc(series[0].week)+' – '+esc(series[series.length-1].week) : esc(series[0]?.week || '')}</div></div>
<div class="epb-count"><div class="epb-heading">${t('Standard checks','መደበኛ ምርመራዎች')}</div>
${[['Missing','Missing reports','ያልደረሱ ሪፖርቶች'],['Late','Late reports','ዘግይተው የደረሱ'],['Duplicate','Duplicates','የተደጋገሙ'],['Inconsistent','Inconsistent counts','የማይጣጣሙ ቁጥሮች'],['Outlier','Unusual counts','ያልተለመዱ ቁጥሮች']].map(([key,en,amLabel])=>`<div class="epb-row epb-flag">${t(en,amLabel)}<strong>${n(flags[key]??0)}</strong></div>`).join('')}
</div>
</div>
<div class="epb-heading">${geo?t(label+' by area',cases+' በአካባቢ'):t('Recent weeks','የቅርብ ሳምንታት')} <span style="font-weight:400;font-size:13px;color:#456278"> · ${geo?t(`${detail.length} of ${groups.length} areas`,`ከ${groups.length} አካባቢዎች ${detail.length}`):t('Latest first','ከቅርቡ ጀምሮ')}</span></div>
<table class="epb-table"><thead><tr>${[geo?t('Area','አካባቢ'):t('Week','ሳምንት'),cases,...(deathOnly?[]:[deaths]),complete,timely].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>
${detail.map(r=>`<tr><td>${esc(geo?r.name:r.week)}</td>${cell(r.cases)}${deathOnly?'':cell(r.deaths)}<td>${pct(r.completeness)}</td><td>${pct(r.timeliness)}</td></tr>`).join('')}
</tbody></table>
<div class="epb-note"><strong>${t('Reading the figures.','የቁጥሮቹ ትርጉም።')}</strong>
${aggregate?t('Totals exclude the separate maternal and perinatal death indicators. Select either to see its counts. Quality checks include all selected national indicators.','ድምሩ የእናቶችንና በወሊድ ዙሪያ የሚከሰትን የሕፃናት ሞት የሚያሳዩ ሁለት የተለዩ አመልካቾችን አያካትትም። ቁጥራቸውን ለማየት ለየብቻ ይምረጡ። የጥራት ምርመራው ሁሉንም የተመረጡ ብሔራዊ አመልካቾች ያካትታል።'):group==='Supplementary'?t('This supplementary indicator is separate from the national set.','ይህ ተጨማሪ አመልካች ከብሔራዊ ዝርዝሩ ውጭ ነው።'):t('Each report covers one indicator, area and week.','አንድ ሪፖርት አንድ አመልካች፣ አንድ አካባቢና አንድ ሳምንት ይመለከታል።')}
${t('Totals omit unusable counts. A dash means unavailable. Flags can overlap.','የማይጠቅሙ ቁጥሮች ከድምሩ ውጭ ናቸው። ሰረዝ መረጃ አለመኖሩን ያሳያል። አንድ ሪፖርት ብዙ የጥራት ችግሮች ሊኖሩት ይችላሉ።')}
${simulated?t('Simulated figures are illustrative and provide no evidence of actual surveillance coverage.','የማሳያ ቁጥሮቹ ትክክለኛውን የክትትል ሽፋን አያሳዩም።'):t('Counts do not measure population risk.','ቁጥሮቹ የሕዝቡን የመታመም እድል አያሳዩም።')}
</div>
<div class="epb-row epb-end"><span>${t('Independent research demo. Do not use for operational decisions.','ገለልተኛ የምርምር ማሳያ። ለተግባራዊ ውሳኔ አይጠቀሙበት።')}</span><span>${origin}</span></div>
</article>`;
}


let core=[],directoryFilter='',queryText='',directoryRows=[],conditionStats=new Map()
const national=()=>core.length>1?ALL:core[0]||available[0]
const openNames=()=>condition===ALL?core:[condition]
const selectedRows=w=>rowsOf(w,openNames())
const reviewKey=r=>r.id??r.original??r
function rowsOf(w,names,matches=current){
if(demo)return raw.rowsFor(w,names,matches)
const chosen=new Set(names)
return (byWeek.get(w)||[]).filter(r=>matches(r)&&chosen.has(r.condition))
}
function collect(span,names,field,brief=false,matches=current){
if(demo)return brief?{now:raw.statsFor(span,names,matches)}:raw.summary(span,names,matches,field)
const slice=span.flatMap(w=>rowsOf(w,names,matches))
const now=Engine.stats(slice)
if(brief)return {now}
const groups=field?[...group(slice,field)].map(([name,list])=>({name,...Engine.stats(list)})):[]
const totals=Object.fromEntries(flags.map(k=>[k,0]))
for(const r of slice)for(const f of r.flags)totals[f]++
return {now,groups,flags:totals}
}
function rollup(span,brief=false,path=area){
const field=fields[path.length],names=openNames()
const matches=path===area?current:p=>path.every((v,i)=>p[fields[i]]===v)
const out=collect(span,names,field,brief,matches)


if(condition===ALL&&names.some(isDeath)){
const deaths=collect(span,names.filter(isDeath),field,brief,matches)
function exclude(a,d){
const target={}
for(const k of ['expected','received','valid','ontime','flagged'])target[k]=a[k]-(d?.[k]||0)
for(const k of ['cases','deaths'])target[k]=a[k]=target.valid?a[k]-(d?.[k]||0):null
target.completeness=target.expected?target.received*100/target.expected:null
target.timeliness=target.expected?target.ontime*100/target.expected:null
a.target=target
}
exclude(out.now,deaths.now)
if(!brief){
const mortality=new Map(deaths.groups.map(g=>[g.name,g]))
for(const g of out.groups)exclude(g,mortality.get(g.name))
}
}
return out
}
function displayName(c){
const a=c.aliases.find(x=>/^[A-Z]{2,5}$/.test(x))
return c.name+(a?' ('+a+')':'')
}
function conditionMenu(){
const make=(key,label)=>`<option value="${esc(key)}" ${condition===key?'selected':''}>${esc(label)}</option>`
const opt=['Immediate','Weekly','Supplementary'].map(group=>{
const items=catalogue.filter(c=>c.group===group&&available.includes(c.name)).sort((a,b)=>a.name.localeCompare(b.name))
return items.length?`<optgroup label="${group} · ${items.length}">${items.map(c=>make(c.name,displayName(c))).join('')}</optgroup>`:''
}).join('')
return `<label class="pick conditionPick" title="${esc(model.meta.name)}">${icon('Activity','lead')}<select aria-label="Condition" id="condition">${core.length>1?make(ALL,'All priorities · reporting quality ('+core.length+')'):''}${opt}</select>${icon('ChevronDown')}</label>`
}
function cue(){
const m=model.meta
if(view==='conditions')return ''
if(condition===ALL)return `<div class="condition-note"><span>${icon('Layers')}${core.length} national priority indicators · Reporting quality across all priorities; counts are shown separately for each indicator.</span>${btn('conditions','Browse conditions '+icon('ArrowRight'),'','link')}</div>`
const detail=m.group==='Immediate'?'Immediate notification · Weekly summary only. No alerts are sent.':m.group==='Weekly'?'Weekly reporting':m.detail==='VHF detail'?'Immediate notification · Part of viral hemorrhagic fever. Shown separately and excluded from national totals.':m.detail+' · Supplementary series, excluded from national totals.'
return `<div class="condition-note"><span>${icon('Activity')}<strong>${esc(m.name)}</strong></span><span>${detail}</span></div>`
}
function choices(){
conditionStats=new Map(collect([week],available,'condition').groups.map(x=>[x.name,x]))
return `<section class="panel directory"><div class="between viewhead"><h2>Browse conditions</h2>${btn('help','Sources & definitions','BookOpen','link')}</div>
<p class="muted">EPHI lists 22 categories for immediate notification and 14 for weekly reporting. Supplementary indicators appear separately. This demo shows weekly summaries and sends no notifications.</p>
<p class="ew-registry">${btn('registry','Indicator register & reporting calendar','CalendarDays','link')}</p><div class="directorybar"><label class="find">${icon('Search')}<input type="search" id="findCondition" aria-label="Search conditions" placeholder="Search in English, አማርኛ or by abbreviation" value="${esc(queryText)}"></label>
<div class="tabs">${['','Immediate','Weekly','Supplementary'].map((key,i)=>btn('catalog-'+key,(key||'All')+' · '+catalogue.filter(c=>(!key||c.group===key)&&available.includes(c.name)).length,'',directoryFilter===key?'selected':'',`aria-pressed="${directoryFilter===key}"`)).join('')}</div></div>
<div id="entries"></div>
<p class="hint line">The count column shows cases, events or deaths according to the indicator. A dash means no usable count. Some surveillance categories overlap. Do not sum the rows to estimate illness or mortality.</p></section>`
}
const directoryColumns=[['name','Condition or event'],['group','Reporting group'],['cases','Count'],['completeness','Completeness'],['timeliness','Timeliness'],['flagged','Standard checks']]
let directoryKey='name',directoryDesc=false
function resetDirectorySort(){directoryKey='name';directoryDesc=false}
function sortDirectory(key){
if(!directoryColumns.some(([k])=>k===key))return
directoryDesc=directoryKey===key?!directoryDesc:key==='cases'||key==='flagged'
directoryKey=key
const offset=$('#entries .scroll')?.scrollLeft
filterDirectory()
const scroll=$('#entries .scroll')
if(scroll&&offset!=null)scroll.scrollLeft=offset
$('[data-act="dirsort-'+key+'"]')?.focus({preventScroll:true})
}
function directoryCompare(a,b){
const value=c=>{
if(directoryKey==='name'||directoryKey==='group')return c[directoryKey]
const stats=conditionStats.get(c.name)
return stats?.expected?stats[directoryKey]:null
}
const x=value(a),y=value(b)

const order=x==null||y==null?Number(x==null)-Number(y==null):
(directoryDesc?-1:1)*(typeof x==='string'?x.localeCompare(y):x-y)
return order||a.name.localeCompare(b.name)
}
function filterDirectory(){
const q=normalized(queryText)
directoryRows=catalogue.filter(c=>available.includes(c.name)&&(!directoryFilter||c.group===directoryFilter)&&[c.name,c.am,c.detail,...c.aliases].some(v=>normalized(v).includes(q))).sort(directoryCompare)
const head=directoryColumns.map(([key,label])=>{
const active=directoryKey===key,dir=directoryDesc?'descending':'ascending'
const arrow='<span aria-hidden="true">'+(active?(directoryDesc?'↓':'↑'):'↕')+'</span>'
return '<th scope="col"'+(active?' aria-sort="'+dir+'"':'')+'>'+btn('dirsort-'+key,label+arrow,'','')+'</th>'
}).join('')
const rows=directoryRows.map(c=>{
const s=conditionStats.get(c.name)||Engine.stats([])
const color=c.group==='Immediate'?'#7a489d':c.group==='Weekly'?'#007367':'#536c80'
return `<tr><td>${btn('choose-'+c.number,esc(displayName(c))+' '+icon('ChevronRight'),'','link')}<small lang="am">${esc(c.am)}</small></td>
<td><span class="pill" style="--tone:${color}">${c.group}</span>${c.detail?`<small>${esc(c.detail)}</small>`:''}</td>
<td><b>${n(s.cases)}</b><small>${c.kind==='death'?'deaths':c.kind==='event'?'events':'cases'}</small></td><td>${pct(s.completeness)}</td><td>${pct(s.timeliness)}</td>
<td>${s.flagged?btn('issues-'+c.number,n(s.flagged)+' flagged','','link','aria-label="Review '+esc(c.name)+' flags"'):s.expected?'0 flagged':'–'}</td><td>${btn('sheet-'+c.number,'Bulletin','FileText','link','aria-label="Generate '+esc(c.name)+' bulletin"')}</td></tr>`
}).join('')
$('#entries').innerHTML=`<div class="hint dir-result" role="status">${directoryRows.length} of ${available.length} conditions · ${esc(locationName())} · ${week}</div>`+(rows?`<div class="scroll"><table class="grid" aria-label="Conditions and events"><thead><tr>${head}<th scope="col">Report</th></tr></thead><tbody>${rows}</tbody></table></div>`:`<div class="empty">No matching conditions. ${btn('catalog-','Clear search and filters','','link')}</div>`)
}
function exportConditions(){
save('conditions.csv',csvRows([['Source','Week','Scope','Condition','Amharic','Reporting group','Type','Count','Expected','Received','On time','Completeness %','Timeliness %','Flagged'],...directoryRows.map(c=>{
const s=conditionStats.get(c.name)
return [demo?(typeof variedReporting!=='undefined'&&variedReporting?'Simulation (varied reporting)':'Simulation'):'Local CSV',week,locationName(),c.name,c.am,c.group,c.kind,s?.cases,s?.expected,s?.received,s?.ontime,s?.completeness?.toFixed(2),s?.timeliness?.toFixed(2),s?.flagged]})]))
}
function dictionary(){
save('condition-dictionary.csv',csvRows([['Condition','Amharic','Reporting group','Source category','Type','Aliases'],...catalogue.map(c=>[c.name,c.am,c.group,c.detail||'PHEM Table 4.1 item '+c.number,c.kind,c.aliases.join(' | ')])]))
}
function example(){
const ex=simulator(unitList.slice(0,3),catalogue,Engine)
return ex.weeks.flatMap(w=>ex.rowsFor(w,null))
}


function forecastSeries(series) {
const input=Array.isArray(series)?series:[]
const history=input.length,last=history-1
const method='Direct ridge regression · standardized inputs · λ = 4'
const keys=['latest','momentum','mean4','lag4','completeness','timeliness']
const labels=['Latest count','One-week change','Four-week mean','Count four weeks earlier','Reporting completeness','Reporting timeliness']
const p=keys.length,lambda=4,weekMs=7*86400000
const mean=arr=>arr.reduce((sum,x)=>sum+x,0)/arr.length
function thursday(year){
const d=new Date(Date.UTC(year,0,4))
return d.getTime()+(4-(d.getUTCDay()||7))*86400000
}
function stamp(name) {
const m=/^(\d{4})-W(\d{2})$/.exec(name)
if(!m||+m[1]<1900||+m[2]<1)return NaN
const time=thursday(+m[1])+(+m[2]-1)*weekMs
return new Date(time).getUTCFullYear()===+m[1]?time:NaN
}
const dates=input.map(s=>stamp(s?.week))
function future(h) {
const t=dates[last]+h*weekMs
if(!Number.isFinite(t))return ''
const y=new Date(t).getUTCFullYear()
return y+'-W'+String(1+(t-thursday(y))/weekMs).padStart(2,'0')
}
const valid=input.map(r=>!!r&&Number.isSafeInteger(r.cases)&&r.cases>=0&&
Number.isSafeInteger(r.expected)&&r.expected>0&&
Number.isSafeInteger(r.valid)&&r.valid<=r.expected&&r.valid/r.expected>=.6&&
Number.isFinite(r.completeness)&&r.completeness>=60&&r.completeness<=100&&
Number.isFinite(r.timeliness)&&r.timeliness>=0&&r.timeliness<=r.completeness)
const usable=valid.filter(Boolean).length
const latest=valid[last]?input[last].cases:null
const baseline=history>=4&&valid.slice(-4).every(Boolean)?mean(input.slice(-4).map(r=>r.cases)):null
const meta={method,history,usable,baseline,latest}
function skip(h,reason){return {ok:false,h,week:future(h),reason}}
function stop(reason){return {...meta,ok:false,reason,results:[1,2,3,4].map(h=>skip(h,reason))}}
if(dates.some((t,i)=>!Number.isFinite(t)||(i>0&&t-dates[i-1]!==weekMs)))
return stop('Use consecutive ISO weeks in date order, including weeks with missing reports.')
if(history<24)return stop('At least 24 weeks of history are needed. Choose a later week or add earlier reports.')
if(usable<18)return stop('Fewer than 18 weeks have usable counts and at least 60% valid reports.')
if(!valid.slice(-5).every(Boolean))return stop('Each of the last five weeks needs a usable count and at least 60% valid reports.')
const counts=input.filter((_,i)=>valid[i]).map(r=>r.cases)
if(counts.every(y=>y===counts[0]))return stop('The usable counts are constant. A trend cannot be learned from this series.')
if(counts.filter(x=>x>0).length<8||input.slice(-8).filter((r,i)=>valid[history-8+i]&&r.cases>0).length<2)
return stop('Too few nonzero weeks. At least eight are needed overall and two in the last eight weeks.')
const features=input.map((r,i)=>{
if(i<4||!valid.slice(i-4,i+1).every(Boolean))return null
return [r.cases,r.cases-input[i-1].cases,
mean(input.slice(i-3,i+1).map(a=>a.cases)),input[i-4].cases,r.completeness,r.timeliness]
})


function solve(A,b) {
const y=[],coeff=[]
for(let i=0;i<p;i++) {
for(let j=0;j<=i;j++) {
let v=A[i][j]
for(let k=0;k<j;k++)v-=A[i][k]*A[j][k]
A[i][j]=i===j?Math.sqrt(v):v/A[j][j]
}
let v=b[i]
for(let k=0;k<i;k++)v-=A[i][k]*y[k]
y[i]=v/A[i][i]
}
for(let i=p-1;i>=0;i--) {
let v=y[i]
for(let k=i+1;k<p;k++)v-=A[k][i]*coeff[k]
coeff[i]=v/A[i][i]
}
return coeff
}
function fitAt(h,cut) {
const x=features[cut]
if(!x)return null
const pairs=[]
for(let i=4;i+h<=cut;i++){
if(features[i]&&valid[i+h])pairs.push({x:features[i],y:input[i+h].cases})
}
if(pairs.length<12||pairs.every(a=>a.y===pairs[0].y))return null
const intercept=mean(pairs.map(a=>a.y))
const center=x.map((_,i)=>mean(pairs.map(a=>a.x[i])))
const sd=x.map((_,i)=>{
if(pairs.every(a=>a.x[i]===pairs[0].x[i]))return 0
return Math.sqrt(mean(pairs.map(a=>(a.x[i]-center[i])**2)))
})
const standardize=v=>v.map((value,i)=>sd[i]?(value-center[i])/sd[i]:0)
const A=x.map((_,i)=>x.map((_,j)=>i===j?lambda:0)),b=x.map(()=>0)
for(const pair of pairs){
const z=standardize(pair.x)
for(let i=0;i<p;i++){
b[i]+=z[i]*(pair.y-intercept)
for(let j=0;j<=i;j++)A[i][j]+=z[i]*z[j]
}
}
const beta=solve(A,b),now=standardize(x)
const factors=keys.map((key,i)=>({key,label:labels[i],value:x[i],mean:center[i],contribution:beta[i]*now[i]}))
const prediction=factors.reduce((a,f)=>a+f.contribution,intercept)
return {prediction,intercept,factors,train:pairs.length}
}
function horizon(h) {
const current=fitAt(h,last)
if(!current)return skip(h,'This horizon needs at least 12 complete training pairs with varying targets.')
const {prediction}=current
if(!Number.isFinite(prediction)||prediction<0)
return skip(h,'The model returned an implausible count. No estimate is shown for this horizon.')
const errors=[]


for(let t=history-12;t<history;t++){
if(!valid[t])continue
const origin=t-h,fit=fitAt(h,origin)
if(!fit||!Number.isFinite(fit.prediction))continue
errors.push({origin:input[origin].week,week:input[t].week,actual:input[t].cases,
prediction:fit.prediction,naive:input[origin].cases})
}
if(errors.length<6)return skip(h,'Too few historical comparisons. Six eligible tests in the latest 12 weeks are required.')
const abs=errors.map(e=>Math.abs(e.actual-e.prediction)).sort((a,b)=>a-b)
const mae=mean(abs),naiveMae=mean(errors.map(e=>Math.abs(e.actual-e.naive)))
const radius=errorRadius(abs)
return {ok:true,h,week:future(h),reason:'',...current,
low:Math.max(0,prediction-radius),high:prediction+radius,radius,
change:prediction-baseline,changePct:baseline?100*(prediction-baseline)/baseline:null,
errors,tests:errors.length,mae,naiveMae,beatsNaive:mae<naiveMae}
}
const results=[1,2,3,4].map(horizon),ok=results.some(e=>e.ok)
return {...meta,ok,reason:ok?'':results[0].reason,results}
}
// One rule for every forecast range. A new error is as likely to land in any gap
// between past ones, so k tests need rank .8(k+1), not .8k. With six to eight
// tests that is the largest past error.
function errorRadius(errors){
const sorted=[...errors].sort((a,b)=>a-b)
return sorted[Math.min(sorted.length,Math.ceil((sorted.length+1)*4/5))-1]
}

function narrative(model, am=false) {
const {now:s,prev:p,groups=[],meta={},forecast:f}=model, t=(en,et)=>am?et:en
const finite=Number.isFinite, out=[]
const add=(key,title,text,evidence)=>out.push({key,title,text,evidence})
const sign=x=>x>0?'+':x<0?'−':''
const signed=x=>(Math.abs(x)>=.5?sign(x):'')+n(Math.abs(x))
const movementLabel=x=>Math.abs(x)<.5?t(x>0?'up by less than 1':'down by less than 1',x>0?'ከ1 በታች ጨምሯል':'ከ1 በታች ቀንሷል'):signed(x)
const measure=meta.kind==='death'?t('Reported deaths','የተመዘገበው የሞት ብዛት'):
meta.kind==='event'?t('Reported events','የተመዘገቡ ክስተቶች ብዛት'):
meta.kind==='aggregate'?t('Cases and events','የሕመምና የክስተት ብዛት'):
t('Reported cases','የተመዘገበው የሕመም ብዛት')
const hasCount=r=>!!r?.valid&&finite(r.cases)
const w=model.windowSize||1, priorW=model.previousWindowSize||w
const adjusted=!!p && w!==priorW, unit=adjusted?w:1,priorUnit=adjusted?priorW:1
const period=model.period||'', prior=model.previousPeriod||t('Previous period','ያለፈው ወቅት')
const comparable=hasCount(p)&&hasCount(s)
const label=t('Deaths','የሞት ብዛት')
function movement(name,key){
const before=p[key]/priorUnit, after=s[key]/unit, diff=after-before
if(!diff)return t(`${name} remained at ${n(after)}.`,`${name} በ${n(after)} ላይ እንደነበረ ቆይቷል።`)
if(Math.abs(diff)<.5||n(before)===n(after))return t(`${name} ${diff>0?'rose':'fell'} by less than 1 per week.`,`${name} በሳምንት ከ1 በታች ${diff>0?'ጨምሯል':'ቀንሷል'}።`)
const rate=before>0?diff*100/before:null
const change=' ('+signed(diff)+(finite(rate)?', '+(Math.abs(rate)<.05?t('under 0.1%','ከ0.1% በታች'):sign(rate)+pct(Math.abs(rate))):'')+')'
return t(`${name} ${diff>0?'rose':'fell'} from ${n(before)} to ${n(after)}${change}.`,
`${name} ከ${n(before)} ወደ ${n(after)} ${diff>0?'ጨምሯል':'ቀንሷል'}${change}።`)
}
const total=r=>hasCount(r)?n(r.cases)+(meta.kind==='death'||!finite(r.deaths)?'':t(` and ${n(r.deaths)} ${r.deaths===1?'death':'deaths'}`,`፣ ሞት ${n(r.deaths)}`)):t('No usable count','ቁጥር የለም')
let observed
if(!hasCount(s))observed=t('No usable count is available. A missing count cannot be read as zero.','ጥቅም ላይ የሚውል ቁጥር የለም። ያልደረሰ መረጃ እንደ ዜሮ አይቆጠርም።')
else if(!comparable){
const deaths=meta.kind==='death'||!finite(s.deaths)?'':t(` Deaths totaled ${n(s.deaths)}.`,` የሞት ብዛት ${n(s.deaths)} ነው።`)
observed=t(`${measure} totaled ${n(s.cases)}.${deaths} No previous count is available for comparison.`,
`${measure} ${n(s.cases)} ነው።${deaths} ለንጽጽር የሚሆን የቀደመ መረጃ የለም።`)
}else{
const pieces=[movement(measure,'cases')]
if(meta.kind!=='death'&&finite(p.deaths)&&finite(s.deaths))pieces.push(movement(label,'deaths'))
if(adjusted)pieces.unshift(t('The periods differ in length. Figures below compare weekly averages.','የሳምንታት ብዛት ስለሚለያይ ንጽጽሩ በሳምንታዊ አማካይ ላይ የተመሠረተ ነው።'))
observed=pieces.join(' ')
}
const z=model.match
if(comparable&&z)observed+=' '+matchCaption(z,am)
const traced=(period,r,w)=>period+' ('+n(w)+t(w===1?' week':' weeks',' ሳምንት')+') · '+total(r)
add('counts',t('Reported totals','የተመዘገቡ ቁጥሮች'),observed,
[comparable?traced(prior,p,priorW):'',traced(period,s,w)].filter(Boolean).join(' → ')+
(z?t(' · Current only '+n(z.joined)+' · Previous only '+n(z.lost)+(z.partial?' · Gaps '+n(z.partial):''),' · በአሁኑ ብቻ '+n(z.joined)+' · ባለፈው ብቻ '+n(z.lost)+(z.partial?' · ክፍተት '+n(z.partial):'')):'')+
(s.target?t(' · '+n(s.target.valid)+' contributing reports',' · ለድምሩ ያገለገሉ ሪፖርቶች '+n(s.target.valid)):''))


const usable=r=>r?.expected&&finite(r.valid)?r.valid*100/r.expected:0
const pp=key=>{
if(!p?.expected||!finite(p[key])||!finite(s[key]))return ''
const difference=s[key]-p[key]
return Math.abs(difference)<.05?t(' (≈0.0 percentage points)',' (≈0.0 የመቶኛ ነጥብ)'):
' ('+sign(difference)+decimal(Math.abs(difference))+t(' percentage points)',' የመቶኛ ነጥብ)')
}
const qa=s.expected?t(
`Completeness was ${pct(s.completeness)}${pp('completeness')}. On-time reporting was ${pct(s.timeliness)}${pp('timeliness')}.`,
`የሪፖርት ሙሉነት ${pct(s.completeness)}${pp('completeness')} ነው። በወቅቱ የደረሱ ሪፖርቶች ድርሻ ${pct(s.timeliness)}${pp('timeliness')} ነው።`)
:t('No reports were expected for this selection.','ለዚህ ምርጫ የሚጠበቅ ሪፖርት የለም።')
const caution=s.expected&&(usable(s)<100||(p&&usable(p)<100))
?t(' Missing or excluded reports can affect comparisons.',' ያልደረሱ ወይም ከስሌት ውጭ የሆኑ ሪፖርቶች ንጽጽሩን ሊያዛቡ ይችላሉ።'):''
const qaEvidence=r=>t(`${n(r.received)}/${n(r.expected)} received · ${n(r.ontime)}/${n(r.expected)} on time`,
`ከ${n(r.expected)} ውስጥ ${n(r.received)} ደርሰዋል፣ ከ${n(r.expected)} ውስጥ ${n(r.ontime)} በወቅቱ ደርሰዋል`)
const gaps=t(`${n(s.expected-s.received)} missing · ${n(s.received-s.valid)} excluded`,`ያልደረሱ ${n(s.expected-s.received)} · ከስሌት ውጭ ${n(s.received-s.valid)}`)
add('quality',t('Reporting quality','የሪፖርት ጥራት'),qa+caution,
(p?.expected?qaEvidence(p)+' → ':'')+qaEvidence(s)+' · '+gaps)

const matched=groups.filter(r=>hasCount(r)&&hasCount(r.prev)&&usable(r.target||r)>=80&&usable(r.prev?.target||r.prev)>=80)
if(matched.length){
const diffs=matched.map(r=>({name:r.name,before:r.prev.cases/priorUnit,after:r.cases/unit,
change:r.cases/unit-r.prev.cases/priorUnit})).sort((a,b)=>Math.abs(b.change)-Math.abs(a.change))
const top=diffs.filter(x=>x.change!==0).slice(0,2)
const pair=top.map(x=>x.name+' ('+(n(x.before)===n(x.after)?'':n(x.before)+' → '+n(x.after)+', ')+movementLabel(x.change)+')')
const subject=adjusted?t('weekly average','ሳምንታዊ አማካይ'):t('total','ድምር')
const geo=top.length?t(`Among the ${n(matched.length)} comparable ${matched.length===1?'area':'areas'} (out of ${n(groups.length)}), the largest ${top.length===1?'absolute change':'absolute changes'} in the ${subject} occurred in ${pair.join(' and ')}.`,
`ከ${n(groups.length)} አካባቢዎች ለንጽጽር ብቁ በሆኑት ${n(matched.length)} ውስጥ በ${subject} ላይ ትልቁ ለውጥ የታየው በ${pair.join(' እና በ')} ነው።`):
t('The count was unchanged in all comparable areas.','ለንጽጽር ብቁ በሆኑ አካባቢዎች ሁሉ ቁጥሩ አልተለወጠም።')
add('areas',t('Area comparison','የአካባቢዎች ንጽጽር'),geo,t(
`${measure} · ${n(matched.length)} of ${n(groups.length)} areas had at least 80% usable reports in both periods.`,
`${measure} · ከ${n(groups.length)} አካባቢዎች ${n(matched.length)} በሁለቱም ወቅቶች ቢያንስ 80% ጥቅም ላይ የዋሉ ሪፖርቶች ነበሯቸው።`))
}else{
const labels={Inconsistent:t('inconsistent','የማይጣጣሙ'),Duplicate:t('duplicate','የተደጋገሙ'),Outlier:t('unusual','ያልተለመዱ'),Missing:t('missing','ያልደረሱ'),Late:t('late','ዘግይተው የደረሱ')}
const issues=Object.entries(model.flags||{}).filter(([k,v])=>labels[k]&&v>0).sort((a,b)=>b[1]-a[1]).slice(0,2)
const text=!model.previous?.length?t('Area comparison unavailable: no preceding reporting period.','የአካባቢ ንጽጽር አይገኝም፦ ቀዳሚ የሪፖርት ወቅት የለም።'):groups.length?t('No area had usable counts and at least 80% usable reports in both periods.','በሁለቱም ወቅቶች ለንጽጽር የሚያገለግል ቁጥርና ቢያንስ 80% ተቀባይነት ያላቸው ሪፖርቶች ያሉት አካባቢ የለም።'):
s.flagged?t(`Review flagged reports in ${model.place}. A flag alone does not establish a reporting error.`,`በ${model.place} ውስጥ ለግምገማ የተለዩትን ሪፖርቶች ይመርምሩ። ምልክቱ ብቻ ስህተት መኖሩን አያረጋግጥም።`):
t('No reports were flagged in this selection.','ከተመረጡት ሪፖርቶች መካከል ለግምገማ የተለየ የለም።')
add('areas',t('Review notes','የግምገማ ማስታወሻ'),text,
[t(`${n(s.flagged)} flagged reports`,`ለግምገማ የተለዩ ሪፖርቶች ${n(s.flagged)}`),...issues.map(([k,v])=>labels[k]+' '+n(v))].join(' · '))
}

const h=f?.results?.find(x=>x.h===1)
if(f?.ok&&h?.ok&&[h.prediction,h.low,h.high,f.baseline,h.mae,h.naiveMae,h.tests].every(finite)){
const strongest=(h.factors||[]).filter(x=>x.label&&finite(x.contribution)&&Math.abs(x.contribution)>=.5)
.sort((a,b)=>Math.abs(b.contribution)-Math.abs(a.contribution))[0]
const names={latest:'የመጨረሻው ሳምንት ቁጥር',momentum:'የአንድ ሳምንት ለውጥ',mean4:'የአራት ሳምንታት አማካይ',lag4:'ከአራት ሳምንት በፊት የነበረው ቁጥር',completeness:'የሪፖርት ሙሉነት',timeliness:'ሪፖርት በወቅቱ መድረሱ'}
const text=t(`For ${h.week}, the model estimates ${n(h.prediction)} ${measure.toLowerCase()} compared with a four-week average of ${n(f.baseline)}. The indicative range is ${n(h.low)}–${n(h.high)}.`,
`ለ${h.week} ሞዴሉ የሚተነብየው ${measure} ${n(h.prediction)} ነው። የቅርብ አራት ሳምንታት አማካይ ${n(f.baseline)} ነው። አመላካች የግምት ክልሉ ${n(h.low)}–${n(h.high)} ነው።`)
const factor=strongest?t(` ${strongest.label} contributed most relative to the training mean (${signed(strongest.contribution)}). This association does not establish a cause.`,
` ሞዴሉን ለማሠልጠን ከዋለው መረጃ አማካይ አንጻር ትልቁ አስተዋጽኦ ያለው ${names[strongest.key]||strongest.label} ነው (${signed(strongest.contribution)})። ይህ ግንኙነት መንስኤን አያረጋግጥም።`):''
const caution=h.mae>=h.naiveMae?t(' In past tests the model did no better than repeating the last count.',
' በቀድሞ መረጃ በተደረገው ሙከራ ሞዴሉ የመጨረሻውን ቁጥር ከመድገም የተሻለ ውጤት አላሳየም።'):''
add('forecast',t('Experimental weekly forecast','የሙከራ ሳምንታዊ ትንበያ'),text+factor+caution,
t(`Mean absolute error over ${n(h.tests)} historical tests · model ${n(h.mae)} · repeating the last count ${n(h.naiveMae)}.`,
`በቀድሞ መረጃ በተደረጉ ${n(h.tests)} ሙከራዎች አማካይ የስህተት መጠን · ሞዴሉ ${n(h.mae)} · የቀደመውን ቁጥር መድገም ${n(h.naiveMae)}።`))
}
return out
}


function detectPatterns(history) {
if (!history || history.length < 9) return null

for(let i=history.length-1;i>=Math.max(0,history.length-13);i--){
if(history[i]?.outside){
history=history.slice(i+1)
if(history.length<9)return null
break
}
}
const end = history.length - 1, start = Math.max(0,end-12), last = history[end]
const blocked = r => !r || !!(r.flags && (r.flags.includes('Duplicate') ||
r.flags.includes('Inconsistent') || r.flags.includes('Outlier')))
const usable = r => !blocked(r) && r.status !== 'Missing' && Number.isFinite(r.cases) && r.cases >= 0
const alert = (reason,title,score,detail) => ({reason,title,score:Math.round(score*100)/100,detail})
if (blocked(last)) return null
const status=last.status

if (status==='Late' || status==='Missing') {
let run=1
while(end-run>=start && history[end-run]?.status===status)run++
if(run>=3) {
const missing=status==='Missing'
return alert(missing?'missing-run':'late-run',missing?'Repeated missing reports':'Repeated late reports',run/3,
'The last '+run+' weekly reports were '+status.toLowerCase()+'. Check the submission history and reporting schedule.')
}
let recent=0, prior=0
for(let i=start;i<=end;i++) if(history[i]?.status==='On time'){
if(i>end-4)recent++;else prior++
}
const n=end-start-3
if(recent<=1 && prior/n>=.8){
return alert('irregular','Reporting has become irregular',(prior/n-recent/4)/.55,
'Only '+recent+' of the last 4 reports arrived on time, compared with '+prior+' of the preceding '+n+'. Check delays and missing submissions.')
}
}
if(!usable(last))return null
if(last.cases>0){
let run=1
while(end-run>=start){
const r=history[end-run]
if(r.cases!==last.cases || r.deaths!==last.deaths || !usable(r))break
run++
}

if(run>=4){
const before=new Set()
for(let i=start;i<=end-run;i++)if(usable(history[i]))before.add(history[i].cases)
if(before.size>=3)return alert('repeat','Repeated values',run/4,
'The same count ('+last.cases+') and deaths ('+last.deaths+') appear for '+run+' consecutive weeks after '+before.size+' distinct earlier counts. Verify the source entries.')
}
}


const previous=history[end-1]
if(!usable(previous) || Math.abs(last.cases-previous.cases)<4)return null
const transform=x=>2*Math.sqrt(x+.375)
const x=transform(last.cases),y=x-transform(previous.cases)
if(Math.abs(y)<1.5)return null
const level=[],change=[],raw=[]
let prev=null
for(let i=start;i<end;i++){
const r=history[i]
if(!usable(r)){prev=null;continue}
const a=transform(r.cases)
if(prev!==null){
level.push(a);change.push(a-prev);raw.push(r.cases)
}
prev=a
}
const size=level.length
if(size<6)return null


function third(a,b,except){
let lo=Infinity,mid=Infinity,hi=Infinity
for(let i=0;i<size;i++){
if(i===except)continue
const dx=level[i]-a,dy=change[i]-b,d=dx*dx+dy*dy*.5
if(d<lo){hi=mid;mid=lo;lo=d}
else if(d<mid){hi=mid;mid=d}
else if(d<hi)hi=d
}
return Math.sqrt(hi)
}
const distance=third(x,y,-1)
if(distance<3.5)return null
const local=[]
for(let i=0;i<size;i++)local.push(third(level[i],change[i],i))
local.sort((a,b)=>a-b)
const baseline=(local[(size-1)>>1]+local[size>>1])/2
const cutoff=Math.max(3.5,2.5*baseline)
if(distance<cutoff)return null
const up=y>0
return alert(up?'rise':'drop',up?'Unusual increase':'Unusual decrease',distance/cutoff,
'The count changed from '+previous.cases+' to '+last.cases+'. Across '+size+' earlier weekly transitions, counts ended between '+Math.min(...raw)+' and '+Math.max(...raw)+'. Neighbor distance '+distance.toFixed(2)+' reached the '+cutoff.toFixed(2)+' review cutoff. Check both weeks against the register.')
}


const qualityScans = new WeakMap()
function applyPatterns(m){
flowSync()
if(m.patternScan)return m
const weeksBack=Math.min(12,raw.weeks.indexOf(week))
let state=qualityScans.get(raw)
if(!state){
const positions=demo?null:new WeakMap()
if(!demo)raw.rows.forEach((r,i)=>positions.set(r,i))
state={positions,week:null,signals:new Map()}
qualityScans.set(raw,state)
}
if(state.week!==week){state.week=week;state.signals.clear()}
const counts={base:m.now.flagged,added:0,total:0,neighbors:0,repeat:0,delivery:0,weeksBack}
if(weeksBack>=8){
m.slice=m.slice.map(r=>{
const id=demo?r.id:state.positions.get(r)
if(!state.signals.has(id)){


const history=demo?raw.historyFor(id):raw.rows.slice(id-weeksBack,id+1)
state.signals.set(id,detectPatterns(history))
}
const pattern=state.signals.get(id)
if(!pattern)return r
counts.total++
if(!r.flags.length)counts.added++
if(pattern.reason==='repeat')counts.repeat++
else if(pattern.reason==='rise'||pattern.reason==='drop')counts.neighbors++
else counts.delivery++
return {...r,flags:[...r.flags,'Pattern'],original:r,pattern}
})
if(counts.total)m.slice.sort((a,b)=>(b.pattern?.score||0)-(a.pattern?.score||0))
}
m.patternScan=counts
m.flags={...m.flags,Pattern:counts.total}
m.now={...m.now,flagged:counts.base+counts.added}
return m
}
function qualityScanPanel(m){
const q=m.patternScan
if(!q||!m.now.expected)return ''
const text=q.weeksBack<8?`Pattern checks require at least eight earlier weeks. Only ${q.weeksBack} available. Standard checks still apply.`:
`${n(q.base)} reports have standard flags. The pattern scan adds ${n(q.added)} more to this queue only. ${n(q.total-q.added)} signals overlap with standard flags.`
return `<section class="pattern-card" aria-label="Pattern analysis">
<div class="pattern-summary"><div><h2>Pattern analysis</h2><p>${text}</p></div>
${q.weeksBack<8?'':`<div class="pattern-stats">${[[q.neighbors,'Unusual shifts'],[q.repeat,'Repeated values'],[q.delivery,'Reporting gaps']].map(([count,label])=>`<div><b>${n(count)}</b><small>${label}</small></div>`).join('')}</div>`}</div>
<details><summary>How the pattern scan works</summary><p>Unusual counts are outliers relative to a recent median. Repeated values are identical positive counts and death totals across four or more consecutive weeks after earlier variation. These checks count distinct signals even if their totals coincide. Each report is compared with up to 12 preceding weeks for the same local unit and condition. A nearest-neighbor model looks for unusual changes across consecutive usable counts. It requires six earlier transitions. Separate rules check four or more repeated positive counts and death totals after earlier variation, runs of three missing or late reports, and sudden drops in on-time reporting.</p>
<p>A roster gap resets the history. A score of 1× meets the review cutoff. Within each priority and due date, stronger pattern scores appear first. Scores are not probabilities. Check the source records before drawing conclusions. Only this review queue includes added pattern flags. Counts, maps and bulletins stay unchanged.</p></details></section>`
}
function qualityEvidence(r){
if(!r.pattern)return ''
const a=r.pattern,rule=a.reason==='rise'||a.reason==='drop'?'Nearest neighbors':'Persistence check'
return `<div class="pattern-reason"><small>${rule} · ${a.score.toFixed(2)}× review cutoff</small><h3>${esc(a.title)}</h3><p>${esc(a.detail)}</p></div>`
}


const flowRoles=['Facility reporter','Woreda supervisor','Zonal reviewer','Regional data steward']
const flowResolutions=['Source correction confirmed','Original entry verified','Submission delay explained','Missing submission explained','Duplicate reconciled']
const flowFilter=[['all','Any status'],['open','Unresolved'],['overdue','Overdue'],['urgent','High priority'],['recheck','Recheck revisions'],['assigned','In follow-up'],['unassigned','Unassigned'],['feedback','Feedback pending'],['done','Closed']]
let flowSource,flowVersion,flowEditing
const flowLedger=new Map()
function flowSync(){
const key=typeof getRevisionKey==='function'?getRevisionKey():''
if(raw!==flowSource||flowVersion?.split('-')[0]!==key.split('-')[0]){
flowLedger.clear();reviewed.clear();flowEditing=null;flowBatch=null;flowIndex=[];flowOwner='';flowPage=0
}
if(flowVersion!==key)qualityScans.delete(raw)
flowSource=raw;flowVersion=key
if(flowLedger.size&&typeof revisionLog!=='undefined'&&revisionLog.length)flowReconcile()
}
function flowIdentity(r){
return r.id??[r.week,r.region,r.zone,r.woreda,r.condition].join('\u001f')
}
function flowSignature(r){
return JSON.stringify([Engine.csv([r.original||r]),r.flags,r.pattern])
}

function flowDay(date=Date.now()){return new Date(+date+10800000).toISOString().slice(0,10)}
function flowPriority(r){
if(r.flags.includes('Inconsistent')||r.flags.includes('Outlier')||r.pattern?.score>=2||r.pattern?.reason==='missing-run')return 0
if(r.flags.includes('Missing')||r.flags.includes('Duplicate')||r.pattern)return 1
return 2
}
function flowItem(r,today){
const task=flowLedger.get(flowIdentity(r)),closed=!!task?.closed,overdue=!!task?.due&&!closed&&task.due<today
const level=r.flags.length?flowPriority(r):1
const priority=['High','Medium','Routine'][level]
const state=closed?'Closed':task?.stale?'Recheck':task?.feedback?'Receipt verified':task?.owner?'In follow-up':task?'Inspected':'Open'
return {r,task,closed,overdue,level,priority,state}
}
function flowList(rows,today){
const stats={open:0,overdue:0,closed:0,assigned:0,due:0,onTime:0,high:0,stale:0}
const list=[],q=search.trim().toLowerCase()
for(const r of rows){


const previous=flowLedger.size&&flowLedger.get(flowIdentity(r))
if(!previous&&flowEditing&&flowEditing.version!==flowVersion&&flowEditing.key===flowIdentity(r)&&flowEditing.signature!==flowSignature(r)){
flowWrite(r,{stale:true,originalFlags:flowEditing.r?.flags?.slice()},'Recheck after source change',new Date())
flowEditing=null
}
else if(!r.flags.length&&!previous)continue
if(previous&&previous.version!==flowVersion){
if(previous.signature!==flowSignature(r)){
flowWrite(r,{stale:true,owner:previous.owner,due:previous.due},'Recheck after source change',new Date())
}else previous.version=flowVersion
}
if(flag&&!r.flags.includes(flag)||q&&!fields.some(k=>r[k].toLowerCase().includes(q)))continue
const item=flowItem(r,today),{task,closed,overdue,level}=item
if(closed)stats.closed++
else {
stats.open++
if(overdue)stats.overdue++
if(task?.stale)stats.stale++
if(task?.owner)stats.assigned++
if(level===0)stats.high++
}
const deadline=task?.firstDue||task?.due
if(deadline&&deadline<=today){
stats.due++
if(task.feedback&&flowDay(task.feedback)<=deadline)stats.onTime++
}
const match=review==='open'||(review==='overdue'&&overdue)||(review==='urgent'&&level===0)||
(review==='recheck'&&task?.stale)||(review==='assigned'&&task?.owner)||
(review==='unassigned'&&!task?.owner)||(review==='feedback'&&task?.owner&&!task.feedback)
if(review==='all'||(closed?review==='done':match))list.push(item)
}
list.sort((a,b)=>a.closed-b.closed||b.overdue-a.overdue||Number(!!b.task?.stale)-Number(!!a.task?.stale)||a.level-b.level||
(a.task?.due||'~').localeCompare(b.task?.due||'~')||(b.r.pattern?.score||0)-(a.r.pattern?.score||0))
return {list,stats}
}
function flowQuality(){
const m=model.now
return `<div class="qstats">${queueFlags.map((f,i)=>btn('flag-'+f,`<div>${pill(f)}</div><div class="big">${n(model.flags[f])}</div><small>${desc[i]}</small>`,'','metric '+(flag===f?'chosen':''),`aria-pressed="${flag===f}"`)).join('')}</div>
${qualityScanPanel(model)}
${rvTimelineButton()}<div id="qflow-backlog"></div>
<section class="panel"><div class="between viewhead ew-flex"><h2>Review queue</h2>${btn('analyze-investigate','Investigate','Search','link')}${btn('help','How checks work','Info','link')}</div>
<p class="muted">${n(m.flagged)} of ${n(m.expected)} reports have at least one flag. ${n(m.received-m.valid)} received reports were excluded from counts.</p>
<div class="row queue-tools"><input type="search" id="search" aria-label="Search places" placeholder="Search by place" value="${esc(search)}">
${pick('flag','Flag',[['','All flags'],...queueFlags.map((f,i)=>[f,flagName[i]])],flag)}
${pick('review','Review status',flowFilter,review)}
${btn('resetQueue','Clear filters','','link')}</div>
<div id="queue"></div>
<p class="hint line">Export a copy before changing datasets. No feedback is sent automatically. Revisions affect only your working copy.</p></section>`
}
function flowQueue(){
flowSync()
const {list,stats:s}=flowList(model.slice,flowDay())
visible=list.map(v=>v.r)
flowPanel()
const teams=new Map()
for(const {r,task,closed} of list)if(!closed&&!task?.owner){const k=flowTeam(r);teams.set(k,(teams.get(k)||0)+1)}
const pages=Math.max(Math.ceil(visible.length/10),1)
page=Math.max(0,Math.min(page,pages-1))
const rows=list.slice(page*10,page*10+10)
$('#queue').innerHTML=`<div class="qflow-stats">
${[['Unresolved',n(s.open)],['High priority',n(s.high)],['Overdue',n(s.overdue)],['Closed',n(s.closed)],['Feedback on time',n(s.onTime)+' / '+n(s.due)]].map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('')}</div>
${s.stale?'<p class="hint qflow-warning">'+n(s.stale)+' revised '+(s.stale===1?'report requires':'reports require')+' a new check. Choose “Recheck revisions” in the status filter.</p>':''}
<details class="qflow-info"><summary>Overdue first · How priority and feedback are measured</summary>
<p>Open tasks past their due date come first. Within each group, revised records take precedence. High priority includes unusable counts, unusual counts, repeated missing reports and pattern scores of at least 2×. Other missing reports, duplicates and patterns come next. Late reports alone are routine. Each group is ordered by due date, then pattern score. Closed tasks appear last.</p>
<p>Totals cover the chosen area, indicator, week, flag and place search across all statuses. Feedback on time uses the original deadline for each task due through today in Ethiopia, including open issues. Reassignment requires a new receipt. Assign a team’s unassigned rows together from the filtered list. Verify each outcome separately. A priority is for data review only. Follow existing urgent notification procedures immediately.</p></details>`+
(rows.length?`<div class="scroll"><table class="grid queue qflow-table"><thead><tr><th>Local unit</th><th>Follow-up</th><th>Priority</th><th>Condition</th><th>Cases / events</th><th>Deaths</th><th>Checks</th></tr></thead><tbody>
${rows.map(({r,task,priority,state,overdue,level,closed},i)=>`<tr>
<td><b>${esc(r.woreda)}</b><small>${esc(r.zone)} · ${esc(r.region)}</small></td>
<td>${btn('inspect-'+(i+page*10),task?state:'Inspect',closed?'CheckCheck':'ChevronRight','link',`aria-label="${esc(task?state:'Inspect')} · ${esc(r.woreda)} · ${esc(r.condition)}"`)}
${!task?.owner&&teams.get(flowTeam(r))>1?`<button type="button" class="link q-team" data-qteam="${i+page*10}" aria-label="Assign ${teams.get(flowTeam(r))} unassigned reports for ${esc(r.woreda)}">Assign ${teams.get(flowTeam(r))} together</button>`:''}
${task?.owner?`<small>${esc(task.owner)}</small><small class="${overdue?'qflow-late':''}">${overdue?'Overdue':'Due'} ${esc(task.due)}</small>`:''}</td>
<td><span class="qflow-prio qp${level}">${priority}</span></td>
<td class="qcondition">${esc(r.condition)}</td><td>${isDeath(r.condition)?'–':n(r.cases)}</td><td>${n(r.deaths)}</td>
<td>${r.flags.map(pill).join(' ')||'<small>Flag cleared</small>'}${r.pattern?`<small class="pattern-rank">${esc(r.pattern.title)} · ${r.pattern.score.toFixed(2)}×</small>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No flagged reports match these filters.</div>')+
`<div class="between pager"><small aria-live="polite">${n(visible.length)} matching reports · Page ${page+1} of ${pages}</small><div class="row">${btn('prev','Previous','ChevronLeft','btn',page?'':'disabled')}${btn('next','Next '+icon('ChevronRight'),'','btn',page+1<pages?'':'disabled')}</div></div>`
$('[data-act="exportFlags"]').disabled=!visible.length
EpiWatchAccessibility.refresh($('#queue'))
}

function flowOutcomes(r){
const a=r.flags,proof=flowProof(r)
if(a.includes('Inconsistent')||a.includes('Duplicate'))return []
if(r.status==='Missing')return [flowResolutions[3]]
return flowResolutions.filter((s,j)=>j===0?!!proof:j===1?!proof:j===2?a.includes('Late'):j===4&&proof?.before.length>1)
}
function flowInspect(i){
const r=visible[i]
if(!r)return
const {state,task:t,closed,priority,level}=flowItem(r,flowDay())
flowEditing={r,i,version:flowVersion,key:flowIdentity(r),signature:flowSignature(r)}
const why={Missing:'Confirm whether the report is still due. Record a zero only if explicitly reported.',Late:'Check the submission date and ask about the delay.',Duplicate:'Compare submissions and confirm which entry to retain.',Inconsistent:isDeath(r.condition)?'Check missing or conflicting death counts. Both fields must agree.':'Reconcile conflicting submissions, blank counts, negative values or deaths above cases.',Outlier:'Check the count against the register and recent weeks.',Pattern:r.pattern?.detail}
const proof=flowProof(r),blocked=r.flags.includes('Inconsistent')||r.flags.includes('Duplicate')
const intro=`${r.woreda} / ${r.zone} / ${r.region} · ${week} · ${r.condition}`
const text=`Please review this weekly submission for ${intro}. ${r.flags.length?r.flags.map(f=>why[f]).join(' '):'The original flag cleared. Confirm the revised submission.'}`
modal('Inspect report',`<div class="qflow-modal"><p>${esc(intro)}</p>
<span class="qflow-prio qp${level}">${priority} priority</span> ${r.flags.map(pill).join(' ')||'<small>No current flag</small>'}
${qualityEvidence(r)}
<details><summary>Source rows · ${esc(flowVersion)}</summary><pre>${esc(Engine.csv([r.original||r]))}</pre></details>
<div class="between"><h3>Suggested feedback</h3>${btn('copy','Copy feedback','Files','link')}</div>
<textarea readonly aria-label="Suggested feedback">${esc(text)}</textarea>
<div class="between"><h3>Follow-up · ${state}</h3>${btn('sourceEdit-'+i,'Revise counts','FileText','link')}</div>
<p class="hint">Copying feedback does not send it. Corrections require a matching revision in this working copy.</p>
${proof?`<p class="q-proof">Matched source revision <b>${esc(proof.version)}</b> · ${esc(proof.reason)} · ${esc(flowDay(Date.parse(proof.at)))}</p>`:''}
${blocked?'<p class="qflow-changed">Reconcile this report using Revise counts before closing. You can save an assignment while awaiting a correction.</p>':''}
${t?.firstDue?`<p class="hint">First due ${esc(t.firstDue)} · Feedback timeliness keeps this date even if the follow-up date changes.</p>`:''}
${t?.stale?'<p class="qflow-changed">The source or its checks changed. Verify the latest record and feedback again.</p>':''}
${closed?`<p><strong>${esc(t.outcome)}</strong><br>${esc(t.owner)} · Due ${esc(t.due)}<br>Receipt verified ${flowDay(t.feedback)} · Closed ${flowDay(t.closed)}</p>
${btn('mark-'+i,'Reopen issue','RotateCcw')}`:
`<form id="qflow-form">
<div class="qflow-pair"><div><label for="qflow-owner">Owner role</label>${pick('qflow-owner','Owner role',[['','Select a role'],...flowRoles],t?.owner||'')}</div>
<label>Due date<input type="date" id="qflow-due" min="1900-01-01" max="2100-12-31" value="${esc(t?.due||flowDay(Date.now()+2*86400000))}"></label></div>
<div><label for="qflow-outcome">Resolution</label>${pick('qflow-outcome','Resolution',[['','Awaiting a response'],...flowOutcomes(r)],t?.outcome||'')}</div>
<label class="qflow-check"><input type="checkbox" id="qflow-feedback" ${t?.feedback?'checked':''}>The reporting team confirmed receipt of the feedback.</label>
<label class="qflow-check"><input type="checkbox" id="qflow-verified" ${t?.verified?'checked':''}>I checked the correction or explanation against the source.</label>
<p id="qflow-error" role="alert"></p>
<div class="row"><button class="btn" type="submit" value="save">Save follow-up</button><button class="btn primary" type="submit" value="close" ${blocked?'disabled title="Reconcile the report first"':''}>Close issue</button>
${!t?btn('mark-'+i,'Mark inspected','','link','type="button"'):''}</div>
</form>`}
${t?`<details><summary>Review history · ${t.log.length}</summary><ol>${t.log.map(entry=>'<li>'+esc(entry)+'</li>').join('')}</ol></details>`:''}</div>`)
}
function flowWrite(r,task,action,now){
const key=flowIdentity(r),prev=flowLedger.get(key)
const stamp=now.toISOString()
const log=[...(prev?.log||[]),[stamp,flowVersion,action,task.owner,task.due,task.outcome,task.feedback?'Receipt verified':'',task.verified?'Source verified':''].filter(Boolean).join(' · ')]
const next={...task,week:r.week,region:r.region,zone:r.zone,woreda:r.woreda,condition:r.condition,
firstDue:prev?.firstDue||prev?.due||task.due||null,opened:prev?.opened||stamp,originalFlags:prev?.originalFlags||task.originalFlags||r.flags.slice(),
priority:flowItem(r,flowDay(+now)).priority,version:flowVersion,signature:flowSignature(r),log,updated:stamp}
flowLedger.set(key,next)
if(task.stale)reviewed.delete(key)
else reviewed.add(key)
}
function flowSave(r,values,closing,now=new Date()){
const prev=flowLedger.get(flowIdentity(r))
if(prev?.closed)return 'Reopen this issue before editing.'
const {owner,due,outcome,feedback,verified}=values
if(typeof getRevisionKey==='function'&&flowVersion!==getRevisionKey())return 'The source changed. Reopen this report.'
if(!flowRoles.includes(owner))return 'Select the role responsible for follow-up.'
const date=new Date(due+'T00:00Z')
if(!/^\d{4}-\d{2}-\d{2}$/.test(due)||!Number.isFinite(+date)||date.toISOString().slice(0,10)!==due||due<'1900-01-01'||due>'2100-12-31')return 'Choose a valid due date.'
const proof=flowProof(r)
if((closing||outcome||verified)&&(r.flags.includes('Inconsistent')||r.flags.includes('Duplicate')))return 'Use Revise counts to reconcile the source before confirming an outcome.'
if((outcome===flowResolutions[0]||outcome===flowResolutions[4])&&!proof)return 'A matching source revision is required. Use Revise counts first.'
if((outcome&&!flowOutcomes(r).includes(outcome))||(!outcome&&(verified||closing)))return 'Select the verified correction or explanation.'
if(closing&&(!feedback||!verified))return 'Confirm feedback receipt and verify the source before closing.'
flowWrite(r,{owner,due,outcome,evidence:proof?.version||null,feedback:feedback?(prev?.owner===owner&&prev.feedback||+now):null,verified,closed:closing?+now:null},closing?'Closed':'Saved',now)
return ''
}
function flowFinish(message){
flowEditing=null
dialog.close()
queue()
if(typeof setTimeout==='function')toast(message)
}
function flowReopen(i){
const r=visible[i]
if(!r||r!==flowEditing?.r)return
const t=flowLedger.get(flowIdentity(r))
if(t&&!t.closed)return
flowWrite(r,{owner:t?.owner,due:t?.due},t?'Reopened':'Inspected',new Date())
flowFinish(t?'Issue reopened for verification.':'Marked inspected. Follow-up remains open.')
}
if(typeof document!=='undefined')document.addEventListener('change',e=>{
if(e.target.id==='qflow-outcome')$('#qflow-verified').checked=false
if(e.target.id==='qflow-owner'){$('#qflow-feedback').checked=false;$('#qflow-verified').checked=false}
})
if(typeof document!=='undefined')document.addEventListener('submit',e=>{
if(e.target.id!=='qflow-form')return
e.preventDefault()
flowSync()
if(!flowEditing||flowEditing.version!==flowVersion||flowEditing.r!==visible[flowEditing.i]){
dialog.close();draw();toast('The source changed. Inspect the report again.');return
}
const close=e.submitter?.value==='close'
const error=flowSave(flowEditing.r,{owner:$('#qflow-owner').value,due:$('#qflow-due').value,outcome:$('#qflow-outcome').value,feedback:$('#qflow-feedback').checked,verified:$('#qflow-verified').checked},close)
if(error){$('#qflow-error').textContent=error;return}
flowFinish(close?'Issue closed after verification.':'Follow-up saved in this tab.')
})
function flowExportQueue(){
const today=flowDay(),stamp=v=>v?new Date(v).toISOString():''
const columns=['Source','Week','Region','Zone','Woreda','Condition','Usable cases or events','Usable deaths','Status','Flags','Review','Pattern','Pattern score','Pattern evidence','Source version','Review priority','Owner role','Due date EAT','Overdue','Receipt verified UTC','Receipt by due date','Resolution','Source checked','Closed UTC','Review updated UTC','History','Original due EAT','Matched revision']
const rows=visible.map(r=>{
const {task:t,state,overdue,priority}=flowItem(r,today)
return [demo?(typeof variedReporting!=='undefined'&&variedReporting?'Simulation (varied reporting)':'Simulation'):'Local CSV',week,r.region,r.zone,r.woreda,r.condition,isDeath(r.condition)?null:r.cases,r.deaths,r.status,r.flags.join(' | '),state,r.pattern?.title,r.pattern?.score,r.pattern?.detail,flowVersion,priority,t?.owner,t?.due,overdue?'Yes':'No',stamp(t?.feedback),!t?.due?'':t.feedback?(flowDay(t.feedback)<=(t.firstDue||t.due)?'Yes':'No'):(t.firstDue||t.due)<today?'No':'Pending',t?.outcome,t?.verified?'Yes':'No',stamp(t?.closed),t?.updated,t?.log.join(' | '),t?.firstDue,t?.evidence]
})
save('review.csv',csvRows([columns,...rows]))
}

let flowIndex=[],flowBatch=null,flowOwner='',flowPage=0
const flowTeam=r=>[r.region,r.zone,r.woreda].join('\u001f')
function flowProof(r){
if(typeof revisionLog==='undefined')return null
const rev=revisionLog.slice().reverse().find(v=>v.week===r.week&&v.condition===r.condition&&v.area.join('\u001f')===flowTeam(r))
if(!rev||!rev.before?.length||rev.before.join('\n')===rev.after.join('\n'))return null
const rows=Engine.csv([r.original||r]).trim().split('\r\n').slice(1)
return rows.length===1&&rev.after.length===1&&rows[0]===rev.after[0]?rev:null
}


function flowReconcile(){
if(!raw?.weeks||!revisionLog.length)return
for(const [id,t] of flowLedger){
if(t.version===flowVersion)continue
const pos=raw.weeks.indexOf(t.week),from=Number(String(t.version).split('-R')[1])||1
const changes=revisionLog.slice(Math.max(0,from-1)).filter(v=>v.condition===t.condition&&v.area.join('\u001f')===flowTeam(t)&&v.week<=t.week&&raw.weeks.indexOf(v.week)>=pos-12)
if(!changes.length){t.version=flowVersion;continue}
const r=demo?raw.rowsFor(t.week,[t.condition],p=>flowTeam(p)===flowTeam(t))[0]:raw.rows.find(p=>flowIdentity(p)===id)
if(!r)continue
const i=demo?0:raw.rows.indexOf(r)
const pattern=pos>=8?detectPatterns(demo?raw.historyFor(id):raw.rows.slice(i-Math.min(12,pos),i+1)):null
const next=pattern?{...r,flags:[...r.flags,'Pattern'],original:r,pattern}:r
if(changes.some(v=>v.week===t.week)||flowSignature(next)!==t.signature)flowWrite(next,{stale:true,owner:t.owner,due:t.due},'Recheck after source change',new Date())
else t.version=flowVersion
}
}
function flowTasks(today=flowDay()){
flowSync()
return Array.from(flowLedger,([key,t])=>({...t,key,area:[t.region,t.zone,t.woreda],indicator:t.condition,overdue:!!(t.due&&!t.closed&&t.due<today)}))
.sort((a,b)=>Number(!!a.closed)-Number(!!b.closed)||Number(b.overdue)-Number(a.overdue)||(a.due||'~').localeCompare(b.due||'~')||a.week.localeCompare(b.week))
}
function qualityBacklog(){return flowTasks().filter(t=>!t.closed)}
function qualityJump(t){
if(!t||!flowLedger.has(t.key)||!raw.weeks.includes(t.week)||!available.includes(t.condition))return
week=t.week;area=[t.region,t.zone,t.woreda];condition=t.condition
go('quality')
const i=visible.findIndex(r=>flowIdentity(r)===t.key)
if(i>=0)flowInspect(i)
}
function flowMonitor(items,today){
const due=items.filter(t=>t.firstDue&&t.firstDue<=today)
const timely=due.filter(t=>t.feedback&&flowDay(t.feedback)<=t.firstDue)
const open=items.filter(t=>!t.closed)
const history=new Map()
for(const t of items)for(const f of t.originalFlags||[]){
const k=flowTeam(t)+'|'+t.condition+'|'+f
if(!history.has(k))history.set(k,new Set())
history.get(k).add(t.week)
}
return {open:open.length,overdue:open.filter(t=>t.overdue).length,due:due.length,timely:timely.length,repeat:[...history.values()].filter(w=>w.size>1).length,corrected:items.filter(t=>t.closed&&t.evidence&&[flowResolutions[0],flowResolutions[4]].includes(t.outcome)).length}
}
function flowPanel(){
const host=$('#qflow-backlog')
if(!host)return
const today=flowDay(),shown=!!host.querySelector?.('details[open]')
const scope=flowTasks(today).filter(t=>current(t)&&(condition===ALL?isNational(t.condition):condition===t.condition))
flowIndex=scope.filter(t=>!flowOwner||(t.owner||'Unassigned')===flowOwner)
const m=flowMonitor(flowIndex,today)
const groups=new Map()
flowIndex.forEach((t,i)=>{
const k=flowTeam(t)
if(!groups.has(k))groups.set(k,[])
groups.get(k).push(i)
})
const pages=Math.max(1,Math.ceil(groups.size/6))
flowPage=Math.max(0,Math.min(flowPage,pages-1))
const panel=[...groups.values()].slice(flowPage*6,flowPage*6+6).map(indices=>{
const t=flowIndex[indices[0]]
return `<div class="q-team-row"><div><b>${esc(t.woreda)}</b><small>${esc(t.zone)} · ${esc(t.region)}</small></div><div>${indices.map(i=>{
const a=flowIndex[i],state=a.closed?'Closed':a.overdue?'Overdue':a.stale?'Recheck':a.feedback?'Receipt verified':a.owner?'Pending receipt':'Inspected'
const age=Math.max(0,Math.round((Date.parse(today)-Date.parse(flowDay(Date.parse(a.opened))))/86400000))
return `<button type="button" data-qjump="${i}" class="q-btask"><span>${esc(a.week)} · ${esc(a.condition)}</span><small class="${a.overdue?'qflow-late':''}">${esc(a.owner||'Unassigned')} · ${state}${a.due?' · Due '+esc(a.due):''}${a.closed?'':' · '+n(age)+(age===1?' day open':' days open')}</small></button>`
}).join('')}</div></div>`
}).join('')
host.innerHTML=`<section class="panel q-worklist"><div class="between"><h2>Follow-up across weeks</h2>
${scope.length?`<div class="row">${pick('qflow-focus','Filter saved tasks by owner',[['','All owner roles'],'Unassigned',...flowRoles],flowOwner)}
<button type="button" class="link" data-qexport="all" ${flowIndex.length?'':'disabled'}>Export follow-up</button></div>`:''}</div>
${scope.length?`<p class="hint">Saved tasks for this area and indicator across all weeks, including closed tasks. The queue below follows your selected week.</p>
<div class="qflow-stats">${[['Open',n(m.open)],['Overdue',n(m.overdue)],['Feedback on time',n(m.timely)+' / '+n(m.due)],['Repeat checks',n(m.repeat)],['Corrected',n(m.corrected)]].map(([l,v])=>`<div><small>${l}</small><strong>${v}</strong></div>`).join('')}</div>
<details ${shown?'open':''}><summary>Review by local unit · ${n(groups.size)} units</summary><p class="hint">Select a task to open its original week and location. Timeliness uses the first due date, even after reassignment. Repeat checks count unit, indicator and flag combinations saved in multiple weeks. The corrected total includes only closed tasks linked to a verified revision.</p>
${panel||'<p>No saved tasks match this owner.</p>'}
${pages>1?`<div class="between pager"><small aria-live="polite">Page ${flowPage+1} of ${pages}</small><div class="row"><button class="btn" type="button" data-qpage="-1" ${flowPage?'':'disabled'}>Previous units</button><button class="btn" type="button" data-qpage="1" ${flowPage+1<pages?'':'disabled'}>Next units</button></div></div>`:''}</details>`:
'<p class="hint">Inspect and save a task below to keep it visible across weeks. Related reports from one local unit can be assigned together.</p>'}</section>`
}
function flowBatchStart(i){
const target=visible[i]
if(!target)return
const rows=visible.filter(r=>flowTeam(r)===flowTeam(target)&&!flowLedger.get(flowIdentity(r))?.owner)
if(!rows.length)return
flowBatch={rows,version:flowVersion,source:raw}
modal('Assign reports together',`<p><b>${esc(target.woreda)}</b> · ${esc(target.zone)} · ${esc(target.region)} · ${esc(week)}</p>
<p>Assign ${rows.length} unassigned reports from the current filtered queue. Each report still needs its own verification and feedback receipt.</p>
<ul class="q-batch-items">${rows.map(r=>`<li>${esc(r.condition)} · ${esc(r.flags.join(', ')||'Recheck')}</li>`).join('')}</ul>
<form id="qflow-batch"><div class="qflow-pair"><div><label for="q-team-role">Owner role</label>${pick('q-team-role','Owner role',[['','Select a role'],...flowRoles],'')}</div>
<label>Due date<input type="date" required id="q-team-date" min="1900-01-01" max="2100-12-31" value="${flowDay(Date.now()+2*86400000)}"></label></div>
<p id="qflow-error" role="alert"></p><button type="submit" class="btn primary">Assign ${rows.length} reports</button></form>`)
}
function flowTeamSave(owner,due){
flowSync()
if(!flowBatch||flowBatch.source!==raw||flowBatch.version!==flowVersion||flowBatch.rows.some(r=>flowLedger.get(flowIdentity(r))?.owner))return 'The source or an assignment changed. Reopen this group.'
const now=new Date()
for(const r of flowBatch.rows){
const error=flowSave(r,{owner,due,feedback:false,verified:false,outcome:''},false,now)
if(error)return error
}
flowBatch=null
return ''
}
function flowExportTasks(){
const stamp=v=>v?new Date(v).toISOString():''
const data=flowIndex.map(t=>[demo?(typeof variedReporting!=='undefined'&&variedReporting?'Varied simulation':'Simulation'):'Local CSV',t.version,t.week,...t.area,t.condition,(t.originalFlags||[]).join(' | '),t.owner,t.priority,t.opened,t.firstDue,t.due,t.overdue?'Yes':'No',stamp(t.feedback),t.feedback&&t.firstDue?flowDay(t.feedback)<=t.firstDue?'Yes':'No':'',t.outcome,t.evidence,stamp(t.closed),t.log.join(' | ')])
save('follow-up.csv',csvRows([['Source','Version','Week','Region','Zone','Local unit','Indicator','Initial flags','Owner','Priority','Opened UTC','Original due EAT','Current due EAT','Overdue','Receipt UTC','Receipt by original due date','Resolution','Revision evidence','Closed UTC','History'],...data]))
}
if(typeof document!=='undefined'){
document.addEventListener('click',e=>{
const d=e.target.closest?.('[data-qteam],[data-qjump],[data-qpage],[data-qexport]')?.dataset
if(!d)return
if(d.qteam!==undefined)flowBatchStart(+d.qteam)
if(d.qjump!==undefined)qualityJump(flowIndex[+d.qjump])
if(d.qexport!==undefined)flowExportTasks()
if(d.qpage!==undefined){
flowPage+=+d.qpage;flowPanel()
$('#qflow-backlog summary')?.focus?.()
}
})
document.addEventListener('change',e=>{
if(e.target.id!=='qflow-focus')return
flowOwner=e.target.value;flowPage=0;flowPanel();$('#qflow-focus')?.focus?.()
})
document.addEventListener('submit',e=>{
if(e.target.id!=='qflow-batch')return
e.preventDefault()
const error=flowTeamSave($('#q-team-role').value,$('#q-team-date').value)
if(error){$('#qflow-error').textContent=error;return}
flowFinish('Reports assigned. Review each outcome individually.')
})
}

let horizon=1
const forecastNumber=x=>n(x)
const forecastSigned=x=>(x>=.5?'+':x<=-.5?'−':'')+forecastNumber(Math.abs(x))
const forecastPercent=x=>(x>=.05?'+':x<=-.05?'−':'')+pct(Math.abs(x))

function forecastSkill(r){
const evaluated=Number.isSafeInteger(r?.tests)&&r.tests>0&&Number.isFinite(r.mae)&&r.mae>=0&&Number.isFinite(r.naiveMae)&&r.naiveMae>=0
const lower=evaluated&&r.mae<r.naiveMae
return {evaluated,lower,tests:evaluated?r.tests:0,
eligibility:r?.ok?'Eligible · sufficient data':'Withheld',
label:!evaluated?'Insufficient evaluation':r.choice==='last'?ewText('Last count baseline','የመጨረሻ ቆጠራ መነሻ'):lower?'Lower historical error than last count':'No demonstrated skill over last count',
comparison:!evaluated?'No comparable historical errors available.':r.choice==='last'?ewText('This is the reference method.','ይህ የንጽጽር መነሻ ዘዴ ነው።'):lower?r.choice==='blend'?ewText('The blend had lower mean absolute error.','የቅንጅቱ አማካይ ፍጹም ስህተት ዝቅተኛ ነበር።'):'Ridge had lower mean absolute error.':r.mae===r.naiveMae?'Mean absolute errors were equal.':'Repeating the last count had lower mean absolute error.',
improvement:evaluated&&r.naiveMae>0?100*(1-r.mae/r.naiveMae):null}
}
function forecastSkillNotice(r){
const s=forecastSkill(r)
return `<div class="insight fc-skill" role="note" aria-label="Forecast eligibility and skill">${icon('Info')}<div><strong>${esc(s.label)}</strong><p>Eligibility: ${s.eligibility}. ${r.h}-week lead · ${s.tests} paired historical comparisons. ${s.comparison}</p><small>Eligibility means the data checks passed; it does not mean the model beats the baseline. This limited retrospective comparison does not establish future accuracy.</small></div></div>`
}

function forecastCards(f){
return `<div class="metrics fc-cards" role="group" aria-label="Choose a forecast horizon">${f.results.map(r=>{
const title=`${r.h} week${r.h===1?'':'s'} ahead`
const skill=forecastSkill(r)
const card=`<span class="between"><span>${title}</span>${r.h===horizon?icon('CircleCheck'):''}</span>
<small>${esc(r.week)}</small>${r.methodLabel?'<small class="fc-method-tag">'+esc(r.methodLabel)+'</small>':''}
${r.ok?`<span class="big">${forecastNumber(r.prediction)}</span><small>Range ${forecastNumber(r.low)}–${forecastNumber(r.high)}</small>`:'<span class="fc-none">Withheld</span><small>View reason</small>'}<small>${esc(skill.label)}</small><small>${skill.tests} historical comparisons</small>`
return btn('horizon-'+r.h,card,'','metric fc-card',`aria-pressed="${r.h===horizon}"`)
}).join('')}</div>`
}


function forecastPlot(f){
const obs=model.series.slice(-12),last=obs.length-1,total=last+4
const seen=obs.map(r=>r.cases),future=f.results.map(r=>r.ok?r.prediction:null)
const vals=seen.filter(Number.isFinite).concat(f.results.flatMap(r=>r.ok?[r.low,r.high]:[]))
const lo=Math.min(...vals),hi=Math.max(...vals)
const rawStep=Math.max(1,(hi-lo)/4,hi*.02),power=10**Math.floor(Math.log10(rawStep))
const step=Math.ceil(([1,2,2.5,5,10].find(i=>i*power>=rawStep)??10)*power)
const min=Math.max(0,Math.floor(lo/step-.12)*step)
const ticks=Math.max(4,Math.ceil((hi-min)/step+.12))
const X=i=>100*i/total,Y=v=>100-100*(v-min)/(ticks*step)
const point=(v,i)=>X(i)+','+Y(v)
const past=linePath(seen,point)
const ahead=linePath([seen[last],...future],(v,i)=>point(v,last+i))
const band=[]
let upper=[point(seen[last],last)],lower=[...upper]
for(const r of [...f.results,null]){
if(r?.ok){
upper.push(point(r.high,last+r.h))
lower.unshift(point(r.low,last+r.h))
}else{
if(upper.length>1)band.push(`<polygon points="${upper.concat(lower).join(' ')}" fill="#9ddfd3" opacity=".65"/>`)
upper=[];lower=[]
}
}
const gutter=Math.max(53,Math.ceil(n(min+ticks*step).length*7.7+10))
const grid=Array.from({length:ticks+1},(_,i)=>{
const value=min+i*step
return `<span class="fc-grid" style="top:${Y(value)}%"><span>${n(value)}</span></span>`
}).join('')
const marks=[...obs,...f.results].map((r,i)=>{
const isFuture=i>last,v=isFuture?future[i-last-1]:seen[i]
const show=i===0||i===last||i===total||(!isFuture&&i%3===0&&last-i>=2)||i===last+2
const label=show?`<span aria-hidden="true" class="fc-week ${i===last?'fc-origin':''} ${i!==0&&i!==last&&i!==total&&i!==6?'fc-thin':''}" style="left:${X(i)}%">${esc(r.week.slice(5))}</span>`:''
if(!Number.isFinite(v))return label
const tip=esc(`${r.week} · ${isFuture?'Forecast · '+r.methodLabel:'Observed'} ${forecastNumber(v)}${isFuture?` · Range ${forecastNumber(r.low)}–${forecastNumber(r.high)}`:''}`)
const control=isFuture?`data-act="horizon-${r.h}"`:`data-week="${esc(r.week)}"`
const whisker=isFuture?`<span class="fc-whisker" style="left:${X(i)}%;top:${Y(r.high)}%;height:${Y(r.low)-Y(r.high)}%"></span>`:''
return `${label}${whisker}<button ${control} class="fc-point ${isFuture?'fc-future':''} ${i===last+horizon?'fc-highlight':''}" style="left:${X(i)}%;top:${Y(v)}%" data-tip="${tip}" aria-label="${tip} · ${isFuture?'Explain this forecast':'Select this week'}"></button>`
}).join('')
return `${EpiWatchAccessibility.forecastTable({series:obs,results:f.results,label:metrics.cases,scope:locationName()+' · '+model.meta.name,format:forecastNumber})}<div class="legend fc-legend"><span><i></i>Observed</span><span><i></i>Forecast</span><span><i></i>Historical error range</span></div>
<div class="chartbox fc-plot" role="group" aria-label="${esc(metrics.cases)} by week. Select a point to inspect the week.">
<div class="fc-axes" style="left:${gutter}px">${grid}<span class="fc-cut" style="left:${X(last)}%"></span>
<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
<defs><linearGradient id="fcFill" x2="0" y2="1"><stop stop-color="#2679c9" stop-opacity=".18"/><stop offset="1" stop-color="#2679c9" stop-opacity=".01"/></linearGradient></defs>
${seen.every(Number.isFinite)?`<path fill="url(#fcFill)" d="${past}L${X(last)},100H0Z"/>`:''}
${band.join('')}<path d="${past}" stroke="#196cc2"/><path d="${ahead}" stroke="#02796c" stroke-dasharray="6 5"/>
</svg>${marks}</div><div class="tip"></div></div>`
}

function forecastFactors(r){
const factors=[...r.factors].sort((a,b)=>Math.abs(b.contribution)-Math.abs(a.contribution))
const max=Math.max(Math.abs(factors[0].contribution),Number.EPSILON)
const format=(f,v)=>['completeness','timeliness'].includes(f.key)?pct(v):forecastNumber(v)
return `<section class="panel fc-factors"><h2>What shapes the forecast?</h2>
<p class="hint">Each bar shows how much an input raises or lowers the ${r.h}-week estimate relative to the training average.</p>
<div class="between fc-total"><span>Training average</span><b>${forecastNumber(r.intercept)}</b></div>
<div class="fc-bars">${factors.map(f=>`<div class="fc-factor ${f.contribution<0?'fc-minus':''}">
<span>${esc(f.label)}</span><span class="fc-track" aria-hidden="true"><i style="width:${50*Math.abs(f.contribution)/max}%"></i></span>
<b>${forecastSigned(f.contribution)}</b></div>`).join('')}</div>
<div class="between fc-total"><span>Forecast for ${esc(r.week)}</span><b>${forecastNumber(r.prediction)}</b></div>
<small>These are statistical associations. They cannot establish causes. Counts are rounded separately, so the displayed contributions may not add to the displayed forecast.</small>
<details><summary>Compare inputs with training averages</summary><div class="scroll"><table class="grid"><thead><tr><th>Input</th><th>Current</th><th>Training mean</th></tr></thead>
<tbody>${factors.map(f=>`<tr><td>${esc(f.label)}</td><td>${format(f,f.value)}</td><td>${format(f,f.mean)}</td></tr>`).join('')}</tbody></table></div></details>
</section>`
}

function forecastTests(r){
const skill=forecastSkill(r)
return `<section class="panel fc-tests"><div class="fc-testrow">
<div><h2>Historical performance</h2><p class="hint">${r.methodLabel} · ${r.h}-week forecast · ${r.tests} tests in the latest 12 weeks</p></div>
<div><small>Model MAE</small><b>${forecastNumber(r.mae)}</b></div>
<div><small>Last count MAE</small><b>${forecastNumber(r.naiveMae)}</b></div>
<strong class="${skill.lower?'':'fc-caution'}">${skill.label}</strong></div>
<p class="hint">${skill.comparison} Mean absolute error (MAE) is the average gap between a forecast and the observed count. Lower is better; comparisons use unrounded errors. Each replay uses the current revision through the original reference week. Later corrections can change these values. These limited retrospective tests are not prospective validation.</p>
<details class="line"><summary>Review historical predictions</summary><div class="scroll"><table class="grid">
<thead><tr><th>Reference week</th><th>Target week</th><th>Observed</th><th>Model</th><th>Last count</th><th>Model absolute error</th><th>Last count absolute error</th></tr></thead>
<tbody>${r.errors.map(e=>`<tr><td>${esc(e.origin)}</td><td>${esc(e.week)}</td><td>${n(e.actual)}</td><td>${forecastNumber(e.prediction)}</td><td>${n(e.naive)}</td><td>${forecastNumber(Math.abs(e.actual-e.prediction))}</td><td>${n(Math.abs(e.actual-e.naive))}</td></tr>`).join('')}</tbody>
</table></div></details></section>`
}

function forecastView(){
if(condition===ALL)return singleConditionGate()
const f=activeForecast(model),r=f.results[horizon-1]
const info=`<div class="between fc-info"><span>${esc(r.choice==='ridge'?f.method:r.methodLabel)} · ${n(f.usable)} of ${n(f.history)} weeks usable${r.ok&&Number.isFinite(r.train)?' · '+n(r.train)+' training pairs':''}</span><div class="row" style="flex-wrap:wrap">${btn('analyze-investigate','Investigate','Search','link')}${btn('quality','Review data quality','ListChecks','link')}${btn('analyze-evaluation','Compare models','ChartSpline','link')}${btn('analyze-planning','Plan resources','Layers','link')}${btn('weeklyDraft','Weekly draft','FileText','link')}</div></div>`
const ready=fcReadiness(),archive=fcArchive(model,horizon)
const caveat=`<p class="hint">Forecasts estimate reported counts. Changes in reporting can shift totals. These estimates cannot establish infection risk or confirm an outbreak. Expert review is required.</p>`
if(!f.ok)return `<div class="fc-view">${forecastCards(f)}${fcModelForm(r)}<section class="panel fc-hold" style="margin-top:16px"><h2>Forecast unavailable</h2><p>${esc(f.reason)}</p>${forecastSkillNotice(r)}${info}${caveat}</section>${advicePanel()}${ready}${fcDecision(r)}${archive}</div>`
const outlook=r.ok?(r.low>f.baseline?'The full range is above the recent average.':r.high<f.baseline?'The full range is below the recent average.':'The range includes the recent average, so the direction is uncertain.'):''
const change=r.ok?`${forecastSigned(r.change)}${r.changePct===null?'':` (${forecastPercent(r.changePct)})`}`:''
return `<div class="fc-view">${forecastCards(f)}${fcModelForm(r)}<div class="fc-jump">${btn('adviceJump','Method comparison','Layers','link')}<button type="button" class="link" id="fc-rdy-jump">${icon("MapPin")}Readiness map</button><button type="button" class="link" id="fc-jump">${icon("ClipboardCheck")}Decision &amp; follow-up${icon("ChevronDown")}</button></div><div class="panels">
<section class="panel"><p class="hint"><strong>${ewText('Active forecast','የተመረጠ ትንበያ')} · ${r.methodLabel}</strong> ${ewText('The chart and decision log use the method selected for each lead.','ገበታውና የውሳኔ መዝገቡ ለየጊዜው የተመረጠውን ዘዴ ይጠቀማሉ።')}</p>${forecastSkillNotice(r)}<div class="between viewhead"><h2>${esc(metrics.cases)}</h2><strong class="fc-date">${esc(r.week)}</strong></div>
${r.ok?`<p class="fc-change"><b>${change}</b> vs. the latest four-week mean of ${forecastNumber(f.baseline)}</p>`:'<p class="hint">Forecast withheld for this week.</p>'}
${forecastPlot(f)}
<div class="insight">${icon('Info')}<div><strong>${outlook}</strong> ${ewText('The shading covers at least 80% of this method’s past errors at each lead, with an allowance for few tests. It is not a guaranteed 80% range. In simulated checks, when malaria was rising, later counts were often above the range: about 1 in 4 at one week and about half at four weeks, more in woredas. A narrower range at a longer lead does not mean more certainty.','ጥላው በእያንዳንዱ የትንበያ ጊዜ ከዘዴው ያለፉ ስህተቶች ቢያንስ 80% ይሸፍናል፤ ሙከራዎቹ ጥቂት ስለሆኑ ክልሉ በመጠኑ ሰፍቷል። ይህ የተረጋገጠ የ80% ክልል አይደለም። በማስመሰል ሙከራዎች ወባ እየጨመረ በነበረበት ጊዜ ቀጣይ ቁጥሮች ብዙ ጊዜ ከክልሉ በላይ ነበሩ፦ በአንድ ሳምንት ከ4 ውስጥ 1 ገደማ፣ በአራት ሳምንት ደግሞ ግማሽ ያህሉ፤ በወረዳዎች ከዚህም ይበልጣል። ለረጅም የትንበያ ጊዜ ጠባብ ክልል መታየቱ የበለጠ እርግጠኝነትን አያሳይም።')}</div></div>
</section>
${r.ok?(r.choice==='ridge'?forecastFactors(r):fcAlternativeFactors(r)):`<section class="panel fc-hold"><h2>Forecast withheld for ${esc(r.week)}</h2><p>${esc(r.reason)}</p><small>Select another horizon to review its estimate.</small></section>`}
</div>${advicePanel()}${ready}${fcDecision(r)}${r.ok?forecastTests(r):''}${archive}${info}${caveat}</div>`
}

function exportForecast(){
if(condition===ALL)return
const f=typeof activeForecast==='function'?activeForecast(model):model.forecast
if(!f.ok)return
const factors=model.forecast.results.find(r=>r.ok).factors
const safe=v=>typeof v==='string'&&/^\s*[=+\-@]/.test(v)?"'"+v:v
const header=['Source','Scope','Region','Zone','Woreda','Condition','Measure','Reference week','Horizon weeks','Target week','Selected','Method','Method selection reason','Ridge share','Source version','History weeks','Usable weeks','Latest count','Four-week mean','Status','Reason','Forecast','Indicative lower','Indicative upper','Range half-width (past absolute errors)','Change vs four-week mean','Change %','Training pairs','Training target mean','Tests','Model MAE','Last count MAE','Eligibility','Skill status','Relative MAE improvement %','Evaluation type',...factors.flatMap(x=>[x.label+' input',x.label+' training mean',x.label+' contribution'])]
const rows=f.results.map(r=>[model.simulated?model.varied?'Simulation (varied reporting)':'Simulation':'Local CSV',model.place,area[0],area[1],area[2],model.meta.name,metrics.cases,week,r.h,r.week,r.h===horizon?'Yes':'No',r.choice?fcModelNames[r.choice][0]:f.method,r.motive?fcMotives[r.motive][0]:'',r.weight??(r.ok?1:null),model.sourceVersion,f.history,f.usable,f.latest,f.baseline,r.ok?'For expert review':'Withheld',r.reason,r.prediction,r.low,r.high,r.radius,r.change,r.changePct,r.train,r.intercept,r.tests,r.mae,r.naiveMae,forecastSkill(r).eligibility,forecastSkill(r).label,forecastSkill(r).improvement,'Retrospective paired comparisons; not prospective validation',...factors.flatMap((_,i)=>{
const a=r.factors?.[i]
return [a?.value,a?.mean,a?.contribution]
})].map(safe))
save('forecast.csv',csvRows([header,...rows]))
}


let fcSource,fcRecords=[]
function fcContext(m,r) {
if(fcSource!==raw){fcSource=raw;fcRecords=[]}
const source=typeof getRevisionKey==='function'?getRevisionKey():'Current source'
const key=JSON.stringify([area,m.condition,m.cutoff,r.h])
const prior=fcRecords.filter(x=>x.key===key)
const last=prior.filter(x=>!fcChoiceStale(x,source)&&x.rule===evRulePct&&(x.choice||'ridge')===(r.choice||'ridge')&&(x.motive||'default')===(r.motive||'default')).at(-1)
const baseline=m.forecast.baseline,line=r.ok?evRuleLine(baseline):null
const signal=!r.ok?'Forecast withheld':line==null?'Zero baseline':r.prediction>line?'Above threshold':'At or below threshold'
const band=!r.ok?'No estimate available.':line==null?'A relative threshold needs a positive baseline.':r.low>line?'The whole range is above the threshold.':r.high<=line?'The whole range is at or below the threshold.':'The range spans both outcomes.'
const strongest=r.ok?r.factors.slice().sort((a,b)=>Math.abs(b.contribution)-Math.abs(a.contribution))[0]:null
const driver=strongest?strongest.label+' ('+forecastSigned(strongest.contribution)+')':r.ok?r.methodLabel:''
return {key,source,prior,last,baseline,line,signal,band,driver,contribution:strongest?.contribution}
}
function fcDateFor(week){
const jan4=new Date(Date.UTC(+week.slice(0,4),0,4))
return new Date(+jan4+(+week.slice(6)*7-((jan4.getUTCDay()+6)%7))*86400000).toISOString().slice(0,10)
}
const fcOwners=['Woreda surveillance officer','Regional epidemiologist','Data quality lead','Programme lead']
const fcDecisions=['Verify reports','Defer decision','Continue monitoring','Request supervisor review']
const fcProgress=['Open','Feedback requested','Review completed','Data corrected','Escalation acknowledged']
function fcEvidence(r,c){
return [!r.ok?'Forecast withheld':c.line==null?'Zero baseline':c.signal,...(r.ok?['Uncertainty in estimate','Model comparison','Main forecast driver']:[]),'Reporting coverage','Source revision']
}
function fcField(title,key,items,value){
return `<label>${title}<select name="${key}" required><option value="">Choose…</option>${items.map(s=>`<option ${s===value?'selected':''}>${esc(s)}</option>`).join('')}</select></label>`
}
function fcDecision(r){
const m=model,c=fcContext(m,r),last=c.last,day=fcDateFor(m.cutoff),valid=(m.now.target||m.now).valid,expected=(m.now.target||m.now).expected
const status=last?(last.confirmed?'Closed · feedback verified':'Open · '+last.decision):c.prior.some(x=>fcChoiceStale(x,c.source))?'Source revised · review again':'Awaiting review'
return `<section class="panel fc-decision" id="fc-decision" aria-labelledby="fc-title">
<div class="between viewhead"><div><h2 id="fc-title" tabindex="-1">Decision &amp; follow-up</h2><p class="hint">${esc(m.meta.name)} · ${esc(m.cutoff)} → ${esc(r.week)} · ${esc(c.source)} · ${r.methodLabel} · ${fcMotiveName(r.motive)}</p></div>
${r.ok?evRuleSelect('fc-threshold'):''}</div>
<div class="fc-note"><div><strong>${c.signal}${c.line==null?'':' · '+forecastNumber(c.line)}</strong>
<p>${c.band} ${r.ok?r.choice==='ridge'?'Largest contribution: '+esc(c.driver)+'.':esc(c.driver)+'.':esc(r.reason)} ${n(valid)} of ${n(expected)} target records usable.</p>
<p><b>${forecastSkill(r).label}.</b> ${forecastSkill(r).tests} paired historical comparisons at this lead. ${r.ok&&!forecastSkill(r).lower?'Review the baseline and alternatives before using this estimate.':''}</p>
${!r.ok||c.line==null||r.low<=c.line&&r.high>c.line?'<p>Consider deferring interpretation until coverage and uncertainty have been reviewed.</p>':''}</div>
<b>${esc(status)}</b></div>
${r.ok?'<p class="hint">Compare the unrounded prediction with a threshold based on the four weeks through the reference week. The same rule applies in Model evaluation.</p>':''}
<form id="fc-form">
<div class="fc-form">
${fcField('Decision','decision',r.ok?fcDecisions:fcDecisions.slice(0,2),last?.decision)}
${fcField('Reason','reason',fcEvidence(r,c),last?.reason)}
${fcField('Responsible role','owner',fcOwners,last?.owner)}
<label>Follow-up due<input name="due" type="date" min="${day}" max="9999-12-31" value="${last?.due||day}" required></label>
${fcField('Outcome','outcome',fcProgress,last?.outcome||fcProgress[0])}
<label class="fc-feedback"><input type="checkbox" name="feedback" ${last?.confirmed?'checked':''} ${!last||fcProgress.indexOf(last.outcome)<2?'disabled':''}>Reporting team received feedback</label>
</div>
<div class="between fc-buttons"><div class="row"><button class="btn primary" type="submit">${icon('ClipboardCheck')}${last?'Save follow-up':'Record decision'}</button>
${fcRecords.length?'<button class="link" type="button" id="fc-download">'+icon('Download')+'Export log ('+fcRecords.length+')</button>':''}</div>
<small>Close only after recording an outcome and confirming receipt.</small></div></form>
${c.prior.length?`<details class="line"><summary>Review history for this forecast (${c.prior.length})</summary><div class="scroll"><table class="grid">
<thead><tr><th>Source version</th><th>${ewText('Method and rationale','ዘዴ እና ምክንያት')}</th><th>Threshold</th><th>Estimate and range</th><th>Decision</th><th>Reason</th><th>Responsible role</th><th>Due</th><th>Outcome</th><th>Feedback</th></tr></thead>
<tbody>${c.prior.reverse().map(x=>`<tr><td>${esc(x.source)}<small>${esc(x.at.slice(0,16).replace('T',' '))} UTC</small></td><td>${fcChoiceName(x.choice)}<small>${fcMotiveName(x.motive)}</small></td><td>${x.line==null?'–':pct(x.rule)}</td><td>${x.estimate==null?'Withheld':forecastNumber(x.estimate)+' ('+forecastNumber(x.low)+'–'+forecastNumber(x.high)+')'}</td><td>${esc(x.decision)}</td><td>${esc(x.reason)}</td><td>${esc(x.owner)}</td><td>${x.due}</td><td>${esc(x.outcome)}</td><td>${x.confirmed?'Verified':'Pending'}</td></tr>`).join('')}</tbody>
</table></div></details>`:''}
<p class="hint fc-foot">Practice only. No messages, orders or alerts are sent. The log includes all selections for this dataset. Export the log and archive before changing data or leaving the tab.</p>
</section>`
}
function fcLogCSV(){
const head=['Source','Version','Saved UTC','Region','Zone','Woreda','Condition','Reference week','Target week','Lead weeks','Estimate','Range low','Range high','Withheld reason','Largest contribution','Contribution (unrounded)','Usable','Expected','Four-week mean','Threshold % above mean','Threshold','Signal','Range assessment','Decision','Reason','Owner','Due','Outcome','Feedback verified','Status','Method','Method selection reason']
const rows=fcRecords.map(x=>[x.dataset,x.source,x.at,...x.scope,x.indicator,x.origin,x.target,x.h,x.estimate,x.low,x.high,x.withheld,x.driver,x.contribution,x.valid,x.expected,x.baseline,x.rule,x.line,x.signal,x.band,x.decision,x.reason,x.owner,x.due,x.outcome,x.confirmed?'Yes':'No',x.confirmed?'Closed':'Open',fcModelNames[x.choice||'ridge'][0],fcMotives[x.motive||'default'][0]].map(v=>typeof v==='string'&&/^\s*[=+@-]/.test(v)?"'"+v:v))
return csvRows([head,...rows])
}
function fcRecord(m,r,data){
const c=fcContext(m,r),{decision,reason,owner,due,outcome,confirmed}=data
if(!(r.ok?fcDecisions:fcDecisions.slice(0,2)).includes(decision)||!fcEvidence(r,c).includes(reason)||!fcOwners.includes(owner)||!fcProgress.includes(outcome))return false
if(!/^\d{4}-\d{2}-\d{2}$/.test(due)||due<fcDateFor(m.cutoff)||!Number.isFinite(Date.parse(due))||new Date(due).toISOString().slice(0,10)!==due)return false
if(confirmed&&fcProgress.indexOf(outcome)<2)return false
const {key,source,baseline,line,signal,band,driver,contribution}=c
fcRecords.push({key,source,choice:r.choice||'ridge',motive:r.motive||'default',baseline,line,signal,band,driver,contribution,rule:evRulePct,at:new Date().toISOString(),dataset:m.simulated?m.varied?'Simulation (varied reporting)':'Simulation':'Local CSV',
scope:[area[0],area[1],area[2]],indicator:m.meta.name,origin:m.cutoff,target:r.week,h:r.h,estimate:r.prediction,low:r.low,high:r.high,withheld:r.reason,
valid:(m.now.target||m.now).valid,expected:(m.now.target||m.now).expected,decision,reason,owner,due,outcome,confirmed:!!confirmed})
return true
}
function fcRefresh(focus){
$('#fc-decision').outerHTML=fcDecision(activeForecast(model).results[horizon-1])
$(focus)?.focus({preventScroll:true})
}
document.addEventListener('change',e=>{
if(e.target.id==='fc-threshold'&&evChoices.includes(+e.target.value)){
evRulePct=+e.target.value
persist()
fcRefresh('#fc-threshold')
}else if(e.target.matches('#fc-form select[name="outcome"]')){
const field=e.target.form.elements.feedback
field.disabled=fcProgress.indexOf(e.target.value)<2
if(field.disabled)field.checked=false
}
})
document.addEventListener('submit',e=>{
if(e.target.id!=='fc-form')return
e.preventDefault()
const fields=e.target.elements
const data={decision:fields.decision.value,reason:fields.reason.value,owner:fields.owner.value,due:fields.due.value,outcome:fields.outcome.value,confirmed:fields.feedback.checked}
if(!fcRecord(model,activeForecast(model).results[horizon-1],data))return toast('Check the decision, due date and outcome.')
if(fcFreeze(model)) $('#fc-archive').outerHTML=fcArchive(model,horizon)
persist()
fcRefresh('#fc-title')
toast(data.confirmed?'Follow-up closed. Feedback verified.':'Decision saved in this tab. Follow-up open.')
})
document.addEventListener('click',e=>{
if(e.target.closest('#fc-jump'))$('#fc-title').focus()
if(e.target.closest('#fc-download'))save('forecast-review-log.csv',fcLogCSV())
})

const fcReadyCacheByData=new WeakMap()
function fcUsableWeek(t){
return Number.isSafeInteger(t?.cases)&&t.cases>=0&&t.expected>0&&t.valid/t.expected>=.6&&t.completeness>=60
}
function readinessSummary(m,h=1){
const leaf=area.length===fields.length
const key=JSON.stringify([area,m.condition,m.cutoff,m.sourceVersion])
let fcReadinessCache=fcReadyCacheByData.get(raw)
if(fcReadinessCache?.key!==key){
const names=m.condition===ALL?core.filter(v=>!isDeath(v)):[m.condition]
const series=new Map()
if(leaf)series.set(locationName(),m.history)
else{
const weeks=raw.weeks.filter(w=>w<=m.cutoff)
for(const w of weeks){
const grouped=collect([w],names,fields[area.length],false,current).groups
for(const g of grouped){
if(!series.has(g.name))series.set(g.name,[])
series.get(g.name).push({week:w,...g})
}
}

for(const p of places)if(current(p)&&!series.has(p[fields[area.length]]))series.set(p[fields[area.length]],[])
for(const [name,src] of series)if(src.length!==weeks.length){
const byDate=new Map(src.map(x=>[x.week,x]))
series.set(name,weeks.map(week=>byDate.get(week)||{week,expected:0,valid:0,cases:null}))
}
}
const rows=Array.from(series,([name,history])=>{
const f=leaf?m.forecast:forecastSeries(history)
const last=history.findLast(fcUsableWeek)?.week
return {name,last,results:f.results.map(({h,ok,reason,mae,naiveMae,beatsNaive,tests,prediction,low,high})=>({h,ok,low,high,reason:history.some(w=>w.expected)?reason:'No scheduled records for this indicator.',mae,naiveMae,beatsNaive,tests,prediction}))}
}).sort((a,b)=>a.name.localeCompare(b.name))
fcReadinessCache={key,rows}
fcReadyCacheByData.set(raw,fcReadinessCache)
}
const rows=fcReadinessCache.rows.map(({name,last,results})=>({name,last,...results[h-1]}))
const total=rows.length,eligible=rows.filter(r=>r.ok).length,evaluated=rows.filter(r=>r.ok&&forecastSkill(r).evaluated).length,wins=rows.filter(r=>r.ok&&forecastSkill(r).lower).length
return {total,eligible,evaluated,wins,rows}
}
function fcReadinessStatus(row){
return forecastSkill(row).label
}
function fcMap(s){
const loc=ref(area)
if(area.length===3)return ''
if(area.length&&loc&&!geometry&&!boundaryError){
loadBoundaries()
const origin=model
boundaryRequest?.then(()=>{
if(view!=='forecast'||origin!==model)return
const slot=$('#fc-geometry')
if(slot)slot.innerHTML=fcMap(s)
})
return '<p role="status" class="hint">Loading local boundaries…</p>'
}
const g=area.length?geometry?.[loc?.code]:{entries:[...geo,mapData.contested],viewBox:'-15 60 1030 790'}
const lookup=new Map()
s.rows.forEach((r,i)=>{const code=ref([...area,r.name])?.code;if(code)lookup.set(code,{...r,i})})
const matched=g?.entries.filter(x=>lookup.has(x.code)).length||0
if(!matched)return '<p class="hint">No matching boundaries available. Use the area list to inspect the figures.</p>'
const fills=['#0d8172','#f2bb6b','#9caec1','#e3e9ed','#c7b9dc']
const positions={ET14:[235,450],ET15:[735,348],ET13:[787,437],ET06:[127,298],ET07:[223,525],ET16:[487,677],ET11:[102,650],ET08:[194,779],ET04:[489,562]}
const short={ET06:'Benishangul-Gumuz',ET11:'South West',ET07:'Central',ET08:'South'}
let labels=''
const shapes=g.entries.map(e=>{
const r=lookup.get(e.code),fill=fills[!r?3:!r.ok?2:!forecastSkill(r).evaluated?4:forecastSkill(r).lower?0:1]
const path='<path d="'+e.d+'" fill="'+fill+'" stroke="#fff" stroke-width="1.3" fill-rule="evenodd" vector-effect="non-scaling-stroke"/>'
if(!r)return path
const tip=esc(r.name+' · '+horizon+'-week forecast · '+forecastSkill(r).eligibility+' · '+fcReadinessStatus(r))
if(!area.length){
const [x,y]=positions[e.code]||[e.x,e.y]
const guide=positions[e.code]&&e.code!=='ET04'?'<line x1="'+e.x+'" y1="'+e.y+'" x2="'+x+'" y2="'+y+'" stroke="#436975" stroke-width="2"/><circle cx="'+e.x+'" cy="'+e.y+'" r="6" fill="#0d3d50" stroke="white" stroke-width="2"/>':''
labels+='<g aria-hidden="true" focusable="false" data-fc-area="'+r.i+'" data-tip="'+tip+'">'+guide+'<text text-anchor="middle" x="'+x+'" y="'+(y+7)+'" style="cursor:pointer;pointer-events:auto">'+esc(short[e.code]||r.name)+'</text></g>'
}
return '<g tabindex="0" role="button" aria-label="'+tip+'" data-tip="'+tip+'" data-fc-area="'+r.i+'">'+path+'</g>'
}).join('')
return '<div class="mapbox"><svg class="area" viewBox="'+g.viewBox+'" role="group" aria-label="Forecast readiness by area">'+shapes+labels+'</svg><div class="tip"></div></div><div class="legend">'+['Lower historical error than last count','No demonstrated skill over last count','Withheld','Unassigned','Insufficient evaluation'].map((v,i)=>'<span><i style="background:'+fills[i]+'"></i>'+v+'</span>').join('')+'</div>'+(matched<s.total?'<p class="hint">'+n(s.total-matched)+' areas have no local boundary. See the table.</p>':'')
}
function fcReadiness(){
const s=readinessSummary(model,horizon)
const leaf=area.length===3
return `<section class="panel fc-ready" aria-labelledby="fc-ready-title">
<div class="between viewhead"><h2 id="fc-ready-title" tabindex="-1">Forecast readiness</h2><div class="row">${area.length?'<button class="link" id="fc-parent">'+icon('ArrowLeft')+'Parent area</button>':''}<button class="link" id="fc-area-export">${icon('Download')}Area CSV</button></div></div>
<p class="hint">${esc(model.place)} · ${esc(model.meta.name)} · ${esc(model.cutoff)} · ${horizon}-week lead. Select an area for its own forecast. Parent estimates stay separate.</p>
<div class="fc-ready-stats"><span><b>${n(s.eligible)} / ${n(s.total)}</b> ${['regions or cities','zones or groups','local units','local unit'][area.length]} eligible · sufficient data</span><span><b>${n(s.total-s.eligible)}</b> withheld</span><span>${s.evaluated?'<b>'+n(s.wins)+' / '+n(s.evaluated)+'</b> lower historical error than last count':'Insufficient evaluation'}</span><span><b>${n(s.evaluated-s.wins)}</b> no demonstrated skill over last count</span></div>
<div class="${leaf?'':'fc-rdy-wrap'}">${leaf?'':'<div id="fc-geometry">'+fcMap(s)+'</div>'}
<div class="scroll fc-ready-table" tabindex="0" aria-label="Forecast readiness details"><table class="grid">
<thead><tr><th>Area</th><th>Eligibility</th><th>Historical skill</th><th>Last usable</th><th>Tests</th><th>Ridge MAE</th><th>Last count MAE</th></tr></thead>
<tbody>${s.rows.map((r,i)=>`<tr><td>${leaf?esc(r.name):'<button class="link" data-fc-area="'+i+'">'+esc(r.name)+'</button>'}</td><td class="fc-why">${forecastSkill(r).eligibility}${!r.ok?'<small class="fc-why">'+esc(r.reason)+'</small>':''}</td><td class="fc-why">${fcReadinessStatus(r)}</td><td>${esc(r.last||'None')}</td><td>${n(forecastSkill(r).tests)}</td><td>${n(r.mae)}</td><td>${n(r.naiveMae)}</td></tr>`).join('')}</tbody>
</table></div></div>
<p class="hint">Eligibility means sufficient usable history and training/evaluation pairs, not better performance than the baseline. A usable week has a count and at least 60% usable reports. Historical skill compares ridge with repeating the last count using unrounded mean absolute errors (MAE) on the same targets at the selected lead. Six to twelve retrospective comparisons are required by the current model; they do not establish future accuracy. Withheld areas may still require review.</p>
${area.length<2&&model.condition!==ALL?'<div class="fc-census line"><button class="link" id="fc-scan">'+icon('Layers')+'Check every local unit</button><div id="fc-scan-result" role="status"></div></div>':''}
</section>`
}
async function fcScanUnits(){
const source=model,h=horizon,status=$('#fc-scan-result'),button=$('#fc-scan')
if(!status||source.condition===ALL)return
button.disabled=true
const groupKey=p=>[p.region,p.zone,p.woreda].join('\u001f')
const byUnit=new Map(places.filter(current).map(v=>[groupKey(v),[]]))
const epochs=raw.weeks.filter(w=>w<=source.cutoff)
for(const week of epochs)for(const x of rowsOf(week,[source.condition])){
byUnit.get(groupKey(x))?.push({week,cases:x.cases,expected:1,valid:x.cases==null?0:1,completeness:x.status==='Missing'?0:100,timeliness:x.status==='On time'?100:0})
}
let done=0,eligible=0,wins=0,evaluated=0,all=0
const reasons=new Map()
for(const series of byUnit.values()){
if(done%24===0){
status.textContent='Checking '+n(done)+' of '+n(byUnit.size)+'…'
await new Promise(resolve=>setTimeout(resolve,0))
if(model!==source||horizon!==h)return
}
const span=series.length!==epochs.length?new Map(series.map(r=>[r.week,r])):null
const f=forecastSeries(span?epochs.map(week=>span.get(week)||{week,cases:null,expected:0,valid:0}):series),r=f.results[h-1]
if(r.ok){eligible++;const skill=forecastSkill(r);if(skill.evaluated)evaluated++;if(skill.lower)wins++}
else{const why=series.length?r.reason:'No scheduled records.';reasons.set(why,(reasons.get(why)||0)+1)}
if(f.results.every(t=>t.ok))all++
done++
}
status.innerHTML='<b>'+n(eligible)+' of '+n(done)+' local units eligible · sufficient data at a '+h+'-week lead.</b> '+(evaluated?'Ridge had lower historical error than last count in '+n(wins)+' of '+n(evaluated)+' evaluated units. '+n(evaluated-wins)+' had no demonstrated skill over last count. ':'Insufficient evaluation. ')+n(all)+' eligible at all four leads. Eligibility does not establish forecast skill.'+(reasons.size?'<details><summary>Why forecasts were withheld ('+n(done-eligible)+')</summary>'+[...reasons.entries()].sort((a,b)=>b[1]-a[1]).map(([reason,count])=>'<p><b>'+n(count)+'</b> · '+esc(reason)+'</p>').join('')+'</details>':'')
button.disabled=false
}
document.addEventListener('click',e=>{
const node=e.target.closest('[data-fc-area],#fc-parent,#fc-scan,#fc-area-export,#fc-rdy-jump')
if(!node)return
if(node.id==='fc-rdy-jump')return $('#fc-ready-title')?.focus()
if(node.id==='fc-scan')return fcScanUnits()
const s=readinessSummary(model,horizon)
if(node.id==='fc-area-export'){
const header=['Dataset','Version','Parent','Area','Indicator','Reference week','Lead weeks','Last usable','Comparison','Ridge MAE','Last count MAE','Tests','Withheld reason','Eligibility','Relative MAE improvement %','Evaluation type']
const data=s.rows.map(r=>[model.simulated?model.varied?'Simulation (varied reporting)':'Simulation':'Local CSV',model.sourceVersion,area.join(' / '),r.name,model.meta.name,model.cutoff,horizon,r.last,fcReadinessStatus(r),r.mae,r.naiveMae,r.tests,r.reason,forecastSkill(r).eligibility,forecastSkill(r).improvement,'Retrospective paired comparisons; not prospective validation'].map(v=>typeof v==='string'&&/^[=+@-]/.test(v)?"'"+v:v))
return save('forecast-readiness.csv',csvRows([header,...data]))
}
area=node.id==='fc-parent'?area.slice(0,-1):[...area,s.rows[+node.dataset.fcArea].name]
resetQueue();draw();$('#fc-ready-title')?.focus()
})


const issuedForecasts=[]
function fcArchiveKey(m){
return JSON.stringify([area,m.condition])
}
function fcFreeze(m){
if(!m.history?.length||!m.forecast?.ok)return false
const scope=fcArchiveKey(m)
if(issuedForecasts.some(x=>x.scope===scope&&x.origin===m.cutoff))return false
const inputs=m.history.map(({week,cases,expected,valid,completeness,timeliness})=>Object.freeze({week,cases,expected,valid,completeness,timeliness}))
const selected=activeForecast(m).results
const estimates=m.forecast.results.map(({h,week,prediction,low,high,reason})=>Object.freeze({h,week,prediction,low,high,reason,adaptive:freezeAdvice(m,h),review:fcReviewCapture(selected[h-1])}))
issuedForecasts.push(Object.freeze({scope,area:Object.freeze([...area]),indicator:m.meta.name,version:m.sourceVersion,origin:m.cutoff,saved:new Date().toISOString(),method:m.forecast.method,rule:evRulePct,baseline:m.forecast.baseline,inputs:Object.freeze(inputs),estimates:Object.freeze(estimates)}))
return true
}
function fcScores(m,h){
const byWeek=new Map(m.history.map((r,i)=>[r.week,i]))
return issuedForecasts.filter(x=>x.scope===fcArchiveKey(m)&&byWeek.has(x.origin)).sort((a,b)=>b.origin.localeCompare(a.origin)).map(x=>{
const f=x.estimates[h-1],index=byWeek.get(f.week),outcome=m.history[index]
const observed=fcUsableWeek(outcome)?outcome.cases:null
const recalculated=forecastSeries(m.history.slice(0,byWeek.get(x.origin)+1)).results[h-1]
const replay=recalculated.ok?recalculated.prediction:null
const error=v=>observed!=null&&Number.isFinite(v)?Math.abs(observed-v):null
return {x,f,replay,observed,status:index==null?'Pending':observed==null?'Insufficient coverage':'Observed',issuedError:error(f.prediction),replayError:error(replay),adaptiveError:error(f.adaptive?.prediction)}
})
}
function fcArchive(m,h){
const scores=fcScores(m,h)
const locked=scores.some(z=>z.x.origin===m.cutoff)
const pairs=scores.filter(z=>z.issuedError!=null&&z.replayError!=null)
const mean=k=>n(pairs.reduce((acc,z)=>acc+z[k],0)/pairs.length)
return `<section class="panel fc-archive" id="fc-archive"><div class="between">
<h2 id="fc-archive-title" tabindex="-1">Forecast archive</h2>
<div class="row">${scores.length?'<button type="button" class="link" id="fc-archive-export">'+icon('Download')+'Export archive</button>':''}
${m.forecast.ok?locked?'<b>Saved · '+esc(m.cutoff)+'</b>':'<button id="fc-freeze" type="button" class="btn">Save all leads</button>':''}</div></div>
<p class="hint">Keep each reference week’s first saved estimate, its inputs and source version. Recording a decision saves an available forecast. Change to a later week to compare it with observed counts. Earlier weeks are retrospective exercises. Only estimates saved before a target occurs qualify for prospective evaluation.</p>
${scores.length?`<div class="fc-ready-stats"><span><b>${h}-week</b> lead</span><span><b>${pairs.length}</b> paired outcomes</span>${pairs.length?'<span>Saved ridge MAE <b>'+mean('issuedError')+'</b></span><span>Replay MAE <b>'+mean('replayError')+'</b></span>':''}</div>
<div class="scroll" tabindex="0" aria-label="Saved and recalculated estimates"><table class="grid"><thead><tr><th>Reference · version</th><th>Target</th><th>${ewText("First saved selection","መጀመሪያ የተረጋገጠ ምርጫ")}</th><th>Saved ridge</th><th>Replay</th><th>Observed</th><th>Saved error</th><th>Replay error</th><th>Saved blend</th><th>Blend error</th></tr></thead>
<tbody>${scores.map(({x,f,replay,observed,status,issuedError,replayError,adaptiveError})=>`<tr><td>${esc(x.origin)} · ${esc(x.version)}<small>${esc(x.saved.slice(0,16).replace('T',' '))} UTC</small></td><td>${esc(f.week)}</td><td>${f.review?fcChoiceName(f.review.choice)+' · '+n(f.review.prediction)+'<small>'+fcMotiveName(f.review.motive)+'</small>':'–'}</td><td>${f.prediction==null?'Withheld':n(f.prediction)+' ('+n(f.low)+'–'+n(f.high)+')'}</td><td>${replay==null?'Withheld':n(replay)}</td><td>${observed==null?status:n(observed)}</td><td>${n(issuedError)}</td><td>${n(replayError)}</td><td>${n(f.adaptive?.prediction)}</td><td>${n(adaptiveError)}</td></tr>`).join('')}</tbody></table></div>
<p class="hint">Replays use current revisions through the original reference week. All errors use the same current observation. Older snapshots without an adaptive estimate show a dash. Scores include only paired estimates with a usable target. Export includes saved inputs for the selected area and indicator through ${esc(m.cutoff)}.</p>`:'<p class="hint">No snapshots through '+esc(m.cutoff)+' for this selection. Try saving a week with subsequent observations.</p>'}
</section>`
}
document.addEventListener('click',e=>{
const el=e.target.closest('#fc-freeze,#fc-archive-export')
if(!el)return
if(el.id==='fc-archive-export'){
const data={source:model.simulated?(model.varied?'Simulation (varied reporting)':'Simulation'):'Local CSV',version:model.sourceVersion,cutoff:model.cutoff,lead:horizon,scores:fcScores(model,horizon)}
return save('forecast-archive.json',JSON.stringify(data,null,2),'application/json')
}
if(fcFreeze(model)){
persist()
$('#fc-archive').outerHTML=fcArchive(model,horizon)
$('#fc-archive-title')?.focus()
toast('Review snapshot saved for all leads.')
}
})

let monthly=false
const sectionReviews=new Set()
function monthsThrough(cutoff){
const spans=[],ms=7*86400000
const key=t=>new Date(t).toISOString().slice(0,7)
for(const w of raw.weeks){
if(w>cutoff)break
const jan4=new Date(Date.UTC(+w.slice(0,4),0,4))
const date=+jan4+(4-(jan4.getUTCDay()||7))*86400000+(+w.slice(6)-1)*ms
const name=key(date)
if(spans.at(-1)?.name!==name)spans.push({name,span:[],label:new Date(date).toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'}),start:key(date-ms)!==name})
const item=spans.at(-1)
item.span.push(w)
item.complete=item.start&&key(date+ms)!==name
}
return spans
}
function calendarWindow(){
const choices=monthsThrough(week),selected=choices.filter(m=>m.complete).at(-1)||choices.at(-1)
const prev=choices[choices.indexOf(selected)-1]
return {selected,prev:selected.complete&&prev?.complete?prev:null}
}
function monthPicker(){
const choices=monthsThrough(raw.weeks.at(-1)).filter(m=>m.complete).map(m=>[m.span.at(-1),m.label])
if(!model.fullMonth)choices.push([model.cutoff,model.monthLabel+' · partial'])
return pick('month','Reporting month',choices.reverse(),model.cutoff,'CalendarDays')
}
function compute(projection){
const read=projection?.read||rollup, indicator=projection?.indicator||condition
const previewWeek=projection&&view!=='bulletins'
const reporting=!!projection||view==='bulletins',month=reporting&&!previewWeek&&monthly?calendarWindow():null
const cutoff=month?month.selected.span.at(-1):week
const ix=raw.weeks.indexOf(cutoff),L=month?month.selected.span.length:reporting&&!previewWeek?windowSize:1
const span=raw.weeks.slice(ix-L+1,ix+1)
const result=read(span),needsModel=reporting||view==='overview'||view==='forecast'||view==='intelligence'||view==='decisions'
const weeks=raw.weeks.slice(needsModel?0:Math.max(ix-11,0),ix+1)
const allHistory=weeks.map(w=>({week:w,...(w===cutoff&&L===1?result.now:read([w],true).now)}))
const series=allHistory.slice(-12)


const history=allHistory.map(r=>r.target?{...r.target,week:r.week}:r)
const forecast=needsModel?forecastSeries(history):null
const previous=month?month.prev?.span||[]:ix+1<2*L?[]:raw.weeks.slice(ix-2*L+1,ix-L+1)
const earlier=reporting&&previous.length?read(previous):null
const prev=reporting?earlier?.now||null:series.at(-2)||null
if(earlier){
const groups=new Map(earlier.groups.map(g=>[g.name,g]))
for(const g of result.groups)g.prev=groups.get(g.name)
}
const meta=byCondition.get(indicator)||{name:`National priorities (${core.length})`,am:`ብሔራዊ ቅድሚያ የተሰጣቸው አመልካቾች (${core.length})`,kind:'aggregate',group:'National'}
const singleDeath=meta.kind==='death'
if(!projection)metrics.cases=singleDeath?'Reported deaths':meta.kind==='event'?'Reported events':condition===ALL?'Cases and events':'Reported cases'
if(!projection&&singleDeath&&trendMetric==='deaths')trendMetric='cases'
const periodName=a=>a.length>1?a[0]+' – '+a.at(-1):a[0]||''
const period=(month?month.selected.name+' · ':'')+periodName(span)
const previousPeriod=(month?.prev?month.prev.name+' · ':'')+periodName(previous)
const output={...result,scope:area.slice(),span,previous,sourceVersion:getRevisionKey(),meta,singleDeath,place:locationName(),condition:indicator,period,cutoff,simulated:demo,varied:demo&&variedReporting,prev,series,forecast,history,windowSize:L,previousWindowSize:previous.length,previousPeriod,
monthly:!!month,fullMonth:month?.selected.complete,monthLabel:month?.selected.label,slice:!projection&&view==='quality'?selectedRows(week):[]}
if(reporting)output.match=matchedTrend(output,projection?.reader)
return output
}
function reviewId(language,key){
return JSON.stringify([area,condition,model.period,model.monthly,language,key])
}
function reportLanguage(am,m=model){
return am?{...m,place:locationName(true),groups:m.groups.map(s=>({...s,name:ref([...area,s.name])?.am||s.name}))}:m
}
function reportParts(m,am){
const t=(en,et)=>am?et:en
const parts=narrative(m,am),finding=learnedLead(m,am)
if(finding)parts.splice(1,0,{key:'model',title:finding.notable?t('Notable model discrepancy','ከሞዴሉ ግምት ጋር ጉልህ ልዩነት አለ'):t('No notable discrepancy','ጉልህ ልዩነት አልታየም'),...finding})
for(const section of parts){
if(section.key!=='model'&&section.key!=='forecast')continue
const w=section.comparison?.week||m.cutoff,r=m.history?.find(o=>o.week===w)
if(!r?.expected)continue
section.evidence+=t(' · '+w+' usable inputs '+n(r.valid)+'/'+n(r.expected),' · '+w+' ጥቅም ላይ የዋሉ ሪፖርቶች '+n(r.valid)+'/'+n(r.expected))
}
return parts
}
function draftPage(m,am){
const l=am?'am':'en',t=(en,et)=>am?et:en
const parts=reportParts(m,am)
const selected=key=>sectionReviews.has(reviewId(l,key))
const reviewedCount=parts.filter(p=>selected(p.key)).length
const title=m.monthly?t('Monthly narrative','ወርሃዊ ትንታኔ'):m.windowSize===1?t('Weekly narrative','ሳምንታዊ ትንታኔ'):t(m.windowSize+'-week narrative','የ'+m.windowSize+' ሳምንታት ትንታኔ')
const status=t(`${reviewedCount} of ${parts.length} narrative sections checked`,`ከ${parts.length} የትንታኔ ክፍሎች ${reviewedCount} ተገምግመዋል`)
const measure=am?m.meta.am:m.meta.name
const figureChecked=selected('figures')
const figureTitle=t('Chart and tables','ገበታና ሰንጠረዦች')
const figureLabel=figureChecked?t('Checked','ተገምግሟል'):needsRecheck(l,'figures')?t('Recheck','እንደገና ይገምግሙ'):t('Mark checked','ገምግሜያለሁ')
const mismatch=activeDraft?.mismatch?.length||activeDraft?.languageIssues?.length
const month=m.monthly?t('Weeks are assigned to the month containing Thursday.','እያንዳንዱ ሳምንት የሚቆጠረው ሐሙስ በሚውልበት ወር ውስጥ ነው።'):''
const noForecast=!parts.some(x=>x.key==='forecast')?t('Insufficient evidence for a weekly projection.','ለሳምንታዊ ትንበያ በቂ መረጃ የለም።'):''
const source=m.simulated?m.varied?t('Simulated · Varied reporting','የማሳያ መረጃ · የተለያየ የሪፖርት አቀራረብ'):t('Simulated data','የማሳያ መረጃ'):t('Local CSV','ከፋይል የገባ መረጃ')
return `<section class="paper narrative${parts.some(p=>p.key==='model')?' extended':''}" lang="${l}">
<div class="epb-row epb-line"><div class="epb-brand">EpiWatch <span style="color:#067b73">Ethiopia</span></div><div class="epb-badge">${t('Draft','ረቂቅ')} · ${source} · ${m.sourceVersion}</div></div>
<div class="epb-row"><h2 class="epb-title">${title}</h2><strong>${esc(m.period)}</strong></div>
<div class="epb-scope">${esc(m.place)} &nbsp; / &nbsp; ${esc(measure)}</div>
<div class="reviewline">${icon('ClipboardCheck')}<strong>${status}</strong><span>${t('For expert review','ለባለሙያ ግምገማ')}</span></div>
${m.monthly&&!m.fullMonth?'<b>'+t('Partial month only.','የወሩ ከፊል መረጃ ብቻ።')+'</b>':''}
${parts.map((s,i)=>{
const done=selected(s.key),label=t('Checked','ተገምግሟል')
return `<div class="evidence${needsRecheck(l,s.key)?' recheck':''}"><div class="epb-row"><h3><span>0${i+1}</span> ${esc(s.title)}</h3>
${btn('verify-'+l+'-'+s.key,done?label:needsRecheck(l,s.key)?t('Recheck','እንደገና ይገምግሙ'):t('Mark checked','ገምግሜያለሁ'),done?'CheckCheck':'Check','verify'+(done?' done':''),`aria-pressed="${done}" aria-label="${esc(s.title)} · ${done?t('Reopen','እንደገና ክፈት'):t('Mark checked','ገምግሜያለሁ')}"`)}
${done?`<span class="checkedPrint">✓ ${label}</span>`:''}</div>
<p>${esc(s.text)}</p><div class="basis">${esc(s.evidence)}</div></div>`
}).join('')}
<div class="epb-row figure-check"><strong>${figureTitle}</strong>
${btn('verify-'+l+'-figures',figureLabel,figureChecked?'CheckCheck':'Check','verify'+(figureChecked?' done':''),`aria-pressed="${figureChecked}" aria-label="${figureTitle} · ${figureLabel}"`)}
<span class="checkedPrint">${figureChecked?'✓ '+figureLabel:t('Review pending','ግምገማ ይጠበቃል')}</span></div>
${mismatch?`<p class="rev-warning">${t('Drafts disagree. Check figures, meaning and reporting periods.','በረቂቆቹ መካከል ልዩነት አለ። ቁጥሮቹን፣ ትርጉሙንና የሪፖርት ጊዜውን ያረጋግጡ።')}</p>`:''}
<div class="epb-note">${month} ${noForecast} ${t('Check the source figures and interpretation before sharing. Estimates describe reported counts only.','ከማጋራት በፊት ዋናውን መረጃና ትንታኔውን ያረጋግጡ። ግምቶቹ የሚመለከቱት የተመዘገቡ ቁጥሮችን ብቻ ነው።')}</div>
<div class="epb-row epb-end"><span>${t('Independent research demo · No operational decisions','ገለልተኛ የምርምር ማሳያ · ለተግባራዊ ውሳኔ አይጠቀሙበት')}</span>${source}</div></section>`
}
function verifyPart(a){
const [,l,key]=a.split('-'),id=reviewId(l,key)
if(sectionReviews.has(id))sectionReviews.delete(id)
else sectionReviews.add(id)
rvBulletinEvent(l,key,sectionReviews.has(id)?"checked":"reopened")
const el=$('.narrative[lang="'+l+'"]')
el.outerHTML=draftPage(reportLanguage(l==='am'),l==='am')
refreshReviewSummary()
fitSheets()
$('[data-act="'+a+'"]').focus({preventScroll:true})
}
function reports(){
if(condition===ALL)return singleConditionGate()
syncDraft()
const sizes=[1,4,13].filter(l=>l<=raw.weeks.indexOf(week)+1).map(l=>[l,l===1?'Weekly':l+' weeks'])
sizes.splice(1,0,['month','Monthly'])
const wrap=content=>`<div class="holder"><div class="sheet">${content}</div></div>`
const sheet=am=>{const data=reportLanguage(am);return wrap(draftPage(data,am))+wrap(bulletin(data,am))}
return `<div class="panel between reporttools"><div class="row">${pick('span','Report length',sizes,monthly?'month':windowSize,'CalendarRange')}
<div class="tabs">${['en','am','both'].map((l,i)=>btn('lang-'+l,['English','አማርኛ','Both'][i],'',l===lang?'selected':'',`aria-pressed="${l===lang}"`)).join('')}</div></div>
<div class="row">${btn('forecast','View forecast','ChartSpline','link')}${btn('save','Download report','Download','btn','title="Save a standalone HTML report"')}</div></div>
${monthly?`<p class="monthnote"><strong>${esc(model.monthLabel)}${model.fullMonth?'':' · Partial month'}</strong> · ${model.windowSize} reporting weeks. Each week belongs to the month containing Thursday. ${model.fullMonth?'The default is the last complete month through the selected week.':'No full month is available through the selected week.'}</p>`:''}
${ewAssistant.note()}
${revisionPanel()}
${matchedPanel(model)}
<p class="hint" style="margin-top:12px">Drafts use bilingual templates. When history permits, a fitted model highlights a gap only if it reaches both 5 counts and 5.0% of the estimate. This reporting rule does not trigger alerts. A second model estimates next week. Check each section against its evidence. Review marks appear in downloads and clear when you reload or replace the data.</p>
<div class="preview">${lang!=='am'?sheet(false):''}${lang!=='en'?sheet(true):''}</div>`
}
function fitSheets(){
for(const p of $$('.paper')){
p.classList.remove('tight','compactPrint')
if(p.scrollHeight>p.clientHeight+2)p.classList.add('tight')
if(p.scrollHeight>p.clientHeight+2)p.classList.add('compactPrint')
}
}


let lastMatchKey='',lastMatchValue=null
function matchedTrend(m,reader=rowsOf){
if(!m?.previous?.length||!m.span?.length||!Number.isFinite(m.prev?.cases)||!Number.isFinite(m.now?.cases))return null
const scope=m.scope||area,aggregate=m.condition===ALL
const cacheKey=JSON.stringify([getRevisionKey(),scope,m.condition,m.span,m.previous])
if(reader===rowsOf&&cacheKey===lastMatchKey)return lastMatchValue
const names=aggregate?core.filter(c=>!isDeath(c)):[m.condition]
const inScope=r=>scope.every((x,i)=>r[fields[i]]===x)
const stride=demo?raw.places.length*raw.conditions.length:0
const units=new Map()
for(const [side,weeks] of [m.previous,m.span].entries()){
for(const w of weeks){
for(const row of reader(w,names,inScope)){
if(!Number.isFinite(row.cases))continue
const key=stride?row.id%stride:[row.region,row.zone,row.woreda,row.condition].join('\u001f')
let entry=units.get(key)
if(!entry){entry=[0,0,0,0];units.set(key,entry)}
entry[side]++;entry[2+side]+=row.cases
}
}
}
let matched=0,before=0,after=0,joined=0,lost=0,partial=0
const a=m.previous.length,b=m.span.length,averaged=a!==b
for(const [x,y,u,v] of units.values()){
if(x===a&&y===b){matched++;before+=u;after+=v}
else if(!x)joined++
else if(!y)lost++
else partial++
}
const prior=m.prev.cases/(averaged?a:1),current=m.now.cases/(averaged?b:1)
if(averaged){before/=a;after/=b}
const rate=(x,y)=>x>0?(y-x)*100/x:null
const result={matched,before:matched?before:null,after:matched?after:null,prior,current,joined,lost,partial,priorOnly:prior-before,currentOnly:current-after,
allPct:rate(prior,current),matchedPct:rate(before,after),reversed:matched>0&&(current-prior)*(after-before)<0,aggregate,averaged}
if(reader===rowsOf){lastMatchKey=cacheKey;lastMatchValue=result}
return result
}
function matchRate(value){
return !Number.isFinite(value)?'–':Math.abs(value)<.05?(value?'≈0.0%':'0.0%'):(value>0?'+':'')+pct(value).replace('-','−')
}
function matchCaption(z,am=false){
const unit=am?z.aggregate?'የአካባቢና የአመልካች ጥምረቶች':'አካባቢዎች':z.aggregate?'unit–indicator pairs':'local units'
if(!z.matched)return am?'በሁለቱም ወቅቶች ሙሉ መረጃ የላከ የጋራ አቅራቢ የለም።':'No common contributor had usable counts in every week.'
const change=z.matchedPct===null?'':' ('+matchRate(z.matchedPct)+')'
const label=am?'በተመሳሳይ '+n(z.matched)+' '+unit+(z.averaged?' ሳምንታዊ አማካይ':''):z.matched===1?'Same '+n(z.matched)+(z.aggregate?' unit–indicator pair':' local unit')+(z.averaged?' · weekly average':''):'Same '+n(z.matched)+' '+unit+(z.averaged?' · weekly average':'')
const warn=z.reversed?(am?' የለውጡ አቅጣጫ ተቃራኒ ነው። የሪፖርት ክፍተቶችን ይፈትሹ።':' Trends disagree. Check reporting gaps.'):''
return label+' · '+n(z.before)+' → '+n(z.after)+change+(am?'።':'.')+warn
}
function matchedPanel(m){
const z=matchedTrend(m)
if(!z)return ''
const type=z.aggregate?'unit–indicator pairs':'local units'
const row=(title,a,b,p)=>`<div><small>${title}</small><strong>${n(a)} → ${n(b)}</strong><b>${matchRate(p)}</b></div>`
return `<section class="panel match-panel${z.reversed?' match-alert':''}"><div class="between"><h2>Who reported in both periods?</h2><small>${esc(m.previousPeriod)} → ${esc(m.period)}</small></div>
<div class="match-figures">${row(z.averaged?'All usable counts · weekly average':'All usable counts',z.prior,z.current,z.allPct)}${row(n(z.matched)+' matched '+type+(z.averaged?' · weekly average':''),z.before,z.after,z.matchedPct)}</div>
${z.reversed?'<p class="rev-warning"><b>Trends disagree.</b> Check the changing mix of reporting units before interpreting the difference.</p>':!z.matched?'<p class="rev-warning">No contributor supplied usable counts for every week in both periods.</p>':''}
<details${z.reversed?' open':''}><summary>Reporting changes and calculation</summary><p class="hint">${n(z.joined)} ${type} contributed only in the current period and ${n(z.lost)} only in the previous one.${z.partial?' '+n(z.partial)+' contributed to both with gaps.':''} Outside the matched group, counts totalled ${n(z.priorOnly)} → ${n(z.currentOnly)}.${z.averaged?' All counts are weekly averages because the periods differ in length.':''}</p>
<p class="hint">The matched group includes usable counts, including reported zeros, in every week of both periods. Missing reports may still bias the comparison. These figures cannot establish a change in incidence. A dash means unavailable, including a percentage change from zero.</p></details></section>`
}



function notableGap(gap,estimate){
return Math.abs(gap)>=5&&Math.abs(gap)>=estimate*.05
}
function learnedLead(m,am=false){
if(!Array.isArray(m?.history)||m.monthly&&!m.fullMonth)return null
const weeks=m.history,L=m.windowSize??1
const stop=m.cutoff?weeks.findIndex(r=>r?.week===m.cutoff)+1:weeks.length
const start=stop-L
if(!Number.isInteger(L)||L<1||start<24)return null
const rates=[],train=[],period=[]
let prev
for(let i=0;i<stop;i++){
const r=weeks[i]
if(!/^\d{4}-W\d\d$/.test(r?.week))return null
const y=+r.week.slice(0,4),w=+r.week.slice(6),jan=new Date(Date.UTC(y,0,4))
const t=+jan+(4-(jan.getUTCDay()||7)+7*(w-1))*86400000
if(new Date(t).getUTCFullYear()!==y||i&&t-prev!==604800000)return null
prev=t
const ok=Number.isSafeInteger(r.cases)&&r.cases>=0&&Number.isSafeInteger(r.valid)&&
Number.isSafeInteger(r.expected)&&r.expected>0&&r.valid<=r.expected&&r.valid/r.expected>=.8
rates[i]=ok?r.cases/r.valid:null
if(i<2||!ok||rates[i-1]===null||rates[i-2]===null)continue
const row={x:rates[i-1],d:rates[i-1]-rates[i-2],y:rates[i],r}
if(i<start)train.push(row)
else period.push(row)
}
if(period.length!==L||train.length<16||train.filter(p=>p.y>0).length<8||
train.every(p=>p.y===train[0].y)||rates.slice(start-8,start).filter(x=>x>0).length<2)return null


const sum=fn=>train.reduce((s,p)=>s+fn(p),0),mean=fn=>sum(fn)/train.length
const mx=mean(p=>p.x),md=mean(p=>p.d),my=mean(p=>p.y)
const sx=Math.sqrt(mean(p=>(p.x-mx)**2))||1,sd=Math.sqrt(mean(p=>(p.d-md)**2))||1
const x=p=>(p.x-mx)/sx,d=p=>(p.d-md)/sd
const xx=sum(p=>x(p)**2)+4,dd=sum(p=>d(p)**2)+4,xd=sum(p=>x(p)*d(p))
const xy=sum(p=>x(p)*(p.y-my)),dy=sum(p=>d(p)*(p.y-my)),det=xx*dd-xd*xd
const bx=(dd*xy-xd*dy)/det,bd=(xx*dy-xd*xy)/det
let best
for(const p of period){
const estimate=(my+bx*x(p)+bd*d(p))*p.r.valid
if(!Number.isFinite(estimate)||estimate<0||estimate>Number.MAX_SAFE_INTEGER)return null
const gap=p.r.cases-estimate
const notable=notableGap(gap,estimate)
if(!best||(notable&&!best.notable)||(notable===best.notable&&Math.abs(gap)>Math.abs(best.gap)))
best={r:p.r,estimate,gap,notable}
}
const {r,estimate,gap,notable}=best
const a=n(r.cases),b=n(estimate),v=n(r.valid)
const cut=weeks[start-1].week,size=train.length
const intro=am?(L>1&&notable?'ትልቁ ጉልህ ልዩነት የታየው በ'+r.week+' ነው። ':'በ'+r.week+' '):
(L>1&&notable?'The largest notable gap was in '+r.week+'. ':'In '+r.week+', ')
const text=am?
intro+'ከ'+v+' ሪፖርቶች የተገኘው ድምር '+a+' ነው። የሞዴሉ ግምት '+b+' ነበር። የሪፖርት አቅራቢዎች ለውጥ ንጽጽሩን ሊያዛባ ይችላል።':
intro+v+' usable '+(r.valid===1?'report':'reports')+' gave a total of '+a+', '+
(a===b?'matching':gap>0?'above':'below')+' the model estimate of '+b+(a===b?' after rounding':'')+'. Changes in who reported can affect this comparison.'
const evidence=am?'ሞዴሉ እስከ '+cut+' ያሉ '+size+' ሳምንታትን ተጠቅሟል። ጉልህ ልዩነት ለመባል ቢያንስ 5 እና ቢያንስ የግምቱ 5.0% መሆን አለበት።':
'Ridge model trained on '+size+' eligible weeks through '+cut+'. A notable gap is at least 5 counts and 5.0% of the estimate.'
return {text,evidence,notable,comparison:{week:r.week,observed:r.cases,estimate,gap}}
}

const askMonthlyEn='Which woredas in my zone submitted all their weekly reports last month?'
const askMonthlyAm='ባለፈው ወር በዞኔ ውስጥ ሁሉንም ሳምንታዊ ሪፖርቶች ያቀረቡት የትኞቹ ወረዳዎች ናቸው?'
function askPriorMonth(){

const month=monthsThrough(week).at(-2)
return month?.complete?month:null
}
function askPlan(input,choice=null){
const am=/[\u1200-\u137f]/.test(input), t=(en,et)=>am?et:en
const fail=(en='Try a suggested question. Use one measure and the exact place or indicator name.',et='ከታች ካሉት ጥያቄዎች አንዱን ይሞክሩ። አንድ መለኪያ ይጠቀሙ።')=>({am,error:t(en,et)})
if(input.length>200||/[<>=@#%$]|[0-9][.,][0-9]/.test(input))return fail()
const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
let q=' '+clean(input)+' '
if(/ (?:patients?|names?|addresses?|records?|personal|identifiers?|individuals?|phones?|line list|id|ids|ስም|ስሞች|ስልክ|አድራሻ|የግል|የታካሚዎች) /.test(q))return fail('Only aggregate questions are supported. Do not enter personal details.','የተጠቃለለ መረጃ ብቻ ይጠይቁ። የግል መረጃ አያስገቡ።')
const use=s=>{
const re=new RegExp(' (?:'+s+')(?= )','g')
let match
q=q.replace(re,(x)=>{match=x.trim();return ''})
return match
}
function identify(options){
const found=new Map(),source=q
for(const [word,key] of options.filter(x=>x[0]).map(([w,k])=>[clean(w),k]).sort((a,b)=>b[0].length-a[0].length)){
if(word&&q.includes(word)&&use((/^[\u1200-\u135a]/.test(word)?'[በየከ]?':'')+word))found.set(key,source.indexOf(word))
}
return [...found.keys()].sort((a,b)=>found.get(a)-found.get(b))
}
const conditions=identify(catalogue.flatMap(c=>[c.name,c.am,...c.aliases].map(x=>[x,c.name])))
if(conditions.length>1)return fail('Ask about one condition at a time.','አንድ አመልካች ይምረጡ።')
const name=conditions[0]||condition,meta=byCondition.get(name)
if(name!==ALL&&!available.includes(name))return fail('This indicator is missing from your file.','ይህ አመልካች በፋይሉ ውስጥ የለም።')

// Resolve a future horizon separately from a report's ISO week.
const future=/ (?:forecasts?|forecasting|predictions?|predict(?:ed|ing)?|projections?|projected|future|tomorrow|will|(?:next|coming|upcoming|following)(?: \d+)? (?:weeks?|months?|years?)|ትንበያ(?:ው|ዎች)?|ይተንብዩ|ይተነብዩ|[በለየ]?(?:ሚቀጥለው|ሚቀጥሉት|መጪው|መጪዎቹ|ቀጣዩ)|ነገ) /.test(q)
const loc=model.groups.map(g=>g.name)
const places=identify(loc.flatMap(x=>[[x,x],[ref([...area,x])?.am,x],...(x==='Somali'?[['ሶማሊ',x]]:[])]))
if(places.length>2)return fail('Compare at most two places by name. For a longer list, ask for a ranking by area.','በስም ማወዳደር የሚቻለው እስከ ሁለት ቦታዎችን ብቻ ነው። ለተጨማሪ ቦታዎች በደረጃ እንዲታዩ ይጠይቁ።')
if(future){


const target=[...area,...places]
const request=ewForecastRequest(q,week)
if(request.error)return fail(...request.error)
q=request.rest
if(!places.length&&area.length)identify([[area.at(-1),1],[ref(area)?.am,1]])
if(!target.length&&demo)use('ethiopia|national|nationwide|nationally|በኢትዮጵያ|ኢትዮጵያ')
const level=use('region|city|zone|woreda|district|ክልል|ዞን|ወረዳ')
if((level&&![['region','city','ክልል'],['zone','ዞን'],['woreda','district','ወረዳ']][target.length-1]?.includes(level))||places.length>1)return fail('Select one place for a weekly forecast.','ለሳምንታዊ ትንበያ አንድ ቦታ ይምረጡ።')
if(isDeath(name))use('deaths?|ሞት|ሞቶች')
else use('cases?|events?|ታማሚዎች|ሕመምተኞች|ክስተቶች')
use('forecasts?|forecasting|predictions?|predict(?:ed|ing)?|projections?|projected|future|tomorrow|will|next|coming|upcoming|following|[1-4]|weeks?|months?|years?|how|many|what|is|the|are|of|for|in|at|be|there|show|me|please|expected|reported|counts?|number|ትንበያ(?:ው|ዎች)?|ይተንብዩ|ይተነብዩ|[በለየ]?(?:ሚቀጥለው|ሚቀጥሉት|መጪው|መጪዎቹ|ቀጣዩ)|ነገ|ሳምንት|ሳምንታት|ወር|ወራት|ስንት|ይኖራሉ|ይኖራል|ይሆናል|ነው|እባክህ|አሳይ|ብዛት|ውስጥ|በ')
if(q.trim())return fail('Check the place and measure. Choose one place within the current filters and ask for its weekly count forecast.','ቦታውንና መለኪያውን ያረጋግጡ። በተመረጠው አካባቢ ውስጥ ለአንድ ቦታ ሳምንታዊ ትንበያ ይጠይቁ።')

const info=fail('For future periods use a weekly forecast. The Forecasts tab estimates reported counts 1–4 weeks after '+week+' when the history is sufficient. It does not predict a calendar month.','እዚህ የሚታዩት የተመዘገቡ ሪፖርቶች ብቻ ናቸው። በቂ መረጃ ካለ ከ'+week+' በኋላ ላሉት ከ1 እስከ 4 ሳምንታት ትንበያ ማየት ይቻላል። ወርሃዊ ትንበያ አይቀርብም።')
return places.length<2?{...info,forecast:{name,path:target,lead:request.lead,week:request.week}}:info
}
const previousMonth=use('(?:last|previous) (?:calendar )?month|ባለፈው ወር|ያለፈው ወር')
const allDistricts=/^(?:which|list|show)(?: the)? (?:districts|woredas)(?: in (?:my|this|the selected) zone)? (?:that )?(?:submitted|sent|provided) all (?:their )?(?:weekly )?reports$/.test(q.trim())||
/^(?:በዞኔ ውስጥ |በዞኔ )?ሁሉንም (?:ሳምንታዊ )?ሪፖርቶች (?:ያቀረቡት|የላኩት) የትኞቹ ወረዳዎች ናቸው$/.test(q.trim())
if(allDistricts&&area.length!==2)return fail('Select a region and one zone, leave the woreda filter at All, then ask again. “My zone” means the selected zone.','ክልልና አንድ ዞን ይምረጡ። የወረዳውን ማጣሪያ ሁሉም ላይ ያድርጉና እንደገና ይጠይቁ።')
if(allDistricts&&!previousMonth||/ (?:month|months|recently|ወር|ወራት) /.test(q))return fail('Which period? Use “last month” for the full Gregorian month before the selected week, or specify ISO weeks.','የትኛው ጊዜ? በጎርጎርዮሳዊ አቆጣጠር ከተመረጠው ሳምንት ወር በፊት ላለው ወር “ባለፈው ወር” ይበሉ።')
const month=previousMonth?askPriorMonth():null
if(previousMonth&&!month)return fail('A full previous month is unavailable. Select a later week or specify the weeks to compare.','ያለፈው ወር ሙሉ መረጃ የለም። የኋለኛ ሳምንት ይምረጡ።')
if(allDistricts){
const names=name===ALL?core.filter(x=>byCondition.get(x)?.group==='Weekly'):[name]
if(!names.length||meta&&meta.group!=='Weekly')return fail('Select a weekly indicator such as Malaria, or National priorities to check its weekly indicators.','እንደ ወባ ያለ ሳምንታዊ አመልካች ወይም ብሔራዊ አመልካቾችን ይምረጡ።')
return {am,name,names,places:[],mode:'complete',key:'valid',weeks:month.span,month:month.name}
}
if(!places.length&&area.length===0&&demo)use('ethiopia|national|nationwide|nationally|across ethiopia|በኢትዮጵያ|ኢትዮጵያ')
const here=area.length&&!places.length&&identify([[area.at(-1),1],[ref(area)?.am,1]]).length
const weeklyReports=/ (?:weekly reports?|ሳምንታዊ ሪፖርቶች) /.test(q)
if(weeklyReports)use('weekly|ሳምንታዊ')
const weeklyNames=weeklyReports?(name===ALL?core:[name]).filter(x=>byCondition.get(x)?.group==='Weekly'):null
if(weeklyReports&&!weeklyNames.length)return fail('Choose an available weekly indicator.','ያለውን ሳምንታዊ አመልካች ይምረጡ።')
const direction=use('increases?|increased|rises?|growth|gains?|ጭማሪ|ጨምሯል')
const decrease=use('decreases?|decreased|declines?|drops?|falls?|reductions?|ቅናሽ|ቀንሷል')
const absolute=use('absolute|magnitude|ፍጹም')
const percent=use('percent(?:age)?|relative|በመቶኛ|መቶኛ')
const signed=use('signed|በቁጥር')
const queries={
completeness:'completeness|reporting coverage|coverage|ሙሉነት|የሪፖርት ሙሉነት|የሪፖርት ሙላት',
timeliness:'timeliness|on time rate|on time reporting|ወቅታዊነት|የሪፖርት ወቅታዊነት',
deaths:'deaths?|died|ሞት|ሞቶች|የሞት',
cases:'cases?|counts?|የሕመም ብዛት|ሕመምተኞች|ታማሚዎች|የበሽታው ብዛት|ተጠቂዎች',
events:'events?|ክስተቶች',
missing:'missing|not received|ጎደሉ|ያልደረሱ|የጎደሉ|አልደረሱም',
received:'received|submitted|የደረሱ|ደረሱ',
late:'late|የዘገዩ|ዘግይተው የደረሱ|ዘገዩ',
flagged:'flags?|flagged|የተለዩ',
expected:'expected|የሚጠበቁ'
}
if(q.includes(' ዘግይተው የደረሱ '))q=q.replace(' ዘግይተው የደረሱ ',' late ')
const keys=Object.keys(queries).filter(k=>use(queries[k]))
const rateWord=use('rate|መጠን')
if(!keys.length&&/ (reports?|ሪፖርቶች) /.test(q))return fail('Please specify received, missing, late or expected reports.','የደረሱ፣ ያልደረሱ፣ የዘገዩ ወይም የሚጠበቁ ሪፖርቶች ብለው ይጠይቁ።')

const levels=['regions?|cities|ክልል|ክልሎች','zones?|ዞን|ዞኖችን?','woredas?|districts?|ወረዳ|ወረዳዎችን?'].map(x=>use(x))
const nested=places.length===1&&levels[area.length+1]
const scopePath=nested?[...area,places.shift()]:[...area]
const namedParent=(nested||here)&&levels[scopePath.length]
if(namedParent){
const parent=scopePath.length-1
if(['region','zone','ክልል','ዞን'].includes(levels[parent]))levels[parent]=undefined
if(!keys.length&&!conditions.length)keys.push('completeness')
use('all|ውስጥ|ያሉ|ያሉትን|የሚገኙ|የሚገኙትን|ሁሉንም')
}
if(levels.some((x,i)=>x&&i!==scopePath.length))return fail('Use the area filters to select the level above the areas you want to compare.','የአካባቢውን ደረጃ ከላይ ይምረጡ።')
if(keys.length>1||(!keys.length&&!conditions.length))return fail()
let key=keys[0]||(isDeath(name)?'deaths':'cases')
if(key==='cases'&&isDeath(name)||key==='events'&&meta?.kind!=='event')return fail()
if(key==='events')key='cases'
const topN=q.match(/ (?:top|bottom) (\d+) /)?.[1]
const worst=use('worst|በጣም ደካማ'),best=use('best|ምርጥ')
const issue=['missing','late','flagged'].includes(key)
if((worst||best)&&!issue&&!['completeness','timeliness'].includes(key))return fail('Use highest or lowest for this measure.','ለዚህ መለኪያ ከፍተኛ ወይም ዝቅተኛ ይጠቀሙ።')
const low=use('bottom(?: \\d+)?|lowest|fewest|least|smallest|ዝቅተኛ|አነስተኛ')||(issue?best:worst)
const high=use('top(?: \\d+)?|highest|most|largest|biggest|ከፍተኛ|ብዙ')||(issue?worst:best)
const ranked=use('rank|ranking|where|by area|by|ደረጃ'),rank=high||low||ranked||levels.some(Boolean)&&!places.length
const limit=Number(topN??(namedParent&&!low&&!high?20:5))
const delta=use('change[ds]?|difference|ለውጥ')||direction||decrease
const versus=use('compared?|comparison|vs|versus|አወዳድር|አነጻጽር')
const compare=delta||versus
const rankChange=!!(rank&&delta)
const ratio=['completeness','timeliness'].includes(key)
if(percent&&ratio&&delta||direction&&decrease||[absolute,signed,percent].filter(Boolean).length>1||(absolute||signed||direction||decrease)&&!rankChange||percent&&!rankChange&&!ratio&&!(rank&&issue)||rateWord&&!ratio&&!(rank&&issue&&!rankChange)||rankChange&&(worst||best||ratio&&percent||absolute&&(direction||decrease))||rank&&versus&&!rankChange)return fail('Ask for one ranking, for example “Top 3 regions by increase in malaria cases”. For rates, compare changes in percentage points.','አንድ ደረጃ ብቻ ይጠይቁ። ለመቶኛ መለኪያዎች ለውጡ በመቶኛ ነጥብ ይገለጻል።')

let trend=use('trends?|weekly|over time|አዝማሚያ|በየሳምንቱ')
const range=use('(?:last |past |previous )?\\d+ weeks|(?:ባለፉት )?\\d+ ሳምንታት')
if(compare&&range&&!places.length&&!rank)trend=true
const prev=use('previous week|last week|ባለፈው ሳምንት')
const now=use('this week|current week|selected week|በዚህ ሳምንት|የዚህ ሳምንት')
const interval=/ (?:\d{4} )?w(?:eek )?\d{1,2} (to|through) (?:\d{4} )?w(?:eek )?\d{1,2} /.test(q)
const dates=q.match(/ (?:\d{4} )?w(?:eek )?\d{1,2}(?= )/g)||[]
for(const d of dates)q=q.replace(d,'')
if(interval)use('through')
const split=use('and|እና')
use('how|many|show|me|the|what|across|overall|us|tell|recorded|been|was|is|were|are|has|had|have|did|do|which|arrived|in|at|of|for|please|reporting|reported|reports?|to|over|from|this|total|number|during|with|there|give|list|as|between|areas?|እባክህ|ስንት|ነው|ስንት|ነበር|ነበሩ|ነበረው|አሳይ|አሳየኝ|ያለው|ያለውን|ብዛት|በ|የ|ሪፖርት|ሪፖርቶች|ተመዘገቡ|የተመዘገቡ|የተመዘገበው|የትኛው|የትኛዎቹ|ያሉት|የትኛው ነው')
if(q.trim())return fail('Use one supported measure and places inside the selected area. Change the filters to ask about another area.','አንድ መለኪያና በተመረጠው አካባቢ ውስጥ ያሉ ቦታዎችን ብቻ ይጠቀሙ።')
if(low&&high||limit<1||limit>20||places.length&&rank||area.length===3&&rank||rank&&trend||split&&!prev&&places.length<2&&dates.length<2)return fail()
const end=raw.weeks.indexOf(week),len=range?+range.match(/\d+/)[0]:trend?Math.min(end+1,8):1
if(dates.length>2||dates.length&&(range||prev||now)||range&&(prev||now)||len>13||len<1||len>end+1)return fail()
const pos=dates.map(d=>{
const [y,w]=d.trim().split(/w(?:eek )?/)
return raw.weeks.indexOf((y.trim()||week.slice(0,4))+'-W'+w.padStart(2,'0'))
}).sort((a,b)=>a-b)
if(rankChange){
if(month||range||dates.length===1||!end||prev&&!now||dates.length===2&&(pos[0]<0||pos[0]>=pos[1]||pos[1]>end))return fail('Use two available ISO weeks, or leave out dates to compare the selected week with the previous week.','ሁለት የተለያዩ ሳምንታትን ይጥቀሱ ወይም የተመረጠውን ሳምንት ከቀዳሚው ጋር ለማነጻጸር ቀን አያስገቡ።')
const weeks=(pos.length?pos:[end-1,end]).map(i=>raw.weeks[i])
const basis=absolute?'absolute':percent?'percent':signed||direction||decrease?'signed':null
const choices=ratio?['signed','absolute']:['signed','absolute','percent']
const selected=basis||(choices.includes(choice)?choice:null)
return {am,name,names:weeklyNames,scopePath,places,key,mode:'rank',weeks,limit,low:!!low,basis:selected,choices:basis?[]:choices,sign:direction?1:decrease?-1:0,clarify:!selected}
}
const choices=rank&&issue&&!percent&&!rateWord?['count','rate']:[]
const basis=rank&&issue&&(percent||rateWord||choice==='rate')?'rate':'count'
const explicitRange=interval&&!compare
if(places.length===2&&delta)return fail('Compare two places in one period, or rank changes across areas.','ሁለት ቦታዎችን በአንድ ጊዜ ያወዳድሩ ወይም ለውጡን በደረጃ ይጠይቁ።')
const mode=rank?'rank':places.length===2?'places':trend?'trend':dates.length===2&&!explicitRange||compare||prev&&now?'compare':'total'
if(month){
if(range||prev||now||dates.length||mode==='compare'||mode==='places'&&trend)return fail()
return {am,name,names:weeklyNames,scopePath,places,key,mode,low:!!low,limit,basis,choices,weeks:month.span,month:month.name}
}
if(explicitRange&&(pos[0]===pos[1]||pos[1]-pos[0]>=13))return fail()
if(mode==='compare'&&(range||trend||dates.length===1||!end)||mode==='places'&&trend||dates.length===2&&!explicitRange&&mode!=='compare'||prev&&now&&mode!=='compare'||trend&&(len<2||prev||dates.length&&!explicitRange))return fail()
const indices=explicitRange?Array.from({length:pos[1]-pos[0]+1},(_,i)=>pos[0]+i):pos.length?pos:mode==='compare'?[end-1,end]:prev?[end-1]:Array.from({length:len},(_,i)=>end-len+i+1)
if(indices.some(i=>i<0||i>end)||indices[0]===indices[1])return fail('Choose a week in the available history through '+week+'.',week+' ድረስ ካሉት ሳምንታት ይምረጡ።')
return {am,name,names:weeklyNames,scopePath,places,key,mode,low:!!low,limit,basis,choices,weeks:indices.map(i=>raw.weeks[i])}
}


let askAudit=null,askOutputAm=null,askChoice=null
function askAnswer(input,outputAm=null,choice=null){
return ewAssistant.answer(input,outputAm,choice)
}
function askReports(input,outputAm=null,choice=null){
askAudit=null
const plan=askPlan(input,choice)
const {error,name,key,weeks,mode,places,limit,low}=plan,am=outputAm??plan.am,t=(en,et)=>am?et:en
const alert=text=>`<div class="notice" lang="${am?'am':'en'}">${esc(text)}</div>`
if(plan.forecast){
const f=plan.forecast,ind=byCondition.get(f.name)
const scope=(am&&ref(f.path)?.am)||f.path.at(-1)||locationName(am)
const label=ind?(am?ind.am:ind.name):t('National priorities','ብሔራዊ ቅድሚያዎች')
return alert(error)+'<button class="link" data-ask-forecast lang="'+(am?'am':'en')+'">'+t('Open weekly forecasts','ሳምንታዊ ትንበያ ይመልከቱ')+' · '+esc(scope)+' · '+esc(label)+' · '+esc(f.week)+' ('+f.lead+t(f.lead===1?' week':' weeks',' ሳምንት')+')</button>'
}
if(error)return alert(error)
if(name===ALL&&['cases','deaths'].includes(key))return alert(t('Choose one indicator for case or death counts. All priorities supports reporting-quality questions. Name a disease in your question or select it in the Condition filter.','የሕመም ወይም የሞት ብዛት ለማየት አንድ አመልካች ይምረጡ። በጥያቄዎ የበሽታውን ስም ይግለጹ።'))
const meta=byCondition.get(name)
const metricLabels=useAm=>{const t=(en,et)=>useAm?et:en; return {valid:t('Woredas with all valid reports','ሁሉንም ትክክለኛ ሪፖርቶች ያቀረቡ ወረዳዎች'),cases:name===ALL?t('Cases and events','ሕመምና ክስተቶች'):meta.kind==='event'?t('Events','ክስተቶች'):t('Reported cases','የሕመም ብዛት'),deaths:t('Reported deaths','የሞት ብዛት'),missing:t('Missing reports','ያልደረሱ ሪፖርቶች'),late:t('Late reports','የዘገዩ ሪፖርቶች'),expected:t('Expected reports','የሚጠበቁ ሪፖርቶች'),flagged:t('Reports with standard flags','የተለዩ ሪፖርቶች'),received:t('Reports received','የደረሱ ሪፖርቶች'),completeness:t('Completeness','የሪፖርት ሙሉነት'),timeliness:t('Timeliness','ወቅታዊነት')}
}
const labels=metricLabels(am),completed=mode==='complete'
const label=labels[key],rate=['completeness','timeliness'].includes(key)||plan.basis==='rate',fmt=rate?pct:n
const scopePath=plan.scopePath||area
const city=x=>(am&&ref([...scopePath,x])?.am)||x
const eligibleCounts=name===ALL&&['cases','deaths'].includes(key)
const names=plan.names||(eligibleCounts?core.filter(x=>!isDeath(x)):name===ALL?core:[name])
const matches=p=>scopePath.every((v,i)=>p[fields[i]]===v)
const compute=span=>collect(span,names,fields[scopePath.length],false,matches)
const changeRank=mode==='rank'&&['absolute','signed','percent'].includes(plan.basis)
const kind=language=>{const tr=(en,et)=>language?et:en;return {
signed:rate&&plan.basis!=='rate'?tr('Percentage-point change','ለውጥ በመቶኛ ነጥብ'):tr('Signed change','ልዩነት ከምልክት ጋር'),
absolute:tr('Absolute change','የለውጥ መጠን'),percent:tr('Percentage change','የመቶኛ ለውጥ'),
count:tr('Number of reports','የሪፖርቶች ብዛት'),rate:tr('Share of expected reports','ከሚጠበቁት ሪፖርቶች በመቶኛ')
}}
const choices=plan.choices?.length?'<div class="askChoices" role="group" aria-label="'+t('Rank by','ደረጃ መስጫ')+'">'+plan.choices.map(k=>'<button type="button" data-ask-basis="'+k+'" aria-pressed="'+(k===plan.basis)+'">'+kind(am)[k]+'</button>').join('')+'</div>':''
const level=(am?['ክልሎችና ከተሞች','ዞኖች','ወረዳዎች']:['Regions and cities','Zones','Local units'])[scopePath.length]
if(plan.clarify){
const subject=meta?(am?meta.am:meta.name):t('National priorities','ብሔራዊ ቅድሚያዎች')
const where=scopePath.at(-1)||locationName(am)
return '<section class="panel askReply" lang="'+(am?'am':'en')+'"><h2>'+t('Which change should determine the ranking?','ደረጃው በየትኛው የለውጥ መለኪያ ይሁን?')+'</h2><p>'+[where,level,subject,label,weeks.join(' → ')].map(esc).join(' · ')+'</p>'+choices+'<p class="hint">'+t('Signed change keeps increases and decreases distinct. Absolute change ranks by size in either direction.','በምልክት ሲሰላ ጭማሪና ቅናሽ ይለያያሉ። በመጠን ሲሰላ የለውጡ አቅጣጫ አይታይም።')+'</p></section>'
}
const result=compute(changeRank?[weeks[1]]:weeks)
const earlier=changeRank?new Map(compute([weeks[0]]).groups.map(g=>[g.name,g])):null
const val=s=>key==='missing'?s.expected-s.received:key==='late'?s.received-s.ontime:s[key]
const local=r=>places.length?r.groups.find(g=>g.name===places[0]):r.now
const series=mode==='trend'||mode==='compare',rank=mode==='rank',geo=rank||mode==='places'||completed
const period=weeks.length===1?weeks[0]:weeks.join(mode==='compare'?' / ':' – ')
const span=changeRank?weeks.join(' → '):weeks.length>2?weeks[0]+' – '+weeks.at(-1):period
const rows=(series?weeks.map(w=>({...local(compute([w])),name:w})):rank||completed?result.groups:mode==='places'?places.map(x=>result.groups.find(g=>g.name===x)):[local(result)])
.map(s=>{
const current=s?.expected?val(s):null
if(!changeRank)return {...s,v:plan.basis==='rate'&&current!=null?100*current/s.expected:current}
const old=earlier.get(s.name),before=old?.expected?val(old):null
const comparable=current!=null&&before!=null&&(plan.basis!=='percent'||before>0)
const delta=comparable?current-before:null
const v=delta==null||plan.sign&&Math.sign(delta)!==plan.sign?null:plan.basis==='percent'?delta/before*100:delta
return {...s,before,current,v,baseValid:old?.valid,baseExpected:old?.expected}
})
const usable=rows.filter(r=>r.v!=null)
if(changeRank&&!usable.length)return '<section class="panel askReply" lang="'+(am?'am':'en')+'">'+choices+alert(t('No area meets this comparison. Both weeks need usable values. Percentage change requires a positive starting value.','ለዚህ ንጽጽር የሚበቃ አካባቢ የለም። ለመቶኛ ለውጥ የመጀመሪያው ዋጋ ከዜሮ መብለጥ አለበት።'))+'</section>'
const score=r=>plan.basis==='absolute'?Math.abs(r.v):plan.sign===-1?-r.v:r.v
if(!usable.length||mode==='places'&&usable.length<2)return alert(t('No usable comparison or count for this selection. Missing values are unavailable.','ለዚህ ምርጫ በቂ መረጃ የለም።'))
const order=completed?usable.filter(g=>g.expected>0&&g.valid===g.expected).sort((a,b)=>a.name.localeCompare(b.name)):rank?usable.sort((a,b)=>(low?1:-1)*(score(a)-score(b))||a.name.localeCompare(b.name)).slice(0,limit):rows
const left=order[0],right=order.at(-1)
const diff=left?.v==null||right?.v==null?null:right.v-left.v
const change=diff==null?t('Change unavailable','ለውጡ አይታወቅም'):(diff>0?'+':'')+(rate?diff.toFixed(1)+t(' percentage points',' የመቶኛ ነጥብ'):n(diff))
const deltaText=v=>(v>0?'+':'')+(plan.basis==='percent'?pct(v):rate?decimal(v)+t(' pp',' ነጥብ'):n(v))
const directionLabel=plan.sign===1?t('Increases','ጭማሪ'):plan.sign===-1?t('Decreases','ቅናሽ'):kind(am)[plan.basis]
const title=completed?t('Weekly submissions','ሳምንታዊ ሪፖርቶች'):rank?(changeRank?directionLabel:low?t('Lowest first','ከዝቅተኛ ጀምሮ'):t('Highest first','ከከፍተኛ ጀምሮ'))+' · '+t(`${order.length} of ${rows.length} areas`,`ከ${rows.length} አካባቢዎች ${order.length}`):mode==='places'?t('Area comparison','የአካባቢ ንጽጽር'):series?t('Weekly comparison','ሳምንታዊ ንጽጽር'):t('Summary','ማጠቃለያ')
const primary=completed?t(order.length+' of '+usable.length+' woredas','ከ'+usable.length+' ወረዳዎች '+order.length):rank?city(left.name)+' · '+(changeRank?deltaText(left.v):fmt(left.v)):mode==='total'?fmt(left.v):fmt(left.v)+' → '+fmt(right.v)+' ('+change+')'
const origin=demo?t('Simulated data','የማሳያ መረጃ'):t('Local CSV','የፋይል መረጃ')
const indicator=meta?(am?meta.am:meta.name):(plan.names?t('Weekly priorities','ሳምንታዊ አመልካቾች'):t('National priorities','ብሔራዊ አመልካቾች'))+' ('+names.length+')'
const scope=scopePath.length?scopePath.map((x,i)=>am&&ref(scopePath.slice(0,i+1))?.am||x).join(' / '):locationName(am)
const path=[origin,scope,...(places.length?[places.map(city).join(' → ')]:[]),indicator,plan.month?plan.month+' · '+span:span].map(esc).join(' · ')
const revision=typeof getRevisionKey==='function'?getRevisionKey():''
const codes=names.map(x=>byCondition.get(x)).map(c=>({catalogue:c.number,en:c.name,am:c.am}))
const calculation=language=>{const t=(en,et)=>language?et:en;return {
cases:t('Sum of usable case or event counts','ጥቅም ላይ የዋሉ የሕመም ወይም የክስተት ቁጥሮች ድምር'),
deaths:t('Sum of usable death counts','ጥቅም ላይ የዋሉ የሞት ቁጥሮች ድምር'),
completeness:t('Received ÷ expected × 100','የደረሱ ÷ የሚጠበቁ × 100'),
timeliness:t('On time ÷ expected × 100','በወቅቱ የደረሱ ÷ የሚጠበቁ × 100'),
missing:t('Expected − received','የሚጠበቁ − የደረሱ'),
late:t('Received − on time','የደረሱ − በወቅቱ የደረሱ'),
received:t('On time + late','በወቅቱ የደረሱ + የዘገዩ'),
flagged:t('Distinct reports with at least one standard flag','ቢያንስ አንድ ምልክት ያላቸው ሪፖርቶች'),
expected:t('All scheduled reports, including missing reports','ያልደረሱትን ጨምሮ የሚጠበቁ ሪፖርቶች'),
valid:t('Usable reports = expected reports > 0. Late reports count once.','ጥቅም ላይ የዋሉ ሪፖርቶች = የሚጠበቁ ሪፖርቶች > 0። የዘገዩ ሪፖርቶች አንድ ጊዜ ይቆጠራሉ።')
}[key]}
const formula=language=>{
const tr=(en,et)=>language?et:en
const metric=calculation(language)
if(plan.basis==='rate')return '('+metric+') '+tr('÷ expected × 100','÷ የሚጠበቁ × 100')
if(!changeRank)return metric
return metric+' · '+(plan.basis==='percent'?tr('(Later − earlier) ÷ earlier × 100','(የኋላ − የፊት) ÷ የፊት × 100'):tr('Later − earlier','የኋላ − የፊት'))+(plan.basis==='absolute'?tr(' · Sorted by magnitude, sign shown',' · በመጠን የተደረደረ፣ ምልክቱ ይታያል'):'')
}
const basis=formula(am)
const interpretation=rank?'<div class="askIntent"><b>'+t('Ranking','ደረጃ')+'</b> · '+level+' · '+(changeRank?directionLabel+' · '+(plan.sign?kind(am)[plan.basis]+' · ':''):plan.basis==='rate'?kind(am).rate+' · ':'')+(low?t('Smallest first','ከአነስተኛ ጀምሮ'):t('Largest first','ከትልቁ ጀምሮ'))+'</div>'+choices:''

askAudit={review:'Pending bilingual review',source:demo?(typeof variedReporting!=='undefined'&&variedReporting?'Simulation (varied reporting)':'Simulation'):'Local CSV',revision,area:[...scopePath],places,weeks,month:plan.month||null,calendar:'ISO weeks, Gregorian month containing Thursday',indicators:codes,metric:key,calculation:{en:formula(false),am:formula(true)},ranking:rank?{basis:plan.basis,lowestFirst:low,sign:plan.sign||0,limit}:null,labels:{en:metricLabels(false)[key],am:metricLabels(true)[key]},mode,eligible:usable.length,rows:order.map(r=>({area:geo?r.name:places[0]||locationName(),period:series?r.name:span,...(changeRank?{before:r.before,current:r.current,priorUsable:r.baseValid,priorExpected:r.baseExpected}:{}),value:r.v,expected:r.expected,received:r.received,usable:r.valid,unusable:r.received-r.valid,late:r.received-r.ontime}))}
const context=mode==='total'?left:null
const quality=context?'<div class="askProof">'+[
[t('Reports received','የደረሱ ሪፖርቶች'),n(context.received)+' / '+n(context.expected)+' · '+pct(context.completeness)],
[t('Reports with usable counts','ጥቅም ላይ የዋሉ ሪፖርቶች'),n(context.valid)+' / '+n(context.expected)+' · '+pct(context.valid*100/context.expected)],
[t('Received but unusable','የደረሱ ግን ጥቅም ላይ ያልዋሉ'),n(context.received-context.valid)]
].map(([cap,v])=>'<div><small>'+cap+'</small><b>'+v+'</b></div>').join('')+'</div>':''
const monthLine=plan.month?'<p class="askMonth">'+t('Previous Gregorian month relative to '+week+'. Each ISO week belongs to the month containing Thursday.','ከ'+week+' በፊት ያለው ወር በጎርጎርዮሳዊ አቆጣጠር። ሳምንቱ የሚቆጠረው ሐሙስ በሚውልበት ወር ነው።')+'</p>':''
const toolbar='<div class="askActions"><button class="link" data-ask-language="'+(am?'en':'am')+'" lang="'+(am?'en':'am')+'">'+(am?'View in English':'በአማርኛ ይመልከቱ')+'</button><button class="link" data-ask-review>'+icon('Download')+t('Save for bilingual review','ለሁለት ቋንቋ ግምገማ ያስቀምጡ')+'</button></div>'

const changedTable=changeRank?'<div class="scroll"><table class="grid"><thead><tr><th>'+t('Area','አካባቢ')+'</th><th>'+t('Change','ለውጥ')+'</th><th>'+weeks[0]+'</th><th>'+weeks[1]+'</th><th>'+t('Usable / expected in each week','ጥቅም ላይ የዋሉ / የሚጠበቁ በየሳምንቱ')+'</th></tr></thead><tbody>'+order.map(r=>'<tr><td>'+esc(city(r.name))+'</td><td><b>'+deltaText(r.v)+'</b></td><td>'+fmt(r.before)+'</td><td>'+fmt(r.current)+'</td><td>'+n(r.baseValid)+' / '+n(r.baseExpected)+' → '+n(r.valid)+' / '+n(r.expected)+'</td></tr>').join('')+'</tbody></table></div><p class="hint">'+t('Weekly totals may cover different reporting units. Check coverage before interpreting changes.','የሳምንታቱ ሪፖርት አቅራቢዎች ሊለያዩ ይችላሉ። የሪፖርት ሙሉነትን ያረጋግጡ።')+(plan.basis==='percent'?t(' Zero starting values are excluded.','በዜሮ የሚጀምሩ አይካተቱም።'):'')+'</p>':''
const max=usable.reduce((largest,r)=>Math.max(largest,r.v),1)
return `<section class="panel askReply" lang="${am?'am':'en'}">
<div class="between viewhead"><h2>${label}</h2><strong>${title}</strong></div>
<p class="muted">${path}</p>${interpretation}<p class="big">${esc(primary)}</p>
${quality}${monthLine}<p class="askBasis">${basis}</p>
${order.length?'':'<p class="notice">'+t('No eligible woreda submitted valid counts for every expected weekly report.','ለሚጠበቁት ሳምንታዊ ሪፖርቶች ሁሉ ትክክለኛ ቁጥር ያቀረበ ወረዳ የለም።')+'</p>'}
${changeRank?changedTable:`<div class="scroll"><table class="grid"><thead><tr><th>${geo?t('Area','አካባቢ'):t('Week','ሳምንት')}</th><th>${completed?t('Usable / expected','ጥቅም ላይ የዋሉ / የሚጠበቁ'):label}</th>
<th>${t('Received / expected','የደረሱ / የሚጠበቁ')}</th><th>${t('On time','በወቅቱ')}</th><th>${completed?t('Late','የዘገዩ'):t('Usable counts','ጥቅም ላይ የዋሉ ሪፖርቶች')}</th></tr></thead>
<tbody>${order.map(r=>`<tr><td>${esc(geo?city(r.name):series?r.name:span)}</td><td><div class="row"><span class="rankbar"><i style="width:${100*r.v/max}%"></i></span><b>${completed?n(r.valid)+' / '+n(r.expected):fmt(r.v)}</b></div></td><td>${n(r.received)} / ${n(r.expected)}</td><td>${n(r.ontime)}</td><td>${n(completed?r.received-r.ontime:r.valid)}</td></tr>`).join('')}</tbody></table></div>`}
<p class="hint line">${t('Each report covers one unit, indicator and week. Rates use expected reports. Missing or inconsistent counts are excluded. A dash means unavailable.','አንድ ሪፖርት አንድ አካባቢ፣ አመልካችና ሳምንት ይመለከታል። መቶኛው ከሚጠበቁ ሪፖርቶች ይሰላል። ሰረዝ መረጃ አለመኖሩን ያሳያል።')}
${eligibleCounts?t('Combined counts exclude standalone maternal and perinatal deaths and may include overlapping conditions.','ድምሩ የእናቶችንና በወሊድ ዙሪያ የሚከሰትን ሞት የሚያሳዩ አመልካቾችን አያካትትም።'):''}${rank?t(' Areas with unavailable values are omitted. Equal values are ordered by name.',' መረጃ የሌላቸው አካባቢዎች አይካተቱም።'):''}</p>
<details class="askTrace"><summary>${t('Check the source and calculation','ምንጩንና ስሌቱን ይመልከቱ')}</summary>
<p>${esc(origin)}${revision?' · '+esc(revision):''} · ${esc(scope)} · ${weeks.join(' · ')}</p>
<p>${t('Catalogue number and indicator','የማውጫ ቁጥርና አመልካች')} · ${codes.map(c=>esc(c.catalogue+' — '+(am?c.am:c.en))).join(' · ')}</p>
<p>${t('One record per unit, indicator and week. Identical duplicates count once. Conflicting counts are excluded. The review file contains both language labels and the displayed aggregate evidence. Share only through approved channels.','ለአንድ አካባቢ፣ አመልካችና ሳምንት አንድ ሪፖርት ይቆጠራል። የሚጋጩ ቁጥሮች አይካተቱም። ፋይሉን በተፈቀደው መንገድ ብቻ ያጋሩ።')}</p></details>
${toolbar}</section>`
}
let askText=''
function resetAsk(){askChoice=null;askText='';askOutputAm=null;askAudit=null}
function askView(){
const groupName=['regions','zones','woredas'][area.length]
const size=Math.min(8,raw.weeks.indexOf(week)+1)
const samples=[groupName?'Which '+groupName+' had the lowest completeness?':'How many reports were missing?',size>1?'Show the timeliness trend for '+size+' weeks':'How many reports arrived late?',available.includes('Malaria')?'ስንት የወባ ታማሚዎች ተመዘገቡ?':'የሪፖርት ሙሉነት ስንት ነው?',size>1?'የሪፖርት ሙሉነት ለውጥ':'ስንት ሪፖርቶች ደረሱ?']
if(area.length===2&&askPriorMonth()&&(condition===ALL?core.some(x=>byCondition.get(x)?.group==='Weekly'):byCondition.get(condition)?.group==='Weekly')){
samples[1]=askMonthlyEn
samples[3]=askMonthlyAm
}
const prompt=askText||samples[0]
return `<section class="panel askBox"><div class="between viewhead"><h2>${ewText('AI Surveillance Assistant','የክትትል ረዳት')}</h2><span class="sa-local">${ewText('On this device','በዚህ መሣሪያ')}</span></div>
<p class="muted">${ewText('Ask about the selected week or compare reports through '+week+'. Use authorised aggregates only. Leave out personal details.','ስለተመረጠው ሳምንት ይጠይቁ ወይም እስከ '+week+' ያሉ ሪፖርቶችን ያነጻጽሩ። የተፈቀደ አጠቃላይ መረጃ ብቻ ይጠቀሙ። የግል መረጃ አያስገቡ።')}</p>
<form id="askForm" autocomplete="off"><input type="search" id="askQuery" aria-label="Question about aggregate reports" maxlength="200" required value="${esc(prompt)}"><button class="btn primary">${icon('Search')}Ask</button></form>
${ewAssistant.prompts()}<details class="sa-more"><summary>${ewText("More sample questions","ተጨማሪ የጥያቄ ምሳሌዎች")}</summary><div class="askSamples">${samples.map(q=>`<button lang="${/[\u1200-\u137f]/.test(q)?'am':'en'}" data-ask="${esc(q)}">${esc(q)}</button>`).join('')}</div></details>
<details><summary>Supported questions and limits</summary><p>Use counts, deaths, missing or late reports, reports received or expected, standard flags, completeness or timeliness. Ask for one week (W01), a total or trend for up to 13 weeks ending at the filter, compare two weeks or ask for a range such as W40 to W45. Rank up to 20 areas or compare two by name at the next level. From the national view, try “Zones in Somali” to rank zones by completeness or “Malaria cases by zone in Somali” to rank by reported count. A named parent area narrows this answer only. Explicit indicators override the condition filter for this answer only. Use Forecasts for future weeks. Try “Top 3 regions by change in malaria cases” and choose signed, absolute or percentage change. By default, this compares the selected and preceding weeks. Use “highest increase” or “largest decrease” for one direction. For missing reports, “worst” ranks the most missing first. Switch from counts to the share of expected reports to compare areas of different sizes.</p><p>For the previous Gregorian month, select a region and zone, leave the woreda filter at All, and choose a weekly indicator or National priorities. Try “${askMonthlyEn}” National priorities includes only available weekly indicators for that question. The demo resolves “my zone” from the filter. It cannot verify user permissions. The assistant matches your question to bilingual examples on this device. Rules check the scope. Dashboard calculations supply the figures. Clarify unfamiliar questions using the filters or suggested prompts.</p></details></section>
<div id="askResult" aria-live="polite">${askAnswer(prompt,askOutputAm,askChoice)}</div>`
}
function askRun(outputAm=null){
askOutputAm=outputAm
askText=$('#askQuery').value.trim()
$('#askResult').innerHTML=askAnswer(askText,askOutputAm,askChoice)
if(!askAudit&&!ewAssistant.active()){askText='';askOutputAm=null}
}
document.addEventListener('input',e=>{
if(e.target.id==='askQuery'){
$('#askResult').innerHTML=''
resetAsk()
}
})
document.addEventListener('submit',e=>{if(e.target.id==='askForm'){e.preventDefault();askRun()}})
document.addEventListener('click',e=>{
if(e.target.closest('[data-ask-forecast]')){
const target=askPlan($('#askQuery').value.trim()).forecast
if(target){area=target.path;condition=target.name;horizon=target.lead;go('forecast')}
return
}
const b=e.target.closest('[data-ask]')
if(b){askChoice=null;$('#askQuery').value=b.dataset.ask;askRun();return}
const option=e.target.closest('[data-ask-basis]')
if(option){
askChoice=option.dataset.askBasis
askRun(askOutputAm)
$('#askResult [data-ask-basis][aria-pressed="true"]')?.focus?.({preventScroll:true})
return
}
const sw=e.target.closest('[data-ask-language]')
if(sw){askRun(sw.dataset.askLanguage==='am');$('#askResult [data-ask-language]')?.focus?.({preventScroll:true});return}
if(e.target.closest('[data-ask-review]')&&askAudit){
const snapshot=askAudit

askRun(askOutputAm)
if(JSON.stringify(snapshot)===JSON.stringify(askAudit))save('answer-review.json',JSON.stringify(askAudit,null,2),'application/json')
}
})


let lk
function resetLinkages(){lk=null}
function lkRead(text,weeks){
const lines=text.trim().split(/\r?\n/).filter(s=>s.trim())
const split=s=>s.split(',').map(c=>c.trim().replace(/^"(.*)"$/,'$1').trim())
if(split(lines.shift()||'').join(',').toLowerCase()!=='week,rain_mm,temp_c')throw Error('Use the header week,rain_mm,temp_c.')
const result=new Map()
lines.forEach((s,i)=>{
const cells=split(s),[w,r,t]=cells
const bad=msg=>{throw Error('Row '+(i+2)+' • '+msg)}
if(cells.length!==3||(!r&&!t))bad('Supply a week and at least one measurement in three columns.')
if(!weeks.includes(w))bad('Use an ISO week covered by the local health file.')
if(result.has(w))bad('Duplicate week.')
if([r,t].some(v=>v&&(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(v)||!Number.isFinite(+v)||Math.abs(+v)>1000000))||+r<0)bad('Check units and numeric values. Rain cannot be negative.')
result.set(w,[r?+r:null,t?+t:null])
})
if(!result.size)throw Error('Add weekly measurements below the header.')
return result
}
function lkCorr(x,y){
const pairs=x.map((v,i)=>[v,y[i]]).filter(p=>p.every(Number.isFinite)),m=pairs.length
if(m<8)return {m,note:'Need 8 pairs'}
if([0,1].some(i=>pairs.every(p=>p[i]===pairs[0][i])))return {m,note:'No variation'}
const mean=j=>pairs.reduce((s,p)=>s+p[j],0)/m,a=mean(0),b=mean(1)
let xx=0,yy=0,xy=0
for(const [u,v] of pairs){xx+=(u-a)**2;yy+=(v-b)**2;xy+=(u-a)*(v-b)}
return {m,r:Math.max(-1,Math.min(1,xy/Math.sqrt(xx*yy)))}
}
function lkSeries(x,lag,change){
return x.map((_,i)=>{
const j=i-lag,a=x[j],b=x[j-1]
if(!Number.isFinite(a)||change&&!Number.isFinite(b))return null
return change?+(a-b).toFixed(8):a
})
}
function lkPlot(vals,color,format=n){
const good=vals.filter(Number.isFinite)
if(!good.length)return '<div class="lkBlank">No eligible values</div>'
const lo=Math.min(...good),hi=Math.max(...good)
const x=i=>vals.length===1?300:8+584*i/(vals.length-1),y=v=>hi===lo?42:75-66*(v-lo)/(hi-lo)
const path=linePath(vals,(v,i)=>x(i)+','+y(v))
return `<div class="lkPlot" style="color:${color}"><svg aria-hidden="true" viewBox="0 0 600 84" preserveAspectRatio="none"><path stroke="#dce6ee" d="M0 9 H600 M0 42 H600 M0 75 H600" stroke-dasharray="4 4"/><path d="${path}" fill="none" stroke="currentColor" vector-effect="non-scaling-stroke" stroke-width="2.2" stroke-linejoin="round"/></svg>
${vals.map((v,i)=>v==null?'':`<i style="left:${x(i)/6}%;top:${y(v)/.84}%" title="${lk.weeks[i]} · ${format(v)}"></i>`).join('')}</div>`
}
function lkOptions(k,title,options){
return `<div><small>${title}</small>${pick('lk'+k,title,options,lk[k])}</div>`
}
function linkagesView(){
const scope=JSON.stringify(area)
if(!lk||lk.raw!==raw||lk.scope!==scope)lk={raw,scope,met:new Map(),nutrition:new Map(),L:26,D:0,T:0,E:0}
return `<section id="lkRoot" class="panel">${lkInside()}</section>`
}


function lkCohort(weeks,A,B,tag,lag,change,mismatch){
const collectUnits=name=>weeks.map(w=>{
const rows=rowsOf(w,[name]), counts=new Map()
let total=0
for(const r of rows)if(Number.isFinite(r.cases)){
counts.set(tag(r),r.cases);total+=r.cases
}
return {counts,expected:rows.length,valid:counts.size,cases:counts.size?total:null}
})
const a=collectUnits(A), b=B?collectUnits(B):[]
const paired=!!B&&!mismatch, expected=a[0]?.expected||0
let stable=null
const ids=[], overlap=weeks.map((w,i)=>{
const j=i-lag
if(i<change||paired&&j<change)return null
const records=[a[i]]
if(change)records.push(a[i-1])
if(paired){records.push(b[j]);if(change)records.push(b[j-1])}
const common=[...records[0].counts.keys()].filter(id=>records.every(r=>r.counts.has(id)))
if(records.every(r=>r.expected>0&&r.valid>=.8*r.expected)){
ids.push(i)
stable=stable===null?common:stable.filter(id=>records.every(r=>r.counts.has(id)))
}
return common.length
})
const size=stable?.length||0,minimum=Math.min(8,Math.ceil(expected*.8))
const enough=size>0&&size>=minimum
const values=[a,b].map((series,k)=>weeks.map((w,i)=>{
if(!enough||k&&!paired||!ids.includes(i))return null
const j=i-(k?lag:0)
return stable.reduce((s,id)=>s+series[j].counts.get(id)-(change?series[j-1].counts.get(id):0),0)
}))
const count=ids.length
const held=!enough?'Insufficient overlap':count<8?'Need 8 pairs':''
const matched=ids.map(i=>overlap[i])
const span=count?[...new Set([Math.min(...matched),Math.max(...matched)])].map(n).join('–'):'–'
const selective=size<.8*expected
const html=`<div class="lkSet${held||selective?' lkHeld':''}" role="status">
<div class="between"><h3>Same reporting units</h3><b>${held||(selective?'Limited coverage':'Fixed cohort')}</b></div>
<div class="lkFacts">
<div><strong>${n(size)} / ${n(expected)}</strong>Always usable${expected?' · '+pct(100*size/expected):''}</div>
<div><strong>${span}</strong>${paired?'Shared units':'Usable units'} per eligible week</div>
<div><strong>${count} / ${weeks.length}</strong>Eligible health weeks</div></div>
<p>Health counts below use ${paired?'the same units for A and B':'the same units for A'} in every eligible week${change?', including the previous week for each change':''}. ${held?'Correlations withheld. Shorten the window, adjust the timing or review missing reports.':selective?'The fixed group covers less than 80% of the roster. Do not generalise these results to the full area.':size<expected?'This subset can differ from the area as a whole. Inspect all totals below.':'All scheduled units contributed.'}</p>
<details><summary>How we match reports</summary><p>A week needs 80% usable reports for each included indicator. For B, we apply the selected lag before matching. We intersect reporting units by region, zone and local unit across all eligible weeks. A zero counts as reported. Missing and inconsistent records are excluded. This demonstration requires at least eight fixed units or 80% of the roster, whichever is smaller, and eight paired weeks with variation. These are exploratory checks.</p></details></div>`
return {html,values,series:[a,b],size,expected,overlap,ids,held,paired}
}
function lkInside(){
const z=lk,local=demo?null:group(rowsOf(week,available),'condition')
const names=(demo?[...available]:[...local.keys()]).sort((a,b)=>a.localeCompare(b))
if(!names.length||condition!==ALL&&!names.includes(condition))return '<p class="empty">Choose an area with data for this condition.</p>'
const choose=(previous,preferred,options)=>[previous,preferred,'Malaria',...options].find(v=>options.includes(v))
const A=z.A=condition===ALL?choose(z.A,'Malaria',names):condition,other=names.filter(x=>x!==A)
const B=z.B=choose(z.B,'Severe acute malnutrition',other)||''
const tag=r=>fields.map(k=>r[k]).join('\u001f')
const units=name=>local.get(name).map(tag).sort().join('\u001e')
const mismatch=!demo&&B&&units(A)!==units(B)
const weeks=z.weeks=raw.weeks.slice(0,raw.weeks.indexOf(week)+1).slice(-z.L)
const weather=z.E?'Mean temperature (°C)':'Rainfall (mm)'
const climate=weeks.map(w=>{
if(!demo)return z.met.get(w)?.[z.E]??null
const t=+w.slice(6)
return +(z.E?22+3*Math.sin(t/7)+Math.cos(t*1.2):28+18*Math.cos(t/4)+9*Math.sin(t*.9)).toFixed(1)
})
const cohort=lkCohort(weeks,A,B,tag,z.D,z.T,mismatch)
const {size,expected,overlap,ids,held,paired}=cohort
z.fixed={size,expected,overlap,ids,held,paired}
const series=cohort.series
const totals=series.map((s,i)=>lkSeries(s.map(r=>r.valid>=.8*r.expected?r.cases:null),i?z.D:0,z.T))
const layers=[...cohort.values,lkSeries(climate,z.D,z.T)]
const climateOn=demo||z.met.size>0
const place=area.join(' / ')||locationName(),source=demo?(typeof variedReporting!=='undefined'&&variedReporting?'Simulated health and weather (varied reporting)':'Simulated health and weather'):climateOn?'Local health and weather':'Local health only'
const weekAt=i=>weeks[i-z.D]||''
const roster=demo?'simulation':units(A)
const screeningOn=demo||z.nutrition.size>0
const screening=weeks.map((w,i)=>demo?lkSimScreen(w,series[0][i].expected):z.nutrition.get(w))
const compatible=demo||z.roster===roster
layers.push(lkSeries(screening.map(r=>compatible?r?.rate:null),z.D,z.T))
const mode=z.T?'Weekly changes':'Weekly values'
const frac=r=>r?r.valid+' / '+r.expected:''
const head=['Health week','Earlier or same week','A usable / expected','B usable / expected','A all usable','B all usable','Scheduled rosters match']
if(screeningOn)head.push('Screening units','Visits','Repeat visits','Missing first results','Known first results','First positives',z.T?'Screening change (pp)':'Screening share (%)','Screening status')
head.push(paired?'Shared usable units':'A usable units in calculation','Meets health coverage rule','Fixed units','A fixed','B fixed','Cohort check',weather)
const rows=weeks.map((w,i)=>{
const j=i-z.D,s=screening[j],a=series[0][i],b=series[1][j]
const row=[w,weekAt(i),frac(a),frac(b),totals[0][i],totals[1][i],B?(mismatch?'No':'Yes'):'–']
if(screeningOn)row.push(s?.units,s?.visits,s?.repeats,s?.missing,s?.known,s?.positive,layers[3][i],!compatible?'Unit lists differ':s?.status||'No screening record')
row.push(overlap[i],ids.includes(i)?'Yes':'No',size,layers[0][i],layers[1][i],held||(mismatch?'A only, different rosters':size<.8*expected?'Limited coverage':'Eligible cohort'),layers[2][i])
return row
})
z.csv=[['Source','Scope','First indicator','Second indicator','Mode','Lag weeks',...head],...rows.map(r=>[(screeningOn?source.replace(' and weather',', weather').replace(' only','')+' and screening':source),place,A,B,mode,z.D,...r])]
const check=lkCheck(layers,series,screening,paired,climateOn,screeningOn&&compatible,weather,place,source,totals)
function strip(i,label,color){
const x=layers[i],vals=x.filter(Number.isFinite)
const format=i===3?(z.T?decimal:pct):i===2?decimal:n
const span=vals.length?format(Math.min(...vals))+' to '+format(Math.max(...vals)):'–'
const c=lkCorr(layers[0],x)
const metric=i===0?'<b>Reference</b><small>'+vals.length+' usable weeks</small>':mismatch&&i===1?'<b>Withheld</b><small>Unit lists differ</small>':held?'<b>Withheld</b><small>'+held+'</small>':`<b>${c.note||'r = '+c.r.toFixed(2)}</b><small>${c.m} paired weeks</small>`
return `<div class="lkRow"><div><h3 style="color:${color}">${esc(label)}</h3><small>${span}</small></div>${lkPlot(x,color,format)}<div class="lkResult">${metric}</div></div>`
}
const first=condition===ALL?lkOptions('A','Reference',names):`<div><small>Reference from condition filter</small><strong>${esc(A)}</strong></div>`
return `<div class="between viewhead"><h2>Multi-disease relationships</h2><button id="lkExport" class="link">${icon('Download')}Export aligned CSV</button></div>
<p class="muted">Compare health reports, nutrition screening and weather for ${esc(place)}.</p>
<div class="lkControls">${first}${B?lkOptions('B','Compare with',other):'<div><small>Only one indicator in this area</small></div>'}
${lkOptions('E','Environment',[[0,'Rainfall'],[1,'Temperature']])}
${lkOptions('L','Look back',[13,26,52].map(l=>[l,l+' weeks']))}
${lkOptions('D','Comparison timing',[[0,'Same week'],[1,'1 week earlier'],[2,'2 weeks earlier'],[4,'4 weeks earlier']])}
${lkOptions('T','Measure',[[0,'Weekly values'],[1,'Weekly changes']])}</div>
${demo?'<p class="hint">The rainfall and temperature curves are fictional examples shared by all demo areas. They do not represent local weather.</p>':`<details class="lkWeather"><summary>${climateOn?z.met.size+' local weather rows loaded · Replace or clear':'Add local weather data'}</summary>
<p>Paste aggregate weekly totals for rain in mm and mean temperatures in °C for <b>${esc(place)}</b>. Enter one row per ISO week. Leave missing values blank. Changing area or replacing the health file clears this series.</p>
<textarea id="lkInput" aria-label="Weekly weather CSV" maxlength="48000" rows="5" placeholder="week,rain_mm,temp_c&#10;${weeks[0]},,">week,rain_mm,temp_c${[...z.met].map(([w,v])=>'\n'+[w,...v].join(',')).join('')}</textarea>
<div id="lkMsg" role="alert"></div><button class="btn" id="lkApply">Apply weather data</button> <button class="btn" id="lkClear">Clear</button></details>`}
${demo?'':lkScreenForm(place,series[0][0].expected,A)}
${cohort.html}
<div class="between lkTime"><b>${mode}</b><span>${weeks[0]} – ${week} · ${weeks.length} weeks</span></div>
<div aria-live="polite">${strip(0,'A. '+A,'#1262ab')}${B?strip(1,'B. '+B,'#01786b'):''}${screeningOn&&compatible?strip(3,z.T?'Positive screens · change (pp)':'Positive screens (%)','#7752ac'):''}${climateOn?strip(2,weather,'#a45913'):''}</div>
${mismatch?'<p class="notice">The selected indicators cover different local units. Their correlation is withheld.</p>':''}
<p class="hint">Each row has its own scale. Left to right follows reference weeks. ${z.D?'Other rows are shifted to match measurements '+z.D+' week'+(z.D===1?'':'s')+' earlier.':'Weeks line up directly.'} ${z.T?'Changes subtract the preceding week in the window.':''}</p>
<div class="insight">${icon('Info')}<div>Pearson’s r compares each row with A using at least eight paired weeks with variation. ${screeningOn||climateOn?'Weather and screening are area-level series, separate from the fixed health cohort.':''} Positive values indicate similar movement and negative values indicate opposite movement. Seasonality, overlapping categories and reporting gaps can influence these patterns. Correlation cannot establish a cause.</div></div>
${screeningOn?lkAudit(screening,compatible):''}
${check}
<details class="line"><summary>Contributor overlap by week</summary>
<p class="hint">Counts include only units with usable reports on every date required for that row. ${paired?'The overlap percentage uses the common scheduled roster.':'Only A is assessed.'}</p>
<div class="scroll"><table class="grid"><thead><tr><th>Reference week</th>${paired?'<th>Comparison week</th>':''}<th>Usable together</th><th>Overlap</th><th>Health coverage check</th></tr></thead><tbody>${weeks.map((w,i)=>`<tr><td>${w}</td>${paired?'<td>'+(weekAt(i)||'–')+'</td>':''}<td>${n(overlap[i])}</td><td>${overlap[i]!=null&&expected?pct(100*overlap[i]/expected):'–'}</td><td>${ids.includes(i)?'Pass':overlap[i]==null?'Timing gap':'Low coverage'}</td></tr>`).reverse().join('')}</tbody></table></div></details>
<details class="line"><summary>Inspect aligned values and coverage</summary><p class="hint">All usable totals use each indicator’s available reports at 80% coverage or above. Fixed counts use the same contributors throughout. Shared units have usable counts on all dates needed for that row, including prior dates for changes. A dash means unavailable. Week eligibility refers to the health series only.</p>
<div class="scroll"><table class="grid"><thead><tr>${head.map(s=>'<th>'+s+'</th>').join('')}</tr></thead><tbody>${rows.slice().reverse().map(r=>'<tr>'+r.map((v,i)=>'<td>'+(typeof v==='string'?esc(v||'–'):(i===head.length-1||i===13?decimal(v):n(v)))+'</td>').join('')+'</tr>').join('')}</tbody></table></div></details>`
}
function lkRefresh(focus){
$('#lkRoot').innerHTML=lkInside()
$('#lk'+focus)?.focus({preventScroll:true})
}
document.addEventListener('change',e=>{
const k=e.target.id?.match(/^lk([ABELDT])$/)?.[1]
if(!k||!lk)return
lk[k]='AB'.includes(k)?e.target.value:+e.target.value
lkRefresh(k)
})
document.addEventListener('click',e=>{
const id=e.target.closest('#lkApply,#lkClear,#lkExport,#lkScreenApply,#lkScreenClear,#lkAuditExport')?.id
if(!id||!lk)return
if(id==='lkAuditExport')return save('comparison-checks.csv',csvRows(lk.audit))
if(id==='lkScreenApply'||id==='lkScreenClear'){
if(demo)return
if(id==='lkScreenClear'){lk.nutrition.clear();lk.roster=null}
else try{
if(!$('#lkConfirmed').checked)throw Error('Confirm the roster and screening definition first.')
const roster=rowsOf(week,[lk.A]).map(r=>fields.map(k=>r[k]).join('\u001f')).sort()
lk.nutrition=lkReadScreen($('#lkScreenData').value,raw.weeks,roster.length)
lk.roster=roster.join('\u001e')
}catch(err){$('#lkScreenMsg').textContent=err.message;return}
return lkRefresh('ScreenSummary')
}
if(id==='lkExport')return save('linkages.csv',csvRows(lk.csv))
try{lk.met=id==='lkApply'?lkRead($('#lkInput').value,raw.weeks):new Map()}
catch(err){$('#lkMsg').textContent=err.message;return}
lkRefresh('E')
})


const lkScreenHeader='week,units_reporting,visits,repeat_visits,missing_first_results,positive_first'
function lkScreen(week,expected,units,visits,repeats,missing,positive){
const first=visits-repeats,known=first-missing
if(units>expected||!units&&visits||first<0||known<0||positive>known)
throw Error(week+' • Check reporting units, repeat visits, missing first results and positive counts.')
const status=!first?'No first visits':!known?'No known results':units<.8*expected?'Low unit coverage':known<.8*first?'Low result coverage':'Eligible'
return {week,expected,units,visits,repeats,first,missing,known,positive,status,rate:status==='Eligible'?positive*100/known:null}
}
function lkReadScreen(text,weeks,expected){
const rows=text.trim().split(/\r?\n/).filter(s=>s.trim()),out=new Map()
if((rows.shift()||'').toLowerCase()!==lkScreenHeader)throw Error('Use the six screening columns in the order shown.')
for(const line of rows){
const [w,...values]=line.split(',').map(v=>v.trim())
if(!weeks.includes(w)||out.has(w))throw Error('Enter each ISO week only once within the health file period.')
if(values.length!==5||!values.every(t=>/^\d{1,9}$/.test(t)))throw Error(w+' • Use five non-negative whole counts. Omit weeks without data.')
out.set(w,lkScreen(w,expected,...values.map(Number)))
}
if(!out.size)throw Error('Add at least one weekly row below the header.')
return out
}
function lkSimScreen(w,expected){
const t=+w.slice(6)
const units=Math.max(1,Math.round(expected*(.9+.06*Math.sin(t*.38))))
const first=units*Math.round(50+12*Math.sin(t*.31)+5*Math.cos(t*1.43))
const visits=first+Math.round(first*(.09+.03*Math.cos(t*.57)))
const missing=Math.round(first*(t===32?.24:.03+.02*Math.sin(t*.7)))
const positive=Math.round((first-missing)*(.09+.024*Math.cos(t*.38)+.011*Math.sin(t*1.54)))
return lkScreen(w,expected,units,visits,visits-first,missing,positive)
}
function lkScreenForm(place,expected,name){
const z=lk.nutrition
return `<details class="lkWeather lkScreen"><summary id="lkScreenSummary">${z.size?n(z.size)+' screening weeks loaded · Replace or clear':'Add weekly nutrition screening data'}</summary>
<p>Use approved aggregate totals for ${esc(place)}. Count each child once per ISO week. Record extra visits as repeats. Include only first visits in the missing-result and positive counts. Omit absent weeks. No names or individual records.</p>
<textarea id="lkScreenData" aria-label="Weekly nutrition screening CSV" maxlength="48000" rows="5">${lkScreenHeader}${[...z.values()].map(s=>'\n'+[s.week,s.units,s.visits,s.repeats,s.missing,s.positive].join(',')).join('')}</textarea>
<label><input id="lkConfirmed" type="checkbox"> I confirmed the same ${n(expected)} expected reporting units as ${esc(name)}, a consistent screening definition and matching weekly boundaries.</label>
<div role="alert" id="lkScreenMsg"></div><button class="btn" id="lkScreenApply">Apply screening data</button> <button class="btn" id="lkScreenClear">Clear</button>
<p class="hint">Local to this tab. Changing area, replacing the health file or reloading clears these figures.</p></details>`
}
function lkAudit(screening,compatible){
if(!compatible)return '<p class="notice">The reference unit list changed. Screening comparisons are withheld until you confirm matching data for this reference.</p>'
const k=screening.length-1-lk.D,s=screening[k],eligible=screening.slice(0,Math.max(0,k+1)).filter(v=>v?.rate!=null)
const intro=demo?'The screening example is simulated separately from health counts.':'These figures describe the separate screening file.'
const start=eligible[0],delta=(a,b,d=0)=>{const diff=+(a-b).toFixed(d);return (diff>0?'+':'')+(d?decimal(diff):n(diff))}
const comparison=s?.rate!=null&&eligible.length>1?`<p>Since ${esc(start.week)}, first screens changed by <b>${delta(s.first,start.first)}</b>, positives by <b>${delta(s.positive,start.positive)}</b> and the positive share by <b>${delta(s.rate,start.rate,1)} percentage points</b>.</p>`:''
return `<div class="line lkAudit">
<div class="between"><h3>Nutrition screening denominators</h3><b>${s?esc(s.week):'No aligned record'}</b></div>
${s?`<div class="lkCounts">
<div><small>Visits</small><strong>${n(s.visits)}</strong><small>${n(s.repeats)} repeats excluded</small></div>
<div><small>First screens</small><strong>${n(s.first)}</strong><small>${n(s.missing)} results missing</small></div>
<div><small>Positive / known</small><strong>${n(s.positive)} / ${n(s.known)}</strong><small>${n(s.units)} of ${n(s.expected)} units reporting</small></div>
<div><small>Positive share</small><strong>${s.rate==null?'Withheld':pct(s.rate)}</strong><small>${esc(s.status)}</small></div></div>`:''}
${comparison}<p class="hint">${intro} Exclude repeat visits and first screens without results. Both unit and result coverage must reach 80%. ${eligible.length} of ${Math.max(k+1,0)} aligned weeks qualify. The share describes screened children only and is distinct from reported malnutrition cases. Inspect all denominators below.</p>
</div>`
}


function lkPartial(x,y,time,controls){
const m=x.length
if(m<20||time[m-1]-time[0]<23)return {note:'Need 20 weeks spanning 24'}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0)
const vectors=[]
function residual(x){
const scale=Math.sqrt(dot(x,x))
if(!scale)return null
const r=x.map(v=>v/scale)
for(const basis of vectors){
const coef=dot(r,basis)
for(let i=0;i<m;i++)r[i]-=coef*basis[i]
}
const norm=Math.sqrt(dot(r,r))
return norm<1e-9?null:r.map(v=>v/norm)
}
const phase=time.map(i=>i*2*Math.PI/52.18)
for(const col of [time.map(()=>1),time,phase.map(Math.sin),phase.map(Math.cos),...controls]){
const u=residual(col)
if(u)vectors.push(u)
}
const a=residual(x),b=residual(y)
return !a||!b?{note:'No residual variation'}:lkCorr(a,b)
}


function lkOmit(x,y,ids){
if(ids.length<12)return {text:'Need 12 weeks'}
const rs=[]
for(let i=ids[0];i+3<=ids.at(-1);i++){
const keep=(_,k)=>ids[k]<i||ids[k]>=i+4
const sample=x.filter(keep)
if(sample.length===ids.length)continue
const result=lkCorr(sample,y.filter(keep))
if(Number.isFinite(result.r))rs.push(result.r)
}
if(!rs.length)return {text:'No stable result'}
const lo=Math.min(...rs),hi=Math.max(...rs)
return {lo,hi,text:lo.toFixed(2)+' to '+hi.toFixed(2)}
}
function lkCheck(layers,series,screening,includeB,weatherOn,screenOn,weather,place,source,totals){
const z=lk
const chosen=[0,...(includeB?[1]:[]),...(screenOn?[3]:[]),...(weatherOn?[2]:[])]
if(chosen.length<2){z.audit=[];return ''}
const ids=z.weeks.map((_,i)=>i).filter(i=>chosen.every(j=>Number.isFinite(layers[j][i])))
const labels=['A','B',weather,'Screening %']
const coverage=i=>series[i].map(s=>s.expected?s.valid/s.expected:null)
const controls=[lkSeries(coverage(0),0,z.T)]
if(includeB)controls.push(lkSeries(coverage(1),z.D,z.T))
if(screenOn)for(const f of [s=>s.units/s.expected,s=>s.known/s.first,s=>s.known]){
controls.push(lkSeries(screening.map(s=>s?.rate!=null?f(s):null),z.D,z.T))
}
const matched=c=>ids.map(i=>c[i]),adjust=controls.map(matched)
const text=c=>c.note||c.r.toFixed(2)
const split=Math.floor(ids.length/2),entries=[],checks=[]
const signs=(a,b)=>a*b<0
const all=[...totals,layers[2],layers[3]]
for(let j=0;j<chosen.length;j++)for(let k=j+1;k<chosen.length;k++){
const a=chosen[j],b=chosen[k],x=matched(layers[a]),y=matched(layers[b])
const pair=labels[a]+' × '+labels[b],observed=lkCorr(x,y),adjusted=lkPartial(x,y,ids,adjust)
const earlier=lkCorr(x.slice(0,split),y.slice(0,split)),later=lkCorr(x.slice(split),y.slice(split))
const block=lkOmit(x,y,ids),warnings=[]
if(signs(observed.r,adjusted.r))warnings.push('Reversal after adjustment')
if(signs(earlier.r,later.r))warnings.push('Opposite directions across periods')
if(signs(block.lo,block.hi))warnings.push('Sensitive to a four-week block')
if(a<2&&Number.isFinite(observed.r)){
const xx=matched(all[a]),yy=matched(all[b]),full=lkCorr(xx,yy),adj=lkPartial(xx,yy,ids,adjust)
if(signs(full.r,observed.r))warnings.push('Reversal with all reporters')
if(signs(full.r,adj.r))warnings.push('With all available units, adjustment reverses direction ('+text(full)+' to '+text(adj)+')')
}
entries.push([pair,observed,adjusted,earlier,later])
checks.push({block,note:z.fixed.held||warnings.join('. ')})
}
const columns=['Comparison','Raw r','Adjusted r','Earlier r','Later r']
z.audit=[['Health and weather source','Screening','Area','A','B','Environment','Mode','Lag weeks','Matched weeks','Earlier weeks','Later weeks','Fixed health units','Expected health units','Omit four-week range','Sensitivity flags',...columns],
...entries.map(([pair,...values],j)=>[source,screenOn?demo?'Simulated':'Local':'Excluded',place,z.A,includeB?z.B:'',weatherOn?weather:'',z.T?'Changes':'Levels',z.D,ids.length,ids.slice(0,split).map(i=>z.weeks[i]).join(' '),ids.slice(split).map(i=>z.weeks[i]).join(' '),z.fixed.size,z.fixed.expected,checks[j].block.text,checks[j].note,pair,...values.map(v=>v.r??v.note)])]
const warnings=z.fixed.held?'':checks.map((v,i)=>v.note?'<li><b>'+esc(entries[i][0])+'</b> · '+esc(v.note)+'</li>':'').join('')
return `<div class="line lkCheck"><div class="between"><h3>Compare the same weeks</h3><button id="lkAuditExport" class="link">${icon('Download')}Export comparison CSV</button></div>
${warnings?'<details open class="lkCaution"><summary>Direction changes under alternative checks · '+checks.filter(c=>c.note).length+' of '+checks.length+' pairs</summary><ul>'+warnings+'</ul>Review these changes before interpreting the results.</details>':''}
<p class="muted"><b>${ids.length} of ${z.weeks.length} weeks</b> have all selected values. The charts above use pairwise weeks. The table uses their intersection. ${z.weeks.length-ids.length} excluded for gaps, timing or coverage.${z.B&&!includeB?' B excluded because unit lists differ.':''}</p>
${z.fixed.held==='Insufficient overlap'?'<p class="hint">Resolve the reporting overlap before comparing series.</p>':ids.length<8?'<p class="hint">Choose a longer window or review gaps in the aligned values below. Eight matched weeks are required.</p>':`<div class="scroll"><table class="grid"><thead><tr>${columns.map(h=>'<th>'+h+'</th>').join('')}<th>Omit 4 weeks</th></tr></thead><tbody>${entries.map(([label,...vals],i)=>'<tr><td>'+esc(label)+'</td>'+vals.map(v=>'<td>'+(v.note?'<small>'+v.note+'</small>':text(v))+'</td>').join('')+'<td>'+checks[i].block.text+'</td></tr>').join('')}</tbody></table></div>
<p class="hint">“Omit 4 weeks” reports the range of raw correlations after omitting each consecutive four-week block in turn. It needs 12 matched weeks. This sensitivity check is not a confidence interval.</p>
<p class="hint">Raw and adjusted correlations use the same matched weeks. Adjustment removes a linear trend, a single annual cycle and reporting coverage${screenOn?', screening volume and result coverage':''}. ${z.T?'Coverage and volume controls use weekly changes.':''} At least 20 weeks spanning 24 are required. Short histories may not capture seasonality. Earlier and later columns split the matched weeks chronologically (${split} and ${ids.length-split}) and show unadjusted correlations. ${z.D?'Only A uses the reference week. All other series share the earlier date.':''} Check unstable patterns in another period or area. These exploratory comparisons cannot establish causation.</p>`}</div>`
}

let planState=null,planReviewState=null,planDraft=null


const planDrafts=new WeakMap()
function resetPlan(){planState=null;planReviewState=null;planDraft=null}
function planVersion(){return typeof getRevisionKey==='function'?getRevisionKey():'Working copy'}
function planSync(){
const id=JSON.stringify([area,condition,week]),version=planVersion()
let scopes=planDrafts.get(raw)
if(!scopes){scopes=new Map();planDrafts.set(raw,scopes)}
const f=model.forecast,limit=planLimit(f)
const signature=JSON.stringify(model.history.map(r=>[r.week,r.cases,r.deaths,r.valid,r.expected,r.completeness,r.timeliness]))
let d=scopes.get(id)
if(!d){
const replay=planReplay(model.history)
d={id,source:raw,replay,version,signature,fields:Array(24).fill(null),manual:!demo||!replay?.usable,touched:new Set(),settings:null,confirmed:version}
scopes.set(id,d)
}else if(d.signature!==signature||d.version!==version){
const affected=d.signature!==signature
d.signature=signature;d.version=version
if(affected){
d.replay=planReplay(model.history)
d.revised=true
if(d.fields.some(v=>v!==null))d.pending=true
else d.confirmed=version
if(!d.replay?.usable)d.manual=true
}
}
if(limit){
const defaults=planDefaults(f)
if(!d.settings)d.settings=defaults
else{
for(const k of ['stock','capacity','weeks']){
if(!d.touched.has(k))d.settings[k]=defaults[k]
}
d.settings.weeks=Math.min(limit,d.settings.weeks)
}
}
planDraft=d;planState=d.settings;planReviewState=d
}
function planResolve(action){
const d=planReviewState
if(!d?.pending||d.version!==planVersion()||d.source!==raw)return
if(action==='discard')d.fields.fill(null)
else if(action!=='keep'||!d.replay)return
d.manual=true;d.pending=false;d.confirmed=d.version
}
function planDraftCSV(){
const d=planReviewState
return csvRows([['Source','Entered against','Current source','Status','Region','Zone','Woreda','Condition','Week','Unit demand incl unmet','Planned units','Opening stock plus arrivals in first week, then arrivals only','Hours needed','Planned hours','Hours available'],
...model.history.slice(-4).map((r,i)=>[demo?'Simulation':'Local CSV',d.confirmed,d.version,d.pending?'Recheck':'Working draft',...fields.map((_,i)=>area[i]),condition,r.week,...d.fields.slice(i*6,i*6+6)].map(planClean))])
}
const planCases={low:'Lower',prediction:'Central',high:'Upper'}
const planMethods={ridge:'Ridge regression',last:'Last count'}
function planMethod(a){return a.method==='last'?'last':'ridge'}
function planOther(method){return method==='last'?'ridge':'last'}
function planPoint(f,r,method){return method==='last'?f.latest:r.prediction}


function planCounts(f,r,method){
if(method!=='last')return r
const prediction=f.latest
const radius=errorRadius(r.errors.map(e=>Math.abs(e.actual-e.naive)))
return {low:Math.max(0,prediction-radius),prediction,high:prediction+radius}
}
const planFields=[
['units','Supply units per count',0,10000,.01],
['buffer','Supply buffer (%)',0,100,1],
['stock','Units on hand',0,1e15,1],
['inbound','Units due before week 1',0,1e15,1],
['minutes','Staff minutes per count',0,1440,.1],
['hours','Hours per shift',.5,24,.5],
['capacity','Shifts available per week',0,1e15,1]
]
function planLimit(f){
const first=f?.results?.findIndex(r=>!r.ok)
return !f?.ok?0:first<0?f.results.length:first
}
function planDefaults(f){
const count=f.latest
return {method:'ridge',units:1,buffer:10,stock:count*2,inbound:0,deliveries:{},minutes:10,hours:8,capacity:Math.ceil(count/48),weeks:planLimit(f),scenario:'prediction'}
}
function planCalculate(f,a){
if(!Number.isInteger(a.weeks)||a.weeks<1||a.weeks>planLimit(f))throw Error('Choose a continuous period with a forecast for every week.')
for(const [k,title,min,max,step] of planFields){
const v=a[k]
if(!Number.isFinite(v)||v<min||v>max||(step===1?!Number.isInteger(v):Math.abs(v/step-Math.round(v/step))>1e-9))
throw Error(`${title} must be between ${min} and ${n(max)} in steps of ${step}.`)
}
const forecasts=f.results.slice(0,a.weeks).map(r=>({...r,...planCounts(f,r,planMethod(a))}))
return Object.entries(planCases).map(([key,name])=>{
let balance=a.stock,total=0,needed=0,gap=0,count=0,peak=0,late=0,weeksShort=0
const rows=forecasts.map((r,i)=>{
const arrival=i===0?a.inbound:(a.deliveries?.[r.week]??0)
if(!Number.isSafeInteger(arrival)||arrival<0||arrival>1e15)throw Error('Enter nonnegative whole deliveries for '+r.week+' up to '+n(1e15)+'.')
balance+=arrival
const c=r[key],units=Math.ceil(c*Math.round(a.units*100)*(100+a.buffer)/10000)
const shifts=Math.ceil(c*Math.round(a.minutes*10)/(600*a.hours))
const open=Math.max(0,shifts-a.capacity)
// Demand that stock could not meet in its own week, even if a later delivery clears it.
total+=units;balance-=units;late+=Math.min(units,Math.max(0,-balance));if(balance<0)weeksShort++
peak=Math.max(peak,-balance);needed+=shifts;gap+=open;count+=c
if(![total,needed,balance,Math.ceil(count)].every(Number.isSafeInteger))throw Error('Inputs exceed the supported planning range. Choose a smaller area or reduce the assumptions.')
return {week:r.week,c,units,arrival,balance,shifts,open,better:r.beatsNaive}
})
return {key,name,rows,total,short:Math.max(0,-balance),peak,late,weeksShort,needed,gap,count,hours:count*a.minutes/60}
})
}
function planView(){
const f=model.forecast
if(condition===ALL){
const choice=available.includes('Malaria')?'Malaria':available[0]
return `<section class="panel plan-empty"><h2>Plan supplies and staff shifts</h2><p>Choose one indicator in the condition filter. Combining unrelated counts would give misleading workload estimates.</p>
<button type="button" class="btn primary" data-plan-use="${esc(choice)}">Use ${esc(choice)} ${icon('ArrowRight')}</button></section>`
}
planSync()
const limit=planLimit(f)
if(!limit)return `<section class="panel plan-empty"><h2>Resource projection withheld</h2><p>${esc(f?.results[0]?.reason||'No forecast is available for the first week.')}</p>${btn('forecast','Check forecast history','ChartSpline','link')}</section>${planReviewState.pending?'<section id="planReview" tabindex="-1" class="panel">'+planRecheck()+'</section>':''}`
const a=planState
return `<div id="planBox">
<section class="panel"><div class="between viewhead"><h2>Supply and staffing scenarios</h2>${btn('forecast','Explain forecast','ChartSpline','link')}</div>
<button type="button" id="planJump" class="link">${icon('ChartNoAxesCombined')}Compare with past demand and plans</button>
<p class="muted">${esc(metrics.cases)} for ${esc(condition)} in ${esc(model.place)} drive this exercise. Assumptions are illustrative. Validate locally before any resource decisions.</p>
${limit<4?`<p class="notice">Planning stops before ${esc(f.results[limit].week)}. ${esc(f.results[limit].reason)}</p>`:''}
<div class="plan-method">
<div><b>Projection method</b>${pick('planMethod','Projection method',Object.entries(planMethods),planMethod(a))}</div>
<p class="hint" id="planMethodHint" role="status">${planMethodHint(a)}</p></div>
<div class="plan-settings"><div class="between"><h3>Planning assumptions</h3><button class="link" id="planReset">${icon('RotateCcw')}Reset assumptions</button></div>
<div class="plan-form"><div>Planning window${pick('planWeeks','Planning window',Array.from({length:limit},(_,i)=>[i+1,`${i+1} week${i?'s':''}`]),a.weeks)}</div>
${planFields.map(([k,label,min,max,step])=>`<label>${label}<input type="number" required id="plan_${k}" value="${a[k]}" min="${min}" max="${max}" step="${step}"></label>`).join('')}</div>
${limit>1?`<details class="plan-deliveries"${Object.values(a.deliveries).some(Boolean)?' open':''}><summary>Schedule later deliveries</summary><p>Enter additional units arriving before each week begins. Week 1 arrivals are entered above for ${esc(f.results[0].week)}. Later entries apply only within the planning window.</p>
<div class="plan-form">${f.results.slice(1,limit).map((r,i)=>`<label>${esc(r.week)} · units<input type="number" min="0" max="1000000000000000" required step="1" id="plan_due_${i+1}" value="${a.deliveries[r.week]??0}"></label>`).join('')}</div></details>`:''}
${planDraft.revised?'<p class="hint">Source revised · Untouched default stock and staffing have been recalculated. Check any manual assumptions against the revised forecast.</p>':''}</div>
<details><summary>How estimates and defaults work</summary>
<p>Ridge regression fits a model for each lead. Last count repeats the latest usable count for every week. For each method, we add and subtract a distance covering at least 80% of its absolute errors at that lead on the same historical tests, with an allowance for few tests and a minimum count of zero. The accuracy comparison uses the mean absolute error.</p>
<p>Each week, multiply the unrounded count by units per count, then add the buffer percentage. Round up to whole units. Add each scheduled delivery once before its week’s demand. Negative balances show accumulated unmet demand.</p>
<p>Multiply the count by minutes and divide by minutes per shift. Round up to whole staff shifts. Unused shifts expire each week. A shift is one person working for the chosen hours.</p>
<p>The example starts with two units on hand per latest observed count and enough shifts to cover that week at 10 minutes per count and eight hours per shift. Supply and staffing assumptions are hypothetical, including for local files. Drafts are kept separately by area, indicator and reference week in this tab. Reloading or replacing the dataset clears them.</p></details>
</section><div id="planResults">${planResults()}</div><section id="planReview" tabindex="-1" class="panel" aria-label="Four-week resource comparison">${planReview()}</section></div>`
}
function planMethodHint(a){
const f=model.forecast
const weak=f.results.slice(0,a.weeks).filter(r=>!r.beatsNaive).map(r=>r.h)
return (planMethod(a)==='last'?'The central scenario repeats '+n(f.latest)+' each week. ':'The central scenario uses the fitted forecast for each week. ')+
(weak.length?'Last count matched or beat ridge regression in past tests for '+(weak.length===1?'lead week ':'lead weeks ')+weak.join(', ')+'.':'Ridge regression had lower historical error at every selected lead.')
}
function planSensitivity(s,a){
const other=planOther(planMethod(a))
let alt
try{alt=planCalculate(model.forecast,{...a,method:other}).find(r=>r.key===s.key)}
catch{return '<p class="notice">The alternate method is outside the supported range. Check your assumptions.</p>'}
const [ridge,last]=planMethod(a)==='ridge'?[s,alt]:[alt,s]
const diff=Math.abs(ridge.late-last.late)
const label=diff?'Supply units not covered when needed differ by '+n(diff)+'.':'Both methods leave the same number of supply units uncovered when needed.'
const number=(v,k)=>k==='hours'?v.toLocaleString('en-US',{maximumFractionDigits:1}):n(v)
return `<section class="panel plan-sensitivity"><div class="between viewhead"><h2>How the method changes the plan</h2><strong>${s.name} · ${a.weeks} week${a.weeks>1?'s':''}</strong></div>
<p>${label} Both use the same buffer, stock, arrivals and staffing capacity.</p>
<div class="scroll"><table class="grid" aria-label="Planning sensitivity by method"><thead><tr><th>Projected need</th><th>Ridge regression</th><th>Last count</th></tr></thead><tbody>
${[['Supply units','total'],['Not covered when needed','late'],['Weeks with a deficit','weeksShort'],['Peak deficit','peak'],['Final shortfall','short'],['Staff hours','hours'],['Uncovered shifts','gap']].map(([label,k])=>`<tr><td>${label}</td>${[ridge,last].map(v=>`<td>${number(v[k],k)}</td>`).join('')}</tr>`).join('')}
</tbody></table></div>
<p class="hint">Peak deficit is the largest cumulative supply gap at any week end. Later arrivals can clear a deficit. Staff hours are workload before rounding up to shifts. Check the plan with a logistics reviewer.</p></section>`
}
function planResults(a=planState){
let scenarios
try{scenarios=planCalculate(model.forecast,a)}catch(e){return `<p class="notice" role="alert">${esc(e.message)}</p>`}
planState=a
if(planDraft)planDraft.settings=a
const s=scenarios.find(r=>r.key===a.scenario)
const method=planMethods[planMethod(a)]
const first=s.rows.find(r=>r.balance<0)
return `<div class="plan-scenarios" role="group" aria-label="Choose a demand scenario">${scenarios.map(r=>`<button class="metric" data-plan-scenario="${r.key}" aria-pressed="${s===r}">
<span class="between">${r.name} estimate ${r===s?icon('CircleCheck'):''}</span>
<strong>${n(r.total)} units</strong><span>${n(r.needed)} staff shifts</span>
<small>${n(r.count)} ${esc(metrics.cases.toLowerCase())}</small></button>`).join('')}</div>
<section class="panel"><div class="between viewhead"><h2>${s.name} scenario · ${method}</h2><button class="btn" id="planExport">${icon('Download')}Export all scenarios</button></div>
<p class="hint">Lower and upper scenarios use the selected method’s historical errors. These are stress tests with no assigned probability. Calculations use unrounded counts.</p>
<div class="plan-bars" role="status">${[[s.total,s.late,'supply units','not covered when needed','covered in the week needed'],[s.needed,s.gap,'staff shifts','uncovered','covered']].map(([t,g,label,gapText,coverText])=>`<div><b>${n(g)} ${label} ${gapText}</b>
<div class="plan-track"><i style="width:${t?100*(t-g)/t:0}%"></i></div><small>${n(t-g)} of ${n(t)} ${coverText}</small></div>`).join('')}</div>
${s.weeksShort?`<p class="notice" id="planShort"><strong>Stock falls short in ${n(s.weeksShort)} of ${n(s.rows.length)} week${s.rows.length===1?'':'s'}.</strong> Largest cumulative deficit: ${n(s.peak)} units. Deficit at the end of the window: ${n(s.short)} units.</p>`:''}
<div class="scroll"><table class="grid" aria-label="Weekly resource projections"><thead><tr><th>Week</th><th>Projected count</th><th>Units incl. buffer</th><th>Arrivals</th><th>Unit balance</th><th>Staff shifts</th><th>Uncovered shifts</th></tr></thead>
<tbody>${s.rows.map(r=>`<tr><td>${esc(r.week)}</td><td>${n(r.c)}</td><td>${n(r.units)}</td><td>${n(r.arrival)}</td><td class="${r.balance<0?'plan-gap':''}">${n(r.balance)}</td><td>${n(r.shifts)}</td><td class="${r.open?'plan-gap':''}">${n(r.open)}</td></tr>`).join('')}</tbody></table></div>
<div class="insight">${icon('Info')}<div>${first?'The first projected supply gap occurs in '+esc(first.week)+'.':'The projected stock covers this scenario.'} Review changes in reporting coverage before interpreting demand.</div></div></section>${planSensitivity(s,a)}`
}
function planCSV(){
const a=planState
return csvRows([['Source','Use','Region','Zone','Woreda','Scope','Condition','Measure','Reference week','Window weeks','Scenario','Target week','Projected count',...planFields.map(x=>x[1]),'Units incl buffer','End balance','Shifts needed','Uncovered shifts','Ridge beat last count in historical tests','Scheduled arrivals this week','Source version','Projection method'],
...planCalculate(model.forecast,a).flatMap(s=>s.rows.map(r=>[demo?(typeof variedReporting!=='undefined'&&variedReporting?'Simulation (varied reporting)':'Simulation'):'Local CSV','Hypothetical planning only',area[0],area[1],area[2],model.place,condition,metrics.cases,week,a.weeks,s.name,r.week,r.c,...planFields.map(([k])=>a[k]),r.units,r.balance,r.shifts,r.open,r.better?'Yes':'No',r.arrival,planVersion(),planMethods[planMethod(a)]].map(planClean)))])
}
function planEdit(e){
if(e.target.dataset?.recordIndex!=null&&e.target.closest?.('#planReview')){
if(!planReviewState||planReviewState.pending)return
planReviewState.fields[+e.target.dataset.recordIndex]=e.target.validity.valid?e.target.valueAsNumber:null
$('#planScore').innerHTML=planScore()
return
}
if(!e.target.closest?.('#planBox')||!e.target.matches('input,select'))return
const a={weeks:+$('#planWeeks').value,scenario:planState.scenario,method:$('#planMethod').value||planMethod(planState),deliveries:{...planState.deliveries}}
for(const [i,r] of model.forecast.results.slice(1,planLimit(model.forecast)).entries()){
const q=$('#plan_due_'+(i+1))
if(q&&q.valueAsNumber!==undefined)a.deliveries[r.week]=q.valueAsNumber
}
if(e.target.id==='planWeeks')planDraft.touched.add('weeks')
if(e.target.id==='planMethod')planDraft.touched.add('method')
if(e.target.id.startsWith('plan_due_'))planDraft.touched.add('deliveries')
for(const [k] of planFields){
a[k]=$('#plan_'+k).valueAsNumber
if(e.target.id==='plan_'+k||Number.isFinite(a[k])&&a[k]!==planState[k])planDraft.touched.add(k)
}
const html=planResults(a)
$('#planMethodHint').textContent=planMethodHint(a)
$('#planResults').innerHTML=html
$('#planReview').innerHTML=planState===a?planReview():'<p class="muted">Correct the planning assumptions above to compare demand.</p>'
}
document.addEventListener('input',planEdit)
document.addEventListener('change',planEdit)
document.addEventListener('click',e=>{
const b=e.target.closest?.('button')
if(!b)return
if(b.id==='planDraftExport')return save('resource-entries.csv',planDraftCSV())
if(b.dataset.planReview){
if(b.dataset.planReview==='discard'&&!window.confirm('Discard the saved entries for this comparison?'))return
planResolve(b.dataset.planReview)
if(!planLimit(model.forecast))return draw()
$('#planReview').innerHTML=planReview()
$('#planReview').focus({preventScroll:true})
return
}
if(b.id==='planJump'){
$('#planReview').focus({preventScroll:true})
$('#planReview').scrollIntoView({block:'start'})
}else if(b.dataset.planMode){
planReviewState.manual=b.dataset.planMode==='records'
$('#planReview').innerHTML=planReview()
$('[data-plan-mode="'+b.dataset.planMode+'"]').focus({preventScroll:true})
}else if(b.id==='planAuditExport'&&!planReviewState.pending)save('resource-comparison.csv',planAuditCSV())
else if(b.dataset.planUse){
const select=$('#condition');select.value=b.dataset.planUse
select.dispatchEvent(new Event('change',{bubbles:true}))
}else if(b.id==='planReset'){
planDraft.settings=null;planDraft.touched.clear();$('#planBox').outerHTML=planView();$('#planReset').focus({preventScroll:true})
}else if(b.dataset.planScenario){
planState.scenario=b.dataset.planScenario
$('#planResults').innerHTML=planResults()
$('[data-plan-scenario="'+planState.scenario+'"]').focus({preventScroll:true})
}else if(b.id==='planExport')save('resource-planning.csv',planCSV())
})

function planClean(x){return typeof x==='string'&&/^\s*[=+\-@]/.test(x)?"'"+x:x}

function planReplay(series){
if(!series||series.length<28)return null
const issued=forecastSeries(series.slice(0,-4)),targets=series.slice(-4)
if(planLimit(issued)!==4||targets.some((r,i)=>r.week!==issued.results[i].week))return null
const usable=targets.every(r=>r.expected>0&&r.valid/r.expected>=.6&&r.valid<=r.expected&&Number.isSafeInteger(r.cases)&&r.cases>=0)
return {issue:series.at(-5).week,targets,issued,usable}
}
const planRecords=['Unit demand','Planned units','Units available¹','Hours needed','Planned hours','Hours available']
function planUsage(count,a){
return [Math.ceil(count*Math.round(a.units*100)/100),Math.round(count*Math.round(a.minutes*10)/60)/10]
}
function planComparison(replay,a,fields){
if(!replay||fields.length!==24||!fields.every((v,i)=>Number.isFinite(v)&&v>=0&&v<=1e12&&Number.isInteger(v*(i%6<3?1:10))))return null
const outcomes=[]
for(const kind of [0,1]){
const rows=[]
const stock=[0,0,0]
for(let i=0;i<4;i++){
const offset=6*i+kind*3,available=fields[offset+2]
const count=planPoint(replay.issued,replay.issued.results[i],planMethod(a))
const needs=[fields[offset],planUsage(count,a)[kind],fields[offset+1]]
if(needs.some(v=>!Number.isFinite(v)||v<0||v>1e12))return null
const gaps=needs.map((need,j)=>{
const margin=Math.round((available+stock[j]-need)*10)/10
if(!kind)stock[j]=Math.max(0,margin)
return Math.max(0,-margin)
})
rows.push({week:replay.targets[i].week,available,needs,gaps})
}
const sum=fn=>rows.reduce((s,r)=>s+fn(r),0)
const estimates=[0,1,2].map(j=>({
total:sum(r=>r.needs[j]),short:sum(r=>r.gaps[j]),
mae:sum(r=>Math.abs(r.needs[j]-r.needs[0]))/4,
gapMae:sum(r=>Math.abs(r.gaps[j]-r.gaps[0]))/4,
missed:sum(r=>+(r.gaps[0]>0&&r.gaps[j]===0)),
extra:sum(r=>+(r.gaps[0]===0&&r.gaps[j]>0))
}))
outcomes.push({label:kind?'Staff hours':'Supply units',rows,estimates})
}
return outcomes
}
function planAudit(){
const {replay,fields,manual}=planReviewState
if(planReviewState.pending||!replay)return null
if(manual)return planComparison(replay,planState,fields)
if(!demo||!replay.usable)return null
const other=planOther(planMethod(planState))
const [units,hours]=planUsage(replay.issued.latest,planState)
const example=replay.targets.flatMap((t,i)=>{
const [observed,worked]=planUsage(t.cases,planState)
const [altSupply,altHours]=planUsage(planPoint(replay.issued,replay.issued.results[i],other),planState)
return [observed,altSupply,i===0?units*2:0,worked,altHours,hours]
})
return planComparison(replay,planState,example)
}
function planLabels(){
const method=planMethod(planState)
return [planMethods[method],planReviewState.manual?'Current plan':planMethods[planOther(method)]]
}
function planRecheck(){
const d=planReviewState
const count=d.fields.filter(v=>v!==null).length
return `<div class="plan-recheck" role="status">
<strong>Review your saved entries</strong>
<p>Source figures changed after ${esc(d.confirmed)}. The current version is ${esc(d.version)}. Your ${count} entered values are retained. Comparison scores are paused until you check the entries.</p>
<details><summary>Inspect saved values</summary><div class="scroll"><table class="grid" aria-label="Saved demand before revalidation"><thead><tr><th>Week</th>${planRecords.map(k=>'<th>'+k.replace('¹','')+'</th>').join('')}</tr></thead><tbody>
${model.history.slice(-4).map((r,i)=>`<tr><td>${esc(r.week)}</td>${d.fields.slice(i*6,i*6+6).map(v=>'<td>'+(v==null?'–':v.toLocaleString('en-US'))+'</td>').join('')}</tr>`).join('')}
</tbody></table></div></details>
<div class="row">${d.replay?'<button type="button" class="btn primary" data-plan-review="keep">Revalidate and keep</button>':''}<button type="button" class="btn" id="planDraftExport">Export saved entries</button><button type="button" class="link" data-plan-review="discard">Discard entries</button></div>
${d.replay?'':'<p>The revised history no longer supports a four-week comparison. Your entries remain available for export.</p>'}</div>`
}
function planReview(){
if(!planReviewState||planReviewState.source!==raw||planReviewState.version!==planVersion()||planReviewState.id!==JSON.stringify([area,condition,week]))planSync()
const {replay,manual,fields}=planReviewState
const [method,comparator]=planLabels()
const title='<h2>Four-week resource comparison</h2>'
if(planReviewState.pending)return title+planRecheck()
if(!replay)return title+'<p class="muted">Comparison withheld. Choose a later week with four observed weeks after an eligible four-week forecast. At least 28 weeks of history are required.</p>'
return `<div class="between viewhead">${title}
${demo&&replay.usable?`<div class="tabs" role="group" aria-label="Comparison source">
<button type="button" data-plan-mode="demo" class="${manual?'':'selected'}" aria-pressed="${!manual}">Simulation</button>
<button type="button" data-plan-mode="records" class="${manual?'selected':''}" aria-pressed="${manual}">Enter records</button></div>`:''}</div>
<p class="muted">Using data through <b>${replay.issue}</b>, we recreated the central estimate for ${replay.targets[0].week} to ${replay.targets[3].week} in ${esc(model.place)}. Compare <b>${method}</b> with ${manual?'your plan':'<b>'+comparator+'</b>'} for the same period.</p>
${manual?`<p><strong>Aggregate records only.</strong> Enter weekly demand including unmet requests, the estimates in your plan at ${replay.issue}, and the resources available. Use the same units and area throughout. Enter fulfilled and unmet requests together as total unit demand. Values are kept for this scope in this tab until reload or dataset replacement. Only enter fictional data in the demo.</p>
<div class="plan-records">${replay.targets.map((r,i)=>`<fieldset><legend>${r.week}</legend>${planRecords.map((title,k)=>{
const j=i*6+k
return `<label>${title}<input type="number" data-record-index="${j}" aria-label="${r.week} ${title}" min="0" max="1000000000000" step="${k<3?1:.1}" value="${fields[j]??''}" required></label>`
}).join('')}</fieldset>`).join('')}</div>
<button type="button" class="link" id="planDraftExport">Export entered values</button>
<p class="hint">¹ In week 1 include opening stock plus deliveries. In later weeks enter only new deliveries. Use zero only if you verified a zero. Leave unknown values blank.</p>`:
`<p><strong>Simulated demand.</strong> Reported counts stand in for workload. Last count repeats ${n(replay.issued.latest)} each week. Both methods use two weeks of supplies, no deliveries and one week of staff capacity per week based on that count. Use “Enter records” to compare the selected method against your plan.</p>`}
<div id="planScore" aria-live="polite">${planScore()}</div>
<details class="line"><summary>How this test works</summary><p>Each projected count represents ${planState.units} supply units and ${planState.minutes} staff minutes. We compare demand before any safety buffer, rounding units up and hours to one decimal. The planning window, stock and shifts above only affect future scenarios.</p>
<p>Each method starts with the same available resources. Unused stock carries forward. Unfilled requests and unused staff hours expire each week. A missed week has a shortage that the estimate did not flag. A false alarm flags a shortage when none occurred.</p>
<p>We average four absolute weekly errors for demand and for shortages separately. The relative difference uses the right column’s demand error as its denominator and is omitted if that error is zero. This single replay can include later source corrections and cannot establish performance across sites or seasons.</p></details>`
}
function planScore(){
if(planReviewState.pending)return ''
const scores=planAudit(),manual=planReviewState.manual
if(!scores)return '<p class="notice">'+(manual?'Enter all 24 nonnegative values to compare. Supply units must be whole numbers. Hours may have one decimal place. ':'')+'The limit is one trillion per quantity.</p>'
const [method,comparator]=planLabels()
const quantity=(s,v)=>s.label==='Staff hours'?v.toLocaleString('en-US',{maximumFractionDigits:1}):n(v)
return `<div class="plan-score-grid">${scores.map(s=>{
const [obs,fit,plan]=s.estimates
const diff=plan.mae-fit.mae,relative=plan.mae>0?' ('+pct(Math.abs(diff)*100/plan.mae)+')':''
const fmt=v=>quantity(s,v)
const difference=fmt(Math.abs(diff))==='0'?'less than '+(s.label==='Staff hours'?'0.1':'1'):fmt(Math.abs(diff))
return `<section><h3>${s.label}</h3>
<p><strong>${fmt(obs.short)} uncovered</strong> · ${fmt(obs.total)} ${manual?'actual':'simulated'} demand</p>
<div class="scroll"><table class="grid" aria-label="${s.label} demand comparison"><thead><tr><th>Four weeks</th><th>${method}</th><th>${comparator}</th></tr></thead><tbody>
${[['Demand','total'],['Uncovered','short'],['Demand error (MAE)','mae'],['Shortage error (MAE)','gapMae'],['Missed weeks','missed'],['False alarms','extra']].map(([label,k])=>`<tr><td>${label}</td><td>${fmt(fit[k])}</td><td>${fmt(plan[k])}</td></tr>`).join('')}
</tbody></table></div>
<p class="hint">${Math.abs(diff)<.005?'Weekly errors were equal on average.':`${method} had a mean absolute demand error ${difference} ${s.label.toLowerCase()}${relative} ${diff>0?'lower':'higher'} than ${manual?'the current plan':comparator}.`}</p></section>`
}).join('')}</div>
<div class="between"><details><summary>Weekly demand and shortages</summary>
${scores.map(s=>`<h3>${s.label}</h3><div class="scroll"><table class="grid" aria-label="Weekly ${s.label.toLowerCase()}"><thead><tr><th>Week</th><th>${manual?'Actual':'Simulated'}</th><th>${method}</th><th>${comparator}</th><th>Observed gap</th><th>${method} gap</th><th>${comparator} gap</th></tr></thead><tbody>
${s.rows.map(r=>`<tr><td>${r.week}</td>${[...r.needs,...r.gaps].map(v=>`<td>${quantity(s,v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}</details>
<button type="button" class="btn" id="planAuditExport">${icon('Download')}Export comparison</button></div>`
}
function planAuditCSV(){
if(planReviewState.pending||!planAudit())return ''
const base=[demo?(typeof variedReporting!=='undefined'&&variedReporting?'Simulated reports (varied reporting)':'Simulated reports'):'Local reports',planReviewState.manual?'Entered aggregates':'Simulated proxy',...fields.map((_,i)=>area[i]),condition,planReviewState.replay.issue,planState.units,planState.minutes]
return csvRows([['Source','Demand basis','Region','Zone','Woreda','Condition','Forecast through','Units per count','Minutes per count','Resource','Week','Opening stock plus deliveries in week 1 then new deliveries, or weekly staff hours','Demand','Forecast','Comparator','Observed gap','Forecast gap','Comparator gap','Absolute forecast error','Absolute comparator error','Absolute forecast gap error','Absolute comparator gap error','Source version','Projection method','Comparator method'],
...planAudit().flatMap(s=>s.rows.map(r=>[...base,s.label,r.week,r.available,...r.needs,...r.gaps,Math.abs(r.needs[1]-r.needs[0]),Math.abs(r.needs[2]-r.needs[0]),Math.abs(r.gaps[1]-r.gaps[0]),Math.abs(r.gaps[2]-r.gaps[0]),planVersion(),...planLabels()].map(x=>planClean(typeof x==='number'?+x.toFixed(2):x))))])
}


let evRulePct=10
const evChoices=[0,5,10,20,50]
function evRuleSelect(id) {
return '<label class="ev-rule-label">Illustrative threshold<select id="'+id+'">'+evChoices.map(p=>'<option value="'+p+'" '+(p===evRulePct?'selected':'')+'>'+(p?pct(p)+' above':'At')+' four-week mean</option>').join('')+'</select></label>'
}
function evRuleLine(baseline,p=evRulePct) {
return Number.isFinite(baseline)&&baseline>0?baseline*(100+p)/100:null
}
function evDecisionTest(row,k,p=evRulePct) {
const line=evRuleLine(row.base,p)
if(line==null||!row.canIssue)return {line,result:'Not scored'}
const above=row.p[k]>line,observed=row.y>line
return {line,result:above?(observed?'Hit':'False flag'):(observed?'Miss':'Below')}
}
function evDecisionCounts(t,k,p=evRulePct){
const counts={Hit:0,'False flag':0,Miss:0,Below:0,'Not scored':0}
for(const row of t.rows)counts[evDecisionTest(row,k,p).result]++
return counts
}
function evThresholdPanel(t){
const lines=t.methods.map(s=>evDecisionCounts(t,s.k)),scored=t.rows.length-lines[0]['Not scored']
return `<section class="ev-threshold line">
<div class="between viewhead"><h3>Would the signal have been useful?</h3>${evRuleSelect('ev-threshold')}</div>
<p class="hint">This exercise flags a predicted count strictly above the selected threshold. Each comparison uses the four weeks ending at its own reference week. A miss means only the observed count exceeded the threshold. A false flag means only the prediction did.</p>
${scored?`<div class="scroll"><table class="grid"><thead><tr><th>Method</th><th>Hits</th><th>Misses</th><th>False flags</th><th>Both at or below</th></tr></thead><tbody>${t.methods.map((s,k)=>`<tr><td>${s.name}</td><td>${lines[k].Hit}</td><td>${lines[k].Miss}</td><td>${lines[k]['False flag']}</td><td>${lines[k].Below}</td></tr>`).join('')}</tbody></table></div>`:''}
<p class="hint"><b>${scored} of ${t.rows.length} matched tests scored.</b> Excludes weeks when the ridge forecast would have been withheld or the baseline was zero. This tests count changes only. No official alert or action is triggered.</p>
${scored?`<details><summary>Check the threshold week by week</summary><div class="scroll"><table class="grid"><thead><tr><th>Target</th><th>Threshold</th><th>Observed</th>${evNames.map(s=>'<th>'+s+'</th>').join('')}</tr></thead>
<tbody>${t.rows.map(e=>`<tr><td>${e.week}</td><td>${n(evRuleLine(e.base))}</td><td>${n(e.y)}</td>${e.p.map((_,k)=>'<td>'+evDecisionTest(e,k).result+'</td>').join('')}</tr>`).join('')}</tbody></table></div></details>`:''}
</section>`
}
document.addEventListener('change',e=>{
if(e.target.id!=='ev-threshold'||!evChoices.includes(+e.target.value))return
evRulePct=+e.target.value
if(typeof persist==='function')persist()
const lead=+$('#ev-panel [data-ev-lead][aria-pressed="true"]').dataset.evLead
const t=evCompare(model.history,model.forecast)[lead-1]
$('#ev-panel .ev-threshold').outerHTML=evThresholdPanel(t)
$('#ev-threshold').focus({preventScroll:true})
})

const evNames=['Ridge regression','Last count','Four-week mean','Five neighbors']
function evCompare(series,forecast) {
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
const usable=series.map(r=>Number.isSafeInteger(r.cases)&&r.cases>=0&&r.expected>0&&r.valid<=r.expected&&r.valid/r.expected>=.6&&r.completeness>=60&&r.completeness<=100&&r.timeliness>=0&&r.timeliness<=r.completeness)
const idx=new Map(series.map((r,i)=>[r.week,i])),folds=new Map(),preds=new Map()

function alternatives(i,h){
const id=i*5+h
if(preds.has(id))return preds.get(id)
const x=series.slice(i-3,i+1).map(r=>r.cases),pairs=[]
for(let j=3;j+h<=i;j++){
if(!usable[j+h]||!usable.slice(j-3,j+1).every(Boolean))continue
const d=x.reduce((s,c,t)=>s+(Math.sqrt(c)-Math.sqrt(series[j-3+t].cases))**2,0)
pairs.push({d,y:series[j+h].cases})
}
if(pairs.length<5)return []
const a=[series[i].cases,mean(x),mean(pairs.sort((u,v)=>u.d-v.d).slice(0,5).map(v=>v.y))]
preds.set(id,a)
return a
}
const estimate=(e,h)=>[e.prediction,...alternatives(idx.get(e.origin),h)]
return forecast.results.map(r=>{
if(!r.ok)return {ok:false,h:r.h,reason:r.reason}
const rows=r.errors.map(e=>{
const i=idx.get(e.origin),p=estimate(e,r.h)
if(!folds.has(i))folds.set(i,forecastSeries(series.slice(0,i+1)))
const then=folds.get(i).results[r.h-1]
const cal=then.ok?then.errors.map(z=>estimate(z,r.h).map(v=>Math.abs(v-z.actual))):[]
const intervals=p.map((v,k)=>{
if(cal.length<6||cal.some(a=>a.length!==4))return null
const d=errorRadius(cal.map(a=>a[k]))
const lo=Math.max(0,v-d),hi=v+d
return {lo,hi,hit:lo<=e.actual&&e.actual<=hi}
})
return {origin:e.origin,week:e.week,y:e.actual,p,intervals,cal:cal.length,base:then.ok?folds.get(i).baseline:null,canIssue:then.ok}
})
if(rows.length<6||rows.some(x=>x.p.length!==4||!x.p.every(Number.isFinite)))
return {ok:false,h:r.h,reason:'At least six matched tests are required across all four methods.'}
const bandRows=rows.filter(x=>x.intervals.every(Boolean)),bands=bandRows.length
const methods=evNames.map((name,k)=>{
const errors=rows.map(x=>x.p[k]-x.y)
const mae=mean(errors.map(Math.abs)),bias=mean(errors),rmse=Math.sqrt(mean(errors.map(x=>x*x)))
const hits=bandRows.filter(x=>x.intervals[k].hit).length
return {name,k,mae,bias,rmse,hits,coverage:bands>=6?100*hits/bands:null,
width:bands>=6?mean(bandRows.map(x=>x.intervals[k].hi-x.intervals[k].lo)):null}
})
const ranked=methods.slice().sort((a,b)=>a.mae-b.mae)
return {ok:true,h:r.h,rows,bands,methods,ranked}
})
}
function evCSV(tests,m,scope){
const head=['Source','Region','Zone','Woreda','Condition','Cutoff week','Horizon weeks','Method','Training through','Target','Observed','Prediction','Absolute error','Calibration tests','Range low','Range high','Observed in range','Matched tests','MAE','RMSE','Mean bias','Tested ranges','Coverage %','Mean width','Illustrative threshold % above mean','Origin four-week mean','Review threshold','Review result','Same ISO week last year','Last year observation','Last year absolute error','Withheld reason']
const base=[m.simulated?m.varied?'Simulation (varied reporting)':'Simulation':'Local CSV',scope[0],scope[1],scope[2],m.meta.name,m.cutoff]
const out=[head]
for(const t of tests){
if(!t.ok){out.push([...base,t.h,...Array(head.length-base.length-2).fill(''),t.reason]);continue}
const year=new Map(evSeasonal(m.history,t).matched.map(x=>[x.target,x]))
for(const s of t.methods)for(const e of t.rows){
const p=e.p[s.k],b=e.intervals[s.k]
out.push([...base,t.h,s.name,e.origin,e.week,e.y,p,Math.abs(p-e.y),e.cal,b?.lo,b?.hi,b?b.hit?'Yes':'No':'',t.rows.length,s.mae,s.rmse,s.bias,t.bands,s.coverage,s.width,evRulePct,e.base,evRuleLine(e.base),evDecisionTest(e,s.k).result,year.get(e.week)?.date,year.get(e.week)?.previous,year.has(e.week)?Math.abs(e.y-year.get(e.week).previous):null,''])
}
}
return csvRows(out.map(r=>r.map(v=>typeof v==='string'&&/^\s*[=+\-@]/.test(v)?"'"+v:v)))
}
function evDisplay(t){
if(!t.ok)return `<div class="ev-hold"><h3>Comparison withheld</h3><p>${esc(t.reason)}</p><p class="hint">Select a different lead time, indicator or reporting week. All methods share the forecast eligibility checks.</p></div>`
const v=n
const best=t.ranked[0],high=t.ranked[3].mae,tie=v(best.mae)===v(t.ranked[1].mae)
const cap=tie?'Several methods share the lowest error after rounding.':best.name+' had the lowest average error.'
const tracks=t.ranked.map(s=>`<div class="ev-track"><span>${s.name}</span><div><i style="width:${high?s.mae/high*100:0}%;background:${s.mae===best.mae?'var(--teal)':'#78aade'}"></i></div><b>${v(s.mae)}</b></div>`).join('')
const coverage=t.bands>=6
return `<div class="ev-split">
<div><h3>Mean absolute error</h3><p class="hint">${esc(metrics.cases)} · Lower is better</p>
<div class="ev-tracks">${tracks}</div>
<p class="hint">Each bar averages the absolute gap between the prediction and the observed count over the same ${t.rows.length} test weeks.</p></div>
<div><h3>How often did the range hold?</h3>
<p class="hint">${t.bands} of ${t.rows.length} tests had enough earlier data to check the ranges.</p>
${coverage?`<div class="scroll"><table class="grid"><thead><tr><th>Method</th><th>Inside range</th><th>Coverage</th><th>Mean width</th></tr></thead><tbody>${t.ranked.map(s=>`<tr><td>${s.name}</td><td>${s.hits} / ${t.bands}</td><td>${pct(s.coverage)}</td><td>${v(s.width)}</td></tr>`).join('')}</tbody></table></div><p class="hint">Read coverage alongside width. A wider range can include more observations. These small samples give an uncertain estimate of future reliability.</p>`:'<p class="notice">Coverage withheld until six ranges can be tested. Each needs at least six prior forecast errors available at its original cutoff.</p>'}
</div></div>
<div class="insight">${icon('Info')}<div><strong>${cap}</strong> This comparison covers ${t.rows[0].week} to ${t.rows.at(-1).week} at a ${t.h}-week lead. The Forecasts tab keeps ridge regression as its default. A lower error over this period does not guarantee future performance.</div></div>
${evThresholdPanel(t)}
<details class="line"><summary>Compare large errors and bias</summary><p class="hint">Root mean squared error (RMSE) puts more weight on large misses. Positive bias indicates average overprediction and negative bias indicates underprediction.</p>
<div class="scroll"><table class="grid"><thead><tr><th>Method</th><th>Mean absolute error</th><th>RMSE</th><th>Mean bias</th></tr></thead><tbody>${t.ranked.map(s=>`<tr><td>${s.name}</td><td>${v(s.mae)}</td><td>${v(s.rmse)}</td><td>${v(s.bias)}</td></tr>`).join('')}</tbody></table></div></details>
<details class="line"><summary>Inspect individual predictions</summary>
<div class="scroll"><table class="grid"><thead><tr><th>Data through</th><th>Target</th><th>Observed</th>${evNames.map(s=>`<th>${s}</th>`).join('')}</tr></thead>
<tbody>${t.rows.map(e=>`<tr><td>${e.origin}</td><td>${e.week}</td><td><b>${n(e.y)}</b></td>${e.p.map(x=>`<td>${v(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`
}
function evaluationView(){
const tests=evCompare(model.history,model.forecast)
const lead=typeof horizon==='number'&&tests[horizon-1]?horizon:(tests.find(t=>t.ok)?.h||1)
return `<section class="panel ev-panel" id="ev-panel"><div class="between viewhead"><h2>Model evaluation</h2>
<button type="button" id="ev-export" class="btn" ${tests.some(t=>t.ok)?'':'disabled'}>${icon('Download')} Export all horizons</button></div>
<p class="muted">Compare four methods on eligible targets in the last 12 weeks. Choose how far ahead to test.</p>
<div class="ev-switch" role="group" aria-label="Evaluation lead time">${tests.map(t=>`<button type="button" data-ev-lead="${t.h}" aria-pressed="${lead===t.h}"><b>${t.h} week${t.h===1?'':'s'} ahead</b><small>${t.ok?t.rows.length+' matched tests':'Withheld'}</small></button>`).join('')}</div>
<div id="ev-results" aria-live="polite">${evDisplay(tests[lead-1])}${evSeasonalView(model.history,tests[lead-1])}</div>
<details class="line"><summary>How the comparison works</summary>
<p>Counts are rounded for display. Threshold comparisons, errors and CSV exports use the unrounded values. Its threshold setting also applies in Forecasts. The reference week precedes the target by the selected lead time. Each method uses information through the reference week only. This replay uses the values currently recorded for past weeks, which may include later corrections.</p>
<p>Ridge regression uses recent counts and reporting quality. The two benchmarks repeat the last count or the average of the last four weeks. Five-neighbor regression averages outcomes following the five closest historical four-week sequences using Euclidean distance on square-root counts. Each historical outcome must already be known at the reference week.</p>
<p>We score the same raw ridge estimates as Forecasts, including any negative fits, alongside the other methods. At least six matched target weeks are required. Only weekly counts with at least 60% usable reports enter the comparison. The Methods panel explains the remaining eligibility checks.</p>
<p>To test a range, we rerun the forecast as of that reference week. If eligible, each method uses the distance covering at least 80% of its own absolute errors, with an allowance for few tests, across at least six earlier targets in the preceding 12 weeks, including the reference week. Each range extends this distance both ways from the estimate with a floor of zero. Coverage is the share containing the actual count. We show coverage only after six matched ranges.</p>
</details></section>`
}
document.addEventListener('click',e=>{
const el=e.target.closest('#ev-panel [data-ev-lead],#ev-panel #ev-export')
if(!el)return
const tests=evCompare(model.history,model.forecast)
if(el.id==='ev-export')return save('evaluation.csv',evCSV(tests,model,area))
if(typeof horizon==='number')horizon=+el.dataset.evLead
if(typeof persist==='function')persist()
for(const b of $$('#ev-panel [data-ev-lead]'))b.setAttribute('aria-pressed',String(b===el))
$('#ev-results').innerHTML=evDisplay(tests[+el.dataset.evLead-1])+evSeasonalView(model.history,tests[+el.dataset.evLead-1])
})


function evSeasonal(series,t){
if(!t.ok)return null
const saved=new Map(series.map(s=>[s.week,s]))
const matched=[]
for(const r of t.rows){
const date=(+r.week.slice(0,4)-1)+r.week.slice(4)
const prior=saved.get(date)
if(!r.canIssue||date>r.origin||!Number.isSafeInteger(prior?.cases)||prior.cases<0||
!(prior.expected>0&&prior.valid/prior.expected>=.6&&prior.completeness>=60))continue
matched.push({target:r.week,origin:r.origin,date,observed:r.y,previous:prior.cases,model:r.p[0],last:r.p[1]})
}
const mae=k=>matched.length>=6?matched.reduce((s,v)=>s+Math.abs(v[k]-v.observed),0)/matched.length:null
return {matched,seasonal:mae('previous'),ridge:mae('model'),last:mae('last')}
}
function evSeasonalView(series,t){
const z=evSeasonal(series,t)
if(!z)return ''
return `<details class="line"><summary>Compare the same week last year · ${z.matched.length} matched targets</summary>
<p class="hint">This additional baseline repeats the usable count from the same ISO week of the previous year. It requires at least six matched targets with an eligible ridge forecast at the original reference week. Missing weeks, including unmatched week 53, are skipped.</p>
${z.seasonal==null?'<p class="notice">More history is needed. Include at least one previous year and six eligible target weeks.</p>':`
<div class="scroll"><table class="grid"><thead><tr><th>Paired tests</th><th>Last year MAE</th><th>Ridge MAE</th><th>Last count MAE</th></tr></thead><tbody><tr><td>${z.matched.length}</td><td>${n(z.seasonal)}</td><td>${n(z.ridge)}</td><td>${n(z.last)}</td></tr></tbody></table></div>
<div class="scroll"><table class="grid"><thead><tr><th>Target</th><th>Observed</th><th>Previous year</th><th>Seasonal estimate</th><th>Ridge</th><th>Last count</th></tr></thead><tbody>${z.matched.map(r=>'<tr><td>'+esc(r.target)+'</td><td>'+n(r.observed)+'</td><td>'+esc(r.date)+'</td><td>'+n(r.previous)+'</td><td>'+n(r.model)+'</td><td>'+n(r.last)+'</td></tr>').join('')}</tbody></table></div>`}
</details>`
}

const intelChoices=[
['investigate','Investigate','Search',investigationView],
['ask','Ask EpiWatch','Search',askView],
['causes','Root Cause Analysis','Search',ewCauseView],
['nowcast','Nowcasting','ChartSpline',ewNowcastView],
['linkages','Compare indicators','Layers',linkagesView],
['planning','Resource planning','ClipboardCheck',planView],
['scenario','Scenario Lab','Layers',scenarioView],
['evaluation','Model evaluation','ChartSpline',evaluationView]
]
let intel='ask',lastAreaKey='',lastAnalysisKey='',dataSourceRef=null
function resetAnalysis(){
const here=JSON.stringify(area),key=JSON.stringify([week,condition,...area])
if(dataSourceRef!==raw||here!==lastAreaKey)resetLinkages()
if(dataSourceRef!==raw||key!==lastAnalysisKey){resetPlan();resetAsk();ewAssistant.reset()}
lastAnalysisKey=key;lastAreaKey=here;dataSourceRef=raw
}
function intelPanel(){
return '<div class="intel-nav" role="group" aria-label="Intelligence tools">'+intelChoices.map(([id,title,ic])=>btn('analyze-'+id,title,ic,intel===id?'on':'','aria-pressed="'+(intel===id)+'"')).join('')+'</div><div class="intel-work">'+(condition===ALL&&!['ask','linkages'].includes(intel)?singleConditionGate():intelChoices.find(t=>t[0]===intel)[3]())+'</div>'
}
function analysisShortcuts(){
return '<div class="intel-nav direct" role="group" aria-label="Open an analysis tool">'+intelChoices.map(([id,title,ic])=>btn('analyze-'+id,title,ic,'')).join('')+'</div>'
}

let sourceNumber=0, sourceRows=[], sourceEdit=null, revisionLog=[], activeDraft=null
const draftRegistry=new Map()
function getRevisionKey(){return 'S'+sourceNumber+'-R'+(revisionLog.length+1)}
function resetRevisions(){
rvReset()
sourceNumber++;sourceRows=[];sourceEdit=null;revisionLog=[];activeDraft=null;draftRegistry.clear()
if(typeof fcSource!=='undefined'){fcSource=undefined;fcRecords=[]}
}
const modulesList=[
['AI-powered epidemiological reporting','Bulletins','FileText','Review weekly and monthly Amharic and English drafts. Correct a source report and trace the changed statements.','bulletins'],
['Intelligent data quality monitoring','Data quality','ClipboardCheck','Inspect priority flags, assign follow-up and verify feedback before closing an issue.','quality'],
['Explainable AI forecasting','Forecasts','ChartSpline','Inspect the factors and uncertainty behind a projection. Record a decision, its rationale and outcome.','forecast'],
['Automated model evaluation','Model evaluation','ChartNoAxesCombined','Replay past forecasts, compare four methods and count missed signals and false alarms.','evaluation'],
['Natural language analytics','Ask EpiWatch','Search','The AI Surveillance Assistant explains reported changes and ranks checks in English or Amharic. Inspect the evidence or send a note to weekly review.','ask'],
['Multi-disease intelligence','Compare indicators','Layers','Compare conditions with nutrition and weather. Check denominators, coverage and adjusted associations.','linkages'],
['Predictive resource planning','Resource planning','CalendarRange','Compare four weeks of projected shortages with historical demand, staffing and existing plans.','planning']
]
function allModules(){
return `<section class="panel ew-library"><h2>Weekly review tools</h2><div class="row ew-flex tool-strip">${btn('overview','Weekly brief','NotebookTabs')}${btn('analyze-investigate','Investigate','Search')}${btn('analyze-ask','AI Surveillance Assistant','Search')}${btn('analyze-causes','Root Cause Analysis','Search')}${btn('analyze-nowcast','Nowcasting','ChartSpline')}${btn('decisions','Priorities','ListChecks')}${btn('forecast','Adaptive forecasting','ChartSpline')}${btn('analyze-scenario','Scenario Lab','Layers')}</div><h2>Seven core capabilities</h2><p class="sub">Choose a task for the current selection. Priorities follow the pilot proposal. This research demo runs locally and sends no alerts.</p>${modulesList.map(([name,link,ico,text],i)=>`<button class="ew-module" data-act="openModule-${i}"><span class="ew-n">0${i+1}</span><span class="ew-i">${icon(ico)}</span><span class="ew-copy"><strong>${name}</strong><small>${text}</small></span><span class="ew-pr p${i<2?1:i<6?2:3}">${i<2?'Very high':i<6?'High':'Medium'} priority</span><span class="ew-go">${link} ${icon('ArrowRight')}</span></button>`).join('')}</section>`
}
function startModule(i){
const item=modulesList[i];if(!item)return
if(!i){lang='both';windowSize=1;monthly=false}
if(i<3)return go(item[4])
intel=item[4];go('intelligence')
}
function revisionBanner(){
return !revisionLog.length?'':`<aside class="ew-banner">${icon('ListChecks')}<span>Working copy · ${getRevisionKey()} · ${revisionLog.length} correction${revisionLog.length===1?'':'s'} in this tab. Reloading discards changes.</span>${btn('sourceHistory','Change log','ArrowRight','link')}</aside>`
}
const srcLabels=['Register checked','Delayed submission','Corrected count','Duplicate reconciled','Submission status corrected']
function openSource(w=model.cutoff){
if(!raw.weeks.includes(w)||w>model.cutoff)return
sourceRows=selectedRows(w)
modal('Source reports',`<p>${esc(locationName())} · ${esc(condition)} · ${getRevisionKey()}</p><p class="hint">Find one aggregate report to check or correct. Each row covers one indicator, woreda and week. Prior weeks can affect comparisons and model estimates.</p>
<div class="src-find">${pick('src-week','Source week',raw.weeks.filter(x=>x<=model.cutoff).reverse(),w)}<input id="src-filter" type="search" placeholder="Search area or condition" aria-label="Search source reports"></div><div id="src-page"></div>`)
sourceSearch(0)
}
function sourceSearch(p){
const q=$('#src-filter').value.trim().toLowerCase(),ids=[]
sourceRows.forEach((r,i)=>{if(!q||[r.woreda,r.zone,r.region,r.condition].some(a=>a.toLowerCase().includes(q)))ids.push(i)})
const list=ids.slice(p*6,p*6+6)
$('#src-page').innerHTML=`<div class="src-rows">${list.map(i=>{
const r=sourceRows[i]
return `<button data-act="sourceRow-${i}"><span>${esc(r.woreda)} · ${esc(r.condition)}<small>${esc(r.zone)} / ${esc(r.region)} · ${esc(r.status)}</small></span><b>${n(r.cases)}</b>${icon('ChevronRight')}</button>`
}).join('')}</div><div class="between"><small>${n(ids.length)} reports · Page ${p+1} of ${Math.max(1,Math.ceil(ids.length/6))}</small><div class="row">${btn('sourceMore-'+Math.max(0,p-1),'Previous','','btn',p?'':'disabled')}${btn('sourceMore-'+(p+1),'Next','','btn',ids.length>(p+1)*6?'':'disabled')}</div></div>`
}
function editSource(row){
if(!row)return
const r=row.original||row, death=isDeath(r.condition)
sourceEdit={r,version:getRevisionKey()}
const numInput=(name,label,v)=>`<label>${label}<input id="src-${name}" type="number" min="0" step="1" max="${demo?65534:999999999}" required value="${v??''}"></label>`
modal('Correct a source report',`<p><strong>${esc(r.condition)} · ${r.week}</strong><br>${esc([r.woreda,r.zone,r.region].join(' / '))}</p>
<pre>${esc(Engine.csv([r]).trim())}</pre>
<form id="src-form" class="src-form">
<label>Reporting status${pick('src-status','Reporting status',['On time','Late','Missing'],r.status)}</label>
<div class="src-counts">${death?'':numInput('cases','Cases or events',r.cases)}${numInput('deaths','Deaths',r.deaths)}</div>
<label>Reason for revision${pick('src-reason','Reason for revision',[['','Select a reason'],...srcLabels],'')}</label>
<p class="hint">This replaces the selected submission${r.flags.includes('Duplicate')?' and its duplicates':''} in the working copy only. It recalculates summaries and reopens affected checks in both languages. The original file stays unchanged.</p>
<div id="src-error" role="alert"></div><div id="rv-impact" aria-live="polite"></div><div class="between">${btn('close','Cancel','','link','type="button"')}<button class="btn primary" type="submit" id="rv-apply" disabled>Apply correction</button></div></form>`)
toggleSourceFields()
rvAttachPreview()
}
function toggleSourceFields(){
for(const el of $$('.src-counts input'))el.disabled=$('#src-status').value==='Missing'
}
function proposedCorrection(edit,values){
if(!edit||edit.version!==getRevisionKey())throw Error('Source has changed. Select the report again.')
const {r}=edit,{status,reason}=values
if(!['On time','Late','Missing'].includes(status)||!srcLabels.includes(reason))throw Error('Choose the status and reason for the correction.')
const count=v=>{
if(status==='Missing')return null
if(!/^\d{1,9}$/.test(String(v))||Number(v)>(demo?65534:999999999))throw Error('Enter a valid whole count, including 0 when reported.')
return Number(v)
}
const d=count(values.deaths),c=isDeath(r.condition)?d:count(values.cases)
if(d>c)throw Error('Deaths cannot exceed cases. Check both counts.')
const next=Engine.report(r,r.condition,r.week,c,d,status)
const before=Engine.csv([r]).trim().split('\r\n').slice(1), after=Engine.csv([next]).trim().split('\r\n').slice(1)
if(JSON.stringify(before)===JSON.stringify(after))throw Error('Change a value or cancel. No revision was saved.')
return {r,status,reason,next,before,after}
}
function commitCorrection(edit,values){
const {r,status,reason,next,before,after}=proposedCorrection(edit,values)
if(demo)raw.revise(r.id,next)
else{Engine.revise(raw,r,next);byWeek=group(raw.rows.filter(r=>!r.outside),'week')}
revisionLog.push({previous:edit.version,version:'S'+sourceNumber+'-R'+(revisionLog.length+2),at:new Date().toISOString(),reason,source:demo?variedReporting?'Simulation (varied reporting)':'Simulation':'Local CSV',week:r.week,area:fields.map(k=>r[k]),condition:r.condition,before,after,priorCount:r.cases,revisedCount:next.cases,priorStatus:r.status,revisedStatus:next.status})
sourceEdit=null;sourceRows=[];qualityScans.delete(raw)
resetAsk();resetQueue()
return next
}
document.addEventListener('submit',e=>{
if(e.target.id!=='src-form')return
e.preventDefault()
try{
if(!rvPreviewCurrent()){rvRefreshPreview();return}
commitCorrection(sourceEdit,rvFields())
}catch(err){$('#src-error').textContent=err.message;return}
dialog.close();draw()
toast('Working copy updated. Check the revised figures before sharing.')
})
function showRevisions(){
modal('Change log',`<p>${getRevisionKey()} · ${demo?variedReporting?'Simulation (varied reporting)':'Simulation':'Local CSV'} · Current tab only. Previously downloaded files do not update.</p>${btn('sourceDownload','Export change log','Download')}
${revisionLog.slice().reverse().map(r=>`<div class="rev-entry"><h3>${r.previous} → ${r.version} · ${esc(r.reason)}</h3><small>${r.at} · ${esc(r.condition)}</small><p>Before</p><pre>${esc(r.before.join('\n'))}</pre><p>After</p><pre>${esc(r.after.join('\n'))}</pre></div>`).join('')}`)
}
function saveRevisionLog(){save('changes-'+getRevisionKey()+'.json',JSON.stringify(revisionLog,null,2),'application/json')}


const claimRules={
counts:'Sum usable counts and compare a stable subset with usable counts in every week. Use weekly averages if period lengths differ.',
figures:'Check the totals, weekly bars, flag counts, area or week rows and rates on the accompanying bulletin page.',
quality:'Divide received and on-time reports by all expected reports. Excluded counts still count as received.',
model:'Multiply the fitted rate by usable reports. Highlight the largest weekly gap reaching both 5 counts and 5.0% of the unrounded estimate.',
areas:'Compare areas with at least 80% usable reports in both periods, otherwise list checks.',
forecast:'One-week ridge forecast and empirical error range using observations through the cutoff.'
}


function draftNumbers(s){
return (String(s).match(/\d{4}-W\d{2}|\d{4}-\d{2}|[+−]?\d+(?:,\d{3})*(?:\.\d+)?%?/g)||[]).sort().join('|')
}
function figureClaim(m,am){
const t=(en,et)=>am?et:en
const series=m.series.slice(-12)
const rows=m.groups.length?[...m.groups].sort((a,b)=>(b.cases??-1)-(a.cases??-1)).slice(0,6):series.slice(-6).reverse()
const chart=series.map(r=>r.week+' '+n(r.cases)).join(' · ')
const table=rows.map(r=>[r.name||r.week,n(r.cases),...m.singleDeath?[]:[n(r.deaths)],pct(r.completeness),pct(r.timeliness)].join(' / ')).join(' · ')
return {key:'figures',title:t('Chart and tables','ገበታና ሰንጠረዦች'),text:chart+' · '+table+' · '+Object.values(m.flags).map(n).join(' / '),evidence:t('Chart values by week','የሳምንት ቁጥሮች')+' · '+chart}
}
function checkDraftNumbers(sections){
return sections.filter(s=>!s.am||['text','evidence'].some(k=>draftNumbers(s.en[k])!==draftNumbers(s.am[k]))).map(s=>s.en.title)
}
function draftInputs(m){
const en=reportParts(reportLanguage(false,m),false),am=reportParts(reportLanguage(true,m),true)
en.push(figureClaim(reportLanguage(false,m),false));am.push(figureClaim(reportLanguage(true,m),true))
const values=r=>r&&[r.cases,r.deaths,(r.target||r).valid],quality=r=>r&&[r.received,r.expected,r.ontime,r.valid]
const historical=m.history.map(r=>[r.cases,r.valid,r.expected])
const deps={quality:[quality(m.now),quality(m.prev)],counts:[values(m.now),values(m.prev),m.match],figures:[m.now,m.prev,m.series.map(r=>[r.week,r.cases,r.deaths,r.completeness,r.timeliness]),m.flags,m.groups.map(r=>[r.name,r.cases,r.deaths,r.completeness,r.timeliness])],model:historical,forecast:m.history.map(r=>[r.cases,r.completeness,r.timeliness,r.valid]),areas:m.groups.map(r=>[r.name,values(r),values(r.prev),(r.target||r).expected,(r.prev?.target||r.prev)?.expected])}
return {en,am,deps}
}
function syncDraft(){
const scope=JSON.stringify([area,condition,model.period,model.monthly]),version=getRevisionKey()
const prev=draftRegistry.get(scope)
if(prev?.version===version){activeDraft=prev;return}
const {en,am,deps}=draftInputs(model)
const sections=en.map(a=>{
const b=am.find(b=>b.key===a.key)
const old=prev?.sections.find(s=>s.key===a.key)
const signature=JSON.stringify([a,b,deps[a.key]])
const changed=!!prev&&old?.signature!==signature
if(changed)for(const l of ['en','am'])if(sectionReviews.delete(reviewId(l,a.key)))rvBulletinEvent(l,a.key,'reopened')
return {key:a.key,en:a,am:b,signature,change:changed?{before:old?{en:old.en,am:old.am}:null,from:prev.version,to:version}:old?.change}
})
const removed=prev?.sections.filter(o=>!sections.some(s=>s.key===o.key))||[]
for(const o of removed)for(const l of ['en','am'])if(sectionReviews.delete(reviewId(l,o.key)))rvBulletinEvent(l,o.key,'withdrawn')
activeDraft={version,sections,mismatch:checkDraftNumbers(sections),languageIssues:ewLanguageChecks(sections),removed:removed.map(s=>s.en.title)}
draftRegistry.set(scope,activeDraft)
}
function needsRecheck(l,key){return !!activeDraft?.sections.some(s=>s.key===key&&s.change)&&!sectionReviews.has(reviewId(l,key))}
function reviewSummary(){
const a=activeDraft.sections, checked=(l,k)=>sectionReviews.has(reviewId(l,k)),count=l=>a.filter(s=>checked(l,s.key)).length
const pending=a.filter(s=>needsRecheck('am',s.key)||needsRecheck('en',s.key))
const complete=!activeDraft.mismatch.length&&!activeDraft.languageIssues.length&&count('en')===a.length&&count('am')===a.length
return `<div class="ew-review-status"><b>${complete?'Both drafts checked':'Bilingual review · all items'}</b><span>English ${count('en')}/${a.length}</span><span lang="am">አማርኛ ${count('am')}/${a.length}</span>${lang!=='both'?btn('lang-both','Show both','','link'):''}</div>
${activeDraft.mismatch.length?`<p class="rev-warning">Numerical differences · ${activeDraft.mismatch.map(esc).join(' · ')}. Compare both languages before sharing.</p>`:'<p class="hint">English and Amharic figures match by section.</p>'}
${ewLanguageStatus(activeDraft.languageIssues)}
${pending.length?`<p class="rev-warning">Review again · ${pending.map(s=>esc(s.en.title)).join(' · ')}</p>`:''}
${activeDraft.removed.length?`<p class="rev-warning">Withdrawn after correction · ${activeDraft.removed.map(esc).join(', ')}</p>`:''}`
}
function refreshReviewSummary(){const el=$('#rev-summary');if(el)el.innerHTML=reviewSummary()}
function revisionPanel(){
const m=model
return `<section class="panel ew-review"><div class="between"><div><h2>Evidence &amp; corrections</h2><p class="hint">${demo?variedReporting?'Simulation (varied reporting)':'Simulation':'Local CSV'} · ${getRevisionKey()} · ${esc(m.period)}</p></div>
<div class="row">${btn('sourceList','Source reports','FileSpreadsheet')}\u0020${btn('sourceTrace','Export evidence','Download','link')}</div></div>
${rvTimelineButton()}<div id="rev-summary" aria-live="polite">${reviewSummary()}</div>
<details class="revision-history"><summary>Late reporting and weekly revisions</summary>
<p class="hint">The starting extract is the first version opened here. Late contributions include only usable counts marked late in the current version. The edit lag counts reporting weeks between the edited week and this bulletin’s cutoff. ${raw.intakeVersion?'See original receipt delays on Overview.':'Receipt dates are unavailable, so the edit lag cannot measure actual days late.'}</p>
<div class="rev-lag-data"></div></details>
<details><summary>Trace the calculations and compare revisions</summary>
<p class="hint">Use Source reports to revise one count or reporting status. Changed inputs reopen the affected section in both drafts. Recheck each language separately. This is a tab-local review exercise.</p>
${activeDraft.sections.map(s=>`<div class="rev-item"><strong>${esc(s.en.title)}</strong> · ${esc(claimRules[s.key])}<small>${esc(s.en.evidence)}</small>${s.change?`<details><summary>${s.change.from} → ${s.change.to} · Compare both drafts</summary>${['en','am'].map(l=>`<div lang="${l}"><p><b>${s.change.from}</b> ${esc(s.change.before?.[l].text||'—')}</p><p><b>${s.change.to}</b> ${esc(s[l].text)}</p></div>`).join('')}</details>`:''}</div>`).join('')}</details></section>`
}
function exportEvidence(){
const m=model
const data={source:demo?variedReporting?'Simulation (varied reporting)':'Simulation':'Local aggregate CSV',version:getRevisionKey(),at:new Date().toISOString(),status:'Research draft for expert review',area:area.slice(),condition,period:m.period,weeks:m.span,comparisonWeeks:m.previous,totals:m.now,previous:m.prev,groups:m.groups,flags:m.flags,history:m.history,bulletinSeries:m.series,lateReporting:revisionHistory(m),matchedComparison:m.match,numericalDifferences:activeDraft.mismatch,languageChecks:activeDraft.languageIssues,forecast:m.forecast?.results?.[0]||null,
sections:activeDraft.sections.map(s=>({section:s.key,calculation:claimRules[s.key],en:s.en,am:s.am,englishChecked:sectionReviews.has(reviewId('en',s.key)),amharicChecked:sectionReviews.has(reviewId('am',s.key)),revision:s.change})),
withdrawn:activeDraft.removed,corrections:revisionLog.filter(r=>r.week<=m.cutoff&&area.every((v,i)=>v===r.area[i])&&openNames().includes(r.condition))}
save('evidence-'+getRevisionKey()+'.json',JSON.stringify(data,null,2),'application/json')
}


function revisionHistory(m){
const names=m.condition===ALL?core.filter(c=>!isDeath(c)):[m.condition]
const scope=m.scope||area,inside=r=>scope.every((x,i)=>x===r[fields[i]])
const edits=new Map()
for(const e of revisionLog){
if(e.week>m.cutoff||!scope.every((x,i)=>x===e.area[i])||!names.includes(e.condition))continue
if(!edits.has(e.week))edits.set(e.week,[])
edits.get(e.week).push(e)
}
const end=m.history.length-1
const result=[]
for(let i=end;i>=0;i--){
const r=m.history[i],list=edits.get(r.week)||[]
if(end-i>=Math.max(12,m.span.length)&&!list.length)continue
let valid=r.valid,original=r.cases??0,late=0,lateCount=0
for(const e of list){
original+=(e.priorCount??0)-(e.revisedCount??0)
valid+=Number(e.priorCount!=null)-Number(e.revisedCount!=null)
}
for(const row of rowsOf(r.week,names,inside)){
if(row.status==='Late'&&row.cases!==null){late++;lateCount+=row.cases}
}
result.push({week:r.week,starting:valid?original:null,current:r.cases,usableLateReports:late,lateCount,edits:list.length,editLagWeeks:list.length?end-i:null})
}
return result
}
function revisionHistoryTable(m){
const rows=revisionHistory(m)
return `<div class="scroll" role="region" tabindex="0" aria-label="Late contributions by week"><table class="grid">
<thead><tr>${['Week','Starting count','Current count','Usable late reports','Count from late reports','Edits','Edit lag (weeks)'].map(v=>'<th scope="col">'+v+'</th>').join('')}</tr></thead>
<tbody>${rows.map(r=>'<tr><td>'+esc(r.week)+'</td>'+[r.starting,r.current,r.usableLateReports,r.lateCount,r.edits,r.editLagWeeks].map(v=>'<td>'+n(v)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>
<p class="hint">Most recent ${n(Math.min(m.history.length,Math.max(12,m.span.length)))} weeks and earlier edits · ${esc(metrics.cases)} · A dash means no usable count or no edit. The late count is already included in the current count.</p>`
}
document.addEventListener('toggle',e=>{
const item=e.target
if(view==='bulletins'&&item.open&&item.classList?.contains('revision-history')){
const slot=item.querySelector('.rev-lag-data')
if(slot&&!slot.innerHTML)slot.innerHTML=revisionHistoryTable(model)
}
},true)


const rosterColumns=['unit_id','region','zone','woreda','condition','first_week','last_week','indicator_id']
const receiptColumns=['unit_id','indicator_id','week','cases','deaths','received_at','deadline','source_version']
function parseIntake(text,schedule){
if(schedule==null||typeof schedule==='string'&&!schedule.trim())return Engine.parse(text)
const fail=message=>{throw Error(message)}
function linesOf(s,file){
if(typeof s!=='string'||!s.trim())fail(file+' is empty.')
if(s.length>32000000)fail(file+' exceeds 32 million characters.')
let n=0
for(const _ of s.matchAll(/\n|\r(?!\n)/g))if(++n>300001)fail(file+' exceeds 300,000 rows.')
return s.replace(/^\uFEFF/,'').split(/\r\n?|\n/)
}
const columns=['week','region','zone','woreda','condition','cases','deaths','status']
const header=lines=>Engine.split(lines[0],1).map(x=>x.toLowerCase())
const records=linesOf(text,'Reports'),calendar=linesOf(schedule,'Roster')
if(header(calendar).join()!==rosterColumns.join())fail('Use the roster template with columns '+rosterColumns.join(', ')+'.')
const incoming=header(records),bridge=incoming.join()===receiptColumns.join()
const order=columns.map(k=>incoming.indexOf(k))
if(!bridge&&order.includes(-1))fail('Use the standard reporting CSV or mapped receipt template with its roster.')
const id=x=>/^[A-Za-z0-9][A-Za-z0-9.:_-]{0,99}$/.test(x)
const place=x=>x.length<=100&&/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .,()’'&/–-]*$/u.test(x)&&!['__proto__','prototype','constructor'].includes(x)
function iso(w){
if(!/^(?:19|20)\d\d-W(?:0[1-9]|[1-4]\d|5[0-3])$/.test(w))return false
if(!w.endsWith('53'))return true
const y=+w.slice(0,4),d=new Date(Date.UTC(y,0,1)).getUTCDay()
return d===4||d===3&&y%4===0
}
function stamp(value,line){

const m=/^((?:19|20)\d\d-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01]))T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?(?:Z|[+-](?:(?:0\d|1[0-3]):[0-5]\d|14:00))$/.exec(value)
const instant=Date.parse(value)
if(!m||!Number.isFinite(instant)||new Date(m[1]+'T00:00:00Z').toISOString().slice(0,10)!==m[1])fail('Report line '+line+' needs a valid timestamp with a time zone, such as 2026-12-07T12:00:00+03:00.')
return instant
}
const key=(...fields)=>fields.join('\u001f')
const roster=[],byPlace=new Map(),byId=new Map(),receipts=new Map(),units=new Map(),locations=new Map(),ids=new Map(),labels=new Map()
const bind=(map,k,value,err)=>{if(map.has(k)&&map.get(k)!==value)fail(err);map.set(k,value)}
for(let i=1;i<calendar.length;i++){
if(!calendar[i].trim())continue
const [unit_id,region,zone,woreda,label,first_week,last_week,indicator_id]=Engine.split(calendar[i],i+1)
const prefix='Roster line '+(i+1)+' ',condition=canonical(label)
if(!id(unit_id)||!id(indicator_id))fail(prefix+'needs plain unit and indicator IDs.')
if(![region,zone,woreda].every(place)||!condition)fail(prefix+'needs valid place names and a recognised indicator.')
if(!iso(first_week)||!iso(last_week)||first_week>last_week)fail(prefix+'needs a valid inclusive ISO week range.')
const p=key(region,zone,woreda),k=key(p,condition),pair=key(unit_id,indicator_id)
const conflict=prefix+'conflicts with another unit or indicator mapping.'
bind(units,unit_id,p,conflict);bind(locations,p.toLowerCase(),unit_id,conflict)
bind(ids,indicator_id,condition,conflict);bind(labels,condition,indicator_id,conflict)
const row={unit_id,region,zone,woreda,condition,first_week,last_week,indicator_id}
roster.push(row)
if(!byPlace.has(k)){
const entry={row,windows:[],seen:false}
byPlace.set(k,entry);byId.set(pair,entry)
}
byPlace.get(k).windows.push(row)
}
if(!roster.length)fail('The roster contains no scheduled rows.')
for(const {windows} of byPlace.values()){
windows.sort((a,b)=>a.first_week.localeCompare(b.first_week))
for(let j=1;j<windows.length;j++)if(windows[j-1].last_week>=windows[j].first_week)fail('Overlapping roster periods. Use one schedule per unit, indicator and week.')
}
function active(entry,w){
if(!entry)return false
const a=entry.windows
let lo=0,hi=a.length
while(lo<hi){const mid=(lo+hi)>>1;if(a[mid].last_week<w)lo=mid+1;else hi=mid}
return lo<a.length&&a[lo].first_week<=w
}
let first,last,intakeVersion='',size=0
const normalized=[columns.join()]
const append=values=>{
const line=values.map(v=>/[",]/.test(v)?'"'+v.replaceAll('"','""')+'"':v).join(',')
size+=line.length+1
if(size>32000000||normalized.length>300000)fail('Mapped reports exceed the import limit. Use a smaller time window or area.')
normalized.push(line)
}
for(let i=1;i<records.length;i++){
if(!records[i].trim())continue
const f=Engine.split(records[i],i+1),prefix='Report line '+(i+1)+' '
const w=bridge?f[2]:f[order[0]]
if(!iso(w))fail(prefix+'needs a valid ISO week.')
const entry=bridge?byId.get(key(f[0],f[1])):byPlace.get(key(f[order[1]],f[order[2]],f[order[3]],canonical(f[order[4]])))
if(!active(entry,w))fail(prefix+'does not match a scheduled unit and indicator for this week.')
const {region,zone,woreda,condition}=entry.row
entry.seen=true
if(!first||w<first)first=w
if(!last||w>last)last=w
if(bridge){
const [,,,cases,deaths,received_at,deadline,version]=f
if(!id(version)||intakeVersion&&intakeVersion!==version)fail(prefix+'needs one consistent source version across the extract.')
intakeVersion=version
const due=stamp(deadline,i+1)
if(!received_at&&(cases||deaths))fail(prefix+'has counts without a receipt timestamp.')
const status=!received_at?'Missing':stamp(received_at,i+1)<=due?'On time':'Late'
const receiptKey=key(region,zone,woreda,condition,w),previous=receipts.get(receiptKey)
if(previous&&(previous.deadline!==deadline||previous.received_at!==received_at))fail(prefix+'has conflicting receipt timestamps. Reconcile the source before importing.')
receipts.set(receiptKey,{received_at,deadline})
append([w,region,zone,woreda,condition,cases,deaths,status])
}else append([w,region,zone,woreda,condition,f[order[5]],f[order[6]],f[order[7]]])
}
if(!first)fail('The reporting file needs at least one data row.')


for(const {row,windows,seen} of byPlace.values()){
if(seen)continue
const anchor=windows.find(r=>r.first_week<=last&&r.last_week>=first)
if(anchor)append([anchor.first_week<first?first:anchor.first_week,row.region,row.zone,row.woreda,row.condition,'','','Missing'])
}
const dataset=Engine.parse(normalized.join('\n'))
for(const r of dataset.rows){
if(!active(byPlace.get(key(r.region,r.zone,r.woreda,r.condition)),r.week)){
r.outside=true;r.status='Not scheduled';r.flags=[]
}
}
return {...dataset,roster,intakeVersion,receipts}
}
function rosterExamples(){
const rows=[rosterColumns],reports=[receiptColumns]
for(const [u,site] of ['Dessie Zuria','Kalu','Albuko'].entries()){
const unit='DEMO'+(u+1)
for(const [k,name] of ['Malaria','Severe acute malnutrition'].entries()){
const start=u===2?43:1,indicator=k?'DEMO-SAM':'DEMO-MAL'
rows.push([unit,'Amhara','South Wollo',site,name,'2026-W'+String(start).padStart(2,'0'),'2026-W49',indicator])
if(u===2&&k)continue // Scheduled but never submitted
for(let w=start;w<=49;w++){
if(w===35&&u===1)continue
const date=new Date(Date.UTC(2026,0,5+(w-1)*7)).toISOString().slice(0,10)
const due=date+'T12:00:00+03:00',received=date+(w%7===0?'T12:30:00':'T10:00:00')+'+03:00'
const count=k?(w+u)%8:Math.round(20+u*7+9*Math.sin(w/5)+w%4)
reports.push([unit,indicator,'2026-W'+String(w).padStart(2,'0'),count,0,received,due,'DEMO-V1'])
}
}
}
return [csvRows(rows),csvRows(reports)]
}
function calendarCSV(){save('example-roster.csv',rosterExamples()[0])}
function bridgeCSV(){save('example-receipts.csv',rosterExamples()[1])}

const absentUnits=new Set(["Z02U13","Z05U18","Z05U19","Z05U20","Z06U10","Z06U11","Z06U12","Z08U09","Z08U10","Z08U11","Z10U14","Z10U17","Z11U01","Z11U02","Z11U03","Z11U04","Z11U05","Z11U06","Z11U07","Z11U08","Z11U09","Z13U14"])

let geoIndex
const unitKey=p=>fields.map(k=>p[k]).join('\u001f')
function mapCoverage(){
if(!geoIndex){
geoIndex=new Map()
for(const r of geo)for(const z of r.zones)for(const u of z.units)
geoIndex.set([r.name,z.name,u.name].join('\u001f'),u.code)
}
const units=places.filter(current)
const unmapped=p=>{const code=geoIndex.get(unitKey(p));return !code||absentUnits.has(code)}
const gaps=units.filter(unmapped)
if(!gaps.length)return '<small class="ew-map-note">All '+n(units.length)+' listed local units have a mapped boundary.</small>'
const keys=new Set(gaps.map(unitKey)),chosen=openNames().filter(k=>condition!==ALL||!isDeath(k))
const missing=collect([week],chosen,null,true,r=>keys.has(unitKey(r))).now
const total=condition===ALL?null:model.now.cases,share=total>0&&missing.valid?' ('+pct(missing.cases*100/total)+')':''
return `<details class="ew-map-note"><summary>${n(keys.size)} of ${n(units.length)} local units lack boundaries</summary><p>${condition!==ALL&&missing.expected?esc(metrics.cases)+' included in totals from these units: <b>'+n(missing.cases)+share+'</b>.':condition===ALL?'Reporting-quality totals include these units.':'No relevant reports expected for these units.'} The parent area still includes them.</p><ul>${gaps.map(p=>'<li>'+esc([p.region,p.zone,p.woreda].join(' / '))+'</li>').join('')}</ul></details>`
}
function ledgerCoverage(rows){
const members=new Map()
for(const row of rows){
const key=unitKey(row)
if(!members.has(key))members.set(key,[0,0,0])
const p=members.get(key);p[0]++;p[1]+=Number(row.cases!==null);p[2]+=Number(row.status!=='Missing')
}
const complete=Array.from(members.values()).filter(([a,b])=>a===b).length
const received=Array.from(members.values()).filter(([a,,b])=>a===b).length
return {units:members.size,complete,received}
}
function registryModal(){
const roster=raw.roster
const stats=collect([week],available,'condition').groups
const r=stats.map(s=>{const c=byCondition.get(s.name);return `<tr><td>${esc(s.name)}<small lang="am">${esc(c.am)}</small></td><td>${esc(c.group)}</td><td>${c.kind==='death'?'Deaths':c.kind==='event'?'Events':'Cases'}</td><td>${n(s.expected)}</td><td>${n(s.valid)}</td></tr>`}).join('')
modal('Indicator register & reporting calendar',`<p><b>${esc(locationName())} · ${week}</b> · ${getRevisionKey()}${raw.intakeVersion?' · '+esc(raw.intakeVersion):''} · ${roster?n(roster.length)+' roster entries':demo?'Reference directory 2026.12':'Schedule inferred from the extract'}</p>
<p>${roster?'Only active roster pairs are expected. An unsubmitted active pair is missing.':demo?'Each listed local unit contributes one weekly record per selected indicator.':'A unit and indicator must appear at least once to enter an inferred schedule.'} Each zero is a submitted count. The weekly view never replaces immediate notification.</p>
<div class="row ew-flex">${btn('dictionary','Definitions','Download','btn')}<button class="btn" id="regDownload">Export roster</button>${btn('data','Manage data','Database','link')}</div>
<div class="scroll ew-reg"><table class="grid"><thead><tr><th>Indicator</th><th>Group</th><th>Measure</th><th>Due</th><th>Usable</th></tr></thead><tbody>${r}</tbody></table></div>
<details><summary>Local exchange format and schedule</summary>
<p>Use non-identifying aggregate data only. In Data, choose the roster and matching ID extract together, or add a roster to the standard CSV. Only the weeks spanned by the input are evaluated. Download both examples to try a full workflow.</p>
<p>Roster fields</p><code>unit_id,region,zone,woreda,condition,first_week,last_week,indicator_id</code>
<p>Mapped aggregate fields</p><code>unit_id,indicator_id,week,cases,deaths,received_at,deadline,source_version</code>
<p>Use one source version, ISO week codes and timestamps with time zones. A receipt at the deadline is on time. Blank counts and no receipt mark an absent report. IDs are local mappings and must be reconciled by the data provider. These examples do not connect to DHIS2 or ePHEM.</p>
<div class="row ew-flex">${btn('calendar','Sample roster','Download','link')}${btn('bridge','Sample ID extract','Download','link')}</div></details>`)
}
function exportRegister(){
if(raw.roster)return save('roster.csv',csvRows([['unit_id','region','zone','woreda','condition','first_week','last_week','indicator_id'],...raw.roster.map(p=>[p.unit_id,p.region,p.zone,p.woreda,p.condition,p.first_week,p.last_week,p.indicator_id])]))
const ids=new Map(places.map((p,i)=>[unitKey(p),'U'+(i+1)]))
const out=[['unit_id','region','zone','woreda','condition','first_week','last_week','indicator_id']]
for(const r of rowsOf(week,available,current))out.push([ids.get(unitKey(r)),r.region,r.zone,r.woreda,r.condition,raw.weeks[0],raw.weeks.at(-1),'I'+byCondition.get(r.condition).number])
save('roster.csv',csvRows(out))
}
function reportingLens(m){
const rows=selectedRows(week),scope=ledgerCoverage(rows)
const target=m.now.target||m.now
return `<section class="panel ew-lens">
<div class="between ew-flex"><h2>Reporting coverage</h2>${btn('registry','Register & calendar','CalendarDays','link')}</div>
<div class="ew-lens-stats">
<div><small>Units with every scheduled record received</small><b>${n(scope.received)} / ${n(scope.units)} units</b></div>
<div><small>Units with every scheduled count usable</small><b>${n(scope.complete)} / ${n(scope.units)} units</b></div>
<div><small>${condition===ALL?'Usable non-mortality records':'Usable for '+esc(metrics.cases.toLowerCase())}</small><b>${n(target.valid)} / ${n(target.expected)} records</b></div>
</div>
<p class="hint">These are unit–indicator records. A complete set is not proof of a submitted facility form. ${m.now.target?'Standalone mortality records are tracked separately.':''} ${raw.roster?'Dated roster applied.':''} ${raw.intakeVersion?'Extract '+esc(raw.intakeVersion)+'.':''}</p>
${condition===ALL?'':`<details id="ewLate"><summary>Late reporting and contributions · up to 12 weeks</summary>
<div class="scroll"><table class="grid"><thead><tr><th>Week</th><th>Late records</th><th>On-time counts</th><th>Late counts</th><th>Total</th>${raw.intakeVersion?'<th>Mean hours late</th>':''}</tr></thead><tbody></tbody></table></div>
<p class="hint">The late record column covers every selected indicator. Counts use valid contributions to ${esc(metrics.cases.toLowerCase())}. ${raw.intakeVersion?'Hours use the original timestamped receipts. ':''}The breakdown uses current values and statuses, not a reconstruction of the first release. Review revisions in Bulletins.</p></details>`}

</section>`
}
document.addEventListener('click',e=>{if(e.target.closest('#regDownload'))exportRegister()})


function lateReportRows(){
const weeks=model.series.map(x=>x.week)
return weeks.map(w=>{
const rr=rowsOf(w,openNames(),current)
const usable=rr.filter(r=>r.cases!==null&&(condition!==ALL||!isDeath(r.condition)))
const delayed=usable.filter(r=>r.status==='Late')
const sum=z=>z.reduce((s,r)=>s+r.cases,0)
const hours=raw.intakeVersion?rr.map(r=>raw.receipts.get(unitKey(r)+'\u001f'+r.condition+'\u001f'+w)).filter(t=>t?.received_at).map(t=>(Date.parse(t.received_at)-Date.parse(t.deadline))/36e5).filter(t=>t>0):[]
return `<tr><td>${w}</td><td>${n(rr.filter(r=>r.status==='Late').length)}</td><td>${n(usable.length?sum(usable)-sum(delayed):null)}</td><td>${n(usable.length?sum(delayed):null)}</td><td>${n(usable.length?sum(usable):null)}</td>${raw.intakeVersion?'<td>'+decimal(hours.length?hours.reduce((a,b)=>a+b,0)/hours.length:null)+'</td>':''}</tr>`
}).join('')
}
document.addEventListener('toggle',e=>{
if(e.target.id!=='ewLate'||!e.target.open||view!=='overview')return
const body=e.target.querySelector('tbody')
if(body&&!body.children.length)body.innerHTML=lateReportRows()
},true)

const dcRoles=['Woreda supervisor','Regional epidemiologist','Data quality lead','Programme lead','Logistics lead']
const dcStates=['Review assigned','Awaiting feedback','Deferred','Reviewed']
const dcReasons=['Check reporting coverage','Reconcile source values','Review language and figures','Compare forecast errors','Confirm planning assumptions','Insufficient evidence','Evidence reviewed']
let dcRole='',dcQueue=[],dcItems=[],dcHistory=[]
function clearCentre(){
prItems=[];prFilter='all';dcRole='';dcQueue=[];dcItems=[];dcHistory=[]
workTimes=[];issuedForecasts.length=0;clearPopulationRates();resetDistrictExplorer();resetInteroperability()
}
function centreShortcut(){
const z=matchedTrend(model),warn=z?.reversed
return `<section class="dc-link${warn?' dc-attn':''}"><div>${icon(warn?'TriangleAlert':'ClipboardCheck')}<div><b>${warn?'Trends disagree':'Weekly Decision Centre'}</b> <span>${warn?esc(matchCaption(z)):'Check reporting changes, assign follow-up and review the evidence.'}</span></div></div>${btn('decisions','Review this week','ArrowRight','link')}</section>`
}
function dcFindings(m){
const result=[],q=applyPatterns({...m,slice:selectedRows(week)})
const z=matchedTrend(m),t=m.now.target||m.now
const items=q.slice.filter(r=>r.flags.length),teams=new Set(items.map(unitKey)),urgent=items.filter(r=>flowPriority(r)===0).length
function add(id,title,description,task,owner,target,label,priority=false,c=condition){
const name=JSON.stringify([area,condition,c,week,id,...(id==='reliability'?[horizon]:[])])
const previous=dcHistory.findLast(e=>e.name===name)
const changed=!!previous&&(rvDecisionChanged(previous)||previous.description!==description)
result.push({name,id,title,description,task,owner,target,label,priority,c,previous,changed})
}
if(z)add('change',z.reversed?'Trends disagree':z.matched?'Compare the reporting groups':'No comparable reporting group',
n(z.prior)+' → '+n(z.current)+' overall'+(z.allPct==null?'': ' ('+matchRate(z.allPct)+')')+'. '+matchCaption(z),
'Check '+n(z.joined)+' joining and '+n(z.lost)+' departing '+(z.aggregate?'unit–indicator pairs.':'units.')+' Review the wording in both drafts.',1,'draft','Review both drafts',z.reversed||!z.matched)
else add('change','Check the first available totals',n(t.valid)+' of '+n(t.expected)+' relevant records usable. A change cannot be estimated with these periods.','Check the dates and the scope of the draft.',1,'draft','Review both drafts',!t.valid)
add('checks','Verify reporting issues',n(items.length)+' records flagged across '+n(teams.size)+' local units. '+n(urgent)+' high priority. '+n(q.patternScan.added)+' records added by pattern checks.',
items.length?'Group related issues by reporting team and check the original submission.':'Check a sample of unflagged submissions.',2,'quality','Inspect reports',urgent>0)
if(condition===ALL&&m.previous.length){
const list=core.filter(c=>!isDeath(c)),groups=collect([week],list,'condition').groups
const previous=new Map(collect(m.previous,list,'condition').groups.map(g=>[g.name,g]))
const discrepancies=groups.flatMap(g=>{
const old=previous.get(g.name)
if(!old||g.cases==null||old.cases==null)return []
const z=matchedTrend({...m,prev:old,now:g,condition:g.name})
return z?.reversed?[{...z,name:g.name}]:[]
}).sort((a,b)=>Math.abs(b.currentOnly-b.priorOnly)-Math.abs(a.currentOnly-a.priorOnly))
const a=discrepancies[0]
if(a)add('mix',a.name+' · opposing trends',n(discrepancies.length)+(discrepancies.length===1?' indicator changed':' indicators changed')+' direction after matching reporters. '+a.name+' changed '+matchRate(a.allPct)+' overall and '+matchRate(a.matchedPct)+' among '+n(a.matched)+' matched units.','Review the largest reporting-mix discrepancy before interpreting the combined trend.',0,'focus','Check reporting mix',true,a.name)
}
const s=readinessSummary(m,horizon),r=m.forecast.results[horizon-1]
add('reliability',horizon+'-week forecast review',n(s.eligible)+' of '+n(s.total)+' areas eligible. Ridge beat the last count in '+n(s.wins)+(s.wins===1?' comparison.':' comparisons.')+(r.ok?' Selected scope ridge error (MAE): '+n(r.mae)+' vs '+n(r.naiveMae)+'.':' Selected forecast withheld.'),
r.ok?'Check lead-specific errors and uncertainty before recording a decision.':r.reason||'Review the missing history.',3,'forecast','Review forecasts',!r.ok)
if(condition!==ALL&&m.meta.kind==='condition'&&planLimit(m.forecast)){
const a=planDefaults(m.forecast)
const short=method=>{try{return planCalculate(m.forecast,{...a,method})[1].short}catch{return null}}
const b=short('ridge'),c=short('last')
if(b!=null&&c!=null)add('plan','Supply scenarios differ by '+n(Math.abs(b-c))+' units','Illustrative '+a.weeks+'-week ending shortfalls under default assumptions: '+n(b)+' using ridge and '+n(c)+' using last count.',
'Compare with the current plan, deliveries and actual demand. Edited planning inputs are separate.',4,'planning','Check assumptions')
}else if(condition===ALL&&available.includes('Malaria'))add('plan','Review a single programme','Supply and staff needs are calculated separately for each indicator.','Open the malaria scenario or select another indicator above.',4,'planning','Malaria planning',false,'Malaria')
return result.sort((a,b)=>Number(b.priority)-Number(a.priority))
}
function dcStatus(item){
return item.changed?'Recheck revision':item.previous?.state||'Unassigned'
}
function dcCard(x,i){
const p=x.previous
return `<article class="dc-card"><div class="dc-icons">${icon(({checks:'ListChecks',change:'Files',reliability:'ChartSpline',plan:'ClipboardCheck',mix:'TrendingUp'})[x.id])}</div>
<div><div class="dc-meta"><span class="${x.priority?'dc-orange':''}">${x.priority?'Priority review':'Weekly check'}</span><span>${esc(dcStatus(x))}</span></div><h3>${esc(x.title)}</h3>
<p>${esc(x.description)}</p><p class="muted">${esc(x.task)}</p>
<div class="dc-actions"><button class="link" data-dc="evidence" data-i="${i}">${esc(x.label)} ${icon('ArrowRight')}</button><button class="btn" data-dc="update" data-i="${i}">${p?'Update review':'Assign review'}</button></div></div>
<div class="dc-owner"><small>${p?'Responsible role':'Suggested role'}</small><b>${esc(p?.owner||dcRoles[x.owner])}</b><small>${p?'Due '+esc(p.due):'No date assigned'}</small></div></article>`
}
function dcDashboard(){
const today=flowDay(),last=new Map(dcHistory.map(i=>[i.name,i]))
const filter=t=>!dcRole||dcRole===t.owner
const records=[...last.values()].filter(filter),due=records.filter(t=>t.due<=today)
const completed=records.filter(t=>t.state==='Reviewed'&&!rvDecisionChanged(t))
const onTime=due.filter(t=>completed.includes(t)&&flowDay(Date.parse(t.at))<=t.due)
const prior=records.filter(t=>!completed.includes(t)&&![...dcItems,...prItems].some(x=>x.name===t.name)).sort((a,b)=>a.due.localeCompare(b.due))
const backlog=qualityBacklog().filter(filter)
dcQueue=[...prior.map(t=>({...t,source:'Decision'})),...backlog.map(t=>({...t,source:'Quality',c:t.condition,title:t.condition}))].sort((a,b)=>(a.due||'~').localeCompare(b.due||'~'))
const dueQ=flowTasks().filter(t=>filter(t)&&t.firstDue&&t.firstDue<=today)
return `<div class="dc-side">
<div><h2>Follow-up</h2><small>All weeks and areas in this dataset</small></div>
${pick('dcRole','Follow-up by role',[['','All roles'],...new Set([...dcRoles,...flowRoles])],dcRole)}
<div class="dc-monitor">
${[['Assigned reviews',records.length],['Reviewed',completed.length],['Reviewed by due date',onTime.length+' / '+due.length],['Quality feedback on time',dueQ.filter(x=>x.feedback&&flowDay(x.feedback)<=x.firstDue).length+' / '+dueQ.length],['Open quality tasks',backlog.length]].map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('')}</div>
<small>Due-date metrics include all due items. Quality uses the original deadline. Roles are practice filters, not access control.</small>
<div><h3>Other open work · ${n(dcQueue.length)}</h3><small>Other decisions and saved quality tasks</small></div>
<div class="dc-tasklist">${dcQueue.slice(0,40).map((t,i)=>`<button data-dc="jump" data-i="${i}"><strong>${esc(t.title)}</strong><small>${esc(t.week)} · ${esc(t.area.at(-1)||'All areas')} · ${t.source}</small><span class="${t.due&&t.due<today?'dc-warn':''}">${t.due?(t.due<today?'Overdue · ':'Due ')+esc(t.due):'No due date'}</span></button>`).join('')||'<p class="hint">No other open reviews for this role.</p>'}</div>
${dcQueue.length>40?'<small>First 40 shown. Use Export review for decisions and Data quality for its task list.</small>':''}
<button class="link" data-act="quality">Quality follow-up ${icon('ArrowRight')}</button>
</div>`
}
function decisionCentre(){
dcItems=dcFindings(model)
if(condition===ALL)dcItems=dcItems.filter(x=>x.id==='checks'||x.id==='plan')
return `<section class="dc-intro"><div><small>${esc(model.period)} &nbsp; / &nbsp; ${getRevisionKey()}</small><h2>${esc(model.place)} · ${esc(model.meta.name)}</h2>
<p>Check what changed, identify gaps and agree who will follow up.</p></div>
<div class="dc-lead">${rvTimelineButton()}${pick('dcLead','Forecast lead for review',[1,2,3,4].map(h=>[h,h+' week'+(h===1?'':'s')+' ahead']),horizon,'CalendarRange')}</div></section>
${surveillancePanel()}${condition===ALL?'<p class="notice">All priorities ranks reporting-quality follow-up only. Open a disease signal or select one indicator for epidemiological changes and forecasts.</p>':''}${prPanel()}<div class="dc-grid"><section class="panel dc-core"><div class="between ew-flex"><h2>Review agenda</h2><small>${n(dcItems.length)} items · ${n(dcItems.filter(x=>x.changed).length)} to recheck</small></div>
${dcItems.map(dcCard).join('')}<div class="between ew-flex"><small>Source ${getRevisionKey()} · ${esc(model.period)}</small><button class="link" data-dc="drafts">Open both language drafts ${icon('ArrowRight')}</button></div><p class="hint">Illustrative priorities for expert review. Nothing is sent. Never wait for a review here to make an official notification.</p></section>
<aside class="dc-aside"><section class="panel" id="dcMonitor">${dcDashboard()}</section>${effortPanel()}${checkpointBox()}</aside></div>
${condition===ALL?'':matchedPanel(model)}`
}
function dcJump(i){
const t=dcQueue[i];if(!t)return
if(t.source==='Quality')return qualityJump(t)
week=t.week;area=[...t.area];condition=t.scope||t.c;horizon=t.lead||1;go('decisions')
}
function dcEvidence(x){
condition=x.c
if(x.target==='draft'){lang='both';windowSize=1;monthly=false;return go('bulletins')}
if(x.target==='planning'){intel='planning';return go('intelligence')}
if(x.target==='focus'){go('overview');return $('.match-panel')?.scrollIntoView?.({block:'center'})}
go(x.target)
}
function dcUpdate(i){
const x=prDecision(i),v=x.previous
const select=(id,label,options,value)=>`<div><b>${label}</b>${pick(id,label,options,value)}</div>`
const history=dcHistory.filter(t=>t.name===x.name)
modal('Review assignment',`<p><b>${esc(x.title)}</b> · ${week} · ${getRevisionKey()}</p><p>${esc(x.description)}</p>
<form class="dc-form" data-i="${i}" id="dcForm">
${select('dcOwner','Responsible role',dcRoles,v?.owner||dcRoles[x.owner])}
${select('dcState','Review status',dcStates,x.changed?dcStates[0]:v?.state||dcStates[0])}
${select('dcReason','Reason',dcReasons,v?.reason||dcReasons[({change:2,mix:0,reliability:3,checks:1,plan:4})[x.id]])}
<label><b>Follow-up due</b><input type="date" id="dcDue" min="1900-01-01" max="2100-12-31" value="${esc(v?.due||flowDay(Date.now()+86400000))}" required></label>
<label class="dc-confirm"><input id="dcAck" type="checkbox"> I checked the evidence and verified feedback receipt. Required to mark reviewed.</label>
<small>This marks the meeting item only. Individual reports and bulletin reviews stay separate.</small><p id="dcErr" role="alert"></p>
<button class="btn primary">Save review</button></form>${history.length?'<h3>Previous decisions</h3>'+history.slice().reverse().map(t=>'<p>'+esc([t.version,t.state,t.owner,t.reason,'Due '+t.due,t.at].join(' · '))+'</p>').join(''):''}`)
}
function recordDecision(x,v){
const {state,reason,due,owner,ack}=v
if(!x||!dcStates.includes(state)||!dcReasons.includes(reason)||!dcRoles.includes(owner)||!/^(19|20|21)\d\d-\d\d-\d\d$/.test(due)||!Number.isFinite(Date.parse(due))||new Date(due).toISOString().slice(0,10)!==due)return 'Select a valid role, status, reason and due date.'
if(state==='Reviewed'&&!ack)return 'Confirm the evidence and receipt before marking this item reviewed.'
dcHistory.push({week,area:[...(x.path||area)],scope:condition,lead:horizon,version:getRevisionKey(),at:new Date().toISOString(),name:x.name,c:x.c,title:x.title,description:x.description,task:x.task,owner,state,reason,due,ack:!!ack})
return ''
}
function exportDecisions(){
const source=demo?variedReporting?'Varied simulation':'Reference simulation':'Local CSV'
const vals=t=>[source,t.version,t.week,t.area.join(' / ')||'All areas',t.c,t.lead,t.title,t.description,t.task,t.state,t.owner,t.due,t.reason,t.ack?'Yes':'No',t.at]
save('weekly-decisions.csv',csvRows([['Dataset','Version','Week','Area','Condition','Forecast lead','Item','Evidence','Task','State','Owner','Due','Reason','Receipt verified','Recorded UTC','Section'],...dcItems.map(x=>[...vals({...x.previous,...x,area,week,lead:horizon,version:getRevisionKey(),owner:x.previous?.owner||'',state:dcStatus(x),ack:!x.changed&&x.previous?.ack}),'Current agenda']),...dcHistory.map(t=>[...vals(t),'All decision history'])]))
}


function dcCacheKey(){return 'epiwatch-review-18-2-'+(variedReporting?'varied':'reference')}
function dcSnapshot(){
if(!demo)return null
return {profile:variedReporting,sourceNumber,when:new Date().toISOString(),dcHistory,workTimes,fcRecords,issuedForecasts,revisionLog,flow:[...flowLedger]}
}
function dcRead(){
if(!demo)return null
try{const s=JSON.parse(localStorage.getItem(dcCacheKey()));if(!s||s.profile!==variedReporting||!Number.isFinite(Date.parse(s.when)))return null
return s}catch{return null}
}
function checkpointBox(){
if(!demo)return '<section class="panel"><h3>Local data</h3><p class="hint">Exports are available. Saving and restoring demo work is disabled for imported data. Reloading clears this session.</p></section>'
const saved=dcRead()
return `<section class="panel dc-save"><h3>Save demo reviews</h3><p class="hint">Keep a copy on this browser for the ${variedReporting?'varied':'reference'} simulation. Includes decisions, review times, quality follow-up, source corrections and forecast snapshots. Excludes planning entries, bulletin review marks and all CSV data.</p>
${saved?'<small>Saved '+esc(new Date(saved.when).toLocaleString('en-GB'))+' · '+n(saved.dcHistory?.length)+' decision entries</small>':''}
<div class="row ew-flex"><button data-dc="save" class="btn">${saved?'Update copy':'Save on device'}</button>${saved?'<button class="link" data-dc="restore">Restore</button><button class="link" data-dc="forget">Remove copy</button>':''}</div><p class="hint">Accessible to others using this browser profile. Keep all demo entries fictional.</p></section>`
}
// Validate the complete copy before setup() clears any current-session state.
function dcValidateCopy(s){
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)
const text=v=>typeof v==='string',optionalText=v=>v==null||text(v)
const count=v=>Number.isSafeInteger(v)&&v>=0
const number=v=>Number.isFinite(v),optionalNumber=v=>v==null||number(v)
const nonnegative=v=>v==null||number(v)&&v>=0
const boolean=v=>typeof v==='boolean',optionalBoolean=v=>v==null||boolean(v)
const stamp=v=>text(v)&&/^\d{4}-\d\d-\d\dT/.test(v)&&Number.isFinite(Date.parse(v))
const date=v=>text(v)&&/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v
const optionalDate=v=>v==null||date(v)
const instant=v=>v==null||number(v)&&Number.isFinite(+new Date(v))
const version=v=>text(v)&&/^S[1-9]\d*-R[1-9]\d*$/.test(v)
const isoWeek=v=>text(v)&&/^(19|20)\d\d-W(0[1-9]|[1-4]\d|5[0-3])$/.test(v)
const week=v=>raw.weeks.includes(v)
const scope=v=>Array.isArray(v)&&v.length<=3&&v.every(text)&&(!v.length||unitList.some(p=>v.every((name,i)=>p[fields[i]]===name)))
const strings=v=>Array.isArray(v)&&v.every(text)
const lead=v=>[1,2,3,4].includes(v)
const condition=v=>v===ALL||available.includes(v)
const require=(ok,message)=>{if(!ok)throw Error(message)}
require(object(s)&&demo&&s.profile===variedReporting&&count(s.sourceNumber)&&s.sourceNumber>0&&stamp(s.when),'No compatible copy.')
for(const k of ['dcHistory','workTimes','fcRecords','issuedForecasts','flow','revisionLog'])require(Array.isArray(s[k]),'Invalid copy.')
for(const r of s.dcHistory){
require(object(r)&&scope(r.area)&&week(r.week)&&condition(r.scope)&&condition(r.c)&&lead(r.lead)&&version(r.version)&&stamp(r.at)&&date(r.due)&&dcStates.includes(r.state)&&dcRoles.includes(r.owner)&&dcReasons.includes(r.reason)&&boolean(r.ack)&&['name','title','description','task'].every(k=>text(r[k])),'Invalid review.')
}
for(const r of s.workTimes){
require(object(r)&&scope(r.area)&&week(r.week)&&text(r.scope)&&text(r.condition)&&version(r.version)&&stamp(r.at)&&['Existing workflow','EpiWatch'].includes(r.method)&&boolean(r.complete)&&boolean(r.material)&&Array.isArray(r.minutes)&&r.minutes.length===workMeasures.length&&r.minutes.every(v=>count(v)&&v<=10080)&&r.total===r.minutes.reduce((a,b)=>a+b,0),'Invalid review time.')
}
for(const r of s.fcRecords){
require(object(r)&&(r.choice===undefined&&r.motive===undefined||fcValidChoice(r))&&text(r.key)&&version(r.source)&&stamp(r.at)&&Array.isArray(r.scope)&&r.scope.length===3&&scope(r.scope.filter(v=>v!=null))&&r.scope.every((v,i)=>v!=null||r.scope.slice(i).every(x=>x==null))&&text(r.indicator)&&week(r.origin)&&isoWeek(r.target)&&lead(r.h)&&evChoices.includes(r.rule)&&fcDecisions.includes(r.decision)&&fcOwners.includes(r.owner)&&fcProgress.includes(r.outcome)&&boolean(r.confirmed)&&date(r.due)&&count(r.valid)&&count(r.expected)&&r.valid<=r.expected,'Invalid forecast review.')
require(['dataset','signal','band','driver','reason'].every(k=>text(r[k]))&&optionalText(r.withheld)&&['baseline','line','estimate','low','high'].every(k=>nonnegative(r[k]))&&optionalNumber(r.contribution),'Invalid forecast review.')
}
for(const r of s.issuedForecasts){
require(object(r)&&text(r.scope)&&scope(r.area)&&text(r.indicator)&&version(r.version)&&week(r.origin)&&stamp(r.saved)&&text(r.method)&&evChoices.includes(r.rule)&&nonnegative(r.baseline)&&Array.isArray(r.inputs)&&r.inputs.length>0&&Array.isArray(r.estimates)&&r.estimates.length===4,'Invalid forecast snapshot.')
for(const x of r.inputs)require(object(x)&&week(x.week)&&(x.cases===null||count(x.cases))&&count(x.expected)&&count(x.valid)&&x.valid<=x.expected&&['completeness','timeliness'].every(k=>x[k]===null||number(x[k])&&x[k]>=0&&x[k]<=100),'Invalid forecast history.')
for(const [i,x] of r.estimates.entries()){
require(object(x)&&x.h===i+1&&isoWeek(x.week)&&['prediction','low','high'].every(k=>nonnegative(x[k]))&&optionalText(x.reason),'Invalid forecast estimate.')
if(x.review!=null)require(object(x.review)&&fcValidChoice(x.review)&&['prediction','low','high'].every(k=>nonnegative(x.review[k])),'Invalid forecast method.')
// Older snapshots legitimately have no adaptive estimate.
if(x.adaptive!=null){const a=x.adaptive
require(object(a)&&a.algorithm==='adaptive-v1'&&['prediction','low','high','last'].every(k=>nonnegative(a[k]))&&(a.weight==null||number(a.weight)&&a.weight>=0&&a.weight<=1)&&(a.n==null||count(a.n))&&count(a.tests)&&optionalText(a.method)&&optionalText(a.reason),'Invalid adaptive estimate.')
}
}
}
for(const e of s.revisionLog)require(object(e)&&scope(e.area)&&e.area.length===3&&week(e.week)&&available.includes(e.condition)&&strings(e.before)&&e.before.length>0&&strings(e.after)&&e.after.length===1&&version(e.previous)&&version(e.version)&&stamp(e.at)&&text(e.reason)&&text(e.source),'Invalid correction.')
const ids=new Set()
for(const pair of s.flow){
require(Array.isArray(pair)&&pair.length===2&&count(pair[0])&&!ids.has(pair[0])&&object(pair[1]),'Invalid task.')
ids.add(pair[0]);const t=pair[1]
require(week(t.week)&&scope(fields.map(k=>t[k]))&&available.includes(t.condition)&&version(t.version)&&text(t.signature)&&strings(t.log)&&strings(t.originalFlags)&&stamp(t.opened)&&stamp(t.updated)&&['High','Medium','Routine'].includes(t.priority),'Invalid task.')
require((t.owner==null||flowRoles.includes(t.owner))&&optionalDate(t.due)&&optionalDate(t.firstDue)&&(t.outcome==null||t.outcome===''||flowResolutions.includes(t.outcome))&&(t.evidence==null||version(t.evidence))&&instant(t.feedback)&&instant(t.closed)&&optionalBoolean(t.verified)&&optionalBoolean(t.stale),'Invalid follow-up.')
}
}
function dcRestore(s){
dcValidateCopy(s)
const restored=simulator(unitList,catalogue,Engine,variedReporting)
for(const e of s.revisionLog){
const r=restored.rowsFor(e.week,[e.condition],p=>fields.every((k,i)=>p[k]===e.area[i]))[0]
if(!r||!e.after?.length||Engine.csv([r]).trim().split('\r\n').slice(1).join('\n')!==e.before.join('\n'))throw Error('Demo data has changed.')
const row=Engine.parse('week,region,zone,woreda,condition,cases,deaths,status\n'+e.after[0]).rows[0]
if(row.week!==e.week||row.condition!==e.condition||unitKey(row)!==unitKey(r)||row.flags.includes('Inconsistent')||row.cases>65534)throw Error('Invalid correction.')
restored.revise(r.id,row)
}
for(const [id,t] of s.flow){
const r=restored.rowsFor(t.week,[t.condition],p=>fields.every(k=>p[k]===t[k]))[0]
if(!r||r.id!==id)throw Error('Invalid task reference.')
}
const keep={area,condition,week,horizon}
setup(restored,true,variedReporting)
sourceNumber=s.sourceNumber;revisionLog=s.revisionLog;flowSync()
for(const [id,t] of s.flow){flowLedger.set(id,t);if(!t.stale)reviewed.add(id)}
flowSync();dcHistory=s.dcHistory;workTimes=s.workTimes;fcRecords=s.fcRecords;fcSource=raw
for(const a of s.issuedForecasts)issuedForecasts.push(a)
area=keep.area;condition=keep.condition;week=keep.week;horizon=keep.horizon
lastMatchKey=''
}
function dcClick(type,i){
if(type==='drafts')return dcEvidence({target:'draft',c:condition})
if(type==='minutes')return timeForm()
if(type==='times')return exportTimes()
if(type==='update')return dcUpdate(i)
if(type==='jump')return dcJump(i)
if(type==='evidence')return dcEvidence(dcItems[i])
if(!demo)return
const title={restore:'Restore saved demo?',forget:'Remove saved copy?',save:'Replace saved copy?'}
if(type==='restore'||type==='forget'||type==='save'&&dcRead()){
const msg=type==='restore'?'This will replace current session changes. Save any needed exports first. Planning entries and language review marks are not restored.':type==='forget'?'This deletes the saved copy for this simulation on this device. The current tab stays open.':'This replaces the previously saved copy for this simulation.'
return modal(title[type],`<p>${msg}</p><div class="row"><button data-dc="yes-${type}" class="btn primary">${type==='restore'?'Restore saved copy':type==='forget'?'Remove':'Replace'}</button>${btn('close','Cancel')}</div>`)
}
const action=type.replace('yes-','')
try{
if(action==='restore')dcRestore(dcRead())
else if(action==='save')localStorage.setItem(dcCacheKey(),JSON.stringify(dcSnapshot()))
else if(action==='forget')localStorage.removeItem(dcCacheKey())
else return
dialog.close();draw();toast(action==='save'?'Demo copy saved.':action==='restore'?'Demo reviews restored.':'Saved copy removed.')
}catch{modal('Demo copy unavailable','<p>Check browser storage and the selected simulation. Export your work to keep a separate copy.</p>')}
}
document.addEventListener('click',e=>{
const b=e.target.closest('[data-dc]')
if(b&&view==='decisions')dcClick(b.dataset.dc,+b.dataset.i)
})
document.addEventListener('submit',e=>{
if(e.target.id==='timeForm'&&view==='decisions'){e.preventDefault();return saveTime()}
if(e.target.id!=='dcForm'||view!=='decisions')return
e.preventDefault()
const i=+e.target.dataset.i
const error=recordDecision(prDecision(i),{state:$('#dcState').value,owner:$('#dcOwner').value,due:$('#dcDue').value,reason:$('#dcReason').value,ack:$('#dcAck').checked})
if(error){$('#dcErr').textContent=error;return}
const name=prDecision(i).name
dialog.close();draw()
if(i<0)$('[data-pr-assign="'+prItems.findIndex(t=>t.name===name)+'"]')?.focus()
else $('[data-dc="update"][data-i="'+i+'"]')?.focus()
toast('Review recorded in this tab.')
})
document.addEventListener('change',e=>{
if(e.target.id==='dcRole'){dcRole=e.target.value;$('#dcMonitor').innerHTML=dcDashboard();$('#dcRole')?.focus()}
if(e.target.id==='dcLead'){horizon=Number(e.target.value);draw();$('#dcLead')?.focus()}
})

let workTimes=[]
const workMeasures=['Preparation','Translation','Checking','Corrections and retries']
function effortPanel(){
const records=workTimes.filter(r=>r.scope===JSON.stringify([area,condition,week])&&!rvSourceChanged(r.version,r.area,condition,r.week))
const pair=['Existing workflow','EpiWatch'].map(name=>records.findLast(r=>r.method===name))
const gap=pair.every(r=>r?.complete)&&pair[0].total>0?(pair[0].total-pair[1].total)*100/pair[0].total:null
return `<section class="panel dc-save"><h3>Bulletin review time</h3><p class="hint">Rehearse the same weekly bilingual task with both workflows. Add each person’s minutes, including failed attempts. Record one combined total per step.</p>
<div class="dc-monitor">${pair.map((r,i)=>'<div><span>'+(i?'EpiWatch':'Existing workflow')+'</span><b>'+(r?n(r.total)+' min'+(r.complete?'':' · incomplete'):'Unrecorded')+'</b></div>').join('')}</div>
<small>${gap===null?'Compare two complete attempts for the same week, area, indicator and version.':pct(Math.abs(gap))+(gap<0?' more':gap>0?' less':' difference in')+' staff time with EpiWatch. This single comparison cannot establish impact.'} Latest entries only.</small>
<div class="row ew-flex"><button class="btn" data-dc="minutes">Record time</button>${workTimes.length?'<button class="link" data-dc="times">Export log</button>':''}</div></section>`
}
function timeForm(){
modal('Record staff time',`<p>${esc(model.place)} · ${esc(model.meta.name)} · ${week} · ${getRevisionKey()}</p><p>Use staff minutes for one complete or partial attempt. Enter 0 where no work was needed. Record both English and Amharic together. Keep rehearsal data fictional.</p>
<form class="dc-form" id="timeForm"><div><b>Workflow</b>${pick('timeMethod','Workflow',['Existing workflow','EpiWatch'],'EpiWatch')}</div>
<div class="dc-minutes">${workMeasures.map((m,i)=>'<label>'+m+'<input type="number" id="timeField'+i+'" min="0" max="10080" step="1" required></label>').join('')}</div>
<label class="dc-confirm"><input id="timeDone" type="checkbox"> Both language drafts completed and checked</label>
<label class="dc-confirm"><input id="timeError" type="checkbox"> A material error was found after review</label>
<p class="hint">Earlier entries stay in the export. This record does not give approval to publish.</p><button class="btn primary">Record attempt</button></form>`)
}
function saveTime(){
const v=workMeasures.map((_,i)=>Number($('#timeField'+i).value))
if(!v.every(n=>Number.isInteger(n)&&n>=0&&n<=10080))return
workTimes.push({scope:JSON.stringify([area,condition,week]),version:getRevisionKey(),area:area.slice(),week,condition:model.meta.name,method:$('#timeMethod').value,minutes:v,total:v.reduce((a,b)=>a+b,0),at:new Date().toISOString(),complete:$('#timeDone').checked,material:$('#timeError').checked})
dialog.close();draw();$('[data-dc="minutes"]')?.focus();toast('Review time recorded.')
}
function exportTimes(){
const source=demo?variedReporting?'Varied simulation':'Reference simulation':'Local CSV'
save('review-minutes.csv',csvRows([['Dataset','Version','Week','Area','Indicator','Workflow',...workMeasures,'Staff minutes','Both drafts completed and checked','Material error after review','Recorded UTC'],...workTimes.map(r=>[source,r.version,r.week,r.area.join(' / ')||'All areas',r.condition,r.method,...r.minutes,r.total,r.complete?'Yes':'No',r.material?'Yes':'No',r.at])]))
}


let ixCache=null
const ixLabel=m=>m.condition===ALL?'unit–indicator pairs':'reporting units'
const ixCount=m=>m.condition===ALL?'cases and events':m.singleDeath?'deaths':m.meta.kind==='event'?'events':'cases'
const ixSigned=v=>!Number.isFinite(v)?'–':(v>=.5?'+':v<=-.5?'−':'')+n(Math.abs(v))
const ixKey=r=>unitKey(r)+'\u001f'+r.condition
const ixRate=(a,b)=>a>0?100*(b-a)/a:null
function investigate(m=model){
const key=JSON.stringify([m.scope,m.condition,m.cutoff,getRevisionKey()])
if(ixCache&&ixCache.data===raw&&ixCache.key===key)return ixCache.value
const names=m.condition===ALL?core.filter(c=>!isDeath(c)):[m.condition]
const scope=m.scope,belongs=r=>scope.every((p,i)=>r[fields[i]]===p)
const weeks=raw.weeks.slice(0,raw.weeks.indexOf(m.cutoff)+1).slice(-3)
const subsetAt=i=>weeks.at(i)?rowsOf(weeks.at(i),names,belongs):[]
const lookup=list=>new Map(list.map(r=>[ixKey(r),r]))
const older=lookup(subsetAt(-3)),prior=lookup(subsetAt(-2))
const blank=name=>({name,prior:0,current:0,matched:0,before:0,after:0,priorOnly:0,currentOnly:0,
joined:0,lost:0,missing:0,invalid:0,late:0,odd:0,duplicates:0,previousMissing:0,previousInvalid:0,
priorDue:0,due:0,rising:0,falling:0,repeatedGap:0,stable:0,first:0,middle:0,last:0,
joins:[0,0,0],losses:[0,0,0]})
const result=blank(m.place),areas=new Map()
function tally(x,a,b,c){
const yes=Number.isFinite(a?.cases),now=Number.isFinite(b?.cases)
if(a){
x.priorDue++
if(yes)x.prior+=a.cases
else if(a.status==='Missing')x.previousMissing++
else x.previousInvalid++
}
if(b){
x.due++
if(now)x.current+=b.cases
else if(b.status==='Missing')x.missing++
else x.invalid++
if(b.status==='Late')x.late++
if(b.flags.includes('Outlier'))x.odd++
if(b.flags.includes('Duplicate'))x.duplicates++
if(a&&!yes&&!now)x.repeatedGap++
}
if(yes&&now){
x.matched++;x.before+=a.cases;x.after+=b.cases
if(b.cases>a.cases)x.rising++
if(b.cases<a.cases)x.falling++
if(Number.isFinite(c?.cases)){
x.stable++;x.first+=c.cases;x.middle+=a.cases;x.last+=b.cases
}
}else if(now){x.currentOnly+=b.cases;x.joined++;x.joins[!a?2:a.status==='Missing'?0:1]++}
else if(yes){x.priorOnly+=a.cases;x.lost++;x.losses[!b?2:b.status==='Missing'?0:1]++}
}
function visit(a,b,k){
const r=b||a,o=older.get(k)
tally(result,a,b,o)
if(scope.length===fields.length)return
const name=r[fields[scope.length]]
if(!areas.has(name))areas.set(name,blank(name))
tally(areas.get(name),a,b,o)
}
for(const b of subsetAt(-1)){const k=ixKey(b);visit(prior.get(k),b,k);prior.delete(k)}
for(const [k,a] of prior)visit(a,null,k)
function finish(x){
x.valid=x.matched+x.joined;x.priorValid=x.matched+x.lost
x.why=weeks.length<2?'Select a later week to compare two weeks.':!x.valid?'No usable counts this week.':!x.priorValid?'No usable counts in the previous week.':''
x.ok=!x.why
if(!x.priorValid)x.prior=null
if(!x.valid)x.current=null
x.net=x.ok?x.current-x.prior:null
x.within=x.after-x.before
x.mix=x.ok?x.currentOnly-x.priorOnly:null
x.reversed=x.ok&&x.net*x.within<0
x.allPct=x.ok?ixRate(x.prior,x.current):null
x.matchedPct=x.matched?ixRate(x.before,x.after):null
x.overlap=x.matched/Math.max(1,x.due,x.priorDue)
x.persistent=!!(x.matched&&x.stable>=x.matched*.6&&(x.middle-x.first)*x.within>0&&(x.last-x.middle)*x.within>0)
return x
}
result.areas=Array.from(areas.values(),finish)
result.weeks=weeks;finish(result)


if(result.ok)for(const a of result.areas)if(!a.ok&&(a.valid||a.priorValid)){
a.net=a.mix=a.currentOnly-a.priorOnly
}
ixCache={data:raw,key,value:result}
return result
}
function ixHeading(x){
if(!x.ok)return 'Weekly comparison unavailable'
if(!x.matched)return 'No common reporters'
if(x.reversed)return 'The trend reverses among the same reporters'
if(Math.abs(x.mix)>Math.abs(x.within))return 'Reporting changes dominate the difference'
if(!x.net&&!x.within)return 'The totals are unchanged'
if(!x.within)return 'The matched total is unchanged'
return 'Matched counts '+(x.within>0?'increased':'decreased')+' by '+n(Math.abs(x.within))
}
function ixNext(x){
if(!x.ok)return x.why
if(!x.matched)return 'Verify the roster and missing reports. No within-group trend can be estimated.'
if(x.reversed||Math.abs(x.mix)>Math.abs(x.within)||x.overlap<.6)return 'Verify which reports were missing, inconsistent or outside the schedule before interpreting the trend.'
if(x.odd||x.invalid)return 'Inspect flagged values and confirm the source totals before drafting a conclusion.'
return x.within?'Compare the largest changes with earlier weeks and confirm local reporting conditions.':'Review remaining gaps and confirm the reporting schedule.'
}
function ixTop(x,k){
return x.areas.filter(a=>Math.abs(a[k])>0).sort((a,b)=>Math.abs(b[k])-Math.abs(a[k])||a.name.localeCompare(b.name))[0]
}
function ixWeather(m){
if(m.condition===ALL||m.singleDeath||(!demo&&!lk?.met?.size))
return 'Select one non-mortality indicator and use Compare indicators for a weather check. Local weather requires a matching upload.'
const w=raw.weeks.slice(0,raw.weeks.indexOf(m.cutoff)+1).slice(-13)
const fixed=lkCohort(w,m.condition,'',unitKey,0,1,false)
if(fixed.held)return 'Too few comparable reporting units or weeks to check rainfall alongside changes.'
const rain=w.map(d=>demo?+(28+18*Math.cos(+d.slice(6)/4)+9*Math.sin(+d.slice(6)*.9)).toFixed(1):lk.met.get(d)?.[0]??null)
const delta=lkSeries(rain,0,1)
const ids=w.map((_,i)=>i).filter(i=>Number.isFinite(fixed.values[0][i])&&Number.isFinite(delta[i]))
if(ids.length<8)return 'Fewer than eight paired weekly changes. Rainfall comparison withheld.'
const {r}=lkCorr(ids.map(i=>fixed.values[0][i]),ids.map(i=>delta[i]))
return Number.isFinite(r)?(demo?'Simulated':'Local')+' rainfall and reported counts · r = '+r.toFixed(2)+' across '+ids.length+' same-week changes for '+n(fixed.size)+' fixed reporting units. Exploratory association only. Trends, reporting changes and seasonality may distort it.':'Rainfall comparison withheld because one series has insufficient variation.'
}
function ixRows(z,k){
const list=z.areas.map((x,i)=>({...x,i})).sort((a,b)=>(Math.abs(b[k]??0)-Math.abs(a[k]??0))||a.name.localeCompare(b.name))
const top=Math.max(1,...list.map(a=>Math.abs(a[k]??0)))
return list.map(x=>`<div class="ix-row"><button class="link" data-ixplace="${x.i}">${esc(x.name)} ${icon('ChevronRight')}</button>
<div class="ix-bar" aria-hidden="true"><i style="${x[k]<0?'right:50%;background:#1864ab':'left:50%'};width:${Math.abs(x[k]||0)*50/top}%"></i></div>
<strong>${k==='within'&&!x.matched?'–':ixSigned(x[k])}</strong>
<small>${n(x.matched)} matched · ${n(x.joined)} current only · ${n(x.lost)} prior only</small></div>`).join('')
}
function ixExport(){
const x=investigate()
const lines=[['Source','Version','Area','Indicator','Previous week','Current week','Previous','Current','Net','Matched contributors','Matched previous','Matched current','Within','Previous only','Current only','Mix','Missing','Inconsistent','Late','Repeated gaps','Comparison']]
for(const r of [x,...x.areas])lines.push([demo?variedReporting?'Simulated varied':'Simulated':'Local',getRevisionKey(),r===x?model.place:[...area,r.name].join(' / '),model.meta.name,x.weeks.at(-2)||'',week,r.prior,r.current,r.net,r.matched,r.matched?r.before:null,r.matched?r.after:null,r.matched?r.within:null,x.ok?r.priorOnly:null,x.ok?r.currentOnly:null,r.mix,r.missing,r.invalid,r.late,r.repeatedGap,r.why||ixHeading(r)].map(v=>v??''))
save('investigation-'+week+'.csv',csvRows(lines))
}
function investigationView(){
const x=investigate(),top=ixTop(x,'mix'),label=ixLabel(model)
const number=(v,p)=>ixSigned(v)+(Number.isFinite(p)?' ('+matchRate(p)+')':'')
const part=(key,val,sub)=>`<div><small>${key}</small><strong>${val}</strong><span>${sub}</span></div>`
const why=(arr)=>n(arr[0])+' missing, '+n(arr[1])+' inconsistent, '+n(arr[2])+' outside the schedule'
const past=model.history.slice(-9,-1).filter(r=>r.expected&&r.valid>=r.expected*.8&&Number.isFinite(r.cases))
const mean=past.length>=4?past.reduce((sum,v)=>sum+v.cases,0)/past.length:null
const q=x.ok&&x.matched
return `<div class="ix-stack">
<section class="panel ix-panel"><div class="between ew-flex"><div><span class="ix-tag">Weekly investigation · ${esc(getRevisionKey())}</span><h2>${ixHeading(x)}</h2></div>${btn('analyze-causes',ewText('Root Cause Analysis','የለውጥ ምክንያት ትንተና'),'Search')+btn('ixExport','Export evidence','Download')}</div>
<p>${esc(model.meta.name)} · ${esc(model.place)} · ${x.weeks.slice(-2).join(' → ')} · ${ixCount(model)}</p>
${x.ok?`<div class="ix-stats">
${part('All usable counts',number(x.net,x.allPct),n(x.prior)+' → '+n(x.current))}
${part('Same reporters',q?number(x.within,x.matchedPct):'–',q?n(x.before)+' → '+n(x.after):'No overlap')}
${part('Reporting mix',ixSigned(x.mix),n(x.currentOnly)+' current only − '+n(x.priorOnly)+' prior only')}
</div>`:''}
<div class="ix-advice${x.reversed||!q?' caution':''}">${icon(x.reversed||!q?'TriangleAlert':'Search')}<div><b>Next check</b> ${ixNext(x)} ${top?'The largest absolute reporting-mix contribution came from '+esc(top.name)+' ('+ixSigned(top.mix)+').':''}</div></div>
${x.ok?`<p>${n(x.matched)} ${label} had usable counts in both weeks. ${q?n(x.rising)+' rose, '+n(x.falling)+' fell and '+n(x.matched-x.rising-x.falling)+' were unchanged.':''} ${x.matched&&x.overlap<.8?'The matched group covers less than 80% of the larger schedule.':''}</p>
<details><summary>Trace the reporting difference</summary><p>${n(x.joined)} ${label} contributed only this week. In the previous week, they were ${why(x.joins)}. ${n(x.lost)} contributed only in the previous week. This week, they were ${why(x.losses)}.</p><p>Matched change plus the difference between the two unmatched totals equals the overall change. Percentages use different denominators and cannot be added. A reported zero is usable. Missing values stay unknown. A percentage from zero is undefined.</p></details>`:''}
<p class="hint">These counts cannot establish a cause or a change in incidence. ${model.condition===ALL?'Standalone mortality indicators are excluded from this analysis.':''}</p></section>
<div class="ix-pair">
<section class="panel ix-panel"><div class="between ew-flex"><h2>Where did the change occur?</h2></div>
${x.areas.length?`${pick('ixBy','Rank areas by absolute contribution',[['mix','Reporting mix'],['within','Same reporters'],['net','Overall change']],top?'mix':'within')}
<small>Largest absolute contribution first. Select an area to investigate it. One-sided contributions count toward the parent total. A local trend needs both weeks. A dash indicates insufficient data.</small>
<div class="ix-list" id="ixRows">${ixRows(x,top?'mix':'within')}</div>`:'<p>There is no lower geographic level in this selection.</p>'}
${area.length?btn('ixParent','Up one level','ArrowLeft','link'):''}</section>
<section class="panel ix-panel"><h2>Evidence checks</h2>
<h3>Report quality</h3><p>${n(x.valid)} of ${n(x.due)} scheduled counts usable · ${n(x.missing)} missing · ${n(x.invalid)} inconsistent · ${n(x.late)} late · ${n(x.odd)} unusual · ${n(x.duplicates)} duplicate. Flags may overlap. ${n(x.repeatedGap)} lacked usable counts in both weeks.</p>
${btn('quality','Review flagged reports','ListChecks','link')}
<h3>Recent history</h3><p>${mean!=null?'Earlier mean of '+n(mean)+' across '+past.length+' of the previous eight weeks with at least 80% usable reports.':'Fewer than four of the previous eight weeks had at least 80% usable reports.'} ${x.stable?'Same '+n(x.stable)+' contributors over three weeks · '+[x.first,x.middle,x.last].map(n).join(' → ')+'.':''}</p>
<h3>Environmental context</h3><p>${ixWeather(model)}</p>
<div class="row ew-flex">${btn('analyze-linkages','Compare indicators','Layers','link')}${btn('decisions','Review priorities','ClipboardCheck','link')}</div></section></div></div>`
}
document.addEventListener('change',e=>{if(e.target.id==='ixBy')$('#ixRows').innerHTML=ixRows(investigate(),e.target.value)})
document.addEventListener('click',e=>{
const el=e.target.closest('[data-ixplace]')
if(!el)return
const info=investigate().areas[+el.dataset.ixplace]
if(info&&area.length<3){area=[...area,info.name];intel='investigate';go('intelligence')}
})

let prItems=[],prFilter='all'
const prKinds=['Epidemiological','Data quality','Operational']
function prOpen(m){
const within=t=>t.week<=m.cutoff&&m.scope.every((p,i)=>p===t.area[i])&&(m.condition===ALL?core.includes(t.condition):m.condition===t.condition)
return qualityBacklog().filter(within)
}
function prBuild(m=model){
const z=investigate(m),selected=z.areas.length?z.areas:[z],items=[],open=prOpen(m)
const fc=new Map(readinessSummary(m,horizon).rows.map(r=>[r.name,r]))
const absolute=selected.reduce((s,r)=>s+Math.abs(r.within),0)
const nonzero=v=>Math.max(0,Math.min(1,v))
for(const a of selected){
if(!a.due&&!a.priorDue)continue
const path=z.areas.length?[...area,a.name]:[...area]
const f=fc.get(a.name),diff=f?.ok&&a.valid?Math.abs(f.prediction-a.current):null
const tasks=open.filter(t=>path.every((p,i)=>p===t.area[i]))
const total=a.due||1,miss=a.missing+a.invalid,old=a.previousInvalid+a.previousMissing
function add(kind,id,owner,target,description,task,factors){
const name=JSON.stringify(['rank',path,condition,week,kind,...(kind===2?[horizon]:[])])
const previous=dcHistory.findLast(d=>d.name===name)
const changed=!!previous&&(rvDecisionChanged(previous)||previous.description!==description)
const status=previous&&!changed&&previous.state==='Reviewed'?'Reviewed':changed?'Recheck revision':previous?.state||'Unassigned'
const points=factors.map(([label,pts])=>[label,Math.round(pts)])
const score=points.reduce((s,t)=>s+t[1],0)
const title=a.name+' · '+prKinds[kind]+' review'
items.push({id,kind,title,name,path,description,task,owner,target,c:condition,score,points,previous,changed,status,place:a.name})
}
if(condition!==ALL&&a.matched&&a.overlap>=.6&&a.within){
const share=Math.abs(a.within)/absolute
const size=nonzero(Math.abs(a.within)/Math.max(10,a.before*.3))
add(0,'change',1,'investigate',n(a.matched)+' matched · '+n(a.before)+' → '+n(a.after)+' ('+ixSigned(a.within)+'). '+pct(100*share)+' of absolute matched changes. '+(a.reversed?'Overall direction reverses. ':'')+(a.persistent?'Same direction over three weeks in the stable group.':''),
a.reversed?'Check reporting changes before interpreting the matched trend.':'Verify the change with local reviewers and check reporting gaps.',
[['Magnitude',30*size],['Concentration',25*share],['Persistence',a.persistent?20:0],['Overlap',15*a.overlap],['Unusual counts',a.odd?10:0]])
}
if(miss||a.duplicates||a.late||a.odd||a.reversed||z.weeks.length>1&&(a.joined||a.lost)||tasks.length||a.previousMissing||a.previousInvalid){
const mix=condition===ALL||a.mix==null?'':(' Reporting mix '+ixSigned(a.mix)+'.')
add(1,'checks',2,'quality',n(a.missing)+' missing · '+n(a.invalid)+' inconsistent · '+n(a.late)+' late · '+n(a.duplicates)+' duplicate · '+n(a.odd)+' unusual. '+n(a.repeatedGap)+' gaps in both weeks. '+n(tasks.length)+' open tasks.'+mix+(condition!==ALL&&a.reversed?' Opposite trends.':''),
miss?'Check missing and inconsistent reports against the roster.':old?'Check gaps in the previous week and confirm any changes in who reported.':'Check flags and the reporting schedule.',
[['Missing or inconsistent',30*nonzero(miss/total*4)],['Persistent gaps',15*nonzero(a.repeatedGap/total*6)],['Flags',15*nonzero((a.late+a.odd+a.duplicates)/total*5)],['Mix',z.weeks.length<2?0:condition!==ALL&&a.reversed?20:20*nonzero((a.joined+a.lost)/Math.max(1,a.due,a.priorDue)*2)],['Open tasks',20*nonzero(tasks.length/3)]])
}
if(condition!==ALL&&a.due&&f&&(!f.ok||!f.beatsNaive||diff>=Math.max(1,.1*a.current))){
add(2,'reliability',3,'forecast',horizon+'-week lead · '+(f.ok?'Ridge '+n(f.prediction)+' vs last count '+n(a.current)+'. Mean absolute errors '+n(f.mae)+' vs '+n(f.naiveMae)+'.':'Forecast withheld. '+f.reason),
f.ok?'Check which model supports a planning assumption and compare demand scenarios.':'Review eligibility and data history before using forecasts.',
[['Forecast withheld',f.ok?0:40],['Model gap',diff==null?0:40*nonzero(diff/Math.max(10,.3*a.current))],['Baseline at least as accurate',f.ok&&!f.beatsNaive?25:0],['Reporting gaps',20*nonzero(miss/total*4)],['Open tasks',15*nonzero(tasks.length/3)]])
}
}
return items.sort((a,b)=>Number(a.status==='Reviewed')-Number(b.status==='Reviewed')||b.score-a.score||a.place.localeCompare(b.place)||a.kind-b.kind)
}
function prRows(){
const list=prItems.map((x,i)=>({...x,i})).filter(x=>prFilter==='all'||String(x.kind)===prFilter)
return `<small role="status">${n(list.length)} review suggestions · reviewed items appear last</small><div class="pr-scroll">${list.map((r,j)=>`<article class="pr-row"><div class="pr-id">${j+1}</div>
<div><div class="pr-meta"><b class="pr-kind k${r.kind}">${prKinds[r.kind]}</b><small>${esc(r.status)}</small></div><h3>${esc(r.place)}</h3>
<p>${esc(r.description)}</p><p class="hint">${esc(r.task)}</p><details><summary>${r.score} points · Why this rank?</summary><p>${r.points.map(([k,v])=>esc(k)+' +'+v).join(' · ')}</p></details></div>
<div class="pr-actions"><button class="btn" data-pr-open="${r.i}">${['Investigate','Check reports','See forecast'][r.kind]} ${icon('ArrowRight')}</button>
<button class="link" data-pr-assign="${r.i}">${r.previous?'Update':'Assign'} review</button></div></article>`).join('')||'<p class="hint">No eligible findings for this filter. Check report availability before drawing conclusions.</p>'}</div>`
}
function prPanel(){
prItems=prBuild()
return `<section class="panel ix-panel pr-panel"><div class="between ew-flex"><div><span class="ix-tag">Experimental · for review</span><h2>Investigation priorities</h2></div>
<div class="row ew-flex">${pick('prKind','Filter by review type',[['all','All review types'],...prKinds.map((v,i)=>[i,v])],prFilter,'ListFilter')}${btn('prExport','Export ranks','Download','link')}</div></div>
<p>Use these points to organise follow-up. They do not measure disease risk or replace immediate notification. Select a finding to see the underlying evidence.</p>
<details><summary>How are points assigned?</summary><p>Each factor is rounded separately. Higher scores come first, then area name and review type. These illustrative weights require local evaluation.</p>
<p><b>Epidemiological.</b> Requires a matched change and at least 60% overlap with the larger roster. Magnitude reaches 30 points at a 30% change or 10 counts, whichever is larger. Share of absolute changes adds up to 25, overlap up to 15 and unusual counts 10. Consistent direction over three weeks adds 20 if at least 60% of matches reported in all three.</p>
<p><b>Data quality.</b> Missing or inconsistent reports reach 30 points at 25%, recurring gaps reach 15 at one sixth and late, unusual or duplicate flags reach 15 at 20%. Flags can overlap. A reversal or 50% turnover earns 20. Up to three open quality tasks contribute 20.</p>
<p><b>Operational.</b> Withheld forecasts earn 40. Otherwise the difference from the last count reaches 40 at 30% or 10 counts, whichever is larger. A competitive baseline adds 25. Reporting gaps earn up to 20 at 25% and three open tasks earn 15. Each factor scales linearly to its limit.</p>
<p>Open quality tasks use this selection through the chosen week. For combined counts, standalone mortality is excluded from the trend. A rank is a prompt for expert review.</p></details>
<div id="prResults">${prRows()}</div></section>`
}
function prExport(){
save('priorities-'+week+'.csv',csvRows([['Dataset','Version','Week','Scope','Area','Indicator','Lead','Rank','Type','Points','Factors','Evidence','Next check','Status'],...prItems.map((r,i)=>[demo?(variedReporting?'Simulated varied':'Simulated'):'Local',getRevisionKey(),week,area.join(' / ')||'All',r.place,model.meta.name,horizon,i+1,prKinds[r.kind],r.score,r.points.map(([k,v])=>k+' '+v).join(' | '),r.description,r.task,r.status])]))
}
function prDecision(i){return i<0?prItems[-i-1]:dcItems[i]}
document.addEventListener('change',e=>{
if(e.target.id==='prKind'){prFilter=e.target.value;$('#prResults').innerHTML=prRows()}
})
document.addEventListener('click',e=>{
const a=e.target.closest('[data-pr-open],[data-pr-assign]')
if(!a||view!=='decisions')return
if(a.dataset.prAssign!=null)return dcUpdate(-1-Number(a.dataset.prAssign))
const x=prItems[Number(a.dataset.prOpen)]
if(!x)return
area=x.path.slice()
if(x.target==='investigate'){intel='investigate';return go('intelligence')}
go(x.target)
})

let briefAm=false
function briefContent(m=model,am=briefAm){
const t=(en,et)=>am?et:en
const z=investigate(m),g=ixTop(z,'within'),mix=ixTop(z,'mix')
const count=t(ixCount(m),m.singleDeath?'ሞቶች':m.meta.kind==='event'?'ክስተቶች':m.condition===ALL?'የሕመም ጉዳዮችና ክስተቶች':'የሕመም ጉዳዮች')
const place=a=>am?ref([...area,a.name])?.am||a.name:a.name
const pair=(a,b)=>n(a)+' → '+n(b)+(a>0?' ('+matchRate(ixRate(a,b))+')':'')
const broad=z.ok?pair(z.prior,z.current):n(z.current)
const trend=z.ok&&z.matched?pair(z.before,z.after):''
const lead=z.ok?t('Reported '+count+' '+broad+'. '+(trend?'Same reporters '+trend+'.':'There are no common reporters.'),
'የተመዘገቡ '+count+' '+broad+'። '+(trend?'በተመሳሳይ ሪፖርት አቅራቢዎች '+trend+'።':'በሁለቱም ሳምንታት ሪፖርት ያቀረቡ የሉም።')):
t((z.valid?n(z.current)+' reported '+count+'. ':'No usable counts this week. ')+'A comparison needs usable counts in both weeks.',(z.valid?n(z.current)+' '+count+'። ':'በዚህ ሳምንት ለትንተና የሚውል መረጃ የለም። ')+'ለንጽጽር ከሁለቱም ሳምንታት መረጃ ያስፈልጋል።')
const check=!z.ok||!z.matched||z.overlap<.6||z.reversed||Math.abs(z.mix)>Math.abs(z.within)
const next=check?t('Verify reporting gaps and the schedule before interpreting the change.','ለውጡን ከመተንተን በፊት ያልደረሱ ሪፖርቶችንና የሪፖርት መርሐ ግብሩን ያረጋግጡ።'):t('Check local source reports before clearing the bulletin.','ማጠቃለያውን ከማጽደቅ በፊት የአካባቢውን ዋና ሪፖርቶች ያረጋግጡ።')
const entries=[]
const add=(a,b,c)=>entries.push({label:a,text:b,action:c})
const missing=m.now.expected-m.now.received,invalid=m.now.received-m.now.valid
const l=[...new Map(dcHistory.map(d=>[d.name,d])).values()].filter(d=>d.week<m.cutoff&&m.scope.every((a,i)=>d.area[i]===a)&&(condition===ALL?core.includes(d.c)||d.c===ALL:d.c===condition)&&(d.state!=='Reviewed'||rvDecisionChanged(d)))
const backlog=prOpen(m).filter(a=>a.week<m.cutoff)
const r=m.forecast?.results[0]
if(z.ok){
add(t('Reporting mix','የሪፖርት አቅራቢዎች ለውጥ'),t(n(z.matched)+' matched '+ixLabel(m)+'. Unmatched counts contributed '+ixSigned(z.mix)+' to the difference.'+(mix?' Largest contribution by magnitude · '+place(mix)+' ('+ixSigned(mix.mix)+').':''),
n(z.matched)+' ተመሳሳይ '+(m.condition===ALL?'የአካባቢና የአመልካች ጥምረቶች':'አካባቢዎች')+'። በአንዱ ሳምንት ብቻ የቀረቡ ሪፖርቶች ለልዩነቱ ያበረከቱት '+ixSigned(z.mix)+' ነው።'+(mix?' ከፍተኛው ድርሻ የ'+place(mix)+' ነው ('+ixSigned(mix.mix)+')።':'')),'analyze-investigate')
if(g)add(t('Local change','የአካባቢ ለውጥ'),t(place(g)+' had the largest absolute change among matched reporters ('+ixSigned(g.within)+').', 'በተመሳሳይ ሪፖርት አቅራቢዎች ትልቁ ለውጥ በ'+place(g)+' ታይቷል ('+ixSigned(g.within)+')።'),'analyze-investigate')
}
add(t('Report quality','የሪፖርት ጥራት'),t(n(missing)+' missing and '+n(invalid)+' inconsistent out of '+n(m.now.expected)+' scheduled reports. '+n(m.now.received-m.now.ontime)+' arrived late.',
'ከ'+n(m.now.expected)+' የሚጠበቁ ሪፖርቶች '+n(missing)+' አልደረሱም፣ '+n(invalid)+' ወጥነት የላቸውም። '+n(m.now.received-m.now.ontime)+' ዘግይተው ደርሰዋል።'),'quality')
add(t('One week ahead','የሚቀጥለው ሳምንት'),r?.ok?t('Ridge projects '+n(r.prediction)+' reported '+count+' for '+r.week+' (historical error range '+n(r.low)+'–'+n(r.high)+'). '+(r.beatsNaive?'Ridge had lower error.':'The last count matched or beat ridge.'),'ለ'+r.week+' የሪጅ ሞዴል ትንበያ '+n(r.prediction)+' '+count+' ነው። ባለፉት ስህተቶች መሠረት ከ'+n(r.low)+' እስከ '+n(r.high)+'። '+(r.beatsNaive?'የሪጅ ሞዴሉ ስህተት ያነሰ ነበር።':'የመጨረሻውን ቁጥር መጠቀም እኩል ወይም የተሻለ ውጤት አሳይቷል።')):t('Estimate withheld. Check history and eligibility.','ትንበያ አልቀረበም። ያለፉትን መረጃዎችና መስፈርቶቹን ይፈትሹ።'),'briefForecast')
add(t('Earlier follow-up','ያለፉት ሳምንታት ክትትል'),t(n(l.length)+' open or revised decisions and '+n(backlog.length)+' open quality tasks from earlier weeks in this selection. Tracked work only.', 'በተመረጠው ወሰን ካለፉት ሳምንታት '+n(l.length)+' ያልተጠናቀቁ ወይም የተሻሻሉ ውሳኔዎችና '+n(backlog.length)+' ያልተጠናቀቁ የጥራት ሥራዎች አሉ። የተመዘገቡት ብቻ ናቸው።'),'decisions')
const title=t('Weekly intelligence brief','ሳምንታዊ የክትትል ማጠቃለያ')
const scope=[demo?variedReporting?t('Varied simulation','የተለያዩ ምናባዊ ሪፖርቶች'):t('Simulated','ምናባዊ መረጃ'):t('Local CSV','የአካባቢ CSV'),locationName(am),am?m.meta.am:m.meta.name,m.period,getRevisionKey()].join(' · ')
const caution=t('Draft for expert review. Counts cannot establish incidence. No notifications are sent.','ለባለሙያ ግምገማ የቀረበ ረቂቅ። ቁጥሮቹ የአዳዲስ ታማሚዎችን መጠን አያረጋግጡም። ማሳወቂያ አይላክም።')
const warn=z.reversed?t('Trends disagree. ','የለውጡ አቅጣጫ ይለያያል። '):''
return {lead,warn,next,entries,title,scope,caution,t}
}
function briefView(open=false){
const {lead,warn,next,entries,title,scope,caution,t}=briefContent()
return `<section id="brief" class="panel b20${warn?' caution':''}" lang="${briefAm?'am':'en'}">
<div class="between ew-flex"><h2>${icon('NotebookTabs')} ${title}</h2><div class="b20-language" role="group" aria-label="Brief language">
<button data-act="briefEN" lang="en" aria-pressed="${!briefAm}">English</button><button data-act="briefAM" lang="am" aria-pressed="${briefAm}">አማርኛ</button></div></div>
<p><strong>${warn}</strong>${esc(lead)} ${next}</p>
<details${open?' open':''}><summary>${t('View evidence and follow-up','ማስረጃና ክትትል')}</summary><small>${esc(scope)}</small>
<div class="b20-grid">${entries.map(a=>`<div><button class="link" data-act="${a.action}">${a.label} ${icon('ArrowRight')}</button><p>${esc(a.text)}</p></div>`).join('')}</div>
<small>${caution}</small><div class="row ew-flex">${btn('briefSave',t('Save bilingual brief','ባለሁለት ቋንቋ ማጠቃለያ አስቀምጥ'),'Download','link')}${btn('briefDraft',t('Review both bulletins','ሁለቱንም ረቂቆች ይመልከቱ'),'Files','link')}</div></details>
<div class="b20-actions">${btn('analyze-investigate',t('Investigate','ይመርምሩ'),'Search','link')}${btn('decisions',t('Weekly Decision Centre','ሳምንታዊ የውሳኔ ማዕከል'),'ArrowRight','link')}</div></section>`
}
function briefSave(){
const draft=[false,true].map(am=>{
const b=briefContent(model,am)
return [b.title,b.scope,b.caution,b.warn+b.lead,b.next,...b.entries.map(e=>e.label+'\n'+e.text)].join('\n\n')
})
save('weekly-brief-'+week+'.txt','\ufeff'+draft.join('\n\n\n'),'text/plain;charset=utf-8')
}
function briefToggle(am){
briefAm=am
$('#brief').outerHTML=briefView($('#brief details').open)
$('#brief button[aria-pressed="true"]').focus({preventScroll:true})
}



function adaptiveAdvice(history,h){
const result={ok:false,reason:'',h,week:'',n:0,weight:null,prediction:null,last:null,ridge:null,
pairs:[],tests:[],mae:null,lastMae:null,ridgeMae:null,radius:null,low:null,high:null}
const stop=reason=>({...result,reason})
if(!Number.isInteger(h)||h<1||h>4)return stop('Choose a lead of one to four weeks.')
if(!Array.isArray(history)||!history.length||history.some(r=>!r||typeof r.week!=='string'))
return stop('Use a weekly series with consecutive ISO weeks.')
const end=history.length-1,current=forecastSeries(history),now=current.results[h-1]
result.week=now.week
if(!now.ok)return stop(now.reason)
result.ridge=now.prediction
result.last=current.latest



const first=Math.max(0,end-22-2*h),folds=new Map([[end,current]])
for(let i=first;i<end;i++)folds.set(i,forecastSeries(history.slice(0,i+1)))
const observed=new Map()
for(let t=first+h;t<=end;t++){
const f=folds.get(t-h),r=f.results[h-1],actual=folds.get(t).latest
if(!r.ok||actual==null)continue
observed.set(t,{week:r.week,origin:history[t-h].week,actual,ridge:r.prediction,last:f.latest})
}
const blend=(p,w)=>w*p.ridge+(1-w)*p.last
function fit(i){
const pairs=[]
for(let t=i-11;t<=i;t++)if(observed.has(t))pairs.push(observed.get(t))
if(pairs.length<6)return {pairs,weight:null}

let weight=0,best=Infinity
for(const w of [0,.25,.5,.75,1]){
const loss=pairs.reduce((s,p)=>s+Math.abs(blend(p,w)-p.actual),0)
if(loss<best){best=loss;weight=w}
}
return {pairs,weight}
}
const {pairs,weight}=fit(end)
Object.assign(result,{pairs,n:pairs.length,weight})
if(weight==null)return stop('At least six usable outcomes with both forecasts issued in replay are needed in the latest 12 target weeks.')
result.ok=true
result.prediction=blend(result,weight)


const tests=result.tests
for(let t=end-11;t<=end;t++){
const p=observed.get(t)
if(!p)continue
const prior=fit(t-h)
if(prior.weight==null)continue
tests.push({...p,weight:prior.weight,prediction:blend(p,prior.weight),n:prior.pairs.length})
}
if(tests.length>=6){
const mae=k=>tests.reduce((s,p)=>s+Math.abs(p[k]-p.actual),0)/tests.length
const radius=errorRadius(tests.map(p=>Math.abs(p.prediction-p.actual)))
Object.assign(result,{mae:mae('prediction'),lastMae:mae('last'),ridgeMae:mae('ridge'),
radius,low:Math.max(0,result.prediction-radius),high:result.prediction+radius})
}
return result
}


const adviceCache=new WeakMap()
function getAdvice(m,h){
let store=adviceCache.get(m.history)
if(!store){store=new Map();adviceCache.set(m.history,store)}
if(!store.has(h))store.set(h,adaptiveAdvice(m.history,h))
return store.get(h)
}
function bestAdvice(a){
if(!a.ok||a.tests.length<6||!Number.isFinite(a.mae))return null
const choices=[
['last','Last count',a.last,a.lastMae],
['ridge','Ridge regression',a.ridge,a.ridgeMae],
['blend','Adaptive blend',a.prediction,a.mae]
]
return choices.sort((a,b)=>a[3]-b[3])[0]
}
// In simulated checks at one to three weeks, switching to the lowest replay error made
// later forecasts worse than keeping ridge overall, though malaria was an exception. Only a clear, consistent gap is worth a review.
function adviceReview(a){
if(!bestAdvice(a))return null
const gap=(t,k)=>Math.abs(t[k]-t.actual)
const rivals=[['last','last',a.last,a.lastMae],['blend','prediction',a.prediction,a.mae]].map(([key,field,estimate,mae])=>({
key,estimate,mae,closer:a.tests.filter(t=>gap(t,field)<gap(t,'ridge')).length,
lower:a.ridgeMae>0?100*(1-mae/a.ridgeMae):0
})).sort((x,y)=>x.mae-y.mae)
const review=rivals.find(r=>a.ridgeMae>0&&r.mae*10<=a.ridgeMae*9+1e-9&&r.closer*3>=a.tests.length*2)||null
return {review,rival:review||rivals[0]}
}
function freezeAdvice(m,h){
const a=getAdvice(m,h)
return Object.freeze({algorithm:'adaptive-v1',weight:a.weight,prediction:a.prediction,low:a.low,high:a.high,last:a.last,n:a.n,tests:a.tests.length,method:bestAdvice(a)?.[1]||null,reason:a.reason})
}
function advicePanel(m=model,h=horizon){
const a=getAdvice(m,h),k=a.tests.length,verdict=adviceReview(a),t=ewText
const evidence='In each area, indicator and lead, test ridge weights of 0%, 25%, 50%, 75% and 100% against the last count. Minimise mean absolute error (MAE) over the latest 12 target weeks with at least six usable outcomes. Ties favour a smaller ridge weight. Refit at each historical issue date using only outcomes known by that week. These replays use the current source revision, so late corrections can differ from information available at the time.'
const head=`<div class="between ew-flex"><div><span class="ix-tag">Adaptive forecasting · ${h} week${h===1?'':'s'} ahead · ${esc(a.week)}</span><h2>Method comparison</h2></div>${a.ok?btn('adviceCSV','Export replay','Download','link'):''}</div>`
if(!a.ok)return `<section class="panel ix-panel af-panel" id="advice" tabindex="-1">${head}<p>Adaptive estimate withheld. ${esc(a.reason)}</p><details><summary>How eligibility works</summary><p>${evidence}</p></details></section>`
const {review,rival}=verdict||{},name=rival&&fcChoiceName(rival.key)
const title=!verdict?t('Comparison withheld','ንጽጽሩ አይገኝም'):review?t('Review '+name+' for this lead','ለዚህ የትንበያ ጊዜ '+name+' ይገምግሙ'):t('Ridge regression stays the default','ሪጅ ሪግሬሽን መደበኛ ዘዴ ሆኖ ይቀጥላል')
const share=rival&&pct(rival.lower)
const lead=!verdict?t('Only '+k+' eligible replay outcomes. Six are needed before comparing errors or displaying a range.','ብቁ ሙከራዎች '+k+' ብቻ ናቸው። ለማነጻጸር ስድስት ያስፈልጋሉ።'):
review?t('Its average error was '+share+' lower than ridge and it was closer in '+rival.closer+' of '+k+' replays. Treat this as a reason to look closer. '+(h<4?'In simulated checks, switching on this evidence did not reliably improve later forecasts.':'Switching at this lead has not been checked against later outcomes.'),'አማካይ ስህተቱ ከሪጅ በ'+share+' ያነሰ ሲሆን ከ'+k+' ሙከራዎች በ'+rival.closer+' የተሻለ ነበር። ይህን ለተጨማሪ ግምገማ ምክንያት ብቻ አድርገው ይውሰዱት። '+(h<4?'በማስመሰል ሙከራዎች ዘዴ መቀየር ቀጣይ ትንበያዎችን በአስተማማኝ ሁኔታ አላሻሻለም።':'ለዚህ የትንበያ ጊዜ ዘዴ መቀየር ከቀጣይ ውጤቶች ጋር አልተረጋገጠም።')):
rival.mae<a.ridgeMae?t(name+' had lower average error, but the difference was small or inconsistent across '+k+' replays.','የ'+name+' አማካይ ስህተት ዝቅተኛ ነበር፤ ነገር ግን ልዩነቱ በ'+k+' ሙከራዎች ትንሽ ወይም ወጥነት የሌለው ነበር።'):
t('Neither alternative had lower average error across '+k+' replays.','በ'+k+' ሙከራዎች ከአማራጮቹ ዝቅተኛ አማካይ ስህተት ያሳየ የለም።')
const error=x=>x.toLocaleString('en',{maximumFractionDigits:x<100?1:0})
const row=(method,key,mae)=>`<div><small>${method}</small><strong>${n(a[key])}</strong><span>${mae==null?'Error unavailable':'MAE '+error(mae)}</span></div>`
return `<section class="panel ix-panel af-panel" id="advice" tabindex="-1">${head}
<div class="ix-advice${verdict?'':' caution'}">${icon('ChartSpline')}<div><b>${title}${t('.','።')}</b> ${lead}</div></div>
<div class="ix-stats">${row('Adaptive blend','prediction',a.mae)}${row('Ridge regression','ridge',a.ridgeMae)}${row('Last count','last',a.lastMae)}</div>
<div class="af-weights"><div><strong>${pct(a.weight*100)} ridge</strong><strong>${pct(100-a.weight*100)} last count</strong></div>
<span aria-hidden="true"><i style="width:${100*a.weight}%"></i></span></div>
<p>Weights fitted on ${a.n} completed comparisons. ${a.low!=null?'Adaptive historical error range '+n(a.low)+'–'+n(a.high)+' covering at least 80% of absolute replay errors, with an allowance for few tests. Future values may fall outside this range.':''}</p>
<p class="hint">${k} paired replay outcomes · ${k>=10?'More historical evidence':k>=6?'Limited historical evidence':'Insufficient historical evidence'}. This comparison uses only forecasts that could have been issued under the eligibility rules. ${t('This comparison does not change your selected method.','ይህ ንጽጽር የመረጡትን ዘዴ አይቀይርም።')} Its replays can differ from those under Historical performance, so the two panels may disagree. Historical performance does not guarantee future accuracy.</p>
<details><summary>How were weights learned? · ${k} replay results</summary><p>${evidence} Compare all three methods on the same target weeks. A review is suggested only when a method’s average error is at least 10% lower than ridge and it was closer in at least two thirds of the replays. The 10-outcome label describes sample size only.</p>
${k?`<div class="scroll" tabindex="0" aria-label="Adaptive historical forecasts"><table class="grid"><thead><tr><th>Issued</th><th>Target</th><th>Fit pairs</th><th>Ridge share</th><th>Blend</th><th>Ridge</th><th>Last</th><th>Observed</th></tr></thead><tbody>${a.tests.map(t=>`<tr><td>${t.origin}</td><td>${t.week}</td><td>${t.n}</td><td>${pct(100*t.weight)}</td><td>${n(t.prediction)}</td><td>${n(t.ridge)}</td><td>${n(t.last)}</td><td>${n(t.actual)}</td></tr>`).join('')}</tbody></table></div>`:''}</details>
<div class="row ew-flex">${btn('analyze-evaluation','Compare four base methods','Layers','link')}${btn('analyze-scenario','Test a scenario','ChartSpline','link')}</div></section>`
}
function exportAdvice(){
const a=getAdvice(model,horizon)
const context=[demo?(variedReporting?'Varied simulation':'Simulation'):'Local CSV',getRevisionKey(),area.join(' / ')||'All areas',model.meta.name,horizon]
const line=(r,step)=>[...context,step,r.origin||week,r.week,r.n,r.weight,r.prediction,r.ridge,r.last,r.actual,r.low,r.high]
save('adaptive-replay-'+week+'.csv',csvRows([['Source','Version','Area','Indicator','Lead','Step','Origin','Target','Fit pairs','Ridge share','Adaptive estimate','Ridge','Last','Observed','Adaptive low','Adaptive high'],line(a,'Current'),...a.tests.map(t=>line(t,'Replay'))]))
}

let labState
function labBasis(m){
const z=investigate(m),w=raw.weeks.slice(0,raw.weeks.indexOf(m.cutoff)).slice(-8)
const names=condition===ALL?core.filter(c=>!isDeath(c)):[condition]
const gaps=new Map(rowsOf(m.cutoff,names).filter(r=>r.cases===null).map(r=>[ixKey(r),{missing:r.status==='Missing',values:[]}]))
if(gaps.size)for(const d of w)for(const r of rowsOf(d,names))if(Number.isFinite(r.cases))gaps.get(ixKey(r))?.values.push(r.cases)
const profile=missing=>{
let count=0,sum=0
for(const g of gaps.values()){
if(g.missing!==missing||g.values.length<3)continue
const v=g.values.sort((a,b)=>a-b),i=Math.floor(v.length/2)
sum+=v.length%2?v[i]:(v[i]+v[i-1])/2;count++
}
return {count,mean:count?sum/count:null}
}
const missing=profile(true),invalid=profile(false),now=z.due-z.missing
const weeks=planLimit(m.forecast)
const choices=condition!==ALL&&m.meta.kind==='condition'&&weeks?m.forecast.results.slice(0,weeks).map(r=>({week:r.week,ridge:r.prediction,last:m.forecast.latest,blend:getAdvice(m,r.h)})):[]
return {z,missing,invalid,now,choices,maximum:weeks}
}
function labDefaults(b){
const z=b.z,qty=Math.max(0,z.current||0)
return {target:95,fix:z.invalid,method:'history',avg:z.valid?Math.round(z.current/z.valid):0,model:'ridge',weeks:b.choices.length,shock:20,stock:qty*2,delivery:qty,delay:2,units:1,minutes:10,hours:8,staff:Math.ceil(qty/48)}
}
function labRun(b,a){
const z=b.z
const validate=(x,lo,hi,step=1)=>{if(!Number.isFinite(x)||x<lo||x>hi||Math.abs(x/step-Math.round(x/step))>1e-6)throw Error('Enter a number from '+lo+' to '+hi+' in steps of '+step+'.')}
const safe=v=>{if(!Number.isSafeInteger(v))throw Error('These assumptions exceed the supported range. Reduce the inputs.');return v}
validate(a.target,0,100,.1);validate(a.fix,0,z.invalid);validate(a.avg,0,999999999,.1)
if(!['history','manual'].includes(a.method))throw Error('Choose a method for assigning hypothetical counts.')
const add=Math.max(0,Math.ceil(Math.round(a.target*10)*z.due/1000)-b.now)
const coverage=z.due?(b.now+add)/z.due*100:null
const estimate=(k,p)=>k===0?0:a.method==='manual'?k*a.avg:p.count>=k&&p.count===(p===b.missing?z.missing:z.invalid)?k*p.mean:null
const added=estimate(add,b.missing),fixed=estimate(a.fix,b.invalid)
const total=added==null||fixed==null||(!z.valid&&!add&&!a.fix)?null:safe(Math.round((z.current??0)+added+fixed))
const diff=total!=null&&z.valid?total-z.current:null
const reporting={add,coverage,added,fixed,total,diff,valid:z.valid+add+a.fix,remaining:z.missing-add,invalid:z.invalid-a.fix}
if(!b.choices.length)return {reporting}
validate(a.weeks,1,b.choices.length);validate(a.shock,-100,500,.1);validate(a.stock,0,1e15);validate(a.delivery,0,1e15);validate(a.delay,0,8)
validate(a.units,0,10000,.01);validate(a.minutes,0,1440,.1);validate(a.hours,.5,24,.5);validate(a.staff,0,1e15)
if(!['ridge','last','blend'].includes(a.model))throw Error('Choose an available model.')
const choices=b.choices.slice(0,a.weeks)
function simulate(method,shock,delay){
let stock=a.stock,demand=0,shifts=0,gap=0,peak=0,need=0,first=null
const rows=[]
for(const [i,r] of choices.entries()){
const v=method==='blend'?r.blend.prediction:r[method]
if(!Number.isFinite(v)||method==='blend'&&!bestAdvice(r.blend))return null
const multiplier=Math.round(1000+shock*10),count=v*multiplier/1000
const arrival=i===delay?a.delivery:0
function scaleUp(factor,denom){
const scaled=multiplier*factor
if(Number.isSafeInteger(v)){
const d=BigInt(denom)
return safe(Number((BigInt(v)*BigInt(scaled)+d-1n)/d))
}
return safe(Math.ceil(v*scaled/denom))
}
const units=scaleUp(Math.round(a.units*100),100000)
const required=scaleUp(Math.round(a.minutes*10),600000*a.hours)
const open=Math.max(0,required-a.staff)
stock=safe(stock+arrival-units)
if(stock<0&&!first)first=r.week
peak=Math.max(peak,-stock);need=safe(need+units);demand+=count;shifts=safe(shifts+required);gap=safe(gap+open)
rows.push({week:r.week,count,arrival,units,stock,required,open})
}
return {method,demand,need,shifts,gap,first,peak,stock,rows}
}
const variants=[[0,0],[a.shock,0],[0,a.delay],[a.shock,a.delay]].map(([shock,delay])=>{
const z=simulate(a.model,shock,delay)
return z?{...z,shock,delay}:null
})
const [base,,,test]=variants
const comparisons=['ridge','last','blend'].map(k=>simulate(k,a.shock,a.delay))
return {reporting,base,test,comparisons,variants}
}
const labNames={ridge:'Ridge',last:'Last count',blend:'Adaptive blend'}
function labInput(k,label,min,max,step=1){
return `<label>${label}<input id="lab-${k}" name="${k}" type="number" min="${min}" max="${max}" step="${step}" required value="${labState.a[k]}" inputmode="${step<1?'decimal':'numeric'}"></label>`
}
function labPicker(k,label,choices){
return `<div><span>${label}</span>${pick('lab-'+k,label,choices,labState.a[k])}</div>`
}
function labOutput(b,a){
const {reporting:r,base,test,comparisons,variants}=labRun(b,a),z=b.z
const metric=(title,value,note)=>`<div><small>${title}</small><strong>${value}</strong><span>${note}</span></div>`
const trace=r.total==null?(z.due?'Estimate withheld. '+n(b.missing.count)+' of '+n(z.missing)+' missing and '+n(b.invalid.count)+' of '+n(z.invalid)+' inconsistent records have enough history. Try “Enter an average” or reduce the assumptions.':'No scheduled reports for this selection.'):(n(r.added)+' from recovered reports and '+n(r.fixed)+' from corrected reports. '+(r.invalid+r.remaining?n(r.invalid+r.remaining)+' records remain unusable.':'All scheduled counts are included in this scenario.'))
const coverage=`<div class="ix-stats">${metric('Hypothetical receipt',pct(r.coverage),n(r.add)+' additional reports') +metric('Usable records',n(r.valid)+' / '+n(z.due),n(r.remaining)+' missing · '+n(r.invalid)+' inconsistent')+metric('Revised total',n(r.total),r.diff==null?'Change unavailable':ixSigned(r.diff)+' vs '+n(z.current)+' reported')}</div>
<p>${trace} ${z.due&&a.target<100*b.now/z.due?'The current receipt rate already exceeds the target. No reports are removed.':''}</p>`
if(!variants)return {coverage,plan:''}
if(!test)return {coverage,plan:'<p class="ix-advice caution">At least one lead lacks six adaptive replay outcomes. Select a shorter horizon or use ridge or last count.</p>'}
const delta=(v,u)=>ixSigned(v-u)+' vs reference'
const summary=`<div class="ix-stats">${metric('Units required',n(test.need),delta(test.need,base.need))+metric('Peak shortfall',n(test.peak),delta(test.peak,base.peak))+metric('Uncovered shifts',n(test.gap),delta(test.gap,base.gap))}</div>
<div class="ix-advice${test.first?' caution':''}">${icon('CalendarRange')}<div>${test.first?'First negative balance in '+test.first+'.':'No negative balance in the selected period.'} Final balance ${n(test.stock)} units. ${a.delay>=a.weeks&&a.delivery?'Delivery falls outside this period.':''}</div></div>`
const table=(title,columns,rows)=>`<div class="scroll" tabindex="0" aria-label="${title}"><table class="grid"><thead><tr>${columns.map(s=>'<th>'+s+'</th>').join('')}</tr></thead><tbody>${rows.map(arr=>'<tr>'+arr.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
const outcomes=[base,...comparisons].map((t,i)=>[i===0?'Reference · '+labNames[a.model]:Object.values(labNames)[i-1],...(t?[n(t.demand),n(t.need),n(t.peak),n(t.stock),n(t.gap)]:['Withheld','–','–','–','–'])])
return {coverage,plan:summary+fcFixedScenarios(variants,table,a)+'<h3>Compare the same scenario across models</h3>'+table('Compare scenarios',['Method','Counts','Units needed','Peak gap','Final stock','Uncovered shifts'],outcomes)+
'<h3>'+labNames[a.model]+' · weekly balances</h3>'+table('Weekly balances',['Week','Counts','Arrival','Units used','Balance','Shifts','Uncovered'],test.rows.map(t=>[t.week,...[t.count,t.arrival,t.units,t.stock,t.required,t.open].map(n)]))+
'<p class="hint">Weekly supply and staffing needs round up before totals. Each balance carries forward. Negative stock is unmet demand. Adaptive comparisons need six eligible replay tests at every selected lead.</p>'}
}
function scenarioView(){
const key=JSON.stringify([area,condition,week,getRevisionKey()])
if(labState?.raw!==raw||labState.key!==key){
const b=labBasis(model)
labState={raw,key,b,a:labDefaults(b)}
}
const {a,b}=labState,z=b.z,report=labOutput(b,a)
const unit=ixCount(model),alt=available.includes('Malaria')?'Malaria':available.find(c=>byCondition.get(c)?.kind==='condition')
return `<section class="ix-stack" id="lab">
<div class="panel ix-panel"><div class="between ew-flex"><div><span class="ix-tag">Hypothetical · ${esc(getRevisionKey())}</span><h2>Scenario Lab</h2></div>
<div class="row ew-flex">${btn('labReset','Reset assumptions','RotateCcw','link')}${btn('labSave','Export scenarios','Download')}</div></div>
<p>${esc(model.place)} · ${esc(model.meta.name)} · ${week}. Edit the assumptions to recalculate both comparisons. Your source reports, forecasts, bulletin and resource plan stay unchanged.</p></div>
<form id="labForm" class="ix-stack">
<div class="panel ix-panel"><h2>What if more usable reports arrived?</h2>
<p>${n(b.now)} of ${n(z.due)} received · ${n(z.missing)} missing · ${n(z.invalid)} inconsistent. ${condition===ALL?'This count analysis excludes standalone mortality indicators.':''}</p>
<div class="lab-fields">${labInput('target','Target receipt (%)',0,100,.1)}${labInput('fix','Inconsistent reports to correct',0,z.invalid)}
${labPicker('method','Counts per recovered report',[['history','Unit history'],['manual','Enter an average']])}
${labInput('avg','Hypothetical average',0,999999999,.1)}</div>
<div id="labCoverage" class="ix-stack" aria-live="polite">${report.coverage}</div>
<details><summary>How are missing counts estimated?</summary><p>Use the minimum number of extra reports to reach the target. Corrections affect usability only. Historical mode averages each affected unit and indicator’s median from the prior eight weeks, separately for missing and inconsistent records. Partial recovery assumes a representative subset. All affected records in each used group need three prior usable weeks. ${n(b.missing.count)} of ${n(z.missing)} missing and ${n(b.invalid.count)} of ${n(z.invalid)} inconsistent records qualify.</p>
<p>Manual mode uses the same entered average for each recovery or correction. Reported zeros are valid. These assumptions cannot establish true disease burden. Display values round independently.</p></details></div>
<div class="panel ix-panel"><h2>What if demand or delivery timing changed?</h2>
${b.choices.length?`<p>${ewText('Compare four scenarios using the same method, stock and staffing. The reference has unchanged demand and delivery before week one. The reporting exercise above does not change these forecasts.','አራት ሁኔታዎችን በአንድ ዘዴ፣ በተመሳሳይ ክምችትና የሰው ኃይል ያወዳድሩ። መነሻው ያልተለወጠ ፍላጎትና ከመጀመሪያው ሳምንት በፊት አቅርቦት ነው። የላይኛው ሙከራ ትንበያዎቹን አይቀይርም።')}</p>
<div class="lab-fields">
${labPicker('model','Forecast method',Object.entries(labNames))}${labInput('weeks','Weeks ahead',1,b.maximum)}${labInput('shock','Change in '+unit+' (%)',-100,500,.1)}${labInput('delay','Delivery delay (weeks)',0,8)}
${labInput('stock','Opening stock',0,1e15)}${labInput('delivery','Scheduled units',0,1e15)}${labInput('units','Supply units per count',0,10000,.01)}${labInput('minutes','Minutes per count',0,1440,.1)}
${labInput('hours','Hours per shift',.5,24,.5)}${labInput('staff','Shifts available per week',0,1e15)}</div>
<div id="labPlan" class="ix-stack" aria-live="polite">${report.plan}</div>
<div class="row ew-flex">${btn('forecast','Review forecasts','ChartSpline','link','type="button"')}${btn('analyze-planning','Open resource planning','ClipboardCheck','link','type="button"')}</div>`:
`<p>${condition===ALL||model.meta.kind!=='condition'?'Select a single disease for a supply and staffing simulation.':esc(model.forecast.results[0].reason||'No eligible forecast for the first week.')}</p>${alt&&alt!==condition?btn('labUse','Use '+esc(alt),'ArrowRight','link','type="button"'):btn('forecast','Check forecast eligibility','ChartSpline','link','type="button"')}`}
</div>
<p id="labError" role="alert"></p>
</form></section>`
}
function labSync(){
const {a,b}=labState
const fields=$$('#labForm input, #labForm select'),input=$('#lab-avg')
input.disabled=$('#lab-method').value!=='manual'
const ok=fields.filter(f=>!f.disabled).every(f=>f.checkValidity())
const next={...a}
for(const f of fields)if(!f.disabled)next[f.id.slice(4)]=f.tagName==='SELECT'?f.value:f.valueAsNumber
try{
if(!ok)throw Error('Check the highlighted input and its allowed range.')
const o=labOutput(b,next)
$('#labCoverage').innerHTML=o.coverage
if($('#labPlan'))$('#labPlan').innerHTML=o.plan
$('#labError').textContent='';labState.a=next
$('[data-act="labSave"]').disabled=false
}catch(e){
$('#labCoverage').textContent=e.message
if($('#labPlan'))$('#labPlan').textContent=e.message
$('#labError').textContent=e.message
$('[data-act="labSave"]').disabled=true
}
}
function labExport(){
const {b,a}=labState
const result=labRun(b,a)
const fields={dataset:demo?variedReporting?'Varied simulation':'Simulation':'Local CSV',scope:area,week,condition,version:getRevisionKey(),purpose:'Hypothetical exercise only',observed:{scheduled:b.z.due,received:b.now,usable:b.z.valid,reported:b.z.current,missing:b.z.missing,inconsistent:b.z.invalid},history:{missing:b.missing,invalid:b.invalid},assumptions:a,result}
save('scenarios-'+week+'.json',JSON.stringify(fields,null,2),'application/json')
}
document.addEventListener('input',e=>{if(e.target.closest('#labForm'))labSync()})
document.addEventListener('submit',e=>{if(e.target.id==='labForm'){e.preventDefault();labSync()}})


const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const countFormat=new Intl.NumberFormat('en-US',{maximumFractionDigits:0})
const decimalFormat=new Intl.NumberFormat('en-US',{minimumFractionDigits:1,maximumFractionDigits:1})
const n=x=>Number.isFinite(x)?countFormat.format(Math.abs(x)<.5?0:x):'–'
const decimal=x=>Number.isFinite(x)?decimalFormat.format(Math.abs(x)<.05?0:x):'–'
const pct=x=>Number.isFinite(x)?decimal(x)+'%':'–'
const icon=(name,cl='')=>`<svg aria-hidden="true" class="ico ${cl}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
const btn=(a,label,ic='',cl='btn',attr='')=>`<button class="${cl}" data-act="${a}" ${attr}>${ic?icon(ic):''}${label}</button>`
const pick=(id,caption,choices,value,ic='')=>`<label class="pick" title="${caption}">${ic?icon(ic,'lead'):''}<select aria-label="${caption}" id="${id}">${choices.map(a=>{const [v,l]=Array.isArray(a)?a:[a,a];return `<option value="${esc(v)}" ${v==value?'selected':''}>${esc(l)}</option>`}).join('')}</select>${icon('ChevronDown')}</label>`
const root=$('main'),dialog=$('dialog'),ALL='All conditions',fields=['region','zone','woreda']
const flags=['Missing','Late','Duplicate','Inconsistent','Outlier'], tones=['#99400c','#8d5a12','#7254ae','#b73c46','#1263ab'],flagName=['Missing','Late','Duplicates','Inconsistent','Unusual counts']
const desc=['No report received','After the deadline','Repeated submissions','Unusable counts','Outside recent range']
const metrics={cases:'Reported cases',deaths:'Reported deaths',completeness:'Completeness',timeliness:'Timeliness',flagged:'Reports flagged'}
const tabs=['overview','quality','bulletins','conditions','forecast','intelligence','decisions'],titles=['Surveillance overview','Data quality','Epidemiological bulletin','Conditions and events','Explainable forecasts','Surveillance intelligence','Weekly Decision Centre']
let geo,geometry,mapData,unitList,raw,byWeek,places,available,demo=true,view='overview',area=[],condition=ALL,week,windowSize=1,lang='en',mapMetric='completeness',trendMetric='cases',flag='',search='',review='all',page=0,sortKey='completeness',reverse=false,visible=[],model,noticeTimer
const reviewed=new Set()
const group=(rows,key)=>{const m=new Map;for(const r of rows){if(!m.has(r[key]))m.set(r[key],[]);m.get(r[key]).push(r)}return m}
const current=p=>area.every((v,i)=>p[fields[i]]===v)
const distinct=(a,k)=>[...new Set(a.map(p=>p[k]))].sort((a,b)=>a.localeCompare(b))
let variedReporting=false
function setSimulation(varied){
setup(simulator(unitList,catalogue,Engine,varied),true,varied)
}
function setup(dataset,isDemo,varied=false){
EpiWatchMap.reset()
if(typeof clearCentre==='function'){clearCentre();lastMatchKey='';ixCache=null;labState=null}
variedReporting=varied;resetDirectorySort()
resetRevisions();raw=dataset;demo=isDemo;flowSync();places=raw.places;byWeek=demo?null:group(raw.rows.filter(r=>!r.outside),'week')
available=demo?raw.conditions:distinct(raw.rows,'condition')
core=available.filter(isNational);queryText='';directoryFilter=''
area=[];condition=national();week=raw.weeks.at(-1);windowSize=1
monthly=false;horizon=1;sectionReviews.clear();reviewed.clear();visible=[];resetQueue()
}
function ref(path){
let obj=null,entries=geo
for(const name of path){obj=entries?.find(d=>d.name===name);entries=obj?.zones||obj?.units}
return obj
}
function resetQueue(){flag='';search='';review='all';page=0}
function subset(i){return places.filter(p=>area.slice(0,i).every((v,k)=>p[fields[k]]===v))}
function locationName(am=false){return (am&&ref(area)?.am)||area.at(-1)||(demo?(am?'ኢትዮጵያ':'Ethiopia'):(am?'ሁሉም አካባቢዎች':'All areas'))}
function range(w){
const y=+w.slice(0,4),a=new Date(Date.UTC(y,0,4))
a.setUTCDate(4-((a.getUTCDay()+6)%7)+7*(+w.slice(6)-1))
const b=new Date(+a+6*864e5)
const f=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
return f(a)+' – '+f(b)+' '+b.getUTCFullYear()
}
// Work that leaving or reloading the page would discard.
function sessionWork(){
return !!(populationRecords.length||interoperabilityMapping||revisionLog.length||reviewed.size||sectionReviews.size||fcRecords.length||flowLedger.size||issuedForecasts.length||dcHistory.length||workTimes.length||Array.from(planDrafts.get(raw)?.values()||[]).some(d=>d.touched.size||d.fields.some(v=>v!=null)))
}
// Demo work already kept with Save on device needs no warning. Planning entries, bulletin
// review marks, populations and exchange mappings are never part of that copy.
function unsavedWork(){
if(!raw)return false
if(!demo)return true
if(!sessionWork())return false
if(populationRecords.length||interoperabilityMapping||sectionReviews.size||Array.from(planDrafts.get(raw)?.values()||[]).some(d=>d.touched.size||d.fields.some(v=>v!=null)))return true
const saved=dcRead(),plain=s=>JSON.stringify({...s,when:null})
if(!saved||plain(saved)!==plain(dcSnapshot()))return true
return [...reviewed].some(id=>!flowLedger.has(id))
}
let navPush=false,navRouting=false,navPlace='',navHash=''
function route(){
const [name,query]=location.hash.slice(1).split('?'),q=new URLSearchParams(query)
view=tabs.includes(name)||name==='tools'?name:'overview'
intel=intelChoices.some(t=>t[0]===q.get('tool'))?q.get('tool'):'ask'
if(demo){
if((q.get('profile')==='varied')!==variedReporting){
if(sessionWork()){
// Open the requested view, but never discard this tab's work by swapping the dataset.
toast('Still using the '+(variedReporting?'varied':'reference')+' simulation. Change it in Data after saving any reviews.')
}else{
setSimulation(!variedReporting)
if(navRouting)toast('Now showing the '+(variedReporting?'varied':'reference')+' simulation.')
}
}
week=raw.weeks.includes(q.get('week'))?q.get('week'):raw.weeks.at(-1)
if(view==='overview')EpiWatchMap.route(q)
condition=canonical(q.get('condition'))||national()
area=[]
for(const k of fields){const a=q.get(k);if(!a||!subset(area.length).some(p=>p[k]===a))break;area.push(a)}
}else if(history.state?.source===sourceNumber)area=history.state.area
directoryFilter=['Immediate','Weekly','Supplementary'].includes(q.get('group'))?q.get('group'):'';queryText=''
monthly=q.get('span')==='month';horizon=demo&&[1,2,3,4].includes(+q.get('lead'))?+q.get('lead'):1
if(typeof evRulePct!=='undefined')evRulePct=demo&&q.has('threshold')&&evChoices.includes(+q.get('threshold'))?+q.get('threshold'):10
windowSize=[1,4,13].includes(+q.get('span'))?+q.get('span'):1
lang=['en','am','both'].includes(q.get('lang'))?q.get('lang'):'en'
resetQueue();if(queueFlags.includes(q.get('flag')))flag=q.get('flag')
draw()
}
function persist(){
const q=new URLSearchParams()
if(demo){
if(variedReporting)q.set('profile','varied')
if(view==='overview')EpiWatchMap.persist(q)
if(['forecast','decisions','intelligence'].includes(view)){if(horizon>1)q.set('lead',horizon);if(typeof evRulePct!=='undefined'&&evRulePct!==10)q.set('threshold',evRulePct)}
if(week!==raw.weeks.at(-1))q.set('week',week)
area.forEach((v,i)=>q.set(fields[i],v))
if(view==='conditions'&&directoryFilter)q.set('group',directoryFilter)
if(condition!==ALL&&view!=='conditions')q.set('condition',condition)
if(view==='quality'&&flag)q.set('flag',flag)
}
if(view==='bulletins'){if(monthly)q.set('span','month');else if(windowSize!==1)q.set('span',windowSize);if(lang!=='en')q.set('lang',lang)}
if(view==='intelligence')q.set('tool',intel)
const hash='#'+view+(q.size?'?'+q:''),place=JSON.stringify([view,view==='intelligence'?intel:'',area])
// A new section, tool or area gets its own history entry so Back stays inside the
// dashboard. Weeks, layers and sorting update the current entry.
// Imported place names stay out of the URL; the entry keeps them in this tab's history state.
const push=!navRouting&&navPlace&&(place!==navPlace||navPush&&hash!==location.hash)
navPlace=place;navHash=hash;navPush=false
history[push?'pushState':'replaceState'](demo?null:{source:sourceNumber,area:[...area]},'',hash)
}
function header(){
$('header').innerHTML=`<div class="wrap top"><button class="brand" data-act="home" aria-label="EpiWatch Ethiopia home"><svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="10" fill="#4ae0ca"/><path d="M5 19h6l4-11 5 20 4-14 2 5h5" stroke="#102f42" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>EpiWatch <b>Ethiopia</b></span></button>
<nav aria-label="Primary navigation">${tabs.map((key,i)=>btn(key,['Overview','Data quality','Bulletins','Conditions','Forecasts','Intelligence','Decisions'][i],'',view===key?'active':'',view===key?'aria-current="page"':'')).join('')}</nav>
<div class="actions">${ewLanguageButton()}${btn('help','<span>Methods</span>','CircleHelp','plain','aria-label="Methods"')}${btn('data','Data','Database','outline')}</div></div>`
const index=view==='tools'?7:tabs.indexOf(view),w=raw.weeks.indexOf(week)
const controls=fields.slice(0,Math.min(area.length+1,3)).map((k,i)=>pick(k,['Region or city','Zone or group','Woreda or local unit'][i],[['',i===0?(demo?'All Ethiopia':'All areas'):i===1?'All zones':'All woredas'],...distinct(subset(i),k)],area[i]||'',i===0?'MapPin':'')).join('')
root.innerHTML=`<div class="pagehead"><div><div class="row"><h1>${titles[index]||'Tools and capabilities'}</h1><span class="badge ${demo?'':'local'}">${demo?variedReporting?'Simulated · Varied reporting':'Simulated data':'Local CSV'}</span></div>
<p class="sub">${esc(locationName())} · ${view==='bulletins'&&(monthly||windowSize>1)?model.period:range(week)} · ${view==='conditions'?available.length+' indicators':n(model.now.expected)+' expected reports'}</p></div>
<div class="row tool-access">${view==='tools'?'':btn('tools','All tools','Layers','btn')}${[btn('bulletins','Generate bulletin','FileText','btn primary'),btn('exportFlags','Export review queue','Download','btn primary'),btn('print','Print / Save PDF','Printer','btn primary',condition===ALL?'disabled':''),btn('directoryCSV','Export comparison','Download','btn primary'),btn('exportForecast','Export forecasts','Download','btn primary',condition!==ALL&&model.forecast?.ok?'':'disabled'),btn('bulletins','Draft bulletin','FileText','btn primary'),btn('dcExport','Export review','Download','btn primary'),btn('overview','Back to overview','ArrowLeft')][index]}</div></div>
<section class="filters" aria-label="Filters">${controls}<div class="spacer"></div>
${view==='conditions'?'':conditionMenu()}
${view==='bulletins'&&monthly?monthPicker():pick('week','Week ending period',raw.weeks.slice().reverse().map(w=>[w,'Week '+w.slice(6)+' · '+w.slice(0,4)]),week,'CalendarDays')}
${area.length||week!==raw.weeks.at(-1)||condition!==ALL?btn('reset','','RotateCcw','iconbtn','title="Reset filters" aria-label="Reset filters"'):''}</section>
${districtBreadcrumbs()}${cue()}${revisionBanner()}${view!=='conditions'&&!model.now.expected?'<p class="notice">No reports match this area and condition. Select a different condition or reset filters.</p>':''}
<div id="work"></div>`
$('footer').innerHTML=`<div class="wrap between"><div>Independent research demo · ${demo?'Simulated counts':'Data processed locally'} · No live health alerts<br><a href="https://tsegaye-misikir.github.io/">Tsegaye Misikir Tashu</a></div><div class="row">${btn('help','Methods & sources','','link')}${btn('data','Manage data','','link')}</div></div>`
document.title=['Overview','Data quality','Bulletin','Conditions','Forecasts','Intelligence','Decisions','Tools'][index]+' · EpiWatch Ethiopia'
}
function draw(){
if(raw.weeks.indexOf(week)+1<windowSize)windowSize=1
resetAnalysis();model=compute();if(view==='quality')applyPatterns(model);persist();header()
$('#work').innerHTML=view==='decisions'?decisionCentre():view==='tools'?allModules():view==='overview'?overview():view==='quality'?quality():view==='conditions'?choices():view==='forecast'?forecastView():view==='intelligence'?intelPanel():reports()
if(view==='intelligence'&&intel==='scenario'&&condition!==ALL)$('#lab-avg').disabled=labState.a.method!=='manual'
if(view==='conditions')filterDirectory()
if(view==='quality')queue()
if(view==='bulletins'){scale();document.fonts?.ready.then(()=>{if(view==='bulletins')fitSheets()})}
ewLocalize(document.body)
EpiWatchAccessibility.refresh()
}
function go(v){if(view==='bulletins'&&monthly&&v!=='bulletins'&&model?.monthly)week=model.cutoff;if(v==='conditions'){queryText='';directoryFilter=''}view=v;navPush=true;resetQueue();draw();root.focus({preventScroll:true});scrollTo(0,0)}
function linePath(vals,pos){
return vals.map((x,i)=>x==null?'':(i&&vals[i-1]!=null?'L':'M')+pos(x,i)).join(' ')
}
function spark(key,tint){
const a=model.series.map(p=>p[key]),valid=a.filter(x=>x!=null)
if(valid.length<2)return ''
const min=Math.min(...valid),max=Math.max(...valid),pos=(v,i)=>`${2+i*96/(a.length-1)},${max===min?18:32-27*(v-min)/(max-min)}`
const d=linePath(a,pos)
return `<svg class="spark" viewBox="0 0 100 38" aria-hidden="true" preserveAspectRatio="none"><defs><linearGradient id="s${key}" x2="0" y2="1"><stop stop-color="${tint}" stop-opacity=".22"/><stop offset="1" stop-color="${tint}" stop-opacity="0"/></linearGradient></defs>${valid.length===a.length?`<path d="${d}L98,38H2Z" fill="url(#s${key})"/>`:''}<path d="${d}" fill="none" stroke="${tint}" stroke-width="2.3" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/></svg>`
}
function metricValue(s,k){return k==='completeness'||k==='timeliness'?pct(s[k]):n(s[k])}
function overview(){
if(condition===ALL)return qualityOnlyOverview()
const m=model.now
return `${area.length===3?districtPanel():''}<div class="metrics">${[
['cases','Activity','#196cc2',model.singleDeath?n(m.valid)+' usable reports':n(m.deaths)+' deaths reported'],
['completeness','ClipboardCheck','#008679',n(m.received)+' of '+n(m.expected)+' received'],
['timeliness','Clock3','#7062bb',n(m.ontime)+' received on time'],
['flagged','TriangleAlert','#a45612','Including '+n(m.expected-m.received)+' missing and '+n(m.received-m.valid)+' inconsistent']
].map(([k,ic,color,note])=>`<div class="metric" style="--tone:${color}"><div class="row">${icon(ic)}${k==='flagged'?'Standard flags':metrics[k]}</div><div class="between"><span class="big">${metricValue(m,k)}</span>${spark(k,color)}</div><small>${note}</small></div>`).join('')}</div>
${populationRatePanel()}${seasonalPanel()}${surveillancePanel()}${briefView()}<div class="panels"><section class="panel" id="mapPanel">${mapPanel()}</section><section class="panel" id="trendPanel">${trendPanel()}</section></div>
${area.length<3?districtPanel():''}${matchedPanel(model)}${analysisShortcuts()}${reportingLens(model)}<section class="panel" id="breakdown">${breakdown()}</section>`
}
function band(v){
if(v==null)return '#dce3e8'
return v>=95?'#087468':v>=90?'#43b6a2':v>=85?'#9eddd0':v>=80?'#f6cf88':'#e98b65'
}
function focusMap(){
const heading=$('#mapTitle')
heading?.focus({preventScroll:true})
heading?.scrollIntoView?.({block:'center',behavior:'instant'})
}
function moveMap(next){
if(next.length===3)return openDistrict(next)
districtQuery='';districtPage=0;area=next;resetQueue();draw();focusMap()
}
function mapPanel(){
const {groups,now}=model,focus=ref(area)
if(area.length>0&&area.length<3&&focus&&!geometry){
if(!boundaryError)loadBoundaries()
return `<div class="between viewhead"><h2 id="mapTitle" tabindex="-1">Reporting map · ${esc(locationName())}</h2>${btn('up','Up one level','ArrowLeft','link')}</div>
<p class="muted" role="status">${boundaryError?'Local boundaries unavailable. All areas remain accessible in the comparison below.':'Loading local boundaries…'}</p>${boundaryError?mapCoverage():''}${boundaryError?btn('retryMap','Retry map','RotateCcw','link'):''}`
}
const g=!area.length?{entries:[...geo,mapData.contested],viewBox:mapData.viewBox}:geometry?.[focus?.code]
if(area.length===3)return `<div class="between viewhead"><h2 id="mapTitle" tabindex="-1">${ewText('Local reporting','የአካባቢ ሪፖርት')} · ${esc(locationName())}</h2>${btn('up',ewText('Up one level','ወደ ላይ'),'ArrowLeft','link')}</div>
${flags.map((f,i)=>`<div class="between line">${flagName[i]}<b>${n(model.flags[f])}</b></div>`).join('')}
<div class="between line">${btn('quality',ewText('Review flagged reports','ምልክት የተደረገባቸውን ሪፖርቶች ይፈትሹ'),'ListChecks','link')}</div>${mapCoverage()}`
return EpiWatchMap.render(g)
}
function trendPanel(){
if(condition===ALL&&!['completeness','timeliness','flagged'].includes(trendMetric))trendMetric='completeness'
const k=trendMetric,a=model.series.map(x=>x[k]),valid=a.filter(v=>v!=null),l=a.length
const rate=['timeliness','completeness'].includes(k)
const high=Math.max(...valid,1),base=10**Math.floor(Math.log10(high/4))
const step=rate?25:Math.max(1,Math.ceil(high/(4*base))*base)
const x=i=>l===1?297:57+475*i/(l-1),y=v=>218-v/step*45.5,pt=(v,i)=>x(i)+','+y(v)
const d=linePath(a,pt)
const chart=`<div class="chartbox"><svg class="plot" viewBox="0 0 555 265" role="group" aria-label="${metrics[k]} by week">
<defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#1d78cb" stop-opacity=".22"/><stop offset="1" stop-color="#1d78cb" stop-opacity=".015"/></linearGradient></defs>
${[0,1,2,3,4].map(i=>`<line x1="57" x2="532" y1="${y(i*step)}" y2="${y(i*step)}" stroke="#dae5ec" stroke-dasharray="4 4"/><text x="47" y="${y(i*step)+5}" text-anchor="end" font-size="13" fill="#5d7282">${i*step>=1000?Intl.NumberFormat('en',{notation:'compact'}).format(i*step):n(i*step)}${rate?'%':''}</text>`).join('')}
${l===valid.length&&l>1?`<path fill="url(#fade)" d="${d}L532,218H57Z"/>`:''}
<path d="${d}" fill="none" stroke="#1a72c5" stroke-width="3.3" stroke-linejoin="round"/>
${a.map((v,i)=>{
const w=model.series[i].week,tip=w+' · '+metricValue(model.series[i],k)
return `<g role="button" data-week="${w}" tabindex="0" aria-label="${tip}" data-tip="${tip}"><line x1="${x(i)}" x2="${x(i)}" y1="18" y2="219" stroke="#6198bf" stroke-dasharray="3 3" opacity="0"/>
${v==null?'':`<circle cx="${x(i)}" cy="${y(v)}" r="${i===l-1?6:4}" fill="${i===l-1?'#1a72c5':'white'}" stroke="#1a72c5" stroke-width="2.3"/>`}<rect x="${x(i)-18}" y="10" width="36" height="240" fill="transparent"/><text x="${x(i)}" y="243" font-size="13" fill="#567187" text-anchor="middle">${w.slice(5)}</text></g>`
}).join('')}</svg><div class="tip"></div></div>`
const {now,prev}=model
const change=prev&&now[k]!=null&&prev[k]!=null?now[k]-prev[k]:null
const msg=change==null?'No comparison available for this week.':Math.abs(change)<.05?'Unchanged from the previous week.':`${rate?Math.abs(change).toFixed(1)+' percentage points':n(Math.abs(change))} ${change>0?'higher':'lower'} than last week.`
return `<div class="between viewhead"><h2>Weekly trend</h2>${pick('trendMetric','Trend measure',Object.entries(metrics).filter(([x])=>condition===ALL?['completeness','timeliness','flagged'].includes(x):!model.singleDeath||x!=='deaths'),k)}</div>
<small>${l} ${l===1?'week':'weeks'} through ${week} · Select a point to inspect that week.</small>${EpiWatchAccessibility.trendTable({series:model.series,key:k,label:metrics[k],scope:locationName()+' · '+model.meta.name,format:v=>rate?pct(v):n(v)})}${valid.length?chart:'<div class="empty">No usable observations in this period.</div>'}
<div class="insight">${icon('Info')}<div><strong>${msg}</strong> ${n(now.expected-now.valid)} of ${n(now.expected)} reports lack usable counts (${n(now.expected-now.received)} missing + ${n(now.received-now.valid)} inconsistent). Coverage changes can affect the trend.</div></div>
<div class="between line"><div class="row ew-flex">${btn('analyze-investigate','Investigate','Search','link')}${btn('forecast','Explain forecast','ChartSpline','link')}${btn('quality','Review data quality '+icon('ArrowRight'),'','link')}</div></div>`
}


const phoneLayout=window.matchMedia?.('(max-width: 640px)')
phoneLayout?.addEventListener?.('change',()=>{if(view==='overview'&&model&&$('#breakdown'))$('#breakdown').innerHTML=breakdown()})
function redrawAreas(selector){
const container=$('#breakdown'),offset=container.querySelector?.('.scroll')?.scrollLeft
container.innerHTML=breakdown()
EpiWatchAccessibility.refresh(container)
if(offset!=null&&container.querySelector('.scroll'))container.querySelector('.scroll').scrollLeft=offset
$(selector)?.focus({preventScroll:true})
}
function breakdown(){
if(condition===ALL)return qualityBreakdown()
const {groups,series}=model,local=area.length===3
if(model.singleDeath&&sortKey==='deaths'){sortKey='completeness';reverse=false}
const rows=(local?series:groups).map((s,i)=>({...s,i})).sort((a,b)=>{
if(local)return b.week.localeCompare(a.week)
const x=a[sortKey],y=b[sortKey]
if(x==null||y==null)return (x==null)-(y==null)
return (reverse?-1:1)*(sortKey==='name'?x.localeCompare(y):x-y)||a.name.localeCompare(b.name)
})
const title=local?'Recent weeks':['Regional comparison','Zones and reporting groups','Local reporting units'][area.length]
const head=[['name',local?'Week':['Region or city','Zone or group','Local unit'][area.length]],['cases',metrics.cases],...(model.singleDeath?[]:[['deaths','Deaths']]),['received','Received'],['completeness','Completeness'],['timeliness','Timeliness'],['flagged','Standard flags']]
if(!local&&phoneLayout?.matches){
const key=sortKey==='name'?'completeness':sortKey
const label=head.find(([k])=>k===key)[1]
const value=(r,k)=>k==='received'?n(r.received)+' / '+n(r.expected):metricValue(r,k)
return `<div class="between viewhead"><h2>${title}</h2>${btn('summary','Export CSV','Download','link')}</div>
<div class="regional-sort"><span>Sort by</span>${pick('areaSort','Sort areas by',head,sortKey)}
${btn('order',reverse?'↓':'↑','','iconbtn',`aria-label="${reverse?'Descending, sort ascending':'Ascending, sort descending'}"`)}</div>
<ul class="region-list">${rows.map(s=>`<li><div class="between">
<button class="link" data-group="${s.i}">${esc(s.name)}${icon('ChevronRight')}</button>
<div><small>${label}</small><strong>${value(s,key)}</strong></div></div>
<dl>${head.filter(([k])=>k!=='name'&&k!==key).map(([k,l])=>`<div><dt>${l}</dt><dd>${value(s,k)}</dd></div>`).join('')}</dl></li>`).join('')}</ul>
<p class="hint">Received shows reports received / expected. Counts exclude missing and inconsistent reports. A dash means unavailable.</p>`
}
return `<div class="between viewhead"><h2>${title}</h2>${btn('summary','Export CSV','Download','link')}</div>
<div class="scroll"><table class="grid"><thead><tr>${head.map(([k,l])=>`<th scope="col"${!local&&sortKey===k?' aria-sort="'+(reverse?'descending':'ascending')+'"':''}>${local?l:btn('sort-'+k,l+(sortKey===k?(reverse?' ↓':' ↑'):''),'','')}</th>`).join('')}</tr></thead>
<tbody>${rows.map(s=>`<tr><td><button class="link" ${local?`data-week="${s.week}"`:`data-group="${s.i}"`}>${esc(local?s.week:s.name)}${icon('ChevronRight')}</button></td>
<td>${n(s.cases)}</td>${model.singleDeath?'':`<td>${n(s.deaths)}</td>`}<td>${n(s.received)} / ${n(s.expected)}</td><td><div class="row"><span class="rankbar"><i style="width:${s.completeness}%;background:${band(s.completeness)}"></i></span>${pct(s.completeness)}</div></td><td>${pct(s.timeliness)}</td><td>${n(s.flagged)}</td></tr>`).join('')}</tbody></table></div><p class="hint line">Counts exclude missing and inconsistent reports. A dash means unavailable. One report covers one local unit, condition and week.</p>`
}
const queueFlags=[...flags,'Pattern']
tones.push('#037565');flagName.push('Patterns');desc.push('Recent history')
function pill(f){const i=queueFlags.indexOf(f);return `<span class="pill" style="--tone:${tones[i]}">${flagName[i]}</span>`}
function quality(){return flowQuality()}
function queue(){return flowQueue()}
function modal(title,html){
dialog.innerHTML=`<div class="between"><h2 id="modalTitle">${title}</h2>${btn('close','','X','iconbtn','aria-label="Close"')}</div>${html}`;if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
function inspect(i){return flowInspect(i)}
function scale(){
fitSheets()
$$('.holder').forEach(h=>{const z=Math.min(1,$('.preview').clientWidth/790);h.style.width=790*z+'px';h.style.height=1094*z+'px';h.firstElementChild.style.transform='scale('+z+')'})
}
function save(name,contents,type='text/csv;charset=utf-8'){
const url=URL.createObjectURL(new Blob([contents],{type})),a=document.createElement('a')
a.href=url;a.download='EpiWatch-'+(demo?'demo-':'local-')+(model.cutoff||week)+'-'+name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),12000)
}
let standaloneStyleRequest=null
async function standaloneBulletinStyles(){
if(standaloneStyleRequest)return standaloneStyleRequest
standaloneStyleRequest=(async()=>{
const build=$('meta[name="epiwatch-build"]').content
const response=await fetch('./styles.css?v='+encodeURIComponent(build),{credentials:'omit'})
if(!response.ok)throw Error('Bulletin styles unavailable')
let css=await response.text()
if(!css.includes('EpiWatch build: '+build))throw Error('Bulletin style version mismatch')
const fonts=[...new Set([...css.matchAll(/url\((fonts\/(?:dm|eth)-(?:400|700)\.woff2)\)/g)].map(m=>m[1]))]
if(fonts.length!==4)throw Error('Bulletin fonts unavailable')
const embedded=await Promise.all(fonts.map(async name=>{
const response=await fetch('./'+name,{credentials:'omit'})
if(!response.ok)throw Error('Bulletin font unavailable')
const bytes=new Uint8Array(await response.arrayBuffer())
if(String.fromCharCode(...bytes.slice(0,4))!=='wOF2')throw Error('Invalid bulletin font')
let binary='';for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384))
return [name,'data:font/woff2;base64,'+btoa(binary)]
}))
for(const [name,data] of embedded)css=css.replaceAll('url('+name+')','url('+data+')')
return css
})()
try{return await standaloneStyleRequest}catch(error){standaloneStyleRequest=null;throw error}
}
const csvRows=rows=>'\ufeff'+rows.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n')
function exportQueue(){return flowExportQueue()}
function exportStats(){
if(condition===ALL)return exportQualitySummary()
const local=area.length===3
const rows=local?model.series:model.groups.length?model.groups:[{...model.now,name:locationName(),cases:null,deaths:null,completeness:null,timeliness:null}]
const exportedAt=new Date().toISOString(),version=getRevisionKey()
save('summary-'+version+'.csv',csvRows([['Source','Source version','Exported UTC','Corrections','Scope','Condition','Week','Area','Cases or events','Deaths','Expected','Received','On time','Usable','Completeness %','Timeliness %','Flagged','Availability'],...rows.map(s=>[demo?variedReporting?'Simulation (varied reporting)':'Simulation':'Local CSV',version,exportedAt,revisionLog.length,locationName(),model.meta.name,s.week||week,s.name||locationName(),model.singleDeath?null:s.cases,s.deaths,s.expected,s.received,s.ontime,s.valid,s.completeness?.toFixed(2)??'',s.timeliness?.toFixed(2)??'',s.flagged,s.expected?'':'No scheduled reports'])]))
}
function dataModal(){
modal('Reporting data',`<p>${demo?'The demo covers 36 national priority indicators and 15 supplementary series for 1,142 local units. The current selection controls the weekly CSV export.':'This view uses your local file. Reload to clear the data and return to the demo.'}</p>
<div class="row">${btn('sample','Sample CSV','FileSpreadsheet')}${btn('dictionary','Condition names','BookOpen')}${btn('rows','Selected week CSV','Download')}${btn('interop','DHIS2 / IDSR exports','Download')}</div>
<p>Source ${getRevisionKey()} · <strong>${revisionLog.length} corrections</strong> in this working copy. ${revisionLog.length?btn('sourceHistory','View changes','ListChecks','link'):''}</p><h3>Simulation profile</h3><p>Reference reproduces the proposal examples. Varied reporting changes completeness, delays and errors by condition, area and week. Both profiles are fictional.</p>
<p class="hint">Switching clears this tab’s corrections, reviews, saved forecasts, follow-up and planning entries. A saved demo copy on this device stays separate. Save any exports first.</p>
<div class="row sim-switch">${btn('reference',demo&&!variedReporting?'Reference · active':'Reference','','btn',demo&&!variedReporting?'disabled':'')}${btn('varied',demo&&variedReporting?'Varied reporting · active':'Varied reporting','','btn',demo&&variedReporting?'disabled':'')}</div>
<p class="hint" id="offlineInfo" role="status">${offlineInfo}</p>
<h3>Reporting schedule and local data</h3><p>Use the eight-column CSV on its own or add a roster for dated reporting obligations. You can also test a mapped aggregate extract with IDs and timestamps. No live connection.</p>
<div class="row ew-flex">${btn('registry','Indicator register','BookOpen','link')}${btn('calendar','Sample roster','Download','link')}${btn('bridge','Sample ID extract','Download','link')}</div>
<label class="ew-upload">Optional roster CSV<input id="rosterFile" type="file" accept=".csv,text/csv"></label>
<h3>Open a local CSV</h3><p>Use only synthetic or authorized, non-identifying aggregate counts. Files are processed in this tab. Nothing is uploaded. Replacing data clears this tab’s corrections, reviews, saved forecasts, follow-up and planning entries. A saved demo copy on this device stays separate. Save any needed exports first.</p>
<input type="file" id="file" aria-label="Local reporting CSV" accept=".csv,text/csv"><p id="importErr" role="alert"></p>
<p class="hint">The sample includes 49 simulated weeks for three units. Forecasts need at least 24 weeks. Use the eight columns in the sample. Use ISO weeks, condition names or abbreviations in the dictionary and a status of On time, Late or Missing. Leave both counts empty for missing reports. Use 0 for a reported zero. For maternal and perinatal deaths, enter the number of deaths in the deaths column and leave cases blank or repeat the same value.</p>
<p class="hint">Without a roster, every listed unit and condition pair is expected each week from the first to the last week in the file. Include explicit missing rows for units that never reported. Use exact demo place names to match map boundaries.</p>
<div class="between line">${btn('demo','Restore simulation','RotateCcw','btn',demo&&!revisionLog.length&&!variedReporting?'disabled':'')}${btn('load','Use CSV','Upload','btn primary')}</div>`)
}
function help(){
modal('Methods & sources',`<p>EpiWatch Ethiopia is an independent research demo by Tsegaye Misikir Tashu. It is unaffiliated with EPHI. It provides no live surveillance or official advice.</p>
<h3>Weekly Decision Centre</h3><p>Review evidence by week and area, choose a role and record a follow-up. Priorities are illustrative. Existing official notification routes remain essential. Reviewers can optionally save synthetic work on this browser. Imported data never enters a saved session. Roles are filters for rehearsal and provide no authentication.</p>
<h3>What counts as a report?</h3><p>One local unit, one condition, one ISO week (Monday to Sunday). The simulation expects one weekly summary per national indicator in each local unit. Reporting coverage includes all selected indicators. Matched comparisons use only local units (or unit–indicator pairs) with usable counts in every week of both periods. They are sensitivity checks, not estimates of incidence. Model eligibility and coverage inputs exclude indicators that cannot contribute to the selected outcome. Combined counts omit maternal and perinatal death indicators to avoid counting the same death twice. View these individually in Conditions. Totals are reported observations, not distinct people or estimates of risk.</p>
<h3>Surveillance categories</h3><p>The <a target="_blank" rel="noopener" href="https://eweb.ephi.gov.et/wp-content/uploads/2024/08/PHEM_Guideline_Second_Edition_2023.pdf#page=46">EPHI PHEM guideline, Table 4.1</a> lists 22 immediate and 14 weekly categories. Weekly summaries do not replace immediate notification. Timeliness here refers to the summary only. AFP is a surveillance indicator, not confirmation of polio.</p>
<p>Supplementary views draw on the <a href="https://ephi.gov.et/public-health-emergency/" target="_blank" rel="noopener">EPHI PHEM list</a>, sentinel and chemical surveillance in the guideline, the <a href="https://ephi.gov.et/wp-content/uploads/2022/07/EPHI_cPHEM_EWISMD_Climate_Sensitive_Diseases_Surveillance_Manual_2022.pdf#page=17" target="_blank" rel="noopener">climate surveillance manual</a>, <a href="https://espen.afro.who.int/sites/default/files/content/document/NTD_PMM2026_Day1.pdf#page=148" target="_blank" rel="noopener">regional surveillance</a> and <a href="https://www.afro.who.int/pt/node/13070" target="_blank" rel="noopener">WHO reporting on vaccine-preventable diseases</a>. These separate series can overlap national categories. They are not included in the national priority totals.</p>
<p>All sample counts and coverage patterns are fictional, including zero counts. They do not indicate the presence or absence of any disease or actual reporting requirements in any area. Supplementary series are independent examples, not reconciled subsets of a parent series.</p>
<h3>Review and corrections</h3>
<p>In Bulletins, open Source reports to inspect a week and revise a count or status in a temporary working copy. You can also revise a record from Data quality. Each correction updates the calculations and reopens affected sections in both languages. A downloaded report remains a static snapshot.</p>
<p>Reloading or replacing a source ends the session. Save the log and evidence file first. No corrections go to a reporting system. Record receipt of feedback separately before closing a review. Official notifications continue independently.</p>
<h3>Reporting quality</h3><p>Completeness is the percentage of expected reports received. Timeliness is the percentage of all expected reports received on time. Both include submissions with unusable counts. Missing rows remain missing. Zero is a valid observation. The map bands are illustrative.</p>
<p>Identical duplicates count once. Conflicting submissions, negative or absent counts and deaths above cases are flagged and excluded from case and death totals. A report can have more than one flag.</p>
<h3>Population-based rates</h3><p>Weekly and cumulative rates divide usable reported cases by a population at risk, then multiply by 100,000. Denominators must match one case indicator, exact geographic scope and the entire period; source and reference year are shown. The simulation uses fictional populations of 100,000 per listed local unit. Imported reporting data requires population entries through Manage populations. Missing or invalid reports are not imputed, partial reporting is labelled, and a missing or expired denominator leaves the rate unavailable. Cumulative rates use available weeks and can include repeat episodes; they are not incidence or attack rates. Population entries remain in this tab and are not included in saved decision copies.</p>
<h3>Seasonal references and district profiles</h3><p>A district profile shows one disease by reporting week with a table and CSV export. The searchable explorer includes local units without boundaries. Seasonal references compare the same ISO week in up to five previous years. Current and historical observations require complete usable reporting and the same expected reporting-unit roster; at least three historical years are required. Three or four years are labelled a partial reference. The observed range is descriptive, not an alert threshold. The 49-week demo has insufficient seasonal history; a fictional multi-year CSV is available in the seasonal panel. <a href="SEASONAL.md">Seasonal methods</a>.</p>
<h3>Aggregate exchange exports</h3><p>DHIS2 dataValueSets exports require explicit destination metadata mappings for organisation units, data elements and category/attribute option combinations. Review missing mappings and exclusions before downloading; no server connection or upload occurs. The IDSR-oriented CSV contains weekly aggregate measures and reporting status for adaptation to the receiving programme, rather than a certified national form. <a href="INTEROPERABILITY.md">Formats and integration guide</a>.</p>
<h3>Unusual counts</h3><p>With at least five usable observations in the prior eight weeks, compare cases with their median. Flag an absolute difference above the largest of 6, four times the square root of the median plus one inside the root, and six times the median absolute deviation. These observations remain in the totals. This is an illustrative statistical check requiring expert review.</p>
<h3>Pattern monitoring</h3><p>Data quality adds a separate scan to the five standard checks shown elsewhere. Each indicator is compared with its own history in the same local unit over 8 to 12 prior weeks. A nearest-neighbor model checks whether the count and its change look unusual together. Duration rules also flag repeated positive values or disrupted reporting. Scores show how far a pattern exceeds its review threshold. Please verify these signals against source records. Original counts stay unchanged.</p>
<h3>Explainable forecasting</h3><p>For each of the next four weeks we fit a separate ridge regression with standardized inputs and a penalty of 4. The features are the last count, the one-week change, the four-week mean, the count four weeks earlier, completeness and timeliness. The contributions and training target mean give the prediction before rounding. Counts are displayed as whole numbers and percentages to one decimal. Rounded parts can differ slightly from the displayed total. Correlated features can share predictive information. Contributions do not establish causality.</p>
<p>Forecasts require at least 24 consecutive weeks, 18 usable weeks including the latest five, and variation in counts. Each usable week requires at least 60% valid reporting. At least eight usable weeks must have positive counts, including two in the latest eight weeks. Each fit needs 12 training pairs and each forecast needs at least six historical comparisons.</p>
<p>Historical tests replay eligible targets in the last 12 weeks using current revisions through each earlier reference week. Only saved forecasts preserve the estimate as issued. We compare mean absolute error with repeating the last observed count. The range extends the same distance in each direction, bounded below by zero. That distance is the absolute test error at rank 0.8 × (tests + 1), rounded up, so it covers at least 80% of past errors. Coverage of future counts is not guaranteed. In simulated checks, about 86% of later counts fell inside overall, but only about 60–65% for malaria four weeks ahead. Misses were mostly above the range while malaria was rising. The model estimates reported counts and cannot provide personal risks, causes or outbreak probabilities.</p>
<h3>Bulletins</h3><p>English and Amharic templates turn the filtered totals, coverage, area comparisons and one-week forecast into draft narratives in this browser. Monthly reporting assigns ISO weeks to the calendar month containing Thursday. Different length months are compared by weekly average. The default uses the latest complete reporting month available by the selected week. Where none is available, a partial month is labeled and excluded from comparisons.</p>
<p>Review marks apply to one language, area, indicator and period in this tab. They record checks, without authorizing publication. Check the figures and translations with a qualified reviewer. No text is sent to an external model. Nothing is published automatically.</p>
<h3>Surveillance intelligence</h3>
<p>The weekly brief uses checked English and Amharic templates. Investigate separates changes among the same reporting units from counts contributed on one side of a weekly comparison. Totals alone cannot determine why reporting changed. Standalone mortality is separate from combined case and event totals.</p>
<p>Decisions ranks review tasks with visible experimental point rules. The adaptive forecast fits a separate blend of ridge and last count at each lead. It needs six mature comparison pairs and withholds its performance summary until six historical replay tests are available. The original ridge estimates stay visible.</p>
<p>Scenario Lab tests the effect of recovered reports and corrected counts. A separate planning exercise compares models, demand and delivery delays without modifying the underlying reports. Export assumptions before changing the selection.</p>
<p>Ask EpiWatch uses a local nearest-neighbour classifier for English and Amharic investigation questions. It compares word and character TF-IDF vectors with fixed examples. Ambiguous matches fall back to the rules for aggregate queries. No external model receives your question. The assistant retrieves calculations for the selected reports and cannot diagnose a disease or issue an alert. Confirm the measure, period and area shown with the answer. Use only authorized, non-identifying aggregate inputs. Access controls in an operational system would need to be enforced by the data provider.</p>
<p>Root Cause Analysis splits the difference in reported totals into matched units, missing returns, excluded counts and schedule changes. Sensitivity checks test whether the explanation depends on a few reports. These checks cannot establish disease causes.</p><p>Nowcasting replays the reporting deadline and estimates the additional counts expected from late reports. The delay model uses earlier weeks and shows historical errors separately from observed follow-up. Use it for review only.</p><p>Compare indicators pairs weekly series to explore associations. Weather in the simulation is fictional. Correlation can reflect seasonality, population size or reporting coverage. It cannot establish that one indicator caused changes in another.</p>
<p>Resource planning can use ridge regression or repeat the latest count. Each uses its own historical errors to illustrate uncertainty. Treat estimates as scenarios for review. Model evaluation compares historical errors over the same weeks across methods and checks the performance of past uncertainty ranges. A better historical score does not guarantee future performance or change the active forecast.</p>
<p>When history permits, bulletins also use a separate model trained on earlier weeks to compare observed counts with estimates adjusted for reporting volume. We highlight weekly gaps of at least five counts and at least 5% of the unrounded estimate. This illustrative editorial rule never triggers an alert. Draft language is constrained to calculated evidence. No free-form language model or external service is used.</p>
<h3>Geography</h3><p>12 regions and two city administrations, 112 reporting groups and 1,142 local units. The map covers 111 groups and 1,120 units. Unmapped units are included in totals. Grey areas are unassigned, unmatched or outside the selected file.</p>
<p>Adapted from MalariaWatch Ethiopia. Reference boundaries from CSA and Regional BoFED via <a href="https://data.humdata.org/dataset/cod-ab-eth" target="_blank" rel="noopener">OCHA FISS on HDX</a> under <a href="https://creativecommons.org/licenses/by/3.0/igo/" target="_blank" rel="noopener">CC BY 3.0 IGO</a>. The boundaries and names shown and the designations used do not imply official endorsement or acceptance by the United Nations.</p>
<h3>Background reading</h3><p><a href="https://eweb.ephi.gov.et/wp-content/uploads/2024/08/PHEM_Guideline_Second_Edition_2023.pdf" target="_blank" rel="noopener">EPHI public health emergency management guideline</a> · <a href="https://ephi.gov.et/wp-content/uploads/2021/12/EPHI_cPHEM_Weekly_Epidemiological_Bulletin_Epi-Week-17_2022-1.pdf" target="_blank" rel="noopener">Example weekly bulletin</a></p>
<details><summary>Geographic notes and licenses</summary><pre>${esc($('#credits').content.textContent)}</pre></details>`)
}
function toast(text){$('.toast').textContent=text;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('.toast').textContent='',3200)}
async function action(a){
const [cmd,id]=a.split('-')
if(tabs.includes(a))return go(a)
switch(cmd){
case 'ixParent':area=area.slice(0,-1);return go('intelligence')
case 'briefAM':case 'briefEN':return briefToggle(a==='briefAM')
case 'briefForecast':horizon=1;return go('forecast')
case 'briefDraft':lang='both';monthly=false;windowSize=1;return go('bulletins')
case 'briefSave':return briefSave()
case 'prExport':return prExport()
case 'adviceCSV':return exportAdvice()
case 'labUse':condition=available.includes('Malaria')?'Malaria':available.find(c=>byCondition.get(c)?.kind==='condition')||condition;return go('intelligence')
case 'adviceJump':$('#advice')?.focus();return
case 'labReset':labState=null;draw();$('[data-act="labReset"]')?.focus();return
case 'labSave':return labExport()
case 'ixExport':return ixExport()
case 'registry':return registryModal()
case 'calendar':return calendarCSV()
case 'bridge':return bridgeCSV()
case 'interop':return openInteroperability()
case 'dcExport':return exportDecisions()
case 'analyze':if(!intelChoices.some(t=>t[0]===id))return;intel=id;if(view!=='intelligence')return go('intelligence');draw();$('[data-act="'+a+'"]')?.focus({preventScroll:true});return
case 'horizon':horizon=+id;draw();$('[data-act="'+a+'"]')?.focus({preventScroll:true});return
case 'exportForecast':return exportForecast()
case 'weeklyDraft':monthly=false;windowSize=1;return go('bulletins')
case 'verify':return verifyPart(a)
case 'catalog':directoryFilter=id;if(!id)queryText='';return draw()
case 'choose':case 'issues':case 'sheet':condition=catalogue[+id-1].name;windowSize=1;monthly=false;return go(cmd==='choose'?'overview':cmd==='issues'?'quality':'bulletins')
case 'directoryCSV':return exportConditions()
case 'dictionary':return dictionary()
case 'home': districtQuery='';districtPage=0;intel='ask';monthly=false;windowSize=1;horizon=1;area=[];condition=national();week=raw.weeks.at(-1);return go('overview')
case 'retryMap':boundaryError=false;$('#mapPanel').innerHTML=mapPanel();return focusMap()
case 'up':return moveMap(area.slice(0,-1))
case 'dirsort':return sortDirectory(id)
case 'reset':EpiWatchMap.reset();resetDirectorySort();districtQuery='';districtPage=0;horizon=1;area=[];condition=national();directoryFilter='';queryText='';week=raw.weeks.at(-1);resetQueue();return draw()
case 'help':return help()
case 'data':return dataModal()
case 'close':return dialog.close()
case 'prev':page--;return queue()
case 'next':page++;return queue()
case 'inspect':return inspect(+id)
case 'copy':try{await navigator.clipboard.writeText(dialog.querySelector('textarea').value);$('[data-act="copy"]').textContent='Copied'}catch{dialog.querySelector('textarea').select();$('[data-act="copy"]').textContent='Press Ctrl / ⌘ + C'}return
case 'mark':return flowReopen(+id)
case 'sourceEdit':return editSource(visible[+id])
case 'sourceList':return openSource()
case 'sourceRow':return editSource(sourceRows[+id])
case 'sourceMore':return sourceSearch(+id)
case 'sourceHistory':return showRevisions()
case 'sourceDownload':return saveRevisionLog()
case 'sourceTrace':return exportEvidence()
case 'openModule':return startModule(+id)
case 'tools':return go('tools')
case 'flag':flag=flag===id?'':id;page=0;return draw()
case 'sort':reverse=sortKey===id?!reverse:false;sortKey=id;return redrawAreas('[data-act="sort-'+id+'"]')
case 'order':reverse=!reverse;return redrawAreas('[data-act="order"]')
case 'resetQueue':resetQueue();return draw()
case 'lang':lang=id;return draw()
case 'print':await document.fonts.ready;if(view!=='bulletins'||condition===ALL)return;fitSheets();return window.print()
case 'save':{
await document.fonts.ready;if(view!=='bulletins'||condition===ALL)return;fitSheets()
const button=$('[data-act="save"]'),selection=()=>[getRevisionKey(),model.period,condition,lang,JSON.stringify(area)].join('|'),before=selection()
if(button?.disabled)return
if(button)button.disabled=true
try{
const styles=await standaloneBulletinStyles()
if(view!=='bulletins'||selection()!==before)return toast('The bulletin changed while preparing the download. Save it again.')
const html=`<!doctype html><html lang="${lang==='am'?'am':'en'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EpiWatch · ${model.period}</title><style>${styles}.verify{display:none}.checkedPrint{display:inline}body{padding:20px 0}.paper{margin:0 auto 16px;break-after:page}.paper:last-child{break-after:auto}@media print{body,.paper{padding-block:0;margin:0}.paper{padding:32px 36px}}</style><body>${$$('.paper').map(p=>{const copy=p.cloneNode(true);copy.querySelectorAll('.verify').forEach(b=>b.remove());return copy.outerHTML}).join('')}<template>${esc($('#credits').content.textContent)}</template></body></html>`
return save('bulletin-'+(monthly?'month':windowSize+'w')+'-'+lang+'.html',html,'text/html;charset=utf-8')
}catch{return toast('Bulletin download could not load its styles or fonts. Reconnect and try again.')}finally{if(button)button.disabled=false}}
case 'exportFlags':return exportQueue()
case 'summary':return exportStats()
case 'rows':return save('reports.csv','\ufeff'+Engine.csv(selectedRows(model.cutoff)))
case 'sample':return save('sample.csv','\ufeff'+Engine.csv(example()))
case 'reference':case 'varied':{
const selection=demo?{area,week,condition,view}:null
setSimulation(cmd==='varied')
dialog.close()
if(selection){area=selection.area;week=selection.week;condition=selection.condition;return go(selection.view)}
return go('overview')
}
case 'demo':setSimulation(false);dialog.close();return go('overview')
case 'load':{
const file=$('#file').files[0],msg=$('#importErr'),b=$('[data-act="load"]')
if(!file||file.size>32000000){msg.textContent='Choose a CSV of up to 32 MB.';return}
try{b.disabled=true;msg.textContent='Checking reports…';const text=await file.text();if(!dialog.open||msg!==$('#importErr'))return;const roster=$('#rosterFile')?.files?.[0]
if(roster&&roster.size>8000000)throw Error('Use a roster smaller than 8 MB.')
const schedule=roster?await roster.text():null
if(!dialog.open||msg!==$('#importErr'))return
const dataset=parseIntake(text,schedule)
setup(dataset,false);dialog.close();go('overview');toast('Local data loaded. Reload to clear.')}
catch(e){msg.textContent=e.message}finally{b.disabled=false}return}
}
}
document.addEventListener('click',e=>{
const t=e.target.closest('[data-act],[data-group],[data-week]')
if(!t)return
if(t.dataset.group!=null){moveMap([...area,model.groups[+t.dataset.group].name])}
else if(t.dataset.week){week=t.dataset.week;draw();$('.plot [data-week="'+week+'"]')?.focus({preventScroll:true})}
else action(t.dataset.act)
})
document.addEventListener('change',e=>{
const {id,value:v}=e.target
if(id==='src-week'){return openSource(v)}
else if(id==='src-status'){return toggleSourceFields()}
else if(fields.includes(id)){area=[...area.slice(0,fields.indexOf(id)),...(v?[v]:[])];districtQuery='';districtPage=0}
else if(id==='condition')condition=v
else if(id==='week')week=v
else if(id==='span'){monthly=v==='month';windowSize=monthly?1:+v}
else if(id==='month')week=v
else if(id==='flag'){flag=v;page=0;draw();return}
else if(id==='review'){review=v;page=0;queue();return}
else if(id==='areaSort'){sortKey=v;reverse=false;return redrawAreas('#areaSort')}
else if(id==='mapMetric'){mapMetric=v;return EpiWatchMap.refresh(id)}
else if(id==='trendMetric'){trendMetric=v;$('#trendPanel').innerHTML=trendPanel();EpiWatchAccessibility.refresh($('#trendPanel'));$('#trendMetric')?.focus({preventScroll:true});return}
else return
resetQueue();draw()
})
document.addEventListener('input',e=>{if(e.target.id==='src-filter')sourceSearch(0);else if(e.target.id==='findCondition'){queryText=e.target.value;filterDirectory()}else if(e.target.id==='search'){search=e.target.value;page=0;queue()}})
document.addEventListener('keydown',e=>{if(e.target.matches('[data-tip][role=button]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}})
function tip(e){
const t=e.target.closest('[data-tip]'),box=t?.closest('.chartbox,.mapbox')
if(!box)return
const tbox=box.querySelector('.tip'),rect=box.getBoundingClientRect(),r=t.getBoundingClientRect()
tbox.textContent=t.dataset.tip
const width=tbox.offsetWidth/2
tbox.style.left=Math.max(width,Math.min(rect.width-width,(e.clientX||r.x+r.width/2)-rect.x))+'px'
tbox.style.top=Math.max(24,(e.clientY||r.y+r.height/2)-rect.y-7)+'px'
}
for(const name of ['focusin','pointermove'])document.addEventListener(name,tip)
for(const name of ['focusout','pointerout'])document.addEventListener(name,e=>{if(e.target.closest('[data-tip]'))$$('.tip').forEach(t=>t.textContent='')})
window.addEventListener('resize',scale)
let offlineInfo='Offline storage is not available in this browser.', boundaryRequest=null,boundaryError=false
function offlineNote(message){
offlineInfo=message
const slot=$('#offlineInfo');if(slot)slot.textContent=message
}
async function registerPublicCache(){
if(!('serviceWorker' in navigator)||location.protocol==='file:')return
try{
offlineNote('Preparing the public simulation for offline use…')
const registration=await navigator.serviceWorker.register('./sw.js',{scope:'./'})
const pending=registration.installing||registration.waiting
if(pending)await new Promise((resolve,reject)=>{
const changed=()=>{
if(pending.state==='activated'){pending.removeEventListener('statechange',changed);resolve()}
else if(pending.state==='redundant'){pending.removeEventListener('statechange',changed);reject(Error('Offline release installation failed'))}
}
pending.addEventListener('statechange',changed);changed()
})
await navigator.serviceWorker.ready
offlineNote('Offline ready on this device. Only public assets are cached for offline use. CSV data stays in this tab. Demo reviews can be saved separately in Decisions.')
}catch{offlineNote('Offline setup unavailable. Keep this tab open or reconnect to reload.')}
}
function loadBoundaries(){
if(boundaryRequest)return
boundaryRequest=fetch('./boundaries-v1.json',{credentials:'omit'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
if(!data?.ET14?.entries)throw Error()
geometry=data
}).catch(()=>{boundaryError=true}).finally(()=>{
boundaryRequest=null
if(view!=='overview'||!area.length||area.length===3)return
const panel=$('#mapPanel');if(!panel)return
const active=panel.contains(document.activeElement),wasUp=document.activeElement?.dataset?.act==='up'
panel.innerHTML=mapPanel()
if(active)(wasUp?panel.querySelector('[data-act="up"]'):$('#mapTitle'))?.focus({preventScroll:true})
})
}
async function init(){
const response=await fetch('./directory-v1.json?v=2026-12-22-r2',{credentials:'same-origin'})
if(!response.ok)throw Error('Reporting directory unavailable')
const directory=await response.json()
if(directory.build!=='2026-12-22-r2'||!Array.isArray(directory.data)||!Array.isArray(directory.data[0]))throw Error('Reporting directory version mismatch')
;[geo,geometry,mapData]=directory.data
// Let the loading shell paint before generating and summarizing the simulation.
await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
unitList=geo.flatMap(i=>i.zones.flatMap(j=>j.units.map(k=>({region:i.name,zone:j.name,woreda:k.name}))))
setSimulation(new URLSearchParams(location.hash.split('?')[1]).get('profile')==='varied');route()
// Start public offline caching after the initial interface is usable.
if(typeof navigator!=='undefined')setTimeout(()=>{
if(typeof window.requestIdleCallback==='function')window.requestIdleCallback(()=>registerPublicCache(),{timeout:5000})
else registerPublicCache()
},1000)
const traverse=()=>{
if(location.hash==='#content')return
if(dialog.open)dialog.close()
navRouting=true
try{route()}finally{navRouting=false}
root.focus({preventScroll:true})
}
window.addEventListener('hashchange',traverse)
// Steps between imported areas share one hash, so they raise popstate only.
window.addEventListener('popstate',()=>{if(!demo&&location.hash===navHash)traverse()})
window.addEventListener('beforeunload',e=>{if(unsavedWork()){e.preventDefault();e.returnValue=''}})
}
init().catch(err=>{console.error(err);root.innerHTML='<div class="startup">EpiWatch could not start. Reload in a recent version of Chrome, Safari, Firefox or Edge.</div>'})

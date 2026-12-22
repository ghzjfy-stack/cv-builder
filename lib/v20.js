/* QuickCV v32: job-ad match — friendly + accurate.
   Old version counted frequent generic words (אגף/הכנת/בתחום) and showed a
   bare 0%. v20 identifies meaningful requirements (known skills/tools/
   domains/tasks first, heavily filtered keywords as fallback), shows the
   exact count behind the %, explains the verdict in plain language, and
   lets the user add a missing item to Skills only by confirming it is true.
   Runs in capture phase so it wins even if an old lib/v4.js survived a merge. */
(function(){
'use strict';
function $(id){return document.getElementById(id)}
function val(id){var e=$(id);return e?String(e.value||'').trim():''}
function en(){return window.QCCvLang==='en'||document.documentElement.lang==='en'}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}

/* ---------- Hebrew/English normalisation ---------- */
var FIN={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
function stem(tok){
  var t=String(tok||'').toLowerCase().replace(/[\u0591-\u05C7]/g,'');
  t=t.replace(/[ךםןףץ]/g,function(c){return FIN[c]});
  t=t.split('/')[0];
  if(t.length>=4&&t[0]==='ו')t=t.slice(1);
  if(t.length>=5&&'הבלש'.indexOf(t[0])>-1)t=t.slice(1);
  if(t.length>=4&&t[0]==='ה')t=t.slice(1);
  t=t.replace(/יים$/,'י').replace(/ים$/,'').replace(/ות$/,'').replace(/ה$/,'');
  return t;
}
function normText(s){
  var raw=String(s||'').toLowerCase().replace(/a\s*\/\s*b\s*(?:testing|tests?|experiments?)?/g,' abtesting ').replace(/\.net\b/g,' dotnet ').replace(/([a-z])\.([a-z])/g,'$1 $2').replace(/([a-z])\.([a-z])/g,'$1 $2');
  var toks=raw.replace(/[^a-z0-9+#\u0590-\u05FF]+/g,' ').split(/\s+/).filter(Boolean);
  return ' '+toks.map(stem).join(' ')+' ';
}
function phraseIn(norm,alias){
  var a=normText(alias).trim(); if(!a)return false;
  return norm.indexOf(' '+a+' ')>-1;
}

/* ---------- requirement dictionary: [he, en, aliases] ---------- */
var DICT=[
 /* finance / accounting */
 ['חשבונות השקעות','Investment accounts',['חשבונות השקעות','חשבון השקעות','investment accounts']],
 ['השקעות','Investments',['השקעות','השקעה','investments','investment']],
 ['שוק ההון','Capital markets',['שוק ההון','שוק הון','capital market','capital markets']],
 ['מכשירים פיננסיים','Financial instruments',['מכשירים פיננסיים','מכשיר פיננסי','financial instruments']],
 ['דיווחים רגולטוריים','Regulatory reporting',['דיווחים רגולטוריים','דיווח רגולטורי','דוחות רגולטוריים','רגולטוריים','רגולטורי','regulatory reporting','regulatory reports']],
 ['דוחות כספיים','Financial statements',['דוחות כספיים','דוח כספי','דיווח כספי','financial statements','financial reports']],
 ['בקרות חשבונאיות','Accounting controls',['בקרות חשבונאיות','בקרה חשבונאית','בקרות','accounting controls','internal controls']],
 ['ניתוחים פיננסיים','Financial analysis',['ניתוחים פיננסיים','ניתוח פיננסי','ניתוחים','financial analysis']],
 ['חשבונאות','Accounting',['חשבונאות','חשבונאי','חשבונאיים','accounting']],
 ['הנהלת חשבונות','Bookkeeping',['הנהלת חשבונות','מנהל חשבונות','מנהלת חשבונות','bookkeeping']],
 ['חשבות','Controllership',['חשבות','חשב','חשבת','controller']],
 ['תקציב','Budgeting',['תקציב','תקציבים','budget','budgeting']],
 ['תזרים מזומנים','Cash flow',['תזרים מזומנים','תזרים','cash flow']],
 ['גבייה','Collections',['גבייה','גביה','collections']],
 ['חשבוניות','Invoicing',['חשבוניות','חשבונית','invoices','invoicing']],
 ['שכר','Payroll',['חשבות שכר','חשב שכר','payroll']],
 ['מיסים','Tax',['מיסים','מס הכנסה','מע"מ','tax','vat']],
 ['בנקאות','Banking',['בנקאות','בנקאי','banking']],
 ['ביטוח','Insurance',['ביטוח','ביטוחים','insurance']],
 ['פנסיה','Pensions',['פנסיה','קרנות פנסיה','pension','pensions']],
 ['קופות גמל','Provident funds',['קופות גמל','קופת גמל','גמל']],
 ['קרנות השתלמות','Study funds',['קרנות השתלמות','קרן השתלמות']],
 ['ממשקים מקצועיים','Professional interfaces',['ממשקים מקצועיים','ממשקים','ממשק עם','interfaces']],
 ['רגולציה','Regulation',['רגולציה','רגולטור','regulation','compliance']],
 ['ציות','Compliance',['ציות','compliance']],
 ['ניהול סיכונים','Risk management',['ניהול סיכונים','סיכונים','risk management']],
 /* tools */
 ['Excel','Excel',['excel','אקסל']],
 ['Word','Word',['word','וורד']],
 ['PowerPoint','PowerPoint',['powerpoint','מצגות','presentation','presentations']],
 ['CRM','CRM',['crm']],
 ['SAP','SAP',['sap']],
 ['SQL','SQL',['sql']],
 ['Python','Python',['python','פייתון']],
 ['JavaScript','JavaScript',['javascript']],
 ['React','React',['react']],
 ['Node.js','Node.js',['node','node.js']],
 ['Java','Java',['java']],
 ['C#','C#',['c#']],
 ['.NET','.NET',['.net','dotnet']],
 ['HTML','HTML',['html']],
 ['CSS','CSS',['css']],
 ['Git','Git',['git','github']],
 ['TypeScript','TypeScript',['typescript']],
 ['Docker','Docker',['docker']],
 ['AWS','AWS',['aws','amazon web services']],
 ['Kubernetes','Kubernetes',['kubernetes','k8s']],
 ['Agile','Agile',['agile','scrum']],
 ['REST APIs','REST APIs',['rest api','rest apis','restful','api','apis']],
 ['Full-Stack','Full-Stack',['full-stack','full stack','fullstack']],
 ['CI/CD','CI/CD',['ci/cd','ci cd','continuous integration']],
 ['Angular','Angular',['angular']],
 ['Vue','Vue',['vue','vue.js']],
 ['PHP','PHP',['php']],
 ['WordPress','WordPress',['wordpress']],
 ['Figma','Figma',['figma']],
 ['בדיקות אוטומטיות','Automated testing',['בדיקות אוטומטיות','אוטומציית בדיקות','automated testing','automated tests','test automation','automation testing','unit tests','integration tests','e2e tests']],
 ['בדיקות A/B','A/B testing',['abtesting','בדיקות abtesting','ניסויי abtesting']],
 ['Jira','Jira',['jira']],
 ['Salesforce','Salesforce',['salesforce']],
 ['HubSpot','HubSpot',['hubspot']],
 ['Priority','Priority',['priority','פריוריטי']],
 ['חשבשבת','Hashavshevet',['חשבשבת']],
 ['Google Analytics','Google Analytics',['google analytics','אנליטיקס']],
 ['Meta Ads','Meta Ads',['meta ads','פייסבוק ממומן','קידום ממומן בפייסבוק']],
 ['Google Ads','Google Ads',['google ads','גוגל אדס']],
 ['SEO','SEO',['seo','קידום אתרים']],
 ['Power BI','Power BI',['power bi','powerbi']],
 ['Tableau','Tableau',['tableau']],
 /* sales / service / marketing */
 ['מכירות','Sales',['מכירות','מכירה','sales','selling']],
 ['יעדי מכירות','Sales targets',['יעדי מכירות','יעדים','יעד','sales targets','targets']],
 ['ניהול לקוחות','Account management',['ניהול לקוחות','ניהול תיק לקוחות','תיק לקוחות','לקוחות עסקיים','account management','key accounts']],
 ['שימור לקוחות','Customer retention',['שימור לקוחות','שימור','retention']],
 ['משא ומתן','Negotiation',['משא ומתן','negotiation']],
 ['שירות לקוחות','Customer service',['שירות לקוחות','שירות','customer service','customer support']],
 ['מוקד טלפוני','Call centre',['מוקד טלפוני','מוקד','call center','call centre']],
 ['תמיכה טכנית','Technical support',['תמיכה טכנית','תמיכה','technical support']],
 ['שיווק דיגיטלי','Digital marketing',['שיווק דיגיטלי','דיגיטל','digital marketing']],
 ['רשתות חברתיות','Social media',['רשתות חברתיות','סושיאל','social media','instagram','אינסטגרם','פייסבוק','facebook','tiktok','טיקטוק']],
 ['כתיבת תוכן','Content writing',['כתיבת תוכן','תוכן','content writing','copywriting','קופירייטינג']],
 ['קמפיינים','Campaigns',['קמפיינים','קמפיין','campaigns','campaign']],
 ['לידים','Leads',['לידים','ליד','leads']],
 ['מפת דרכים','Roadmap',['roadmap','מפת דרכים','מפת הדרכים','product roadmap']],
 ['מחקר משתמשים','User research',['user research','מחקר משתמשים','מחקר משתמש','user interviews','ראיונות משתמשים']],
 ['בעלי עניין','Stakeholders',['stakeholder','stakeholders','stakeholder management','בעלי עניין','בעלי העניין','עבודה מול בעלי עניין']],
 /* management / ops / admin */
 ['ניהול צוות','Team management',['ניהול צוות','ניהול צוותים','הובלת צוות','team management','team leadership','managing a team','led a team','team lead','lead a team']],
 ['ניהול פרויקטים','Project management',['ניהול פרויקטים','פרויקטים','project management','projects']],
 ['תפעול','Operations',['תפעול','operations']],
 ['לוגיסטיקה','Logistics',['לוגיסטיקה','logistics']],
 ['רכש','Procurement',['רכש','procurement','purchasing']],
 ['מחסן','Warehouse',['מחסן','מלאי','warehouse','inventory']],
 ['אדמיניסטרציה','Administration',['אדמיניסטרציה','מנהלה','administration','admin']],
 ['גיוס','Recruitment',['גיוס','גיוס עובדים','recruitment','hiring']],
 ['משאבי אנוש','Human resources',['משאבי אנוש','human resources','hr']],
 ['הדרכה','Training',['הדרכה','הכשרה','training','onboarding']],
 ['בקרת איכות','Quality assurance',['בקרת איכות','אבטחת איכות','qa','quality assurance']],
 ['בדיקות תוכנה','Software testing',['בדיקות תוכנה','software testing','manual testing','qa testing','בודק תוכנה','בודקת תוכנה']],
 ['פיתוח תוכנה','Software development',['פיתוח תוכנה','פיתוח','software development','development']],
 ['ניתוח נתונים','Data analysis',['ניתוח נתונים','אנליזה','data analysis','data analyst']],
 ['דוחות','Reporting',['דוחות','דיווחים','דיווח','reports','reporting']],
 ['עבודה מול ממשקים','Cross-team work',['עבודה מול ממשקים','ממשקים רבים','cross-functional']],
 ['ריבוי משימות','Multitasking',['ריבוי משימות','multitasking']],
 ['עמידה בלוחות זמנים','Meeting deadlines',['לוחות זמנים','deadlines']],
 ['תואר ראשון','Bachelor degree',['תואר ראשון','ba','b.a','bsc','b.sc','bachelor']],
 ['אנגלית','English',['אנגלית','english']],
 ['רישיון נהיגה','Driving licence',['רישיון נהיגה','driving licence','driving license']],
 ['עבודת צוות','Teamwork',['עבודת צוות','teamwork']],
 ['שירותיות','Service orientation',['שירותיות','תודעת שירות']],
 ['דיוק וסדר','Accuracy',['דייקנות','דיוק','סדר וארגון','accuracy','attention to detail']]
];
/* generic words that must never become a "requirement" */
var STOP={};
('עם של על את או גם לא יש כל מה זה זו הוא היא הם אנחנו אתם אני כי אם אבל רק כבר עוד יותר פחות מאוד בין תוך כדי לאחר לפני כאשר אשר אותו אותה אותם להם לנו לכם בהם בזה בזאת כזה כזאת '+
'דרוש דרושה דרושים משרה עבודה עובד עובדת חברה ארגון צוות תחום בתחום אגף מחלקה יחידה הנהלה מנהל מנהלת אחראי אחריות תפקיד תיאור דרישות יתרון חובה ניסיון ידע יכולת יכולות כישורים תכונות '+
'הכנת הכנה ביצוע ביצועים עבודה שוטפת שוטף שונים שונות מגוון רחב גבוהה גבוה טוב טובה מצוין מעולה חזקה חזק חשוב חשובה נדרש נדרשת נדרשים כולל כוללת במסגרת עבור למען לפי בהתאם '+
'שנים שנה חודשים ימים שעות משמרות מלאה חלקית היברידית מהבית משרד סניף אזור מרכז צפון דרום ירושלים אביב חיפה באר שבע נתניה ראשון לציון פתח תקווה רמת גן '+
'קורות חיים שלחו לשלוח מובילה מוביל טובים טובות מעולים מצוינים להגיש מועמדות פרטים נוספים לפרטים צרו קשר מייל טלפון שכר תנאים הטבות בונוסים רכב ארוחות '+
'עובדים לקוחות אנשים גורמים יחידות ממשקים מקצועיים נוספים בארגון בחברה שלנו שלכם שלהם '+
'the and for with you our are will this that from have has your work working team company role job position experience years year skills ability strong good excellent required requirements responsibilities include including '+
'please send apply application resume cv email phone salary benefits office hybrid remote full time part developer developers engineer engineers product looking seeking join growing dynamic environment opportunity opportunities candidate candidates ideal passion passionate love build building design develop developing deliver delivering drive driving ensure ensuring help helping support supporting across within using used use new key core day days week weeks month months related relevant plus bonus advantage familiarity familiar knowledge understanding exposure hands proven track record degree bachelor master advantage preferred plus').split(/\s+/).forEach(function(w){STOP[stem(w)]=1;STOP[w]=1});

/* section weight per line: requirements 3, responsibilities 2, other 1 */
function lineWeights(ad){
  var mode=1,out=[];
  String(ad).split(/\n+/).forEach(function(line){
    var l=line.trim(); if(!l)return;
    var low=l.toLowerCase();
    if(/(דרישות|תנאי סף|מה מחפשים|מה צריך|requirements|qualifications|what you.ll need|must have)/.test(low)&&l.length<60)mode=3;
    else if(/(אחריות|תיאור התפקיד|תיאור משרה|מה תעשו|מה עושים|responsibilities|what you.ll do|the role)/.test(low)&&l.length<60)mode=2;
    else if(/(על החברה|קצת עלינו|about us|about the company|מה אנחנו מציעים|תנאים והטבות)/.test(low)&&l.length<60)mode=1;
    var w=mode;
    if(/(חובה|נדרש|דרוש|must|required|essential)/.test(low))w=Math.min(3,w+1);
    out.push({text:l,w:w,bullet:/^[•\-*·]/.test(l)});
  });
  return out;
}
function extract(ad){
  var lines=lineWeights(ad);
  var fullNorm=normText(ad);
  var items=[],seen={};
  DICT.forEach(function(d){
    var best=0,freq=0;
    d[2].forEach(function(a){
      if(phraseIn(fullNorm,a)){
        freq++;
        lines.forEach(function(ln){if(phraseIn(normText(ln.text),a))best=Math.max(best,ln.w)});
      }
    });
    if(freq&&!seen[d[0]]){seen[d[0]]=1;items.push({he:d[0],en:d[1],aliases:d[2],prio:best*10+Math.min(freq,3),dict:true})}
  });
  /* drop a generic item fully contained in a specific one (השקעות inside חשבונות השקעות) */
  items=items.filter(function(it){
    return !items.some(function(o){return o!==it&&o.he.indexOf(it.he)>-1&&o.he.length>it.he.length});
  });
  /* fallback keywords only to fill up to a meaningful set */
  if(items.length<8){
    var freq={},form={},prio={},bullet={};
    lines.forEach(function(ln){
      (ln.text.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}|[\u0590-\u05FF]{4,}/g)||[]).forEach(function(raw){
        var w=raw.replace(/^[והבלש]/,'').replace(/[.\-]+$/,'');
        var st=stem(w);
        if(STOP[st]||STOP[w]||st.length<4)return;
        if(items.some(function(it){return phraseIn(normText(it.he+' '+it.en),w)}))return;
        freq[st]=(freq[st]||0)+1; form[st]=form[st]||w; prio[st]=Math.max(prio[st]||0,ln.w); if(ln.bullet)bullet[st]=1;
      });
    });
    Object.keys(freq)
      .filter(function(st){return freq[st]>=2||prio[st]>=3||(bullet[st]&&prio[st]>=2)})
      .sort(function(a,b){return (prio[b]*10+freq[b])-(prio[a]*10+freq[a])})
      .slice(0,8-items.length)
      .forEach(function(st){items.push({he:form[st],en:form[st],aliases:[form[st]],prio:prio[st]*10+Math.min(freq[st],3),dict:false})});
  }
  items.sort(function(a,b){return b.prio-a.prio});
  return items.slice(0,12);
}
function cvText(){
  return ['in-title','in-summary','in-experience','in-education','in-military','in-projects','in-certifications','in-volunteering','in-skills','in-languages'].map(val).join(' ');
}
function analyse(ad){
  var items=extract(ad),cv=normText(cvText());
  var strictText=normText(val('in-education')+' '+val('in-languages')+' '+val('in-skills')+' '+val('in-certifications'));
  items.forEach(function(it){
    var strict=/^(תואר ראשון|רישיון נהיגה|אנגלית)$/.test(it.he);
    var hay=strict?strictText:cv;
    it.have=it.aliases.some(function(a){return phraseIn(hay,a)});
  });
  var have=items.filter(function(i){return i.have}),missing=items.filter(function(i){return !i.have});
  var wTot=items.reduce(function(a,i){return a+(i.prio||10)},0),wHave=have.reduce(function(a,i){return a+(i.prio||10)},0);
  return {items:items,have:have,missing:missing,pct:wTot?Math.round(wHave/wTot*100):0};
}
window.QCJobMatchAnalyse=analyse; /* for tests */

function verdict(pct,total){
  if(en()){
    if(pct>=85)return 'Strong match — most core requirements are already in your resume.';
    if(pct>=60)return 'Good match — most of it is there, and the list below shows what is worth checking.';
    if(pct>=25)return 'Partial match — some of it is written, and the list below shows what is worth checking.';
    if(pct>0)return 'Low match for now — your resume mentions little of what this ad asks for.';
    return 'None of the core requirements appear in your resume yet. That usually means the resume targets a different field, or your real experience simply is not written there yet.';
  }
  if(pct>=85)return 'התאמה חזקה — רוב הדרישות המרכזיות כבר בקורות החיים.';
  if(pct>=60)return 'התאמה טובה — הרוב כבר שם, והרשימה למטה מראה מה כדאי לבדוק.';
  if(pct>=25)return 'התאמה חלקית — חלק כבר כתוב, והרשימה למטה מראה מה כדאי לבדוק.';
  if(pct>0)return 'התאמה נמוכה בינתיים — בקורות החיים מוזכר מעט ממה שהמודעה מבקשת.';
  return 'אף אחת מהדרישות המרכזיות לא מופיעה עדיין בקורות החיים. לרוב זה אומר שהקורות חיים מכוונים לתחום אחר, או שהניסיון האמיתי שלכם פשוט עוד לא כתוב שם.';
}
function chip(it,have){
  var label=en()?it.en:it.he;
  if(have)return '<span class="qc-match-chip is-have">✓ '+esc(label)+'</span>';
  return '<span class="qc-match-chip is-missing">'+esc(label)+
    ' <button type="button" class="qc-match-add" data-qc-add-skill="'+esc(label)+'" title="'+
    (en()?'This is true for me — add to Skills':'זה נכון לגביי — הוסיפו לכישורים')+'">+ '+(en()?'true for me':'נכון לגביי')+'</button></span>';
}
function render(ad){
  var out=$('job-match-result'); if(!out)return;
  var words=ad.split(/\s+/).filter(Boolean).length;
  if(ad.length<40||words<8){
    out.innerHTML='<div class="qc-match-note">'+(en()
      ?'Paste the description + requirements from the ad, not just the title.'
      :'הדביקו תיאור + דרישות מהמודעה, לא רק כותרת.')+'</div>';
    return;
  }
  var r=analyse(ad);
  if(r.items.length<3){
    out.innerHTML='<div class="qc-match-note">'+(en()
      ?'We could not find enough clear requirements in this text to give an honest percentage. Paste the “Requirements” part of the ad as well and try again.'
      :'לא מצאנו בטקסט הזה מספיק דרישות ברורות כדי לתת אחוז אמין. הדביקו גם את חלק “דרישות התפקיד” מהמודעה ונסו שוב.')+'</div>';
    return;
  }
  try{if(window.QCTrack)QCTrack('job_match_check',{score:r.pct,total:r.items.length})}catch(e){}
  var next=r.missing[0];
  var nextHtml=next?('<div class="qc-match-next"><b>'+(en()?'Next step:':'הצעד הבא:')+'</b> '+(en()
    ?'if you have real experience with <b>'+esc(next.en)+'</b>, add one line about it under Experience, with an example or a number. If not — do not add it.'
    :'אם יש לכם ניסיון אמיתי ב<b>'+esc(next.he)+'</b>, הוסיפו עליו שורה אחת בניסיון, עם דוגמה או מספר. אם לא — אל תוסיפו.')+'</div>'):'';
  out.innerHTML=
    '<div class="qc-match-head"><span class="qc-match-pct">'+r.pct+'%</span><span class="qc-match-count">'+
      (en()?r.have.length+' of '+r.items.length+' core requirements already in your resume'
           :r.have.length+' מתוך '+r.items.length+' דרישות מרכזיות כבר בקורות החיים')+'</span></div>'+
    '<div class="qc-match-bar" role="img" aria-label="'+r.pct+'%"><i style="width:'+r.pct+'%"></i></div>'+
    '<p class="qc-match-verdict">'+esc(verdict(r.pct,r.items.length))+'</p>'+
    (r.have.length?'<div class="qc-match-group"><b>'+(en()?'Already written:':'כבר כתוב אצלכם:')+'</b><div class="qc-match-chips">'+r.have.map(function(i){return chip(i,true)}).join('')+'</div></div>':'')+
    (r.missing.length?'<div class="qc-match-group"><b>'+(en()?'Worth checking — add only if true:':'כדאי לבדוק — הוסיפו רק אם זה נכון:')+'</b><div class="qc-match-chips">'+r.missing.map(function(i){return chip(i,false)}).join('')+'</div></div>':'')+
    nextHtml;
}
function addSkill(label){
  var el=$('in-skills'); if(!el)return;
  var cur=el.value.split(/[,;\n]+/).map(function(s){return s.trim()}).filter(Boolean);
  if(!cur.some(function(s){return s.toLowerCase()===label.toLowerCase()}))cur.push(label);
  el.value=cur.join(', ');
  try{if(window.hydrateSkillPicker)hydrateSkillPicker()}catch(e){}
  try{if(window.updateCV)updateCV()}catch(e){}
  el.dispatchEvent(new Event('input',{bubbles:true}));
  render(val('in-job-ad'));
}
function guidance(){
  var panel=$('job-match-panel'); if(!panel)return;
  var steps=panel.querySelector('.qc-match-steps');
  if(!steps){
    steps=document.createElement('ol');steps.className='qc-match-steps';
    var ta=$('in-job-ad'); if(ta)panel.insertBefore(steps,ta);
  }
  steps.innerHTML=en()
    ?'<li>Open the job ad and copy the <b>description + requirements</b>.</li><li>Paste them here (a link alone will not work).</li><li>Tap “Check match” — we will show what is already written and what to check.</li>'
    :'<li>פתחו את מודעת הדרושים והעתיקו את <b>תיאור התפקיד + הדרישות</b>.</li><li>הדביקו כאן (קישור לבד לא יעבוד).</li><li>לחצו “בדקו התאמה” — נראה מה כבר כתוב ומה כדאי לבדוק.</li>';
  var h=panel.querySelector('h3'); if(h)h.textContent=en()?'Is this job a fit?':'מתאים למשרה הזאת?';
  var tip=panel.querySelector('.v4-tip:not(#job-match-result)'); if(tip&&tip.id!=='job-match-result')tip.textContent=en()?'Paste the role description and requirements from the ad (a link alone will not work), and we will show what is already written and what is worth checking.':'הדביקו את תיאור התפקיד והדרישות מהמודעה (קישור לבד לא יעבוד), ונראה מה כבר כתוב ומה כדאי לבדוק.';
  var lbl=panel.querySelector('label[for="in-job-ad"]'); if(lbl)lbl.textContent=en()?'Job ad':'מודעת דרושים';
  var btn=$('btn-job-match'); if(btn)btn.textContent=en()?'Check match':'בדקו התאמה';
  var ta=$('in-job-ad');
  if(ta)ta.placeholder=en()
    ?'Paste here, for example:\nJob description: …\nRequirements: experience with …, knowledge of …'
    :'הדביקו כאן, למשל:\nתיאור התפקיד: …\nדרישות: ניסיון ב…, ידע ב…';
}
function boot(){
  guidance();
  document.addEventListener('click',function(e){
    var add=e.target.closest&&e.target.closest('[data-qc-add-skill]');
    if(add){e.preventDefault();addSkill(add.getAttribute('data-qc-add-skill'));return;}
    if(e.target.closest&&e.target.closest('#btn-job-match')){
      e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();
      render(val('in-job-ad'));
    }
    if(e.target.closest&&e.target.closest('.lang-chip[data-lang]'))setTimeout(function(){guidance();var out=$('job-match-result');if(out&&out.innerHTML.trim()&&val('in-job-ad'))render(val('in-job-ad'))},120);
  },true);
  var ta=$('in-job-ad');
  if(ta)ta.addEventListener('input',function(){
    var out=$('job-match-result');
    if(out&&out.innerHTML&&!out.querySelector('.qc-match-stale')){
      out.innerHTML='<div class="qc-match-note qc-match-stale">'+(en()?'The ad changed — tap “Check match” again.':'המודעה השתנתה — לחצו שוב “בדקו התאמה”.')+'</div>';
    }
  });
}
window.QCJobMatch=function(){render(val('in-job-ad'))};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

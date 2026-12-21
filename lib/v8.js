/* QuickCV v8: extra sections, import, versions, share, spell fix, photo crop, template preview, full EN UI */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
function lang(){return window.QCCvLang==='en'?'en':'he'}
function track(n,p){try{if(window.QCTrack)QCTrack(n,p||{})}catch(e){}}
var T={
he:{tools:'כלים שעוזרים להתקבל',toolsSub:'בדיקת קורות חיים קיימים כלולה בחינם: מייבאים, מקבלים ציון ומה לשפר. גם גרסה לכל משרה ובדיקת כתיב — הכול בדפדפן, הקובץ לא עולה לשרת.',
importTitle:'יש כבר קורות חיים? מייבאים אותם',importBtn:'ייבוא Word / טקסט',pasteBtn:'הדבקת טקסט',pastePh:'הדביקו כאן את טקסט קורות החיים…',importGo:'מלאו מהטקסט',
pdfNote:'קובץ PDF? פתחו אותו, העתיקו את הטקסט והדביקו כאן — או ייבאו את קובץ ה-Word. ככה הפרטים לא מתבלבלים.',
fillEmpty:'מילוי שדות ריקים בלבד',replace:'החלפת הפרטים הנוכחיים',cancel:'ביטול',found:'מצאנו: ',imported:'✓ יובא בהצלחה! הפרטים התעדכנו בתצוגה.',importNone:'לא מולא שום שדה — כל השדות כבר מלאים. לחצו ״החלפת הפרטים הנוכחיים״ כדי להחליף.',importFail:'לא הצלחנו לקרוא את הקובץ. נסו Word, טקסט, או הדבקה.',tooBig:'הקובץ גדול מדי (עד 5MB).',undo:'ביטול הייבוא',undone:'הייבוא בוטל, חזרנו לפרטים הקודמים.',
versions:'גרסה לכל משרה',versionsSub:'שומרים גרסה מותאמת לכל משרה או חברה, ועוברים ביניהן בלחיצה.',versionPh:'שם הגרסה — למשל: מכירות, חברת אלפא',saveVersion:'שמירת גרסה',load:'טעינה',del:'מחיקה',saved:'✓ הגרסה נשמרה! היא מופיעה ברשימה למטה.',loaded:'הגרסה נטענה.',noVersions:'עוד אין גרסאות שמורות.',versionLimit:'אפשר לשמור עד 10 גרסאות. מחקו גרסה ישנה.',storageFull:'אין מקום פנוי בדפדפן לשמירה. מחקו גרסה ישנה ונסו שוב.',confirmLoad:'לטעון את הגרסה? הפרטים הנוכחיים יוחלפו (אפשר לשמור אותם קודם כגרסה).',confirmDel:'למחוק את הגרסה?',
spell:'בדיקת כתיב',spellBtn:'בדקו ותקנו שגיאות נפוצות',spellOk:'לא מצאנו שגיאות נפוצות. יפה.',spellFixed:'תוקנו שגיאות נפוצות. בדקו את הטקסט לפני שליחה.',
share:'שיתוף ותזכורת',shareFriend:'שיתוף לחבר בוואטסאפ',remind:'תזכורת לעצמי בוואטסאפ',copy:'העתקת קישור',copied:'הקישור הועתק.',
projects:'פרויקטים',projectsTip:'פרויקט גמר, פרויקט אישי או בעבודה — מה עשיתם ומה יצא מזה.',projectsPh:'2024 | פרויקט גמר — אפליקציית ניהול משימות\n• בניתי ב-React, הוצג בכנס המחלקה',
certs:'הסמכות וקורסים',certsTip:'קורס, תעודה או הסמכה רלוונטית לתפקיד.',certsPh:'2024 | קורס Excel מתקדם — מכללת ...\n2023 | הסמכת ...',
vol:'התנדבות',volTip:'התנדבות מראה אחריות ויוזמה, גם בלי ניסיון בעבודה.',volPh:'2022–היום | מתנדב/ת בעמותת ...\n• הובלת פעילות שבועית ל-20 משתתפים',
photoCrop:'חיתוך תמונה חכם',zoom:'זום',posX:'ימינה / שמאלה',posY:'למעלה / למטה',smart:'מרכוז חכם',photoTip:'התמונה ממורכזת אוטומטית על הפנים. אפשר לכוון ידנית.',
preview:'תצוגה גדולה',useTpl:'השתמשו בתבנית הזו',close:'סגירה',
strip:['ייבוא Word קיים','גרסה לכל משרה','בדיקת כתיב','פרויקטים והסמכות','תצוגת תבנית גדולה'],
shareText:'בניתי קורות חיים ב-QuickCV — בעברית, בלי הרשמה, רואים תוצאה לפני שמשלמים: https://www.quickcv.co.il',
remindText:'תזכורת לעצמי: לסיים את קורות החיים ב-QuickCV ולשלוח למשרה. https://www.quickcv.co.il'},
en:{tools:'Tools that help you get hired',toolsSub:'Existing-resume check included free: import it, get a score and what to improve. Plus a version per job and spell-check — all in your browser, your file never uploads.',
importTitle:'Already have a resume? Import it',importBtn:'Import Word / text',pasteBtn:'Paste text',pastePh:'Paste your resume text here…',importGo:'Fill from text',
pdfNote:'Have a PDF? Open it, copy the text and paste it here — or import the Word file. That keeps your details accurate.',
fillEmpty:'Fill empty fields only',replace:'Replace current details',cancel:'Cancel',found:'Found: ',imported:'✓ Imported! Your details updated in the preview.',importNone:'Nothing was filled — every field already has text. Choose “Replace current details” to overwrite.',importFail:'We could not read that file. Try Word, text, or paste.',tooBig:'File is too large (up to 5MB).',undo:'Undo import',undone:'Import undone — back to your previous details.',
versions:'A version for every job',versionsSub:'Save a tailored version per job or company and switch in one click.',versionPh:'Version name — e.g. Sales, Alpha Ltd',saveVersion:'Save version',load:'Load',del:'Delete',saved:'✓ Version saved! It is in the list below.',loaded:'Version loaded.',noVersions:'No saved versions yet.',versionLimit:'Up to 10 versions. Delete an old one first.',storageFull:'No free browser storage. Delete an old version and try again.',confirmLoad:'Load this version? Current details will be replaced (save them as a version first if needed).',confirmDel:'Delete this version?',
spell:'Spell check',spellBtn:'Check & fix common typos',spellOk:'No common typos found. Nice.',spellFixed:'Common typos fixed. Review the text before sending.',
share:'Share & reminder',shareFriend:'Share with a friend on WhatsApp',remind:'Remind myself on WhatsApp',copy:'Copy link',copied:'Link copied.',
projects:'Projects',projectsTip:'Final project, personal or work project — what you did and the result.',projectsPh:'2024 | Final project — task app\n• Built in React, presented at department showcase',
certs:'Certifications & courses',certsTip:'A course, certificate or certification relevant to the role.',certsPh:'2024 | Advanced Excel course\n2023 | Certification in …',
vol:'Volunteering',volTip:'Volunteering shows responsibility and initiative, even without work experience.',volPh:'2022–Present | Volunteer at …\n• Led a weekly activity for 20 participants',
photoCrop:'Smart photo crop',zoom:'Zoom',posX:'Left / right',posY:'Up / down',smart:'Smart centre',photoTip:'The photo auto-centres on the face. Adjust manually if needed.',
preview:'Large preview',useTpl:'Use this template',close:'Close',
strip:['Import existing Word file','Version per job','Spell check','Projects & certifications','Large template preview'],
shareText:'I built my resume with QuickCV — no sign-up, see the result before paying: https://www.quickcv.co.il',
remindText:'Reminder to myself: finish my resume on QuickCV and send it. https://www.quickcv.co.il'}
};
function t(k){return (T[lang()]||T.he)[k]||k}
var FIELDS=['in-name','in-title','in-phone','in-email','in-location','in-linkedin','in-summary','in-experience','in-education','in-military','in-projects','in-certifications','in-volunteering','in-skills','in-languages','in-references','in-cl-company','in-cl-recipient','in-cl-role','in-cl-body','in-job-ad'];
function val(id){var e=$(id);return e?String(e.value||''):''}
function setVal(id,v){var e=$(id);if(!e)return;e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}
function snapshot(){var d={};FIELDS.forEach(function(id){d[id]=val(id)});d.cvLang=lang();d.layout=window.QCLayout||'';return d}
function applySnap(d,onlyEmpty){
 FIELDS.forEach(function(id){if(d[id]==null)return;if(onlyEmpty&&val(id).trim())return;setVal(id,d[id])});
 try{if(window.hydrateSkillPicker)hydrateSkillPicker()}catch(e){}
 try{if(window.hydrateLanguagePicker)hydrateLanguagePicker()}catch(e){}
 try{if(window.refreshSectionEditors)refreshSectionEditors()}catch(e){}
 if(window.updateCV)updateCV();
 try{if(window.QCDraft)QCDraft.save()}catch(e){}
}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var toastTimer=null;
function toast(msg,err){var el=$('qc-toast');if(!el){el=document.createElement('div');el.id='qc-toast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el)}el.textContent=msg;el.className='qc-toast show'+(err?' err':'');clearTimeout(toastTimer);toastTimer=setTimeout(function(){el.className='qc-toast'+(err?' err':'')},4500)}
function flashBtn(btn,label){if(!btn)return;var old=btn.textContent;btn.textContent=label;btn.classList.add('v8-btn-done');setTimeout(function(){btn.textContent=old;btn.classList.remove('v8-btn-done')},2600)}
function setStatus(id,msg,err){var el=$(id);if(el){el.textContent=msg;el.classList.toggle('err',!!err);el.classList.add('v8-status-show')}toast(msg,err)}

/* ---------- extra sections ---------- */
function extraField(id,labelKey,tipKey,phKey){
 var wrap=document.createElement('div');wrap.className='space-y-2 v8-extra';
 wrap.innerHTML='<label class="font-bold dynamic-text text-sm" for="'+id+'" data-v8-t="'+labelKey+'"></label><p class="v8-tip" data-v8-t="'+tipKey+'"></p><textarea id="'+id+'" rows="3" data-v8-ph="'+phKey+'" class="w-full studio-field bg-slate-900/60 border border-slate-600 p-2.5 text-sm rounded-lg text-white outline-none"></textarea>';
 wrap.querySelector('textarea').addEventListener('input',function(){if(window.QCDummy){QCDummy.active=false;QCDummy.dirty=true}renderExtras();if(window.updateCV)updateCV()});
 return wrap;
}
function buildExtras(){
 var ref=$('in-references');if(!ref||$('in-projects'))return;
 var anchor=ref.closest('.space-y-2')||ref.parentElement;
 [['in-volunteering','vol','volTip','volPh'],['in-certifications','certs','certsTip','certsPh'],['in-projects','projects','projectsTip','projectsPh']].forEach(function(f){
   anchor.parentNode.insertBefore(extraField(f[0],f[1],f[2],f[3]),anchor);
 });
 var main=document.querySelector('#cv-target .cv-main');var refSec=$('sec-references');
 if(main&&refSec){
  [['sec-projects','out-projects','projects'],['sec-certifications','out-certifications','certs'],['sec-volunteering','out-volunteering','vol']].forEach(function(s){
   var d=document.createElement('div');d.id=s[0];d.style.display='none';
   d.innerHTML='<h3 class="cv-section-title font-bold uppercase tracking-wider dynamic-text border-b border-slate-200 pb-1 mb-1"><span data-v8-t="'+s[2]+'"></span></h3><div id="'+s[1]+'" class="whitespace-pre-line text-slate-700"></div>';
   main.insertBefore(d,refSec);
  });
 }
 renderExtras();
 try{
  var draft=window.QCDraft&&typeof QCDraft.read==='function'?QCDraft.read():null;
  if(draft){
   ['in-projects','in-certifications','in-volunteering'].forEach(function(id){
    if(draft[id]==null)return;
    var el=$(id);if(el)el.value=draft[id];
   });
   renderExtras();
   if(window.updateCV)updateCV();
  }
 }catch(e){}
}
function renderExtras(){
 [['sec-projects','out-projects','in-projects'],['sec-certifications','out-certifications','in-certifications'],['sec-volunteering','out-volunteering','in-volunteering']].forEach(function(s){
  var sec=$(s[0]),out=$(s[1]);if(!sec||!out)return;
  var v=val(s[2]).trim();out.textContent=v;sec.style.display=v?'block':'none';
 });
}

/* ---------- tools panel ---------- */
function buildTools(){
 if($('v8-tools'))return;
 var tpl=$('templates-panel');if(!tpl)return;
 var p=document.createElement('div');p.id='v8-tools';p.className='v8-panel';
 p.innerHTML='<h3 data-v8-t="tools"></h3><p class="v8-sub" data-v8-t="toolsSub"></p>'
 +'<h3 data-v8-t="importTitle" style="font-size:.95rem"></h3>'
 +'<div class="v8-grid"><button type="button" class="v8-btn v8-btn-primary" id="v8-import-btn" data-v8-t="importBtn"></button>'
 +'<button type="button" class="v8-btn" id="v8-paste-toggle" data-v8-t="pasteBtn"></button></div>'
 +'<input type="file" id="v8-import-file" accept=".docx,.txt,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden>'
 +'<div id="v8-paste-box" hidden style="margin-top:.6rem"><textarea id="v8-paste" rows="5" class="v8-textarea" data-v8-ph="pastePh"></textarea>'
 +'<button type="button" class="v8-btn v8-btn-primary" id="v8-paste-go" data-v8-t="importGo" style="margin-top:.5rem;width:100%"></button></div>'
 +'<p class="v8-sub" data-v8-t="pdfNote"></p><div id="v8-import-actions"></div><p class="v8-status" id="v8-import-status" role="status" aria-live="polite"></p>'
 +'<hr style="border-color:#334155;margin:1rem 0"><h3 data-v8-t="versions" style="font-size:.95rem"></h3><p class="v8-sub" data-v8-t="versionsSub"></p>'
 +'<div class="v8-grid"><input id="v8-version-name" class="v8-input" data-v8-ph="versionPh"><button type="button" class="v8-btn v8-btn-primary" id="v8-version-save" data-v8-t="saveVersion"></button></div>'
 +'<div class="v8-versions" id="v8-versions"></div><p class="v8-status" id="v8-version-status" role="status" aria-live="polite"></p>'
 +'<hr style="border-color:#334155;margin:1rem 0"><h3 data-v8-t="spell" style="font-size:.95rem"></h3>'
 +'<button type="button" class="v8-btn" id="v8-spell-btn" data-v8-t="spellBtn" style="width:100%"></button><p class="v8-status" id="v8-spell-status" role="status" aria-live="polite"></p>'
 +'<hr style="border-color:#334155;margin:1rem 0"><h3 data-v8-t="share" style="font-size:.95rem"></h3>'
 +'<div class="v8-grid"><button type="button" class="v8-btn v8-btn-wa" id="v8-share" data-v8-t="shareFriend"></button>'
 +'<button type="button" class="v8-btn v8-btn-wa" id="v8-remind" data-v8-t="remind"></button>'
 +'<button type="button" class="v8-btn" id="v8-copy" data-v8-t="copy"></button></div><p class="v8-status" id="v8-share-status" role="status" aria-live="polite"></p>';
 tpl.parentNode.insertBefore(p,tpl.nextSibling);
 $('v8-import-btn').addEventListener('click',function(){$('v8-import-file').click()});
 $('v8-import-file').addEventListener('change',function(e){var f=e.target.files&&e.target.files[0];e.target.value='';if(f)importFile(f)});
 $('v8-paste-toggle').addEventListener('click',function(){var b=$('v8-paste-box');b.hidden=!b.hidden;if(!b.hidden)$('v8-paste').focus()});
 $('v8-paste-go').addEventListener('click',function(){if(!$('v8-paste').value.trim()){setStatus('v8-import-status',lang()==='en'?'Paste your resume text first.':'הדביקו קודם את טקסט קורות החיים.',true);$('v8-paste').focus();return}prepareImport(parseResumeText($('v8-paste').value),'paste')});
 $('v8-version-save').addEventListener('click',function(){saveVersion(this)});
 $('v8-spell-btn').addEventListener('click',spellFix);
 $('v8-share').addEventListener('click',function(){track('share_whatsapp');window.open('https://wa.me/?text='+encodeURIComponent(t('shareText')),'_blank','noopener')});
 $('v8-remind').addEventListener('click',function(){track('whatsapp_reminder');window.open('https://wa.me/?text='+encodeURIComponent(t('remindText')),'_blank','noopener')});
 $('v8-copy').addEventListener('click',function(){
   var done=function(){setStatus('v8-share-status','✓ '+t('copied'))};
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText('https://www.quickcv.co.il').then(done,done);else done();
 });
 renderVersions();
}
/* ---------- import ---------- */
var pendingImport=null,undoSnap=null;
function cleanText(s){return String(s||'').replace(/[\u202A-\u202E\u2066-\u2069\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/\r\n?/g,'\n').slice(0,100000)}
var HEADINGS=[
 ['in-summary',/^(תקציר|פרופיל|אודות|על עצמי|summary|profile|about|objective)(?=$|[:\s\-–—])/i],
 ['in-experience',/^(ניסיון|נסיון|תעסוקה|experience|employment|work history)(?=$|[:\s\-–—])/i],
 ['in-education',/^(השכלה|לימודים|education|studies)(?=$|[:\s\-–—])/i],
 ['in-projects',/^(פרויקטים|פרוייקטים|projects)(?=$|[:\s\-–—])/i],
 ['in-certifications',/^(הסמכות|תעודות|קורסים|certifications?|courses?|certificates?)(?=$|[:\s\-–—])/i],
 ['in-volunteering',/^(התנדבות|volunteering|volunteer)(?=$|[:\s\-–—])/i],
 ['in-military',/^(שירות צבאי|שירות לאומי|צבא|military|national service)(?=$|[:\s\-–—])/i],
 ['in-skills',/^(כישורים|מיומנויות|יכולות|skills|competencies)(?=$|[:\s\-–—])/i],
 ['in-languages',/^(שפות|languages)(?=$|[:\s\-–—])/i],
 ['in-references',/^(המלצות|ממליצים|references|referees)(?=$|[:\s\-–—])/i],
 /* Sections we do not model must STOP the previous section, not be
    swallowed by it (hobbies were landing inside Languages). */
 ['in-skills',/^(technical skills|computer skills|כישורים טכניים)(?=$|[:\s\-–—])/i],
 ['__ignore',/^(personal interests?|interests?|hobbies|hobby|תחביבים|תחומי עניין|תחומי ענין|פנאי|additional information|מידע נוסף|פרטים נוספים|declaration|הצהרה|personal details|פרטים אישיים|contact|יצירת קשר|פרטי קשר|awards?|honou?rs|פרסים|הישגים|publications|פרסומים|memberships?|חברויות|ארגונים מקצועיים|tools|כלים|technical skills|כישורים טכניים|מחשבים|computer skills|software|תוכנות)(?=$|[:\s\-–—])/i]
];
var KNOWN_LANGS=/^(עברית|אנגלית|ערבית|רוסית|צרפתית|ספרדית|גרמנית|איטלקית|אוקראינית|אמהרית|סינית|מנדרינית|יפנית|פורטוגזית|הינדי|תאילנדית|יידיש|לדינו|פולנית|רומנית|קוריאנית|טורקית|פרסית|הולנדית|שוודית|יוונית|הונגרית|צ׳כית|צ'כית|סלובקית|סלובנית|קרואטית|סרבית|בוסנית|בולגרית|וייטנאמית|פיליפינית|פינית|נורווגית|דנית|איסלנדית|אירית|גאורגית|ארמנית|בנגלית|אורדו|טמילית|טלוגו|מרטהי|פנג׳אבי|גוג׳ראטית|מלאיאלאם|קאנדה|נפאלית|סינהלית|אינדונזית|מלאית|סווהילי|אפריקאנס|אלבנית|ליטאית|לטבית|אסטונית|קטלאנית|אזרית|קזחית|אוזבקית|מונגולית|בורמזית|חמרית|לאו|שפת סימנים|hebrew|english|arabic|russian|french|spanish|german|italian|ukrainian|amharic|chinese|mandarin|japanese|portuguese|hindi|thai|yiddish|ladino|polish|romanian|korean|turkish|persian|farsi|dutch|swedish|greek|hungarian|czech|slovak|slovenian|croatian|serbian|bosnian|bulgarian|vietnamese|filipino|tagalog|finnish|norwegian|danish|icelandic|irish|georgian|armenian|bengali|urdu|tamil|telugu|marathi|punjabi|gujarati|malayalam|kannada|nepali|sinhala|indonesian|malay|swahili|afrikaans|albanian|lithuanian|latvian|estonian|catalan|azerbaijani|kazakh|uzbek|mongolian|burmese|khmer|lao|sign language)(?=$|[\s(:\-–—])/i;
function sanitizeLanguages(v){
 return String(v||'').split(/[\n,;]+/).map(function(s){return s.trim().replace(/^[•\-*·\s]+/,'')})
  .filter(function(s){return s&&KNOWN_LANGS.test(s)}).join(', ');
}
function parseResumeText(raw){
 var text=cleanText(raw);var out={};if(text.trim().length<20)return out;
 var email=text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);if(email)out['in-email']=email[0];
 var phone=text.match(/(?:\+972|0)(?:[-\s]?\d){8,9}/);if(phone)out['in-phone']=phone[0].trim();
 var li=text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/[^\s,;]+/i);if(li)out['in-linkedin']=li[0];
 var lines=text.split('\n').map(function(x){return x.trim()});
 var current=null,pre=[];
 lines.forEach(function(line){
  if(!line){if(current&&out[current])out[current]+='\n';return}
  var hit=null;
  var bare=line.replace(/^[•\-*·\s]+/,'').replace(/[:：]$/,'');
  if(bare.length<=42){for(var i=0;i<HEADINGS.length;i++){if(HEADINGS[i][1].test(bare)){hit=HEADINGS[i][0];break}}}
  /* Unknown ALL-CAPS heading (e.g. PERSONAL INTEREST) ends the section. */
  if(!hit&&current&&bare.length>=3&&bare.length<=42&&/[A-Z]/.test(bare)&&bare===bare.toUpperCase()&&!/\d/.test(bare))hit='__ignore';
  if(hit){current=hit;if(hit!=='__ignore'){if(!out[current])out[current]='';
    var inline=bare.match(/^[^:：]{2,42}[:：]\s*(.+)$/);
    if(inline&&inline[1].trim())out[current]+=(out[current]?'\n':'')+inline[1].trim();
  }return}
  if(current==='__ignore')return;
  if(current){out[current]+=(out[current]?'\n':'')+line}else pre.push(line);
 });
 var head=pre.filter(function(l){return l.indexOf('@')<0&&!/linkedin/i.test(l)&&!/(?:\+972|0)(?:[-\s]?\d){8,9}/.test(l)});
 if(head[0]&&head[0].length<=50&&head[0].split(/\s+/).length<=5&&!/\d/.test(head[0])){out['in-name']=head[0];head.shift()}
 if(head[0]&&head[0].length<=70){out['in-title']=head[0];head.shift()}
 var rest=head.join('\n').trim();
 if(rest&&!out['in-summary'])out['in-summary']=rest;
 if(out['in-languages'])out['in-languages']=sanitizeLanguages(out['in-languages']);
 delete out['__ignore'];
 Object.keys(out).forEach(function(k){out[k]=String(out[k]).trim();if(!out[k])delete out[k]});
 return out;
}
function fieldLabel(id){
 var he={'in-name':'שם','in-title':'תפקיד','in-phone':'טלפון','in-email':'אימייל','in-linkedin':'LinkedIn','in-summary':'תקציר','in-experience':'ניסיון','in-education':'השכלה','in-projects':'פרויקטים','in-certifications':'הסמכות','in-volunteering':'התנדבות','in-military':'שירות','in-skills':'כישורים','in-languages':'שפות','in-references':'המלצות'};
 var en={'in-name':'Name','in-title':'Title','in-phone':'Phone','in-email':'Email','in-linkedin':'LinkedIn','in-summary':'Summary','in-experience':'Experience','in-education':'Education','in-projects':'Projects','in-certifications':'Certifications','in-volunteering':'Volunteering','in-military':'Service','in-skills':'Skills','in-languages':'Languages','in-references':'References'};
 return (lang()==='en'?en:he)[id]||id;
}
function prepareImport(data,source){
 var st=$('v8-import-status'),box=$('v8-import-actions');if(!st)return;
 var keys=Object.keys(data||{});
 if(keys.length<2){box.innerHTML='';setStatus('v8-import-status',t('importFail'),true);return}
 pendingImport={data:data,source:source};
 setStatus('v8-import-status','✓ '+t('found')+keys.map(fieldLabel).join(' · ')+' — '+(lang()==='en'?'choose how to fill below':'בחרו למטה איך למלא'));
 box.innerHTML='<div class="v8-grid" style="margin-top:.5rem"><button type="button" class="v8-btn v8-btn-primary" id="v8-imp-empty"></button><button type="button" class="v8-btn" id="v8-imp-replace"></button><button type="button" class="v8-btn" id="v8-imp-cancel"></button></div>';
 $('v8-imp-empty').textContent=t('fillEmpty');$('v8-imp-replace').textContent=t('replace');$('v8-imp-cancel').textContent=t('cancel');
 $('v8-imp-empty').addEventListener('click',function(){doImport(true,this)});
 $('v8-imp-replace').addEventListener('click',function(){doImport(false,this)});
 $('v8-imp-cancel').addEventListener('click',function(){pendingImport=null;box.innerHTML='';setStatus('v8-import-status',lang()==='en'?'Import cancelled. Nothing changed.':'הייבוא בוטל. שום פרט לא השתנה.');});
}
function doImport(onlyEmpty,btn){
 if(!pendingImport)return;
 var data=pendingImport.data;
 var filled=Object.keys(data).filter(function(id){return !onlyEmpty||!val(id).trim()});
 if(!filled.length){setStatus('v8-import-status',t('importNone'),true);flashBtn(btn,lang()==='en'?'Nothing filled':'לא מולא כלום');return}
 undoSnap=snapshot();
 applySnap(data,onlyEmpty);renderExtras();
 filled.forEach(function(id){var e=$(id);if(e){e.classList.add('qc-filled-flash');setTimeout(function(){e.classList.remove('qc-filled-flash')},3000)}});
 track('import_cv',{source:pendingImport.source,mode:onlyEmpty?'empty':'replace'});
 pendingImport=null;
 var box=$('v8-import-actions');box.innerHTML='<button type="button" class="v8-btn" id="v8-imp-undo" style="margin-top:.5rem"></button>';
 $('v8-imp-undo').textContent=t('undo');
 $('v8-imp-undo').addEventListener('click',function(){if(undoSnap)applySnap(undoSnap,false);renderExtras();box.innerHTML='';setStatus('v8-import-status','✓ '+t('undone'))});
 var chk=window.QCStrength?QCStrength.compute():null;
 setStatus('v8-import-status',t('imported')+' ('+filled.length+' '+(lang()==='en'?'fields':'שדות')+')'+(chk?' '+(lang()==='en'?'Check included: score ':'בדיקה כלולה: ציון ')+chk.score+'/100'+(chk.missing.length?' — '+(lang()==='en'?'next: ':'הצעד הבא: ')+chk.missing[0]:'') :''));var pv=$('cv-target');if(pv&&window.innerWidth<1024)pv.scrollIntoView({behavior:'smooth',block:'start'});
}
function importFile(file){
 var st=$('v8-import-status');st.classList.remove('err');
 if(file.size>5*1024*1024){st.textContent=t('tooBig');st.classList.add('err');return}
 var name=(file.name||'').toLowerCase();
 if(/\.pdf$/i.test(name)){st.textContent=t('pdfNote');var b=$('v8-paste-box');if(b)b.hidden=false;return}
 if(/\.txt$/i.test(name)||file.type==='text/plain'){
  file.arrayBuffer().then(function(buf){
   var txt=new TextDecoder('utf-8').decode(buf);
   if((txt.match(/\uFFFD/g)||[]).length>5){try{txt=new TextDecoder('windows-1255').decode(buf)}catch(e){}}
   prepareImport(parseResumeText(txt),'txt');
  }).catch(function(){st.textContent=t('importFail');st.classList.add('err')});
  return;
 }
 if(!/\.docx$/i.test(name)||typeof JSZip==='undefined'){st.textContent=t('importFail');st.classList.add('err');return}
 file.arrayBuffer().then(function(buf){
  var bytes=new Uint8Array(buf.slice(0,4));
  if(!(bytes[0]===0x50&&bytes[1]===0x4B)){throw new Error('not zip')}
  return JSZip.loadAsync(buf);
 }).then(function(zip){
  var names=Object.keys(zip.files);if(names.length>200)throw new Error('too many');
  var entry=zip.file('word/document.xml');if(!entry)throw new Error('no doc');
  return entry.async('string');
 }).then(function(xml){
  if(xml.length>3000000||/<!DOCTYPE/i.test(xml))throw new Error('unsafe');
  var doc=new DOMParser().parseFromString(xml,'application/xml');
  var paras=doc.getElementsByTagName('w:p');var lines=[];
  for(var i=0;i<paras.length;i++){
   var ts=paras[i].getElementsByTagName('w:t');var line='';
   for(var j=0;j<ts.length;j++)line+=ts[j].textContent;
   lines.push(line);
  }
  prepareImport(parseResumeText(lines.join('\n')),'docx');
 }).catch(function(){st.textContent=t('importFail');st.classList.add('err')});
}
/* ---------- versions ---------- */
var VKEY='qc_cv_versions_v1';
function readVersions(){try{var v=JSON.parse(localStorage.getItem(VKEY)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}
function writeVersions(v){
 var list=v.slice();
 if(!list.length){try{localStorage.setItem(VKEY,'[]');return true}catch(e){return false}}
 while(list.length){
  try{localStorage.setItem(VKEY,JSON.stringify(list));v.length=0;list.forEach(function(x){v.push(x)});return true}
  catch(e){if(list.length===1)return false;list.pop()}
 }
 return false;
}
function saveVersion(btn){
 var st=$('v8-version-status');var list=readVersions();
 if(list.length>=10){setStatus('v8-version-status',t('versionLimit'),true);return}
 st.classList.remove('err');
 var name=val('v8-version-name').trim()||val('in-title').trim()||(lang()==='en'?'Version ':'גרסה ')+(list.length+1);
 list.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),name:name,at:Date.now(),draft:snapshot()});
 if(!writeVersions(list)){setStatus('v8-version-status',t('storageFull'),true);return}
 $('v8-version-name').value='';track('save_version');renderVersions(list[0].id);setStatus('v8-version-status',t('saved')+' ״'+name+'״');flashBtn(btn,lang()==='en'?'✓ Saved':'✓ נשמר');var first=document.querySelector('#v8-versions .v8-version');if(first)first.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function renderVersions(highlightId){
 var box=$('v8-versions');if(!box)return;var list=readVersions();
 if(!list.length){box.innerHTML='<p class="v8-sub">'+esc(t('noVersions'))+'</p>';return}
 box.innerHTML='';
 list.forEach(function(v){
  var row=document.createElement('div');row.className='v8-version'+(v.id===highlightId?' v8-version-new':'');
  var when=new Date(v.at).toLocaleDateString(lang()==='en'?'en-GB':'he-IL');
  row.innerHTML='<span><b></b><small></small></span><span style="display:flex;gap:.35rem"><button type="button" class="v8-btn v8-btn-primary" data-act="load"></button><button type="button" class="v8-btn" data-act="del"></button></span>';
  row.querySelector('b').textContent=v.name;row.querySelector('small').textContent=when;
  row.querySelector('[data-act=load]').textContent=t('load');row.querySelector('[data-act=del]').textContent=t('del');
  row.querySelector('[data-act=load]').addEventListener('click',function(){
   if(!window.confirm(t('confirmLoad')))return;
   applySnap(v.draft||{},false);renderExtras();setStatus('v8-version-status','✓ '+t('loaded')+' ״'+v.name+'״');track('load_version');
  });
  row.querySelector('[data-act=del]').addEventListener('click',function(){
   if(!window.confirm(t('confirmDel')))return;
   writeVersions(readVersions().filter(function(x){return x.id!==v.id}));renderVersions();setStatus('v8-version-status',lang()==='en'?'Version deleted.':'הגרסה נמחקה.');
  });
  box.appendChild(row);
 });
}
/* ---------- spell fix (known typos only, never rewrites meaning) ---------- */
var FIX={'נסיון':'ניסיון','פרוייקט':'פרויקט','פרוייקטים':'פרויקטים','אחריותת':'אחריות','מקצועיי':'מקצועי','מנוסהה':'מנוסה','השכללה':'השכלה','תפקידד':'תפקיד','קורותחיימ':'קורות חיים','אימיילל':'אימייל','טלפוןן':'טלפון',
recieve:'receive',recieved:'received',seperate:'separate',occured:'occurred',sucess:'success',manger:'manager',managment:'management',experiance:'experience',profesional:'professional',reccomend:'recommend',adress:'address',definately:'definitely',acheive:'achieve',responisble:'responsible',comunication:'communication',knowlege:'knowledge',enviroment:'environment',beleive:'believe',untill:'until',teh:'the',becuase:'because',buisness:'business',availible:'available',neccessary:'necessary',skils:'skills'};
function spellFix(){
 var changed=0;
 FIELDS.forEach(function(id){
  var e=$(id);if(!e||!e.value)return;var orig=e.value;var v=orig;
  Object.keys(FIX).forEach(function(w){
   v=v.replace(new RegExp('(^|[^\\w\\u0590-\\u05FF])'+w+'(?=$|[^\\w\\u0590-\\u05FF])','gi'),function(m,p){changed++;return p+FIX[w]});
  });
  v=v.replace(/([^\S\n]){2,}/g,' ').replace(/([\u0590-\u05FFa-zA-Z]{2,})\s+\1\b/gi,function(m,w){changed++;return w});
  if(v!==orig)setVal(id,v);
 });
 try{if(window.QCSpell)QCSpell.scanAll()}catch(e){}
 if(window.updateCV)updateCV();
 setStatus('v8-spell-status','✓ '+(changed?t('spellFixed'):t('spellOk')));
 track('spell_fix',{changed:changed>0});
}

/* ---------- smart photo crop ---------- */
var crop={z:1,x:50,y:20};
try{var savedCrop=JSON.parse(localStorage.getItem('qc_photo_crop')||'null');if(savedCrop)crop=savedCrop}catch(e){}
function applyCrop(){
 var img=$('out-photo');if(!img)return;
 img.style.objectFit='cover';img.style.objectPosition=crop.x+'% '+crop.y+'%';
 img.style.transform='scale('+crop.z+')';
 try{localStorage.setItem('qc_photo_crop',JSON.stringify(crop))}catch(e){}
}
function buildPhoto(){
 var field=$('photo-upload-field');if(!field||$('v8-photo'))return;
 var box=document.createElement('div');box.id='v8-photo';box.className='v8-photo-controls';
 box.innerHTML='<strong data-v8-t="photoCrop"></strong><p class="v8-tip" data-v8-t="photoTip"></p>'
 +'<label><span data-v8-t="zoom"></span><input type="range" id="v8-crop-z" min="1" max="2.2" step="0.05"></label>'
 +'<label><span data-v8-t="posX"></span><input type="range" id="v8-crop-x" min="0" max="100" step="1"></label>'
 +'<label><span data-v8-t="posY"></span><input type="range" id="v8-crop-y" min="0" max="100" step="1"></label>'
 +'<button type="button" class="v8-btn" id="v8-crop-smart" data-v8-t="smart" style="margin-top:.5rem;width:100%"></button>';
 field.parentNode.insertBefore(box,field.nextSibling);
 var sync=function(){$('v8-crop-z').value=crop.z;$('v8-crop-x').value=crop.x;$('v8-crop-y').value=crop.y;applyCrop()};
 $('v8-crop-z').addEventListener('input',function(){crop.z=Number(this.value);applyCrop()});
 $('v8-crop-x').addEventListener('input',function(){crop.x=Number(this.value);applyCrop()});
 $('v8-crop-y').addEventListener('input',function(){crop.y=Number(this.value);applyCrop()});
 $('v8-crop-smart').addEventListener('click',function(){smartCrop(sync)});
 sync();
 var input=$('in-photo');
 if(input)input.addEventListener('change',function(){setTimeout(function(){smartCrop(sync)},350)});
}
function smartCrop(done){
 crop={z:1.08,x:50,y:20};
 var img=$('out-photo');
 var finish=function(){if(done)done();else applyCrop();track('photo_smart_crop')};
 if(img&&img.src&&window.FaceDetector){
  try{
   new FaceDetector({fastMode:true}).detect(img).then(function(faces){
    if(faces&&faces[0]&&img.naturalWidth){
     var b=faces[0].boundingBox;
     crop.x=Math.max(0,Math.min(100,Math.round((b.x+b.width/2)/img.naturalWidth*100)));
     crop.y=Math.max(0,Math.min(100,Math.round((b.y+b.height/2)/img.naturalHeight*100)));
     crop.z=1.15;
    }
    finish();
   }).catch(finish);
   return;
  }catch(e){}
 }
 finish();
}
/* ---------- large template preview ---------- */
function buildModal(){
 if($('v8-tpl-modal'))return;
 var m=document.createElement('div');m.id='v8-tpl-modal';m.className='v8-modal';m.hidden=true;
 m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
 m.innerHTML='<div class="v8-modal-backdrop" data-v8-close></div><div class="v8-modal-card">'
 +'<button type="button" class="v8-modal-close" data-v8-close aria-label="Close">✕</button>'
 +'<h3 id="v8-tpl-title"></h3><p class="v8-sub" id="v8-tpl-sub" style="color:#475569"></p>'
 +'<div class="v8-modal-thumb" id="v8-tpl-thumb"></div>'
 +'<div class="v8-modal-actions"><button type="button" class="v8-btn v8-btn-primary" id="v8-tpl-use"></button>'
 +'<button type="button" class="v8-btn" data-v8-close id="v8-tpl-cancel"></button></div></div>';
 document.body.appendChild(m);
 m.querySelectorAll('[data-v8-close]').forEach(function(el){el.addEventListener('click',closeModal)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});
}
var modalCard=null;
function closeModal(){var m=$('v8-tpl-modal');if(m)m.hidden=true;modalCard=null}
function openPreview(card){
 buildModal();modalCard=card;
 var title=card.querySelector('.template-card-title,.home-layout-title,strong,b');
 var sub=card.querySelector('.template-card-sub,.home-layout-sub,small,p');
 $('v8-tpl-title').textContent=title?title.textContent.trim():'QuickCV';
 $('v8-tpl-sub').textContent=sub?sub.textContent.trim():'';
 var thumb=card.querySelector('.template-thumb,svg');
 var box=$('v8-tpl-thumb');box.innerHTML='';
 if(thumb)box.appendChild(thumb.cloneNode(true));
 $('v8-tpl-use').textContent=t('useTpl');$('v8-tpl-cancel').textContent=t('close');
 $('v8-tpl-use').onclick=function(){
   var use=modalCard&&modalCard.querySelector('[data-use-template]');
   closeModal();
   if(use)use.click();else if(card)card.click();
 };
 $('v8-tpl-modal').hidden=false;track('template_preview');
}
function decorateCards(root){
 (root||document).querySelectorAll('.template-card[data-example]').forEach(function(card){
  if(card.querySelector('.v8-preview-btn'))return;
  var b=document.createElement('button');b.type='button';b.className='v8-preview-btn';b.textContent=t('preview');
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();openPreview(card)});
  card.appendChild(b);
 });
 (root||document).querySelectorAll('.home-layout[data-example]').forEach(function(card){
  if(card.querySelector('.v8-preview-btn'))return;
  card.style.position='relative';
  var b=document.createElement('span');b.className='v8-preview-btn';b.setAttribute('role','button');b.setAttribute('tabindex','0');b.textContent=t('preview');
  var open=function(e){e.preventDefault();e.stopPropagation();openPreview(card)};
  b.addEventListener('click',open);
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){open(e)}});
  card.appendChild(b);
 });
}
/* ---------- home strip ---------- */
function buildStrip(){
 var layouts=document.querySelector('[data-home-templates]');
 if(!layouts||$('v8-home-strip'))return;
 var s=document.createElement('div');s.id='v8-home-strip';s.className='v8-home-strip';
 layouts.parentNode.insertBefore(s,layouts.nextSibling);renderStrip();
}
function renderStrip(){
 var s=$('v8-home-strip');if(!s)return;
 s.innerHTML=t('strip').map(function(x){return '<span>✓ '+esc(x)+'</span>'}).join('');
}
/* ---------- full EN for v4/v8 + remaining UI islands ---------- */
var UI_MAP=[
 ['התקדמות הקורות חיים','Resume progress'],['ציון ATS:','ATS score:'],['מלא דוגמה לפי התפקיד שלי:','Fill an example for my role:'],
 ['מכירות','Sales'],['הייטק','Hi-tech'],['שירות','Service'],['ללא ניסיון','No experience'],
 ['משפטים מוכנים לפי תחום','Ready-made sentences by field'],['בוחרים תחום ולוחצים על משפט כדי להוסיף לניסיון.','Pick a field and tap a sentence to add it to your experience.'],
 ['בחרו תחום','Pick a field'],['התאמה למודעת דרושים','Match to a job ad'],
 ['הדביקו מודעה ונראה אילו מילות מפתח כבר בקורות החיים ומה כדאי להוסיף — רק אם זה נכון לגביכם.','Paste a job ad and see which keywords are already in your resume and what to consider adding — only if true for you.'],
 ['בדקו התאמה','Check match'],['מכתב מקדים','Cover letter'],['· כלול במחיר','· included in the price'],['נוצר מהפרטים, אפשר לערוך.','Generated from your details, fully editable.'],
 ['חברה','Company'],['נמען','Recipient'],['משרה','Role'],['גוף המכתב','Letter body'],['צור מכתב מהקורות חיים','Generate letter from resume'],
 ['שאלות נפוצות','FAQ'],['זה מנוי?','Is it a subscription?'],['לא. 10 ₪ חד-פעמי ל-30 יום.','No. 10 ILS one-off for 30 days.'],
 ['אפשר חינם?','Is there a free option?'],['כן, PDF עם תווית QuickCV.','Yes, a PDF with a QuickCV label.'],
 ['מה אם הקובץ לא ירד?','What if the file does not download?'],['פנו אלינו ונטפל בהורדה חוזרת או בהחזר לפי מדיניות ההחזר.','Contact us and we will re-send or refund per the refund policy.'],
 ['מתאים ל-ATS?','ATS friendly?'],['מבנה נקי וקריא, בלי הבטחת קבלה לעבודה.','Clean readable structure, with no promise of getting hired.'],
 ['אפשר לערוך אחרי?','Can I edit later?'],['כן, 30 יום.','Yes, for 30 days.'],['צריך הרשמה?','Do I need to sign up?'],['לא.','No.'],
 ['מה קורה אחרי תשלום?','What happens after payment?'],['מופיע כפתור הורדה גדול, אפשר לערוך שוב או לשלוח בוואטסאפ/מייל.','A big download button appears; edit again or send by WhatsApp/email.'],
 ['תקנון','Terms'],['החזר','Refund'],['פרטיות','Privacy'],['צור קשר','Contact'],['קורות חיים לדוגמה','Resume example'],['כל התחומים','All fields'],
 ['מה מקבלים ב-10 ש"ח?','What do you get for 10 ILS?'],['✓ PDF נקי + Word','✓ Clean PDF + Word'],['✓ עריכה והורדות 30 יום','✓ Editing & downloads for 30 days'],
 ['✓ כל התבניות','✓ All templates'],['✓ מכתב מקדים','✓ Cover letter'],['✓ בדיקת התאמה למודעת דרושים','✓ Job-ad match check'],
 ['✓ ייבוא Word וגרסה לכל משרה','✓ Word import & a version per job'],
 ['הורד דוגמה חינם לראות איכות','Download a free sample'],['10 ש"ח בלבד','Only 10 ILS'],['הורדה מיידית','Instant download'],
 ['דוגמאות אמיתיות להתחלה מהירה','Real examples for a fast start'],['בוחרים תחום, הדוגמה נטענת למחולל, ומחליפים לפרטים שלכם.','Pick a field, the example loads into the builder, then make it yours.'],
 ['מפתח/ת Full-Stack','Full-Stack developer'],['פרויקטים, סטאק והישגים מדידים.','Projects, stack and measurable results.'],
 ['מנהל/ת מכירות','Sales manager'],['יעדים, CRM ותוצאות במספרים.','Targets, CRM and results in numbers.'],
 ['בוגר/ת וסטודנט/ית','Graduate & student'],['השכלה, פרויקטים וכישורים.','Education, projects and skills.'],['ערכו את הדוגמה ←','Edit this example →'],
 ['נועה כהן · Full-Stack','Noa Cohen · Full-Stack'],['בניתי מערכת ב-React ו-Node ל-40 אלף משתמשים','Built a React & Node system for 40k users'],['קיצרתי זמן טעינה ב-45%','Cut load time by 45%'],['React · Node · TypeScript · SQL','React · Node · TypeScript · SQL'],
 ['נועה כהן · מנהלת מכירות','Noa Cohen · Sales manager'],['הובלתי צוות של 12 והגדלתי יעדים ב-35%','Led a team of 12 and grew targets by 35%'],['שיפרתי שימור לקוחות מ-81% ל-92%','Improved retention from 81% to 92%'],['CRM · משא ומתן · Excel · תחזיות','CRM · Negotiation · Excel · Forecasting'],
 ['נועה כהן · בוגרת מנהל עסקים','Noa Cohen · Business graduate'],['פרויקט גמר: תוכנית שיווק עם מחקר ותקציב','Final project: marketing plan with research & budget'],['הכשרתי 30 חיילים במחזור הדרכה','Trained 30 soldiers in a training cycle'],['Excel · מצגות · עבודת צוות · אנגלית','Excel · Presentations · Teamwork · English'],
 ['לפני / אחרי','Before / after'],['לפני','Before'],['אחרי','After'],['מסמך צפוף, בלי מספרים ובלי סדר.','A cramped document, no numbers, no order.'],
 ['עבדתי במכירות וטיפלתי בלקוחות…','I worked in sales and handled customers…'],['נועה כהן · מנהלת מכירות','Noa Cohen · Sales manager'],
 ['הובלתי צוות של 12 והגדלתי יעדים ב-35%.','Led a team of 12 and grew targets by 35%.'],
 ['ניסוח חלש? נסו: הובלתי, הגדלתי, ניהלתי — והוסיפו מספר.','Weak wording? Try: led, grew, managed — and add a number.'],
 ['טיפ לתקציר: 2–3 שורות — ניסיון, חוזקה ותוצאה במספר.','Summary tip: 2–3 lines — experience, strength and a result in numbers.'],
 ['איך מורידים?','How to download?'],['חינם · PDF עם תווית QuickCV','Free · PDF with QuickCV label'],
 ['או חינם · PDF עם תווית QuickCV','Or free · PDF with QuickCV label'],['חינם עם תווית','Free with label'],
 ['נקי בלי תווית ·','Clean, no label ·'],['ל-30 יום','for 30 days'],['תשלום חד-פעמי • ללא מנוי • הורדה מיידית','One-off payment • No subscription • Instant download'],
 ['תשלום בכרטיס אשראי · 10 ₪','Pay by credit card · 10 ILS'],['תשלום ב-PayBox · 10 ₪','Pay with PayBox · 10 ILS'],
 ['שלח לעצמי במייל','Email it to myself'],['הורד Word','Download Word'],['הורד תמונה PNG','Download PNG image'],
 ['הורד מכתב מקדים','Download cover letter'],['30 יום','30 days'],['סטודנטים','Students'],['שירות לקוחות','Customer service']
,
 ['מעצב כ-250 ש"ח · אחרים מנוי חודשי · כאן חד-פעמי.','A designer costs ~250 ILS · others charge monthly · here it is one-off.']
];
var origText=new WeakMap();
function applyUiLang(){
 var en=lang()==='en';
 document.querySelectorAll('[data-v8-t]').forEach(function(el){el.textContent=t(el.getAttribute('data-v8-t'))});
 document.querySelectorAll('[data-v8-ph]').forEach(function(el){el.placeholder=t(el.getAttribute('data-v8-ph'))});
 document.querySelectorAll('.v8-preview-btn').forEach(function(b){b.textContent=t('preview')});
 renderStrip();renderVersions();renderExtras();
 var scopes=document.querySelectorAll('#studio-view .v4-panel, #home-view .home-section, #home-view .v4-trust, #home-view .home-hero-actions, #payment-modal, .home-footer, #design-panel, #details-panel .v4-tip, #btn-download-free-2, #btn-download-free-mobile');
 scopes.forEach(function(scope){
  var walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
  var node;
  while((node=walker.nextNode())){
   if(node.parentElement&&node.parentElement.closest('#cv-target,#cl-target,script,style'))continue;
   if(!origText.has(node))origText.set(node,node.nodeValue);
   var src=origText.get(node);var out=src;
   if(en){UI_MAP.slice().sort(function(a,b){return b[0].length-a[0].length}).forEach(function(pair){out=out.split(pair[0]).join(pair[1])})}
   if(node.nodeValue!==out)node.nodeValue=out;
  }
 });
 var job=$('in-job-ad');if(job)job.placeholder=en?'Paste the job ad here…':'הדביקו כאן את מודעת הדרושים…';
 document.querySelectorAll('#studio-view textarea, #studio-view input[type=text]').forEach(function(el){
  el.setAttribute('spellcheck','true');el.setAttribute('lang',en?'en':'he');
 });
}
/* ---------- boot ---------- */
function boot(){
 buildExtras();buildTools();buildPhoto();buildStrip();decorateCards();applyUiLang();applyCrop();
 var origUpdate=window.updateCV;
 if(origUpdate&&!origUpdate.__v8){
  var wrapped=function(){renderExtras();var r=origUpdate.apply(this,arguments);renderExtras();return r};
  wrapped.__v8=true;window.updateCV=wrapped;
 }
 var mo=new MutationObserver(function(muts){
  var need=false;
  muts.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&(n.classList.contains('template-card')||n.querySelector&&n.querySelector('.template-card,.home-layout')))need=true})});
  if(need)decorateCards();
 });
 mo.observe(document.body,{childList:true,subtree:true});
 var lastLang=lang();
 setInterval(function(){if(lang()!==lastLang){lastLang=lang();applyUiLang();decorateCards()}},400);
 document.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('.lang-chip'))setTimeout(applyUiLang,60);
 },true);
}
window.QCV8={parseResumeText:parseResumeText,renderExtras:renderExtras,applyUiLang:applyUiLang};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

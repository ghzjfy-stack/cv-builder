/* QuickCV v8: extra sections, import, versions, share, spell fix, photo crop, template preview, full EN UI */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
function lang(){return window.QCCvLang==='en'?'en':'he'}
function track(n,p){try{if(window.QCTrack)QCTrack(n,p||{})}catch(e){}}
var T={
he:{tools:'עוד כלים',toolsSub:'יש קורות חיים ישנים? ייבאו אותם וקבלו ציון ומה כדאי לשפר — בחינם.',
importTitle:'ייבוא קורות חיים ישנים',importBtn:'ייבוא Word או טקסט',pasteBtn:'הדבקת טקסט',pastePh:'הדביקו כאן את טקסט קורות החיים…',importGo:'מלאו מהטקסט',
pdfNote:'יש רק PDF? העתיקו את הטקסט והדביקו כאן.',
fillEmpty:'מלאו רק שדות ריקים',replace:'החליפו את הפרטים הנוכחיים',cancel:'ביטול',found:'מצאנו: ',imported:'✓ יובא. הפרטים כבר בתצוגה — עברו עליהם רגע.',importNone:'לא מילאנו כלום, כי כל השדות כבר מלאים. רוצים להחליף? לחצו ״החליפו את הפרטים הנוכחיים״.',importFail:'לא הצלחנו לקרוא את הקובץ. ודאו שזה קובץ Word ‎(.docx)‎ או טקסט, לא PDF ולא ‎.doc‎ ישן — או הדביקו את הטקסט ידנית.',tooBig:'הקובץ גדול מדי (עד 5MB).',undo:'ביטול הייבוא',undone:'הייבוא בוטל, חזרנו לפרטים הקודמים.',
versions:'גרסה לכל משרה',versionsSub:'שמרו גרסה קצת שונה לכל משרה, ועברו ביניהן בלחיצה.',versionPh:'שם הגרסה — למשל: מכירות, חברת אלפא',saveVersion:'שמרו גרסה',load:'טעינה',del:'מחיקה',saved:'✓ הגרסה נשמרה! היא מופיעה ברשימה למטה.',loaded:'הגרסה נטענה.',noVersions:'עוד אין גרסאות שמורות.',versionLimit:'אפשר לשמור עד 10 גרסאות. מחקו גרסה ישנה.',storageFull:'אין מקום פנוי בדפדפן לשמירה. מחקו גרסה ישנה ונסו שוב.',confirmLoad:'לטעון את הגרסה? הפרטים הנוכחיים יוחלפו (אפשר לשמור אותם קודם כגרסה).',confirmDel:'למחוק את הגרסה?',
spell:'בדיקת שגיאות נפוצות',spellBtn:'בדקו שגיאות נפוצות',spellOk:'לא מצאנו שגיאות נפוצות. יפה.',spellFixed:'תיקנו כמה שגיאות נפוצות. עברו על הטקסט לפני שאתם שולחים.',
share:'שיתוף ותזכורת',shareFriend:'שלחו לחבר בוואטסאפ',remind:'שלחו לעצמכם תזכורת',copy:'העתיקו קישור',copied:'הקישור הועתק.',
projects:'פרויקטים',projectsTip:'פרויקט גמר, פרויקט אישי או משהו מהעבודה — מה עשיתם ומה יצא מזה.',projectsPh:'2024 | פרויקט גמר — אפליקציית ניהול משימות\n• בניתי ב-React, הוצג בכנס המחלקה',
certs:'הסמכות וקורסים',certsTip:'קורס, תעודה או הסמכה רלוונטית לתפקיד.',certsPh:'2024 | קורס Excel מתקדם — מכללת ...\n2023 | הסמכת ...',
vol:'התנדבות',volTip:'גם התנדבות שווה מקום כאן, במיוחד אם עוד אין ניסיון בעבודה.',volPh:'2022–היום | מתנדב/ת בעמותת ...\n• הובלתי פעילות שבועית ל-20 משתתפים',
photoCrop:'כוונון תמונה',zoom:'זום',posX:'ימינה / שמאלה',posY:'למעלה / למטה',smart:'מרכז תמונה',photoTip:'אפשר להזיז ולהגדיל אם צריך.',
preview:'הגדלה',useTpl:'השתמשו בתבנית הזו',close:'סגירה',
strip:['ייבוא קורות חיים ישנים','גרסה לכל משרה','בדיקת שגיאות נפוצות','פרויקטים והסמכות','תצוגה גדולה של התבנית'],
shareText:'עשיתי קורות חיים ב-QuickCV. בעברית, בלי הרשמה, ורואים את התוצאה לפני שמשלמים: https://www.quickcv.co.il',
remindText:'תזכורת לעצמי: לסיים את קורות החיים ב-QuickCV ולשלוח למשרה. https://www.quickcv.co.il'},
en:{tools:'More tools',toolsSub:'Have an old resume? Import it and get a score and what to improve — free.',
importTitle:'Import an old resume',importBtn:'Import Word or text',pasteBtn:'Paste text',pastePh:'Paste your resume text here…',importGo:'Fill from text',
pdfNote:'Only have a PDF? Copy the text and paste it here.',
fillEmpty:'Fill empty fields only',replace:'Replace current details',cancel:'Cancel',found:'Found: ',imported:'✓ Imported. Your details are in the preview — give them a quick look.',importNone:'We didn\'t fill anything, because every field already has text. Want to replace it? Choose “Replace current details”.',importFail:'We could not read that file. Make sure it is a Word (.docx) or text file — not a PDF or an old .doc — or paste the text instead.',tooBig:'File is too large (up to 5MB).',undo:'Undo import',undone:'Import undone — back to your previous details.',
versions:'A version for every job',versionsSub:'Keep a slightly different version for each job, and switch between them in one click.',versionPh:'Version name — e.g. Sales, Alpha Ltd',saveVersion:'Save version',load:'Load',del:'Delete',saved:'✓ Version saved! It is in the list below.',loaded:'Version loaded.',noVersions:'No saved versions yet.',versionLimit:'Up to 10 versions. Delete an old one first.',storageFull:'No free browser storage. Delete an old version and try again.',confirmLoad:'Load this version? Current details will be replaced (save them as a version first if needed).',confirmDel:'Delete this version?',
spell:'Common-typo check',spellBtn:'Check common typos',spellOk:'No common typos found. Nice.',spellFixed:'We fixed a few common typos. Read through the text before you send it.',
share:'Share & reminder',shareFriend:'Send to a friend on WhatsApp',remind:'Send myself a reminder',copy:'Copy link',copied:'Link copied.',
projects:'Projects',projectsTip:'A final project, a personal project, or something from work — what you did and what came of it.',projectsPh:'2024 | Final project — task app\n• Built in React, presented at department showcase',
certs:'Certifications & courses',certsTip:'A course, certificate or certification relevant to the role.',certsPh:'2024 | Advanced Excel course\n2023 | Certification in …',
vol:'Volunteering',volTip:'Volunteering deserves a place here too, especially if you don\'t have work experience yet.',volPh:'2022–Present | Volunteer at …\n• Led a weekly activity for 20 participants',
photoCrop:'Photo adjustment',zoom:'Zoom',posX:'Left / right',posY:'Up / down',smart:'Center photo',photoTip:'Move or zoom if needed.',
preview:'Enlarge',useTpl:'Use this template',close:'Close',
strip:['Import an old resume','Version per job','Spell check','Projects & certifications','See templates large'],
shareText:'I made my resume with QuickCV. No sign-up, and you see the result before you pay: https://www.quickcv.co.il',
remindText:'Reminder to myself: finish my resume on QuickCV and send it. https://www.quickcv.co.il'}
};
function t(k){return (T[lang()]||T.he)[k]||k}
var FIELDS=['in-name','in-title','in-phone','in-email','in-location','in-linkedin','in-summary','in-experience','in-education','in-military','in-projects','in-certifications','in-volunteering','in-skills','in-languages','in-references','in-cl-company','in-cl-recipient','in-cl-role','in-cl-body','in-job-ad'];
function val(id){var e=$(id);return e?String(e.value||''):''}
function setVal(id,v){var e=$(id);if(!e)return;e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}
function snapshot(){var d={};FIELDS.forEach(function(id){d[id]=val(id)});d.cvLang=lang();d.layout=window.QCLayout||'';d.skin=window.QCSkin||'';d.example=window.QCExample||'';
 var cl=$('include-cover-letter');d.includeCoverLetter=!!(cl&&cl.checked);
 try{d.crop=JSON.parse(localStorage.getItem('qc_photo_crop')||'null')}catch(e){}
 var photo=window.QCPhotoDataUrl||'';if(photo&&photo.length<=280000)d.photo=photo;
 return d}
function applySnap(d,onlyEmpty){
 FIELDS.forEach(function(id){if(d[id]==null)return;if(onlyEmpty&&val(id).trim())return;setVal(id,d[id])});
 if(!onlyEmpty){
  if((d.cvLang==='en'||d.cvLang==='he')&&d.cvLang!==lang()&&typeof window.setCvLang==='function'){try{window.setCvLang(d.cvLang)}catch(e){}}
  if(d.example&&window.QCExample!==d.example){var card=document.querySelector('[data-example="'+d.example+'"] [data-use-template], [data-use-template][data-example="'+d.example+'"]');if(card)card.click()}
  var cl=$('include-cover-letter');if(cl&&typeof d.includeCoverLetter==='boolean'&&cl.checked!==d.includeCoverLetter){cl.checked=d.includeCoverLetter;cl.dispatchEvent(new Event('change',{bubbles:true}))}
  if(d.photo&&window.QCDraft&&QCDraft.apply)QCDraft.apply({photo:d.photo});
  if(d.crop){try{localStorage.setItem('qc_photo_crop',JSON.stringify(d.crop));crop=d.crop;applyCrop()}catch(e){}}
 }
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
 wrap.querySelector('textarea').addEventListener('input',function(){renderExtras();if(window.updateCV)updateCV()});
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
}
function renderExtras(){
 /* Keep the extra sections in the main column, before References, on
    every render. Template switches move References (and skills) between
    main and sidebar; if an extra section ever ends up outside .cv-main
    it can be clipped/hidden by rail layouts (e.g. Cobalt) even though
    the sheet has empty space. Re-parenting here is idempotent. */
 var main=document.querySelector('#cv-target .cv-main');
 var refSec=$('sec-references');
 [['sec-projects','out-projects','in-projects'],['sec-certifications','out-certifications','in-certifications'],['sec-volunteering','out-volunteering','in-volunteering']].forEach(function(s){
  var sec=$(s[0]),out=$(s[1]);if(!sec||!out)return;
  if(main&&sec.parentElement!==main){
   if(refSec&&refSec.parentElement===main)main.insertBefore(sec,refSec);
   else main.appendChild(sec);
  }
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
 +'<input type="file" id="v8-import-file" tabindex="-1" aria-hidden="true" accept=".docx,.txt,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden>'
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
 ['in-summary',/^(תקציר|פרופיל|אודותיי|אודות|על עצמי|מי אני|summary|profile|about me|about|objective|career objective|professional summary)(?=$|[:\s\-–—])/i],
 ['in-experience',/^(ניסיון|נסיון|תעסוקה|רקע מקצועי|רקע תעסוקתי|היסטוריה תעסוקתית|מקומות עבודה|work experience|professional experience|career history|employment history|experience|employment|work history|professional background)(?=$|[:\s\-–—])/i],
 ['in-education',/^(השכלה|לימודים|רקע אקדמי|education|academic background|educational background|studies)(?=$|[:\s\-–—])/i],
 ['in-projects',/^(פרויקטים|פרוייקטים|projects)(?=$|[:\s\-–—])/i],
 ['in-certifications',/^(הסמכות|תעודות|קורסים|certifications?|courses?|certificates?)(?=$|[:\s\-–—])/i],
 ['in-volunteering',/^(התנדבות|volunteering|volunteer)(?=$|[:\s\-–—])/i],
 ['in-military',/^(שירות צבאי|שירות לאומי|שירות|צבא|military service|military|national service|army service)(?=$|[:\s\-–—])/i],
 ['in-skills',/^(כישורים|מיומנויות|יכולות|שליטה בתוכנות|תוכנות|ידע במחשבים|מחשבים ותוכנות|core skills|key skills|skills|competencies|technical proficiencies)(?=$|[:\s\-–—])/i],
 ['in-languages',/^(שפות|languages)(?=$|[:\s\-–—])/i],
 ['in-references',/^(המלצות|ממליצים|references|referees)(?=$|[:\s\-–—])/i],
 ['in-education',/^(השכלה והסמכות|לימודים והסמכות|השכלה והכשרה|education and training)(?=$|[:\s\-–—])/i],
 /* Sections we do not model must STOP the previous section, not be
    swallowed by it (hobbies were landing inside Languages). */
 ['in-skills',/^(technical skills|computer skills|tools|כישורים טכניים|מיומנויות טכניות|כלים ותוכנות)(?=$|[:\s\-–—])/i],
 ['__ignore',/^(personal interests?|interests?|hobbies|hobby|תחביבים|תחומי עניין|תחומי ענין|פנאי|additional information|מידע נוסף|פרטים נוספים|declaration|הצהרה|personal details|פרטים אישיים|contact|יצירת קשר|פרטי קשר|awards?|honou?rs|פרסים|הישגים|publications|פרסומים|memberships?|חברויות|ארגונים מקצועיים|מחשבים|software)(?=$|[:\s\-–—])/i]
];
var KNOWN_LANGS=/^(עברית|אנגלית|ערבית|רוסית|צרפתית|ספרדית|גרמנית|איטלקית|אוקראינית|אמהרית|סינית|מנדרינית|יפנית|פורטוגזית|הינדי|תאילנדית|יידיש|לדינו|פולנית|רומנית|קוריאנית|טורקית|פרסית|הולנדית|שוודית|יוונית|הונגרית|צ׳כית|צ'כית|סלובקית|סלובנית|קרואטית|סרבית|בוסנית|בולגרית|וייטנאמית|פיליפינית|פינית|נורווגית|דנית|איסלנדית|אירית|גאורגית|ארמנית|בנגלית|אורדו|טמילית|טלוגו|מרטהי|פנג׳אבי|גוג׳ראטית|מלאיאלאם|קאנדה|נפאלית|סינהלית|אינדונזית|מלאית|סווהילי|אפריקאנס|אלבנית|ליטאית|לטבית|אסטונית|קטלאנית|אזרית|קזחית|אוזבקית|מונגולית|בורמזית|חמרית|לאו|שפת סימנים|hebrew|english|arabic|russian|french|spanish|german|italian|ukrainian|amharic|chinese|mandarin|japanese|portuguese|hindi|thai|yiddish|ladino|polish|romanian|korean|turkish|persian|farsi|dutch|swedish|greek|hungarian|czech|slovak|slovenian|croatian|serbian|bosnian|bulgarian|vietnamese|filipino|tagalog|finnish|norwegian|danish|icelandic|irish|georgian|armenian|bengali|urdu|tamil|telugu|marathi|punjabi|gujarati|malayalam|kannada|nepali|sinhala|indonesian|malay|swahili|afrikaans|albanian|lithuanian|latvian|estonian|catalan|azerbaijani|kazakh|uzbek|mongolian|burmese|khmer|lao|sign language)(?=$|[\s(:\-–—])/i;
function sanitizeLanguages(v){
 return String(v||'').split(/[\n,;·]+/).map(function(s){return s.trim().replace(/^[•\-*·\s]+/,'')})
  .filter(function(s){return s&&KNOWN_LANGS.test(s)}).join(', ');
}
function parseResumeText(raw){
 var text=cleanText(raw);var out={};if(text.trim().length<20)return out;
 var email=text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);if(email)out['in-email']=email[0];
 var phone=text.match(/(?:\+972|0)(?:[-\s]?\d){8,9}/);if(phone)out['in-phone']=phone[0].trim();
 var li=text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/[^\s,;]+/i);if(li)out['in-linkedin']=li[0];
 var lines=text.split('\n').map(function(x){return x.trim()});
 var current=null,pre=[],seenLines={};
 lines.forEach(function(line){
  if(!line){if(current&&out[current])out[current]+='\n';return}
  var hit=null;
  /* v114: ## = Word Heading style from the .docx extractor. */
  var styled=/^##\s+/.test(line);
  if(styled)line=line.replace(/^##\s+/,'').trim();
  var bare=line.replace(/^[•\-*·\s]+/,'').replace(/^\d{1,2}\s*[.)\-–—:]\s*/,'').replace(/[:：]$/,'').trim();
  if(styled||bare.length<=42||/^[^:：]{2,42}[:：]/.test(bare)){for(var i=0;i<HEADINGS.length;i++){if(HEADINGS[i][1].test(bare)){hit=HEADINGS[i][0];break}}}
  /* Unknown ALL-CAPS / styled heading ends the section (never swallowed). */
  if(!hit&&current&&bare.length>=3&&bare.length<=60&&((styled&&!/\d{4}/.test(bare))||(/^[A-Z][A-Z &\/'\-]{2,}$/.test(bare)&&!/\d/.test(bare))))hit='__ignore';
  if(hit){current=hit;if(hit!=='__ignore'){if(!out[current])out[current]='';
    var inline=bare.match(/^[^:：]{2,42}[:：]\s*(.+)$/);
    if(inline&&inline[1].trim())out[current]+=(out[current]?'\n':'')+inline[1].trim();
    else{
      /* v114: "שירות צבאי כמפקדת כיתה 2013-2015" — heading + content
         on one line. Short qualifiers (תעסוקתי/מקצועי) are not content. */
      var hm=bare.match(/^(תקציר|פרופיל|אודות|ניסיון|נסיון|תעסוקה|השכלה|לימודים|פרויקטים|פרוייקטים|הסמכות|קורסים|התנדבות|שירות צבאי|שירות לאומי|שירות|צבא|כישורים|מיומנויות|שפות|המלצות|summary|profile|experience|education|projects|certifications|courses|volunteering|military service|military|skills|languages|references)\s+(.+)$/i);
      if(hm&&hm[2].trim().length>10&&!/^(תעסוקתי|מקצועי|צבאי|לאומי|אקדמי|נוסף|נוספת)$/.test(hm[2].trim()))
        out[current]+=(out[current]?'\n':'')+hm[2].trim();
    }
  }return}
  if(current==='__ignore')return;
  /* v114: the same line never lands in two sections (textbox duplicates
     and mis-sectioned bullets were filling degree + military role). */
  var lineKey=line.replace(/^[•\-*·\s]+/,'').trim();
  if(lineKey.length>=12){if(seenLines[lineKey])return;seenLines[lineKey]=1}
  if(current){out[current]+=(out[current]?'\n':'')+line}else pre.push(line);
 });
 var nameM=text.match(/(?:^|\n)\s*(?:שם מלא|שם|name)\s*[:：]\s*([^\n,|]{2,50})/i);
 if(nameM&&!/\d/.test(nameM[1]))out['in-name']=nameM[1].trim();
 var titleM=text.match(/(?:^|\n)\s*(?:תפקיד מבוקש|תפקיד|משרה מבוקשת|desired position|position|title)\s*[:：]\s*([^\n,|]{2,70})/i);
 if(titleM)out['in-title']=titleM[1].trim();
 var locM=text.match(/(?:מקום מגורים|מגורים|כתובת|עיר|יישוב|ישוב|location|address|city)\s*[:：]\s*([^\n,|]{2,40})/i);
 if(locM)out['in-location']=locM[1].trim();
 var CITIES=/^(תל אביב|ירושלים|חיפה|ראשון לציון|פתח תקווה|אשדוד|נתניה|באר שבע|חולון|בני ברק|רמת גן|אשקלון|רחובות|בת ים|הרצליה|כפר סבא|חדרה|מודיעין|לוד|רמלה|רעננה|נהריה|בית שמש|אילת|עכו|טבריה|קרית גת|tel aviv|jerusalem|haifa|modiin|herzliya|ra'anana|netanya|ashdod|beersheba)(\s|$|[,|])/i;
 if(!out['in-location']){for(var li2=0;li2<Math.min(pre.length,6);li2++){var cm=pre[li2].match(CITIES);if(cm&&pre[li2].indexOf(cm[0])<3){out['in-location']=cm[1];break}}}
 if(!out['in-location']){var cityAny=new RegExp('(?:^|[|·,\\s])('+CITIES.source.slice(2,CITIES.source.indexOf(')\\s'))+')(?:$|[|·,\\s])','i');
  for(var li3=0;li3<Math.min(lines.length,8);li3++){var cm2=lines[li3].match(cityAny);if(cm2){out['in-location']=cm2[1];break}}}
 var head=pre.filter(function(l){return l.indexOf('@')<0&&!/linkedin/i.test(l)&&!/(?:\+972|0)(?:[-\s]?\d){8,9}/.test(l)&&!/^(שם מלא|שם|תפקיד מבוקש|תפקיד|משרה מבוקשת|name|title|position)\s*[:：]/i.test(l)});
 if(!out['in-name']&&head[0]&&head[0].length<=50&&head[0].split(/\s+/).length<=5&&!/\d/.test(head[0])){out['in-name']=head[0];head.shift()}
 else if(out['in-name']&&head[0]===out['in-name'])head.shift();
 /* Drop contact/city/date lines from the head so they never become the title. */
 head=head.filter(function(l){
   if(!out['in-location']&&CITIES.test(l)&&l.length<=40){out['in-location']=l.split(/[|,]/)[0].trim();return false}
   if(/^(מקום מגורים|מגורים|כתובת|עיר|יישוב|ישוב|location|address|city)\s*[:：]/i.test(l))return false;
   return true;
 });
 if(!out['in-title']&&head[0]&&head[0].length<=70&&!/\d{4}/.test(head[0])){out['in-title']=head[0];head.shift()}
 else if(out['in-title']&&head[0]===out['in-title'])head.shift();
 var rest=head.join('\n').trim();
 if(rest){
   /* No headings at all: dated lines are experience, the rest is summary.
      Import must never degrade to name-only. */
   var expLines=[],sumLines=[],eduLines=[],milLines=[],skillLines=[];
   head.forEach(function(l){
     if(/תואר|אוניברסיט|מכלל|בגרות|הנדסאי|B\.?A\.?|M\.?A\.?|B\.?Sc|M\.?Sc|university|college|degree/i.test(l))eduLines.push(l);
     else if(/שירות צבאי|שירות לאומי|חיל האוויר|חיל הים|מפקד|לוחם|מילואים|צה.?ל|military|army/i.test(l))milLines.push(l);
     else if((l.match(/,/g)||[]).length>=3&&!/\b(19|20)\d{2}\b/.test(l))skillLines.push(l);
     else if(/\b(19|20)\d{2}\b/.test(l))expLines.push(l);
     else sumLines.push(l);
   });
   if(expLines.length&&!out['in-experience'])out['in-experience']=expLines.join('\n');
   else if(expLines.length)sumLines=sumLines.concat(expLines);
   if(eduLines.length&&!out['in-education'])out['in-education']=eduLines.join('\n');
   else if(eduLines.length)sumLines=sumLines.concat(eduLines);
   if(milLines.length&&!out['in-military'])out['in-military']=milLines.join('\n');
   else if(milLines.length)sumLines=sumLines.concat(milLines);
   if(skillLines.length&&!out['in-skills'])out['in-skills']=skillLines.join('\n');
   else if(skillLines.length)sumLines=sumLines.concat(skillLines);
   if(sumLines.length&&!out['in-summary'])out['in-summary']=sumLines.join('\n');
 }
 ['in-summary','in-experience','in-education','in-military','in-skills'].forEach(function(k){
   if(!out[k])return;
   out[k]=out[k].split('\n').filter(function(l){
     var s=l.trim();if(!s)return true;
     if(/^(טלפון|נייד|אימייל|מייל|phone|mobile|email|e-mail)\s*[:：]/i.test(s))return false;
     if(s.indexOf('@')>=0&&s.length<=60)return false;
     return true;
   }).join('\n');
 });
 /* v114: a tools list swallowed by the previous section moves to skills. */
 ['in-military','in-education'].forEach(function(k){
   if(!out[k]||out['in-skills'])return;
   var kept=[];
   out[k].split('\n').forEach(function(l){
     if((l.match(/,/g)||[]).length>=3&&/[A-Za-z]{3,}/.test(l)&&!/\b(19|20)\d{2}\b/.test(l))out['in-skills']=l.trim();
     else kept.push(l);
   });
   out[k]=kept.join('\n');
 });
 if(out['in-languages'])out['in-languages']=sanitizeLanguages(out['in-languages']);
 delete out['__ignore'];
 Object.keys(out).forEach(function(k){out[k]=String(out[k]).trim();if(!out[k])delete out[k]});
 return out;
}
try{window.QCImportParse=parseResumeText}catch(e){}
function fieldLabel(id){
 var he={'in-name':'שם','in-title':'תפקיד','in-phone':'טלפון','in-email':'אימייל','in-linkedin':'LinkedIn','in-location':'מיקום','in-summary':'תקציר','in-experience':'ניסיון','in-education':'השכלה','in-projects':'פרויקטים','in-certifications':'הסמכות','in-volunteering':'התנדבות','in-military':'שירות','in-skills':'כישורים','in-languages':'שפות','in-references':'המלצות'};
 var en={'in-name':'Name','in-title':'Title','in-phone':'Phone','in-email':'Email','in-linkedin':'LinkedIn','in-location':'Location','in-summary':'Summary','in-experience':'Experience','in-education':'Education','in-projects':'Projects','in-certifications':'Certifications','in-volunteering':'Volunteering','in-military':'Service','in-skills':'Skills','in-languages':'Languages','in-references':'References'};
 return (lang()==='en'?en:he)[id]||id;
}
function prepareImport(data,source){
 var st=$('v8-import-status'),box=$('v8-import-actions');if(!st)return;
 var keys=Object.keys(data||{});
 if(keys.length<2){box.innerHTML='';setStatus('v8-import-status',lang()==='en'?'We read the file but found too little we could place (name, contact, experience…). Check the file has selectable text, or paste the text instead.':'קראנו את הקובץ אבל מצאנו מעט מדי שאפשר למקם (שם, פרטי קשר, ניסיון…). ודאו שיש בקובץ טקסט שאפשר לסמן, או הדביקו את הטקסט ידנית.',true);return}
 pendingImport={data:data,source:source};
 setStatus('v8-import-status','✓ '+t('found')+keys.map(fieldLabel).join(' · ')+' — '+(lang()==='en'?'choose how to fill below':'בחרו למטה איך למלא'));
 box.innerHTML='<div class="v8-grid" style="margin-top:.5rem"><button type="button" class="v8-btn v8-btn-primary" id="v8-imp-empty"></button><button type="button" class="v8-btn" id="v8-imp-replace"></button><button type="button" class="v8-btn" id="v8-imp-cancel"></button></div>';
 $('v8-imp-empty').textContent=t('fillEmpty');$('v8-imp-replace').textContent=t('replace');$('v8-imp-cancel').textContent=t('cancel');
 $('v8-imp-empty').addEventListener('click',function(){doImport(true,this)});
 $('v8-imp-replace').addEventListener('click',function(){doImport(false,this)});
 $('v8-imp-cancel').addEventListener('click',function(){pendingImport=null;box.innerHTML='';setStatus('v8-import-status',lang()==='en'?'Import cancelled. Nothing changed.':'ביטלתם את הייבוא. שום דבר לא השתנה.');});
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
 setStatus('v8-import-status',t('imported')+' ('+filled.length+' '+(lang()==='en'?'fields':'שדות')+')'+(chk?' '+(lang()==='en'?'Your score: ':'הציון שלכם: ')+chk.score+'/100'+(chk.missing.length?' — '+(lang()==='en'?'next: ':'הצעד הבא: ')+chk.missing[0]:'') :''));var pv=$('cv-target');if(pv&&window.innerWidth<1024)pv.scrollIntoView({behavior:'smooth',block:'start'});
}
function importFile(file){
 var st=$('v8-import-status');st.classList.remove('err');
 if(typeof JSZip==='undefined'&&window.QCLoadVendor){st.textContent=lang()==='en'?'Loading…':'טוענים…';window.QCLoadVendor().then(function(){importFile(file)},function(){st.textContent=t('importFail');st.classList.add('err')});return}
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
  var parts=[entry.async('string')];
  names.filter(function(n){return /^word\/(header|footer)\d*\.xml$/.test(n)}).sort().forEach(function(n){parts.push(zip.file(n).async('string'))});
  return Promise.all(parts).then(function(xs){return xs.join('\n<!--qc-part-->\n')});
 }).then(function(xml){
  if(xml.length>3000000||/<!DOCTYPE/i.test(xml))throw new Error('unsafe');
  var doc=new DOMParser().parseFromString(xml,'application/xml');
  var paras=doc.getElementsByTagName('w:p');var lines=[];
  for(var i=0;i<paras.length;i++){
   var ts=paras[i].childNodes;var line='';
   (function walk(nodes){for(var j=0;j<nodes.length;j++){var n=nodes[j];
     if(n.nodeName==='w:t')line+=n.textContent;
     else if(n.nodeName==='w:tab')line+=' | ';
     else if(n.nodeName==='w:br')line+=' ';
     else if(n.nodeName==='w:pPr')continue;
     else if(n.childNodes&&n.childNodes.length)walk(n.childNodes);}})(ts);
   line=line.replace(/\s*\|\s*$/,'').trim();
   /* v114: Word structure tells us what a line IS — Heading style =>
      section heading (##), numbering/List style => bullet. Without
      this, bullets lost their marker and filled the wrong fields. */
   var pPr=paras[i].getElementsByTagName('w:pPr')[0];
   var styleEl=pPr?pPr.getElementsByTagName('w:pStyle')[0]:null;
   var style=styleEl?(styleEl.getAttribute('w:val')||''):'';
   var isList=!!(pPr&&pPr.getElementsByTagName('w:numPr')[0])||/list/i.test(style);
   if(line&&/^(heading|title|subtitle)/i.test(style.replace(/\s+/g,'')))line='## '+line;
   else if(line&&isList&&!/^[•\-*·]/.test(line))line='• '+line;
   if(line&&lines.length&&lines[lines.length-1]===line)continue;
   lines.push(line);
  }
  prepareImport(parseResumeText(lines.join('\n')),'docx');
 }).catch(function(){st.textContent=t('importFail');st.classList.add('err')});
}
/* ---------- versions ---------- */
var VKEY='qc_cv_versions_v1';
function readVersions(){try{var v=JSON.parse(localStorage.getItem(VKEY)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}
var lastDroppedVersions=0;
function writeVersions(v){
 var list=v.slice();lastDroppedVersions=0;
 if(!list.length){try{localStorage.setItem(VKEY,'[]');return true}catch(e){return false}}
 while(list.length){
  try{localStorage.setItem(VKEY,JSON.stringify(list));v.length=0;list.forEach(function(x){v.push(x)});return true}
  catch(e){if(list.length===1)return false;list.pop();lastDroppedVersions++}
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
 var preview=[];
 FIELDS.forEach(function(id){var e=$(id);if(!e||!e.value)return;Object.keys(FIX).forEach(function(w){
   if(new RegExp('(^|[^\\w\\u0590-\\u05FF])'+w+'(?=$|[^\\w\\u0590-\\u05FF])','i').test(e.value)&&preview.indexOf(w+' → '+FIX[w])<0)preview.push(w+' → '+FIX[w]);
 });});
 if(preview.length&&!window.confirm((lang()==='en'?'Fix these common typos?\n':'לתקן את השגיאות הנפוצות האלה?\n')+preview.slice(0,12).join('\n')+(preview.length>12?'\n…':''))){
   setStatus('v8-spell-status',lang()==='en'?'Nothing changed.':'שום דבר לא שונה.');return;
 }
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
 /* v42: sliders only make sense with a photo actually present, and only
    on templates that show the photo field at all. Hidden until then. */
 box.hidden=true;box.setAttribute('aria-hidden','true');
 function hasPhoto(){
  if(window.QCPhotoDataUrl)return true;
  var img=$('out-photo');
  if(img&&!img.hidden&&img.getAttribute('src'))return true;
  var inp=$('in-photo');
  return !!(inp&&inp.files&&inp.files.length);
 }
 function syncPhotoControls(){
  if(window.syncPhotoBlockVisibility)window.syncPhotoBlockVisibility();
  var show=hasPhoto()&&!window.QCPhotoHidden&&!field.hidden&&!field.classList.contains('is-photo-disabled');
  box.hidden=!show;box.setAttribute('aria-hidden',show?'false':'true');
 }
 window.QCSyncPhotoControls=syncPhotoControls;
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
 sync();syncPhotoControls();
 var input=$('in-photo');
 if(input)input.addEventListener('change',function(){syncPhotoControls();setTimeout(function(){syncPhotoControls();smartCrop(sync)},350)});
 /* Photo can arrive/leave without the file input: draft/version restore
    sets out-photo src, clearPhoto/reset removes it, template switch
    toggles the upload field. Watch those instead of polling. */
 if(window.MutationObserver){
  var mo=new MutationObserver(syncPhotoControls);
  var imgEl=$('out-photo');
  if(imgEl)mo.observe(imgEl,{attributes:true,attributeFilter:['src','hidden']});
  mo.observe(field,{attributes:true,attributeFilter:['hidden','class']});
 }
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
 ['כמה כבר מוכן','How much is ready'],['ציון קריאות:','Readability score:'],['התחילו מדוגמה לפי התפקיד:','Start from an example for your role:'],
 ['מכירות','Sales'],['הייטק','Hi-tech'],['שירות','Service'],['ללא ניסיון','No experience'],
 ['משפטים מוכנים לפי תחום','Ready-made sentences by field'],['בחרו תחום ולחצו על משפט כדי להוסיף אותו לניסיון.','Pick a field and tap a sentence to add it to your experience.'],
 ['בחרו תחום','Pick a field'],['התאמה למודעת דרושים','Match to a job ad'],['מתאים למשרה הזאת?','Right for this job?'],
 ['הדביקו את המודעה, לא קישור','Paste the role description and requirements from the ad (a link alone won\'t work), and we\'ll show what\'s already covered and what to check.'],
 ['הדביקו מודעה אחת שאתם רוצים להגיש אליה, ונראה מה כבר כתוב אצלכם ומה כדאי לבדוק. האחוז הוא לפי הדרישות המרכזיות שזיהינו במודעה.','Paste one ad you want to apply to, and we will show what is already written and what to check. The percentage is based on the core requirements we found in the ad.'],
 ['הדביקו מודעת דרושים ונראה מה כבר כתוב אצלכם ומה אולי חסר. תוסיפו רק מה שנכון לגביכם.','Paste a job ad and we\'ll show what\'s already in your resume and what might be missing. Add only what\'s true for you.'],
 ['בדקו התאמה','Check match'],['מודעת דרושים','Job ad'],['מתאים למשרה הזאת?','Right for this job?'],['מכתב מקדים','Cover letter'],['תצוגה חינם, מכתב מלא ונקי ב-10 ש״ח','Free preview, full clean letter for 10 NIS'],['נכין אותו מהפרטים שכתבתם. אפשר לערוך הכול.','We\'ll draft it from what you\'ve written. You can edit everything.'],
 ['חברה','Company'],['נמען','Recipient'],['משרה','Role'],['גוף המכתב','Letter body'],['הכינו מכתב מהפרטים שלי','Draft a letter from my details'],
 ['שואלים אותנו הרבה','Questions we get a lot'],['זה מנוי?','Is it a subscription?'],['לא, אין מנוי. משלמים 10 ש״ח פעם אחת, וזה פתוח ל-30 יום.','No, there\'s no subscription. You pay 10 NIS once, and it stays open for 30 days.'],
 ['אפשר חינם?','Is there a free option?'],['כן. התצוגה חינם. ההורדה הנקייה ב-10 ש״ח ל-30 יום.','Yes. The preview is free. The clean download is 10 NIS for 30 days.'],
 ['מה אם הקובץ לא ירד?','What if the file does not download?'],['כתבו לנו. נשלח את הקובץ שוב, ואם זה לא מסתדר — תקבלו החזר.','Write to us. We\'ll send the file again, and if that doesn\'t work out, you\'ll get a refund.'],
 ['מתאים ל-ATS?','ATS friendly?'],['המבנה פשוט וקריא לאדם. ה-PDF הוא תמונה של העמוד, לכן להגשה במערכת סינון (ATS) מומלץ להוריד את גרסת ה-Word — בה הטקסט ניתן לקריאה ממוחשבת. זה לא מבטיח שתתקבלו — אף אחד לא יכול להבטיח את זה.','The layout is simple and readable for a person. The PDF is an image of the page, so for a screening system (ATS) download the Word version — its text is machine-readable. That doesn\'t promise you\'ll get the job — nobody can promise that.'],
 ['אפשר לערוך אחרי?','Can I edit later?'],['כן, במשך 30 יום מהתשלום, באותו מכשיר ובאותו דפדפן. החלפתם מכשיר או מחקתם נתוני דפדפן? כתבו לנו בוואטסאפ עם קוד ההזמנה והטלפון, ונשחזר את הגישה.','Yes, for 30 days after paying, on the same device and browser. Switched devices or cleared browser data? Message us on WhatsApp with your order code and phone, and we will restore access.'],['צריך הרשמה?','Do I need to sign up?'],['לא. מתחילים מיד, בלי שם משתמש וסיסמה.','No. Start right away, no username or password.'],
 ['מה קורה אחרי תשלום?','What happens after payment?'],['אחרי אישור התשלום — בדרך כלל תוך דקות בשעות הפעילות — ההורדה נפתחת לבד. לא נפתח? כתבו לנו בוואטסאפ עם קוד ההזמנה.','After payment is approved — usually within minutes during working hours — the download opens on its own. Did not open? Message us on WhatsApp with your order code.'],
 ['החזר אם הקובץ לא ירד','Refund if the file does not download'],['תקנון','Terms'],['החזר','Refund'],['פרטיות','Privacy'],['צור קשר','Contact'],['קורות חיים לדוגמה','Resume example'],['כל התחומים','All fields'],
 ['מה מקבלים ב-10 ש״ח?','What do you get for 10 NIS?'],['✓ PDF נקי + Word','✓ Clean PDF + Word'],['✓ עריכה והורדות 30 יום','✓ Editing & downloads for 30 days'],
 ['✓ כל התבניות','✓ All templates'],['✓ מכתב מקדים בלי סימן מים','✓ Cover letter, watermark-free'],['✓ בדיקת התאמה למודעת דרושים','✓ Job-ad match check'],
 ['✓ ייבוא Word וגרסה לכל משרה','✓ Word import & a version per job'],
 ['ראו דוגמה חינם','See a free sample'],['תצוגה חינם • הורדה נקייה ב-10 ש״ח ל-30 יום • בלי מנוי','Free preview • Clean download 10 NIS / 30 days • No subscription'],['בלי מנוי','No subscription'],
 ['דוגמאות מוכנות להתחלה','Ready examples to start from'],['בחרו תחום, תראו דוגמה מוכנה, ואז החליפו לפרטים שלכם.','Pick a field, look at a ready example, then swap in your own details.'],
 ['מפתח/ת Full-Stack','Full-Stack developer'],['פרויקטים ותוצאות במספרים.','Projects and results in numbers.'],
 ['מנהל/ת מכירות','Sales manager'],['יעדים, CRM ותוצאות במספרים.','Targets, CRM and results in numbers.'],
 ['בוגר/ת וסטודנט/ית','Graduate & student'],['גם בלי ניסיון בעבודה.','Even with no work experience yet.'],['ערכו את הדוגמה ←','Edit this example →'],
 ['נועה כהן · Full-Stack','Noa Cohen · Full-Stack'],['בניתי מערכת ב-React ו-Node ל-40 אלף משתמשים','Built a React & Node system for 40k users'],['קיצרתי זמן טעינה ב-45%','Cut load time by 45%'],
 ['נועה כהן · מנהלת מכירות','Noa Cohen · Sales manager'],['הובלתי צוות של 12 והגדלתי יעדים ב-35%','Led a team of 12 and grew targets by 35%'],['שיפרתי שימור לקוחות מ-81% ל-92%','Improved retention from 81% to 92%'],['CRM · משא ומתן · Excel · תחזיות','CRM · Negotiation · Excel · Forecasting'],
 ['נועה כהן · בוגרת מנהל עסקים','Noa Cohen · Business graduate'],['פרויקט גמר: תוכנית שיווק עם מחקר ותקציב','Final project: marketing plan with research & budget'],['הכשרתי 30 חיילים במחזור הדרכה','Trained 30 soldiers in a training cycle'],['Excel · מצגות · עבודת צוות · אנגלית','Excel · Presentations · Teamwork · English'],
 ['לפני / אחרי','Before / after'],['לפני','Before'],['אחרי','After'],['מסמך צפוף, בלי מספרים ובלי סדר.','A cramped document, no numbers, no order.'],
 ['עבדתי במכירות וטיפלתי בלקוחות…','I worked in sales and handled customers…'],['נועה כהן · מנהלת מכירות','Noa Cohen · Sales manager'],
 ['הובלתי צוות של 12 והגדלתי יעדים ב-35%.','Led a team of 12 and grew targets by 35%.'],
 ['כתבו מה עשיתם, לא רק איפה עבדתם: הובלתי, הגדלתי, ניהלתי — והוסיפו מספר.','Say what you did, not just where you worked: led, grew, managed — and add a number.'],
 ['בתקציר מספיקות 2–3 שורות: כמה ניסיון יש לכם, במה אתם טובים, ותוצאה אחת במספר.','Two or three lines are enough: how much experience you have, what you\'re good at, and one result in numbers.'],
 ['איך מורידים?','How to download?'],['תצוגה חינם · הורדה נקייה ב-10 ש״ח','Free preview · clean download 10 NIS'],
 ['או תצוגה חינם · הורדה נקייה ב-10 ש״ח','Or free preview · clean download 10 NIS'],['תצוגה חינם','Free preview'],
 ['נקי בלי סימן מים · ','Clean, no watermark · '],['נקי בלי סימן מים ·','Clean, no watermark · '],['✓ PDF נקי בלי סימן מים + Word/PNG','✓ Clean PDF, no watermark + Word/PNG'],['✓ מכתב מקדים נקי','✓ Clean cover letter'],['✓ עריכה והורדות ל-30 יום · בלי מנוי','✓ Edit & downloads for 30 days · no subscription'],['ל-30 יום','for 30 days'],['משלמים פעם אחת • בלי מנוי • ההורדה נפתחת אחרי אישור','Pay once • No subscription • Download opens after approval'],
 ['תשלום בכרטיס אשראי · 10 ש״ח','Pay by credit card · 10 NIS'],['תשלום ב-PayBox · 10 ש״ח','Pay with PayBox · 10 NIS'],
 ['שלח לעצמי במייל','Email it to myself'],['הורידו Word','Download Word'],['הורידו תמונה PNG','Download PNG image'],
 ['הורידו את המכתב המקדים','Download the cover letter'],['30 יום','30 days'],['סטודנטים','Students'],['שירות לקוחות','Customer service']
,
 ['בלי מנוי חודשי ובלי הפתעות. כאן 10 ש״ח, פעם אחת.','No monthly subscription and no surprises. Here it\'s 10 NIS, once.'],
 ['שירות 1','Service 1'],['שירות','Service'],['השכלה 1','Education 1'],['משרה 1','Job 1'],['הוספה מהירה','Quick add'],
 ['ככה זה נראה','Preview'],['החליפו תבנית','Switch template'],['עיצוב וצבעים 🎨','Design & colors 🎨'],['חזרה לעריכה','Back to editing'],
 ['קורות חיים','Resume'],['מכתב מקדים','Cover letter'],['תצוגה','Preview'],['המשך למילוי פרטים ⬅️','Continue to details'],['המשך לפרטים','To details'],['המשך להורדה','To download'],
 ['זו רק דוגמה. מלאו את הפרטים שלכם והתצוגה תתחלף בהם.','This is just an example. Fill in your details and the preview will switch to them.'],
 ['איך מורידים?','How would you like to download?'],['חזרה לפרטים','Back to details']
];
var origText=new WeakMap();
function applyUiLang(){
 var en=lang()==='en';
 document.querySelectorAll('[data-v8-t]').forEach(function(el){el.textContent=t(el.getAttribute('data-v8-t'))});
 document.querySelectorAll('[data-v8-ph]').forEach(function(el){el.placeholder=t(el.getAttribute('data-v8-ph'))});
 document.querySelectorAll('.v8-preview-btn').forEach(function(b){b.textContent=t('preview')});
 renderStrip();renderVersions();renderExtras();
 var scopes=document.querySelectorAll('#studio-view .v4-panel, #home-view .home-section, #home-view .v4-trust, #home-view .home-hero-actions, #payment-modal, .home-footer, #design-panel, #details-panel, #download-choice-panel, .preview-toolbar, #studio-mobile-dock, #btn-download-free-2, #btn-download-pdf-2, #btn-download-free-mobile');
 scopes.forEach(function(scope){
  var walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
  var node;
  while((node=walker.nextNode())){
   if(node.parentElement&&node.parentElement.closest('#cv-target,#cl-target,script,style,textarea,input,select,[contenteditable]'))continue;
   if(!origText.has(node))origText.set(node,node.nodeValue);
   var src=origText.get(node);var out=src;
   if(en){UI_MAP.slice().sort(function(a,b){return b[0].length-a[0].length}).forEach(function(pair){out=out.split(pair[0]).join(pair[1])})}
   if(node.nodeValue!==out)node.nodeValue=out;
  }
 });
 var lq=$('lang-quick');if(lq)lq.setAttribute('aria-label',en?'Quick add':'הוספה מהירה');
 var job=$('in-job-ad');if(job)job.placeholder=en?'Description and requirements…':'תיאור ודרישות מהמודעה…';
 document.querySelectorAll('#studio-view textarea, #studio-view input[type=text]').forEach(function(el){
  el.setAttribute('spellcheck','true');el.setAttribute('lang',en?'en':'he');
 });
}
/* ---------- boot ---------- */
function boot(){
 buildExtras();buildTools();buildPhoto();buildStrip();decorateCards();applyUiLang();applyCrop();
 var origUpdate=window.updateCV;
 if(origUpdate&&!origUpdate.__v8){
  var wrapped=function(){var r=origUpdate.apply(this,arguments);renderExtras();return r};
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

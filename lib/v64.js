/* QuickCV v64: final language/spacing sweep. Runs last, after v60-v63.
   HE: no English aria/title/placeholder or job-match text.
   EN: no Hebrew summary/match/free-button text.
   Text layer: "for 10 NIS", space after . , : ; dates keep a separator,
   bullets keep a space after •. Never touches user CV content values. */
(function(){'use strict';
function en(){return window.QCCvLang==='en'||document.documentElement.lang==='en'}
var PAIRS=[
['מה כלול','What is included'],['שפת האתר','Site language'],['שפת קורות החיים','Resume language'],
['תבניות לפי תחום','Templates by field'],['בחירת הורדה','Download options'],
['תבניות קורות חיים','Resume templates'],['הקטנת תצוגה','Zoom out'],['הגדלת תצוגה','Zoom in'],
['איפוס זום','Reset zoom'],['הגדלה','Zoom in'],['הקטנה','Zoom out'],['סגירה','Close'],
['סגירת תצוגה מקדימה','Close preview'],['סגור תשלום','Close payment'],['סגור דוגמאות','Close examples'],
['תצוגה של קורות החיים','Resume preview'],['בחירת מסמך לתצוגה','Choose document to preview'],
['צבע הדגשה','Accent color'],['ניווט סטודיו במובייל','Studio mobile navigation'],
['העתיקו קוד','Copy code'],['הצגת QR','Show QR'],['הסתרת QR','Hide QR'],
['עזרה בוואטסאפ','WhatsApp help'],['השוואת לפני ואחרי','Before and after comparison'],
['שלבי התחילו בחינם','Start free steps'],['הסתרת ההצעה','Dismiss offer'],
['כישורים נפוצים','Common skills'],['הוספה מהירה','Quick add'],['מחק משרה','Delete job'],
['מחק השכלה','Delete education'],['חינם עם תווית','Free with label'],['נקי בלי תווית','Clean, no label'],
['חינם · PDF עם תווית QuickCV','Free · PDF with QuickCV label'],
['או חינם · PDF עם תווית QuickCV','Or free · PDF with QuickCV label'],
['או חינם','Or free'],['הורידו PDF','Download PDF'],['מתאים למשרה הזאת?','Is this job a fit?'],
['בדקו התאמה','Check match'],['מודעת דרושים','Job ad'],['העתיקו את התיאור','Copy the description'],
['copy the description','העתיקו את התיאור'],['Copy the description','העתיקו את התיאור'],
['חזרה','Back'],['המשך','Continue'],['תצוגה מקדימה','Preview'],['בחירת תבנית','Choose a template'],
['כמה הקורות חיים מוכנים','How ready is it?'],['גישה פעילה','Access active'],
['פתוח לעריכה והורדה','Open for editing and downloads'],['תחום','Field'],
['ירוק','Green'],['כחול כהה','Dark blue'],['אפור כהה','Dark grey'],['טורקיז','Turquoise'],
['אדום כהה','Dark red'],['אפור','Grey'],['בחירת צבע משלי','Choose my color'],['צבע משלי','Custom color'],
['תצוגת קורות החיים בעמוד A4 מלא','Full A4 resume preview'],['קישור לשיתוף','Share link'],
['תקציר','Summary'],['תקציר הקריירה','Career Summary'],['ניסיון תעסוקתי','Work experience'],
['השכלה','Education'],['שירות צבאי / לאומי','Military / National Service'],
['כישורים','Skills'],['שפות','Languages'],['המלצות','References'],['יצירת קשר','Contact'],
['מכתב מקדים','Cover letter'],['חברה','Company'],['נמען','Recipient'],['משרה','Role'],
['גוף המכתב','Letter body'],['איך מורידים?','How would you like to download?'],
['הורידו Word','Download Word'],['הורידו תמונה PNG','Download PNG image'],
['הצעד הבא:','Next step:'],['חינם','free'],['נקי','clean'],['קורות חיים','resume']
];
var TO_EN={},TO_HE={};
PAIRS.forEach(function(p){if(!TO_EN[p[0]])TO_EN[p[0]]=p[1];if(!TO_HE[p[1]])TO_HE[p[1]]=p[0]});
/* long phrases first for substring work */
var SUB_EN=[
['בתקציר מספיקות 2–3 שורות: כמה ניסיון יש לכם, במה אתם טובים, ותוצאה אחת במספר.','In the summary, 2–3 lines are enough: how much experience you have, what you are good at, and one result in numbers.'],
['לדוגמה: מנהל פרויקטים עם ניסיון בהובלת צוותים והגדלת מחזור','e.g. Project manager with experience leading teams and growing revenue'],
['הדביקו את תיאור התפקיד והדרישות מהמודעה (קישור לבד לא יעבוד), ונראה מה כבר כתוב ומה כדאי לבדוק.','Paste the role description and requirements from the ad (a link alone will not work), and we will show what is already written and what is worth checking.'],
['פתחו את מודעת הדרושים והעתיקו את','Open the job ad and copy the'],
['תיאור התפקיד + הדרישות','description + requirements'],
['הדביקו כאן (קישור לבד לא יעבוד).','Paste them here (a link alone will not work).'],
['לחצו “בדקו התאמה” — נראה מה כבר כתוב ומה כדאי לבדוק.','Tap “Check match” — we will show what is already written and what to check.'],
['הדביקו כאן, למשל:','Paste here, for example:'],['תיאור התפקיד: …','Job description: …'],
['דרישות: ניסיון ב…, ידע ב…','Requirements: experience with …, knowledge of …'],
['עם תווית QuickCV, או נקי בלי תווית ב-10 ש״ח ל-30 יום.','with a QuickCV label, or clean with no label for 10 NIS / 30 days.'],
['עם תווית, ב-10 ש״ח בלי תווית','with label, label-free for 10 NIS'],
['לדוגמה:','e.g.'],['הובלתי צוות והגדלתי יעדים ב-35%','Led a team and grew targets by 35%'],
['בניתי תהליך עבודה מול לקוחות מרכזיים','Built processes with key accounts'],
['מנהל פרויקטים','Project manager'],['תל אביב','Tel Aviv'],['ישראל ישראלי','Israel Israeli'],
['אוניברסיטת תל אביב','Tel Aviv University'],['חברת דמו','Demo company'],
['מפקד כיתה, חיל האוויר','Squad commander, Air Force'],['ניהול צוותים','Team management'],
['היום','Present'],['נוכחי','Present']
];
var SUB_HE=[
['Paste the role description and requirements from the ad (a link alone will not work), and we will show what is already written and what is worth checking.','הדביקו את תיאור התפקיד והדרישות מהמודעה (קישור לבד לא יעבוד), ונראה מה כבר כתוב ומה כדאי לבדוק.'],
['Open the job ad and copy the','פתחו את מודעת הדרושים והעתיקו את'],
['description + requirements','תיאור התפקיד + הדרישות'],
['Paste them here (a link alone will not work).','הדביקו כאן (קישור לבד לא יעבוד).'],
['Tap “Check match” — we will show what is already written and what to check.','לחצו “בדקו התאמה” — נראה מה כבר כתוב ומה כדאי לבדוק.'],
['Paste here, for example:','הדביקו כאן, למשל:'],['Job description: …','תיאור התפקיד: …'],
['Requirements: experience with …, knowledge of …','דרישות: ניסיון ב…, ידע ב…'],
['e.g. Project manager with experience leading teams and growing revenue','לדוגמה: מנהל פרויקטים עם ניסיון בהובלת צוותים והגדלת מחזור'],
['In the summary, 2–3 lines are enough: how much experience you have, what you are good at, and one result in numbers.','בתקציר מספיקות 2–3 שורות: כמה ניסיון יש לכם, במה אתם טובים, ותוצאה אחת במספר.'],
['with label, label-free for 10 NIS','עם תווית, ב-10 ש״ח בלי תווית'],
['copy the description','העתיקו את התיאור'],['Copy the description','העתיקו את התיאור'],
['Is this job a fit?','מתאים למשרה הזאת?'],['Does it match this job?','מתאים למשרה הזאת?'],
['Check match','בדקו התאמה'],['Job ad','מודעת דרושים'],['Job posting','מודעת דרושים'],
['Or free · PDF with QuickCV label','או חינם · PDF עם תווית QuickCV'],
['Free · PDF with QuickCV label','חינם · PDF עם תווית QuickCV'],
['Free with label','חינם עם תווית'],['Clean, no label','נקי בלי תווית'],
['Next step:','הצעד הבא:'],['e.g.','לדוגמה:']
];
function spacing(s){
 if(!s)return s;
 return s
  .replace(/העתיקו אתתיאור/g,'העתיקו את התיאור').replace(/העתיקואת/g,'העתיקו את')
  .replace(/\bfor(?=\d)/gi,'for ')
  .replace(/(\d)(NIS|ש״ח|ש"ח)/g,'$1 $2')
  .replace(/([א-ת])ב-(\d+\s*ש״ח)/g,'$1 ב-$2')
  .replace(/עםתווית/g,'עם תווית').replace(/בליתווית/g,'בלי תווית')
  .replace(/(ש״ח|ש"ח)(?=[א-ת])/g,'$1 ').replace(/(NIS)(?=[A-Za-z])/g,'$1 ')
  .replace(/מוכןלהורדה/g,'מוכן להורדה')
  /* space after sentence punctuation, never inside numbers/decimals */
  .replace(/([א-תa-z])([.,;:!?])(?=[א-תA-Z])/g,'$1$2 ')
  .replace(/([א-ת]):(?=[א-ת])/g,'$1: ')
  .replace(/\s+([.,;:!?])/g,'$1')
  /* dates keep a separator in the text layer */
  .replace(/(\d{4})(Present|Current|Today|נוכחי|היום|בהווה)/gi,'$1 – $2')
  .replace(/(\d{4})(\d{4})/g,'$1 – $2')
  .replace(/(\d{4})\s*[-–—]\s*(\d{4}|Present|Current|Today|נוכחי|היום|בהווה)/gi,'$1 – $2')
  /* bullets keep a space */
  .replace(/•(?=\S)/g,'• ')
  .replace(/([א-תa-z0-9])•/g,'$1 •');
}
function langFix(s){
 if(!s)return s;
 var t=s.trim();
 /* bilingual "HE / EN" attrs: keep only the active language */
 var parts=t.split(/\s*\/\s*/);
 if(parts.length===2){
  var he=/[֐-׿]/.test(parts[0])?parts[0]:(/[֐-׿]/.test(parts[1])?parts[1]:null);
  var enp=he===parts[0]?parts[1]:parts[0];
  if(he&&enp&&!/[֐-׿]/.test(enp))return en()?enp:he;
 }
 if(en()&&TO_EN[t])return TO_EN[t];
 if(!en()&&TO_HE[t])return TO_HE[t];
 var v=s,subs=en()?SUB_EN:SUB_HE;
 subs.slice().sort(function(a,b){return b[0].length-a[0].length}).forEach(function(p){if(v.indexOf(p[0])>-1)v=v.split(p[0]).join(p[1])});
 /* exact-word leftovers inside a longer UI string */
 if(en()&&/[֐-׿]/.test(v)){
  Object.keys(TO_EN).sort(function(a,b){return b.length-a.length}).forEach(function(k){
   if(k.length>2&&['תחום','קורות חיים','חינם','נקי'].indexOf(k)<0&&v.indexOf(k)>-1)v=v.split(k).join(TO_EN[k])});
 }else if(!en()){
  ['Copy the description','copy the description','Check match','Job ad','Free with label','Or free','Next step:']
   .forEach(function(k){if(TO_HE[k]&&v.indexOf(k)>-1)v=v.split(k).join(TO_HE[k])});
 }
 return v;
}
function fixAttrs(){
 document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function(el){
  if(el.closest&&el.closest('#cv-target'))return;
  ['aria-label','title','placeholder'].forEach(function(a){
   var v=el.getAttribute(a);if(!v)return;
   var f=spacing(langFix(v));
   if(f!==v)el.setAttribute(a,f);
  });
 });
}
function fixText(){
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentElement;
  if(!p||p.closest('#cv-target,script,style,textarea,input,select,[contenteditable="true"]'))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT}});
 var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){
  var v=spacing(langFix(n.nodeValue));
  if(v!==n.nodeValue)n.nodeValue=v;
 });
 /* split price spans keep a real space in the text layer */
 document.querySelectorAll('[data-price]').forEach(function(span){
  if(span.closest&&span.closest('#cv-target'))return;
  var prev=span.previousSibling,next=span.nextSibling;
  if(prev&&prev.nodeType===3&&/for$/i.test(prev.nodeValue))prev.nodeValue+=' ';
  if(next&&next.nodeType===3&&/^(NIS|ש״ח|ש"ח)/.test(next.nodeValue))next.nodeValue=' '+next.nodeValue;
  if(next&&next.nodeType===1&&next.hasAttribute&&next.hasAttribute('data-currency')&&
     !(prev&&prev.nodeType===3&&/\s$/.test(prev.nodeValue))){
   /* only insert once: check the node before currency is not already a space */
   var before=next.previousSibling;
   if(!(before&&before.nodeType===3&&/^\s+$/.test(before.nodeValue)))
    span.parentNode.insertBefore(document.createTextNode(' '),next);
  }
 });
}
function fixMatch(){
 var panel=document.getElementById('job-match-panel');if(!panel)return;
 var h=panel.querySelector('h3');if(h)h.textContent=en()?'Is this job a fit?':'מתאים למשרה הזאת?';
 panel.querySelectorAll('p.v4-tip').forEach(function(tip){
  if(tip.id==='job-match-result')return;
  tip.textContent=en()
   ?'Paste the role description and requirements from the ad (a link alone will not work), and we will show what is already written and what is worth checking.'
   :'הדביקו את תיאור התפקיד והדרישות מהמודעה (קישור לבד לא יעבוד), ונראה מה כבר כתוב ומה כדאי לבדוק.';
 });
 var steps=panel.querySelector('.qc-match-steps');
 if(steps)steps.innerHTML=en()
  ?'<li>Open the job ad and copy the <b>description + requirements</b>.</li><li>Paste them here (a link alone will not work).</li><li>Tap “Check match” — we will show what is already written and what to check.</li>'
  :'<li>פתחו את מודעת הדרושים והעתיקו את <b>תיאור התפקיד + הדרישות</b>.</li><li>הדביקו כאן (קישור לבד לא יעבוד).</li><li>לחצו “בדקו התאמה” — נראה מה כבר כתוב ומה כדאי לבדוק.</li>';
 var lbl=panel.querySelector('label[for="in-job-ad"]');if(lbl)lbl.textContent=en()?'Job ad':'מודעת דרושים';
 var btn=document.getElementById('btn-job-match');if(btn)btn.textContent=en()?'Check match':'בדקו התאמה';
 var ta=document.getElementById('in-job-ad');
 if(ta)ta.placeholder=en()
  ?'Paste here, for example:\nJob description: …\nRequirements: experience with …, knowledge of …'
  :'הדביקו כאן, למשל:\nתיאור התפקיד: …\nדרישות: ניסיון ב…, ידע ב…';
}
function fixSummaryAndFree(){
 var sum=document.getElementById('in-summary');
 if(sum)sum.placeholder=en()
  ?'e.g. Project manager with experience leading teams and growing revenue'
  :'לדוגמה: מנהל פרויקטים עם ניסיון בהובלת צוותים והגדלת מחזור';
 var lbl=document.getElementById('label-summary');
 if(lbl&&/תקציר|Summary/.test(lbl.textContent))lbl.textContent=en()?'Summary':'תקציר';
 ['btn-download-free','btn-download-free-2','btn-download-free-3','btn-download-free-preview',
  'btn-sample-pdf-free','btn-download-free-mobile'].forEach(function(id){
  var b=document.getElementById(id);if(!b)return;
  var orFree=(id==='btn-download-free-2');
  var full=(id==='btn-download-free'||id==='btn-download-free-2'||id==='btn-download-free-3');
  var label=en()?(orFree?'Or free · PDF with QuickCV label':full?'Free · PDF with QuickCV label':'Free with label')
                :(orFree?'או חינם · PDF עם תווית QuickCV':full?'חינם · PDF עם תווית QuickCV':'חינם עם תווית');
  var span=b.querySelector('span');
  if(span){if(span.textContent!==label)span.textContent=label;span.setAttribute('dir',en()?'ltr':'rtl')}
  else if(b.textContent.trim()!==label)b.textContent=label;
  b.setAttribute('aria-label',label);
 });
}
function fixPreviewDatesBullets(){
 /* preview text layer only: separator between years / Present, space after • */
 document.querySelectorAll('#cv-target .cv-exp-dates,#cv-target .cv-edu-dates,#cv-target [class*="date"],#cv-target li,#cv-target .cv-bullet').forEach(function(el){
  el.childNodes.forEach(function(n){
   if(n.nodeType!==3)return;
   var v=n.nodeValue
    .replace(/(\d{4})(Present|Current|Today|נוכחי|היום|בהווה)/gi,'$1 – $2')
    .replace(/(\d{4})(\d{4})/g,'$1 – $2')
    .replace(/•(?=\S)/g,'• ');
   if(v!==n.nodeValue)n.nodeValue=v;
  });
 });
}
function run(){if(!document.body)return;fixMatch();fixSummaryAndFree();fixAttrs();fixText();fixPreviewDatesBullets()}
var t=null;function queue(){clearTimeout(t);t=setTimeout(run,220)}
document.addEventListener('DOMContentLoaded',function(){run();[500,1500].forEach(function(d){setTimeout(run,d)})});
window.addEventListener('load',run);
document.addEventListener('click',queue,true);
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['lang','dir']});
window.QCV64={run:run,spacing:spacing};
})();

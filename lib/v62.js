/* QuickCV v62: EN match body+steps, result re-translates on language
   switch, free button EN, aria EN/HE, price/sentence spacing. */
(function(){'use strict';
function en(){return window.QCCvLang==='en'||document.documentElement.lang==='en'}
var PAIRS=[
['חינם עם תווית','Free with label'],['חינם · PDF עם תווית QuickCV','Free · PDF with QuickCV label'],
['או חינם · PDF עם תווית QuickCV','Or free · PDF with QuickCV label'],
['נקי בלי תווית','Clean, no label'],['הורידו PDF','Download PDF'],
['מתאים למשרה הזאת?','Is this job a fit?'],['בדקו התאמה','Check match'],
['מודעת דרושים','Job ad'],['העתיקו את התיאור','Copy the description'],
['שפת האתר','Site language'],['שפת קורות החיים','Resume language'],
['תבניות לפי תחום','Templates by field'],['מה כלול','What is included'],
['בחירת הורדה','Download options'],['תבניות קורות חיים','Resume templates'],
['הקטנת תצוגה','Zoom out'],['הגדלת תצוגה','Zoom in'],['איפוס זום','Reset zoom'],
['סגירה','Close'],['סגירת תצוגה מקדימה','Close preview'],['סגור תשלום','Close payment'],
['תצוגה של קורות החיים','Resume preview'],['בחירת מסמך לתצוגה','Choose document to preview'],
['צבע הדגשה','Accent color'],['ניווט סטודיו במובייל','Studio mobile navigation'],
['העתיקו קוד','Copy code'],['הצגת QR','Show QR'],['הסתרת QR','Hide QR'],
['עזרה בוואטסאפ','WhatsApp help'],['חזרה','Back'],['המשך','Continue'],
['תצוגה מקדימה','Preview'],['בחירת תבנית','Choose a template'],
['כמה הקורות חיים מוכנים','How ready is it?'],['גישה פעילה','Access active'],
['פתוח לעריכה והורדה','Open for editing and downloads'],['נגמרו 30 הימים','Access expired'],
['מחק משרה','Delete job'],['מחק השכלה','Delete education'],
['כישורים נפוצים','Common skills'],['הוספה מהירה','Quick add'],
['שלבי התחילו בחינם','Start free steps'],['הסתרת ההצעה','Dismiss offer'],
['השוואת לפני ואחרי','Before and after comparison'],['תחום','Field']
];
var TO_EN={},TO_HE={};
PAIRS.forEach(function(p){TO_EN[p[0]]=p[1];TO_HE[p[1]]=p[0]});
function spacing(s){
 if(!s)return s;
 return s
  .replace(/העתיקו אתתיאור/g,'העתיקו את התיאור')
  .replace(/for10\s*NIS/g,'for 10 NIS')
  .replace(/(\d)NIS/g,'$1 NIS').replace(/(\d)ש״ח/g,'$1 ש״ח').replace(/(\d)ש"ח/g,'$1 ש"ח')
  .replace(/([א-ת])ב-(10\s*ש״ח)/g,'$1 ב-$2')
  .replace(/([א-ת])([.,;:!?])([א-ת])/g,'$1$2 $3')
  .replace(/([a-z])([.!?])([A-Z])/g,'$1$2 $3')
  .replace(/([א-ת]):([א-ת])/g,'$1: $2')
  .replace(/\s+([.,;:!?])/g,'$1');
}
function langFix(s){
 if(!s)return s;
 var t=s.trim(),parts=t.split(/\s*\/\s*/);
 if(parts.length===2){
  var he=/[֐-׿]/.test(parts[0])?parts[0]:(/[֐-׿]/.test(parts[1])?parts[1]:null);
  var enp=he===parts[0]?parts[1]:parts[0];
  if(he&&enp&&!/[֐-׿]/.test(enp))return en()?enp:he;
 }
 if(en()&&TO_EN[t])return TO_EN[t];
 if(!en()&&TO_HE[t])return TO_HE[t];
 return s;
}
function fixAttrs(root){
 root.querySelectorAll&&root.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function(el){
  if(el.closest&&el.closest('#cv-target'))return;
  ['aria-label','title','placeholder'].forEach(function(a){
   var v=el.getAttribute(a);if(!v)return;
   var f=spacing(langFix(v));
   if(f!==v)el.setAttribute(a,f);
  });
 });
}
function fixText(root){
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentElement;
  if(!p||p.closest('#cv-target,script,style,textarea,input,select,[contenteditable="true"]'))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT}});
 var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){
  var v=spacing(n.nodeValue);
  var t=v.trim();
  if(en()&&TO_EN[t])v=v.replace(t,TO_EN[t]);
  else if(!en()&&TO_HE[t])v=v.replace(t,TO_HE[t]);
  if(v!==n.nodeValue)n.nodeValue=v;
 });
 /* split price nodes */
 root.querySelectorAll&&root.querySelectorAll('[data-price]').forEach(function(span){
  var prev=span.previousSibling,next=span.nextSibling;
  if(prev&&prev.nodeType===3&&/for$/i.test(prev.nodeValue))prev.nodeValue+=' ';
  if(next&&next.nodeType===3&&/^(NIS|ש״ח|ש"ח)/.test(next.nodeValue))next.nodeValue=' '+next.nodeValue;
 });
}
function fixFreeButtons(){
 ['btn-download-free-preview','btn-download-free-3','btn-sample-pdf-free','btn-download-free-mobile'].forEach(function(id){
  var b=document.getElementById(id);if(!b)return;
  var label=en()?(id==='btn-download-free-3'?'Free · PDF with QuickCV label':'Free with label')
                :(id==='btn-download-free-3'?'חינם · PDF עם תווית QuickCV':'חינם עם תווית');
  var span=b.querySelector('span');
  if(span){span.textContent=label;span.setAttribute('dir',en()?'ltr':'rtl')}
  else if(b.textContent.trim()!==label)b.textContent=label;
  b.setAttribute('aria-label',label);
 });
}
var lastLang=null;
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
 if(!steps){
  steps=document.createElement('ol');steps.className='qc-match-steps';
  var ta0=document.getElementById('in-job-ad');
  if(ta0)panel.insertBefore(steps,ta0);
 }
 steps.innerHTML=en()
  ?'<li>Open the job ad and copy the <b>description + requirements</b>.</li><li>Paste them here (a link alone will not work).</li><li>Tap “Check match” — we will show what is already written and what to check.</li>'
  :'<li>פתחו את מודעת הדרושים והעתיקו את <b>תיאור התפקיד + הדרישות</b>.</li><li>הדביקו כאן (קישור לבד לא יעבוד).</li><li>לחצו “בדקו התאמה” — נראה מה כבר כתוב ומה כדאי לבדוק.</li>';
 var lbl=panel.querySelector('label[for="in-job-ad"]');if(lbl)lbl.textContent=en()?'Job ad':'מודעת דרושים';
 var btn=document.getElementById('btn-job-match');if(btn)btn.textContent=en()?'Check match':'בדקו התאמה';
 var ta=document.getElementById('in-job-ad');
 if(ta)ta.placeholder=en()
  ?'Paste here, for example:\nJob description: …\nRequirements: experience with …, knowledge of …'
  :'הדביקו כאן, למשל:\nתיאור התפקיד: …\nדרישות: ניסיון ב…, ידע ב…';
 /* language changed with a result on screen -> re-render it translated */
 var cur=en()?'en':'he';
 if(lastLang&&lastLang!==cur){
  var out=document.getElementById('job-match-result');
  if(out&&out.innerHTML.trim()&&ta&&ta.value.trim()&&window.QCJobMatch)window.QCJobMatch();
 }
 lastLang=cur;
}
function fixBanner(){
 var chip=document.getElementById('studio-session-timer');
 if(chip)chip.setAttribute('dir',en()?'ltr':'rtl');
}
function run(){if(!document.body)return;fixMatch();fixFreeButtons();fixBanner();fixAttrs(document.body);fixText(document.body)}
var t=null;function queue(){clearTimeout(t);t=setTimeout(run,140)}
document.addEventListener('DOMContentLoaded',run);
window.addEventListener('load',run);
document.addEventListener('click',queue,true);
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['lang','dir']});
})();

/* QuickCV v61: residuals — EN match body, access chip, price spacing,
   aria in the active language, template-name spacing. */
(function(){'use strict';
function en(){return window.QCCvLang==='en'||document.documentElement.lang==='en'}
/* [he, en] — applied both ways so aria/title/placeholder always match UI language */
var PAIRS=[
['שפת האתר','Site language'],['שפת קורות החיים','Resume language'],
['תבניות לפי תחום','Templates by field'],['השוואת לפני ואחרי','Before and after comparison'],
['מה כלול','What is included'],['שלבי התחילו בחינם','Start free steps'],
['הסתרת ההצעה','Dismiss offer'],['בחירת הורדה','Download options'],
['תבניות קורות חיים','Resume templates'],['תחום','Field'],
['מחק משרה','Delete job'],['מחק השכלה','Delete education'],
['כישורים נפוצים','Common skills'],['הוספה מהירה','Quick add'],
['ירוק','Green'],['כחול כהה','Dark blue'],['אפור כהה','Dark grey'],
['טורקיז','Turquoise'],['אדום כהה','Dark red'],['אפור','Grey'],
['בחירת צבע משלי','Choose my color'],['צבע משלי','My color'],
['תצוגה של קורות החיים','Resume preview'],['בחירת מסמך לתצוגה','Choose document to preview'],
['צבע הדגשה','Accent color'],['ניווט סטודיו במובייל','Studio mobile navigation'],
['סגירה','Close'],['סגירת תצוגה מקדימה','Close preview'],
['סגור דוגמאות','Close examples'],['סגור תשלום','Close payment'],
['תצוגת קורות החיים בעמוד A4 מלא','Full A4 resume preview'],
['הקטנת תצוגה','Zoom out'],['הגדלת תצוגה','Zoom in'],['איפוס זום','Reset zoom'],
['הקטנה','Zoom out'],['הגדלה','Zoom in'],
['קישור לשיתוף','Share link'],['סינון לפי קטגוריה','Filter by category'],
['מתאים למשרה הזאת?','Is this job a fit?'],['בדקו התאמה','Check match'],
['מודעת דרושים','Job ad'],['חינם עם תווית','Free with label'],
['נקי בלי תווית','Clean, no label'],['כמה הקורות חיים מוכנים','How ready is it?'],
['פתוח לעריכה והורדה','Open for editing and downloads'],
['נגמרו 30 הימים','Access expired'],['גישה פעילה','Access active'],
['העתיקו קוד','Copy code'],['הצגת QR','Show QR'],['הסתרת QR','Hide QR'],
['העתקת מספר','Copy number'],['עזרה בוואטסאפ','WhatsApp help'],
['חזרה','Back'],['המשך','Continue'],['הורדה','Download'],
['תצוגה מקדימה','Preview'],['בחירת תבנית','Choose a template'],
['השתמש בתבנית זו','Use This Template'],['מבנה נקי','Clean layout']
];
var TO_EN={},TO_HE={};
PAIRS.forEach(function(p){TO_EN[p[0]]=p[1];TO_HE[p[1]]=p[0]});
function priceFix(s){
 if(!s)return s;
 return s.replace(/for10\s*NIS/g,'for 10 NIS')
  .replace(/(\d)NIS/g,'$1 NIS').replace(/(\d)ש״ח/g,'$1 ש״ח').replace(/(\d)ש"ח/g,'$1 ש"ח')
  .replace(/for\s+(10\s+NIS)/g,'for $1');
}
function langFix(s){
 if(!s)return s;
 var trimmed=s.trim();
 /* mixed "HE / EN" labels -> active language only */
 var parts=trimmed.split(/\s*\/\s*/);
 if(parts.length===2){
   var hePart=/[֐-׿]/.test(parts[0])?parts[0]:(/[֐-׿]/.test(parts[1])?parts[1]:null);
   var enPart=hePart===parts[0]?parts[1]:parts[0];
   if(hePart&&enPart&&!/[֐-׿]/.test(enPart))return en()?enPart:hePart;
 }
 if(en()&&TO_EN[trimmed])return TO_EN[trimmed];
 if(!en()&&TO_HE[trimmed])return TO_HE[trimmed];
 return s;
}
function fixAttrs(root){
 root.querySelectorAll&&root.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function(el){
  if(el.closest&&el.closest('#cv-target'))return;
  ['aria-label','title','placeholder'].forEach(function(a){
   var v=el.getAttribute(a);if(!v)return;
   var f=priceFix(langFix(v));
   if(f!==v)el.setAttribute(a,f);
  });
 });
}
function fixPriceNodes(root){
 /* split nodes: "for" + <span data-price>10</span> + "NIS" */
 root.querySelectorAll&&root.querySelectorAll('[data-price]').forEach(function(span){
  var prev=span.previousSibling,next=span.nextSibling;
  if(prev&&prev.nodeType===3&&/for$/i.test(prev.nodeValue))prev.nodeValue+=' ';
  if(next&&next.nodeType===3&&/^(NIS|ש״ח|ש"ח)/.test(next.nodeValue))next.nodeValue=' '+next.nodeValue;
 });
 /* plain text nodes */
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentElement;
  if(!p||p.closest('#cv-target,script,style,textarea,input,select,[contenteditable="true"]'))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT}});
 var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){var v=priceFix(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
}
function fixMatch(){
 var panel=document.getElementById('job-match-panel');if(!panel)return;
 var h=panel.querySelector('h3');if(h)h.textContent=en()?'Is this job a fit?':'מתאים למשרה הזאת?';
 var tip=panel.querySelector('p.v4-tip');
 if(tip)tip.textContent=en()
  ?'Paste the role description and requirements from the ad (a link alone will not work), and we will show what is already written and what is worth checking.'
  :'הדביקו את תיאור התפקיד והדרישות מהמודעה (קישור לבד לא יעבוד), ונראה מה כבר כתוב ומה כדאי לבדוק.';
 var steps=panel.querySelector('.qc-match-steps');
 if(steps)steps.innerHTML=en()
  ?'<li>Open the job ad and copy the <b>description + requirements</b>.</li><li>Paste them here (a link alone will not work).</li><li>Tap “Check match” — we will show what is already written and what to check.</li>'
  :'<li>פתחו את מודעת הדרושים והעתיקו את <b>תיאור התפקיד + הדרישות</b>.</li><li>הדביקו כאן (קישור לבד לא יעבוד).</li><li>לחצו “בדקו התאמה” — נראה מה כבר כתוב ומה כדאי לבדוק.</li>';
 var lbl=panel.querySelector('label[for="in-job-ad"]');if(lbl)lbl.textContent=en()?'Job ad':'מודעת דרושים';
 var btn=document.getElementById('btn-job-match');if(btn)btn.textContent=en()?'Check match':'בדקו התאמה';
 var ta=document.getElementById('in-job-ad');
 if(ta&&(!ta.value||/הדביקו כאן|Paste here/.test(ta.placeholder)))
  ta.placeholder=en()?'Paste here, for example:\nJob description: …\nRequirements: experience with …, knowledge of …'
                   :'הדביקו כאן, למשל:\nתיאור התפקיד: …\nדרישות: ניסיון ב…, ידע ב…';
 /* stale Hebrew verdict left in EN (or vice versa): clear result on language mismatch */
 var out=document.getElementById('job-match-result');
 if(out&&out.textContent.trim()){
  var hasHe=/[֐-׿]/.test(out.textContent);
  if(en()&&hasHe&&!/[\u0590-\u05FF]{2,}.*(Excel|CRM)/.test(out.textContent))out.innerHTML='';
 }
}
function fixChip(){
 var label=document.getElementById('studio-timer-label');
 var value=document.getElementById('studio-timer-value');
 var chip=document.getElementById('studio-session-timer');
 if(label){
  var expired=/נגמרו|expired/i.test(label.textContent);
  label.textContent=expired?(en()?'Access expired':'נגמרו 30 הימים')
                           :(en()?'Open for editing and downloads':'פתוח לעריכה והורדה');
 }
 if(value){
  var m=value.textContent.match(/(\d+)/);
  if(m&&/יום|ימים|day/i.test(value.textContent)){
   var d=+m[1];
   value.textContent=en()?(d+(d===1?' day left':' days left')):('נותרו '+d+' ימים');
  }
  value.setAttribute('dir',en()?'ltr':'rtl');
 }
 if(chip)chip.setAttribute('dir',en()?'ltr':'rtl');
}
function fixTemplateNames(root){
 root.querySelectorAll&&root.querySelectorAll('.template-card-meta,.home-layout').forEach(function(el){
  el.querySelectorAll('.template-card-title,.home-layout-title').forEach(function(t){
   var next=t.nextElementSibling;
   if(next&&t.nextSibling===next)t.parentNode.insertBefore(document.createTextNode(' '),next);
  });
  var badge=el.querySelector('.ats-badge');
  if(badge&&badge.previousSibling&&badge.previousSibling.nodeType!==3)
   badge.parentNode.insertBefore(document.createTextNode(' '),badge);
 });
}
function run(){if(!document.body)return;fixAttrs(document.body);fixPriceNodes(document.body);fixMatch();fixChip();fixTemplateNames(document.body)}
var t=null;function queue(){clearTimeout(t);t=setTimeout(run,120)}
document.addEventListener('DOMContentLoaded',run);
window.addEventListener('load',run);
document.addEventListener('click',queue,true);
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['lang','dir']});
})();

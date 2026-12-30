/* QuickCV v60: EN completeness, spacing, military, preview fit, identity */
(function(){'use strict';
var $=function(id){return document.getElementById(id)};
function en(){return window.QCCvLang==='en'||document.documentElement.lang==='en'}
var EN={'מתאים למשרה הזאת?':'Is this job a fit?','בדקו התאמה':'Check match','מודעת דרושים':'Job ad','תצוגה חינם':'Free preview','נקי בלי הכיתוב דוגמה על הדף':'Clean file ready to send','העתיקו את התיאור':'Copy the description','שפת האתר':'Site language','תבניות לפי תחום':'Templates by field','השוואת לפני ואחרי':'Before and after comparison','מה כלול':'What is included','שלבי בניית קורות החיים':'Start free steps','שפת קורות החיים':'Resume language','הסתרת ההצעה':'Dismiss offer','בחירת הורדה':'Download options','תבניות קורות חיים':'Resume templates','תחום':'Field','מחיקת משרה':'Delete job','מחיקת השכלה':'Delete education','כישורים נפוצים':'Common skills','הוספה מהירה':'Quick add','ירוק':'Green','כחול כהה':'Dark blue','אפור כהה':'Dark grey','טורקיז':'Turquoise','אדום כהה':'Dark red','אפור':'Grey','בחירת צבע משלי':'Choose my color','תצוגה של קורות החיים':'Resume preview','בחירת מסמך לתצוגה':'Choose document to preview','צבע הדגשה':'Accent color','צבע משלי':'My color','ניווט עורך במובייל':'Studio mobile navigation','סגירה':'Close','סגירת תצוגה מקדימה':'Close preview','סגור דוגמאות':'Close examples','סגור תשלום':'Close payment','תצוגת קורות החיים בעמוד A4 מלא':'Full A4 resume preview','כמה הקורות חיים מוכנים':'How ready is it?','כמה כבר מוכן':'How ready is it?','How ready is it':'How ready is it?'};
function fixText(s){
 if(!s)return s;
 s=s.replace(/for10\s*NIS/g,'for 10 NIS').replace(/10 NIS/g,'10 NIS').replace(/10ש״ח/g,'10 ש״ח').replace(/10ש"ח/g,'10 ש"ח')
 .replace(/עםסימןמים/g,'עם הכיתוב דוגמה על הדף').replace(/בליסימןמים/g,'בלי הכיתוב דוגמה על הדף').replace(/ב-10ש״ח/g,'ב-10 ש״ח').replace(/מוכןלהורדה/g,'מוכן להורדה')
 .replace(/הגישה\.(?=[א-ת])/g,'הגישה. ').replace(/העתיקואת/g,'העתיקו את').replace(/:\s*,/g,':').replace(/,\s*,/g,',');
 if(en()&&EN[s.trim()])return s.replace(s.trim(),EN[s.trim()]);
 return s;
}
function walk(root){
 if(!root)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentElement;if(!p||p.closest('#cv-target,script,style,textarea,input,select,[contenteditable="true"]'))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT}});
 var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){var v=fixText(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
 root.querySelectorAll&&root.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function(el){
  if(el.closest('#cv-target'))return;
  ['aria-label','title','placeholder'].forEach(function(a){var v=el.getAttribute(a);if(v){var f=fixText(v);if(en()&&EN[v.trim()])f=EN[v.trim()];if(f!==v)el.setAttribute(a,f)}});
 });
}
function military(){
 var inp=$('in-military'),sec=$('sec-military');
 if(sec)sec.style.display=(inp&&inp.value.trim())?'':'none';
 document.querySelectorAll('#cv-target [data-i18n="military"]').forEach(function(h){
  var s=h.closest('div,section');if(s&&!(inp&&inp.value.trim()))s.style.display='none';else if(s)s.style.display='';
 });
 var lbl=$('label-military');if(lbl)lbl.textContent=en()?'Military / National Service':'שירות צבאי / לאומי';
}
function formFix(){
 document.querySelectorAll('label').forEach(function(l){
  if(/CUSTOMER SERVICE/i.test(l.textContent)&&l.closest('#details-panel,.exp-block,.entry-block'))
   l.childNodes.forEach(function(n){if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(/CUSTOMER SERVICE/i,en()?'Role':'תפקיד')});
 });
 var sum=$('in-summary');if(sum)sum.placeholder=en()?'e.g. Project manager with experience leading teams and growing revenue':'לדוגמה: מנהל פרויקטים עם ניסיון בהובלת צוותים והגדלת מחזור';
 var city=$('in-location');if(city)city.placeholder=en()?'e.g. Tel Aviv':'לדוגמה: תל אביב';
 /* role/dates ": ," cleanup in preview */
 document.querySelectorAll('#cv-target .cv-exp-role,#cv-target .cv-exp-dates,#out-experience,#out-education').forEach(function(el){
  el.childNodes.forEach(function(n){if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(/:\s*,/g,'').replace(/\s+,/g,',')});
 });
}
function identity(){
 /* Consistent example identity: Noa Cohen / נועה כהן, logical languages */
 var name=$('out-name');
 if(name&&/נועה כהן|Noa Cohen/.test(name.textContent))name.textContent=en()?'Noa Cohen':'נועה כהן';
 document.querySelectorAll('.home-cv .home-cv-name,#home-cv-name').forEach(function(el){
  if(/נועה|Noa|דנה|Dana/.test(el.textContent))el.textContent=en()?'Noa Cohen':'נועה כהן';
 });
}
function fitPreview(){
 var stack=$('cv-preview-stack'),col=$('preview-column');if(!stack||!col)return;
 stack.style.transformOrigin='top center';
 var w=col.clientWidth;if(w>0&&stack.scrollWidth>w){
  var s=Math.max(.55,w/stack.scrollWidth);
  if(!stack.dataset.qcZoom||stack.dataset.qcZoom==='fit')stack.style.transform='scale('+s+')';
 }
}
function dateHe(){
 document.querySelectorAll('.qc-copyright,.home-footer-bottom span').forEach(function(el){
  el.textContent=el.textContent.replace(/©\s*2026/,'© 2026');
 });
}
function detailsTop(){
 document.querySelectorAll('[data-step="2"],#btn-step-details,.step-details-btn').forEach(function(b){
  if(b.dataset.qc60)return;b.dataset.qc60='1';
  b.addEventListener('click',function(){setTimeout(function(){
   var p=$('details-panel');if(p)p.scrollIntoView({block:'start',behavior:'smooth'});
  },60)});
 });
}
function run(){walk(document.body);military();formFix();identity();fitPreview();dateHe();detailsTop()}
var t=null;function queue(){clearTimeout(t);t=setTimeout(run,120)}
document.addEventListener('DOMContentLoaded',run);
window.addEventListener('load',run);window.addEventListener('resize',queue);
document.addEventListener('click',queue,true);document.addEventListener('input',queue,true);
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['lang','dir']});
/* Zoom reset scrolls to top; min zoom fits full A4 width */
var origZoom=window.QCV4Zoom;
window.QCV4Zoom=function(d){
 if(origZoom)origZoom(d);
 var stack=$('cv-preview-stack');
 if(d===0){if(stack)stack.dataset.qcZoom='fit';fitPreview();
  var col=$('preview-column');if(col)col.scrollIntoView({block:'start',behavior:'smooth'});
  window.scrollTo({top:Math.max(0,(col?col.offsetTop:0)-80),behavior:'smooth'});
 }else if(stack){stack.dataset.qcZoom='manual'}
};
})();

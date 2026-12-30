/* QuickCV v63: pricing aria in active language + price-card spacing
   (10 NIS / 10 ש״ח), plus a sweep for similar leftovers. */
(function(){'use strict';
function en(){return window.QCCvLang==='en'||document.documentElement.lang==='en'}
var PAIRS=[
['מה כלול','What is included'],['שפת האתר','Site language'],
['שפת קורות החיים','Resume language'],['תבניות לפי תחום','Templates by field'],
['בחירת הורדה','Download options'],['תבניות קורות חיים','Resume templates'],
['הקטנת תצוגה','Zoom out'],['הגדלת תצוגה','Zoom in'],['איפוס זום','Reset zoom'],
['סגירה','Close'],['סגירת תצוגה מקדימה','Close preview'],['סגור תשלום','Close payment'],
['תצוגה של קורות החיים','Resume preview'],['בחירת מסמך לתצוגה','Choose document to preview'],
['צבע הדגשה','Accent color'],['ניווט עורך במובייל','Studio mobile navigation'],
['העתיקו קוד','Copy code'],['הצגת QR','Show QR'],['הסתרת QR','Hide QR'],
['עזרה בוואטסאפ','WhatsApp help'],['השוואת לפני ואחרי','Before and after comparison'],
['שלבי בניית קורות החיים','Start free steps'],['הסתרת ההצעה','Dismiss offer'],
['כישורים נפוצים','Common skills'],['הוספה מהירה','Quick add'],
['מחיקת משרה','Delete job'],['מחיקת השכלה','Delete education'],
['תצוגה חינם','Free preview'],['נקי בלי הכיתוב דוגמה על הדף','Clean file ready to send']
];
var TO_EN={},TO_HE={};
PAIRS.forEach(function(p){TO_EN[p[0]]=p[1];TO_HE[p[1]]=p[0]});
function spacing(s){
 if(!s)return s;
 return s
  .replace(/for(\d)/gi,'for $1')
  .replace(/(\d)(NIS|ש״ח|ש"ח)/g,'$1 $2')
  .replace(/([א-ת])ב-(\d+\s*ש״ח)/g,'$1 ב-$2')
  .replace(/עםסימןמים/g,'עם הכיתוב דוגמה על הדף').replace(/בליסימןמים/g,'בלי הכיתוב דוגמה על הדף');
}
function langFix(s){
 if(!s)return s;
 var t=s.trim();
 if(en()&&TO_EN[t])return TO_EN[t];
 if(!en()&&TO_HE[t])return TO_HE[t];
 return s;
}
function fixPricing(){
 document.querySelectorAll('.home-price-side').forEach(function(el){
  el.setAttribute('aria-label',en()?'What is included':'מה כלול');
 });
 document.querySelectorAll('.home-price-amount .qc-price').forEach(function(el){
  var price=el.querySelector('[data-price]');
  var amount=price?price.textContent.trim():'10';
  var want='<span data-price>'+amount+'</span> <span data-currency>'+(en()?'NIS':'ש״ח')+'</span>';
  if(el.innerHTML!==want)el.innerHTML=want;
 });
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
function fixPrices(){
 /* split spans: <span data-price>10</span><span data-currency>NIS</span>
    and text-node neighbours must keep a real space in the text layer */
 document.querySelectorAll('[data-price]').forEach(function(span){
  if(span.closest&&span.closest('#cv-target'))return;
  var prev=span.previousSibling,next=span.nextSibling;
  if(prev&&prev.nodeType===3&&/for$/i.test(prev.nodeValue))prev.nodeValue+=' ';
  if(next&&next.nodeType===3&&/^(NIS|ש״ח|ש"ח)/.test(next.nodeValue))next.nodeValue=' '+next.nodeValue;
  if(next&&next.nodeType===1&&next.hasAttribute&&next.hasAttribute('data-currency')){
   span.parentNode.insertBefore(document.createTextNode(' '),next);
  }
 });
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentElement;
  if(!p||p.closest('#cv-target,script,style,textarea,input,select,[contenteditable="true"]'))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT}});
 var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){
  var v=spacing(n.nodeValue);
  if(v!==n.nodeValue)n.nodeValue=v;
 });
}
function run(){if(!document.body)return;fixPricing();fixAttrs();fixPrices();fixPricing()}
var t=null;function queue(){clearTimeout(t);t=setTimeout(run,120)}
document.addEventListener('DOMContentLoaded',run);
window.addEventListener('load',run);
document.addEventListener('click',queue,true);
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['lang','dir']});
})();

/* QuickCV v66 (final polish):
   1. Language flash: head inline script sets saved lang/dir before first
      paint and hides body only until this sweep runs (900ms hard cap in
      head). Here we reveal as soon as the sweep is done.
   2. Word/PNG consistent: same pair, same labels/aria/dir in the step-3
      download panel and the payment modal; one click handler for every
      [data-download=docx|png] — paid downloads, unpaid opens payment.
   3. File inputs hidden from assistive tech too: aria-hidden, tabindex=-1,
      no aria-label, no <label for>; exactly one focusable button each.
   4. Preview languages not reversed: container dir follows CV language,
      entries keep DOM order, each entry bidi-isolated (name — level).
   5. Start-steps aria: nav label + "Step n of 3: name" per button, synced
      to language; aria-current stays owned by goStep. */
(function(){'use strict';
function en(){return window.QCCvLang==='en'||document.documentElement.lang==='en'}
function reveal(){
 document.documentElement.classList.remove('qc-lang-pending');
 if(window.__qcLangRevealTimer){clearTimeout(window.__qcLangRevealTimer);window.__qcLangRevealTimer=null}
}
function fixSteps(){
 var names=en()?['Design','Details','Download']:['עיצוב','פרטים','הורדה'];
 var nav=document.querySelector('nav[aria-label="שלבי התחילו בחינם"],nav[aria-label="Start free steps"],nav[aria-label="שלבי בניית קורות חיים"],nav[aria-label="Resume builder steps"]');
 if(nav)nav.setAttribute('aria-label',en()?'Resume builder steps':'שלבי בניית קורות חיים');
 [1,2,3].forEach(function(n){
  var b=document.getElementById('step-'+n);if(!b)return;
  var lbl=document.getElementById('step-'+n+'-label');
  if(lbl&&lbl.textContent.trim()!==names[n-1])lbl.textContent=names[n-1];
  b.setAttribute('aria-label',en()?('Step '+n+' of 3: '+names[n-1]):('שלב '+n+' מתוך 3: '+names[n-1]));
 });
}
function hideFileInput(input){
 if(!input)return;
 input.setAttribute('aria-hidden','true');
 input.setAttribute('tabindex','-1');
 input.removeAttribute('aria-label');
 input.removeAttribute('title');
}
function fixFileInputs(){
 hideFileInput(document.getElementById('in-photo'));
 hideFileInput(document.getElementById('v8-import-file'));
 document.querySelectorAll('input[type="file"]').forEach(hideFileInput);
 /* no label points at a hidden input (AT would announce a second control) */
 document.querySelectorAll('label[for="in-photo"],label[for="v8-import-file"]').forEach(function(l){
  l.removeAttribute('for');
 });
 var pick=document.getElementById('btn-photo-pick');
 if(pick){
  pick.textContent=en()?'Choose file':'בחרו קובץ';
  pick.setAttribute('aria-label',en()?'Choose profile photo file':'בחרו קובץ תמונת פרופיל');
 }
 var imp=document.getElementById('v8-import-btn');
 if(imp&&!imp.textContent.trim())imp.textContent=en()?'Import existing resume':'ייבוא קורות חיים קיימים';
}
function fixWordPng(){
 document.querySelectorAll('[data-download="docx"],[data-download="png"]').forEach(function(b){
  var isDocx=b.getAttribute('data-download')==='docx';
  var label=en()?(isDocx?'Download Word':'Download PNG image')
                :(isDocx?'הורידו Word':'הורידו תמונה PNG');
  if(b.textContent.trim()!==label)b.textContent=label;
  b.setAttribute('aria-label',label);
  b.setAttribute('dir',en()?'ltr':'rtl');
 });
 var group=document.getElementById('qc-word-png-group');
 if(group)group.setAttribute('aria-label',en()?'Word and PNG downloads':'הורדות Word ו-PNG');
}
function paid(){
 return document.documentElement.classList.contains('qc-paid')||!!window.QCIsPaid;
}
document.addEventListener('click',function(e){
 var b=e.target&&e.target.closest?e.target.closest('[data-download="docx"],[data-download="png"]'):null;
 if(!b)return;
 e.preventDefault();
 var kind=b.getAttribute('data-download');
 if(!paid()){
  if(typeof window.openPaymentModal==='function')window.openPaymentModal();
  return;
 }
 var go=function(){
  if(window.QCExport&&typeof window.QCExport[kind]==='function'){
   Promise.resolve(window.QCExport[kind]()).catch(function(){});
  }
 };
 if(typeof window.QCLoadVendor==='function')window.QCLoadVendor().then(go).catch(go);
 else go();
},true);
function fixPreviewLanguages(){
 var out=document.getElementById('out-languages');
 if(!out)return;
 var dir=en()?'ltr':'rtl';
 out.setAttribute('dir',dir);
 out.style.direction=dir;
 out.style.textAlign='start';
 out.style.unicodeBidi='plaintext';
 var sec=document.getElementById('sec-languages');
 if(sec){sec.setAttribute('dir',dir);sec.style.direction=dir}
 /* plain-text render ("עברית — שפת אם, אנגלית — מקצועית"): isolate each
    entry in a <bdi> so bidi never flips name/level or entry order */
 if(!out.children.length&&out.textContent.trim()){
  var parts=out.textContent.split(/\s*[,·•]\s*/).filter(Boolean);
  if(parts.length){
   out.textContent='';
   parts.forEach(function(p,i){
    if(i)out.appendChild(document.createTextNode(', '));
    var bdi=document.createElement('bdi');
    bdi.textContent=p.trim();
    out.appendChild(bdi);
   });
  }
 }else{
  out.querySelectorAll('li,p,span,div').forEach(function(el){
   el.setAttribute('dir','auto');
   el.style.unicodeBidi='plaintext';
   el.style.textAlign='start';
  });
  var list=out.querySelector('ul,ol');
  if(list){list.setAttribute('dir',dir);list.style.direction=dir}
 }
}
var running=false;
function run(){
 if(running||!document.body)return;running=true;
 try{
  if(window.QCV65&&window.QCV65.run)window.QCV65.run();
  fixSteps();fixFileInputs();fixWordPng();fixPreviewLanguages();
 }catch(e){}
 running=false;
 reveal();
}
function sweepSoon(){
 run();
 if(window.requestAnimationFrame)requestAnimationFrame(run);
 [60,200].forEach(function(d){setTimeout(run,d)});
}
document.addEventListener('pointerdown',function(e){
 if(e.target&&e.target.closest&&e.target.closest('.lang-chip[data-lang]'))
  [0,60,200].forEach(function(d){setTimeout(run,d)});
},true);
new MutationObserver(function(){sweepSoon()})
 .observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
var lastLang=document.documentElement.lang;
setInterval(function(){
 var cur=window.QCCvLang||document.documentElement.lang;
 if(cur!==lastLang){lastLang=cur;sweepSoon()}
},150);
document.addEventListener('DOMContentLoaded',sweepSoon);
window.addEventListener('load',run);
sweepSoon();
window.QCV66={run:run,reveal:reveal};
})();

/* QuickCV v65: language switch WITHOUT refresh runs the full sweep
   immediately. Root cause fixed here: the head lang-chip handler uses
   stopImmediatePropagation in capture phase, so the click-queued sweeps in
   v60-v64 never fired on a chip click, and their debounced mutation queue
   could be starved by the re-render. v65 hooks every switch entry point
   (requestCvLang / __qcV19SwitchLang / setCvLang / QCV5SetLang /
   QCSiteI18n.apply), pointerdown/keydown on chips (not blocked), an
   html lang/dir MutationObserver that runs at once, and a cheap lang poll.
   Each switch runs QCV64 + this sweep synchronously, then rAF/60/200/600ms
   to catch late re-renders. Covers job-match, aria, buttons, days chip,
   nav aria, Hebrew file input, and spacing: "the description",
   "את התיאור", "for 10", period/comma, date ranges. Never touches user
   CV content values (preview dates/bullets text layer only). */
(function(){'use strict';
function en(){return window.QCCvLang==='en'||document.documentElement.lang==='en'}
function spacing(s){
 if(!s)return s;
 return s
  .replace(/thedescription/gi,'the description')
  .replace(/copythe/gi,'copy the')
  .replace(/העתיקו אתתיאור/g,'העתיקו את התיאור')
  .replace(/אתתיאור/g,'את התיאור').replace(/העתיקואת/g,'העתיקו את')
  .replace(/\bfor(?=\d)/gi,'for ')
  .replace(/(\d)(NIS|ש״ח|ש"ח)/g,'$1 $2')
  .replace(/(ש״ח|ש"ח)(?=[א-ת])/g,'$1 ')
  .replace(/(NIS)(?=[A-Za-z])/g,'$1 ')
  .replace(/עםתווית/g,'עם תווית').replace(/בליתווית/g,'בלי תווית')
  .replace(/מוכןלהורדה/g,'מוכן להורדה')
  /* period/comma/colon/semicolon/question: space after, never in numbers */
  .replace(/([א-תa-z])([.,;:!?])(?=[א-תA-Z])/g,'$1$2 ')
  .replace(/([א-ת]):(?=[א-ת])/g,'$1: ')
  .replace(/\s+([.,;:!?])/g,'$1')
  /* dates keep a separator in the text layer */
  .replace(/(\d{4})(Present|Current|Today|נוכחי|היום|בהווה)/gi,'$1 – $2')
  .replace(/(\d{4})(\d{4})/g,'$1 – $2')
  .replace(/(\d{4})\s*[-–—]\s*(\d{4}|Present|Current|Today|נוכחי|היום|בהווה)/gi,'$1 – $2')
  .replace(/•(?=\S)/g,'• ')
  .replace(/([א-תa-z0-9])•/g,'$1 •')
  .replace(/(\d)\s{2,}(days?)\s{2,}(left)/gi,'$1 $2 $3');
}
var NAV=[['שפת האתר','Site language'],['שפת קורות החיים','Resume language'],
['תבניות לפי תחום','Templates by field'],['שלבי התחילו בחינם','Start free steps'],
['ניווט סטודיו במובייל','Studio mobile navigation'],['תחומים','Fields'],['מידע','Info'],
['בחירת הורדה','Download options'],['תבניות קורות חיים','Resume templates'],
['מה כלול','What is included'],['השוואת לפני ואחרי','Before and after comparison']];
function fixNav(){
 /* footer navs were both aria-label="QuickCV" (duplicate landmarks) */
 document.querySelectorAll('nav.home-footer-col').forEach(function(nav){
  var h=nav.querySelector('h3');
  var isFields=h&&(h.id==='home-footer-fields-title'||/תחומים|Fields/.test(h.textContent));
  nav.setAttribute('aria-label',en()?(isFields?'Fields':'Info'):(isFields?'תחומים':'מידע'));
  if(h)h.textContent=en()?(isFields?'Fields':'Info'):(isFields?'תחומים':'מידע');
 });
 document.querySelectorAll('nav[aria-label],.lang-switch[aria-label],[role="group"][aria-label]').forEach(function(el){
  var v=el.getAttribute('aria-label');if(!v)return;
  NAV.forEach(function(p){
   if(v===p[0]||v===p[1])el.setAttribute('aria-label',en()?p[1]:p[0]);
  });
 });
 var dock=document.getElementById('studio-mobile-dock');
 if(dock)dock.setAttribute('aria-label',en()?'Studio mobile navigation':'ניווט סטודיו במובייל');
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
 var out=document.getElementById('job-match-result');
 if(out&&out.textContent.trim()&&ta&&ta.value.trim()&&window.QCJobMatch){
  var hasHe=/[֐-׿]/.test(out.textContent);
  if((en()&&hasHe)||(!en()&&/Already|missing|Match:/.test(out.textContent))){
   try{window.QCJobMatch()}catch(e){}
  }
 }
}
function fixButtonsAndChip(){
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
function fixFileInput(){
 /* native file control stays visually hidden; the Hebrew button + status
    are the UI. Keep them in the active language on every switch. */
 var pick=document.getElementById('btn-photo-pick');
 if(pick){
  pick.textContent=en()?'Choose file':'בחרו קובץ';
  pick.setAttribute('aria-label',en()?'Choose profile photo file':'בחרו קובץ תמונת פרופיל');
 }
 var input=document.getElementById('in-photo');
 if(input){
  input.setAttribute('aria-label',en()?'Profile photo file':'קובץ תמונת פרופיל');
  input.setAttribute('lang',en()?'en':'he');
  input.setAttribute('dir',en()?'ltr':'rtl');
 }
 var status=document.getElementById('photo-file-status');
 if(status&&!(input&&input.files&&input.files[0])&&!window.QCPhotoDataUrl)
  status.textContent=en()?'No file chosen':'לא נבחר קובץ';
 var none=document.getElementById('btn-photo-none');
 if(none)none.textContent=en()?'No photo':'בלי תמונה';
 var lbl=document.getElementById('label-photo');
 if(lbl)lbl.textContent=en()?'Profile photo':'תמונת פרופיל';
 var imp=document.getElementById('v8-import-file');
 if(imp){imp.setAttribute('aria-label',en()?'Import existing resume file':'ייבוא קובץ קורות חיים קיים');
  imp.setAttribute('lang',en()?'en':'he')}
}
function fixSpacing(){
 document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function(el){
  if(el.closest&&el.closest('#cv-target'))return;
  ['aria-label','title','placeholder'].forEach(function(a){
   var v=el.getAttribute(a);if(!v)return;
   var f=spacing(v);if(f!==v)el.setAttribute(a,f);
  });
 });
 if(!document.body)return;
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentElement;
  if(!p||p.closest('#cv-target,script,style,textarea,input,select,[contenteditable="true"]'))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT}});
 var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){var v=spacing(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
 document.querySelectorAll('[data-price]').forEach(function(span){
  if(span.closest&&span.closest('#cv-target'))return;
  var prev=span.previousSibling,next=span.nextSibling;
  if(prev&&prev.nodeType===3&&/for$/i.test(prev.nodeValue))prev.nodeValue+=' ';
  if(next&&next.nodeType===3&&/^(NIS|ש״ח|ש"ח)/.test(next.nodeValue))next.nodeValue=' '+next.nodeValue;
 });
 document.querySelectorAll('#cv-target .cv-exp-dates,#cv-target .cv-edu-dates,#cv-target [class*="date"],#cv-target li,#cv-target .cv-bullet').forEach(function(el){
  el.childNodes.forEach(function(n){
   if(n.nodeType!==3)return;
   var v=n.nodeValue
    .replace(/(\d{4})(Present|Current|Today|נוכחי|היום|בהווה)/gi,'$1 – $2')
    .replace(/(\d{4})(\d{4})/g,'$1 – $2')
    .replace(/(\d{4})\s*[-–—]\s*(\d{4}|Present|Current|Today|נוכחי|היום|בהווה)/gi,'$1 – $2')
    .replace(/•(?=\S)/g,'• ');
   if(v!==n.nodeValue)n.nodeValue=v;
  });
 });
}
var running=false;
function run(){
 if(running||!document.body)return;running=true;
 try{
  if(window.QCV64&&window.QCV64.run)window.QCV64.run();
  fixMatch();fixButtonsAndChip();fixNav();fixFileInput();fixSpacing();
 }catch(e){}
 running=false;
}
function sweepSoon(){
 run();
 if(window.requestAnimationFrame)requestAnimationFrame(run);
 [60,200,600].forEach(function(d){setTimeout(run,d)});
}
function wrap(obj,key){
 if(!obj||typeof obj[key]!=='function'||obj[key].__qcV65)return;
 var orig=obj[key];
 var wrapped=function(){
  var r=orig.apply(this,arguments);
  sweepSoon();
  return r;
 };
 wrapped.__qcV65=true;wrapped.__qcOrig=orig;
 try{obj[key]=wrapped}catch(e){}
}
function hookSwitchers(){
 wrap(window,'__qcV19SwitchLang');
 wrap(window,'requestCvLang');
 wrap(window,'setCvLang');
 wrap(window,'QCV5SetLang');
 if(window.QCSiteI18n){wrap(window.QCSiteI18n,'apply');wrap(window.QCSiteI18n,'switchLang')}
}
/* pointerdown/keydown are not blocked by the head click handler */
document.addEventListener('pointerdown',function(e){
 if(e.target&&e.target.closest&&e.target.closest('.lang-chip[data-lang]'))
  [0,60,200,600].forEach(function(d){setTimeout(run,d)});
},true);
document.addEventListener('keydown',function(e){
 if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.closest&&e.target.closest('.lang-chip[data-lang]'))
  [0,60,200,600].forEach(function(d){setTimeout(run,d)});
},true);
/* html lang/dir change = switch happened: sweep at once, no debounce */
new MutationObserver(function(){hookSwitchers();sweepSoon()})
 .observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
/* cheap poll catches any switch path that bypasses the hooks */
var lastLang=document.documentElement.lang;
setInterval(function(){
 hookSwitchers();
 var cur=window.QCCvLang||document.documentElement.lang;
 if(cur!==lastLang){lastLang=cur;sweepSoon()}
},150);
document.addEventListener('DOMContentLoaded',function(){hookSwitchers();sweepSoon()});
window.addEventListener('load',function(){hookSwitchers();run()});
hookSwitchers();
window.QCV65={run:run,spacing:spacing,sweepSoon:sweepSoon};
})();

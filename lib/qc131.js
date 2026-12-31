/* QuickCV v131: simple reliable responsive preview. Payment untouched. */
(function(){
'use strict';
var PW=794,PH=1123,zoom=1;
function injectCss(){
 var s=document.getElementById('qc131-style');if(!s){s=document.createElement('style');s.id='qc131-style';document.head.appendChild(s);}
 /* style updated in place on every fit */
 s.textContent=[
 '.preview-page-frame{position:relative!important;display:block!important;direction:ltr!important;overflow:auto!important;max-height:none!important;height:auto!important;padding:12px!important;box-sizing:border-box!important;background:#e8edf3!important}',
 '.qc131-wrap{position:relative!important;display:block!important;margin:0 auto!important;overflow:hidden!important;background:#fff!important;box-shadow:0 4px 24px rgba(15,23,42,.18)!important}',
 '.preview-page-frame .cv-target,.preview-page-frame .cover-target{position:absolute!important;left:0!important;right:auto!important;top:0!important;width:794px!important;min-width:794px!important;max-width:794px!important;margin:0!important;transform-origin:0 0!important}',
 '.sample-pdf-stage,.sample-pdf-pages{direction:ltr!important;width:100%!important;max-width:100%!important;overflow:visible!important}',
 '.sample-pdf-sheet{position:relative!important;display:block!important;margin:0 auto!important;overflow:hidden!important;background:#fff!important;box-shadow:0 4px 24px rgba(15,23,42,.18)!important}',
 '.sample-pdf-sheet iframe{position:absolute!important;left:0!important;right:auto!important;top:0!important;margin:0!important;border:0!important;transform-origin:0 0!important;background:#fff!important}',
 '.template-preview-frame{position:relative!important;overflow:hidden!important;direction:ltr!important}','.template-thumb{overflow:hidden!important}', '.template-preview-frame .cv-target{position:absolute!important;left:0!important;right:auto!important;top:0!important;margin:0!important;transform-origin:0 0!important}',
 '#examples-modal *:has(>.template-card){display:grid!important;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))!important;gap:12px!important}@media (max-width:700px){#examples-modal *:has(>.template-card){display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}#examples-modal .examples-panel{width:96vw!important;max-width:96vw!important;max-height:92vh!important;overflow:auto!important}#examples-modal .template-card button{font-size:.8rem!important;padding:.55rem .3rem!important}}','.tpl-badge{inset-inline-end:.35rem!important;max-width:calc(100% - .7rem)!important;white-space:normal!important;text-align:center!important;line-height:1.15!important}.template-card{overflow:visible!important}','#out-name,#cl-out-name{overflow:visible!important;line-height:1.45!important;padding:.08em .15em .18em!important;letter-spacing:normal!important;height:auto!important;max-height:none!important}#cv-header{overflow:visible!important;height:auto!important;max-height:none!important}#examples-modal .tpl-badge,.template-card .tpl-badge{right:.35rem!important;left:auto!important;transform:none!important;z-index:5!important;max-width:calc(100% - .7rem)!important}#cv-target #out-name{padding-bottom:.32em!important;margin-bottom:-.12em!important}','#cv-target.layout-premium{box-shadow:inset 0 16px #0f766e!important}#cv-target.layout-charcoal{box-shadow:inset 0 16px #334155!important}#cv-target.layout-navy{box-shadow:inset 0 16px #1e3a8a!important}#cv-target.layout-classic{box-shadow:inset 0 16px #b45309!important}#cv-target.layout-cobalt{box-shadow:inset 0 16px #2563eb!important}#cv-target.skin-signature #cv-header{background:#ecfdf5!important}#cv-target.skin-executive #cv-header{background:#0f172a!important;color:#fff!important}#cv-target.skin-executive #cv-header *{color:#fff!important}#cv-target.skin-clean #cv-header{background:#f1f5f9!important}#cv-target.skin-modern #cv-header{background:#dbeafe!important}#cv-target.skin-express #cv-header{background:#fef3c7!important}#cv-target.skin-profile #cv-header{background:#e0e7ff!important}','#cl-target{color:#111827!important;background:#fff!important}#cl-out-body{white-space:pre-wrap!important;line-height:1.7!important}','@media (max-width:640px){.preview-page-frame{padding:6px!important}}'
 ].join('\n');
 document.head.appendChild(s);
}
function fitFrame(frame){
 var target=frame.querySelector('.cv-target,.cover-target');
 if(!target||!target.parentElement)return;
 var wrap=target.parentElement;wrap.classList.add('qc131-wrap');
 var avail=frame.clientWidth-(window.innerWidth<=640?12:24);
 if(avail<200)return;
 var scale=Math.min(avail/PW,1.1)*zoom;
 var h=Math.max(PH,target.scrollHeight||PH);
 target.style.setProperty('transform','scale('+scale+')','important');
 wrap.style.setProperty('width',(PW*scale)+'px','important');
 wrap.style.setProperty('height',(h*scale)+'px','important');
 wrap.style.setProperty('min-height',(h*scale)+'px','important');
 frame.setAttribute('data-qc131-scale',String(scale));
}
function fitSampleSheet(sheet){
 var f=sheet.querySelector('iframe');if(!f)return;sheet.classList.add('sample-pdf-sheet');
 var parent=sheet.parentElement;
 var avail=Math.min(720,window.innerWidth-32);
 if(avail<200)return;
 var scale=Math.min(avail/PW,1);
 sheet.style.setProperty('width',(PW*scale)+'px','important');
 sheet.style.setProperty('height',(PH*scale)+'px','important');
 sheet.style.setProperty('max-width','100%','important');
 f.style.setProperty('width',PW+'px','important');
 f.style.setProperty('height',PH+'px','important');
 f.style.setProperty('transform','scale('+scale+')','important');
 try{
  var d=f.contentDocument;if(!d||!d.body)return;
  d.documentElement.style.overflow='hidden';d.body.style.margin='0';d.body.style.overflow='hidden';
  d.documentElement.style.cssText='width:794px!important;height:1123px!important;overflow:hidden!important;margin:0!important;padding:0!important;';d.body.style.cssText='width:794px!important;height:1123px!important;overflow:hidden!important;margin:0!important;padding:0!important;position:relative!important;';var w=d.querySelector('#cv-preview-wrapper');if(w){w.style.cssText='position:absolute!important;left:0!important;right:auto!important;top:0!important;margin:0!important;padding:0!important;width:794px!important;height:1123px!important;transform:none!important;overflow:hidden!important;background:#fff!important;';}var sh=d.querySelector('.qc-v127-sheet');
  if(sh){sh.style.cssText='position:absolute!important;left:0!important;right:auto!important;top:0!important;margin:0!important;width:794px!important;height:1123px!important;transform:none!important;overflow:hidden!important;background:#fff!important';}
  var t=d.querySelector('.cv-target,.cover-target');
  if(t){t.style.setProperty('transform','none','important');t.style.setProperty('position','relative','important');t.style.setProperty('left','0','important');t.style.setProperty('right','auto','important');t.style.setProperty('margin','0','important');t.style.width=PW+'px';t.style.minWidth=PW+'px';t.style.maxWidth=PW+'px';t.style.position='relative';t.style.left='0';t.style.right='auto';t.style.margin='0';}
 }catch(e){}
}
var EN=[['ככה זה ייראה בדיוק לפני הורדה — תצוגה חיה','Exactly how it will look before download — live preview'],['ככה זה ייראה בדיוק','This is exactly how it will look'],['לפני הורדה — תצוגה חיה','before download — live preview'],
 ['נבחרה תבנית:','Selected template:'],
 ['סיגנצ׳ר מקצועית','Professional Signature'],
 ['קלאסית נקייה','Clean Classic'],
 ['מנהלים','Executive'],['מודרנית','Modern'],
 ['נקי ומקצועי למעסיק','Clean and professional for employers'],['ככה זה ייראה בדיוק לפני הורדה — תצוגה חיה','This is exactly how it will look before download - live preview'],
 ['עריכה והורדה נקייה ללא הגבלה אחרי אישור התשלום.','Unlimited editing and clean download after payment is confirmed.'],
 ['המשך המכתב ייפתח אחרי אישור התשלום','The rest of the letter opens after payment is confirmed'],
 ['אפשר לשלם ב-PayBox או ב-Bit. אחרי התשלום לחצו על ״שילמתי — בדקו עכשיו״. הקובץ ייפתח אחרי אישור התשלום.','Pay with PayBox or Bit. After paying, press I paid - check now. The file opens after payment is confirmed.'],
 ['אחרי התשלום לחצו על שילמתי — בדקו עכשיו. הקובץ ייפתח אחרי אישור התשלום.','After paying, press I paid - check now. The file opens after payment is confirmed.'],
 ['הקוד מתעכב — סגרו ופתחו שוב את החלון','Creating your order code... this can take a few seconds'],
 ['הגדלת תצוגה','Zoom in'],['הקטנת תצוגה','Zoom out'],
 ['עמוד מלא','Full page'],['חזרה לעריכה','Back to editing']
];
var HE=EN.map(function(p){return[p[1],p[0]];}).concat([['הקוד מתעכב — סגרו ופתחו שוב את החלון','יוצרים את קוד ההזמנה... זה יכול לקחת כמה שניות']];
function isEn(){var dl=(document.documentElement.lang||'').toLowerCase();if(dl.indexOf('he')===0)return false;if(dl.indexOf('en')===0)return true;var l=window.QCCvLang;return /^en/i.test(document.documentElement.lang||'')||l==='en'||(typeof l==='function'&&l()==='en');}
function translate(){
 var pairs=(isEn()?EN:HE).slice().sort(function(a,b){return b[0].length-a[0].length;});if(!document.body)return;
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentElement;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT;}});
 var nodes=[],n;while((n=walker.nextNode()))nodes.push(n);
 nodes.forEach(function(node){var v=node.nodeValue,out=v;pairs.forEach(function(pair){if(out.indexOf(pair[0])!==-1)out=out.split(pair[0]).join(pair[1]);});if(out!==v)node.nodeValue=out;});
 if(isEn()){document.querySelectorAll('[aria-label],[title]').forEach(function(el){['aria-label','title'].forEach(function(attr){var v=el.getAttribute(attr);if(!v)return;var out=v;EN.forEach(function(pair){if(out.indexOf(pair[0])!==-1)out=out.split(pair[0]).join(pair[1]);});if(out!==v)el.setAttribute(attr,out);});});}
}
function fitThumbs(){document.querySelectorAll('.template-preview-frame').forEach(function(f){var t=f.querySelector('.cv-target');if(!t)return;var w=f.clientWidth;if(w<40)return;var s=w/PW;t.style.cssText='position:absolute!important;left:0!important;right:auto!important;top:0!important;margin:0!important;width:794px!important;min-width:794px!important;max-width:794px!important;height:1123px!important;direction:'+(isEn()?'ltr':'rtl')+'!important;transform:scale('+s+')!important;transform-origin:0 0!important;';});}function fixThumbs(){document.querySelectorAll('.template-thumb').forEach(function(f){f.style.setProperty('position','relative','important');f.style.setProperty('overflow','hidden','important');f.style.removeProperty('aspect-ratio');f.style.removeProperty('height');f.style.setProperty('width','100%','important');f.style.setProperty('background','#fff','important');var s=f.querySelector('svg');if(s){s.setAttribute('preserveAspectRatio','xMidYMid meet');s.style.setProperty('width','100%','important');s.style.setProperty('height','100%','important');s.style.setProperty('display','block','important');}var o=f.querySelector('.tpl-mini-cv');if(o)o.style.removeProperty('display');if(window.QCExample){document.querySelectorAll('.template-card[data-example]').forEach(function(c){c.setAttribute('aria-pressed',c.getAttribute('data-example')===window.QCExample?'true':'false');});}});if(!window.__qc146Sel){window.__qc146Sel=1;document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('#btn-cl-generate');if(!b)return;setTimeout(function(){var body=document.getElementById('in-cl-body');if(!body||body.value.trim())return;var v=function(id){var e=document.getElementById(id);return e?(e.value||'').trim():'';};var name=v('in-name'),summary=v('in-summary'),company=v('in-cl-company'),role=v('in-cl-role');var en=isEn();body.value=en?('Dear Hiring Manager,

I am writing to apply'+(role?' for the '+role+' position':'')+(company?' at '+company:'')+'. '+(summary||'My experience and skills make me a strong fit for this role.')+'

I would welcome the opportunity to discuss how I can contribute to your team.

Kind regards,
'+name):('שלום רב,

אני פונה אליכם'+(role?' למשרת '+role:'')+(company?' ב'+company:'')+'. '+(summary||'הניסיון והכישורים שלי מתאימים מאוד לתפקיד.')+'

אשמח להזדמנות לשוחח על התרומה שאוכל להביא לצוות.

בברכה,
'+name);body.dispatchEvent(new Event('input',{bubbles:true}));try{if(window.QCCoverLetter&&window.QCCoverLetter.render)window.QCCoverLetter.render();}catch(e){}},50);},true);window.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('[data-use-template],.template-card[data-example]'):null;if(!b)return;var key=b.getAttribute('data-use-template')||b.getAttribute('data-example');if(!key)return;setTimeout(function(){var D={signature:['premium','signature'],executive:['premium','executive'],clean:['charcoal','clean'],modern:['navy','modern'],express:['classic','express'],profile:['cobalt','profile']};if(D[key]){window.__qcLayout=D[key][0];window.__qcSkin=D[key][1];try{localStorage.setItem('qcLayout',D[key][0]);localStorage.setItem('qcSkin',D[key][1]);}catch(e){}try{applyDesignClasses();}catch(e){}}try{if(window.applyCvTemplate)window.applyCvTemplate(key);}catch(err){}try{applyDesignClasses();if(window.updateCV)window.updateCV();applyDesignClasses();}catch(err){}document.querySelectorAll('.template-card[data-example]').forEach(function(c){c.setAttribute('aria-pressed',c.getAttribute('data-example')===key?'true':'false');});window.QCExample=key;},50);},true);}}function applyDesignClasses(){if(window.setLayout&&!window.setLayout.__qcW){var _sl=window.setLayout;var _f=function(l){window.__qcLayout=l||'';try{localStorage.setItem('qcLayout',window.__qcLayout);}catch(e){}_sl(l);};_f.__qcW=1;window.setLayout=_f;}if(window.setCvSkin&&!window.setCvSkin.__qcW){var _ss=window.setCvSkin;var _g=function(s){window.__qcSkin=s||'';try{localStorage.setItem('qcSkin',window.__qcSkin);}catch(e){}_ss(s);};_g.__qcW=1;window.setCvSkin=_g;}var L=window.__qcLayout,S=window.__qcSkin;document.querySelectorAll('#cv-target,#cv-target-page2').forEach(function(el){if(L!==undefined){el.className=el.className.replace(/\blayout-[a-z0-9-]+\b/g,' ').replace(/\s+/g,' ').trim();if(L)el.classList.add('layout-'+L);}if(S!==undefined){el.className=el.className.replace(/\bskin-[a-z0-9-]+\b/g,' ').replace(/\s+/g,' ').trim();if(S)el.classList.add('skin-'+S);}});}if(!window.setLayout)window.setLayout=function(l){window.__qcLayout=l||'';try{localStorage.setItem('qcLayout',window.__qcLayout);}catch(e){}applyDesignClasses();};if(!window.setCvSkin)window.setCvSkin=function(s){window.__qcSkin=s||'';try{localStorage.setItem('qcSkin',window.__qcSkin);}catch(e){}applyDesignClasses();};if(!window.setAccent)window.setAccent=function(a){if(a)document.documentElement.style.setProperty('--cv-accent',a);};try{if(window.__qcLayout===undefined)window.__qcLayout=localStorage.getItem('qcLayout')||undefined;if(window.__qcSkin===undefined)window.__qcSkin=localStorage.getItem('qcSkin')||undefined;}catch(e){}function fixBanner(){var want=isEn()?'Exactly how it will look before download — live preview':'ככה זה ייראה בדיוק לפני הורדה — תצוגה חיה';document.querySelectorAll('div,p,span,strong').forEach(function(el){if(el.children.length>3)return;var t=(el.textContent||'').trim();if(t.length<120&&(t.indexOf('ככה זה ייראה')>=0||t.indexOf('Exactly how it will look')>=0||t.indexOf('Before הורדה')>=0)&&t!==want)el.textContent=want;});}function fitAll(){try{applyDesignClasses();}catch(e){}try{injectCss();}catch(e){}try{fitThumbs();}catch(e){}try{fixThumbs();}catch(e){}document.querySelectorAll('.preview-page-frame').forEach(fitFrame);document.querySelectorAll('iframe').forEach(function(f){if(f.parentElement)fitSampleSheet(f.parentElement);});translate();try{fixBanner();}catch(e){}try{var cb=document.getElementById('cl-out-body');if(cb&&!cb.textContent.trim()&&window.QCCoverLetter&&window.QCCoverLetter.render&&(!window.__qcClRender||Date.now()-window.__qcClRender>5000)){window.__qcClRender=Date.now();window.QCCoverLetter.render();}}catch(e){}}
document.addEventListener('click',function(ev){
 var btn=ev.target&&ev.target.closest?ev.target.closest('button'):null;if(!btn)return;
 var label=(btn.getAttribute('aria-label')||'')+' '+(btn.textContent||'').trim();
 var inPreview=!!btn.closest('[role="dialog"],#preview-column,.preview-dialog');
 var isZoom=/הגדלת תצוגה|הקטנת תצוגה|Zoom in|Zoom out|עמוד מלא|Full page/.test(label);
 if(!isZoom||!inPreview)return;
 ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
 if(/הגדלת|Zoom in/.test(label))zoom=Math.min(2.5,zoom*1.15);
 else if(/הקטנת|Zoom out/.test(label))zoom=Math.max(0.5,zoom/1.15);
 else zoom=1;
 fitAll();
 var frame=document.querySelector('.preview-page-frame[data-qc131-scale]');
 if(frame){var pct=Math.round(parseFloat(frame.getAttribute('data-qc131-scale'))*100)+'%';document.querySelectorAll('button,span,div').forEach(function(el){if(el.children.length===0&&/^\d+%$/.test((el.textContent||'').trim()))el.textContent=pct;});}
},true);
window.addEventListener('resize',fitAll);
window.addEventListener('orientationchange',function(){setTimeout(fitAll,150);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fitAll);
fitAll();[100,400,1000,2000].forEach(function(ms){setTimeout(fitAll,ms);});
setInterval(fitAll,200);
if(window.MutationObserver){new MutationObserver(function(){requestAnimationFrame(fitAll);}).observe(document.documentElement,{childList:true,subtree:true});}
})();

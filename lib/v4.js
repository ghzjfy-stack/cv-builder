(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
function track(n,p){if(window.QCTrack)QCTrack(n,p||{})}
function val(id){var e=$(id);return e?String(e.value||'').trim():''}
function samplePdf(){
 var en=window.QCCvLang==='en'||document.documentElement.lang==='en';
 track('download_sample_pdf',{lang:en?'en':'he'});
 var attempt=0;
 var start=function(){
  attempt++;
  var ready=(window.jspdf&&window.jspdf.jsPDF)?Promise.resolve():(window.QCLoadVendor?window.QCLoadVendor():Promise.reject(new Error('no loader')));
  ready.then(function(){
   if(!(window.jspdf&&window.jspdf.jsPDF))throw new Error('no jspdf');
   if(document.fonts&&document.fonts.load){
    var loaded=false,go=function(){if(!loaded){loaded=true;draw();}};
    Promise.all([document.fonts.load('700 40px Rubik'),document.fonts.load('400 30px Rubik')]).then(go).catch(go);
    setTimeout(go,900);
   }else draw();
  }).catch(function(){
   if(attempt<2){window.__qcVendorP=null;setTimeout(start,400);}
   else alert(en?'The sample could not be downloaded. Please refresh the page and try again.':'לא הצלחנו להוריד את הדוגמה. רעננו את העמוד ונסו שוב.');
  });
 };
 var draw=function(){
  try{
   var J=window.jspdf&&window.jspdf.jsPDF; if(!J)throw new Error('no jspdf');
   var c=document.createElement('canvas'); c.width=1240; c.height=1754;
   var x=c.getContext('2d'); if(!x)throw new Error('no canvas');
   var ink='#0f172a',muted='#475569',green='#047857',light='#ecfdf5',lineColor='#bbf7d0';
   x.fillStyle='#ffffff'; x.fillRect(0,0,1240,1754);
   x.fillStyle=green; x.fillRect(0,0,1240,18);
   x.fillStyle=light; x.fillRect(0,18,1240,292);
   x.direction=en?'ltr':'rtl'; x.textAlign=en?'left':'right';
   var edge=en?100:1140;
   function text(txt,y,size,bold,color){x.font=(bold?'700 ':'400 ')+size+'px Rubik, Heebo, Arial, sans-serif';x.fillStyle=color||ink;x.fillText(txt,edge,y);}
   function wrap(txt,y,size,bold,color,maxWidth,lh){
    x.font=(bold?'700 ':'400 ')+size+'px Rubik, Heebo, Arial, sans-serif';x.fillStyle=color||ink;
    var words=String(txt).split(/\s+/),lines=[],cur='';
    words.forEach(function(w){var next=cur?cur+' '+w:w;if(x.measureText(next).width>(maxWidth||1040)&&cur){lines.push(cur);cur=w;}else cur=next;});
    if(cur)lines.push(cur);
    lines.forEach(function(l,i){x.fillText(l,edge,y+i*(lh||42));});
    return y+lines.length*(lh||42);
   }
   function head(txt,y){text(txt,y,34,true,green);x.fillStyle=lineColor;x.fillRect(100,y+18,1040,4);return y+54;}
   var d=en?{
    name:'Noa Cohen',role:'Sales Manager',contact:'Tel Aviv  ·  [Your phone]  ·  [Your email]  ·  [Your LinkedIn]',
    summaryH:'Summary',summary:'Sales manager with 6 years of experience. I have led teams, looked after major clients and grown revenue. I work to clear targets, follow up closely, and build long-term relationships with customers.',
    expH:'Work Experience',job1:'2021–Present  ·  Regional Sales Manager',job1a:'• Led a team of 12 sales representatives and exceeded annual targets by 35%.',job1b:'• Managed a NIS 4.2M client portfolio and improved customer retention by 18%.',job1c:'• Built a CRM process that cut lead response time from 48 hours to 6 hours.',
    job2:'2018–2021  ·  Senior Sales Representative',job2a:'• Reached 112% of the annual target for three consecutive years.',job2b:'• Opened 40+ new business accounts through referrals and targeted outreach.',
    projH:'Selected Achievement',proj:'I launched a quarterly client review that increased repeat orders and gave management a clear picture of every major client.',
    eduH:'Education',edu:'B.A. in Business Administration, Tel Aviv University',
    skillsH:'Skills',skills:'Team leadership  ·  CRM  ·  Negotiation  ·  Excel  ·  Forecasting  ·  Key accounts',
    langH:'Languages',langs:'Hebrew — Native  ·  English — Fluent',footer:'Sample created with QuickCV  ·  www.quickcv.co.il'
   }:{
    name:'נועה כהן',role:'מנהלת מכירות',contact:'תל אביב  ·  [הטלפון שלך]  ·  [האימייל שלך]  ·  [לינקדאין שלך]',
    summaryH:'תקציר',summary:'מנהלת מכירות עם 6 שנות ניסיון. הובלתי צוותים, טיפלתי בלקוחות גדולים והגדלתי הכנסות. עובדת עם יעדים ברורים ומעקב צמוד, ובונה עם לקוחות קשר לטווח ארוך.',
    expH:'ניסיון תעסוקתי',job1:'2021–היום  ·  מנהלת מכירות אזורית',job1a:'• הובלתי צוות של 12 אנשי מכירות ועברתי את היעד השנתי ב-35%.',job1b:'• ניהלתי תיק לקוחות של 4.2 מיליון ש״ח ושיפרתי שימור לקוחות ב-18%.',job1c:'• בניתי תהליך CRM שקיצר זמן טיפול בליד מ-48 ל-6 שעות.',
    job2:'2018–2021  ·  נציגת מכירות בכירה',job2a:'• עמדתי ב-112% מהיעד השנתי במשך שלוש שנים ברצף.',job2b:'• פתחתי יותר מ-40 לקוחות עסקיים חדשים דרך הפניות ופנייה ממוקדת.',
    projH:'הישג נבחר',proj:'השקתי סקירת לקוחות רבעונית שהגדילה הזמנות חוזרות ונתנה להנהלה תמונה ברורה על כל לקוח מרכזי.',
    eduH:'השכלה',edu:'BA במנהל עסקים, אוניברסיטת תל אביב',
    skillsH:'כישורים',skills:'ניהול צוותים  ·  CRM  ·  משא ומתן  ·  Excel  ·  תחזיות  ·  לקוחות מרכזיים',
    langH:'שפות',langs:'עברית — שפת אם  ·  אנגלית — שליטה גבוהה',footer:'דוגמה שנוצרה ב-QuickCV  ·  www.quickcv.co.il'
   };
   text(d.name,132,66,true); text(d.role,196,38,true,green);
   wrap(d.contact,252,27,false,muted,1040,38);
   var y=372;
   y=head(d.summaryH,y); y=wrap(d.summary,y,29,false,ink,1040,42)+16;
   y=head(d.expH,y); text(d.job1,y,31,true); y+=44;
   [d.job1a,d.job1b,d.job1c].forEach(function(t){y=wrap(t,y,28,false,ink,1040,40)+3;});
   y+=14; text(d.job2,y,31,true); y+=44;
   [d.job2a,d.job2b].forEach(function(t){y=wrap(t,y,28,false,ink,1040,40)+3;});
   y+=16; y=head(d.projH,y); y=wrap(d.proj,y,28,false,ink,1040,40)+16;
   y=head(d.eduH,y); y=wrap(d.edu,y,28,false,ink,1040,40)+14;
   y=head(d.skillsH,y); y=wrap(d.skills,y,28,false,ink,1040,40)+14;
   y=head(d.langH,y); wrap(d.langs,y,28,false,ink,1040,40);
   x.fillStyle=green; x.fillRect(0,1672,1240,82);
   x.direction=en?'ltr':'rtl'; x.textAlign='center'; x.font='700 29px Rubik, Heebo, Arial, sans-serif'; x.fillStyle='#ffffff';
   x.fillText(d.footer,620,1724);
   var pdf=new J({unit:'mm',format:'a4',orientation:'portrait'});
   pdf.addImage(c.toDataURL('image/jpeg',0.94),'JPEG',0,0,210,297);
   pdf.save(en?'QuickCV-sample-EN.pdf':'QuickCV-sample-HE.pdf');
  }catch(e){
   if(attempt<2){attempt++;setTimeout(draw,400);}else alert(en?'The sample could not be downloaded. Please refresh the page and try again.':'לא הצלחנו להוריד את הדוגמה. רעננו את העמוד ונסו שוב.');
  }
 };
 start();
}
window.QCV4Sample=samplePdf;

function setLang(lang){
 var next=lang==='en'?'en':'he';
 try{ if(typeof window.setCvLang==='function')window.setCvLang(next); }catch(e){}
 if(window.QCCvLang===next&&document.documentElement.lang===next){
  try{localStorage.setItem('qc-lang',next);}catch(e){}
  return;
 }
 window.QCCvLang=next;
 document.documentElement.lang=next;
 document.documentElement.dir=next==='en'?'ltr':'rtl';
 if(document.body)document.body.setAttribute('dir',document.documentElement.dir);
 document.querySelectorAll('.lang-chip').forEach(function(el){el.setAttribute('aria-pressed',el.getAttribute('data-lang')===next?'true':'false')});
 try{ if(window.QCSiteI18n)QCSiteI18n.apply(next); }catch(e){}
 try{ localStorage.setItem('qc-lang',next); }catch(e){}
}
window.QCV5SetLang=setLang;
document.addEventListener('click',function(e){
 var chip=e.target.closest&&e.target.closest('.lang-chip[data-lang]');
 if(!chip)return;
 e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
 setLang(chip.getAttribute('data-lang'));
},true);

function role(field){
 var dirty=!(window.QCDummy&&!QCDummy.dirty);
 if(dirty&&(val('in-name')||val('in-experience')||val('in-summary'))&&!window.confirm(window.QCCvLang==='en'?'The example will replace what you\'ve written. Continue?':'הדוגמה תחליף את מה שכתבתם. להמשיך?'))return;
 track('start_edit',{role:field});if(window.applyIndustryPreset)applyIndustryPreset(field);setTimeout(update,80)}
window.QCV4Role=role;
function checks(){
 var exp=val('in-experience'),skills=val('in-skills'),sum=val('in-summary');
 return [
  [(window.QCCvLang==='en'?'Details':'פרטים'),!!(val('in-name')&&val('in-phone')&&val('in-email'))],
  [(window.QCCvLang==='en'?'Experience':'ניסיון'),exp.length>80],
  [(window.QCCvLang==='en'?'Skills':'כישורים'),skills.length>10],
  [(window.QCCvLang==='en'?'Download':'הורדה'),!!(val('in-name')&&exp.length>40&&skills.length>10)]
 ];
}
function completionPct(){
 var exp=val('in-experience'),sum=val('in-summary'),sk=val('in-skills').split(/[,;\n]+/).filter(function(x){return x.trim()}).length;
 var p=0;
 if(val('in-name'))p+=10; if(val('in-phone'))p+=10; if(val('in-email'))p+=10; if(val('in-title'))p+=10;
 p+=sum.length>=100?15:sum.length>=40?9:sum.length>=10?4:0;
 p+=exp.length>300?25:exp.length>150?18:exp.length>60?11:exp.length>10?5:0;
 p+=sk>=5?10:sk>=3?7:sk>=1?4:0;
 if(val('in-education').length>10)p+=10; else if(val('in-education'))p+=5;
 return Math.min(100,p);
}
function update(){
 var c=checks(),pct=completionPct();
 var bar=$('v4-progress-bar'),label=$('v4-progress-label'),list=$('v4-checks');
 var progPanel=$('v4-progress-panel')||document.querySelector('#studio-view>.v4-panel'); if(progPanel)progPanel.classList.toggle('qc-progress-zero',!(pct>0));
 if(bar)bar.style.width=pct+'%'; if(label)label.textContent=pct+'% '+(window.QCCvLang==='en'?'complete':'הושלם');
 if(list)list.innerHTML=c.map(function(x){return '<span class="'+(x[1]?'ok':'')+'">'+(x[1]?'✓ ':'○ ')+x[0]+'</span>'}).join('');
 var score=window.QCStrength?QCStrength.compute():null;
 var s=$('v4-ats-score'),tips=$('v4-ats-tips'),panel=$('v4-progress-panel');
 var en=window.QCCvLang==='en';
 if(score&&panel)panel.dataset.tier=score.score>=85?'great':score.score>=70?'good':score.score>=50?'warn':'low';
 if(score&&s){
  var target=score.score,from=(typeof s._shown==='number'?s._shown:target);
  s._shown=target;
  if(panel&&target>from){panel.classList.remove('v4-bump');void panel.offsetWidth;panel.classList.add('v4-bump');}
  if(target===100&&from<100&&!window.__qcCelebrated100){window.__qcCelebrated100=true;celebrate100();}
  if(s._raf)cancelAnimationFrame(s._raf);
  if(from===target||window.matchMedia('(prefers-reduced-motion: reduce)').matches){s.textContent=target+'/100';}
  else{
   var t0=performance.now();
   var frame=function(now){var t=Math.min(1,(now-t0)/500),e=1-Math.pow(1-t,3);
    s.textContent=Math.round(from+(target-from)*e)+'/100';
    if(t<1)s._raf=requestAnimationFrame(frame);};
   s._raf=requestAnimationFrame(frame);
  }
 }
 var atsLabel=$('v4-ats-label'); if(atsLabel)atsLabel.textContent=en?'Readability score:':'ציון קריאות:';
 var progTitle=$('v4-progress-title'); if(progTitle)progTitle.textContent=en?'How ready is it':'כמה כבר מוכן';
 if(score&&tips){
  if(!score.missing.length||pct>=100||score.score>=90){
   tips.innerHTML='<b>'+(en?'Ready to download.':'מוכן להורדה.')+'</b> '+((document.documentElement.classList.contains('qc-paid')||window.QCIsPaid)?(en?'Your access is active — download freely.':'הגישה שלכם פעילה — הורידו בחופשיות.'):(en?'Download free with a QuickCV label, or clean with no label for 10 NIS.':'התצוגה חינם, ההורדה הנקייה בלי תווית ב-10 ש״ח ל-30 יום.'));
  }else{
   var more=score.missing.length-1;
   var firstTip=String(score.missing[0]).trim(); if(!/[.!?…]$/.test(firstTip))firstTip+='.';
   tips.innerHTML='<b>'+(en?'Next step: ':'הצעד הבא: ')+'</b>'+firstTip.replace(/</g,'&lt;')
    
    +(score.score>=70&&!(document.documentElement.classList.contains('qc-paid')||window.QCIsPaid)?' '+(en?'Almost ready. When you want it, the clean version is 10 NIS.':'כמעט מוכן. כשתרצו, הגרסה הנקייה ב-10 ש״ח מחכה.'):'');
  }
 }
 var weak=/אחראי על|עבדתי ב|טיפלתי ב|הייתי חלק/.test(val('in-experience')+' '+val('in-summary'));
 var w=$('v4-weak'); if(w)w.hidden=!weak;
 var saved=$('v4-saved'); if(saved)saved.textContent=en?(saved.dataset.touched?'Saved just now':'Autosaved'):(saved.dataset.touched?'נשמר עכשיו':'נשמר אוטומטית');
 /* v69: static panel chrome follows language too (role row, chips, weak hint) */
 var panelEl=$('v4-progress-panel')||document.querySelector('#studio-view>.v4-panel');
 if(panelEl){
  panelEl.setAttribute('dir',en?'ltr':'rtl');
  var roleRow=document.querySelector('.qc-example-roles');
  if(roleRow&&roleRow.querySelector('[data-v4-role]')){
   var roleLabel=roleRow.querySelector('.qc-example-roles-title');
   if(roleLabel)roleLabel.textContent=en?'Or start from a ready-to-edit example':'או התחילו מדוגמה מוכנה לעריכה';
   var chipText={sales:['מכירות','Sales'],tech:['הייטק','Tech'],cs:['שירות','Customer service'],student:['ללא ניסיון','No experience']};
   roleRow.querySelectorAll('[data-v4-role]').forEach(function(b){var t=chipText[b.getAttribute('data-v4-role')];if(t)b.textContent=en?t[1]:t[0];});
  }
  var weakEl=$('v4-weak');
  if(weakEl)weakEl.textContent=en?'Say what you did, not just where you worked: led, grew, managed — and add a number.':'כתבו מה עשיתם, לא רק איפה עבדתם: הובלתי, הגדלתי, ניהלתי — והוסיפו מספר.';
 }
}
function celebrate100(){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var host=document.createElement('div');host.className='qc-confetti';host.setAttribute('aria-hidden','true');
 var colors=['#10b981','#f59e0b','#3b82f6','#ec4899','#facc15'];
 for(var i=0;i<36;i++){var piece=document.createElement('i');
  piece.style.left=(8+Math.random()*84)+'%';
  piece.style.background=colors[i%colors.length];
  piece.style.animationDelay=(Math.random()*0.35)+'s';
  piece.style.transform='rotate('+(Math.random()*360)+'deg)';
  host.appendChild(piece);}
 document.body.appendChild(host);
 setTimeout(function(){host.remove()},2600);
}
var zoom=1;
function setZoom(d){zoom=d===0?1:Math.max(.7,Math.min(1.4,zoom+d));var e=$('cv-preview-stack');if(e)e.style.transform='scale('+zoom+')';var l=$('v4-zoom-label');if(l)l.textContent=Math.round(zoom*100)+'%'}
window.QCV4Zoom=setZoom;
window.QCV4Update=update;

function jobMatch(){
 var ad=val('in-job-ad'), out=$('job-match-result'); if(!out)return;
 if(ad.length<40){out.textContent=window.QCCvLang==='en'?'Paste a fuller job ad to check the match.':'הדביקו מודעה מלאה יותר כדי לבדוק התאמה.';return;}
 var stop={'עם':1,'של':1,'על':1,'את':1,'או':1,'גם':1,'לא':1,'יש':1,'כל':1,'מה':1,'זה':1,'זו':1,'אנחנו':1,'דרוש':1,'דרושה':1,'משרה':1,'עבודה':1,'ניסיון':1,'יכולת':1,'גבוהה':1,'טובה':1,'the':1,'and':1,'for':1,'with':1,'you':1,'our':1,'are':1,'will':1};
 var words=(ad.toLowerCase().match(/[a-z][a-z0-9+#.-]{1,}|[\u0590-\u05FF]{3,}/g)||[]);
 var freq={}; words.forEach(function(w){w=w.replace(/[.\-]+$/,'');if(!stop[w]&&w.length>2)freq[w]=(freq[w]||0)+1;});
 var keys=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a]}).slice(0,18);
 var cv=['in-title','in-summary','in-experience','in-education','in-projects','in-certifications','in-volunteering','in-skills','in-languages'].map(val).join(' ').toLowerCase();
 var have=keys.filter(function(k){return cv.indexOf(k)>-1});
 var missing=keys.filter(function(k){return cv.indexOf(k)===-1});
 var pct=keys.length?Math.round(have.length/keys.length*100):0;
 track('job_match_check',{score:pct});
 out.innerHTML=window.QCCvLang==='en'?'<strong style="color:#6ee7b7">Match: '+pct+'%</strong><br>Already in your resume: '+(have.join(', ')||'—')+'<br>You might be missing (add only if true): '+(missing.slice(0,8).join(', ')||'—'):'<strong style="color:#6ee7b7">התאמה: '+pct+'%</strong><br>כבר בקורות החיים: '+(have.join(', ')||'—')+'<br>אולי חסר לכם (הוסיפו רק אם זה נכון): '+(missing.slice(0,8).join(', ')||'—');
}
window.QCJobMatch=jobMatch;
function boot(){
 /* v10: progress panel inside the scrolling form column, not fixed chrome
    above it (it was eating ~300px and leaving a stuck-looking form slice). */
 try{
  var panel=document.querySelector('#studio-view>.v4-panel');
  var col=$('studio-form-column');
  if(panel&&col&&panel.parentNode!==col){panel.id='v4-progress-panel';col.insertBefore(panel,col.firstChild);}
  var tipsEl=$('v4-ats-tips'); if(tipsEl){tipsEl.setAttribute('role','status');tipsEl.setAttribute('aria-live','polite');}
 }catch(e){}
 document.querySelectorAll('[data-v4-role]').forEach(function(b){b.addEventListener('click',function(){role(b.getAttribute('data-v4-role'))})});
 var ba=$('v4-ba-range'),box=$('v4-ba');
 if(ba&&box){ba.addEventListener('input',function(){box.style.setProperty('--ba',ba.value+'%')});
 var drag=function(e){var r=box.getBoundingClientRect();var pct=Math.max(5,Math.min(95,Math.round((e.clientX-r.left)/r.width*100)));ba.value=pct;box.style.setProperty('--ba',pct+'%')};
 box.addEventListener('pointerdown',function(e){if(e.target===ba)return;drag(e);var mv=function(ev){drag(ev)};var up=function(){document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up)};document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up)});}
 document.addEventListener('input',function(e){if(e.target.closest&&e.target.closest('#studio-view')){var s=$('v4-saved');if(s){s.dataset.touched='1';s.textContent=window.QCCvLang==='en'?'Saving…':'שומרים…';clearTimeout(s._t);s._t=setTimeout(function(){s.textContent=window.QCCvLang==='en'?'Saved just now':'נשמר עכשיו'},500);}setTimeout(update,30)}},true);
 var jm=$('btn-job-match'); if(jm)jm.addEventListener('click',jobMatch);
 update();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
function track(n,p){if(window.QCTrack)QCTrack(n,p||{})}
function val(id){var e=$(id);return e?String(e.value||'').trim():''}
function samplePdf(){
 track('download_sample_pdf');
 var text='QuickCV sample\n\nNoa Cohen - National Sales Manager\nLed a team of 12 and grew targets by 35%.\nBuilt sales processes and key-account retention.\n\nCreated with QuickCV - www.quickcv.co.il';
 try{
  var J=window.jspdf&&window.jspdf.jsPDF;
  if(J){var d=new J();d.setFontSize(20);d.text('QuickCV sample',20,25);d.setFontSize(12);d.text(d.splitTextToSize(text,170),20,40);d.save('QuickCV-sample.pdf');return}
 }catch(e){}
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download='QuickCV-sample.txt';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},1000);
}
window.QCV4Sample=samplePdf;
function role(field){track('start_edit',{role:field});if(window.applyIndustryPreset)applyIndustryPreset(field);setTimeout(update,80)}
window.QCV4Role=role;
function checks(){
 var exp=val('in-experience'),skills=val('in-skills');
 return [
  ['פרטים',!!(val('in-name')&&val('in-phone')&&val('in-email'))],
  ['ניסיון',exp.length>80],
  ['עיצוב',true],
  ['הורדה',!!(val('in-name')&&exp.length>40&&skills.length>10)]
 ];
}
function update(){
 var c=checks(),done=c.filter(function(x){return x[1]}).length,pct=Math.round(done/c.length*100);
 var bar=$('v4-progress-bar'),label=$('v4-progress-label'),list=$('v4-checks');
 if(bar)bar.style.width=pct+'%'; if(label)label.textContent=pct+'% הושלם';
 if(list)list.innerHTML=c.map(function(x){return '<span class="'+(x[1]?'ok':'')+'">'+(x[1]?'✓ ':'○ ')+x[0]+'</span>'}).join('');
 var score=window.QCStrength?QCStrength.compute():null;
 var s=$('v4-ats-score'),tips=$('v4-ats-tips');
 if(score&&s)s.textContent=score.score+'/100';
 if(score&&tips)tips.textContent=score.missing.length?('כדי לשפר: '+score.missing.slice(0,3).join(' · ')):'נראה טוב. אפשר להוריד.';
 var weak=/אחראי על|עבדתי ב|טיפלתי ב|הייתי חלק/.test(val('in-experience')+' '+val('in-summary'));
 var w=$('v4-weak'); if(w)w.hidden=!weak;
 var saved=$('v4-saved'); if(saved)saved.textContent='נשמר עכשיו';
}
var zoom=1;
function setZoom(d){zoom=Math.max(.7,Math.min(1.4,zoom+d));var e=$('cv-preview-stack');if(e)e.style.transform='scale('+zoom+')';var l=$('v4-zoom-label');if(l)l.textContent=Math.round(zoom*100)+'%'}
window.QCV4Zoom=setZoom;
function boot(){
 document.querySelectorAll('[data-v4-role]').forEach(function(b){b.addEventListener('click',function(){role(b.getAttribute('data-v4-role'))})});
 var ba=$('v4-ba-range'),box=$('v4-ba');
 if(ba&&box)ba.addEventListener('input',function(){box.style.setProperty('--ba',ba.value+'%')});
 document.addEventListener('input',function(e){if(e.target.closest&&e.target.closest('#studio-view'))setTimeout(update,30)},true);
 document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('button,a');if(!t)return;
  if(t.id==='btn-open-bit')track('click_bit');
  if(t.id==='btn-download-pdf'||t.id==='btn-download-pdf-mobile'||t.id==='studio-pay-cta')track('reach_payment');
  if(t.id==='btn-download-cv-pdf')track('download_pdf');
 },true);
 update();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

(function(){function track(name,params){try{window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:name},params||{}));if(window.gtag)gtag('event',name,params||{});if(window.va)va('event',{name:name,data:params||{}});}catch(e){}}
window.QCTrack=track;
var __qcErrSeen={};
window.addEventListener('error',function(e){try{var m=String((e&&e.message)||'error').slice(0,120);if(__qcErrSeen[m])return;__qcErrSeen[m]=1;track('js_error',{message:m,source:String((e&&e.filename)||'').split('/').pop(),line:(e&&e.lineno)||0});}catch(_){}});
window.addEventListener('unhandledrejection',function(e){try{var m=String((e&&e.reason&&e.reason.message)||(e&&e.reason)||'rejection').slice(0,120);if(__qcErrSeen[m])return;__qcErrSeen[m]=1;track('js_error',{message:m,source:'promise'});}catch(_){}});
track('page_view',{page_path:location.pathname});
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('button,a');if(!t)return;
if(t.id==='home-cta'||t.id==='home-offer-cta'||t.id==='seo-landing-cta'||t.classList.contains('home-nav-cta'))track('start_edit');
if(t.id==='btn-open-bit')track('click_bit');
if(t.id==='btn-pay-paybox-direct'||t.id==='btn-pay-paybox')track('click_paybox');
if(t.id==='btn-paybox-paid')track('click_paid');
if(t.id==='btn-download-pdf'||t.id==='btn-download-pdf-2'||t.id==='btn-download-pdf-mobile'||t.id==='btn-download-pdf-cl'||t.id==='btn-download-pdf-3'||t.id==='btn-preview-sticky-pay'||t.id==='btn-download-pdf-preview'||t.id==='btn-download-pdf-home'||t.id==='btn-download-pdf-offer'||t.id==='studio-pay-cta'){track('click_pay');track('reach_payment');track('finish_edit');}
if(t.id==='btn-download-free'||t.id==='btn-download-free-2'||t.id==='btn-download-free-mobile'||t.id==='btn-download-free-preview'||t.id==='btn-sample-pdf-free')track('finish_edit');
if(t.id==='btn-download-cv-pdf')track('download_pdf');},true);
window.addEventListener('qc:payment-success',function(){track('payment_success')});
window.addEventListener('qc:finish-edit',function(){track('finish_edit')});
})();

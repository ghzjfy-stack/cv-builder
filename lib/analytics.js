(function(){function track(name,params){try{window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:name},params||{}));if(window.gtag)gtag('event',name,params||{});if(window.va)va('event',{name:name,data:params||{}});}catch(e){}}
window.QCTrack=track;track('page_view',{page_path:location.pathname});
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('button,a');if(!t)return;
if(t.id==='home-cta'||t.id==='home-offer-cta'||t.id==='seo-landing-cta'||t.classList.contains('home-nav-cta'))track('start_edit');
if(t.id==='btn-open-bit')track('click_bit');
if(t.id==='btn-download-pdf'||t.id==='btn-download-pdf-mobile'||t.id==='studio-pay-cta'){track('click_pay');track('reach_payment');track('finish_edit');}
if(t.id==='btn-download-free'||t.id==='btn-download-free-mobile'||t.id==='btn-download-free-2'){track('finish_edit');track('download_free_pdf');}
if(t.id==='btn-download-cv-pdf')track('download_pdf');},true);
window.addEventListener('qc:payment-success',function(){track('payment_success')});
window.addEventListener('qc:finish-edit',function(){track('finish_edit')});
})();

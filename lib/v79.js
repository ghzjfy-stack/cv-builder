/* QuickCV final layer: dock/sample/example labels stay exact in HE/EN. */
(function () {
  'use strict';
  function en() {
    return window.QCCvLang === 'en' || document.documentElement.lang === 'en';
  }
  function set(id, he, enText) {
    var el = document.getElementById(id);
    if (!el) return;
    var text = en() ? enText : he;
    if (el.textContent !== text) el.textContent = text;
    el.setAttribute('dir', en() ? 'ltr' : 'rtl');
  }
  function syncExampleNote() {
    var note = document.getElementById('preview-example-note');
    if (!note) return;
    var ids = ['in-name', 'in-title', 'in-phone', 'in-email', 'in-location', 'in-summary', 'in-experience', 'in-education', 'in-skills'];
    var empty = ids.every(function (id) {
      var el = document.getElementById(id);
      return !el || !String(el.value || '').trim();
    });
    var dummy = window.QCDummy && window.QCDummy.active && !window.QCDummy.dirty;
    note.hidden = !(empty || dummy);
    note.textContent = en()
      ? 'This is just an example. Fill in your details and the preview will switch to yours.'
      : 'זו רק דוגמה. מלאו את הפרטים שלכם והתצוגה תתחלף בהם.';
  }
  function sweep() {
    set('btn-sample-pdf-form', 'עמוד מלא', 'Full page');
    set('mobile-free-label', 'חינם עם תווית', 'Free with label');
    var previewOpen = document.getElementById('preview-column')?.classList.contains('mobile-preview-open');
    set('mobile-preview-label', previewOpen ? 'עריכה' : 'תצוגה', previewOpen ? 'Edit' : 'Preview');
    var toggle = document.getElementById('btn-mobile-preview-toggle');
    if (toggle) toggle.setAttribute('aria-pressed', previewOpen ? 'true' : 'false');
    syncExampleNote();
    if (window.QCSamplePreview && window.QCSamplePreview.fit) window.QCSamplePreview.fit();
  }
  var timer = null;
  function soon() {
    clearTimeout(timer);
    timer = setTimeout(sweep, 40);
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.lang-chip,#btn-mobile-preview-toggle,.preview-close,[onclick*="goStep"],[onclick*="showStudio"]')) {
      [0, 80, 250].forEach(function (d) { setTimeout(sweep, d); });
    }
  }, true);
  document.addEventListener('input', soon, true);
  new MutationObserver(soon).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang', 'dir', 'class']
  });
  if (document.body) {
    new MutationObserver(soon).observe(document.body, {
      attributes: true,
      attributeFilter: ['class']
    });
  }
  document.addEventListener('DOMContentLoaded', sweep);
  window.addEventListener('load', sweep);
  sweep();
  window.QCV79 = { sweep: sweep };
})();

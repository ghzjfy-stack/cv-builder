/* QuickCV v80 final layer: exact EN/HE remnants in studio chrome,
   sample preview and PDF-ready sheet. Scoped to known strings only —
   user-typed content is never rewritten. */
(function () {
  'use strict';
  function en() {
    return window.QCCvLang === 'en' || document.documentElement.lang === 'en' ||
      /^\/en\/?$/.test(location.pathname);
  }
  var PAIRS = [
    ['עמוד מלא', 'Full page'],
    ['ה-PDF מוכן', 'Your PDF is ready'],
    ['באייפון צריך עוד לחיצה אחת כדי לשמור את הקובץ או לשלוח בוואטסאפ.',
     'On iPhone, one more tap saves the file or sends it on WhatsApp.'],
    ['שמרו את ה-PDF', 'Save the PDF'],
    ['שלחו בוואטסאפ', 'Send on WhatsApp'],
    ['סגרו ונסו שוב', 'Close and try again'],
    ['קורות חיים לפי תחום', 'Resumes by field'],
    ['התחילו עם דוגמה', 'Start with an example'],
    ['Service צבאי', 'Military service'],
    ['שירות צבאי', 'Military service'],
    ['נ״כ', 'NK'],
    ['מנהלת Sales עם 6 שנות ניסיון. הובלתי צוותים, עמדתי ביעדים והגדלתי Sales ללקוחות עסקיים.',
     'Sales manager with 6 years of experience. I have led teams, met targets and grown sales to business clients.'],
    ['מנהלת מכירות עם 6 שנות ניסיון. הובלתי צוותים, עמדתי ביעדים והגדלתי מכירות ללקוחות עסקיים.',
     'Sales manager with 6 years of experience. I have led teams, met targets and grown sales to business clients.'],
    ['2016 – 2019 Inside Sales Rep שורליין בע"מ Sales בטלפון CRM דוחות וטיפול בפניות. עבודה vs לקוחות קטנים וגדולים.',
     '2016 – 2019 Inside Sales Rep, Shoreline Ltd. Phone sales, CRM, reports and handling enquiries from small and large clients.'],
    ['resume לפי Field', 'Resumes by field'],
    ['[הטלפון שלכם]', '[Your phone]'],
    ['[האימייל שלכם]', '[Your email]'],
    ['[לינקדאין שלכם]', '[Your LinkedIn]']
  ];
  function sampleActive() {
    var note = document.getElementById('preview-example-note');
    return !!(window.QCDummy && window.QCDummy.active && !window.QCDummy.dirty) ||
      !!(note && !note.hidden);
  }
  function roots() {
    var list = ['#pdf-ready-sheet', '#seo-landing-view', '.home-stage', '.ba-compare',
      '#btn-sample-pdf-form', '#btn-sample-pdf-home', '#mobile-dock'];
    if (sampleActive()) list.push('#preview-column', '#cv-preview', '.cv-page');
    var out = [];
    list.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) { out.push(el); });
    });
    return out;
  }
  function sweep() {
    var toEn = en();
    roots().forEach(function (root) {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var text = node.nodeValue;
        if (!text || !text.trim()) return;
        PAIRS.forEach(function (pair) {
          var from = toEn ? pair[0] : pair[1];
          var to = toEn ? pair[1] : pair[0];
          if (text.indexOf(from) >= 0) text = text.split(from).join(to);
        });
        if (text !== node.nodeValue) node.nodeValue = text;
      });
    });
    var btn = document.getElementById('btn-sample-pdf-form');
    if (btn) btn.textContent = toEn ? 'Full page' : 'עמוד מלא';
  }
  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(sweep, 60); }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.lang-chip,[onclick*="goStep"],[onclick*="showStudio"],#btn-mobile-preview-toggle')) {
      [0, 120, 400].forEach(function (d) { setTimeout(sweep, d); });
    }
  }, true);
  new MutationObserver(soon).observe(document.documentElement, {
    attributes: true, attributeFilter: ['lang', 'dir']
  });
  document.addEventListener('DOMContentLoaded', sweep);
  window.addEventListener('load', sweep);
  sweep();
  window.QCV80 = { sweep: sweep };
})();

/* QuickCV v72 — EN Work experience fully English (badge, hint, add/delete,
   field labels, placeholders, present button, preset chips, status),
   HE restored on switch back. User-typed values never touched.
   Also reveals the page only after the language sweep, so no
   mixed-language flash on load. */
(function () {
  'use strict';
  function isEn() {
    return window.QCCvLang === 'en' || document.documentElement.lang === 'en';
  }
  var PRESET = {
    sales: ['מכירות ושירות', 'Sales & service'],
    ops: ['ניהול ותפעול', 'Management & operations'],
    admin: ['אדמיניסטרציה', 'Administration'],
    support: ['תמיכה טכנית', 'Technical support'],
    tech: ['הייטק / פיתוח', 'Tech / development']
  };
  function setText(el, t) { if (el && el.textContent !== t) el.textContent = t; }

  function fixExperience() {
    var en = isEn();
    var title = document.getElementById('label-experience');
    setText(title, en ? 'Work experience' : 'ניסיון תעסוקתי');
    var hint = document.getElementById('experience-section-hint');
    setText(hint, en ? 'Each job is its own block — tap below to add another'
                     : 'כל משרה בבלוק נפרד — לחצו למטה להוספה');
    var add = document.getElementById('btn-add-experience-label');
    setText(add, en ? 'Add Another Job' : 'הוסף משרה נוספת');
    var status = document.getElementById('experience-add-status');
    if (status && status.textContent) {
      var s = en ? status.textContent.replace(/משרה\s*(\d+)/g, 'Job $1')
                 : status.textContent.replace(/\bJob\s*(\d+)/g, 'משרה $1');
      setText(status, s);
    }
    var host = document.getElementById('experience-items');
    if (!host) return;
    Array.prototype.forEach.call(host.querySelectorAll('.experience-card'), function (card, i) {
      setText(card.querySelector('.experience-card-badge'), (en ? 'Job ' : 'משרה ') + (i + 1));
      var remove = card.querySelector('[data-remove-job]');
      if (remove) {
        var lbl = en ? 'Delete job' : 'מחיקת משרה';
        remove.title = lbl; remove.setAttribute('aria-label', lbl);
        setText(remove.querySelector('span'), lbl);
      }
      Array.prototype.forEach.call(card.querySelectorAll('.experience-field'), function (wrap) {
        var cap = wrap.querySelector('.experience-field-label');
        if (!cap) return;
        if (wrap.querySelector('[data-job-employer]')) setText(cap, en ? 'Company' : 'שם חברה/ארגון');
        else if (wrap.querySelector('[data-job-role]')) setText(cap, en ? 'Job title' : 'תפקיד');
        else if (wrap.querySelector('[data-job-dates]')) setText(cap, en ? 'Dates / years' : 'תאריכים/שנים');
        else if (wrap.querySelector('[data-job-desc]')) setText(cap, en ? 'Role description / achievements' : 'תיאור תפקיד / הישגים');
      });
      var ph = [
        ['[data-job-employer]', 'לדוגמה: חברת דמו', 'e.g. Demo Ltd'],
        ['[data-job-role]', 'לדוגמה: מנהל פרויקטים', 'e.g. Project manager'],
        ['[data-job-dates]', 'לדוגמה: 2021 – היום', 'e.g. 2021 – Present'],
        ['[data-job-desc]', '• הובלתי צוות ועברתי את היעד ב־35%\n• בניתי תהליך עבודה מול לקוחות מרכזיים',
         '• Led a team and grew targets by 35%\n• Built processes with key accounts']
      ];
      ph.forEach(function (p) {
        var el = card.querySelector(p[0]);
        if (el) el.placeholder = en ? p[2] : p[1];
      });
      Array.prototype.forEach.call(card.querySelectorAll('.experience-present-btn,[data-present-job]'), function (b) {
        setText(b, en ? 'Currently working here' : 'עדיין עובד כאן');
      });
      setText(card.querySelector('.experience-presets-title'), en ? 'Examples' : 'דוגמאות');
      Array.prototype.forEach.call(card.querySelectorAll('[data-preset-id]'), function (chip) {
        var pair = PRESET[chip.getAttribute('data-preset-id')];
        if (pair) setText(chip, en ? pair[1] : pair[0]);
      });
      /* move up/down aria */
      Array.prototype.forEach.call(card.querySelectorAll('[data-move-dir]'), function (b) {
        var up = b.getAttribute('data-move-dir') === '-1';
        var t = en ? (up ? 'Move up' : 'Move down') : (up ? 'העבר למעלה' : 'העבר למטה');
        b.title = t; b.setAttribute('aria-label', t);
      });
    });
  }

  var queued = false;
  function run() {
    if (queued) return; queued = true;
    requestAnimationFrame(function () {
      queued = false;
      try { fixExperience(); } catch (e) {}
    });
  }
  function reveal() {
    try { fixExperience(); } catch (e) {}
    if (window.__qcLangRevealTimer) clearTimeout(window.__qcLangRevealTimer);
    document.documentElement.classList.remove('qc-lang-pending');
  }

  /* Reveal only after earlier deferred layers had their first sweep:
     two frames after DOMContentLoaded, hard cap handled in <head>. */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      requestAnimationFrame(function () { requestAnimationFrame(reveal); });
    });
  } else {
    requestAnimationFrame(function () { requestAnimationFrame(reveal); });
  }
  [0, 80, 300, 800, 1600].forEach(function (d) { setTimeout(run, d); });

  /* Language switch: fix in the same frame the click lands, then again
     after late layers re-render cards. */
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.lang-chip[data-lang]')) {
      [0, 60, 250, 700].forEach(function (d) { setTimeout(run, d); });
    }
  }, true);
  new MutationObserver(run).observe(document.documentElement,
    { attributes: true, attributeFilter: ['lang', 'dir'] });
  var host = document.getElementById('experience-items');
  if (host) new MutationObserver(run).observe(host, { childList: true, subtree: true });
  window.QCV72 = { run: fixExperience };
})();

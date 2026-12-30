/* QuickCV v85: root-cause fix for v84 live misses.
   Why v84 missed live: its MutationObserver used a resetting
   debounce (clearTimeout on every body mutation). The studio
   preview re-renders constantly, so the 30ms timer kept being
   pushed back and fix() starved after entryEditor re-created the
   military inputs with English placeholders. It also setAttribute
   unconditionally, feeding its own observer.
   v85: throttle with max-wait (never starves), a cheap 700ms
   poll as backstop, write-only-when-different, and ownership of
   the access banner (#studio-timer-label/value) whose value old
   layers left as "28 days left" in Hebrew. Toasts kept from v84.
   User content never touched: placeholders + banner/toast chrome. */
(function () {
  'use strict';
  function lang() {
    if (window.QCCvLang === 'en' || window.QCCvLang === 'he') return window.QCCvLang;
    if (/^\/en\/?$/.test(location.pathname)) return 'en';
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'he') return q;
    } catch (e) {}
    return document.documentElement.lang === 'en' ? 'en' : 'he';
  }
  function setPh(el, v) {
    if (el && el.getAttribute('placeholder') !== v) el.setAttribute('placeholder', v);
  }
  function setText(el, v) {
    if (el && el.textContent !== v) el.textContent = v;
  }
  var BODY = {
    'Squad commander, Air Force': 'מפקד כיתה, חיל האוויר',
    'Squad commander': 'מפקד כיתה',
    'Air Force': 'חיל האוויר',
    'Tel Aviv': 'תל אביב',
    'Tel Aviv University': 'אוניברסיטת תל אביב',
    'Noa Cohen': 'נועה כהן',
    'Project manager': 'מנהל פרויקטים',
    'Demo Ltd': 'חברת דמו',
    'Demo company': 'חברת דמו',
    'Team management': 'ניהול צוותים',
    'BA in Business Administration': 'תואר ראשון במנהל עסקים'
  };
  var BODY_REV = {};
  Object.keys(BODY).forEach(function (k) { if (!(BODY[k] in BODY_REV)) BODY_REV[BODY[k]] = k; });
  function phTranslate(v, toEn) {
    var m = v.trim().match(/^(e\.g\.\s*|לדוגמה:\s*)([\s\S]+)$/);
    if (!m) return null;
    var body = m[2].trim();
    var date = body.match(/^(\d{4})\s*[-–—]\s*(\d{4}|Present|היום)$/);
    if (date) {
      var tail = /^\d{4}$/.test(date[2]) ? date[2] : (toEn ? 'Present' : 'היום');
      return (toEn ? 'e.g. ' : 'לדוגמה: ') + date[1] + ' - ' + tail;
    }
    var isHe = /[\u0590-\u05ff]/.test(body);
    if (toEn && isHe && body in BODY_REV) return 'e.g. ' + BODY_REV[body];
    if (!toEn && !isHe && body in BODY) return 'לדוגמה: ' + BODY[body];
    if (toEn === !isHe) return (toEn ? 'e.g. ' : 'לדוגמה: ') + body;
    return null;
  }
  var TOAST = {
    'Free preview. The clean download is 10 NIS for 30 days.': 'התצוגה חינם. ההורדה הנקייה ב-10 ש״ח ל-30 יום.',
    'Free preview. The clean download is 10 NIS for 30 days.': 'התצוגה חינם. ההורדה הנקייה ב-10 ש״ח ל-30 יום.',
    'One moment — preparing the download…': 'רגע אחד — מכינים את ההורדה…',
    'Download started.': 'ההורדה התחילה.',
    'Cover letter downloaded.': 'המכתב המקדים ירד.'
  };
  var TOAST_REV = {};
  Object.keys(TOAST).forEach(function (k) { TOAST_REV[TOAST[k]] = k; });
  var PREVIEW = '#cv-preview-stack,#cv-target,#cl-target,.cv-sheet,#sample-pdf-frame,script,style';
  var fixing = false;
  function fix() {
    if (fixing) return;
    fixing = true;
    try {
      var toEn = lang() === 'en';
      document.querySelectorAll('[placeholder]').forEach(function (el) {
        if (el.closest && el.closest(PREVIEW)) return;
        var v = el.getAttribute('placeholder');
        if (!v) return;
        var out = phTranslate(v, toEn);
        if (out) setPh(el, out);
      });
      document.querySelectorAll('#military-items [data-entry-title], #in-military-role').forEach(function (el) {
        setPh(el, toEn ? 'e.g. Squad commander, Air Force' : 'לדוגמה: מפקד כיתה, חיל האוויר');
      });
      document.querySelectorAll('#military-items [data-entry-dates], #in-military-years').forEach(function (el) {
        setPh(el, toEn ? 'e.g. 2012 - 2015' : 'לדוגמה: 2012 - 2015');
      });
      document.querySelectorAll('#military-items [data-entry-org]').forEach(function (el) {
        setPh(el, toEn ? 'e.g. Air Force' : 'לדוגמה: חיל האוויר');
      });
      /* access banner: label + days value, both directions */
      var label = document.getElementById('studio-timer-label');
      var value = document.getElementById('studio-timer-value');
      if (label) {
        var lt = label.textContent.trim();
        if (/נגמרו|expired/i.test(lt)) setText(label, toEn ? 'Access expired' : 'נגמרו 30 הימים');
        else if (lt) setText(label, toEn ? 'Open for editing and downloads' : 'פתוח לעריכה והורדה');
      }
      if (value) {
        var vm = value.textContent.match(/(\d+)/);
        if (vm && /יום|ימים|day/i.test(value.textContent)) {
          var d = +vm[1];
          setText(value, toEn ? (d + (d === 1 ? ' day left' : ' days left')) : ('נותרו ' + d + ' ימים'));
          value.setAttribute('dir', toEn ? 'ltr' : 'rtl');
        }
      }
      ['qc-toast', 'qc-pay-toast', 'download-status'].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        var t = (el.textContent || '').trim();
        if (!t) return;
        if (!toEn && t in TOAST) setText(el, TOAST[t]);
        else if (toEn && t in TOAST_REV) setText(el, TOAST_REV[t]);
      });
    } finally { fixing = false; }
  }
  /* throttle with max-wait: first mutation schedules, later ones
     do not push it back, so constant preview re-renders cannot
     starve the fix the way v84's resetting debounce did. */
  var pending = null;
  function soon() {
    if (pending) return;
    pending = setTimeout(function () { pending = null; fix(); }, 40);
  }
  fix();
  if (window.MutationObserver) {
    new MutationObserver(soon).observe(document.documentElement, {
      attributes: true, attributeFilter: ['lang', 'dir']
    });
    if (document.body) {
      new MutationObserver(soon).observe(document.body, {
        childList: true, subtree: true, characterData: true,
        attributes: true, attributeFilter: ['placeholder']
      });
    }
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.lang-chip')) {
      [0, 80, 250, 600, 1200].forEach(function (d) { setTimeout(fix, d); });
    }
  }, true);
  document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', fix);
  setInterval(fix, 700);
  window.QCV85 = { fix: fix, lang: lang };
})();

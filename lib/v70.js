/* QuickCV v70 — EN->HE with no leftovers, single preview, Hebrew
   sentence bank in Hebrew, spacing, sample identity. Runs last. */
(function () {
  'use strict';
  function lang() {
    return (window.QCCvLang === 'en' || document.documentElement.lang === 'en') ? 'en' : 'he';
  }
  var HE = /[\u0590-\u05ff]/;

  /* Extra EN->HE pairs for dynamic chrome earlier layers missed.
     Longest first; applied only in Hebrew mode, UI only. */
  var TO_HE = [
    ['Ready-made sentences by field', 'משפטים מוכנים לפי תחום'],
    ['Ready sentences by field', 'משפטים מוכנים לפי תחום'],
    ['Choose a field and tap a sentence to add it to your experience.', 'בחרו תחום ולחצו על משפט כדי להוסיף אותו לניסיון.'],
    ['Pick a field and tap a sentence to add it to your experience.', 'בחרו תחום ולחצו על משפט כדי להוסיף אותו לניסיון.'],
    ['Start from an example for your role:', 'התחילו מדוגמה לפי התפקיד:'],
    ['Open for editing and downloads', 'פתוח לעריכה והורדה'],
    ['Editing and downloads for 30 days', 'עריכה והורדות ל-30 יום'],
    ['Free preview', 'תצוגה חינם'],
    ['Clean file ready to send', 'נקי בלי הכיתוב דוגמה על הדף'],
    ['How ready is it?', 'כמה הקורות חיים מוכנים'],
    ['How much is ready', 'כמה כבר מוכן'],
    ['Readability score:', 'ציון קריאות:'],
    ['Saved automatically', 'נשמר אוטומטית'],
    ['Saved just now', 'נשמר עכשיו'],
    ['Autosaved', 'נשמר אוטומטית'],
    ['Next step:', 'הצעד הבא:'],
    ['Ready to download.', 'מוכן להורדה.'],
    ['Choose a field', 'בחרו תחום'],
    ['Pick a field', 'בחרו תחום'],
    ['Customer service', 'שירות לקוחות'],
    ['No experience', 'ללא ניסיון'],
    ['Cover letter', 'מכתב מקדים'],
    ['Work experience', 'ניסיון תעסוקתי'],
    ['Download Word', 'הורידו Word'],
    ['Download PNG image', 'הורידו תמונה PNG'],
    ['Download PDF', 'הורידו PDF'],
    ['Check match', 'בדקו התאמה'],
    ['Job posting', 'מודעת דרושים'],
    ['Job ad', 'מודעת דרושים'],
    ['days left', 'ימים נותרו'],
    ['Details', 'פרטים'],
    ['Experience', 'ניסיון'],
    ['Download', 'הורדה'],
    ['Design', 'עיצוב'],
    ['Preview', 'תצוגה'],
    ['Summary', 'תקציר'],
    ['Education', 'השכלה'],
    ['Languages', 'שפות'],
    ['Skills', 'כישורים'],
    ['Sales', 'מכירות'],
    ['Tech', 'הייטק'],
    ['Continue', 'המשך'],
    ['Back', 'חזרה'],
    ['Close', 'סגירה']
  ].sort(function (a, b) { return b[0].length - a[0].length; });

  function fixSpaces(t) {
    return t
      .replace(/התצוגה מקדימה המקדימה/g, 'התצוגה המקדימה')
      .replace(/תצוגה מקדימה מקדימה/g, 'תצוגה מקדימה')
      .replace(/\b[Pp]review preview\b/g, 'Preview')
      .replace(/thedescription/g, 'the description')
      .replace(/אתתיאור/g, 'את התיאור')
      .replace(/\bfor10\b/g, 'for 10')
      .replace(/(\d)NIS/g, '$1 NIS')
      .replace(/(\d)ש״ח/g, '$1 ש״ח')
      .replace(/download\.Your/g, 'download. Your')
      .replace(/להורדה\.הגישה/g, 'להורדה. הגישה')
      .replace(/הכיתוב דוגמה על הדף,ב-10/g, 'הכיתוב דוגמה על הדף, ב-10')
      .replace(/ש״חבלי/g, 'ש״ח בלי')
      .replace(/(\d{4})(Present|נוכחי)/g, '$1 – $2')
      .replace(/(\d{4})(\d{4})/g, '$1 – $2')
      .replace(/•(?=\S)/g, '• ');
  }

  function fixIdentity(t) {
    /* Sample identity is Noa Cohen everywhere (home/placeholders). */
    return t
      .replace(/ישראל ישראלי/g, 'נועה כהן')
      .replace(/Israel Israeli/g, 'Noa Cohen')
      .replace(/israel\.israeli@example\.com/g, '[האימייל שלכם]')
      .replace(/israel@example\.com/g, '[האימייל שלכם]')
      .replace(/linkedin\.com\/in\/(sarahcohen|noalevi|noacohen)/g, 'linkedin.com/in/noa-cohen');
  }

  function skip(el) {
    if (!el || !el.closest) return true;
    return !!el.closest('#cv-preview-stack,#cv-target,#cl-target,.cv-sheet,input,textarea,select,[contenteditable="true"],script,style');
  }

  function sweepText() {
    if (!document.body) return;
    var he = lang() === 'he';
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(function (n) {
      if (skip(n.parentElement)) return;
      var v = fixSpaces(fixIdentity(n.nodeValue || ''));
      if (he && /[A-Za-z]/.test(v)) {
        /* Only translate chrome that is not already Hebrew prose with
           legitimate Latin brands (Word/PDF/CRM/Excel/QuickCV...). */
        TO_HE.forEach(function (p) {
          if (v.indexOf(p[0]) > -1) v = v.split(p[0]).join(p[1]);
        });
        v = v.replace(/\bField\b/g, 'תחום');
      }
      v = fixSpaces(v);
      if (v !== n.nodeValue) n.nodeValue = v;
    });
    document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function (el) {
      ['aria-label', 'title', 'placeholder'].forEach(function (a) {
        var v = el.getAttribute(a);
        if (!v) return;
        var f = fixSpaces(fixIdentity(v));
        if (he) TO_HE.forEach(function (p) { f = f.split(p[0]).join(p[1]); });
        if (f !== v) el.setAttribute(a, f);
      });
    });
    /* Placeholders match the sample identity in both languages. */
    var name = document.getElementById('in-name');
    if (name) name.placeholder = he ? 'לדוגמה: נועה כהן' : 'e.g. Noa Cohen';
    var email = document.getElementById('in-email');
    if (email) email.placeholder = he ? 'לדוגמה: name@example.com' : 'e.g. name@example.com';
    var phone = document.getElementById('in-phone');
    if (phone) phone.placeholder = he ? 'לדוגמה: 050-1234567' : 'e.g. 050-1234567';
    var li = document.getElementById('in-linkedin');
    if (li && /linkedin\.com\/in\/(\.\.\.|sarahcohen|noalevi|noacohen)/.test(li.placeholder || ''))
      li.placeholder = 'linkedin.com/in/noa-cohen';
  }

  /* Sentence bank: rebuild field menu + bullets in the active language,
     so Hebrew mode shows Hebrew sentences (and vice versa). */
  function rebuildPhrases() {
    try {
      if (typeof window.buildPhraseFieldMenu === 'function') window.buildPhraseFieldMenu();
      if (typeof window.renderPhrases === 'function') window.renderPhrases();
      if (typeof window.renderPhraseChips === 'function') window.renderPhraseChips();
      if (typeof window.renderRoleTitleChips === 'function') window.renderRoleTitleChips();
    } catch (e) { /* keep current bank */ }
    var panel = document.getElementById('phrases-panel');
    if (panel) panel.setAttribute('dir', lang() === 'en' ? 'ltr' : 'rtl');
  }

  /* Exactly one preview: drop runtime duplicates, one visible document. */
  function dedupePreview() {
    ['preview-column', 'cv-preview-stack', 'cv-preview-wrapper',
     'cl-preview-wrapper', 'cv-target', 'cl-target', 'cv-preview-page-2',
     'v4-progress-panel', 'phrases-panel'].forEach(function (id) {
      var nodes = document.querySelectorAll('[id="' + id + '"]');
      for (var i = 1; i < nodes.length; i++) nodes[i].remove();
    });
    var letter = document.body && document.body.classList.contains('qc-doc-letter');
    var stack = document.getElementById('cv-preview-stack');
    var cl = document.getElementById('cl-preview-wrapper');
    if (stack) stack.style.display = letter ? 'none' : '';
    if (cl) cl.style.display = letter ? 'block' : 'none';
    var page2 = document.getElementById('cv-preview-page-2');
    if (page2 && page2.hidden) page2.style.display = 'none';
  }

  function refresh() {
    try { if (window.QCSiteI18n && QCSiteI18n.apply) QCSiteI18n.apply(lang()); } catch (e) {}
    try { if (typeof window.QCV4Update === 'function') window.QCV4Update(); } catch (e) {}
    rebuildPhrases();
    dedupePreview();
    sweepText();
    /* Earlier sweeps may re-mix; run the ordered pass, then clean again. */
    try { if (window.QCV68 && QCV68.run) QCV68.run(); } catch (e) {}
    sweepText();
    dedupePreview();
  }

  var timers = [];
  function refreshSoon() {
    timers.forEach(clearTimeout);
    timers = [0, 80, 300, 800].map(function (d) { return setTimeout(refresh, d); });
  }

  ['setCvLang', 'requestCvLang', '__qcV19SwitchLang', 'QCV5SetLang'].forEach(function (name) {
    var tries = 0;
    (function hook() {
      var fn = window[name];
      if (typeof fn === 'function' && !fn.__qcV70) {
        var wrapped = function () {
          var out = fn.apply(this, arguments);
          refreshSoon();
          return out;
        };
        wrapped.__qcV70 = true;
        window[name] = wrapped;
        return;
      }
      if (typeof fn !== 'function' && ++tries < 40) setTimeout(hook, 250);
    })();
  });

  var lastLang = lang();
  new MutationObserver(function () {
    var now = lang();
    if (now !== lastLang) { lastLang = now; refreshSoon(); }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  setInterval(function () {
    var now = lang();
    if (now !== lastLang) { lastLang = now; refreshSoon(); }
  }, 200);

  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.lang-chip,[data-lang]')) refreshSoon();
    if (e.target.closest && e.target.closest('#doc-tab-cv,#doc-tab-letter,#include-cover-letter'))
      [60, 300].forEach(function (d) { setTimeout(dedupePreview, d); });
  }, true);

  function boot() { refresh(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  [500, 1500].forEach(function (d) { setTimeout(boot, d); });

  window.QCV70 = { refresh: refresh, dedupePreview: dedupePreview, fixSpaces: fixSpaces };
})();

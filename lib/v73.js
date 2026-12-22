/* QuickCV v73 — no "WORK ניסיון" flash, ever.
   Root cause: late language layers (v64/v68/v70/v71) re-run at
   600/1500/3000ms and partial replacements can leave a mixed
   experience heading AFTER v72 already revealed the page.
   Fix: (1) this layer runs last and normalises every experience
   heading to one full phrase in the active language;
   (2) a MutationObserver corrects any mixed heading in the same
   mutation batch, before the next paint;
   (3) on EN load the page stays hidden until headings are clean
   on two consecutive checks (hard cap in <head> still applies).
   User-typed CV content is never touched: only known heading
   elements / exact mixed-heading text nodes in chrome+preview. */
(function () {
  'use strict';
  function isEn() {
    return window.QCCvLang === 'en' || document.documentElement.lang === 'en';
  }
  var HE = 'ניסיון תעסוקתי', EN = 'Work Experience';
  var MIXED = /^(work|professional)\s+ניסיון( תעסוקתי| מקצועי)?$|^ניסיון\s+(work|experience|professional)$/i;
  var SEL = '.home-cv-h,.ba-pro-h,[data-i18n="experience"],#label-experience,.exp-section-title';

  function fixHeadings() {
    var en = isEn(), want = en ? EN : HE, changed = false;
    document.querySelectorAll(SEL).forEach(function (el) {
      var t = (el.textContent || '').trim();
      if (t === HE || t === EN || t === 'Work experience' || MIXED.test(t)) {
        /* studio form label keeps its sentence case in EN */
        var target = (el.id === 'label-experience' && en) ? 'Work experience' : want;
        if (el.textContent !== target) { el.textContent = target; changed = true; }
      }
    });
    /* any stray exact mixed heading elsewhere in chrome/preview */
    if (document.body) {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var node, hits = [];
      while ((node = walker.nextNode())) {
        if (MIXED.test(node.nodeValue.trim())) hits.push(node);
      }
      hits.forEach(function (n) {
        var p = n.parentElement;
        if (!p || p.closest('input,textarea,[contenteditable="true"]')) return;
        n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), want);
        changed = true;
      });
    }
    return changed;
  }
  function headingsClean() {
    var en = isEn(), bad = false;
    document.querySelectorAll(SEL).forEach(function (el) {
      var t = (el.textContent || '').trim();
      if (MIXED.test(t)) bad = true;
      if (en && t === HE) bad = true;
      if (!en && (t === EN || t === 'Work experience')) bad = true;
    });
    return !bad;
  }

  var guard = false;
  function run() {
    if (guard) return; guard = true;
    try { fixHeadings(); } catch (e) {}
    guard = false;
  }

  /* Correct in the mutation batch itself — before paint, no flash. */
  if (document.body) {
    new MutationObserver(function () { run(); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  new MutationObserver(run).observe(document.documentElement,
    { attributes: true, attributeFilter: ['lang', 'dir'] });
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.lang-chip[data-lang]')) {
      [0, 60, 250, 700, 1600].forEach(function (d) { setTimeout(run, d); });
    }
  }, true);
  [0, 80, 300, 800, 1600, 3200].forEach(function (d) { setTimeout(run, d); });

  /* EN load: reveal only when headings are clean twice in a row,
     so late layers cannot flash a mixed heading after reveal. */
  function revealWhenClean() {
    var cleanStreak = 0, tries = 0;
    (function check() {
      run();
      cleanStreak = headingsClean() ? cleanStreak + 1 : 0;
      tries++;
      if (cleanStreak >= 2 || tries > 20) {
        if (window.__qcLangRevealTimer) clearTimeout(window.__qcLangRevealTimer);
        document.documentElement.classList.remove('qc-lang-pending');
        run();
        return;
      }
      setTimeout(check, 120);
    })();
  }
  if (document.documentElement.classList.contains('qc-lang-pending')) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', revealWhenClean);
    } else revealWhenClean();
  } else run();
  window.QCV73 = { run: run, clean: headingsClean };
})();

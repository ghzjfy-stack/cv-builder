/* QuickCV v77 — missing-lib + spacing final layer.
   v76 shipped index.html pointing at lib/v76.js, which was never
   in the package (404), and lib/v75.js was packaged but never
   loaded. v77 loads v75 then this layer last. It also repairs
   word-join spacing the language sweeps can create (for 10 NIS,
   10 NIS, 10ש״ח, thedescription, אתתיאור, sentence.הבא, מילה,מילה)
   in UI chrome only — never CV preview or user-typed fields. */
(function () {
  'use strict';

  function fixText(t) {
    if (!t) return t;
    var out = t
      .replace(/\bfor(\d)/gi, 'for $1')
      .replace(/(\d)(NIS)\b/g, '$1 $2')
      .replace(/(\d)(ש״ח|ש"ח)/g, '$1 $2')
      .replace(/ש״ח(בלי|עם|ללא)/g, 'ש״ח $1')
      .replace(/\bthedescription\b/gi, 'the description')
      .replace(/אתתיאור/g, 'את תיאור')
      .replace(/([א-ת])\.([א-ת])/g, '$1. $2')
      .replace(/([א-ת]),([א-ת])/g, '$1, $2')
      .replace(/([a-z])\.([A-Z])/g, function (m, a, b, off, s) {
        /* leave domains / emails / file names alone */
        var around = s.slice(Math.max(0, off - 12), off + 14);
        if (/@|www\.|\.co\.|\.com|\.il|\.js|\.html|\.pdf/i.test(around)) return m;
        return a + '. ' + b;
      })
      .replace(/([א-ת])\s{2,}([א-ת])/g, '$1 $2');
    return out;
  }

  function skip(el) {
    if (!el || !el.closest) return true;
    return !!el.closest('#cv-preview-stack,#cl-preview-wrapper,#cv-target,#cl-target,.cv-sheet,#qc-print-host,input,textarea,select,[contenteditable="true"],script,style');
  }

  var observer = null;
  var debounce = null;
  function sweep() {
    if (!document.body) return;
    if (observer) observer.disconnect();
    try {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (n) {
        if (skip(n.parentElement)) return;
        var v = n.nodeValue || '';
        if (!/for\d|\dNIS|\dש|thedescription|אתתיאור|[א-ת][.,][א-ת]|[a-z]\.[A-Z]/.test(v)) return;
        var f = fixText(v);
        if (f !== v) n.nodeValue = f;
      });
      document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function (el) {
        ['aria-label', 'title', 'placeholder'].forEach(function (a) {
          var v = el.getAttribute(a);
          if (!v) return;
          var f = fixText(v);
          if (f !== v) el.setAttribute(a, f);
        });
      });
      /* Hebrew logo: Latin brand name must not be reordered/clipped
         by the RTL header. Isolate it and drop any truncate. */
      document.querySelectorAll('.home-brand-name,.studio-brand-name,.home-brand-lockup,.home-footer-logo strong').forEach(function (el) {
        el.setAttribute('dir', 'ltr');
        el.classList.remove('truncate');
      });
    } finally {
      observe();
    }
  }
  function sweepSoon() {
    clearTimeout(debounce);
    debounce = setTimeout(sweep, 80);
  }
  function observe() {
    if (!document.body) return;
    if (!observer) {
      observer = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var t = muts[i].target;
          var el = t.nodeType === 1 ? t : t.parentElement;
          if (el && !skip(el)) { sweepSoon(); return; }
        }
      });
    }
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  }

  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.lang-chip,[data-lang]')) {
      [60, 300, 800, 1600].forEach(function (d) { setTimeout(sweep, d); });
    }
  }, true);

  function boot() { sweep(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  [300, 800, 1500, 3000].forEach(function (d) { setTimeout(boot, d); });

  window.QCV77 = { sweep: sweep, fixText: fixText };
})();

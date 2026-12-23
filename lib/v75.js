/* QuickCV v75 — fix duplicated "התצוגה מקדימה המקדימה".
   Earlier layers (v70/v71) only fixed the duplication inside a single
   text node or a small element with <=3 children; the templates
   paragraph carries it split across sibling spans / a larger block,
   so it survived. This final layer normalises every variant, in one
   node or split across nodes, and keeps watching for late sweeps by
   earlier layers that re-create it. UI chrome only: never CV preview
   content or anything the user typed. */
(function () {
  'use strict';

  var DUP = /(התצוגה|תצוגה)(\s+ה?מקדימה)(\s+ה?מקדימה)+/g;
  var DUP_BARE = /(^|\s)(ה?מקדימה)(\s+ה?מקדימה)+(?=\s|$|[.,:;!?])/g;
  var DUP_EN = /\b(Preview)(\s+Preview)+\b/gi;

  function fixText(t) {
    if (!t || t.indexOf('מקדימה') === -1 && !/preview/i.test(t)) return t;
    return t
      .replace(DUP, function (m, head) {
        return head + (head === 'התצוגה' ? ' המקדימה' : ' מקדימה');
      })
      .replace(DUP_BARE, '$1$2')
      .replace(DUP_EN, '$1');
  }

  function skip(el) {
    if (!el || !el.closest) return true;
    return !!el.closest('#cv-preview-stack,#cl-preview-wrapper,#cv-target,#cl-target,.cv-sheet,#qc-print-host,input,textarea,select,[contenteditable="true"],script,style');
  }

  /* Duplication split across text nodes inside one block: find the
     second (and later) standalone מקדימה/Preview word that directly
     follows a first one (allowing only whitespace/punctuation-free
     gaps between nodes) and remove it from its own node. */
  function dedupeBlock(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    var prevWord = null; /* last significant word seen, across nodes */
    nodes.forEach(function (n) {
      if (skip(n.parentElement)) { prevWord = null; return; }
      var v = n.nodeValue || '';
      var fixed = fixText(v);
      /* Cross-node: this node starts with מקדימה/Preview and the
         previous node ended with מקדימה/Preview (or התצוגה/תצוגה
         already followed by מקדימה handled by prevWord chain). */
      var lead = fixed.match(/^(\s*)(ה?מקדימה|Preview)\b/i);
      if (lead && prevWord && /^(ה?מקדימה|preview)$/i.test(prevWord)) {
        fixed = fixed.replace(/^(\s*)(ה?מקדימה|Preview)\s*/i, '$1');
      }
      if (fixed !== v) n.nodeValue = fixed;
      var words = fixed.trim().split(/\s+/).filter(Boolean);
      if (words.length) prevWord = words[words.length - 1].replace(/[.,:;!?]+$/, '');
      else if (fixed.trim()) prevWord = null;
      /* whitespace-only node keeps prevWord so split still dedupes */
    });
  }

  function sweep() {
    if (!document.body) return;
    if (observer) observer.disconnect();
    try {
      /* Single-node fixes everywhere in UI chrome. */
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (n) {
        if (skip(n.parentElement)) return;
        var v = n.nodeValue || '';
        if (v.indexOf('מקדימה') === -1 && !/preview/i.test(v)) return;
        var f = fixText(v);
        if (f !== v) n.nodeValue = f;
      });
      /* Cross-node fixes in any block that mentions it, any size. */
      document.querySelectorAll('p,div,span,li,h1,h2,h3,h4,button,a,label,summary,section,article').forEach(function (el) {
        if (skip(el)) return;
        var text = el.textContent || '';
        if (text.length > 800) return;
        if (!/מקדימה\s+ה?מקדימה|preview\s+preview/i.test(text)) return;
        dedupeBlock(el);
      });
      /* Attributes too. */
      document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function (el) {
        if (skip(el) && el.tagName !== 'INPUT') return;
        ['aria-label', 'title', 'placeholder'].forEach(function (a) {
          var v = el.getAttribute(a);
          if (!v) return;
          var f = fixText(v);
          if (f !== v) el.setAttribute(a, f);
        });
      });
    } finally {
      observe();
    }
  }

  var observer = null;
  var debounce = null;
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

  window.QCV75 = { sweep: sweep, fixText: fixText };
})();

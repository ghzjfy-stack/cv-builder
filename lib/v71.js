/* QuickCV v71 — final residual cleanup, runs after every earlier layer.
   Fixes mixed leftovers ("נקי for 10 NIS", "✓ נקי PDF"), duplicated
   preview (word + document), and HE/EN spacing, including text split
   across sibling elements (price spans). UI chrome only: never the CV
   preview content or anything the user typed. A body observer catches
   late sweeps by earlier layers that re-mix strings after we ran. */
(function () {
  'use strict';
  function isEn() {
    return window.QCCvLang === 'en' || document.documentElement.lang === 'en';
  }

  function spacing(t) {
    return t
      .replace(/התצוגה\s+מקדימה\s+המקדימה/g, 'התצוגה המקדימה')
      .replace(/תצוגה\s+מקדימה\s+מקדימה/g, 'תצוגה מקדימה')
      .replace(/מקדימה\s+מקדימה/g, 'מקדימה')
      .replace(/\b[Pp]review\s+[Pp]review\b/g, 'Preview')
      .replace(/thedescription/gi, 'the description')
      .replace(/copythe/gi, 'copy the')
      .replace(/העתיקו\s*אתתיאור/g, 'העתיקו את התיאור')
      .replace(/אתתיאור/g, 'את התיאור')
      .replace(/העתיקואת/g, 'העתיקו את')
      .replace(/\bfor10\b/g, 'for 10')
      .replace(/(\d)NIS/g, '$1 NIS')
      .replace(/(\d)ש״ח/g, '$1 ש״ח')
      .replace(/(\d)ש"ח/g, '$1 ש"ח')
      .replace(/הכיתוב דוגמה על הדף,ב-/g, 'הכיתוב דוגמה על הדף, ב-')
      .replace(/ש״חבלי/g, 'ש״ח בלי')
      .replace(/ש"חבלי/g, 'ש"ח בלי')
      .replace(/עםסימןמים/g, 'עם הכיתוב דוגמה על הדף')
      .replace(/בליסימןמים/g, 'בלי הכיתוב דוגמה על הדף')
      .replace(/מוכןלהורדה/g, 'מוכן להורדה')
      .replace(/להורדה\.הגישה/g, 'להורדה. הגישה')
      .replace(/download\.Your/g, 'download. Your')
      .replace(/([,;:])(?=[\u0590-\u05ffA-Za-z])/g, '$1 ')
      .replace(/([.!?])(?=[\u0590-\u05ff])/g, '$1 ')
      .replace(/•(?=\S)/g, '• ')
      .replace(/✓(?=\S)/g, '✓ ')
      .replace(/(\d{4})\s*[-–]\s*(Present|נוכחי|היום)/g, '$1 – $2');
  }

  function toHe(t) {
    return t
      .replace(/נקי\s+for\s+10\s*NIS/gi, 'נקי ב-10 ש״ח')
      .replace(/נקי\s+for\b/gi, 'נקי ב-')
      .replace(/\bfor\s+10\s*NIS\b/gi, 'ב-10 ש״ח')
      .replace(/\bfor\s+30\s+days\b/gi, 'ל-30 יום')
      .replace(/Pay\s+10\s*NIS\s+once\s+and\s+it\s+stays\s+open/gi, 'משלמים 10 ש״ח פעם אחת וזה פתוח')
      .replace(/Ready-made examples to start(?:\s+from)?/gi, 'דוגמאות מוכנות להתחלה')
      .replace(/Edit this example/gi, 'ערכו את הדוגמה')
      .replace(/Clean,?\s+readable\s+structure/gi, 'מבנה נקי וקריא')
      .replace(/Clean\s+PDF/gi, 'PDF נקי')
      .replace(/נקי\s+PDF/g, 'PDF נקי')
      .replace(/Clean\s+cover\s+letter/gi, 'מכתב מקדים נקי')
      .replace(/נקי\s+cover\s+letter/gi, 'מכתב מקדים נקי')
      .replace(/cover\s+letter/gi, 'מכתב מקדים')
      .replace(/watermark-free/gi, 'בלי הכיתוב דוגמה על הדף')
      .replace(/\bno\s+watermark\\b/gi, 'בלי הכיתוב דוגמה על הדף')
      .replace(/\bwith\s+watermark\\b/gi, 'עם הכיתוב דוגמה על הדף')
      .replace(/(\d+)\s*NIS\b/g, '$1 ש״ח')
      .replace(/\bNIS\b/g, 'ש״ח')
      .replace(/\b30\s+days\b/gi, '30 יום')
      .replace(/\bFree\b/g, 'חינם')
      .replace(/\bClean\b/g, 'נקי')
      .replace(/התצוגה\s+Preview\b/g, 'התצוגה המקדימה')
      .replace(/תצוגה\s+Preview\b/g, 'תצוגה מקדימה')
      .replace(/(?<!מקדימה )\bPreview\b/g, 'תצוגה מקדימה');
  }

  function toEn(t) {
    return t
      .replace(/מבנה\s+נקי\s+וקריא/g, 'Clean, readable structure')
      .replace(/נקי\s+PDF/g, 'Clean PDF')
      .replace(/PDF\s+נקי/g, 'Clean PDF')
      .replace(/נקי\s+cover\s+letter/gi, 'Clean cover letter')
      .replace(/מכתב\s+מקדים\s+נקי/g, 'Clean cover letter')
      .replace(/נקי\s+בלי\s+הכיתוב דוגמה על הדף/g, 'Clean, no watermark')
      .replace(/תצוגה\s+חינם/g, 'Free preview')
      .replace(/בלי\s+הכיתוב דוגמה על הדף/g, 'no watermark')
      .replace(/עם\s+הכיתוב דוגמה על הדף/g, 'with watermark')
      .replace(/מכתב\s+מקדים/g, 'cover letter')
      .replace(/ב-10\s*ש״ח/g, 'for 10 NIS')
      .replace(/ל-30\s*יום/g, 'for 30 days')
      .replace(/(\d+)\s*ש״ח/g, '$1 NIS')
      .replace(/ש״ח/g, 'NIS')
      .replace(/30\s*יום/g, '30 days')
      .replace(/תצוגה\s+מקדימה/g, 'Preview')
      .replace(/נקי/g, 'Clean')
      .replace(/חינם/g, 'Free');
  }

  function fix(t) {
    if (!t || !t.trim()) return t;
    var out = spacing(t);
    out = isEn() ? toEn(out) : toHe(out);
    return spacing(out);
  }

  function skip(el) {
    if (!el || !el.closest) return true;
    return !!el.closest('#cv-preview-stack,#cl-preview-wrapper,#cv-target,#cl-target,.cv-sheet,#qc-print-host,input,textarea,select,[contenteditable="true"],script,style');
  }

  /* Split-node spacing: "watermark-free for" + <span>10</span> + " NIS",
     "הורדה נקייה מוכנה לשליחה •" + <span>10</span> + "ש״ח". */
  function splitSpacing(node) {
    var v = node.nodeValue || '';
    var next = node.nextSibling;
    if (next && next.nodeType === 1 && /\S$/.test(v) &&
        /[\w\u0590-\u05ff·•]$/.test(v.trim()) &&
        /^[\w\u0590-\u05ff]/.test((next.textContent || '').trim())) {
      v += ' ';
    }
    var prev = node.previousSibling;
    if (prev && prev.nodeType === 1 && /^\S/.test(v) &&
        /^[\w\u0590-\u05ff]/.test(v.trim()) &&
        /[\w\u0590-\u05ff]$/.test((prev.textContent || '').trim())) {
      v = ' ' + v;
    }
    return v;
  }

  /* Duplicated preview word split across spans inside one small element. */
  function dedupePreviewWord() {
    document.querySelectorAll('p,h1,h2,h3,h4,button,a,li,span,label,summary').forEach(function (el) {
      if (skip(el) || el.children.length > 3) return;
      var text = el.textContent || '';
      if (!/מקדימה\s+ה?מקדימה|[Pp]review\s+[Pp]review/.test(text)) return;
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      var seen = false;
      nodes.forEach(function (n) {
        if (/מקדימה|[Pp]review/.test(n.nodeValue)) {
          if (seen) n.nodeValue = n.nodeValue.replace(/\s*ה?מקדימה|\s*[Pp]review/g, '');
          else {
            n.nodeValue = spacing(n.nodeValue);
            seen = true;
          }
        }
      });
    });
  }

  /* Exactly one preview document on screen. */
  function dedupePreview() {
    ['preview-column', 'cv-preview-stack', 'cv-preview-wrapper',
     'cl-preview-wrapper', 'cv-target', 'cl-target', 'cv-preview-page-2',
     'cv-target-page2'].forEach(function (id) {
      var nodes = document.querySelectorAll('[id="' + id + '"]');
      for (var i = 1; i < nodes.length; i++) {
        if (!nodes[i].closest('#qc-print-host,.sample-pdf-pages')) nodes[i].remove();
      }
    });
    var cols = document.querySelectorAll('.preview-col');
    for (var c = 1; c < cols.length; c++) cols[c].remove();

    var letter = document.body && document.body.classList.contains('qc-doc-letter');
    var stack = document.getElementById('cv-preview-stack');
    var cl = document.getElementById('cl-preview-wrapper');
    if (stack) stack.style.setProperty('display', letter ? 'none' : '', letter ? 'important' : '');
    if (cl) cl.style.setProperty('display', letter ? 'block' : 'none', 'important');
    var page2 = document.getElementById('cv-preview-page-2');
    if (page2) {
      var shift = document.getElementById('cv-preview-page-2-shift');
      var empty = !shift || !(shift.textContent || '').trim();
      if (letter || page2.hidden || page2.getAttribute('aria-hidden') === 'true' || empty) {
        page2.style.setProperty('display', 'none', 'important');
      }
    }
  }

  var running = false;
  var observer = null;
  function sweep() {
    if (!document.body || running) return;
    running = true;
    if (observer) observer.disconnect();
    try {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (n) {
        if (skip(n.parentElement)) return;
        var v = splitSpacing({ nodeValue: fix(n.nodeValue), nextSibling: n.nextSibling, previousSibling: n.previousSibling });
        if (v !== n.nodeValue) n.nodeValue = v;
      });
      document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function (el) {
        if (skip(el) && el.tagName !== 'INPUT') return;
        ['aria-label', 'title', 'placeholder'].forEach(function (a) {
          var v = el.getAttribute(a);
          if (!v) return;
          var f = fix(v);
          if (f !== v) el.setAttribute(a, f);
        });
      });
      dedupePreviewWord();
      dedupePreview();
    } finally {
      running = false;
      observe();
    }
  }

  var debounce = null;
  function sweepSoon() {
    clearTimeout(debounce);
    debounce = setTimeout(sweep, 120);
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

  ['setCvLang', 'requestCvLang', '__qcV19SwitchLang', 'QCV5SetLang'].forEach(function (name) {
    var tries = 0;
    (function hook() {
      var fn = window[name];
      if (typeof fn === 'function' && !fn.__qcV71) {
        var wrapped = function () {
          var out = fn.apply(this, arguments);
          [0, 80, 300, 800, 1600].forEach(function (d) { setTimeout(sweep, d); });
          return out;
        };
        wrapped.__qcV71 = true;
        window[name] = wrapped;
        return;
      }
      if (typeof fn !== 'function' && ++tries < 40) setTimeout(hook, 250);
    })();
  });

  var lastLang = isEn();
  setInterval(function () {
    var now = isEn();
    if (now !== lastLang) { lastLang = now; sweepSoon(); }
  }, 200);
  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.lang-chip,[data-lang],#doc-tab-cv,#doc-tab-letter,#include-cover-letter')) {
      [60, 300, 800].forEach(function (d) { setTimeout(sweep, d); });
    }
  }, true);

  function boot() { sweep(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  [500, 1500, 3000].forEach(function (d) { setTimeout(boot, d); });

  window.QCV71 = { sweep: sweep, fix: fix, dedupePreview: dedupePreview };
})();

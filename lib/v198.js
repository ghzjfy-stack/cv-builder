/* QuickCV v198 — see v198.css for the root-cause note. */
(function () {
  'use strict';
  if (window.__qc198) return;
  window.__qc198 = true;

  function lang() {
    var p = new URLSearchParams(location.search).get('lang');
    if (p === 'en' || p === 'he') return p;
    return (document.documentElement.lang || '').indexOf('en') === 0 ? 'en' : 'he';
  }
  function visible(el) {
    if (!el) return false;
    var s = getComputedStyle(el);
    return s.display !== 'none' && s.visibility !== 'hidden' && el.getClientRects().length > 0;
  }
  function scaleOf(el) {
    var t = getComputedStyle(el).transform;
    if (!t || t === 'none') return 1;
    var m = t.match(/matrix\(([^)]+)\)/);
    if (!m) return 1;
    var a = parseFloat(m[1].split(',')[0]);
    return isFinite(a) && a > 0 ? a : 1;
  }

  /* Pin every scaled A4 page (live preview, cover letter, sample,
     enlarged template) to the left of an LTR stage. The page content
     keeps its own dir, so Hebrew stays RTL and English stays LTR. */
  function fixPage(el) {
    if (!el || !el.parentElement) return;
    var stage = el.parentElement;
    stage.classList.add('qc198-stage');
    el.classList.add('qc198-page');
    el.style.setProperty('position', 'absolute', 'important');
    el.style.setProperty('left', '0', 'important');
    el.style.setProperty('top', '0', 'important');
    el.style.setProperty('right', 'auto', 'important');
    el.style.setProperty('margin', '0', 'important');
    el.style.setProperty('transform-origin', '0 0', 'important');
    el.style.setProperty('opacity', '1', 'important');
    el.style.setProperty('filter', 'none', 'important');
    var w = stage.clientWidth;
    if (w > 40 && visible(stage)) {
      var fit = w / 794;
      var cur = scaleOf(el);
      var inModal = !!el.closest('.qc-tpl-modal');
      /* In the enlarged window always fit the whole page: no crop,
         no dark strip, no half-empty holder. In live preview only
         correct a scale that cannot fit the stage width. */
      if (inModal || cur > fit + 0.02 || !el.style.transform) {
        el.style.setProperty('transform', 'scale(' + fit + ')', 'important');
        cur = fit;
      }
      stage.style.setProperty('height', Math.round(1123 * cur) + 'px', 'important');
    }
  }
  function fixPages() {
    var seen = [];
    document.querySelectorAll('#cv-target,.qc-tpl-clone,[id*=letter-target],[id*=cover-target],.cl-page,.letter-page').forEach(function (el) {
      if (seen.indexOf(el) < 0) { seen.push(el); fixPage(el); }
    });
    document.querySelectorAll('iframe').forEach(function (f) {
      var r = f.getBoundingClientRect();
      if (f.width >= 700 || (r.width > 300 && f.src && f.src.indexOf('sample') > -1)) fixPage(f);
    });
  }

  /* The enlarged window masked the sample name/summary (faded text,
     black bar). Sample data is fictional, so show it clearly. */
  function unmask() {
    document.querySelectorAll('.qc-tpl-clone [class*=mask],.qc-tpl-clone [class*=watermark],.qc-tpl-clone [class*=blur]').forEach(function (el) {
      el.style.setProperty('display', 'none', 'important');
    });
    document.querySelectorAll('.qc-tpl-clone *').forEach(function (el) {
      if (!el.style) return;
      if (el.style.color === 'transparent') el.style.removeProperty('color');
      if (el.style.filter) el.style.removeProperty('filter');
      if (el.style.opacity && parseFloat(el.style.opacity) < 1) el.style.removeProperty('opacity');
      if (el.style.backgroundColor === 'rgb(0, 0, 0)' && el.textContent.trim()) el.style.removeProperty('background-color');
    });
  }

  /* Template cards must show real text, not skeleton bars. */
  function miniHtml() {
    var en = lang() === 'en';
    var d = en
      ? ['Noa Levi', 'Project Manager', 'Tel Aviv · noa@example.com · 050-1234567', 'Summary', 'Project manager with 6 years leading teams, cutting delivery time by 25%.', 'Experience', 'Senior Project Manager — TechCo, 2021–present', 'Led 12 cross-team launches on time and on budget.', 'Education', 'B.A. Business Administration, Tel Aviv University', 'Skills', 'Planning · Agile · Stakeholders · Excel']
      : ['נועה לוי', 'מנהלת פרויקטים', 'תל אביב · noa@example.com · 050-1234567', 'תקציר', 'מנהלת פרויקטים עם 6 שנות ניסיון, שיפור זמני אספקה ב־25%.', 'ניסיון תעסוקתי', 'מנהלת פרויקטים בכירה — טק־קו, 2021–היום', 'הובלת 12 השקות חוצות־צוותים בזמן ובתקציב.', 'השכלה', 'תואר ראשון במנהל עסקים, אוניברסיטת תל אביב', 'כישורים', 'תכנון · Agile · בעלי עניין · Excel'];
    return '<span class="tpl-mini-cv" dir="' + (en ? 'ltr' : 'rtl') + '">'
      + '<span class="tpl-mini-name">' + d[0] + '</span>'
      + '<span class="tpl-mini-role">' + d[1] + '</span>'
      + '<span class="tpl-mini-contact">' + d[2] + '</span>'
      + '<h4>' + d[3] + '</h4><p>' + d[4] + '</p>'
      + '<h4>' + d[5] + '</h4><p><strong>' + d[6] + '</strong></p><ul><li>' + d[7] + '</li></ul>'
      + '<h4>' + d[8] + '</h4><p>' + d[9] + '</p>'
      + '<h4>' + d[10] + '</h4><p>' + d[11] + '</p></span>';
  }
  function fixCards() {
    document.querySelectorAll('.home-layout-frame,.tpl-thumb,.template-thumb').forEach(function (thumb) {
      if (thumb.querySelector('.tpl-mini-cv')) {
        thumb.querySelectorAll(':scope > svg').forEach(function (s) { s.remove(); });
        return;
      }
      var card = thumb.closest('[data-template],[data-tpl],.tpl-card,.template-card,button,article,li,div');
      var id = card && (card.getAttribute('data-template') || card.getAttribute('data-tpl'));
      var html = null;
      try {
        var list = window.QCTemplates && (window.QCTemplates.list || window.QCTemplates.templates || window.QCTemplates);
        var tpl = Array.isArray(list) ? list.filter(function (t) { return t && (t.id === id || t.key === id); })[0] : null;
        if (tpl && window.QCTemplateThumbs && window.QCTemplateThumbs.thumbHtml) html = window.QCTemplateThumbs.thumbHtml(tpl, lang());
      } catch (e) { html = null; }
      if (html) {
        var box = document.createElement('div');
        box.innerHTML = html;
        var mini = box.querySelector('.tpl-mini-cv');
        thumb.innerHTML = mini ? mini.outerHTML : miniHtml();
        var outer = box.firstElementChild;
        if (outer && outer.className) thumb.className += ' ' + outer.className;
      } else {
        thumb.innerHTML = miniHtml();
      }
      thumb.setAttribute('aria-hidden', 'true');
    });
  }

  /* One sticky dock at a time; it must never cover the templates. */
  function fixSticky() {
    var docks = document.querySelectorAll('#qc-sticky-cta,.qc-sticky-cta');
    docks.forEach(function (el, i) {
      el.classList.add('qc-sticky-cta');
      if (i > 0 && el.id === 'qc-sticky-cta') el.id = 'qc-sticky-cta-' + (i + 1);
    });
    var nav = document.querySelector('#studio-mobile-nav,.studio-mobile-nav');
    var modal = document.querySelector('.qc-tpl-modal');
    document.body.classList.toggle('qc198-modal-open', !!modal && visible(modal));
    if (nav && visible(nav)) docks.forEach(function (el) { el.style.setProperty('display', 'none', 'important'); });
    else docks.forEach(function (el) { el.style.removeProperty('display'); });
  }

  /* Progress label must agree with the progress bar. */
  function fixProgress() {
    document.querySelectorAll('[role=progressbar]').forEach(function (bar) {
      var now = bar.getAttribute('aria-valuenow');
      if (now === null) {
        var inner = bar.firstElementChild;
        if (inner && bar.clientWidth) now = Math.round(100 * inner.clientWidth / bar.clientWidth);
      }
      if (now === null || now === '') return;
      var host = bar.closest('section,div,aside') || document.body;
      host.querySelectorAll('*').forEach(function (el) {
        if (!el.children.length && /^\s*\d+%\s*$/.test(el.textContent)) el.textContent = now + '%';
      });
    });
  }

  /* Payment phone must be the phone the customer typed, not the sample. */
  function fixPayment() {
    var sample = ['050-1112233', '0501112233', '050-1234567', '0501234567'];
    var cvPhone = null;
    document.querySelectorAll('input[type=tel],input[name*=phone i],input[id*=phone i]').forEach(function (i) {
      if (!i.closest('[class*=pay]') && i.value && sample.indexOf(i.value.trim()) < 0) cvPhone = i.value.trim();
    });
    if (!cvPhone) return;
    document.querySelectorAll('[class*=pay] input[type=tel],[class*=pay] input[name*=phone i]').forEach(function (i) {
      if (sample.indexOf(i.value.trim()) > -1 || !i.value.trim()) {
        i.value = cvPhone;
        i.dispatchEvent(new Event('input', { bubbles: true }));
        i.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    /* False sample-name warning when the name was changed. */
    var nameInput = document.querySelector('input[name*=name i],input[id*=name i]');
    var changed = nameInput && nameInput.value.trim() && ['נועה לוי', 'Noa Levi'].indexOf(nameInput.value.trim()) < 0;
    if (changed) document.querySelectorAll('*').forEach(function (el) {
      if (!el.children.length && /שם הדוגמה|sample name/i.test(el.textContent)) el.style.display = 'none';
    });
  }

  /* English pages must not mix in Hebrew labels, and vice versa. */
  function fixLanguage() {
    var p = new URLSearchParams(location.search).get('lang');
    if (p && p !== 'he' && p !== 'en' && !sessionStorage.getItem('qc198-lang')) {
      sessionStorage.setItem('qc198-lang', '1');
      var u = new URL(location.href); u.searchParams.set('lang', 'he'); location.replace(u.toString()); return;
    }
    if (lang() !== 'en') return;
    document.title = document.title.replace('בונה resume in Hebrew', 'Resume builder in Hebrew and English');
    var map = { 'הורדת דוגמה free': 'Download free sample', 'המשך לפרטים': 'Continue to details', 'המשך להורדה': 'Continue to download', 'תצוגה': 'Preview', 'נקי': 'Clean' };
    document.querySelectorAll('button,a,h1,h2,h3,span').forEach(function (el) {
      if (el.children.length) return;
      var t = el.textContent.trim();
      if (map[t]) el.textContent = map[t];
    });
    document.querySelectorAll('#download-panel button,#download-panel a').forEach(function (el) {
      el.removeAttribute('hidden');
      if (el.style.display === 'none') el.style.removeProperty('display');
    });
  }

  function fixLinks() {
    document.querySelectorAll('a[href^="http"]').forEach(function (a) {
      if (a.hostname && a.hostname !== location.hostname) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    });
    document.querySelectorAll('img:not([alt])').forEach(function (i) { i.alt = ''; });
  }

  function run() {
    try { fixCards(); } catch (e) {}
    try { fixPages(); unmask(); } catch (e) {}
    try { fixSticky(); fixProgress(); fixPayment(); fixLanguage(); fixLinks(); } catch (e) {}
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var close = document.querySelector('.qc-tpl-modal .qc-tpl-close,.qc-tpl-modal [aria-label*=סגור],.qc-tpl-modal [aria-label*=Close i]');
    if (close && visible(close)) close.click();
  });
  var queued = false;
  function queue() { if (queued) return; queued = true; setTimeout(function () { queued = false; run(); }, 120); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('resize', queue);
  window.addEventListener('orientationchange', queue);
  new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(run, 900);
})();

/* QC129B masks clone text to blocks; restore it from the live page. */
setInterval(function () {
  var src = document.getElementById('cv-target');
  var clone = document.querySelector('.qc-tpl-clone');
  if (!src || !clone || clone.dataset.qc198Restored) return;
  var a = [], b = [], w;
  w = document.createTreeWalker(src, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) a.push(w.currentNode);
  w = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) b.push(w.currentNode);
  if (a.length !== b.length) return;
  b.forEach(function (n, i) { if (/[\u2588\u25a0]/.test(n.nodeValue)) n.nodeValue = a[i].nodeValue; });
  clone.dataset.qc198Restored = '1';
}, 400);

setInterval(function () {
  var src = document.getElementById('cv-target');
  var clone = document.querySelector('.qc-tpl-clone');
  if (!src || !clone) return;
  var a = [], b = [], w;
  w = document.createTreeWalker(src, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) a.push(w.currentNode);
  w = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) b.push(w.currentNode);
  b.forEach(function (n, i) { if (a[i] && /[\u2588\u25a0]/.test(n.nodeValue)) n.nodeValue = a[i].nodeValue; });
  var title = document.querySelector('.qc-tpl-title,.qc-tpl-card h2,.qc-tpl-card h3');
  var chosen = document.querySelector('.template-card[aria-pressed="true"] .tpl-name,.template-card.selected .tpl-name,[data-template][aria-pressed="true"]');
  if (title && chosen && /QuickCV/.test(title.textContent)) title.textContent = chosen.textContent.trim();
}, 600);

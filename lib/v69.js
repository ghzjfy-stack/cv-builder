/* QuickCV v69 — readiness panel follows language switch without refresh;
   preview shows exactly one document (no duplicate preview). */
(function () {
  'use strict';

  function lang() {
    return (window.QCCvLang === 'en' || document.documentElement.lang === 'en') ? 'en' : 'he';
  }

  /* --- readiness panel: re-render dynamic bits in the new language --- */
  function renderPanel() {
    if (typeof window.QCV4Update === 'function') {
      try { window.QCV4Update(); } catch (e) { /* keep panel as-is */ }
    }
    var en = lang() === 'en';
    var panel = document.getElementById('v4-progress-panel')
      || document.querySelector('#studio-view>.v4-panel');
    if (panel) panel.setAttribute('dir', en ? 'ltr' : 'rtl');
  }

  var timers = [];
  function renderPanelSoon() {
    timers.forEach(clearTimeout);
    timers = [0, 60, 250, 700].map(function (d) {
      return setTimeout(renderPanel, d);
    });
  }

  /* Hook every language-switch entry point, whenever it gets defined. */
  ['setCvLang', 'requestCvLang', '__qcV19SwitchLang', 'QCV5SetLang'].forEach(function (name) {
    var tries = 0;
    (function hook() {
      var fn = window[name];
      if (typeof fn === 'function' && !fn.__qcV69) {
        var wrapped = function () {
          var out = fn.apply(this, arguments);
          renderPanelSoon();
          dedupePreviewSoon();
          return out;
        };
        wrapped.__qcV69 = true;
        window[name] = wrapped;
        return;
      }
      if (typeof fn !== 'function' && ++tries < 40) setTimeout(hook, 250);
    })();
  });

  /* Belt and braces: react to <html lang> changes and chip taps directly. */
  var lastLang = lang();
  new MutationObserver(function () {
    var now = lang();
    if (now !== lastLang) { lastLang = now; renderPanelSoon(); }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });

  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.lang-chip,[data-lang]')) renderPanelSoon();
  }, true);

  /* --- duplicate preview: one preview column, one visible document --- */
  function dedupePreview() {
    ['preview-column', 'cv-preview-stack', 'cv-preview-wrapper',
     'cl-preview-wrapper', 'v4-progress-panel'].forEach(function (id) {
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

  var dedupeTimer = null;
  function dedupePreviewSoon() {
    clearTimeout(dedupeTimer);
    dedupeTimer = setTimeout(dedupePreview, 60);
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#doc-tab-cv,#doc-tab-letter,#include-cover-letter')) {
      dedupePreviewSoon();
      setTimeout(dedupePreview, 300);
    }
  }, true);

  function boot() { renderPanel(); dedupePreview(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  [400, 1200].forEach(function (d) { setTimeout(boot, d); });

  window.QCV69 = { renderPanel: renderPanel, dedupePreview: dedupePreview };
})();

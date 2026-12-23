/* QuickCV v74 — ?lang= follows the language switch + dock label dir.
   Before: switching HE<->EN updated localStorage and the page, but
   the URL kept the old ?lang= (or none), so a copied/refreshed link
   could reopen in the other language and contradict the screen.
   Fix: once the user switches language (or the URL already carries
   ?lang=), keep ?lang= in sync via history.replaceState — no
   reload, no extra history entry, other params (view/preset/h/d)
   and the hash are preserved. A plain first visit with no ?lang=
   is left untouched so the canonical URL stays clean.
   The head chip handler stopImmediatePropagation()s document
   clicks, so listen on window capture (runs first) and also watch
   <html lang> mutations + a light poll for programmatic switches
   and view navigations that rewrite the URL. */
(function () {
  'use strict';
  function currentLang() {
    if (window.QCCvLang === 'en' || window.QCCvLang === 'he') return window.QCCvLang;
    return document.documentElement.lang === 'en' ? 'en' : 'he';
  }
  function urlLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      return (q === 'en' || q === 'he') ? q : null;
    } catch (e) { return null; }
  }
  var syncEnabled = !!urlLang();

  function syncUrlLang(forceLang) {
    if (!syncEnabled && !forceLang) return;
    var want = (forceLang === 'en' || forceLang === 'he') ? forceLang : currentLang();
    if (urlLang() === want) return;
    try {
      var u = new URL(location.href);
      u.searchParams.set('lang', want);
      history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    } catch (e) { /* file:// or sandboxed: language still switched */ }
  }

  /* Dock labels: direction follows the active language (spans ship
     dir="rtl" in the HTML; EN text in an RTL span can clip/order
     wrongly in the narrow dock). */
  function fixDockDir() {
    var en = currentLang() === 'en';
    var dock = document.getElementById('studio-mobile-dock');
    if (!dock) return;
    dock.setAttribute('aria-label', en ? 'Studio mobile navigation' : 'ניווט סטודיו במובייל');
    dock.querySelectorAll('button > span:not(.studio-nav-icon)').forEach(function (s) {
      s.setAttribute('dir', en ? 'ltr' : 'rtl');
    });
  }
  function run(forceLang) { syncUrlLang(forceLang); fixDockDir(); }

  window.addEventListener('click', function (e) {
    var chip = e.target && e.target.closest ? e.target.closest('.lang-chip[data-lang]') : null;
    if (!chip) return;
    syncEnabled = true;
    var next = chip.getAttribute('data-lang') === 'en' ? 'en' : 'he';
    /* URL updates immediately with the click, then re-asserted
       after the switch settles (view code may rewrite the URL). */
    run(next);
    [0, 120, 500].forEach(function (d) { setTimeout(function () { run(next); }, d); });
  }, true);

  new MutationObserver(function () { run(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  window.addEventListener('popstate', function () {
    var q = urlLang();
    if (q) { syncEnabled = true; run(q); }
  });
  /* Catch navigations that rewrite the URL without a lang change
     (e.g. SEO landing pushState dropping the query). */
  setInterval(function () { if (syncEnabled) syncUrlLang(); }, 900);
  [0, 200, 800].forEach(function (d) { setTimeout(run, d); });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { run(); });
  }
  window.QCV74 = { run: run, syncUrlLang: syncUrlLang };
})();

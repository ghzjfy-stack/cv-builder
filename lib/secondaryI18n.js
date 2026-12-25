/* QuickCV secondary pages: one deterministic HE/EN switch.
   Hebrew is the canonical, no-JS default. English is the same URL with
   ?lang=en (or the saved qc-lang preference), matching the homepage. */
(function () {
  'use strict';

  function resolveLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'he') return q;
      var saved = localStorage.getItem('qc-lang');
      if (saved === 'en' || saved === 'he') return saved;
    } catch (e) {}
    return 'he';
  }

  function withLang(href, lang) {
    if (!href || href.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/i.test(href)) return href;
    try {
      var url = new URL(href, location.origin);
      if (url.origin !== location.origin) return href;
      url.searchParams.set('lang', lang);
      return url.pathname + url.search + url.hash;
    } catch (e) {
      return href;
    }
  }

  function apply(lang) {
    var en = lang === 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.documentElement.setAttribute('data-qc-lang', lang);
    try { localStorage.setItem('qc-lang', lang); } catch (e) {}

    document.querySelectorAll('[data-lang-block]').forEach(function (block) {
      var show = block.getAttribute('data-lang-block') === lang;
      block.hidden = !show;
      block.setAttribute('aria-hidden', show ? 'false' : 'true');
    });

    if (!document.documentElement.getAttribute('data-title-he')) {
      document.documentElement.setAttribute('data-title-he', document.title);
      var currentDesc = document.querySelector('meta[name="description"]');
      if (currentDesc) document.documentElement.setAttribute('data-description-he', currentDesc.getAttribute('content') || '');
    }
    var title = document.documentElement.getAttribute(en ? 'data-title-en' : 'data-title-he');
    if (!title && en) {
      var enHeading = document.querySelector('[data-lang-block="en"] h1, [data-lang-block="en"] .seo-h1');
      if (enHeading) title = enHeading.textContent.trim() + ' | QuickCV';
    }
    if (title) document.title = title;
    var desc = document.documentElement.getAttribute(en ? 'data-description-en' : 'data-description-he');
    if (!desc && en) {
      var enLead = document.querySelector('[data-lang-block="en"] .seo-lead');
      if (enLead) desc = enLead.textContent.trim();
    }
    if (desc) {
      document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').forEach(function (m) {
        m.setAttribute('content', desc);
      });
    }
    if (title) {
      document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]').forEach(function (m) {
        m.setAttribute('content', title);
      });
    }
    var locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.setAttribute('content', en ? 'en_US' : 'he_IL');

    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href) return;
      if (/^https:\/\/wa\.me\//.test(href)) {
        try {
          var wa = new URL(href);
          wa.searchParams.set('text', en
            ? 'Hi, I need help with QuickCV'
            : 'היי, צריך עזרה ב-QuickCV');
          a.setAttribute('href', wa.toString());
        } catch (e) {}
        return;
      }
      if (a.hasAttribute('data-lang-choice')) {
        a.setAttribute('href', withLang(location.pathname + location.search + location.hash, a.getAttribute('data-lang-choice')));
        a.setAttribute('aria-current', a.getAttribute('data-lang-choice') === lang ? 'true' : 'false');
        return;
      }
      a.setAttribute('href', withLang(href, lang));
    });
  }

  function boot() {
    apply(resolveLang());
    document.querySelectorAll('[data-lang-choice]').forEach(function (a) {
      a.addEventListener('click', function (event) {
        var lang = a.getAttribute('data-lang-choice');
        if (lang !== 'en' && lang !== 'he') return;
        event.preventDefault();
        apply(lang);
        try {
          var url = new URL(location.href);
          url.searchParams.set('lang', lang);
          history.replaceState(null, '', url.pathname + url.search + url.hash);
        } catch (e) {}
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.QCSecondaryI18n = { apply: apply, resolveLang: resolveLang };
})();

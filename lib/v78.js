/* QuickCV final layer — example + footer, deterministic final layer.
   Earlier sweeps translated these by matching whole strings, so the
   footer tagline could end as "Hebrew resumes, no headache" and the
   sample/example links and cards could stay in the previous language
   after a switch. This layer sets them by id/href/role in the active
   language, both directions. UI chrome only. */
(function () {
  'use strict';

  function isEn() {
    return window.QCCvLang === 'en' || document.documentElement.lang === 'en';
  }
  function set(el, he, en) {
    if (!el) return;
    var v = isEn() ? en : he;
    if (el.textContent !== v) el.textContent = v;
  }
  function byId(id, he, en) { set(document.getElementById(id), he, en); }

  var FOOTER_LINKS = {
    '/templates/hi-tech/': ['הייטק', 'Tech'],
    '/templates/sales/': ['מכירות', 'Sales'],
    '/templates/students/': ['סטודנטים', 'Students'],
    '/templates/': ['כל התחומים', 'All fields'],
    '/cv-example': ['קורות חיים לדוגמה', 'Sample resume'],
    '/cv-no-experience': ['ללא ניסיון', 'Resume with no experience'],
    '/terms.html': ['תקנון', 'Terms'],
    '/privacy.html': ['פרטיות', 'Privacy'],
    '/refund.html': ['החזר', 'Refunds'],
    '/contact.html': ['צור קשר', 'Contact']
  };

  var CARDS = {
    tech: {
      b: ['הייטק', 'Tech'],
      h3: ['מפתח/ת Full-Stack', 'Full-Stack Developer'],
      p: ['פרויקטים ותוצאות במספרים.', 'Projects and results in numbers.'],
      strong: ['נועה כהן · Full-Stack', 'Noa Cohen · Full-Stack'],
      i: [
        ['בניתי מערכת ב-React ו-Node ל-40 אלף משתמשים', 'Built a React + Node system for 40K users'],
        ['קיצרתי זמן טעינה ב-45%', 'Cut load time by 45%'],
        ['React · Node · TypeScript · SQL', 'React · Node · TypeScript · SQL']
      ]
    },
    sales: {
      b: ['מכירות', 'Sales'],
      h3: ['מנהל/ת מכירות', 'Sales Manager'],
      p: ['יעדים, CRM ותוצאות במספרים.', 'Targets, CRM and results in numbers.'],
      strong: ['נועה כהן · מנהלת מכירות', 'Noa Cohen · Sales Manager'],
      i: [
        ['הובלתי צוות של 12 ועברתי את היעד ב־35%', 'Led a team of 12 and grew targets by 35%'],
        ['שיפרתי שימור לקוחות מ-81% ל-92%', 'Improved client retention from 81% to 92% (+11 percentage points)'],
        ['CRM · משא ומתן · Excel · תחזיות', 'CRM · Negotiation · Excel · Forecasting']
      ]
    },
    student: {
      b: ['ללא ניסיון', 'No experience'],
      h3: ['בוגר/ת וסטודנט/ית', 'Graduate / Student'],
      p: ['גם בלי ניסיון בעבודה.', 'Even with no work experience.'],
      strong: ['נועה כהן · בוגרת מנהל עסקים', 'Noa Cohen · Business graduate'],
      i: [
        ['פרויקט גמר: תוכנית שיווק עם מחקר ותקציב', 'Final project: marketing plan with research and budget'],
        ['הכשרתי 30 חיילים במחזור הדרכה', 'Trained 30 soldiers in a training cycle'],
        ['Excel · מצגות · עבודת צוות · אנגלית', 'Excel · Presentations · Teamwork · English']
      ]
    }
  };

  function sweep() {
    if (!document.body) return;
    if (observer) observer.disconnect();
    try {
      /* Footer */
      byId('home-footer-tag', 'קורות חיים בעברית, בלי כאב ראש',
        'Resumes in Hebrew and English, no headache');
      byId('home-footer-fields-title', 'תחומים', 'Fields');
      byId('home-footer-info-title', 'מידע', 'Info');
      byId('home-footer-rights', 'כל הזכויות שמורות', 'All rights reserved');
      byId('home-footer-wa', 'צריכים עזרה? כתבו לנו בוואטסאפ',
        'Need help? Message us on WhatsApp');
      document.querySelectorAll('a[href]').forEach(function (a) {
        var href = a.getAttribute('href');
        if (!href) return;
        if (/^https:\/\/wa\.me\//.test(href)) {
          try {
            var wa = new URL(href);
            wa.searchParams.set('text', isEn() ? 'Hi, I need help with QuickCV' : 'היי, אשמח לעזרה עם QuickCV');
            a.setAttribute('href', wa.toString());
          } catch (e) {}
          return;
        }
        try {
          var url = new URL(href, location.origin);
          if (url.origin !== location.origin) return;
          var pair = FOOTER_LINKS[url.pathname];
          if (pair && a.closest('.home-footer')) set(a, pair[0], pair[1]);
          if (/^\/(templates\/|cv-|terms\.html|privacy\.html|refund\.html|contact\.html)/.test(url.pathname)) {
            url.searchParams.set('lang', isEn() ? 'en' : 'he');
            a.setAttribute('href', url.pathname + url.search + url.hash);
          }
        } catch (e) {}
      });
      document.querySelectorAll('.home-footer nav').forEach(function (nav, idx) {
        nav.setAttribute('aria-label', isEn()
          ? (idx === 0 ? 'Fields' : 'Info')
          : (idx === 0 ? 'תחומים' : 'מידע'));
      });

      /* Hero example badge */
      byId('home-paper-badge', 'רואים את העיצוב לפני שמשלמים',
        'See the design before you pay');

      /* Ready-made examples */
      document.querySelectorAll('.v4-examples').forEach(function (box) {
        var section = box.closest('section');
        if (section) {
          set(section.querySelector('h2'),
            'דוגמאות מוכנות להתחלה', 'Ready-made examples to start from');
          set(section.querySelector('.home-section-lead'),
            'בחרו תחום, תראו דוגמה מוכנה, ואז החליפו לפרטים שלכם.',
            'Pick a field, see a ready example, then replace it with your details.');
        }
      });
      document.querySelectorAll('.v4-example[data-v4-role]').forEach(function (card) {
        var c = CARDS[card.getAttribute('data-v4-role')];
        if (!c) return;
        set(card.querySelector('b'), c.b[0], c.b[1]);
        set(card.querySelector('h3'), c.h3[0], c.h3[1]);
        set(card.querySelector('p'), c.p[0], c.p[1]);
        set(card.querySelector('.v4-mini strong'), c.strong[0], c.strong[1]);
        card.querySelectorAll('.v4-mini i').forEach(function (el, i) {
          if (c.i[i]) set(el, c.i[i][0], c.i[i][1]);
        });
        var cta = card.lastElementChild;
        if (cta && cta.tagName === 'SPAN' && !cta.classList.contains('v4-mini')) {
          set(cta, 'ערכו את הדוגמה ←', 'Edit this example →');
        }
      });

      /* Pricing list word order (known EN leftover: "PDF Clean") */
      document.querySelectorAll('.home-price-list li').forEach(function (li, i) {
        var rows = [
          ['✓ PDF נקי מוכן לשליחה, בלי הכיתוב דוגמה על הדף + Word/PNG', '✓ Clean file ready to send: PDF + Word/PNG'],
          ['✓ מכתב מקדים נקי', '✓ Clean cover letter'],
          ['✓ עריכה והורדות ל-30 יום · בלי מנוי', '✓ Editing and downloads for 30 days · No subscription'],
          ['✓ כל התבניות והצבעים', '✓ All templates and colours'],
          ['✓ בדיקת קורות חיים קיימים', '✓ Existing-CV check']
        ];
        if (rows[i]) set(li, rows[i][0], rows[i][1]);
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
          if (el && el.closest &&
              el.closest('.home-footer,.v4-examples,#home-paper-badge,.home-price-list')) {
            sweepSoon();
            return;
          }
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

  window.QCFinalLayer = { sweep: sweep };
})();

/* QuickCV v83 final chrome owner for the surfaces v82 did not cover:
   home footer (rights line + nav aria-labels), every static
   placeholder/aria-label/title/alt attribute anywhere outside the CV
   preview sheet (including placeholder variants the entry editors
   generate, e.g. hyphen dates and "Demo Ltd"), and toast messages
   (#qc-toast / #qc-pay-toast), which live on <body> outside the
   studio roots and kept the previous language after a switch.
   Only exact known static strings are translated. User content is
   never touched: input/textarea values and the preview sheet are
   skipped; placeholders are chrome, not content. Toast text is
   translated by reverse lookup in the site's own CV_I18N
   dictionaries plus a small exact-pair list. */
(function () {
  'use strict';
  function lang() {
    if (window.QCCvLang === 'en' || window.QCCvLang === 'he') return window.QCCvLang;
    if (/^\/en\/?$/.test(location.pathname)) return 'en';
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'he') return q;
    } catch (e) {}
    return document.documentElement.lang === 'en' ? 'en' : 'he';
  }
  /* [hebrew, english] exact static chrome strings. */
  var PAIRS = [
    /* home footer + home aria chrome */
    ['כל הזכויות שמורות', 'All rights reserved'],
    ['תחומים', 'Fields'],
    ['מידע', 'Info'],
    ['מה כלול', "What's included"],
    ['שפת האתר', 'Site language'],
    ['השוואת לפני ואחרי', 'Before and after comparison'],
    ['תבניות לפי תחום', 'Templates by field'],
    ['כישורים נפוצים', 'Common skills'],
    ['הוספה מהירה', 'Quick add'],
    ['תחום', 'Field'],
    ['דלג לתוכן', 'Skip to content'],
    ['קוד QR לתשלום 10 ש״ח ב-Bit', 'QR code to pay 10 NIS with Bit'],
    /* bilingual title attributes -> single language */
    ['אדום כהה / Dark red', 'Dark red'],
    ['אפור / Grey', 'Grey'],
    ['אפור כהה / Dark grey', 'Dark grey'],
    ['טורקיז / Turquoise', 'Turquoise'],
    ['ירוק / Green', 'Green'],
    ['כחול כהה / Dark blue', 'Dark blue'],
    ['צבע משלי / Custom color', 'Custom colour'],
    ['הקטנה / Zoom out', 'Zoom out'],
    ['הגדלה / Zoom in', 'Zoom in'],
    ['איפוס זום / Reset zoom', 'Reset zoom'],
    ['קישור לשיתוף / Share link', 'Share link'],
    /* placeholders: personal details + entries, all variants */
    ['לדוגמה: נועה כהן', 'e.g. Noa Cohen'],
    ['לדוגמה: מנהל פרויקטים', 'e.g. Project manager'],
    ['לדוגמה: name@example.com', 'e.g. name@example.com'],
    ['לדוגמה: תל אביב', 'e.g. Tel Aviv'],
    ['לדוגמה: מנהל פרויקטים עם ניסיון בהובלת צוותים והגדלת מחזור', 'e.g. Project manager with experience leading teams and growing revenue'],
    ['לדוגמה: חברת דמו', 'e.g. Demo company'],
    ['לדוגמה: חברת דמו', 'e.g. Demo Ltd'],
    ['לדוגמה: 2021 – היום', 'e.g. 2021 – Present'],
    ['לדוגמה: 2021 - היום', 'e.g. 2021 - Present'],
    ['• הובלתי צוות והגדלתי יעדים ב-35%\n• בניתי תהליך עבודה מול לקוחות מרכזיים', '• Led a team and grew targets by 35%\n• Built processes with key clients'],
    ['• הובלתי צוות של 12 והגדלתי את היעדים ב-35%\n• בניתי תהליך עבודה מסודר מול הלקוחות הגדולים', '• Led a team of 12 and grew the targets by 35%\n• Built an orderly work process with the large clients'],
    ['לדוגמה: אוניברסיטת תל אביב', 'e.g. Tel Aviv University'],
    ['לדוגמה: BA במנהל עסקים', 'e.g. BA in Business Administration'],
    ['לדוגמה: 2015 - 2018', 'e.g. 2015 - 2018'],
    ['לדוגמה: מפקד כיתה, חיל האוויר', 'e.g. Squad commander, Air Force'],
    ['לדוגמה: חיל האוויר', 'e.g. Air Force'],
    ['לדוגמה: 2012 - 2015', 'e.g. 2012 - 2015'],
    ['לדוגמה: ניהול צוותים', 'e.g. Team management'],
    ['הדביקו כאן, למשל:\nתיאור התפקיד: …\nדרישות: ניסיון ב…, ידע ב…', 'Paste here, for example:\nJob description: …\nRequirements: experience with …, knowledge of …'],
    ['הדביקו כאן את טקסט קורות החיים…', 'Paste your resume text here…'],
    ['שם הגרסה — למשל: מכירות, חברת אלפא', 'Version name — e.g. Sales, Alpha Ltd'],
    ['מספר טלפון לזיהוי ההעברה', 'Phone number to identify the transfer'],
    ['2022–היום | מתנדב/ת בעמותת ...\n• הובלתי פעילות שבועית ל-20 משתתפים', '2022–Present | Volunteer at …\n• Led a weekly activity for 20 participants'],
    ['2024 | קורס Excel מתקדם — מכללת ...\n2023 | הסמכת ...', '2024 | Advanced Excel course\n2023 | Certification in …'],
    ['2024 | פרויקט גמר — אפליקציית ניהול משימות\n• בניתי ב-React, הוצג בכנס המחלקה', '2024 | Final project — task app\n• Built in React, presented at department showcase'],
    /* toast / status messages not in CV_I18N */
    ['רגע אחד — מכינים את ההורדה…', 'One moment — preparing the download…'],
    ['מלאו קודם שם מלא וטלפון או אימייל אמיתיים — ואז הגרסה הנקייה תיפתח.', 'Add your full name and a real phone or email first — then the clean version opens.'],
    ['ההורדה התחילה.', 'Download started.'],
    ['המכתב המקדים ירד.', 'Cover letter downloaded.'],
    ['הקובץ ירד. שלחו אותו בוואטסאפ כקובץ מצורף.', 'File downloaded. Send it in WhatsApp as an attachment.']
  ];
  var MAP = {};
  PAIRS.forEach(function (p) {
    if (!(p[0] in MAP)) MAP[p[0]] = p[1];
    if (!(p[1] in MAP)) MAP[p[1]] = p[0];
  });
  function translate(trimmed, toEn) {
    var isHe = /[\u0590-\u05ff]/.test(trimmed);
    if (toEn === isHe && trimmed in MAP) return MAP[trimmed];
    return null;
  }
  /* Toast reverse lookup in the site's own dictionaries. */
  function toastTranslate(text, toEn) {
    var out = translate(text, toEn);
    if (out !== null) return out;
    var dict = window.CV_I18N;
    if (!dict || !dict.he || !dict.en) return null;
    var from = toEn ? dict.he : dict.en;
    var to = toEn ? dict.en : dict.he;
    for (var k in from) {
      if (from[k] === text && typeof to[k] === 'string' && to[k] !== text) return to[k];
    }
    return null;
  }
  var PREVIEW = '#cv-preview-stack,#cv-target,#cl-target,.cv-sheet,#sample-pdf-frame,script,style';
  function inPreview(el) {
    return !el || !el.closest || !!el.closest(PREVIEW);
  }
  var fixing = false;
  function fix() {
    if (fixing) return;
    fixing = true;
    try {
      var toEn = lang() === 'en';
      /* attributes everywhere outside the preview sheet */
      document.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(function (el) {
        if (inPreview(el)) return;
        ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (attr) {
          var v = el.getAttribute(attr);
          if (!v) return;
          var out = translate(v.trim(), toEn);
          if (out !== null && out !== v.trim()) el.setAttribute(attr, out);
        });
      });
      /* home footer text (rights line, nav titles/links stay to
         siteI18n; only exact pairs here) */
      document.querySelectorAll('.home-footer, #home-footer-rights').forEach(function (root) {
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        var nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(function (node) {
          var raw = node.nodeValue || '';
          var trimmed = raw.trim();
          if (!trimmed) return;
          var out = translate(trimmed, toEn);
          if (out !== null && out !== trimmed) node.nodeValue = raw.replace(trimmed, out);
        });
      });
      /* toasts: retranslate a visible message after a language switch */
      ['qc-toast', 'qc-pay-toast'].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        var text = (el.textContent || '').trim();
        if (!text) return;
        var out = toastTranslate(text, toEn);
        if (out !== null && out !== text) el.textContent = out;
      });
    } finally { fixing = false; }
  }
  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(fix, 30); }
  fix();
  if (window.MutationObserver) {
    new MutationObserver(soon).observe(document.documentElement, {
      attributes: true, attributeFilter: ['lang', 'dir']
    });
    /* toast creation/text + dynamically generated entry fields */
    new MutationObserver(soon).observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title', 'alt']
    });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.lang-chip')) {
      [0, 80, 250, 600, 1200].forEach(function (d) { setTimeout(fix, d); });
    }
  }, true);
  document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', fix);
  window.QCV83 = { fix: fix, lang: lang };
})();

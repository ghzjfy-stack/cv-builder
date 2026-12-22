/* QuickCV v84 final owner for the two surfaces that still leaked the
   previous language after a switch in v83:
   1. Download toasts / download status. The free-download success
      toast ("✓ Free PDF downloaded — with the QuickCV label.") and
      the other download-flow messages live in src/main.ts, are not
      in CV_I18N, and were not in v83's pair list, so a visible
      English toast stayed English after switching to Hebrew (and
      vice versa). #download-status copies the same text.
   2. Military-service placeholders. Live variants without the
      ", Air Force" suffix and with a tight hyphen date
      ("e.g. Squad commander", "e.g. 2012-2015") were not exact
      pairs in v83, so they stayed English in Hebrew mode.
   Fix is pattern-based, not only exact pairs: any placeholder with
   an "e.g. " / "לדוגמה: " prefix has its body translated through a
   known-body map (date ranges included), and the military section
   inputs are forced to the current language. Toast/status text is
   translated by exact pairs for every download-flow message plus
   CV_I18N reverse lookup. User content is never touched: only
   placeholder attributes (chrome) and toast/status text. */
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
  /* [hebrew, english] toast / status messages (download flow). */
  var TOAST_PAIRS = [
    ['✓ ה-PDF החינמי ירד — עם תווית QuickCV.', '✓ Free PDF downloaded — with the QuickCV label.'],
    ['ה-PDF החינמי ירד — עם תווית QuickCV.', 'Free PDF downloaded — with the QuickCV label.'],
    ['רגע אחד — מכינים את ההורדה…', 'One moment — preparing the download…'],
    ['ההורדה התחילה.', 'Download started.'],
    ['ה-PDF כבר בהכנה — רגע אחד.', 'Your PDF is already being prepared — one moment.'],
    ['הקובץ כבר בהכנה — רגע אחד.', 'Your file is already being prepared — one moment.'],
    ['קובץ קורות החיים מוכן. המכתב המקדים לא נוסף הפעם — אפשר להוריד אותו בנפרד.', 'The resume PDF is ready. The cover letter could not be added this time — try downloading it separately.'],
    ['לא הצלחנו ליצור את ה-PDF. נסו שוב — אם זה חוזר, כתבו לנו בוואטסאפ ונשלח את הקובץ.', 'The PDF could not be created. Please try again — if it keeps failing, write to us on WhatsApp and we will send the file.'],
    ['לא הצלחנו ליצור את המכתב המקדים. נסו שוב.', 'The cover letter could not be created. Please try again.'],
    ['המכתב המקדים ירד.', 'Cover letter downloaded.'],
    ['המכתב המקדים נפתח להורדה אחרי התשלום.', 'The cover letter opens for download after payment.'],
    ['הקובץ ירד. שלחו אותו בוואטסאפ כקובץ מצורף.', 'File downloaded. Send it in WhatsApp as an attachment.'],
    ['מלאו קודם שם מלא וטלפון או אימייל אמיתיים — פרטי הדוגמה לא ירדו כאילו הם שלכם.', 'Add your full name and a real phone or email first — the example details will not be downloaded as yours.'],
    ['מלאו קודם שם מלא וטלפון או אימייל אמיתיים — ואז הגרסה הנקייה תיפתח.', 'Add your full name and a real phone or email first — then the clean version opens.'],
    ['המספר הועתק! שנה לאפליקציית התשלום', 'Number copied! Switch to the payment app'],
    ['מכין קובץ PDF...', 'Preparing PDF file...'],
    ['מכין PDF באיכות מלאה לתצוגה שלכם…', 'Preparing a full-quality PDF for your preview…']
  ];
  var TOAST_MAP = {};
  TOAST_PAIRS.forEach(function (p) {
    if (!(p[0] in TOAST_MAP)) TOAST_MAP[p[0]] = p[1];
    if (!(p[1] in TOAST_MAP)) TOAST_MAP[p[1]] = p[0];
  });
  function toastTranslate(text, toEn) {
    var isHe = /[\u0590-\u05ff]/.test(text);
    if (toEn === isHe && text in TOAST_MAP) return TOAST_MAP[text];
    var dict = window.CV_I18N;
    if (!dict || !dict.he || !dict.en) return null;
    var from = toEn ? dict.he : dict.en;
    var to = toEn ? dict.en : dict.he;
    for (var k in from) {
      if (from[k] === text && typeof to[k] === 'string' && to[k] !== text) return to[k];
    }
    return null;
  }
  /* Placeholder bodies (after the e.g. / לדוגמה: prefix). */
  var BODY_PAIRS = [
    ['מפקד כיתה, חיל האוויר', 'Squad commander, Air Force'],
    ['מפקד כיתה', 'Squad commander'],
    ['חיל האוויר', 'Air Force'],
    ['נועה כהן', 'Noa Cohen'],
    ['מנהל פרויקטים', 'Project manager'],
    ['מנהל פרויקטים עם ניסיון בהובלת צוותים והגדלת מחזור', 'Project manager with experience leading teams and growing revenue'],
    ['תל אביב', 'Tel Aviv'],
    ['אוניברסיטת תל אביב', 'Tel Aviv University'],
    ['BA במנהל עסקים', 'BA in Business Administration'],
    ['חברת דמו', 'Demo company'],
    ['חברת דמו', 'Demo Ltd'],
    ['ניהול צוותים', 'Team management'],
    ['2021 – היום', '2021 – Present'],
    ['2021 - היום', '2021 - Present']
  ];
  var BODY_MAP = {};
  BODY_PAIRS.forEach(function (p) {
    if (!(p[0] in BODY_MAP)) BODY_MAP[p[0]] = p[1];
    if (!(p[1] in BODY_MAP)) BODY_MAP[p[1]] = p[0];
  });
  function placeholderTranslate(value, toEn) {
    var v = value.trim();
    var m = v.match(/^(e\.g\.\s*|לדוגמה:\s*)([\s\S]+)$/);
    if (!m) return null;
    var body = m[2].trim();
    /* date-range bodies: language-neutral digits, only the prefix
       (and hyphen spacing) differ */
    var date = body.match(/^(\d{4})\s*[-–—]\s*(\d{4})$/);
    if (date) {
      var out = toEn
        ? 'e.g. ' + date[1] + ' - ' + date[2]
        : 'לדוגמה: ' + date[1] + ' - ' + date[2];
      return out === v ? null : out;
    }
    var isHe = /[\u0590-\u05ff]/.test(body);
    if (toEn !== isHe) {
      /* body already in target language; only fix a wrong prefix */
      var wantPrefix = toEn ? 'e.g. ' : 'לדוגמה: ';
      var fixed = wantPrefix + body;
      return fixed === v ? null : fixed;
    }
    if (body in BODY_MAP) {
      return (toEn ? 'e.g. ' : 'לדוגמה: ') + BODY_MAP[body];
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
      /* every e.g. placeholder outside the preview sheet */
      document.querySelectorAll('[placeholder]').forEach(function (el) {
        if (inPreview(el)) return;
        var v = el.getAttribute('placeholder');
        if (!v) return;
        var out = placeholderTranslate(v, toEn);
        if (out !== null && out !== v.trim()) el.setAttribute('placeholder', out);
      });
      /* military section: force title/dates chrome to current lang */
      document.querySelectorAll('#military-items [data-entry-title], #in-military-role').forEach(function (el) {
        el.setAttribute('placeholder', toEn ? 'e.g. Squad commander, Air Force' : 'לדוגמה: מפקד כיתה, חיל האוויר');
      });
      document.querySelectorAll('#military-items [data-entry-dates], #in-military-years').forEach(function (el) {
        el.setAttribute('placeholder', toEn ? 'e.g. 2012 - 2015' : 'לדוגמה: 2012 - 2015');
      });
      document.querySelectorAll('#military-items [data-entry-org]').forEach(function (el) {
        el.setAttribute('placeholder', toEn ? 'e.g. Air Force' : 'לדוגמה: חיל האוויר');
      });
      /* toasts + download status: retranslate visible message */
      ['qc-toast', 'qc-pay-toast', 'download-status'].forEach(function (id) {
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
    new MutationObserver(soon).observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ['placeholder']
    });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.lang-chip')) {
      [0, 80, 250, 600, 1200].forEach(function (d) { setTimeout(fix, d); });
    }
  }, true);
  document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', fix);
  window.QCV84 = { fix: fix, lang: lang };
})();

/* QuickCV v81 final owner layer.
   Root cause of the studio language mix: several older layers
   (v20/v61/v62/v64/v65 + inline) each rewrite the job-match panel on
   their own timers with their own language detection, so the last
   timer wins and can be in the wrong language. The summary hint was
   only translated intermittently by sweep layers.
   v81 is loaded last and deterministically owns exactly these chrome
   surfaces, re-asserting on any mutation. User-typed content (field
   values, the pasted job ad, match results with user skills) is
   never rewritten — only known static guidance strings. */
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
  var T = {
    he: {
      heading: 'מתאים למשרה הזאת?',
      tip: 'הדביקו את תיאור התפקיד והדרישות מהמודעה (קישור לבד לא יעבוד), ונראה מה כבר כתוב ומה כדאי לבדוק.',
      steps: '<li>פתחו את מודעת הדרושים והעתיקו את <b>תיאור התפקיד + הדרישות</b>.</li><li>הדביקו כאן (קישור לבד לא יעבוד).</li><li>לחצו “בדקו התאמה” — נראה מה כבר כתוב ומה כדאי לבדוק.</li>',
      label: 'מודעת דרושים',
      placeholder: 'הדביקו כאן, למשל:\nתיאור התפקיד: …\nדרישות: ניסיון ב…, ידע ב…',
      button: 'בדקו התאמה',
      summaryHint: 'בתקציר מספיקות 2–3 שורות: כמה ניסיון יש לכם, במה אתם טובים, ותוצאה אחת במספר.'
    },
    en: {
      heading: 'Is this job a fit?',
      tip: 'Paste the role description and requirements from the ad (a link alone will not work), and we will show what is already written and what is worth checking.',
      steps: '<li>Open the job ad and copy the <b>description + requirements</b>.</li><li>Paste them here (a link alone will not work).</li><li>Tap “Check match” — we will show what is already written and what to check.</li>',
      label: 'Job ad',
      placeholder: 'Paste here, for example:\nJob description: …\nRequirements: experience with …, knowledge of …',
      button: 'Check match',
      summaryHint: 'In the summary, 2–3 lines are enough: how much experience you have, what you are good at, and one result in numbers.'
    }
  };
  /* Known static result notes, translated only when the whole note
     matches exactly (never touches results containing user skills). */
  var NOTES = [
    ['הדביקו תיאור + דרישות מהמודעה, לא רק כותרת.',
     'Paste the description + requirements from the ad, not just the title.'],
    ['המודעה השתנתה — לחצו שוב “בדקו התאמה”.',
     'The ad changed — tap “Check match” again.'],
    ['לא מצאנו בטקסט הזה מספיק דרישות ברורות כדי לתת אחוז אמין. הדביקו גם את חלק “דרישות התפקיד” מהמודעה ונסו שוב.',
     'We could not find enough clear requirements in this text to give an honest percentage. Paste the “Requirements” part of the ad as well and try again.']
  ];
  function setText(el, value) {
    if (el && el.textContent !== value) el.textContent = value;
  }
  function fixJobMatch(t) {
    var panel = document.getElementById('job-match-panel');
    if (!panel) return;
    setText(panel.querySelector('h3'), t.heading);
    var tip = panel.querySelector('.v4-tip:not(#job-match-result)');
    setText(tip, t.tip);
    var ta = document.getElementById('in-job-ad');
    var steps = panel.querySelector('.qc-match-steps');
    if (!steps && ta) {
      steps = document.createElement('ol');
      steps.className = 'qc-match-steps';
      panel.insertBefore(steps, ta);
    }
    if (steps && steps.innerHTML !== t.steps) steps.innerHTML = t.steps;
    setText(panel.querySelector('label[for="in-job-ad"]'), t.label);
    if (ta && ta.placeholder !== t.placeholder) ta.placeholder = t.placeholder;
    setText(document.getElementById('btn-job-match'), t.button);
    var note = panel.querySelector('#job-match-result .qc-match-note');
    if (note) {
      var cur = note.textContent.trim();
      NOTES.forEach(function (pair) {
        if (cur === pair[0] || cur === pair[1]) {
          setText(note, lang() === 'en' ? pair[1] : pair[0]);
        }
      });
    }
  }
  function fixSummaryHint(t) {
    var hint = document.getElementById('summary-hint');
    if (!hint) {
      var ta = document.getElementById('in-summary');
      var scope = ta && ta.closest ? (ta.closest('#details-panel') || document) : document;
      var tips = scope.querySelectorAll('.v4-tip');
      for (var i = 0; i < tips.length; i++) {
        var txt = tips[i].textContent.trim();
        if (txt === T.he.summaryHint || txt === T.en.summaryHint) { hint = tips[i]; break; }
      }
    }
    setText(hint, t.summaryHint);
  }
  var applying = false;
  function fix() {
    if (applying) return;
    applying = true;
    try {
      var t = T[lang()];
      fixJobMatch(t);
      fixSummaryHint(t);
    } finally { applying = false; }
  }
  function reveal() {
    if (window.__qcLangRevealTimer) clearTimeout(window.__qcLangRevealTimer);
    document.documentElement.classList.remove('qc-lang-pending');
  }
  fix();
  reveal();
  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(fix, 30); }
  var panel = document.getElementById('job-match-panel');
  if (panel && window.MutationObserver) {
    new MutationObserver(soon).observe(panel, {
      childList: true, subtree: true, characterData: true
    });
  }
  var hint = document.getElementById('summary-hint');
  if (hint && window.MutationObserver) {
    new MutationObserver(soon).observe(hint, {
      childList: true, characterData: true, subtree: true
    });
  }
  if (window.MutationObserver) {
    new MutationObserver(soon).observe(document.documentElement, {
      attributes: true, attributeFilter: ['lang', 'dir']
    });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest(
      '.lang-chip[data-lang],[onclick*="goStep"],[onclick*="showStudio"],#btn-job-match')) {
      [0, 80, 250, 600].forEach(function (d) { setTimeout(fix, d); });
    }
  }, true);
  document.addEventListener('DOMContentLoaded', function () { fix(); reveal(); });
  window.addEventListener('load', fix);
  window.QCV81 = { fix: fix, lang: lang };
})();

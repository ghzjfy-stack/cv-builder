/* QuickCV v18: EN/HE switch can never wipe typed details; referral share links actually work. */
(function () {
  'use strict';

  /* --- language switch guard ---
     Root cause of "EN resets the form": older merged builds ran
     confirm()+resetForm() from the lang chip, and the sample-swap path can
     replace fields. Snapshot every filled field before the switch; if the
     switch emptied a field the user had filled, put it back. The untouched
     built-in sample still translates (its fields are replaced, not emptied). */
  var FIELD_SEL = '#details-panel input, #details-panel textarea, #in-name, #in-title, #in-phone, #in-email, #in-location, #in-linkedin, #in-summary, #in-experience, #in-education, #in-military, #in-skills, #in-languages, #in-references';
  function snapshot() {
    var map = {};
    document.querySelectorAll(FIELD_SEL).forEach(function (el) {
      if (el.id && el.value && String(el.value).trim()) map[el.id] = el.value;
    });
    return map;
  }
  document.addEventListener('click', function (e) {
    var chip = e.target && e.target.closest ? e.target.closest('.lang-chip[data-lang]') : null;
    if (!chip) return;
    var before = snapshot();
    if (!Object.keys(before).length) return;
    [0, 120, 400].forEach(function (delay) {
      setTimeout(function () {
        var restored = false;
        Object.keys(before).forEach(function (id) {
          var el = document.getElementById(id);
          if (el && !String(el.value || '').trim()) {
            el.value = before[id];
            el.dispatchEvent(new Event('input', { bubbles: true }));
            restored = true;
          }
        });
        if (restored && typeof window.updateCV === 'function') window.updateCV();
      }, delay);
    });
  }, true);

  /* --- referral / share block on the success screen --- */
  function wireReferral() {
    var input = document.getElementById('referral-link');
    var wa = document.getElementById('btn-referral-whatsapp');
    var copy = document.getElementById('btn-copy-referral');
    var url = 'https://www.quickcv.co.il/';
    if (input && !input.value) input.value = url;
    if (wa) {
      var en = document.documentElement.lang === 'en';
      var text = en
        ? 'I made my resume with QuickCV — free preview, clean download for 10 NIS for 30 days: ' + url
        : 'עשיתי קורות חיים ב-QuickCV — תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום: ' + url;
      wa.href = 'https://wa.me/?text=' + encodeURIComponent(text);
    }
    if (copy && !copy.__qcV18) {
      copy.__qcV18 = true;
      copy.addEventListener('click', function () {
        var done = function () {
          var old = copy.textContent;
          copy.textContent = document.documentElement.lang === 'en' ? '✓ Copied' : '✓ הועתק';
          setTimeout(function () { copy.textContent = old; }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, function () {
            if (input) { input.select(); document.execCommand('copy'); done(); }
          });
        } else if (input) {
          input.select(); document.execCommand('copy'); done();
        }
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireReferral);
  else wireReferral();
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.lang-chip')) setTimeout(wireReferral, 60);
  });
})();

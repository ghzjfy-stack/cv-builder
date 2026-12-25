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

  /* --- one share button on the success screen (after download only) --- */
  function wireShare() {
    var btn = document.getElementById('btn-share-quickcv');
    if (!btn || btn.__qcShare) return;
    btn.__qcShare = true;
    btn.addEventListener('click', function () {
      var en = document.documentElement.lang === 'en';
      var text = en
        ? 'I built my resume in Hebrew with no sign-up. Free preview, clean download for 10 NIS:'
        : 'בניתי קורות חיים בעברית בלי הרשמה. תצוגה חינם, הורדה נקייה ב-10 ש״ח:';
      var url = 'https://www.quickcv.co.il/';
      var status = document.getElementById('share-status');
      if (navigator.share) {
        navigator.share({ title: 'QuickCV', text: text, url: url }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text + ' ' + url).then(function () {
          if (status) status.textContent = en ? '✓ Copied' : '✓ הועתק';
        }, function () {});
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireShare);
  else wireShare();
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.lang-chip')) setTimeout(wireShare, 60);
  });
})();

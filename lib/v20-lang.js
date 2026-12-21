/* QuickCV v32: deploy proof + EN safety net.
   Proof that the full v36 replacement is live (not a merge):
   - footer shows "v36" on homepage and template pages
   - /version.json returns {"version":"v36",...}
   - document.documentElement.dataset.qcVersion === "v36"
   If any of these is missing, the deploy merged old files. */
(function () {
  'use strict';
  window.QC_VERSION = 'v36';
  if (document.documentElement) document.documentElement.setAttribute('data-qc-version', 'v36');

  function stamp() {
    var tag = document.getElementById('home-footer-tag');
    if (tag) tag.textContent = tag.textContent.replace(/\s*·\s*v\d+/g, '') + ' · v36';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', stamp);
  else stamp();

  /* If the inline head handler was somehow stripped by a merge, this file
     alone still makes EN work without confirm/reset and keeps typed fields. */
  if (!window.__qcV21LangBound) {
    window.__qcV21LangBound = true;
    document.addEventListener('click', function (e) {
      var chip = e.target && e.target.closest ? e.target.closest('.lang-chip[data-lang]') : null;
      if (!chip) return;
      e.preventDefault(); e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      var next = chip.getAttribute('data-lang') === 'en' ? 'en' : 'he';
      var before = {};
      document.querySelectorAll('#details-panel input, #details-panel textarea').forEach(function (el) {
        if (el.id && el.value && String(el.value).trim()) before[el.id] = el.value;
      });
      try { if (typeof window.setCvLang === 'function') window.setCvLang(next); } catch (err) {}
      if (window.QCCvLang !== next) {
        window.QCCvLang = next;
        document.documentElement.lang = next;
        document.documentElement.dir = next === 'en' ? 'ltr' : 'rtl';
        if (document.body) document.body.setAttribute('dir', document.documentElement.dir);
        document.querySelectorAll('.lang-chip[data-lang]').forEach(function (el) {
          el.setAttribute('aria-pressed', el.getAttribute('data-lang') === next ? 'true' : 'false');
        });
        try { if (window.QCSiteI18n) QCSiteI18n.apply(next); } catch (err) {}
      }
      try { localStorage.setItem('qc-lang', next); } catch (err) {}
      [0, 150, 450].forEach(function (d) {
        setTimeout(function () {
          Object.keys(before).forEach(function (id) {
            var el = document.getElementById(id);
            if (el && !String(el.value || '').trim()) el.value = before[id];
          });
        }, d);
      });
    }, true);
  }
})();

/* v36: drag the photo itself in the preview to reposition it (touch+mouse).
   Drives the existing v8 crop sliders, so saving/export stay identical. */
(function () {
  'use strict';
  function bind() {
    var img = document.getElementById('out-photo');
    if (!img || img.__qcV21Drag) return;
    img.__qcV21Drag = true;
    img.style.cursor = 'grab';
    img.style.touchAction = 'none';
    img.title = document.documentElement.lang === 'en' ? 'Drag to position the photo' : 'גררו כדי למקם את התמונה';
    var start = null;
    img.addEventListener('pointerdown', function (e) {
      if (img.hidden) return;
      var sx = document.getElementById('v8-crop-x'), sy = document.getElementById('v8-crop-y');
      if (!sx || !sy) return;
      start = { px: e.clientX, py: e.clientY, x: Number(sx.value), y: Number(sy.value),
                w: Math.max(40, img.getBoundingClientRect().width), h: Math.max(40, img.getBoundingClientRect().height) };
      img.style.cursor = 'grabbing';
      try { img.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    img.addEventListener('pointermove', function (e) {
      if (!start) return;
      var sx = document.getElementById('v8-crop-x'), sy = document.getElementById('v8-crop-y');
      if (!sx || !sy) return;
      sx.value = Math.max(0, Math.min(100, Math.round(start.x - (e.clientX - start.px) / start.w * 100)));
      sy.value = Math.max(0, Math.min(100, Math.round(start.y - (e.clientY - start.py) / start.h * 100)));
      sx.dispatchEvent(new Event('input', { bubbles: true }));
      sy.dispatchEvent(new Event('input', { bubbles: true }));
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      img.addEventListener(ev, function () { start = null; img.style.cursor = 'grab'; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();

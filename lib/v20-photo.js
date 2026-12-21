/* Drag the preview photo to reposition it. Drives the existing v8 crop sliders. */
(function () {
  'use strict';
  function bind() {
    var img = document.getElementById('out-photo');
    if (!img || img.__qcV20Drag) return;
    img.__qcV20Drag = true;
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

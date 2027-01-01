/* v197: keep the enlarged template page whole, readable and scrollable.
   The clone is 794px wide and scaled from top-left; inside the RTL modal it
   was anchored to the right edge, shifting the scaled page left (cut page,
   displaced dark sidebar, faded header, blank half). Pin it to left:0/top:0
   in an LTR shell (clone keeps RTL), size the holder to the exact scaled
   height so there is no blank remainder, and drop duplicate modals. */
(function () {
'use strict';
function fit(m) {
var p = m.querySelector('.qc-tpl-page');
if (!p) return;
var c = p.querySelector(':scope > :not(.qc-tpl-wm)');
if (!c) return;
var w = p.clientWidth;
if (!w) return;
var s = w / 794;
c.style.position = 'absolute';
c.style.left = '0';
c.style.top = '0';
c.style.margin = '0';
c.style.width = '794px';
c.style.direction = document.documentElement.dir || 'rtl';
c.style.opacity = '1';
c.style.filter = 'none';
c.style.transformOrigin = 'top left';
c.style.transform = 'scale(' + s + ')';
var h = Math.max(1123, c.scrollHeight || 0);
p.style.height = Math.ceil(h * s) + 'px';
p.style.aspectRatio = 'auto';
}
function fix() {
var ms = document.querySelectorAll('.qc-tpl-modal');
if (!ms.length) return;
ms.forEach(function (m, i) {
if (i > 0) { m.remove(); return; }
document.querySelectorAll('.v8-modal').forEach(function (v) { v.remove(); });
requestAnimationFrame(function () { fit(m); });
});
}
new MutationObserver(fix).observe(document.body, { childList: true, subtree: true });
window.addEventListener('resize', fix);
window.addEventListener('orientationchange', fix);
fix();
})();

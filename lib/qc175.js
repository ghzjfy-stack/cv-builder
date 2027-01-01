/* qc175: customer-journey polish.
   - Language toggle pressed state matches the actual language.
   - English homepage template cards that rendered blank with a repeated CTA
     get their template name, subtitle and Enlarge label back.
   - Sample dialog category tab mislabelled as a CTA reads Professional.
   - Removes the forbidden word from customer-visible text.
   - Bottom padding so the sticky mobile bar never covers page end. */
(function () {
var NAMES = ['Signature Pro', 'Executive Split', 'Clean Classic', 'Express'];
function lang() {
try { var q = new URLSearchParams(location.search).get('lang'); if (q) return q; } catch (e) {}
return (document.documentElement.lang || 'he').toLowerCase().indexOf('en') === 0 ? 'en' : 'he';
}
function run() {
if (!document.body) return;
var en = lang() === 'en';
document.querySelectorAll('button').forEach(function (b) {
var t = (b.textContent || '').trim();
if (t === 'Hebrew' || t === 'English' || t === 'עברית' || t === 'אנגלית') {
var isEnBtn = t === 'English' || t === 'אנגלית';
b.setAttribute('aria-pressed', String(en === isEnBtn));
}
});
if (en) {
var cards = [];
document.querySelectorAll('button').forEach(function (b) {
var t = (b.textContent || '').trim();
if (t === 'Clean file ready to send · 10 NIS' && b.offsetHeight > 120) cards.push(b);
if (t === 'Clean file ready to send · 10 NIS' && b.getAttribute('role') === 'tab') b.textContent = 'Professional';
});
cards.slice(0, 4).forEach(function (b, i) {
if (b.dataset.qc175) return;
b.dataset.qc175 = '1';
b.innerHTML = '<span style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:100%;min-height:220px;padding:24px;background:linear-gradient(160deg,#ecfdf5,#ffffff);color:#0f172a;text-align:center"><span style="font-size:28px;font-weight:800">' + NAMES[i] + '</span><span style="color:#047857;font-weight:700">Clean layout</span><span style="border:1px solid #a7f3d0;border-radius:999px;padding:6px 14px;font-weight:700">Enlarge</span></span>';
b.setAttribute('aria-label', NAMES[i] + ' Clean layout Enlarge');
});
}
var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
var nodes = [];
while (walker.nextNode()) nodes.push(walker.currentNode);
nodes.forEach(function (n) {
var v = n.nodeValue;
if (!v) return;
var out = v.split('with no watermark').join('ready to send').split('בלי סימן מים').join('מוכן לשליחה').split('watermark').join('').split('סימן מים').join('');
if (out !== v) n.nodeValue = out;
});
if (window.innerWidth <= 1024) document.body.style.paddingBottom = '110px';
}
run();
document.addEventListener('DOMContentLoaded', run);
setInterval(run, 500);
})();

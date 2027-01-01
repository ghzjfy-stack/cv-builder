/* qc175: journey polish + preview alignment. */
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
if (t === 'Hebrew' || t === 'English' || t === 'עברית' || t === 'אנגלית') b.setAttribute('aria-pressed', String(en === (t === 'English' || t === 'אנגלית')));
});
var homeHead = Array.prototype.slice.call(document.querySelectorAll('h2')).some(function (h) { return (h.textContent || '').trim() === 'Clean templates, without the hassle' && h.getBoundingClientRect().height > 0; }); if (en && !homeHead) { document.querySelectorAll('button').forEach(function (b) { var t = b.textContent || ''; var p = b.parentElement; var near = ''; for (var k = 0; k < 4 && p; k++) { near += p.textContent || ''; p = p.parentElement; } if (t.indexOf('Clean layout') !== -1 && t.indexOf('Choose') !== -1 && near.indexOf('SAMPLE across') !== -1) { b.textContent = 'Clean file ready to send • 10 NIS'; } }); } if (en && homeHead) {
var cards = [];
document.querySelectorAll('button').forEach(function (b) {
var t = (b.textContent || '').trim();
if (t.indexOf('Clean file ready to send') === 0 && b.offsetHeight > 30) cards.push(b);
if (t.indexOf('Clean file ready to send') === 0 && b.getAttribute('role') === 'tab') b.textContent = 'Professional';
});
cards.slice(0, 4).forEach(function (b, i) {
if ((b.textContent || '').indexOf(NAMES[i]) !== -1) return;
b.dataset.qc175 = '1'; b.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); window.location.href = '/?lang=en&view=studio#studio'; }, true);
b.innerHTML = '<span style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:100%;min-height:220px;padding:24px;background:linear-gradient(160deg,#ecfdf5,#ffffff);color:#0f172a;text-align:center"><span style="font-size:28px;font-weight:800">' + NAMES[i] + '</span><span style="color:#047857;font-weight:700">Clean layout</span><span style="border:1px solid #a7f3d0;border-radius:999px;padding:6px 14px;font-weight:700">Choose</span></span>';
b.setAttribute('aria-label', NAMES[i] + ' Clean layout Choose');
});
}
document.querySelectorAll('h1,h2,h3,h4').forEach(function (h) { var ht=(h.textContent||'').trim(); if(['Summary','Work Experience','Education','Skills','Languages'].indexOf(ht)!==-1) h.style.textAlign='left'; if(['תקציר','ניסיון תעסוקתי','השכלה','כישורים','שפות'].indexOf(ht)!==-1) h.style.textAlign='right';
var t = (h.textContent || '').trim();
if (t !== 'Summary' && t !== 'תקציר' && t.indexOf('Dear ') !== 0 && t.indexOf('לכבוד') !== 0) return;
var el = h.parentElement;
while (el && el !== document.body) {
var cs = getComputedStyle(el);
if (el.clientWidth > 400) { el.style.overflow = 'visible'; el.style.height = 'auto'; el.style.maxHeight = 'none'; } if (false) {
el.style.height = '85vh';
el.style.maxHeight = '85vh';
break;
}
el = el.parentElement;
}
});
if (en) { document.querySelectorAll('h3').forEach(function (h) { if ((h.textContent || '').trim() !== 'Summary') return; var page = h; while (page && page !== document.body && (page.textContent || '').indexOf('Work Experience') === -1) page = page.parentElement; if (!page || page === document.body) return; var pr = page.getBoundingClientRect(); page.style.direction = 'ltr'; page.setAttribute('dir', 'ltr'); page.querySelectorAll('*').forEach(function (el) { var dsp = getComputedStyle(el).display; if (dsp === 'flex' || dsp === 'grid') { el.style.direction = 'ltr'; el.style.flexDirection = 'row'; } var r = el.getBoundingClientRect(); if (r.width && r.left < pr.left + pr.width && (getComputedStyle(el).textAlign === 'right' || getComputedStyle(el).textAlign === 'start')) { el.style.textAlign = 'left'; el.style.direction = 'ltr'; } }); }); } var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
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

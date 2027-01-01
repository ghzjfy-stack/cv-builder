/* qc172: payment window, download step and cover-letter lock text fully in English in English mode; phone/tablet header wrap; preview banner in flow. */
(function () {
var PAIRS = [
['גרסה clean · 10 NIS for 30 days', 'Clean version · 10 NIS for 30 days'],
['1 · טלפון', '1 · Phone'],
['2 · שלמו 10 NIS', '2 · Pay 10 NIS'],
['3 · לחצו ״שילמתי״', '3 · Tap “I have paid”'],
['3 · לחצו "שילמתי"', '3 · Tap “I have paid”'],
['מספר הטלפון שממנו תשלמו', 'Phone number you will pay from'],
['הגישה פתוחה for 30 days. שמרו את קוד ההזמנה — איתו נשחזר גישה אם תצטרכו.', 'Access stays open for 30 days. Keep your order code — we can restore access with it if needed.'],
['שם הRecipient ב-PayBox:', 'Recipient name in PayBox:'],
['· בהערת התשלום כתבו את קוד ההזמנה', '· Write the order code in the payment note'],
['לא ירד הקובץ? כתבו לנו', 'File did not download? Message us'],
['ואם זה לא מסתדר תקבלו Refund', 'and if it cannot be fixed you will get a refund'],
['שלמו 10 NIS ב-PayBox', 'Pay 10 NIS with PayBox'],
['לא נפתח? שלמו ל־QuickCV, למספר:', 'Did not open? Pay QuickCV at this number:'],
['בהערה כתבו בדיוק כך:', 'In the note, write exactly:'],
['+ הטלפון שלכם (למשל: CV-1234 + 050-1234567)', '+ your phone (for example: CV-1234 + 050-1234567)'],
['לא נפתח? אפשרות נוספת', 'Did not open? Another option'],
['הכניסו טלפון כדי להמשיך', 'Enter a phone number to continue'],
['המכתב ייפתח להורדה clean', 'the letter will unlock for clean download'],
['המכתב ייפתח', 'the letter will unlock'],
['אישור התשלום', 'payment is confirmed'],
['תשלום מאובטח · פתיחה מיידית של ההורדה הclean', 'Secure payment · Instant unlock of the clean download'],
['קובץ PDF clean של resume + cover letter clean', 'Clean PDF of your resume + clean cover letter'],
['הורדות חוזרות 30 days · No subscription', 'Repeat downloads for 30 days · No subscription'],
['למי שולחים קבלה?', 'Where should we send the receipt?'],
['מספר טלפון ל-Bit / PayBox / קבלה', 'Phone number for Bit / PayBox / receipt'],
['יישלח לכם קישור לתשלום בוואטסאפ/SMS, וההורדה תיפתח אחרי אישור התשלום.', 'We will send you a payment link by WhatsApp/SMS, and the download will unlock after payment is confirmed.'],
['שלחו לי קישור תשלום', 'Send me a payment link'],
['או שלמו עכשיו:', 'Or pay now:'],
['שלמו ב-Bit', 'Pay with Bit'],
['שלמו ב-PayBox', 'Pay with PayBox'],
['העתיקו מספר לתשלום ב-Bit', 'Copy the number to pay with Bit'],
['סרקו עם המצלמה לתשלום ב-Bit', 'Scan with your camera to pay with Bit'],
['אחרי התשלום לחצו כאן — ההורדה תיפתח אחרי אישור התשלום (בדרך כלל תוך דקות).', 'After paying, tap here — the download will unlock once payment is confirmed (usually within minutes).'],
['שילמתי — בדקו ופתחו הורדה', 'I have paid — check and unlock the download'],
['בעיה בתשלום? כתבו לנו בוואטסאפ', 'Problem with payment? Message us on WhatsApp'],
['התשלום לא עבר? ההורדה לא תיפתח ותוכלו לנסות שוב — לא תחויבו פעמיים.', 'Payment did not go through? The download will not unlock and you can try again — you will not be charged twice.'],
['תשלום חד־פעמי של 10 ₪, בלי מנוי ובלי חיובים נוספים.', 'One-time payment of 10 NIS, no subscription and no extra charges.'],
['הFree preview. ההורדה הclean for 10 NIS for 30 days.', 'Free preview. Clean download for 10 NIS for 30 days.'],
['Continue writing your cover letter in the studio. After אישור התשלום המכתב ייפתח להורדה clean.', 'Continue writing your cover letter in the studio. After payment is confirmed, the letter will unlock for clean download.'],
['מה מקבלים', 'What you get'],
['סגירה', 'Close']
];
PAIRS.sort(function (a, b) { return b[0].length - a[0].length; });
var HEB = /[\u0590-\u05FF]/;
function isEn() {
try {
var q = new URLSearchParams(location.search);
if (q.get('lang') === 'en') return true;
if (q.get('lang') === 'he') return false;
} catch (e) {}
return (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
}
function fix(s) {
if (!s || !HEB.test(s)) return s;
var out = s;
for (var i = 0; i < PAIRS.length; i++) {
if (out.indexOf(PAIRS[i][0]) !== -1) out = out.split(PAIRS[i][0]).join(PAIRS[i][1]);
}
return out;
}
function addCss() {
if (document.getElementById('qc172-css')) return;
var st = document.createElement('style');
st.id = 'qc172-css';
st.textContent = '@media (max-width:1024px){header{flex-wrap:wrap!important;height:auto!important;row-gap:6px}header nav{flex-wrap:wrap!important}header a,header button{flex-shrink:0}}';
(document.head || document.documentElement).appendChild(st);
}
function fixLayout() {
addCss();
document.querySelectorAll('div,p,section').forEach(function (el) {
var t = (el.textContent || '').trim();
if ((t.indexOf('Scroll in the preview') === 0 || t.indexOf('גללו בתצוגה') === 0) && t.length < 220) {
el.style.position = 'static';
el.style.width = 'auto';
el.style.maxWidth = '100%';
el.style.margin = '8px';
el.style.textAlign = 'center';
}
if (t.indexOf('Continue writing your cover letter') !== -1 && t.length < 260) {
el.style.alignSelf = 'flex-start';
if (el.parentElement) el.parentElement.style.justifyContent = 'flex-start';
}
});
}
function run() {
fixLayout();
if (!isEn() || !document.body) return;
var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
var nodes = [];
while (walker.nextNode()) nodes.push(walker.currentNode);
nodes.forEach(function (n) {
var p = n.parentElement;
if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)) return;
var v = fix(n.nodeValue);
if (v !== n.nodeValue) n.nodeValue = v;
});
['aria-label', 'alt', 'title', 'placeholder'].forEach(function (attr) {
document.querySelectorAll('[' + attr + ']').forEach(function (el) {
var v = fix(el.getAttribute(attr));
if (v !== el.getAttribute(attr)) el.setAttribute(attr, v);
});
});
}
run();
document.addEventListener('DOMContentLoaded', run);
setInterval(run, 400);
})();

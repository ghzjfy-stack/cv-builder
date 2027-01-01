/* qc171: complete English homepage. The layered word-by-word translator left Hebrew fragments inside otherwise-English sentences. This layer maps every customer-visible homepage string (original Hebrew and the partially translated mixed forms) to full English, longest phrase first, and also fixes aria-label/alt/title/placeholder attributes. It runs only on the homepage and only in English mode, so Hebrew mode is untouched. */
(function () {
var PAIRS = [
['ראו את העיצוב בFree preview, בPreview החינמית פרטי הקשר מוסתרים; בהורדה הclean הם מופיעים במלואם. רוצים להוריד clean? 10 NIS לגרסה clean file, עם Word ועריכה for 30 days.', 'See the design in the free preview; contact details are hidden in the free preview and appear in full in the clean download. Want to download the clean version? 10 NIS for a clean file, with Word and editing for 30 days.'],
['אין לכם מודעה? נסו עם Example', 'No job ad? Try with an example'],
['אין לכם מודעה? נסו עם דוגמה', 'No job ad? Try with an example'],
['יעדים, Negotiation ולקוחות חדשים — במספרים, לא בסיסמאות.', 'Targets, negotiation and new customers, in numbers, not slogans.'],
['איך טיפלתם בלקוחות ופתרתם בעיות, עם Examples אמיתיות.', 'How you handled customers and solved problems, with real examples.'],
['קורות חיים בעברית שמוכנים ב-3 דקות', 'A resume in Hebrew, ready in 3 minutes'],
['resume in Hebrew שמוכנים ב-3 דקות', 'A resume in Hebrew, ready in 3 minutes'],
['שמוכנים ב-3 דקות', 'ready in 3 minutes'],
['Free preview, הורדה clean for 10 NIS ל־30 days, No subscription.', 'Free preview, clean download for 10 NIS for 30 days, no subscription.'],
['Free preview, הורדה clean for 10 NIS ל־30 days, No subscription', 'Free preview, clean download for 10 NIS for 30 days, no subscription'],
['תצוגה חינם, הורדה נקייה ב־10₪ ל־30 יום, בלי מנוי.', 'Free preview, clean download for 10 NIS for 30 days, no subscription.'],
['תצוגה חינם, הורדה נקייה ב־10₪ ל־30 יום, בלי מנוי', 'Free preview, clean download for 10 NIS for 30 days, no subscription'],
['הורדה clean for 10 NIS ל־30 days', 'clean download for 10 NIS for 30 days'],
['הורדה נקייה ב־10₪ ל־30 יום', 'clean download for 10 NIS for 30 days'],
['Templates cleanות, בלי להסתבך', 'Clean templates, without the hassle'],
['תבניות נקיות, בלי להסתבך', 'Clean templates, without the hassle'],
['Templates cleanות', 'Clean templates'],
['תבניות נקיות', 'Clean templates'],
['Templates שrecruiters אוהבים', 'Templates recruiters love'],
['תבניות שמגייסים אוהבים', 'Templates recruiters love'],
['שלושה צעדים וזה מוכן', 'Three steps and you are done'],
['שלושה צעדים', 'Three steps'],
['וזה מוכן', 'and you are done'],
['רואים ומורידים', 'Preview and download'],
['ראו את העיצוב בFree preview, בPreview החינמית פרטי הקשר מוסתרים; בהורדה הclean הם מופיעים במלואם. רוצים לשנות משהו? חוזרים, עורכים, ומורידים שוב — בלי לשלם שוב.', 'See the design in the free preview; contact details are hidden in the free preview and appear in full in the clean download. Want to change something? Go back, edit and download again, without paying again.'],
['הדביקו Job ad. ראו מה חסר לכם.', 'Paste a job ad. See what you are missing.'],
['הדביקו מודעת דרושים. ראו מה חסר לכם.', 'Paste a job ad. See what you are missing.'],
['בודקים vs הדוגמה שבחרתם, או vs קובץ שהעליתם. בלי הרשמה.', 'Check against the example you chose, or against a file you uploaded. No sign-up.'],
['בודקים מול הדוגמה שבחרתם, או מול קובץ שהעליתם. בלי הרשמה.', 'Check against the example you chose, or against a file you uploaded. No sign-up.'],
['בודקים vs. Job ad', 'Check against a job ad'],
['בודקים מול מודעת דרושים', 'Check against a job ad'],
['Ready-made sentences לHi-tech, לSales ולעוד Fields. לוחצים על משפט והוא נכנס לקורות החיים.', 'Ready-made sentences for hi-tech, sales and more fields. Click a sentence and it goes into your resume.'],
['משפטים מוכנים להייטק, למכירות ולעוד תחומים. לוחצים על משפט והוא נכנס לקורות החיים.', 'Ready-made sentences for hi-tech, sales and more fields. Click a sentence and it goes into your resume.'],
['קובץ PDF מסודר, מוכן לשלוח למעסיק.', 'A tidy PDF file, ready to send to an employer.'],
['Sales יעדים, Negotiation ולקוחות חדשים — במספרים, לא בסיסמאות.', 'Sales targets, negotiation and new customers, in numbers, not slogans.'],
['יעדים, משא ומתן ולקוחות חדשים — במספרים, לא בסיסמאות.', 'Targets, negotiation and new customers, in numbers, not slogans.'],
['Hi-tech מה בניתם, באילו טכנולוגיות, ומה יצא מזה.', 'Hi-tech: what you built, with which technologies, and what came of it.'],
['מה בניתם, באילו טכנולוגיות, ומה יצא מזה.', 'What you built, with which technologies, and what came of it.'],
['Students לימודים, פרויקט גמר ומה שעשיתם בצבא או בהתנדבות —', 'Students: studies, a final project and what you did in the army or volunteering.'],
['לימודים, פרויקט גמר ומה שעשיתם בצבא או בהתנדבות', 'Studies, a final project and what you did in the army or volunteering'],
['Customer service איך טיפלתם בלקוחות ופתרתם בעיות, עם Examples אמיתיות.', 'Customer service: how you handled customers and solved problems, with real examples.'],
['איך טיפלתם בלקוחות ופתרתם בעיות, עם דוגמאות אמיתיות.', 'How you handled customers and solved problems, with real examples.'],
['Examples לSales, לHi-tech ולעוד Fields', 'Examples for sales, hi-tech and more fields'],
['דוגמאות למכירות, להייטק ולעוד תחומים', 'Examples for sales, hi-tech and more fields'],
['מה מקבלים ב־10₪?', 'What do you get for 10 NIS?'],
['מה מקבלים ב-10₪?', 'What do you get for 10 NIS?'],
['מה מקבלים ב־10 NIS?', 'What do you get for 10 NIS?'],
['קובץ PDF clean של resume בלי סימן מים, וגם cover letter clean אם כתבתם אחת. הורדות חוזרות במשך 30 days מהתשלום, בלי מנוי ובלי חיוב נוסף.', 'A clean PDF of your resume with no watermark, plus a clean cover letter if you wrote one. Repeat downloads for 30 days from payment, with no subscription and no extra charge.'],
['התחילו Free preview', 'Start the free preview'],
['התחילו תצוגה חינם', 'Start the free preview'],
['דוגמה לקורות חיים בעברית שנבנו ב־QuickCV', 'Example of a Hebrew resume built with QuickCV'],
['דוגמה לresume בעברית שנבנו ב־QuickCV', 'Example of a Hebrew resume built with QuickCV'],
['בחירת Field לדוגמה', 'Choose an example field'],
['בחירת תחום לדוגמה', 'Choose an example field'],
['דוגמה לresume', 'Resume example'],
['דוגמה לקורות חיים', 'Resume example'],
['resume לHi-tech', 'Resume for hi-tech'],
['קורות חיים להייטק', 'Resume for hi-tech'],
['resume לSales', 'Resume for sales'],
['קורות חיים למכירות', 'Resume for sales'],
['resume לפי Field:', 'Resumes by field:'],
['קורות חיים לפי תחום:', 'Resumes by field:'],
['סייבר ואבטחת Info', 'Cyber and information security'],
['סייבר ואבטחת מידע', 'Cyber and information security'],
['תפעול, לוגיסטיקה ומחסן', 'Operations, logistics and warehouse'],
['קמעונאות וSales שטח', 'Retail and field sales'],
['קמעונאות ומכירות שטח', 'Retail and field sales'],
['הנדסה ותעשייה', 'Engineering and industry'],
['משאבי אנוש וגיוס', 'Human resources and recruitment'],
['הורדה clean', 'clean download'],
['הורדה נקייה', 'clean download'],
['ל־30 days', 'for 30 days'],
['ל-30 days', 'for 30 days'],
['cleanות', 'clean'],
['הדביקו', 'Paste'],
['ראו מה חסר לכם', 'See what you are missing'],
['בלי להסתבך', 'without the hassle'],
['שrecruiters אוהבים', 'recruiters love'],
['לHi-tech', 'for hi-tech'],
['לSales', 'for sales'],
['ולעוד Fields', 'and more fields'],
['מה מקבלים', 'What do you get'],
['בלי סימן מים', 'with no watermark'],
['וגם cover letter clean אם כתבתם אחת', 'plus a clean cover letter if you wrote one'],
['הורדות חוזרות במשך 30 days מהתשלום', 'Repeat downloads for 30 days from payment'],
['בלי מנוי ובלי חיוב נוסף', 'with no subscription and no extra charge'],
['בודקים', 'Check'],
['התחילו', 'Start'],
['קורות חיים', 'resume'],
['בעברית', 'in Hebrew'],
['תצוגה חינם', 'Free preview'],
['בלי מנוי', 'no subscription'],
['תבניות', 'Templates'],
['נקיות', 'clean'],
['דוגמאות', 'Examples'],
['דוגמה', 'Example'],
['בחירת', 'Choose'],
['לדוגמה', 'example'],
['מודעת דרושים', 'job ad'],
['מכירות', 'sales'],
['הייטק', 'hi-tech'],
['תחום', 'field'],
['עברית', 'Hebrew']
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
function isHome() {
var p = location.pathname || '/';
return p === '/' || p === '/index.html';
}
function fix(s) {
if (!s || !HEB.test(s)) return s;
var out = s;
for (var i = 0; i < PAIRS.length; i++) {
if (out.indexOf(PAIRS[i][0]) !== -1) out = out.split(PAIRS[i][0]).join(PAIRS[i][1]);
}
return out;
}
function run() {
if (!isHome() || !isEn() || !document.body) return;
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
if (HEB.test(document.title)) document.title = fix(document.title);
}
run();
document.addEventListener('DOMContentLoaded', run);
setInterval(run, 400);
})();

/* QuickCV v82 final studio-chrome owner.
   Root cause: dozens of older sweep layers rewrite studio chrome on
   their own timers with their own language detection; whichever runs
   last wins, so static labels (download choice, free-PDF buttons,
   entry badges, field picker, Word/PNG) kept flipping back to Hebrew
   in English mode. v82 loads last and deterministically owns every
   static studio string in both directions, re-asserting on mutation.
   Only exact known static strings are translated, only inside studio
   chrome roots. User content is never touched: input/textarea values,
   the CV preview sheet, chosen skill/language chips, phrase
   suggestions and job-match results are all skipped. */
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
  /* [hebrew, english] exact static chrome strings. */
  var PAIRS = [
    ['מחיר אחד, בלי מנוי', 'One price, no subscription'],
    ['תצוגה חינם • הורדה נקייה ב-', 'Free preview • Clean download '],
    ['ש״ח ל-30 יום', 'NIS for 30 days'],
    ['ש״ח', 'NIS'],
    ['משלמים ב־Bit או PayBox. האישור בדרך כלל תוך דקות בשעות 9:00–21:00. שילמתם מחוץ לשעות? הקובץ נשמר לכם וייפתח בבוקר — לא צריך למלא שוב.', 'Pay with Bit or PayBox · manual approval usually within minutes, 9:00–21:00'],
    ['פתוח לעריכה והורדה', 'Open for editing and downloads'],
    ['30 יום', '30 days'],
    ['הורדה נקייה מוכנה לשליחה •', 'Clean file ready to send ·'],
    ['נקי בלי הכיתוב דוגמה על הדף', 'Clean file ready to send'],
    ['משלמים פעם אחת • בלי מנוי', 'Pay once • No subscription'],
    ['חזרה לדף הבית', 'Back to home'],
    ['עיצוב', 'Design'], ['פרטים', 'Details'], ['הורדה', 'Download'],
    ['דוגמאות', 'Examples'],
    ['רואים את העמוד תוך כדי כתיבה • PDF מוכן לשלוח', 'See the page as you type • PDF ready to send'],
    ['מבנה נקי וקריא. למערכת סינון מומלץ Word', 'Clean, readable structure. For ATS systems, Word is recommended'],
    ['מעדיפים לערוך במחשב?', 'Prefer editing on a computer?'],
    ['שלחו לעצמכם קישור אישי לוואטסאפ או לאימייל, והמשיכו במחשב מאותו מקום.', 'Send yourself a personal link by WhatsApp or email, and continue on your computer from the same place.'],
    ['שלחו קישור להמשך', 'Send a continue link'],
    ['לא עכשיו', 'Not now'],
    ['כמה כבר מוכן', 'How much is ready'],
    ['נשמר אוטומטית', 'Saved automatically'],
    ['נשמר עכשיו', 'Saved just now'],
    ['ציון קריאות:', 'Readability score:'],
    ['כתבו מה עשיתם, לא רק איפה עבדתם: הובלתי, הגדלתי, ניהלתי — והוסיפו מספר.', 'Say what you did, not just where you worked: led, grew, managed — and add a number.'],
    ['התחילו מדוגמה לפי התפקיד:', 'Start from an example for your role:'],
    ['מכירות', 'Sales'], ['הייטק', 'Tech'], ['שירות לקוחות', 'Customer service'], ['שירות', 'Customer service'],
    ['ללא ניסיון', 'No experience'],
    ['איך מורידים?', 'How would you like to download?'],
    ['תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום.', 'Free preview, clean download for 10 NIS / 30 days.'],
    ['תצוגה חינם · הורדה נקייה ב-10 ש״ח', 'Free preview · clean download 10 NIS'],
    ['או תצוגה חינם · הורדה נקייה ב-10 ש״ח', 'Or free preview · clean download 10 NIS'],
    ['תצוגה חינם', 'Free preview'],
    ['הורידו Word', 'Download Word'],
    ['הורידו תמונה PNG', 'Download PNG image'],
    ['הורידו PDF', 'Download PDF'],
    ['חזרה לפרטים', 'Back to details'],
    ['בחרו תבנית', 'Choose a template'],
    ['מבנה נקי וקריא', 'Clean, readable structure'],
    ['נקי וקריא', 'Clean & readable'],
    ['בחרו עיצוב לקורות החיים', 'Choose a design for your resume'],
    ['משפטים מוכנים לפי תחום', 'Ready-made sentences by field'],
    ['בחרו תחום ולחצו על משפט כדי להוסיף אותו לניסיון.', 'Choose a field and tap a sentence to add it to your experience.'],
    ['בחרו תחום', 'Choose a field'],
    ['בחרו תחום…', 'Choose a field…'],
    ['תחום', 'Field'],
    ['מתאים למשרה הזאת?', 'Is this job a fit?'],
    ['הדביקו את המודעה, לא קישור', 'Paste the ad, not a link'],
    ['מודעת דרושים', 'Job ad'],
    ['בדקו התאמה', 'Check match'],
    ['מכתב מקדים', 'Cover letter'],
    ['תצוגה חינם, מכתב מלא ב-10 ש״ח,', 'Free preview, full letter for 10 NIS,'],
    ['ב-10 ש״ח', '10 NIS'],
    ['בלי הכיתוב דוגמה על הדף', 'clean file'],
    ['נכין אותו מהפרטים שכתבתם. אפשר לערוך הכול.', 'We draft it from your details. Everything is editable.'],
    ['חברה', 'Company'], ['נמען', 'Recipient'], ['משרה', 'Role'],
    ['גוף המכתב', 'Letter body'],
    ['הכינו מכתב מהפרטים שלי', 'Draft a letter from my details'],
    ['פרטים אישיים', 'Personal details'],
    ['(מה שמשאירים ריק לא יופיע בעמוד)', '(anything left empty will not appear on the page)'],
    ['שדה חובה · טלפון או אימייל — אחד מהם מספיק', 'Required field · phone or email — one of them is enough'],
    ['זו רק דוגמה — החליפו בטלפון או באימייל שלכם. אחד מהם מספיק.', 'That is just an example — replace it with your own phone or email. One of them is enough.'],
    ['נקו הכול', 'Clear all'],
    ['שם מלא', 'Full name'], ['תפקיד', 'Role'], ['טלפון', 'Phone'],
    ['אימייל', 'Email'], ['עיר מגורים', 'City'],
    ['קישור ל-LinkedIn / אתר', 'LinkedIn / website link'],
    ['תמונת פרופיל', 'Profile photo'],
    ['בחרו קובץ', 'Choose a file'],
    ['לא נבחר קובץ', 'No file chosen'],
    ['בלי תמונה', 'No photo'],
    ['תקציר', 'Summary'],
    ['בתקציר מספיקות 2–3 שורות: כמה ניסיון יש לכם, במה אתם טובים, ותוצאה אחת במספר.', 'In the summary, 2–3 lines are enough: how much experience you have, what you are good at, and one result in numbers.'],
    ['ניסיון תעסוקתי', 'Work experience'],
    ['כל משרה בנפרד. להוסיף עוד? לחצו למטה', 'Each job separately. Adding another? Tap below'],
    ['כל משרה בבלוק נפרד — לחצו למטה להוספה', 'Each job in its own block — tap below to add'],
    ['מחיקת משרה', 'Delete job'],
    ['שם חברה/ארגון', 'Company / organisation'],
    ['תאריכים/שנים', 'Dates / years'],
    ['תיאור תפקיד / הישגים', 'Role description / achievements'],
    ['הוסיפו עוד משרה', 'Add another job'],
    ['השכלה', 'Education'],
    ['מחיקת השכלה', 'Delete education'],
    ['מוסד לימודים', 'School / institution'],
    ['תואר / תעודה / מגמה', 'Degree / certificate / major'],
    ['שנים/שנת סיום', 'Years / graduation year'],
    ['הוסיפו עוד השכלה', 'Add more education'],
    ['שירות צבאי / לאומי', 'Military / National Service'],
    ['שירות צבאי', 'Military service'],
    ['תפקיד / מסגרת', 'Role / unit'],
    ['פירוט קצר / שנים', 'Short details / years'],
    ['כישורים', 'Skills'],
    ['הוסף', 'Add'],
    ['3–8 כישורים מספיקים.', '3–8 skills are enough.'],
    ['כישורים נפוצים', 'Common skills'],
    ['שפות', 'Languages'],
    ['הוספה מהירה', 'Quick add'],
    ['הוספה מהירה:', 'Quick add:'],
    ['בחרו שפה…', 'Choose a language…'],
    ['מה הרמה?', 'What level?'],
    ['שפת אם', 'Native'],
    ['שליטה מקצועית', 'Professional'],
    ['ברמה גבוהה', 'Fluent'],
    ['שליטה בינונית', 'Intermediate'],
    ['שליטה בסיסית', 'Basic'],
    ['שפה אחרת…', 'Another language…'],
    ['המלצות', 'References'],
    ['+ הוספת ממליץ', '+ Add a reference'],
    ['המלצות יימסרו לפי דרישה', 'References available on request'],
    ['אפשר גם להשאיר ריק.', 'You can also leave this empty.'],
    ['המשך להורדה ⬅️', 'Continue to download'],
    ['המשך להורדה', 'Continue to download'],
    ['המשך למילוי פרטים ⬅️', 'Continue to details'],
    ['המשך למילוי פרטים', 'Continue to details'],
    ['המשך', 'Continue'],
    ['עיצוב וצבעים', 'Design & colours'],
    ['עיצוב וצבעים 🎨', 'Design & colours 🎨'],
    ['כל שינוי נראה מיד בתצוגה', 'Every change shows in the preview instantly'],
    ['שפת קורות החיים', 'Resume language'],
    ['אנגלית', 'English'],
    ['הכותרות והדוגמאות משתנות לפי השפה. מה שכתבתם נשאר.', 'Headings and examples change with the language. What you wrote stays.'],
    ['צבע לכותרות', 'Heading colour'],
    ['ירוק', 'Green'], ['כחול כהה', 'Dark blue'], ['אפור כהה', 'Dark grey'],
    ['טורקיז', 'Turquoise'], ['אדום כהה', 'Dark red'], ['אפור', 'Grey'],
    ['צבע משלי', 'Custom colour'],
    ['חזרה לצבע התבנית', 'Back to template colour'],
    ['פונט', 'Font'],
    ['רוביק — נקי ומודרני', 'Rubik — clean and modern'],
    ['אלף — פשוט וברור', 'Alef — simple and clear'],
    ['היבו — נקי וקריא', 'Heebo — clean and readable'],
    ['אסיסטנט — חם וקריא', 'Assistant — warm and readable'],
    ['ורלה — עגול וידידותי', 'Varela Round — round and friendly'],
    ['פרנק רול — קלאסי', 'Frank Ruhl Libre — classic'],
    ['ריווח', 'Spacing'],
    ['צפוף', 'Compact'], ['רגיל', 'Regular'], ['מרווח', 'Spacious'],
    ['צפוף עוזר להכניס הכול לעמוד אחד. מרווח נותן לעמוד יותר אוויר.', 'Compact helps fit everything on one page. Spacious gives the page more air.'],
    ['משלמים פעם אחת • בלי מנוי • ההורדה נפתחת אחרי אישור', 'Pay once • No subscription • Download opens after approval'],
    ['החליפו תבנית', 'Change template'],
    ['קורות חיים', 'Resume'],
    ['חזרה לעריכה', 'Back to editing'],
    ['זו רק דוגמה. מלאו את הפרטים שלכם והתצוגה תתחלף בהם.', 'This is just an example. Fill in your details and the preview will switch to them.'],
    ['עמוד מלא', 'Full page'],
    ['תצוגה', 'Preview'],
    ['ככה זה נראה', 'Preview'],
    ['נקי', 'Clean'],
    ['המשיכו במחשב עם קישור אישי', 'Continue on your computer with a personal link'],
    ['נשלח לכם קישור אישי לוואטסאפ או לאימייל. הוא עובד 24 שעות — פותחים במחשב וממשיכים מאותו מקום.', 'We send you a personal link by WhatsApp or email. It works for 24 hours — open it on your computer and continue from the same place.'],
    ['אימייל להמשך', 'Email for continuing'],
    ['שלחו לוואטסאפ', 'Send on WhatsApp'],
    ['שלחו לאימייל', 'Send by email'],
    ['העתיקו קישור', 'Copy link'],
    ['ככה נראה העמוד המלא', 'This is the full page'],
    ['הורידו קבצים נקיים — PDF, Word, PNG + מכתב מקדים · ', 'Download PDF for '],
    ['תבניות ודוגמאות', 'Templates and examples'],
    ['בחרו תבנית שמתאימה לתחום שלכם. אפשר לשנות צבע ופונט בכל שלב.', 'Choose a template that fits your field. You can change colour and font anytime.'],
    ['גרסה נקייה · 10 ש״ח ל-30 יום', 'Clean version · 10 NIS for 30 days'],
    ['1 · שלמו ב-PayBox או ב-Bit', '1 · Pay with Bit or PayBox'],
    ['2 · לחצו ״שילמתי״', '2 · Tap “I paid”'],
    ['מספר טלפון לזיהוי ההעברה — המספר שממנו תשלמו', 'Phone number to identify the transfer — the number you pay from'],
    ['✓ PDF נקי מוכן לשליחה, בלי הכיתוב דוגמה על הדף + Word/PNG', '✓ Clean file ready to send: PDF + Word/PNG'],
    ['✓ מכתב מקדים נקי', '✓ Clean cover letter'],
    ['✓ עריכה והורדות ל-30 יום · בלי מנוי', '✓ Editing and downloads for 30 days · No subscription'],
    ['סרקו ב-Bit · 10 ש״ח', 'Scan with Bit · 10 NIS'],
    ['העתיקו מספר', 'Copy number'],
    ['הצגת QR', 'Show QR'], ['הסתרת QR', 'Hide QR'],
    ['שלמו 10 ש״ח ב-Bit', 'Pay 10 NIS with Bit'],
    ['תשלום בכרטיס אשראי · 10 ש״ח', 'Pay by credit card · 10 NIS'],
    ['תשלום ב-PayBox · 10 ש״ח', 'Pay with PayBox · 10 NIS'],
    ['שלמו 10 ש״ח ב-PayBox', 'Pay 10 NIS with PayBox'],
    ['לא נפתח? אפשר לשלם ב-PayBox לאותו מספר:', 'Did not open? You can pay with PayBox to the same number:'],
    ['העתקת המספר', 'Copy the number'],
    ['שלמו 10 ש״ח וכתבו בהערה את קוד ההזמנה', 'Pay 10 NIS and write the order code in the note'],
    ['ואת מספר הטלפון שממנו שילמתם, כדי שנזהה את התשלום.', 'and the phone number you paid from, so we can identify the payment.'],
    ['שילמתי — בדקו את התשלום', 'I paid — check the payment'],
    ['קוד הזמנה:', 'Order code:'],
    ['העתיקו קוד', 'Copy code'],
    ['אחרי התשלום לחצו ״שילמתי״ — ההורדה תיפתח אחרי אישור.', 'After paying, tap “I paid” — the download opens after approval.'],
    ['בדקו שוב', 'Check again'],
    ['לא נפתח? כתבו לנו בוואטסאפ עם קוד ההזמנה', 'Did not open? Message us on WhatsApp with your order code'],
    ['שולם, תודה!', 'Paid, thank you!'],
    ['הכול פתוח עכשיו: אפשר לערוך ולהוריד במשך 30 יום. שמרו את קוד ההזמנה לשחזור גישה.', 'Everything is open now: edit and download for 30 days on this device and browser. Keep your order code to restore access.'],
    ['נשאר לכם', 'You have'],
    ['לערוך ולהוריד בלי הגבלה', 'to edit and download without limits'],
    ['במחשב ההורדה מתחילה לבד. בנייד, אם הקובץ לא נשמר, לחצו על הכפתור הירוק.', 'On a computer the download starts by itself. On mobile, if the file did not save, tap the green button.'],
    ['גם המכתב המקדים מוכן — אפשר להוריד אותו למטה.', 'Your cover letter is ready too — download it below.'],
    ['הורידו את קורות החיים (PDF)', 'Download your resume (PDF)'],
    ['שלחו PDF בוואטסאפ', 'Send PDF on WhatsApp'],
    ['נייד לשליחה', 'Mobile number to send to'],
    ['הורידו את המכתב המקדים', 'Download the cover letter'],
    ['שתפו עם חברים', 'Share with friends'],
    ['שלחו לחבר קישור אישי בוואטסאפ, או העתיקו אותו.', 'Send a friend a personal link on WhatsApp, or copy it.'],
    ['שיתוף בוואטסאפ', 'Share on WhatsApp'],
    ['חזרה לקורות החיים', 'Back to resume'],
    ['רגע, זו רק תצוגה', 'Wait, this is just a preview'],
    ['ש״ח מורידים את הקובץ הנקי, בלי הכיתוב דוגמה על הדף.', 'NIS downloads the clean file, ready to send.'],
    ['מכינים PDF…', 'Preparing PDF…'],
    ['עוד רגע הקובץ יורד, באותו עיצוב כמו בתצוגה.', 'The file downloads in a moment, exactly as in the preview.'],
    ['סגרו ונסו שוב', 'Close and try again'],
    ['ה-PDF מוכן', 'Your PDF is ready'],
    ['באייפון צריך עוד לחיצה אחת כדי לשמור את הקובץ או לשלוח בוואטסאפ.', 'On iPhone, one more tap saves the file or sends it on WhatsApp.'],
    ['שמרו את ה-PDF', 'Save the PDF'],
    ['שלחו בוואטסאפ', 'Send on WhatsApp'],
    ['סגירה', 'Close'], ['סגור', 'Close'],
    ['שלבי בניית קורות חיים', 'Resume builder steps'],
    ['הסתרת ההצעה', 'Dismiss offer'],
    ['בחירת הורדה', 'Download options'],
    ['הורדות Word ו-PNG', 'Word and PNG downloads'],
    ['תבניות קורות חיים', 'Resume templates'],
    ['לדוגמה: נועה כהן', 'e.g. Noa Cohen'],
    ['לדוגמה: מנהל פרויקטים', 'e.g. Project manager'],
    ['לדוגמה: name@example.com', 'e.g. name@example.com'],
    ['לדוגמה: תל אביב', 'e.g. Tel Aviv'],
    ['לדוגמה: מנהל פרויקטים עם ניסיון בהובלת צוותים והגדלת מחזור', 'e.g. Project manager with experience leading teams and growing revenue'],
    ['לדוגמה: חברת דמו', 'e.g. Demo company'],
    ['לדוגמה: 2021 – היום', 'e.g. 2021 – Present'],
    ['• הובלתי צוות ועברתי את היעד ב־35% • בניתי תהליך עבודה מול לקוחות מרכזיים', '• Led a team and grew targets by 35% • Built processes with key clients'],
    ['לדוגמה: אוניברסיטת תל אביב', 'e.g. Tel Aviv University'],
    ['לדוגמה: תואר ראשון במנהל עסקים', 'e.g. BA in Business Administration'],
    ['לדוגמה: 2015 - 2018', 'e.g. 2015 - 2018'],
    ['לדוגמה: מפקד כיתה, חיל האוויר', 'e.g. Squad commander, Air Force'],
    ['לדוגמה: 2012 - 2015', 'e.g. 2012 - 2015'],
    ['לדוגמה: ניהול צוותים', 'e.g. Team management'],
    ['בחירת צבע משלי', 'Choose my colour'],
    ['צבע הדגשה', 'Accent colour'],
    ['תצוגה של קורות החיים', 'Resume preview'],
    ['בחירת מסמך לתצוגה', 'Choose document to preview'],
    ['הקטנת תצוגה / Zoom out', 'Zoom out'],
    ['הקטנה / Zoom out', 'Zoom out'],
    ['איפוס זום / Reset zoom', 'Reset zoom'],
    ['הגדלת תצוגה / Zoom in', 'Zoom in'],
    ['הגדלה / Zoom in', 'Zoom in'],
    ['הקטנה', 'Zoom out'], ['הגדלה', 'Zoom in'], ['איפוס זום', 'Reset zoom'],
    ['ניווט עורך במובייל', 'Studio mobile navigation'],
    ['סגירת תצוגה מקדימה', 'Close preview'],
    ['תצוגת קורות החיים בעמוד A4 מלא', 'Full A4 resume preview'],
    ['סגור דוגמאות', 'Close examples'],
    ['סגור תשלום', 'Close payment'],
    ['קישור לשיתוף / Share link', 'Share link'],
    /* dynamic chrome generated by editors / progress */
    ['הושלם', 'complete'],
    ['מוכן להורדה. בהצלחה!', 'Ready to download. Good luck!'],
    ['הצעד הבא:', 'Next step:'],
    ['שם', 'Name'], ['ניסיון', 'Experience'], ['מספרים', 'Numbers'],
    ['לינקדאין', 'LinkedIn'],
    ['עברית', 'Hebrew'],
    ['ערבית', 'Arabic'], ['רוסית', 'Russian'], ['צרפתית', 'French'],
    ['ספרדית', 'Spanish'], ['גרמנית', 'German'],
    ['שירות', 'Service']
  ];
  var MAP = {};
  PAIRS.forEach(function (p) {
    if (!(p[0] in MAP)) MAP[p[0]] = p[1];
    if (!(p[1] in MAP)) MAP[p[1]] = p[0];
  });
  /* Entry badges and progress: משרה 2 / Job 2, 40% הושלם / 40% complete */
  var PATTERNS = [
    [/^משרה (\d+)$/, 'Job $1'], [/^Job (\d+)$/, 'משרה $1'],
    [/^השכלה (\d+)$/, 'Education $1'], [/^Education (\d+)$/, 'השכלה $1'],
    [/^שירות (\d+)$/, 'Service $1'], [/^Service (\d+)$/, 'שירות $1'],
    [/^(\d+)% הושלם$/, '$1% complete'], [/^(\d+)% complete$/, '$1% הושלם']
  ];
  function translate(trimmed, toEn) {
    var isHe = /[\u0590-\u05ff]/.test(trimmed);
    if (toEn === isHe && trimmed in MAP) return MAP[trimmed];
    for (var i = 0; i < PATTERNS.length; i++) {
      var re = PATTERNS[i][0];
      var patHe = /[\u0590-\u05ff]/.test(re.source);
      if (toEn === patHe && re.test(trimmed)) return trimmed.replace(re, PATTERNS[i][1]);
    }
    return null;
  }
  var SKIP = '#cv-preview-stack,#cv-target,#cl-target,.cv-sheet,#sample-pdf-frame,' +
    '#skill-pick-list,#lang-pick-list,#phrase-chips,#phrase-bullets,#job-match-result,' +
    'input,textarea,select,[contenteditable="true"],script,style';
  function skipped(el) {
    return !el || !el.closest || !!el.closest(SKIP);
  }
  var ROOTS = ['#studio-view', '#handoff-modal', '#sample-pdf-modal',
    '#examples-modal', '#payment-modal', '#pdf-ready-sheet'];
  function fix() {
    if (fixing) return;
    fixing = true;
    try {
      var toEn = lang() === 'en';
      ROOTS.forEach(function (sel) {
        var root = document.querySelector(sel);
        if (!root) return;
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        var nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(function (node) {
          if (skipped(node.parentElement)) return;
          var raw = node.nodeValue || '';
          var trimmed = raw.trim();
          if (!trimmed) return;
          var out = translate(trimmed, toEn);
          if (out !== null && out !== trimmed) {
            node.nodeValue = raw.replace(trimmed, out);
          }
        });
        root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(function (el) {
          if (el.closest && el.closest('#cv-preview-stack,#cv-target,#cl-target,.cv-sheet')) return;
          ['placeholder', 'aria-label', 'title'].forEach(function (attr) {
            var v = el.getAttribute(attr);
            if (!v) return;
            var out = translate(v.trim(), toEn);
            if (out !== null && out !== v.trim()) el.setAttribute(attr, out);
          });
        });
        /* select options are static chrome (font/language/level lists) */
        root.querySelectorAll('option').forEach(function (opt) {
          var trimmed = (opt.textContent || '').trim();
          var out = translate(trimmed, toEn);
          if (out !== null && out !== trimmed) opt.textContent = out;
        });
      });
    } finally { fixing = false; }
  }
  var fixing = false;
  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(fix, 30); }
  fix();
  if (window.MutationObserver) {
    var obs = new MutationObserver(soon);
    ROOTS.forEach(function (sel) {
      var root = document.querySelector(sel);
      if (root) obs.observe(root, {
        childList: true, subtree: true, characterData: true,
        attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title']
      });
    });
    new MutationObserver(soon).observe(document.documentElement, {
      attributes: true, attributeFilter: ['lang', 'dir']
    });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest(
      '.lang-chip,[onclick*="goStep"],[onclick*="showStudio"],[data-v4-role]')) {
      [0, 80, 250, 600, 1200].forEach(function (d) { setTimeout(fix, d); });
    }
  }, true);
  document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', fix);
  window.QCV82 = { fix: fix, lang: lang };
})();

/* QuickCV v68: ONE ordered language pass, last.
   Full sentences/phrases first (longest source first), partial words
   (Field/resume/free/clean) only afterwards. Mixed strings left by
   earlier layers are first reconstructed (free->חינם etc. when Hebrew
   remains) so the full sentence can match, then translated whole.
   Single queue: no overlapping sweeps, observer disconnected while
   writing. UI only — never CV preview or user-typed fields. */
(function(){'use strict';
function en(){return window.QCCvLang==='en'||document.documentElement.lang==='en'}
var PAIRS=[["המבנה פשוט וקריא לאדם. ה-PDF הוא תמונה של העמוד, לכן להגשה במערכת סינון (ATS) מומלץ להוריד את גרסת ה-Word — בה הטקסט ניתן לקריאה ממוחשבת. זה לא מבטיח שתתקבלו — אף אחד לא יכול להבטיח את זה.", "The structure is simple and human-readable. The PDF is an image of the page, so for ATS submission download the Word version — its text is machine-readable. This does not guarantee you will be hired — nobody can promise that."], ["כן, במשך 30 יום מהתשלום, באותו מכשיר ובאותו דפדפן. החלפתם מכשיר או מחקתם נתוני דפדפן? כתבו לנו בוואטסאפ עם קוד ההזמנה והטלפון, ונשחזר את הגישה.", "Yes, for 30 days from payment, on the same device and browser. Switched device or cleared browser data? Message us on WhatsApp with your order code and phone, and we will restore access."], ["הדביקו מודעה אחת שאתם רוצים להגיש אליה, ונראה מה כבר כתוב אצלכם ומה כדאי לבדוק. האחוז הוא לפי הדרישות המרכזיות שזיהינו במודעה.", "Paste one ad you want to apply to, and we will show what is already written and what to check. The percentage is based on the core requirements we found in the ad."], ["אחרי אישור התשלום — בדרך כלל תוך דקות בשעות הפעילות — ההורדה נפתחת כאן. לא נפתח? כתבו לנו בוואטסאפ עם קוד ההזמנה.", "After payment approval — usually within minutes during working hours — the download opens here. Did not open? Message us on WhatsApp with your order code."], ["הדביקו את המודעה, לא קישור", "Paste the ad, not a link"], ["לא צריך להירשם, ולא צריך להילחם עם Word. מתחילים מדוגמה מוכנה ורואים את התוצאה לפני שמשלמים.", "No sign-up, no fighting with Word. Start from a ready example and see the result before you pay."], ["מלאו פרטים, או ייבאו קובץ Word ישן. אפשר להוסיף משפטים מוכנים ולבדוק התאמה למודעת הדרושים.", "Fill in your details, or import an old Word file. Add ready-made sentences and check fit against a job ad."], ["מבנה נקי וקריא. להגשה במערכת סינון (ATS) מומלץ להוריד Word — שם הטקסט ניתן לקריאה ממוחשבת", "Clean, readable structure. For ATS submission, download Word — there the text is machine-readable"], ["מנהלת מכירות עם 6 שנות ניסיון. הובלתי צוותים, טיפלתי בלקוחות גדולים והגדלתי את המכירות.", "Sales manager with 6 years of experience. Led teams, handled large clients and grew sales."], ["הדביקו מודעת דרושים ונראה מה כבר כתוב אצלכם ומה אולי חסר. תוסיפו רק מה שנכון לגביכם.", "Paste a job ad and we'll show what's already in your resume and what might be missing. Add only what's true for you."], ["עוד פרטים: זמינה למשרה מלאה מיידית מוכנה לנסיעות פגישות וגם עבודה מהבית לפי הצורך.", "More: available for a full-time role immediately, ready for travel, meetings and working from home as needed."], ["משפטים מוכנים להייטק, למכירות ולעוד תחומים. לוחצים על משפט והוא נכנס לקורות החיים.", "Ready-made sentences for tech, sales and more. Tap one and it goes into your resume."], ["Excel מתקדם Word CRM ניהול צוותים עברית שפת אם אנגלית טובה יודעת לעבוד תחת לחץ.", "Advanced Excel, Word, CRM, team management, native Hebrew, good English, works under pressure."], ["בתקציר מספיקות 2–3 שורות: כמה ניסיון יש לכם, במה אתם טובים, ותוצאה אחת במספר.", "In the summary, 2–3 lines are enough: how much experience you have, what you are good at, and one result in numbers."], ["תואר ראשון בכלכלה אוניברסיטת תל אביב 2012-2016 כולל סמינריון ועבודה בצוותים.", "B.A. Economics, Tel Aviv University 2012-2016, including a seminar and team work."], ["השקתי סקירת לקוחות רבעונית שהגדילה הזמנות חוזרות ונתנה להנהלה תמונה ברורה.", "Launched a quarterly client review that grew repeat orders and gave management a clear picture."], ["במקום עמוד Word צפוף שקשה לקרוא — עמוד נקי ומסודר, שהמגייס מבין במבט אחד.", "Instead of a cramped Word page — a clean page a recruiter gets at a glance."], ["מלא. רישיון נהיגה. המלצות אפשר לפנות למנהל הישיר בטלפון או במייל בכל שעה.", "Full service. Driving licence. References: contact my direct manager by phone or email anytime."], ["כתבו מה עשיתם, לא רק איפה עבדתם: הובלתי, הגדלתי, ניהלתי — והוסיפו מספר.", "Say what you did, not just where you worked: led, grew, managed — and add a number."], ["בחרו תחום ותבנית, הסתכלו עליה בגדול, ושנו צבע ופונט. הכול מתעדכן מיד.", "Choose a field and template, view it large, change color and font. Everything updates instantly."], ["בחרו תחום ותקבלו דוגמה מוכנה, עם משפטים שאפשר לערוך לפרטים שלכם.", "Choose a field and get a ready example, with sentences you can edit to fit you."], ["מה שכתבתם נשמר בדפדפן שלכם, כך שאפשר לסגור ולחזור לערוך אחר כך.", "What you type is saved in your browser, so you can close and come back to edit later."], ["משלמים ב-PayBox או ב-Bit · אישור ידני בדרך כלל תוך דקות, 9:00–21:00", "Pay with PayBox or Bit · manual approval usually within minutes, 9:00–21:00"], ["כתבו לנו. נשלח את הקובץ שוב, ואם זה לא מסתדר — תקבלו החזר.", "Message us. We will resend the file, and if it cannot be fixed — you get a refund."], ["לדוגמה: מנהל פרויקטים עם ניסיון בהובלת צוותים והגדלת מחזור", "e.g. Project manager with experience leading teams and growing revenue"], ["לא, אין מנוי. משלמים 10 ש״ח פעם אחת, וזה פתוח ל-30 יום.", "No subscription. Pay 10 NIS once, open for 30 days."], ["עם סימן מים QuickCV, או נקי בלי סימן מים ב-10 ש״ח ל-30 יום.", "with a QuickCV label, or clean with no watermark for 10 NIS / 30 days."], ["בחרו תחום, תראו דוגמה מוכנה, ואז החליפו לפרטים שלכם.", "Choose a field, see a ready example, then swap in your details."], ["לחצו “בדקו התאמה” — נראה מה כבר כתוב ומה כדאי לבדוק.", "Tap “Check match” — we will show what is already written and what to check."], ["משלמים פעם אחת • בלי מנוי • ההורדה נפתחת אחרי אישור", "Pay once • No subscription • Download opens after approval"], ["זו רק דוגמה. מלאו את הפרטים שלכם והתצוגה תתחלף בהם.", "This is just an example. Fill in your details and the preview will switch to them."], ["עברית מימין לשמאל, אנגלית משמאל לימין — כמו שצריך", "Hebrew right-to-left, English left-to-right — as it should be"], ["בחרו תחום ולחצו על משפט כדי להוסיף אותו לניסיון.", "Choose a field and tap a sentence to add it to your experience."], ["כן. התצוגה חינם. ההורדה הנקייה ב-10 ש״ח ל-30 יום.", "Yes. The preview is free. The clean download is 10 NIS for 30 days."], ["תצוגה חינם • הורדה נקייה ב-10 ש״ח ל-30 יום • בלי מנוי", "Free preview • Clean download 10 NIS for 30 days • No subscription"], ["בלי מנוי חודשי ובלי הפתעות. כאן 10 ש״ח, פעם אחת.", "No monthly subscription and no surprises. Here it's 10 NIS, once."], ["ניהלתי את משפך המכירות ועקבתי אחרי הלידים ב-CRM", "Managed the sales funnel and tracked leads in CRM"], ["אישור ידני בדרך כלל תוך דקות בשעות 9:00–21:00 · מחוץ לשעות — בבוקר.", "Manual approval usually within minutes, 9:00–21:00 · outside those hours, in the morning."], ["בניתי תהליך מכירה ושמרתי על הלקוחות המרכזיים", "Built a sales process and kept key clients"], ["בניתי מערכת ב-React ו-Node ל-40 אלף משתמשים", "Built a React + Node system for 40K users"], ["[הטלפון שלך] · [האימייל שלך] · תל אביב", "[Your phone] · [Your email] · Tel Aviv"], ["תצוגה חינם, מכתב מלא ונקי ב-10 ש״ח", "free preview, full clean letter for 10 NIS"], ["נכין אותו מהפרטים שכתבתם. אפשר לערוך הכול.", "We draft it from your details. Everything is editable."], ["גרסה נקייה בלי סימן מים, עם Word ומכתב מקדים.", "Clean version with no watermark, with Word and a cover letter."], ["הובלתי צוות של 12 והגדלתי את היעדים ב-35%", "Led a team of 12 and grew targets by 35%"], ["משלמים ב-PayBox או Bit, פעם אחת ל-30 יום.", "Pay with PayBox or Bit, once for 30 days."], ["בלי הרשמה. רואים את התוצאה לפני שמשלמים.", "No sign-up. See the result before you pay."], ["פרויקט גמר: תוכנית שיווק עם מחקר ותקציב", "Final project: marketing plan with research and budget"], ["קיצרתי את זמן הטיפול בליד מ-48 ל-6 שעות", "Cut lead handling time from 48 to 6 hours"], ["הובלתי צוות של 12 והגדלתי יעדים ב-35%.", "Led a team of 12 and grew targets by 35%."], ["לא. מתחילים מיד, בלי שם משתמש וסיסמה.", "No. Start right away, no username or password."], ["הובלתי צוות של 12 והגדלתי יעדים ב-35%", "Led a team of 12 and grew targets by 35%"], ["עברית — שפת אם · אנגלית — שליטה גבוהה", "Hebrew — Native · English — Fluent"], ["בניתי תהליך עבודה מול לקוחות מרכזיים", "Built processes with key accounts"], ["דוגמאות למכירות, להייטק ולעוד תחומים", "Examples for sales, tech and more"], ["Excel · מצגות · עבודת צוות · אנגלית", "Excel · Presentations · Teamwork · English"], ["✓ עריכה והורדות ל-30 יום · בלי מנוי", "✓ Editing and downloads for 30 days · No subscription"], ["סגרתי עסקאות וטיפלתי בלקוחות גדולים", "Closed deals and handled large clients"], ["פתחתי יותר מ-40 לקוחות עסקיים חדשים", "Opened 40+ new business clients"], ["· אוניברסיטת תל אביב · 2012 – 2016", "· Tel Aviv University · 2012 – 2016"], ["112% מהיעד השנתי, שלוש שנים ברצף", "112% of annual target, three years running"], ["פתחו את מודעת הדרושים והעתיקו את", "Open the job ad and copy the"], ["הדביקו כאן (קישור לבד לא יעבוד).", "Paste them here (a link alone will not work)."], ["שיפרתי שימור לקוחות מ-81% ל-92%", "Improved client retention from 81% to 92%"], ["CRM · משא ומתן · Excel · תחזיות", "CRM · Negotiation · Excel · Forecasting"], ["מסמך צפוף, בלי מספרים ובלי סדר.", "A cramped document, no numbers, no order."], ["הובלתי צוות והגדלתי יעדים ב-35%", "Led a team and grew targets by 35%"], ["עבדתי במכירות וטיפלתי בלקוחות…", "I worked in sales and handled customers…"], ["או תצוגה חינם · הורדה נקייה ב-10 ש״ח", "Or free preview · clean download 10 NIS"], ["✓ PDF נקי בלי סימן מים + Word/PNG", "✓ Clean PDF, no watermark + Word/PNG"], ["אותו ניסיון. ככה זה נראה מסודר", "Same experience. This is how it looks tidy"], ["קורות חיים בעברית, בלי כאב ראש", "Resumes in Hebrew and English, no headache"], ["צריכים עזרה? כתבו לנו בוואטסאפ", "Need help? Message us on WhatsApp"], ["תצוגת קורות החיים בעמוד A4 מלא", "Full A4 resume preview"], ["הכשרתי 30 חיילים במחזור הדרכה", "Trained 30 soldiers in a training cycle"], ["עם סימן מים, ב-10 ש״ח בלי סימן מים", "with watermark, watermark-free for 10 NIS"], ["✓ בדיקת התאמה למודעת דרושים", "✓ Job-ad match check"], ["✓ ייבוא Word וגרסה לכל משרה", "✓ Word import & a version per job"], ["יעדים, CRM ותוצאות במספרים.", "Targets, CRM and results in numbers."], ["נועה כהן · בוגרת מנהל עסקים", "Noa Cohen · Business graduate"], ["תצוגה חינם · הורדה נקייה ב-10 ש״ח", "Free preview · clean download 10 NIS"], ["תשלום בכרטיס אשראי · 10 ש״ח", "Pay by credit card · 10 NIS"], ["הורידו את קורות החיים (PDF)", "Download your resume (PDF)"], ["טלפון: [הטלפון שלך] אימייל:", "Phone: [Your phone] Email:"], ["התחילו מדוגמה לפי התפקיד:", "Start from an example for your role:"], ["פרויקטים ותוצאות במספרים.", "Projects and results in numbers."], ["✓ בדיקת קורות חיים קיימים", "✓ Existing-CV check"], ["דרישות: ניסיון ב…, ידע ב…", "Requirements: experience with …, knowledge of …"], ["נועה כהן · מנהלת מכירות", "Noa Cohen · Sales Manager"], ["תשלום ב-PayBox · 10 ש״ח", "Pay with PayBox · 10 NIS"], ["רואים את העיצוב לפני שמשלמים", "See the design before you pay"], ["בחרו עיצוב לקורות החיים", "Choose a design for your resume"], ["תצוגה חינם, מכתב מלא ב-10 ש״ח,", "· free preview, full letter for 10 NIS,"], ["בדיקת קורות חיים קיימים", "Existing resume check"], ["משפטים מוכנים לפי תחום", "Ready-made sentences by field"], ["הכינו מכתב מהפרטים שלי", "Draft a letter from my details"], ["✓ עריכה והורדות 30 יום", "✓ Editing & downloads for 30 days"], ["✓ מכתב מקדים בלי סימן מים", "✓ Cover letter, watermark-free"], ["קיצרתי זמן טעינה ב-45%", "Cut load time by 45%"], ["הורידו את המכתב המקדים", "Download the cover letter"], ["מתחילים בתצוגה חינם.", "Start with a free preview."], ["כמה הקורות חיים מוכנים", "How ready is it?"], ["תיאור התפקיד + הדרישות", "description + requirements"], ["דוגמאות מוכנות להתחלה", "Ready-made examples to start from"], ["גם בלי ניסיון בעבודה.", "Even with no work experience."], ["נועה כהן · Full-Stack", "Noa Cohen · Full-Stack"], ["נועה כהן מנהלת מכירות", "Noa Cohen, Sales Manager"], ["קורות חיים ללא ניסיון", "Resume with no experience"], ["מפקד כיתה, חיל האוויר", "Squad commander, Air Force"], ["החזר אם הקובץ לא ירד", "Refund if the file does not download"], ["המשך למילוי פרטים ⬅️", "Continue"], ["✓ כל התבניות והצבעים", "✓ All templates and colours"], ["תצוגה של קורות החיים", "Resume preview"], ["ניווט סטודיו במובייל", "Studio mobile navigation"], ["התאמה למודעת דרושים", "Match to a job ad"], ["מה אם הקובץ לא ירד?", "What if the file did not download?"], ["מה קורה אחרי תשלום?", "What happens after payment?"], ["מה מקבלים ב-10 ש״ח?", "What do you get for 10 NIS?"], ["מנהלת מכירות ארצית", "National Sales Manager"], ["מה מקבלים ב-10 ש״ח", "What you get for 10 NIS"], ["סגירת תצוגה מקדימה", "Close preview"], ["פתוח לעריכה והורדה", "Open for editing and downloads"], ["שירות צבאי / לאומי", "Military / National Service"], ["אוניברסיטת תל אביב", "Tel Aviv University"], ["מורידים אחרי אישור", "Download after approval"], ["מתאים למשרה הזאת?", "Is this job a fit?"], ["שואלים אותנו הרבה", "Frequently asked"], ["קורות חיים לדוגמה", "Sample resume"], ["ראו דוגמה חינם", "See a free sample"], ["מפתח/ת Full-Stack", "Full-Stack Developer"], ["בוגר/ת וסטודנט/ית", "Graduate / student"], ["נציגת מכירות פנים", "Inside Sales Rep"], ["כל הזכויות שמורות", "All rights reserved"], ["חזרה לקורות החיים", "Back to resume"], ["שלחו PDF בוואטסאפ", "Send PDF on WhatsApp"], ["תבניות קורות חיים", "Resume templates"], ["בחירת מסמך לתצוגה", "Choose document to preview"], ["השוואת לפני ואחרי", "Before and after comparison"], ["שלבי התחילו בחינם", "Start free steps"], ["הדביקו כאן, למשל:", "Paste here, for example:"], ["ממלאים או מייבאים", "Fill in or import"], ["אפשר לערוך אחרי?", "Can I edit afterwards?"], ["✓ PDF נקי + Word", "✓ Clean PDF + Word"], ["ערכו את הדוגמה ←", "Edit the example →"], ["נקי בלי סימן מים · ", "Clean, no watermark · "], ["✓ מכתב מקדים נקי", "✓ Clean cover letter"], ["הורידו תמונה PNG", "Download PNG image"], ["שיתוף ב-WhatsApp", "Share on WhatsApp"], ["העתיקו את התיאור", "Copy the description"], ["נקי בלי סימן מים ·", "Clean, no watermark ·"], ["שלח לעצמי במייל", "Email it to myself"], ["תבניות ועיצובים", "Templates and designs"], ["שפת קורות החיים", "Resume language"], ["תבניות לפי תחום", "Templates by field"], ["תיאור התפקיד: …", "Job description: …"], ["עיצוב וצבעים 🎨", "Design & colors 🎨"], ["צרו קורות חיים", "Create a CV"], ["עברית · שפת אם", "Hebrew · Native"], ["אנגלית · שוטפת", "English · Fluent"], ["ניסיון תעסוקתי", "Work experience"], ["אחרי (QuickCV)", "After (QuickCV)"], ["לקוחות מרכזיים", "Key clients"], ["מבנה נקי וקריא", "Clean, readable structure"], ["PDF מוכן לשלוח", "PDF ready to send"], ["הצעד הבא: כתבו", "Next step: write"], ["כישורים נפוצים", "Common skills"], ["בחירת צבע משלי", "Choose my color"], ["מנהל/ת מכירות", "Sales Manager"], ["תצוגה חינם", "Free preview"], ["משפטים מוכנים", "Ready-made sentences"], ["נשמר אוטומטית", "Saved automatically"], ["שתפו עם חברים", "Share with friends"], ["עזרה בוואטסאפ", "WhatsApp help"], ["נקי בלי סימן מים", "Clean, no watermark"], ["תקציר הקריירה", "Career Summary"], ["מנהל פרויקטים", "Project manager"], ["עברית ואנגלית", "Hebrew and English"], ["כמה כבר מוכן", "How much is ready"], ["ציון קריאות:", "Readability score:"], ["מודעת דרושים", "Job ad"], ["מתאים ל-ATS?", "Is it ATS-friendly?"], ["✓ כל התבניות", "✓ All templates"], ["איך מורידים?", "How would you like to download?"], ["שירות לקוחות", "Customer service"], ["החליפו תבנית", "Change template"], ["ניהול צוותים", "Team management"], ["שורליין בע״מ", "Shoreline Ltd."], ["העתיקו קישור", "Copy link"], ["סגור דוגמאות", "Close examples"], ["תצוגה מקדימה", "Preview"], ["קישור לשיתוף", "Share link"], ["ישראל ישראלי", "Israel Israeli"], ["הורידו דוגמה", "Download a sample"], ["התחילו בחינם", "Start free"], ["בוחרים דוגמה", "Pick a sample"], ["צריך הרשמה?", "Do I need to register?"], ["לפני / אחרי", "Before / after"], ["הורידו Word", "Download Word"], ["הוספה מהירה", "Quick add"], ["ככה זה נראה", "Preview"], ["חזרה לעריכה", "Back to editing"], ["המשך לפרטים", "To details"], ["המשך להורדה", "To download"], ["חזרה לפרטים", "Back to details"], ["Excel מתקדם", "Advanced Excel"], ["2019 – היום", "2019 – Present"], ["לפני (Word)", "Before (Word)"], ["שולם, תודה!", "Paid, thank you!"], ["בחירת הורדה", "Download options"], ["הקטנת תצוגה", "Zoom out"], ["הגדלת תצוגה", "Zoom in"], ["הסתרת ההצעה", "Dismiss offer"], ["בחירת תבנית", "Choose a template"], ["איך זה עובד", "How it works"], ["ללא ניסיון", "No experience"], ["בדקו התאמה", "Check match"], ["מכתב מקדים", "Cover letter"], ["אפשר חינם?", "Can I use it free?"], ["כל התחומים", "All fields"], ["B.A. כלכלה", "B.A. Economics"], ["לפני ואחרי", "Before and after"], ["שירות צבאי", "Military service"], ["בחרו תבנית", "Choose a template"], ["העתיקו קוד", "Copy code"], ["קוד הזמנה:", "Order code:"], ["סגור תשלום", "Close payment"], ["הורידו PDF", "Download PDF"], ["גישה פעילה", "Access active"], ["בחרו תחום…", "Choose a field…"], ["בחרו תחום", "Choose a field"], ["גוף המכתב", "Letter body"], ["יצירת קשר", "Contact"], ["אלפא בע״מ", "Alpha Ltd."], ["הישג נבחר", "Selected achievement"], ["לפי תפקיד", "By role"], ["בלי סימן מים", "no watermark"], ["הצעד הבא:", "Next step:"], ["איפוס זום", "Reset zoom"], ["צבע הדגשה", "Accent color"], ["מחק השכלה", "Delete education"], ["בחרו קובץ", "Choose a file"], ["בחרו שפה…", "Choose a language…"], ["זה מנוי?", "Is it a subscription?"], ["בלי מנוי", "No subscription"], ["ל-30 יום", "for 30 days"], ["סטודנטים", "Students"], ["צור קו״ח", "Create resume"], ["משא ומתן", "Negotiation"], ["נועה כהן", "Noa Cohen"], ["כישורים:", "Skills:"], ["נשמר לבד", "Saved automatically"], ["הסתרת QR", "Hide QR"], ["שפת האתר", "Site language"], ["מחק משרה", "Delete job"], ["כחול כהה", "Dark blue"], ["אפור כהה", "Dark grey"], ["אדום כהה", "Dark red"], ["צבע משלי", "Custom color"], ["חברת דמו", "Demo company"], ["צור קשר", "Contact"], ["שירות 1", "Service 1"], ["השכלה 1", "Education 1"], ["דוגמאות", "Examples"], ["תל אביב", "Tel Aviv"], ["כישורים", "Skills"], ["מה כלול", "What is included"], ["הצגת QR", "Show QR"], ["או חינם", "Or free"], ["לדוגמה:", "e.g."], ["מכירות", "Sales"], ["פרטיות", "Privacy"], ["30 יום", "30 days"], ["משרה 1", "Job 1"], ["תחזיות", "Forecasting"], ["תחומים", "Fields"], ["תבניות", "Templates"], ["טורקיז", "Turquoise"], ["המלצות", "References"], ["הייטק", "Tech"], ["שירות", "Customer service"], ["תקנון", "Terms"], ["תקציר", "Summary"], ["השכלה", "Education"], ["הושלם", "complete"], ["הגדלה", "Zoom in"], ["הקטנה", "Zoom out"], ["סגירה", "Close"], ["נוכחי", "Present"], ["חברה", "Company"], ["נמען", "Recipient"], ["משרה", "Role"], ["החזר", "Refunds"], ["לפני", "Before"], ["אחרי", "After"], ["שפות", "Languages"], ["מידע", "Info"], ["המשך", "Continue"], ["חזרה", "Back"], ["ירוק", "Green"], ["אפור", "Grey"], ["היום", "Present"], ["מול", "vs"]];
PAIRS.push(['בחרו תחום','Pick a field'],['בחרו תחום, תראו דוגמה מוכנה, ואז החליפו לפרטים שלכם.','Pick a field, see a ready example, then replace it with your details.']);
var TO_EN=PAIRS.slice().sort(function(a,b){return b[0].length-a[0].length});
var TO_HE=PAIRS.slice().sort(function(a,b){return b[1].length-a[1].length});
var HE_RE=/[\u0590-\u05ff]/;
function partials(t){
 if(en()){
  return t.replace(/תחום/g,'Field').replace(/קורות חיים/g,'resume')
          .replace(/חינם/g,'free').replace(/נקי/g,'clean')
          .replace(/נקי\s+clean|clean\s+נקי/gi,'clean');
 }
 return t.replace(/\bField\b/g,'תחום').replace(/\b[Rr]esume\b/g,'קורות חיים')
         .replace(/\b[Ff]ree\b/g,'חינם').replace(/\b[Cc]lean\b/g,'נקי');
}
function reconstruct(t){
 /* undo partial/phrase damage from earlier layers so full sentences match:
    e.g. "Choose a field, תראו…" -> "בחרו תחום, תראו…" -> full EN */
 if(en()&&HE_RE.test(t)){
  for(var i=0;i<TO_HE.length;i++){
   if(t.indexOf(TO_HE[i][1])>-1)t=t.split(TO_HE[i][1]).join(TO_HE[i][0]);
  }
  t=t.replace(/\bField\b/g,'תחום').replace(/\b[Rr]esume\b/g,'קורות חיים')
     .replace(/\b[Ff]ree\b/g,'חינם').replace(/\b[Cc]lean\b/g,'נקי');
  return t;
 }
 if(!en()&&/[A-Za-z]/.test(t)&&HE_RE.test(t)){
  for(var j=0;j<TO_EN.length;j++){
   if(t.indexOf(TO_EN[j][0])>-1)t=t.split(TO_EN[j][0]).join(TO_EN[j][1]);
  }
  t=t.replace(/תחום/g,'Field').replace(/קורות חיים/g,'resume')
     .replace(/חינם/g,'free').replace(/נקי/g,'clean');
  return t;
 }
 return t;
}
function fix(s){
 if(!s||!s.trim())return s;
 var t=reconstruct(s);
 if(en()){
  if(!HE_RE.test(t))return t;
  for(var i=0;i<TO_EN.length;i++){
   if(t.indexOf(TO_EN[i][0])>-1)t=t.split(TO_EN[i][0]).join(TO_EN[i][1]);
   if(!HE_RE.test(t))break;
  }
 }else{
  for(var j=0;j<TO_HE.length;j++){
   if(t.indexOf(TO_HE[j][1])>-1)t=t.split(TO_HE[j][1]).join(TO_HE[j][0]);
  }
 }
 return partials(t);
}
function skip(el){
 if(!el||!el.closest)return true;
 return !!el.closest('#cv-preview,#cv-preview-stack,#cv-target,#cl-target,.cv-sheet,[id^="out-"],input,textarea,select,[contenteditable="true"],script,style');
}
var running=false,pending=false,observer=null;
function sweep(){
 if(!document.body)return;
 if(running){pending=true;return}
 running=true;
 if(observer)observer.disconnect();
 try{
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(function(n){
   if(skip(n.parentElement))return;
   var v=fix(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;
  });
  document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function(el){
   if(skip(el)&&el.tagName!=='SELECT')return;
   ['aria-label','title','placeholder'].forEach(function(a){
    var v=el.getAttribute(a);if(!v)return;
    var f=fix(v);if(f!==v)el.setAttribute(a,f);
   });
  });
  var lbl=document.getElementById('phrase-field-trigger-label');
  if(lbl&&/בחרו|Choose|Pick/.test(lbl.textContent))
   lbl.textContent=en()?'Choose a field':'בחרו תחום';
 }catch(e){}
 running=false;
 if(observer)observer.observe(document.documentElement,
  {childList:true,subtree:true,attributes:true,attributeFilter:['lang','dir']});
 if(pending){pending=false;sweep()}
}
var queued=false;
function queue(){
 if(queued)return;queued=true;
 requestAnimationFrame(function(){queued=false;sweep()});
}
observer=new MutationObserver(queue);
observer.observe(document.documentElement,
 {childList:true,subtree:true,attributes:true,attributeFilter:['lang','dir']});
/* every load + every switch, same single queue */
sweep();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',queue);
window.addEventListener('load',queue);
[0,60,200,600,1500,3000].forEach(function(d){setTimeout(queue,d)});
document.addEventListener('pointerdown',function(e){
 if(e.target&&e.target.closest&&e.target.closest('.lang-chip[data-lang]'))
  [0,60,200,600].forEach(function(d){setTimeout(queue,d)});
},true);
var lastLang=en()?'en':'he';
setInterval(function(){
 var cur=en()?'en':'he';
 if(cur!==lastLang){lastLang=cur;queue()}
},150);
window.QCV68={run:sweep,fix:fix};
})();

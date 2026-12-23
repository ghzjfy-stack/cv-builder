/**
 * Site-wide chrome i18n (home, pay modal, SEO shell, misc UI).
 * Merges into window.CV_I18N and applies by element id / data-i18n-ui.
 */
(function (global) {
    var EXTRA = {
        he: {
            pageTitle: 'בונה קורות חיים בעברית — PDF חינם ב-3 דקות | QuickCV',
            pageDescription: 'בונים קורות חיים בעברית או באנגלית ב-3 דקות, בלי הרשמה. PDF חינם עם תווית QuickCV, או גרסה נקייה ב-10 ש״ח ל-30 יום — בלי מנוי.',
            skipLink: 'דלג לתוכן',
            homeTitle: 'קורות חיים בעברית שמוכנים ב-3 דקות',
            homeSubhead: 'בלי הרשמה. רואים את התוצאה לפני שמשלמים.',
            homeLead: 'ממלאים כמה פרטים, רואים איך זה נראה, ומורידים PDF חינם עם תווית QuickCV. רוצים נקי בלי תווית? 10 ש״ח פעם אחת, ועריכה והורדות פתוחות ל-30 יום. בלי הרשמה, בלי מנוי.',
            homeCta: 'התחילו בחינם',
            homeSeoNav: 'תבניות לפי תחום',
            seoCatHitech: 'הייטק',
            seoCatSales: 'מכירות',
            seoCatStudents: 'סטודנטים',
            seoCatCs: 'שירות לקוחות',
            homePaperBadge: 'רואים הכול לפני שמשלמים',
            band1Title: 'עברית ואנגלית',
            band1Body: 'עברית מימין לשמאל, אנגלית משמאל לימין — כמו שצריך',
            band2Title: 'תבניות נקיות',
            band2Body: 'מבנה נקי וקריא. להגשה במערכת סינון (ATS) מומלץ להוריד Word — שם הטקסט ניתן לקריאה ממוחשבת',
            band3Title: 'מורידים אחרי אישור',
            band3Body: 'משלמים ב-Bit או ב-PayBox, מאשרים את התשלום, וההורדה נפתחת לבד',
            howKicker: 'איך זה עובד',
            homeHow: 'שלושה צעדים וזה מוכן',
            homeHowLead: 'לא צריך להירשם, ולא צריך להילחם עם Word. מתחילים מדוגמה מוכנה ורואים את התוצאה לפני שמשלמים.',
            step1Title: 'בוחרים דוגמה',
            step1Body: 'בחרו תחום ותבנית, הסתכלו עליה בגדול, ושנו צבע ופונט. הכול מתעדכן מיד.',
            step2Title: 'ממלאים או מייבאים',
            step2Body: 'מלאו פרטים, או ייבאו קובץ Word ישן. אפשר להוסיף משפטים מוכנים ולבדוק התאמה למודעת הדרושים.',
            step3Title: 'רואים ומורידים',
            baVs: 'מול',
            baAria: 'השוואת לפני ואחרי',
            homeCraft: 'תבניות נקיות, בלי להסתבך',
            toolPhrasesTitle: 'משפטים מוכנים',
            toolPhrasesBody: 'משפטים מוכנים להייטק, למכירות ולעוד תחומים. לוחצים על משפט והוא נכנס לקורות החיים.',
            toolSaveTitle: 'נשמר לבד',
            toolSaveBody: 'מה שכתבתם נשמר בדפדפן שלכם, כך שאפשר לסגור ולחזור לערוך אחר כך.',
            toolPdfTitle: 'PDF מוכן לשלוח',
            toolPdfBody: 'קובץ PDF מסודר, מוכן לשלוח למעסיק.',
            rolesKicker: 'לפי תפקיד',
            homeRoles: 'דוגמאות למכירות, להייטק ולעוד תחומים',
            homeRolesLead: 'בחרו תחום ותקבלו דוגמה מוכנה, עם משפטים שאפשר לערוך לפרטים שלכם.',
            roleSalesTitle: 'מכירות',
            roleSalesBody: 'יעדים, משא ומתן ולקוחות חדשים — במספרים, לא בסיסמאות.',
            roleTechTitle: 'הייטק',
            roleTechBody: 'מה בניתם, באילו טכנולוגיות, ומה יצא מזה.',
            roleStudentsTitle: 'סטודנטים',
            roleStudentsBody: 'לימודים, פרויקט גמר ומה שעשיתם בצבא או בהתנדבות — גם בלי ניסיון בעבודה.',
            roleCsTitle: 'שירות לקוחות',
            roleCsBody: 'איך טיפלתם בלקוחות ופתרתם בעיות, עם דוגמאות אמיתיות.',
            allFields: 'כל התחומים',
            offerKicker: 'מחיר אחד, בלי מנוי',
            homeOffer: 'מה מקבלים ב-10 ש״ח',
            homeOfferLead: 'משלמים ב-Bit או PayBox, פעם אחת ל-30 יום.',
            homeOfferLeadCard: 'משלמים ב-Bit, PayBox או בכרטיס אשראי, פעם אחת ל-30 יום.',
            homeOfferCoffee: 'גרסה נקייה בלי תווית, עם Word ומכתב מקדים.',
            homeOfferFoot: 'אחרי אישור ההורדה נפתחת לבד, בדרך כלל תוך דקות.',
            homeOfferCta: 'התחילו בחינם',
            homeOfferNote: 'מתחילים חינם עם תווית.',
            homeFooterTag: 'קורות חיים בעברית, בלי כאב ראש',
            seoShellKicker: 'תבניות לפי תחום',
            seoShellTitle: 'קורות חיים לפי תחום',
            seoShellCta: 'התחילו עם דוגמה',
            seoShellStudio: 'להתחיל מדף ריק',
            seoShellExamplesKicker: 'דוגמאות מוכנות',
            seoShellExamplesHeading: 'בחרו תבנית והתחילו לערוך',
            langSwitchAria: 'שפת האתר',
            studioStepsAria: 'שלבי התחילו בחינם',
            payTitle: 'גרסה נקייה · 10 ש״ח ל-30 יום',
            paySubDesktop: '1 · שלמו ב-PayBox או ב-Bit|2 · לחצו ״שילמתי״',
            paySubMobile: '1 · שלמו ב-PayBox או ב-Bit|2 · לחצו ״שילמתי״',
            payPhoneLabel: 'מספר טלפון לזיהוי ההעברה — המספר שממנו תשלמו',
            paySummaryHtml: '✓ PDF נקי בלי תווית + Word/PNG<br>✓ מכתב מקדים נקי<br>✓ עריכה והורדות ל-30 יום · בלי מנוי',
            payCardBtn: 'תשלום בכרטיס אשראי · 10 ש״ח',
            payPayboxBtn: 'תשלום ב-PayBox · 10 ש״ח',
            payPayboxDirectBtn: 'שלמו 10 ש״ח ב-PayBox',
            payPayboxHint: 'לא נפתח? אפשר לשלם ב-PayBox לאותו מספר:',
            payPayboxNote: 'שלמו 10 ש״ח וכתבו בהערה את קוד ההזמנה',
            payPayboxNote2: 'ואת מספר הטלפון שממנו שילמתם, כדי שנזהה את התשלום.',
            payPayboxPaidBtn: 'שילמתי — בדקו את התשלום',
            payOrderCodeLabel: 'קוד הזמנה:',
            payRetryBtn: 'בדקו שוב',
            payHelpWa: 'לא נפתח? כתבו לנו בוואטסאפ עם קוד ההזמנה',
            payCopyCode: 'העתיקו קוד',
            payShowQr: 'הצגת QR',
            payHideQr: 'הסתרת QR',
            payQrCaption: 'סרקו בביט · 10 ש״ח',
            payQrAlt: 'קוד QR לתשלום 10 ש״ח ב-Bit',
            payClose: 'סגור תשלום',
            payStart: 'אחרי התשלום לחצו ״שילמתי״ — ההורדה תיפתח אחרי אישור.',
            payWait: 'בודקים את התשלום, רגע…',
            paySuccess: 'שולם, תודה!',
            payAccessNotice: 'הכול פתוח עכשיו: אפשר לערוך ולהוריד במשך 30 יום באותו מכשיר ובאותו דפדפן. שמרו את קוד ההזמנה לשחזור גישה.',
            payTimerLabel: 'נשאר לכם',
            payTimerSub: 'לערוך ולהוריד בלי הגבלה',
            payTimerExpired: 'נגמרו 30 הימים',
            payTimerExpiredSub: 'כדי להוריד שוב, משלמים עוד 10 ש״ח',
            studioTimerLabel: 'פתוח לעריכה והורדה',
            paySuccessHint: 'במחשב ההורדה מתחילה לבד. בנייד, אם הקובץ לא נשמר, לחצו על הכפתור הירוק.',
            payCoverNote: 'גם המכתב המקדים מוכן — אפשר להוריד אותו למטה.',
            payDownloadCv: 'הורידו את קורות החיים (PDF)',
            paySendWa: 'שלחו PDF בוואטסאפ',
            payWaPhone: 'נייד לשליחה',
            payCoverDl: 'הורידו את המכתב המקדים',
            payShareTitle: 'שתפו עם חברים',
            payShareLead: 'שלחו לחבר קישור אישי בוואטסאפ, או העתיקו אותו.',
            payCopyLink: 'העתיקו קישור',
            payShareWa: 'שיתוף ב-WhatsApp',
            payBackCv: 'חזרה לקורות החיים',
            payLaunchBadge: 'מחיר אחד, בלי מנוי — 10 ש״ח בלבד',
            payCopied: 'הועתק',
            payCopyNumber: 'העתיקו מספר',
            payNumberCopied: 'המספר הועתק. שלמו 10 ש״ח ב-PayBox למספר הזה, וכתבו בהערה את קוד ההזמנה.',
            payPayboxOpened: 'נפתח PayBox. שלמו 10 ש״ח וכתבו את קוד ההזמנה, ואז חזרו לכאן ולחצו ״שילמתי״.',
            payFallbackToast: 'המספר הועתק. עברו לאפליקציית התשלום והדביקו אותו.',
            shotTitle: 'רגע, זו רק תצוגה',
            shotLead: 'ב-10 ש״ח מורידים את הקובץ הנקי, בלי תווית.',
            pdfSpinTitle: 'מכינים PDF…',
            pdfSpinLead: 'עוד רגע הקובץ יורד, בדיוק כמו בתצוגה.',
            bitCta: 'שלמו 10 ש״ח ב-Bit',
            waitStatus: 'בודקים את התשלום, רגע…',
            orderRejected: 'עדיין לא מצאנו את התשלום. אם שילמתם עכשיו, חכו רגע ולחצו ״בדקו שוב״, או כתבו לנו בוואטסאפ עם קוד ההזמנה.',
            orderRejectedFb: 'בדקו ש-10 ש״ח נשלחו למספר הנכון. באתר עצמו לא חויבתם.',
            payRetry: 'בדקו שוב',
            accessExpired: 'נגמרו 30 הימים.',
            accessExpiredFb: 'נגמרו 30 הימים. כדי להוריד שוב, משלמים עוד 10 ש״ח.',
            orderOpenFail: 'משהו נתקע בפתיחת ההזמנה. נסו שוב.',
            autoDownloadTry: 'מורידים לכם את הקובץ… אם זה לא מתחיל, לחצו על הכפתור הירוק.',
            autoDownloadTryMobile: 'מכינים PDF… אם לא נפתח חלון שמירה או שיתוף, לחצו על הכפתור הירוק.',
            downloadReadyMobile: 'בחרו «שמירה בקבצים» בחלון שנפתח.',
            pdfReadyHint: 'ה-PDF מוכן. שמרו אותו או שלחו בוואטסאפ.',
            pdfReadyTitle: 'ה-PDF מוכן',
            pdfReadyLead: 'באייפון צריך עוד לחיצה אחת כדי לשמור את הקובץ או לשלוח בוואטסאפ.',
            pdfReadySave: 'שמרו את ה-PDF',
            pdfReadyWa: 'שלחו בוואטסאפ',
            pdfReadyClose: 'סגור',
            preparingPdfMobile: 'מכינים את ה-PDF, בדיוק כמו בתצוגה…',
            clickGreenDownload: 'לחצו על הכפתור הירוק להורדת ה-PDF.',
            sharePickWa: 'בחרו WhatsApp בשיתוף כדי לשלוח את הקובץ.',
            waPdfSent: 'ה-PDF נשלח לוואטסאפ.',
            waPreparing: 'מכין לשליחה בוואטסאפ...',
            waSendingApi: 'שולח את קובץ ה-PDF למספר שהזנת…',
            waNeedPhone: 'כתבו מספר נייד תקין כדי שנשלח את ה-PDF (למשל 054-0000000).',
            waPdfSentToPhone: 'ה-PDF נשלח לוואטסאפ במספר שהזנת. בדקו את ההודעות.',
            waApiUnavailable: 'אי אפשר לשלוח אוטומטית כרגע, אז מורידים את ה-PDF למכשיר. משם אפשר לשלוח בוואטסאפ.',
            waSendFailDownload: 'לא הצלחנו לשלוח לוואטסאפ. מורידים את ה-PDF למכשיר.',
            waDownloadedAttach: 'הקובץ ירד. שלחו אותו בוואטסאפ כקובץ מצורף.',
            waShared: 'בחרו WhatsApp ואז איש קשר כדי לשלוח את קובץ ה-PDF.',
            waLinkOpened: 'נפתח WhatsApp עם הקישור לקורות החיים.',
            waLinkShareOpened: 'נפתח WhatsApp — בחרו צ\'אט כדי לשלוח את הקישור.',
            waSendFail: 'לא הצלחנו לשלוח. נסו הורדה רגילה.',
            waShareText: 'הנה הקישור לקורות החיים שלך מ-QuickCV:',
            pdfShareTitle: 'קורות החיים מ-QuickCV',
            downloadStarted: 'ההורדה התחילה.',
            downloadFailed: 'ההורדה לא הצליחה. נסו שוב.',
            preparingPdf: 'מכין קובץ PDF...',
            preparingFile: 'מכין קובץ...',
            coverDownloaded: 'המכתב המקדים ירד.',
            needPayBeforeDl: 'כדי להוריד את הגרסה הנקייה צריך קודם לשלם.',
            clipGuard: 'QuickCV — זו תצוגה בלבד. הקובץ הנקי יורד אחרי התשלום.'
        },
        en: {
            pageTitle: 'Resume Builder in Hebrew & English — Free PDF | QuickCV',
            pageDescription: 'Build a resume in Hebrew or English in 3 minutes, no sign-up. Free PDF with a QuickCV label, or a clean version for 10 NIS for 30 days — no subscription.',
            skipLink: 'Skip to content',
            homeTitle: 'A resume ready in 3 minutes',
            homeSubhead: 'No sign-up. See the result before you pay.',
            homeLead: 'Fill in a few details, see how it looks, and download a free PDF with a QuickCV label. Want it clean, with no label? 10 NIS once, and editing and downloads stay open for 30 days. No sign-up, no subscription.',
            homeCta: 'Start free',
            homeSeoNav: 'Templates by field',
            seoCatHitech: 'Hi-Tech',
            seoCatSales: 'Sales',
            seoCatStudents: 'Students',
            seoCatCs: 'Customer service',
            homePaperBadge: 'See everything before you pay',
            band1Title: 'Hebrew & English',
            band1Body: 'Hebrew reads right to left, English left to right — just as it should',
            band2Title: 'Clean templates',
            band2Body: 'Clean, readable layouts. For screening systems (ATS), download the Word version — its text is machine-readable',
            band3Title: 'Download after approval',
            band3Body: 'Pay with Bit or PayBox; once payment is approved, the download opens on its own',
            howKicker: 'How it works',
            homeHow: 'Three steps and you\'re done',
            homeHowLead: 'No sign-up, and no wrestling with Word. Start from a ready example and see the result before you pay.',
            step1Title: 'Pick an example',
            step1Body: 'Pick a field and a template, look at it large, and change the color and font. Everything updates right away.',
            step2Title: 'Fill in or import',
            step2Body: 'Fill in your details, or import an old Word file. Add ready-made sentences and check how well you match a job ad.',
            step3Title: 'Preview & download',
            baVs: 'vs',
            baAria: 'Before and after comparison',
            homeCraft: 'Clean templates, no fuss',
            toolPhrasesTitle: 'Ready-made sentences',
            toolPhrasesBody: 'Ready-made sentences for tech, sales and more. Tap one and it goes into your resume.',
            toolSaveTitle: 'Saves on its own',
            toolSaveBody: 'What you write stays in your browser, so you can close the tab and come back later.',
            toolPdfTitle: 'A PDF ready to send',
            toolPdfBody: 'A tidy PDF, ready to send to an employer.',
            rolesKicker: 'By role',
            homeRoles: 'Examples for sales, tech and more',
            homeRolesLead: 'Pick a field and start from a ready example, with sentences you can edit to fit you.',
            roleSalesTitle: 'Sales',
            roleSalesBody: 'Targets, negotiation and new clients — in numbers, not slogans.',
            roleTechTitle: 'Hi-Tech',
            roleTechBody: 'What you built, with which technologies, and what came of it.',
            roleStudentsTitle: 'Students',
            roleStudentsBody: 'Studies, a final project, and what you did in the army or volunteering — even with no work experience yet.',
            roleCsTitle: 'Customer service',
            roleCsBody: 'How you looked after customers and solved problems, with real examples.',
            allFields: 'All fields',
            offerKicker: 'One price, no subscription',
            homeOffer: 'What you get for 10 NIS',
            homeOfferLead: 'Pay with Bit or PayBox, once for 30 days.',
            homeOfferLeadCard: 'Pay with Bit, PayBox or a credit card, once for 30 days.',
            homeOfferCoffee: 'Clean version with no label, plus Word and a cover letter.',
            homeOfferFoot: 'After approval the download opens on its own, usually within minutes.',
            homeOfferCta: 'Start free',
            homeOfferNote: 'Start free with the label.',
            homeFooterTag: 'Resumes in Hebrew and English, no headache',
            seoShellKicker: 'Templates by field',
            seoShellTitle: 'Resumes by field',
            seoShellCta: 'Start with a sample',
            seoShellStudio: 'Start from a blank page',
            seoShellExamplesKicker: 'Ready examples',
            seoShellExamplesHeading: 'Pick a template and start editing',
            langSwitchAria: 'Site language',
            studioStepsAria: 'Resume creation steps',
            payTitle: 'Clean version · 10 NIS for 30 days',
            paySubDesktop: '1 · Pay with PayBox or Bit|2 · Tap “I paid”',
            paySubMobile: '1 · Pay with PayBox or Bit|2 · Tap “I paid”',
            payPhoneLabel: 'Phone number to identify the transfer — the number you pay from',
            paySummaryHtml: '✓ Clean PDF, no label + Word/PNG<br>✓ Clean cover letter<br>✓ Edit & download for 30 days · no subscription',
            payCardBtn: 'Pay by credit card · 10 NIS',
            payPayboxBtn: 'Pay with PayBox · 10 NIS',
            payPayboxDirectBtn: 'Pay 10 NIS with PayBox',
            payPayboxHint: 'Did not open? You can pay with PayBox to the same number:',
            payPayboxNote: 'Pay 10 NIS and write your order code in the note',
            payPayboxNote2: 'and the phone number you paid from, so we can identify the payment.',
            payPayboxPaidBtn: 'I paid — check my payment',
            payOrderCodeLabel: 'Order code:',
            payRetryBtn: 'Check again',
            payHelpWa: 'Didn\'t open? Message us on WhatsApp with your order code',
            payCopyCode: 'Copy code',
            payShowQr: 'Show QR',
            payHideQr: 'Hide QR',
            payQrCaption: 'Scan with Bit · 10 NIS',
            payQrAlt: 'QR code for 10 NIS Bit payment',
            payClose: 'Close payment',
            payStart: 'After paying, tap “I paid” — your download opens once it is confirmed.',
            payWait: 'Checking your payment, one moment…',
            paySuccess: 'Paid — thank you!',
            payAccessNotice: 'Everything is open now: edit and download for 30 days on this device and browser. Keep your order code to restore access.',
            payTimerLabel: 'You have left',
            payTimerSub: 'to edit and download as much as you like',
            payTimerExpired: 'Access expired',
            payTimerExpiredSub: 'To download again, it\'s another 10 NIS',
            studioTimerLabel: 'Open for editing and downloads',
            paySuccessHint: 'On a computer the download starts on its own. On mobile, if the file didn\'t save, tap the green button.',
            payCoverNote: 'Your cover letter is ready too — download it below.',
            payDownloadCv: 'Download your resume (PDF)',
            paySendWa: 'Send the PDF on WhatsApp',
            payWaPhone: 'Mobile for delivery',
            payCoverDl: 'Download the cover letter',
            payShareTitle: 'Share with friends',
            payShareLead: 'Send a friend your personal link on WhatsApp, or copy it.',
            payCopyLink: 'Copy link',
            payShareWa: 'Share on WhatsApp',
            payBackCv: 'Back to resume',
            payLaunchBadge: 'One price, no subscription — only 10 NIS',
            payCopied: 'Copied',
            payCopyNumber: 'Copy the number',
            payNumberCopied: 'Number copied. Pay 10 NIS with PayBox to this number, and write your order code in the note.',
            payPayboxOpened: 'PayBox opened. Pay 10 NIS, write the order code, then come back here and tap “I paid”.',
            payFallbackToast: 'Number copied. Switch to your payment app and paste it.',
            shotTitle: 'Hold on — this is just a preview',
            shotLead: 'For 10 NIS you download the clean file, with no label.',
            pdfSpinTitle: 'Preparing PDF...',
            pdfSpinLead: 'Your file will download in a moment, exactly as it looks here.',
            bitCta: 'Pay 10 NIS with Bit',
            waitStatus: 'Checking your payment, one moment…',
            orderRejected: 'We haven\'t found the payment yet. If you just paid, wait a moment and tap “Check again”, or message us on WhatsApp with your order code.',
            orderRejectedFb: 'Check the 10 NIS went to the right number. You weren\'t charged here on the site.',
            payRetry: 'Check again',
            accessExpired: 'Access expired.',
            accessExpiredFb: 'Your 30 days are up. To download again, it\'s another 10 NIS.',
            orderOpenFail: 'Something got stuck opening your order. Try again.',
            autoDownloadTry: 'Downloading your file… if it doesn\'t start, tap the green button.',
            autoDownloadTryMobile: 'Preparing your PDF… if no save or share sheet opens, tap the green button.',
            downloadReadyMobile: 'Choose “Save to Files” in the sheet that opens.',
            pdfReadyHint: 'Your PDF is ready. Save it or send it on WhatsApp.',
            pdfReadyTitle: 'PDF is ready',
            pdfReadyLead: 'On iPhone you need one more tap to save the file or send it on WhatsApp.',
            pdfReadySave: 'Save the PDF',
            pdfReadyWa: 'Send on WhatsApp',
            pdfReadyClose: 'Close',
            preparingPdfMobile: 'Preparing your PDF, exactly as it looks here…',
            clickGreenDownload: 'Tap the green button to download the PDF.',
            sharePickWa: 'Choose WhatsApp in the share sheet to send the file.',
            waPdfSent: 'PDF sent to WhatsApp.',
            waPreparing: 'Preparing WhatsApp share...',
            waSendingApi: 'Sending the PDF file to the number you entered…',
            waNeedPhone: 'Type a valid mobile number and we\'ll send the PDF there (e.g. 054-0000000).',
            waPdfSentToPhone: 'The PDF was sent to WhatsApp at the number you entered. Check your messages.',
            waApiUnavailable: 'We can\'t send it automatically right now, so we\'re downloading the PDF to your device. You can send it on WhatsApp from there.',
            waSendFailDownload: 'Could not send via WhatsApp. Downloading the PDF instead.',
            waDownloadedAttach: 'File downloaded. Send it in WhatsApp as an attachment.',
            waShared: 'Choose WhatsApp, then a contact, to send the PDF file.',
            waLinkOpened: 'WhatsApp opened with the link to your resume.',
            waLinkShareOpened: 'WhatsApp opened — pick a chat to send the link.',
            waSendFail: 'Could not send. Try a regular download.',
            waShareText: 'Here\'s the link to your QuickCV resume:',
            pdfShareTitle: 'Resume from QuickCV',
            downloadStarted: 'Download started.',
            downloadFailed: 'The download didn\'t work. Try again.',
            preparingPdf: 'Preparing PDF...',
            preparingFile: 'Preparing file...',
            coverDownloaded: 'Cover letter downloaded.',
            needPayBeforeDl: 'To download the clean version, payment comes first.',
            clipGuard: 'QuickCV — this is a preview only. The clean file downloads after payment.'
        }
    };

    var ID_MAP = {
        'skip-link': 'skipLink',
        'home-title': 'homeTitle',
        'home-subhead': 'homeSubhead',
        'home-lead': 'homeLead',
        'home-cta': 'homeCta',
        'home-paper-badge': 'homePaperBadge',
        'home-how-kicker': 'howKicker',
        'home-how': 'homeHow',
        'home-how-lead': 'homeHowLead',
        'home-step-1-title-text': 'step1Title',
        'home-step-1-body': 'step1Body',
        'home-step-2-title-text': 'step2Title',
        'home-step-2-body': 'step2Body',
        'home-step-3-title-text': 'step3Title',
        'ba-vs': 'baVs',
        'home-craft': 'homeCraft',
        'home-tool-phrases-title': 'toolPhrasesTitle',
        'home-tool-phrases-body': 'toolPhrasesBody',
        'home-tool-save-title': 'toolSaveTitle',
        'home-tool-save-body': 'toolSaveBody',
        'home-tool-pdf-title': 'toolPdfTitle',
        'home-tool-pdf-body': 'toolPdfBody',
        'home-roles-kicker': 'rolesKicker',
        'home-roles': 'homeRoles',
        'home-roles-lead': 'homeRolesLead',
        'home-role-sales-title': 'roleSalesTitle',
        'home-role-sales-body': 'roleSalesBody',
        'home-role-tech-title': 'roleTechTitle',
        'home-role-tech-body': 'roleTechBody',
        'home-role-students-title': 'roleStudentsTitle',
        'home-role-students-body': 'roleStudentsBody',
        'home-role-cs-title': 'roleCsTitle',
        'home-role-cs-body': 'roleCsBody',
        'home-all-fields': 'allFields',
        'home-offer-kicker': 'offerKicker',
        'home-offer': 'homeOffer',
        'home-offer-lead': 'homeOfferLead',
        'home-offer-coffee': 'homeOfferCoffee',
        'home-offer-foot': 'homeOfferFoot',
        'home-offer-cta': 'homeOfferCta',
        'home-offer-note': 'homeOfferNote',
        'home-footer-tag': 'homeFooterTag',
        'home-footer-all': 'allFields',
        'seo-landing-kicker-static': 'seoShellKicker',
        'seo-shell-cta-fallback': 'seoShellCta',
        'seo-landing-examples-kicker': 'seoShellExamplesKicker',
        'seo-landing-examples-heading': 'seoShellExamplesHeading',
        'seo-landing-studio-empty': 'seoShellStudio',
        'pay-title': 'payTitle',
        'pay-sub-desktop': 'paySubDesktop',
        'pay-sub-mobile': 'paySubMobile',
        'checkout-phone-label': 'payPhoneLabel',
        'btn-pay-card': 'payCardBtn',
        'btn-pay-paybox': 'payPayboxBtn',
        'btn-pay-paybox-direct': 'payPayboxDirectBtn',
        'paybox-hint-text': 'payPayboxHint',
        'paybox-hint-note': 'payPayboxNote',
        'paybox-hint-note-2': 'payPayboxNote2',
        'btn-copy-paybox': 'payCopyNumber',
        'btn-copy-order-code': 'payCopyCode',
        'btn-copy-bit-number': 'payCopyNumber',
        'btn-show-qr': 'payShowQr',
        'pay-help-wa': 'payHelpWa',
        'btn-paybox-paid': 'payPayboxPaidBtn',
        'manual-order-label': 'payOrderCodeLabel',
        'btn-pay-retry': 'payRetryBtn',
        'pay-qr-caption': 'payQrCaption',
        'manual-order-status': 'payStart',
        'pay-success-title': 'paySuccess',
        'pay-access-notice': 'payAccessNotice',
        'pay-timer-label': 'payTimerLabel',
        'pay-timer-sub': 'payTimerSub',
        'studio-timer-label': 'studioTimerLabel',
        'pay-success-hint': 'paySuccessHint',
        'download-complete-note': 'payCoverNote',
        'btn-download-cv-pdf': 'payDownloadCv',
        'btn-send-pdf-whatsapp': 'paySendWa',
        'wa-pdf-phone-label': 'payWaPhone',
        'cover-letter-download': 'payCoverDl',
        'pay-share-title': 'payShareTitle',
        'pay-share-lead': 'payShareLead',
        'btn-copy-referral': 'payCopyLink',
        'btn-referral-whatsapp': 'payShareWa',
        'btn-back-checkout': 'payBackCv',
        'shot-title': 'shotTitle',
        'shot-lead': 'shotLead',
        'pdf-spin-title': 'pdfSpinTitle',
        'pdf-spin-lead': 'pdfSpinLead'
    };

    function merge() {
        var base = global.CV_I18N || (global.CV_I18N = { he: {}, en: {} });
        ['he', 'en'].forEach(function (lang) {
            base[lang] = base[lang] || {};
            var src = EXTRA[lang] || {};
            Object.keys(src).forEach(function (k) {
                base[lang][k] = src[k];
            });
        });
        return base;
    }

    function packFor(lang) {
        merge();
        return (global.CV_I18N && global.CV_I18N[lang === 'en' ? 'en' : 'he']) || EXTRA.he;
    }

    function t(key, lang) {
        var pack = packFor(lang || (global.QCCvLang === 'en' ? 'en' : 'he'));
        if (!key) return '';
        if (pack[key] != null) return pack[key];
        var parts = String(key).split('.');
        var cur = pack;
        for (var i = 0; i < parts.length; i++) {
            if (cur == null) return '';
            cur = cur[parts[i]];
        }
        return cur == null ? '' : cur;
    }

    function setText(id, text) {
        if (!text) return;
        var el = document.getElementById(id);
        if (!el) return;
        /* v89: never overwrite a visible copy confirmation. */
        if (el.dataset && el.dataset.qcCopyFlash && Date.now() < Number(el.dataset.qcCopyFlash)) {
            el.dataset.qcCopyLabel = text;
            return;
        }
        if (el.dataset) el.dataset.qcCopyLabel = text;
        if (id === 'pay-sub-desktop' || id === 'pay-sub-mobile') {
            el.innerHTML = String(text).split('|').map(function (s) {
                return '<span class="pay-step-pill">' + s.replace(/</g, '&lt;') + '</span>';
            }).join('');
            return;
        }
        el.textContent = text;
    }

    function apply(lang) {
        var L = lang === 'en' ? 'en' : 'he';
        var pack = packFor(L);
        var dir = L === 'en' ? 'ltr' : 'rtl';

        document.documentElement.lang = L;
        document.documentElement.dir = dir;
        if (document.body) document.body.setAttribute('dir', dir);

        ['home-view', 'seo-landing-view', 'payment-modal', 'examples-modal', 'handoff-modal', 'sample-pdf-modal'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.setAttribute('dir', dir);
        });

        ['home-lead', 'home-title', 'home-subhead', 'seo-landing-lead', 'seo-landing-title', 'home-cta'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.setAttribute('dir', dir);
        });
        document.querySelectorAll('.home-hero').forEach(function (el) {
            el.setAttribute('dir', dir);
        });
        document.querySelectorAll('.home-steps, .home-cards, .home-step, .home-card').forEach(function (el) {
            el.setAttribute('dir', dir);
        });
        ['home-how', 'home-how-lead', 'home-how-kicker', 'home-step-1-body', 'home-step-2-body', 'home-step-3-copy'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.setAttribute('dir', dir);
        });

        Object.keys(ID_MAP).forEach(function (id) {
            if (id === 'btn-show-qr') {
                var qrModal = document.getElementById('payment-modal');
                var qrOpen = qrModal && qrModal.classList.contains('show-qr');
                setText(id, qrOpen ? (pack.payHideQr || pack.payShowQr) : pack.payShowQr);
                return;
            }
            if (id === 'manual-order-status') {
                var statusEl = document.getElementById(id);
                var current = statusEl ? statusEl.textContent.trim() : '';
                var starts = [packFor('he').payStart, packFor('en').payStart].filter(Boolean);
                if (!current || starts.indexOf(current) >= 0) setText(id, pack.payStart);
                return;
            }
            setText(id, pack[ID_MAP[id]]);
        });
        var summary = document.getElementById('pay-summary');
        if (summary && pack.paySummaryHtml) summary.innerHTML = pack.paySummaryHtml;

        document.querySelectorAll('[data-i18n-ui]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-ui');
            var val = t(key, L);
            if (!val) return;
            var attr = el.getAttribute('data-i18n-attr');
            if (attr) el.setAttribute(attr, val);
            else el.textContent = val;
        });

        document.querySelectorAll('.seo-cat-chip[data-seo-cat]').forEach(function (el) {
            var cat = el.getAttribute('data-seo-cat');
            var map = { tech: 'seoCatHitech', sales: 'seoCatSales', students: 'seoCatStudents', cs: 'seoCatCs' };
            if (map[cat] && pack[map[cat]]) el.textContent = pack[map[cat]];
        });

        document.querySelectorAll('[data-i18n-footer-cat]').forEach(function (el) {
            var cat = el.getAttribute('data-i18n-footer-cat');
            var map = { tech: 'seoCatHitech', sales: 'seoCatSales', students: 'seoCatStudents' };
            if (map[cat] && pack[map[cat]]) el.textContent = pack[map[cat]];
        });

        var band1t = document.getElementById('home-band-1-title');
        var band1b = document.getElementById('home-band-1-body');
        var band2t = document.getElementById('home-band-2-title');
        var band2b = document.getElementById('home-band-2-body');
        var band3t = document.getElementById('home-band-3-title');
        var band3b = document.getElementById('home-band-3-body');
        if (band1t) band1t.textContent = pack.band1Title;
        if (band1b) band1b.textContent = pack.band1Body;
        if (band2t) band2t.textContent = pack.band2Title;
        if (band2b) band2b.textContent = pack.band2Body;
        if (band3t) band3t.textContent = pack.band3Title;
        if (band3b) band3b.textContent = pack.band3Body;

        var homeLang = document.getElementById('home-lang-switch');
        if (homeLang) homeLang.setAttribute('aria-label', pack.langSwitchAria || '');
        var stepsNav = document.querySelector('.studio-toolbar nav[aria-label]');
        if (stepsNav && pack.studioStepsAria) stepsNav.setAttribute('aria-label', pack.studioStepsAria);

        var closePay = document.getElementById('btn-close-modal');
        if (closePay && pack.payClose) closePay.setAttribute('aria-label', pack.payClose);

        var bitQr = document.getElementById('bit-qr');
        if (bitQr && pack.payQrAlt) bitQr.setAttribute('alt', pack.payQrAlt);

        var baCompare = document.querySelector('.ba-compare');
        if (baCompare && pack.baAria) baCompare.setAttribute('aria-label', pack.baAria);

        var seoNav = document.querySelector('#home-view .seo-cat-row');
        if (seoNav && pack.homeSeoNav) seoNav.setAttribute('aria-label', pack.homeSeoNav);

        // Pricing card: aria + amount always in the active language,
        // with a real space in the text layer (10 NIS / 10 ש״ח).
        document.querySelectorAll('.home-price-side').forEach(function (el) {
            el.setAttribute('aria-label', L === 'en' ? 'What is included' : 'מה כלול');
        });
        document.querySelectorAll('.home-price-amount .qc-price').forEach(function (el) {
            var price = el.querySelector('[data-price]');
            var amount = price ? price.textContent.trim() : '10';
            el.innerHTML = '<span data-price>' + amount + '</span> <span data-currency>' + (L === 'en' ? 'NIS' : 'ש״ח') + '</span>';
        });

        var footerFields = document.getElementById('home-footer-fields-title');
        if (footerFields) footerFields.textContent = L === 'en' ? 'Fields' : 'תחומים';
        var footerInfo = document.getElementById('home-footer-info-title');
        if (footerInfo) footerInfo.textContent = L === 'en' ? 'Info' : 'מידע';
        var footerWa = document.getElementById('home-footer-wa');
        if (footerWa) {
            footerWa.textContent = L === 'en' ? 'Need help? Message us on WhatsApp' : 'צריכים עזרה? כתבו לנו בוואטסאפ';
            footerWa.href = L === 'en' ? 'https://wa.me/972543554888?text=Hi%2C%20I%20would%20like%20help%20with%20QuickCV' : 'https://wa.me/972543554888?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A2%D7%96%D7%A8%D7%94%20%D7%A2%D7%9D%20QuickCV';
        }

        var offerCoffee = document.getElementById('home-offer-coffee');
        if (offerCoffee && pack.homeOfferCoffee) {
            offerCoffee.innerHTML = String(pack.homeOfferCoffee).replace(
                '10',
                '<span data-price>' + ((document.querySelector('[data-price]') || {}).textContent || '10') + '</span>'
            );
        }

        var shotLead = document.getElementById('shot-lead');
        if (shotLead && pack.shotLead) {
            shotLead.innerHTML = String(pack.shotLead).replace(
                '10',
                '<span data-price>' + ((document.querySelector('[data-price]') || {}).textContent || '10') + '</span>'
            );
        }

        // Document title / meta when not on a filled SEO landing
        var onSeo = document.getElementById('seo-landing-view') && !document.getElementById('seo-landing-view').hidden;
        if (!onSeo && pack.pageTitle) {
            document.title = pack.pageTitle;
            var desc = document.getElementById('meta-description') || document.querySelector('meta[name="description"]');
            if (desc && pack.pageDescription) desc.setAttribute('content', pack.pageDescription);
        }

        document.querySelectorAll('#download-step .grid, #download-step .text-right, #download-step .text-left').forEach(function (el) {
            el.classList.toggle('text-right', L !== 'en');
            el.classList.toggle('text-left', L === 'en');
        });

        document.querySelectorAll('#home-lang-he, #home-lang-en, #seo-lang-he, #seo-lang-en').forEach(function (el) {
            var value = el.getAttribute('data-lang') || (el.id && el.id.indexOf('-en') >= 0 ? 'en' : 'he');
            el.setAttribute('aria-pressed', value === L ? 'true' : 'false');
        });
    }

    // EN/HE switch must never warn or reset the form. Intercept in capture
    // phase so an older inline onclick (confirm + resetForm) cannot run,
    // even if index.html was merged from an older version during deploy.
    function qcSwitchLang(lang) {
        var next = lang === 'en' ? 'en' : 'he';
        if (typeof global.setCvLang === 'function') {
            global.setCvLang(next);
        } else {
            global.QCCvLang = next;
            if (typeof document !== 'undefined' && document.documentElement) {
                document.documentElement.lang = next;
                document.documentElement.dir = next === 'en' ? 'ltr' : 'rtl';
            }
            apply(next);
        }
    }
    global.requestCvLang = qcSwitchLang;
    if (typeof document !== 'undefined' && document.addEventListener) {
        document.addEventListener('click', function (e) {
            var el = e.target && e.target.closest ? e.target.closest('.lang-chip[data-lang]') : null;
            if (!el) return;
            e.preventDefault();
            e.stopPropagation();
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            qcSwitchLang(el.getAttribute('data-lang'));
        }, true);
    }

    global.QCSiteI18n = {
        EXTRA: EXTRA,
        merge: merge,
        apply: apply,
        t: t,
        switchLang: qcSwitchLang
    };
    global.qcT = function (key) {
        return t(key);
    };
})(typeof window !== 'undefined' ? window : globalThis);

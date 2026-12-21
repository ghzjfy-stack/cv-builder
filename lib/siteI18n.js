/**
 * Site-wide chrome i18n (home, pay modal, SEO shell, misc UI).
 * Merges into window.CV_I18N and applies by element id / data-i18n-ui.
 */
(function (global) {
    var EXTRA = {
        he: {
            pageTitle: 'QuickCV — בונה קורות חיים בעברית | PDF חינם',
            pageDescription: 'קורות חיים בעברית בלי להסתבך: PDF חינם עם תווית QuickCV, או גרסה נקייה ב-10 ₪ ל-30 יום. בלי הרשמה, בלי מנוי.',
            skipLink: 'דלג לתוכן',
            homeTitle: 'קורות חיים בעברית שמוכנים ב-3 דקות',
            homeSubhead: 'בלי הרשמה. רואים את התוצאה לפני שמשלמים.',
            homeLead: 'ממלאים כמה פרטים, רואים איך זה נראה, ומורידים PDF חינם עם תווית QuickCV. רוצים נקי בלי תווית? 10 ₪ פעם אחת, ועריכה והורדות פתוחות ל-30 יום. בלי הרשמה, בלי מנוי.',
            homeCta: 'התחילו בחינם',
            homeSampleCta: 'הורידו דוגמה חינם',
            trustPrice: '10 ש"ח בלבד',
            trustInstant: 'הורדה מיידית',
            trustRefund: 'החזר אם הקובץ לא ירד',
            v4ExamplesTitle: 'דוגמאות מוכנות להתחלה',
            v4ExamplesLead: 'בחרו תחום, תראו דוגמה מוכנה, ואז החליפו לפרטים שלכם.',
            v4ExTechKicker: 'הייטק',
            v4ExTechTitle: 'מפתח/ת Full-Stack',
            v4ExTechBody: 'פרויקטים ותוצאות במספרים.',
            v4ExSalesKicker: 'מכירות',
            v4ExSalesTitle: 'מנהל/ת מכירות',
            v4ExSalesBody: 'יעדים, CRM ותוצאות במספרים.',
            v4ExStudentKicker: 'ללא ניסיון',
            v4ExStudentTitle: 'בוגר/ת וסטודנט/ית',
            v4ExStudentBody: 'גם בלי ניסיון בעבודה.',
            v4EditExample: 'ערכו את הדוגמה ←',
            v4BaTitle: 'לפני / אחרי',
            v4BaBefore: 'לפני',
            v4BaAfter: 'אחרי',
            v4BaBefore1: 'מסמך צפוף, בלי מספרים ובלי סדר.',
            v4BaBefore2: 'עבדתי במכירות וטיפלתי בלקוחות…',
            v4BaAfter1: 'נועה כהן · מנהלת מכירות',
            v4BaAfter2: 'הובלתי צוות של 12 והגדלתי יעדים ב-35%.',
            v4BaAria: 'הזיזו להשוואת לפני ואחרי',
            homeFaq: 'שואלים אותנו הרבה',
            faqSubQ: 'זה מנוי?',
            faqSubA: 'לא, אין מנוי. משלמים 10 ₪ פעם אחת, וזה פתוח ל-30 יום.',
            faqFreeQ: 'אפשר חינם?',
            faqFreeA: 'כן. מורידים PDF חינם, עם תווית QuickCV על העמוד.',
            faqFailQ: 'מה אם הקובץ לא ירד?',
            faqFailA: 'כתבו לנו. נשלח את הקובץ שוב, ואם זה לא מסתדר — תקבלו החזר.',
            faqAtsQ: 'מתאים ל-ATS?',
            faqAtsA: 'המבנה פשוט וקריא, כך שמערכות הסינון (ATS) קוראות אותו בקלות. זה לא מבטיח שתתקבלו — אף אחד לא יכול להבטיח את זה.',
            faqEditQ: 'אפשר לערוך אחרי?',
            faqEditA: 'כן, במשך 30 יום מהתשלום.',
            faqSignupQ: 'צריך הרשמה?',
            faqSignupA: 'לא. מתחילים מיד, בלי שם משתמש וסיסמה.',
            faqPaidQ: 'מה קורה אחרי תשלום?',
            faqPaidA: 'מופיע כפתור הורדה גדול. אפשר גם לערוך שוב, או לשלוח את הקובץ בוואטסאפ או במייל.',
            footerTerms: 'תקנון',
            footerRefund: 'החזר',
            footerPrivacy: 'פרטיות',
            footerContact: 'צור קשר',
            homeSeoNav: 'תבניות לפי תחום',
            seoCatHitech: 'הייטק',
            seoCatSales: 'מכירות',
            seoCatStudents: 'סטודנטים',
            seoCatCs: 'שירות לקוחות',
            homePaperBadge: 'רואים הכול לפני שמשלמים',
            band1Title: 'עברית ואנגלית',
            band1Body: 'עברית מימין לשמאל, אנגלית משמאל לימין — כמו שצריך',
            band2Title: 'תבניות נקיות',
            band2Body: 'עיצוב נקי שגם מערכות הסינון של החברות (ATS) קוראות בקלות',
            band3Title: 'מורידים מיד',
            band3Body: 'משלמים ב-Bit ומורידים מיד',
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
            homeOffer: 'מה מקבלים ב-10 ₪',
            homeOfferLead: 'משלמים ב-Bit, ב-PayBox או בכרטיס אשראי, ומורידים מיד. בלי מנוי ובלי הפתעות.',
            homeOfferCoffee: 'גרסה נקייה בלי תווית, עם Word ומכתב מקדים — 10 ₪ בלבד.',
            homeOfferCompare: 'מעצב ייקח כ-250 ש"ח, אתרים אחרים גובים כל חודש. כאן 10 ש"ח, פעם אחת.',
            homeOfferFoot: 'משלמים פעם אחת • מורידים מיד',
            homeOfferCta: 'התחילו בחינם',
            homeFooterTag: 'QuickCV · קורות חיים בעברית, בלי כאב ראש',
            seoShellKicker: 'תבניות לפי תחום',
            seoShellTitle: 'קורות חיים לפי תחום',
            seoShellCta: 'התחילו עם דוגמה',
            seoShellStudio: 'להתחיל מדף ריק',
            seoShellExamplesKicker: 'דוגמאות מוכנות',
            seoShellExamplesHeading: 'בחרו תבנית והתחילו לערוך',
            langSwitchAria: 'שפת האתר',
            studioStepsAria: 'שלבי התחילו בחינם',
            payTitle: 'משלמים 10 ₪, פעם אחת',
            paySubDesktop: 'סרקו עם הטלפון ושלמו ב-Bit',
            paySubMobile: 'לחצו כדי לפתוח את Bit ולשלם',
            payPhoneLabel: 'מספר טלפון לזיהוי ההעברה',
            payQrCaption: 'Bit · 10 ₪',
            payQrAlt: 'קוד QR לתשלום 10 ₪ ב-Bit',
            payClose: 'סגור תשלום',
            payWait: 'ממתינים לאישור בטלגרם. אחרי הלחיצה על אישור יופיע כפתור ההורדה.',
            paySuccess: 'שולם, תודה!',
            payAccessNotice: 'הכול פתוח עכשיו: אפשר לערוך ולהוריד את כל התבניות במשך 30 יום.',
            payTimerLabel: 'נשאר לכם',
            payTimerSub: 'לערוך ולהוריד בלי הגבלה',
            payTimerExpired: 'נגמרו 30 הימים',
            payTimerExpiredSub: 'כדי להוריד שוב, משלמים עוד 10 ₪',
            studioTimerLabel: 'פתוח לעריכה והורדה',
            paySuccessHint: 'הקובץ מוכן אחרי האישור. לחצו על הכפתור הירוק וההורדה תתחיל.',
            pdfClickToSave: 'לחצו כאן להורדת הקובץ',
            pdfClickIfMissing: 'הקובץ מוכן. לחצו על הכפתור הירוק וההורדה תתחיל.',
            needFormPhone: 'מלאו מספר טלפון בשדה הטלפון בטופס הפרטים. אין צורך להוסיף אותו בחלון התשלום.',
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
            payLaunchBadge: 'מחיר אחד, בלי מנוי — 10 ₪ בלבד',
            payCopied: 'הועתק',
            payCopyNumber: 'העתיקו מספר',
            payFallbackToast: 'המספר הועתק. עברו לאפליקציית התשלום והדביקו אותו.',
            shotTitle: 'רגע, זו רק תצוגה',
            shotLead: 'ב-10 ₪ מורידים את הקובץ הנקי, בלי תווית.',
            pdfSpinTitle: 'מכינים PDF…',
            pdfSpinLead: 'עוד רגע הקובץ יורד, בדיוק כמו בתצוגה.',
            bitCta: 'שלמו 10 ₪ ב-Bit',
            waitStatus: 'ממתינים לאישור בטלגרם. אחרי הלחיצה על אישור יופיע כפתור ההורדה.',
            orderRejected: 'עוד לא ראינו תשלום על ההזמנה הזו, אז הגרסה הנקייה עוד לא נפתחה.',
            orderRejectedFb: 'אם כבר שילמתם ב-Bit, בדקו ש-10 ₪ נשלחו למספר הנכון ולחצו נסו שוב. באתר עצמו לא חויבתם.',
            payRetry: 'נסו שוב',
            accessExpired: 'נגמרו 30 הימים.',
            accessExpiredFb: 'נגמרו 30 הימים. כדי להוריד שוב, משלמים עוד 10 ₪.',
            orderOpenFail: 'משהו נתקע בפתיחת ההזמנה. נסו שוב.',
            autoDownloadTry: 'מכין את הקובץ... לחצו על הכפתור הירוק כדי לשמור אותו.',
            autoDownloadTryMobile: 'מכינים PDF… אם לא נפתח חלון שמירה או שיתוף, לחצו על הכפתור הירוק.',
            downloadReadyMobile: 'בחרו «שמירה בקבצים» בחלון שנפתח.',
            downloadOpenedIos: 'ה-PDF נפתח. לחצו על שיתוף (□↑) ואז «שמירה בקבצים».',
            pdfReadyHint: 'ה-PDF מוכן. שמרו אותו או שלחו בוואטסאפ.',
            pdfReadyTitle: 'ה-PDF מוכן',
            pdfReadyLead: 'באייפון ובאייפד צריך לחיצה נוספת כדי לשמור קובץ או לשלוח בוואטסאפ (בלי קישור לאתר).',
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
            coverLocked: 'המכתב המקדים נפתח להורדה אחרי התשלום.',
            needPayBeforeDl: 'כדי להוריד את הגרסה הנקייה צריך קודם לשלם.',
            clipGuard: 'QuickCV — זו תצוגה בלבד. הקובץ הנקי יורד אחרי התשלום.'
        },
        en: {
            pageTitle: 'QuickCV — Resume Builder | Free PDF',
            pageDescription: 'A resume without the hassle: free PDF with a QuickCV label, or a clean version for 10 ₪ for 30 days. No sign-up, no subscription.',
            skipLink: 'Skip to content',
            homeTitle: 'A resume ready in 3 minutes',
            homeSubhead: 'No sign-up. See the result before you pay.',
            homeLead: 'Fill in a few details, see how it looks, and download a free PDF with a QuickCV label. Want it clean, with no label? 10 ₪ once, and editing and downloads stay open for 30 days. No sign-up, no subscription.',
            homeCta: 'Start free',
            homeSampleCta: 'Download a free sample',
            trustPrice: 'Only 10 ₪',
            trustInstant: 'Instant download',
            trustRefund: 'Refund if the file does not download',
            v4ExamplesTitle: 'Ready examples to start from',
            v4ExamplesLead: 'Pick a field, look at a ready example, then swap in your own details.',
            v4ExTechKicker: 'Hi-Tech',
            v4ExTechTitle: 'Full-Stack developer',
            v4ExTechBody: 'Projects and results in numbers.',
            v4ExSalesKicker: 'Sales',
            v4ExSalesTitle: 'Sales manager',
            v4ExSalesBody: 'Targets, CRM, and results in numbers.',
            v4ExStudentKicker: 'No experience',
            v4ExStudentTitle: 'Graduate or student',
            v4ExStudentBody: 'Even with no work experience yet.',
            v4EditExample: 'Edit this example →',
            v4BaTitle: 'Before / after',
            v4BaBefore: 'Before',
            v4BaAfter: 'After',
            v4BaBefore1: 'A dense document, with no numbers and no order.',
            v4BaBefore2: 'I worked in sales and handled customers…',
            v4BaAfter1: 'Noa Cohen · Sales manager',
            v4BaAfter2: 'Led a team of 12 and grew targets by 35%.',
            v4BaAria: 'Drag to compare before and after',
            homeFaq: 'Questions we get a lot',
            faqSubQ: 'Is this a subscription?',
            faqSubA: 'No, there\'s no subscription. You pay 10 ₪ once, and it stays open for 30 days.',
            faqFreeQ: 'Can I download for free?',
            faqFreeA: 'Yes. Download a free PDF, with a QuickCV label on the page.',
            faqFailQ: 'What if the file did not download?',
            faqFailA: 'Write to us. We\'ll send the file again, and if that doesn\'t work out, you\'ll get a refund.',
            faqAtsQ: 'Is it ATS-friendly?',
            faqAtsA: 'The layout is simple and readable, so screening systems (ATS) can read it easily. That doesn\'t promise you\'ll get the job — nobody can promise that.',
            faqEditQ: 'Can I edit afterwards?',
            faqEditA: 'Yes, for 30 days after paying.',
            faqSignupQ: 'Do I need to sign up?',
            faqSignupA: 'No. Start right away, no username or password.',
            faqPaidQ: 'What happens after payment?',
            faqPaidA: 'A big download button appears. You can also edit again, or send the file by WhatsApp or email.',
            footerTerms: 'Terms',
            footerRefund: 'Refund',
            footerPrivacy: 'Privacy',
            footerContact: 'Contact',
            homeSeoNav: 'Templates by field',
            seoCatHitech: 'Hi-Tech',
            seoCatSales: 'Sales',
            seoCatStudents: 'Students',
            seoCatCs: 'Customer service',
            homePaperBadge: 'See everything before you pay',
            band1Title: 'Hebrew & English',
            band1Body: 'Hebrew reads right to left, English left to right — just as it should',
            band2Title: 'Clean templates',
            band2Body: 'Clean designs that hiring systems (ATS) can read easily',
            band3Title: 'Download right away',
            band3Body: 'Pay with Bit and download right away',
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
            homeOffer: 'What you get for 10 ₪',
            homeOfferLead: 'Pay with Bit, PayBox or a credit card, and download right away. No subscription, no surprises.',
            homeOfferCoffee: 'Clean version with no label, plus Word and a cover letter — only 10 ₪.',
            homeOfferCompare: 'A designer would charge about 250 ₪, other sites charge every month. Here it\'s 10 ₪, once.',
            homeOfferFoot: 'Pay once • Download right away',
            homeOfferCta: 'Start free',
            homeFooterTag: 'QuickCV · Hebrew resumes, no headache',
            seoShellKicker: 'Templates by field',
            seoShellTitle: 'Resumes by field',
            seoShellCta: 'Start with a sample',
            seoShellStudio: 'Start from a blank page',
            seoShellExamplesKicker: 'Ready examples',
            seoShellExamplesHeading: 'Pick a template and start editing',
            langSwitchAria: 'Site language',
            studioStepsAria: 'Resume creation steps',
            payTitle: 'Pay 10 ₪, once',
            paySubDesktop: 'Scan with your phone and pay in Bit',
            paySubMobile: 'Tap to open Bit and pay',
            payPhoneLabel: 'Phone number to identify the transfer',
            payQrCaption: 'Bit · 10 ₪',
            payQrAlt: 'QR code for 10 ₪ Bit payment',
            payClose: 'Close payment',
            payWait: 'Waiting for Telegram approval. The download button appears after you tap Yes.',
            paySuccess: 'Paid — thank you!',
            payAccessNotice: 'Everything is open now: edit and download every template for 30 days.',
            payTimerLabel: 'You have left',
            payTimerSub: 'to edit and download as much as you like',
            payTimerExpired: 'Access expired',
            payTimerExpiredSub: 'To download again, it\'s another 10 ₪',
            studioTimerLabel: 'Open for editing and downloads',
            paySuccessHint: 'The file is ready after approval. Tap the green button and the download will start.',
            pdfClickToSave: 'Tap here to download the file',
            pdfClickIfMissing: 'The file is ready. Tap the green button and the download will start.',
            needFormPhone: 'Enter a phone number in the details form. You do not add it again in the payment window.',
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
            payLaunchBadge: 'One price, no subscription — only 10 ₪',
            payCopied: 'Copied',
            payCopyNumber: 'Copy the number',
            payFallbackToast: 'Number copied. Switch to your payment app and paste it.',
            shotTitle: 'Hold on — this is just a preview',
            shotLead: 'For 10 ₪ you download the clean file, with no label.',
            pdfSpinTitle: 'Preparing PDF...',
            pdfSpinLead: 'Your file will download in a moment, exactly as it looks here.',
            bitCta: 'Pay 10 ₪ with Bit',
            waitStatus: 'Waiting for Telegram approval. The download button appears after you tap Yes.',
            orderRejected: 'We haven\'t seen a payment for this order yet, so the clean version isn\'t open.',
            orderRejectedFb: 'If you already paid with Bit, check the 10 ₪ went to the right number and tap Try again. You weren\'t charged here on the site.',
            payRetry: 'Try again',
            accessExpired: 'Access expired.',
            accessExpiredFb: 'Your 30 days are up. To download again, it\'s another 10 ₪.',
            orderOpenFail: 'Something got stuck opening your order. Try again.',
            autoDownloadTry: 'Preparing the file... Tap the green button to save it.',
            autoDownloadTryMobile: 'Preparing your PDF… if no save or share sheet opens, tap the green button.',
            downloadReadyMobile: 'Choose “Save to Files” in the sheet that opens.',
            downloadOpenedIos: 'PDF opened. Tap Share (□↑), then “Save to Files”.',
            pdfReadyHint: 'Your PDF is ready. Save it or send it on WhatsApp.',
            pdfReadyTitle: 'PDF is ready',
            pdfReadyLead: 'On iPhone and iPad you need one more tap to save the file or send it on WhatsApp (no website link).',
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
            coverLocked: 'The cover letter unlocks for download after payment.',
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
        'pay-qr-caption': 'payQrCaption',
        'manual-order-status': 'payWait',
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
        if (el) el.textContent = text;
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
            setText(id, pack[ID_MAP[id]]);
        });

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

    global.QCSiteI18n = {
        EXTRA: EXTRA,
        merge: merge,
        apply: apply,
        t: t
    };
    global.qcT = function (key) {
        return t(key);
    };
})(typeof window !== 'undefined' ? window : globalThis);

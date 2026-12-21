/**
 * Site-wide chrome i18n (home, pay modal, SEO shell, misc UI).
 * Merges into window.CV_I18N and applies by element id / data-i18n-ui.
 */
(function (global) {
    var EXTRA = {
        he: {
            pageTitle: 'QuickCV — בונה קורות חיים בעברית | PDF חינם',
            pageDescription: 'בונה קורות חיים בעברית: PDF חינם עם תווית, או 10 ₪ לגרסה נקייה ל-30 יום. בלי הרשמה ובלי מנוי.',
            skipLink: 'דלג לתוכן',
            homeTitle: 'קורות חיים בעברית שמוכנים ב-3 דקות',
            homeSubhead: 'בלי הרשמה. רואים תוצאה מלאה לפני שמשלמים.',
            homeLead: 'ממלאים פרטים, רואים את הקובץ מוכן, ומורידים PDF חינם עם תווית QuickCV. גרסה נקייה ב-10 ₪ ל-30 יום.',
            homeCta: 'התחל בחינם',
            homeSampleCta: 'הורד דוגמה חינם לראות איכות',
            trustPrice: '10 ש"ח בלבד',
            trustInstant: 'הורדה מיידית',
            trustRefund: 'החזר אם הקובץ לא ירד',
            v4ExamplesTitle: 'דוגמאות אמיתיות להתחלה מהירה',
            v4ExamplesLead: 'בוחרים תחום, הדוגמה נטענת למחולל, ומחליפים לפרטים שלכם.',
            v4ExTechKicker: 'הייטק',
            v4ExTechTitle: 'מפתח/ת Full-Stack',
            v4ExTechBody: 'פרויקטים, סטאק והישגים מדידים.',
            v4ExSalesKicker: 'מכירות',
            v4ExSalesTitle: 'מנהל/ת מכירות',
            v4ExSalesBody: 'יעדים, CRM ותוצאות במספרים.',
            v4ExStudentKicker: 'ללא ניסיון',
            v4ExStudentTitle: 'בוגר/ת וסטודנט/ית',
            v4ExStudentBody: 'השכלה, פרויקטים וכישורים.',
            v4EditExample: 'ערכו את הדוגמה ←',
            v4BaTitle: 'לפני / אחרי',
            v4BaBefore: 'לפני',
            v4BaAfter: 'אחרי',
            v4BaBefore1: 'מסמך צפוף, בלי מספרים ובלי סדר.',
            v4BaBefore2: 'עבדתי במכירות וטיפלתי בלקוחות…',
            v4BaAfter1: 'נועה כהן · מנהלת מכירות',
            v4BaAfter2: 'הובלתי צוות של 12 והגדלתי יעדים ב-35%.',
            v4BaAria: 'הזיזו להשוואת לפני ואחרי',
            homeFaq: 'שאלות נפוצות',
            faqSubQ: 'זה מנוי?',
            faqSubA: 'לא. 10 ₪ חד-פעמי ל-30 יום.',
            faqFreeQ: 'אפשר חינם?',
            faqFreeA: 'כן, PDF עם תווית QuickCV.',
            faqFailQ: 'מה אם הקובץ לא ירד?',
            faqFailA: 'פנו אלינו ונטפל בהורדה חוזרת או בהחזר לפי מדיניות ההחזר.',
            faqAtsQ: 'מתאים ל-ATS?',
            faqAtsA: 'מבנה נקי וקריא, בלי הבטחת קבלה לעבודה.',
            faqEditQ: 'אפשר לערוך אחרי?',
            faqEditA: 'כן, 30 יום.',
            faqSignupQ: 'צריך הרשמה?',
            faqSignupA: 'לא.',
            faqPaidQ: 'מה קורה אחרי תשלום?',
            faqPaidA: 'מופיע כפתור הורדה גדול, אפשר לערוך שוב או לשלוח בוואטסאפ/מייל.',
            footerTerms: 'תקנון',
            footerRefund: 'החזר',
            footerPrivacy: 'פרטיות',
            footerContact: 'צור קשר',
            homeSeoNav: 'תבניות לפי תחום',
            seoCatHitech: 'הייטק',
            seoCatSales: 'מכירות',
            seoCatStudents: 'סטודנטים',
            seoCatCs: 'שירות לקוחות',
            homePaperBadge: 'תצוגה מלאה לפני תשלום',
            band1Title: 'עברית ואנגלית',
            band1Body: 'פריסה מיושרת לימין או לשמאל לפי שפת הקורות חיים',
            band2Title: 'תבניות נקיות',
            band2Body: 'עיצובים נקיים, מקצועיים ומותאמים לסינון ATS',
            band3Title: 'הורדה מאובטחת',
            band3Body: 'תשלום מאובטח ב-Bit • הורדה מיידית',
            howKicker: 'איך זה עובד',
            homeHow: '3 צעדים פשוטים לקורות חיים מוכנים',
            homeHowLead: 'בלי הרשמה ובלי קבצי Word שמתפרקים. מתחילים מדוגמה מלאה ורואים את התוצאה לפני שמשלמים.',
            step1Title: 'בוחרים דוגמה ועיצוב',
            step1Body: 'בוחרים תחום ותבנית, רואים תצוגה גדולה, ומשנים צבע ופונט — הכול מתעדכן מיד.',
            step2Title: 'ממלאים או מייבאים',
            step2Body: 'ממלאים פרטים, מייבאים Word קיים, מוסיפים משפטים מוכנים ובודקים התאמה למודעת הדרושים.',
            step3Title: 'רואים ומורידים',
            baVs: 'מול',
            baAria: 'השוואת לפני ואחרי',
            homeCraft: 'תבניות נקיות, בלי להסתבך',
            toolPhrasesTitle: 'משפטים לפי תחום',
            toolPhrasesBody: 'מאגר ניסוחים מקצועיים להייטק, מכירות ועוד – שמוסיפים בלחיצה אחת.',
            toolSaveTitle: 'שמירה אוטומטית',
            toolSaveBody: 'כל הפרטים נשמרים בדפדפן באופן מאובטח, כך שתוכלו לחזור ולערוך בכל רגע.',
            toolPdfTitle: 'הורדה מיידית ב-PDF',
            toolPdfBody: 'קובץ PDF נקי, מעוצב ומוכן למשלוח מיידי למעסיקים ולמגייסים.',
            rolesKicker: 'לפי תפקיד',
            homeRoles: 'תבניות מוכנות למכירות, הייטק ועוד',
            homeRolesLead: 'בחרו את התחום שלכם לקבלת תבנית מותאמת אישית עם ניסוחים מקצועיים מוכנים לשימוש.',
            roleSalesTitle: 'מכירות',
            roleSalesBody: 'דגש על עמידה ביעדים, ניהול משא ומתן והרחבת מעגל הלקוחות.',
            roleTechTitle: 'הייטק',
            roleTechBody: 'דגש על טכנולוגיות, שפות פיתוח, פרויקטים ופריסה נקייה ל-ATS.',
            roleStudentsTitle: 'סטודנטים',
            roleStudentsBody: 'הבלטת השכלה, פרויקטי גמר ויכולות אישיות גם ללא ניסיון קודם.',
            roleCsTitle: 'שירות לקוחות',
            roleCsBody: 'הצגת יחסי אנוש מעולים, פתרון בעיות וניהול קשרי לקוחות.',
            allFields: 'כל התחומים',
            offerKicker: 'מחיר אחד, בלי מנוי',
            homeOffer: 'קורות חיים מוכנים להגשה',
            homeOfferLead: 'תשלום מאובטח ב-Bit, אישור מיידי במערכת והורדת קובץ PDF ישר למחשב. בלי מנוי ובלי הפתעות.',
            homeOfferCoffee: 'פורמט מקצועי המותאם למערכות סינון (ATS) ב-10 ₪ בלבד.',
            homeOfferCompare: 'מעצב כ-250 ש"ח · אתרים אחרים מנוי חודשי · כאן 10 ש"ח חד-פעמי.',
            homeOfferFoot: 'תשלום חד-פעמי • הורדה מיידית בדפדפן',
            homeOfferCta: 'התחל בחינם',
            homeFooterTag: 'QuickCV · בונה קורות חיים בעברית',
            seoShellKicker: 'תבניות לפי תחום',
            seoShellTitle: 'קורות חיים ממוקדים',
            seoShellCta: 'התחילו עם דוגמה',
            seoShellStudio: 'לסטודיו ריק',
            seoShellExamplesKicker: 'דוגמאות מוכנות',
            seoShellExamplesHeading: 'בחרו תבנית וערכו מיד',
            langSwitchAria: 'שפת האתר',
            studioStepsAria: 'שלבי יצירת קורות החיים',
            payTitle: 'תשלום ₪10 בלבד',
            paySubDesktop: 'סרקו את הקוד באמצעות הטלפון כדי להשלים את התשלום ב-Bit',
            paySubMobile: 'לחצו לפתיחת אפליקציית Bit והשלימו את התשלום',
            payPhoneLabel: 'מספר טלפון לזיהוי ההעברה',
            payQrCaption: 'Bit · 10 ₪',
            payQrAlt: 'קוד QR לתשלום 10 ₪ ב-Bit',
            payClose: 'סגור תשלום',
            payWait: 'ממתין לאישור תשלום... (ההורדה תתחיל אוטומטית)',
            paySuccess: 'התשלום אושר בהצלחה!',
            payAccessNotice: 'תודה! הרכישה מקנה לך גישה חופשית לעריכה והורדה של כל התבניות ל-30 הימים הקרובים.',
            payTimerLabel: 'זמן גישה שנותר',
            payTimerSub: 'עריכה והורדה חופשית לכל התבניות',
            payTimerExpired: 'פג תוקף הגישה',
            payTimerExpiredSub: 'יש לבצע תשלום חדש להורדה',
            studioTimerLabel: 'גישה פעילה',
            paySuccessHint: 'הקובץ מוכן אחרי האישור. לחצו על הכפתור הירוק וההורדה תתחיל.',
            pdfClickToSave: 'לחצו כאן להורדת הקובץ',
            pdfClickIfMissing: 'הקובץ מוכן. לחצו על הכפתור הירוק וההורדה תתחיל.',
            needFormPhone: 'מלאו מספר טלפון בשדה הטלפון בטופס הפרטים. אין צורך להוסיף אותו בחלון התשלום.',
            payCoverNote: 'נכלל מכתב מקדים — אפשר להוריד אותו למטה.',
            payDownloadCv: 'הורד קורות חיים ב-PDF',
            paySendWa: 'שלח PDF בוואטסאפ',
            payWaPhone: 'נייד לשליחה',
            payCoverDl: 'הורד מכתב מקדים',
            payShareTitle: 'שתפו עם חברים',
            payShareLead: 'קישור הפניה אישי — וואטסאפ או העתקה.',
            payCopyLink: 'העתק קישור',
            payShareWa: 'שיתוף ב-WhatsApp',
            payBackCv: 'חזרה לקורות החיים',
            payLaunchBadge: 'מחיר אחד, בלי מנוי — 10 ₪ בלבד',
            payCopied: 'הועתק',
            payCopyNumber: 'העתק מספר',
            payFallbackToast: 'המספר הועתק! שנה לאפליקציית התשלום',
            shotTitle: 'התצוגה המקדימה מוגנת',
            shotLead: 'לאחר תשלום של 10 ₪ אפשר להוריד PDF נקי.',
            pdfSpinTitle: 'מכין PDF...',
            pdfSpinLead: 'הקובץ יירד באיכות מלאה כמו בתצוגה החיה',
            bitCta: 'שלמו 10 ₪ ב-Bit',
            waitStatus: 'ממתינים לאישור בטלגרם. אחרי הלחיצה על אישור יופיע כפתור ההורדה.',
            orderRejected: 'לא מצאנו תשלום להזמנה הזו, לכן ההורדה הנקייה לא נפתחה.',
            orderRejectedFb: 'אם כבר שילמתם ב-Bit, בדקו שהסכום 10 ₪ נשלח למספר הנכון — ואז לחצו נסו שוב. לא חויבתם כאן באתר.',
            payRetry: 'נסו שוב — פתיחת הזמנה חדשה',
            accessExpired: 'פג תוקף הגישה.',
            accessExpiredFb: 'פג תוקף הגישה. יש לבצע הזמנה חדשה.',
            orderOpenFail: 'לא הצלחנו לפתוח הזמנה. נסו שוב.',
            autoDownloadTry: 'מכין את הקובץ... לחצו על הכפתור הירוק כדי לשמור אותו.',
            autoDownloadTryMobile: 'מכין PDF… אם לא נפתח שיתוף/הורדה, לחצו על הכפתור הירוק.',
            downloadReadyMobile: 'בחרו «שמירה בקבצים» בחלון שנפתח.',
            downloadOpenedIos: 'ה-PDF נפתח. לחצו על שיתוף (□↑) ואז «שמירה בקבצים».',
            pdfReadyHint: 'ה-PDF מוכן — לחצו שמירה או שליחה בוואטסאפ.',
            pdfReadyTitle: 'ה-PDF מוכן',
            pdfReadyLead: 'באייפון ובאייפד צריך לחיצה נוספת כדי לשמור קובץ או לשלוח בוואטסאפ (בלי קישור לאתר).',
            pdfReadySave: 'שמור PDF לקבצים',
            pdfReadyWa: 'שלח בוואטסאפ (בחירת איש קשר)',
            pdfReadyClose: 'סגור',
            preparingPdfMobile: 'מכין PDF באיכות מלאה לתצוגה שלכם…',
            clickGreenDownload: 'לחצו על הכפתור הירוק להורדת ה-PDF.',
            sharePickWa: 'בחרו WhatsApp בשיתוף כדי לשלוח את הקובץ.',
            waPdfSent: 'ה-PDF נשלח לוואטסאפ.',
            waPreparing: 'מכין לשליחה בוואטסאפ...',
            waSendingApi: 'שולח את קובץ ה-PDF למספר שהזנת…',
            waNeedPhone: 'נא למלא מספר נייד תקין לשליחת ה-PDF (לדוגמה 054-0000000).',
            waPdfSentToPhone: 'ה-PDF נשלח לוואטסאפ במספר שהזנת. בדקו את ההודעות.',
            waApiUnavailable: 'השליחה האוטומטית לא זמינה כרגע. מורידים את ה-PDF למכשיר — אפשר לשלוח אותו ידנית בוואטסאפ.',
            waSendFailDownload: 'לא הצלחנו לשלוח לוואטסאפ. מורידים את ה-PDF למכשיר.',
            waDownloadedAttach: 'הקובץ ירד. שלחו אותו בוואטסאפ כקובץ מצורף.',
            waShared: 'בחרו WhatsApp ואז איש קשר כדי לשלוח את קובץ ה-PDF.',
            waLinkOpened: 'נפתח WhatsApp עם קישור לצפייה ושמירה של קורות החיים.',
            waLinkShareOpened: 'נפתח WhatsApp — בחרו צ\'אט כדי לשלוח את הקישור.',
            waSendFail: 'לא הצלחנו לשלוח. נסו הורדה רגילה.',
            waShareText: 'הנה קישור לצפייה ושמירה של קורות החיים שלך מ-QuickCV:',
            pdfShareTitle: 'קורות החיים מ-QuickCV',
            downloadStarted: 'ההורדה התחילה.',
            downloadFailed: 'ההורדה נכשלה. נסו שוב.',
            preparingPdf: 'מכין קובץ PDF...',
            preparingFile: 'מכין קובץ...',
            coverDownloaded: 'המכתב המקדים ירד.',
            coverLocked: 'המכתב המקדים נפתח להורדה אחרי התשלום.',
            needPayBeforeDl: 'יש לאמת תשלום או קוד לפני ההורדה.',
            clipGuard: 'QuickCV — התצוגה המקדימה מוגנת עד לאחר התשלום.'
        },
        en: {
            pageTitle: 'QuickCV — Resume Builder | Free PDF',
            pageDescription: 'Build a resume: free labelled PDF, or 10 ILS for a clean version for 30 days. No sign-up, no subscription.',
            skipLink: 'Skip to content',
            homeTitle: 'A resume ready in 3 minutes',
            homeSubhead: 'No signup. See the full result before you pay.',
            homeLead: 'Fill in your details, see the finished file, and download a free PDF with a QuickCV label. A clean version is 10 ₪ for 30 days.',
            homeCta: 'Start free',
            homeSampleCta: 'Download a free sample to see the quality',
            trustPrice: 'Only 10 ₪',
            trustInstant: 'Instant download',
            trustRefund: 'Refund if the file does not download',
            v4ExamplesTitle: 'Real examples for a quick start',
            v4ExamplesLead: 'Pick a field, the example loads in the builder, then replace it with your details.',
            v4ExTechKicker: 'Hi-Tech',
            v4ExTechTitle: 'Full-Stack developer',
            v4ExTechBody: 'Projects, stack, and measurable results.',
            v4ExSalesKicker: 'Sales',
            v4ExSalesTitle: 'Sales manager',
            v4ExSalesBody: 'Targets, CRM, and results in numbers.',
            v4ExStudentKicker: 'No experience',
            v4ExStudentTitle: 'Graduate or student',
            v4ExStudentBody: 'Education, projects, and skills.',
            v4EditExample: 'Edit this example →',
            v4BaTitle: 'Before / after',
            v4BaBefore: 'Before',
            v4BaAfter: 'After',
            v4BaBefore1: 'A dense document, with no numbers and no order.',
            v4BaBefore2: 'I worked in sales and handled customers…',
            v4BaAfter1: 'Noa Cohen · Sales manager',
            v4BaAfter2: 'Led a team of 12 and grew targets by 35%.',
            v4BaAria: 'Drag to compare before and after',
            homeFaq: 'FAQ',
            faqSubQ: 'Is this a subscription?',
            faqSubA: 'No. A one-time 10 ₪ for 30 days.',
            faqFreeQ: 'Can I download for free?',
            faqFreeA: 'Yes, a PDF with a QuickCV label.',
            faqFailQ: 'What if the file did not download?',
            faqFailA: 'Contact us and we will help with another download or a refund under the refund policy.',
            faqAtsQ: 'Is it ATS-friendly?',
            faqAtsA: 'A clean, readable structure. No promise of getting hired.',
            faqEditQ: 'Can I edit afterwards?',
            faqEditA: 'Yes, for 30 days.',
            faqSignupQ: 'Do I need to sign up?',
            faqSignupA: 'No.',
            faqPaidQ: 'What happens after payment?',
            faqPaidA: 'A large download button appears. You can edit again or send by WhatsApp or email.',
            footerTerms: 'Terms',
            footerRefund: 'Refund',
            footerPrivacy: 'Privacy',
            footerContact: 'Contact',
            homeSeoNav: 'Templates by field',
            seoCatHitech: 'Hi-Tech',
            seoCatSales: 'Sales',
            seoCatStudents: 'Students',
            seoCatCs: 'Customer service',
            homePaperBadge: 'Full preview before payment',
            band1Title: 'Hebrew & English',
            band1Body: 'Right-to-left or left-to-right layout based on CV language',
            band2Title: 'Clean templates',
            band2Body: 'Clean, professional designs built for ATS screening',
            band3Title: 'Secure download',
            band3Body: 'Secure Bit payment • Instant download',
            howKicker: 'How it works',
            homeHow: '3 simple steps to a ready resume',
            homeHowLead: 'No sign-up, no broken Word files. Start from a full example and see the result before paying.',
            step1Title: 'Pick an example & design',
            step1Body: 'Pick a field and template, view it large, change color and font — everything updates instantly.',
            step2Title: 'Fill in or import',
            step2Body: 'Enter your details, import an existing Word file, add ready-made sentences and check the job-ad match.',
            step3Title: 'Preview & download',
            baVs: 'vs',
            baAria: 'Before and after comparison',
            homeCraft: 'Clean templates, without the hassle',
            toolPhrasesTitle: 'Phrases by field',
            toolPhrasesBody: 'Professional wording for tech, sales, and more — add with one tap.',
            toolSaveTitle: 'Auto-save',
            toolSaveBody: 'Your details stay securely in the browser so you can come back anytime.',
            toolPdfTitle: 'Instant PDF download',
            toolPdfBody: 'A clean, designed PDF ready to send to employers and recruiters.',
            rolesKicker: 'By role',
            homeRoles: 'Ready templates for sales, tech, and more',
            homeRolesLead: 'Pick your field for a tailored template with ready-to-use professional wording.',
            roleSalesTitle: 'Sales',
            roleSalesBody: 'Highlight targets, negotiation, and growing your client base.',
            roleTechTitle: 'Hi-Tech',
            roleTechBody: 'Highlight technologies, languages, projects, and clean ATS-friendly layout.',
            roleStudentsTitle: 'Students',
            roleStudentsBody: 'Showcase education, final projects, and strengths even without prior experience.',
            roleCsTitle: 'Customer service',
            roleCsBody: 'Show strong people skills, problem-solving, and client relationship management.',
            allFields: 'All fields',
            offerKicker: 'One price, no subscription',
            homeOffer: 'Submission-ready resumes',
            homeOfferLead: 'Secure Bit payment, instant confirmation, and PDF download straight to your device. No subscription, no surprises.',
            homeOfferCoffee: 'Professional ATS-ready format for only 10 ₪.',
            homeOfferCompare: 'Designer about ₪250 · other sites a monthly subscription · here 10 ₪ one-time.',
            homeOfferFoot: 'One-time payment • Instant in-browser download',
            homeOfferCta: 'Start free',
            homeFooterTag: 'QuickCV · Hebrew resume builder',
            seoShellKicker: 'Templates by field',
            seoShellTitle: 'Focused resumes',
            seoShellCta: 'Start with a sample',
            seoShellStudio: 'Empty studio',
            seoShellExamplesKicker: 'Ready examples',
            seoShellExamplesHeading: 'Pick a template and edit right away',
            langSwitchAria: 'Site language',
            studioStepsAria: 'Resume creation steps',
            payTitle: 'Pay only ₪10',
            paySubDesktop: 'Scan the code with your phone to complete payment in Bit',
            paySubMobile: 'Tap to open the Bit app and complete payment',
            payPhoneLabel: 'Phone number to identify the transfer',
            payQrCaption: 'Bit · 10 ₪',
            payQrAlt: 'QR code for 10 ₪ Bit payment',
            payClose: 'Close payment',
            payWait: 'Waiting for payment approval... (download starts automatically)',
            paySuccess: 'Payment approved!',
            payAccessNotice: 'Thanks! Your purchase gives you free access to edit and download every template for the next 30 days.',
            payTimerLabel: 'Access time left',
            payTimerSub: 'Free edit & download for every template',
            payTimerExpired: 'Access expired',
            payTimerExpiredSub: 'A new payment is needed to download',
            studioTimerLabel: 'Access active',
            paySuccessHint: 'The file is ready after approval. Tap the green button and the download will start.',
            pdfClickToSave: 'Tap here to download the file',
            pdfClickIfMissing: 'The file is ready. Tap the green button and the download will start.',
            needFormPhone: 'Enter a phone number in the details form. You do not add it again in the payment window.',
            payCoverNote: 'A cover letter is included — download it below.',
            payDownloadCv: 'Download resume PDF',
            paySendWa: 'Send PDF on WhatsApp',
            payWaPhone: 'Mobile for delivery',
            payCoverDl: 'Download cover letter',
            payShareTitle: 'Share with friends',
            payShareLead: 'Your personal referral link — WhatsApp or copy.',
            payCopyLink: 'Copy link',
            payShareWa: 'Share on WhatsApp',
            payBackCv: 'Back to resume',
            payLaunchBadge: 'One price, no subscription — only 10 ₪',
            payCopied: 'Copied',
            payCopyNumber: 'Copy number',
            payFallbackToast: 'Number copied! Switch to the payment app',
            shotTitle: 'Preview is protected',
            shotLead: 'After a 10 ₪ payment you can download a clean PDF.',
            pdfSpinTitle: 'Preparing PDF...',
            pdfSpinLead: 'Your file will download in full preview quality',
            bitCta: 'Pay 10 ₪ with Bit',
            waitStatus: 'Waiting for Telegram approval. The download button appears after you tap Yes.',
            orderRejected: 'We could not find a payment for this order, so the clean download was not unlocked.',
            orderRejectedFb: 'If you already paid with Bit, check the 10 ILS went to the right number, then tap Try again. You were not charged on this site.',
            payRetry: 'Try again — open a new order',
            accessExpired: 'Access expired.',
            accessExpiredFb: 'Access expired. Please place a new order.',
            orderOpenFail: 'Could not open an order. Try again.',
            autoDownloadTry: 'Preparing the file... Tap the green button to save it.',
            autoDownloadTryMobile: 'Preparing PDF… If share/download does not open, tap the green button.',
            downloadReadyMobile: 'Choose “Save to Files” in the sheet that opens.',
            downloadOpenedIos: 'PDF opened. Tap Share (□↑), then “Save to Files”.',
            pdfReadyHint: 'PDF is ready — tap save or send on WhatsApp.',
            pdfReadyTitle: 'PDF is ready',
            pdfReadyLead: 'On iPhone and iPad you need one more tap to save the file or send it on WhatsApp (no website link).',
            pdfReadySave: 'Save PDF to Files',
            pdfReadyWa: 'Send on WhatsApp (pick a contact)',
            pdfReadyClose: 'Close',
            preparingPdfMobile: 'Preparing a full-quality PDF matching your preview…',
            clickGreenDownload: 'Tap the green button to download the PDF.',
            sharePickWa: 'Choose WhatsApp in the share sheet to send the file.',
            waPdfSent: 'PDF sent to WhatsApp.',
            waPreparing: 'Preparing WhatsApp share...',
            waSendingApi: 'Sending the PDF file to the number you entered…',
            waNeedPhone: 'Enter a valid mobile number to receive the PDF (e.g. 054-0000000).',
            waPdfSentToPhone: 'The PDF was sent to WhatsApp at the number you entered. Check your messages.',
            waApiUnavailable: 'Automatic WhatsApp delivery is unavailable right now. Downloading the PDF so you can send it manually.',
            waSendFailDownload: 'Could not send via WhatsApp. Downloading the PDF instead.',
            waDownloadedAttach: 'File downloaded. Send it in WhatsApp as an attachment.',
            waShared: 'Choose WhatsApp, then a contact, to send the PDF file.',
            waLinkOpened: 'WhatsApp opened with a link to view and save your resume.',
            waLinkShareOpened: 'WhatsApp opened — pick a chat to send the link.',
            waSendFail: 'Could not send. Try a regular download.',
            waShareText: 'Here\'s a link to view and save your QuickCV resume:',
            pdfShareTitle: 'Resume from QuickCV',
            downloadStarted: 'Download started.',
            downloadFailed: 'Download failed. Try again.',
            preparingPdf: 'Preparing PDF...',
            preparingFile: 'Preparing file...',
            coverDownloaded: 'Cover letter downloaded.',
            coverLocked: 'The cover letter unlocks for download after payment.',
            needPayBeforeDl: 'Verify payment or a code before downloading.',
            clipGuard: 'QuickCV — preview is protected until after payment.'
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

(function (global) {
    var PAGES = {
        tech: {
            slug: 'tech',
            field: 'tech',
            example: 'cobalt',
            examples: ['cobalt', 'azure', 'swiss'],
            he: {
                title: 'קורות חיים להייטק | QuickCV',
                description: 'קורות חיים להייטק ולפיתוח תוכנה: דוגמאות מוכנות למפתחי Full-Stack ו-DevOps, מבנה נקי וקריא, תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום.',
                kicker: 'הייטק ופיתוח',
                h1: 'קורות חיים להייטק שנראים מוכנים לראיון',
                lead: 'בחרו דוגמה של מפתח, DevOps או מנהל מוצר, החליפו לפרטים שלכם והורידו PDF חד בעברית או באנגלית. המבנה נקי וקריא למגייסת שעוברת מהר; להגשה במערכת סינון (ATS) מומלץ להוריד Word.',
                bullets: [
                    'דוגמאות מוכנות למפתחי Full-Stack, DevOps ומוצר',
                    'עמוד אחד מסודר וקריא, בלי להתפרק',
                    'עברית מימין לשמאל או אנגלית משמאל לימין — מה שמתאים למשרה'
                ],
                cta: 'פתחו דוגמת הייטק וערכו אותה',
                quote: 'טיפ מהצוות: ליד כל פרויקט כתבו באיזו טכנולוגיה עבדתם, מה בניתם, ומה יצא מזה במספרים.',
                cite: 'צוות QuickCV'
            },
            en: {
                title: 'Hi-Tech Resume Templates | QuickCV',
                description: 'Hi-tech and software resume templates: ready Full-Stack and DevOps samples, a clean, readable layout (Word version recommended for ATS screening), a free preview and a clean download for 10 NIS for 30 days.',
                kicker: 'Hi-Tech & Engineering',
                h1: 'Hi-tech resumes that look interview-ready',
                lead: 'Pick a developer, DevOps, or product sample, swap in your own details, and download a sharp PDF in Hebrew or English. The layout stays clean and readable; for ATS screening, use the Word version.',
                bullets: [
                    'Samples for Full-Stack, DevOps, and product roles',
                    'Clean one-page structure',
                    'Hebrew RTL or English LTR'
                ],
                cta: 'Open a tech sample and make it yours',
                quote: 'Tip from the team: next to each project, name the stack, what you built, and what came out of it in numbers.',
                cite: 'QuickCV team'
            }
        },
        sales: {
            slug: 'sales',
            field: 'sales',
            example: 'navy',
            examples: ['navy', 'charcoal', 'wine'],
            he: {
                title: 'קורות חיים למכירות | QuickCV',
                description: 'קורות חיים לאנשי מכירות: דוגמאות עם יעדים, משפך ו-CRM, עריכה חיה, תצוגה חינם והורדה נקייה ב-10 ש״ח ל-30 יום.',
                kicker: 'מכירות ופיתוח עסקי',
                h1: 'קורות חיים למכירות שמציגים תוצאות',
                lead: 'טענו דוגמה מוכנה, שימו את המספרים שלכם — יעד, אחוז עמידה, גודל תיק — ותקבלו עמוד אחד שנראה רציני ועסקי, בלי להתחיל מדף ריק.',
                bullets: [
                    'דוגמאות למנהלי מכירות, B2B ומנהלי לקוחות',
                    'משפטים מוכנים על יעדים, CRM וסגירת עסקאות',
                    'עיצוב נקי וניהולי, מוכן להגשה היום'
                ],
                cta: 'פתחו דוגמת מכירות וערכו אותה',
                quote: 'טיפ מהצוות: יעד, אחוז עמידה וגודל תיק לקוחות משכנעים הרבה יותר מ"אחראי על מכירות".',
                cite: 'צוות QuickCV'
            },
            en: {
                title: 'Sales Resume Templates | QuickCV',
                description: 'Sales resume templates: ready samples with targets, funnel, and CRM, live editing, and a free preview and a clean download for 10 NIS for 30 days.',
                kicker: 'Sales & Business Development',
                h1: 'Sales resumes that show results',
                lead: 'Load a ready sample, drop in your own numbers — target, attainment, book size — and get a one-pager that looks serious, without starting from a blank page.',
                bullets: [
                    'Samples for sales managers, B2B, and accounts',
                    'Ready phrases on funnel, CRM, and KPIs',
                    'Executive look for fast applications'
                ],
                cta: 'Open a sales sample and make it yours',
                quote: 'Tip from the team: target, attainment, and book size convince far more than "responsible for sales."',
                cite: 'QuickCV team'
            }
        },
        students: {
            slug: 'students',
            field: 'student',
            example: 'intern',
            examples: ['intern', 'academic', 'compact'],
            he: {
                title: 'קורות חיים לסטודנטים | QuickCV',
                description: 'קורות חיים לסטודנטים ולבוגרים טריים: דוגמאות עם התמחות, פרויקטים מהלימודים ושירות צבאי, מוכנות לעריכה ולהגשה למשרה הראשונה.',
                kicker: 'סטודנטים ובוגרים',
                h1: 'קורות חיים למשרה ראשונה בלי דף ריק',
                lead: 'אין לכם עדיין ניסיון תעסוקתי? יש לכם פרויקטים, התמחות ושירות — וזה מספיק לעמוד אחד טוב. בחרו דוגמה, מלאו את שלכם והגישו בביטחון.',
                bullets: [
                    'דוגמת סטודנט ומתמחה מוכנה לעריכה',
                    'מקום לפרויקט גמר, האקאתון ועבודה חלקית',
                    'תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום — בלי מנוי'
                ],
                cta: 'פתחו דוגמת סטודנט וערכו אותה',
                quote: 'טיפ מהצוות: פרויקט גמר והתנדבות הם ניסיון לכל דבר. כתבו מה עשיתם ומה יצא מזה.',
                cite: 'צוות QuickCV'
            },
            en: {
                title: 'Student Resume Templates | QuickCV',
                description: 'Resume templates for students and new grads: samples with internships, coursework projects, and service, ready to edit and send for a first job.',
                kicker: 'Students & New Grads',
                h1: 'First-job resumes without a blank page',
                lead: 'No work history yet? Projects, internships, and service are enough for one strong page. Pick a sample, fill in yours, and apply with confidence.',
                bullets: [
                    'Student / intern sample ready to edit',
                    'Room for projects, hackathons, and part-time work',
                    'Free preview, clean download for 10 NIS for 30 days — no subscription'
                ],
                cta: 'Open a student sample and make it yours',
                quote: 'Tip from the team: final projects and volunteering are real experience. Say what you did and what came out of it.',
                cite: 'QuickCV team'
            }
        }
    };

    var ALIASES = {
        student: 'students',
        students: 'students',
        tech: 'tech',
        hiitech: 'tech',
        hightech: 'tech',
        'hi-tech': 'tech',
        hitech: 'tech',
        הייטק: 'tech',
        sales: 'sales',
        מכירות: 'sales',
        סטודנטים: 'students',
        intern: 'students'
    };

    function lang() {
        return global.QCCvLang === 'en' ? 'en' : 'he';
    }

    function localize(page) {
        if (!page) return null;
        var copy = page[lang()] || page.he || page;
        return Object.assign({}, page, copy);
    }

    function list() {
        return [localize(PAGES.tech), localize(PAGES.sales), localize(PAGES.students)];
    }

    function get(slug) {
        var key = ALIASES[String(slug || '').trim().toLowerCase()];
        return key ? localize(PAGES[key]) : null;
    }

    function fromPath(pathname) {
        var path = String(pathname || '').replace(/\/+$/, '') || '/';
        var match = path.match(/^\/(?:cv-templates|templates)\/([^/]+)$/i);
        if (!match) return null;
        try {
            return get(decodeURIComponent(match[1]));
        } catch {
            return get(match[1]);
        }
    }

    function refreshActive() {
        try {
            var page = fromPath(location.pathname);
            if (page && typeof global.renderSeoLanding === 'function') global.renderSeoLanding(page);
            else if (page && global.showSeoLanding) {
                /* keep meta in sync when language flips on a landing */
                if (typeof global.applySeoMeta === 'function') global.applySeoMeta(page);
            }
        } catch (err) { /* ignore */ }
    }

    global.QCLandings = {
        pages: PAGES,
        list: list,
        get: get,
        fromPath: fromPath,
        localize: localize,
        refreshActive: refreshActive
    };
})(window);

(function (global) {
    /** Core distinct templates only. Legacy IDs resolve via TEMPLATE_ALIASES. */
    var TEMPLATES = {
        premium: {
            title: "מנהלים",
            titleHe: "מנהלים",
            titleEn: "Executive Split",
            subHe: "יונתן כהן · סמנכ״ל תפעול",
            subEn: "Jonathan Cohen · VP Operations",
            thumb: "lay-premium",
            layout: "premium",
            skin: "",
            accent: "#4a4a4a",
            font: "Frank Ruhl Libre",
            bg: "bg-preview-white",
            field: "ops",
            preferredLang: "he",
            atsOptimized: true,
            supportsPhoto: true,
            category: "management",
            styleTags: ["executive","professional","minimal"],
            he: {
                name: "יונתן כהן",
                title: "סמנכ״ל תפעול",
                phone: "054-7788123",
                email: "yonatan.cohen@example.com",
                location: "הרצליה",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "סמנכ״ל תפעול עם 9 שנות ניסיון בניהול צוותים בכמה אתרים. אני אוהב סדר בתהליכים, מספרים ברורים וצוותים שיודעים בדיוק מה מצופה מהם.",
                experience: "2020 - נוכחי | NovaOps\nסמנכ״ל תפעול\n• הובלתי 65 עובדים בשלושה אתרים והעליתי את העמידה ב-SLA ל-97%.\n• בניתי תכנון רבעוני קבוע והורדתי עלויות תפעול ב-14%.\n• הכנסתי מדדי KPI שבועיים, והיעילות עלתה ב-20%.\n\n2016 - 2020 | Apex Logistics\nמנהל תפעול\n• ניהלתי את שרשרת האספקה וקיצרתי זמני אספקה ב-22%.\n• בניתי שגרות בקרה יומיות לצוותי השטח.",
                education: "2010 - 2014 | אוניברסיטת תל אביב\nתואר ראשון במנהל עסקים\n2018 | תוכנית מנהלים — INSEAD",
                military: "2007 - 2010 | קצין תכנון",
                skills: "ניהול תפעול, KPI, שרשרת אספקה, מנהיגות, Excel מתקדם",
                languages: "עברית (שפת אם), אנגלית (שוטפת), ערבית (בינונית)",
                references: ""
            },
            en: {
                name: "Jonathan Cohen",
                title: "VP Operations",
                phone: "054-7788123",
                email: "yonatan.cohen@example.com",
                location: "Herzliya",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "Senior operations leader with a track record of scaling multi-site teams, refining processes, and hitting growth targets. Known for clear priorities, calm leadership, and measurable results across large teams.",
                experience: "2020 - Present | NovaOps\nVP Operations\n• Led 65 people across three sites and lifted SLA to 97%.\n• Built quarterly planning rhythms and cut ops cost by 14%.\n• Rolled out KPI dashboards and raised efficiency by 20%.\n\n2016 - 2020 | Apex Logistics\nOperations Manager\n• Ran supply chain and improved delivery times by 22%.\n• Built daily control routines for field teams.",
                education: "2010 - 2014 | Tel Aviv University\nBA in Business Administration\n2018 | Executive program — INSEAD",
                military: "2007 - 2010 | Planning officer",
                skills: "Operations, KPIs, supply chain, leadership, advanced Excel",
                languages: "Hebrew (native), English (fluent), Arabic (intermediate)",
                references: ""
            }
        },
        charcoal: {
            title: "קלאסית נקייה",
            titleHe: "קלאסית נקייה",
            titleEn: "Clean Classic",
            subHe: "רועי • מנהל מוצר",
            subEn: "Roy • Product Manager",
            thumb: "lay-charcoal",
            layout: "charcoal",
            skin: "",
            accent: "#4c4c4c",
            font: "Rubik",
            bg: "bg-preview-white",
            field: "marketing",
            preferredLang: "en",
            atsOptimized: false,
            supportsPhoto: false,
            category: "creative",
            styleTags: ["professional"],
            he: {
                name: "רועי לוי",
                title: "מנהל מוצר",
                phone: "052-4455667",
                email: "roy.levi@example.com",
                location: "תל אביב",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "מנהל מוצר B2B. עובד צמוד עם פיתוח ושיווק, ומעדיף להחליט לפי מה שהמשתמשים עושים בפועל — לא לפי תחושת בטן.",
                experience: "2020 - נוכחי | הלקס דיגיטל\nמנהל מוצר\n• הובלתי את מפת הדרכים של מוצר B2B והשקתי 6 פיצ׳רים בשנה.\n• שיפרתי את ההמרה ב-18% בעבודה משותפת עם פיתוח ושיווק.\n\n2017 - 2020 | נובה סיסטמס\nרכז מוצר\n• אספתי דרישות מהלקוחות, כתבתי אפיון וליוויתי את הספרינטים עד ההשקה.",
                education: "2013 - 2017 | אוניברסיטת תל אביב\nתואר ראשון במנהל עסקים",
                military: "2010 - 2013 | קצין תכנון",
                skills: "ניהול מוצר, אפיון, Roadmap, SQL בסיסי, A/B Testing",
                languages: "עברית (שפת אם), אנגלית (שוטפת)",
                references: ""
            },
            en: {
                name: "Roy Levi",
                title: "Product Manager",
                phone: "052-4455667",
                email: "roy.levi@example.com",
                location: "Tel Aviv",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "Product manager with a record of shipping features, working with engineering and marketing, and measuring business results.",
                experience: "2020 - Present | Helix Digital\nProduct Manager\n• Led the B2B product roadmap and launched 6 features in a year.\n• Improved conversion by 18% with engineering and marketing.\n\n2017 - 2020 | Nova Systems\nProduct coordinator\n• Gathered requirements, wrote specs, and supported sprints.",
                education: "2013 - 2017 | Tel Aviv University\nBA in Business Administration",
                military: "2010 - 2013 | Planning officer",
                skills: "Product, specs, roadmap, basic SQL, A/B testing",
                languages: "Hebrew (native), English (fluent)",
                references: ""
            }
        },
        emerald: {
            title: "מודרנית עם תמונה",
            titleHe: "מודרנית עם תמונה",
            titleEn: "Modern with Photo",
            subHe: "נועה • שיווק ודיגיטל",
            subEn: "Noa • Marketing & Digital",
            thumb: "lay-emerald",
            layout: "navy",
            skin: "emerald",
            accent: "#31443b",
            font: "Heebo",
            bg: "bg-preview-white",
            field: "ops",
            preferredLang: "he",
            atsOptimized: false,
            supportsPhoto: true,
            category: "management",
            styleTags: ["professional"],
            he: {
                name: "נועה ברק",
                title: "מנהלת שיווק דיגיטלי",
                phone: "052-6677001",
                email: "noa.barak@example.com",
                location: "חיפה",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "מנהלת שיווק דיגיטלי. מתמחה בקמפיינים שמביאים לידים אמיתיים, לא רק קליקים יפים בדוח.",
                experience: "2021 - נוכחי | Verde Digital\nמנהלת שיווק דיגיטלי\n• בניתי קמפיינים בגוגל ובמטא והגדלתי לידים איכותיים ב-32%.\n• ניהלתי את תקציב המדיה ובדקתי ביצועים מול המכירות בכל שבוע.\n\n2017 - 2021 | Coastal Labs\nרכזת דיגיטל\n• ניהלתי את הרשתות והתוכן הממומן, והכנתי דוח ביצועים שבועי.",
                education: "2013 - 2017 | המכללה למנהל\nתואר ראשון בשיווק",
                military: "2010 - 2012 | קצינת שלישות",
                skills: "שיווק דיגיטלי, Google Ads, Meta, אנליטיקס, תוכן",
                languages: "עברית (שפת אם), אנגלית (גבוהה)",
                references: ""
            },
            en: {
                name: "Noa Barak",
                title: "Digital Marketing Manager",
                phone: "052-6677001",
                email: "noa.barak@example.com",
                location: "Haifa",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "Digital marketing manager with campaigns, leads, and brand growth.",
                experience: "2021 - Present | Verde Digital\nDigital Marketing Manager\n• Built Google and Meta campaigns and grew qualified leads 32%.\n• Owned media budget and weekly reporting with sales.\n\n2017 - 2021 | Coastal Labs\nDigital coordinator\n• Social, paid content, and weekly performance reports.",
                education: "2013 - 2017 | College of Management\nBA in Marketing",
                military: "2010 - 2012 | Personnel officer",
                skills: "Digital marketing, Google Ads, Meta, analytics, content",
                languages: "Hebrew (native), English (advanced)",
                references: ""
            }
        },
        simple: {
            title: "אקספרס",
            titleHe: "אקספרס",
            titleEn: "Clean Layout",
            subHe: "יעל שמעוני · מורה",
            subEn: "Yael Shimony · Teacher",
            thumb: "lay-simple",
            layout: "classic",
            skin: "",
            accent: "#1c1917",
            font: "Heebo",
            bg: "bg-preview-white",
            field: "edu",
            preferredLang: "he",
            atsOptimized: true,
            supportsPhoto: false,
            category: "minimal",
            styleTags: ["minimal","professional"],
            he: {
                name: "יעל שמעוני",
                title: "מורה ללשון ולספרות",
                phone: "052-4412270",
                email: "yael.shimony@example.com",
                location: "רחובות",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "מורה ללשון ולספרות, מחנכת כיתה. מאמינה שתלמיד שמבין למה הוא לומד — גם מצליח יותר.",
                experience: "2020 - נוכחי | תיכון גן רווה\nמורה ללשון ולספרות\n• בניתי מערכי שיעור לפי רמת הכיתה, ואחוזי ההצלחה בבגרות עלו.\n• מחנכת כיתה — עובדת בשיתוף מלא עם ההורים והצוות.\n\n2017 - 2020 | חטיבת ביניים אורט\nמורה לעברית\n• שילבתי כלים דיגיטליים בשיעורים ועקבתי אחרי ההתקדמות של כל תלמיד.",
                education: "2013 - 2017 | B.Ed. הוראת לשון\n2019 | תעודת הוראה לחטיבה עליונה",
                military: "2011 - 2013 | מש\"קית חינוך",
                skills: "הוראה, בניית מערכים, הנחיה, עבודת צוות, כלים דיגיטליים",
                languages: "עברית (שפת אם), אנגלית (גבוהה)",
                references: ""
            },
            en: {
                name: "Yael Shimony",
                title: "Hebrew Language Teacher",
                phone: "052-4412270",
                email: "yael.shimony@example.com",
                location: "Rehovot",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "Teacher experienced in language instruction, lesson design, and student support. Patient, organised, and trusted by students and parents alike.",
                experience: "2020 - Present | Gan Raveh High School\nLanguage and literature teacher\n• Designed lesson plans and raised matriculation pass rates.\n• Homeroom support and partnership with parents and staff.\n\n2017 - 2020 | Ort Middle School\nHebrew teacher\n• Used digital tools in class and tracked individual progress.",
                education: "2013 - 2017 | B.Ed. Language Education\n2019 | Upper-secondary teaching certificate",
                military: "2011 - 2013 | Education NCO",
                skills: "Teaching, lesson design, facilitation, teamwork, digital tools",
                languages: "Hebrew (native), English (advanced)",
                references: ""
            }
        },
        cobalt: {
            title: "פרופיל כחול",
            titleHe: "פרופיל כחול",
            titleEn: "Blue Profile",
            subHe: "דנה • מנהלת לקוחות",
            subEn: "Dana • Account Manager",
            thumb: "lay-cobalt",
            layout: "cobalt",
            skin: "",
            accent: "#2c4a7c",
            font: "Heebo",
            bg: "bg-preview-white",
            field: "sales",
            preferredLang: "he",
            atsOptimized: false,
            supportsPhoto: true,
            category: "modern",
            styleTags: ["professional","modern"],
            he: {
                name: "דנה אברהם",
                title: "מנהלת לקוחות B2B",
                phone: "052-7788012",
                email: "dana.avraham@example.com",
                location: "רעננה",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "מנהלת לקוחות B2B. הלקוחות שלי נשארים לאורך זמן כי אני זמינה, ישרה ולא נעלמת אחרי החתימה.",
                experience: "2021 - נוכחי | Orbit Solutions\nמנהלת לקוחות B2B\n• ניהלתי תיק של לקוחות גדולים והגדלתי הכנסות חוזרות ב-27%.\n• בניתי תהליך קליטה מסודר ללקוחות חדשים, והשימור עלה.\n\n2017 - 2021 | North Peak\nרכזת מכירות\n• ניהלתי את משפך הלידים וסגרתי עסקאות מול לקוחות בינוניים.",
                education: "2013 - 2017 | המרכז האקדמי פרס\nתואר ראשון במנהל עסקים\n2019 | קורס ניהול לקוחות — מכללת המי״ל",
                military: "2010 - 2012 | מש\"קית משאבי אנוש",
                skills: "ניהול לקוחות, CRM, מצגות, משא ומתן, Excel",
                languages: "עברית (שפת אם), אנגלית (שוטפת)",
                references: ""
            },
            en: {
                name: "Dana Avraham",
                title: "B2B Account Manager",
                phone: "052-7788012",
                email: "dana.avraham@example.com",
                location: "Ra'anana",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "Account manager experienced in long-term relationships, quota attainment, and B2B sales processes.",
                experience: "2021 - Present | Orbit Solutions\nB2B Account Manager\n• Owned a strategic book of business and grew recurring revenue 27%.\n• Built onboarding playbooks and improved retention.\n\n2017 - 2021 | North Peak\nSales coordinator\n• Managed the lead funnel and closed mid-market deals.",
                education: "2013 - 2017 | Peres Academic Center\nBA in Business Administration\n2019 | Account management course — MIL",
                military: "2010 - 2012 | HR NCO",
                skills: "Account management, CRM, presentations, negotiation, Excel",
                languages: "Hebrew (native), English (fluent)",
                references: ""
            }
        },
        signature: {
            title: "סיגנצ׳ר מקצועית",
            titleHe: "סיגנצ׳ר מקצועית",
            titleEn: "Signature Pro",
            subHe: "נועה לוי · מנהלת מוצר",
            subEn: "Noa Levi · Product Manager",
            thumb: "lay-signature",
            layout: "premium",
            skin: "signature",
            accent: "#0f766e",
            font: "Rubik",
            bg: "bg-preview-white",
            field: "tech",
            preferredLang: "he",
            atsOptimized: true,
            supportsPhoto: true,
            category: "management",
            styleTags: ["professional","modern","minimal"],
            he: {
                name: "נועה לוי",
                title: "מנהלת מוצר בכירה",
                phone: "052-1234567",
                email: "noa.levi@example.com",
                location: "תל אביב",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "מנהלת מוצר עם 7 שנות ניסיון במוצרי B2B, מהרעיון הראשון ועד ההשקה. עובדת צמוד עם פיתוח ועיצוב ומחליטה לפי נתונים.",
                experience: "2021 - נוכחי | CloudDesk\nמנהלת מוצר בכירה\n• הובלתי השקת מוצר ל-40,000 משתמשים והגדלתי הכנסות ב-32%.\n• קיצרתי זמן Onboarding ב-45% ושיפרתי שימור לקוחות ל-92%.\n\n2018 - 2021 | DataFlow\nמנהלת מוצר\n• ניהלתי מפת דרכים ל-3 צוותי פיתוח והשקתי 12 פיצ׳רים בשנה.\n• הגדלתי שימוש שבועי ב-58% אחרי מחקר משתמשים.\n\n2016 - 2018 | StartHub\nאנליסטית מוצר\n• בניתי דוחות KPI ל-200 לקוחות עסקיים.",
                education: "2012 - 2016 | אוניברסיטת תל אביב\nתואר ראשון במנהל עסקים ומערכות מידע",
                military: "2010 - 2012 | מדריכת מערכות מידע",
                skills: "ניהול מוצר, SQL, מחקר משתמשים, A/B Testing, מפות דרכים, Figma",
                languages: "עברית (שפת אם), אנגלית (שוטפת)",
                references: ""
            },
            en: {
                name: "Noa Levi",
                title: "Senior Product Manager",
                phone: "052-1234567",
                email: "noa.levi@example.com",
                location: "Tel Aviv",
                linkedin: "linkedin.com/in/noa-cohen",
                summary: "Product manager with 7 years leading B2B products from idea to launch, partnering with engineering and design, and making data-driven decisions.",
                experience: "2021 - Present | CloudDesk\nSenior Product Manager\n• Led a product launch to 40,000 users and grew revenue 32%.\n• Cut onboarding time 45% and improved retention to 92%.\n\n2018 - 2021 | DataFlow\nProduct Manager\n• Owned the roadmap for 3 engineering teams, shipping 12 features a year.\n• Grew weekly usage 58% through user research.\n\n2016 - 2018 | StartHub\nProduct Analyst\n• Built KPI dashboards for 200 business clients.",
                education: "2012 - 2016 | Tel Aviv University\nBA Business Administration & Information Systems",
                military: "2010 - 2012 | Information systems instructor",
                skills: "Product management, SQL, user research, A/B testing, roadmaps, Figma",
                languages: "Hebrew (native), English (fluent)",
                references: ""
            }
        }

    };

    var ORDER = ["signature","premium","charcoal","emerald","simple","cobalt"];

    var TEMPLATE_ALIASES = {
        "midnight": "emerald",
        "navy": "emerald",
        "petra": "emerald",
        "dev-navy": "emerald",
        "ops-midnight": "emerald",
        "espresso": "charcoal",
        "sage": "charcoal",
        "slate": "charcoal",
        "wine": "charcoal",
        "forest": "charcoal",
        "product-slate": "charcoal",
        "consult-forest": "charcoal",
        "marketing-wine": "charcoal",
        "azure": "charcoal",
        "mint": "charcoal",
        "blush": "charcoal",
        "terracotta": "charcoal",
        "cream": "charcoal",
        "clinic": "charcoal",
        "europass": "charcoal",
        "sales-azure": "charcoal",
        "entry-mint": "charcoal",
        "hr-blush": "charcoal",
        "designer-terra": "charcoal",
        "sand": "charcoal",
        "split": "charcoal",
        "teal-sidebar": "charcoal",
        "creative-split": "charcoal",
        "sales": "charcoal",
        "tech": "charcoal",
        "marketing": "charcoal",
        "ink": "simple",
        "harvard": "simple",
        "compact": "simple",
        "intern": "simple",
        "academic": "simple",
        "pearl": "simple",
        "swiss": "simple",
        "ivory": "simple",
        "gold": "simple",
        "ink-exec": "simple",
        "student-modern": "simple",
        "entry-clean": "simple",
        "heebo-ats": "simple",
        "assistant-ats": "simple",
        "rubik-pro": "simple",
        "finance-ats": "simple",
        "legal-ats": "simple",
        "health-ats": "simple",
        "student-ats": "simple",
        "mgmt-ats": "simple",
        "nurse-clean": "simple",
        "grad-compact": "simple",
        "bank-gold": "simple"
    };

    function resolveTemplateId(id) {
        id = String(id || "").trim();
        if (TEMPLATE_ALIASES[id]) id = TEMPLATE_ALIASES[id];
        if (TEMPLATES[id]) return id;
        return ORDER[0] || "premium";
    }

    Object.keys(TEMPLATES).forEach(function (id) {
        var t = TEMPLATES[id];
        t.id = id;
        if (typeof t.atsOptimized !== "boolean") t.atsOptimized = id === "simple" || id === "premium";
        if (!t.category) {
            t.category = id === "simple" ? "minimal" : id === "premium" ? "management" : id === "emerald" ? "modern" : "management";
        }
        if (!t.styleTags) t.styleTags = t.atsOptimized ? ["minimal", "professional"] : ["professional"];
        if (!t.colorPalette) {
            t.colorPalette = { primary: t.accent || "#1c1917", secondary: t.accent || "#1c1917", text: "#1c1917", background: "#ffffff" };
        }
        if (!t.fontPairing) t.fontPairing = t.font || "Heebo";
        if (!t.layoutStyle) {
            t.layoutStyle = (t.layout === "sidebar" || t.layout === "charcoal" || t.layout === "navy" || t.layout === "premium" || t.layout === "cobalt")
                ? "two-column-left"
                : t.layout === "split" ? "two-column-right"
                : (t.layout === "azure" || t.layout === "executive" || t.layout === "modern") ? "header-accent"
                : "single-column";
        }
        if (typeof t.supportsPhoto !== "boolean") {
            t.supportsPhoto = t.layout === "premium" || t.layout === "navy" || t.layout === "cobalt";
        }
    });

    global.QCTemplates = TEMPLATES;
    global.QCTemplateOrder = ORDER;
    global.QCTemplateAliases = TEMPLATE_ALIASES;
    global.QCResolveTemplateId = resolveTemplateId;
})(window);

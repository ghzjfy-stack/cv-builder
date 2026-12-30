/** QuickCV Canva-style template library — source of truth for QCTemplates */

export type TemplateCategory =
  | "hi-tech"
  | "management"
  | "creative"
  | "students"
  | "entry"
  | "academic"
  | "sales"
  | "healthcare"
  | "finance"
  | "minimal"
  | "modern";

export type StyleTag =
  | "minimal"
  | "colorful"
  | "professional"
  | "creative"
  | "executive"
  | "modern";

export type LayoutStyle =
  | "classic"
  | "sidebar"
  | "split"
  | "minimal"
  | "executive"
  | "modern"
  | "compact"
  | "charcoal"
  | "azure"
  | "navy"
  | "premium"
  | "cobalt";

export type SamplePack = {
  name: string;
  title: string;
  phone: string;
  email: string;
  location: string;
  linkedin: string;
  summary: string;
  experience: string;
  education: string;
  military: string;
  skills: string;
  languages: string;
  references?: string;
};

export type ColorPalette = {
  primary: string;
  secondary: string;
  text: string;
  background: string;
};

export type CvTemplate = {
  id: string;
  name: string;
  title: string;
  titleHe: string;
  titleEn: string;
  subHe: string;
  subEn: string;
  category: TemplateCategory;
  categories?: TemplateCategory[];
  styleTags: StyleTag[];
  layout: LayoutStyle;
  /** structural hint for UI copy */
  layoutStyle: "single-column" | "two-column-left" | "two-column-right" | "header-accent";
  colorPalette: ColorPalette;
  fontPairing: string;
  font: string;
  accent: string;
  skin: string;
  bg: string;
  thumb: string;
  field: string;
  preferredLang: "he" | "en";
  atsOptimized: boolean;
  /** Whether the live CV layout renders a user profile photo. */
  supportsPhoto: boolean;
  he: SamplePack;
  en: SamplePack;
};

type Seed = {
  id: string;
  titleHe: string;
  titleEn: string;
  category: TemplateCategory;
  styleTags: StyleTag[];
  layout: LayoutStyle;
  layoutStyle: CvTemplate["layoutStyle"];
  accent: string;
  secondary?: string;
  text?: string;
  background?: string;
  font: string;
  skin?: string;
  bg?: string;
  thumb: string;
  field: string;
  preferredLang?: "he" | "en";
  atsOptimized: boolean;
  supportsPhoto?: boolean;
  pack: "signature" | "tech" | "sales" | "mgmt" | "creative" | "student" | "entry" | "academic" | "cs" | "finance" | "health" | "ops" | "legal";
  subHe: string;
  subEn: string;
};

const PACKS: Record<Seed["pack"], { he: SamplePack; en: SamplePack }> = {
  signature: {
    "he": {
      "name": "נועה לוי",
      "title": "מנהלת מוצר בכירה",
      "phone": "052-1234567",
      "email": "noa.levi@example.com",
      "location": "תל אביב",
      "linkedin": "linkedin.com/in/noalevi",
      "summary": "מנהלת מוצר עם 7 שנות ניסיון במוצרי B2B, מהרעיון הראשון ועד ההשקה. עובדת צמוד עם פיתוח ועיצוב ומחליטה לפי נתונים.",
      "experience": "2021 - נוכחי | CloudDesk\nמנהלת מוצר בכירה\n• הובלתי השקת מוצר ל-40,000 משתמשים והגדלתי הכנסות ב-32%.\n• קיצרתי זמן Onboarding ב-45% ושיפרתי שימור לקוחות ל-92%.\n\n2018 - 2021 | DataFlow\nמנהלת מוצר\n• ניהלתי מפת דרכים ל-3 צוותי פיתוח והשקתי 12 פיצ׳רים בשנה.\n• הגדלתי שימוש שבועי ב-58% אחרי מחקר משתמשים.\n\n2016 - 2018 | StartHub\nאנליסטית מוצר\n• בניתי דוחות KPI ל-200 לקוחות עסקיים.",
      "education": "2012 - 2016 | אוניברסיטת תל אביב\nתואר ראשון במנהל עסקים ומערכות מידע",
      "military": "2010 - 2012 | מדריכת מערכות מידע",
      "skills": "ניהול מוצר, SQL, מחקר משתמשים, A/B Testing, מפות דרכים, Figma",
      "languages": "עברית (שפת אם), אנגלית (שוטפת)",
      "references": ""
    },
    "en": {
      "name": "Noa Levi",
      "title": "Senior Product Manager",
      "phone": "052-1234567",
      "email": "noa.levi@example.com",
      "location": "Tel Aviv",
      "linkedin": "linkedin.com/in/noalevi",
      "summary": "Product manager with 7 years leading B2B products from idea to launch, partnering with engineering and design, and making data-driven decisions.",
      "experience": "2021 - Present | CloudDesk\nSenior Product Manager\n• Led a product launch to 40,000 users and grew revenue 32%.\n• Cut onboarding time 45% and improved retention to 92%.\n\n2018 - 2021 | DataFlow\nProduct Manager\n• Owned the roadmap for 3 engineering teams, shipping 12 features a year.\n• Grew weekly usage 58% through user research.\n\n2016 - 2018 | StartHub\nProduct Analyst\n• Built KPI dashboards for 200 business clients.",
      "education": "2012 - 2016 | Tel Aviv University\nBA Business Administration & Information Systems",
      "military": "2010 - 2012 | Information systems instructor",
      "skills": "Product management, SQL, user research, A/B testing, roadmaps, Figma",
      "languages": "Hebrew (native), English (fluent)",
      "references": ""
    }
  },
  tech: {
    he: {
      name: "אלון כץ",
      title: "מפתח Full-Stack",
      phone: "050-1122334",
      email: "alon.katz@example.com",
      location: "תל אביב",
      linkedin: "linkedin.com/in/alonkatz",
      summary: "מפתח Full-Stack עם כתיבה נקייה, בדיקות וארכיטקטורה פשוטה. מתאים להגשה במערכות גיוס ובדיקת עיניים.",
      experience:
        "2022 - נוכחי | Helix Systems\nמפתח Full-Stack\n• פיתוח שירותי Backend ב-Go ו-PostgreSQL.\n• הפחתתי תקלות ייצור עם בדיקות וניטור.\n\n2019 - 2022 | Pixel Forge\nמפתח\n• תחזוקת קוד קיים והעברת מודולים לשירותים.",
      education: "2015 - 2019 | אוניברסיטת בן-גוריון\nB.Sc הנדסת תוכנה",
      military: "2012 - 2015 | מפתח ביחידת מודיעין",
      skills: "Go, PostgreSQL, Docker, Git, בדיקות",
      languages: "עברית (שפת אם), אנגלית (טכנית)",
    },
    en: {
      name: "Alon Katz",
      title: "Full-Stack Developer",
      phone: "050-1122334",
      email: "alon.katz@example.com",
      location: "Tel Aviv",
      linkedin: "linkedin.com/in/alonkatz",
      summary: "Software engineer focused on clean code, tests, and simple architecture.",
      experience:
        "2022 - Present | Helix Systems\nSoftware Engineer\n• Built backend services in Go and PostgreSQL.\n• Reduced production incidents with tests and monitoring.\n\n2019 - 2022 | Pixel Forge\nDeveloper\n• Maintained legacy code and extracted services.",
      education: "2015 - 2019 | Ben-Gurion University\nB.Sc. Software Engineering",
      military: "2012 - 2015 | Intelligence-unit developer",
      skills: "Go, PostgreSQL, Docker, Git, testing",
      languages: "Hebrew (native), English (technical)",
    },
  },
  sales: {
    he: {
      name: "נועה כהן",
      title: "מנהלת מכירות ארצית",
      phone: "052-5550188",
      email: "noa.cohen@example.com",
      location: "הרצליה",
      linkedin: "linkedin.com/in/noacohen",
      summary: "מנהלת מכירות עם 8 שנות ניסיון בהובלת צוותים, בניית משפך מכירות והגדלת מחזור.",
      experience:
        "2021 - נוכחי | Verde Commerce\nמנהלת מכירות ארצית\n• הגדלת מחזור שנתי ב-35% תוך בניית צוות של 12 נציגים.\n• הטמעת CRM ומעקב KPI שבועי.\n\n2018 - 2021 | Shoreline B2B\nמנהלת לקוחות עסקיים\n• סגירת עסקאות מורכבות ושימור לקוחות אסטרטגיים.",
      education: "2014 - 2017 | המרכז הבינתחומי\nתואר ראשון במנהל עסקים",
      military: "2011 - 2013 | קצינת הדרכה",
      skills: "ניהול צוותים, CRM, משא ומתן, Excel, יעדי מכירות",
      languages: "עברית (שפת אם), אנגלית (שוטפת)",
    },
    en: {
      name: "Noa Cohen",
      title: "National Sales Manager",
      phone: "052-5550188",
      email: "noa.cohen@example.com",
      location: "Herzliya",
      linkedin: "linkedin.com/in/noacohen",
      summary: "Sales manager with 8 years leading teams, pipelines, and revenue growth.",
      experience:
        "2021 - Present | Verde Commerce\nNational Sales Manager\n• Grew annual revenue 35% while building a team of 12.\n• Rolled out CRM and weekly KPI reviews.\n\n2018 - 2021 | Shoreline B2B\nAccount Manager\n• Closed complex deals and retained strategic clients.",
      education: "2014 - 2017 | Reichman University\nBA in Business Administration",
      military: "2011 - 2013 | Training officer",
      skills: "Team leadership, CRM, negotiation, Excel, sales targets",
      languages: "Hebrew (native), English (fluent)",
    },
  },
  mgmt: {
    he: {
      name: "רועי נחום",
      title: "מנהל תפעול",
      phone: "054-3311220",
      email: "roy.nahum@example.com",
      location: "פתח תקווה",
      linkedin: "linkedin.com/in/roynahum",
      summary: "מנהל תפעול עם ניסיון בשרשרת אספקה, SLA וצוותים בשטח.",
      experience:
        "2019 - נוכחי | LogiPath\nמנהל תפעול\n• שיפור עמידה ב-SLA מ-82% ל-96% תוך שנה.\n• ניהול 40 עובדים בשלושה אתרים.\n\n2015 - 2019 | Retail Hub\nמנהל לוגיסטיקה\n• תכנון מלאי וספקים לחברה קמעונאית.",
      education: "2011 - 2015 | המכללה האקדמית ספיר\nתואר ראשון בלוגיסטיקה",
      military: "2008 - 2011 | קצין לוגיסטיקה",
      skills: "SLA, שרשרת אספקה, ניהול אתרים, Excel, תכנון כוח אדם",
      languages: "עברית (שפת אם), אנגלית (מקצועית)",
    },
    en: {
      name: "Roy Nahum",
      title: "Operations Director",
      phone: "054-3311220",
      email: "roy.nahum@example.com",
      location: "Petah Tikva",
      linkedin: "linkedin.com/in/roynahum",
      summary: "Operations leader with supply-chain, SLA, and field-team experience.",
      experience:
        "2019 - Present | LogiPath\nOperations Director\n• Lifted SLA from 82% to 96% within a year.\n• Led 40 people across three sites.\n\n2015 - 2019 | Retail Hub\nLogistics Manager\n• Inventory and vendor planning for a retail company.",
      education: "2011 - 2015 | Sapir Academic College\nBA in Logistics",
      military: "2008 - 2011 | Logistics officer",
      skills: "SLA, supply chain, site management, Excel, workforce planning",
      languages: "Hebrew (native), English (professional)",
    },
  },
  creative: {
    he: {
      name: "ליאור חדד",
      title: "מעצבת UX / UI",
      phone: "050-9988771",
      email: "lior.hadad@example.com",
      location: "תל אביב",
      linkedin: "linkedin.com/in/liorhadad",
      summary: "מעצבת מוצר עם דגש על מחקר, מערכות עיצוב ומסכים נקיים להגשה מקצועית.",
      experience:
        "2021 - נוכחי | Nimbus Studio\nמעצבת UX\n• עיצוב מסכי ליבה למוצר B2B והעלאת השלמת משימה ב-22%.\n• בניית Design System משותף עם הפיתוח.\n\n2018 - 2021 | Brightline\nמעצבת UI\n• דשבורדים, מצגות לקוח וספריית קומפוננטות.",
      education: "2014 - 2018 | שנקר\nB.Des עיצוב תקשורת חזותית",
      military: "2011 - 2013 | מעצבת גרפית ביחידה",
      skills: "Figma, מחקר משתמשים, Design Systems, פרוטוטייפ, הנגשה",
      languages: "עברית (שפת אם), אנגלית (גבוהה)",
    },
    en: {
      name: "Lior Hadad",
      title: "UX / UI Designer",
      phone: "050-9988771",
      email: "lior.hadad@example.com",
      location: "Tel Aviv",
      linkedin: "linkedin.com/in/liorhadad",
      summary: "Product designer focused on research, design systems, and clean delivery.",
      experience:
        "2021 - Present | Nimbus Studio\nUX Designer\n• Designed core B2B flows and lifted task completion 22%.\n• Built a shared design system with engineering.\n\n2018 - 2021 | Brightline\nUI Designer\n• Dashboards, client decks, and a component library.",
      education: "2014 - 2018 | Shenkar\nB.Des Visual Communication",
      military: "2011 - 2013 | Unit graphic designer",
      skills: "Figma, user research, design systems, prototyping, accessibility",
      languages: "Hebrew (native), English (advanced)",
    },
  },
  student: {
    he: {
      name: "מאיה רוזן",
      title: "סטודנטית למדעי המחשב · מחפשת התמחות",
      phone: "050-6677881",
      email: "maya.rosen@example.com",
      location: "ראשון לציון",
      linkedin: "linkedin.com/in/mayarosen",
      summary: "סטודנטית שנה ג' עם פרויקטי קורס, האקאתון וניסיון ראשון בפיתוח במשרה חלקית.",
      experience:
        "2024 - נוכחי | Campus Labs\nמתמחה פיתוח (חלקי)\n• בניית דפי פנימיים ב-React ותיקוני באגים בליווי מנטור.\n• כתיבת בדיקות בסיסיות ותיעוד.\n\n2023 | האקאתון Technion\nמשתתפת\n• אב-טיפוס לכלי סיכום שיעורים ב-48 שעות.",
      education: "2022 - נוכחי | אוניברסיטת תל אביב\nB.Sc מדעי המחשב (שנה ג')",
      military: "2019 - 2021 | מש\"קית תקשוב",
      skills: "JavaScript, Python, Git, HTML/CSS, עבודת צוות",
      languages: "עברית (שפת אם), אנגלית (גבוהה)",
    },
    en: {
      name: "Maya Rosen",
      title: "Computer Science student · Seeking internship",
      phone: "050-6677881",
      email: "maya.rosen@example.com",
      location: "Rishon LeZion",
      linkedin: "linkedin.com/in/mayarosen",
      summary: "Third-year student with course projects, a hackathon, and part-time development experience.",
      experience:
        "2024 - Present | Campus Labs\nSoftware intern (part-time)\n• Built internal React pages and fixed bugs with a mentor.\n• Wrote basic tests and documentation.\n\n2023 | Technion Hackathon\nParticipant\n• Prototype for a lecture-summary tool in 48 hours.",
      education: "2022 - Present | Tel Aviv University\nB.Sc. Computer Science (year 3)",
      military: "2019 - 2021 | Communications NCO",
      skills: "JavaScript, Python, Git, HTML/CSS, teamwork",
      languages: "Hebrew (native), English (advanced)",
    },
  },
  entry: {
    he: {
      name: "יואב שמש",
      title: "נציג שירות לקוחות",
      phone: "053-4411220",
      email: "yoav.shemesh@example.com",
      location: "אשדוד",
      linkedin: "linkedin.com/in/yoavshemesh",
      summary: "נציג שירות עם אוריינטציה ללקוח, עבודה תחת לחץ ולמידה מהירה — מתאים למשרת כניסה.",
      experience:
        "2024 - נוכחי | Softline Retail\nנציג שירות\n• טיפול ב-40 פניות ביום ושמירה על CSAT גבוה.\n• תיעוד תקלות והעברה מסודרת לצוות הטכני.\n\n2023 | קמעונאות מקומית\nמוכר\n• שירות פנים אל פנים ומכירה משלימה.",
      education: "2021 - 2024 | מכללת אשקלון\nלימודי תעודה בניהול",
      military: "2018 - 2021 | מש\"ק שלישות",
      skills: "שירות לקוחות, CRM, תקשורת, Excel בסיסי, עבודת צוות",
      languages: "עברית (שפת אם), אנגלית (בינונית)",
    },
    en: {
      name: "Yoav Shemesh",
      title: "Customer Service Representative",
      phone: "053-4411220",
      email: "yoav.shemesh@example.com",
      location: "Ashdod",
      linkedin: "linkedin.com/in/yoavshemesh",
      summary: "Service-minded representative with calm under pressure — built for entry-level roles.",
      experience:
        "2024 - Present | Softline Retail\nService representative\n• Handled 40 tickets a day with strong CSAT.\n• Documented issues and handed off cleanly to tech.\n\n2023 | Local retail\nSales associate\n• In-person service and add-on sales.",
      education: "2021 - 2024 | Ashkelon College\nManagement certificate",
      military: "2018 - 2021 | Personnel NCO",
      skills: "Customer service, CRM, communication, basic Excel, teamwork",
      languages: "Hebrew (native), English (intermediate)",
    },
  },
  academic: {
    he: {
      name: "ד\"ר עדי נחום",
      title: "חוקרת · מדעי החברה",
      phone: "052-3304411",
      email: "adi.nahum@example.com",
      location: "ירושלים",
      linkedin: "linkedin.com/in/adinahum",
      summary: "חוקרת עם ניסיון בהוראה אקדמית, פרסומים שפיטים וניהול מענק מחקר.",
      experience:
        "2021 - נוכחי | האוניברסיטה העברית\nעמיתת מחקר והוראה\n• הוראת שני קורסי מבוא והנחיית סמינר תואר ראשון.\n• פרסום שני מאמרים שפיטים וניהול מענק פנימי.\n\n2018 - 2021 | אוניברסיטת בן-גוריון\nדוקטורנטית\n• מחקר כמותי, איסוף נתונים וכתיבה אקדמית.",
      education: "2018 - 2021 | אוניברסיטת בן-גוריון\nPh.D. מדעי החברה\n2015 - 2018 | האוניברסיטה העברית\nM.A. סוציולוגיה",
      military: "2010 - 2012 | קצינת הדרכה",
      skills: "הוראה, מחקר כמותי, כתיבה אקדמית, SPSS, הנחיית סטודנטים",
      languages: "עברית (שפת אם), אנגלית אקדמית",
    },
    en: {
      name: "Dr. Adi Nahum",
      title: "Researcher · Social Sciences",
      phone: "052-3304411",
      email: "adi.nahum@example.com",
      location: "Jerusalem",
      linkedin: "linkedin.com/in/adinahum",
      summary: "Researcher with teaching, peer-reviewed publications, and grant management.",
      experience:
        "2021 - Present | Hebrew University\nResearch and teaching fellow\n• Taught two intro courses and advised an undergraduate seminar.\n• Published two peer-reviewed papers and managed an internal grant.\n\n2018 - 2021 | Ben-Gurion University\nPh.D. candidate\n• Quantitative research, data collection, and academic writing.",
      education: "2018 - 2021 | Ben-Gurion University\nPh.D. Social Sciences\n2015 - 2018 | Hebrew University\nM.A. Sociology",
      military: "2010 - 2012 | Training officer",
      skills: "Teaching, quantitative research, academic writing, SPSS, student advising",
      languages: "Hebrew (native), academic English",
    },
  },
  cs: {
    he: {
      name: "עומר חדד",
      title: "מנהל הצלחת לקוח",
      phone: "054-2201188",
      email: "omer.hadad@example.com",
      location: "גבעתיים",
      linkedin: "linkedin.com/in/omerhadad",
      summary: "מנהל הצלחת לקוח עם דגש על שימור, הרחבת חשבון וטיפול בפניות מורכבות ב-SaaS.",
      experience:
        "2021 - נוכחי | Folia Cloud\nמנהל הצלחת לקוח\n• שימור 96% בתיק של 40 חשבונות והרחבת ARR ב-18%.\n• בניית תהליך קליטה ומעקב SLA מול התמיכה.\n\n2018 - 2021 | Helpdesk Pro\nנציג בכיר\n• טיפול בפניות מורכבות והדרכת נציגים חדשים.",
      education: "2014 - 2018 | האוניברסיטה הפתוחה\nתואר ראשון בניהול",
      military: "2011 - 2014 | מש\"ק שלישות",
      skills: "הצלחת לקוח, CRM, SLA, תקשורת בינאישית, Zendesk",
      languages: "עברית (שפת אם), אנגלית (שוטפת)",
    },
    en: {
      name: "Omer Hadad",
      title: "Customer Success Manager",
      phone: "054-2201188",
      email: "omer.hadad@example.com",
      location: "Givatayim",
      linkedin: "linkedin.com/in/omerhadad",
      summary: "Customer success manager focused on retention and complex SaaS support.",
      experience:
        "2021 - Present | Folia Cloud\nCustomer Success Manager\n• Held 96% retention across 40 accounts and grew ARR 18%.\n• Built onboarding and SLA tracking with support.\n\n2018 - 2021 | Helpdesk Pro\nSenior support specialist\n• Handled complex tickets and trained new agents.",
      education: "2014 - 2018 | Open University\nBA in Management",
      military: "2011 - 2014 | Personnel NCO",
      skills: "Customer success, CRM, SLA, communication, Zendesk",
      languages: "Hebrew (native), English (fluent)",
    },
  },
  finance: {
    he: {
      name: "תמר אברהם",
      title: "מנהלת כספים",
      phone: "053-2203344",
      email: "tamar.a@example.com",
      location: "רמת גן",
      linkedin: "linkedin.com/in/tamarabraham",
      summary: "מנהלת כספים עם ניסיון בתקציב, בקרה ודוחות להנהלה בחברות צומחות.",
      experience:
        "2020 - נוכחי | Northwind Finance\nמנהלת כספים\n• בניית תקציב שנתי ומעקב שוטף מול יחידות העסק.\n• שיפור תזרים ודיווח ברור לדירקטוריון.\n\n2016 - 2020 | Apex Holdings\nחשבת\n• סגירות חודשיות, ספקים ומשכורות.",
      education: "2012 - 2016 | המכללה למנהל\nתואר ראשון בכלכלה וחשבונאות",
      military: "2009 - 2011 | פקידת שלישות",
      skills: "Excel מתקדם, תקציב, בקרה, SAP, דוחות הנהלה",
      languages: "עברית (שפת אם), אנגלית (מקצועית)",
    },
    en: {
      name: "Tamar Abraham",
      title: "Finance Manager",
      phone: "053-2203344",
      email: "tamar.a@example.com",
      location: "Ramat Gan",
      linkedin: "linkedin.com/in/tamarabraham",
      summary: "Finance manager with budgeting, controls, and leadership reporting.",
      experience:
        "2020 - Present | Northwind Finance\nFinance Manager\n• Built the annual budget and tracked units against plan.\n• Improved cash flow and board reporting.\n\n2016 - 2020 | Apex Holdings\nAccountant\n• Month-end close, vendors, and payroll.",
      education: "2012 - 2016 | College of Management\nBA in Economics and Accounting",
      military: "2009 - 2011 | Personnel clerk",
      skills: "Advanced Excel, budgeting, controls, SAP, board reporting",
      languages: "Hebrew (native), English (professional)",
    },
  },
  health: {
    he: {
      name: "יעל מזרחי",
      title: "אחות מוסמכת · מחלקה פנימית",
      phone: "052-3344556",
      email: "yael.mizrahi@example.com",
      location: "פתח תקווה",
      linkedin: "linkedin.com/in/yaelmizrahi",
      summary: "אחות מוסמכת עם ניסיון במחלקה פנימית, תיעוד קליני וליווי מטופלים.",
      experience:
        "2020 - נוכחי | בית חולים בילינסון\nאחות מוסמכת\n• טיפול ב-12–14 מטופלים במשמרת ותיעוד מדויק ב-EMR.\n• הדרכת מטופלים ומשפחות לשחרור בטוח.\n\n2017 - 2020 | קופת חולים כללית\nאחות בקהילה\n• חיסונים, מעקב כרוני ותיאום עם רופאי משפחה.",
      education: "2013 - 2017 | אוניברסיטת תל אביב\nB.S.N סיעוד",
      military: "2010 - 2012 | חובשת",
      skills: "סיעוד, EMR, ACLS, תקשורת עם מטופלים, עבודת צוות",
      languages: "עברית (שפת אם), אנגלית (מקצועית), ערבית (בסיסית)",
    },
    en: {
      name: "Yael Mizrahi",
      title: "Registered Nurse · Internal Medicine",
      phone: "052-3344556",
      email: "yael.mizrahi@example.com",
      location: "Petah Tikva",
      linkedin: "linkedin.com/in/yaelmizrahi",
      summary: "Registered nurse with internal-medicine and patient-education experience.",
      experience:
        "2020 - Present | Beilinson Hospital\nRegistered Nurse\n• Cared for 12–14 patients per shift with accurate EMR notes.\n• Educated patients and families for safe discharge.\n\n2017 - 2020 | Clalit Health Services\nCommunity nurse\n• Vaccinations, chronic follow-up, and coordination with family doctors.",
      education: "2013 - 2017 | Tel Aviv University\nB.S.N. Nursing",
      military: "2010 - 2012 | Combat medic",
      skills: "Nursing, EMR, ACLS, patient communication, teamwork",
      languages: "Hebrew (native), English (professional), Arabic (basic)",
    },
  },
  ops: {
    he: {
      name: "אלון מזרחי",
      title: "סמנכ\"ל תפעול",
      phone: "054-2203344",
      email: "alon.mizrahi@example.com",
      location: "הרצליה",
      linkedin: "linkedin.com/in/alonmizrahi",
      summary: "מנהל תפעול עם ניסיון בהובלת צמיחה, ייעול תהליכים ודיווח להנהלה.",
      experience:
        "2019 - נוכחי | Apex Operations\nסמנכ\"ל תפעול\n• בניית תוכנית תפעול שנתית והורדת עלות יחידה ב-14%.\n• ניהול 90 עובדים בשלושה אתרים.\n\n2015 - 2019 | Harbor Group\nמנהל תפעול\n• שיפור SLA, מלאי וקשרי ספקים.",
      education: "2011 - 2015 | אוניברסיטת תל אביב\nMBA\n2007 - 2011 | הטכניון\nB.Sc הנדסת תעשייה",
      military: "2004 - 2007 | קצין לוגיסטיקה",
      skills: "P&L, KPI, שרשרת אספקה, ניהול אתרים, דיווח דירקטוריון",
      languages: "עברית (שפת אם), אנגלית (שוטפת)",
    },
    en: {
      name: "Alon Mizrahi",
      title: "VP of Operations",
      phone: "054-2203344",
      email: "alon.mizrahi@example.com",
      location: "Herzliya",
      linkedin: "linkedin.com/in/alonmizrahi",
      summary: "Operations executive focused on growth, process discipline, and board-ready reporting.",
      experience:
        "2019 - Present | Apex Operations\nVP of Operations\n• Built the annual operating plan and cut unit cost 14%.\n• Led 90 people across three sites.\n\n2015 - 2019 | Harbor Group\nOperations Director\n• Improved SLA, inventory, and vendor relationships.",
      education: "2011 - 2015 | Tel Aviv University\nMBA\n2007 - 2011 | Technion\nB.Sc. Industrial Engineering",
      military: "2004 - 2007 | Logistics officer",
      skills: "P&L, KPIs, supply chain, site leadership, board reporting",
      languages: "Hebrew (native), English (fluent)",
    },
  },
  legal: {
    he: {
      name: "קרן אזולאי",
      title: "עורכת דין מסחרי",
      phone: "050-3344556",
      email: "keren.azulay@example.com",
      location: "תל אביב",
      linkedin: "linkedin.com/in/kerenazulay",
      summary: "עורכת דין מסחרי עם ניסיון בחוזים, ליווי עסקאות ומשא ומתן.",
      experience:
        "2018 - נוכחי | משרד אזולאי ושות'\nעורכת דין\n• ליווי עסקאות רכישה וניסוח הסכמים מסחריים.\n• משא ומתן מול ספקים ולקוחות אסטרטגיים.\n\n2015 - 2018 | משרד גולן\nמתמחה ועורכת דין זוטרה\n• מחקר משפטי וליווי התדיינויות.",
      education: "2011 - 2015 | אוניברסיטת תל אביב\nLL.B משפטים",
      military: "2008 - 2010 | קצינת שלישות",
      skills: "חוזים, עסקאות, מחקר משפטי, משא ומתן, עברית משפטית",
      languages: "עברית (שפת אם), אנגלית משפטית",
    },
    en: {
      name: "Keren Azulay",
      title: "Commercial Attorney",
      phone: "050-3344556",
      email: "keren.azulay@example.com",
      location: "Tel Aviv",
      linkedin: "linkedin.com/in/kerenazulay",
      summary: "Commercial attorney with contracts, deal support, and negotiation experience.",
      experience:
        "2018 - Present | Azulay & Co.\nAssociate\n• Supported acquisitions and drafted commercial agreements.\n• Negotiated with vendors and strategic clients.\n\n2015 - 2018 | Golan Law\nIntern and junior attorney\n• Legal research and litigation support.",
      education: "2011 - 2015 | Tel Aviv University\nLL.B. Law",
      military: "2008 - 2010 | Personnel officer",
      skills: "Contracts, deals, legal research, negotiation, legal Hebrew",
      languages: "Hebrew (native), legal English",
    },
  },
};

const SEEDS: Seed[] = [
  {
    id: "signature",
    titleHe: "סיגנצ׳ר מקצועית",
    titleEn: "Signature Pro",
    category: "management",
    styleTags: ["professional", "modern", "minimal"],
    layout: "premium",
    layoutStyle: "two-column-left",
    accent: "#0f766e",
    skin: "signature",
    font: "Rubik",
    thumb: "lay-signature",
    field: "tech",
    preferredLang: "he",
    atsOptimized: true,
    supportsPhoto: true,
    pack: "signature",
    subHe: "נועה לוי · מנהלת מוצר",
    subEn: "Noa Levi · Product Manager",
  },
  {
    id: "premium",
    titleHe: "מנהלים",
    titleEn: "Executive Split",
    category: "management",
    styleTags: ["executive", "professional", "minimal"],
    layout: "premium",
    layoutStyle: "two-column-left",
    accent: "#4a4a4a",
    font: "Frank Ruhl Libre",
    thumb: "lay-premium",
    field: "ops",
    atsOptimized: true,
    supportsPhoto: true,
    pack: "ops",
    subHe: "יונתן • סמנכ״ל תפעול",
    subEn: "Jonathan • VP Operations",
  },
  {
    id: "charcoal",
    titleHe: "קלאסית נקייה",
    titleEn: "Clean Classic",
    category: "management",
    styleTags: ["professional", "executive"],
    layout: "charcoal",
    layoutStyle: "two-column-left",
    accent: "#4c4c4c",
    font: "Rubik",
    thumb: "lay-charcoal",
    field: "marketing",
    preferredLang: "en",
    atsOptimized: false,
    supportsPhoto: false,
    pack: "sales",
    subHe: "רועי • מנהל מוצר",
    subEn: "Roy • Product Manager",
  },
  {
    id: "emerald",
    titleHe: "מודרנית עם תמונה",
    titleEn: "Modern with Photo",
    category: "modern",
    styleTags: ["colorful", "professional"],
    layout: "navy",
    layoutStyle: "two-column-left",
    accent: "#31443b",
    skin: "emerald",
    font: "Heebo",
    thumb: "lay-emerald",
    field: "ops",
    atsOptimized: false,
    supportsPhoto: true,
    pack: "mgmt",
    subHe: "נועה • שיווק ודיגיטל",
    subEn: "Noa • Marketing & Digital",
  },
  {
    id: "simple",
    titleHe: "אקספרס",
    titleEn: "Express",
    category: "minimal",
    styleTags: ["minimal", "professional"],
    layout: "classic",
    layoutStyle: "single-column",
    accent: "#1c1917",
    font: "Heebo",
    thumb: "lay-simple",
    field: "edu",
    atsOptimized: true,
    supportsPhoto: false,
    pack: "academic",
    subHe: "יעל • מורה",
    subEn: "Yael • Teacher",
  },
  {
    id: "cobalt",
    titleHe: "פרופיל כחול",
    titleEn: "Blue Profile",
    category: "modern",
    styleTags: ["professional", "modern"],
    layout: "cobalt",
    layoutStyle: "two-column-left",
    accent: "#2c4a7c",
    font: "Heebo",
    thumb: "lay-cobalt",
    field: "sales",
    preferredLang: "he",
    atsOptimized: false,
    supportsPhoto: true,
    pack: "sales",
    subHe: "דנה • מנהלת לקוחות",
    subEn: "Dana • Account Manager",
  },
];

/** Legacy template IDs → core IDs (keeps drafts / SEO / bookmarks working). */
export const TEMPLATE_ALIASES: Record<string, string> = {
  midnight: "emerald",
  navy: "emerald",
  petra: "emerald",
  "dev-navy": "emerald",
  "ops-midnight": "emerald",
  espresso: "charcoal",
  sage: "charcoal",
  slate: "charcoal",
  wine: "charcoal",
  forest: "charcoal",
  "product-slate": "charcoal",
  "consult-forest": "charcoal",
  "marketing-wine": "charcoal",
  azure: "charcoal",
  mint: "charcoal",
  blush: "charcoal",
  terracotta: "charcoal",
  cream: "charcoal",
  clinic: "charcoal",
  europass: "charcoal",
  "sales-azure": "charcoal",
  "entry-mint": "charcoal",
  "hr-blush": "charcoal",
  "designer-terra": "charcoal",
  sand: "charcoal",
  split: "charcoal",
  "teal-sidebar": "charcoal",
  "creative-split": "charcoal",
  sales: "charcoal",
  tech: "charcoal",
  marketing: "charcoal",
  ink: "simple",
  harvard: "simple",
  compact: "simple",
  intern: "simple",
  academic: "simple",
  pearl: "simple",
  swiss: "simple",
  ivory: "simple",
  gold: "simple",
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
  "bank-gold": "simple",
};

function buildTemplate(seed: Seed): CvTemplate {
  const packs = PACKS[seed.pack];
  const secondary = seed.secondary || seed.accent;
  return {
    id: seed.id,
    name: seed.titleHe,
    title: seed.titleHe,
    titleHe: seed.titleHe,
    titleEn: seed.titleEn,
    subHe: seed.subHe,
    subEn: seed.subEn,
    category: seed.category,
    styleTags: seed.styleTags,
    layout: seed.layout,
    layoutStyle: seed.layoutStyle,
    colorPalette: {
      primary: seed.accent,
      secondary,
      text: seed.text || "#1c1917",
      background: seed.background || "#ffffff",
    },
    fontPairing: seed.font,
    font: seed.font,
    accent: seed.accent,
    skin: seed.skin || "",
    bg: seed.bg || "bg-preview-white",
    thumb: seed.thumb,
    field: seed.field,
    preferredLang: seed.preferredLang || "he",
    atsOptimized: seed.atsOptimized,
    supportsPhoto: typeof seed.supportsPhoto === "boolean"
      ? seed.supportsPhoto
      : seed.layout === "premium" || seed.layout === "navy",
    he: packs.he,
    en: packs.en,
  };
}

export const TEMPLATE_LIST: CvTemplate[] = SEEDS.map(buildTemplate);

export const TEMPLATES: Record<string, CvTemplate> = Object.fromEntries(
  TEMPLATE_LIST.map((t) => [t.id, t])
);

export const TEMPLATE_ORDER: string[] = TEMPLATE_LIST.map((t) => t.id);

export function resolveTemplateId(id: string | null | undefined): string {
  let key = String(id || "").trim();
  if (TEMPLATE_ALIASES[key]) key = TEMPLATE_ALIASES[key];
  if (TEMPLATES[key]) return key;
  return TEMPLATE_ORDER[0] || "premium";
}

export const CATEGORY_FILTERS = [
  { id: "all", labelHe: "הכל", labelEn: "All" },
  { id: "ats", labelHe: "מבנה נקי", labelEn: "Clean layout" },
] as const;

export const STYLE_FILTERS = [
  { id: "minimal", labelHe: "נקי ומינימליסטי", labelEn: "Minimal" },
  { id: "professional", labelHe: "מקצועי", labelEn: "Professional" },
  { id: "ats", labelHe: "מבנה נקי", labelEn: "Clean layout" },
] as const;

export const ATS_TOOLTIP_HE =
  "מקבלים PDF, Word ו־PNG של קורות החיים, ומכתב מקדים נקי תואם: PDF נקי לשליחה במייל ובוואטסאפ, ו־Word עם טקסט קריא להגשה במערכות סינון (ATS).";

export function registerQcTemplates(globalObj: Window & typeof globalThis = window): void {
  const g = globalObj as Window & {
    QCTemplates?: Record<string, CvTemplate>;
    QCTemplateOrder?: string[];
    QCTemplateAliases?: Record<string, string>;
    QCResolveTemplateId?: (id: string | null | undefined) => string;
  };
  g.QCTemplates = TEMPLATES;
  g.QCTemplateOrder = TEMPLATE_ORDER;
  g.QCTemplateAliases = TEMPLATE_ALIASES;
  g.QCResolveTemplateId = resolveTemplateId;
}

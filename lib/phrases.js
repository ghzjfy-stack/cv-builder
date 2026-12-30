(function (global) {
    var ROLE_IDS = [
        'sales', 'tech', 'marketing', 'cs', 'edu', 'ops',
        'hr', 'finance', 'healthcare', 'legal', 'product',
        'design', 'student', 'hospitality', 'admin', 'engineering'
    ];

    var he = {
        fields: [
            { id: 'sales', label: 'מכירות' },
            { id: 'tech', label: 'הייטק / פיתוח' },
            { id: 'marketing', label: 'שיווק' },
            { id: 'cs', label: 'שירות לקוחות' },
            { id: 'edu', label: 'חינוך' },
            { id: 'ops', label: 'תפעול ולוגיסטיקה' },
            { id: 'hr', label: 'משאבי אנוש' },
            { id: 'finance', label: 'כספים וחשבונאות' },
            { id: 'healthcare', label: 'רפואה וטיפול' },
            { id: 'legal', label: 'משפטים' },
            { id: 'product', label: 'ניהול מוצר' },
            { id: 'design', label: 'עיצוב' },
            { id: 'student', label: 'סטודנט / בוגר טרי' },
            { id: 'hospitality', label: 'אירוח ומזון' },
            { id: 'admin', label: 'מנהלה ומשרד' },
            { id: 'engineering', label: 'הנדסה' }
        ],
        titles: {
            sales: ['מנהלת מכירות ארצית', 'מנהל לקוחות עסקיים', 'נציג מכירות B2B'],
            tech: ['מפתח Full-Stack', 'מהנדסת תוכנה', 'ראש צוות פיתוח'],
            marketing: ['מנהלת שיווק דיגיטלי', 'מנהל קמפיינים', 'רכזת תוכן'],
            cs: ['מנהלת שירות לקוחות', 'נציג תמיכה', 'רכזת הצלחת לקוח'],
            edu: ['מורה ללשון ולספרות', 'גננת', 'רכזת פדגוגית'],
            ops: ['מנהל תפעול', 'רכזת לוגיסטיקה', 'מנהל מחסן'],
            hr: ['מנהלת משאבי אנוש', 'מגייסת', 'שותפת משאבי אנוש'],
            finance: ['מנהלת כספים', 'חשבת', 'אנליסטית פיננסית'],
            healthcare: ['אחות אחראית', 'פיזיותרפיסט', 'רכזת קלינית'],
            legal: ['עורכת דין מסחרית', 'יועץ משפטי פנים', 'מתמחה'],
            product: ['מנהל מוצר', 'מנהלת מוצר דיגיטלי', 'רכזת מוצר'],
            design: ['מעצבת UX/UI', 'מעצב גרפי', 'מנהלת עורך'],
            student: ['סטודנט לכלכלה — מחפש משרה ראשונה', 'בוגרת מדעי המחשב', 'מתמחה שיווק'],
            hospitality: ['מנהלת משמרת', 'שף', 'רכזת אירועים'],
            admin: ['מנהלת משרד', 'רכזת פרויקטים', 'עוזרת אישית'],
            engineering: ['מהנדס אזרחי', 'מהנדסת חשמל', 'מנהל פרויקטים הנדסי']
        },
        bullets: {
            sales: [
                'הובלתי עסקאות מהפנייה הראשונה ועד החתימה, והגדלתי את המחזור ב-X% תוך שנה.',
                'טיפחתי קשר קרוב עם הלקוחות המרכזיים וסגרתי עסקאות גדולות שלקחו חודשים להבשיל.',
                'ניהלתי צוות של X נציגים, קבעתי יעדים חודשיים ועברתי איתם על התוצאות בכל שבוע.',
                'סידרתי את העבודה ב-CRM כך שאף ליד לא נפל בין הכיסאות, ואחוז הסגירה עלה ב-X%.'
            ],
            tech: [
                'בניתי פיצ\'רים חדשים מקצה לקצה והוצאתי אותם לפרודקשן, למוצר שמשרת X אלף משתמשים.',
                'מצאתי את צווארי הבקבוק וקיצרתי את זמן הטעינה של המסכים המרכזיים ב-X%.',
                'עבדתי בצוות אג\'ייל צמוד למוצר, לעיצוב ול-QA, עם שחרור גרסה כל שבועיים.',
                'כתבתי קוד קריא עם בדיקות אוטומטיות ותיעוד קצר, כדי שמי שיבוא אחריי יבין מהר.'
            ],
            marketing: [
                'הרצתי קמפיינים בגוגל ובמטא והבאתי X לידים איכותיים בחודש, בתקציב של X ש"ח.',
                'כתבתי את המסרים של המותג וניהלתי את התוכן לרשתות החברתיות, X פוסטים בשבוע.',
                'בדקתי כל שבוע מה עובד ב-GA ובמטא והזזתי תקציב למה שמביא תוצאות, כך שעלות הליד ירדה ב-X%.',
                'ישבתי עם צוות המכירות על הלידים שחזרו, ותיקנתי את המסרים לפי מה שהלקוחות באמת שאלו.'
            ],
            cs: [
                'טיפלתי בפניות המורכבות ביותר ושמרתי על ציון שביעות רצון של X מתוך 5.',
                'כתבתי נהלים ברורים לצוות וקיצרתי את זמן המענה הממוצע מ-X שעות ל-X שעות.',
                'זיהיתי תקלות שחזרו על עצמן והעברתי למוצר דוגמאות מהשטח, עד שהן תוקנו.',
                'חנכתי נציגים חדשים בשבועות הראשונים שלהם, כולל האזנה לשיחות ומשוב במקום.'
            ],
            edu: [
                'בניתי מערכי שיעור לכיתה מגוונת של X תלמידים, עם התאמות למי שהיה צריך חיזוק.',
                'עקבתי אחרי ההתקדמות של כל תלמיד ונתתי משוב אישי לפני כל מבחן.',
                'שמרתי על קשר שוטף עם ההורים ועם הצוות המקצועי, במיוחד סביב תלמידים שהתקשו.',
                'שילבתי מצגות, סרטונים קצרים וחידונים דיגיטליים כדי לשמור על קשב לאורך השיעור.'
            ],
            ops: [
                'ניהלתי מלאי של X פריטים, עבדתי מול X ספקים ושמרתי על לוחות זמנים צפופים.',
                'שיניתי את מסלולי האספקה והורדתי את עלויות השילוח ב-X%, בלי לפגוע בזמני ההגעה.',
                'עקבתי כל יום אחרי דיוק ההזמנות וזמני האספקה, וטיפלתי בחריגות באותו יום.',
                'הייתי החוליה בין המחסן, הנהגים בשטח ומערכות המידע, ופתרתי תקלות בזמן אמת.'
            ],
            hr: [
                'הובלתי גיוסים מהמודעה ועד החתימה וקיצרתי את זמן הגיוס הממוצע ב-X%.',
                'ליוויתי מנהלים בשיחות משוב, בקידומים ובמקרים רגישים של שימור עובדים.',
                'בניתי תהליך קליטה מסודר, כך שעובד חדש ידע בדיוק מה מחכה לו בשבוע הראשון.',
                'דאגתי לרווחה ולעמידה בחוקי העבודה, ושמרתי על אווירה טובה גם בתקופות לחוצות.'
            ],
            finance: [
                'בניתי את התקציב השנתי ועקבתי אחריו כל חודש מול מנהלי היחידות, עם הסבר לכל חריגה.',
                'סגרתי חודש תוך X ימי עבודה והכנתי דוחות ברורים להנהלה.',
                'שיפרתי את הגבייה מלקוחות וקיצרתי את ימי האשראי מ-X ל-X ימים.',
                'הכנסתי דוחות BI פשוטים, כך שהדירקטוריון ראה את התמונה בלי לחכות לExcel.'
            ],
            healthcare: [
                'טיפלתי ב-X מטופלים במשמרת לפי הפרוטוקולים, עם דגש על בטיחות ועל יחס אישי.',
                'תיאמתי בין הרופאים, האחיות והמשפחות, ודאגתי שכולם יודעים מה התוכנית.',
                'תיעדתי כל טיפול בזמן אמת ועקבתי אחרי תוכניות הטיפול עד לסגירתן.',
                'חנכתי צוות צעיר במשמרות עמוסות ועזרתי להוריד אירועי בטיחות ב-X%.'
            ],
            legal: [
                'ניסחתי הסכמים מסחריים מול לקוחות וספקים וליוויתי אותם עד החתימה.',
                'בדקתי סוגיות רגולטוריות ונתתי להנהלה תשובות מעשיות, לא רק סעיפי חוק.',
                'ניהלתי משא ומתן על תנאים מסחריים והורדתי סיכונים בלי לתקוע עסקאות.',
                'עבדתי מול ההנהלה, חברות הביטוח והרשויות וסגרתי פניות בתוך X ימים.'
            ],
            product: [
                'בניתי תוכנית רבעונית עם הצוות והשקתי X פיצ\'רים שהעלו את השימור ב-X%.',
                'דיברתי עם X משתמשים בכל חודש ותיעדפתי לפי מה שכואב להם הכי הרבה.',
                'חיברתי בין עיצוב, פיתוח, שיווק ומכירות, כך שכולם ידעו מה יוצא ומתי.',
                'עקבתי אחרי שימור, המרה ופניות תמיכה, ושיניתי כיוון כשהמספרים לא זזו.'
            ],
            design: [
                'עיצבתי מסכים ותהליכים שמשתמשים מבינים בלי הסבר, כולל נגישות מלאה.',
                'בניתי זהות למותג ועיצבתי חומרים לדפוס ולדיגיטל באותה שפה.',
                'עבדתי עם מחקר ופיתוח מהסקיצה הראשונה ועד ההשקה, ובדקתי עם משתמשים אמיתיים.',
                'שמרתי על מערכת עיצוב אחת ומסודרת, כך שכל מסך חדש נראה חלק מהמוצר.'
            ],
            student: [
                'סיימתי פרויקט גמר שבו בניתי X, עם תוצאה שאפשר לשים עליה מספר: X%.',
                'עבדתי בצוות של X סטודנטים, עמדתי בדדליינים ולמדתי נושאים חדשים לבד כשצריך.',
                'עבדתי עם Excel וכלים דיגיטליים וניתחתי נתונים לפרויקטים בלימודים ובהתמחות.',
                'התנדבתי בקביעות ולקחתי אחריות על קבוצה של X חניכים.'
            ],
            hospitality: [
                'ניהלתי משמרות עמוסות של X עובדים ושמרתי על שירות רגוע גם בשיא הלחץ.',
                'בדקתי ניקיון, איכות ובטיחות מזון בכל משמרת, בלי קיצורי דרך.',
                'טיפלתי בתלונות במקום, לפני שהפכו לביקורת רעה, והציון בגוגל עלה ל-X.',
                'תיאמתי ספקים, מלאי ואירועים כך ששום דבר לא נתקע באמצע ערב עמוס.'
            ],
            admin: [
                'ניהלתי יומנים עמוסים ותיאמתי פגישות בין הנהלה, לקוחות וספקים בלי התנגשויות.',
                'עקבתי אחרי מסמכים ורכש קטן, ודאגתי ששום חשבונית לא הולכת לאיבוד.',
                'הכנתי דוחות ומצגות וארגנתי אירועי צוות מההזמנה ועד סוף הערב.',
                'הייתי הכתובת הראשונה במשרד לכל שאלה, וידעתי למי להפנות כל דבר.'
            ],
            engineering: [
                'הובלתי תכנון וביצוע מול יועצים, קבלנים ולקוח, ב-X אתרים במקביל.',
                'שמרתי על תקציב של X מיליון ש"ח ועל לוח הזמנים, עם בקרת איכות בשטח.',
                'הכנתי מפרטים וכתבי כמויות וקידמתי אישורים מול הרשויות עד לקבלתם.',
                'פתרתי תקלות בשטח בזמן אמת ותיעדתי הכול בצורה מסודרת ללקוח.'
            ]
        },
        skills: {
            sales: 'ניהול צוותים, CRM, משא ומתן, Excel, יעדי מכירות',
            tech: 'JavaScript, Git, APIs, SQL, עבודה בצוות אג\'ייל',
            marketing: 'Google Ads, Meta Ads, תוכן, GA4, קריאייטיב',
            cs: 'שירות לקוחות, CRM, SLA, תקשורת בינאישית, הדרכה',
            edu: 'הוראה, בניית מערכים, הנחיה, עבודת צוות, כלים דיגיטליים',
            ops: 'לוגיסטיקה, Excel, ניהול מלאי, ספקים, בקרת תהליכים',
            hr: 'גיוס, LinkedIn Recruiter, קליטה, דיני עבודה בסיסיים, Excel',
            finance: 'Excel מתקדם, תקציב, בקרה, SAP, דוחות הנהלה',
            healthcare: 'טיפול קליני, תיעוד, עבודת צוות, פרוטוקולים, אמפתיה',
            legal: 'חוזים, מחקר משפטי, משא ומתן, עברית משפטית, ציות',
            product: 'Roadmap, מחקר משתמשים, Jira, SQL בסיסי, סדנאות אפיון',
            design: 'Figma, Illustrator, זהות מותג, נגישות, עימוד',
            student: 'Excel, מצגות, עבודת צוות, למידה עצמאית, אנגלית',
            hospitality: 'שירות, ניהול משמרת, מלאי, קופה, עבודה בלחץ',
            admin: 'Office, יומן, רכש, תיאום, דיסקרטיות',
            engineering: 'AutoCAD, ניהול פרויקט, מפרטים, בטיחות, פיקוח'
        },
        examples: {
            sales: {
                title: 'מנהלת מכירות ארצית',
                summary: 'מנהלת מכירות B2B. בונה צוותים מאפס, שומרת על לקוחות מרכזיים ומגדילה מחזור — עם מספרים שאפשר לבדוק.',
                experience: '2021 - נוכחי | Verde Commerce\nמנהלת מכירות ארצית\n• הגדלתי את המחזור השנתי ב-35% ובניתי צוות של 12 נציגים מאפס.\n• הכנסתי CRM חדש ועברתי עם הצוות על היעדים בכל שבוע.\n\n2018 - 2021 | Shoreline B2B\nמנהלת לקוחות עסקיים\n• סגרתי עסקאות גדולות ושמרתי על הלקוחות המרכזיים לאורך שנים.',
                education: '2014 - 2017 | המרכז הבינתחומי\nתואר ראשון במנהל עסקים',
                military: '2011 - 2013 | קצינת הדרכה',
                skills: 'ניהול צוותים, CRM, משא ומתן, Excel, יעדי מכירות',
                languages: 'עברית (שפת אם), אנגלית (שוטפת)'
            },
            tech: {
                title: 'מפתח Full-Stack',
                summary: 'מפתח Full-Stack במוצרי SaaS. בונה פיצ\'רים מקצה לקצה, מקצר זמני טעינה ועובד צמוד למוצר ולעיצוב.',
                experience: '2022 - נוכחי | Cloudlane\nמפתח Full-Stack\n• בניתי פיצ\'רים מקצה לקצה ב-React וב-Node, מהאפיון ועד הפרודקשן.\n• קיצרתי את זמני הטעינה ב-40% והוספתי בדיקות אוטומטיות למסלולים הקריטיים.\n\n2019 - 2022 | Stackyard\nמפתח Frontend\n• בניתי ממשקים נגישים ועבדתי צמוד למעצבים ול-QA.',
                education: '2016 - 2019 | הטכניון\nB.Sc מדעי המחשב',
                military: '2013 - 2016 | ממר"ם',
                skills: 'JavaScript, Git, APIs, SQL, עבודה בצוות אג\'ייל',
                languages: 'עברית (שפת אם), אנגלית (טכנית גבוהה)'
            },
            marketing: {
                title: 'מנהלת שיווק דיגיטלי',
                summary: 'מנהלת שיווק דיגיטלי שמתמקדת בלידים שבאמת הופכים ללקוחות, בתוכן טוב ובתקציב שלא מתבזבז.',
                experience: '2020 - נוכחי | Maroon Media\nמנהלת שיווק דיגיטלי\n• הרצתי קמפיינים בגוגל ובמטא והגדלתי את כמות הלידים ב-50%.\n• כתבתי את מסרי המותג וניהלתי את התוכן לרשתות החברתיות.\n\n2017 - 2020 | Pulse Agency\nרכזת דיגיטל\n• בדקתי כל שבוע ב-GA מה עובד והחלפתי קריאייטיב שלא הביא תוצאות.',
                education: '2013 - 2016 | אוניברסיטת חיפה\nתואר ראשון בתקשורת',
                military: '2010 - 2012 | דוברת יחידה',
                skills: 'Google Ads, Meta Ads, תוכן, GA4, קריאייטיב',
                languages: 'עברית (שפת אם), אנגלית (גבוהה)'
            },
            cs: {
                title: 'מנהלת שירות לקוחות',
                summary: 'מנהלת שירות לקוחות. מורידה זמני מענה, מסדרת נהלים ודואגת שהצוות יודע לטפל גם בפניות הקשות.',
                experience: '2020 - נוכחי | Softline Retail\nמנהלת שירות לקוחות\n• העליתי את ציון שביעות הרצון מ-4.1 ל-4.7 וקיצרתי את זמן המענה ב-30%.\n• כתבתי נהלים ברורים לצוות וחנכתי 15 נציגים חדשים.\n\n2017 - 2020 | Callora\nנציגת שירות\n• טיפלתי בפניות המורכבות ודיווחתי למוצר על תקלות שחזרו על עצמן.',
                education: '2013 - 2017 | המכללה האקדמית אשקלון\nתואר ראשון במנהל עסקים',
                military: '2010 - 2012 | פקידת מבצעים',
                skills: 'שירות לקוחות, CRM, SLA, תקשורת בינאישית, הדרכה',
                languages: 'עברית (שפת אם), אנגלית (שוטפת)'
            },
            edu: {
                title: 'מורה ללשון ולספרות',
                summary: 'מורה ללשון ולספרות. מכינה תלמידים לבגרות, בונה מערכים שעובדים בכיתה אמיתית ושומרת על קשר עם ההורים.',
                experience: '2020 - נוכחי | תיכון גן רווה\nמורה ללשון ולספרות\n• בניתי מערכי שיעור מותאמים לכיתה והעליתי את אחוזי ההצלחה בבגרות.\n• חינכתי כיתה ושמרתי על קשר שוטף עם ההורים ועם הצוות.\n\n2017 - 2020 | חטיבת ביניים אורט\nמורה לעברית\n• שילבתי כלים דיגיטליים בשיעורים ועקבתי אישית אחרי כל תלמיד.',
                education: '2013 - 2017 | B.Ed. הוראת לשון\n2019 | תעודת הוראה לחטיבה עליונה',
                military: '2011 - 2013 | מש"קית חינוך',
                skills: 'הוראה, בניית מערכים, הנחיה, עבודת צוות, כלים דיגיטליים',
                languages: 'עברית (שפת אם), אנגלית (גבוהה)'
            },
            ops: {
                title: 'מנהל תפעול ולוגיסטיקה',
                summary: 'מנהל תפעול ולוגיסטיקה. שומר על אספקה מדויקת ובזמן, ועל צוות שטח שיודע מה הוא עושה.',
                experience: '2019 - נוכחי | Harbor Logistics\nמנהל תפעול\n• העליתי את דיוק ההזמנות ל-99.2% וקיצרתי את זמן האספקה ב-18%.\n• ניהלתי ספקים, מלאי וצוות של 22 עובדים.\n\n2015 - 2019 | Fieldline\nרכז לוגיסטיקה\n• תיאמתי בין המחסן, הנהגים בשטח ומערכות המידע.',
                education: '2011 - 2015 | המכללה למנהל\nתואר ראשון בניהול תעשייתי',
                military: '2008 - 2011 | קצין לוגיסטיקה',
                skills: 'לוגיסטיקה, Excel, ניהול מלאי, ספקים, בקרת תהליכים',
                languages: 'עברית (שפת אם), אנגלית (מקצועית)'
            },
            hr: {
                title: 'מנהלת משאבי אנוש',
                summary: 'מנהלת משאבי אנוש בחברות צומחות. מגייסת מהר, קולטת עובדים בצורה מסודרת ומלווה מנהלים בהחלטות הקשות.',
                experience: '2020 - נוכחי | Northwind Apps\nמנהלת משאבי אנוש\n• קיצרתי את זמן הגיוס ב-25% ובניתי תהליך קליטה אחד ומסודר לכולם.\n• ליוויתי 40 מנהלים בשיחות משוב, בקידומים ובהחלטות רגישות.\n\n2016 - 2020 | Cedar Digital\nמגייסת\n• גייסתי אנשי הייטק מהמודעה ועד החתימה ובניתי את מותג המעסיק.',
                education: '2012 - 2016 | אוניברסיטת תל אביב\nתואר ראשון בפסיכולוגיה וניהול',
                military: '2009 - 2011 | מש"קית משא"ן',
                skills: 'גיוס, LinkedIn Recruiter, קליטה, דיני עבודה בסיסיים, Excel',
                languages: 'עברית (שפת אם), אנגלית (שוטפת)'
            },
            finance: {
                title: 'מנהלת כספים',
                summary: 'מנהלת כספים. בונה תקציב, עוקבת אחריו כל חודש ומסבירה להנהלה את המספרים בשפה פשוטה.',
                experience: '2020 - נוכחי | Northwind Finance\nמנהלת כספים\n• בניתי את התקציב השנתי ועקבתי אחריו כל חודש מול מנהלי היחידות.\n• שיפרתי את התזרים והכנתי לדירקטוריון דיווח שאפשר להבין במבט אחד.\n\n2016 - 2020 | Apex Holdings\nחשבת\n• סגרתי חודש, טיפלתי בספקים והכנתי משכורות.',
                education: '2012 - 2016 | המכללה למנהל\nתואר ראשון בכלכלה וחשבונאות',
                military: '2009 - 2011 | פקידת שלישות',
                skills: 'Excel מתקדם, תקציב, בקרה, SAP, דוחות הנהלה',
                languages: 'עברית (שפת אם), אנגלית (מקצועית)'
            },
            healthcare: {
                title: 'אחות אחראית מחלקה',
                summary: 'אחות אחראית מחלקה. מנהלת משמרות עמוסות, שומרת על בטיחות המטופלים וחונכת אחים חדשים.',
                experience: '2019 - נוכחי | בית חולים וולפסון\nאחות אחראית\n• ניהלתי משמרות ותיעוד במחלקה פנימית ושמרתי על מדדי האיכות.\n• חנכתי אחים חדשים והורדתי את אירועי הבטיחות במחלקה.\n\n2015 - 2019 | קופת חולים כללית\nאחות קהילה\n• ליוויתי מטופלים כרוניים, הסברתי להם את הטיפול ותיאמתי מול הרופאים.',
                education: '2011 - 2015 | אוניברסיטת תל אביב\nB.S.N סיעוד',
                military: '2008 - 2010 | חובשת פלוגתית',
                skills: 'טיפול קליני, תיעוד, עבודת צוות, פרוטוקולים, הדרכה',
                languages: 'עברית (שפת אם), אנגלית (מקצועית)'
            },
            legal: {
                title: 'עורכת דין מסחרית',
                summary: 'עורכת דין מסחרית. מנסחת חוזים, מלווה עסקאות ומנהלת משא ומתן בלי לתקוע את העסקה.',
                experience: '2018 - נוכחי | אזולאי ושות\'\nעורכת דין\n• ליוויתי רכישות וניסחתי הסכמים מסחריים עד החתימה.\n• ניהלתי משא ומתן מול ספקים ולקוחות מרכזיים.\n\n2015 - 2018 | משרד גולן\nמתמחה ועורכת דין זוטרה\n• ערכתי מחקר משפטי ועזרתי בהכנת תיקים לדיון.',
                education: '2011 - 2015 | אוניברסיטת תל אביב\nLL.B. משפטים',
                military: '2008 - 2010 | קצינת שלישות',
                skills: 'חוזים, עסקאות, מחקר משפטי, משא ומתן, עברית משפטית',
                languages: 'עברית (שפת אם), אנגלית משפטית'
            },
            product: {
                title: 'מנהל מוצר',
                summary: 'מנהל מוצר. מדבר עם משתמשים, מתעדף בלי רחמים ועובד צמוד לעיצוב, לפיתוח ולמכירות.',
                experience: '2021 - נוכחי | Northwind Apps\nמנהל מוצר\n• בניתי תוכנית רבעונית והשקתי פיצ\'רים שהעלו את השימור ב-18%.\n• דיברתי עם משתמשים בכל חודש וסיכמתי עם ההנהלה איך נמדוד הצלחה.\n\n2018 - 2021 | Cedar Digital\nרכז מוצר\n• כתבתי אפיון, עקבתי אחרי באגים ותיאמתי השקות עם השיווק.',
                education: '2014 - 2018 | אוניברסיטת תל אביב\nB.A. בניהול וכלכלה',
                military: '2011 - 2014 | קצין מבצעים',
                skills: 'Roadmap, מחקר משתמשים, Jira, SQL בסיסי, סדנאות אפיון',
                languages: 'עברית (שפת אם), אנגלית (שוטפת)'
            },
            design: {
                title: 'מעצבת UX/UI',
                summary: 'מעצבת UX/UI. בונה מסכים שאנשים מבינים מיד, בודקת עם משתמשים ושומרת על מערכת עיצוב מסודרת.',
                experience: '2021 - נוכחי | Skyline Studio\nמעצבת UX/UI\n• עיצבתי מחדש את תהליך ההרשמה באפליקציה, וההמרה עלתה ב-22%.\n• בניתי Design System ועבדתי צמוד למפתחים עד ההשקה.\n\n2018 - 2021 | Studio Arava\nמעצבת גרפית\n• עיצבתי זהות מותג, אתרים וחומרים לרשתות החברתיות.',
                education: '2014 - 2018 | שנקר\nB.Design תקשורת חזותית',
                military: '2011 - 2013 | מעצבת ביחידה',
                skills: 'Figma, Illustrator, מחקר משתמשים, נגישות, עימוד',
                languages: 'עברית (שפת אם), אנגלית (גבוהה)'
            },
            student: {
                title: 'בוגרת כלכלה — מחפשת משרה ראשונה',
                summary: 'בוגרת כלכלה שמחפשת משרה ראשונה. עשיתי התמחות באנליזה, פרויקט גמר עם נתונים אמיתיים ועבודה חלקית בשירות לקוחות.',
                experience: '2024 - 2025 | התמחות | DataNest\nמתמחה אנליזה\n• בניתי דוחות Excel ודשבורד פשוט שההנהלה באמת השתמשה בו.\n• אספתי וסידרתי נתונים ועזרתי לצוות המוצר בניתוחים.\n\n2022 - 2024 | רשת קמעונאית\nנציגת שירות (חלקי)\n• שירתתי לקוחות, עבדתי על הקופה ולמדתי לעבוד בלחץ של משמרת עמוסה.',
                education: '2021 - 2025 | אוניברסיטת בן-גוריון\nתואר ראשון בכלכלה',
                military: '2018 - 2020 | מש"קית תכנון',
                skills: 'Excel, מצגות, עבודת צוות, למידה עצמאית, אנגלית',
                languages: 'עברית (שפת אם), אנגלית (גבוהה)'
            },
            hospitality: {
                title: 'מנהלת משמרת',
                summary: 'מנהלת משמרת במסעדנות. שומרת על שירות טוב ועל צוות רגוע גם בערב הכי עמוס.',
                experience: '2021 - נוכחי | מסעדת הכרם\nמנהלת משמרת\n• ניהלתי צוות של 14 מלצרים ואת המטבח במשמרות השיא.\n• העליתי את הציון בגוגל מ-4.3 ל-4.7 וטיפלתי בתלונות במקום, לפני שהספיקו להפוך לביקורת.\n\n2018 - 2021 | Café North\nמלצרית בכירה\n• שירתתי שולחנות, עבדתי על הקופה וחנכתי עובדים חדשים.',
                education: '2019 | קורס ניהול אירוח, מכללת תדמור',
                military: '2015 - 2017 | מש"קית ת״ש',
                skills: 'שירות, ניהול משמרת, מלאי, קופה, עבודה בלחץ',
                languages: 'עברית (שפת אם), אנגלית (שוטפת)'
            },
            admin: {
                title: 'מנהלת משרד',
                summary: 'מנהלת משרד שמסדרת יומנים, מסמכים ואנשים. הכתובת הראשונה לכל שאלה במשרד.',
                experience: '2020 - נוכחי | משרד עורכי דין ברק\nמנהלת משרד\n• ניהלתי את יומני השותפים, את הרכש ואת תיקי הלקוחות.\n• הכנתי דוחות, ארגנתי אירועי משרד והייתי הכתובת הראשונה ללקוחות.\n\n2016 - 2020 | חברת ביטוח\nרכזת מנהלה\n• טיפלתי בהתכתבות, בקליטת עובדים חדשים ובתפעול השוטף של המשרד.',
                education: '2014 - 2016 | מנהל עסקים, המכללה למינהל (לימודי תעודה)',
                military: '2012 - 2014 | פקידת שלישות',
                skills: 'Office, יומן, רכש, תיאום, דיסקרטיות',
                languages: 'עברית (שפת אם), אנגלית (מקצועית)'
            },
            engineering: {
                title: 'מהנדס אזרחי ומנהל פרויקטים',
                summary: 'מהנדס אזרחי ומנהל פרויקטים. מוביל אתרי מגורים ותשתיות מול קבלנים ויועצים, ושומר על תקציב ולוחות זמנים.',
                experience: '2019 - נוכחי | בניין פלוס\nמנהל פרויקטים\n• הובלתי 3 אתרי מגורים מול קבלנים, יועצים ולקוח.\n• עמדתי בתקציב וקיצרתי את לוח הזמנים ב-8% בפרויקט האחרון.\n\n2015 - 2019 | משרד מהנדסים דרום\nמהנדס ביצוע\n• פיקחתי בשטח, הכנתי מפרטים וקידמתי אישורים מול הרשויות.',
                education: '2011 - 2015 | הטכניון\nB.Sc הנדסה אזרחית',
                military: '2008 - 2011 | קצין הנדסה',
                skills: 'AutoCAD, ניהול פרויקט, מפרטים, בטיחות, פיקוח',
                languages: 'עברית (שפת אם), אנגלית (מקצועית)'
            }
        }
    };

    var en = {
        fields: [
            { id: 'sales', label: 'Sales' },
            { id: 'tech', label: 'Tech / Engineering' },
            { id: 'marketing', label: 'Marketing' },
            { id: 'cs', label: 'Customer Service' },
            { id: 'edu', label: 'Education' },
            { id: 'ops', label: 'Operations & Logistics' },
            { id: 'hr', label: 'Human Resources' },
            { id: 'finance', label: 'Finance & Accounting' },
            { id: 'healthcare', label: 'Healthcare' },
            { id: 'legal', label: 'Legal' },
            { id: 'product', label: 'Product' },
            { id: 'design', label: 'Design' },
            { id: 'student', label: 'Student / Recent graduate' },
            { id: 'hospitality', label: 'Hospitality & Food' },
            { id: 'admin', label: 'Office & Administration' },
            { id: 'engineering', label: 'Civil / Project Engineering' }
        ],
        titles: {
            sales: ['National Sales Manager', 'Account Manager', 'B2B Sales Representative'],
            tech: ['Full-Stack Developer', 'Software Engineer', 'Engineering Team Lead'],
            marketing: ['Digital Marketing Manager', 'Campaign Manager', 'Content Coordinator'],
            cs: ['Customer Service Manager', 'Support Specialist', 'Customer Success Lead'],
            edu: ['Language & Literature Teacher', 'Kindergarten Teacher', 'Pedagogical Coordinator'],
            ops: ['Operations Manager', 'Logistics Coordinator', 'Warehouse Manager'],
            hr: ['HR Manager', 'Talent Recruiter', 'HR Business Partner'],
            finance: ['Finance Manager', 'Accountant', 'Financial Analyst'],
            healthcare: ['Charge Nurse', 'Physical Therapist', 'Clinical Coordinator'],
            legal: ['Commercial Attorney', 'In-house Counsel', 'Legal Intern'],
            product: ['Product Manager', 'Product Owner', 'Product Coordinator'],
            design: ['UX/UI Designer', 'Graphic Designer', 'Studio Lead'],
            student: ['Economics graduate — first role', 'Computer Science graduate', 'Marketing intern'],
            hospitality: ['Shift Manager', 'Chef', 'Events Coordinator'],
            admin: ['Office Manager', 'Project Coordinator', 'Executive Assistant'],
            engineering: ['Civil Engineer', 'Electrical Engineer', 'Engineering Project Manager']
        },
        bullets: {
            sales: [
                'Ran deals from the first call to signature and grew revenue by X% in a year.',
                'Looked after key accounts and closed large deals that took months to land.',
                'Led a sales team, set targets, and tracked weekly KPIs.',
                'Improved CRM processes and raised conversion rates.'
            ],
            tech: [
                'Built new features end to end and shipped them to production for X thousand users.',
                'Improved performance, reliability, and load times.',
                'Worked in an agile team with product, design, and QA.',
                'Wrote readable code with automated tests and short docs, so the next person can pick it up fast.'
            ],
            marketing: [
                'Ran digital campaigns and grew high-quality leads.',
                'Built brand messaging and social content.',
                'Analyzed GA / Meta data and optimized ad spend.',
                'Partnered with sales to improve the customer journey.'
            ],
            cs: [
                'Handled complex tickets while keeping satisfaction high.',
                'Documented processes and improved response times (SLA).',
                'Spotted issue patterns and fed insights back to product.',
                'Trained new agents and coached in real time.'
            ],
            edu: [
                'Designed lesson plans and led a diverse classroom.',
                'Tracked student progress and gave constructive feedback.',
                'Collaborated with parents and professional staff.',
                'Integrated digital tools into teaching.'
            ],
            ops: [
                'Managed inventory, vendors, and operational timelines.',
                'Improved fulfillment and reduced shipping costs.',
                'Tracked KPIs: order accuracy, delivery times, and issues.',
                'Coordinated warehouse, field, and information systems.'
            ],
            hr: [
                'Ran end-to-end hiring and shortened time-to-hire.',
                'Coached managers on feedback, promotion, and retention.',
                'Built onboarding and training for new hires.',
                'Kept us compliant and looked after people, even in the busy stretches.'
            ],
            finance: [
                'Built the annual budget and tracked units against plan.',
                'Ran month-end close, controls, and leadership reports.',
                'Improved cash flow and vendor / collections follow-up.',
                'Rolled out BI reporting for the board.'
            ],
            healthcare: [
                'Cared for X patients a shift, following protocol and keeping safety first.',
                'Coordinated clinical teams, families, and records.',
                'Documented care plans and tracked outcomes.',
                'Trained junior staff and improved quality metrics.'
            ],
            legal: [
                'Drafted and supported commercial agreements.',
                'Researched issues and backed deals and regulation.',
                'Negotiated terms and reduced legal risk.',
                'Worked with leadership, insurance, and authorities.'
            ],
            product: [
                'Planned each quarter with the team and shipped features that lifted retention by X%.',
                'Ran user research, prioritized clearly, and set success metrics.',
                'Aligned design, engineering, marketing, and sales.',
                'Tracked retention, conversion, and customer feedback.'
            ],
            design: [
                'Designed clear, accessible interfaces and journeys.',
                'Built brand identity, print, and digital assets.',
                'Partnered with research, engineering, and creative through launch.',
                'Kept a consistent, readable design system.'
            ],
            student: [
                'Finished a capstone project with a result I can put a number on: X%.',
                'Teamwork, deadlines, and independent learning.',
                'Used digital tools and basic data analysis.',
                'Volunteer or community work with clear ownership.'
            ],
            hospitality: [
                'Ran shifts, teams, and high-standard guest service.',
                'Held quality, cleanliness, and food-safety standards.',
                'Handled complaints and lifted satisfaction scores.',
                'Coordinated vendors, inventory, and event schedules.'
            ],
            admin: [
                'Managed calendars, correspondence, and stakeholder coordination.',
                'Tracked documents, small purchasing, and office processes.',
                'Prepared reports, decks, and team events.',
                'Served as a reliable point of contact across teams.'
            ],
            engineering: [
                'Led design and delivery with consultants, contractors, and clients.',
                'Controlled budget, schedule, and on-site quality.',
                'Prepared specs, quantities, and authority approvals.',
                'Solved engineering issues and kept clean documentation.'
            ]
        },
        skills: {
            sales: 'Team leadership, CRM, negotiation, Excel, sales targets',
            tech: 'JavaScript, Git, APIs, SQL, agile teamwork',
            marketing: 'Google Ads, Meta Ads, content, GA4, creative',
            cs: 'Customer service, CRM, SLA, communication, training',
            edu: 'Teaching, lesson planning, facilitation, teamwork, digital tools',
            ops: 'Logistics, Excel, inventory, vendors, process control',
            hr: 'Recruiting, LinkedIn Recruiter, onboarding, basic labor law, Excel',
            finance: 'Advanced Excel, budgeting, controls, SAP, board reporting',
            healthcare: 'Clinical care, documentation, teamwork, protocols, empathy',
            legal: 'Contracts, legal research, negotiation, legal Hebrew, compliance',
            product: 'Roadmaps, user research, Jira, basic SQL, discovery workshops',
            design: 'Figma, Illustrator, brand identity, accessibility, layout',
            student: 'Excel, presentations, teamwork, self-learning, English',
            hospitality: 'Service, shift leadership, inventory, POS, working under pressure',
            admin: 'Office, calendar, purchasing, coordination, discretion',
            engineering: 'AutoCAD, project management, specs, safety, site supervision'
        },
        examples: {
            sales: {
                title: 'National Sales Manager',
                summary: 'B2B sales manager. I build teams from scratch, keep key clients for years, and grow revenue — with numbers you can check.',
                experience: '2021 - Present | Verde Commerce\nNational Sales Manager\n• Grew annual revenue 35% while building a team of 12.\n• Rolled out CRM and weekly KPI reviews.\n\n2018 - 2021 | Shoreline B2B\nAccount Manager\n• Closed large deals and kept key clients for years.',
                education: '2014 - 2017 | Reichman University\nBA in Business Administration',
                military: '2011 - 2013 | Training officer',
                skills: 'Team leadership, CRM, negotiation, Excel, sales targets',
                languages: 'Hebrew (native), English (fluent)'
            },
            tech: {
                title: 'Full-Stack Developer',
                summary: 'Full-Stack developer on SaaS products. I ship features end to end, cut load times, and work closely with product and design.',
                experience: '2022 - Present | Cloudlane\nFull-Stack Developer\n• Shipped end-to-end features in React and Node.\n• Cut load times 40% and added automated tests.\n\n2019 - 2022 | Stackyard\nFrontend Developer\n• Built accessible interfaces with design and QA.',
                education: '2016 - 2019 | Technion\nB.Sc. Computer Science',
                military: '2013 - 2016 | Mamram',
                skills: 'JavaScript, Git, APIs, SQL, agile teamwork',
                languages: 'Hebrew (native), English (professional)'
            },
            marketing: {
                title: 'Digital Marketing Manager',
                summary: 'Digital marketing manager focused on quality leads, content, and paid-media optimization.',
                experience: '2020 - Present | Maroon Media\nDigital Marketing Manager\n• Ran Google and Meta campaigns and grew leads 50%.\n• Built brand messaging and social content.\n\n2017 - 2020 | Pulse Agency\nDigital Coordinator\n• Analyzed GA and optimized creative weekly.',
                education: '2013 - 2016 | University of Haifa\nBA in Communications',
                military: '2010 - 2012 | Unit spokesperson',
                skills: 'Google Ads, Meta Ads, content, GA4, creative',
                languages: 'Hebrew (native), English (advanced)'
            },
            cs: {
                title: 'Customer Service Manager',
                summary: 'Service manager focused on satisfaction scores, response times, and documented processes in a large team.',
                experience: '2020 - Present | Softline Retail\nCustomer Service Manager\n• Lifted CSAT from 4.1 to 4.7 and cut response time 30%.\n• Documented processes and trained 15 agents.\n\n2017 - 2020 | Callora\nService specialist\n• Handled complex cases and flagged product issue patterns.',
                education: '2013 - 2017 | Ashkelon Academic College\nBA in Business Administration',
                military: '2010 - 2012 | Operations clerk',
                skills: 'Customer service, CRM, SLA, communication, training',
                languages: 'Hebrew (native), English (fluent)'
            },
            edu: {
                title: 'Hebrew Language Teacher',
                summary: 'Teacher experienced in language instruction, lesson design, and student support through matriculation.',
                experience: '2020 - Present | Gan Raveh High School\nLanguage and literature teacher\n• Designed lesson plans and raised matriculation pass rates.\n• Homeroom support and partnership with parents and staff.\n\n2017 - 2020 | Ort Middle School\nHebrew teacher\n• Used digital tools in class and tracked individual progress.',
                education: '2013 - 2017 | B.Ed. Language Education\n2019 | Upper-secondary teaching certificate',
                military: '2011 - 2013 | Education NCO',
                skills: 'Teaching, lesson design, facilitation, teamwork, digital tools',
                languages: 'Hebrew (native), English (advanced)'
            },
            ops: {
                title: 'Operations & Logistics Manager',
                summary: 'Operations leader with supply-chain, SLA, and field-team experience.',
                experience: '2019 - Present | Harbor Logistics\nOperations Manager\n• Raised order accuracy to 99.2% and cut delivery time 18%.\n• Managed vendors, inventory, and a team of 22.\n\n2015 - 2019 | Fieldline\nLogistics Coordinator\n• Coordinated warehouse, field, and information systems.',
                education: '2011 - 2015 | College of Management\nBA in Industrial Management',
                military: '2008 - 2011 | Logistics officer',
                skills: 'Logistics, Excel, inventory, vendors, process control',
                languages: 'Hebrew (native), English (professional)'
            },
            hr: {
                title: 'HR Manager',
                summary: 'HR manager experienced in hiring, onboarding, retention, and coaching managers in a growing company.',
                experience: '2020 - Present | Northwind Apps\nHR Manager\n• Cut time-to-hire 25% and built a consistent onboarding path.\n• Coached 40 managers on feedback, promotion, and culture.\n\n2016 - 2020 | Cedar Digital\nTalent Recruiter\n• Ran end-to-end tech hiring and employer branding.',
                education: '2012 - 2016 | Tel Aviv University\nBA in Psychology and Management',
                military: '2009 - 2011 | Personnel NCO',
                skills: 'Recruiting, LinkedIn Recruiter, onboarding, basic labor law, Excel',
                languages: 'Hebrew (native), English (fluent)'
            },
            finance: {
                title: 'Finance Manager',
                summary: 'Finance manager with experience in budgeting, controls, and leadership reporting in growing companies.',
                experience: '2020 - Present | Northwind Finance\nFinance Manager\n• Built the annual budget and tracked units against plan.\n• Improved cash flow and board reporting.\n\n2016 - 2020 | Apex Holdings\nAccountant\n• Closed the month, handled vendors, and prepared payroll.',
                education: '2012 - 2016 | College of Management\nBA in Economics and Accounting',
                military: '2009 - 2011 | Personnel clerk',
                skills: 'Advanced Excel, budgeting, controls, SAP, board reporting',
                languages: 'Hebrew (native), English (professional)'
            },
            healthcare: {
                title: 'Charge Nurse',
                summary: 'Nurse with experience running a ward, patient safety, and clinical team training.',
                experience: '2019 - Present | Wolfson Medical Center\nCharge nurse\n• Ran shifts, documentation, and quality metrics on an internal-medicine ward.\n• Trained new nurses and reduced safety incidents.\n\n2015 - 2019 | Clalit Health Services\nCommunity nurse\n• Chronic-care follow-up, patient education, and physician coordination.',
                education: '2011 - 2015 | Tel Aviv University\nB.S.N. Nursing',
                military: '2008 - 2010 | Company medic',
                skills: 'Clinical care, documentation, teamwork, protocols, training',
                languages: 'Hebrew (native), English (professional)'
            },
            legal: {
                title: 'Commercial Attorney',
                summary: 'Attorney with experience in contracts, deal support, and commercial negotiation.',
                experience: '2018 - Present | Azulay & Co.\nAssociate\n• Supported acquisitions and drafted commercial agreements.\n• Negotiated with vendors and key clients.\n\n2015 - 2018 | Golan Law\nIntern and junior attorney\n• Legal research and litigation support.',
                education: '2011 - 2015 | Tel Aviv University\nLL.B. Law',
                military: '2008 - 2010 | Personnel officer',
                skills: 'Contracts, deals, legal research, negotiation, legal Hebrew',
                languages: 'Hebrew (native), legal English'
            },
            product: {
                title: 'Product Manager',
                summary: 'Product manager focused on customer journeys, clear prioritization, and tight collaboration across design, engineering, and sales.',
                experience: '2021 - Present | Northwind Apps\nProduct Manager\n• Built quarterly roadmaps and launched features that lifted retention 18%.\n• Ran user research and defined success metrics with leadership.\n\n2018 - 2021 | Cedar Digital\nProduct Coordinator\n• Wrote specs, tracked bugs, and coordinated launches with marketing.',
                education: '2014 - 2018 | Tel Aviv University\nB.A. in Management and Economics',
                military: '2011 - 2014 | Operations officer',
                skills: 'Roadmaps, user research, Jira, basic SQL, discovery workshops',
                languages: 'Hebrew (native), English (fluent)'
            },
            design: {
                title: 'UX/UI Designer',
                summary: 'Product designer with experience in interfaces, light research, and design systems for digital products.',
                experience: '2021 - Present | Skyline Studio\nUX/UI Designer\n• Designed app journeys and lifted conversion 22%.\n• Built a design system and partnered closely with engineering.\n\n2018 - 2021 | Studio Arava\nGraphic designer\n• Brand identity, websites, and social assets.',
                education: '2014 - 2018 | Shenkar\nB.Design Visual Communication',
                military: '2011 - 2013 | Unit designer',
                skills: 'Figma, Illustrator, user research, accessibility, layout',
                languages: 'Hebrew (native), English (advanced)'
            },
            student: {
                title: 'Economics graduate — seeking a first role',
                summary: 'Economics graduate looking for a first role. Analysis internship, a capstone with real data, and part-time customer service.',
                experience: '2024 - 2025 | Internship | DataNest\nAnalysis intern\n• Built Excel reports and a basic leadership dashboard.\n• Collected data and supported the product team.\n\n2022 - 2024 | Retail chain\nPart-time service associate\n• Customer care, cashier work, and shift teamwork.',
                education: '2021 - 2025 | Ben-Gurion University\nBA in Economics',
                military: '2018 - 2020 | Planning NCO',
                skills: 'Excel, presentations, teamwork, self-learning, English',
                languages: 'Hebrew (native), English (advanced)'
            },
            hospitality: {
                title: 'Shift Manager',
                summary: 'Hospitality shift manager focused on service, team leadership, and busy-floor operations.',
                experience: '2021 - Present | Kerem Restaurant\nShift manager\n• Led a team of 14 waitstaff and kitchen on peak shifts.\n• Raised Google rating from 4.3 to 4.7 and handled complaints on the floor.\n\n2018 - 2021 | Café North\nSenior waiter\n• Service, POS, and training new staff.',
                education: '2019 | Hospitality management course, Tadmor',
                military: '2015 - 2017 | Welfare NCO',
                skills: 'Service, shift leadership, inventory, POS, working under pressure',
                languages: 'Hebrew (native), English (fluent)'
            },
            admin: {
                title: 'Office Manager',
                summary: 'Office manager who keeps calendars, documents, and coordination tidy across leadership, clients, and vendors.',
                experience: '2020 - Present | Barak Law Office\nOffice manager\n• Ran partner calendars, purchasing, and client files.\n• Prepared reports and office events; first point of contact for clients.\n\n2016 - 2020 | Insurance firm\nAdmin coordinator\n• Correspondence, new-hire intake, and day-to-day operations.',
                education: '2014 - 2016 | Business administration certificate, College of Management',
                military: '2012 - 2014 | Personnel clerk',
                skills: 'Office, calendar, purchasing, coordination, discretion',
                languages: 'Hebrew (native), English (professional)'
            },
            engineering: {
                title: 'Civil Engineer & Project Manager',
                summary: 'Civil engineer with experience in design, site supervision, and residential / infrastructure project delivery.',
                experience: '2019 - Present | Binyan Plus\nProject manager\n• Ran 3 residential sites with contractors, consultants, and the client.\n• Held budget and cut schedule 8% on the latest project.\n\n2015 - 2019 | Southern Engineering Office\nSite engineer\n• Supervision, specifications, and authority approvals.',
                education: '2011 - 2015 | Technion\nB.Sc. Civil Engineering',
                military: '2008 - 2011 | Engineering officer',
                skills: 'AutoCAD, project management, specs, safety, site supervision',
                languages: 'Hebrew (native), English (professional)'
            }
        }
    };

    global.QCPhrases = {
        he: he,
        en: en,
        fields: he.fields,
        bullets: he.bullets,
        skills: he.skills,
        examples: he.examples,
        titles: he.titles,
        roleIds: ROLE_IDS,
        forLang: function (lang) {
            return lang === 'en' ? en : he;
        }
    };
})(window);

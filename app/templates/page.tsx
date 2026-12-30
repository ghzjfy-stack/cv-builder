import type { Metadata } from "next";
import Link from "next/link";
import { listCategories } from "../lib/categories";
import { SITE_NAME, absUrl } from "../lib/site";

export const metadata: Metadata = {
  title: "תבניות קורות חיים לפי תחום — תצוגה חינם, הורדה נקייה 10 ש״ח | QuickCV",
  description:
    "תבניות קורות חיים בעברית למכירות, הייטק, סטודנטים ועוד — עם דוגמה כתובה ומשפטים מוכנים לעריכה. תצוגה חינם, הורדה נקייה ב־10 ש״ח ל־30 יום, בלי מנוי.",
  alternates: { canonical: absUrl("/templates/") },
  openGraph: {
    title: "תבניות קורות חיים לפי תחום",
    description: "מכירות, הייטק, סטודנטים ושירות לקוחות — דוגמה כתובה לכל תחום. תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום.",
    url: absUrl("/templates/"),
    locale: "he_IL",
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: "/og-v110.jpg", width: 1200, height: 630, alt: "QuickCV — תבניות קורות חיים בעברית לפי תחום" }],
  },
  twitter: { card: "summary_large_image", title: "תבניות קורות חיים לפי תחום — תצוגה חינם, הורדה נקייה 10 ש״ח | QuickCV", description: "תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום, בלי מנוי.", images: ["/og-v110.jpg"] },
};

export default function TemplatesIndexPage() {
  const categories = listCategories();
  return (
    <div className="seo-shell">
      <div className="seo-inner">
        <header className="seo-nav">
          <Link href="/" className="seo-brand">
            <img className="seo-mark" src="/logo.svg" alt="" width={40} height={40} />
            <span>
              <span className="seo-brand-name">QuickCV</span>
              <span className="seo-brand-sub" data-lang-block="he">תבניות לפי התפקיד שלכם</span><span className="seo-brand-sub" data-lang-block="en" hidden>Templates by role</span>
            </span>
          </Link>
          <span className="seo-nav-actions">
            <span className="qc-lang-toggle"><a href="?lang=he" data-lang-choice="he">עברית</a><a href="?lang=en" data-lang-choice="en">English</a></span>
            <Link className="seo-nav-cta" href="/#studio"><span data-lang-block="he">לעורך</span><span data-lang-block="en" hidden>Open studio</span></Link>
          </span>
        </header>
        <section className="seo-hero" style={{ gridTemplateColumns: "1fr" }} data-lang-block="he">
          <div>
            <p className="seo-kicker">מאיפה מתחילים?</p>
            <h1 className="seo-h1">קורות חיים לפי התפקיד שלכם</h1>
            <p className="seo-lead">
              בחרו את התחום שלכם ותקבלו דוגמה שכבר כתובה בשפה של התחום — עם משפטים שאפשר לקחת, לשנות למספרים שלכם ולהוריד כ־PDF.
            </p>
          </div>
        </section>
        <section className="seo-hero" style={{ gridTemplateColumns: "1fr" }} data-lang-block="en" hidden>
          <div>
            <p className="seo-kicker">Where do you start?</p>
            <h2 className="seo-h1">Resumes by your role</h2>
            <p className="seo-lead">Choose your field and open an example already written in its language. Replace the numbers with yours and see a free preview; the clean download is 10 ILS for 30 days.</p>
          </div>
        </section>
        <div data-lang-block="he" style={{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center",margin:"18px 0"}}><a href="/?view=studio#studio" style={{background:"#0f766e",color:"#fff",padding:"12px 20px",borderRadius:12,fontWeight:800,textDecoration:"none"}}>בנו קורות חיים עכשיו — תצוגה חינם</a><span style={{fontWeight:700,marginInlineStart:12}}>הורדה נקייה מוכנה לשליחה • 10 ש״ח • בלי מנוי</span></div><div data-lang-block="en" style={{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center",margin:"18px 0"}}><a href="/?view=studio#studio" style={{background:"#0f766e",color:"#fff",padding:"12px 20px",borderRadius:12,fontWeight:800,textDecoration:"none"}}>Build your resume now — free preview</a><span style={{fontWeight:700,marginInlineStart:12}}>Clean file ready to send • 10 NIS • no subscription</span></div><section className="seo-section" data-lang-block="he">
          <div className="seo-grid">
            {categories.map((cat) => (
              <Link className="seo-card" key={cat.slug} href={`/templates/${cat.slug}/`}>
                <strong>{cat.nameHe}</strong>
                <span>{cat.lead}</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="seo-section" data-lang-block="en" hidden>
          <div className="seo-grid">
            {categories.map((cat) => (
              <Link className="seo-card" key={cat.slug} href={`/templates/${cat.slug}/?lang=en`}>
                <strong>{cat.nameEn}</strong>
                <span>{cat.leadEn}</span>
              </Link>
            ))}
          </div>
        </section>
        <div data-lang-block="he" style={{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center",margin:"18px 0"}}><a href="/?view=studio#studio" style={{background:"#0f766e",color:"#fff",padding:"12px 20px",borderRadius:12,fontWeight:800,textDecoration:"none"}}>בנו קורות חיים עכשיו — תצוגה חינם</a><span style={{fontWeight:700,marginInlineStart:12}}>הורדה נקייה מוכנה לשליחה • 10 ש״ח • בלי מנוי</span></div><div data-lang-block="en" style={{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center",margin:"18px 0"}}><a href="/?view=studio#studio" style={{background:"#0f766e",color:"#fff",padding:"12px 20px",borderRadius:12,fontWeight:800,textDecoration:"none"}}>Build your resume now — free preview</a><span style={{fontWeight:700,marginInlineStart:12}}>Clean file ready to send • 10 NIS • no subscription</span></div><section className="seo-section" data-lang-block="he">
          <h2>דוגמאות מוכנות</h2>
          <p><Link href="/cv-example">קורות חיים לדוגמה</Link> · <Link href="/cv-sales">קורות חיים למכירות</Link> · <Link href="/cv-tech">קורות חיים להייטק</Link> · <Link href="/cv-no-experience">קורות חיים ללא ניסיון</Link></p>
        </section>
        <section className="seo-section" data-lang-block="en" hidden>
          <h2>Ready examples</h2>
          <p><Link href="/cv-example?lang=en">Sample resume</Link> · <Link href="/cv-sales?lang=en">Sales resume</Link> · <Link href="/cv-tech?lang=en">Tech resume</Link> · <Link href="/cv-no-experience?lang=en">No-experience resume</Link></p>
        </section>
        <footer className="seo-footer">
          <p><span data-lang-block="he">QuickCV · קורות חיים בעברית, בלי כאב ראש</span><span data-lang-block="en" hidden>QuickCV · Resumes in Hebrew and English, no headache</span></p>
          <span className="seo-footer-links"><Link href="/"><span data-lang-block="he">חזרה לדף הבית</span><span data-lang-block="en" hidden>Back home</span></Link><Link href="/terms.html"><span data-lang-block="he">תקנון</span><span data-lang-block="en" hidden>Terms</span></Link><Link href="/privacy.html"><span data-lang-block="he">פרטיות</span><span data-lang-block="en" hidden>Privacy</span></Link><Link href="/refund.html"><span data-lang-block="he">החזר</span><span data-lang-block="en" hidden>Refunds</span></Link><Link href="/contact.html"><span data-lang-block="he">צור קשר</span><span data-lang-block="en" hidden>Contact</span></Link></span>
        </footer>
      </div>
    </div>
  );
}

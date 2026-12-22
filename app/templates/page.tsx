import type { Metadata } from "next";
import Link from "next/link";
import { listCategories } from "../lib/categories";
import { SITE_NAME, absUrl } from "../lib/site";

export const metadata: Metadata = {
  title: "תבניות קורות חיים לפי תחום | QuickCV",
  description:
    "תבניות קורות חיים בעברית למכירות, הייטק, סטודנטים ועוד — עם דוגמה כתובה ומשפטים מוכנים לעריכה. PDF חינם עם תווית, או נקי ב-10 ש״ח.",
  alternates: { canonical: absUrl("/templates/") },
  openGraph: {
    title: "תבניות קורות חיים לפי תחום",
    description: "מכירות, הייטק, סטודנטים ושירות לקוחות — דוגמה כתובה לכל תחום. PDF חינם עם תווית, או נקי ב-10 ש״ח ל-30 יום.",
    url: absUrl("/templates/"),
    locale: "he_IL",
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: "/og-v50.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-v50.jpg"] },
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
              <span className="seo-brand-sub">תבניות לפי התפקיד שלכם</span>
            </span>
          </Link>
          <Link className="seo-nav-cta" href="/#studio">
            לסטודיו
          </Link>
        </header>
        <section className="seo-hero" style={{ gridTemplateColumns: "1fr" }}>
          <div>
            <p className="seo-kicker">מאיפה מתחילים?</p>
            <h1 className="seo-h1">קורות חיים לפי התפקיד שלכם</h1>
            <p className="seo-lead">
              בחרו את התחום שלכם ותקבלו דוגמה שכבר כתובה בשפה של התחום — עם משפטים שאפשר לקחת, לשנות למספרים שלכם ולהוריד כ־PDF.
            </p>
          </div>
        </section>
        <section className="seo-section">
          <div className="seo-grid">
            {categories.map((cat) => (
              <Link className="seo-card" key={cat.slug} href={`/templates/${cat.slug}/`}>
                <strong>{cat.nameHe}</strong>
                <span>{cat.lead}</span>
              </Link>
            ))}
          </div>
        </section>
        <footer className="seo-footer">
          <p>QuickCV · קורות חיים בעברית, בלי כאב ראש · v28</p>
          <Link href="/">חזרה לדף הבית</Link>
        </footer>
      </div>
    </div>
  );
}

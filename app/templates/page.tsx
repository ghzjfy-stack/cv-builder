import type { Metadata } from "next";
import Link from "next/link";
import { listCategories } from "../lib/categories";
import { SITE_NAME, absUrl } from "../lib/site";

export const metadata: Metadata = {
  title: "תבניות קורות חיים לפי תחום | QuickCV",
  description:
    "בחרו תבנית קורות חיים למכירות, הייטק, סטודנטים, שירות לקוחות ועוד — עם משפטים מוכנים ופתיחה ישירה לסטודיו.",
  alternates: { canonical: absUrl("/templates/") },
  openGraph: {
    title: "תבניות קורות חיים לפי תחום",
    description: "מכירות, הייטק, סטודנטים ושירות לקוחות — תבניות בעברית מוכנות ל-ATS.",
    url: absUrl("/templates/"),
    locale: "he_IL",
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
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
              <span className="seo-brand-sub">תבניות לפי תחום</span>
            </span>
          </Link>
          <Link className="seo-nav-cta" href="/#studio">
            לסטודיו
          </Link>
        </header>
        <section className="seo-hero" style={{ gridTemplateColumns: "1fr" }}>
          <div>
            <p className="seo-kicker">ספריית תבניות</p>
            <h1 className="seo-h1">קורות חיים לפי תפקיד</h1>
            <p className="seo-lead">
              בחרו את התחום שלכם לקבלת תבנית מותאמת אישית עם ניסוחים מקצועיים מוכנים לשימוש.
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
          <p>QuickCV · מחולל קורות חיים פרימיום</p>
          <Link href="/">חזרה לבית</Link>
        </footer>
      </div>
    </div>
  );
}

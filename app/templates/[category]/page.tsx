import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { builderPresetUrl, getCategory, listCategories } from "../../lib/categories";
import { SITE_NAME, SITE_URL, absUrl } from "../../lib/site";
import { TemplateFaq } from "../TemplateFaq";

type PageProps = {
  params: { category: string };
};

export function generateStaticParams() {
  return listCategories().map((cat) => ({ category: cat.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: PageProps): Metadata {
  const cat = getCategory(params.category);
  if (!cat) return { title: "תבנית לא נמצאה" };
  const url = absUrl(`/templates/${cat.slug}/`);
  const metaDescription = cat.description.replace(/PDF נקי\.?$/, "PDF.") + " תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום.";
  return {
    title: cat.title,
    description: metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: cat.ogTitle,
      description: metaDescription,
      url,
      locale: "he_IL",
      type: "website",
      siteName: SITE_NAME,
      images: [{ url: `/og-v110-${cat.slug}.jpg`, width: 1200, height: 630, alt: `QuickCV — קורות חיים ל${cat.nameHe}, תצוגה חינם` }],
    },
    twitter: {
      card: "summary_large_image",
      title: cat.ogTitle,
      description: metaDescription,
      images: [`/og-v110-${cat.slug}.jpg`],
    },
  };
}

function faqJsonLd(name: string, url: string, faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name,
        url,
        inLanguage: "he-IL",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ראשי", item: SITE_URL + "/" },
          { "@type": "ListItem", position: 2, name: "תבניות", item: absUrl("/templates/") },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  };
}

export default function TemplateCategoryPage({ params }: PageProps) {
  const cat = getCategory(params.category);
  if (!cat) notFound();

  const url = absUrl(`/templates/${cat.slug}/`);
  const metaDescription = cat.description.replace(/PDF נקי\.?$/, "PDF.") + " תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום.";
  const cta = builderPresetUrl(cat);
  const allCats = listCategories();
  const catIndex = allCats.findIndex((item) => item.slug === cat.slug);
  const related = Array.from({ length: 3 }, (_, i) => allCats[(catIndex + 1 + i) % allCats.length]);
  const skillChips = cat.skills.split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <div className="seo-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(cat.h1, url, cat.faqs)) }} />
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
            <Link className="seo-nav-cta" href={cta}><span data-lang-block="he">לעורך</span><span data-lang-block="en" hidden>Open studio</span></Link>
          </span>
        </header>

        <section className="seo-hero" data-lang-block="he">
          <div>
            <p className="seo-kicker">{cat.kicker}</p>
            <h1 className="seo-h1">{cat.h1}</h1>
            <p className="seo-lead">{cat.lead}</p>
            <p className="seo-price-line">תצוגה חינם, הורדה נקייה ב־10 ש״ח ל־30 יום, בלי מנוי.</p>
            <div className="seo-hero-actions">
              <Link className="seo-cta" href={cta}>
                {cat.ctaHe}
              </Link>
              <Link className="seo-cta-ghost" href="/templates/">
                לכל התחומים
              </Link>
            </div>
          </div>
          <aside className="seo-preview" aria-label="דוגמה כתובה שאפשר לערוך">
            <h2>{cat.jobTitle}</h2>
            <p className="role">{cat.nameHe} · דוגמה — תחליפו לפרטים שלכם</p>
            <h3>תקציר</h3>
            <p>{cat.summary}</p>
            <h3>כישורים</h3>
            <div className="seo-chips">
              {skillChips.map((skill) => (
                <span className="seo-chip" key={skill}>{skill}</span>
              ))}
            </div>
            <h3>ניסיון</h3>
            <p>{cat.experience}</p>
          </aside>
        </section>

        <section className="seo-section" aria-labelledby="guide-title" data-lang-block="he">
          <p className="seo-kicker">לפני שמתחילים לכתוב</p>
          <h2 id="guide-title">{cat.guideTitle}</h2>
          <div className="seo-guide">
            {cat.guide.map((step, i) => (
              <article key={step}>
                <p className="seo-kicker">0{i + 1}</p>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="seo-section" aria-labelledby="phrases-title" data-lang-block="he">
          <p className="seo-kicker">אפשר לקחת כמו שזה, רק לשנות מספרים</p>
          <h2 id="phrases-title">{cat.phrasesTitle}</h2>
          <ul className="seo-phrases">
            {cat.phrases.map((phrase) => (
              <li key={phrase}>{phrase}</li>
            ))}
          </ul>
        </section>

        <section className="seo-section" aria-labelledby="faq-title" data-lang-block="he">
          <p className="seo-kicker">שואלים אותנו הרבה</p>
          <h2 id="faq-title">שאלות על קורות חיים {cat.prepositionHe}</h2>
          <TemplateFaq items={cat.faqs} />
        </section>

        <section className="seo-section" aria-labelledby="more-title" data-lang-block="he">
          <h2 id="more-title">עוד תחומים שאולי מתאימים לכם</h2>
          <nav className="seo-related" aria-label="עוד תחומים">
            {related.map((item) => (
              <Link key={item.slug} href={`/templates/${item.slug}/`}>
                {item.nameHe}
              </Link>
            ))}
          </nav>
        </section>

        <div data-lang-block="en" hidden>
          <section className="seo-hero">
            <div>
              <p className="seo-kicker">{cat.nameEn} resume template</p>
              <h2 className="seo-h1">{cat.nameEn} resume</h2>
              <p className="seo-lead">{cat.leadEn} Open the example in the studio, replace every detail with your own, and see the full document before you pay.</p>
              <p className="seo-price-line">Free preview, clean download for 10 ILS for 30 days. No subscription.</p>
              <div className="seo-hero-actions">
                <Link className="seo-cta" href={`${cta.replace("#studio", "")}&lang=en#studio`}>Open the {cat.nameEn} template in the studio</Link>
                <Link className="seo-cta-ghost" href="/templates/?lang=en">All fields</Link>
              </div>
            </div>
            <aside className="seo-preview" aria-label="Editable example">
              <h2>{cat.nameEn}</h2>
              <p className="role">Example — replace it with your details</p>
              <h3>Skills to name clearly</h3>
              <div className="seo-chips">
                {cat.skillsEn.split(",").map((skill) => (
                  <span className="seo-chip" key={skill}>{skill.trim()}</span>
                ))}
              </div>
              <h3>What makes it work</h3>
              <p>Start with a short summary, then experience with dates and measurable achievements. Put education, skills and languages after experience, briefly and honestly.</p>
            </aside>
          </section>
          <section className="seo-section">
            <p className="seo-kicker">Before you start writing</p>
            <h2>How to write a {cat.nameEn} resume</h2>
            <div className="seo-guide">
              <article><p className="seo-kicker">01</p><p>Start from the job ad. Mark the required experience, tools and language level, then close only real gaps in your resume. A keyword you cannot support will fall apart in the interview.</p></article>
              <article><p className="seo-kicker">02</p><p>Use proof, not slogans. Replace “responsible for” with what you did and what changed: customers, volume, time, money, quality or team size.</p></article>
              <article><p className="seo-kicker">03</p><p>Keep it to one readable page where possible. Save a separate version for each job and check the final file on your phone before sending it.</p></article>
            </div>
          </section>
          <section className="seo-section">
            <p className="seo-kicker">שאלות נפוצות</p>
            <h2>Questions about this template</h2>
            <div className="seo-guide">
              <article><h3>Do I need to sign up?</h3><p>No. Open the example, enter your details and see a free preview; the clean download is 10 NIS for 30 days. No account and no password.</p></article>
              <article><h3>What do I get for 10 ILS?</h3><p>A clean PDF, Word, PNG + cover letter ready to send, Word and PNG files, a clean cover letter, and editing and downloads for 30 days. One payment, no subscription.</p></article>
              <article><h3>What if the file did not download?</h3><p>Message us through the contact page. We will first re-open the download; if that does not fix it, you get a full refund.</p></article>
            </div>
          </section>
          <section className="seo-section">
            <h2>More fields that may fit</h2>
            <nav className="seo-related" aria-label="More fields">
              {related.map((item) => (
                <Link key={item.slug} href={`/templates/${item.slug}/?lang=en`}>{item.nameEn}</Link>
              ))}
              <Link href="/templates/?lang=en">All fields</Link>
            </nav>
          </section>
        </div>

        <footer className="seo-footer">
          <p><span data-lang-block="he">QuickCV · קורות חיים בעברית, בלי כאב ראש</span><span data-lang-block="en" hidden>QuickCV · Resumes in Hebrew and English, no headache</span></p>
          <p className="seo-footer-links"><Link href="/"><span data-lang-block="he">חזרה לדף הבית</span><span data-lang-block="en" hidden>Back home</span></Link><Link href="/cv-example"><span data-lang-block="he">דוגמה</span><span data-lang-block="en" hidden>Sample</span></Link>{cat.slug === "sales" ? <Link href="/cv-sales"><span data-lang-block="he">דוגמת מכירות</span><span data-lang-block="en" hidden>Sales example</span></Link> : cat.slug === "hi-tech" ? <Link href="/cv-tech"><span data-lang-block="he">דוגמת הייטק</span><span data-lang-block="en" hidden>Hi-tech example</span></Link> : cat.slug === "students" ? <Link href="/cv-no-experience"><span data-lang-block="he">דוגמה ללא ניסיון</span><span data-lang-block="en" hidden>No-experience example</span></Link> : null}<Link href="/terms.html"><span data-lang-block="he">תקנון</span><span data-lang-block="en" hidden>Terms</span></Link><Link href="/privacy.html"><span data-lang-block="he">פרטיות</span><span data-lang-block="en" hidden>Privacy</span></Link><Link href="/refund.html"><span data-lang-block="he">החזר</span><span data-lang-block="en" hidden>Refunds</span></Link><Link href="/contact.html"><span data-lang-block="he">צור קשר</span><span data-lang-block="en" hidden>Contact</span></Link></p>
        </footer>
      </div>
    </div>
  );
}

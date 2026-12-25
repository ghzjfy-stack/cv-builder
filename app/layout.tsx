import type { Metadata, Viewport } from "next";
import { Frank_Ruhl_Libre, Rubik } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_NAME, SITE_URL } from "./lib/site";
import "./templates/templates.css";

const rubik = Rubik({
  subsets: ["latin", "hebrew"],
  variable: "--font-seo-sans",
  display: "swap",
});

const frank = Frank_Ruhl_Libre({
  subsets: ["latin", "hebrew"],
  variable: "--font-seo-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — תבניות קורות חיים בעברית`,
    template: `%s`,
  },
  description: "תבניות קורות חיים בעברית לפי תחום, עם דוגמה כתובה לכל תחום. תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום, בלי מנוי.",
  robots: { index: true, follow: true },
  // למילוי ידני ב-Vercel env (לא להמציא קודים): GOOGLE_SITE_VERIFICATION, MSVALIDATE_01
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.MSVALIDATE_01 ? { other: { "msvalidate.01": process.env.MSVALIDATE_01 } } : {}),
  },
  icons: { icon: [{ url: "/favicon.ico", sizes: "16x16 32x32 48x48" }, { url: "/icon-96.png", type: "image/png", sizes: "96x96" }, { url: "/icon-192.png", type: "image/png", sizes: "192x192" }, { url: "/favicon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
  manifest: "/manifest.webmanifest",
  openGraph: { type: "website", locale: "he_IL", siteName: SITE_NAME, title: "QuickCV — קורות חיים בעברית שמוכנים ב-3 דקות", description: "בונים ורואים תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום. 10 ש״ח לגרסה נקייה ל-30 יום, בלי מנוי.", url: SITE_URL, images: [{ url: "/og-v110.jpg", width: 1200, height: 630, alt: "QuickCV — קורות חיים בעברית, בלי הרשמה. תצוגה חינם, הורדה נקייה ב-10 ש״ח" }] },
  twitter: { card: "summary_large_image", title: "QuickCV — קורות חיים בעברית, בלי הרשמה", description: "תצוגה חינם, הורדה נקייה ב-10 ש״ח ל-30 יום, בלי מנוי.", images: ["/og-v110.jpg"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3ece1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${rubik.variable} ${frank.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "(function(){try{var q=new URLSearchParams(location.search).get('lang');var l=(q==='en'||q==='he')?q:(localStorage.getItem('qc-lang')==='en'?'en':'he');document.documentElement.lang=l;document.documentElement.dir=l==='en'?'ltr':'rtl';document.documentElement.setAttribute('data-qc-lang',l);}catch(e){}})();" }} />
      </head>
      <body className="seo-body">
        {children}
        <Analytics />
        <script src="/lib/secondaryI18n.js?v=97" defer />
      </body>
    </html>
  );
}

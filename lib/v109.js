/* v109: lang=en leftovers — FAQ answers, free-vs-paid table, footer.
   The generic i18n layers translate exact strings; the multi-line table
   cells and footer field links were never in those pairs, so English
   visitors saw Hebrew there. This layer swaps whole blocks by position
   and restores the Hebrew originals when switching back. */
(function () {
  "use strict";
  function isEn() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "en") return true;
      if (q === "he") return false;
    } catch (e) { /* ignore */ }
    return document.documentElement.lang === "en" ||
      document.documentElement.getAttribute("data-qc-lang") === "en";
  }

  var FAQ_EN = [
    ["Is it a subscription?", "No subscription. Pay 10 NIS once, and it stays open for 30 days."],
    ["Can I use it free?", "Yes. The preview is free. The clean download is 10 NIS for 30 days."],
    ["What if the file does not download?", "Message us. We will resend the file, and if it cannot be fixed — you get a refund."],
    ["Is it ATS-friendly?", "The structure is simple and human-readable. The PDF is an image of the page, so for ATS submission download the Word version — its text is machine-readable. This does not guarantee you will be hired — nobody can promise that."],
    ["Can I edit afterwards?", "Yes, for 30 days from payment, on the same device and browser. Switched device or cleared browser data? Message us on WhatsApp with your order code and phone, and we will restore access."],
    ["Do I need to register?", "No. Start right away, no username or password."],
    ["What happens after payment?", "After payment approval — usually within minutes between 9:00 and 21:00 — the download opens by itself. Help on WhatsApp."]
  ];

  var TABLE_EN = {
    th: ["Free", "10 NIS for 30 days, no subscription"],
    td: [
      "Full preview<br>All templates and colours<br>Import from an existing Word file<br>Job-ad matching<br>A separate version for each job",
      "Clean download: PDF with no watermark<br>Word and PNG<br>Clean cover letter<br>Editing and downloads for 30 days"
    ]
  };

  var FOOTER_EN = {
    "תחומים": "Fields", "מידע": "Info", "הייטק": "Tech", "מכירות": "Sales",
    "סטודנטים": "Students", "כל התחומים": "All fields",
    "קורות חיים לדוגמה": "Sample resume", "קורות חיים למכירות": "Sales resume",
    "קורות חיים להייטק": "Tech resume", "ללא ניסיון": "No experience",
    "תקנון": "Terms", "פרטיות": "Privacy", "החזר": "Refunds", "צור קשר": "Contact",
    "שירות לקוחות": "Customer service", "שיווק": "Marketing", "חינוך": "Education",
    "תפעול": "Operations", "משאבי אנוש": "Human resources", "כספים": "Finance",
    "בריאות": "Healthcare", "משפטים": "Legal", "ניהול מוצר": "Product management",
    "עיצוב": "Design", "אירוח": "Hospitality", "מנהלה": "Administration",
    "הנדסה": "Engineering", "בדיקות תוכנה QA": "QA testing",
    "אנליסט נתונים": "Data analyst", "סייבר ואבטחת מידע": "Cyber & information security",
    "הצלחת לקוח": "Customer success", "קמעונאות ומכירות שטח": "Retail & field sales",
    "קורות חיים בעברית, בלי כאב ראש": "Resumes in Hebrew and English, no headache",
    "צריכים עזרה? כתבו לנו בוואטסאפ": "Need help? Message us on WhatsApp",
    "כל הזכויות שמורות": "All rights reserved",
    "שואלים אותנו הרבה": "Frequently asked"
  };

  function swap(el, enHtml, isHtml) {
    if (!el) return;
    if (el.dataset.qcHe === undefined) {
      el.dataset.qcHe = isHtml ? el.innerHTML : el.textContent;
    }
    if (isEn()) {
      if (isHtml) el.innerHTML = enHtml; else el.textContent = enHtml;
    } else if (isHtml) {
      el.innerHTML = el.dataset.qcHe;
    } else {
      el.textContent = el.dataset.qcHe;
    }
  }

  function apply() {
    var en = isEn();
    /* FAQ block */
    var items = document.querySelectorAll(".home-faq-item");
    items.forEach(function (item, i) {
      var pair = FAQ_EN[i];
      if (!pair) return;
      swap(item.querySelector(".faq-q"), pair[0], false);
      swap(item.querySelector("p"), pair[1], false);
    });
    swap(document.getElementById("home-faq"), FOOTER_EN["שואלים אותנו הרבה"], false);

    /* Free vs paid table (home; terms page has its own EN block) */
    document.querySelectorAll(".qc-free-paid-table").forEach(function (table) {
      if (table.closest("[data-lang-block]")) return;
      table.querySelectorAll("th").forEach(function (th, i) {
        if (TABLE_EN.th[i]) swap(th, TABLE_EN.th[i], false);
      });
      table.querySelectorAll("td").forEach(function (td, i) {
        if (TABLE_EN.td[i]) swap(td, TABLE_EN.td[i], true);
      });
    });

    /* Footer: headings, links, tagline, rights */
    document.querySelectorAll(".home-footer h3, .home-footer a, #home-footer-tag, #home-footer-rights")
      .forEach(function (el) {
        var he = (el.dataset.qcHe !== undefined ? el.dataset.qcHe : el.textContent).trim();
        if (FOOTER_EN[he]) swap(el, FOOTER_EN[he], false);
      });
    /* Footer all-fields lead-in text node */
    document.querySelectorAll(".home-footer nav").forEach(function (nav) {
      nav.childNodes.forEach(function (node) {
        if (node.nodeType !== 3) return;
        if (node.__qcHe === undefined) node.__qcHe = node.textContent;
        if (en && /קורות חיים לפי תחום/.test(node.__qcHe)) {
          node.textContent = node.__qcHe.replace("קורות חיים לפי תחום:", "Resumes by field:");
        } else if (!en) {
          node.textContent = node.__qcHe;
        }
      });
    });
  }

  function boot() {
    apply();
    /* Language switches flip <html lang>; re-apply then. */
    try {
      new MutationObserver(function () { apply(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-qc-lang"] });
    } catch (e) { /* ignore */ }
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-lang], .lang-chip")) {
        setTimeout(apply, 60);
        setTimeout(apply, 350);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

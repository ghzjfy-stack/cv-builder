(function (global) {
    var W = 72;
    var H = 96;
    var BADGES = {
        simple: { kind: "popular", he: "פופולרי", en: "Popular" },
        ink: { kind: "minimal", he: "נקי ומינימליסטי", en: "Minimal" },
        harvard: { kind: "ats", he: "מבנה נקי", en: "Clean layout" },
        swiss: { kind: "modern", he: "מודרני", en: "Modern" },
        compact: { kind: "compact", he: "עמוד אחד", en: "One Page" },
        intern: { kind: "student", he: "סטודנט", en: "Student" },
        academic: { kind: "academic", he: "אקדמי", en: "Academic" },
        pearl: { kind: "modern", he: "מודרני", en: "Modern" },
        cobalt: { kind: "photo", he: "עם תמונה", en: "Photo" },
        "entry-clean": { kind: "entry", he: "כניסה", en: "Entry" },
        "heebo-ats": { kind: "ats", he: "מבנה נקי", en: "Clean layout" },
        "assistant-ats": { kind: "minimal", he: "נקי", en: "Soft" },
        "rubik-pro": { kind: "professional", he: "מקצועי", en: "Professional" },
        "finance-ats": { kind: "finance", he: "כספים", en: "Finance" },
        "legal-ats": { kind: "legal", he: "משפטים", en: "Legal" },
        "health-ats": { kind: "healthcare", he: "בריאות", en: "Healthcare" },
        "student-ats": { kind: "student", he: "סטודנט", en: "Student" },
        "mgmt-ats": { kind: "executive", he: "הנהלה", en: "Executive" },
        charcoal: { kind: "professional", he: "מקצועי", en: "Professional" },
        navy: { kind: "corporate", he: "עסקי", en: "Business" },
        petra: { kind: "timeline", he: "כרונולוגי", en: "Chronological" },
        midnight: { kind: "executive", he: "הנהלה", en: "Executive" },
        emerald: { kind: "colorful", he: "צבעוני", en: "Colorful" },
        azure: { kind: "popular", he: "פופולרי", en: "Popular" },
        mint: { kind: "modern", he: "מודרני", en: "Modern" },
        blush: { kind: "creative", he: "יצירתי", en: "Creative" },
        terracotta: { kind: "new", he: "חדש", en: "New" },
        cream: { kind: "elegant", he: "אלגנטי", en: "Elegant" },
        clinic: { kind: "healthcare", he: "בריאות", en: "Healthcare" },
        europass: { kind: "europe", he: "אירופה", en: "Europe" },
        ivory: { kind: "executive", he: "הנהלה", en: "Executive" },
        gold: { kind: "finance", he: "פיננסי", en: "Finance" },
        espresso: { kind: "professional", he: "מקצועי", en: "Professional" },
        sage: { kind: "professional", he: "מקצועי", en: "Professional" },
        slate: { kind: "tech", he: "הייטק", en: "Tech" },
        wine: { kind: "new", he: "חדש", en: "New" },
        forest: { kind: "consulting", he: "ייעוץ", en: "Consulting" },
        sand: { kind: "sidebar", he: "עיצוב פנים", en: "Interior" },
        split: { kind: "split", he: "משפטים", en: "Legal" },
        premium: { kind: "executive", he: "מנהלים", en: "Executive" },
        signature: { kind: "executive", he: "סיגנצ׳ר", en: "Signature" },
        "teal-sidebar": { kind: "sidebar", he: "שירות", en: "Service" },
        "ink-exec": { kind: "executive", he: "הנהלה", en: "Executive" },
        "student-modern": { kind: "student", he: "סטודנט", en: "Student" },
        "dev-navy": { kind: "tech", he: "הייטק", en: "Tech" },
        "sales-azure": { kind: "sales", he: "מכירות", en: "Sales" },
        "creative-split": { kind: "new", he: "חדש", en: "New" },
        "entry-mint": { kind: "entry", he: "כניסה", en: "Entry" },
        "product-slate": { kind: "tech", he: "מוצר", en: "Product" },
        "consult-forest": { kind: "consulting", he: "ייעוץ", en: "Consulting" },
        "bank-gold": { kind: "finance", he: "בנקאות", en: "Banking" },
        "nurse-clean": { kind: "healthcare", he: "סיעוד", en: "Nursing" },
        "grad-compact": { kind: "compact", he: "עמוד אחד", en: "One Page" },
        "hr-blush": { kind: "people", he: "משאבי אנוש", en: "People" },
        "ops-midnight": { kind: "executive", he: "הנהלה", en: "Executive" },
        "marketing-wine": { kind: "creative", he: "שיווק", en: "Marketing" },
        "designer-terra": { kind: "creative", he: "עיצוב", en: "Design" }
    };

    function hex(value, fallback) {
        var v = String(value || "").trim();
        return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v) ? v : fallback;
    }
    function salt(id) {
        var n = 2166136261;
        for (var i = 0; i < id.length; i++) {
            n ^= id.charCodeAt(i);
            n = Math.imul(n, 16777619);
        }
        return n >>> 0;
    }
    function paperOf(tpl) {
        return "#ffffff";
    }
    function inkOf(tpl) {
        return hex(tpl.colorPalette && tpl.colorPalette.text, "#1c1917");
    }
    function charcoalTone(tpl) {
        if (tpl.skin === "espresso") return "#3e342c";
        if (tpl.skin === "sage") return "#4d5d52";
        if (tpl.skin === "slate") return "#3e4c58";
        if (tpl.skin === "wine") return "#5a3640";
        if (tpl.skin === "forest") return "#31443b";
        return hex(tpl.accent, "#4c4c4c");
    }
    function navyTone(tpl) {
        if (tpl.skin === "midnight") return "#0b1020";
        if (tpl.skin === "emerald") return "#1a3c34";
        if (tpl.skin === "signature") return "#0f766e";
        return hex(tpl.accent, "#12192b");
    }
    function azureHead(tpl) {
        if (tpl.id === "europass") return "#1e4b8c";
        if (tpl.id === "clinic") return "#cfe8e4";
        if (tpl.skin === "mint") return "#d7ece8";
        if (tpl.skin === "blush") return "#ead9d4";
        if (tpl.skin === "terracotta") return "#f0ddd3";
        if (tpl.skin === "cream") return "#f3eadc";
        return "#dce8f0";
    }
    function r(x, y, w, h, fill, extra) {
        return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" ' + (extra || "") + "/>";
    }
    function lines(x, y, w, n, gap, fill, opacity, saltN) {
        var out = "";
        for (var i = 0; i < n; i++) {
            var shorten = ((saltN || 0) + i * 17) % 5;
            var ww = +(w * (shorten === 0 ? 0.58 : shorten === 1 ? 0.78 : shorten === 2 ? 0.92 : 1)).toFixed(2);
            out += r(x, +(y + i * gap).toFixed(2), ww, 1.35, fill, 'rx="0.45" opacity="' + Math.min(0.55, opacity * 1.9) + '"');
        }
        return out;
    }
    function sectionRule(x, y, w, fill) {
        return r(x, y, w, 1.1, fill, 'rx="0.4" opacity="0.85"');
    }
    function innerFor(tpl, lang) {
        var paper = paperOf(tpl);
        var ink = inkOf(tpl);
        var accent = hex(tpl.accent, "#1c1917");
        var s = salt(tpl.id || "");
        var rtl = lang !== "en";
        var layout = tpl.layout;
        var style = tpl.layoutStyle;
        if (layout === "navy") {
            var nsw = 25;
            var side = navyTone(tpl);
            var timeline = tpl.id === "petra";
            return r(0, 0, W, H, paper) + r(0, 0, nsw, H, side) +
                '<circle cx="' + (nsw / 2) + '" cy="14" r="7.2" fill="#c9cdd6"/>' +
                r(4, 24, nsw - 8, 2.2, "#ffffff", 'opacity="0.7"') +
                lines(4, 30, nsw - 8, 8, 6.4, "#ffffff", 0.4, s) +
                r(nsw + 6, 8, 30, 3.4, side, 'rx="0.4"') +
                r(nsw + 6, 13.4, 20, 1.4, ink, 'opacity="0.35"') +
                (timeline
                    ? '<circle cx="' + (nsw + 8) + '" cy="24" r="1.35" fill="' + side + '"/>' +
                      '<circle cx="' + (nsw + 8) + '" cy="40" r="1.35" fill="' + side + '"/>' +
                      '<circle cx="' + (nsw + 8) + '" cy="56" r="1.35" fill="' + side + '"/>' +
                      r(nsw + 7.6, 25.4, 0.8, 30, side, 'opacity="0.35"') +
                      lines(nsw + 12, 22, 28, 12, 5.2, ink, 0.2, s)
                    : sectionRule(nsw + 6, 22, 16, side) + lines(nsw + 6, 27, 35, 12, 4.6, ink, 0.2, s));
        }
        if (layout === "cobalt") {
            var csw = 24;
            var cside = hex(tpl.accent, "#2c4a7c");
            return r(0, 0, W, H, paper) + r(0, 0, csw, H, cside) +
                '<circle cx="' + (csw / 2) + '" cy="13" r="6.8" fill="#d5dbe8"/>' +
                r(4, 23, csw - 8, 2.1, "#ffffff", 'opacity="0.78"') +
                lines(4, 29, csw - 8, 7, 6.2, "#ffffff", 0.42, s) +
                sectionRule(csw + 6, 10, 18, cside) +
                lines(csw + 6, 16, 36, 13, 4.7, ink, 0.2, s + 2);
        }
        if (layout === "charcoal") {
            var csw = 24;
            var cside = charcoalTone(tpl);
            return r(0, 0, W, H, paper) + r(0, 0, csw, H, cside) + r(csw, 0, W - csw, 16, cside) +
                r(5, 6, 14, 14, "#d8d0c8", 'rx="1.2"') +
                r(5, 23, 14, 1.5, "#ffffff", 'opacity="0.55"') +
                lines(5, 28, 14, 8, 6, "#ffffff", 0.38, s) +
                r(csw + 6, 20, 28, 3.2, ink, 'rx="0.4"') +
                r(csw + 6, 25, 18, 1.3, cside) +
                lines(csw + 6, 32, 36, 11, 4.6, ink, 0.2, s + 5);
        }
        if (layout === "premium") {
            var psw = 22;
            var sig = tpl.id === "signature" || tpl.skin === "signature";
            var rail = sig ? "#0f766e" : "#4a4a4a";
            var gold = "#c9a227";
            return r(0, 0, W, H, sig ? "#fdfbf7" : paper) +
                (sig ? r(0, 0, W, 2.4, gold) : "") +
                r(0, 0, psw, H, rail) +
                '<circle cx="' + (psw / 2) + '" cy="14" r="6.2" fill="' + (sig ? gold : "#cfcfcf") + '"/>' +
                lines(3.5, 26, psw - 7, 4, 5.4, "#ffffff", 0.45, s) +
                r(3.5, 50, psw - 7, 1.2, "#ffffff", 'opacity="0.35"') +
                r(3.5, 54, psw - 7, 1.6, "#ffffff", 'opacity="0.75"') +
                r(3.5, 58, (psw - 7) * 0.72, 1.6, "#ffffff", 'opacity="0.75"') +
                r(psw + 5, 8, 34, 3.4, ink, 'rx="0.4"') +
                r(psw + 5, 13, 18, 1.2, ink, 'opacity="0.4"') +
                sectionRule(psw + 5, 22, 16, sig ? gold : rail) +
                r(psw + 5, 28, 38, 4.2, "#efefef", 'rx="0.4"') +
                lines(psw + 5, 36, 38, 10, 4.6, ink, 0.2, s + 3);
        }
        if (layout === "sidebar" || style === "two-column-left") {
            var ssw = 22;
            var sideX = rtl ? W - ssw : 0;
            var mainX = rtl ? 6 : ssw + 5;
            return r(0, 0, W, H, paper) +
                r(sideX, 0, ssw, H, accent, 'opacity="0.16"') +
                r(rtl ? W - 3.2 : 0, 0, 3.2, H, accent) +
                '<circle cx="' + (sideX + ssw / 2) + '" cy="12" r="5.5" fill="' + accent + '"/>' +
                lines(sideX + 3, 22, ssw - 6, 8, 6.4, accent, 0.55, s) +
                r(mainX, 8, 32, 3.4, ink, 'rx="0.4"') +
                r(mainX, 13, 18, 1.3, accent) +
                lines(mainX, 22, 38, 12, 5, ink, 0.2, s + 2);
        }
        if (layout === "split" || style === "two-column-right") {
            var rsw = 22;
            var psideX = rtl ? 0 : W - rsw;
            var pmainX = rtl ? rsw + 5 : 6;
            return r(0, 0, W, H, paper) +
                r(psideX, 4, rsw, H - 8, accent, 'rx="1.4"') +
                lines(psideX + 3, 12, rsw - 6, 9, 7, "#ffffff", 0.55, s) +
                r(pmainX, 8, 32, 3.6, ink, 'rx="0.4"') +
                r(pmainX, 14, 20, 1.2, accent) +
                lines(pmainX, 22, 38, 12, 5, ink, 0.2, s + 4);
        }
        if (layout === "azure") {
            var head = azureHead(tpl);
            var headH = tpl.id === "europass" ? 20 : 16;
            var darkHead = tpl.id === "europass";
            var nameFill = darkHead ? "#ffffff" : accent;
            var rule = darkHead ? "#9bb7e0" : "#d4d8dd";
            var clinicMark = tpl.id === "clinic"
                ? r(58, 5, 7, 2.2, accent, 'rx="0.4"') + r(60.4, 2.6, 2.2, 7, accent, 'rx="0.4"')
                : "";
            return r(0, 0, W, H, paper) + r(0, 0, W, headH, head) +
                r(8, 5, 32, 3.4, nameFill, 'rx="0.45"') +
                r(8, 10, 20, 1.4, nameFill, 'opacity="0.55"') +
                clinicMark +
                r(26, headH + 4, 1, H - headH - 8, rule) +
                r(8, headH + 6, 14, 1.8, accent, 'opacity="0.85"') +
                lines(8, headH + 11, 14, 8, 6.2, ink, 0.22, s) +
                r(31, headH + 6, 18, 1.8, accent, 'opacity="0.7"') +
                lines(31, headH + 11, 33, 11, 5.4, ink, 0.2, s + 3);
        }
        if (layout === "executive") {
            var gold = tpl.id === "gold" || tpl.id === "bank-gold";
            return r(0, 0, W, H, paper) + r(0, 0, W, 22, accent) +
                r(8, 6, 36, 4, "#ffffff", 'rx="0.5"') +
                r(8, 12, 22, 1.6, "#ffffff", 'opacity="0.7"') +
                (gold ? r(0, 22, W, 2.4, "#c4a574") : "") +
                sectionRule(8, 22 + (gold ? 8 : 6), 16, accent) +
                lines(8, 22 + (gold ? 12 : 10), 56, 12, 4, ink, 0.2, s);
        }
        if (layout === "modern" || style === "header-accent") {
            var bar = tpl.id === "cobalt" ? "#1e3a5f" : accent;
            return r(0, 0, W, H, paper) + r(0, 7, 3.2, 16, bar) +
                r(8, 8, 42, 4, ink, 'rx="0.5"') +
                r(8, 14, 26, 1.6, ink, 'rx="0.4" opacity="0.35"') +
                r(8, 24, 16, 3.4, bar, 'rx="1.2" opacity="0.22"') +
                r(8, 30, 48, 1.2, ink, 'opacity="0.16"') +
                r(8, 34, 40, 1.2, ink, 'opacity="0.16"') +
                r(8, 42, 14, 3.4, bar, 'rx="1.2" opacity="0.22"') +
                lines(8, 48, 50, 9, 4.2, ink, 0.2, s);
        }
        if (layout === "compact") {
            return r(0, 0, W, H, paper) + r(6, 6, 60, 3.4, accent, 'rx="0.4"') +
                r(6, 11.2, 34, 1.5, ink, 'opacity="0.35"') +
                r(6, 16, W - 12, 0.7, accent, 'opacity="0.35"') +
                lines(6, 20, 60, 18, 3.6, ink, 0.2, s);
        }
        if (layout === "minimal") {
            return r(0, 0, W, H, paper) + r(16, 10, 40, 3.2, ink, 'rx="0.5"') +
                r(22, 15.4, 28, 1.4, ink, 'rx="0.4" opacity="0.32"') +
                r(26, 19, 20, 0.9, accent, 'rx="0.4"') +
                lines(12, 28, 48, 10, 5.2, ink, accent !== "#1c1917" ? 0.2 : 0.16, s);
        }
        var centered = layout === "classic" || tpl.id === "harvard" || tpl.id === "academic";
        var nameW = centered ? 38 : 44;
        var nameX = centered ? (W - nameW) / 2 : 8;
        var ruleW = centered ? 22 : 28;
        var ruleX = centered ? (W - ruleW) / 2 : 8;
        return r(0, 0, W, H, paper) +
            r(nameX, 8, nameW, 4.2, ink, 'rx="0.6"') +
            r(ruleX, 14.4, ruleW, 1.2, accent, 'rx="0.4"') +
            r(centered ? 24 : 8, 17.2, centered ? 24 : 20, 1.6, ink, 'rx="0.4" opacity="0.35"') +
            sectionRule(8, 26, 18, accent) +
            lines(8, 30, 56, 12, 3.6, ink, 0.22, s);
    }
    function badgeOf(tpl) {
        if (BADGES[tpl.id]) return BADGES[tpl.id];
        var tags = tpl.styleTags || [];
        if (tags.indexOf("executive") >= 0) return { kind: "executive", he: "הנהלה", en: "Executive" };
        if (tags.indexOf("creative") >= 0) return { kind: "creative", he: "יצירתי", en: "Creative" };
        if (tags.indexOf("minimal") >= 0) return { kind: "minimal", he: "נקי ומינימליסטי", en: "Minimal" };
        if (tpl.atsOptimized) return { kind: "ats", he: "מבנה נקי", en: "Clean layout" };
        if (tags.indexOf("modern") >= 0) return { kind: "modern", he: "מודרני", en: "Modern" };
        if (tags.indexOf("colorful") >= 0) return { kind: "colorful", he: "צבעוני", en: "Colorful" };
        return { kind: "professional", he: "מקצועי", en: "Professional" };
    }
    function badgeHtml(tpl, lang, badge) {
        badge = badge || badgeOf(tpl);
        var label = lang === "en" ? badge.en : badge.he;
        var aria = badge.kind === "ats" ? (lang === "en" ? "Clean-layout template" : "תבנית במבנה נקי") : label;
        return '<span class="tpl-badge tpl-badge-' + badge.kind + '" aria-label="' + aria + '">' + label + "</span>";
    }
    function thumbHtml(tpl, lang) {
        var paper = paperOf(tpl);
        var inner = innerFor(tpl, lang).replace(/<circle[^>]*r="(?:[5-9]|\d{2,})[^>]*\/>/g, "");
        var sub = lang === "en" ? (tpl.subEn || tpl.subHe) : (tpl.subHe || tpl.subEn);
        var name = String(sub || "").split(/[·•]/)[0].trim() || (lang === "en" ? "Noa Cohen" : "נועה כהן");
        name = name.replace(/&/g, "&amp;").replace(/</g, "&lt;");
        var exp = lang === "en" ? "Experience" : "ניסיון";
        var skills = lang === "en" ? "Skills" : "כישורים";
        var role = String(sub || "").split(/[·•]/)[1] ? String(sub).split(/[·•]/)[1].trim() : (lang === "en" ? "Operations Lead" : "מוביל/ת תפעול");
        role = role.replace(/&/g, "&amp;").replace(/</g, "&lt;");
        var bullet = lang === "en" ? "▲ 40 new business clients" : "▲ פתחתי 40 לקוחות עסקיים";
        var bullet2 = lang === "en" ? "▲ Cut response time by 30%" : "▲ קיצרתי זמן מענה ב־30%";
        var chip1 = "Excel", chip2 = lang === "en" ? "CRM" : "CRM", chip3 = lang === "en" ? "Team lead" : "ניהול צוות";
        var contact = lang === "en" ? "054-***-**88 · g***@gmail.com" : "054-***-**88 · g***@gmail.com";
        var wow = lang === "en" ? "Full sample" : "דוגמה מלאה";
        return '<div class="template-thumb tpl-mini" data-thumb-id="' + (tpl.id || "") + '" data-thumb-layout="' + (tpl.layout || "") + '" aria-hidden="true">' +
            '<svg viewBox="0 0 ' + W + " " + H + '" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMin slice" style="background:' + paper + '">' +
            inner + "</svg>" +
            '<span class="tpl-mini-cv"><b>' + name + '</b><u>' + role + '</u><small>' + contact + '</small><i>' + exp + '</i><s>' + bullet + '</s><s>' + bullet2 + '</s><i>' + skills + '</i><span class="tpl-chips"><em>' + chip1 + '</em><em>' + chip2 + '</em><em>' + chip3 + '</em></span></span><span class="tpl-wow">' + wow + '</span></div>';
    }
    function cardHtml(tpl, lang, id) {
        id = id || tpl.id;
        var useLabel = lang === "en" ? "Use This Template" : "השתמשו בתבנית זו";
        var sub = lang === "en" ? (tpl.subEn || tpl.subHe || "") : (tpl.subHe || tpl.subEn || "");
        var title = lang === "en" ? (tpl.titleEn || tpl.title || "") : (tpl.titleHe || tpl.title || "");
        var badge = badgeOf(tpl);
        var badgeLabel = lang === "en" ? badge.en : badge.he;
        var titleText = String(title).trim();
        if (badge.he === "יצירתי" && (titleText === badgeLabel || /יצירתי/.test(titleText))) {
            badge = { kind: "new", he: "חדש", en: "New" };
            badgeLabel = lang === "en" ? badge.en : badge.he;
        }
        var badgeMark = titleText === String(badgeLabel).trim() ? "" : badgeHtml(tpl, lang, badge);
        return '<article class="template-card" data-example="' + id + '" data-ats="' + (tpl.atsOptimized ? "1" : "0") + '" aria-pressed="false">' +
            badgeMark + thumbHtml(tpl, lang) +
            '<div class="template-card-meta"><span class="template-card-title">' + title + "</span>" +
            '<span class="template-card-sub">' + sub + "</span></div>" +
            '<span class="template-card-hover" aria-hidden="true"><button type="button" class="template-use-btn" data-use-template="' + id + '">' + useLabel + "</button></span>" +
            "</article>";
    }

    global.QCTemplateThumbs = { badgeOf: badgeOf, badgeHtml: badgeHtml, thumbHtml: thumbHtml, cardHtml: cardHtml };
})(typeof window !== "undefined" ? window : this);

/* v127: distinct example content per template card + homepage examples. */
(function(){
  'use strict';
  if (window.__qcV127Examples) return;
  window.__qcV127Examples = true;
  var BY_KEY = [
    ['מנהלת מוצר', ['השקתי פיצ׳ר חיפוש שהעלה המרות ב-18%', 'הובלתי רודמאפ עם צוות של 6 מפתחים'], ['Figma','Jira','SQL']],
    ['מנכ', ['הובלתי צמיחת הכנסות של 42% בשנתיים', 'ניהלתי תקציב שנתי של 25 מיליון ₪'], ['אסטרטגיה','P&L','משא ומתן']],
    ['מנהל מוצר', ['קיצרתי זמן אונבורדינג מ-3 ימים לשעה', 'ניתחתי נתוני שימוש של 80 אלף משתמשים'], ['A/B','Mixpanel','API']],
    ['שיווק', ['הגדלתי לידים אורגניים פי 3 בחצי שנה', 'ניהלתי קמפיינים בתקציב 120 אלף ₪ בחודש'], ['SEO','Ads','Meta']],
    ['מורה', ['העליתי ממוצע כיתה מ-72 ל-86 בשנה אחת', 'פיתחתי מערכי שיעור דיגיטליים ל-5 שכבות'], ['ניהול כיתה','Classroom','חינוך מיוחד']],
    ['לקוחות', ['שמרתי על 96% חידושי לקוחות בשנה', 'הובלתי הטמעה ל-30 ארגונים במקביל'], ['Salesforce','CS','הדרכה']],
    ['מכירות', ['סגרתי עסקאות בהיקף 1.8 מיליון ₪ ברבעון', 'בניתי צינור מכירות של 140 הזדמנויות'], ['HubSpot','משא ומתן','B2B']],
    ['מפתח', ['בניתי API שמשרת 2 מיליון בקשות ביום', 'קיצרתי זמן טעינה של האפליקציה ב-55%'], ['React','Node.js','PostgreSQL']],
    ['מעצב', ['עיצבתי מחדש אפליקציה עם 4.8 כוכבים בחנות', 'בניתי מערכת עיצוב ל-40 מסכים'], ['Figma','UX Research','DS']],
    ['חשבונאות', ['סגרתי דוחות רבעוניים ב-3 ימים במקום 10', 'חסכתי 12% בעלויות תפעול שנתיות'], ['SAP','Excel','ביקורת']]
  ];
  var FALLBACK = [
    [['הובלתי פרויקט חוצה-ארגון ב-4 מחלקות','שיפרתי מדד שביעות רצון ל-94%'],['פרויקטים','ניתוח נתונים','עבודת צוות']],
    [['הטמעתי תהליך חדש שחסך 15 שעות שבועיות','הדרכתי 12 עובדים חדשים'],['הדרכה','תפעול','תהליכים']],
    [['הגדלתי פעילות דיגיטלית ב-67% בשנה','בניתי שיתופי פעולה עם 20 שותפים'],['דיגיטל','שותפויות','תוכן']],
    [['ניהלתי תקציב פרויקט של 3 מיליון ₪','עמדתי בכל אבני הדרך לפני הזמן'],['תקציב','תכנון','בקרה']],
    [['פתרתי 98% מהפניות תוך 24 שעות','כתבתי מדריכים שהפחיתו פניות ב-35%'],['שירות','תיעוד','פתרון בעיות']],
    [['הובלתי מעבר למערכת חדשה בלי השבתה','אוטמטתי דוחות ידניים של צוות שלם'],['אוטומציה','מערכות','דוחות']]
  ];
  function cardOf(node){
    var n = node.parentElement;
    while (n && n !== document.body) {
      var cls = typeof n.className === 'string' ? n.className : '';
      if (n.hasAttribute && (n.hasAttribute('data-template') || /template|thumb|card/i.test(cls))) return n;
      n = n.parentElement;
    }
    return node.parentElement;
  }
  function replaceInCard(card, data, idx){
    if (!card || card.dataset.qcV127Example) return;
    var bullets = data[0], chips = data[1], chipIdx = 0;
    var walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    var changed = false;
    nodes.forEach(function(t){
      var v = t.nodeValue;
      if (v.indexOf('40 לקוחות עסקיים') >= 0) { t.nodeValue = v.replace(/[^•\n]*40 לקוחות עסקיים[^\n]*/, bullets[0]); changed = true; }
      else if (v.indexOf('קיצרתי זמן מענה') >= 0) { t.nodeValue = v.replace(/[^•\n]*קיצרתי זמן מענה[^\n]*/, bullets[1]); changed = true; }
      else if (/^\s*(CRM|Excel|ניהול לקוחות)\s*$/.test(v)) { t.nodeValue = chips[Math.min(chipIdx++, chips.length - 1)]; changed = true; }
    });
    if (changed) card.dataset.qcV127Example = String(idx);
  }
  function fixCards(){
    var seen = [];
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var hits = [];
    while (walker.nextNode()) {
      if (walker.currentNode.nodeValue.indexOf('40 לקוחות עסקיים') >= 0) hits.push(walker.currentNode);
    }
    hits.forEach(function(node, i){
      var card = cardOf(node);
      if (!card || seen.indexOf(card) >= 0) return;
      seen.push(card);
      var text = card.textContent || '';
      var data = null;
      for (var k = 0; k < BY_KEY.length; k++) {
        if (text.indexOf(BY_KEY[k][0]) >= 0) { data = [BY_KEY[k][1], BY_KEY[k][2]]; break; }
      }
      if (!data) data = FALLBACK[i % FALLBACK.length];
      replaceInCard(card, data, i);
    });
    /* homepage examples: distinct names per field */
    var w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (w2.nextNode()) nodes.push(w2.currentNode);
    nodes.forEach(function(t){
      if (t.nodeValue.indexOf('נועה כהן · Full-Stack') >= 0) t.nodeValue = t.nodeValue.replace('נועה כהן · Full-Stack', 'עידו שפירא · Full-Stack');
      else if (t.nodeValue.indexOf('נועה כהן ·') >= 0 && t.nodeValue.indexOf('מכירות') < 0 && t.nodeValue.indexOf('נועה כהן · מנהלת') < 0) t.nodeValue = t.nodeValue.replace('נועה כהן ·', 'מאיה רוזן ·');
    });
  }
  var queued = false;
  function queue(){ if (queued) return; queued = true; setTimeout(function(){ queued = false; fixCards(); }, 80); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixCards);
  else fixCards();
  [400, 1200, 3000].forEach(function(ms){ setTimeout(fixCards, ms); });
  if (window.MutationObserver) new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });
})();


/* v198: cards show real text only — strip the skeleton SVG at source. */
(function () {
  var api = window.QCTemplateThumbs;
  if (!api || api.__qc198) return;
  api.__qc198 = true;
  function strip(html) { return String(html || '').replace(/<svg[\s\S]*?<\/svg>/gi, ''); }
  ['thumbHtml', 'homeThumbHtml', 'cardHtml'].forEach(function (name) {
    if (typeof api[name] !== 'function') return;
    var original = api[name];
    api[name] = function () { return strip(original.apply(this, arguments)); };
  });
})();

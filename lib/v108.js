/* QuickCV v108: pre-payment check. Purely local — no CV content is sent
   to the server or analytics. Runs before an order is created; the user
   can always continue to payment anyway. */
(function (global) {
    'use strict';
    var SAMPLE_NAMES = ['נועה כהן', 'noa cohen', 'ישראל ישראלי', 'israel israeli'];
    var SAMPLE_EMAILS = ['noa.cohen@email.com', 'israel@example.com', 'israel.israeli@example.com', 'name@example.com'];
    var TEXT_FIELDS = [
        'in-name', 'in-title', 'in-phone', 'in-email', 'in-location', 'in-linkedin',
        'in-summary', 'in-skills', 'in-languages', 'in-references',
        'in-cl-company', 'in-cl-recipient', 'in-cl-role', 'in-cl-body'
    ];
    var LABELS = {
        'in-name': ['שם מלא', 'Full name'],
        'in-title': ['תפקיד', 'Role / title'],
        'in-phone': ['טלפון', 'Phone'],
        'in-email': ['אימייל', 'Email'],
        'in-location': ['מיקום', 'Location'],
        'in-linkedin': ['לינקדאין', 'LinkedIn'],
        'in-summary': ['תקציר', 'Summary'],
        'in-skills': ['כישורים', 'Skills'],
        'in-languages': ['שפות', 'Languages'],
        'in-references': ['המלצות', 'References'],
        'in-cl-company': ['חברה (מכתב מקדים)', 'Company (cover letter)'],
        'in-cl-recipient': ['נמען (מכתב מקדים)', 'Recipient (cover letter)'],
        'in-cl-role': ['משרה (מכתב מקדים)', 'Role (cover letter)'],
        'in-cl-body': ['מכתב מקדים', 'Cover letter']
    };
    var continueFn = null;
    var lastIssues = [];

    function en() { return global.QCCvLang === 'en'; }
    function val(id) {
        var el = document.getElementById(id);
        return el && 'value' in el ? String(el.value || '').trim() : '';
    }
    function digits(s) { return String(s || '').replace(/\D/g, ''); }
    function phoneOk(raw) {
        var d = digits(raw);
        if (d.indexOf('972') === 0 && d.length >= 11) d = '0' + d.slice(3);
        return d.length >= 9 && d.length <= 10 && d !== '0500000000';
    }
    function fieldLabel(el) {
        if (el && el.id && LABELS[el.id]) return LABELS[el.id][en() ? 1 : 0];
        if (el && el.hasAttribute && el.hasAttribute('data-job-dates')) return en() ? 'Job dates' : 'תאריכי משרה';
        if (el && el.hasAttribute && el.hasAttribute('data-entry-dates')) return en() ? 'Dates' : 'תאריכים';
        if (el && el.hasAttribute && (el.hasAttribute('data-job-desc') || el.getAttribute('data-job-field') === 'description')) return en() ? 'Job description' : 'תיאור משרה';
        if (el && el.hasAttribute && (el.hasAttribute('data-job-role') || el.hasAttribute('data-entry-title'))) return en() ? 'Role' : 'תפקיד';
        if (el && el.hasAttribute && (el.hasAttribute('data-job-employer') || el.hasAttribute('data-entry-org'))) return en() ? 'Company / school' : 'חברה / מוסד';
        return en() ? 'Resume text' : 'טקסט בקורות החיים';
    }
    function parseDateRange(raw) {
        var s = String(raw || '');
        var found = [];
        var re = /(\d{1,2})[\/.\-](\d{4})|(\d{4})[\/.\-](\d{1,2})(?!\d)|(\d{4})/g;
        var m;
        while ((m = re.exec(s)) !== null) {
            if (m[1] && m[2]) found.push(Number(m[2]) * 12 + Number(m[1]));
            else if (m[3] && m[4]) found.push(Number(m[3]) * 12 + Number(m[4]));
            else if (m[5]) found.push(Number(m[5]) * 12 + 1);
            if (found.length >= 2) break;
        }
        return found;
    }
    function collectIssues() {
        var issues = [];
        var seen = {};
        function add(el, he, enText) {
            var key = (el && (el.id || el.getAttribute('data-job-field') || el.getAttribute('data-entry-field')) || '') + '|' + he;
            if (seen[key]) return;
            seen[key] = true;
            issues.push({ el: el || null, text: en() ? enText : he });
        }
        var name = val('in-name'), title = val('in-title'), phone = val('in-phone'), email = val('in-email');
        if (!name) add(document.getElementById('in-name'), 'חסר שם מלא', 'Missing full name');
        else if (SAMPLE_NAMES.indexOf(name.toLowerCase()) >= 0) {
            add(document.getElementById('in-name'), 'השם הוא שם הדוגמה — החליפו בשם שלכם', 'The name is still the sample name — replace it with yours');
        }
        if (!title) add(document.getElementById('in-title'), 'חסר תפקיד', 'Missing role / title');
        if (!phone) add(document.getElementById('in-phone'), 'חסר טלפון', 'Missing phone');
        else if (!phoneOk(phone)) add(document.getElementById('in-phone'), 'הטלפון קצר מדי או שהוא מספר הדוגמה', 'The phone looks too short, or it is the sample number');
        if (!email) add(document.getElementById('in-email'), 'חסר אימייל', 'Missing email');
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || SAMPLE_EMAILS.indexOf(email.toLowerCase()) >= 0) {
            add(document.getElementById('in-email'), 'האימייל לא תקין או שהוא אימייל הדוגמה', 'The email looks invalid, or it is the sample email');
        }
        // Placeholder / X scan over CV text fields (visible structured entries included).
        var scan = [];
        TEXT_FIELDS.forEach(function (id) {
            var el = document.getElementById(id);
            if (el) scan.push(el);
        });
        document.querySelectorAll('[data-job-field], [data-entry-field]').forEach(function (el) {
            if (scan.indexOf(el) < 0) scan.push(el);
        });
        scan.forEach(function (el) {
            var text = 'value' in el ? String(el.value || '') : '';
            if (!text.trim()) return;
            if (/\[[^\]\n]{1,60}\]/.test(text)) {
                add(el, 'נשאר טקסט בסוגריים מרובעים ב' + fieldLabel(el), 'Bracketed placeholder left in ' + fieldLabel(el));
            } else if (/(^|[^A-Za-z])X{1,3}(?=$|[^A-Za-z])/.test(text)) {
                add(el, 'נשאר X במקום מספר ב' + fieldLabel(el), 'An X placeholder is left instead of a number in ' + fieldLabel(el));
            }
        });
        // Reversed date ranges in structured date fields.
        document.querySelectorAll('[data-job-dates], [data-entry-dates]').forEach(function (el) {
            var range = parseDateRange(el.value);
            if (range.length >= 2 && range[1] < range[0]) {
                add(el, 'תאריך הסיום לפני תאריך ההתחלה ב' + fieldLabel(el), 'The end date is before the start date in ' + fieldLabel(el));
            }
        });
        // Overflow beyond one page, using the existing preview calculation.
        var measurable = false;
        try {
            if (global.QCPageFit && typeof QCPageFit.update === 'function') QCPageFit.update();
            var wrap = document.getElementById('cv-preview-wrapper');
            if (wrap && wrap.getBoundingClientRect().width >= 40 && Number(wrap.dataset.usableH || 0) > 0) {
                measurable = true;
                if (wrap.classList.contains('cv-over-one-page')) {
                    add(document.getElementById('in-summary'),
                        'התוכן גולש מעבר לעמוד אחד — קצרו מעט כדי שיישאר קריא',
                        'The content flows past one page — shorten it a little to keep it readable');
                }
            }
        } catch (err) { /* overflow check is best-effort; never block payment */ }
        api.lastOverflowMeasurable = measurable;
        return issues.slice(0, 12);
    }
    function closeModal() {
        var modal = document.getElementById('prepay-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        modal.setAttribute('aria-hidden', 'true');
        if (typeof global.unlockQcModalScroll === 'function') global.unlockQcModalScroll('prepay');
    }
    function jumpTo(issue) {
        closeModal();
        var el = issue && issue.el;
        if (typeof global.goStep === 'function') {
            try { global.goStep(2); } catch (err) { /* ignore */ }
        }
        window.setTimeout(function () {
            if (!el) return;
            try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (err) { /* ignore */ }
            el.classList.add('qc-field-highlight');
            window.setTimeout(function () { el.classList.remove('qc-field-highlight'); }, 2600);
            if (typeof el.focus === 'function') {
                try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
            }
        }, 90);
    }
    function openModal(issues) {
        var modal = document.getElementById('prepay-modal');
        if (!modal) return false;
        var title = document.getElementById('prepay-title');
        var lead = document.getElementById('prepay-lead');
        var list = document.getElementById('prepay-issues');
        var fixBtn = document.getElementById('btn-prepay-fix');
        var contBtn = document.getElementById('btn-prepay-continue');
        if (title) title.textContent = en() ? 'Just before payment' : 'רגע לפני תשלום';
        if (lead) lead.textContent = en()
            ? 'A few things are worth fixing first. Tap an item to jump to it.'
            : 'כמה דברים שכדאי לתקן קודם. לחצו על פריט כדי לקפוץ אליו.';
        if (list) {
            list.innerHTML = '';
            issues.forEach(function (issue) {
                var li = document.createElement('li');
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'prepay-issue';
                btn.textContent = issue.text;
                btn.addEventListener('click', function () { jumpTo(issue); });
                li.appendChild(btn);
                list.appendChild(li);
            });
        }
        if (fixBtn) {
            fixBtn.textContent = en() ? 'Fix now' : 'לתקן עכשיו';
            fixBtn.onclick = function () { jumpTo(issues[0]); };
        }
        if (contBtn) {
            contBtn.textContent = en() ? 'Continue to payment anyway' : 'להמשיך לתשלום בכל זאת';
            contBtn.onclick = function () {
                closeModal();
                var fn = continueFn;
                continueFn = null;
                if (fn) fn();
            };
        }
        if (typeof global.lockQcModalScroll === 'function') global.lockQcModalScroll('prepay');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modal.setAttribute('aria-hidden', 'false');
        window.setTimeout(function () { if (fixBtn) fixBtn.focus(); }, 40);
        return true;
    }
    /* Returns true when payment may proceed immediately; false when the
       modal is shown (continueFn runs if the user chooses to continue). */
    function check(onContinue) {
        var issues;
        try { issues = collectIssues(); } catch (err) { return true; }
        lastIssues = issues;
        if (!issues.length) return true;
        continueFn = typeof onContinue === 'function' ? onContinue : null;
        return !openModal(issues);
    }
    function bind() {
        var modal = document.getElementById('prepay-modal');
        if (!modal || modal.__qcBound) return;
        modal.__qcBound = true;
        var backdrop = modal.querySelector('.examples-backdrop');
        if (backdrop) backdrop.addEventListener('click', closeModal);
        var close = document.getElementById('btn-prepay-close');
        if (close) close.addEventListener('click', closeModal);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
    else bind();

    var api = {
        check: check,
        collectIssues: collectIssues,
        close: closeModal,
        lastIssues: function () { return lastIssues; },
        lastOverflowMeasurable: false
    };
    global.QCPrepayCheck = api;
})(window);

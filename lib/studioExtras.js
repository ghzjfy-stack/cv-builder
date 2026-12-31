(function (global) {
    var LABELS = {
        he: {
            clTitle: 'מכתב מקדים תואם',
            clHint: 'עמוד אחד באותו גופן וצבע הדגשה. נכלל בהורדה בלי תשלום נוסף.',
            clCompany: 'שם החברה',
            clRecipient: 'נמען (אופציונלי)',
            clRole: 'המשרה שאליה פונים',
            clBody: 'גוף המכתב',
            clGenerate: 'הכינו מכתב מהפרטים שלי',
            clTab: 'מכתב מקדים',
            cvTab: 'קורות חיים',
            spell: 'נמצאו שגיאות אפשריות ב: {labels}. אפשר המשיכו לתשלום או לחזור ולתקן.'
        },
        en: {
            clTitle: 'Matching cover letter',
            clHint: 'One page in the same font and accent. Included with download at no extra charge.',
            clCompany: 'Company',
            clRecipient: 'Recipient (optional)',
            clRole: 'Role you are applying for',
            clBody: 'Letter body',
            clGenerate: 'Generate from the CV',
            clTab: 'Cover letter',
            cvTab: 'Resume',
            spell: 'Possible typos in: {labels}. You can still pay, or go back and fix them.'
        }
    };

    function pack() {
        return LABELS[global.QCCvLang === 'en' ? 'en' : 'he'];
    }

    function setText(id, text) {
        var el = document.getElementById(id);
        if (el && text) el.textContent = text;
    }

    function applyClLabels() {
        var p = pack();
        setText('cl-toggle-title', p.clTitle);
        setText('cl-toggle-hint', p.clHint);
        setText('label-cl-company', p.clCompany);
        setText('label-cl-recipient', p.clRecipient);
        setText('label-cl-role', p.clRole);
        setText('label-cl-body', p.clBody);
        setText('btn-cl-generate', p.clGenerate);
        setText('doc-tab-cv', p.cvTab);
        setText('doc-tab-letter', p.clTab);
    }

    function setStudioDoc(kind) {
        var letter = kind === 'letter';
        document.body.classList.toggle('qc-doc-letter', letter);
        var cvTab = document.getElementById('doc-tab-cv');
        var clTab = document.getElementById('doc-tab-letter');
        if (cvTab) cvTab.setAttribute('aria-pressed', letter ? 'false' : 'true');
        if (clTab) clTab.setAttribute('aria-pressed', letter ? 'true' : 'false');
        if (letter) {
            var box = document.getElementById('include-cover-letter');
            if (box && !box.checked) {
                box.checked = true;
                onCoverLetterToggle();
            }
            if (global.QCCoverLetter) QCCoverLetter.render();
        }
    }

    function onCoverLetterToggle() {
        var on = !!(document.getElementById('include-cover-letter') && document.getElementById('include-cover-letter').checked);
        var panel = document.getElementById('cover-letter-panel');
        if (panel) panel.hidden = !on;
        if (on && global.QCCoverLetter) {
            var body = document.getElementById('in-cl-body');
            if (body && !String(body.value || '').trim()) QCCoverLetter.fillGenerated();
            else QCCoverLetter.render();
            setStudioDoc('letter');
        }
        if (!on) setStudioDoc('cv');
        var bump = document.getElementById('order-bump');
        if (bump && bump.checked !== on) {
            bump.checked = on;
            bump.dispatchEvent(new Event('change', { bubbles: true }));
        }
        if (global.QCDraft) QCDraft.saveSoon();
    }

    function onCoverLetterBodyInput() {
        var body = document.getElementById('in-cl-body');
        if (body) body.dataset.autogen = '0';
        if (!document.body.classList.contains('qc-doc-letter')) setStudioDoc('letter');
        if (typeof global.updateCV === 'function') global.updateCV();
        if (global.QCCoverLetter) QCCoverLetter.render();
    }

    function bindCoverLetterPreview() {
        ['in-cl-company', 'in-cl-recipient', 'in-cl-role', 'in-cl-body'].forEach(function (id) {
            var el = document.getElementById(id);
            if (!el || el.dataset.qcClPreviewBound) return;
            el.dataset.qcClPreviewBound = '1';
            var show = function () {
                if (!document.body.classList.contains('qc-doc-letter')) setStudioDoc('letter');
                if (global.QCCoverLetter) QCCoverLetter.render();
            };
            el.addEventListener('focus', show);
            el.addEventListener('input', show);
        });
    }

    function syncCoverLetterPreview() {
        var bodyEl = document.getElementById('in-cl-body');
        if (!global.QCCoverLetter) return;
        if (bodyEl && bodyEl.dataset.autogen === '1' && QCCoverLetter.enabled()) {
            bodyEl.value = QCCoverLetter.generateBody();
        }
        QCCoverLetter.render();
    }

    function bindBeforeAfter() {
        /* Landing compare is a static side-by-side layout; no slider binding. */
    }

    function syncExampleNote() {
        var note = document.getElementById('preview-example-note');
        if (!note) return;
        var ids = ['in-name', 'in-title', 'in-phone', 'in-email', 'in-location', 'in-summary', 'in-experience', 'in-education', 'in-skills'];
        var empty = ids.every(function (id) {
            var el = document.getElementById(id);
            return !el || !String(el.value || '').trim();
        });
        note.hidden = !empty;
        note.textContent = global.QCCvLang === 'en'
            ? 'This is just an example. Fill in your details and the preview will switch to yours.'
            : 'זו רק דוגמה. מלאו את הפרטים שלכם והתצוגה תתחלף בהם.';
    }

    function wrapUpdate() {
        var orig = global.updateCV;
        if (typeof orig !== 'function' || orig.__qcExtras) return;
        var wrapped = function () {
            orig.apply(this, arguments);
            try { syncCoverLetterPreview(); } catch (e) { /* ignore */ }
            try { syncExampleNote(); } catch (e) { /* ignore */ }
        };
        wrapped.__qcExtras = true;
        global.updateCV = wrapped;
    }

    function wrapPay() {
        var orig = global.openPaymentModal;
        if (typeof orig !== 'function' || orig.__qcExtras) return;
        var wrapped = function () {
            var issues = global.QCSpell ? QCSpell.scanAll() : [];
            var banner = document.getElementById('pay-spell-banner');
            if (banner) {
                if (issues.length) {
                    var labels = [];
                    issues.forEach(function (item) {
                        if (labels.indexOf(item.label) < 0) labels.push(item.label);
                    });
                    banner.textContent = pack().spell.replace('{labels}', labels.join(', '));
                    banner.classList.add('is-on');
                } else {
                    banner.textContent = '';
                    banner.classList.remove('is-on');
                }
            }
            return orig.apply(this, arguments);
        };
        wrapped.__qcExtras = true;
        global.openPaymentModal = wrapped;
    }

    function wrapLang() {
        var orig = global.setCvLang;
        if (typeof orig !== 'function' || orig.__qcExtras) return;
        var wrapped = function () {
            var result = orig.apply(this, arguments);
            applyClLabels();
            syncExampleNote();
            applyGuaranteeCopy();
            return result;
        };
        wrapped.__qcExtras = true;
        global.setCvLang = wrapped;
    }

    function restoreCoverLetter() {
        /* Cover-letter opt-in checkbox removed from the form for MVP. */
    }

    function applyGuaranteeCopy() {
        var i18n = (global.CV_I18N && global.CV_I18N[global.QCCvLang === 'en' ? 'en' : 'he']) || {};
        var accessCopy = i18n.payGuarantee || 'תשלום חד-פעמי • ללא מנוי וללא התחייבות';
        var microCopy = i18n.payMicrocopy || 'תשלום חד-פעמי • ללא מנוי • הורדה אחרי אישור התשלום';
        var dir = global.QCCvLang === 'en' ? 'ltr' : 'rtl';
        var formLine = document.getElementById('form-pay-guarantee');
        if (formLine) {
            formLine.className = 'pay-microcopy w-full text-center text-[11px] sm:text-xs font-semibold text-slate-400 leading-snug';
            formLine.setAttribute('dir', dir);
            formLine.setAttribute('role', 'status');
            formLine.textContent = microCopy;
        }
        var studioBanner = document.getElementById('studio-pay-guarantee');
        if (studioBanner) studioBanner.textContent = accessCopy;
        document.querySelectorAll('.guarantee-badge, .pay-guarantee, #modal-pay-guarantee').forEach(function (el) {
            if (el.id === 'form-pay-guarantee' || el.id === 'studio-pay-guarantee') return;
            if (el.classList.contains('guarantee-badge') || el.querySelector('.gb-mark')) {
                var mark = el.querySelector('.gb-mark');
                if (mark) mark.textContent = '24';
                var label = el.querySelector('span:not(.gb-mark)');
                if (label) label.textContent = accessCopy;
                else el.textContent = accessCopy;
                return;
            }
            el.textContent = microCopy;
            el.classList.remove('guarantee-badge');
        });
    }

    /* v97: textarea first-line clipping (all examples, iPhone).
       A filled textarea taller than its box scrolls internally;
       after a preset/example fill + focus it sat half a line down,
       so line 1 was cut at the top. Fix for EVERY studio textarea:
       grow the box to fit its content (capped), and when it fits,
       pin scrollTop to 0 so the first line is always fully visible.
       Typing in an over-cap box keeps the caret position. */
    var TA_SEL = 'textarea.studio-field, textarea.v8-textarea, textarea.experience-desc';
    function fitTextarea(el, resetTop) {
        if (!el || el.hidden || el.classList.contains('experience-raw-hidden')) return;
        if (!el.getClientRects || !el.getClientRects().length) return;
        var cap = el.id === 'in-cl-body' ? 380 : 340;
        el.style.height = 'auto';
        var h = el.scrollHeight + 2; /* + borders */
        el.style.height = Math.min(h, cap) + 'px';
        el.style.overflowY = h > cap ? 'auto' : 'hidden';
        if (h <= cap || resetTop) el.scrollTop = 0;
    }
    function fitAllTextareas(resetTop) {
        document.querySelectorAll(TA_SEL).forEach(function (el) { fitTextarea(el, resetTop); });
    }
    var fitBound = false;
    function bindTextareaFit() {
        if (fitBound) return;
        fitBound = true;
        document.addEventListener('input', function (e) {
            if (e.target && e.target.matches && e.target.matches(TA_SEL)) fitTextarea(e.target, false);
        }, true);
        /* preset chips / phrases / import / cover-letter generate /
           step changes fill or reveal textareas without an input event */
        document.addEventListener('click', function (e) {
            var t = e.target;
            /* tapping into a textarea to edit must never yank it to the top */
            if (t && t.closest && t.closest('textarea')) return;
            var fill = !!(t && t.closest && t.closest(
                '.experience-preset-chip,[data-preset-id],.step-btn,#btn-cl-generate,' +
                '#v8-import-btn,#v8-paste-go,.lang-chip,#btn-mobile-continue,' +
                '.experience-present-btn,#include-cover-letter,[data-phrase],[data-example]'));
            [60, 280].forEach(function (d) {
                window.setTimeout(function () { fitAllTextareas(fill); }, d);
            });
        }, true);
        var resizeTimer = null;
        window.addEventListener('resize', function () {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(function () { fitAllTextareas(false); }, 120);
        });
        fitAllTextareas(true);
    }

    function boot() {
        applyGuaranteeCopy();
        wrapUpdate();
        wrapPay();
        wrapLang();
        bindBeforeAfter();
        applyClLabels();
        if (global.QCSpell) QCSpell.bind();
        restoreCoverLetter();
        bindCoverLetterPreview();
        bindTextareaFit();
        fitAllTextareas(true);
        syncCoverLetterPreview();
        syncExampleNote();
    }

    global.setStudioDoc = setStudioDoc;
    global.onCoverLetterToggle = onCoverLetterToggle;
    global.onCoverLetterBodyInput = onCoverLetterBodyInput;
    global.QCStudioExtras = { boot: boot, fitTextarea: fitTextarea, fitAllTextareas: fitAllTextareas };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { window.setTimeout(boot, 0); });
    } else {
        window.setTimeout(boot, 0);
    }
    window.addEventListener('load', function () { window.setTimeout(boot, 80); });
})(window);
/* qc-cl-wire2 */
;(function () {
  if (document.__qcClWire2) return;
  document.__qcClWire2 = 1;
  function v(id) { var e = document.getElementById(id); return e && e.value ? String(e.value).trim() : ''; }
  function build() {
    var body = document.getElementById('in-cl-body');
    if (!body) return;
    var name = v('in-name'), phone = v('in-phone'), summary = v('in-summary');
    var company = v('in-cl-company'), role = v('in-cl-role'), title = v('in-title');
    if (body.value.trim() && !(company && body.value.indexOf(company) < 0) && !(role && body.value.indexOf(role) < 0)) return;
    if (!name) return;
    var he = (document.documentElement.lang || '').indexOf('he') === 0 || document.documentElement.dir === 'rtl';
    var lines;
    if (he) {
      lines = ['שלום רב,', '', 'אני ' + name + (title ? ', ' + title : '') + '.' + (role || company ? ' אני פונה בנוגע ל' + (role ? 'משרת ' + role : 'משרה') + (company ? ' ב' + company : '') + '.' : '')];
      if (summary) lines.push('', summary);
      lines.push('', 'אשמח לשוחח ולספר עוד על הניסיון שלי.' + (phone ? ' ניתן ליצור איתי קשר בטלפון ' + phone + '.' : ''), '', 'בברכה,', name);
    } else {
      lines = ['Dear Hiring Manager,', '', 'I am ' + name + (title ? ', ' + title : '') + '.' + (role || company ? ' I am writing about the ' + (role ? role + ' position' : 'position') + (company ? ' at ' + company : '') + '.' : '')];
      if (summary) lines.push('', summary);
      lines.push('', 'I would be glad to discuss my experience further.' + (phone ? ' You can reach me at ' + phone + '.' : ''), '', 'Kind regards,', name);
    }
    body.value = lines.join('\n');
    body.dispatchEvent(new Event('input', { bubbles: true }));
    body.dispatchEvent(new Event('change', { bubbles: true }));
    try { if (window.QCCoverLetter && window.QCCoverLetter.render) window.QCCoverLetter.render(); } catch (err) {}
  }
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#btn-cl-generate,#in-cl-generate,#cl-generate') : null;
    if (!t) return;
    setTimeout(build, 30);
    setTimeout(function () { build(); var b = document.getElementById('in-cl-body'); if (b && b.value.trim()) b.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 350);
  }, true);
})();

(function (global) {
    function val(id) {
        var el = document.getElementById(id);
        var raw = el && 'value' in el ? el.value : '';
        return global.QCSanitize ? global.QCSanitize.text(raw) : String(raw || '');
    }

    function collect() {
        if (typeof global.QCExport?.data === 'function') return global.QCExport.data();
        return {
            name: val('in-name'),
            title: val('in-title'),
            phone: val('in-phone'),
            email: val('in-email'),
            location: val('in-location'),
            summary: val('in-summary')
        };
    }

    function isEnglish() {
        var target = document.getElementById('cv-target');
        return global.QCCvLang === 'en' || (target && target.getAttribute('dir') === 'ltr');
    }

    function enabled() {
        var box = document.getElementById('include-cover-letter');
        return !!(box && box.checked);
    }

    function generateBody() {
        var d = collect();
        var company = val('in-cl-company');
        var role = val('in-cl-role') || d.title;
        var name = d.name || (isEnglish() ? 'Applicant' : 'מועמד/ת');
        var summary = String(d.summary || '').trim();
        if (isEnglish()) {
            return [
                'I would love to apply' + (role ? ' for the ' + role + ' role' : '') + (company ? ' at ' + company : '') + '. I read the job description carefully, and it matches the work I have been doing and want to keep doing.',
                summary,
                'I have attached my resume and would be glad to walk you through it on a short call. Thanks for your time.'
            ].filter(Boolean).join('\n\n');
        }
        return [
            'אשמח מאוד להתמודד' + (role ? ' על משרת ' + role : ' על המשרה') + (company ? ' ב' + company : '') + '. קראתי את תיאור התפקיד בעיון, והוא מתאים בדיוק לניסיון שצברתי ולכיוון שאני רוצה להמשיך בו.',
            summary,
            'צירפתי את קורות החיים שלי, ואשמח לספר עוד בשיחה קצרה. תודה על הזמן.'
        ].filter(Boolean).join('\n\n');
    }

    function buildText() {
        var d = collect();
        var name = d.name || (isEnglish() ? 'Applicant' : 'מועמד/ת');
        var recipient = val('in-cl-recipient');
        var body = val('in-cl-body') || generateBody();
        if (isEnglish()) {
            return ['Dear ' + (recipient || 'Hiring Team') + ',', '', body, '', 'Best regards,', name, d.phone, d.email].filter(function (x, i, arr) {
                return x || (i && arr[i - 1]);
            }).join('\n').trim() + '\n';
        }
        return ['לכבוד ' + (recipient || 'צוות הגיוס') + ',', '', body, '', 'בברכה,', name, d.phone, d.email].join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
    }

    function fillGenerated(btn) {
        var box = document.getElementById('include-cover-letter');
        if (box && !box.checked) { box.checked = true; if (global.onCoverLetterToggle) onCoverLetterToggle(); }
        var panel = document.getElementById('cover-letter-panel');
        if (panel) panel.hidden = false;
        var body = document.getElementById('in-cl-body');
        if (body) {
            body.value = generateBody();
            body.dataset.autogen = '1';
            body.classList.add('qc-filled-flash');
            setTimeout(function () { body.classList.remove('qc-filled-flash'); }, 3000);
        }
        render();
        if (global.QCDraft && QCDraft.saveSoon) QCDraft.saveSoon();
        var msg = isEnglish() ? '✓ Your cover letter is ready — read it below and tweak anything that does not sound like you.' : '✓ המכתב מוכן. עברו עליו למטה ותקנו כל מה שלא נשמע כמוכם.';
        var toast = document.getElementById('qc-toast');
        if (!toast) { toast = document.createElement('div'); toast.id = 'qc-toast'; toast.setAttribute('role','status'); document.body.appendChild(toast); }
        toast.textContent = msg; toast.className = 'qc-toast show';
        setTimeout(function () { toast.className = 'qc-toast'; }, 4500);
        if (btn) { var old = btn.textContent; btn.textContent = isEnglish() ? '✓ Ready' : '✓ מוכן'; setTimeout(function () { btn.textContent = old; }, 2600); }
        if (body) body.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function setText(id, text) {
        var el = document.getElementById(id);
        if (el) el.textContent = text || '';
    }

    function render() {
        var d = collect();
        var target = document.getElementById('cl-target');
        if (target) target.setAttribute('dir', isEnglish() ? 'ltr' : 'rtl');
        setText('cl-out-date', new Date().toLocaleDateString(isEnglish() ? 'en-GB' : 'he-IL'));
        setText('cl-out-name', d.name);
        setText('cl-out-title', d.title);
        setText('cl-out-contact', [d.phone, d.email, d.location].filter(Boolean).join(' · '));
        var meta = [val('in-cl-recipient'), val('in-cl-company'), val('in-cl-role')].filter(Boolean).join(' · ');
        setText('cl-out-meta', meta);
        var body = val('in-cl-body') || generateBody();
        var out = document.getElementById('cl-out-body');
        if (out) out.textContent = body;
    }

    function filename() {
        var safe = val('in-name').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^A-Za-z0-9]+/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
        if (!/[A-Za-z]{2,}/.test(safe)) safe = 'letter';
        return 'QuickCV_Cover_Letter_' + safe + '.txt';
    }

    function download() {
        if (!val('in-cl-body')) fillGenerated();
        var blob = new Blob([buildText()], { type: 'text/plain;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename();
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { a.remove(); }, 2000);
        setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    }

    global.QCCoverLetter = {
        enabled: enabled,
        generateBody: generateBody,
        buildText: buildText,
        fillGenerated: fillGenerated,
        render: render,
        filename: filename,
        download: download
    };

    if (!global.QCStudioExtras) {
        var extras = document.createElement('script');
        extras.src = 'lib/studioExtras.js?v=i18n2';
        extras.defer = true;
        document.head.appendChild(extras);
    }
})(window);

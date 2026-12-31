(function (global) {
    function val(id) {
        var el = document.getElementById(id);
        var raw = el && 'value' in el ? el.value : '';
        return global.QCSanitize ? global.QCSanitize.text(raw) : String(raw || '');
    }

    function collect() {
        if (typeof global.QCExport?.data === 'function') {
            var d = global.QCExport.data();
            /* Export fallbacks for empty fields must not leak into the letter
               as if they were the user's real name / role. */
            if (d.name === 'שם מלא' || d.name === 'Full name') d.name = '';
            if (d.title === 'תפקיד' || d.title === 'Title') d.title = '';
            return d;
        }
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

    function achievements() {
        var exp = '';
        try { var d = collect(); exp = String(d.experience || ''); } catch (e) {}
        if (!exp) { var el = document.getElementById('in-experience'); exp = el ? String(el.value || '') : ''; }
        return exp.split(/\n/).map(function (l) { return l.replace(/^[\s•·\-–—*]+/, '').trim(); })
            .filter(function (l) { return l.length > 18 && /\d|הובל|ניהל|הגדל|שיפר|בניתי|led|managed|increased|built|improved/i.test(l); })
            .slice(0, 2);
    }

    function generateBody() {
        var d = collect();
        var company = val('in-cl-company');
        var explicitRole = val('in-cl-role');
        var role = explicitRole || d.title;
        var summary = String(d.summary || '').trim();
        var wins = achievements();
        if (isEnglish()) {
            var introEn = 'I would like to apply' + (role ? ' for the ' + role + ' role' : '') + (company ? ' at ' + company : '') + '.';
            if (company && explicitRole) introEn += ' I read the job description carefully, and it matches my experience well.';
            else introEn += ' My background fits the kind of work this role calls for.';
            return [introEn, summary,
                wins.length ? 'A couple of highlights from my recent work: ' + wins.join(' ') : '',
                'I have attached my resume and would be glad to walk you through it on a short call. Thanks for your time.'
            ].filter(Boolean).join('\n\n');
        }
        var intro = 'אשמח להגיש מועמדות' + (role ? ' למשרת ' + role : ' למשרה') + (company ? ' ב' + company : '') + '.';
        if (company && explicitRole) intro += ' קראתי את תיאור המשרה בעיון, והיא מתאימה לניסיון שצברתי ולכיוון המקצועי שלי.';
        else intro += ' הניסיון שלי מתאים לאופי התפקיד, ואשמח להביא אותו איתי.';
        return [intro, summary,
            wins.length ? 'כמה דברים שעשיתי בשנים האחרונות: ' + wins.join(' ') : '',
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
        if (typeof global.setStudioDoc === 'function') global.setStudioDoc('letter');
        if (global.QCDraft && QCDraft.saveSoon) QCDraft.saveSoon();
        var complete = !!(val('in-cl-recipient') && val('in-cl-company') && val('in-cl-body'));
        var msg = complete
            ? (isEnglish() ? '✓ Your cover letter is ready — read it below and tweak anything that does not sound like you.' : '✓ המכתב מוכן. עברו עליו למטה ותקנו כל מה שלא נשמע כמוכם.')
            : (isEnglish() ? 'Draft ready — add the recipient and company to finish it.' : 'הטיוטה מוכנה — הוסיפו נמען וחברה כדי להשלים אותה.');
        var toast = document.getElementById('qc-toast');
        if (!toast) { toast = document.createElement('div'); toast.id = 'qc-toast'; toast.setAttribute('role','status'); document.body.appendChild(toast); }
        toast.textContent = msg; toast.className = 'qc-toast show';
        setTimeout(function () { toast.className = 'qc-toast'; }, 4500);
        if (btn) { var old = btn.textContent; btn.textContent = complete ? (isEnglish() ? '✓ Ready' : '✓ מוכן') : (isEnglish() ? '✓ Draft' : '✓ טיוטה'); setTimeout(function () { btn.textContent = old; }, 2600); }
        if (body) body.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function setText(id, text) {
        var el = document.getElementById(id);
        if (el) el.textContent = text || '';
    }

    /* v104: pre-payment preview masking only. Paid capture sets
       html.qc-paid before render() is called for the letter page, so the
       paid PDF keeps full name/contact exactly as before. buildText()
       (Word/TXT) is untouched and stays behind the paid gate. */
    function qcPaidPreview() {
        return document.documentElement.classList.contains('qc-paid') || !!global.QCIsPaid;
    }
    function maskPhone(raw) {
        var d = String(raw || '').replace(/\D/g, '');
        var local = /^972(5\d{8})$/.test(d) ? '0' + d.slice(3) : d;
        if (local.length < 9) return String(raw || '').trim();
        var head = local.indexOf('05') === 0 ? local.slice(0, 3) : local.slice(0, 2);
        return head + '-***-**' + local.slice(-2);
    }
    function maskEmail(raw) {
        var v = String(raw || '').trim();
        var at = v.indexOf('@');
        if (at < 1 || at === v.length - 1) return v;
        return Array.from(v.slice(0, at))[0] + '***@' + v.slice(at + 1);
    }
    function maskName(raw) {
        var words = String(raw || '').trim().split(/\s+/).filter(Boolean);
        if (words.length < 2) return String(raw || '').trim();
        return words.map(function (w, i) { return i === 0 ? w : (Array.from(w)[0] || '') + '***'; }).join(' ');
    }

    function render() {
        var d = collect();
        var paid = qcPaidPreview();
        var target = document.getElementById('cl-target');
        if (target) target.setAttribute('dir', isEnglish() ? 'ltr' : 'rtl');
        setText('cl-out-date', new Date().toLocaleDateString(isEnglish() ? 'en-GB' : 'he-IL'));
        setText('cl-out-name', paid ? d.name : maskName(d.name));
        setText('cl-out-title', d.title);
        var contactEl = document.getElementById('cl-out-contact');
        if (contactEl) {
            contactEl.replaceChildren();
            var parts = [];
            if (d.phone) parts.push({ text: paid ? d.phone : maskPhone(d.phone), masked: !paid });
            if (d.email) parts.push({ text: paid ? d.email : maskEmail(d.email), masked: !paid });
            if (d.location) parts.push({ text: d.location, masked: false });
            parts.forEach(function (part, i) {
                if (i) contactEl.appendChild(document.createTextNode(' · '));
                if (part.masked) {
                    var m = document.createElement('span');
                    m.className = 'qc-masked-contact';
                    m.textContent = part.text;
                    contactEl.appendChild(m);
                    var lock = document.createElement('span');
                    lock.className = 'qc-masked-lock';
                    lock.setAttribute('aria-hidden', 'true');
                    lock.textContent = ' 🔒';
                    contactEl.appendChild(lock);
                } else {
                    contactEl.appendChild(document.createTextNode(part.text));
                }
            });
        }
        var meta = [val('in-cl-recipient'), val('in-cl-company'), val('in-cl-role')].filter(Boolean).join(' · ');
        var complete = !!(val('in-cl-recipient') && val('in-cl-company') && val('in-cl-body'));
        if (!complete) meta = (isEnglish() ? 'Draft — add recipient & company' : 'טיוטה — הוסיפו נמען וחברה') + (meta ? ' · ' + meta : '');
        setText('cl-out-meta', meta);
        var body = val('in-cl-body') || generateBody();
        var out = document.getElementById('cl-out-body');
        if (out) out.textContent = body;
    }

    function filename() {
        var safe = val('in-name').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^A-Za-z0-9]+/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
        if (!/[A-Za-z]{2,}/.test(safe)) safe = 'letter';
        return 'QuickCV_Cover_Letter_' + safe + '.pdf';
    }

    function download() {
        if (!val('in-cl-body')) fillGenerated();
        /* Caller (main.ts) already server-verified payment. */
        document.documentElement.classList.add('qc-paid'); global.QCIsPaid = true;
        render();
        var wrap = document.getElementById('cl-preview-wrapper');
        var prevDisplay = wrap ? wrap.style.display : '';
        if (wrap) wrap.style.display = 'block';
        var target = document.getElementById('cl-target');
        if (target && typeof html2pdf === 'function') {
            document.documentElement.classList.add('qc-exporting');
            return html2pdf().set({
                margin: 10, filename: filename(),
                image: { type: 'jpeg', quality: 0.95 },
                html2canvas: { scale: 1.5, useCORS: true, backgroundColor: '#ffffff' },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            }).from(target).save().finally(function () {
                document.documentElement.classList.remove('qc-exporting');
                if (wrap) wrap.style.display = prevDisplay;
            });
        }
        throw new Error('cover-letter-pdf-unavailable');
        var blob = new Blob([buildText()], { type: 'text/plain;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url; a.download = filename().replace(/\.pdf$/, '.txt'); a.rel = 'noopener';
        document.body.appendChild(a); a.click();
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

})(window);
/* qc-cl-wire */
;(function () {
  if (document.__qcClWire) return;
  document.__qcClWire = 1;
  function v(id) { var e = document.getElementById(id); return e && e.value ? String(e.value).trim() : ''; }
  function fallback(body) {
    var name = v('in-name'), phone = v('in-phone'), summary = v('in-summary');
    var company = v('in-cl-company'), role = v('in-cl-role'), title = v('in-title');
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
  }
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#btn-cl-generate,#in-cl-generate,#cl-generate') : null;
    if (!t) return;
    e.preventDefault();
    try { if (window.QCCoverLetter && window.QCCoverLetter.fillGenerated) window.QCCoverLetter.fillGenerated(); } catch (err) {}
    var body = document.getElementById('in-cl-body');
    if (!body) return;
    var company = v('in-cl-company'), role = v('in-cl-role');
    if (!body.value.trim() || (company && body.value.indexOf(company) < 0) || (role && body.value.indexOf(role) < 0)) {
      fallback(body);
      body.dispatchEvent(new Event('input', { bubbles: true }));
      body.dispatchEvent(new Event('change', { bubbles: true }));
      try { if (window.QCCoverLetter && window.QCCoverLetter.render) window.QCCoverLetter.render(); } catch (err) {}
    }
    if (body.value.trim()) body.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, false);
})();
/* qc-cl-wire3 */
;(function () {
  if (document.__qcClWire3) return;
  document.__qcClWire3 = 1;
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
    setTimeout(build, 900);
  }, true);
})();

/* qc161 customer-eye fixes */
;(function () {
  if (document.__qc161) return;
  document.__qc161 = 1;
  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    var st = document.createElement('style');
    st.id = 'qc161-fix';
    st.textContent = [
      '#out-name{overflow:visible!important;text-overflow:clip!important;letter-spacing:normal!important;padding-inline:.18em!important;box-sizing:border-box!important}',
      '#cl-preview-wrapper{background:#fff!important;color:#141414!important}',
      '#cl-target{color:#141414!important;visibility:visible!important;opacity:1!important;background:#fff!important}',
      '#cl-out-body{white-space:pre-wrap!important;color:#141414!important;visibility:visible!important;opacity:1!important}',
      '#cl-out-name,#cl-out-title,#cl-out-contact,#cl-out-date,#cl-out-target{color:#141414!important;visibility:visible!important;opacity:1!important;overflow:visible!important}',
      'body{padding-bottom:96px}'
    ].join('\n');
    document.head.appendChild(st);
    function fixText() {
      var en = (document.documentElement.lang || '').indexOf('en') === 0;
      if (!en || !document.body) return;
      var map = {'תקציר':'Summary','השכלה':'Education','ניסיון תעסוקתי':'Work experience','כישורים':'Skills','פרטי קשר':'Contact details','שפות':'Languages'};
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var n;
      while ((n = walker.nextNode())) {
        var p = n.parentElement;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.tagName)) continue;
        var t = n.nodeValue, o = t;
        t = t.replace(/cleanיה/g, 'clean').replace(/cleanים/g, 'clean').replace(/cleanות/g, 'clean');
        if (/^(H1|H2|H3|H4|BUTTON|SPAN)$/.test(p.tagName) && map[t.trim()] && window.QCCvLang !== 'he') t = t.replace(t.trim(), map[t.trim()]);
        if (t !== o) n.nodeValue = t;
      }
    }
    function dedupe() {
      var seen = {};
      document.querySelectorAll('button,a').forEach(function (b) {
        var t = (b.textContent || '').trim();
        if (!/^(הורדת PDF|Download PDF|הורד PDF)$/.test(t)) return;
        var r = b.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        if (seen[t]) { b.style.display = 'none'; b.setAttribute('data-qc161-dup', '1'); } else seen[t] = 1;
      });
    }
    function unstick() {
      document.querySelectorAll('div,footer,nav,button,a').forEach(function (el) {
        var cs = getComputedStyle(el);
        if (cs.position !== 'fixed') return;
        var t = el.textContent || '';
        if (!/(המשך|Continue)/.test(t) || t.length > 220) return;
        var r = el.getBoundingClientRect();
        if (r.bottom > window.innerHeight - 4 && r.height < 160) el.style.position = 'static';
      });
    }
    function coverPreview() {
      var body = document.getElementById('in-cl-body');
      var wrap = document.getElementById('cl-preview-wrapper');
      if (!body || !wrap || !body.value.trim()) return;
      var tab = document.getElementById('tab-doc-letter');
      var active = tab && (tab.getAttribute('aria-selected') === 'true' || tab.classList.contains('active'));
      if (!active) return;
      wrap.style.display = 'block'; wrap.style.visibility = 'visible'; wrap.style.opacity = '1';
      var target = document.getElementById('cl-target');
      if (target) {
        target.style.display = 'block'; target.style.visibility = 'visible'; target.style.opacity = '1';
        var tr = getComputedStyle(target).transform;
        if (tr === 'matrix(0, 0, 0, 0, 0, 0)') target.style.transform = 'none';
      }
      var out = document.getElementById('cl-out-body');
      if (out && !out.textContent.trim()) out.textContent = body.value;
    }
    function run() {
      try { fixText(); } catch (e) {}
      try { dedupe(); } catch (e) {}
      try { unstick(); } catch (e) {}
      try { coverPreview(); } catch (e) {}
    }
    run();
    setInterval(run, 1200);
  });
})();

/* qc162 fixes */
;(function () {
  if (document.__qc162) return;
  document.__qc162 = 1;
  function run() {
    try {
      var en = (document.documentElement.lang || '').indexOf('en') === 0;
      if (en && document.body) {
        var phrases = [
          ['מכתב מלא וclean כלול', 'full clean letter included'],
          ['בלי תשלום נוסף', 'no extra payment'],
          ['כל שינוי נראה מיד בPreview', 'Every change shows immediately in the preview'],
          ['הכותרות והExamples משתנות לפי השפה. מה שכתבתם נשאר.', 'Headings and examples change with the language. What you wrote stays.'],
          ['דלג לתוכן', 'Skip to content'],
          ['השוואה בין דוגמה להורדה cleanיה', 'Comparison of the sample and the clean download']
        ];
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        var n;
        while ((n = walker.nextNode())) {
          var p = n.parentElement;
          if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.tagName)) continue;
          var t = n.nodeValue, o = t;
          phrases.forEach(function (pair) { t = t.split(pair[0]).join(pair[1]); });
          if (t !== o) n.nodeValue = t;
        }
      }
    } catch (e) {}
    try {
      var seen = {};
      document.querySelectorAll('button,a').forEach(function (b) {
        var t = (b.textContent || '').trim();
        if (!/^(הורידו PDF|הורדת PDF|הורד PDF|Download PDF)$/.test(t)) return;
        var r = b.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        if (seen.pdf) { b.style.display = 'none'; b.setAttribute('data-qc162-dup', '1'); } else seen.pdf = 1;
      });
    } catch (e) {}
    try {
      document.querySelectorAll('div,footer,nav,button,a').forEach(function (el) {
        if (getComputedStyle(el).position !== 'fixed') return;
        var t = el.textContent || '';
        if (!/(המשך להורדה|Continue to download|המשך לפרטים|Continue to details)/.test(t)) return;
        var r = el.getBoundingClientRect();
        if (r.bottom > window.innerHeight - 6 && r.height < 220) el.style.position = 'static';
      });
    } catch (e) {}
    try {
      var body = document.getElementById('in-cl-body');
      var wrap = document.getElementById('cl-preview-wrapper');
      var tab = document.getElementById('tab-doc-letter');
      if (!body || !wrap || !body.value.trim()) return;
      var active = !tab || tab.getAttribute('aria-pressed') === 'true' || tab.getAttribute('aria-selected') === 'true' || tab.classList.contains('active');
      if (!active) return;
      wrap.style.setProperty('display', 'block', 'important');
      wrap.style.visibility = 'visible'; wrap.style.opacity = '1'; wrap.style.background = '#fff';
      var target = document.getElementById('cl-target');
      if (target) {
        target.style.setProperty('display', 'block', 'important');
        target.style.visibility = 'visible'; target.style.opacity = '1'; target.style.background = '#fff'; target.style.color = '#141414';
        var tr = getComputedStyle(target).transform;
        if (tr === 'matrix(0, 0, 0, 0, 0, 0)') target.style.transform = 'none';
      }
      var out = document.getElementById('cl-out-body');
      if (out) { out.style.whiteSpace = 'pre-wrap'; out.style.color = '#141414'; if (!out.textContent.trim()) out.textContent = body.value; }
    } catch (e) {}
  }
  if (document.readyState !== 'loading') run(); else document.addEventListener('DOMContentLoaded', run);
  setInterval(run, 1200);
})();

/* qc163 cover preview height */
;(function(){if(document.__qc163)return;document.__qc163=1;function run(){try{var b=document.getElementById('in-cl-body');var w=document.getElementById('cl-preview-wrapper');var t=document.getElementById('tab-doc-letter');if(!b||!w||!b.value.trim())return;var a=!t||t.getAttribute('aria-pressed')==='true'||t.getAttribute('aria-selected')==='true';if(!a)return;w.style.setProperty('display','block','important');w.style.minHeight='640px';w.style.background='#fff';var tg=document.getElementById('cl-target');if(tg){tg.style.minHeight='600px';tg.style.background='#fff';}}catch(e){}}setInterval(run,1200);run();})();

/* qc165 root fixes */
;(function(){if(document.__qc165)return;document.__qc165=1;function isEn(){try{return new URLSearchParams(location.search).get('lang')==='en'||(document.documentElement.lang||'').indexOf('en')===0;}catch(e){return false;}}function run(){try{if(isEn()&&document.body){var ph=[['מכתב מלא וclean כלול','full clean letter included'],['בלי תשלום נוסף','no extra payment'],['כל שינוי נראה מיד בPreview','Every change shows immediately in the preview'],['הכותרות והExamples משתנות לפי השפה. מה שכתבתם נשאר.','Headings and examples change with the language. What you wrote stays.'],['דלג לתוכן','Skip to content'],['cleanיה','clean'],['cleanים','clean']];var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while((n=w.nextNode())){var p=n.parentElement;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.tagName))continue;var t=n.nodeValue,o=t;ph.forEach(function(a){t=t.split(a[0]).join(a[1]);});if(t!==o)n.nodeValue=t;}}}catch(e){}try{var seen=0;document.querySelectorAll('button,a').forEach(function(b){var t=(b.textContent||'').replace(/\s+/g,' ').trim();if(!/(Download PDF|הורידו PDF|הורדת PDF)/.test(t))return;var r=b.getBoundingClientRect();if(r.width===0||r.height===0)return;seen++;if(seen>1)b.style.setProperty('display','none','important');});}catch(e){}try{document.querySelectorAll('div,footer,nav,button,a,section').forEach(function(el){var pos=getComputedStyle(el).position;if(pos!=='fixed'&&pos!=='sticky')return;var t=el.textContent||'';if(!/(Continue|המשך)/.test(t)||t.length>300)return;var r=el.getBoundingClientRect();if(r.bottom>window.innerHeight-8&&r.height<240)el.style.setProperty('position','static','important');});}catch(e){}try{var body=document.getElementById('in-cl-body');if(body&&body.value.trim()){document.querySelectorAll('#cl-preview-wrapper,#cl-target,.cover-target,[id*="cl-preview"],[class*="cover-preview"]').forEach(function(el){el.style.setProperty('display','block','important');el.style.visibility='visible';el.style.opacity='1';el.style.background='#fff';el.style.color='#141414';el.style.minHeight='480px';});var out=document.getElementById('cl-out-body');if(out){out.style.whiteSpace='pre-wrap';if(!out.textContent.trim())out.textContent=body.value;}}}catch(e){}}setInterval(run,900);run();})();

(function (global) {
    var lastOpener = null;
    /* v114: the same modal serves two contexts. 'sample' = the free
       example from the home page (not the visitor's own CV), so its CTA
       must start building (choose a template, fill in details) and must
       never open payment for the sample. 'user' = the visitor's own
       full-page preview, whose CTA stays the clean-download payment. */
    var previewMode = 'user';
    var PAGE_W = '210mm';
    var PAGE_H = '297mm';
    var PAGE_W_PX = 210 * 96 / 25.4;

    function t(key, fallback) {
        var lang = global.QCCvLang === 'en' ? 'en' : 'he';
        var pack = (global.CV_I18N && global.CV_I18N[lang]) || {};
        return pack[key] || fallback;
    }

    function modalEl() {
        return document.getElementById('sample-pdf-modal');
    }

    function frame() {
        return document.getElementById('sample-pdf-frame');
    }

    function cvThemeSource() {
        if (typeof global.QCCvThemeRoot === 'function') {
            var root = global.QCCvThemeRoot();
            if (root) return root;
        }
        return document.getElementById('cv-preview-wrapper')
            || document.getElementById('cv-preview-stack')
            || document.documentElement;
    }

    function copyVars(node) {
        var accentSrc = cvThemeSource();
        var fontSrc = document.documentElement;
        ['--accent', '--cv-accent-color'].forEach(function (name) {
            var value = accentSrc.style.getPropertyValue(name) || getComputedStyle(accentSrc).getPropertyValue(name);
            if (value) node.style.setProperty(name, value.trim());
        });
        ['--cv-font', '--cv-scale', '--cv-leading', '--cv-density'].forEach(function (name) {
            var value = fontSrc.style.getPropertyValue(name) || getComputedStyle(fontSrc).getPropertyValue(name);
            if (value) node.style.setProperty(name, value.trim());
        });
        var accent = (node.style.getPropertyValue('--accent') || node.style.getPropertyValue('--cv-accent-color') || '').trim();
        if (accent) {
            node.style.setProperty('--accent', accent);
            node.style.setProperty('--cv-accent-color', accent);
        }
    }

    function copyBg(from, to) {
        Array.prototype.forEach.call(from.classList, function (cls) {
            if (String(cls).indexOf('bg-preview-') === 0) to.classList.remove(cls);
        });
        to.classList.add('bg-preview-white');
        to.style.backgroundColor = '#ffffff';
        to.style.backgroundImage = 'none';
        var cs = getComputedStyle(from);
        to.style.padding = cs.padding;
        to.style.color = cs.color;
    }

    function scrubClone(root) {
        root.querySelectorAll('.cv-watermark, .cv-shield').forEach(function (el) {
            el.remove();
        });
        root.querySelectorAll('[id]').forEach(function (el) {
            if (el === root) return;
            var id = el.id;
            if (id === 'cv-target' || id === 'cv-header' || id.indexOf('out-') === 0 || id.indexOf('cv-') === 0) {
                return;
            }
            el.removeAttribute('id');
        });
    }

    function ensureA4LayoutStyles() { if (document.getElementById('qc-a4-layout-styles')) return; var s = document.createElement('style'); s.id = 'qc-a4-layout-styles'; s.textContent = '.sample-pdf-sheet [class~="md:grid-cols-3"],#qc-print-host [class~="md:grid-cols-3"]{grid-template-columns:repeat(3,minmax(0,1fr))!important}.sample-pdf-sheet [class~="md:grid-cols-2"],#qc-print-host [class~="md:grid-cols-2"]{grid-template-columns:repeat(2,minmax(0,1fr))!important}.sample-pdf-sheet [class~="md:col-span-2"],#qc-print-host [class~="md:col-span-2"]{grid-column:span 2/span 2!important}.sample-pdf-sheet [class~="md:p-8"],#qc-print-host [class~="md:p-8"]{padding:2rem!important}'; document.head.appendChild(s); } function rewriteScopedRules(rules, out) { for (var i = 0; i < rules.length; i++) { var r = rules[i]; try { if (r.selectorText && (r.selectorText.indexOf('#qc-print-host') > -1 || r.selectorText.indexOf('#cv-preview-wrapper') > -1)) { var sel = r.selectorText.split('#qc-print-host .cv-print-sheet').join('#sample-pdf-stage .sample-pdf-sheet').split('#qc-print-host').join('#sample-pdf-stage').split('#cv-preview-wrapper').join('#sample-pdf-stage .sample-pdf-sheet'); out.push(sel + '{' + r.style.cssText + '}'); } else if (r.cssRules) { var inner = []; rewriteScopedRules(r.cssRules, inner); if (inner.length && r.conditionText) out.push('@media ' + r.conditionText + '{' + inner.join('') + '}'); else if (inner.length) out.push(inner.join('')); } } catch (e) {} } } function ensureSampleLayoutStyles() { if (document.getElementById('qc-sample-layout-styles')) return; var out = ['.sample-pdf-sheet [id="cv-target"],#qc-print-host [id="cv-target"],.sample-pdf-sheet [id="cv-target-page2"],#qc-print-host [id="cv-target-page2"]{--cv-scale:1!important;--cv-fit-scale:1!important}']; for (var i = 0; i < document.styleSheets.length; i++) { try { rewriteScopedRules(document.styleSheets[i].cssRules, out); } catch (e) {} } var s = document.createElement('style'); s.id = 'qc-sample-layout-styles'; s.textContent = out.join('\n'); document.head.appendChild(s); } function copyLayoutClasses(sheet, inner) { sheet.classList.add('cv-print-sheet'); var nodes = [inner].concat(Array.prototype.slice.call(inner.querySelectorAll('*'))); nodes.forEach(function(n) { if (!n.classList) return; Array.prototype.forEach.call(n.classList, function(c) { if (c.indexOf('layout-') === 0 || c.indexOf('skin-') === 0) sheet.classList.add(c); }); }); } function makeSheet(target, wrap, pageIndex) { ensureA4LayoutStyles(); ensureSampleLayoutStyles();
        var sheet = document.createElement('article');
        sheet.className = 'sample-pdf-sheet';
        sheet.setAttribute('data-page', String(pageIndex));
        sheet.style.width = PAGE_W;
        sheet.style.minHeight = PAGE_H;
        sheet.style.height = PAGE_H;
        copyVars(sheet);
        if (wrap) copyBg(wrap, sheet);
        var inner = target.cloneNode(true);
        if (pageIndex === 1) inner.id = 'cv-target';
        else {
            inner.removeAttribute('id');
            inner.id = 'cv-target-page2';
        }
        inner.style.transform = 'none';
        inner.style.setProperty('--cv-fit-scale', '1');
        inner.style.width = '100%';
        inner.style.maxWidth = '100%';
        inner.style.minHeight = '0';
        inner.style.height = 'auto';
        inner.style.overflow = 'visible';
        inner.style.margin = '0'; inner.style.opacity='1'; inner.style.visibility='visible'; inner.style.animation='none'; /* v125: force clone visible on white */ inner.removeAttribute('hidden'); inner.classList.remove('hidden'); inner.style.display = 'block'; inner.style.visibility = 'visible'; inner.style.opacity = '1'; inner.style.color = '#1e293b'; inner.style.backgroundColor = '#fff'; inner.style.setProperty('--cv-scale', '1'); inner.style.setProperty('--cv-fit-scale', '1'); if (pageIndex === 1 && previewMode === 'sample') { inner.innerHTML = (global.QCCvLang === 'en' ? '<div style="direction:ltr;text-align:left;font-family:Arial,sans-serif;color:#111827;padding:34px 40px;line-height:1.55"><h1 style="font-size:30px;margin:0;color:#065f46">Noa Levi</h1><div style="font-size:16px;font-weight:700;margin-top:4px">Product Manager</div><div style="font-size:12px;color:#475569;margin-top:6px">noa.levi@example.co.il | 050-1234567 | Tel Aviv</div><h2 style="font-size:16px;color:#065f46;border-bottom:2px solid #a7f3d0;padding-bottom:4px;margin:22px 0 8px">Professional Summary</h2><p style="font-size:13px;margin:0">Product manager experienced in leading digital products, working with engineering and design teams, and turning customer needs into clear plans that deliver results.</p><h2 style="font-size:16px;color:#065f46;border-bottom:2px solid #a7f3d0;padding-bottom:4px;margin:22px 0 8px">Work Experience</h2><p style="font-size:13px;margin:0 0 6px"><b>Senior Product Manager</b> | Software company | 2021–Present</p><p style="font-size:13px;margin:0 0 12px">Led the product roadmap, improved user experience and increased customer satisfaction.</p><p style="font-size:13px;margin:0 0 6px"><b>Project Manager</b> | Services company | 2018–2021</p><p style="font-size:13px;margin:0">Managed projects end to end, coordinated teams and met delivery timelines.</p><h2 style="font-size:16px;color:#065f46;border-bottom:2px solid #a7f3d0;padding-bottom:4px;margin:22px 0 8px">Education</h2><p style="font-size:13px;margin:0">B.A. Business Administration</p><h2 style="font-size:16px;color:#065f46;border-bottom:2px solid #a7f3d0;padding-bottom:4px;margin:22px 0 8px">Skills</h2><p style="font-size:13px;margin:0">Product management, data analysis, teamwork, customer communication</p><h2 style="font-size:16px;color:#065f46;border-bottom:2px solid #a7f3d0;padding-bottom:4px;margin:22px 0 8px">Languages</h2><p style="font-size:13px;margin:0">Hebrew — Native | English — Fluent</p></div>' : '<div style="direction:rtl;text-align:right;font-family:Arial,sans-serif;color:#111827;padding:34px 40px;line-height:1.55"><h1 style="font-size:30px;margin:0;color:#065f46">נועה לוי</h1><div style="font-size:16px;font-weight:700;margin-top:4px">מנהלת מוצר</div><div style="font-size:12px;color:#475569;margin-top:6px">noa.levi@example.co.il | 050-1234567 | תל אביב</div><h2 style="font-size:16px;color:#065f46;border-bottom:2px solid #a7f3d0;padding-bottom:4px;margin:22px 0 8px">תקציר מקצועי</h2><p style="font-size:13px;margin:0">מנהלת מוצר עם ניסיון בהובלת מוצרים דיגיטליים, עבודה עם צוותי פיתוח ועיצוב, והפיכת צורכי לקוחות לתוכניות עבודה ברורות שמביאות תוצאות.</p><h2 style="font-size:16px;color:#065f46;border-bottom:2px solid #a7f3d0;padding-bottom:4px;margin:22px 0 8px">ניסיון תעסוקתי</h2><p style="font-size:13px;margin:0 0 6px"><b>מנהלת מוצר בכירה</b> | חברת תוכנה | 2021–היום</p><p style="font-size:13px;margin:0 0 12px">הובלת מפת דרכים, שיפור חוויית משתמש והגדלת שביעות רצון לקוחות.</p><p style="font-size:13px;margin:0 0 6px"><b>מנהלת פרויקטים</b> | חברת שירותים | 2018–2021</p><p style="font-size:13px;margin:0">ניהול פרויקטים מקצה לקצה, תיאום בין צוותים ועמידה בלוחות זמנים.</p><h2 style="font-size:16px;color:#065f46;border-bottom:2px solid #a7f3d0;padding-bottom:4px;margin:22px 0 8px">השכלה</h2><p style="font-size:13px;margin:0">תואר ראשון במנהל עסקים</p><h2 style="font-size:16px;color:#065f46;border-bottom:2px solid #a7f3d0;padding-bottom:4px;margin:22px 0 8px">כישורים</h2><p style="font-size:13px;margin:0">ניהול מוצר, ניתוח נתונים, עבודת צוות, תקשורת עם לקוחות</p><h2 style="font-size:16px;color:#065f46;border-bottom:2px solid #a7f3d0;padding-bottom:4px;margin:22px 0 8px">שפות</h2><p style="font-size:13px;margin:0">עברית — שפת אם | אנגלית — רמה גבוהה</p></div>'); } scrubClone(inner); copyLayoutClasses(sheet, inner);
        if (pageIndex > 1) {
            inner.style.transform = 'translateY(-' + PAGE_H + ')';
        }
        var clip = document.createElement('div');
        clip.className = 'sample-pdf-clip';
        clip.appendChild(inner);
        sheet.appendChild(clip);
        /* v112: unpaid full-page preview carries a repeated diagonal
           watermark over the content, so a screenshot is not a clean CV.
           Paid access sees it clean. Modal-only; never in the export. */
        var paid = document.documentElement.classList.contains('qc-paid') || !!global.QCIsPaid;
        if (!paid || previewMode === 'sample') {
            sheet.style.position = 'relative';
            var wm = document.createElement('div');
            wm.className = 'sample-pdf-watermark';
            wm.setAttribute('aria-hidden', 'true');
            wm.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:5;';
            var label = global.QCCvLang === 'en' ? 'SAMPLE · QuickCV' : 'דוגמה · QuickCV';
            for (var r = 0; r < 6; r++) {
                var row = document.createElement('div');
                row.textContent = label + '        ' + label;
                row.style.cssText = 'position:absolute;left:-25%;width:150%;text-align:center;'
                    + 'transform:rotate(-24deg);font:700 48px Rubik,Heebo,Arial,sans-serif;'
                    + 'letter-spacing:2px;color:rgba(4,120,87,0.12);white-space:nowrap;'
                    + 'top:' + (4 + r * 13) + '%;';
                wm.appendChild(row);
            }
            sheet.appendChild(wm);
        }
        return sheet;
    }

    function renderLiveCv(host) {
        var target = document.getElementById('cv-target');
        var wrap = document.getElementById('cv-preview-wrapper');
        host.innerHTML = '';
        if (!target) return false;
        var pages = document.createElement('div');
        pages.className = 'sample-pdf-pages';
        pages.appendChild(makeSheet(target, wrap, 1));
        var page2Live = document.getElementById('cv-preview-page-2');
        var twoPages = !!(page2Live && !page2Live.hidden && page2Live.getAttribute('aria-hidden') !== 'true');
        if (!twoPages && global.QCPageFit && typeof QCPageFit.pageCount === 'function') {
            twoPages = QCPageFit.pageCount() > 1;
        }
        if (twoPages) pages.appendChild(makeSheet(target, wrap, 2));
        host.appendChild(pages);
        return true;
    }

    function fitSheets() { return; /* v136 qc131 owns scaling */
        var modal = modalEl();
        var host = frame();
        if (!modal || !host || modal.classList.contains('hidden')) return;
        var stage = modal.querySelector('.sample-pdf-stage');
        var stageWidth = stage ? stage.clientWidth : 0;
        var available = Math.min(720, (stageWidth > 80 ? stageWidth : window.innerWidth) - 32);
        var scale = Math.max(0.25, Math.min(1, available / PAGE_W_PX));
        host.style.width = Math.floor(PAGE_W_PX * scale) + 'px';
        host.style.maxWidth = '100%';
        host.querySelectorAll('.sample-pdf-sheet').forEach(function (sheet) {
            if (sheet.querySelector('iframe.qc-v127-sample-frame')) { sheet.style.zoom = '1'; return; }
            sheet.style.zoom = String(scale);
        });
    }

    function syncDownloadLabel() {
        var btn = document.getElementById('btn-sample-pdf-download');
        if (!btn) return;
        var en = global.QCCvLang === 'en';
        btn.setAttribute('data-qc-preview-mode', previewMode);
        if (previewMode === 'sample') {
            btn.textContent = en ? 'Choose a template & add your details' : 'לבחור תבנית ולמלא פרטים';
            btn.classList.remove('is-locked');
            btn.removeAttribute('aria-disabled');
            return;
        }
        var amount = '10';
        var live = document.querySelector('#btn-download-pdf [data-price], [data-price]');
        if (live && live.textContent) amount = live.textContent.trim() || '10';
        btn.innerHTML = (en ? 'Clean file ready to send · ' : 'הורדה נקייה מוכנה לשליחה • ')
            + '<span data-price>' + amount + '</span> ' + (en ? 'NIS' : 'ש״ח');
    }

    function openModal(e, opts) {
        var openerEl = e && e.target && e.target.closest
            && e.target.closest('[data-sample-pdf-opener], #btn-sample-pdf-home, #btn-sample-pdf-form');
        var openerId = (openerEl && openerEl.id) || (e && e.currentTarget && e.currentTarget.id);
        if (opts && opts.sample) previewMode = 'sample';
        else if (openerId === 'btn-sample-pdf-home') previewMode = 'sample';
        else previewMode = 'user';
        if (e) {
            if (e.preventDefault) e.preventDefault();
            if (e.stopPropagation) e.stopPropagation();
        }
        var modal = modalEl();
        var host = frame();
        if (!modal || !host) return false;
        lastOpener = (e && e.currentTarget) || document.activeElement;
        if (typeof global.updateCV === 'function') {
            try { global.updateCV(); } catch (err) { /* keep last render */ }
        }
        renderLiveCv(host);
        syncDownloadLabel();
        window.requestAnimationFrame(fitSheets);
        [350, 1200].forEach(function (d) { window.setTimeout(function () {
            var m = modalEl(), h = frame();
            if (!m || m.classList.contains('hidden') || !h) return;
            var sheet = h.querySelector('.sample-pdf-sheet');
            var clip = sheet && sheet.querySelector('.sample-pdf-clip'); if (!sheet || !clip || (clip.textContent || '').replace(/\s+/g, ' ').trim().length < 20) { renderLiveCv(h); } /* v125: retry ignores watermark */
            fitSheets();
        }, d); });
        if (typeof global.lockQcModalScroll === 'function') global.lockQcModalScroll('sample-pdf');
        modal.classList.remove('hidden');
        modal.classList.add('flex', 'is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.documentElement.classList.add('qc-sample-pdf-open');
        document.body.classList.add('qc-sample-pdf-open');
        window.setTimeout(function () {
            var closeBtn = document.getElementById('btn-sample-pdf-close');
            if (closeBtn) closeBtn.focus();
        }, 40);
        return false;
    }

    function closeModal(e) {
        if (e) {
            if (e.preventDefault) e.preventDefault();
            if (e.stopPropagation) e.stopPropagation();
        }
        var modal = modalEl();
        if (!modal) return false;
        modal.classList.add('hidden');
        modal.classList.remove('flex', 'is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.documentElement.classList.remove('qc-sample-pdf-open');
        document.body.classList.remove('qc-sample-pdf-open');
        var host = frame();
        if (host) host.innerHTML = '';
        if (typeof global.unlockQcModalScroll === 'function') global.unlockQcModalScroll('sample-pdf');
        var opener = lastOpener && document.contains(lastOpener)
            ? lastOpener
            : document.querySelector('[data-sample-pdf-opener]:not([hidden])');
        if (opener && typeof opener.focus === 'function' && opener.offsetParent !== null) opener.focus();
        lastOpener = null;
        return false;
    }

    function downloadFromPreview(e) {
        if (e) {
            if (e.preventDefault) e.preventDefault();
            if (e.stopPropagation) e.stopPropagation();
        }
        var mode = previewMode;
        closeModal();
        window.setTimeout(function () {
            if (mode === 'sample') {
                /* v114: sample CTA starts building — step 1 is choosing a
                   template, then filling in details. Never payment here:
                   the sample is not the visitor's CV. */
                if (typeof global.QCTrack === 'function') global.QCTrack('sample_cta_start', {});
                if (typeof global.showStudio === 'function') global.showStudio();
                else if (typeof global.goStep === 'function') global.goStep(1);
                return;
            }
            if (typeof global.openPaymentModal === 'function') global.openPaymentModal();
        }, 30);
        return false;
    }

    function isOpener(el) {
        if (!el || el.nodeType !== 1) return false;
        if (el.getAttribute('data-sample-pdf-opener') != null) return true;
        var id = el.id;
        return id === 'btn-sample-pdf-home' || id === 'btn-sample-pdf-form';
    }

    function bind() {
        if (document.documentElement.__qcSampleBound) {
            document.querySelectorAll('[data-sample-pdf-opener], #btn-sample-pdf-home, #btn-sample-pdf-form').forEach(function (btn) {
                btn.onclick = openModal;
            });
            return;
        }
        document.documentElement.__qcSampleBound = true;
        document.addEventListener('click', function (e) {
            var btn = e.target && e.target.closest && e.target.closest('[data-sample-pdf-opener], #btn-sample-pdf-home, #btn-sample-pdf-form');
            if (!btn || !isOpener(btn)) return;
            openModal(e);
        }, true);
        document.addEventListener('click', function (e) {
            var modal = modalEl();
            if (!modal || modal.classList.contains('hidden')) return;
            var close = e.target && e.target.closest && e.target.closest('#btn-sample-pdf-close, #sample-pdf-backdrop');
            if (close) {
                closeModal(e);
                return;
            }
            var stage = e.target && e.target.closest && e.target.closest('.sample-pdf-stage');
            if (!stage) return;
            if (e.target.closest && e.target.closest('.sample-pdf-sheet, .sample-pdf-download, .sample-pdf-close, .sample-pdf-bar')) return;
            if (e.target === stage || e.target.id === 'sample-pdf-frame' || (e.target.classList && e.target.classList.contains('sample-pdf-pages'))) {
                closeModal(e);
            }
        });
        document.querySelectorAll('[data-sample-pdf-opener], #btn-sample-pdf-home, #btn-sample-pdf-form').forEach(function (btn) {
            btn.onclick = openModal;
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
    else bind();

    global.QCSamplePreview = {
        open: openModal,
        close: closeModal,
        download: downloadFromPreview,
        bind: bind,
        fit: fitSheets,
        syncLabel: syncDownloadLabel,
        mode: function () { return previewMode; }
    };
    global.openSamplePdfPreview = openModal;
    global.closeSamplePdfPreview = closeModal;
    global.openPaymentModalFromPreview = downloadFromPreview;
})(window);

/* v127: render the sample sheet inside an A4-width iframe so mobile
   media queries / preview scaling can no longer squish it on iPhone,
   and generate the watermarked PDF from that same A4 document. */
(function(){
  'use strict';
  if (window.__qcV127Sample) return;
  window.__qcV127Sample = true;
  var PW = 794, PH = 1123, VW = 794;
  function headAssets(){
    var out = '';
    document.querySelectorAll('link[rel="stylesheet"]').forEach(function(l){ if (l.href) out += '<link rel="stylesheet" href="' + l.href + '">'; });
    document.querySelectorAll('style').forEach(function(s){ var t = String(s.textContent||''); if (t.indexOf('sample-pdf') >= 0 || t.indexOf('qc-print') >= 0) return; out += '<style>' + String(s.textContent||'').replace(/<\/style/gi, '<\\/style') + '</style>'; });
    return out;
  }
  function inSampleModal(el){
    var n = el.parentElement;
    while (n) {
      var idc = (n.id || '') + ' ' + (typeof n.className === 'string' ? n.className : '');
      if (/print/i.test(idc)) return false;
      if (/sample/i.test(idc)) return true;
      n = n.parentElement;
    }
    return false;
  }
  function fit(sheet){ return; /* v138 qc131 owns scaling */
    var frame = sheet.querySelector('iframe.qc-v127-sample-frame');
    if (!frame) return;
    var parent = sheet.parentElement;
    var w = (parent && parent.clientWidth) || sheet.clientWidth || 320;
    w = Math.max(240, Math.min(w, PW));
    var scale = w / PW;
    sheet.style.setProperty('zoom', '1', 'important'); sheet.style.setProperty('transform', 'none', 'important');
    sheet.style.transform = 'none';
    sheet.style.position = 'relative';
    sheet.style.width = w + 'px';
    sheet.style.height = Math.round(PH * scale) + 'px';
    sheet.style.overflow = 'hidden';
    sheet.style.margin = '0 auto';
    sheet.style.background = '#fff';
    frame.style.cssText = 'position:absolute;top:0;left:0;width:' + VW + 'px;height:' + PH + 'px;border:0;overflow:hidden;background:#fff;transform-origin:top left;transform:scale(' + scale + ')';
  }
  function fitContent(frame){ return; /* v138 qc131 owns scaling */
    try {
      var doc = frame.contentDocument;
      if (!doc) return;
      var target = doc.querySelector('#cv-target');
      if (!target || target.dataset.qcV127Fit) return;
      var top = target.getBoundingClientRect().top;
      var maxBottom = 0;
      target.querySelectorAll('section,h1,h2,h3,p,li').forEach(function(el){
        var r = el.getBoundingClientRect();
        if (r.height > 0 && r.height < PH && r.bottom - top > maxBottom) maxBottom = r.bottom - top;
      });
      if (!maxBottom || maxBottom >= 920) return;
      var scale = Math.min(1.6, 1000 / maxBottom);
      if (scale <= 1.05) return;
      target.dataset.qcV127Fit = String(scale);
      target.style.setProperty('width', Math.round(PW / scale) + 'px', 'important');
      target.style.setProperty('min-width', Math.round(PW / scale) + 'px', 'important');
      target.style.setProperty('height', Math.round(PH / scale) + 'px', 'important');
      target.style.setProperty('min-height', Math.round(PH / scale) + 'px', 'important');
      target.style.setProperty('max-height', Math.round(PH / scale) + 'px', 'important');
      target.style.position = 'absolute';
      target.style.top = '0';
      target.style.right = '0';
      target.style.transformOrigin = 'top right';
      target.style.paddingTop = '34px'; target.style.setProperty('transform', 'scale(' + scale + ')', 'important');
    } catch(e) { console.warn('v127 fitContent', e); }
  }
  function isolate(sheet){
    if (!sheet || sheet.dataset.qcV127 || !inSampleModal(sheet)) return;
    var inner = sheet.innerHTML.replace(/--cv-(scale|fit-scale|leading|density|line-height)\s*:[^;"']+;?/g, '');
    try { var tpl = document.createElement('template'); tpl.innerHTML = inner; var art = tpl.content.querySelector('#cv-target'); var wm = tpl.content.querySelector('.sample-pdf-watermark'); if (art) { art.setAttribute('style', 'width:794px!important;min-width:794px!important;max-width:794px!important;height:1123px!important;min-height:1123px!important;transform:none!important;zoom:1!important;margin:0!important;position:relative!important;left:auto!important;right:auto!important;float:none!important'); inner = art.outerHTML + (wm ? wm.outerHTML : ''); } } catch(e) {}
    if (!inner || inner.indexOf('cv-target') < 0) return;
    sheet.dataset.qcV127 = '1';
    var cs = getComputedStyle(document.documentElement);
    var vars = '';
    ['--cv-accent','--cv-font','--font-cv','--cv-heading-font'].forEach(function(v){
      var val = cs.getPropertyValue(v);
      if (val && val.trim()) vars += v + ':' + val.trim() + ';';
    });
    var frame = document.createElement('iframe');
    frame.className = 'qc-v127-sample-frame';
    frame.setAttribute('title', 'תצוגה מקדימה של קורות החיים');
    frame.setAttribute('scrolling', 'no');
    frame.srcdoc = '<!doctype html><html lang="he" dir="rtl" class="' + document.documentElement.className + '"><head><meta charset="utf-8"><base href="' + location.origin + '/"><meta name="viewport" content="width=' + VW + '">' + headAssets() +
      '<style>html,body{margin:0;padding:0;background:#fff;width:' + VW + 'px;height:' + PH + 'px;overflow:hidden}body{position:relative}' +
      ':root{--cv-scale:1;--cv-fit-scale:1;' + vars + '}' +
      '#cv-preview-wrapper{width:' + VW + 'px;height:' + PH + 'px;overflow:hidden;background:#fff;position:relative}' +
      '#cv-target{width:' + PW + 'px!important;min-width:' + PW + 'px!important;height:' + PH + 'px!important;min-height:' + PH + 'px!important;max-height:' + PH + 'px!important;transform:none!important;zoom:1!important;margin:0!important}' +
      '#cv-target{--cv-scale:1!important;--cv-fit-scale:1!important;--cv-leading:1.55!important;--cv-density:1!important;--cv-line-height:1.55!important}#cv-preview-wrapper #cv-target *{line-height:1.55!important}#cv-preview-wrapper #cv-target p,#cv-preview-wrapper #cv-target li{line-height:1.6!important;font-size:14px!important;margin-top:0!important;margin-bottom:8px!important}#cv-preview-wrapper #cv-target section{margin-bottom:26px!important}#cv-preview-wrapper #cv-target h1{line-height:1.2!important;font-size:30px!important;margin-bottom:8px!important}#cv-preview-wrapper #cv-target h2,#cv-preview-wrapper #cv-target h3{line-height:1.3!important;font-size:17px!important;margin-top:0!important;margin-bottom:10px!important}.sample-pdf-watermark{position:absolute!important;inset:0!important;pointer-events:none!important}</style></head>' +
      '<body><div id="cv-preview-wrapper"><div class="qc-v127-sheet" style="width:' + PW + 'px;height:' + PH + 'px;position:absolute;left:0;top:0;overflow:hidden;background:#fff">' + inner + '</div></div></body></html>';
    sheet.innerHTML = '';
    sheet.appendChild(frame); [300,1000,2000,3500].forEach(function(ms){ setTimeout(function(){ fitContent(frame); }, ms); });
    frame.addEventListener('load', function(){ fit(sheet); setTimeout(function(){ fitContent(frame); }, 250); setTimeout(function(){ fitContent(frame); }, 900); });
    fit(sheet);
  }
  function scan(){
    document.querySelectorAll('.sample-pdf-sheet').forEach(function(sheet){
      var ex = sheet.querySelector('iframe.qc-v127-sample-frame'); if (ex) { fit(sheet); fitContent(ex); }
      else isolate(sheet);
    });
  }
  var queued = false;
  function queueScan(){
    if (queued) return; queued = true;
    setTimeout(function(){ queued = false; scan(); }, 60);
  }
  function loadScript(src){
    return new Promise(function(resolve, reject){
      var s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  async function ensureLibs(){
    if (window.QCLoadVendor) await window.QCLoadVendor();
    if (!window.html2canvas || !(window.jspdf && window.jspdf.jsPDF)) throw new Error('pdf vendor missing');
  }
  async function downloadSample(btn){
    var frames = Array.prototype.slice.call(document.querySelectorAll('iframe.qc-v127-sample-frame'));
    if (!frames.length) return false;
    var oldText = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'מכינים PDF…'; }
    try {
      await ensureLibs();
      var JsPDF = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
      var pdf = new JsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
      for (var i = 0; i < frames.length; i++) {
        var doc = frames[i].contentDocument;
        if (doc.fonts && doc.fonts.ready) { try { await doc.fonts.ready; } catch(e){} }
        var target = doc.querySelector('.qc-v127-sheet') || doc.body;
        var canvas = await window.html2canvas(target, { scale: 2, width: PW, height: PH, windowWidth: VW, windowHeight: PH, useCORS: true, backgroundColor: '#ffffff', logging: false });
        if (i > 0) pdf.addPage('a4', 'portrait');
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, 210, 297);
      }
      pdf.save('quickcv-sample.pdf');
      return true;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = oldText; }
    }
  }
  document.addEventListener('click', function(ev){
    var btn = ev.target.closest ? ev.target.closest('button,a') : null;
    if (!btn) return;
    /* v129 paywall fix: ONLY the injected sample button may download a
       watermarked sample. The clean button label also contains
       "הכיתוב דוגמה על הדף" ("להוריד נקי בלי הכיתוב דוגמה על הדף") and must open payment. */
    if (!btn.classList || !btn.classList.contains('qc-v123-sample')) return;
    if (!document.querySelector('iframe.qc-v127-sample-frame')) return;
    ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
    downloadSample(btn).catch(function(err){ console.error('v127 sample PDF failed', err); alert('לא הצלחנו להוריד את הדוגמה. נסו שוב בעוד רגע.'); });
  }, true);
  if (window.QCSamplePreview) {
    ['open','openFromPreview'].forEach(function(name){
      var orig = window.QCSamplePreview[name];
      if (typeof orig !== 'function' || orig.__qcV127) return;
      var wrapped = function(){ var r = orig.apply(this, arguments); queueScan(); setTimeout(scan, 350); setTimeout(scan, 900); return r; };
      wrapped.__qcV127 = true;
      window.QCSamplePreview[name] = wrapped;
    });
  }
  document.addEventListener('click', function(){ setTimeout(scan, 120); setTimeout(scan, 600); }, true);
  window.addEventListener('resize', function(){ setTimeout(scan, 0); });
  window.addEventListener('orientationchange', function(){ setTimeout(scan, 250); });
  if (window.MutationObserver) {
    new MutationObserver(queueScan).observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();
})();


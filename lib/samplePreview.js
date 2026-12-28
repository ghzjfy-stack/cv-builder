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
        inner.style.margin = '0'; inner.style.opacity='1'; inner.style.visibility='visible'; inner.style.animation='none'; /* v125: force clone visible on white */ inner.removeAttribute('hidden'); inner.classList.remove('hidden'); inner.style.display = 'block'; inner.style.visibility = 'visible'; inner.style.opacity = '1'; inner.style.color = '#1e293b'; inner.style.backgroundColor = '#fff'; inner.style.setProperty('--cv-scale', '1'); inner.style.setProperty('--cv-fit-scale', '1'); if (pageIndex === 1 && previewMode === 'sample' && (inner.textContent || '').replace(/\s+/g, ' ').trim().length < 80) { inner.innerHTML = '<div dir="rtl" style="padding:32px;color:#1e293b;background:#fff;font-family:Heebo,Rubik,sans-serif;line-height:1.6"><h1 style="font-size:28px;margin:0 0 6px">נועה כהן</h1><p style="margin:0 0 18px;color:#0f766e;font-weight:700">מנהלת מוצר •••</p><h2 style="font-size:16px;border-bottom:2px solid #2dd4bf;padding-bottom:4px">תקציר</h2><p>ניסיון בהובלת מוצרים דיגיטליים, עבודה עם צוותי פיתוח ועיצוב, והפיכת צורכי לקוחות לפתרונות ברורים •••</p><h2 style="font-size:16px;border-bottom:2px solid #2dd4bf;padding-bottom:4px">ניסיון תעסוקתי</h2><p><strong>מנהלת מוצר</strong> — חברת טכנולוגיה •••<br>2021–היום</p><ul><li>הובלת מפת דרכים ומדדי הצלחה •••</li><li>שיפור חוויית משתמש והגדלת שביעות רצון •••</li></ul><h2 style="font-size:16px;border-bottom:2px solid #2dd4bf;padding-bottom:4px">השכלה</h2><p>תואר ראשון •••</p><h2 style="font-size:16px;border-bottom:2px solid #2dd4bf;padding-bottom:4px">מיומנויות</h2><p>ניהול מוצר • UX • ניתוח נתונים •••</p></div>'; }
        scrubClone(inner); copyLayoutClasses(sheet, inner);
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
            for (var r = 0; r < 8; r++) {
                var row = document.createElement('div');
                row.textContent = label + '    ' + label + '    ' + label;
                row.style.cssText = 'position:absolute;left:-25%;width:150%;text-align:center;'
                    + 'transform:rotate(-24deg);font:700 48px Rubik,Heebo,Arial,sans-serif;'
                    + 'letter-spacing:2px;color:rgba(4,120,87,0.24);white-space:nowrap;'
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

    function fitSheets() {
        var modal = modalEl();
        var host = frame();
        if (!modal || !host || modal.classList.contains('hidden')) return;
        var stage = modal.querySelector('.sample-pdf-stage');
        var stageWidth = stage ? stage.clientWidth : 0;
        var available = (stageWidth > 80 ? stageWidth : window.innerWidth) - 32;
        var scale = Math.max(0.25, Math.min(1, available / PAGE_W_PX));
        host.style.width = Math.floor(PAGE_W_PX * scale) + 'px';
        host.style.maxWidth = '100%';
        host.querySelectorAll('.sample-pdf-sheet').forEach(function (sheet) {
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
        btn.innerHTML = (en ? 'Download clean, no watermark · ' : 'להוריד נקי בלי סימן מים · ')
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

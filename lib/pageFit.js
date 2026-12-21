(function (global) {
    /** Standard A4 portrait ratio (297mm / 210mm). */
    var A4_RATIO = 297 / 210;
    /** Tolerance so sub-pixel / padding noise does not fake overflow. */
    var OVER_TOLERANCE_PX = 8;
    /** Tightest gap scale before the rest continues on the next page. */
    var MIN_SCALE = 0.72;
    var timer;
    var observer;
    var lastPageCount = 1;

    function copy() {
        if (global.QCCvLang === 'en') {
            return {
                over: 'Spacing was tightened so more fits on the first page.',
                more: 'All text is shown. What does not fit on page 1 continues on the next page.',
                ok: 'Fits on one page'
            };
        }
        return {
            over: 'הרווחים הוצמדו כדי להכניס יותר לעמוד הראשון.',
            more: 'כל המלל מופיע. מה שלא נכנס לעמוד הראשון ממשיך לעמוד הבא.',
            ok: 'מתאים לעמוד אחד'
        };
    }

    function rangeHeight(node) {
        try {
            var range = document.createRange();
            range.selectNodeContents(node);
            var rect = range.getBoundingClientRect();
            if (typeof range.detach === 'function') range.detach();
            return rect && rect.height > 0 ? rect.height : 0;
        } catch (err) {
            return 0;
        }
    }

    function measureContentHeight(target) {
        var root = document.documentElement;
        root.classList.add('qc-cv-measure');
        target.style.transform = 'none';
        target.style.setProperty('--cv-fit-scale', '1');
        void target.offsetHeight;

        var h = Math.max(
            rangeHeight(target),
            target.scrollHeight || 0,
            target.offsetHeight || 0
        );
        var parts = target.querySelectorAll('.cv-header, #cv-header, .cv-columns, .cv-sidebar, .cv-sidebar-inner, .cv-main, .cv-photo-block');
        for (var i = 0; i < parts.length; i++) {
            var el = parts[i];
            var top = 0;
            try {
                var tRect = target.getBoundingClientRect();
                var eRect = el.getBoundingClientRect();
                top = Math.max(0, eRect.top - tRect.top);
            } catch (err) {
                top = el.offsetTop || 0;
            }
            h = Math.max(h, top + (el.scrollHeight || 0), top + (el.offsetHeight || 0));
        }

        root.classList.remove('qc-cv-measure');
        return h;
    }

    function hidePage2() {
        var page2 = document.getElementById('cv-preview-page-2');
        var shift = document.getElementById('cv-preview-page-2-shift');
        if (page2) {
            page2.hidden = true;
            page2.setAttribute('aria-hidden', 'true');
            page2.style.display = 'none';
        }
        if (shift) shift.replaceChildren();
    }

    function update() {
        var wrap = document.getElementById('cv-preview-wrapper');
        var target = document.getElementById('cv-target');
        var overlay = document.getElementById('cv-page-fit');
        var line = document.getElementById('cv-page-break-line');
        var msg = document.getElementById('cv-page-fit-msg');
        if (!wrap || !target) return;

        /* Never mutate wrap width here — that fights ResizeObserver and makes the live preview flicker. */
        wrap.style.width = '';
        wrap.style.removeProperty('width');

        var wrapW = wrap.getBoundingClientRect().width || wrap.clientWidth;
        if (wrapW < 40) {
            lastPageCount = 1;
            hidePage2();
            return;
        }

        var cs = global.getComputedStyle(wrap);
        var padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
        var pageH = wrapW * A4_RATIO;
        var usableH = Math.max(48, pageH - padY);

        wrap.style.setProperty('--a4-page-height', pageH + 'px');
        document.documentElement.style.setProperty('--a4-page-height', pageH + 'px');

        wrap.classList.remove('cv-two-pages', 'cv-over-one-page');
        hidePage2();

        target.style.transform = 'none';
        target.style.removeProperty('--cv-scale');
        target.style.setProperty('--space-fit', '1');
        wrap.style.setProperty('--space-fit', '1');
        var contentH = measureContentHeight(target);
        var over = contentH > usableH + OVER_TOLERANCE_PX;
        var fit = 1;
        if (over && contentH > 0) {
            fit = Math.max(MIN_SCALE, Math.min(1, usableH / contentH));
            target.style.setProperty('--space-fit', String(fit));
            wrap.style.setProperty('--space-fit', String(fit));
            var again = measureContentHeight(target);
            if (again > usableH + OVER_TOLERANCE_PX && again > 0) {
                fit = Math.max(MIN_SCALE, Math.min(fit, fit * (usableH / again)));
                target.style.setProperty('--space-fit', String(fit));
                wrap.style.setProperty('--space-fit', String(fit));
                again = measureContentHeight(target);
            }
            contentH = again || contentH;
            over = contentH > usableH + OVER_TOLERANCE_PX;
        }

        /* Spacing alone cannot always fit one page (classic layout clipped
           its last sections). If content still runs past the sheet, scale
           fonts down on the target until it fits — never clip text.
           A CV that still overflows after that keeps the live multi-page path. */
        var fontFit = 1;
        if (over) {
            for (var pass = 0; pass < 3; pass++) {
                var wRect = wrap.getBoundingClientRect();
                var maxBottom = 0;
                var leaves = target.querySelectorAll('*');
                for (var li = 0; li < leaves.length; li++) {
                    var el2 = leaves[li];
                    if (el2.children.length || !el2.textContent.trim()) continue;
                    var r2 = el2.getBoundingClientRect();
                    if (r2.height > 0) maxBottom = Math.max(maxBottom, r2.bottom - wRect.top);
                }
                if (maxBottom <= pageH - 4 || maxBottom <= 0) break;
                var baseScale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cv-scale')) || 1;
                fontFit = Math.max(0.7, fontFit * ((pageH - 10) / maxBottom));
                target.style.setProperty('--cv-scale', String(baseScale * fontFit));
                if (fontFit <= 0.701) break;
            }
            contentH = measureContentHeight(target);
            over = contentH > usableH + OVER_TOLERANCE_PX;
            if (fontFit < 0.999) fit = Math.min(fit, fontFit);
        }

        var multi = over;
        var pages = multi ? Math.max(2, Math.min(4, Math.ceil(contentH / Math.max(1, usableH)))) : 1;
        lastPageCount = pages;
        wrap.dataset.pageCount = String(pages);
        document.documentElement.classList.toggle('qc-pages-open', multi);
        if (multi) {
            wrap.style.aspectRatio = 'auto';
            wrap.style.height = 'auto';
            wrap.style.maxHeight = 'none';
        } else {
            wrap.style.aspectRatio = '';
            wrap.style.height = pageH + 'px';
            wrap.style.maxHeight = pageH + 'px';
        }
        wrap.style.setProperty('--cv-fit-scale', '1');
        target.style.setProperty('--cv-fit-scale', '1');
        target.style.setProperty('--space-fit', String(fit));
        wrap.style.setProperty('--space-fit', String(fit));
        wrap.classList.toggle('cv-fit-scaled', fit < 0.999);
        wrap.classList.toggle('cv-over-one-page', multi);

        if (line) line.style.display = 'none';
        var note = multi ? copy().more : (fit < 0.9 ? copy().over : copy().ok);
        if (overlay) {
            var showHint = multi || fit < 0.9;
            overlay.hidden = !showHint;
            overlay.setAttribute('aria-hidden', showHint ? 'false' : 'true');
            if (msg) msg.textContent = note;
        }

        var banner = document.getElementById('cv-page-fit-banner');
        if (banner) {
            var showBanner = multi || fit < 0.9;
            banner.hidden = !showBanner;
            banner.textContent = note;
        }
    }

    function updateSoon() {
        clearTimeout(timer);
        timer = setTimeout(update, 80);
    }

    function bind() {
        if (observer) return;
        var wrap = document.getElementById('cv-preview-wrapper');
        var target = document.getElementById('cv-target');
        var stack = document.getElementById('cv-preview-stack');
        if (typeof ResizeObserver === 'function' && wrap && target) {
            observer = new ResizeObserver(updateSoon);
            /* Observe the stack/column size, not wrap itself — wrap height is set by update(). */
            if (stack) observer.observe(stack);
            else observer.observe(wrap.parentElement || wrap);
            window.addEventListener('resize', updateSoon);
        } else {
            window.addEventListener('resize', updateSoon);
        }
        updateSoon();
    }

    global.QCPageFit = {
        update: update,
        updateSoon: updateSoon,
        bind: bind,
        pageCount: function () { return lastPageCount; }
    };
})(window);

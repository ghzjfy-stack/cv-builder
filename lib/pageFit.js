(function (global) {
    /** Standard A4 portrait ratio (297mm / 210mm). */
    var A4_RATIO = 297 / 210;
    /** Tolerance so sub-pixel / padding noise does not fake overflow. */
    var OVER_TOLERANCE_PX = 8;
    /** Floor so a long CV still stays readable on one sheet. */
    var MIN_SCALE = 0.72;
    var timer;
    var observer;
    var lastPageCount = 1;

    function copy() {
        if (global.QCCvLang === 'en') {
            return {
                over: 'Getting long — text is being scaled down to fit one page. Shorten a little for a sharper PDF.',
                veryOver: 'This is too long for one readable page. Shorten the text, or let it flow to a second page instead of shrinking it further.',
                ok: 'Fits on one page'
            };
        }
        return {
            over: 'מתחיל להיות ארוך — הטקסט מוקטן כדי להיכנס לעמוד אחד. קצרו מעט לקובץ חד יותר.',
            veryOver: 'זה ארוך מדי לעמוד אחד קריא. קצרו את הטקסט, או תנו לו לגלוש לעמוד שני במקום להקטין עוד.',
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
        var prevOverflow = target.style.overflow;
        var prevMin = target.style.minHeight;
        var prevTransform = target.style.transform;
        target.style.transform = 'none';
        target.style.overflow = 'visible';
        target.style.minHeight = '0px';
        target.style.setProperty('--cv-fit-scale', '1');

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

        target.style.transform = prevTransform;
        target.style.overflow = prevOverflow;
        target.style.minHeight = prevMin;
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
        wrap.style.maxHeight = pageH + 'px';
        wrap.style.height = pageH + 'px';

        wrap.classList.remove('cv-two-pages', 'cv-over-one-page');
        hidePage2();

        target.style.transform = 'none';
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
            }
        }

        /* Spacing alone cannot always fit one page (classic layout clipped
           its last sections). If content still runs past the sheet, scale
           fonts down on the target until it fits — never clip text. */
        target.style.removeProperty('--cv-scale');
        var fontFit = 1;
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
            fontFit = Math.max(0.78, fontFit * ((pageH - 10) / maxBottom));
            target.style.setProperty('--cv-scale', String(baseScale * fontFit));
            over = true;
            if (fontFit <= 0.781) break;
        }
        if (fontFit < 0.999) fit = Math.min(fit, fontFit);

        lastPageCount = 1;
        wrap.dataset.pageCount = '1';
        wrap.style.setProperty('--cv-fit-scale', '1');
        target.style.setProperty('--cv-fit-scale', '1');
        target.style.setProperty('--space-fit', String(fit));
        wrap.style.setProperty('--space-fit', String(fit));
        wrap.classList.toggle('cv-fit-scaled', fit < 0.999);
        wrap.classList.toggle('cv-over-one-page', over && fit <= MIN_SCALE + 0.001);

        if (line) line.style.display = 'none';
        if (overlay) {
            var showHint = fit < 0.95;
            overlay.hidden = !showHint;
            overlay.setAttribute('aria-hidden', showHint ? 'false' : 'true');
            if (msg) msg.textContent = showHint ? (fit <= MIN_SCALE + 0.001 ? copy().veryOver : copy().over) : copy().ok;
        }

        var banner = document.getElementById('cv-page-fit-banner');
        if (banner) {
            var showBanner = fit < 0.95;
            banner.hidden = !showBanner;
            banner.textContent = fit <= MIN_SCALE + 0.001 ? copy().veryOver : copy().over;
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

(function (global) {
    /** Standard A4 portrait ratio (297mm / 210mm). */
    var A4_RATIO = 297 / 210;
    /** Tolerance so sub-pixel / padding noise does not fake overflow. */
    var OVER_TOLERANCE_PX = 8;
    /** Floor so a long CV still stays readable on one sheet. */
    var MIN_SCALE = 0.66; /* readable floor: ~10.7px body at A4 width */
    var A4_CSS_PX = 794;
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
        target.style.setProperty('height','auto','important'); target.style.setProperty('max-height','none','important'); target.style.setProperty('overflow','visible','important');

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

        target.style.removeProperty('height'); target.style.removeProperty('max-height'); target.style.removeProperty('overflow');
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

        /* CV type is rem-based, designed for a 794px A4 sheet. In a narrower
           preview the same rem size is proportionally huge, so long content
           clipped even though the PDF fits. Scale type with sheet width
           first (true A4 proportions), then shrink for content only. */
        var userScale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cv-scale')) || 1;
        var widthFactor = Math.max(0.42, Math.min(1, wrapW / A4_CSS_PX));
        target.style.transform = 'none';
        function applyFit(f) {
            target.style.setProperty('--cv-scale', String(userScale * widthFactor * f));
            var space = Math.max(0.7, Math.min(1, f));
            target.style.setProperty('--space-fit', String(space));
            wrap.style.setProperty('--space-fit', String(space));
        }
        function leafBottom() {
            var wRect = wrap.getBoundingClientRect();
            var maxBottom = 0;
            var leaves = target.querySelectorAll('*');
            for (var li = 0; li < leaves.length; li++) {
                var el2 = leaves[li];
                if (el2.children.length || !el2.textContent.trim()) continue;
                var r2 = el2.getBoundingClientRect();
                if (r2.height > 0) maxBottom = Math.max(maxBottom, r2.bottom - wRect.top);
            }
            return maxBottom;
        }
        var fit = 1;
        applyFit(1);
        var padTop = parseFloat(cs.paddingTop) || 0;
        var contentH = Math.max(measureContentHeight(target), leafBottom() - padTop);
        var over = contentH > usableH + OVER_TOLERANCE_PX;
        if (over && contentH > 0) {
            var steps = [0.97, 0.94, 0.91, 0.88, 0.85, 0.82, 0.79, 0.76, 0.73, 0.70, MIN_SCALE];
            for (var si = 0; si < steps.length; si++) {
                fit = steps[si];
                applyFit(fit);
                contentH = Math.max(measureContentHeight(target), leafBottom() - padTop);
                if (contentH <= usableH + OVER_TOLERANCE_PX) break;
            }
            over = contentH > usableH + OVER_TOLERANCE_PX;
        }
        wrap.dataset.fitScale = String(fit);
        wrap.dataset.widthFactor = String(widthFactor);
        wrap.dataset.contentH = String(Math.round(contentH));
        wrap.dataset.usableH = String(Math.round(usableH));

        lastPageCount = 1;
        wrap.dataset.pageCount = '1';
        wrap.style.setProperty('--cv-fit-scale', '1');
        target.style.setProperty('--cv-fit-scale', '1');
        target.style.setProperty('height','auto','important'); target.style.setProperty('max-height','none','important'); target.style.setProperty('overflow','visible','important');
        wrap.classList.toggle('cv-fit-scaled', fit < 0.999);
        wrap.classList.toggle('cv-over-one-page', over);

        if (line) line.style.display = 'none';
        if (overlay) {
            var showHint = fit < 0.95;
            overlay.hidden = !showHint;
            overlay.setAttribute('aria-hidden', showHint ? 'false' : 'true');
            if (msg) msg.textContent = showHint ? (over ? copy().veryOver : copy().over) : copy().ok;
        }

        var banner = document.getElementById('cv-page-fit-banner');
        if (banner) {
            var showBanner = fit < 0.95;
            banner.hidden = !showBanner;
            banner.textContent = over ? copy().veryOver : copy().over;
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

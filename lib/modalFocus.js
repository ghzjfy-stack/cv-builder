(function () {
    /* Keep Tab inside the open modal and restore focus to the opener.
       Modals are shown/hidden by many code paths, so watch visibility
       instead of hooking every open/close function. */
    var SELECTOR = '.qc-modal, #pdf-ready-sheet, .v8-template-modal';
    var lastOpener = null;
    var openModal = null;

    function visible(el) {
        if (!el || el.hidden) return false;
        var cs = getComputedStyle(el);
        return cs.display !== 'none' && cs.visibility !== 'hidden' && el.getClientRects().length > 0;
    }
    function currentModal() {
        var list = document.querySelectorAll(SELECTOR);
        for (var i = 0; i < list.length; i++) {
            if (visible(list[i])) return list[i];
        }
        return null;
    }
    function focusables(modal) {
        return Array.prototype.filter.call(
            modal.querySelectorAll('a[href], button, input, select, textarea, [tabindex]'),
            function (el) {
                return !el.disabled && el.tabIndex >= 0 && visible(el) &&
                    el.getAttribute('aria-hidden') !== 'true';
            }
        );
    }

    document.addEventListener('focusin', function (e) {
        var modal = currentModal();
        if (!modal && e.target && e.target !== document.body) lastOpener = e.target;
    }, true);

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab') return;
        var modal = currentModal();
        if (!modal) return;
        var items = focusables(modal);
        if (!items.length) { e.preventDefault(); return; }
        var first = items[0];
        var last = items[items.length - 1];
        var active = document.activeElement;
        if (e.shiftKey && (active === first || !modal.contains(active))) {
            e.preventDefault(); last.focus();
        } else if (!e.shiftKey && (active === last || !modal.contains(active))) {
            e.preventDefault(); first.focus();
        }
    }, true);

    var observer = new MutationObserver(function () {
        var modal = currentModal();
        if (modal && modal !== openModal) {
            openModal = modal;
        } else if (!modal && openModal) {
            openModal = null;
            if (lastOpener && document.contains(lastOpener) && typeof lastOpener.focus === 'function') {
                lastOpener.focus();
            }
        }
    });
    function start() {
        observer.observe(document.body, { attributes: true, attributeFilter: ['hidden', 'class', 'style'], subtree: true });
    }
    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start);
})();

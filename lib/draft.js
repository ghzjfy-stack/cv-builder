(function (global) {
    var KEY = 'qc_cv_draft_v1';
    var FIELDS = [
        'in-name', 'in-title', 'in-phone', 'in-email', 'in-location', 'in-linkedin',
        'in-summary', 'in-experience', 'in-education', 'in-military', 'in-projects', 'in-certifications', 'in-volunteering', 'in-skills', 'in-languages',
        'in-references', 'in-cl-company', 'in-cl-recipient', 'in-cl-role', 'in-cl-body'
    ];
    var PHOTO_MAX = 280000;
    var timer;

    function read() {
        try {
            var raw = localStorage.getItem(KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function currentPreviewBg() {
        if (global.QCPreviewBg) return global.QCPreviewBg;
        var wrap = document.getElementById('cv-preview-wrapper');
        if (!wrap) return '';
        var cls = Array.prototype.find.call(wrap.classList, function (c) {
            return String(c).indexOf('bg-preview-') === 0;
        });
        return cls || '';
    }

    function save() {
        if (global.QCDummy && QCDummy.active && !QCDummy.dirty) return;
        var data = {};
        FIELDS.forEach(function (id) {
            var el = document.getElementById(id);
            if (el) data[id] = el.value;
        });
        var phrase = document.getElementById('phrase-field');
        if (phrase) data['phrase-field'] = phrase.value;
        var scale = document.getElementById('font-scale');
        if (scale) data.fontScale = scale.value;
        var leading = document.getElementById('line-height');
        if (leading) data.lineHeight = leading.value;
        data.previewBg = currentPreviewBg();
        data.cvLang = global.QCCvLang || 'he';
        data.layout = global.QCLayout || 'classic';
        data.accent = (typeof global.readCvAccentVar === 'function' && global.readCvAccentVar())
            || (function () {
                var wrap = document.getElementById('cv-preview-wrapper') || document.getElementById('cv-preview-stack');
                if (!wrap) return document.documentElement.style.getPropertyValue('--accent') || '';
                return wrap.style.getPropertyValue('--accent')
                    || wrap.style.getPropertyValue('--cv-accent-color')
                    || '';
            })();
        data.font = document.documentElement.style.getPropertyValue('--cv-font') || '';
        data.density = global.QCCvDensity || document.documentElement.getAttribute('data-cv-density') || 'regular';
        data.example = global.QCExample || '';
        data.skin = global.QCSkin || '';
        data.includeCoverLetter = !!(document.getElementById('include-cover-letter') && document.getElementById('include-cover-letter').checked);
        data.photoHidden = !!global.QCPhotoHidden;
        var photo = global.QCPhotoDataUrl || '';
        if (!data.photoHidden && photo && photo.length <= PHOTO_MAX) data.photo = photo;
        var wrote = writeDraft(data);
        if (!wrote && data.photo) {
            delete data.photo;
            wrote = writeDraft(data);
        }
        if (wrote) markSaved();
    }

    function writeDraft(data) {
        try {
            localStorage.setItem(KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            return false;
        }
    }

    function markSaved() {
        var el = document.getElementById('form-save-status');
        if (!el) return;
        el.dataset.saved = '1';
        var en = document.documentElement.lang === 'en';
        el.textContent = en
            ? 'Saved on this device. A refresh keeps your details.'
            : 'הטופס נשמר במכשיר. רענון לא מוחק את הפרטים.';
    }

    function saveSoon() {
        clearTimeout(timer);
        timer = setTimeout(save, 180);
    }

    function applyPhoto(dataUrl) {
        if (!dataUrl || String(dataUrl).indexOf('data:image') !== 0) return;
        global.QCPhotoDataUrl = dataUrl;
        var img = document.getElementById('out-photo');
        var fallback = document.getElementById('out-photo-fallback');
        if (img) {
            img.loading = 'eager';
            img.src = dataUrl;
            img.hidden = false;
        }
        if (fallback) fallback.style.display = 'none';
    }

    function apply(data) {
        if (!data || typeof data !== 'object') return false;
        FIELDS.forEach(function (id) {
            if (data[id] == null) return;
            var el = document.getElementById(id);
            if (el) el.value = data[id];
        });
        var phrase = document.getElementById('phrase-field');
        if (phrase && data['phrase-field'] != null) phrase.value = data['phrase-field'];
        if (data.cvLang === 'en' || data.cvLang === 'he') global.QCCvLang = data.cvLang;
        global.QCPhotoHidden = !!data.photoHidden;
        if (data.photo && !data.photoHidden) applyPhoto(data.photo);
        else if (data.photoHidden) global.QCPhotoDataUrl = '';
        if (typeof global.applyPhotoPresence === 'function') global.applyPhotoPresence();
        return true;
    }

    function restore() {
        return apply(read());
    }

    function clear() {
        try {
            localStorage.removeItem(KEY);
        } catch (e) { /* ignore */ }
        FIELDS.forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.value = '';
        });
        global.QCPhotoDataUrl = '';
        global.QCPhotoHidden = false;
        if (typeof global.applyPhotoPresence === 'function') global.applyPhotoPresence();
    }

    function isDraftField(el) {
        if (!el) return false;
        if (el.id && (FIELDS.indexOf(el.id) >= 0 || el.id === 'phrase-field' || el.id === 'font-scale' || el.id === 'line-height' || el.id === 'include-cover-letter')) {
            return true;
        }
        if (el.classList && el.classList.contains('studio-field')) return true;
        if (el.hasAttribute && (el.hasAttribute('data-job-field') || el.hasAttribute('data-entry-field') || el.hasAttribute('data-job-desc'))) {
            return true;
        }
        // Any form control inside the studio details / design panels.
        if (el.closest && el.closest('#details-panel, #design-panel, #studio-form-column, #experience-items, #education-items, #military-items')) {
            var tag = (el.tagName || '').toLowerCase();
            return tag === 'input' || tag === 'textarea' || tag === 'select';
        }
        return false;
    }

    function bindLifecycle() {
        if (global.__qcDraftLife) return;
        global.__qcDraftLife = true;
        document.addEventListener('input', function (e) {
            if (isDraftField(e.target)) saveSoon();
        }, true);
        document.addEventListener('change', function (e) {
            if (isDraftField(e.target)) saveSoon();
        }, true);
        window.addEventListener('pagehide', save);
        window.addEventListener('beforeunload', save);
        document.addEventListener('visibilitychange', function () {
            if (document.visibilityState === 'hidden') save();
        });
        // Periodic safety net so refreshes mid-session never lose recent typing.
        if (!global.__qcDraftInterval) {
            global.__qcDraftInterval = setInterval(function () {
                try { save(); } catch (err) { /* ignore */ }
            }, 15000);
        }
    }

    bindLifecycle();

    global.QCDraft = {
        read: read,
        save: save,
        saveSoon: saveSoon,
        apply: apply,
        restore: restore,
        clear: clear,
        fields: FIELDS
    };
})(window);

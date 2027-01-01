/* QuickCV v196: root fixes for import, English example ad, headings, empty service section, readiness checklist and footer year. No payment, price or watermark logic is touched. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var lang = function () {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q) return q.slice(0, 2).toLowerCase();
    } catch (e) {}
    return (document.documentElement.lang || 'he').slice(0, 2).toLowerCase();
  };
  var fire = function (el) {
    if (!el) return;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  var setVal = function (id, value, force) {
    var el = $(id);
    if (!el || value == null) return;
    value = String(value).trim();
    if (force || !String(el.value || '').trim()) {
      if (el.value !== value) { el.value = value; fire(el); }
    }
  };
  var setFirst = function (selector, value, force) {
    var el = document.querySelector(selector);
    if (!el || value == null) return;
    value = String(value).trim();
    if (force || !String(el.value || '').trim()) {
      if (el.value !== value) { el.value = value; fire(el); }
    }
  };
  function parseCv(text) {
    var lines = String(text || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    var joined = lines.join('\n');
    var email = (joined.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i) || [''])[0];
    var phone = (joined.match(/(?:\+972[- ]?|0)(?:5\d|[23489])[- ]?\d{3}[- ]?\d{4}/) || [''])[0];
    var heads = [
      ['experience', /^(ניסיון( תעסוקתי| מקצועי)?|experience|work experience|employment( history)?)\s*:?$/i],
      ['education', /^(השכלה|education)\s*:?$/i],
      ['skills', /^(כישורים|מיומנויות|skills)\s*:?$/i],
      ['summary', /^(תקציר|פרופיל|summary|profile|about)\s*:?$/i],
      ['service', /^(שירות( צבאי| לאומי)?|military service|national service)\s*:?$/i]
    ];
    var sections = { experience: [], education: [], skills: [], summary: [], service: [] };
    var headLines = {}, current = null;
    lines.forEach(function (line) {
      var hit = null;
      heads.forEach(function (h) { if (h[1].test(line)) hit = h[0]; });
      if (hit) { current = hit; headLines[line] = 1; return; }
      if (current) sections[current].push(line);
    });
    var isContact = function (l) { return l === email || l === phone || /@/.test(l) || /^[+\d][\d\- ]{7,}$/.test(l); };
    var plain = lines.filter(function (l) { return !headLines[l] && !isContact(l); });
    var cities = ['תל אביב','חיפה','ירושלים','באר שבע','ראשון לציון','פתח תקווה','נתניה','אשדוד','חולון','רמת גן','הרצליה','כפר סבא','רחובות','מודיעין','אשקלון','Tel Aviv','Haifa','Jerusalem','Beer Sheva','Rishon LeZion','Petah Tikva','Netanya','Ashdod','Holon','Ramat Gan','Herzliya','Kfar Saba','Rehovot','Modiin'];
    var city = '';
    lines.forEach(function (l) { if (!city && cities.indexOf(l) >= 0) city = l; });
    var name = plain[0] || '';
    var title = '';
    if (plain[1] && plain[1] !== city && plain[1].length < 70 && sections.experience.indexOf(plain[1]) < 0) title = plain[1];
    function splitEntry(list) {
      if (!list.length) return { org: '', role: '', dates: '', desc: '' };
      var first = list[0];
      var dates = (first.match(/\d{4}\s*[-–—]\s*(?:\d{4}|היום|present|current)/i) || [''])[0];
      var clean = dates ? first.replace(dates, '').replace(/[\-–—|,]\s*$/, '').trim() : first;
      var parts = clean.split(/\s+[-–—|]\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
      return { org: parts[0] || '', role: parts[1] || '', dates: dates, desc: list.slice(1).join('\n') };
    }
    var summary = sections.summary.join(' ').trim();
    if (summary === city) summary = '';
    return { name: name, title: title, email: email, phone: phone, city: city, summary: summary,
      skills: sections.skills.join(', ').replace(/,\s*,/g, ',').trim(),
      experience: splitEntry(sections.experience), education: splitEntry(sections.education),
      service: sections.service.join('\n') };
  }
  function applyImport(data, mode) {
    var force = mode === 'replace';
    setVal('in-name', data.name, force);
    setVal('in-title', data.title, force);
    setVal('in-phone', data.phone, force);
    setVal('in-email', data.email, force);
    setVal('in-location', data.city, force);
    var summaryEl = $('in-summary'), cityEl = $('in-location');
    if (summaryEl && cityEl && summaryEl.value.trim() && summaryEl.value.trim() === cityEl.value.trim() && !data.summary) { summaryEl.value = ''; fire(summaryEl); }
    setVal('in-summary', data.summary, force);
    setVal('in-skills', data.skills, force);
    var ex = data.experience, ed = data.education;
    setVal('job-seed-company', ex.org, force);
    setVal('job-seed-role', ex.role, force);
    setVal('job-seed-dates', ex.dates, force);
    setVal('job-seed-desc', ex.desc, force);
    setFirst('#experience-items [data-job-field="company"]', ex.org, force);
    setFirst('#experience-items [data-job-field="role"]', ex.role, force);
    setFirst('#experience-items [data-job-field="dates"]', ex.dates, force);
    setFirst('#experience-items [data-job-field="desc"]', ex.desc, force);
    setVal('edu-seed-org', ed.org, force);
    setVal('edu-seed-title', ed.role, force);
    setVal('edu-seed-dates', ed.dates, force);
    setVal('edu-seed-desc', ed.desc, force);
    setFirst('#education-items [data-edu-field="org"]', ed.org, force);
    setFirst('#education-items [data-edu-field="title"]', ed.role, force);
    setFirst('#education-items [data-edu-field="dates"]', ed.dates, force);
    setFirst('#education-items [data-edu-field="desc"]', ed.desc, force);
    if (data.service) setFirst('[id*="service"] textarea, textarea[id*="service"], input[id*="service"]', data.service, force);
    ['in-name','in-title','in-summary','in-skills','job-seed-company','edu-seed-org'].forEach(function (id) { fire($(id)); });
    fixChecklist(); hideEmptyService();
  }
  function importTextarea() {
    var areas = Array.prototype.slice.call(document.querySelectorAll('textarea'));
    var best = null;
    areas.forEach(function (a) {
      if (a.id === 'in-job-ad' || a.id === 'in-summary') return;
      var v = String(a.value || '').trim();
      if (v.length > 20 && (!best || v.length > String(best.value).length)) best = a;
    });
    return best;
  }
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!btn) return;
    var label = String(btn.textContent || '').trim();
    var isReplace = /החליפו את|Replace (all|current)/i.test(label);
    var isMerge = /מלאו רק שדות ריקים|Fill only empty|^(מיזוג|Merge)$/i.test(label);
    if (isReplace || isMerge) {
      var area = importTextarea();
      if (!area) return;
      var data = parseCv(area.value);
      var mode = isReplace ? 'replace' : 'merge';
      [60, 350, 900].forEach(function (ms) { setTimeout(function () { applyImport(data, mode); }, ms); });
      return;
    }
    if (lang() === 'en' && /Try (an|with an) example/i.test(label)) {
      e.preventDefault(); e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      var ad = 'Sales Manager wanted: experience with CRM and Excel, team management, negotiation, customer retention, data analysis, presentations and meeting targets. Leading a sales team and growing revenue is an advantage.';
      var inStudio = /[?&]view=studio/.test(location.search) || location.hash === '#studio';
      var homeAd = $('qc-home-job-ad'); if (homeAd && document.body.classList.contains('on-home')) { homeAd.value = ad; fire(homeAd); var homeBtn = $('qc-home-match-btn'); if (homeBtn) setTimeout(function () { homeBtn.click(); }, 80); return; } if (!inStudio) {
        try { sessionStorage.setItem('qc196-job-example', ad); } catch (err) {}
        location.href = '/?lang=en&view=studio#studio';
        return;
      }
      fillJobExample(ad);
    }
  }, true);
  function fillJobExample(ad) {
    var ta = $('in-job-ad');
    if (!ta) return;
    ta.value = ad; fire(ta);
    setTimeout(function () { var check = $('btn-job-match'); if (check) check.click(); }, 80);
  }
  function fixHeadingsAndFooter() {
    var title = document.querySelector('h1'); if (title && lang() === 'en') title.textContent = title.textContent.replace(/A resume in Hebrew, ready/i, 'A resume ready to send, ready').replace(/A resume in Hebrew/i, 'A resume ready to send');
    if (title && lang() === 'en' && /in Hebrew/i.test(title.textContent)) {
      title.textContent = title.textContent.replace(/A resume in Hebrew/i, 'A resume ready to send');
    }
    Array.prototype.forEach.call(document.querySelectorAll('footer'), function (f) {
      if (/©\s*2026/.test(f.innerHTML)) f.innerHTML = f.innerHTML.replace(/©\s*2026/g, '© 2027');
    });
    if (/^\/templates\//.test(location.pathname)) {
      var faq = Array.prototype.slice.call(document.querySelectorAll('h1,h2,h3')).filter(function (h) {
        return /שאלות נפוצות|Frequently asked questions/i.test(h.textContent);
      })[0];
      if (lang() === 'en') {
        if (faq) faq.textContent = 'Frequently asked questions';
        var h1 = document.querySelector('h1');
        if (h1 && /[\u0590-\u05FF]/.test(document.title)) document.title = h1.textContent.trim() + ' | QuickCV';
      } else if (faq) { faq.textContent = 'שאלות נפוצות'; }
    }
  }
  function hideEmptyService() {
    Array.prototype.forEach.call(document.querySelectorAll('h2,h3,h4'), function (h) {
      var t = String(h.textContent || '').trim();
      if (!/^(שירות צבאי|שירות לאומי|שירות צבאי \/ לאומי|Military service|National service|Military \/ national service)$/i.test(t)) return;
      var box = h.parentElement;
      if (!box) return;
      var rest = String(box.textContent || '').replace(t, '').trim();
      var serviceFilled = Array.prototype.some.call(document.querySelectorAll('[id*="service"] input, [id*="service"] textarea, input[id*="service"], textarea[id*="service"]'), function (el) { return String(el.value || '').trim().length > 0; });
      h.style.display = (!rest && !serviceFilled) ? 'none' : '';
    });
  }
  function fixChecklist() {
    var filled = ['job-seed-company','job-seed-role','job-seed-desc'].some(function (id) {
      var el = $(id); return el && String(el.value || '').trim().length > 0;
    }) || Array.prototype.some.call(document.querySelectorAll('#experience-items [data-job-field]'), function (el) { return String(el.value || '').trim().length > 0; });
    if (!filled) return;
    Array.prototype.forEach.call(document.querySelectorAll('li,div,span,p'), function (el) {
      var t = String(el.textContent || '').trim();
      if (/^[○]\s*(ניסיון|Experience)$/.test(t)) el.textContent = t.replace('○', '✓');
    });
  }
  function boot() {
    fixHeadingsAndFooter(); hideEmptyService(); fixChecklist();
    try {
      var saved = sessionStorage.getItem('qc196-job-example');
      if (saved && $('in-job-ad')) { sessionStorage.removeItem('qc196-job-example'); setTimeout(function () { fillJobExample(saved); }, 650); }
    } catch (e) {}
    var ticks = 0;
    var timer = setInterval(function () { fixHeadingsAndFooter(); hideEmptyService(); fixChecklist(); if (++ticks > 40) clearInterval(timer); }, 500);
    document.addEventListener('input', function () { setTimeout(function () { hideEmptyService(); fixChecklist(); }, 120); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

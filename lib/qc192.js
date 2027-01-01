(function () {
  function lang() { return /[?&]lang=en/.test(location.search) || document.documentElement.lang === 'en' ? 'en' : 'he'; }
  function txt(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function visible(el) { return !!(el && el.getBoundingClientRect && el.getBoundingClientRect().height > 0); }
  var applying = false;
  function homeCards() {
    var heads = Array.prototype.slice.call(document.querySelectorAll('h2'));
    var h = heads.filter(function (x) { return visible(x) && (txt(x).indexOf('Clean templates') !== -1 || txt(x).indexOf('תבניות נקיות') !== -1); })[0];
    if (!h) return null;
    var node = h;
    while (node && node !== document.body) {
      var names = ['Signature Pro','Executive Split','Clean Classic','Modern with Photo','Express','Blue Profile','חתימה','מנהלים','קלאסי נקי','מודרני עם תמונה','מהיר','פרופיל כחול']; var arts = Array.prototype.slice.call(node.querySelectorAll('button')).filter(function (b) { var t = txt(b) + ' ' + (b.getAttribute('aria-label') || ''); return txt(b) !== 'Enlarge' && t !== 'הגדלה' && names.some(function (n) { return t.indexOf(n) !== -1; }); });
      if (arts.length >= 6) return arts.slice(0, 6);
      node = node.parentElement;
    }
    return null;
  }
  document.addEventListener('click', function (ev) {
    var cards = homeCards();
    if (!cards) return;
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].contains(ev.target)) {
        ev.preventDefault(); ev.stopPropagation();
        try { sessionStorage.setItem('qc192tpl', String(i)); } catch (e) {}
        location.href = '/?lang=' + lang() + '&view=studio#studio';
        return;
      }
    }
  }, true);
  function studioCards() {
    var groups = Array.prototype.slice.call(document.querySelectorAll('[role="group"]'));
    var g = groups.filter(function (x) { var a = x.getAttribute('aria-label') || ''; return a.indexOf('CV templates') !== -1 || a.indexOf('תבניות קורות חיים') !== -1; })[0];
    if (!g) return null;
    var arts = Array.prototype.slice.call(g.querySelectorAll('article'));
    return arts.length >= 6 ? arts.slice(0, 6) : null;
  }
  function applyTemplate() {
    if (applying) return;
    var idx = null;
    try { idx = sessionStorage.getItem('qc192tpl'); } catch (e) {}
    if (idx === null) return;
    var cards = studioCards();
    if (!cards || !cards[Number(idx)]) return;
    applying = true;
    var card = cards[Number(idx)];
    card.click();
    setTimeout(function () {
      var btns = Array.prototype.slice.call(card.querySelectorAll('button'));
      var use = btns.filter(function (b) { return txt(b).indexOf('Use This Template') !== -1 || txt(b).indexOf('השתמשו בתבנית') !== -1; })[0];
      try { sessionStorage.removeItem('qc192tpl'); } catch (e) {}
      if (use) use.click();
      applying = false;
    }, 450);
  }
  function sampleDownload() {
    var en = lang() === 'en';
    var target = document.querySelector('#cv-target');
    if (!target) return;
    var oldPos = target.style.position;
    if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
    var cap = document.createElement('div');
    cap.textContent = en ? 'SAMPLE' : 'דוגמה';
    cap.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:72px;font-weight:800;letter-spacing:8px;color:rgba(0,0,0,0.10);transform:rotate(-24deg);pointer-events:none;z-index:9999;';
    target.appendChild(cap);
    function done() { if (cap.parentNode) cap.parentNode.removeChild(cap); target.style.position = oldPos; }
    if (window.html2canvas && window.jspdf && window.jspdf.jsPDF) {
      window.html2canvas(target, { scale: 2, backgroundColor: '#ffffff', useCORS: true }).then(function (canvas) {
        done();
        var pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
        var pw = 210, ph = 297, iw = pw, ih = canvas.height * iw / canvas.width;
        if (ih > ph) { ih = ph; iw = canvas.width * ih / canvas.height; }
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', (pw - iw) / 2, 0, iw, ih);
        pdf.save(en ? 'QuickCV-sample.pdf' : 'QuickCV-דוגמה.pdf');
      }).catch(function () { done(); fallback(); });
    } else { done(); fallback(); }
    function fallback() {
      var html = '<!doctype html><html lang="' + lang() + '" dir="' + (en ? 'ltr' : 'rtl') + '"><meta charset="utf-8"><title>QuickCV sample</title><body style="font-family:Arial,sans-serif;max-width:760px;margin:40px auto;line-height:1.6"><div style="color:rgba(0,0,0,.18);font-size:42px;font-weight:800;text-align:center">' + (en ? 'SAMPLE' : 'דוגמה') + '</div><pre style="white-space:pre-wrap;font:inherit">' + txt(target).replace(/</g, '&lt;') + '</pre></body></html>';
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      a.download = 'QuickCV-sample.html'; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    }
  }
  function run() {
    applyTemplate();
    Array.prototype.slice.call(document.querySelectorAll('nav')).forEach(function (n) {
      var t = txt(n);
      if (t.indexOf('Resumes by field') !== -1 || t.indexOf('קורות חיים לפי תחום') !== -1) n.style.display = 'none';
    });
    var inStudio = /view=studio/.test(location.search) || txt(document.body).indexOf('LIVE PREVIEW') !== -1;
    if (!inStudio) return;
    Array.prototype.slice.call(document.querySelectorAll('[role="group"]')).forEach(function (g) {
      var a = g.getAttribute('aria-label') || '';
      if ((a.indexOf('בחירת הורדה') !== -1 || a.indexOf('Download') !== -1) && !g.querySelector('button')) g.style.display = 'none';
    });
    var cleanBtns = Array.prototype.slice.call(document.querySelectorAll('button')).filter(function (b) {
      var t = txt(b);
      return t.indexOf('Clean file ready to send') === 0 || t.indexOf('הורדה נקייה מוכנה לשליחה') === 0;
    });
    cleanBtns.forEach(function (b) {
      var parent = b.parentElement;
      b.style.display = 'none';
      if (parent && !parent.querySelector('.qc192-sample')) {
        var s = document.createElement('button');
        s.type = 'button'; s.className = 'qc192-sample';
        s.textContent = lang() === 'en' ? 'Download free sample' : 'הורדת דוגמה חינם';
        s.style.cssText = 'background:#0f766e;color:#fff;border:0;border-radius:999px;padding:10px 18px;font-weight:700;cursor:pointer;';
        s.addEventListener('click', sampleDownload);
        parent.appendChild(s);
      }
    });
  }
  setInterval(run, 600);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

(function (global) {
    function xmlEscape(text) {
        return String(text || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function isEnglish() {
        var target = document.getElementById('cv-target');
        return global.QCCvLang === 'en' || (target && target.getAttribute('dir') === 'ltr');
    }

    function labels() {
        if (isEnglish()) {
            return {
                name: 'Full name',
                title: 'Title',
                summary: 'Professional Summary',
                experience: 'Work Experience',
                education: 'Education',
                military: 'Military / National Service',
                skills: 'Skills',
                languages: 'Languages',
                references: 'References', projects: 'Projects', certifications: 'Certifications & Courses', volunteering: 'Volunteering',
                file: 'Resume_'
            };
        }
        return {
            name: 'שם מלא',
            title: 'תפקיד',
            summary: 'תקציר מקצועי',
            experience: 'ניסיון תעסוקתי',
            education: 'השכלה',
            military: 'שירות צבאי / לאומי',
            skills: 'כישורים',
            languages: 'שפות',
            references: 'המלצות', projects: 'פרויקטים', certifications: 'הסמכות וקורסים', volunteering: 'התנדבות',
            file: 'קורות_חיים_'
        };
    }

    function collectResume() {
        var g = function (id) { var el=document.getElementById(id); return el ? global.QCSanitize.text(el.value) : ''; };
        var L = labels();
        return {
            name: g('in-name') || L.name,
            title: g('in-title') || L.title,
            phone: g('in-phone'),
            email: g('in-email'),
            location: g('in-location'),
            linkedin: g('in-linkedin'),
            summary: g('in-summary'),
            experience: g('in-experience'),
            education: g('in-education'),
            military: g('in-military'),
            skills: g('in-skills'),
            languages: g('in-languages'),
            references: g('in-references'), projects: g('in-projects'), certifications: g('in-certifications'), volunteering: g('in-volunteering')
        };
    }

    function fileBase() {
        return labels().file + global.QCSanitize.filename(document.getElementById('in-name').value);
    }

    function triggerDownload(blob, filename) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { a.remove(); }, 2000);
        setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    }

    function toTxt(data) {
        var L = labels();
        var lines = [
            data.name,
            data.title,
            [data.phone, data.email, data.location, data.linkedin].filter(Boolean).join(' | '),
            '',
            data.summary ? L.summary + '\n' + data.summary : '',
            data.experience ? L.experience + '\n' + data.experience : '',
            data.education ? L.education + '\n' + data.education : '',
            data.military ? L.military + '\n' + data.military : '',
            data.skills ? L.skills + '\n' + data.skills : '',
            data.languages ? L.languages + '\n' + data.languages : '',
            data.projects ? L.projects + '\n' + data.projects : '',
            data.certifications ? L.certifications + '\n' + data.certifications : '',
            data.volunteering ? L.volunteering + '\n' + data.volunteering : '',
            data.references ? L.references + '\n' + data.references : ''
        ];
        if (global.QCCoverLetter && QCCoverLetter.enabled && QCCoverLetter.enabled()) {
            lines.push('', isEnglish() ? 'Cover Letter' : 'מכתב מקדים', QCCoverLetter.buildText());
        }
        return lines.filter(function (b) { return b; }).join('\n\n');
    }

    function paraXml(text, opts) {
        opts = opts || {};
        var size = opts.size || 22;
        var bold = opts.bold ? '<w:b/><w:bCs/>' : '';
        var color = opts.color ? '<w:color w:val="' + opts.color + '"/>' : '';
        var after = opts.after != null ? opts.after : 120;
        var ltr = isEnglish();
        var pPr = ltr
            ? '<w:jc w:val="left"/><w:spacing w:after="' + after + '"/>'
            : '<w:bidi/><w:jc w:val="right"/><w:spacing w:after="' + after + '"/>';
        var rPr = (ltr ? '' : '<w:rtl/>') + '<w:sz w:val="' + size + '"/><w:szCs w:val="' + size + '"/>' + bold + color;
        var lines = String(text || '').split(/\n/);
        return lines.map(function (line) {
            return '<w:p>' +
                '<w:pPr>' + pPr + '</w:pPr>' +
                '<w:r><w:rPr>' + rPr + '</w:rPr>' +
                '<w:t xml:space="preserve">' + xmlEscape(line) + '</w:t></w:r></w:p>';
        }).join('');
    }

    function headingXml(title) {
        return paraXml(title, { size: 24, bold: true, color: '1D4ED8', after: 80 });
    }

    function buildDocx(data) {
        var L = labels();
        var contact = [data.phone, data.email, data.location, data.linkedin].filter(Boolean).join('  |  ');
        var body = paraXml(data.name, { size: 44, bold: true, after: 40 }) +
            paraXml(data.title, { size: 24, after: 80 }) +
            (contact ? paraXml(contact, { size: 18, after: 200 }) : '') +
            (data.summary ? headingXml(L.summary) + paraXml(data.summary) : '') +
            (data.experience ? headingXml(L.experience) + paraXml(data.experience) : '') +
            (data.education ? headingXml(L.education) + paraXml(data.education) : '') +
            (data.military ? headingXml(L.military) + paraXml(data.military) : '') +
            (data.skills ? headingXml(L.skills) + paraXml(data.skills) : '') +
            (data.languages ? headingXml(L.languages) + paraXml(data.languages) : '') +
            (data.projects ? headingXml(L.projects) + paraXml(data.projects) : '') +
            (data.certifications ? headingXml(L.certifications) + paraXml(data.certifications) : '') +
            (data.volunteering ? headingXml(L.volunteering) + paraXml(data.volunteering) : '') +
            (data.references ? headingXml(L.references) + paraXml(data.references) : '') +
            (global.QCCoverLetter && QCCoverLetter.enabled && QCCoverLetter.enabled()
                ? headingXml(isEnglish() ? 'Cover Letter' : 'מכתב מקדים') + paraXml(QCCoverLetter.buildText())
                : '') +
            '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720"/></w:sectPr>';

        var documentXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
            '<w:body>' + body + '</w:body></w:document>';

        var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
            '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
            '<Default Extension="xml" ContentType="application/xml"/>' +
            '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
            '</Types>';

        var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
            '</Relationships>';

        var zip = new JSZip();
        zip.file('[Content_Types].xml', contentTypes);
        zip.folder('_rels').file('.rels', rels);
        zip.folder('word').file('document.xml', documentXml);
        return zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    }

    function isPaid() {
        try {
            if (sessionStorage.getItem('quickcv.highResUnlocked') === '1') return true;
            var until = Number(localStorage.getItem('quickcv_paid_until') || 0);
            return until > Date.now();
        } catch (e) {
            return false;
        }
    }

    function exportPdf() {
        if (!isPaid()) {
            return Promise.reject(new Error('payment required'));
        }
        if (typeof global.QCHighResPdf === 'function') {
            return global.QCHighResPdf();
        }
        if (typeof html2pdf === 'function') {
            var el = document.getElementById('cv-target');
            document.documentElement.classList.add('qc-exporting');
            return html2pdf().set({
                margin: 0,
                filename: fileBase() + '.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 1.5, useCORS: true, logging: false, scrollX: 0, scrollY: 0, backgroundColor: '#ffffff' },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            }).from(el).save().finally(function () {
                document.documentElement.classList.remove('qc-exporting');
            });
        }
        return Promise.reject(new Error('pdf export missing'));
    }

    function exportImage(type) {
        var mime = type === 'jpg' ? 'image/jpeg' : 'image/png';
        var ext = type === 'jpg' ? '.jpg' : '.png';
        var el = document.getElementById('cv-target');
        var run = (typeof html2canvas === 'function')
            ? html2canvas(el, { scale: 2, useCORS: true, logging: false, scrollX: 0, scrollY: 0, backgroundColor: '#ffffff' })
            : html2pdf().set({ html2canvas: { scale: 2, backgroundColor: '#ffffff' } }).from(el).outputImg('canvas');
        return Promise.resolve(run).then(function (canvas) {
            return new Promise(function (resolve) {
                canvas.toBlob(function (blob) {
                    triggerDownload(blob, fileBase() + ext);
                    resolve();
                }, mime, 0.92);
            });
        });
    }

    global.QCExport = {
        data: collectResume,
        txt: function () {
            if (!isPaid()) return Promise.reject(new Error('payment required'));
            var blob = new Blob([toTxt(collectResume())], { type: 'text/plain;charset=utf-8' });
            triggerDownload(blob, fileBase() + '.txt');
            return Promise.resolve();
        },
        docx: function () {
            if (!isPaid()) return Promise.reject(new Error('payment required'));
            return buildDocx(collectResume()).then(function (blob) {
                triggerDownload(blob, fileBase() + '.docx');
            });
        },
        pdf: exportPdf,
        png: function () {
            if (!isPaid()) return Promise.reject(new Error('payment required'));
            return exportImage('png');
        },
        jpg: function () {
            if (!isPaid()) return Promise.reject(new Error('payment required'));
            return exportImage('jpg');
        }
    };
})(window);
/* Free watermarked PDF */
(function(){
  var busy=false;
  window.QCPlaceholderWarn=function(){
    var ids=['in-summary','in-experience','in-projects','in-cl-body'],found=[];
    ids.forEach(function(id){var e=document.getElementById(id);if(e&&/(^|[^A-Za-z])X{1,3}(%|\s|$|[^A-Za-z])/.test(e.value||''))found.push(id)});
    if(!found.length)return true;
    var en=window.QCCvLang==='en';
    return window.confirm(en?'Your text still has X placeholders (like X%). Replace them with your real numbers before sending. Download anyway?':'בטקסט עדיין יש מקומות עם X (כמו X%). החליפו במספרים האמיתיים שלכם לפני השליחה. להוריד בכל זאת?');
  };
  window.downloadFreePdf=function(){
    if(window.QCPlaceholderWarn&&!QCPlaceholderWarn())return;
    var el=document.getElementById('cv-target');
    var btn=document.getElementById('btn-download-free');
    var en=(window.QCCvLang==='en');
    if(busy){alert(en?'Your PDF is already being prepared — one moment.':'ה-PDF כבר בהכנה — רגע אחד.');return;}
    if(!el||typeof html2pdf!=='function'){
      alert(en?'PDF download is not available right now. Please try again in a moment.':'הורדת ה-PDF לא זמינה כרגע. נסו שוב בעוד רגע.');
      return;
    }
    busy=true;
    var prevLabel=btn?btn.textContent:'';
    if(btn){btn.disabled=true;btn.textContent=en?'Preparing PDF…':'מכין PDF…';}
    var tag=document.createElement('div');
    tag.textContent=en?'Created with QuickCV · www.quickcv.co.il':'נוצר ב-QuickCV · www.quickcv.co.il';
    tag.style.cssText='text-align:center;font-size:14px;font-weight:800;color:#fff;background:#047857;padding:11px 16px 12px;margin:14px -16px -16px;font-family:Rubik,Arial,sans-serif;direction:'+(en?'ltr':'rtl');
    el.appendChild(tag);
    var coverPage=null;
    if(window.QCCoverLetter&&QCCoverLetter.enabled&&QCCoverLetter.enabled()){
      coverPage=document.createElement('div');
      coverPage.style.cssText='page-break-before:always;padding:28px 24px;font-family:Rubik,Arial,sans-serif;color:#0f172a;direction:'+(en?'ltr':'rtl')+';text-align:'+(en?'left':'right');
      var h=document.createElement('h2');h.textContent=en?'Cover Letter':'מכתב מקדים';h.style.cssText='font-size:20px;margin:0 0 14px';
      coverPage.appendChild(h);
      String(QCCoverLetter.buildText()||'').split(/\n/).forEach(function(line){
        var par=document.createElement('p');par.textContent=line;par.style.cssText='font-size:13px;line-height:1.8;margin:0 0 8px;white-space:pre-wrap';
        coverPage.appendChild(par);
      });
      var tag2=tag.cloneNode(true);coverPage.appendChild(tag2);
      el.appendChild(coverPage);
    }
    document.documentElement.classList.add('qc-exporting');
    var nameEl=document.getElementById('in-name');
    var base=(nameEl&&nameEl.value?nameEl.value.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'_').replace(/_+/g,'_').replace(/^_|_$/g,''):'');
    if(!/[A-Za-z]{2,}/.test(base))base='Resume';
    var filename='QuickCV_'+base+'.pdf';
    html2pdf().set({margin:0,filename:filename,image:{type:'jpeg',quality:.88},html2canvas:{scale:1.25,useCORS:true,backgroundColor:'#fff'},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:['css','legacy']}}).from(el).save()
      .then(function(){ if(window.QCTrack)QCTrack('download_pdf',{free:true}); })
      .catch(function(){
        alert(en?'The PDF could not be created. Please try again.':'לא הצלחנו ליצור את ה-PDF. נסו שוב.');
      })
      .finally(function(){
        tag.remove(); if(coverPage)coverPage.remove();
        document.documentElement.classList.remove('qc-exporting');
        busy=false;
        if(btn){btn.disabled=false;btn.textContent=prevLabel;}
      });
  };
})();

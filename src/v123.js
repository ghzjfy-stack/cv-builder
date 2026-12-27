// QuickCV v123 fixes. Payment logic and price are intentionally untouched.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const deg=v=>/תואר|דיפלומה|הנדסאי|B\.?A|M\.?A|BSc|MSc|PhD/i.test(v||'');
const inst=v=>/אוניברסיט|מכלל|טכניון|בית ספר|אקדמי|university|college/i.test(v||'');
function normEdu(list){if(!Array.isArray(list))return list;let a=list.map(x=>({...x}));
 for(const e of a){if(deg(e.institution)&&inst(e.degree)){const t=e.institution;e.institution=e.degree;e.degree=t;}}
 let out=[];for(const e of a){const p=out[out.length-1];
  if(p&&inst(p.institution)&&!p.degree&&deg(e.institution)&&!e.degree){p.degree=e.institution;p.years=p.years||e.years||e.period||'';}
  else if(p&&deg(p.institution)&&!p.degree&&inst(e.institution)){p.degree=p.institution;p.institution=e.institution;p.years=p.years||e.years||'';}
  else out.push(e);}
 return out;}
function saveData(d){try{window.QCCvData=d;}catch(e){}
 for(const k of ['quickcv_data','qc_cv_draft_v1']){try{localStorage.setItem(k,JSON.stringify(d));}catch(e){}}
 try{window.dispatchEvent(new CustomEvent('qc:cv-data',{detail:d}));}catch(e){}}
function loadData(){if(window.QCCvData)return window.QCCvData;
 for(const k of ['quickcv_data','qc_cv_draft_v1']){try{const v=JSON.parse(localStorage.getItem(k)||'null');if(v)return v;}catch(e){}}return {};}
function normaliseStored(){const d=loadData();if(!d||typeof d!=='object')return;
 if(Array.isArray(d.education)){const n=normEdu(d.education);if(JSON.stringify(n)!==JSON.stringify(d.education)){d.education=n;saveData(d);}}}
function parseImport(text){
 const lines=text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const sec={head:[]};let cur='head';
 const heads={'תקציר':'summary','פרופיל':'summary','ניסיון תעסוקתי':'experience','ניסיון':'experience','השכלה':'education','כישורים':'skills','שפות':'languages','שירות צבאי':'military','צבא':'military'};
 for(const l of lines){const h=Object.keys(heads).find(k=>l===k||l.startsWith(k+':'));if(h){cur=heads[h];sec[cur]=sec[cur]||[];const rest=l.slice(h.length).replace(/^:/,'').trim();if(rest)sec[cur].push(rest);}else{(sec[cur]=sec[cur]||[]).push(l);}}
 const d={...loadData()};const head=sec.head||[];
 if(head[0])d.name=head[0];if(head[1]&&!/@|\d{3}/.test(head[1])){d.title=head[1];d.role=head[1];d.headline=head[1];}
 const contact=head.join(' | ');const ph=contact.match(/0\d[\d-]{7,}/);if(ph)d.phone=ph[0];
 const em=contact.match(/[\w.+-]+@[\w.-]+/);if(em)d.email=em[0];
 const city=head.find(x=>x.includes('|'));if(city){const p=city.split('|').map(x=>x.trim()).filter(x=>x&&!/@/.test(x)&&!/0\d/.test(x));if(p.length)d.city=p[p.length-1];}
 d.summary=(sec.summary||[]).join(' ');d.about=d.summary;
 const exp=[];let job=null;
 for(const l of sec.experience||[]){if(/^[-•]/.test(l)){if(job)job.description=((job.description||'')+'\n'+l.replace(/^[-•]\s*/,''));continue;}
  const parts=l.split(',').map(x=>x.trim()).filter(Boolean);
  job={id:'exp-'+exp.length,role:parts[0]||'',title:parts[0]||'',company:parts[1]||'',period:parts.slice(2).join(', '),years:parts.slice(2).join(', '),description:''};exp.push(job);}
 d.experience=exp;
 const edu=[];const el=sec.education||[];
 for(let i=0;i<el.length;i++){const l=el[i];const yrs=(l.match(/\d{4}\s*[-–]\s*(\d{4}|היום|נוכחי)/)||[])[0]||'';
  if(inst(l)&&el[i+1]&&deg(el[i+1])){edu.push({id:'edu-'+edu.length,institution:l,degree:el[i+1].replace(/,?\s*\d{4}.*$/,'').trim(),years:(el[i+1].match(/\d{4}.*$/)||[''])[0]});i++;}
  else if(deg(l)&&el[i+1]&&inst(el[i+1])){edu.push({id:'edu-'+edu.length,institution:el[i+1],degree:l.replace(/,?\s*\d{4}.*$/,'').trim(),years:yrs});i++;}
  else{const parts=l.split(',').map(x=>x.trim());const ins=parts.find(inst)||'';const dg=parts.find(deg)||'';
   edu.push({id:'edu-'+edu.length,institution:ins||l,degree:dg,years:yrs});}}
 d.education=normEdu(edu);
 d.skills=(sec.skills||[]).join(',').split(',').map(x=>x.trim()).filter(Boolean);
 d.languages=sec.languages?sec.languages.join(',').split(',').map(x=>x.trim()).filter(Boolean):[];
 d.military=sec.military?sec.military.join(' '):'';d.militaryService=d.military;d.army=d.military;
 if(!sec.languages){d.language='';}
 return d;}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const t=(b.textContent||'').trim();
 const ta=$$('textarea').find(x=>x.value&&x.value.length>30);
 if(ta&&/מלאו מהטקסט|ייבוא|החליפו/.test(t))sessionStorage.setItem('qc_v123_import',ta.value);
 if(/החליפו/.test(t)){const text=sessionStorage.getItem('qc_v123_import')||(ta&&ta.value)||'';
  if(text)setTimeout(()=>{saveData(parseImport(text));sessionStorage.removeItem('qc_v123_import');
   if(!sessionStorage.getItem('qc_v123_reloaded')){sessionStorage.setItem('qc_v123_reloaded','1');location.reload();}},900);}},true);
async function samplePdf(){/* v125: download matches visible watermarked Hebrew sample sheet */ let wrap=null; try{const sheet=document.querySelector('.sample-pdf-sheet'); if(!sheet) throw new Error('sample sheet missing'); if(window.QCLoadVendor) await window.QCLoadVendor(); if(!window.html2canvas||!window.jspdf||!window.jspdf.jsPDF) throw new Error('pdf vendor missing'); const clone=sheet.cloneNode(true); clone.style.transform='none'; clone.style.width='794px'; clone.style.height='1123px'; clone.style.maxWidth='none'; clone.style.margin='0'; clone.style.background='#fff'; clone.style.color='#1e293b'; wrap=document.createElement('div'); wrap.style.cssText='position:fixed;left:-10000px;top:0;width:794px;height:1123px;background:#fff;overflow:hidden;z-index:-1;pointer-events:none'; wrap.appendChild(clone); document.body.appendChild(wrap); await new Promise(function(r){setTimeout(r,120);}); const canvas=await window.html2canvas(clone,{scale:1.6,backgroundColor:'#ffffff',useCORS:true,logging:false,width:794,height:1123,windowWidth:1200}); const img=canvas.toDataURL('image/jpeg',0.92); const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait'}); const ratio=Math.min(210/canvas.width,297/canvas.height); const w=canvas.width*ratio; const h=canvas.height*ratio; pdf.addImage(img,'JPEG',(210-w)/2,(297-h)/2,w,h); pdf.save('quickcv-sample-watermarked.pdf');}catch(e){console.error('sample pdf',e); alert('לא הצלחנו להוריד את הדוגמה. נסו שוב בעוד רגע.');}finally{if(wrap) wrap.remove();}}
function injectSample(){$$('[role=dialog],dialog,.modal').forEach(m=>{if(m.querySelector('.qc-v123-sample'))return;
 if(!/דוגמה|sample/i.test(m.textContent||''))return;const b=document.createElement('button');
 b.className='qc-v123-sample';b.textContent='הורידו דוגמה עם סימן מים';b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:22px;z-index:99999;display:block;margin:0;padding:12px 20px;border-radius:999px;background:#0f766e;color:#fff;font-weight:700';

// v124: swap swapped education inputs in the live form
function swapEduDom(){const ins=$$('input');const insts=ins.filter(i=>/אוניברסיטת/.test(i.placeholder||''));const degs=ins.filter(i=>/תואר|B\.A|BA/.test(i.placeholder||''));insts.forEach((a,idx)=>{const b=degs[idx];if(!b)return;if(deg(a.value)&&inst(b.value)){const t=a.value;const set=(el,v)=>{const s=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value');if(s&&s.set)s.set.call(el,v);else el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};set(a,b.value);set(b,t);}});}
setInterval(swapEduDom,1200);swapEduDom();
 b.onclick=ev=>{ev.preventDefault();ev.stopPropagation();samplePdf();};m.appendChild(b);});}
function orderCode(){$$('*').forEach(el=>{if(el.children.length||!/טוען קוד/.test(el.textContent||''))return;
 if(!el.dataset.qcSince)el.dataset.qcSince=Date.now();
 let code='';try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),v=localStorage.getItem(k)||'';
  if(/order/i.test(k)){const m=v.match(/QC-[A-Z0-9-]{4,}/i)||v.match(/^[A-Z0-9-]{6,}$/);if(m)code=m[0];}}}catch(e){}
 if(code)el.textContent=code;
 else if(Date.now()-Number(el.dataset.qcSince)>8000)el.textContent='הקוד מתעכב — סגרו ופתחו שוב את חלון התשלום';});}
const style=document.createElement('style');style.textContent='@media(max-width:760px){#preview-column.mobile-preview-open{overflow:auto!important}#preview-column.mobile-preview-open .cv-page,#preview-column.mobile-preview-open [class*=cvPage],#preview-column.mobile-preview-open [class*=page]{width:96vw!important;max-width:96vw!important;height:auto!important;min-height:0!important;transform:none!important;zoom:1!important;font-size:15px!important;line-height:1.45!important}}';document.head.appendChild(style);
function tick(){normaliseStored();injectSample();orderCode();}
new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true});
setInterval(tick,1500);tick();

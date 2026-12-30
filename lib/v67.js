/* QuickCV v67: ?lang wins over storage (head poll + draft guarded in
   index.html/lib/draft.js). EN home/studio: no mixed Hebrew UI
   (sample download, clean, choose-field, existing-CV check, FAQ,
   footer, ready sentences). HE: Field -> תחום. UI only — never CV
   preview or user-typed fields. */
(function(){'use strict';
function en(){return window.QCCvLang==='en'||document.documentElement.lang==='en'}
var P=[
['ראו דוגמה חינם','See a free sample'],['הורידו דוגמה','Download a sample'],
['נקי בלי הכיתוב דוגמה על הדף','Clean file ready to send'],['קובץ נקי מוכן לשליחה, בלי הכיתוב דוגמה על הדף, עם Word ומכתב מקדים.','Clean file ready to send, with Word and a cover letter.'],
['בחרו תחום','Choose a field'],['בחרו תחום…','Choose a field…'],
['משפטים מוכנים לפי תחום','Ready-made sentences by field'],
['בחרו תחום ולחצו על משפט כדי להוסיף אותו לניסיון.','Choose a field and tap a sentence to add it to your experience.'],
['משפטים מוכנים','Ready-made sentences'],
['משפטים מוכנים להייטק, למכירות ולעוד תחומים. לוחצים על משפט והוא נכנס לקורות החיים.','Ready-made sentences for tech, sales and more. Tap one and it goes into your resume.'],
['בדיקת קורות חיים קיימים','Existing resume check'],
['מה מקבלים ב-10 ש״ח','What you get for 10 NIS'],['מה כלול','What is included'],
['תצוגה חינם • הורדה נקייה ב-10 ש״ח ל-30 יום • בלי מנוי','Free preview • Clean download 10 NIS for 30 days • No subscription'],
['מתחילים בתצוגה חינם.','Start with a free preview.'],
['התחילו בחינם','Start free'],['בוחרים דוגמה','Pick a sample'],['ממלאים או מייבאים','Fill in or import'],
['מורידים אחרי אישור','Download after approval'],['איך זה עובד','How it works'],
['דוגמאות מוכנות להתחלה','Ready-made examples to start from'],
['בחרו תחום, תראו דוגמה מוכנה, ואז החליפו לפרטים שלכם.','Choose a field, see a ready example, then swap in your details.'],
['בחרו תחום ותבנית, הסתכלו עליה בגדול, ושנו צבע ופונט. הכול מתעדכן מיד.','Choose a field and template, view it large, change color and font. Everything updates instantly.'],
['בחרו תחום ותקבלו דוגמה מוכנה, עם משפטים שאפשר לערוך לפרטים שלכם.','Choose a field and get a ready example, with sentences you can edit to fit you.'],
['דוגמאות למכירות, להייטק ולעוד תחומים','Examples for sales, tech and more'],
['לפי תפקיד','By role'],['כל התחומים','All fields'],['הייטק','Tech'],['מכירות','Sales'],
['סטודנטים','Students'],['ללא ניסיון','No experience'],['בוגר/ת וסטודנט/ית','Graduate / student'],
['ערכו את הדוגמה ←','Edit the example →'],['צרו קו״ח','Create resume'],
['בלי הרשמה. רואים את התוצאה לפני שמשלמים.','No sign-up. See the result before you pay.'],
['לא צריך להירשם, ולא צריך להילחם עם Word. מתחילים מדוגמה מוכנה ורואים את התוצאה לפני שמשלמים.','No sign-up, no fighting with Word. Start from a ready example and see the result before you pay.'],
['מלאו פרטים, או ייבאו קובץ Word ישן. אפשר להוסיף משפטים מוכנים ולבדוק התאמה למודעת הדרושים.','Fill in your details, or import an old Word file. Add ready-made sentences and check fit against a job ad.'],
['משלמים ב-PayBox או Bit, פעם אחת ל-30 יום.','Pay with PayBox or Bit, once for 30 days.'],
['משלמים ב־Bit או PayBox. האישור בדרך כלל תוך דקות בשעות 9:00–21:00. שילמתם מחוץ לשעות? הקובץ נשמר לכם וייפתח בבוקר — לא צריך למלא שוב.','Pay with PayBox or Bit · manual approval usually within minutes, 9:00–21:00'],
['משלמים ב־Bit או PayBox. האישור בדרך כלל תוך דקות בשעות 9:00–21:00. שילמתם מחוץ לשעות? הקובץ נשמר לכם וייפתח בבוקר — לא צריך למלא שוב.','Manual approval usually within minutes, 9:00–21:00 · outside those hours, in the morning.'],
['נשמר לבד','Saved automatically'],
['מה שכתבתם נשמר בדפדפן שלכם, כך שאפשר לסגור ולחזור לערוך אחר כך.','What you type is saved in your browser, so you can close and come back to edit later.'],
['עברית ואנגלית','Hebrew and English'],
['עברית מימין לשמאל, אנגלית משמאל לימין — כמו שצריך','Hebrew right-to-left, English left-to-right — as it should be'],
['מבנה נקי וקריא','Clean, readable structure'],
['מקבלים PDF, Word ו־PNG של קורות החיים, ומכתב מקדים נקי תואם: PDF נקי לשליחה במייל ובוואטסאפ, ו־Word עם טקסט קריא להגשה במערכות סינון (ATS).','Clean, readable structure. For ATS submission, download Word — there the text is machine-readable'],
['PDF מוכן לשלוח','PDF ready to send'],
/* FAQ */
['האם זה מנוי?','Is it a subscription?'],['האם אפשר להשתמש בחינם?','Can I use it free?'],
['אפשר לערוך גם אחרי התשלום?','Can I edit afterwards?'],['מה אם הקובץ לא ירד?','What if the file did not download?'],
['מה קורה אחרי התשלום?','What happens after payment?'],['מתאים ל־ATS?','Is it ATS-friendly?'],
['לא, אין מנוי. משלמים 10 ש״ח פעם אחת, והגישה פתוחה ל-30 יום.','No subscription. Pay 10 NIS once, open for 30 days.'],
['כן. התצוגה חינם. ההורדה הנקייה ב-10 ש״ח ל-30 יום.','Yes. The preview is free. The clean download is 10 NIS for 30 days.'],
['לא. מתחילים מיד, בלי שם משתמש וסיסמה.','No. Start right away, no username or password.'],
['כתבו לנו. נשלח את הקובץ שוב, ואם זה לא מסתדר — תקבלו החזר.','Message us. We will resend the file, and if it cannot be fixed — you get a refund.'],
['אחרי אישור התשלום — בדרך כלל תוך דקות בשעות הפעילות — ההורדה נפתחת כאן. לא נפתח? כתבו לנו בוואטסאפ עם קוד ההזמנה.','After payment approval — usually within minutes during working hours — the download opens here. Did not open? Message us on WhatsApp with your order code.'],
['כן, במשך 30 יום מהתשלום, באותו מכשיר ובאותו דפדפן. החלפתם מכשיר או מחקתם נתוני דפדפן? כתבו לנו בוואטסאפ עם קוד ההזמנה והטלפון, ונשחזר את הגישה.','Yes, for 30 days from payment, on the same device and browser. Switched device or cleared browser data? Message us on WhatsApp with your order code and phone, and we will restore access.'],
['כן — מגישים את קובץ ה־Word, שם הטקסט קריא למחשב. ה־PDF מיועד לשליחה ישירה למגייס. אף אחד לא יכול להבטיח קבלה לעבודה.','Yes — submit the Word file, where the text is machine-readable. The PDF is for sending directly to a recruiter. Nobody can guarantee you will be hired.'],
/* footer */
['כל הזכויות שמורות','All rights reserved'],['מידע','Info'],['פרטיות','Privacy'],
['החזר','Refunds'],['תקנון','Terms'],['צור קשר','Contact'],['תחומים','Fields'],
['קורות חיים בעברית, בלי כאב ראש','Resumes in Hebrew and English, no headache'],
/* studio leftovers */
['בחרו תבנית','Choose a template'],['בחרו קובץ','Choose a file'],['בחרו שפה…','Choose a language…'],
['תחום','Field']
];
var P_EN=P.slice().sort(function(a,b){return b[0].length-a[0].length});
var P_HE=P.slice().sort(function(a,b){return b[1].length-a[1].length});
function fix(s){
 var t=s,list=en()?P_EN:P_HE;
 for(var i=0;i<list.length;i++){
   var from=en()?list[i][0]:list[i][1], to=en()?list[i][1]:list[i][0];
   if(t.indexOf(from)>-1)t=t.split(from).join(to);
 }
 /* partial words only after every full sentence/phrase */
 if(en())t=t.replace(/תחום/g,'Field').replace(/קורות חיים/g,'resume')
            .replace(/חינם/g,'free').replace(/נקי/g,'clean')
            .replace(/נקי\s+clean|clean\s+נקי/gi,'clean');
 else t=t.replace(/\bField\b/g,'תחום').replace(/\b[Rr]esume\b/g,'קורות חיים')
         .replace(/\b[Ff]ree\b/g,'חינם').replace(/\b[Cc]lean\b/g,'נקי');
 return t;
}
function skip(el){
 if(!el||!el.closest)return true;
 return !!el.closest('#cv-preview,.cv-sheet,[id^="out-"],input,textarea,select,[contenteditable="true"],script,style');
}
function sweep(root){
 var w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT);
 var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){
   if(skip(n.parentElement))return;
   var v=fix(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;
 });
 document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function(el){
   if(skip(el)&&el.tagName!=='SELECT')return;
   ['aria-label','title','placeholder'].forEach(function(a){
     var v=el.getAttribute(a);if(!v)return;var f=fix(v);if(f!==v)el.setAttribute(a,f);
   });
 });
 /* phrase-field trigger label/options follow language */
 var lbl=document.getElementById('phrase-field-trigger-label');
 if(lbl&&/בחרו|Choose/.test(lbl.textContent))lbl.textContent=en()?'Choose a field':'בחרו תחום';
}
var queued=false;
function queue(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;sweep();});}
function run(){sweep();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[300,900,2000].forEach(function(d){setTimeout(run,d);});
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['lang','dir']});
document.addEventListener('click',function(e){
 if(e.target&&e.target.closest&&e.target.closest('.lang-chip[data-lang]'))[0,200,600].forEach(function(d){setTimeout(run,d);});
},true);
})();

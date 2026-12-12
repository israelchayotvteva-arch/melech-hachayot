(() => {
'use strict';
const C = window.CONFIG;
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const page = document.body.dataset.page;
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// A wrong setting shows a clear message on the screen instead of quietly using something else.
// A setting that was added later and is missing from an older config.js falls back to this value, so an old file never breaks the site.
const DEFAULTS = {didYouKnow: true, didYouKnowPlace: 'card', didYouKnowEvery: 4, celebrateCorrect: true, celebrateEnd: true, showPendingPictures: false, showPlaceholderPictures: true, lookForPhotos: true, certificatePhoto: true, pictureAnswers: true, aiPictures: true, interludes: true, interludeEvery: 4, certificateImageShare: true, promoFooter: true,
  headline: 'מי מלך החיות במשפחה שלכם?', challengeLink: true, kingQueenChoice: true, endCard: true, localStreak: true, anonymousCounter: false, counterUrl: '', cartoonScenes: false, interludeWhatsappLink: false, lowScoreMax: 12, youtubeUrl: '', registrationEnabled: false, registrationUrl: '', instantDownloadEnabled: true, winterPerGame: 0, snowfall: false, showColoringBooklet: false, coloringBookletFile: 'assets/winter-coloring.pdf'};
if (C) for (const k in DEFAULTS) if (C[k] === undefined) C[k] = DEFAULTS[k];
function configProblem(){
  if (!C) return 'משהו לא נטען. נסו לרענן את הדף.';
  for (const k of ['phone','phoneIntl','siteUrl','title','subtitle','hook','headline'])
    if (typeof C[k] !== 'string' || !C[k].trim()) return 'חסר ערך בהגדרה ' + k;
  if (!/^[0-9]+$/.test(C.phoneIntl)) return 'בהגדרה phoneIntl מותרות ספרות בלבד';
  if (![20, 25, 30].includes(C.questionsPerGame)) return 'בהגדרה questionsPerGame מותר רק 20, 25 או 30';
  if (typeof C.autoNextSeconds !== 'number' || C.autoNextSeconds < 0) return 'בהגדרה autoNextSeconds צריך מספר, 0 או יותר';
  if (C.showAfterAnswer !== 'short' && C.showAfterAnswer !== 'all') return 'בהגדרה showAfterAnswer מותר רק short או all';
  if (C.didYouKnowPlace !== 'card' && C.didYouKnowPlace !== 'off') return 'בהגדרה didYouKnowPlace מותר רק card או off';
  if (!Number.isInteger(C.didYouKnowEvery) || C.didYouKnowEvery < 2 || C.didYouKnowEvery > 20) return 'בהגדרה didYouKnowEvery צריך מספר שלם בין 2 ל-20';
  if (!Number.isInteger(C.interludeEvery) || C.interludeEvery < 3 || C.interludeEvery > 20) return 'בהגדרה interludeEvery צריך מספר שלם בין 3 ל-20';
  for (const k of ['didYouKnow','shuffleAnswers','animations','showPictures','showGates','showPromoCards','showCertificate','showBookletGift',
                   'showLandingShare','showContactButton','shareIncludeSiteLink','askParentsLine','showYoutubeLine','holdBackWhatsappQuiz',
                   'celebrateCorrect','celebrateEnd','showPendingPictures','showPlaceholderPictures','lookForPhotos','certificatePhoto','pictureAnswers','aiPictures','interludes','certificateImageShare','promoFooter','challengeLink','kingQueenChoice','endCard','localStreak','anonymousCounter','cartoonScenes','interludeWhatsappLink','registrationEnabled','instantDownloadEnabled','snowfall','showColoringBooklet'])
    if (typeof C[k] !== 'boolean') return 'בהגדרה ' + k + ' מותר רק true או false';
  if (!Number.isInteger(C.winterPerGame) || C.winterPerGame < 0 || C.winterPerGame > C.questionsPerGame) return 'בהגדרה winterPerGame צריך מספר שלם בין 0 למספר החידות במשחק';
  if (C.showColoringBooklet && !/^assets\/[A-Za-z0-9._-]+\.pdf$/.test(C.coloringBookletFile)) return 'בהגדרה coloringBookletFile צריך קובץ PDF בתיקייה assets';
  if (typeof C.registrationUrl !== 'string') return 'בהגדרה registrationUrl מותר רק טקסט';
  if (C.registrationEnabled && !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(C.registrationUrl)) return 'כדי להפעיל registrationEnabled צריך כתובת של Apps Script בהגדרה registrationUrl';
  if (typeof C.counterUrl !== 'string') return 'בהגדרה counterUrl מותר רק טקסט';
  if (!Number.isInteger(C.lowScoreMax) || C.lowScoreMax < 0 || C.lowScoreMax > 20) return 'בהגדרה lowScoreMax צריך מספר שלם בין 0 ל-20 (0 מכבה)';
  if (typeof C.youtubeUrl !== 'string' || (C.youtubeUrl && !/^https:\/\/[^\s"<>]+$/.test(C.youtubeUrl))) return 'בהגדרה youtubeUrl מותרת רק כתובת https';
  if (C.showYoutubeLine && !C.youtubeUrl) return 'כדי להציג את שורת היוטיוב צריך כתובת בהגדרה youtubeUrl';
  if (C.anonymousCounter && !/^https:\/\/[^\s]+$/.test(C.counterUrl)) return 'כדי להפעיל anonymousCounter צריך כתובת https בהגדרה counterUrl';
  return '';
}
const problem = configProblem();
if (problem) {
  const m = $('main');
  m.innerHTML = '<div class="error" role="alert"><h2>משהו לא עבד</h2><p>' + esc(problem) + '</p><p><a class="plain" href="index.html">לדף הבית</a></p></div>';
  return;
}

const CROWN = 'M2 20 L4 4 L10 11 L15 2 L20 11 L26 4 L28 20 Z';
const phoneHtml = () => `<bdi dir="ltr">${esc(C.phone)}</bdi>`;
const waToUs = text => 'https://wa.me/' + C.phoneIntl + '?text=' + encodeURIComponent(text);
const waShare = text => 'https://wa.me/?text=' + encodeURIComponent(text);
const OUT = 'target="_blank" rel="noopener noreferrer"';

const MSG = {
  business: 'שלום, אשמח לפרטים על חוגים, מופעים והרצאות עם חיות.',
  africa: 'שלום, אשמח לפרטים על הטיולים לאפריקה.',
  clubs: 'שלום, אשמח לפרטים על חוגי חיות.',
  lectures: 'שלום, אשמח לפרטים על הרצאות על בעלי חיים.',
  shows: 'שלום, אשמח לפרטים על הפעלות ומופעים עם חיות.',
  giftPlayed: 'שלום, שיחקתי בחידון ' + C.title + '. אשמח לקבל את חוברת החנוכה במתנה.',
  gift: 'שלום, אשמח לקבל את חוברת החנוכה במתנה.',
  consent: ' אני מבוגר, ואשמח לקבל גם עדכונים.',
  // the three buttons of the end card. Each says the person came from the quiz.
  endClubs: 'שלום ישראל, הגעתי מחידון ' + C.title + ' ואשמח לפרטים על חוג חיות לכיתה או לקבוצה.',
  endShows: 'שלום ישראל, הגעתי מחידון ' + C.title + ' ואשמח לפרטים על הפעלה, הרצאה או יום הולדת עם חיות.',
  endAfrica: 'שלום ישראל, הגעתי מחידון ' + C.title + ' ואשמח לפרטים על הטיולים לאפריקה.'
};

// The lines under every share text. The number sits on its own line so a narrow phone never breaks it.
function shareTail(askParents, link, label){
  const lines = [];
  if (C.shareIncludeSiteLink) lines.push(label || 'לשחק:', link || C.siteUrl);
  // with the play link above, the quiz is already there, so the line offers the booklet (only while the gift is switched on)
  if (C.shareIncludeSiteLink && C.showColoringBooklet) lines.push('יש באתר גם חוברת צביעה לחורף, להורדה בלי הרשמה.', 'ישראל חיות וטבע: ' + C.phone);
  else {
    const offer = C.shareIncludeSiteLink && C.showBookletGift ? 'רוצים גם חוברת חנוכה במתנה?' : 'רוצים את החידון?';
    lines.push(offer + (askParents ? ' בקשו מאבא או אמא לשלוח ״חידון״ אל' : ' שלחו ״חידון״ אל'), C.phone);
  }
  return '\n' + lines.join('\n');
}

// An optional anonymous counter. Off unless anonymousCounter is true and counterUrl is an https address. Only the event name is sent: no score, no name, nothing else.
function ping(ev){
  if (!C.anonymousCounter || !/^https:\/\//.test(C.counterUrl)) return;
  try { new Image().src = C.counterUrl + (C.counterUrl.indexOf('?') < 0 ? '?' : '&') + 'e=' + encodeURIComponent(ev); } catch (e) {}
}
async function copyString(text){
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {}
    t.remove(); return ok;
  }
}
async function copyText(box){
  try { await navigator.clipboard.writeText(box.value); return true; }
  catch (e) {
    box.focus(); box.select(); box.setSelectionRange(0, box.value.length);
    try { return document.execCommand('copy'); } catch (e2) { return false; }
  }
}
// the share box grows with its text, so no line is hidden
function fitShare(){
  const b = $('#share');
  if (!b) return;
  b.style.height = 'auto';
  b.style.height = (b.scrollHeight + 2) + 'px';
}
addEventListener('resize', fitShare);
if (document.fonts) document.fonts.ready.then(fitShare);

const shareHtml = () => `<textarea class="share" id="share" rows="5" readonly aria-label="ההודעה לשיתוף"></textarea>
  <a class="go" id="sendwa" ${OUT}>שליחה בוואטסאפ</a>
  <button type="button" class="plain" id="copy">העתקה</button>`;
function wireShare(textOf){
  const box = $('#share'), copy = $('#copy'), send = $('#sendwa');
  const fill = () => { box.value = textOf(); send.href = waShare(box.value); copy.textContent = 'העתקה'; fitShare(); };
  copy.onclick = async () => { copy.textContent = await copyText(box) ? 'הועתק. עכשיו אפשר להדביק' : 'לא הצלחתי להעתיק. סמנו את ההודעה והעתיקו'; };
  fill();
  return fill;
}

const TICK_TEXT = 'אני מבוגר, ואפשר לשלוח לי גם עדכונים ופרסומות. החוברת נשלחת גם בלי הסימון. להפסקה בכל זמן: קישור הסרה בכל מייל, או ״הסר״.';
const giftHtml = () => C.registrationEnabled
  ? `<h2>הורים, חוברת חנוכה במתנה</h2>
  <p>חוברת להדפסה לימי החנוכה. כתבו לאן לשלוח, והיא מגיעה למייל.</p>
  <form id="regform" novalidate>
    <div class="fld"><label for="regname">שם (לא חובה)</label><input id="regname" maxlength="60" autocomplete="given-name"></div>
    <div class="fld"><label for="regemail">מייל לקבלת החוברת</label><input id="regemail" type="email" inputmode="email" dir="ltr" maxlength="254" autocomplete="email"></div>
    <div class="fld"><label for="regphone">טלפון (לא חובה)</label><input id="regphone" type="tel" inputmode="tel" dir="ltr" maxlength="20" autocomplete="tel"></div>
    <input class="hp" id="regweb" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label class="tick"><input type="checkbox" id="consent" autocomplete="off"><span>${TICK_TEXT}</span></label>
    <button class="go" type="submit" id="regsend">לשלוח לי את החוברת</button>
    <p class="regmsg" id="regmsg" role="status" aria-live="polite"></p>
    <div id="dlbox" hidden></div>
  </form>
  <p class="small">עדיף וואטסאפ? גם זה אפשרי:</p>
  <a class="plain" id="giftlink" ${OUT}>לקבלת החוברת בוואטסאפ</a>
  <p class="small">פרטי ההרשמה נשמרים רק כדי לשלוח את החוברת, ורק אצל ישראל חיות וטבע. <a href="privacy.html">פרטיות</a></p>`
  : `<h2>הורים, חוברת חנוכה במתנה</h2>
  <p>חוברת להדפסה לימי החנוכה. שלחו לי הודעה בוואטסאפ, ואשלח לכם אותה.</p>
  <label class="tick"><input type="checkbox" id="consent" autocomplete="off"><span>אני מבוגר, ואשמח לקבל גם עדכונים. להפסקה בכל זמן: ״הסר״.</span></label>
  <a class="go" id="giftlink" ${OUT}>לקבלת החוברת בוואטסאפ</a>
  <p class="small">ההודעה נפתחת אצלכם, ואתם שולחים אותה בעצמכם.</p>
  <p class="small">המספר: ${phoneHtml()}</p>`;
// The winter coloring booklet: a plain file link, no form and no registration.
const coloringHtml = () => `<h2>חוברת צביעה לחורף</h2>
  <p>ציורים של חיות בחורף ומושגים על החורף, עם הסבר קצר ליד כל ציור. להדפסה בבית.</p>
  <a class="go" href="${esc(C.coloringBookletFile)}" download="winter-coloring.pdf">להורדת חוברת הצביעה</a>
  <p class="small">חינם, בלי הרשמה. קובץ PDF להדפסה בדף A4.</p>`;
// Gentle snow behind everything. Never blocks a touch.
function snow(){
  if (!C.snowfall || !C.animations) return;
  const layer = document.createElement('div');
  layer.className = 'snow'; layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 28; i++) {
    const f = document.createElement('i'), size = 3 + Math.random() * 5, time = 9 + Math.random() * 10;
    f.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;opacity:${(.25 + Math.random() * .5).toFixed(2)};animation-duration:${time.toFixed(1)}s;animation-delay:-${(Math.random() * time).toFixed(1)}s`;
    layer.appendChild(f);
  }
  document.body.appendChild(layer);
}
function wireGift(base){
  const tick = $('#consent'), link = $('#giftlink');
  tick.checked = false;
  const fill = () => { link.href = waToUs(base + (tick.checked ? MSG.consent : '')); };
  tick.onchange = fill; fill();
  if (C.registrationEnabled) wireRegistration();
}

// Booklet registration: one POST (text/plain, so no CORS preflight) to the Apps Script web app. Every answer is shown in words, nothing fails silently.
const REG_ERR = {
  bad_email: 'כתובת המייל לא נראית תקינה. אפשר לבדוק שוב?',
  bad_phone: 'מספר הטלפון לא נראה תקין. אפשר להשאיר אותו ריק.',
  need_contact: 'צריך לכתוב מייל (או לפחות טלפון), כדי שנדע לאן לשלוח.'
};
const REG_FAIL = 'משהו השתבש וההרשמה לא נקלטה. נסו שוב בעוד רגע, או בקשו את החוברת בוואטסאפ (הכפתור שלמטה).';
// id: the sign-up id from the server (needed for the instant download). mailed: true only when the mail is confirmed sent (or was sent earlier).
function regReply(r, email){
  const id = typeof r.id === 'string' ? r.id : '';
  if (r.ok === false) {
    if (r.error === 'send_failed') return {ok: true, id, mailed: false, text: 'הבקשה נקלטה, אבל המייל לא יצא עכשיו. נשלח אותו שוב אוטומטית בקרוב. אם לא הגיע תוך שעה, בקשו בוואטסאפ (הכפתור שלמטה).'};
    return {ok: false, text: REG_ERR[r.error] || REG_FAIL, field: r.error};
  }
  const spam = ' אם המייל לא מופיע, כדאי להסתכל בספאם או בקידומי מכירות.';
  if (r.status === 'sent') return {ok: true, id, mailed: true, text: 'החוברת נשלחה אל ' + email + '.' + spam};
  if (r.status === 'phone_only') return {ok: true, id, mailed: false, text: 'קיבלנו את המספר. בלי מייל אי אפשר לשלוח אוטומטית, אז נשלח לכם את החוברת בוואטסאפ בהקדם. אפשר גם ללחוץ על כפתור הוואטסאפ שלמטה.'};
  if (r.status === 'queued') {
    const when = r.reason === 'quiet' ? (r.sendAfterText ? 'בגלל השבת או החג נשלח את החוברת ' + r.sendAfterText + '.' : 'בגלל השבת או החג נשלח את החוברת מיד כשיוצאים.') : 'נשלח את החוברת מחר.';
    return {ok: true, id, mailed: false, text: 'קיבלנו. ' + when};
  }
  if (r.status === 'duplicate') return {ok: true, id, mailed: r.detail !== 'queued', text: r.detail === 'queued' ? 'הבקשה כבר אצלנו. ' + (r.sendAfterText ? 'החוברת תישלח ' + r.sendAfterText + '.' : 'החוברת תישלח בקרוב.') : 'כבר שלחנו חוברת לכתובת הזו.' + spam};
  return {ok: false, text: REG_FAIL};
}
// Instant download: GET to the same Apps Script. The booklet comes back as base64 inside JSON (the Drive file stays private), is turned into a file here and saved.
// Never sends anything. A visitor presses it on their own screen.
const DL = {
  button: 'הורדת החוברת עכשיו',
  small: 'לא הגיע מייל? אפשר להוריד את החוברת כאן',
  busy: 'מכינים את החוברת. זה לוקח כמה שניות…',
  done: 'החוברת ירדה למכשיר. אם לא רואים אותה, כדאי לבדוק בתיקיית ההורדות.',
  open: 'ההורדה לא התחילה? לחצו כאן לפתיחת החוברת',
  fail: 'ההורדה לא הצליחה. נסו שוב בעוד רגע, או בקשו את החוברת בוואטסאפ (הכפתור שלמטה).'
};
function b64ToBlob(b64, mime){
  const bin = atob(b64), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], {type: mime || 'application/pdf'});
}
async function fetchBooklet(id){
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 90000);
  try {
    const res = await fetch(C.registrationUrl + '?action=booklet&id=' + encodeURIComponent(id), {signal: ctl.signal, credentials: 'omit', referrerPolicy: 'no-referrer'});
    const j = await res.json();
    if (!j || j.ok !== true || typeof j.data !== 'string' || !j.data) throw new Error((j && j.error) || 'bad_answer');
    return {blob: b64ToBlob(j.data, j.mime), name: typeof j.name === 'string' && j.name ? j.name : 'choveret-chanuka.pdf'};
  } finally { clearTimeout(timer); }
}
function showDownload(box, id, mailed){
  if (!C.instantDownloadEnabled || !id) return;
  box.hidden = false;
  box.innerHTML = mailed
    ? `<button type="button" class="plain dlsmall" id="dlbtn">${DL.small}</button><p class="regmsg" id="dlmsg" role="status" aria-live="polite"></p>`
    : `<button type="button" class="go dlbig" id="dlbtn">${DL.button}</button><p class="regmsg" id="dlmsg" role="status" aria-live="polite"></p>`;
  const b = $('#dlbtn'), m = $('#dlmsg');
  let url = '';
  b.onclick = async () => {
    if (b.disabled) return;
    b.disabled = true; m.className = 'regmsg ok'; m.textContent = DL.busy;
    try {
      const f = await fetchBooklet(id);
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(f.blob);
      const a = document.createElement('a');
      a.href = url; a.download = f.name; a.rel = 'noopener'; a.style.display = 'none';
      document.body.appendChild(a); a.click(); a.remove();
      m.className = 'regmsg ok'; m.textContent = DL.done;
      const link = document.createElement('a');
      link.href = url; link.target = '_blank'; link.rel = 'noopener'; link.className = 'dlopen'; link.textContent = DL.open;
      m.appendChild(document.createElement('br')); m.appendChild(link);
    } catch (e) {
      m.className = 'regmsg err'; m.textContent = DL.fail;
    } finally { b.disabled = false; }
  };
}
function wireRegistration(){
  const form = $('#regform'), msg = $('#regmsg'), btn = $('#regsend');
  const show = (text, ok) => { msg.textContent = text; msg.className = 'regmsg ' + (ok ? 'ok' : 'err'); };
  form.onsubmit = async ev => {
    ev.preventDefault();
    if (btn.disabled) return;
    const email = $('#regemail').value.trim(), phone = $('#regphone').value.trim(), name = $('#regname').value.trim();
    if ($('#regweb').value) return;
    if (!email && !phone) { show(REG_ERR.need_contact, false); $('#regemail').focus(); return; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { show(REG_ERR.bad_email, false); $('#regemail').focus(); return; }
    btn.disabled = true; show('שולחים…', true);
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 60000);
    try {
      const res = await fetch(C.registrationUrl, {method: 'POST', body: JSON.stringify({name, email, phone, consent: $('#consent').checked}), signal: ctl.signal, credentials: 'omit', referrerPolicy: 'no-referrer'});
      const r = regReply(await res.json(), email);
      show(r.text, r.ok);
      if (r.ok) { btn.textContent = r.mailed ? 'נשלח' : 'התקבל'; showDownload($('#dlbox'), r.id, r.mailed); return; }
      if (r.field === 'bad_phone') $('#regphone').focus(); else if (r.field) $('#regemail').focus();
    } catch (e) {
      show(REG_FAIL, false);
    } finally { clearTimeout(timer); if (btn.textContent !== 'נשלח' && btn.textContent !== 'התקבל') btn.disabled = false; }
  };
}

function vcardHref(){
  const card = ['BEGIN:VCARD','VERSION:3.0','N:;ישראל חיות וטבע;;;','FN:ישראל חיות וטבע','ORG:ישראל חיות וטבע','TEL;TYPE=CELL:+' + C.phoneIntl,'END:VCARD',''].join('\r\n');
  return 'data:text/vcard;charset=utf-8,' + encodeURIComponent(card);
}
const keepHtml = () => `<p class="keep">שמרו את המספר של ישראל חיות וטבע<span class="tel">${phoneHtml()}</span></p>
  ${C.showContactButton ? `<a class="plain" id="addcontact" download="israel-chayot-vateva.vcf" href="${esc(vcardHref())}">הוספה לאנשי הקשר</a>` : ''}`;

// A light line at the bottom: the four fields and the phone. Never a button, so it is not pushy. promoFooter:false hides it everywhere.
const promoHtml = () => C.promoFooter ? `<p class="promoline">חוגי חיות · הפעלות · הרצאות · טיולים לאפריקה<span class="tel">${phoneHtml()}</span></p>` : '';

function applyTexts(){
  for (const k of ['title','subtitle','hook','headline']) $$(`[data-text="${k}"]`).forEach(el => el.textContent = C[k]);
  $$('[data-phone]').forEach(el => el.textContent = C.phone);
  $$('[data-count]').forEach(el => el.textContent = C.questionsPerGame);
  $$('[data-wa]').forEach(el => el.href = waToUs(MSG[el.dataset.wa]));
  document.body.classList.toggle('still', !C.animations);
}

function landing(){
  const gift = $('#gift'), share = $('#shareblock'), keep = $('#keep');
  if (C.showColoringBooklet) { gift.innerHTML = coloringHtml(); gift.hidden = false; const jump = $('#coloringjump'); if (jump) { jump.href = C.coloringBookletFile; jump.download = 'winter-coloring.pdf'; jump.hidden = false; } }
  else if (C.showBookletGift) { gift.innerHTML = giftHtml(); gift.hidden = false; wireGift(MSG.gift); }
  if (C.showLandingShare) {
    $('#sharebody').innerHTML = shareHtml(); share.hidden = false;
    wireShare(() => C.headline + ' ' + C.questionsPerGame + ' חידות על חיות, עם תמונה והסבר, ובסוף תעודה. בואו לנסות!' + shareTail(C.askParentsLine));
  }
  keep.innerHTML = keepHtml();
  const pl = $('#promoline');
  if (pl) { pl.innerHTML = C.promoFooter ? 'חוגי חיות · הפעלות · הרצאות · טיולים לאפריקה<span class="tel">' + phoneHtml() + '</span>' : ''; pl.hidden = !C.promoFooter; }
}

applyTexts();
if (page !== 'privacy') snow();
if (page === 'landing') { landing(); return; }
if (page !== 'quiz') return;

/* ---------- the game ---------- */
const app = $('#app');
const LETTERS = ['א','ב','ג','ד'];
// ranks: the lowest share of right answers for each rank. With 20 questions this gives 8, 14, 17 and 20 (the same as before).
// v9: five ranks. With 20 riddles: 0-6, 7-11, 12-15, 16-18, 19-20. The second name of each pair is the wording for "אני מלכה".
const RANK_NAMES = ['גור אריות', 'שומר הסוואנה', "נסיך הג'ונגל", 'שר הממלכה', 'מלך החיות'];
const RANK_NAMES_F = ['גורת אריות', 'שומרת הסוואנה', "נסיכת הג'ונגל", 'שרת הממלכה', 'מלכת החיות'];
const RANK_FROM = [0, 7 / 20, 12 / 20, 16 / 20, 19 / 20];
let gender = 'm';   // only the wording of the rank. Kept in memory for this page only, never saved.
// a gate after every 5 questions; the last one is always the crown gate, and the lion gate always comes right before it.
// 20 riddles: cub, tiger, lion, crown. 25: cub, fox, tiger, lion, crown. 30: cub, fox, tiger, lion, eagle, crown.
const GATE_LADDERS = {
  4: ['שער הגור','שער הנמר','שער האריה','שער הכתר'],
  5: ['שער הגור','שער השועל','שער הנמר','שער האריה','שער הכתר'],
  6: ['שער הגור','שער השועל','שער הנמר','שער האריה','שער הנשר','שער הכתר']
};
const gatesFor = total => GATE_LADDERS[total / 5] || GATE_LADDERS[4];
const ADS = ['חוג חיות לכיתה או לקבוצה', 'הפעלה ופינת ליטוף עם חיות אמיתיות', 'הרצאה על בעלי חיים, לילדים ולמבוגרים'];
const QUIZ = window.QUIZ;
const SCENES = window.SCENES || {};
if (!Array.isArray(QUIZ) || QUIZ.length < C.questionsPerGame) {
  app.innerHTML = '<div class="error" role="alert"><h2>החידות לא נטענו</h2><p>נסו לרענן את הדף.</p></div>';
  return;
}
document.body.classList.toggle('short', C.showAfterAnswer === 'short');

const store = {
  get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
// Personal best and days in a row. Saved only in this phone's browser (localStorage), never sent. localStreak:false switches it off and removes it.
const STATS_KEY = 'melech-stats';
if (!C.localStreak) { try { localStorage.removeItem(STATS_KEY); } catch (e) {} }
const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function readStats(){
  if (!C.localStreak) return null;
  const v = store.get(STATS_KEY);
  if (!v || typeof v !== 'object' || v.total !== C.questionsPerGame || !Number.isInteger(v.best) || v.best < 0 || v.best > v.total) return null;
  return v;
}
// records the finished game; returns {prevBest, best, streak}
function recordGame(n, total){
  if (!C.localStreak) return null;
  const old = readStats(), prevBest = old ? old.best : null;
  const now = new Date(), today = dayKey(now), yest = dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
  let streak = old && Number.isInteger(old.streak) ? old.streak : 0;
  if (!old || old.last !== today) streak = old && old.last === yest ? streak + 1 : 1;
  else streak = Math.max(1, streak);
  const st = {total, best: Math.max(n, prevBest === null ? 0 : prevBest), games: (old && Number.isInteger(old.games) ? old.games : 0) + 1, last: today, streak};
  store.set(STATS_KEY, st);
  return {prevBest, best: st.best, streak};
}
let round = null, screen = 'start', timer = null, certName = '', shownAt = 0;
let certPhoto = null;   // the cropped round photo for the certificate. Lives only in memory, never saved or sent.

const still = () => !C.animations || matchMedia('(prefers-reduced-motion: reduce)').matches;
const crownSvg = cls => `<svg viewBox="0 0 30 22" class="${cls}" aria-hidden="true"><path d="${CROWN}"/></svg>`;
const bigCrown = `<svg class="big" viewBox="0 0 30 22" aria-hidden="true"><path d="${CROWN}"/></svg>`;
const logoPlate = '<div class="plate"><img src="assets/logo.png" width="600" height="' + (window.LOGO_HEIGHT || 348) + '" alt="מסביב לעולם עם ישראל חיות וטבע" onerror="this.parentNode.hidden=true"></div>';
const rankIndex = (n, total) => {
  for (let i = RANK_NAMES.length - 1; i >= 0; i--) if (n >= Math.ceil(RANK_FROM[i] * total - 1e-9)) return i;
  return 0;
};
const rankOf = (n, total) => (gender === 'f' && C.kingQueenChoice ? RANK_NAMES_F : RANK_NAMES)[rankIndex(n, total)];
const tooSoon = () => performance.now() - shownAt < 350;

function shuffle(a, r){
  r = r || Math.random;
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// A small seeded random generator (mulberry32). The same seed always gives the same riddles in the same order, which is what the challenge link needs.
function rng(seed){
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const seedId = seed => (seed >>> 0).toString(36);
// The challenge link: ?c=<game id>&s=<friend's score>. Only letters and digits are accepted; the score is numbers only and kept between 0 and the number of riddles.
function parseChallenge(){
  if (!C.challengeLink) return null;
  let q; try { q = new URLSearchParams(location.search); } catch (e) { return null; }
  const id = q.get('c');
  if (!id || !/^[0-9a-z]{1,7}$/.test(id)) return null;
  const seed = parseInt(id, 36);
  if (!(seed >= 0 && seed <= 4294967295)) return null;
  const s = q.get('s');
  const score = s !== null && /^[0-9]{1,3}$/.test(s) ? Math.min(Number(s), C.questionsPerGame) : null;
  return {id, seed, score, used: false};
}
let challenge = parseChallenge();
if (challenge) ping('challenge_open');
function challengeUrl(id, n){
  const base = C.siteUrl.replace(/\/?$/, '/') + 'quiz.html';
  return base + '?c=' + encodeURIComponent(id) + '&s=' + encodeURIComponent(String(n));
}
// How hard each question is: 1 easy, 3 hard, everything else 2. This is the reviewers' opinion (review 6, 6/12), not a measurement.
const EASY = 'q01 q02 q09 q10 q11 q14 q19 q21 q22 n08 n09 n17 n24 n36 n38 n39 n101 n105 n113 n115 n117 n121 w01 w02 w13 w16 w17 w23 w29 w34 w37 w38'.split(' ');
const HARD = 'q05 q23 q25 q28 q31 n06 n16 n19 n29 n33 n34 n37 n42 n103 n108 n109 n112 n116 n123 w03 w07 w08 w15 w19 w25 w28 w30 w35 w36'.split(' ');
const levelOf = q => EASY.includes(q.id) ? 1 : HARD.includes(q.id) ? 3 : 2;
// How many easy, middle and hard questions each gate gets. The first gate is easy, the last one is the hardest.
function levelPlan(g, G){
  const p = G > 1 ? g / (G - 1) : 0;
  const hard = p < .5 ? 0 : p < .9 ? 1 : 3;
  const easy = p < .1 ? 4 : p < .4 ? 3 : p < .7 ? 1 : 0;
  return [easy, 5 - easy - hard, hard];
}
// Draws one game: new questions first, no topic more than a fifth of the game, and the difficulty rises from gate to gate.
function drawSeeded(total, seed){
  const r = rng(seed);
  const pools = {1: [], 2: [], 3: []};
  shuffle(QUIZ.slice(), r).forEach(q => pools[levelOf(q)].push(q));
  const cap = Math.ceil(total / 5), used = {}, G = total / 5, picked = [];
  const near = {1: [1, 2, 3], 2: [2, 1, 3], 3: [3, 2, 1]};
  const want = Math.min(C.winterPerGame, total);   // how many winter riddles this game should have (0 = no preference)
  let taken = 0, winters = 0;
  const count = q => { used[q.cat] = (used[q.cat] || 0) + 1; taken++; if (q.winter) winters++; return q; };
  const take = lv => {
    // spread the winter riddles over the whole game: each pick is winter with the chance that is still needed
    const wantWinter = want > 0 ? r() < (want - winters) / Math.max(1, total - taken) : null;
    const fits = [q => (used[q.cat] || 0) < cap && !!q.winter === wantWinter, q => !!q.winter === wantWinter, q => (used[q.cat] || 0) < cap];
    for (const fit of want > 0 ? fits : fits.slice(2)) for (const L of near[lv]) {
      const i = pools[L].findIndex(fit);
      if (i >= 0) return count(pools[L].splice(i, 1)[0]);
    }
    for (const L of near[lv]) if (pools[L].length) return count(pools[L].shift());   // topic limit relaxed only when nothing else is left
    return null;
  };
  for (let g = 0; g < G; g++) {
    const plan = levelPlan(g, G), gate = [];
    plan.forEach((n, i) => { for (let k = 0; k < n; k++) { const q = take(i + 1); if (q) gate.push(q); } });
    shuffle(gate, r);
    if (g === 0) gate.sort((a, b) => levelOf(a) - levelOf(b));   // the first gate starts with the easiest, never a hard one first
    if (g === G - 1) { const hi = gate.reduce((m, q, i) => levelOf(q) >= levelOf(gate[m]) ? i : m, 0); gate.push(gate.splice(hi, 1)[0]); }
    picked.push(...gate);
  }
  return picked.map(q => ({q, order: C.shuffleAnswers ? shuffle([0,1,2,3], r) : [0,1,2,3]}));
}
// A normal game: several seeds are tried and the one with the fewest riddles from the last game wins, so a new game feels new.
// The result still depends on one seed only, so the challenge link reproduces exactly this game.
function draw(total){
  const last = store.get('melech-last');
  const seen = new Set(Array.isArray(last) ? last : []);   // a broken saved value is ignored
  let best = null;
  for (let i = 0; i < 12; i++) {
    const seed = Math.floor(Math.random() * 4294967296) >>> 0, list = drawSeeded(total, seed);
    const repeats = list.filter(x => seen.has(x.q.id)).length;
    if (!best || repeats < best.repeats) best = {seed, list, repeats};
    if (!repeats) break;
  }
  return best;
}

function stopTimer(){ clearTimeout(timer); timer = null; }
const BASE_TITLE = document.title;
const setTitle = part => { document.title = part ? part + ' | ' + BASE_TITLE : BASE_TITLE; };
function show(name, html){
  stopTimer(); screen = name; shownAt = performance.now();
  $$('.fxlayer').forEach(l => { if (l.parentNode) l.parentNode.removeChild(l); });   // a burst from the last screen never runs over the next one
  setTitle(name === 'gate' ? 'סיום שער' : name === 'end' ? 'התוצאה שלכם' : '');
  app.innerHTML = html;
  window.scrollTo({top:0, behavior:'instant'});
  const h = app.querySelector('h1');
  if (h && name !== 'start') { h.tabIndex = -1; h.focus({preventScroll:true}); }
}

function bannerHtml(){
  if (!challenge || challenge.used) return '';
  return challenge.score === null
    ? '<div class="banner" role="note">חבר שלח לכם אתגר!<small>אותן חידות, באותו סדר. מוכנים?</small></div>'
    : `<div class="banner" role="note"><span style="white-space:nowrap">חבר קיבל ${challenge.score} מתוך ${C.questionsPerGame}.</span> <span style="white-space:nowrap">עוברים אותו?</span><small>אותן חידות, באותו סדר.</small></div>`;
}
function showStart(){
  round = null; certPhoto = null;
  const stats = readStats();
  show('start', `<section class="start">
    ${logoPlate}
    <h1>${esc(C.title)}</h1><h2>${esc(C.subtitle)}</h2>
    ${bannerHtml()}
    <p>${C.questionsPerGame} חידות. תמונה, ארבע תשובות, ועובדה קטנה על החיה.${dykOn() ? ' מדי פעם יש גם ״הידעת?״.' : ''} מוכנים?</p>
    ${C.kingQueenChoice ? `<h3 class="pick-title">מי משחק?</h3>
    <div class="who who2" role="group" aria-label="מי משחק">
      <button type="button" data-g="m" aria-pressed="${gender === 'm'}">אני מלך</button>
      <button type="button" data-g="f" aria-pressed="${gender === 'f'}">אני מלכה</button>
    </div>` : ''}
    ${stats ? `<p class="best">השיא שלכם: ${stats.best} מתוך ${stats.total}</p>` : ''}
    <button type="button" class="go" id="begin" style="margin-top:20px">${challenge && !challenge.used ? 'מתחילים באתגר' : 'מתחילים'}</button>
    <a class="homelink" href="index.html">לדף הבית</a>
    ${promoHtml()}
  </section>`);
  $$('.who2 button').forEach(b => b.onclick = () => {
    gender = b.dataset.g;
    $$('.who2 button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  });
  $('#begin').onclick = begin;
}
// The back button of the phone in the middle of a game asks first, so one wrong touch does not lose the game.
let backGuard = false;
function inGame(){ return !!round && (screen === 'question' || screen === 'gate' || screen === 'interlude' || screen === 'dyk'); }
function armBack(){
  if (backGuard) return;
  backGuard = true;
  try { history.pushState({quiz: 1}, ''); } catch (e) { backGuard = false; return; }
  addEventListener('popstate', () => {
    if (!inGame()) return;
    if (confirm('לצאת מהחידון? ההתקדמות במשחק הזה תאבד.')) { backGuard = false; history.back(); }
    else { try { history.pushState({quiz: 1}, ''); } catch (e) {} }
  });
}
function begin(){
  armBack();
  const total = C.questionsPerGame;
  certPhoto = null;   // a photo for the certificate never survives into the next game
  let game, versus = null;
  if (challenge && !challenge.used) {
    // the friend's game: same seed, so the same riddles in the same order. Used once; "another game" afterwards is a normal game.
    challenge.used = true; versus = challenge.score;
    game = {seed: challenge.seed, list: drawSeeded(total, challenge.seed)};
    store.set('melech-last', game.list.map(x => x.q.id));
  } else {
    game = draw(total);
    store.set('melech-last', game.list.map(x => x.q.id));
  }
  round = {list: game.list, seed: game.seed, id: seedId(game.seed), versus, total, gates: gatesFor(total), at: 0, marks: []};
  ping('start');
  showQuestion();
}
function progress(){
  const from = Math.floor(round.at / 5) * 5;
  return [0,1,2,3,4].map(i => crownSvg(round.marks[from + i] === true ? 'done' : round.marks[from + i] === false ? 'miss' : '')).join('');
}
// The picture shown after the answer. A real photo saved as assets/photos/<id>.jpg is used when it exists;
// otherwise the temporary drawing for that animal (assets/cards). See pictures.js.
const photos = new Map();   // id -> {state:'wait'|'yes'|'no', src, w, h, done: Promise}
function probePhoto(id){
  if (!C.lookForPhotos || photos.has(id)) return photos.get(id);
  // v9: only ids listed in REAL_PHOTOS (pictures.js) are looked up, so no request ends in "not found"
  if (Array.isArray(window.REAL_PHOTOS) && !window.REAL_PHOTOS.includes(id)) { const none = {state: 'no'}; none.done = Promise.resolve(none); photos.set(id, none); return none; }
  const rec = {state: 'wait', src: 'assets/photos/' + id + '.jpg'};
  rec.done = new Promise(res => {
    const im = new Image();
    im.onload = () => { rec.state = 'yes'; rec.w = im.naturalWidth; rec.h = im.naturalHeight; res(rec); };
    im.onerror = () => { rec.state = 'no'; res(rec); };
    im.src = rec.src;
  });
  photos.set(id, rec);
  return rec;
}
function photoBlock(q, rec, fresh){
  const note = (window.PHOTO_NOTES || {})[q.id] || {};
  return `<figure class="pic${fresh ? ' reveal' : ''}" style="--ar:${(rec.w / rec.h).toFixed(4)}">
    <img src="${esc(rec.src)}" width="${rec.w}" height="${rec.h}" alt="${esc(note.alt || (window.CARD_NAME || {})[(window.CARD_OF || {})[q.id]] || '')}">${note.cap ? `<figcaption>${esc(note.cap)}</figcaption>` : ''}</figure>`;
}
// An AI-made photo (assets/ai/<card>.jpg, listed in AI_PICS in pictures.js) is used for an animal when it exists and the
// setting aiPictures is on; otherwise the temporary drawing (assets/cards/<card>.svg).
function aiHas(card){ return !!C.aiPictures && Array.isArray(window.AI_PICS) && window.AI_PICS.includes(card); }
function cardImg(card, alt){
  return aiHas(card)
    ? `<img src="assets/ai/${esc(card)}.jpg" width="640" height="480" alt="${esc(alt)}" draggable="false">`
    : `<img src="assets/cards/${esc(card)}.svg" width="800" height="600" alt="${esc(alt)}" draggable="false">`;
}
function cardBlock(q, fresh){
  const card = (window.CARD_OF || {})[q.id];
  if (!card) return '';
  const name = (window.CARD_NAME || {})[card] || '';
  const label = aiHas(card) ? 'הדמיה' : 'איור';
  return `<figure class="pic card${fresh ? ' reveal' : ''}" style="--ar:1.3333">
    ${cardImg(card, label + ': ' + name).replace(' draggable="false"', '')}<figcaption>${label}: ${esc(name)}</figcaption></figure>`;
}
function pictureBlock(q, fresh){
  if (!C.showPictures) return '';
  const rec = probePhoto(q.id);
  if (rec && rec.state === 'yes') return photoBlock(q, rec, fresh);
  return C.showPlaceholderPictures ? cardBlock(q, fresh) : '';
}
// a real photo that finishes loading late replaces the drawing; a picture that fails to load is taken out of the page
function guardPictures(q){
  $$('.pic img').forEach(img => {
    const drop = () => { const f = img.closest('.pic'); if (f) f.hidden = true; };
    img.addEventListener('error', drop);
    if (img.complete && img.naturalWidth === 0) drop();
  });
  const rec = photos.get(q.id);
  if (rec && rec.state === 'wait') rec.done.then(r => {
    const fig = $('.pic');
    if (r.state === 'yes' && fig && $('.opts.answered') && round.list[round.at].q === q) fig.outerHTML = photoBlock(q, r, false);
  });
}
function factBlock(q, ok){
  const scene = C.cartoonScenes ? SCENES[q.id] : null;
  return `<div class="why"><p class="fact">${esc(q.fact)}</p>
    ${q.extra ? `<p class="more">${esc(q.extra)}</p><p class="source">${esc(q.source)}</p>` : ''}</div>
    ${scene ? `<div class="stage${ok ? '' : ' calm'}">${scene.svg}</div>` : ''}`;   // a wrong answer gets the drawing standing still
}

// Cheer for a right answer, never for a wrong one and with no sound: a ring and a burst of confetti and stars
// from the middle of the verdict, a pop on the verdict, a pop on the right answer and a jump of the crown.
// The burst lives in a fixed layer that ignores touches (pointer-events:none) and clips what flies out, so it
// never blocks the "next" button and never makes the page scroll sideways.
const CHEERS = ['מעולה!', 'יפה מאוד!', 'כל הכבוד!', 'בדיוק!', 'אלופים!', 'וואו, נכון!'];
function cheer(anchor){
  const r = anchor.getBoundingClientRect();
  const dock = $('.dock'), floor = innerHeight - (dock ? dock.offsetHeight : 0) - 40;
  const x = Math.max(40, Math.min(innerWidth - 40, r.left + r.width / 2));
  const y = Math.max(24, Math.min(floor, r.top + r.height / 2));
  const k = Math.min(1, innerWidth / 440);
  const layer = document.createElement('div');
  layer.className = 'fxlayer'; layer.setAttribute('aria-hidden', 'true');
  layer.style.setProperty('--x', x + 'px');
  layer.style.setProperty('--y', y + 'px');
  const ring = document.createElement('i'); ring.className = 'ring'; layer.appendChild(ring);
  const colors = ['#ffd76a', '#fff6e0', '#8fd694', '#ff9f68', '#7fd1ff', '#ffd76a'];
  const N = 26;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + Math.random() * .4, d = (90 + Math.random() * 110) * k;
    const b = document.createElement('b');
    if (i % 3 === 0) b.className = 'star';
    b.style.setProperty('--dx', Math.round(Math.cos(a) * d) + 'px');
    b.style.setProperty('--dy', Math.round(Math.sin(a) * d - 20) + 'px');
    b.style.setProperty('--z', (9 + Math.random() * 10).toFixed(1) + 'px');
    b.style.setProperty('--r', Math.round(Math.random() * 540 - 270) + 'deg');
    b.style.setProperty('--c', colors[i % colors.length]);
    b.style.setProperty('--t', (Math.random() * 120).toFixed(0) + 'ms');
    layer.appendChild(b);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.parentNode && layer.parentNode.removeChild(layer), 1700);
}
// End-of-game celebration (setting celebrateEnd): fireworks and falling confetti over the end screen, no sound.
// The colours change from wave to wave (warm, cool, pink and lime, rainbow). Everything lives in fixed layers that ignore
// touches and are removed by themselves, so no button is ever blocked. Off for reduced motion and when animations are off.
const PARTY_PALETTES = [
  ['#ffd76a', '#ff9f68', '#ff5e5e', '#fff6e0'],
  ['#7fd1ff', '#5b8cff', '#b48cff', '#e8f6ff'],
  ['#ff7eb6', '#8fe388', '#ffe14d', '#ffffff'],
  ['#ff5e5e', '#ffd76a', '#8fe388', '#7fd1ff', '#b48cff', '#ff7eb6']
];
function celebrateEnd(){
  if (!C.celebrateEnd || still()) return;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const kill = (el, ms) => setTimeout(() => el.parentNode && el.parentNode.removeChild(el), ms);
  const k = Math.min(1, innerWidth / 440);
  PARTY_PALETTES.forEach((pal, wave) => {
    // confetti: one layer per wave, falling from the top
    setTimeout(() => {
      const layer = document.createElement('div');
      layer.className = 'fxlayer party'; layer.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 38; i++) {
        const u = document.createElement('u');
        u.style.left = rnd(0, 100).toFixed(1) + '%';
        u.style.setProperty('--c', pal[i % pal.length]);
        u.style.setProperty('--sw', Math.round(rnd(-70, 70)) + 'px');
        u.style.setProperty('--r2', Math.round(rnd(-720, 720)) + 'deg');
        u.style.setProperty('--w', Math.round(rnd(7, 12)) + 'px');
        u.style.animationDuration = rnd(2.6, 4.4).toFixed(2) + 's';
        u.style.animationDelay = rnd(0, 1.2).toFixed(2) + 's';
        layer.appendChild(u);
      }
      document.body.appendChild(layer); kill(layer, 6200);
    }, wave * 1700);
    // fireworks: two bursts per wave in the upper part of the screen, each in the wave's colours
    [0, 1].forEach(j => setTimeout(() => {
      const layer = document.createElement('div');
      layer.className = 'fxlayer party'; layer.setAttribute('aria-hidden', 'true');
      layer.style.setProperty('--x', Math.round(rnd(.18, .82) * innerWidth) + 'px');
      layer.style.setProperty('--y', Math.round(rnd(.14, .42) * innerHeight) + 'px');
      const ring = document.createElement('i'); ring.className = 'ring'; ring.style.borderColor = pal[0]; layer.appendChild(ring);
      const N = 34;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2 + rnd(0, .3), d = rnd(70, 150) * k;
        const b = document.createElement('b');
        if (i % 3 === 0) b.className = 'star';
        b.style.setProperty('--dx', Math.round(Math.cos(a) * d) + 'px');
        b.style.setProperty('--dy', Math.round(Math.sin(a) * d) + 'px');
        b.style.setProperty('--z', rnd(8, 15).toFixed(1) + 'px');
        b.style.setProperty('--r', Math.round(rnd(-270, 270)) + 'deg');
        b.style.setProperty('--c', pal[i % pal.length]);
        b.style.setProperty('--t', Math.round(rnd(0, 90)) + 'ms');
        layer.appendChild(b);
      }
      document.body.appendChild(layer); kill(layer, 1800);
    }, wave * 1700 + j * 650));
  });
}
// Picture answers: in a riddle whose four options are four different animals, each option is a picture button
// (assets/ai/<card>.jpg when aiPictures is on, else assets/cards/<card>.svg; the list PICTURE_OPTIONS in pictures.js) instead of a written name.
// The name stays as the button's accessible name and appears under the picture once the riddle is answered.
// If the list is missing, wrong, or a drawing has no name, the riddle stays written. Switch: pictureAnswers in config.js.
function pictureCards(q){
  if (!C.pictureAnswers) return null;
  const map = (window.PICTURE_OPTIONS || {})[q.id], names = window.CARD_NAME || {};
  if (!Array.isArray(map) || map.length !== q.options.length || new Set(map).size !== map.length) return null;
  return map.every(c => typeof c === 'string' && names[c]) ? map : null;
}
function optionHtml(q, o, i, cards){
  if (!cards) return `<button type="button" class="opt" data-o="${o}"><i>${LETTERS[i]}</i><span>${esc(q.options[o])}</span><em></em></button>`;
  return `<button type="button" class="opt pic-opt" data-o="${o}" aria-label="${esc(q.options[o])}"><i aria-hidden="true">${LETTERS[i]}</i>` +
    `${cardImg(cards[o], '')}<span class="nm" aria-hidden="true">${esc(q.options[o])}</span><em aria-hidden="true"></em></button>`;
}
function showQuestion(){
  const {q, order} = round.list[round.at];
  const cards = pictureCards(q);
  show('question', `<section>
    <p class="count"><span>חידה ${round.at + 1} מתוך ${round.total}</span><span class="crowns">${progress()}</span></p>
    <p class="gatename">${round.gates[Math.floor(round.at / 5)]}</p>
    <h1 class="q">${esc(q.q)}</h1>
    <div class="opts${cards ? ' pics' : ''}">${order.map((o, i) => optionHtml(q, o, i, cards)).join('')}</div>
    ${cards && cards.some(aiHas) ? '<p class="simnote">התמונות הן הדמיה שנוצרה במחשב</p>' : ''}
    <div id="after"></div>
  </section>`);
  setTitle('חידה ' + (round.at + 1) + ' מתוך ' + round.total);
  // a drawing that does not load must never leave a button empty: its written name is shown instead
  $$('.pic-opt img').forEach(im => {
    const lost = () => im.closest('.pic-opt').classList.add('noimg');
    im.addEventListener('error', lost);
    if (im.complete && im.naturalWidth === 0) lost();
  });
  $$('.opt').forEach(b => b.onclick = () => { if (!tooSoon()) answer(Number(b.dataset.o)); });
  // the picture of the next two riddles is looked up in advance, so a real photo is ready when it is needed
  for (let k = 0; k < 3; k++) { const nx = round.list[round.at + k]; if (nx) probePhoto(nx.q.id); }
}
function mark(b, isRight, isPick){
  b.disabled = true;
  const em = b.querySelector('em');
  if (isRight) { b.classList.add('is-right'); em.textContent = '✓'; }
  else if (isPick) { b.classList.add('is-wrong'); em.textContent = '✗'; }
  else b.classList.add('is-off');
  if (b.classList.contains('pic-opt')) {   // a picture button tells a screen reader what happened to it
    const name = b.getAttribute('aria-label');
    b.setAttribute('aria-label', name + (isRight ? ', התשובה הנכונה' : isPick ? ', הבחירה שלך' : ''));
  }
}
function answer(pick){
  if (round.marks[round.at] !== undefined) return;
  const {q} = round.list[round.at];
  const ok = pick === q.correct;
  round.marks[round.at] = ok;
  $$('.opt').forEach(b => mark(b, Number(b.dataset.o) === q.correct, Number(b.dataset.o) === pick));
  $('.opts').classList.add('answered');
  $('.crowns').innerHTML = progress();
  const done = round.at === round.total - 1;
  const gateEnd = !done && round.at % 5 === 4 && C.showGates;
  const party = ok && C.celebrateCorrect && !still();   // the cheer: right answers only, never on a wrong one
  $('#after').innerHTML = `
    <h2 class="verdict${party ? ' ok' : ''}">${ok ? 'נכון!' : 'לא הפעם. התשובה: ' + esc(q.options[q.correct])}</h2>
    ${ok ? `<p class="cheerline">${CHEERS[Math.floor(Math.random() * CHEERS.length)]}</p>` : ''}
    ${pictureBlock(q, party)}
    ${factBlock(q, ok)}
    <div class="dock"><button type="button" class="go" id="next">${done ? 'לתוצאה שלי' : gateEnd ? 'לסיום השער' : 'לחידה הבאה'}</button><p class="wait"></p></div>`;
  guardPictures(q);
  const verdict = $('.verdict');
  verdict.tabIndex = -1; verdict.focus({preventScroll: true});   // a screen reader reads the verdict once, right after the tap
  if (party) {
    const right = $('.opt.is-right');
    right.classList.add('cheer');
    const crown = $$('.crowns svg')[round.at % 5];
    if (crown) crown.classList.add('fresh');
  }
  const s = C.cartoonScenes ? SCENES[q.id] : null;
  if (s && s.run) s.run(still() || !ok);
  shownAt = performance.now();
  $('#next').onclick = () => { if (!tooSoon()) forward(); };
  if (C.autoNextSeconds) {
    $('.wait').textContent = 'עוברים לבד בעוד ' + (C.autoNextSeconds === 1 ? 'שנייה' : C.autoNextSeconds + ' שניות');
    timer = setTimeout(forward, C.autoNextSeconds * 1000);
  }
  // the verdict must be on screen. The jump is instant, so the burst below starts from where the verdict really is.
  const text = app.querySelector('.source') || $('.fact');
  if (verdict.getBoundingClientRect().top < 0 || text.getBoundingClientRect().bottom > innerHeight - $('.dock').offsetHeight)
    verdict.scrollIntoView({behavior: 'instant', block: 'start'});
  if (party) requestAnimationFrame(() => requestAnimationFrame(() => cheer(verdict)));
}
// A picture card sits after riddles 2, 6, 10, 14 and 18 (every C.interludeEvery).
// After riddle 10 the gate comes first and the card right after it. The five fields come in this order: general, shows, clubs, trips, lectures (see interludes.js).
const IL_FIELDS = ['general', 'shows', 'clubs', 'trips', 'lectures'];
const IL_KEY = 'melech-il-last';
const ilList = () => (Array.isArray(window.INTERLUDES) ? window.INTERLUDES : []).filter(x => x && x.file && x.text);
function interludeDue(){
  if (!C.interludes || !ilList().length) return false;
  const k = round.at + 1;
  return k < round.total && k % C.interludeEvery === 2 % C.interludeEvery;
}
// "הידעת?" (v10): a card on its own screen, never on the answer screen of a riddle (the fact has nothing to do with the riddle just answered).
// With the default 4 it comes after riddles 4, 8, 12 and 16. A spot that is also a gate (after 5, 10, 15) or a picture card (after 2, 6, 10, 14, 18) moves one riddle earlier,
// so a "הידעת?" card never sits right after a gate or a picture card without a riddle between them. Facts live in didyouknow.js.
const dykOn = () => C.didYouKnow && C.didYouKnowPlace === 'card' && Array.isArray(window.DYK) && window.DYK.some(f => f && f.text);
function dykSpots(total){
  const taken = k => (C.showGates && k % 5 === 0) || (C.interludes && k % C.interludeEvery === 2 % C.interludeEvery);
  const spots = [];
  for (let k = C.didYouKnowEvery; k < total; k += C.didYouKnowEvery) {
    let p = k;
    while (p > 1 && taken(p)) p--;
    if (!taken(p) && p < total && !spots.includes(p)) spots.push(p);
  }
  return spots;
}
function dykDue(){
  return dykOn() && dykSpots(round.total).includes(round.at + 1);
}
function forward(){
  if (screen === 'interlude' || screen === 'dyk') { round.at++; return showQuestion(); }
  if (round.at === round.total - 1) return showEnd();
  if (screen === 'question' && round.at % 5 === 4 && C.showGates) return showGate();
  if (interludeDue() && showInterlude()) return;
  if (dykDue() && showDyk()) return;
  round.at++;
  showQuestion();
}
function showInterlude(){
  const all = ilList(), used = round.il || (round.il = []), n = used.length;
  const field = IL_FIELDS[n % IL_FIELDS.length];
  // Never the same photo twice in one game (by file name), and, when there is another choice, not the photos of the previous game on this device (localStorage, never sent).
  if (!n) round.ilPrev = Array.isArray(store.get(IL_KEY)) ? store.get(IL_KEY) : [];
  const seen = x => used.some(u => u.file === x.file), notLast = x => !(round.ilPrev || []).includes(x.file);
  let pool = all.filter(x => x.field === field && !seen(x));
  if (pool.some(notLast)) pool = pool.filter(notLast);
  if (!pool.length) pool = all.filter(x => !seen(x));
  if (!pool.length) return false;
  const it = pool[Math.floor(Math.random() * pool.length)];
  used.push(it);
  store.set(IL_KEY, used.map(x => x.file));
  const f = it.field === 'trips' ? 'africa' : (it.field in MSG ? it.field : 'business');
  const w = it.w || 1000, h = it.h || 750, tall = !!(it.w && it.h && Math.abs(it.w / it.h - 4 / 3) > .05);   // a photo that is not 4:3 is shown whole, never cropped
  show('interlude', `<section class="interlude" aria-label="תמונה ושורה קטנה">
    <figure class="ilpic${tall ? ' tall' : ''}"><img src="assets/interlude/${esc(it.file)}" alt="${esc(it.alt || '')}" width="${w}" height="${h}" onerror="this.parentNode.hidden=true">
      ${it.credit ? `<figcaption class="credit">${esc(it.credit)}</figcaption>` : ''}</figure>
    <p class="illine">${esc(it.text)}</p>
    <div class="ilbtns"><button type="button" class="go" id="next">המשך</button>
      ${C.interludeWhatsappLink ? `<a class="plain ilwa" ${OUT} href="${esc(waToUs(MSG[f]))}">לפרטים בוואטסאפ</a>` : ''}</div>
  </section>`);
  $('#next').onclick = () => { if (!tooSoon()) forward(); };
  return true;
}
function showDyk(){
  const list = (window.DYK || []).filter(f => f && f.text), used = round.dyk || (round.dyk = []);
  let pool = list.filter(f => !used.includes(f));
  if (!pool.length) pool = list;
  if (!pool.length) return false;
  const f = pool[Math.floor(Math.random() * pool.length)];
  used.push(f);
  show('dyk', `<section class="dykcard" aria-label="הידעת">
    <div class="dykbox">
      <h1>הידעת?</h1>
      <p class="dyksub">עובדה קטנה מעולם החיות</p>
      <p class="dyktext">${esc(f.text)}</p>
    </div>
    <div class="ilbtns"><button type="button" class="go" id="next">המשך</button></div>
  </section>`);
  $('#next').onclick = () => { if (!tooSoon()) forward(); };
  return true;
}
function showGate(){
  const g = Math.floor(round.at / 5), names = round.gates;
  const right = round.marks.slice(g * 5, g * 5 + 5).filter(Boolean).length;
  const line = right >= 4 ? 'מצוין!' : right >= 2 ? 'יפה מאוד, ממשיכים!' : 'כל חידה מלמדת משהו חדש. ממשיכים!';
  show('gate', `<section class="gate">
    ${bigCrown}
    <h1>עברתם את ${names[g]}</h1>
    <p class="sum">עניתם נכון על ${right} מתוך 5</p>
    <p class="cheerline">${line}</p>
    <button type="button" class="go" id="next">אל ${names[g + 1]}</button>
    ${C.showPromoCards ? `<aside class="card promo"><img src="assets/logo.png" alt="מסביב לעולם עם ישראל חיות וטבע" onerror="this.hidden=true">
      <h3>${ADS[g % ADS.length]}</h3><p>הורים, להזמנה:</p><p class="tel">${phoneHtml()}</p>
      <a class="go" ${OUT} href="${esc(waToUs(MSG.business))}">לפרטים בוואטסאפ</a></aside>` : ''}
  </section>`);
  $('#next').onclick = () => { if (!tooSoon()) forward(); };
}

// What a friend reads. Warm, an invitation and never a dare. With the challenge link on, the link opens the very same riddles.
// A low score (lowScoreMax in config.js, counted out of 20 and scaled for 25 or 30 riddles) is shared as a friendly challenge instead of the proud "I got the title" text.
const isLowScore = (n, total) => C.lowScoreMax > 0 && n <= Math.round(C.lowScoreMax * total / 20);
const lowText = (n, total) => `קיבלתי ${n} מתוך ${total} בחידון החיות. בוא תנצח אותי!`;
const challengeText = (n, total) => isLowScore(n, total) ? lowText(n, total) : `קיבלתי תעודת ${rankOf(n, total)} בחידון החיות: ${n} מתוך ${total}. מי יעבור אותי?`;
function resultText(who, n, total){
  const base = challengeText(n, total);
  const first = {
    friend: base,
    family: 'משפחה, ' + base,
    parents: isLowScore(n, total) ? `אבא, אמא, קיבלתי ${n} מתוך ${total} בחידון החיות. בואו תנצחו אותי!` : `אבא, אמא, קיבלתי תעודת ${rankOf(n, total)} בחידון החיות: ${n} מתוך ${total}. בואו לנסות לעבור אותי!`
  }[who];
  const link = C.challengeLink && round && round.id ? challengeUrl(round.id, n) : null;
  return first + shareTail(who !== 'parents' && C.askParentsLine, link, link ? 'אותן חידות, אותו סדר:' : '');
}
const RANK_LINES = [
  'התחלה מצוינת! כל חיה חדשה שלמדתם היא צעד לכתר.',
  'יפה מאוד! הסוואנה בידיים טובות.',
  'כל הכבוד! עוד קצת והממלכה כולה שלכם.',
  'מרשים! אתם קרובים מאוד לכתר.',
  'מדהים! הכתר שלכם.'
];
function encourage(n, total){
  const i = rankIndex(n, total), need = Math.ceil(RANK_FROM[4] * total - 1e-9) - n;
  let more = '';
  if (need > 0) more = ' ' + (need === 1 ? 'עוד חידה אחת' : need === 2 ? 'עוד שתי חידות' : 'עוד ' + need + ' חידות') + ' והכתר שלכם. רוצים לנסות שוב, עם חידות חדשות?';
  return RANK_LINES[i] + more;
}
function versusLine(n){
  if (!round || round.versus === null || round.versus === undefined) return '';
  const f = round.versus;
  return n > f ? `עברתם את החבר! ${n} מול ${f}.` : n === f ? `תיקו עם החבר, שניכם ${n}.` : `החבר קיבל ${f}, אתם ${n}. עוד משחק ואתם עוקפים.`;
}
function bestLine(rec){
  if (!rec) return '';
  const bits = [];
  if (rec.prevBest !== null && rec.best > rec.prevBest) bits.push(`שיא חדש: ${rec.best}!`);
  else bits.push(`השיא שלכם: ${rec.best} מתוך ${round.total}.`);
  if (rec.streak >= 2) bits.push(`${rec.streak} ימים ברצף. הכתר מחכה לכם.`);
  return `<p class="best">${bits.join(' ')}</p>`;
}
const certShareText = (n, total) => challengeText(n, total) + (C.shareIncludeSiteLink
  ? '\n' + (C.challengeLink && round && round.id ? challengeUrl(round.id, n) : C.siteUrl) : '');

function showEnd(){
  const n = round.marks.filter(Boolean).length, total = round.total, rank = rankOf(n, total);
  const photoUi = C.showCertificate && C.certificatePhoto;
  const rec = recordGame(n, total);
  ping('finish');
  celebrateEnd();
  const vs = versusLine(n);
  show('end', `<section class="end">
    ${bigCrown}
    <h1>וואו, כל הכבוד! סיימתם בדרגת ${rank}!</h1>
    ${C.showCertificate ? `<p class="endhint">כתבו שם${photoUi ? ', הוסיפו תמונה' : ''} וקבלו תעודה אישית לשיתוף עם החברים.</p>` : ''}
    <p class="score">עניתם נכון על ${n} מתוך ${total}</p>
    <div class="rank">דרגת ${rank}</div>
    ${vs ? `<p class="versus">${esc(vs)}</p>` : ''}
    <p class="cheerline">${encourage(n, total)}</p>
    ${bestLine(rec)}
    <div class="block">
      <button type="button" class="go" id="again">עוד משחק, חידות אחרות</button>
    </div>

    ${C.showCertificate ? `<div class="block certblock">
      <h2>התעודה שלכם</h2>
      <div class="field"><label for="who-name">שם פרטי לתעודה (לא חובה, לא נשמר ולא נשלח)</label><input id="who-name" maxlength="22" autocomplete="off"></div>
      ${photoUi ? `<button type="button" class="plain" id="addphoto" aria-expanded="false" aria-controls="photopanel">הוסף תמונה לתעודה</button>
      <div class="photopanel" id="photopanel" hidden>
        <h3>תמונה לתעודה</h3>
        <p class="notice">התמונה נשארת רק במכשיר שלך ולא נשלחת לשום מקום.</p>
        <input type="file" id="pickfile" accept="image/*" hidden>
        <input type="file" id="snapfile" accept="image/*" capture="user" hidden>
        <div class="row"><button type="button" class="go" id="pick">בחירת תמונה מהמכשיר</button><button type="button" class="go" id="snap">צילום עכשיו</button></div>
        <p class="msg" id="photomsg" role="status"></p>
        <div class="editor" id="editor" hidden>
          <canvas id="cropc" width="300" height="300" tabindex="0" aria-label="חלון לחיתוך התמונה. גוררים את התמונה כדי להזיז אותה. החצים מזיזים, פלוס ומינוס מגדילים ומקטינים."></canvas>
          <label for="zoom">הגדלה</label><input type="range" id="zoom" min="1" max="3" step="0.02" value="1">
          <p class="small">גררו את התמונה עד שהפנים בתוך העיגול.</p>
          <button type="button" class="go" id="usephoto">זה מוכן, להכניס לתעודה</button>
        </div>
        <button type="button" class="plain" id="nophoto">אפשר בלי תמונה</button>
        <p class="small">התעודה יפה גם בלי תמונה.</p>
      </div>` : ''}
      <img class="certimg" id="certimg" alt="תעודה: ${n} מתוך ${total}, דרגת ${rank}">
      <a class="go" id="savecert" download="melech-hachayot.png">שמירת התעודה</a>
      ${C.certificateImageShare ? `<button type="button" class="go sharecert" id="sharecert">שיתוף התעודה לסטטוס</button>` : ''}
      <p class="msg" id="sharecertmsg" role="status"></p>
      <button type="button" class="plain" id="copycert">העתקת ההודעה והקישור</button>
      <button type="button" class="plain" id="printcert">הדפסת התעודה</button>
      <p class="small">אם הכפתור לא שומר: לחיצה ארוכה על התעודה, ושמירה.</p>
    </div>` : ''}

    ${C.challengeLink ? `<div class="challengeblock" id="challengeblock">
      <h2>מאתגרים חבר?</h2>
      <p>החבר מקבל את אותן חידות, באותו סדר. נראה מי יענה נכון על יותר.</p>
      <a class="go" id="chsend" ${OUT}>שולחים אתגר לחבר</a>
      <button type="button" class="plain" id="chcopy">העתקת קישור האתגר</button>
      <p class="msg" id="chmsg" role="status"></p>
    </div>` : ''}

    ${C.endCard ? `<aside class="card endcard" id="endcard" aria-label="הפנייה לעסק">
      <h2>רוצים שישראל יביא את החיות אליכם?</h2>
      <p>ההודעה כבר כתובה. אתם שולחים אותה בעצמכם.</p>
      <a class="go" ${OUT} href="${esc(waToUs(MSG.endClubs))}">חוג חיות לכיתה או לקבוצה</a>
      <a class="go" ${OUT} href="${esc(waToUs(MSG.endShows))}">הפעלה, הרצאה או יום הולדת</a>
      <a class="go" ${OUT} href="${esc(waToUs(MSG.endAfrica))}">טיול כשר לאפריקה</a>
      <button type="button" class="notnow" id="notnow">לא עכשיו</button>
    </aside>` : ''}

    <div class="block">
      <h2>למי שולחים?</h2>
      <div class="who">
        <button type="button" data-who="friend" aria-pressed="true">לחבר</button>
        <button type="button" data-who="family" aria-pressed="false">לקבוצת המשפחה</button>
        <button type="button" data-who="parents" aria-pressed="false">להורים</button>
      </div>
      ${shareHtml()}
    </div>

    ${C.showColoringBooklet ? `<div class="card" id="gift">${coloringHtml()}</div>` : C.showBookletGift ? `<div class="card" id="gift">${giftHtml()}</div>` : ''}

    <div class="block">
      ${keepHtml()}
      ${C.showYoutubeLine && C.youtubeUrl ? `<p class="tube"><a ${OUT} href="${esc(C.youtubeUrl)}">עוד סרטונים על חיות, ביוטיוב של ישראל חיות וטבע</a></p>` : ''}
    </div>

    <div class="block">
      <a class="homelink" href="index.html">לדף הבית</a>
      <p class="small note">אין בחידון הגרלה או פרס. זה בשביל הידע וההנאה.</p>
      ${promoHtml()}
    </div>
    ${logoPlate}
  </section>`);

  let who = 'friend';
  const fill = wireShare(() => resultText(who, n, total));
  $$('.who button').forEach(b => b.onclick = () => {
    who = b.dataset.who;
    $$('.who button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    fill();
  });
  if (!C.showColoringBooklet && C.showBookletGift) wireGift(MSG.giftPlayed);
  $('#again').onclick = () => { if (!tooSoon()) begin(); };
  if (C.challengeLink) {
    const url = challengeUrl(round.id, n), text = challengeText(n, total) + '\nאותן חידות, אותו סדר:\n' + url;
    $('#chsend').href = waShare(text);
    $('#chsend').onclick = () => ping('challenge_sent');
    $('#chcopy').onclick = async () => { $('#chmsg').textContent = await copyString(text) ? 'הועתק. עכשיו אפשר להדביק בוואטסאפ' : 'לא הצלחתי להעתיק. אפשר לשלוח בכפתור למעלה'; };
  }
  if (C.endCard) $('#notnow').onclick = () => { $('#endcard').hidden = true; };

  if (!C.showCertificate) return;
  const input = $('#who-name'); input.value = certName;
  const marks = round.marks.slice();
  const paint = async () => {
    try {
      const url = await certificate(certName.trim(), marks, rank, certPhoto);
      const img = $('#certimg');
      if (!img || screen !== 'end') return;
      img.src = url; $('#savecert').href = url;
    } catch (e) {
      console.error(e);
      const block = $('.certblock');
      if (block) block.innerHTML = '<h2>התעודה שלכם</h2><p>לא הצלחתי להכין את התעודה בדפדפן הזה. אפשר לצלם את המסך.</p>';
    }
  };
  let wait = null;
  input.oninput = () => { certName = input.value; clearTimeout(wait); wait = setTimeout(paint, 250); };
  $('#printcert').onclick = printCertificate;
  if (C.certificateImageShare) $('#sharecert').onclick = () => shareCertificateImage(n, total);
  $('#copycert').onclick = async () => { const m = $('#sharecertmsg'); const ok = await copyString(certShareText(n, total)); if (m) m.textContent = ok ? 'ההודעה והקישור הועתקו. מדביקים בוואטסאפ.' : 'לא הצלחתי להעתיק.'; };
  if (photoUi) wirePhoto(paint);
  paint();
}

// "Share to status": the certificate picture goes to the share sheet of the phone (WhatsApp is one of the choices) as a real file.
// A browser that cannot share files gets the picture as a download instead. The picture is made in this page and goes nowhere by itself.
function dataUrlToBlob(url){
  const m = /^data:([^;,]+)(;base64)?,(.*)$/.exec(url);
  if (!m) throw new Error('bad data url');
  const bin = m[2] ? atob(m[3]) : decodeURIComponent(m[3]), arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], {type: m[1]});
}
async function shareCertificateImage(n, total){
  const msg = $('#sharecertmsg'), src = $('#certimg') && $('#certimg').src;
  const say = t => { if (msg) msg.textContent = t; };
  if (!src || src.indexOf('data:') !== 0) { say('התעודה עוד לא מוכנה. נסו שוב בעוד רגע.'); return; }
  let file;
  try { file = new File([dataUrlToBlob(src)], 'melech-hachayot.png', {type: 'image/png'}); }
  catch (e) { say('לא הצלחתי להכין את הקובץ. אפשר ללחוץ לחיצה ארוכה על התעודה ולשמור.'); return; }
  const text = certShareText(n, total);   // the message with the challenge link; WhatsApp ignores a separate link next to files, so the link is inside the text
  if (navigator.canShare && navigator.share) {
    let can = false;
    try { can = navigator.canShare({files: [file]}); } catch (e) {}
    if (can) {
      try { await navigator.share({files: [file], text}); say('נפתח השיתוף. בוחרים סטטוס בוואטסאפ.'); return; }
      catch (e) { if (e && e.name === 'AbortError') { say(''); return; } }   // closed by the user: not an error; any other failure falls through to the download
    }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = 'melech-hachayot.png';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  // this browser cannot share a file: the picture was saved and the message with the link is copied, so both can be pasted into WhatsApp
  const copied = await copyString(text);
  say(copied ? 'התעודה נשמרה במכשיר וההודעה עם הקישור הועתקה. מוסיפים את התעודה מהגלריה ומדביקים את ההודעה.' : 'התעודה נשמרה במכשיר. אפשר גם ללחוץ על ״העתקת ההודעה והקישור״.');
}

// Printing: only the certificate is printed. The page sets body.printing-cert and the print style hides everything else.
function printCertificate(){
  const src = $('#certimg').src;
  if (!src) return;
  let area = $('#printarea');
  if (!area) { area = document.createElement('div'); area.id = 'printarea'; document.body.appendChild(area); }
  area.innerHTML = ''; const im = new Image(); im.alt = ''; im.src = src; area.appendChild(im);
  document.body.classList.add('printing-cert');
  const clean = () => { document.body.classList.remove('printing-cert'); area.innerHTML = ''; removeEventListener('afterprint', clean); };
  addEventListener('afterprint', clean);
  const go = () => { try { print(); } catch (e) { clean(); } };
  if (im.complete) go(); else { im.onload = go; im.onerror = clean; }
}

/* ---------- optional photo of the solver for the certificate ----------
   Everything happens in this page. The picture is read from the device, cropped on a canvas, and kept in memory in the variable certPhoto.
   It is never uploaded, never saved (no storage, no cookie) and is dropped when a new game starts or the page closes. */
const EDIT = 300, RAD = 140;   // the crop window is 300 px, the round frame has a radius of 140 px
let ed = null;                 // {img, w, h, zoom, cx, cy}: the picture being cropped
const edScale = () => Math.max(2 * RAD / ed.w, 2 * RAD / ed.h) * ed.zoom;
function edClamp(){
  const s = edScale(), hw = ed.w * s / 2, hh = ed.h * s / 2, mid = EDIT / 2;
  ed.cx = Math.min(mid - RAD + hw, Math.max(mid + RAD - hw, ed.cx));
  ed.cy = Math.min(mid - RAD + hh, Math.max(mid + RAD - hh, ed.cy));
}
function edDraw(){
  const cv = $('#cropc'); if (!cv || !ed) return;
  const g = cv.getContext('2d'), s = edScale(), mid = EDIT / 2;
  g.fillStyle = '#0f2a47'; g.fillRect(0, 0, EDIT, EDIT);
  g.drawImage(ed.img, ed.cx - ed.w * s / 2, ed.cy - ed.h * s / 2, ed.w * s, ed.h * s);
  g.fillStyle = 'rgba(6,23,26,.72)'; g.beginPath(); g.rect(0, 0, EDIT, EDIT); g.arc(mid, mid, RAD, 0, Math.PI * 2, true); g.fill();
  g.beginPath(); g.arc(mid, mid, RAD, 0, Math.PI * 2); g.strokeStyle = '#ffd76a'; g.lineWidth = 4; g.stroke();
}
function edExport(){
  const out = document.createElement('canvas'); out.width = out.height = 600;
  const s = edScale(), k = 600 / (2 * RAD), o = EDIT / 2 - RAD;
  out.getContext('2d').drawImage(ed.img, (ed.cx - ed.w * s / 2 - o) * k, (ed.cy - ed.h * s / 2 - o) * k, ed.w * s * k, ed.h * s * k);
  return out;
}
function readPhoto(file){
  return new Promise((res, rej) => {
    if (!file || (file.type && !/^image\//.test(file.type))) return rej(new Error('not an image'));
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      URL.revokeObjectURL(url);
      // a smaller copy is easier on a phone, and the crop only needs 600 px
      const k = Math.min(1, 1400 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      res(c);
    };
    im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('cannot open')); };
    im.src = url;
  });
}
function wirePhoto(repaint){
  const addBtn = $('#addphoto'), panel = $('#photopanel'), msg = $('#photomsg'), editor = $('#editor'), cv = $('#cropc'), zoom = $('#zoom');
  const closeEditor = () => { ed = null; editor.hidden = true; };
  addBtn.onclick = () => {
    panel.hidden = !panel.hidden;
    addBtn.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) msg.textContent = '';
  };
  $('#pick').onclick = () => $('#pickfile').click();
  $('#snap').onclick = () => $('#snapfile').click();
  const take = async input => {
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    msg.textContent = 'פותחים את התמונה…';
    try {
      const img = await readPhoto(file);
      ed = {img, w: img.width, h: img.height, zoom: 1, cx: EDIT / 2, cy: EDIT / 2};
      zoom.value = '1'; edClamp(); edDraw();
      editor.hidden = false; msg.textContent = '';
    } catch (e) {
      closeEditor();
      msg.textContent = 'לא הצלחתי לפתוח את התמונה הזאת. נסו תמונה אחרת.';
    }
  };
  $('#pickfile').onchange = e => take(e.target);
  $('#snapfile').onchange = e => take(e.target);

  let drag = null;
  cv.onpointerdown = e => { if (!ed) return; drag = {x: e.clientX, y: e.clientY, cx: ed.cx, cy: ed.cy}; try { cv.setPointerCapture(e.pointerId); } catch (x) {} };
  cv.onpointermove = e => {
    if (!drag || !ed) return;
    const f = EDIT / cv.getBoundingClientRect().width;
    ed.cx = drag.cx + (e.clientX - drag.x) * f; ed.cy = drag.cy + (e.clientY - drag.y) * f;
    edClamp(); edDraw();
  };
  cv.onpointerup = cv.onpointercancel = () => { drag = null; };
  const setZoom = v => {
    if (!ed) return;
    const old = edScale(); ed.zoom = Math.min(3, Math.max(1, v));
    const r = edScale() / old, mid = EDIT / 2;
    ed.cx = mid + (ed.cx - mid) * r; ed.cy = mid + (ed.cy - mid) * r;
    zoom.value = String(ed.zoom); edClamp(); edDraw();
  };
  zoom.oninput = () => setZoom(Number(zoom.value));
  cv.onkeydown = e => {
    if (!ed) return;
    const step = 12, key = e.key;
    if (key === 'ArrowLeft') ed.cx -= step; else if (key === 'ArrowRight') ed.cx += step;
    else if (key === 'ArrowUp') ed.cy -= step; else if (key === 'ArrowDown') ed.cy += step;
    else if (key === '+' || key === '=') return (setZoom(ed.zoom + .1), e.preventDefault());
    else if (key === '-') return (setZoom(ed.zoom - .1), e.preventDefault());
    else return;
    e.preventDefault(); edClamp(); edDraw();
  };
  $('#usephoto').onclick = () => {
    if (!ed) return;
    certPhoto = edExport(); closeEditor();
    msg.textContent = 'התמונה הוכנסה לתעודה. אפשר לבחור תמונה אחרת.';
    addBtn.textContent = 'החלפת תמונה';
    repaint();
  };
  $('#nophoto').onclick = () => {
    certPhoto = null; closeEditor();
    panel.hidden = true; addBtn.setAttribute('aria-expanded', 'false'); addBtn.textContent = 'הוסף תמונה לתעודה';
    repaint(); addBtn.focus();
  };
}

// The logo for the certificate is loaded only now (logo-data.js), so the game itself starts fast.
// A copy inside a script keeps the canvas clean even when the page is opened from a file; from the site assets/logo.png is the fallback.
let logoImg = null;
function loadLogo(){
  if (logoImg) return Promise.resolve(logoImg);
  const script = new Promise(res => {
    if (window.LOGO_DATA) return res();
    const s = document.createElement('script'); s.src = 'logo-data.js?v=9'; s.onload = s.onerror = () => res(); document.head.appendChild(s);
  });
  return script.then(() => new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => { logoImg = im; res(im); };
    im.onerror = () => rej(new Error('logo'));
    im.src = window.LOGO_DATA || 'assets/logo.png';
  }));
}

// Certificate, 1080x1920. All writing stays above y=1440 so the bottom quarter is free for the status screen.
// With a photo: a round photo with a gold ring in the middle, the crown on top of it and the score as a small medal.
async function certificate(name, marks, rank, photo){
  await Promise.all([document.fonts.load('700 70px FrankRuhl'), document.fonts.load('700 70px Heebo'), document.fonts.load('400 40px Heebo')]).catch(() => {});
  await loadLogo();
  const n = marks.filter(Boolean).length, total = marks.length;
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
  const g = c.getContext('2d');
  const bg = g.createRadialGradient(540, 860, 60, 540, 860, 1200);
  bg.addColorStop(0, '#1e4d7a'); bg.addColorStop(.55, '#0f2a47'); bg.addColorStop(1, '#050f1f');
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = 'rgba(255,215,106,.07)';
  for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; g.beginPath(); g.moveTo(540, 860); g.arc(540, 860, 1500, a, a + .075); g.fill(); }
  g.strokeStyle = '#b9983f'; g.lineWidth = 3; g.strokeRect(36, 36, 1008, 1848);

  const box = (x, y, w, h, r) => {
    g.beginPath(); g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  };
  const lw = 250, lh = Math.round(logoImg.height * lw / logoImg.width);
  g.fillStyle = '#fff6e0'; box(738, 262 - lh / 2 - 12, lw + 24, lh + 24, 26); g.fill();
  g.drawImage(logoImg, 750, 262 - lh / 2, lw, lh);

  const write = (text, x, y, size, color, family = 'Heebo', weight = 400, align = 'center', max) => {
    g.direction = 'rtl'; g.textAlign = align; g.fillStyle = color; g.font = `${weight} ${size}px ${family}`;
    while (max && size > 24 && g.measureText(text).width > max) { size -= 2; g.font = `${weight} ${size}px ${family}`; }
    g.fillText(text, x, y);
  };
  write(C.title, 700, 262, 72, '#ffd76a', 'FrankRuhl', 700, 'right', 470);
  write(C.subtitle, 700, 320, 36, '#fff', 'Heebo', 400, 'right', 470);

  // snowflake
  g.strokeStyle = '#cfe9ff'; g.lineWidth = 5; g.lineCap = 'round';
  for (let k = 0; k < 6; k++) {
    g.save(); g.translate(124, 276); g.rotate(k * Math.PI / 3);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -52);
    g.moveTo(0, -30); g.lineTo(-13, -43); g.moveTo(0, -30); g.lineTo(13, -43);
    g.moveTo(0, -15); g.lineTo(-9, -24); g.moveTo(0, -15); g.lineTo(9, -24);
    g.stroke(); g.restore();
  }

  if (photo) {
    if (name) { write('תעודת ידע בעולם החיות של', 540, 430, 40, '#fff'); write(name, 540, 500, 72, '#fff', 'FrankRuhl', 700, 'center', 900); }
    else write('תעודת ידע בעולם החיות', 540, 478, 56, '#fff', 'FrankRuhl', 700);
  } else if (name) { write('תעודת ידע בעולם החיות של', 540, 440, 44, '#fff'); write(name, 540, 524, 80, '#fff', 'FrankRuhl', 700, 'center', 900); }
  else write('תעודת ידע בעולם החיות', 540, 484, 60, '#fff', 'FrankRuhl', 700);

  // crown: full size without a photo, small and sitting on the photo frame with one
  const crown = (top, scale) => {
    g.save(); g.translate(540, top); g.scale(scale, scale); g.translate(-540, -533);
    const gold = g.createLinearGradient(0, 530, 0, 660); gold.addColorStop(0, '#ffeaa6'); gold.addColorStop(.6, '#eab548'); gold.addColorStop(1, '#a8761c');
    g.fillStyle = gold; g.beginPath();
    [[458,640],[447,563],[495,600],[540,536],[585,600],[633,563],[622,640]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
    g.closePath(); g.fill(); g.fillRect(456, 636, 168, 26);
    for (const [x, y, r] of [[447,560,8],[540,533,10],[633,560,8]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.fillStyle = '#a3213f'; g.beginPath(); g.arc(540, 612, 12, 0, 7); g.fill();
    g.restore();
  };
  // the score badge: radius 190 at scale 1
  const badge = (cx, cy, scale) => {
    g.save(); g.translate(cx, cy); g.scale(scale, scale);
    g.beginPath(); g.arc(0, 0, 206, 0, 7); g.strokeStyle = 'rgba(240,193,75,.28)'; g.lineWidth = 20; g.stroke();
    g.beginPath(); g.arc(0, 0, 190, 0, 7); g.fillStyle = '#13324f'; g.fill(); g.strokeStyle = '#f0c14b'; g.lineWidth = 10; g.stroke();
    g.direction = 'ltr'; g.textAlign = 'left';
    g.font = '700 170px Heebo'; const a = g.measureText(String(n)).width;
    g.font = '700 70px Heebo'; const b = g.measureText('/' + total).width;
    g.fillStyle = '#fff'; g.font = '700 170px Heebo'; g.fillText(String(n), -(a + b) / 2, 60);
    g.fillStyle = '#ffd76a'; g.font = '700 70px Heebo'; g.fillText('/' + total, -(a + b) / 2 + a, 60);
    g.restore();
  };
  if (photo) {
    const cy = 800, r = 200;
    g.beginPath(); g.arc(540, cy, r + 22, 0, 7); g.strokeStyle = 'rgba(240,193,75,.28)'; g.lineWidth = 20; g.stroke();
    g.save(); g.beginPath(); g.arc(540, cy, r, 0, 7); g.clip(); g.drawImage(photo, 540 - r, cy - r, 2 * r, 2 * r); g.restore();
    g.beginPath(); g.arc(540, cy, r, 0, 7); g.strokeStyle = '#f0c14b'; g.lineWidth = 12; g.stroke();
    crown(528, .5);
    badge(726, 960, .5);
  } else {
    crown(551, 1);
    badge(540, 884, 1);
  }

  write(rank, 540, 1160, 92, '#ffd76a', 'FrankRuhl', 700, 'center', 940);

  const step = Math.min(48, 960 / total);
  marks.forEach((ok, i) => {
    const x = 540 + (total - 1) * step / 2 - i * step, y = 1214, s = step / 48;
    g.save(); g.translate(x, y); g.scale(s, s);
    g.beginPath(); g.ellipse(0, 8, 13, 11, 0, 0, 7);
    for (const [dx, dy] of [[-15,-3],[-6,-13],[6,-13],[15,-3]]) { g.moveTo(dx + 5, dy); g.ellipse(dx, dy, 5, 7, 0, 0, 7); }
    if (ok) { g.fillStyle = '#ffd76a'; g.fill(); } else { g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2; g.stroke(); }
    g.restore();
  });

  const link = C.certificateImageShare ? C.siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
  const top = link ? 1246 : 1262, ph = link ? 104 : 118;   // with the link line the call-to-action block is a little smaller, still above y=1440
  const pill = g.createLinearGradient(0, top, 0, top + ph); pill.addColorStop(0, '#ffe08a'); pill.addColorStop(1, '#e9ad2f');
  g.fillStyle = pill; box(280, top, 520, ph, ph / 2); g.fill();
  write('בואו לשחק גם!', 540, top + (link ? 38 : 42), link ? 36 : 40, '#1b1206');
  g.direction = 'ltr'; g.textAlign = 'center'; g.fillStyle = '#1b1206'; g.font = (link ? '700 52px' : '700 58px') + ' Heebo'; g.fillText(C.phone, 540, top + (link ? 90 : 102));
  if (link) {
    let size = 40; g.direction = 'ltr'; g.textAlign = 'center'; g.fillStyle = '#ffd76a';
    g.font = `700 ${size}px Heebo`;
    while (size > 22 && g.measureText(link).width > 940) { size -= 2; g.font = `700 ${size}px Heebo`; }
    g.fillText(link, 540, 1398);
  }
  return c.toDataURL('image/png');
}

showStart();
})();

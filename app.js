(() => {
'use strict';
const C = window.CONFIG;
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const page = document.body.dataset.page;
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// A wrong setting shows a clear message on the screen instead of quietly using something else.
function configProblem(){
  if (!C) return 'הקובץ config.js לא נטען. כנראה חסרים בו מירכאות או פסיק.';
  for (const k of ['phone','phoneIntl','siteUrl','title','subtitle','hook'])
    if (typeof C[k] !== 'string' || !C[k].trim()) return 'חסר ערך בהגדרה ' + k;
  if (!/^[0-9]+$/.test(C.phoneIntl)) return 'בהגדרה phoneIntl מותרות ספרות בלבד';
  if (C.questionsPerGame !== 15 && C.questionsPerGame !== 20) return 'בהגדרה questionsPerGame מותר רק 15 או 20';
  if (typeof C.autoNextSeconds !== 'number' || C.autoNextSeconds < 0) return 'בהגדרה autoNextSeconds צריך מספר, 0 או יותר';
  if (C.showAfterAnswer !== 'short' && C.showAfterAnswer !== 'all') return 'בהגדרה showAfterAnswer מותר רק short או all';
  for (const k of ['shuffleAnswers','animations','showPictures','showGates','showPromoCards','showCertificate','showBookletGift',
                   'showLandingShare','showContactButton','shareIncludeSiteLink','askParentsLine','showYoutubeLine','holdBackWhatsappQuiz'])
    if (typeof C[k] !== 'boolean') return 'בהגדרה ' + k + ' מותר רק true או false';
  return '';
}
const problem = configProblem();
if (problem) {
  const m = $('main');
  m.innerHTML = '<div class="error" role="alert"><h2>יש תקלה בהגדרות האתר</h2><p>' + esc(problem) + '</p></div>';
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
  giftPlayed: 'שלום, שיחקתי בחידון ' + C.title + '. אשמח לקבל את חוברת החנוכה במתנה.',
  gift: 'שלום, אשמח לקבל את חוברת החנוכה במתנה.',
  consent: ' אני מבוגר, ואשמח לקבל גם עדכונים.'
};

// The lines under every share text. The number sits on its own line so a narrow phone never breaks it.
function shareTail(askParents){
  const lines = [];
  if (C.shareIncludeSiteLink) lines.push('לשחק:', C.siteUrl);
  // with the play link above, the quiz is already there, so the line offers the booklet (only while the gift is switched on)
  const offer = C.shareIncludeSiteLink && C.showBookletGift ? 'רוצים גם חוברת חנוכה במתנה?' : 'רוצים את החידון?';
  lines.push(offer + (askParents ? ' בקשו מאבא או אמא לשלוח ״חידון״ אל' : ' שלחו ״חידון״ אל'), C.phone);
  return '\n' + lines.join('\n');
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

const giftHtml = () => `<h2>הורים, מתנה לחנוכה</h2>
  <p>חוברת חנוכה להדפסה. שלחו לי הודעה בוואטסאפ ואשלח לכם.</p>
  <label class="tick"><input type="checkbox" id="consent" autocomplete="off"><span>אני מבוגר, ואשמח לקבל גם עדכונים. להפסקה בכל זמן: ״הסר״.</span></label>
  <a class="go" id="giftlink" ${OUT}>לקבלת החוברת בוואטסאפ</a>
  <p class="small">ההודעה נפתחת אצלכם, ואתם שולחים אותה בעצמכם.</p>
  <p class="small">המספר: ${phoneHtml()}</p>`;
function wireGift(base){
  const tick = $('#consent'), link = $('#giftlink');
  tick.checked = false;
  const fill = () => { link.href = waToUs(base + (tick.checked ? MSG.consent : '')); };
  tick.onchange = fill; fill();
}

function vcardHref(){
  const card = ['BEGIN:VCARD','VERSION:3.0','N:;ישראל חיות וטבע;;;','FN:ישראל חיות וטבע','ORG:ישראל חיות וטבע','TEL;TYPE=CELL:+' + C.phoneIntl,'END:VCARD',''].join('\r\n');
  return 'data:text/vcard;charset=utf-8,' + encodeURIComponent(card);
}
const keepHtml = () => `<p class="keep">שמרו את המספר: ישראל חיות וטבע<span class="tel">${phoneHtml()}</span></p>
  ${C.showContactButton ? `<a class="plain" id="addcontact" download="israel-chayot-vateva.vcf" href="${esc(vcardHref())}">הוספה לאנשי הקשר</a>` : ''}`;

function applyTexts(){
  for (const k of ['title','subtitle','hook']) $$(`[data-text="${k}"]`).forEach(el => el.textContent = C[k]);
  $$('[data-phone]').forEach(el => el.textContent = C.phone);
  $$('[data-count]').forEach(el => el.textContent = C.questionsPerGame);
  $$('[data-wa]').forEach(el => el.href = waToUs(MSG[el.dataset.wa]));
  document.body.classList.toggle('still', !C.animations);
}

function landing(){
  const gift = $('#gift'), share = $('#shareblock'), keep = $('#keep');
  if (C.showBookletGift) { gift.innerHTML = giftHtml(); gift.hidden = false; wireGift(MSG.gift); }
  if (C.showLandingShare) {
    $('#sharebody').innerHTML = shareHtml(); share.hidden = false;
    wireShare(() => 'חידון ' + C.title + ': ' + C.subtitle + ' על עולם החיות. כמה תדעו?' + shareTail(C.askParentsLine));
  }
  keep.innerHTML = keepHtml();
}

applyTexts();
if (page === 'landing') { landing(); return; }
if (page !== 'quiz') return;

/* ---------- the game ---------- */
const app = $('#app');
const LETTERS = ['א','ב','ג','ד'];
// ranks: [lowest score, name]
const RANKS = {15:[[15,'מלך החיות'],[13,'אריה'],[10,'נמר'],[6,'שועל'],[0,'גור']],
               20:[[20,'מלך החיות'],[17,'אריה'],[14,'נמר'],[8,'שועל'],[0,'גור']]};
const GATES = {15:['שער השועל','שער הנמר','שער הכתר'], 20:['שער הגור','שער השועל','שער הנמר','שער הכתר']};
const TO_GATE = {'שער השועל':'אל שער השועל', 'שער הנמר':'אל שער הנמר', 'שער הכתר':'אל שער הכתר'};
const ADS = ['חוגי חיות, הפעלות ופינות ליטוף', 'מופעים והפעלות עם חיות', 'הרצאות על בעלי חיים'];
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
let round = null, screen = 'start', timer = null, certName = '', shownAt = 0;

const still = () => !C.animations || matchMedia('(prefers-reduced-motion: reduce)').matches;
const crownSvg = cls => `<svg viewBox="0 0 30 22" class="${cls}" aria-hidden="true"><path d="${CROWN}"/></svg>`;
const bigCrown = `<svg class="big" viewBox="0 0 30 22" aria-hidden="true"><path d="${CROWN}"/></svg>`;
const logoPlate = '<div class="plate"><img src="assets/logo.png" width="600" height="' + window.LOGO_HEIGHT + '" alt="מסביב לעולם עם ישראל חיות וטבע"></div>';
const rankOf = (n, total) => RANKS[total].find(r => n >= r[0])[1];
const tooSoon = () => performance.now() - shownAt < 350;

function shuffle(a){
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// Draws one game: new questions first, and no topic more than a fifth of the game.
function draw(total){
  const seen = new Set(store.get('melech-last') || []);
  const pool = shuffle(QUIZ.slice()).sort((a, b) => seen.has(a.id) - seen.has(b.id));
  const cap = Math.ceil(total / 5), used = {}, picked = [];
  for (const q of pool) if (picked.length < total && (used[q.cat] || 0) < cap) { picked.push(q); used[q.cat] = (used[q.cat] || 0) + 1; }
  for (const q of pool) if (picked.length < total && !picked.includes(q)) picked.push(q);
  store.set('melech-last', picked.map(q => q.id));
  return shuffle(picked).map(q => ({q, order: C.shuffleAnswers ? shuffle([0,1,2,3]) : [0,1,2,3]}));
}

function stopTimer(){ clearTimeout(timer); timer = null; }
function show(name, html){
  stopTimer(); screen = name; shownAt = performance.now();
  app.innerHTML = html;
  window.scrollTo({top:0, behavior:'instant'});
  const h = app.querySelector('h1');
  if (h && name !== 'start') { h.tabIndex = -1; h.focus({preventScroll:true}); }
}

function showStart(){
  round = null;
  show('start', `<section class="start">
    ${logoPlate}
    <h1>${esc(C.title)}</h1><h2>${esc(C.subtitle)}</h2>
    <p>${C.questionsPerGame} חידות על בעלי חיים, ובכל משחק תמהיל אחר.<br>אחרי כל תשובה נפתח הסבר.</p>
    <button type="button" class="go" id="begin">מתחילים</button>
    <a class="homelink" href="index.html">לדף הבית</a>
  </section>`);
  $('#begin').onclick = begin;
}
function begin(){
  const total = C.questionsPerGame;
  round = {list: draw(total), total, at: 0, marks: []};
  showQuestion();
}
function progress(){
  const from = Math.floor(round.at / 5) * 5;
  return [0,1,2,3,4].map(i => crownSvg(round.marks[from + i] === true ? 'done' : round.marks[from + i] === false ? 'miss' : '')).join('');
}
function factBlock(q){
  const scene = SCENES[q.id];
  return `<p class="fact">${esc(q.fact)}</p>
    ${q.extra ? `<p class="more">${esc(q.extra)}</p><p class="source">${esc(q.source)}</p>` : ''}
    ${scene ? `<div class="stage">${scene.svg}</div>` : ''}
    ${q.pic && C.showPictures ? `<figure class="pic"><img src="${esc(q.pic)}" width="800" height="600" alt=""><figcaption>הדמיה</figcaption></figure>` : ''}`;
}
function showQuestion(){
  const {q, order} = round.list[round.at];
  show('question', `<section>
    <p class="count"><span>חידה ${round.at + 1} מתוך ${round.total}</span><span class="crowns">${progress()}</span></p>
    <p class="gatename">${GATES[round.total][Math.floor(round.at / 5)]}</p>
    <h1 class="q">${esc(q.q)}</h1>
    <div class="opts">${order.map((o, i) => `<button type="button" class="opt" data-o="${o}"><i>${LETTERS[i]}</i><span>${esc(q.options[o])}</span><em></em></button>`).join('')}</div>
    <div id="after" aria-live="polite"></div>
  </section>`);
  $$('.opt').forEach(b => b.onclick = () => { if (!tooSoon()) answer(Number(b.dataset.o)); });
}
function mark(b, isRight, isPick){
  b.disabled = true;
  const em = b.querySelector('em');
  if (isRight) { b.classList.add('is-right'); em.textContent = '✓'; }
  else if (isPick) { b.classList.add('is-wrong'); em.textContent = '✗'; }
  else b.classList.add('is-off');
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
  $('#after').innerHTML = `
    <h2 class="verdict">${ok ? 'נכון!' : 'לא הפעם. התשובה: ' + esc(q.options[q.correct])}</h2>
    ${factBlock(q)}
    <div class="dock"><button type="button" class="go" id="next">${done ? 'לתוצאה שלי' : gateEnd ? 'לסיום השער' : 'לחידה הבאה'}</button><p class="wait"></p></div>`;
  const s = SCENES[q.id];
  if (s && s.run) s.run(still());
  shownAt = performance.now();
  $('#next').onclick = () => { if (!tooSoon()) forward(); };
  if (C.autoNextSeconds) {
    $('.wait').textContent = 'עוברים לבד בעוד ' + C.autoNextSeconds + ' שניות';
    timer = setTimeout(forward, C.autoNextSeconds * 1000);
  }
  const text = app.querySelector('.source') || $('.fact');
  if (text.getBoundingClientRect().bottom > innerHeight - $('.dock').offsetHeight)
    $('.verdict').scrollIntoView({behavior: still() ? 'instant' : 'smooth', block: 'start'});
}
function forward(){
  if (round.at === round.total - 1) return showEnd();
  if (screen === 'question' && round.at % 5 === 4 && C.showGates) return showGate();
  round.at++;
  showQuestion();
}
function showGate(){
  const g = Math.floor(round.at / 5), names = GATES[round.total];
  const right = round.marks.slice(g * 5, g * 5 + 5).filter(Boolean).length;
  show('gate', `<section class="gate">
    ${bigCrown}
    <h1>עברתם את ${names[g]}</h1>
    <p class="sum">בשער הזה: ${right} נכונות מתוך 5.</p>
    <button type="button" class="go" id="next">${TO_GATE[names[g + 1]]}</button>
    ${C.showPromoCards ? `<aside class="card promo"><img src="assets/logo.png" alt="מסביב לעולם עם ישראל חיות וטבע">
      <h3>${ADS[g % ADS.length]}</h3><p>הורים, להזמנה:</p><p class="tel">${phoneHtml()}</p>
      <a class="go" ${OUT} href="${esc(waToUs(MSG.business))}">לפרטים בוואטסאפ</a></aside>` : ''}
  </section>`);
  $('#next').onclick = () => { if (!tooSoon()) forward(); };
}

function resultText(who, n, total){
  const first = {
    friend: `קיבלתי ${n} מתוך ${total} בחידון ${C.title}, ודרגת ${rankOf(n, total)}. נראה אתכם עוברים אותי!`,
    family: `משפחה, יש לנו מלך חדש? קיבלתי ${n} מתוך ${total}. מי בבית עובר אותי?`,
    parents: `אבא, אמא, קיבלתי ${n} מתוך ${total}. עכשיו תורכם. מי יודע יותר?`
  }[who];
  return first + shareTail(who !== 'parents' && C.askParentsLine);
}

function showEnd(){
  const n = round.marks.filter(Boolean).length, total = round.total, rank = rankOf(n, total);
  show('end', `<section class="end">
    ${bigCrown}
    <h1>עניתם נכון על ${n} מתוך ${total}</h1>
    <div class="rank">דרגת ${rank}</div>
    <p class="note">אין בחידון הגרלה או פרס. זה בשביל הידע וההנאה.</p>

    ${C.showCertificate ? `<div class="block certblock">
      <h2>התעודה שלכם</h2>
      <div class="field"><label for="who-name">שם לתעודה (לא חובה, לא נשמר ולא נשלח)</label><input id="who-name" maxlength="22" autocomplete="off"></div>
      <img class="certimg" id="certimg" alt="תעודה: ${n} מתוך ${total}, דרגת ${rank}">
      <a class="go" id="savecert" download="melech-hachayot.png">שמירת התעודה</a>
      <p class="small">אם הכפתור לא שומר: לחיצה ארוכה על התעודה, ושמירה.</p>
    </div>` : ''}

    <div class="block">
      <h2>למי שולחים?</h2>
      <div class="who">
        <button type="button" data-who="friend" aria-pressed="true">לחבר</button>
        <button type="button" data-who="family" aria-pressed="false">לקבוצת המשפחה</button>
        <button type="button" data-who="parents" aria-pressed="false">להורים</button>
      </div>
      ${shareHtml()}
    </div>

    ${C.showBookletGift ? `<div class="card" id="gift">${giftHtml()}</div>` : ''}

    <div class="block">
      ${keepHtml()}
      ${C.showYoutubeLine ? '<p class="tube">עוד חיות ביוטיוב: חפשו ״ישראל חיות וטבע״</p>' : ''}
    </div>

    ${C.showPromoCards ? `<aside class="card promo"><h3>טיולים לאפריקה עם הרצאות</h3><p>הורים, לפרטים:</p><p class="tel">${phoneHtml()}</p>
      <a class="go" ${OUT} href="${esc(waToUs(MSG.africa))}">לפרטים בוואטסאפ</a></aside>` : ''}

    <div class="block">
      <button type="button" class="go" id="again">עוד משחק, חידות אחרות</button>
      <a class="homelink" href="index.html">לדף הבית</a>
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
  if (C.showBookletGift) wireGift(MSG.giftPlayed);
  $('#again').onclick = () => { if (!tooSoon()) begin(); };

  if (!C.showCertificate) return;
  const input = $('#who-name'); input.value = certName;
  const marks = round.marks.slice();
  const paint = async () => {
    try {
      const url = await certificate(certName.trim(), marks, rank);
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
  paint();
}

// Certificate, 1080x1920. All writing stays above y=1440 so the bottom quarter is free for the status screen.
let logoImg = null;
async function certificate(name, marks, rank){
  await Promise.all([document.fonts.load('700 70px FrankRuhl'), document.fonts.load('700 70px Heebo'), document.fonts.load('400 40px Heebo')]).catch(() => {});
  if (!logoImg) { const im = new Image(); im.src = window.LOGO_DATA; await im.decode(); logoImg = im; }
  const n = marks.filter(Boolean).length, total = marks.length;
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
  const g = c.getContext('2d');
  const bg = g.createRadialGradient(540, 860, 60, 540, 860, 1200);
  bg.addColorStop(0, '#1a5042'); bg.addColorStop(.55, '#0e2f28'); bg.addColorStop(1, '#06171a');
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

  // menorah
  g.strokeStyle = '#f0c14b'; g.fillStyle = '#ffd76a'; g.lineWidth = 4; g.lineCap = 'round';
  for (let k = 1; k <= 4; k++) {
    g.beginPath(); g.moveTo(124 - k * 14, 250); g.lineTo(124 - k * 14, 262); g.ellipse(124, 262, k * 14, k * 11, 0, Math.PI, 0, true); g.lineTo(124 + k * 14, 250); g.stroke();
  }
  g.beginPath(); g.moveTo(124, 236); g.lineTo(124, 322); g.moveTo(96, 322); g.lineTo(152, 322); g.stroke();
  for (let k = -4; k <= 4; k++) { g.beginPath(); g.ellipse(124 + k * 14, k ? 241 : 226, 3.5, 7, 0, 0, 7); g.fill(); }

  if (name) { write('תעודת ידע בעולם החיות של', 540, 440, 44, '#fff'); write(name, 540, 524, 80, '#fff', 'FrankRuhl', 700, 'center', 900); }
  else write('תעודת ידע בעולם החיות', 540, 484, 60, '#fff', 'FrankRuhl', 700);

  // crown
  g.save(); g.translate(0, 18);
  const gold = g.createLinearGradient(0, 530, 0, 660); gold.addColorStop(0, '#ffeaa6'); gold.addColorStop(.6, '#eab548'); gold.addColorStop(1, '#a8761c');
  g.fillStyle = gold; g.beginPath();
  [[458,640],[447,563],[495,600],[540,536],[585,600],[633,563],[622,640]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
  g.closePath(); g.fill(); g.fillRect(456, 636, 168, 26);
  for (const [x, y, r] of [[447,560,8],[540,533,10],[633,560,8]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.fillStyle = '#a3213f'; g.beginPath(); g.arc(540, 612, 12, 0, 7); g.fill();
  g.restore();

  g.beginPath(); g.arc(540, 884, 206, 0, 7); g.strokeStyle = 'rgba(240,193,75,.28)'; g.lineWidth = 20; g.stroke();
  g.beginPath(); g.arc(540, 884, 190, 0, 7); g.fillStyle = '#0f3a30'; g.fill(); g.strokeStyle = '#f0c14b'; g.lineWidth = 10; g.stroke();
  g.direction = 'ltr'; g.textAlign = 'left';
  g.font = '700 170px Heebo'; const a = g.measureText(String(n)).width;
  g.font = '700 70px Heebo'; const b = g.measureText('/' + total).width;
  g.fillStyle = '#fff'; g.font = '700 170px Heebo'; g.fillText(String(n), 540 - (a + b) / 2, 944);
  g.fillStyle = '#ffd76a'; g.font = '700 70px Heebo'; g.fillText('/' + total, 540 - (a + b) / 2 + a, 944);

  write('דרגת ' + rank, 540, 1160, 80, '#ffd76a', 'FrankRuhl', 700, 'center', 940);

  const step = Math.min(48, 960 / total);
  marks.forEach((ok, i) => {
    const x = 540 + (total - 1) * step / 2 - i * step, y = 1214, s = step / 48;
    g.save(); g.translate(x, y); g.scale(s, s);
    g.beginPath(); g.ellipse(0, 8, 13, 11, 0, 0, 7);
    for (const [dx, dy] of [[-15,-3],[-6,-13],[6,-13],[15,-3]]) { g.moveTo(dx + 5, dy); g.ellipse(dx, dy, 5, 7, 0, 0, 7); }
    if (ok) { g.fillStyle = '#ffd76a'; g.fill(); } else { g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2; g.stroke(); }
    g.restore();
  });

  const pill = g.createLinearGradient(0, 1272, 0, 1404); pill.addColorStop(0, '#ffe08a'); pill.addColorStop(1, '#e9ad2f');
  g.fillStyle = pill; box(280, 1272, 520, 134, 67); g.fill();
  write('נראה אתכם עוברים אותי', 540, 1317, 40, '#1b1206');
  g.direction = 'ltr'; g.textAlign = 'center'; g.fillStyle = '#1b1206'; g.font = '700 62px Heebo'; g.fillText(C.phone, 540, 1387);
  return c.toDataURL('image/png');
}

showStart();
})();

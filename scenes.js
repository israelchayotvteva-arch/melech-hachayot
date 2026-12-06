window.SCENES = (() => {
  const frame = (defs, body) => `<svg viewBox="0 0 400 360" role="img" aria-label="איור מונפש של הפתרון">${defs}${body}</svg>`;

  let tiles = '';
  for (let i = 0; i < 22; i++) {
    const row = Math.floor(i / 11), col = i % 11;
    tiles += `<rect class="m" style="animation-delay:${(i * 0.09).toFixed(2)}s" x="${346 - col * 32}" y="${112 + row * 28}" width="28" height="22" rx="5" fill="#7a3f1d"/>`;
  }
  const elephant = `
    <path d="M336 214 q22 22 10 58" stroke="#75777f" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="222" y="250" width="24" height="60" rx="9" fill="#6f717a"/><rect x="302" y="250" width="24" height="60" rx="9" fill="#6f717a"/>
    <ellipse cx="262" cy="232" rx="80" ry="52" fill="#8f919a"/>
    <rect x="198" y="252" width="26" height="60" rx="9" fill="#8f919a"/><rect x="278" y="252" width="26" height="60" rx="9" fill="#8f919a"/>
    <circle cx="182" cy="215" r="41" fill="#8f919a"/>
    <path d="M158 216 C130 232 136 268 130 290 C127 303 115 303 112 294" stroke="#8f919a" stroke-width="21" fill="none" stroke-linecap="round"/>
    <path d="M196 184 C236 174 244 232 224 256 C206 270 188 246 192 224 Z" fill="#7b7d86"/>
    <circle cx="165" cy="204" r="4.5" fill="#1b1206"/>`;
  const q05 = {
    svg: frame(
      `<defs><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6a94b"/><stop offset="1" stop-color="#ffe3a1"/></linearGradient><g id="ele">${elephant}</g></defs>`,
      `<rect width="400" height="360" fill="url(#sun)"/>
       <circle cx="64" cy="196" r="30" fill="#fff0c4"/>
       <rect y="306" width="400" height="54" fill="#b57a38"/>
       <text id="num" x="200" y="68" font-size="62" text-anchor="middle" fill="#1b1206">22</text>
       <text x="200" y="97" font-size="21" text-anchor="middle" fill="#1b1206">חודשים בערך</text>
       ${tiles}
       <g transform="translate(30,0)"><use href="#ele"/><path d="M158 238 q-14 18 -34 12" stroke="#fff6e0" stroke-width="7" fill="none" stroke-linecap="round"/></g>
       <g class="pop" style="animation-delay:2.1s"><use href="#ele" transform="translate(-28,171) scale(.45)"/></g>
       <g class="late" style="animation-delay:2.7s"><rect x="14" y="316" width="190" height="34" rx="17" fill="#fff6e0"/><text x="109" y="340" font-size="19" text-anchor="middle" fill="#1b1206">הגור: כ־100 ק״ג</text></g>`),
    run(still) {
      const num = document.getElementById('num');
      if (!num || still) return;
      let n = 1; num.textContent = n;
      const t = setInterval(() => { n++; if (!num.isConnected || n >= 22) { n = 22; clearInterval(t); } num.textContent = n; }, 90);
    }
  };

  const dots = [[62,176,-24],[80,208,16],[48,196,2],[92,170,-18],[56,220,22],[34,176,-12],[88,226,26]]
    .map(([x, y, dy], i) => `<circle class="scent" style="--dy:${dy}px;--in:${186 - x}px;--iy:${180 - y}px;animation-delay:${(i * 0.33).toFixed(2)}s" cx="${x}" cy="${y}" r="${i % 3 ? 5 : 7}" fill="#ffe08a"/>`).join('');
  const n09 = {
    svg: frame('', `
      <rect width="400" height="360" fill="#123f2e"/>
      <path d="M-10 70 C60 40 100 90 90 130 C40 130 10 110 -10 70Z" fill="#1d5c3f"/>
      <path d="M410 90 C340 60 300 100 306 128 C350 138 396 124 410 90Z" fill="#1d5c3f"/>
      <path d="M286 178 C384 178 404 276 328 294 C250 312 190 270 96 320 C70 334 40 340 -20 330" stroke="#58a043" stroke-width="54" fill="none" stroke-linecap="round"/>
      <path d="M286 178 C384 178 404 276 328 294 C250 312 190 270 96 320" stroke="#8fd06a" stroke-width="12" stroke-dasharray="3 24" fill="none" stroke-linecap="round"/>
      <path class="tongue" d="M154 193 L104 196 L78 183 M104 196 L78 210" stroke="#f0708c" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M148 187 C156 138 226 116 288 134 C338 150 342 204 298 214 C250 227 188 217 150 199 Z" fill="#70c053"/>
      <path d="M152 193 C192 198 234 200 268 188" stroke="#14321f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="232" cy="153" r="13" fill="#ffd76a"/><ellipse cx="232" cy="153" rx="3.5" ry="10" fill="#14120a"/>
      <circle cx="165" cy="172" r="3.5" fill="#14321f"/>
      <ellipse class="organ" cx="192" cy="181" rx="17" ry="9" fill="#ffd76a" stroke="#fff6e0" stroke-width="2"/>
      <path d="M190 172 L180 104" stroke="#fff6e0" stroke-width="2.5" fill="none"/>
      <text x="180" y="92" font-size="21" text-anchor="middle" fill="#fff6e0">איבר ריח בחיך</text>
      ${dots}
      <text x="78" y="262" font-size="18" text-anchor="middle" fill="#ffe08a">חלקיקים מהאוויר</text>`)
  };

  const drops = [[110,206],[116,250],[142,282],[176,300],[226,300],[260,282],[286,250],[292,206]]
    .map(([x, y], i) => `<g class="drop" style="--dx:${Math.round((x - 200) * 0.75)}px;--dy:${Math.round((y - 225) * 0.75)}px;animation-delay:${(i * 0.29).toFixed(2)}s"><path transform="translate(${x},${y})" d="M0 -12 C6 -3 9 1 9 5 A9 9 0 0 1 -9 5 C-9 1 -6 -3 0 -12Z" fill="#bdf0ff" stroke="#0d4f66" stroke-width="2"/></g>`).join('');
  const n25 = {
    svg: frame('', `
      <rect width="400" height="360" fill="#14505c"/>
      <circle cx="200" cy="96" r="120" fill="#1c6773"/>
      <path d="M52 262 L52 150 M70 262 L74 182 M346 262 L346 160 M328 262 L322 190" stroke="#4f9e3a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="52" cy="150" rx="7" ry="22" fill="#8a5a2b"/><ellipse cx="346" cy="160" rx="7" ry="22" fill="#8a5a2b"/>
      <rect y="256" width="400" height="104" fill="#2f95ab"/>
      <ellipse cx="136" cy="246" rx="52" ry="24" transform="rotate(-22 136 246)" fill="#4f9e3a"/>
      <ellipse cx="264" cy="246" rx="52" ry="24" transform="rotate(22 264 246)" fill="#4f9e3a"/>
      <ellipse cx="200" cy="208" rx="80" ry="70" fill="#70c053"/>
      <circle cx="160" cy="141" r="30" fill="#70c053"/><circle cx="240" cy="141" r="30" fill="#70c053"/>
      <circle cx="160" cy="139" r="19" fill="#fff6e0"/><circle cx="240" cy="139" r="19" fill="#fff6e0"/>
      <circle cx="163" cy="141" r="10" fill="#14120a"/><circle cx="237" cy="141" r="10" fill="#14120a"/>
      <circle cx="188" cy="172" r="3" fill="#2d6b24"/><circle cx="212" cy="172" r="3" fill="#2d6b24"/>
      <path d="M154 187 Q200 215 246 187" stroke="#14321f" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="200" cy="240" rx="52" ry="36" fill="#d5eea6"/>
      <path d="M158 232 L146 278 M242 232 L254 278" stroke="#58a043" stroke-width="19" fill="none" stroke-linecap="round"/>
      <path d="M146 278 l-16 12 M146 278 l0 17 M146 278 l15 13 M254 278 l-15 13 M254 278 l0 17 M254 278 l16 12" stroke="#58a043" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect y="262" width="400" height="98" fill="#2f95ab" opacity=".42"/>
      <ellipse class="ripple" cx="200" cy="296" rx="132" ry="24" fill="none" stroke="#bdf0ff" stroke-width="3"/>
      <ellipse class="skin" cx="200" cy="224" rx="92" ry="78" fill="none" stroke="#bdf0ff" stroke-width="4" stroke-dasharray="6 10"/>
      ${drops}
      <rect x="86" y="318" width="228" height="34" rx="17" fill="#fff6e0"/>
      <text x="200" y="342" font-size="19" text-anchor="middle" fill="#1b1206">המים נספגים דרך העור</text>`)
  };

  return {q05, n09, n25};
})();

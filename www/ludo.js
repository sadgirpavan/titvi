// टिटवी लुडो — खऱ्या गेमसारखा (३D तिरका बोर्ड, उभ्या सोंगट्या, खरा फासा, टिटवी-मैना-पोपट सोबत किंवा घरच्यांसोबत)
(() => {
  const LD = (window.LD = {});
  const KEY = 'titvi_ludo_v1';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const PH = (n) => (n.startsWith('av-') ? './img/' + n + '.png' : n.includes('/') ? './img/' + n + '.webp' : './img/gm/' + n + '.webp');
  const I = (n, s, st) => `<img class="ld-i" src="${PH(n)}" alt="" draggable="false" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : 0);

  // ---------- बोर्डची रचना ----------
  const SEATS = ['r', 'g', 'b', 'y']; // घड्याळाच्या दिशेने: लाल (वर-डावीकडे), हिरवा, निळा, पिवळा
  const CN = { r: 'लाल', g: 'हिरव्या', b: 'निळ्या', y: 'पिवळ्या' };
  const HEX = { r: ['#ff8080', '#e5232f', '#8f0f17'], g: ['#7cf08a', '#17a84a', '#0b5d27'], b: ['#7ab8ff', '#1f63e6', '#0f2f7a'], y: ['#ffe680', '#f5b400', '#9a6a00'] };
  const START = { r: 0, g: 13, b: 26, y: 39 };
  const SAFE = new Set([0, 8, 13, 21, 26, 34, 39, 47]);
  const TRACK = [];
  [[6, 1], [6, 2], [6, 3], [6, 4], [6, 5], [5, 6], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6], [0, 7], [0, 8], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8],
   [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14], [7, 14], [8, 14], [8, 13], [8, 12], [8, 11], [8, 10], [8, 9], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8],
   [14, 7], [14, 6], [13, 6], [12, 6], [11, 6], [10, 6], [9, 6], [8, 5], [8, 4], [8, 3], [8, 2], [8, 1], [8, 0], [7, 0], [6, 0]].forEach((x) => TRACK.push(x));
  const HOMECOL = { r: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]], g: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7]], b: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9]], y: [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7]] };
  const BASE = { r: [0, 0], g: [0, 9], b: [9, 9], y: [9, 0] };
  const SLOT = [[2, 2], [2, 4], [4, 2], [4, 4]];
  const FIN = { r: [7.5, 6.55], g: [6.55, 7.5], b: [7.5, 8.45], y: [8.45, 7.5] };
  const mainIdx = (c, p) => (START[c] + p) % 52;

  // ---------- सेटिंग व जतन ----------
  const DEFSET = { mode: 'bot', n: 4, me: 'r', lvl: 'mid', names: ['', 'खेळाडू २', 'खेळाडू ३', 'खेळाडू ४'], sound: true, auto: true };
  let ST = { set: Object.assign({}, DEFSET), game: null };
  const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); ST = { set: Object.assign({}, DEFSET, (s && s.set) || {}), game: (s && s.game) || null }; } catch (e) {} };
  load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} };
  const myName = () => { try { return (localStorage.getItem('titvi_profile_name_v1') || '').trim() || 'तुम्ही'; } catch (e) { return 'तुम्ही'; } };

  // ---------- आवाज ----------
  let AC = null;
  const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume(); return AC; };
  function tone(f, t = 0.08, type = 'sine', vol = 0.12, delay = 0, slide = 0) {
    if (!ST.set.sound) return; const a = ac(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime + delay;
    o.type = type; o.frequency.setValueAtTime(f, t0); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t0 + t);
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + t);
    o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + t + 0.02);
  }
  const SND = {
    roll: () => { for (let i = 0; i < 6; i++) tone(180 + Math.random() * 260, 0.05, 'square', 0.05, i * 0.07); },
    step: () => tone(660, 0.05, 'triangle', 0.08),
    cap: () => { tone(520, 0.35, 'sawtooth', 0.09, 0, 120); if (navigator.vibrate) try { navigator.vibrate([40, 30, 60]); } catch (e) {} },
    home: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'triangle', 0.1, i * 0.09)),
    six: () => [784, 988].forEach((f, i) => tone(f, 0.1, 'triangle', 0.09, i * 0.08)),
    win: () => [523, 659, 784, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.11, i * 0.13))
  };

  // ---------- टाइमर ----------
  let timers = [];
  const later = (fn, ms) => { const t = setTimeout(() => { timers = timers.filter((x) => x !== t); fn(); }, ms); timers.push(t); return t; };
  const clearT = () => { timers.forEach(clearTimeout); timers = []; };

  // ---------- खेळाचे नियम (शुद्ध फंक्शन्स — चाचणीसाठी) ----------
  const target = (p, d) => (p === -1 ? 0 : p + d);
  function legal(g, c, d) {
    const out = [];
    g.pw[c].forEach((p, i) => { if (p === -1 ? d === 6 : p < 56 && p + d <= 56) out.push(i); });
    return out;
  }
  // एका घरावर एकाच रंगाच्या २+ सोंगट्या = जोडी, ती मारता येत नाही
  function victims(g, c, np) {
    if (np < 0 || np > 50) return [];
    const idx = mainIdx(c, np); if (SAFE.has(idx)) return [];
    const out = [];
    g.players.forEach((pl) => {
      if (pl.c === c) return;
      const here = [];
      g.pw[pl.c].forEach((q, j) => { if (q >= 0 && q <= 50 && mainIdx(pl.c, q) === idx) here.push([pl.c, j]); });
      if (here.length === 1) out.push(here[0]);
    });
    return out;
  }
  const done = (g, c) => g.pw[c].every((p) => p === 56);
  const progress = (g, c) => g.pw[c].reduce((a, p) => a + Math.max(p, 0) + (p >= 0 ? 4 : 0), 0);
  function threatened(g, c, np) {
    if (np < 0 || np > 50) return false;
    const idx = mainIdx(c, np); if (SAFE.has(idx)) return false;
    return g.players.some((pl) => pl.c !== c && g.pw[pl.c].some((q) => q >= 0 && q <= 50 && (() => { const k = (idx - mainIdx(pl.c, q) + 52) % 52; return k >= 1 && k <= 6; })()));
  }
  function botPick(g, c, d, moves, lvl) {
    if (lvl === 'easy') { const cap = moves.find((i) => victims(g, c, target(g.pw[c][i], d)).length); return cap !== undefined && Math.random() < 0.6 ? cap : moves[Math.floor(Math.random() * moves.length)]; }
    let best = moves[0], bs = -1e9;
    moves.forEach((i) => {
      const p = g.pw[c][i], np = target(p, d);
      let s = np / 2;
      const v = victims(g, c, np);
      if (v.length) s += 100 + (lvl === 'hard' ? v.reduce((a, [oc, j]) => a + g.pw[oc][j], 0) : 0);
      if (np === 56) s += 80;
      else if (np > 50 && p <= 50) s += 40;
      if (p === -1) s += 60;
      if (np <= 50 && SAFE.has(mainIdx(c, np))) s += 25;
      if (p >= 0 && threatened(g, c, p) && !threatened(g, c, np)) s += 35;
      if (threatened(g, c, np)) s -= lvl === 'hard' ? 60 : 40;
      if (s > bs) { bs = s; best = i; }
    });
    return best;
  }

  // ---------- नवा डाव ----------
  function seatsFor(n, me) {
    const k = SEATS.indexOf(me);
    if (n === 2) return [me, SEATS[(k + 2) % 4]];
    if (n === 3) return [me, SEATS[(k + 1) % 4], SEATS[(k + 2) % 4]];
    return [0, 1, 2, 3].map((x) => SEATS[(k + x) % 4]);
  }
  function newGame() {
    const s = ST.set; const cols = seatsFor(s.n, s.me);
    const BOTS = ['टिटवी', 'मैना', 'पोपट'];
    const players = cols.map((c, i) => (s.mode === 'bot'
      ? (i === 0 ? { c, name: myName(), me: true, bot: false } : { c, name: BOTS[i - 1], bot: true })
      : { c, name: (i === 0 ? (s.names[0] || myName()) : (s.names[i] || 'खेळाडू ' + MR(i + 1))), me: i === 0, bot: false }));
    players.sort((a, b) => SEATS.indexOf(a.c) - SEATS.indexOf(b.c));
    const pw = {}; players.forEach((p) => { pw[p.c] = [-1, -1, -1, -1]; });
    const first = players.findIndex((p) => p.c === s.me);
    ST.game = { players, pw, turn: first < 0 ? 0 : first, dice: null, sixes: 0, phase: 'roll', rank: [], mode: s.mode, lvl: s.lvl, msg: '', t0: Date.now(), caps: {}, sixCount: {} };
    save();
  }

  // ---------- दृश्य ----------
  let root = null, view = 'setup', L = null; // L = मांडणीचं माप
  const g = () => ST.game;
  const cur = () => g().players[g().turn];
  const of = (pl) => (pl.me && g().mode === 'bot' ? 'तुमची' : esc(pl.name) + 'ची');
  const by = (pl) => (pl.me && g().mode === 'bot' ? 'तुम्ही' : esc(pl.name) + 'ने');

  const BG = `<div class="ld-bg"></div><svg class="ld-sil" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<g fill="#fff" opacity=".11"><path d="M0 610h22v-22h12v22h16v-34h10l6-10 6 10h10v34h16v-22h12v22h20v-40h8v-14h8v14h8v40h18v234H0z"/><rect x="74" y="520" width="3" height="40"/><path d="M77 520l26 8-26 9z" fill="#fb923c" opacity="1"/>
<path d="M300 640h90v204h-90z"/><path d="M318 640c0-40 12-70 27-96 15 26 27 56 27 96z"/><path d="M336 548c0-14 4-24 9-34 5 10 9 20 9 34z"/><rect x="343" y="500" width="4" height="16"/><path d="M347 500l16 5-16 6z" fill="#fb923c" opacity="1"/>
<path d="M280 700c0-18 6-30 14-42 8 12 14 24 14 42z"/></g>
<path d="M0 760q100-40 200-10t190-20v114H0z" fill="#2e1065" opacity=".55"/></svg><div class="ld-spark"></div>`;

  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>` + SEATS.map((c) => {
    const [a, m, d] = HEX[c];
    return `<linearGradient id="ldL${c}" x1="0" x2="1"><stop offset="0" stop-color="${d}"/><stop offset=".3" stop-color="${a}"/><stop offset=".62" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></linearGradient>
<radialGradient id="ldR${c}" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="${a}"/><stop offset=".68" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></radialGradient>
<linearGradient id="ldQ${c}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${m}"/></linearGradient>
<symbol id="ldP${c}" viewBox="0 0 40 64"><ellipse cx="20" cy="59" rx="15" ry="4.2" fill="#000" opacity=".32"/><path d="M5.5 50h29v5.5a14.5 5 0 0 1-29 0z" fill="url(#ldL${c})"/>
<path d="M8.5 50C9.5 39 15 33 16 26.5h8c1 6.5 6.5 12.5 7.5 23.5z" fill="url(#ldL${c})"/><ellipse cx="20" cy="50" rx="13.5" ry="4.4" fill="${a}" opacity=".9"/>
<ellipse cx="20" cy="26.5" rx="8" ry="2.8" fill="${d}"/><circle cx="20" cy="16.5" r="9.6" fill="url(#ldR${c})"/><ellipse cx="16.3" cy="12.4" rx="3.6" ry="2.5" fill="#fff" opacity=".85"/><path d="M12.5 46c1-8 4-12 6-16" stroke="#fff" stroke-width="1.6" fill="none" opacity=".45" stroke-linecap="round"/></symbol>`;
  }).join('') + `<linearGradient id="ldFr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece6f6"/></linearGradient></defs></svg>`;

  const pawnSvg = (c) => `<svg viewBox="0 0 40 64" width="100%" height="100%"><use href="#ldP${c}"/></svg>`;
  const star = (cx, cy, R, r, fill, extra = '') => `<polygon points="${Array.from({ length: 10 }, (_, i) => { const rr = i % 2 ? r : R; const a = i * Math.PI / 5; return `${(cx + rr * Math.sin(a)).toFixed(1)},${(cy - rr * Math.cos(a)).toFixed(1)}`; }).join(' ')}" fill="${fill}" ${extra}/>`;

  function boardSvg() {
    const c = 40, o = 20; const X = (k) => o + k * c;
    let s = `<svg class="ld-bsvg" viewBox="0 0 640 640" width="100%" height="100%"><rect x="1" y="1" width="638" height="638" rx="30" fill="url(#ldFr)" stroke="#d9d1ea" stroke-width="2"/>
<rect x="${o}" y="${o}" width="600" height="600" rx="6" fill="#fff"/>`;
    const own = { 8: 'r', 21: 'g', 34: 'b', 47: 'y' };
    for (let r = 0; r < 15; r++) for (let k = 0; k < 15; k++) {
      const arm = (k >= 6 && k <= 8 && (r < 6 || r > 8)) || (r >= 6 && r <= 8 && (k < 6 || k > 8)); if (!arm) continue;
      let f = '#fff';
      SEATS.forEach((cc) => { if (HOMECOL[cc].some(([a, b]) => a === r && b === k)) f = `url(#ldQ${cc})`; const st = TRACK[START[cc]]; if (st[0] === r && st[1] === k) f = `url(#ldQ${cc})`; });
      s += `<rect x="${X(k)}" y="${X(r)}" width="${c}" height="${c}" fill="${f}" stroke="#d8d2e4" stroke-width="1.4"/>`;
      const ti = TRACK.findIndex(([a, b]) => a === r && b === k);
      if (SAFE.has(ti)) {
        const isStart = Object.values(START).includes(ti);
        s += star(X(k) + 20, X(r) + 20, 13, 5.6, isStart ? '#fff' : HEX[own[ti]][1], isStart ? '' : 'opacity=".9"');
      }
    }
    SEATS.forEach((cc) => {
      const [r0, c0] = BASE[cc]; const [a, m, d] = HEX[cc];
      s += `<rect x="${X(c0)}" y="${X(r0)}" width="${6 * c}" height="${6 * c}" fill="url(#ldQ${cc})"/>
<rect x="${X(c0) + 6}" y="${X(r0) + 6}" width="${6 * c - 12}" height="${6 * c - 12}" rx="10" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>
<rect x="${X(c0) + 36}" y="${X(r0) + 36}" width="${6 * c - 72}" height="${6 * c - 72}" rx="22" fill="#fff" stroke="${d}" stroke-opacity=".25" stroke-width="3"/>` +
        star(X(c0) + 3 * c, X(r0) + 3 * c, 52, 22, m, 'opacity=".16"') +
        SLOT.map(([dr, dc]) => `<circle cx="${X(c0) + dc * c}" cy="${X(r0) + dr * c}" r="17" fill="${m}" opacity=".9"/><circle cx="${X(c0) + dc * c}" cy="${X(r0) + dr * c}" r="17" fill="none" stroke="${d}" stroke-opacity=".35" stroke-width="3"/>`).join('');
    });
    const m = o + 7.5 * c, a6 = X(6), a9 = X(9);
    s += `<polygon points="${a6},${a6} ${a6},${a9} ${m},${m}" fill="url(#ldQr)"/><polygon points="${a6},${a6} ${a9},${a6} ${m},${m}" fill="url(#ldQg)"/>
<polygon points="${a9},${a6} ${a9},${a9} ${m},${m}" fill="url(#ldQb)"/><polygon points="${a6},${a9} ${a9},${a9} ${m},${m}" fill="url(#ldQy)"/>` + star(m, m, 26, 11, '#fff', 'stroke="#e8e0f5" stroke-width="2"');
    return s + '</svg>';
  }

  // ---------- माप व प्रक्षेपण ----------
  const TH = 26 * Math.PI / 180;
  function measure() {
    const vw = root.clientWidth, vh = root.clientHeight;
    const topH = 64, panelH = 78, msgH = 46;
    const avail = vh - topH - panelH * 2 - msgH - 40;
    const W = Math.max(240, Math.min((vw - 12) / 1.09, avail / 1.0, 470));
    const P = W * 2.4, T = Math.max(10, W * 0.04);
    const stageH = W * 0.97 + T + 10;
    L = { vw, W, P, T, cs: W / 16, stageH, cx: vw / 2, cy: W * 0.46 + 6, sin: Math.sin(TH), cos: Math.cos(TH) };
    return L;
  }
  // बोर्डवरचा बिंदू (ओळ, स्तंभ — सेलच्या एककात, मधोमध) → पडद्यावर
  function proj(R, C) {
    const u = ((C + 0.5) * 40 + 20) / 640 * L.W - L.W / 2, v = ((R + 0.5) * 40 + 20) / 640 * L.W - L.W / 2;
    const s = L.P / (L.P - v * L.sin);
    return { x: L.cx + u * s, y: L.cy + v * L.cos * s, s };
  }
  function spot(c, i, p) {
    if (p === -1) { const [r0, c0] = BASE[c]; return [r0 + SLOT[i][0] - 0.5, c0 + SLOT[i][1] - 0.5]; }
    if (p === 56) { const f = FIN[c]; const off = [[-0.25, -0.25], [-0.25, 0.25], [0.25, -0.25], [0.25, 0.25]][i]; return [f[0] - 0.5 + off[0] * 0.5, f[1] - 0.5 + off[1] * 0.5]; }
    if (p > 50) return HOMECOL[c][p - 51];
    return TRACK[mainIdx(c, p)];
  }

  // ---------- मांडणी ----------
  function shell(inner) {
    return DEFS + BG + `<div class="ld-top"><button class="ld-gb" aria-label="मागे" onclick="LD.back()">${I('mu/b_back', 26)}</button>
<div class="ld-title">${I('g_ludo', 34)}<b>लुडो</b></div>
<button class="ld-gb bl" aria-label="आवाज" onclick="LD.sound()">${I('mu/m_speaker', 28, ST.set.sound ? '' : 'opacity:.35;filter:grayscale(1)')}</button>
<button class="ld-gb" aria-label="मेनू" onclick="LD.menu()">${I('mu/b_gear', 28)}</button></div><div class="ld-main">${inner}</div>`;
  }

  function avatarHtml(pl) {
    if (pl.bot) return `<span class="ld-av bot">${I('b_robot', 44)}</span>`;
    if (pl.me) return `<span class="ld-av"><img data-me="1" src="./img/av-me.png" alt=""></span>`;
    return `<span class="ld-av ini" style="background:linear-gradient(135deg,${HEX[pl.c][0]},${HEX[pl.c][2]})">${esc(String(pl.name).trim().charAt(0) || '?')}</span>`;
  }
  function panel(c) {
    const G = g(); const idx = G.players.findIndex((p) => p.c === c);
    if (idx < 0) return `<div class="ld-pan off" data-seat="${c}"></div>`;
    const pl = G.players[idx]; const home = G.pw[c].filter((p) => p === 56).length;
    const rk = G.rank.indexOf(c);
    return `<div class="ld-pan" data-seat="${c}" style="--c:${HEX[c][1]};--d:${HEX[c][2]}">${avatarHtml(pl)}<span class="ld-nm"><b>${esc(pl.name)}</b><small>${rk >= 0 ? '🏆 ' + MR(rk + 1) + ' क्रमांक' : '🏠 ' + MR(home) + '/४ घरी'}</small></span><span class="ld-dslot" onclick="LD.roll('${c}')"></span></div>`;
  }
  const DIE_FACES = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const face = (n, cls) => `<div class="ld-f ${cls}">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => `<i${DIE_FACES[n].includes(k) ? ' class="p"' : ''}></i>`).join('')}</div>`;
  const DIE = `<div class="ld-die" id="ldDie" role="button" aria-label="फासा टाका" onclick="LD.roll()"><div class="ld-cube" id="ldCube">${face(1, 'f1')}${face(6, 'f6')}${face(3, 'f3')}${face(4, 'f4')}${face(2, 'f2')}${face(5, 'f5')}</div><span class="ld-tap">टॅप करा</span></div>`;
  const ROT = { 1: 'rotateX(0deg) rotateY(0deg)', 6: 'rotateY(180deg)', 3: 'rotateY(-90deg)', 4: 'rotateY(90deg)', 2: 'rotateX(-90deg)', 5: 'rotateX(90deg)' };

  function gameHtml() {
    measure();
    const b = L; const sb = b.P / (b.P - (b.W / 2) * b.sin); const yB = b.cy + (b.W / 2) * b.cos * sb, xw = (b.W / 2) * sb, rr = 30 / 640 * b.W * sb;
    const pcs = [];
    g().players.forEach((pl) => [0, 1, 2, 3].forEach((i) => pcs.push(`<button class="ld-pw" data-c="${pl.c}" data-i="${i}" aria-label="${CN[pl.c]} सोंगटी ${MR(i + 1)}" onclick="LD.pick('${pl.c}',${i})"><span class="ld-glow"></span>${pawnSvg(pl.c)}<span class="ld-hit"></span></button>`)));
    return `<div class="ld-row">${panel('r')}${panel('g')}</div>
<div class="ld-stage" style="height:${b.stageH}px">
<div class="ld-shadow" style="left:${b.cx - xw * 1.02}px;width:${xw * 2.04}px;top:${yB - 4}px"></div>
<div class="ld-edge" style="left:${b.cx - xw}px;width:${xw * 2}px;top:${yB - rr * 2}px;height:${rr * 2 + b.T}px;border-radius:0 0 ${rr}px ${rr}px"></div>
<div class="ld-board" style="left:${b.cx - b.W / 2}px;top:${b.cy - b.W / 2}px;width:${b.W}px;height:${b.W}px;transform:perspective(${b.P}px) rotateX(26deg)">${boardSvg()}</div>
<div class="ld-pcs">${pcs.join('')}</div><div class="ld-fx" id="ldFx"></div></div>
<div class="ld-row">${panel('y')}${panel('b')}</div>
<div class="ld-msg" id="ldMsg"></div>
<div class="ld-react">${['👏', '😂', '😮', '😡', '🙏', '🎉'].map((e) => `<button class="ld-em" aria-label="प्रतिक्रिया ${e}" onclick="LD.react('${e}')">${e}</button>`).join('')}</div>${DIE}`;
  }

  function layout(animC, animI) {
    if (!root || view !== 'game' || !L) return;
    const G = g();
    const cellMap = {};
    G.players.forEach((pl) => G.pw[pl.c].forEach((p, i) => {
      if (p === -1 || p === 56) return;
      const [r, c] = spot(pl.c, i, p); const k = r + ',' + c; (cellMap[k] = cellMap[k] || []).push([pl.c, i]);
    }));
    const offs = { 2: [[0, -0.22], [0, 0.22]], 3: [[-0.18, -0.2], [-0.18, 0.2], [0.2, 0]], 4: [[-0.2, -0.2], [-0.2, 0.2], [0.2, -0.2], [0.2, 0.2]] };
    root.querySelectorAll('.ld-pw').forEach((el) => {
      const c = el.dataset.c, i = +el.dataset.i, p = G.pw[c][i];
      let [r, k] = spot(c, i, p); let sc = 1;
      if (p !== -1 && p !== 56) {
        const grp = cellMap[r + ',' + k] || [];
        if (grp.length > 1) { const j = grp.findIndex(([a, b]) => a === c && b === i); const o = (offs[Math.min(4, grp.length)] || offs[4])[Math.min(j, 3)]; r += o[0]; k += o[1]; sc = 0.78; }
      }
      if (p === 56) sc = 0.62;
      const q = proj(r, k);
      const w = L.cs * 1.05, h = w * 1.6, s = q.s * sc;
      el.style.width = w + 'px'; el.style.height = h + 'px';
      el.style.transform = `translate(${(q.x - w / 2).toFixed(1)}px,${(q.y - h + L.cs * 0.42 * q.s).toFixed(1)}px) scale(${s.toFixed(3)})`;
      el.style.zIndex = String(Math.round(q.y * 2) + (c === animC && i === animI ? 500 : 0));
    });
  }

  function marks(moves) {
    const G = g(); const c = cur().c;
    root.querySelectorAll('.ld-pw').forEach((el) => { el.classList.toggle('mv', el.dataset.c === c && moves.includes(+el.dataset.i)); });
  }

  function refreshPanels() {
    if (!root || view !== 'game') return;
    const G = g();
    root.querySelectorAll('.ld-pan').forEach((el) => {
      const c = el.dataset.seat; const pl = G.players.find((p) => p.c === c); if (!pl) return;
      el.classList.toggle('on', cur().c === c && G.phase !== 'over');
      const home = G.pw[c].filter((p) => p === 56).length; const rk = G.rank.indexOf(c);
      const sm = el.querySelector('small'); if (sm) sm.textContent = rk >= 0 ? '🏆 ' + MR(rk + 1) + ' क्रमांक' : '🏠 ' + MR(home) + '/४ घरी';
    });
    // फासा सध्याच्या खेळाडूच्या जागी
    const die = root.querySelector('#ldDie'), slot = root.querySelector(`.ld-pan[data-seat="${cur().c}"] .ld-dslot`);
    if (die && slot) {
      const r = slot.getBoundingClientRect(), rr = (die.offsetParent || root).getBoundingClientRect();
      die.style.left = (r.left - rr.left + r.width / 2) + 'px'; die.style.top = (r.top - rr.top + r.height / 2) + 'px';
      die.classList.toggle('wait', G.phase === 'roll' && !cur().bot);
      die.style.setProperty('--c', HEX[cur().c][1]);
    }
  }
  function say(t) { if (!g()) return; g().msg = t; const m = root && root.querySelector('#ldMsg'); if (m) m.innerHTML = t; }
  function showDie(n, rolling) {
    const cube = root && root.querySelector('#ldCube'); if (!cube) return;
    if (rolling) { cube.classList.remove('land'); void cube.offsetWidth; cube.classList.add('spin'); return; }
    cube.classList.remove('spin'); cube.style.transform = `rotateX(-22deg) rotateY(24deg) ${ROT[n || 1]}`; cube.classList.add('land');
  }
  function bubble(c, text) {
    if (!root) return; const pan = root.querySelector(`.ld-pan[data-seat="${c}"]`); if (!pan) return;
    const r = pan.getBoundingClientRect(), rr = root.getBoundingClientRect();
    const b = document.createElement('div'); b.className = 'ld-bub' + (c === 'g' || c === 'b' ? ' rt' : ''); b.textContent = text;
    b.style.top = (r.top - rr.top - 8) + 'px'; b.style[c === 'g' || c === 'b' ? 'right' : 'left'] = (c === 'g' || c === 'b' ? rr.right - r.right + 14 : r.left - rr.left + 14) + 'px';
    root.appendChild(b); setTimeout(() => b.remove(), 1700);
  }
  function botSay(pl, list) { if (pl && pl.bot && Math.random() < 0.7) later(() => bubble(pl.c, list[Math.floor(Math.random() * list.length)]), 350); }
  function fx(text, cls) {
    const box = root && root.querySelector('#ldFx'); if (!box) return;
    const d = document.createElement('div'); d.className = 'ld-pop ' + (cls || ''); d.textContent = text; box.appendChild(d);
    setTimeout(() => d.remove(), 1400);
  }

  function render() {
    if (!root) return;
    clearT();
    if (view === 'game' && g()) {
      root.innerHTML = shell(gameHtml());
      layout(); refreshPanels(); say(g().msg || '');
      if (g().dice) showDie(g().dice); else showDie(1);
      hookAvatar();
      resume();
    } else if (view === 'result' && g()) {
      root.innerHTML = shell(resultHtml()); hookAvatar();
    } else {
      view = 'setup'; root.innerHTML = shell(setupHtml());
    }
  }
  function hookAvatar() {
    const av = localStorage.getItem('titvi_avatar_media_v1');
    if (av && window.TitviMedia) window.TitviMedia.url(av).then((u) => { if (u && root) root.querySelectorAll('img[data-me="1"]').forEach((i) => { i.src = u; }); }).catch(() => {});
  }

  // ---------- सेटअप ----------
  function setupHtml() {
    const s = ST.set; const G = ST.game;
    const resume = G && G.phase !== 'over' ? `<button class="ld-cb or" onclick="LD.cont()">${I('mu/b_play', 30)}<span>चालू डाव पुढे खेळा<small>${G.players.map((p) => esc(p.name)).join(' • ')}</small></span></button>` : '';
    const mode = (k, ic, t, sub, cls, lock) => `<button class="ld-cb ${cls}${s.mode === k ? ' sel' : ''}${lock ? ' lock' : ''}" onclick="LD.set('mode','${k}')"><span class="ic">${I(ic, 40)}</span><span>${t}<small>${sub}</small></span>${s.mode === k ? '<em class="ok">✓</em>' : ''}${lock ? '<em class="soon">लवकरच</em>' : ''}</button>`;
    const pins = (n) => `<span class="ld-pins">${seatsFor(n, s.me).map((c) => `<span class="pin">${pawnSvg(c)}</span>`).join('')}</span>`;
    const names = s.mode === 'pass' ? `<div class="ld-lbl">खेळाडूंची नावं</div><div class="ld-names">${seatsFor(s.n, s.me).map((c, i) => `<label style="--c:${HEX[c][1]}"><span class="pin">${pawnSvg(c)}</span><input maxlength="14" value="${esc(i === 0 ? (s.names[0] || myName()) : (s.names[i] || 'खेळाडू ' + MR(i + 1)))}" oninput="LD.name(${i},this.value)" aria-label="${CN[c]} खेळाडूचं नाव"></label>`).join('')}</div>` : '';
    return `<div class="ld-setup"><div class="ld-card"><div class="ld-rib"><svg viewBox="0 0 300 70" preserveAspectRatio="none"><path d="M18 22h22v38H0l12-19z" fill="#9f1239"/><path d="M282 22h-22v38h40l-12-19z" fill="#9f1239"/><path d="M30 8h240v46H30z" fill="#e11d48"/><path d="M30 8h240v12H30z" fill="#fff" opacity=".25"/></svg><b>लुडो</b></div>
${resume}<div class="ld-lbl">कसं खेळायचं?</div>
${mode('bot', 'b_robot', 'टिटवी सोबत', 'इंटरनेटशिवाय • टिटवी, मैना, पोपट', 'pu')}
${mode('pass', 'b_pass', 'एकाच फोनवर', 'घरच्यांसोबत, फोन एकमेकांना देत', 'or')}
${mode('online', 'b_online', 'ऑनलाइन मित्रांसोबत', 'वेगवेगळ्या फोनवरून लाईव्ह', 'bl', true)}
<div class="ld-lbl">किती जण?</div><div class="ld-seg">${[2, 3, 4].map((n) => `<button class="ld-opt${s.n === n ? ' sel' : ''}" onclick="LD.set('n',${n})">${pins(n)}<b>${MR(n)} जण</b></button>`).join('')}</div>
<div class="ld-lbl">तुमचा रंग</div><div class="ld-seg">${SEATS.map((c) => `<button class="ld-opt col${s.me === c ? ' sel' : ''}" style="--c:${HEX[c][1]}" onclick="LD.set('me','${c}')"><span class="pin big">${pawnSvg(c)}</span></button>`).join('')}</div>
${s.mode === 'bot' ? `<div class="ld-lbl">अवघडपणा</div><div class="ld-seg">${[['easy', 'सोपं', 1], ['mid', 'मध्यम', 2], ['hard', 'कठीण', 3]].map(([k, t, n]) => `<button class="ld-opt lv${s.lvl === k ? ' sel' : ''}" onclick="LD.set('lvl','${k}')"><span>${'⭐'.repeat(n)}</span><b>${t}</b></button>`).join('')}</div>` : ''}
${names}<button class="ld-cb gr big" onclick="LD.start()">${I('mu/b_play', 34)}<span>खेळा!</span></button>
<p class="ld-foot">सगळं फोनमध्येच चालतं — इंटरनेट लागत नाही</p></div></div>`;
  }

  // ---------- निकाल ----------
  function trophySvg() {
    return `<svg viewBox="0 0 200 200" width="160" height="160" class="ld-tro"><defs><linearGradient id="ldTg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#fbbf24"/><stop offset="1" stop-color="#b45309"/></linearGradient>
<linearGradient id="ldTb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d97706"/><stop offset="1" stop-color="#7c2d12"/></linearGradient><radialGradient id="ldTs" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffbeb"/><stop offset="1" stop-color="#f59e0b"/></radialGradient></defs>
<path d="M58 32h84v46a42 42 0 0 1-84 0z" fill="url(#ldTg)"/><path d="M58 44H34c0 30 12 46 30 50M142 44h24c0 30-12 46-30 50" fill="none" stroke="url(#ldTg)" stroke-width="10" stroke-linecap="round"/>
<rect x="90" y="118" width="20" height="24" fill="#d97706"/><path d="M70 140h60l8 16H62z" fill="url(#ldTg)"/><rect x="56" y="156" width="88" height="22" rx="6" fill="url(#ldTb)"/>
<circle cx="100" cy="70" r="22" fill="url(#ldTs)" stroke="#fde68a" stroke-width="3"/>${star(100, 70, 15, 6.5, '#f59e0b')}<path d="M70 42c-2 20 0 34 8 46" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".55"/></svg>`;
  }
  function resultHtml() {
    const G = g(); const R = G.rank;
    const coin = [100, 50, 25, 0]; const med = ['gold', 'silver', 'bronze', 'plain'];
    const winner = G.players.find((p) => p.c === R[0]);
    const iWon = winner && winner.me;
    const rows = R.map((c, i) => {
      const pl = G.players.find((p) => p.c === c);
      return `<div class="ld-rk r${i}"><span class="med ${med[i]}">${i === 0 ? '<i class="crown">👑</i>' : ''}${MR(i + 1)}</span><span class="pin big">${pawnSvg(c)}</span><span class="nm"><b>${esc(pl.name)}</b>${i === 0 ? '<small>विजेता</small>' : ''}</span>${coin[i] ? `<span class="rw">${I('b_trophy', 30)}+${MR(coin[i])}${I('b_coin', 24)}</span>` : ''}</div>`;
    }).join('');
    const sub = G.mode === 'bot' ? (iWon ? 'अभिनंदन! तुम्ही जिंकलात!' : `${esc(winner ? winner.name : '')} जिंकले — पुढच्या वेळी नक्की!`) : `अभिनंदन ${esc(winner ? winner.name : '')}!`;
    const CC = ['#fde047', '#f472b6', '#60a5fa', '#4ade80', '#fb923c', '#ffffff', '#c084fc'];
    let seed = 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const conf = Array.from({ length: 44 }, () => `<i style="left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 70).toFixed(1)}%;background:${CC[Math.floor(rnd() * CC.length)]};transform:rotate(${Math.floor(rnd() * 180)}deg);width:${6 + Math.floor(rnd() * 6)}px;height:${10 + Math.floor(rnd() * 10)}px;animation-delay:-${(rnd() * 3).toFixed(2)}s"></i>`).join('');
    return `<div class="ld-res"><div class="ld-rays"></div><div class="ld-conf">${conf}</div>
<div class="ld-fly f1">${pawnSvg('r')}</div><div class="ld-fly f2">${pawnSvg('g')}</div><div class="ld-fly f3">${pawnSvg('y')}</div><div class="ld-fly f4">${pawnSvg('b')}</div>
${trophySvg()}<div class="ld-win">${iWon || G.mode !== 'bot' ? 'विजेता!' : 'डाव संपला!'}</div><div class="ld-sub">★ ${sub} ★</div>
<div class="ld-rank"><div class="ld-rh">क्रमवारी</div>${rows}</div>
<div class="ld-btns"><button class="ld-cb gr" onclick="LD.home()">${I('nw/n_house', 30)}<span>मुख्यपृष्ठ</span></button><button class="ld-cb or" onclick="LD.again()">${I('b_restart', 30)}<span>पुन्हा खेळा</span></button></div>
<button class="ld-cb pu share" onclick="LD.share()">${I('mu/b_share', 26)}<span>निकाल शेअर करा</span></button>
<p class="ld-foot">टिटवी गेम्स • महाराष्ट्रासाठी</p></div>`;
  }

  // ---------- खेळाचा प्रवाह ----------
  function resume() {
    const G = g(); if (!G || G.phase === 'over') return;
    if (G.phase === 'busy') G.phase = G.dice && legal(G, cur().c, G.dice).length ? 'move' : 'roll';
    if (G.phase === 'move') afterRoll(G.dice, true);
    else turnStart();
  }
  function turnStart() {
    const G = g(); G.phase = 'roll'; G.dice = null; refreshPanels(); marks([]);
    if (cur().bot) { say(`${of(cur())} पाळी…`); later(() => doRoll(), 600); }
    else say(G.mode === 'bot' ? 'तुमची पाळी — फासा टॅप करा 🎲' : `<b style="color:${HEX[cur().c][0]}">${esc(cur().name)}</b> — तुमची पाळी, फासा टॅप करा 🎲`);
    save();
  }
  function doRoll() {
    const G = g(); if (!G || G.phase !== 'roll') return;
    G.phase = 'busy'; refreshPanels();
    const d = 1 + Math.floor(Math.random() * 6);
    SND.roll(); showDie(0, true);
    later(() => { showDie(d); G.dice = d; afterRoll(d); }, 620);
  }
  function afterRoll(d, resumed) {
    const G = g(); const pl = cur();
    if (!resumed) {
      if (d === 6) { G.sixes++; G.sixCount[pl.c] = (G.sixCount[pl.c] || 0) + 1; } else G.sixes = 0;
      if (G.sixes === 3) { say('तीन वेळा सहा — पाळी गेली 😮'); G.sixes = 0; later(nextTurn, 1100); return; }
      if (d === 6) SND.six();
    }
    const mv = legal(G, pl.c, d);
    if (!mv.length) {
      say(d === 6 ? 'सहा! पण हलवता येईल अशी सोंगटी नाही — पुन्हा टाका' : 'हलवता येईल अशी सोंगटी नाही');
      later(() => { if (d === 6) turnStart(); else nextTurn(); }, 750); return;
    }
    G.phase = 'move'; save();
    if (pl.bot) { marks([]); later(() => doMove(botPick(G, pl.c, d, mv, G.lvl)), 440); return; }
    marks(mv);
    const same = mv.every((i) => G.pw[pl.c][i] === G.pw[pl.c][mv[0]]);
    if (ST.set.auto && (mv.length === 1 || (same && G.pw[pl.c][mv[0]] === -1))) { say(d === 6 ? 'सहा! 🎉' : `फासा: ${MR(d)}`); later(() => doMove(mv[0]), 420); }
    else say(d === 6 ? 'सहा! 🎉 चमकणारी सोंगटी निवडा' : `फासा: ${MR(d)} — चमकणारी सोंगटी निवडा`);
  }
  function doMove(i) {
    const G = g(); if (!G || G.phase !== 'move') return;
    const pl = cur(), c = pl.c, d = G.dice, from = G.pw[c][i];
    if (!legal(G, c, d).includes(i)) return;
    G.phase = 'busy'; marks([]);
    const path = from === -1 ? [0] : Array.from({ length: d }, (_, k) => from + k + 1);
    const step = (k) => {
      G.pw[c][i] = path[k]; layout(c, i); SND.step();
      if (k + 1 < path.length) later(() => step(k + 1), 155);
      else later(() => land(i, from), 180);
    };
    step(0);
  }
  function land(i, from) {
    const G = g(); const pl = cur(), c = pl.c, p = G.pw[c][i];
    const vic = victims(G, c, p);
    let extra = G.dice === 6;
    if (vic.length) {
      vic.forEach(([oc, j]) => { G.pw[oc][j] = -1; });
      G.caps[c] = (G.caps[c] || 0) + vic.length;
      const op = G.players.find((x) => x.c === vic[0][0]);
      SND.cap(); fx('💥 मारली!', 'cap'); say(`${by(pl)} ${of(op)} सोंगटी मारली! 💥`);
      botSay(op, ['😡', 'अरे रे! 😮', 'बघतोच आता!', '😭']); botSay(pl, ['😂', 'हा हा! 😎', 'घ्या! 💪']);
      extra = true; layout();
    }
    if (p === 56) {
      SND.home(); fx('🏠 घरी!', 'home'); say(`${of(pl)} सोंगटी घरी पोहोचली! 🏠`); extra = true; botSay(pl, ['🎉', 'घरी पोहोचले! 🏠', '😎']);
      if (done(G, c) && !G.rank.includes(c)) { G.rank.push(c); extra = false; fx('🏆 ' + MR(G.rank.length) + ' क्रमांक!', 'home'); }
    }
    refreshPanels();
    if (checkOver()) return;
    save();
    if (extra && !done(G, c)) { if (!vic.length && p !== 56) say(`सहा! ${of(pl)} पुन्हा पाळी`); later(turnStart, vic.length || p === 56 ? 1000 : 600); }
    else later(nextTurn, vic.length || p === 56 ? 1000 : 450);
  }
  function checkOver() {
    const G = g();
    const left = G.players.filter((p) => !G.rank.includes(p.c));
    const humanDone = G.mode === 'bot' && G.players.some((p) => p.me && G.rank.includes(p.c));
    if (left.length <= 1 || humanDone) {
      left.sort((a, b) => progress(G, b.c) - progress(G, a.c)).forEach((p) => G.rank.push(p.c));
      G.phase = 'over'; save(); refreshPanels();
      const w = G.players.find((p) => p.c === G.rank[0]);
      say(`🏆 ${esc(w.name)} जिंकले!`);
      // नाणी व आकडे
      try {
        const me = G.players.findIndex((p) => p.me); const myRank = me >= 0 ? G.rank.indexOf(G.players[me].c) : -1;
        if (window.GM && GM.D) {
          GM.D.coins = (GM.D.coins || 0) + ([100, 50, 25, 0][myRank] || 0);
          const s = (GM.D.stats.ludo = GM.D.stats.ludo || { w: 0, l: 0, d: 0 }); if (myRank === 0) s.w++; else s.l++;
          if (GM.save) GM.save();
        }
      } catch (e) {}
      later(() => { SND.win(); view = 'result'; render(); }, 1300);
      return true;
    }
    return false;
  }
  function nextTurn() {
    const G = g(); if (!G || G.phase === 'over') return;
    G.sixes = 0;
    let n = 0;
    do { G.turn = (G.turn + 1) % G.players.length; n++; } while (G.rank.includes(cur().c) && n < 8);
    turnStart();
  }

  // ---------- सार्वजनिक ----------
  function mount() {
    if (root) return;
    root = document.createElement('div'); root.id = 'ldRoot'; root.className = 'ld';
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'लुडो');
    document.body.appendChild(root); document.body.classList.add('ld-open');
    window.addEventListener('resize', onResize);
  }
  let rzT = 0;
  function onResize() { clearTimeout(rzT); rzT = setTimeout(() => { if (root && view === 'game') { const keep = g(); if (keep) { root.querySelector('.ld-main').innerHTML = gameHtml(); layout(); refreshPanels(); say(keep.msg || ''); showDie(keep.dice || 1); hookAvatar(); } } }, 150); }
  LD.open = () => { if (!root) load(); mount(); view = 'setup'; render(); };
  LD.close = () => { clearT(); if (!root) return false; window.removeEventListener('resize', onResize); root.remove(); root = null; document.body.classList.remove('ld-open'); save(); if (window.GM && GM.render && GM.S && GM.S.view === 'hub') GM.render(); return true; };
  LD.back = () => {
    if (!root) return false;
    if (document.getElementById('ldSheet')) { document.getElementById('ldSheet').remove(); return true; }
    if (view === 'game') { clearT(); save(); view = 'setup'; render(); toast('डाव जतन केला — नंतर पुढे खेळा'); return true; }
    return LD.close();
  };
  LD.set = (k, v) => {
    if (k === 'mode' && v === 'online') { toast('ऑनलाइन खेळ सर्व्हर जोडल्यावर सुरू होईल — तोपर्यंत टिटवी सोबत किंवा एकाच फोनवर खेळा'); return; }
    ST.set[k] = v; save(); const sc = root.querySelector('.ld-setup'); const top = sc ? sc.scrollTop : 0; render(); const n = root.querySelector('.ld-setup'); if (n) n.scrollTop = top;
  };
  LD.name = (i, v) => { ST.set.names[i] = String(v).slice(0, 14); save(); };
  LD.start = () => { ac(); newGame(); view = 'game'; render(); };
  LD.cont = () => { ac(); view = 'game'; render(); };
  LD.again = () => { ac(); newGame(); view = 'game'; render(); };
  LD.home = () => { ST.game = null; save(); LD.close(); };
  LD.roll = (c) => { const G = g(); if (!G || view !== 'game') return; if (G.phase !== 'roll' || cur().bot || (c && c !== cur().c)) return; ac(); doRoll(); };
  LD.pick = (c, i) => { const G = g(); if (!G || G.phase !== 'move' || cur().bot || cur().c !== c) return; if (!legal(G, c, G.dice).includes(i)) return; doMove(i); };
  LD.react = (e) => { const G = g(); if (!G || view !== 'game') return; const me = G.mode === 'bot' ? G.players.find((p) => p.me) : cur(); if (me) bubble(me.c, e); tone(880, 0.06, 'triangle', 0.06); };
  LD.sound = () => { ST.set.sound = !ST.set.sound; save(); const im = root && root.querySelector('.ld-top .bl img'); if (im) im.style.cssText += ST.set.sound ? ';opacity:1;filter:none' : ';opacity:.35;filter:grayscale(1)'; toast(ST.set.sound ? 'आवाज चालू' : 'आवाज बंद'); };
  LD.menu = () => {
    if (!root) return; const old = document.getElementById('ldSheet'); if (old) { old.remove(); return; }
    const sh = document.createElement('div'); sh.id = 'ldSheet'; sh.className = 'ld-sheet'; sh.onclick = (e) => { if (e.target === sh) sh.remove(); };
    sh.innerHTML = `<div class="ld-sbox"><div class="ld-rh">लुडो • मेनू</div>
${view === 'game' ? `<button class="ld-cb or" onclick="document.getElementById('ldSheet').remove();LD.again()">${I('b_restart', 30)}<span>नवीन डाव</span></button>` : ''}
<button class="ld-cb pu" onclick="LD.auto()">${I('b_dice', 30)}<span>एकच चाल असेल तर आपोआप<small>${ST.set.auto ? 'चालू' : 'बंद'}</small></span></button>
<div class="ld-rules"><b>नियम</b><ul><li>सोंगटी बाहेर काढायला ६ पडावे लागतात.</li><li>६ पडले, सोंगटी मारली किंवा घरी पोहोचली की पुन्हा पाळी.</li><li>सलग तीन वेळा ६ पडले तर पाळी जाते.</li><li>⭐ घरांवर आणि एका घरावर एकाच रंगाच्या दोन सोंगट्या असतील तर त्या मारता येत नाहीत.</li><li>घरी पोहोचायला नेमका आकडा पडावा लागतो. चारही सोंगट्या आधी घरी नेणारा जिंकतो.</li></ul></div>
<button class="ld-cb gr" onclick="document.getElementById('ldSheet').remove()">${I('mu/b_play', 28)}<span>ठीक आहे</span></button></div>`;
    root.appendChild(sh);
  };
  LD.auto = () => { ST.set.auto = !ST.set.auto; save(); const s = document.querySelector('#ldSheet .pu small'); if (s) s.textContent = ST.set.auto ? 'चालू' : 'बंद'; };
  LD.share = () => {
    const G = g(); if (!G) return;
    const txt = '🎲 टिटवी लुडो निकाल\n' + G.rank.map((c, i) => `${['🥇', '🥈', '🥉', '4️⃣'][i]} ${G.players.find((p) => p.c === c).name}`).join('\n') + '\nटिटवीवर खेळा!';
    if (navigator.share) navigator.share({ text: txt }).catch(() => {});
    else if (window.titviSendToChat) { const list = window.titviChatList ? window.titviChatList() : []; if (list[0]) { window.titviSendToChat(list[0].id, txt); toast('निकाल ' + list[0].name + ' यांना पाठवला'); } }
    else { try { navigator.clipboard.writeText(txt); toast('निकाल कॉपी केला'); } catch (e) {} }
  };
  window.ldHandleBack = () => (root ? LD.back() : false);
  LD._result = () => { const G = g(); if (!G) return; G.players.forEach((p) => { if (!G.rank.includes(p.c)) G.rank.push(p.c); }); G.phase = 'over'; view = 'result'; render(); };
  LD._state = () => ST;

  // चाचणीसाठी: बॉट्सचा पूर्ण डाव ॲनिमेशनशिवाय
  LD._sim = (n = 4, lvl = 'mid', maxT = 4000) => {
    const save0 = ST.game; const s0 = Object.assign({}, ST.set);
    ST.set.n = n; ST.set.mode = 'pass'; newGame();
    const G = ST.game; G.players.forEach((p) => { p.bot = true; }); let turns = 0, caps = 0, sixes3 = 0;
    while (G.rank.length < G.players.length - 1 && turns < maxT) {
      turns++; const pl = G.players[G.turn]; let again = true, six = 0;
      while (again) {
        again = false; const d = 1 + Math.floor(Math.random() * 6); if (d === 6) six++; else six = 0;
        if (six === 3) { sixes3++; break; }
        const mv = legal(G, pl.c, d);
        if (!mv.length) { again = d === 6; continue; }
        const i = botPick(G, pl.c, d, mv, lvl); const np = target(G.pw[pl.c][i], d);
        if (np > 56 || (G.pw[pl.c][i] === -1 && d !== 6)) throw new Error('बेकायदा चाल');
        G.pw[pl.c][i] = np; const v = victims(G, pl.c, np); v.forEach(([oc, j]) => { G.pw[oc][j] = -1; }); caps += v.length;
        if (np === 56 && done(G, pl.c)) { G.rank.push(pl.c); break; }
        again = d === 6 || v.length > 0 || np === 56;
      }
      let k = 0; do { G.turn = (G.turn + 1) % G.players.length; k++; } while (G.rank.includes(G.players[G.turn].c) && k < 8);
    }
    const out = { turns, caps, sixes3, rank: G.rank.slice(), pw: JSON.parse(JSON.stringify(G.pw)) };
    ST.game = save0; ST.set = s0; save();
    return out;
  };
})();

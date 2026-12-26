// टिटवी लुडो — खऱ्या गेमसारखा: ३D तिरका बोर्ड, उभ्या सोंगट्या, खरा फासा
// १ ते ६ खेळाडू: २–४ साठी चौकोनी बोर्ड, ५–६ साठी षटकोनी बोर्ड; माणसं व टिटवी (बॉट्स) मिसळून
(() => {
  const LD = (window.LD = {});
  const KEY = 'titvi_ludo_v1';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const PH = (n) => (n.startsWith('av-') ? './img/' + n + '.png' : n.includes('/') ? './img/' + n + '.webp' : './img/gm/' + n + '.webp');
  const I = (n, s, st) => `<img class="ld-i" src="${PH(n)}" alt="" draggable="false" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : 0);

  // ---------- रंग ----------
  const COL4 = ['r', 'g', 'b', 'y'];
  const COL6 = ['r', 'g', 'o', 'b', 'y', 'p'];
  const CN = { r: 'लाल', g: 'हिरव्या', b: 'निळ्या', y: 'पिवळ्या', o: 'नारंगी', p: 'जांभळ्या' };
  const HEX = { r: ['#ff8080', '#e5232f', '#8f0f17'], g: ['#7cf08a', '#17a84a', '#0b5d27'], b: ['#7ab8ff', '#1f63e6', '#0f2f7a'], y: ['#ffe680', '#f5b400', '#9a6a00'],
    o: ['#ffc38a', '#f97316', '#9a3412'], p: ['#e2b8ff', '#a43ff2', '#5b168a'] };
  const BOTS = ['टिटवी', 'मैना', 'पोपट', 'कोकिळा', 'मोर'];

  // ---------- बोर्डची भूमिती (बोर्ड-एककात, मध्य = ०,०) ----------
  const TRACK4 = [[6, 1], [6, 2], [6, 3], [6, 4], [6, 5], [5, 6], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6], [0, 7], [0, 8], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8],
    [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14], [7, 14], [8, 14], [8, 13], [8, 12], [8, 11], [8, 10], [8, 9], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8],
    [14, 7], [14, 6], [13, 6], [12, 6], [11, 6], [10, 6], [9, 6], [8, 5], [8, 4], [8, 3], [8, 2], [8, 1], [8, 0], [7, 0], [6, 0]];
  const HOME4 = { r: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]], g: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7]], b: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9]], y: [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7]] };
  const BASE4 = { r: [0, 0], g: [0, 9], b: [9, 9], y: [9, 0] };
  const SLOT4 = [[2, 2], [2, 4], [4, 2], [4, 4]];
  const FIN4 = { r: [7.5, 6.55], g: [6.55, 7.5], b: [7.5, 8.45], y: [8.45, 7.5] };
  const BOARDS = {};
  function board(N) {
    if (BOARDS[N]) return BOARDS[N];
    const B = { N, TL: 13 * N, cols: N === 4 ? COL4 : COL6, start: {}, home: {}, base: {}, fin: {}, baseC: {}, arm: {} };
    B.LAST = B.TL - 2; B.FINP = B.TL + 4;
    if (N === 4) {
      const P = (r, c) => [c + 0.5 - 7.5, r + 0.5 - 7.5];
      B.track = TRACK4.map(([r, c]) => P(r, c));
      COL4.forEach((c, k) => {
        B.start[c] = 13 * k; B.home[c] = HOME4[c].map(([r, cc]) => P(r, cc));
        B.base[c] = SLOT4.map(([dr, dc]) => [BASE4[c][1] + dc - 7.5, BASE4[c][0] + dr - 7.5]);
        B.baseC[c] = [BASE4[c][1] + 3 - 7.5, BASE4[c][0] + 3 - 7.5];
        const f = FIN4[c]; B.fin[c] = [[-0.25, -0.25], [-0.25, 0.25], [0.25, -0.25], [0.25, 0.25]].map(([a, b]) => [f[1] - 7.5 + b * 0.5, f[0] - 7.5 + a * 0.5]);
      });
      B.span = 8; B.ymin = -8; B.ymax = 8;
    } else {
      const d0 = 1.5 / Math.tan(Math.PI / 6);
      const ang = (k) => Math.PI + k * Math.PI / 3;
      const vec = (k) => { const a = ang(k); return { e: [Math.cos(a), Math.sin(a)], n: [-Math.sin(a), Math.cos(a)] }; };
      const cell = (k, col, rft) => { const { e, n } = vec(k); const d = d0 + (5 - rft) + 0.5; return [e[0] * d + n[0] * col, e[1] * d + n[1] * col]; };
      const armSeq = (k) => [5, 4, 3, 2, 1, 0].map((r) => cell(k, -1, r)).concat([cell(k, 0, 0)], [0, 1, 2, 3, 4, 5].map((r) => cell(k, 1, r)));
      B.track = [1, 2, 3, 4, 5].map((r) => cell(0, 1, r));
      for (let k = 1; k < 6; k++) B.track = B.track.concat(armSeq(k));
      B.track = B.track.concat([5, 4, 3, 2, 1, 0].map((r) => cell(0, -1, r)), [cell(0, 0, 0)], [cell(0, 1, 0)]);
      const rc = 7.25, rad = 2.15;
      COL6.forEach((c, k) => {
        B.start[c] = 13 * k; B.home[c] = [1, 2, 3, 4, 5].map((r) => cell(k, 0, r));
        const a = ang(k) + Math.PI / 6; const bc = [Math.cos(a) * rc, Math.sin(a) * rc]; B.baseC[c] = bc;
        B.base[c] = [[-0.62, -0.62], [0.62, -0.62], [-0.62, 0.62], [0.62, 0.62]].map(([x, y]) => [bc[0] + x * 1.15, bc[1] + y * 1.15]);
        const { e, n } = vec(k); B.fin[c] = [[0.9, -0.42], [0.9, 0.42], [1.55, -0.32], [1.55, 0.32]].map(([d, s]) => [e[0] * d + n[0] * s, e[1] * d + n[1] * s]);
        B.arm[c] = { k, e, n };
      });
      B.cell = cell; B.d0 = d0; B.rc = rc; B.rad = rad;
      B.Rv = 10.9; B.span = 11.3; B.ymin = -B.Rv * Math.sqrt(3) / 2 - 0.4; B.ymax = -B.ymin;
    }
    B.safe = new Set(); B.cols.forEach((c) => { B.safe.add(B.start[c]); B.safe.add((B.start[c] + 8) % B.TL); });
    B.idx = (c, p) => (B.start[c] + p) % B.TL;
    B.pos = (c, i, p) => (p === -1 ? B.base[c][i] : p === B.FINP ? B.fin[c][i] : p > B.LAST ? B.home[c][p - B.LAST - 1] : B.track[B.idx(c, p)]);
    BOARDS[N] = B; return B;
  }

  // ---------- सेटिंग व जतन ----------
  const DEFSET = { n: 4, h: 1, me: 'r', lvl: 'mid', names: ['', 'खेळाडू २', 'खेळाडू ३', 'खेळाडू ४', 'खेळाडू ५', 'खेळाडू ६'], sound: true, auto: true };
  let ST = { set: Object.assign({}, DEFSET), game: null };
  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      ST = { set: Object.assign({}, DEFSET, (s && s.set) || {}), game: (s && s.game) || null };
      if (s && s.set && s.set.mode && s.set.h === undefined) ST.set.h = s.set.mode === 'pass' ? ST.set.n : 1;
      ST.set.names = Object.assign([], DEFSET.names, ST.set.names || []);
      if (ST.game && !ST.game.N) ST.game.N = 4;
      if (ST.game && ST.game.h === undefined) ST.game.h = ST.game.mode === 'bot' ? 1 : ST.game.players.length;
    } catch (e) {}
  };
  load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} };
  const myName = () => { try { return (localStorage.getItem('titvi_profile_name_v1') || '').trim() || 'तुम्ही'; } catch (e) { return 'तुम्ही'; } };
  const modeOf = (s) => (s.h <= 1 ? 'bot' : s.h >= s.n ? 'pass' : 'mix');

  // ---------- आवाज ----------
  let AC = null;
  const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume(); return AC; };
  function tone(f, t = 0.08, type = 'sine', vol = 0.12, delay = 0, slide = 0) {
    if (!ST.set.sound) return; const a = ac(); if (!a) return;
    const o = a.createOscillator(), gn = a.createGain(), t0 = a.currentTime + delay;
    o.type = type; o.frequency.setValueAtTime(f, t0); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t0 + t);
    gn.gain.setValueAtTime(vol, t0); gn.gain.exponentialRampToValueAtTime(0.001, t0 + t);
    o.connect(gn); gn.connect(a.destination); o.start(t0); o.stop(t0 + t + 0.02);
  }
  const SND = {
    roll: () => { for (let i = 0; i < 6; i++) tone(180 + Math.random() * 260, 0.05, 'square', 0.05, i * 0.07); },
    step: () => tone(660 + Math.random() * 60, 0.05, 'triangle', 0.08),
    cap: () => { tone(520, 0.35, 'sawtooth', 0.09, 0, 120); if (navigator.vibrate) try { navigator.vibrate([40, 30, 60]); } catch (e) {} },
    home: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'triangle', 0.1, i * 0.09)),
    six: () => [784, 988].forEach((f, i) => tone(f, 0.1, 'triangle', 0.09, i * 0.08)),
    turn: () => tone(740, 0.09, 'sine', 0.07),
    win: () => [523, 659, 784, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.11, i * 0.13))
  };

  // ---------- टाइमर ----------
  let timers = [];
  const later = (fn, ms) => { const t = setTimeout(() => { timers = timers.filter((x) => x !== t); fn(); }, ms); timers.push(t); return t; };
  const clearT = () => { timers.forEach(clearTimeout); timers = []; };

  // ---------- नियम (शुद्ध फंक्शन्स) ----------
  const target = (p, d) => (p === -1 ? 0 : p + d);
  function legal(G, c, d) {
    const B = board(G.N); const out = [];
    G.pw[c].forEach((p, i) => { if (p === -1 ? d === 6 : p < B.FINP && p + d <= B.FINP) out.push(i); });
    return out;
  }
  // एका घरावर एकाच रंगाच्या २+ सोंगट्या = जोडी, ती मारता येत नाही
  function victims(G, c, np) {
    const B = board(G.N);
    if (np < 0 || np > B.LAST) return [];
    const idx = B.idx(c, np); if (B.safe.has(idx)) return [];
    const out = [];
    G.players.forEach((pl) => {
      if (pl.c === c) return;
      const here = [];
      G.pw[pl.c].forEach((q, j) => { if (q >= 0 && q <= B.LAST && B.idx(pl.c, q) === idx) here.push([pl.c, j]); });
      if (here.length === 1) out.push(here[0]);
    });
    return out;
  }
  const done = (G, c) => G.pw[c].every((p) => p === board(G.N).FINP);
  const progress = (G, c) => G.pw[c].reduce((a, p) => a + Math.max(p, 0) + (p >= 0 ? 4 : 0), 0);
  function threatened(G, c, np) {
    const B = board(G.N);
    if (np < 0 || np > B.LAST) return false;
    const idx = B.idx(c, np); if (B.safe.has(idx)) return false;
    return G.players.some((pl) => pl.c !== c && G.pw[pl.c].some((q) => { if (q < 0 || q > B.LAST) return false; const k = (idx - B.idx(pl.c, q) + B.TL) % B.TL; return k >= 1 && k <= 6; }));
  }
  function botPick(G, c, d, moves, lvl) {
    const B = board(G.N);
    if (lvl === 'easy') { const cap = moves.find((i) => victims(G, c, target(G.pw[c][i], d)).length); return cap !== undefined && Math.random() < 0.6 ? cap : moves[Math.floor(Math.random() * moves.length)]; }
    let best = moves[0], bs = -1e9;
    moves.forEach((i) => {
      const p = G.pw[c][i], np = target(p, d);
      let s = np / 2;
      const v = victims(G, c, np);
      if (v.length) s += 100 + (lvl === 'hard' ? v.reduce((a, [oc, j]) => a + G.pw[oc][j], 0) : 0);
      if (np === B.FINP) s += 80;
      else if (np > B.LAST && p <= B.LAST) s += 40;
      if (p === -1) s += 60;
      if (np <= B.LAST && B.safe.has(B.idx(c, np))) s += 25;
      if (p >= 0 && threatened(G, c, p) && !threatened(G, c, np)) s += 35;
      if (threatened(G, c, np)) s -= lvl === 'hard' ? 60 : 40;
      if (s > bs) { bs = s; best = i; }
    });
    return best;
  }

  // ---------- नवा डाव ----------
  const boardFor = (n) => (n <= 4 ? 4 : 6);
  function seatsFor(n, me) {
    const N = boardFor(n), cols = board(N).cols;
    let k = cols.indexOf(me); if (k < 0) k = 0;
    const at = (x) => cols[(k + x) % N];
    if (N === 4) {
      if (n === 2) return [at(0), at(2)];
      if (n === 3) return [at(0), at(1), at(2)];
      return [0, 1, 2, 3].map(at);
    }
    if (n === 5) return [0, 1, 2, 3, 4].map(at);
    return [0, 1, 2, 3, 4, 5].map(at);
  }
  function newGame() {
    const s = ST.set; const n = Math.max(2, Math.min(6, s.n)); const h = Math.max(1, Math.min(n, s.h));
    const N = boardFor(n); const cols = seatsFor(n, s.me);
    let b = 0;
    const players = cols.map((c, i) => (i < h
      ? { c, name: i === 0 ? (h === 1 ? myName() : (s.names[0] || myName())) : (s.names[i] || 'खेळाडू ' + MR(i + 1)), me: i === 0, bot: false }
      : { c, name: BOTS[b++] || 'टिटवी', bot: true }));
    const order = board(N).cols;
    players.sort((a, z) => order.indexOf(a.c) - order.indexOf(z.c));
    const pw = {}; players.forEach((p) => { pw[p.c] = [-1, -1, -1, -1]; });
    const first = players.findIndex((p) => p.me);
    ST.game = { N, h, players, pw, turn: first < 0 ? 0 : first, dice: null, sixes: 0, phase: 'roll', rank: [], lvl: s.lvl, msg: '', t0: Date.now(), caps: {}, sixCount: {} };
    save();
  }

  // ---------- दृश्य ----------
  let root = null, view = 'setup', L = null;
  const g = () => ST.game;
  const cur = () => g().players[g().turn];
  const solo = () => g().h === 1;
  const of = (pl) => (pl.me && solo() ? 'तुमची' : esc(pl.name) + 'ची');
  const by = (pl) => (pl.me && solo() ? 'तुम्ही' : esc(pl.name) + 'ने');

  const BG = `<div class="ld-bg"></div><div class="ld-glow2"></div><svg class="ld-sil" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<g fill="#fff" opacity=".12"><path d="M0 610h22v-22h12v22h16v-34h10l6-10 6 10h10v34h16v-22h12v22h20v-40h8v-14h8v14h8v40h18v234H0z"/><rect x="74" y="520" width="3" height="40"/><path d="M77 520l26 8-26 9z" fill="#fb923c" opacity="1"/>
<path d="M300 640h90v204h-90z"/><path d="M318 640c0-40 12-70 27-96 15 26 27 56 27 96z"/><path d="M336 548c0-14 4-24 9-34 5 10 9 20 9 34z"/><rect x="343" y="500" width="4" height="16"/><path d="M347 500l16 5-16 6z" fill="#fb923c" opacity="1"/>
<path d="M280 700c0-18 6-30 14-42 8 12 14 24 14 42z"/></g>
<path d="M0 760q100-40 200-10t190-20v114H0z" fill="#2e1065" opacity=".55"/></svg>
<svg class="ld-sil top" viewBox="0 0 390 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g fill="#fff" opacity=".13">
<path d="M0 150h18v-16h10v16h14v-26h8l5-8 5 8h8v26h14v-16h10v16h16v-34h7v-12h7v12h7v34h14v50H0z"/><rect x="64" y="70" width="3" height="34"/>
<path d="M300 200v-40h10v-22c0-22 8-40 20-58 12 18 20 36 20 58v22h10v40z"/><path d="M322 82c0-10 3-18 8-26 5 8 8 16 8 26z"/><rect x="328" y="30" width="3" height="26"/>
<path d="M356 200v-26c0-12 4-22 10-30 6 8 10 18 10 30v26z"/><circle cx="40" cy="232" r="22"/><circle cx="18" cy="246" r="18"/></g>
<path d="M67 70l22 7-22 8z" fill="#fb923c" opacity=".85"/><path d="M331 30l18 6-18 6z" fill="#fb923c" opacity=".85"/></svg>
<div class="ld-stars">${Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 37 + 11) % 100}%;top:${(i * 53 + 7) % 96}%;animation-delay:-${(i * 0.37 % 3).toFixed(2)}s;--s:${(0.5 + (i % 4) * 0.25).toFixed(2)}"></i>`).join('')}</div>`;

  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>` + Object.keys(HEX).map((c) => {
    const [a, m, d] = HEX[c];
    return `<linearGradient id="ldL${c}" x1="0" x2="1"><stop offset="0" stop-color="${d}"/><stop offset=".3" stop-color="${a}"/><stop offset=".62" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></linearGradient>
<radialGradient id="ldR${c}" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="${a}"/><stop offset=".68" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></radialGradient>
<linearGradient id="ldQ${c}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${m}"/></linearGradient>
<symbol id="ldP${c}" viewBox="0 0 40 64"><ellipse cx="20" cy="59.5" rx="17" ry="4.4" fill="#000" opacity=".3"/>
<path d="M3 51.5h34v3.6a17 5.4 0 0 1-34 0z" fill="url(#ldL${c})"/><ellipse cx="20" cy="51.5" rx="17" ry="5.2" fill="${m}"/><ellipse cx="20" cy="51" rx="14.5" ry="4" fill="${a}" opacity=".55"/>
<path d="M7.5 51.5C8.5 42 14 36.5 14.8 30h10.4c.8 6.5 6.3 12 7.3 21.5z" fill="url(#ldL${c})"/>
<ellipse cx="20" cy="30" rx="10.8" ry="3.6" fill="${d}"/><ellipse cx="20" cy="29" rx="10.8" ry="3.4" fill="url(#ldL${c})"/>
<circle cx="20" cy="17" r="11.2" fill="url(#ldR${c})"/><ellipse cx="15.8" cy="12" rx="4.3" ry="3" fill="#fff" opacity=".9"/><circle cx="24.5" cy="22" r="2" fill="#fff" opacity=".25"/>
<path d="M11.5 48c1-7 4-11.5 6-15.5" stroke="#fff" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/></symbol>`;
  }).join('') + `<linearGradient id="ldFr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece6f6"/></linearGradient>
<linearGradient id="ldGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#fbbf24"/><stop offset="1" stop-color="#b45309"/></linearGradient>
<linearGradient id="ldShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs></svg>`;

  const pawnSvg = (c) => `<svg viewBox="0 0 40 64" width="100%" height="100%"><use href="#ldP${c}"/></svg>`;
  const star = (cx, cy, R, r, fill, extra = '') => `<polygon points="${Array.from({ length: 10 }, (_, i) => { const rr = i % 2 ? r : R; const a = i * Math.PI / 5; return `${(cx + rr * Math.sin(a)).toFixed(2)},${(cy - rr * Math.cos(a)).toFixed(2)}`; }).join(' ')}" fill="${fill}" ${extra}/>`;
  const arrowAt = (x, y, ang, s, fill) => `<path transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(ang * 180 / Math.PI).toFixed(1)}) scale(${s})" d="M-.45 -.3L.15 -.3L.15 -.5L.55 0L.15 .5L.15 .3L-.45 .3z" fill="${fill}"/>`;

  // चौकोनी बोर्ड (२–४ जण)
  function board4Svg() {
    const c = 40, o = 20; const X = (k) => o + k * c;
    let s = `<svg class="ld-bsvg" viewBox="0 0 640 640" width="100%" height="100%"><rect x="1" y="1" width="638" height="638" rx="36" fill="url(#ldFr)" stroke="#d6cbeb" stroke-width="2"/>
<rect x="9" y="9" width="622" height="622" rx="29" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/><rect x="${o - 3}" y="${o - 3}" width="606" height="606" rx="10" fill="#e9e2f5"/>
<rect x="${o}" y="${o}" width="600" height="600" rx="8" fill="#fff"/>`;
    const own = { 8: 'r', 21: 'g', 34: 'b', 47: 'y' };
    const B = board(4);
    for (let r = 0; r < 15; r++) for (let k = 0; k < 15; k++) {
      const arm = (k >= 6 && k <= 8 && (r < 6 || r > 8)) || (r >= 6 && r <= 8 && (k < 6 || k > 8)); if (!arm) continue;
      let f = '#fff';
      COL4.forEach((cc) => { if (HOME4[cc].some(([a, b]) => a === r && b === k)) f = `url(#ldQ${cc})`; const st = TRACK4[B.start[cc]]; if (st[0] === r && st[1] === k) f = `url(#ldQ${cc})`; });
      s += `<rect x="${X(k)}" y="${X(r)}" width="${c}" height="${c}" fill="${f}" stroke="#d8d2e4" stroke-width="1.4"/>`;
      const ti = TRACK4.findIndex(([a, b]) => a === r && b === k);
      if (B.safe.has(ti)) {
        const isStart = Object.values(B.start).includes(ti);
        s += star(X(k) + 20, X(r) + 20, 13, 5.6, isStart ? '#fff' : HEX[own[ti]][1], isStart ? '' : 'opacity=".9"');
      }
    }
    s += arrowAt(X(0) + 20, X(7) + 20, 0, 26, HEX.r[1]) + arrowAt(X(7) + 20, X(0) + 20, Math.PI / 2, 26, HEX.g[1]) + arrowAt(X(14) + 20, X(7) + 20, Math.PI, 26, HEX.b[1]) + arrowAt(X(7) + 20, X(14) + 20, -Math.PI / 2, 26, HEX.y[1]);
    COL4.forEach((cc) => {
      const [r0, c0] = BASE4[cc]; const [, m, d] = HEX[cc];
      s += `<rect x="${X(c0)}" y="${X(r0)}" width="${6 * c}" height="${6 * c}" fill="url(#ldQ${cc})"/>
<rect x="${X(c0) + 6}" y="${X(r0) + 6}" width="${6 * c - 12}" height="${6 * c - 12}" rx="10" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>
<rect x="${X(c0) + 22}" y="${X(r0) + 22}" width="${6 * c - 44}" height="${6 * c - 44}" rx="28" fill="#fffdfd" stroke="${d}" stroke-opacity=".28" stroke-width="5"/>
<rect x="${X(c0) + 30}" y="${X(r0) + 30}" width="${6 * c - 60}" height="${6 * c - 60}" rx="22" fill="none" stroke="${m}" stroke-opacity=".18" stroke-width="3"/>
` + star(X(c0) + 3 * c, X(r0) + 3 * c + 3, 56, 24, m, 'stroke="' + d + '" stroke-opacity=".25" stroke-width="3" stroke-linejoin="round"') + star(X(c0) + 3 * c, X(r0) + 3 * c + 4, 26, 11, '#fff', 'opacity=".95"') +
        SLOT4.map(([dr, dc]) => `<circle cx="${X(c0) + dc * c}" cy="${X(r0) + dr * c}" r="17" fill="${m}" opacity=".16"/><circle cx="${X(c0) + dc * c}" cy="${X(r0) + dr * c}" r="17" fill="none" stroke="${m}" stroke-opacity=".45" stroke-width="2.5" stroke-dasharray="5 4"/>`).join('');
    });
    const m = o + 7.5 * c, a6 = X(6), a9 = X(9);
    s += `<polygon points="${a6},${a6} ${a6},${a9} ${m},${m}" fill="url(#ldQr)"/><polygon points="${a6},${a6} ${a9},${a6} ${m},${m}" fill="url(#ldQg)"/>
<polygon points="${a9},${a6} ${a9},${a9} ${m},${m}" fill="url(#ldQb)"/><polygon points="${a6},${a9} ${a9},${a9} ${m},${m}" fill="url(#ldQy)"/>` +
      `<circle cx="${m}" cy="${m}" r="30" fill="#fff" opacity=".25"/>` + star(m, m, 26, 11, '#fff', 'stroke="#e8e0f5" stroke-width="2"');
    return s + `<rect x="1" y="1" width="638" height="638" rx="36" fill="url(#ldShine)" pointer-events="none"/></svg>`;
  }

  // षटकोनी बोर्ड (५–६ जण)
  function board6Svg() {
    const B = board(6); const S = B.span; const sc = 40; const U = (v) => (v * sc).toFixed(2);
    const P = (pt) => `${U(pt[0])},${U(pt[1])}`;
    const hexPts = (R) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI * i / 3; return [Math.cos(a) * R, Math.sin(a) * R]; });
    let s = `<svg class="ld-bsvg" viewBox="${-S * sc} ${-S * sc} ${2 * S * sc} ${2 * S * sc}" width="100%" height="100%">
<polygon points="${hexPts(B.Rv + 0.32).map(P).join(' ')}" fill="#fff" stroke="#d6cbeb" stroke-width="3" stroke-linejoin="round"/>
<polygon points="${hexPts(B.Rv).map(P).join(' ')}" fill="url(#ldFr)" stroke="#e9e2f5" stroke-width="6" stroke-linejoin="round"/>`;
    hexPts(B.Rv - 1.5).forEach(([x, y]) => { s += `<circle cx="${U(x)}" cy="${U(y)}" r="${U(0.55)}" fill="#efe6ff"/>` + star(x * sc, y * sc, 0.5 * sc, 0.22 * sc, '#d8c8f5'); });
    const quad = (k, col, rft) => {
      const { e, n } = B.arm[B.cols[k]];
      const d = B.d0 + (5 - rft); const pts = [[d, col - 0.5], [d + 1, col - 0.5], [d + 1, col + 0.5], [d, col + 0.5]];
      return pts.map(([a, b]) => [e[0] * a + n[0] * b, e[1] * a + n[1] * b]);
    };
    B.cols.forEach((c, k) => {
      for (const col of [-1, 0, 1]) for (let r = 0; r < 6; r++) {
        let f = '#fff';
        if (col === 0 && r >= 1) f = `url(#ldQ${c})`;
        if (col === 1 && r === 1) f = `url(#ldQ${c})`;
        s += `<polygon points="${quad(k, col, r).map(P).join(' ')}" fill="${f}" stroke="#d8d2e4" stroke-width="1.6"/>`;
        const ctr = B.cell(k, col, r);
        if (col === 1 && r === 1) s += star(ctr[0] * sc, ctr[1] * sc, 13, 5.6, '#fff');
        if (col === -1 && r === 2) { const prev = B.cols[(k + 5) % 6]; s += star(ctr[0] * sc, ctr[1] * sc, 13, 5.6, HEX[prev][1], 'opacity=".9"'); }
        if (col === 0 && r === 0) s += arrowAt(ctr[0] * sc, ctr[1] * sc, Math.atan2(-B.arm[c].e[1], -B.arm[c].e[0]), 26, HEX[c][1]);
      }
      const [bx, by] = B.baseC[c]; const [, m, d] = HEX[c];
      s += `<circle cx="${U(bx)}" cy="${U(by)}" r="${U(B.rad)}" fill="url(#ldQ${c})" stroke="#fff" stroke-opacity=".6" stroke-width="4"/><circle cx="${U(bx)}" cy="${U(by)}" r="${U(B.rad - 0.42)}" fill="#fff" stroke="${d}" stroke-opacity=".25" stroke-width="3"/>` +
        star(bx * sc, by * sc, 1.25 * sc, 0.52 * sc, m, 'opacity=".15"') +
        B.base[c].map(([x, y]) => `<circle cx="${U(x)}" cy="${U(y)}" r="${U(0.46)}" fill="${m}" opacity=".9"/><circle cx="${U(x)}" cy="${U(y)}" r="${U(0.46)}" fill="none" stroke="${d}" stroke-opacity=".35" stroke-width="3"/>`).join('');
    });
    const R = B.d0 / Math.cos(Math.PI / 6);
    B.cols.forEach((c, k) => {
      const a1 = Math.PI + k * Math.PI / 3 - Math.PI / 6, a2 = a1 + Math.PI / 3;
      s += `<polygon points="0,0 ${U(Math.cos(a1) * R)},${U(Math.sin(a1) * R)} ${U(Math.cos(a2) * R)},${U(Math.sin(a2) * R)}" fill="url(#ldQ${c})" stroke="#fff" stroke-width="2"/>`;
    });
    s += `<circle r="${U(0.95)}" fill="#fff" opacity=".3"/>` + star(0, 0, 30, 12, '#fff', 'stroke="#e8e0f5" stroke-width="2"');
    return s + `<polygon points="${hexPts(B.Rv).map(P).join(' ')}" fill="url(#ldShine)" pointer-events="none"/></svg>`;
  }

  // ---------- माप व प्रक्षेपण ----------
  function measure() {
    const G = g(); const B = board(G.N);
    const vw = root.clientWidth, vh = root.clientHeight;
    const TH = (G.N === 6 ? 25 : 30) * Math.PI / 180;
    const rowsH = G.N === 6 ? 92 : 78;
    const avail = vh - 64 - rowsH * 2 - 46 - 60 - 30;
    const ratio = (B.ymax - B.ymin) / (2 * B.span);
    let W = Math.min((vw - 12) / 1.14, avail / (ratio * 0.97), 470); W = Math.max(240, W);
    const P = W * 2.1, T = Math.max(12, W * 0.05), unit = W / (2 * B.span);
    const sin = Math.sin(TH), cos = Math.cos(TH);
    const py = (y) => { const v = y * unit; const s = P / (P - v * sin); return v * cos * s; };
    const top = -py(B.ymin), bot = py(B.ymax);
    L = { vw, W, P, T, unit, sin, cos, TH, cx: vw / 2, cy: top + 8, stageH: top + bot + T + 18, rowsH };
    return L;
  }
  function proj(x, y) {
    const u = x * L.unit, v = y * L.unit; const s = L.P / (L.P - v * L.sin);
    return { x: L.cx + u * s, y: L.cy + v * L.cos * s, s };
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
  const status = (G, c) => { const rk = G.rank.indexOf(c); return rk >= 0 ? '🏆 ' + MR(rk + 1) + ' क्रमांक' : '🏠 ' + MR(G.pw[c].filter((p) => p === board(G.N).FINP).length) + '/४ घरी'; };
  function panel(c, right) {
    const G = g(); const pl = G.players.find((p) => p.c === c);
    if (!pl) return `<div class="ld-pan off" data-seat="${c}"></div>`;
    return `<div class="ld-pan${right ? ' rt' : ''}" data-seat="${c}" style="--c:${HEX[c][1]};--d:${HEX[c][2]}">${avatarHtml(pl)}<span class="ld-nm"><b>${esc(pl.name)}</b><small>${status(G, c)}</small></span><span class="ld-dslot" onclick="LD.roll('${c}')"></span></div>`;
  }
  function seatRows() {
    const B = board(g().N);
    const all = B.cols.map((c) => ({ c, x: B.baseC[c][0], y: B.baseC[c][1] }));
    const top = all.filter((a) => a.y < 0).sort((a, b) => a.x - b.x).map((a) => a.c);
    const bot = all.filter((a) => a.y >= 0).sort((a, b) => a.x - b.x).map((a) => a.c);
    return [top, bot];
  }
  const DIE_FACES = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const face = (n, cls) => `<div class="ld-f ${cls}">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => `<i${DIE_FACES[n].includes(k) ? ' class="p"' : ''}></i>`).join('')}</div>`;
  const DIE = `<div class="ld-die" id="ldDie" role="button" aria-label="फासा टाका" onclick="LD.roll()"><div class="ld-cube" id="ldCube">${face(1, 'f1')}${face(6, 'f6')}${face(3, 'f3')}${face(4, 'f4')}${face(2, 'f2')}${face(5, 'f5')}</div><span class="ld-tap">टॅप करा</span></div>`;
  const ROT = { 1: 'rotateX(0deg) rotateY(0deg)', 6: 'rotateY(180deg)', 3: 'rotateY(-90deg)', 4: 'rotateY(90deg)', 2: 'rotateX(-90deg)', 5: 'rotateX(90deg)' };

  function edgeSvg() {
    const G = g(); const b = L;
    if (G.N === 4) {
      const p1 = proj(-8, 8), p2 = proj(8, 8); const rr = 30 / 640 * b.W * p1.s;
      return `<div class="ld-shadow" style="left:${p1.x - 6}px;width:${p2.x - p1.x + 12}px;top:${p1.y - 4}px"></div>
<div class="ld-edge" style="left:${p1.x}px;width:${p2.x - p1.x}px;top:${p1.y - rr * 2}px;height:${rr * 2 + b.T}px;border-radius:0 0 ${rr}px ${rr}px"></div>`;
    }
    const B = board(6); const R = B.Rv + 0.32;
    const v = [0, 1, 2, 3].map((i) => { const a = Math.PI * i / 3; return proj(Math.cos(a) * R, Math.sin(a) * R); });
    const top = v.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' ');
    const botp = v.slice().reverse().map((q) => `${q.x.toFixed(1)},${(q.y + b.T).toFixed(1)}`).join(' ');
    return `<div class="ld-shadow" style="left:${v[3].x}px;width:${v[0].x - v[3].x}px;top:${v[1].y - 6}px"></div>
<svg class="ld-edge6" width="${b.vw}" height="${b.stageH}" viewBox="0 0 ${b.vw} ${b.stageH}"><defs><linearGradient id="ldEg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3eefb"/><stop offset=".55" stop-color="#cfc4e6"/><stop offset="1" stop-color="#a99bd0"/></linearGradient></defs><polygon points="${top} ${botp}" fill="url(#ldEg)" stroke-linejoin="round"/></svg>`;
  }
  function gameHtml() {
    measure();
    const G = g(); const b = L; const [top, bot] = seatRows(); const three = G.N === 6;
    const pcs = [];
    G.players.forEach((pl) => [0, 1, 2, 3].forEach((i) => pcs.push(`<button class="ld-pw" data-c="${pl.c}" data-i="${i}" aria-label="${CN[pl.c]} सोंगटी ${MR(i + 1)}" onclick="LD.pick('${pl.c}',${i})"><span class="ld-glow"></span>${pawnSvg(pl.c)}<span class="ld-hit"></span></button>`)));
    const row = (list) => `<div class="ld-row${three ? ' three' : ''}">${list.map((c, i) => panel(c, !three && i === 1)).join('')}</div>`;
    return `${row(top)}
<div class="ld-stage" style="height:${b.stageH}px"><div class="ld-rays2" style="top:${b.cy}px"></div>${edgeSvg()}
<div class="ld-board" style="left:${b.cx - b.W / 2}px;top:${b.cy - b.W / 2}px;width:${b.W}px;height:${b.W}px;transform:perspective(${b.P}px) rotateX(${(b.TH * 180 / Math.PI).toFixed(1)}deg)">${G.N === 4 ? board4Svg() : board6Svg()}</div>
<div class="ld-pcs">${pcs.join('')}</div><div class="ld-fx" id="ldFx"></div></div>
${row(bot)}<div class="ld-msg" id="ldMsg"></div>
<div class="ld-react">${['👏', '😂', '😮', '😡', '🙏', '🎉'].map((e) => `<button class="ld-em" aria-label="प्रतिक्रिया ${e}" onclick="LD.react('${e}')">${e}</button>`).join('')}</div>${DIE}`;
  }

  function layout(animC, animI) {
    if (!root || view !== 'game' || !L) return;
    const G = g(); const B = board(G.N);
    const cellMap = {};
    G.players.forEach((pl) => G.pw[pl.c].forEach((p, i) => {
      if (p === -1 || p === B.FINP) return;
      const q = B.pos(pl.c, i, p); const k = q[0].toFixed(2) + ',' + q[1].toFixed(2); (cellMap[k] = cellMap[k] || []).push([pl.c, i]);
    }));
    const offs = { 2: [[-0.22, 0], [0.22, 0]], 3: [[-0.2, -0.18], [0.2, -0.18], [0, 0.2]], 4: [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]] };
    const w = L.unit * (g().N === 6 ? 1.3 : 1.55), h = w * 1.6;
    root.querySelectorAll('.ld-pw').forEach((el) => {
      const c = el.dataset.c, i = +el.dataset.i, p = G.pw[c][i];
      let [x, y] = B.pos(c, i, p); let sc = 1;
      if (p !== -1 && p !== B.FINP) {
        const grp = cellMap[x.toFixed(2) + ',' + y.toFixed(2)] || [];
        if (grp.length > 1) { const j = grp.findIndex(([a, b]) => a === c && b === i); const o = (offs[Math.min(4, grp.length)] || offs[4])[Math.min(j, 3)]; x += o[0]; y += o[1]; sc = 0.78; }
      }
      if (p === B.FINP) sc = 0.6;
      if (p === -1 && G.N === 6) sc = 0.92;
      const q = proj(x, y); const s = q.s * sc;
      el.style.width = w + 'px'; el.style.height = h + 'px';
      el.style.transform = `translate(${(q.x - w / 2).toFixed(1)}px,${(q.y - h + L.unit * 0.42 * q.s).toFixed(1)}px) scale(${s.toFixed(3)})`;
      el.style.zIndex = String(Math.round(q.y * 2) + (c === animC && i === animI ? 600 : 0));
    });
  }
  function marks(moves) {
    const c = cur().c;
    root.querySelectorAll('.ld-pw').forEach((el) => { el.classList.toggle('mv', el.dataset.c === c && moves.includes(+el.dataset.i)); });
  }
  function refreshPanels() {
    if (!root || view !== 'game') return;
    const G = g();
    root.querySelectorAll('.ld-pan').forEach((el) => {
      const c = el.dataset.seat; if (!G.players.find((p) => p.c === c)) return;
      el.classList.toggle('on', cur().c === c && G.phase !== 'over');
      el.classList.toggle('fin', G.rank.includes(c));
      const sm = el.querySelector('small'); if (sm) sm.textContent = status(G, c);
    });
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
  function fx(text, cls) {
    const box = root && root.querySelector('#ldFx'); if (!box) return;
    const d = document.createElement('div'); d.className = 'ld-pop ' + (cls || ''); d.textContent = text; box.appendChild(d);
    setTimeout(() => d.remove(), 1400);
  }
  function burst(x, y, cols) {
    const box = root && root.querySelector('#ldFx'); if (!box) return;
    for (let k = 0; k < 18; k++) {
      const p = document.createElement('i'); p.className = 'ld-cf';
      const a = Math.random() * Math.PI * 2, r = 40 + Math.random() * 70;
      p.style.cssText = `left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;background:${cols[k % cols.length]};--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r - 30).toFixed(0)}px;--rt:${Math.floor(Math.random() * 540)}deg`;
      box.appendChild(p); setTimeout(() => p.remove(), 1100);
    }
  }
  function banner(text, col) {
    if (!root) return; const old = root.querySelector('.ld-ban'); if (old) old.remove();
    const b = document.createElement('div'); b.className = 'ld-ban'; b.style.setProperty('--c', col); b.innerHTML = text; root.appendChild(b);
    setTimeout(() => b.remove(), 1300);
  }
  function bubble(c, text) {
    if (!root) return; const pan = root.querySelector(`.ld-pan[data-seat="${c}"]`); if (!pan) return;
    const r = pan.getBoundingClientRect(), rr = root.getBoundingClientRect(); const rt = r.left + r.width / 2 > rr.left + rr.width / 2;
    const b = document.createElement('div'); b.className = 'ld-bub' + (rt ? ' rt' : ''); b.textContent = text;
    b.style.top = (r.top - rr.top - 8) + 'px'; b.style[rt ? 'right' : 'left'] = (rt ? rr.right - r.right + 10 : r.left - rr.left + 10) + 'px';
    root.appendChild(b); setTimeout(() => b.remove(), 1700);
  }
  function botSay(pl, list) { if (pl && pl.bot && Math.random() < 0.7) later(() => bubble(pl.c, list[Math.floor(Math.random() * list.length)]), 350); }
  const pawnEl = (c, i) => root && root.querySelector(`.ld-pw[data-c="${c}"][data-i="${i}"]`);

  function render() {
    if (!root) return;
    clearT();
    if (view === 'game' && g()) {
      root.innerHTML = shell(gameHtml());
      layout(); refreshPanels(); say(g().msg || '');
      showDie(g().dice || 1);
      hookAvatar(); resume();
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
    const s = ST.set; const G = ST.game; const md = modeOf(s); const N = boardFor(s.n); const palette = board(N).cols;
    if (!palette.includes(s.me)) s.me = 'r';
    const seats = seatsFor(s.n, s.me);
    const resumeB = G && G.phase !== 'over' ? `<button class="ld-cb or" onclick="LD.cont()">${I('mu/b_play', 30)}<span>चालू डाव पुढे खेळा<small>${G.players.map((p) => esc(p.name)).join(' • ')}</small></span></button>` : '';
    const mode = (k, ic, t, sub, cls, lock) => `<button class="ld-cb ${cls}${md === k ? ' sel' : ''}${lock ? ' lock' : ''}" onclick="LD.preset('${k}')"><span class="ic">${I(ic, 40)}</span><span>${t}<small>${sub}</small></span>${md === k ? '<em class="ok">✓</em>' : ''}${lock ? '<em class="soon">लवकरच</em>' : ''}</button>`;
    const pins = (n) => `<span class="ld-pins">${seatsFor(n, s.me).map((c) => `<span class="pin sm">${pawnSvg(c)}</span>`).join('')}</span>`;
    const people = (k) => `<span class="ld-ppl">${'👤'.repeat(k)}</span>`;
    const list = seats.map((c, i) => {
      const human = i < s.h;
      const nm = human ? (i === 0 && s.h === 1 ? myName() : (i === 0 ? (s.names[0] || myName()) : (s.names[i] || 'खेळाडू ' + MR(i + 1)))) : BOTS[i - s.h] || 'टिटवी';
      return `<div class="ld-seat" style="--c:${HEX[c][1]}"><span class="pin">${pawnSvg(c)}</span>${human
        ? `<input maxlength="14" value="${esc(nm)}" oninput="LD.name(${i},this.value)" aria-label="${CN[c]} खेळाडूचं नाव">`
        : `<span class="bot">${I('b_robot', 30)}<b>${esc(nm)}</b><small>टिटवी खेळेल</small></span>`}
<button class="ld-tg${human ? ' on' : ''}" onclick="LD.toggleSeat(${i})" aria-label="माणूस किंवा टिटवी">${human ? '👤 माणूस' : '🤖 टिटवी'}</button></div>`;
    }).join('');
    return `<div class="ld-setup"><div class="ld-flt">${['r', 'g', 'b', 'y', 'o', 'p'].map((c, i) => `<span class="f${i}">${pawnSvg(c)}</span>`).join('')}</div><div class="ld-card"><div class="ld-rib"><svg viewBox="0 0 300 70" preserveAspectRatio="none"><path d="M18 22h22v38H0l12-19z" fill="#9f1239"/><path d="M282 22h-22v38h40l-12-19z" fill="#9f1239"/><path d="M30 8h240v46H30z" fill="#e11d48"/><path d="M30 8h240v12H30z" fill="#fff" opacity=".25"/></svg><b>लुडो</b></div>
${resumeB}<div class="ld-lbl">कसं खेळायचं?</div>
${mode('bot', 'b_robot', 'टिटवी सोबत', 'तुम्ही एकटे • बाकी टिटवी, मैना, पोपट…', 'pu')}
${mode('pass', 'b_pass', 'एकाच फोनवर', 'घरच्यांसोबत, फोन एकमेकांना देत', 'or')}
${mode('online', 'b_online', 'ऑनलाइन मित्रांसोबत', 'वेगवेगळ्या फोनवरून लाईव्ह', 'bl', true)}
<div class="ld-lbl">एकूण किती खेळाडू? <span class="hint">${N === 6 ? '६ रंगांचा षटकोनी बोर्ड' : 'चौकोनी बोर्ड'}</span></div>
<div class="ld-seg six">${[2, 3, 4, 5, 6].map((n) => `<button class="ld-opt${s.n === n ? ' sel' : ''}" onclick="LD.set('n',${n})">${pins(n)}<b>${MR(n)}</b></button>`).join('')}</div>
<div class="ld-lbl">यातले माणसं किती? <span class="hint">बाकी टिटवी खेळेल</span></div>
<div class="ld-seg six">${[1, 2, 3, 4, 5, 6].map((k) => `<button class="ld-opt${s.h === k ? ' sel' : ''}${k > s.n ? ' dis' : ''}" onclick="LD.set('h',${k})">${people(Math.min(k, 3))}<b>${MR(k)}</b></button>`).join('')}</div>
<div class="ld-lbl">तुमचा रंग</div><div class="ld-seg">${palette.map((c) => `<button class="ld-opt col${s.me === c ? ' sel' : ''}" style="--c:${HEX[c][1]}" onclick="LD.set('me','${c}')"><span class="pin big">${pawnSvg(c)}</span></button>`).join('')}</div>
<div class="ld-lbl">खेळाडू</div><div class="ld-seats">${list}</div>
${s.h < s.n ? `<div class="ld-lbl">टिटवीचा अवघडपणा</div><div class="ld-seg">${[['easy', 'सोपं', 1], ['mid', 'मध्यम', 2], ['hard', 'कठीण', 3]].map(([k, t, n]) => `<button class="ld-opt lv${s.lvl === k ? ' sel' : ''}" onclick="LD.set('lvl','${k}')"><span>${'⭐'.repeat(n)}</span><b>${t}</b></button>`).join('')}</div>` : ''}
<button class="ld-cb gr big" onclick="LD.start()">${I('mu/b_play', 34)}<span>खेळा!</span></button>
<p class="ld-foot">सगळं फोनमध्येच चालतं — इंटरनेट लागत नाही</p></div></div>`;
  }

  // ---------- निकाल ----------
  function trophySvg() {
    return `<svg viewBox="0 0 240 230" width="210" height="200" class="ld-tro"><defs><linearGradient id="ldTg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".4" stop-color="#fcd34d"/><stop offset=".75" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/></linearGradient>
<linearGradient id="ldTb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f59e0b"/><stop offset="1" stop-color="#92400e"/></linearGradient><radialGradient id="ldTs" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffbeb"/><stop offset="1" stop-color="#fbbf24"/></radialGradient></defs>
<path d="M70 26h100v58a50 50 0 0 1-100 0z" fill="url(#ldTg)" stroke="#d97706" stroke-width="2"/><path d="M70 40H40c0 34 14 54 36 58M170 40h30c0 34-14 54-36 58" fill="none" stroke="url(#ldTg)" stroke-width="12" stroke-linecap="round"/>
<rect x="108" y="132" width="24" height="26" fill="#d97706"/><path d="M84 156h72l10 18H74z" fill="url(#ldTg)"/>
<path d="M58 174h124l8 22H50z" fill="url(#ldTb)"/><rect x="40" y="194" width="160" height="22" rx="8" fill="#92400e"/><rect x="40" y="194" width="160" height="7" rx="3.5" fill="#d97706"/>
<circle cx="120" cy="70" r="27" fill="url(#ldTs)" stroke="#fde68a" stroke-width="4"/>${star(120, 71, 18, 7.8, '#f59e0b')}${star(120, 166, 13, 5.5, '#fde047', 'stroke="#b45309" stroke-width="1.5"')}
<path d="M84 36c-2 24 0 40 10 54" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".6"/></svg>`;
  }
  const COINC = { gold: ['#fff3b0', '#fbbf24', '#b45309'], silver: ['#ffffff', '#b6c2d3', '#5b6b82'], bronze: ['#fed7aa', '#ea580c', '#7c2d12'] };
  const coinSvg = (k) => { const [a, m, d] = COINC[k]; return `<svg viewBox="0 0 40 40" width="30" height="30"><circle cx="20" cy="21" r="17" fill="${d}"/><circle cx="20" cy="19" r="17" fill="${m}"/><circle cx="20" cy="19" r="12.5" fill="${a}" stroke="${d}" stroke-opacity=".4" stroke-width="2"/>${star(20, 19.5, 8, 3.5, m)}</svg>`; };
  const cupSvg = (k) => { const [a, m, d] = COINC[k]; return `<svg viewBox="0 0 40 40" width="34" height="34"><path d="M11 6h18v10a9 9 0 0 1-18 0z" fill="${m}" stroke="${d}" stroke-width="1.5"/><path d="M11 9H6c0 6 3 9 6 9.5M29 9h5c0 6-3 9-6 9.5" fill="none" stroke="${m}" stroke-width="2.5" stroke-linecap="round"/><rect x="18" y="24" width="4" height="5" fill="${d}"/><path d="M12 29h16l2 6H10z" fill="${m}" stroke="${d}" stroke-width="1.2"/>${star(20, 14, 4.5, 2, a)}</svg>`; };
  const ICO = {
    home: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 11.5L12 4l9 7.5" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10v9.5h4.5v-5h4v5h4.5V10" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linejoin="round"/></svg>',
    again: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M19 8.5A7.5 7.5 0 0 0 5.2 9M5 15.5A7.5 7.5 0 0 0 18.8 15" fill="none" stroke="#f97316" stroke-width="2.6" stroke-linecap="round"/><path d="M19.5 3.5v5.2h-5.2M4.5 20.5v-5.2h5.2" fill="none" stroke="#f97316" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="24" height="24"><circle cx="18" cy="5.5" r="3" fill="#fff"/><circle cx="6" cy="12" r="3" fill="#fff"/><circle cx="18" cy="18.5" r="3" fill="#fff"/><path d="M8.6 10.6l6.8-3.7M8.6 13.4l6.8 3.7" stroke="#fff" stroke-width="2.2"/></svg>',
    ppl: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="8" r="4" fill="#a78bfa"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" fill="#a78bfa"/></svg>'
  };
  const warli = (flip) => `<svg viewBox="0 0 60 40" width="60" height="40" style="${flip ? 'transform:scaleX(-1)' : ''}"><g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"><circle cx="12" cy="8" r="3.5" fill="#fff"/><path d="M12 12l-5 9h10zM12 21l-5 10h10zM7 16l-5 4M17 16l6-3"/><circle cx="34" cy="8" r="3.5" fill="#fff"/><path d="M34 12l-5 9h10zM34 21l-5 10h10zM29 16l-6-3M39 16l5 4"/><path d="M48 31l6-18 4 18"/></g></svg>`;
  function resultHtml() {
    const G = g(); const R = G.rank;
    const coin = [100, 50, 25, 10, 5, 0]; const med = ['gold', 'silver', 'bronze', 'plain', 'plain', 'plain'];
    const winner = G.players.find((p) => p.c === R[0]);
    const iWon = winner && winner.me;
    const many = R.length > 4;
    const rows = R.map((c, i) => {
      const pl = G.players.find((p) => p.c === c); const k = med[i];
      const ck = k === 'plain' ? 'bronze' : k;
      return `<div class="ld-rk r${i} ${k}${many ? ' sm' : ''}"><span class="med ${k}">${i === 0 ? '<i class="crown">👑</i>' : ''}${i + 1}</span><span class="pin big">${pawnSvg(c)}</span><span class="nm"><b>${esc(pl.me && solo() ? 'तुम्ही' : pl.name)}</b>${i === 0 ? '<small>विजेता</small>' : ''}</span>${coin[i] ? `<span class="rw">${cupSvg(ck)}<b>+${coin[i]}</b>${coinSvg(ck)}</span>` : ''}</div>`;
    }).join('');
    const sub = solo() ? (iWon ? 'अभिनंदन! तुम्ही जिंकलात!' : `${esc(winner ? winner.name : '')} जिंकले — पुढच्या वेळी नक्की!`) : `अभिनंदन! ${esc(winner ? winner.name : '')} जिंकले!`;
    const CC = ['#fde047', '#f472b6', '#60a5fa', '#4ade80', '#fb923c', '#ffffff', '#c084fc'];
    let seed = 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const conf = Array.from({ length: 46 }, () => `<i style="left:${(rnd() * 100).toFixed(1)}%;top:${(-10 - rnd() * 60).toFixed(1)}%;background:${CC[Math.floor(rnd() * CC.length)]};width:${6 + Math.floor(rnd() * 6)}px;height:${10 + Math.floor(rnd() * 10)}px;animation-duration:${(3 + rnd() * 3).toFixed(2)}s;animation-delay:-${(rnd() * 5).toFixed(2)}s"></i>`).join('');
    return `<div class="ld-res">
<svg class="ld-rsil" viewBox="0 0 390 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g fill="#fff" opacity=".16">
<path d="M0 150h18v-16h10v16h14v-26h8l5-8 5 8h8v26h14v-16h10v16h16v-34h7v-12h7v12h7v34h14v60H0z"/><rect x="64" y="70" width="3" height="34"/>
<path d="M300 210v-50h10v-22c0-22 8-40 20-58 12 18 20 36 20 58v22h10v50z"/><path d="M322 82c0-10 3-18 8-26 5 8 8 16 8 26z"/><rect x="328" y="30" width="3" height="26"/><path d="M356 210v-26c0-12 4-22 10-30 6 8 10 18 10 30v26z"/></g>
<path d="M67 70l22 7-22 8z" fill="#fb923c"/><path d="M331 30l18 6-18 6z" fill="#fb923c"/></svg>
<div class="ld-burst"></div><div class="ld-rays"></div><div class="ld-conf">${conf}</div>
<svg class="ld-ribs" viewBox="0 0 390 260" aria-hidden="true"><path d="M30 210c40-40 70-90 120-120" fill="none" stroke="#fbbf24" stroke-width="10" stroke-linecap="round" opacity=".8"/><path d="M360 200c-30-50-80-80-120-110" fill="none" stroke="#f472b6" stroke-width="10" stroke-linecap="round" opacity=".75"/><path d="M70 120c20-20 40-30 60-30" fill="none" stroke="#fde68a" stroke-width="6" stroke-linecap="round" opacity=".7"/></svg>
<div class="ld-fly f1">${pawnSvg('r')}</div><div class="ld-fly f2">${pawnSvg('g')}</div><div class="ld-fly f3">${pawnSvg('y')}</div><div class="ld-fly f4">${pawnSvg('b')}</div>
${trophySvg()}
<div class="ld-wwrap"><svg class="ld-warc" viewBox="0 0 340 60" aria-hidden="true"><path d="M10 40q160-46 320 0l-10 16q-150-38-300 0z" fill="#f59e0b"/><path d="M10 40q160-46 320 0" fill="none" stroke="#fde68a" stroke-width="3"/></svg>
<span class="ld-wst l">★</span><div class="ld-win">${iWon || !solo() ? 'विजेता!' : 'डाव संपला!'}</div><span class="ld-wst r">★</span></div>
<div class="ld-sub">★ ${sub} ★</div>
<div class="ld-rank"><div class="ld-rh"><span class="sp">✦</span>${ICO.ppl}<b>रँकिंग</b>${ICO.ppl}<span class="sp">✦</span></div>${rows}</div>
<div class="ld-btns"><button class="ld-bb gr" onclick="LD.home()"><span class="ci">${ICO.home}</span><span>मुख्यपृष्ठ</span></button><button class="ld-bb or" onclick="LD.again()"><span class="ci">${ICO.again}</span><span>पुन्हा खेळा</span></button></div>
<button class="ld-share" onclick="LD.share()">${ICO.share}<span>निकाल शेअर करा</span><i>✦</i></button>
<div class="ld-rfoot"><span class="w">${warli(false)}</span><span class="dots"><i style="background:#f97316"></i><i style="background:#fff"></i><i style="background:#22c55e"></i></span>v1.0 | Made for Maharashtra<span class="dots"><i style="background:#f97316"></i><i style="background:#fff"></i><i style="background:#22c55e"></i></span><span class="w">${warli(true)}</span></div>
<div class="ld-fly f5">${pawnSvg('y')}</div><div class="ld-fly f6">${pawnSvg('b')}</div></div>`;
  }

  // ---------- खेळाचा प्रवाह ----------
  function resume() {
    const G = g(); if (!G || G.phase === 'over') return;
    if (G.phase === 'busy') G.phase = G.dice && legal(G, cur().c, G.dice).length ? 'move' : 'roll';
    if (G.phase === 'move') afterRoll(G.dice, true);
    else turnStart(true);
  }
  function turnStart(quiet) {
    const G = g(); G.phase = 'roll'; G.dice = null; refreshPanels(); marks([]);
    const pl = cur();
    if (pl.bot) { say(`${of(pl)} पाळी…`); later(() => doRoll(), 600); }
    else {
      say(solo() ? 'तुमची पाळी — फासा टॅप करा 🎲' : `<b style="color:${HEX[pl.c][0]}">${esc(pl.name)}</b> — तुमची पाळी, फासा टॅप करा 🎲`);
      if (!quiet) { banner(solo() ? 'तुमची पाळी!' : `${esc(pl.name)}ची पाळी!`, HEX[pl.c][1]); SND.turn(); }
    }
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
      if (d === 6) { SND.six(); fx('६!', 'six'); }
    }
    const mv = legal(G, pl.c, d);
    if (!mv.length) {
      say(d === 6 ? 'सहा! पण हलवता येईल अशी सोंगटी नाही — पुन्हा टाका' : 'हलवता येईल अशी सोंगटी नाही');
      later(() => { if (d === 6) turnStart(true); else nextTurn(); }, 750); return;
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
    const el = pawnEl(c, i);
    const step = (k) => {
      G.pw[c][i] = path[k]; layout(c, i); SND.step();
      if (el) { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); }
      if (k + 1 < path.length) later(() => step(k + 1), 165);
      else later(() => { if (el) el.classList.remove('hop'); land(i); }, 190);
    };
    step(0);
  }
  function land(i) {
    const G = g(); const B = board(G.N); const pl = cur(), c = pl.c, p = G.pw[c][i];
    const vic = victims(G, c, p);
    let extra = G.dice === 6;
    if (vic.length) {
      G.caps[c] = (G.caps[c] || 0) + vic.length;
      const op = G.players.find((x) => x.c === vic[0][0]);
      vic.forEach(([oc, j]) => { G.pw[oc][j] = -1; });
      vic.forEach(([oc, j]) => { const e = pawnEl(oc, j); if (e) e.classList.add('ko'); });
      SND.cap(); fx('💥 मारली!', 'cap'); say(`${by(pl)} ${of(op)} सोंगटी मारली! 💥`);
      const q = proj(...B.pos(c, i, p)); burst(q.x, q.y - 20, [HEX[c][0], HEX[c][1], '#fde047', '#fff']);
      botSay(op, ['😡', 'अरे रे! 😮', 'बघतोच आता!', '😭']); botSay(pl, ['😂', 'हा हा! 😎', 'घ्या! 💪']);
      extra = true;
      later(() => { vic.forEach(([oc, j]) => { const e = pawnEl(oc, j); if (e) e.classList.remove('ko'); }); layout(); refreshPanels(); }, 420);
    }
    if (p === B.FINP) {
      SND.home(); fx('🏠 घरी!', 'home'); say(`${of(pl)} सोंगटी घरी पोहोचली! 🏠`); extra = true; botSay(pl, ['🎉', 'घरी पोहोचले! 🏠', '😎']);
      const q = proj(0, 0); burst(q.x, q.y, [HEX[c][0], HEX[c][1], '#fde047', '#fff', '#f472b6']);
      if (done(G, c) && !G.rank.includes(c)) { G.rank.push(c); extra = false; later(() => fx('🏆 ' + MR(G.rank.length) + ' क्रमांक!', 'home'), 700); }
    }
    refreshPanels(); save();
    const wait = vic.length || p === B.FINP ? 1050 : 0;
    later(() => {
      if (checkOver()) return;
      if (extra && !done(G, c)) { if (!vic.length && p !== B.FINP) say(`सहा! ${of(pl)} पुन्हा पाळी`); later(() => turnStart(true), wait ? 0 : 600); }
      else later(nextTurn, wait ? 0 : 450);
    }, wait);
  }
  function checkOver() {
    const G = g();
    const left = G.players.filter((p) => !G.rank.includes(p.c));
    const humansLeft = G.players.filter((p) => !p.bot && !G.rank.includes(p.c)).length;
    if (left.length <= 1 || humansLeft === 0) {
      left.sort((a, b) => progress(G, b.c) - progress(G, a.c)).forEach((p) => G.rank.push(p.c));
      G.phase = 'over'; save(); refreshPanels();
      const w = G.players.find((p) => p.c === G.rank[0]);
      say(`🏆 ${esc(w.name)} जिंकले!`);
      try {
        const me = G.players.find((p) => p.me); const myRank = me ? G.rank.indexOf(me.c) : -1;
        if (window.GM && GM.D) {
          GM.D.coins = (GM.D.coins || 0) + ([100, 50, 25, 10, 5, 0][myRank] || 0);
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
  function onResize() { clearTimeout(rzT); rzT = setTimeout(() => { if (root && view === 'game' && g()) { const keep = g(); root.querySelector('.ld-main').innerHTML = gameHtml(); layout(); refreshPanels(); say(keep.msg || ''); showDie(keep.dice || 1); hookAvatar(); } }, 150); }
  const rerenderSetup = () => { const sc = root.querySelector('.ld-setup'); const top = sc ? sc.scrollTop : 0; render(); const n = root.querySelector('.ld-setup'); if (n) n.scrollTop = top; };
  LD.open = () => { if (!root) load(); mount(); view = 'setup'; render(); };
  LD.close = () => { clearT(); if (!root) return false; window.removeEventListener('resize', onResize); root.remove(); root = null; document.body.classList.remove('ld-open'); save(); if (window.GM && GM.render && GM.S && GM.S.view === 'hub') GM.render(); return true; };
  LD.back = () => {
    if (!root) return false;
    if (document.getElementById('ldSheet')) { document.getElementById('ldSheet').remove(); return true; }
    if (view === 'game') { clearT(); save(); view = 'setup'; render(); toast('डाव जतन केला — नंतर पुढे खेळा'); return true; }
    return LD.close();
  };
  LD.set = (k, v) => {
    const s = ST.set;
    if (k === 'h' && v > s.n) s.n = Math.max(2, v);
    s[k] = v;
    if (k === 'n' && s.h > s.n) s.h = s.n;
    if (k === 'n' && !board(boardFor(s.n)).cols.includes(s.me)) s.me = 'r';
    save(); rerenderSetup();
  };
  LD.preset = (m) => {
    if (m === 'online') { toast('ऑनलाइन खेळ सर्व्हर जोडल्यावर सुरू होईल — तोपर्यंत टिटवी सोबत किंवा एकाच फोनवर खेळा'); return; }
    const s = ST.set; s.h = m === 'bot' ? 1 : s.n; save(); rerenderSetup();
  };
  LD.toggleSeat = (i) => { const s = ST.set; if (i === 0) { toast('पहिला खेळाडू नेहमी माणूस'); return; } s.h = i < s.h ? i : i + 1; if (s.h < 1) s.h = 1; save(); rerenderSetup(); };
  LD.name = (i, v) => { ST.set.names[i] = String(v).slice(0, 14); save(); };
  LD.start = () => { ac(); newGame(); view = 'game'; render(); later(() => turnStart(), 60); };
  LD.cont = () => { ac(); view = 'game'; render(); };
  LD.again = () => { ac(); newGame(); view = 'game'; render(); later(() => turnStart(), 60); };
  LD.home = () => { ST.game = null; save(); LD.close(); };
  LD.roll = (c) => { const G = g(); if (!G || view !== 'game') return; if (G.phase !== 'roll' || cur().bot || (c && c !== cur().c)) return; ac(); doRoll(); };
  LD.pick = (c, i) => { const G = g(); if (!G || G.phase !== 'move' || cur().bot || cur().c !== c) return; if (!legal(G, c, G.dice).includes(i)) return; doMove(i); };
  LD.react = (e) => { const G = g(); if (!G || view !== 'game') return; const me = solo() ? G.players.find((p) => p.me) : cur(); if (me) bubble(me.c, e); tone(880, 0.06, 'triangle', 0.06); };
  LD.sound = () => { ST.set.sound = !ST.set.sound; save(); const im = root && root.querySelector('.ld-top .bl img'); if (im) im.style.cssText += ST.set.sound ? ';opacity:1;filter:none' : ';opacity:.35;filter:grayscale(1)'; toast(ST.set.sound ? 'आवाज चालू' : 'आवाज बंद'); };
  LD.menu = () => {
    if (!root) return; const old = document.getElementById('ldSheet'); if (old) { old.remove(); return; }
    const sh = document.createElement('div'); sh.id = 'ldSheet'; sh.className = 'ld-sheet'; sh.onclick = (e) => { if (e.target === sh) sh.remove(); };
    sh.innerHTML = `<div class="ld-sbox"><div class="ld-rh">लुडो • मेनू</div>
${view === 'game' ? `<button class="ld-cb or" onclick="document.getElementById('ldSheet').remove();LD.again()">${I('b_restart', 30)}<span>नवीन डाव</span></button>` : ''}
<button class="ld-cb pu" onclick="LD.auto()">${I('b_dice', 30)}<span>एकच चाल असेल तर आपोआप<small>${ST.set.auto ? 'चालू' : 'बंद'}</small></span></button>
<div class="ld-rules"><b>नियम</b><ul><li>सोंगटी बाहेर काढायला ६ पडावे लागतात.</li><li>६ पडले, सोंगटी मारली किंवा घरी पोहोचली की पुन्हा पाळी.</li><li>सलग तीन वेळा ६ पडले तर पाळी जाते.</li><li>⭐ घरांवर आणि एका घरावर एकाच रंगाच्या दोन सोंगट्या असतील तर त्या मारता येत नाहीत.</li><li>घरी पोहोचायला नेमका आकडा पडावा लागतो. चारही सोंगट्या आधी घरी नेणारा जिंकतो.</li><li>२ ते ४ जणांसाठी चौकोनी बोर्ड, ५–६ जणांसाठी षटकोनी बोर्ड.</li></ul></div>
<button class="ld-cb gr" onclick="document.getElementById('ldSheet').remove()">${I('mu/b_play', 28)}<span>ठीक आहे</span></button></div>`;
    root.appendChild(sh);
  };
  LD.auto = () => { ST.set.auto = !ST.set.auto; save(); const s = document.querySelector('#ldSheet .pu small'); if (s) s.textContent = ST.set.auto ? 'चालू' : 'बंद'; };
  LD.share = () => {
    const G = g(); if (!G) return;
    const txt = '🎲 टिटवी लुडो निकाल\n' + G.rank.map((c, i) => `${['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣'][i]} ${G.players.find((p) => p.c === c).name}`).join('\n') + '\nटिटवीवर खेळा!';
    if (navigator.share) navigator.share({ text: txt }).catch(() => {});
    else if (window.titviSendToChat) { const list = window.titviChatList ? window.titviChatList() : []; if (list[0]) { window.titviSendToChat(list[0].id, txt); toast('निकाल ' + list[0].name + ' यांना पाठवला'); } }
    else { try { navigator.clipboard.writeText(txt); toast('निकाल कॉपी केला'); } catch (e) {} }
  };
  window.ldHandleBack = () => (root ? LD.back() : false);

  // चाचणीसाठी
  LD._result = () => { const G = g(); if (!G) return; G.players.forEach((p) => { if (!G.rank.includes(p.c)) G.rank.push(p.c); }); G.phase = 'over'; view = 'result'; render(); };
  LD._state = () => ST;
  LD._board = board;
  LD._sim = (n = 4, lvl = 'mid', maxT = 6000) => {
    const save0 = ST.game; const s0 = JSON.parse(JSON.stringify(ST.set));
    ST.set.n = n; ST.set.h = n; newGame();
    const G = ST.game; const B = board(G.N); G.players.forEach((p) => { p.bot = true; }); let turns = 0, caps = 0, sixes3 = 0;
    while (G.rank.length < G.players.length - 1 && turns < maxT) {
      turns++; const pl = G.players[G.turn]; let again = true, six = 0;
      while (again) {
        again = false; const d = 1 + Math.floor(Math.random() * 6); if (d === 6) six++; else six = 0;
        if (six === 3) { sixes3++; break; }
        const mv = legal(G, pl.c, d);
        if (!mv.length) { again = d === 6; continue; }
        const i = botPick(G, pl.c, d, mv, lvl); const np = target(G.pw[pl.c][i], d);
        if (np > B.FINP || (G.pw[pl.c][i] === -1 && d !== 6)) throw new Error('बेकायदा चाल');
        G.pw[pl.c][i] = np; const v = victims(G, pl.c, np); v.forEach(([oc, j]) => { G.pw[oc][j] = -1; }); caps += v.length;
        if (np === B.FINP && done(G, pl.c)) { G.rank.push(pl.c); break; }
        again = d === 6 || v.length > 0 || np === B.FINP;
      }
      let k = 0; do { G.turn = (G.turn + 1) % G.players.length; k++; } while (G.rank.includes(G.players[G.turn].c) && k < 8);
    }
    const out = { N: G.N, turns, caps, sixes3, rank: G.rank.slice(), pw: JSON.parse(JSON.stringify(G.pw)), FINP: B.FINP };
    ST.game = save0; ST.set = s0; save();
    return out;
  };
})();

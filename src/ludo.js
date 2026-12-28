// टिटवी लुडो — खऱ्या गेमसारखा: ३D तिरका बोर्ड, उभ्या सोंगट्या, खरा फासा
// १ ते ६ खेळाडू: २–४ साठी चौकोनी बोर्ड, ५–६ साठी षटकोनी बोर्ड; माणसं व टिटवी (बॉट्स) मिसळून
(() => {
  const LD = (window.LD = {});
  const KEY = 'titvi_ludo_v2';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const PH = (n) => (n.startsWith('av-') ? './img/' + n + '.png' : n.includes('/') ? './img/' + n + '.webp' : './img/gm/' + n + '.webp');
  const I = (n, s, st) => `<img class="ld-i" src="${PH(n)}" alt="" draggable="false" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : 0);

  // ---------- रंग ----------
  const COL4 = ['r', 'g', 'b', 'y'];
  const COL6 = ['p', 'r', 'g', 'o', 'b', 'y'];
  const CN = { r: 'लाल', g: 'हिरव्या', b: 'निळ्या', y: 'पिवळ्या', o: 'नारंगी', p: 'जांभळ्या' };
  const HEX = { r: ['#ff7a70', '#d6202e', '#8a0d16'], g: ['#6fdc86', '#1c9a49', '#0b5a27'], b: ['#74bdf7', '#1d7fd0', '#0d3f7c'], y: ['#ffe775', '#f4c21d', '#9a6a00'],
    o: ['#ffbd80', '#f47b20', '#96400c'], p: ['#cf9df0', '#8b3db4', '#4d1a6b'] };
  const BOTS = ['अजय', 'प्रिया', 'राहुल', 'स्वाती', 'गणेश'];
  const FACE = { 'अजय': 'lr_v1', 'प्रिया': 'lr_v2', 'राहुल': 'lr_v3', 'स्वाती': 'lr_v8', 'गणेश': 'lr_v9', 'आनंद': 'lr_v5', 'विक्रम': 'lr_v6', 'मीरा': 'lr_v7', 'सागर': 'lr_v10', 'रोहन': 'lr_v4' };
  // खेळाचे प्रकार
  const KINDS = {
    classic: { t: 'क्लासिक', ic: 'b_star', sub: '६ वर बाहेर • चारही सोंगट्या घरी', goal: 4 },
    quick: { t: 'झटपट', ic: 'b_bolt', sub: '१ किंवा ६ वर बाहेर • दोन सोंगट्या घरी', goal: 2 },
    timed: { t: '५ मिनिटे', ic: 'b_clock', sub: 'गुणांचा खेळ • वेळ संपली की निकाल', goal: 4 }
  };
  const TIMED_MS = 5 * 60 * 1000, TURN_MS = 20000;
  // बोर्डचे रंगरूप
  const THEMES = {
    raja: { t: 'शाही सोनेरी', price: 0, fr: ['#fbe39a', '#b9811f'], rim: '#6b4308', in: '#8a5a12', cell: '#ffffff', line: '#9aa3ad', e: ['#e9c25c', '#a06d16', '#5a3a07'] },
    fort: { t: 'शाही मराठा बोर्ड', price: 500, pic: 'lr_bfort', fr: ['#f0c98a', '#a8703a'], rim: '#5f3a17', in: '#7c4f22', cell: '#fff4dc', line: '#c9a56b', e: ['#d9a765', '#96602c', '#55320f'] },
    diwali: { t: 'दिवाळी उत्सव', price: 800, pic: 'lr_bdiw', fr: ['#ffd56b', '#c4541a'], rim: '#6d0f35', in: '#8d1746', cell: '#fff6e0', line: '#e2ab63', e: ['#d1497a', '#8d1746', '#4b0a24'] },
    classic: { t: 'क्लासिक', price: 200, fr: ['#ffffff', '#ece6f6'], rim: '#d6cbeb', in: '#e9e2f5', cell: '#ffffff', line: '#d8d2e4', e: ['#efeaf8', '#cfc4e6', '#a99bd0'] },
    night: { t: 'चांदरात', price: 300, fr: ['#454ba0', '#1d2052'], rim: '#6b72d6', in: '#15173d', cell: '#262a5e', line: '#40468f', e: ['#4d53a8', '#2c2f72', '#16183f'] },
    wood: { t: 'लाकडी राजवाडा', price: 250, pic: 'lr_bwood', fr: ['#dba268', '#8f5729'], rim: '#6b3d1c', in: '#b77d45', cell: '#fdf3df', line: '#e3c99b', e: ['#c08548', '#8a5222', '#553010'] },
    royal: { t: 'राजवाडा', price: 500, fr: ['#a51d48', '#560c25'], rim: '#e8b84a', in: '#f0cf7a', cell: '#fffaf0', line: '#ecd8a6', e: ['#93173d', '#5e0d27', '#360712'] }
  };
  // फाशांचे प्रकार (दुकान)
  const DICE = {
    classic: { t: 'साधा', price: 0, f: ['#ffffff', '#e9e4f2'], p: ['#6b5b8a', '#1e1433'], p1: ['#fca5a5', '#dc2626'], b: '#d6cfe6' },
    lion: { t: 'सिंहगड फासा', price: 300, pic: 'lr_dlion', f: ['#ffa23d', '#c74a06'], p: ['#fff1b8', '#ffd24a'], p1: ['#fff1b8', '#ffd24a'], b: '#7c2d05', g: '#fdba74' },
    neon: { t: 'निऑन स्टार', price: 1000, pic: 'lr_dneon', f: ['#16215c', '#0a0f33'], p: ['#7dfcff', '#22a9ff'], p1: ['#ff9df5', '#d946ef'], b: '#37c8ff', g: '#38bdf8' },
    trad: { t: 'पारंपरिक फासा', price: 150, pic: 'lr_dtrad', f: ['#efdfbd', '#b99a69'], p: ['#4b3621', '#241708'], p1: ['#4b3621', '#241708'], b: '#80633c' },
    wood: { t: 'सागवानी', price: 200, f: ['#e9b77f', '#a46630'], p: ['#5a3010', '#2b1405'], p1: ['#5a3010', '#2b1405'], b: '#7a4520' },
    ice: { t: 'बर्फ', price: 300, f: ['#f2fdff', '#9fe3f7'], p: ['#38bdf8', '#075985'], p1: ['#38bdf8', '#075985'], b: '#7dd3fc', g: '#bae6fd' },
    warli: { t: 'वारली', price: 350, f: ['#c86a3e', '#8a3a1a'], p: ['#ffffff', '#efe2d6'], p1: ['#ffffff', '#efe2d6'], b: '#5e230c' },
    gold: { t: 'सुवर्ण फासा', price: 600, pic: 'lr_dgold', f: ['#fff3b0', '#dd9d16'], p: ['#7c4a03', '#3f2400'], p1: ['#b91c1c', '#7f1d1d'], b: '#a8670f', g: '#fde68a' },
    diwali: { t: 'दिवाळी', price: 450, f: ['#2c357f', '#10143d'], p: ['#ffe08a', '#f97316'], p1: ['#ffe08a', '#f97316'], b: '#f59e0b', g: '#fbbf24' },
    fire: { t: 'अग्नी', price: 500, f: ['#ff9a4a', '#c81e1e'], p: ['#fffbd1', '#facc15'], p1: ['#fffbd1', '#facc15'], b: '#7f1d1d', g: '#fb923c' },
    paithani: { t: 'पैठणी', price: 600, f: ['#e0349a', '#760e60'], p: ['#fff1b8', '#d4a017'], p1: ['#fff1b8', '#d4a017'], b: '#f2c14e', g: '#f9a8d4' }
  };
  // सोंगट्यांचे प्रकार (दुकान)
  const PAWNS = { stand: { t: 'उभी सोंगटी', price: 0, s: 'P' }, pin: { t: 'पिन टोकन', price: 250, s: 'N' }, coin: { t: 'राजमुद्रा गोट्या', price: 400, s: 'O', pic: 'lr_pseal' }, glit: { t: 'ग्लिटर स्टार', price: 2500, s: 'G', pic: 'lr_pglit' }, king: { t: 'राजा', price: 500, s: 'K' } };
  const AVS = { me: { t: 'माझा फोटो', price: 0 }, chh: { t: 'छत्रपती अवतार', price: 500, pic: 'lr_a1' }, rani: { t: 'राणीसाहेब', price: 300, pic: 'lr_a2' }, mavla: { t: 'वीर मावळा', price: 200, pic: 'lr_a3' }, sardar: { t: 'सरदार', price: 1100, pic: 'lr_a4' } };
  // रोजची कामे
  const MISS = [{ k: 'play', n: 3, t: '३ डाव खेळा', r: 30, ic: 'b_dice' }, { k: 'win', n: 2, t: '२ डाव जिंका', r: 50, ic: 'b_trophy' }, { k: 'cap', n: 5, t: '५ सोंगट्या मारा', r: 40, ic: 'b_vs' }, { k: 'six', n: 8, t: '८ वेळा ६ टाका', r: 30, ic: 'b_star' }];
  // स्पर्धा
  const TBOTS = Object.keys(FACE);
  const TROUND = ['उपांत्यपूर्व फेरी', 'उपांत्य फेरी', 'अंतिम फेरी'];
  const TXP = 300;
  const RXP = [100, 60, 40, 20, 20, 20];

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
      const rc = 6.6, rad = 2.15; const D1 = d0 + 6;
      COL6.forEach((c, k) => {
        B.start[c] = 13 * k; B.home[c] = [1, 2, 3, 4, 5].map((r) => cell(k, 0, r));
        const a = ang(k) + Math.PI / 6; const bc = [Math.cos(a) * rc, Math.sin(a) * rc]; B.baseC[c] = bc;
        const E = [Math.cos(a), Math.sin(a)], M = [-Math.sin(a), Math.cos(a)]; const pt = (r, t) => [E[0] * r + M[0] * t, E[1] * r + M[1] * t];
        B.base[c] = [[7.05, -1.12], [7.05, 0], [7.05, 1.12], [5.65, 0]].map(([r, t]) => pt(r, t)); B.tri = B.tri || {}; const co = Math.hypot(D1, 1.5), an = Math.PI / 6 - Math.atan2(1.5, D1); B.tri[c] = [pt(d0 / Math.cos(Math.PI / 6), 0), pt(co * Math.cos(an), -co * Math.sin(an)), pt(co * Math.cos(an), co * Math.sin(an))];
        const { e, n } = vec(k); B.fin[c] = [[0.9, -0.42], [0.9, 0.42], [1.55, -0.32], [1.55, 0.32]].map(([d, s]) => [e[0] * d + n[0] * s, e[1] * d + n[1] * s]);
        B.arm[c] = { k, e, n };
      });
      B.cell = cell; B.d0 = d0; B.rc = rc; B.rad = rad;
      B.Rv = Math.hypot(D1, 1.5); B.span = B.Rv + 0.5; B.ymin = -B.span; B.ymax = B.span;
    }
    B.safe = new Set(); B.cols.forEach((c) => { B.safe.add(B.start[c]); B.safe.add((B.start[c] + 8) % B.TL); });
    B.idx = (c, p) => (B.start[c] + p) % B.TL;
    B.pos = (c, i, p) => (p === -1 ? B.base[c][i] : p === B.FINP ? B.fin[c][i] : p > B.LAST ? B.home[c][p - B.LAST - 1] : B.track[B.idx(c, p)]);
    BOARDS[N] = B; return B;
  }

  // ---------- सेटिंग व जतन ----------
  const DEFSET = { n: 4, h: 1, me: 'b', lvl: 'auto', names: ['', 'खेळाडू २', 'खेळाडू ३', 'खेळाडू ४', 'खेळाडू ५', 'खेळाडू ६'], sound: true, auto: true, kind: 'classic', tmr: true, v3d: false, theme: 'raja', own: ['raja'], av: 'me', ownA: ['me'], dice: 'classic', ownD: ['classic'], pawn: 'stand', ownP: ['stand'] };
  const DEFPROF = { lose: 0, coins: 300, free: '', xp: 0, games: 0, wins: 0, caps: 0, sixes: 0, streak: 0, best: 0, day: '', dst: 0, spin: '', md: '', mp: {}, mc: [], tw: 0, tp: 0 };
  let ST = { set: Object.assign({}, DEFSET), game: null, prof: Object.assign({}, DEFPROF), tour: null };
  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      ST = { set: Object.assign({}, DEFSET, (s && s.set) || {}), game: (s && s.game) || null, prof: Object.assign({}, DEFPROF, (s && s.prof) || {}), tour: (s && s.tour) || null };
      [['ownD', 'dice', DICE, 'classic'], ['ownP', 'pawn', PAWNS, 'stand'], ['ownA', 'av', AVS, 'me']].forEach(([o, k, L, d]) => { if (!Array.isArray(ST.set[o])) ST.set[o] = [d]; if (!ST.set[o].includes(d)) ST.set[o].unshift(d); if (!L[ST.set[k]] || !ST.set[o].includes(ST.set[k])) ST.set[k] = d; });
      if (!ST.prof.mp || typeof ST.prof.mp !== 'object') ST.prof.mp = {}; if (!Array.isArray(ST.prof.mc)) ST.prof.mc = [];
      if (!Array.isArray(ST.set.own)) ST.set.own = ['raja'];
      if (!ST.set.own.includes('raja')) ST.set.own.unshift('raja');
      if (!THEMES[ST.set.theme] || !ST.set.own.includes(ST.set.theme)) ST.set.theme = 'raja';
      if (!ST.set.lv2) { ST.set.lv2 = 1; if (ST.set.lvl === 'mid') ST.set.lvl = 'auto'; }
      if (!KINDS[ST.set.kind]) ST.set.kind = 'classic';
      if (ST.game && !KINDS[ST.game.kind]) ST.game.kind = 'classic';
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
  const TT = () => THEMES[ST.set.theme] || THEMES.raja;

  const addC = (n) => { ST.prof.coins = Math.max(0, (ST.prof.coins || 0) + n); };
  const CNI = (n = 16) => `<i class="lr-cn" style="width:${n}px;height:${n}px"></i>`;
  const levelOf = (xp) => { let lv = 1, need = 150, base = 0; while (xp >= base + need) { base += need; lv++; need = 150 * lv; } return { lv, cur: xp - base, need }; };
  const dstr = (t) => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const today = () => dstr(Date.now());

  const mDay = () => { const P = ST.prof; if (P.md !== today()) { P.md = today(); P.mp = { play: 0, win: 0, cap: 0, six: 0 }; P.mc = []; } return P; };
  const mAdd = (k, n = 1) => { if (!n) return; const P = mDay(); P.mp[k] = (P.mp[k] || 0) + n; };
  const mReady = () => { const P = mDay(); return MISS.some((m) => (P.mp[m.k] || 0) >= m.n && !P.mc.includes(m.k)); };
  // XP दिला की स्तर वाढला का ते परत करतो
  const addXp = (n) => { const P = ST.prof; const a = levelOf(P.xp).lv; P.xp += n; const b = levelOf(P.xp).lv; return b > a ? b : 0; };
  const hashN = (t) => { let h = 7; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h; };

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
  const clearT = () => { timers.forEach(clearTimeout); timers = []; stopTT(); stopClock(); };
  // चालीसाठी वेळ (माणसांसाठी)
  let ttT = 0, clk = 0;
  function stopTT() { if (ttT) { clearTimeout(ttT); ttT = 0; } if (root) root.querySelectorAll('.ld-pan.tt').forEach((e) => e.classList.remove('tt')); }
  function startTT() {
    stopTT(); const G = g(); if (!G || !root || view !== 'game' || !(ST.set.tmr || G.net) || G.phase === 'over' || cur().bot || cur().net) return;
    const ms = kindOf(G) === 'timed' ? 12000 : TURN_MS;
    const pan = root.querySelector(`.ld-pan[data-seat="${cur().c}"]`);
    if (pan) { pan.style.setProperty('--tt', ms + 'ms'); void pan.offsetWidth; pan.classList.add('tt'); }
    const turn = G.turn, ph = G.phase;
    ttT = setTimeout(() => {
      ttT = 0; const G2 = g(); if (!G2 || !root || view !== 'game' || G2.turn !== turn || G2.phase !== ph) return;
      if (ph === 'roll') { toast('वेळ संपली — फासा आपोआप टाकला'); doRoll(); }
      else if (ph === 'move') { const mv = legal(G2, cur().c, G2.dice); if (mv.length) { toast('वेळ संपली — चाल आपोआप खेळली'); doMove(botPick(G2, cur().c, G2.dice, mv, 'mid')); } }
    }, ms);
  }
  // ५ मिनिटांचे घड्याळ
  function stopClock() { if (clk) { clearInterval(clk); clk = 0; } }
  function paintClock() {
    const el = root && root.querySelector('#ldClock'); const G = g(); if (!el || !G) return;
    const sec = Math.ceil(Math.max(0, G.left ?? TIMED_MS) / 1000);
    el.textContent = MR(Math.floor(sec / 60)) + ':' + MR(String(sec % 60).padStart(2, '0'));
    const box = el.closest('.ld-clk'); if (box) box.classList.toggle('low', sec <= 30);
  }
  function startClock() {
    stopClock(); const G = g(); if (!G || kindOf(G) !== 'timed' || G.phase === 'over') return;
    paintClock();
    clk = setInterval(() => {
      const G2 = g(); if (!G2 || !root || view !== 'game' || G2.phase === 'over') { stopClock(); return; }
      if (document.hidden) return;
      G2.left = Math.max(0, (G2.left ?? TIMED_MS) - 1000); paintClock();
      if (G2.left <= 0) { if (G2.phase !== 'busy') { stopClock(); banner('⏰ वेळ संपली!', '#dc2626'); finish('time'); } }
      else if (G2.left % 10000 === 0) save();
      if (G2.left === 30000) { banner('⏰ ३० सेकंद बाकी!', '#ea580c'); tone(660, 0.12, 'square', 0.06); }
    }, 1000);
  }

  // ---------- नियम (शुद्ध फंक्शन्स) ----------
  const target = (p, d) => (p === -1 ? 0 : p + d);
  const kindOf = (G) => (G && KINDS[G.kind] ? G.kind : 'classic');
  const opens = (G, d) => d === 6 || (d === 1 && kindOf(G) !== 'classic');
  const goalOf = (G) => KINDS[kindOf(G)].goal;
  function legal(G, c, d) {
    const B = board(G.N); const out = [];
    G.pw[c].forEach((p, i) => { if (p === -1 ? opens(G, d) : p < B.FINP && p + d <= B.FINP) out.push(i); });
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
  const homeN = (G, c) => G.pw[c].filter((p) => p === board(G.N).FINP).length;
  const done = (G, c) => homeN(G, c) >= goalOf(G);
  // ५ मिनिटांच्या खेळातील गुण: प्रत्येक पाऊल १, घरी पोहोचली की +२५, मारली की +१५
  const score = (G, c) => { const B = board(G.N); return G.pw[c].reduce((a, p) => a + (p < 0 ? 0 : p === B.FINP ? p + 26 : p + 1), 0) + 15 * ((G.caps && G.caps[c]) || 0); };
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
  function newGame(o) {
    const s = Object.assign({}, ST.set, o || {}); const n = Math.max(2, Math.min(6, s.n)); const h = Math.max(1, Math.min(n, s.h));
    const botNames = (o && o.bots) || BOTS;
    const N = boardFor(n); const cols = seatsFor(n, s.me);
    let b = 0;
    const players = cols.map((c, i) => (i < h
      ? { c, name: i === 0 ? (h === 1 ? myName() : (s.names[0] || myName())) : (s.names[i] || 'खेळाडू ' + MR(i + 1)), me: i === 0, bot: false }
      : { c, name: botNames[b++] || 'टिटवी', bot: true }));
    const order = board(N).cols;
    players.sort((a, z) => order.indexOf(a.c) - order.indexOf(z.c));
    const pw = {}; players.forEach((p) => { pw[p.c] = [-1, -1, -1, -1]; });
    const first = Math.floor(Math.random() * players.length); // कोण आधी खेळणार ते दर डावाला चिठ्ठीने
    const kind = KINDS[s.kind] ? s.kind : 'classic';
    ST.game = { N, h, players, pw, kind, turn: first < 0 ? 0 : first, dice: null, sixes: 0, phase: 'roll', rank: [], lvl: s.lvl === 'auto' || !s.lvl ? (h === 1 && ST.prof.lose >= 2 ? 'easy' : h === 1 && ST.prof.streak >= 2 ? 'hard' : 'mid') : s.lvl, msg: '', t0: Date.now(), caps: {}, sixCount: {} };
    if (kind === 'timed') ST.game.left = TIMED_MS;
    if (o && o.tour !== undefined) ST.game.tour = o.tour;
    save();
  }

  // ---------- दृश्य ----------
  let root = null, view = 'setup', L = null;
  const g = () => ST.game;
  const cur = () => g().players[g().turn];
  const solo = () => g().h === 1;
  const of = (pl) => (pl.me && solo() ? 'तुमची' : esc(pl.name) + 'ची');
  const by = (pl) => (pl.me && solo() ? 'तुम्ही' : esc(pl.name) + 'ने');

  const BG = `<div class="lr-bg"></div>`; const BG0 = `<div class="ld-bg"></div><div class="ld-glow2"></div><svg class="ld-sil" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<g fill="#fff" opacity=".12"><path d="M0 610h22v-22h12v22h16v-34h10l6-10 6 10h10v34h16v-22h12v22h20v-40h8v-14h8v14h8v40h18v234H0z"/><rect x="74" y="520" width="3" height="40"/><path d="M77 520l26 8-26 9z" fill="#fb923c" opacity="1"/>
<path d="M300 640h90v204h-90z"/><path d="M318 640c0-40 12-70 27-96 15 26 27 56 27 96z"/><path d="M336 548c0-14 4-24 9-34 5 10 9 20 9 34z"/><rect x="343" y="500" width="4" height="16"/><path d="M347 500l16 5-16 6z" fill="#fb923c" opacity="1"/>
<path d="M280 700c0-18 6-30 14-42 8 12 14 24 14 42z"/></g>
<path d="M0 760q100-40 200-10t190-20v114H0z" fill="#2e1065" opacity=".55"/></svg>
<img class="ld-fort" src="./img/gm/ld_fort.webp" alt="" aria-hidden="true"><img class="ld-temple" src="./img/gm/ld_temple.webp" alt="" aria-hidden="true">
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
<path d="M11.5 48c1-7 4-11.5 6-15.5" stroke="#fff" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/></symbol>
<symbol id="ldN${c}" viewBox="0 0 40 64"><ellipse cx="20" cy="60" rx="8" ry="2.6" fill="#000" opacity=".32"/><path d="M20 59C17 49 5 39 5 23a15 15 0 0 1 30 0c0 16-12 26-15 36z" fill="url(#ldR${c})" stroke="${d}" stroke-width="1.4"/>
<circle cx="20" cy="23" r="9.2" fill="#fff"/><circle cx="20" cy="23" r="9.2" fill="none" stroke="${d}" stroke-opacity=".35" stroke-width="1.5"/><path d="M20 16.6l1.9 4 4.4.5-3.3 3 .9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.3-3 4.4-.5z" fill="${m}"/><path d="M10 17a11 11 0 0 1 5-6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/></symbol>
<symbol id="ldO${c}" viewBox="0 0 40 64"><ellipse cx="20" cy="58.5" rx="17" ry="4.4" fill="#000" opacity=".3"/><path d="M3 44v8a17 7 0 0 0 34 0v-8z" fill="url(#ldL${c})"/><ellipse cx="20" cy="44" rx="17" ry="7" fill="url(#ldR${c})"/>
<ellipse cx="20" cy="44" rx="12" ry="4.9" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/><path d="M20 40.4l1.4 2.4 3.2.3-2.4 1.6.7 2.5-2.9-1.3-2.9 1.3.7-2.5-2.4-1.6 3.2-.3z" fill="#fff" opacity=".95"/>
<path d="M3 48v4" stroke="#fff" stroke-width="1.4" opacity=".35"/></symbol>
<symbol id="ldK${c}" viewBox="0 0 40 64"><ellipse cx="20" cy="59.5" rx="17" ry="4.4" fill="#000" opacity=".3"/>
<path d="M3 51.5h34v3.6a17 5.4 0 0 1-34 0z" fill="url(#ldL${c})"/><ellipse cx="20" cy="51.5" rx="17" ry="5.2" fill="${m}"/><ellipse cx="20" cy="51" rx="14.5" ry="4" fill="${a}" opacity=".55"/>
<path d="M7.5 51.5C8.5 42 14 36.5 14.8 30h10.4c.8 6.5 6.3 12 7.3 21.5z" fill="url(#ldL${c})"/><ellipse cx="20" cy="30" rx="10.8" ry="3.4" fill="${d}"/>
<path d="M8.5 28.5L7 11l6.6 7.4L20 6l6.4 12.4L33 11l-1.5 17.5z" fill="url(#ldR${c})" stroke="${d}" stroke-width="1.2" stroke-linejoin="round"/><ellipse cx="20" cy="28.6" rx="11.6" ry="3" fill="#fbbf24"/>
<circle cx="7" cy="11" r="2.4" fill="#fde047"/><circle cx="20" cy="6" r="2.6" fill="#fde047"/><circle cx="33" cy="11" r="2.4" fill="#fde047"/><circle cx="20" cy="21" r="3" fill="#fff" opacity=".9"/>
<path d="M11.5 48c1-7 4-11.5 6-15.5" stroke="#fff" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/></symbol>`;
  }).join('') + Object.keys(HEX).map((c) => `<symbol id="ldG${c}" viewBox="0 0 40 64"><use href="#ldP${c}"/><path d="M3 40C8 50 32 46 38 30" fill="none" stroke="#fff4b0" stroke-width="2.6" stroke-linecap="round"/><g fill="#fff"><circle cx="14" cy="42" r="1.3"/><circle cx="23" cy="36" r="1.1"/><circle cx="26" cy="46" r="1.3"/><circle cx="25" cy="14" r="1.2"/><path d="M36 24l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM5 31l.8 2.2L8 34l-2.2.8L5 37l-.8-2.2L2 34l2.2-.8z"/></g></symbol>`).join('') + `<linearGradient id="lrGd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".3" stop-color="#d9a536"/><stop offset=".5" stop-color="#fbe7a0"/><stop offset=".75" stop-color="#b27a1c"/><stop offset="1" stop-color="#f3d47a"/></linearGradient><linearGradient id="ldFr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece6f6"/></linearGradient>
<linearGradient id="ldGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#fbbf24"/><stop offset="1" stop-color="#b45309"/></linearGradient>
<linearGradient id="ldShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs></svg>`;

  const pawnSvg = (c, st) => `<svg viewBox="0 0 40 64" width="100%" height="100%"><use href="#ld${(PAWNS[st || ST.set.pawn] || PAWNS.stand).s}${c}"/></svg>`;
  const star = (cx, cy, R, r, fill, extra = '') => `<polygon points="${Array.from({ length: 10 }, (_, i) => { const rr = i % 2 ? r : R; const a = i * Math.PI / 5; return `${(cx + rr * Math.sin(a)).toFixed(2)},${(cy - rr * Math.cos(a)).toFixed(2)}`; }).join(' ')}" fill="${fill}" ${extra}/>`;
  const arrowAt = (x, y, ang, s, fill) => `<path transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(ang * 180 / Math.PI).toFixed(1)}) scale(${s})" d="M-.45 -.3L.15 -.3L.15 -.5L.55 0L.15 .5L.15 .3L-.45 .3z" fill="${fill}"/>`;

  const frDefs = (T) => `<defs><linearGradient id="ldFrT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.fr[0]}"/><stop offset="1" stop-color="${T.fr[1]}"/></linearGradient></defs>`;
  // चौकोनी बोर्ड (२–४ जण)
  function board4Svg() {
    const c = 40, o = 20; const X = (k) => o + k * c; const T = TT(); const B = board(4);
    let s = `<svg class="ld-bsvg" viewBox="0 0 640 640" width="100%" height="100%">${frDefs(T)}<rect x="1" y="1" width="638" height="638" rx="16" fill="url(#ldFrT)" stroke="${T.rim}" stroke-width="2"/>
<rect x="8" y="8" width="624" height="624" rx="10" fill="#0c2850" stroke="#fff3c4" stroke-opacity=".6" stroke-width="1.5"/><rect x="13" y="13" width="614" height="614" rx="6" fill="url(#ldFrT)"/><rect x="${o}" y="${o}" width="600" height="600" fill="${T.cell}"/>`;
    const lineArrow = (x, y, a, col) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-12 0H11M3 -7.5L11 0L3 7.5" fill="none" stroke="${col}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (let r = 0; r < 15; r++) for (let k = 0; k < 15; k++) {
      const arm = (k >= 6 && k <= 8 && (r < 6 || r > 8)) || (r >= 6 && r <= 8 && (k < 6 || k > 8)); if (!arm) continue;
      let f = T.cell;
      COL4.forEach((cc) => { if (HOME4[cc].some(([a, b]) => a === r && b === k)) f = HEX[cc][1]; const st = TRACK4[B.start[cc]]; if (st[0] === r && st[1] === k) f = HEX[cc][1]; });
      s += `<rect x="${X(k)}" y="${X(r)}" width="${c}" height="${c}" fill="${f}" stroke="${T.line}" stroke-width="1.4"/>`;
      const ti = TRACK4.findIndex(([a, b]) => a === r && b === k);
      if (B.safe.has(ti)) { const isS = Object.values(B.start).includes(ti); s += star(X(k) + 20, X(r) + 20, 14, 6.4, isS ? 'none' : 'url(#ldGold)', isS ? 'stroke="#fff" stroke-width="2.2" stroke-linejoin="round"' : 'stroke="#8a5a12" stroke-width="1.4" stroke-linejoin="round"'); }
    }
    s += lineArrow(X(0) + 20, X(7) + 20, 0, HEX.r[1]) + lineArrow(X(7) + 20, X(0) + 20, 90, HEX.g[1]) + lineArrow(X(14) + 20, X(7) + 20, 180, HEX.b[1]) + lineArrow(X(7) + 20, X(14) + 20, -90, HEX.y[1]);
    COL4.forEach((cc) => {
      const [r0, c0] = BASE4[cc]; const [a, m, d] = HEX[cc]; const x = X(c0), y = X(r0);
      s += `<rect x="${x}" y="${y}" width="240" height="240" fill="${m}"/><rect x="${x + 36}" y="${y + 36}" width="168" height="168" rx="12" fill="url(#lrGd)" stroke="${d}" stroke-width="2"/><rect x="${x + 42}" y="${y + 42}" width="156" height="156" rx="7" fill="#fff"/><rect x="${x + 42}" y="${y + 42}" width="156" height="156" rx="7" fill="${a}" opacity=".22"/>`;
      [[36, 36, 0], [204, 36, 90], [204, 204, 180], [36, 204, 270]].forEach(([dx, dy, rt]) => { s += `<g transform="translate(${x + dx} ${y + dy}) rotate(${rt})"><path d="M-7 24C-13 8 8 -13 24 -7C14 -4 18 4 9 3C10 12 3 11 4 17C1 14 -4 16 -7 24z" fill="url(#lrGd)" stroke="${d}" stroke-width="1.2"/><circle cx="1" cy="1" r="4" fill="#fff0b8"/></g>`; });
      [[120, 34], [120, 206], [34, 120], [206, 120]].forEach(([dx, dy]) => { s += `<path d="M${x + dx - 9} ${y + dy}l9-7 9 7-9 7z" fill="url(#lrGd)" stroke="${d}" stroke-width="1"/>`; });
      s += SLOT4.map(([dr, dc]) => `<circle cx="${x + dc * c}" cy="${y + dr * c + 3}" r="20" fill="${m}" stroke="${d}" stroke-opacity=".4" stroke-width="2"/>`).join('') + `<image href="./img/gm/lr_crown.webp" x="${x + 94}" y="${y + 98}" width="52" height="36"/>`;
    });
    const m = o + 7.5 * c, a6 = X(6), a9 = X(9);
    s += `<polygon points="${a6},${a6} ${a6},${a9} ${m},${m}" fill="${HEX.r[1]}"/><polygon points="${a6},${a6} ${a9},${a6} ${m},${m}" fill="${HEX.g[1]}"/><polygon points="${a9},${a6} ${a9},${a9} ${m},${m}" fill="${HEX.b[1]}"/><polygon points="${a6},${a9} ${a9},${a9} ${m},${m}" fill="${HEX.y[1]}"/>
<path d="M${a6} ${a6}L${a9} ${a9}M${a9} ${a6}L${a6} ${a9}" stroke="url(#lrGd)" stroke-width="3"/><rect x="${a6}" y="${a6}" width="120" height="120" fill="none" stroke="url(#lrGd)" stroke-width="5"/><image href="./img/gm/lr_crown.webp" x="${m - 30}" y="${m - 21}" width="60" height="42"/>`;
    [[0, 0, 0], [640, 0, 90], [640, 640, 180], [0, 640, 270]].forEach(([x, y, r]) => { s += `<image href="./img/gm/lr_bcorner.webp" x="-3" y="-3" width="78" height="78" transform="translate(${x} ${y}) rotate(${r})"/>`; });
    return s + '</svg>';
  }

  // षटकोनी बोर्ड (५–६ जण)
  function board6Svg() {
    const B = board(6); const S = B.span; const sc = 40; const U = (v) => (v * sc).toFixed(2); const T = TT();
    const P = (pt) => `${U(pt[0])},${U(pt[1])}`;
    const quad = (k, col, rft) => { const { e, n } = B.arm[B.cols[k]]; const d = B.d0 + (5 - rft); return [[d, col - 0.5], [d + 1, col - 0.5], [d + 1, col + 0.5], [d, col + 0.5]].map(([a, b]) => [e[0] * a + n[0] * b, e[1] * a + n[1] * b]); };
    const rim = []; B.cols.forEach((c) => { rim.push(B.tri[c][1], B.tri[c][2]); });
    const out = (f) => rim.map((p) => P([p[0] * f, p[1] * f])).join(' ');
    const line = (x, y, a, col) => `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 180 / Math.PI).toFixed(1)})" d="M-12 0H11M3 -7.5L11 0L3 7.5" fill="none" stroke="${col}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    let s = `<svg class="ld-bsvg" viewBox="${-S * sc} ${-S * sc} ${2 * S * sc} ${2 * S * sc}" width="100%" height="100%">${frDefs(T)}<polygon points="${out(1.045)}" fill="url(#ldFrT)" stroke="${T.rim}" stroke-width="3" stroke-linejoin="round"/><polygon points="${out(1.012)}" fill="${T.in}"/>`;
    B.cols.forEach((c, k) => {
      const [a, m, d] = HEX[c]; const t = B.tri[c]; const g0 = [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3]; const inn = t.map((p) => [g0[0] + (p[0] - g0[0]) * 0.66, g0[1] + (p[1] - g0[1]) * 0.66]);
      s += `<polygon points="${t.map(P).join(' ')}" fill="${m}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/><polygon points="${inn.map(P).join(' ')}" fill="#fff" stroke="${d}" stroke-opacity=".5" stroke-width="2"/>` + B.base[c].map(([x, y]) => `<ellipse cx="${U(x)}" cy="${U(y + 0.12)}" rx="${U(0.42)}" ry="${U(0.3)}" fill="${m}" opacity=".45"/>`).join('');
      for (const col of [-1, 0, 1]) for (let r = 0; r < 6; r++) {
        const on = (col === 0 && r >= 1) || (col === 1 && r === 1);
        s += `<polygon points="${quad(k, col, r).map(P).join(' ')}" fill="${on ? m : T.cell}" stroke="#6b4a1c" stroke-opacity=".65" stroke-width="1.5"/>`;
        const ctr = B.cell(k, col, r), cx = ctr[0] * sc, cy = ctr[1] * sc;
        if (col === 1 && r === 1) s += star(cx, cy, 13, 6, 'none', 'stroke="#fff" stroke-width="2.2" stroke-linejoin="round"');
        if (col === -1 && r === 2) s += star(cx, cy, 14, 6.4, 'url(#ldGold)', 'stroke="#8a5a12" stroke-width="1.4" stroke-linejoin="round"');
        if (col === 0 && r === 0) s += line(cx, cy, Math.atan2(-B.arm[c].e[1], -B.arm[c].e[0]), m);
      }
    });
    const Rr = B.d0 / Math.cos(Math.PI / 6);
    B.cols.forEach((c, k) => { const a1 = Math.PI + k * Math.PI / 3 - Math.PI / 6, a2 = a1 + Math.PI / 3; s += `<polygon points="0,0 ${U(Math.cos(a1) * Rr)},${U(Math.sin(a1) * Rr)} ${U(Math.cos(a2) * Rr)},${U(Math.sin(a2) * Rr)}" fill="${HEX[c][1]}" stroke="#4a2f0a" stroke-opacity=".6" stroke-width="2"/>`; });
    const hx = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return P([Math.cos(a) * 1.45, Math.sin(a) * 1.45]); }).join(' ');
    return s + `<polygon points="${hx}" fill="#2b2b33" stroke="url(#lrGd)" stroke-width="4"/><image href="./img/gm/lr_crown.webp" x="-40" y="-28" width="80" height="56"/></svg>`;
  }

  // ---------- माप व प्रक्षेपण ----------
  function measure() {
    const G = g(); const B = board(G.N);
    const vw = root.clientWidth, vh = root.clientHeight;
    const flat = ST.set.v3d === false || G.N === 6;
    const TH = flat ? 0 : (G.N === 6 ? 25 : 30) * Math.PI / 180;
    const rowsH = G.N === 6 ? 92 : 78;
    const avail = vh - 66 - rowsH * 2 - 46 - 66 - 24;
    const ratio = (B.ymax - B.ymin) / (2 * B.span);
    let W = Math.min((vw - 12) / (flat ? 1.0 : 1.14), avail / (ratio * (flat ? 1.0 : 0.97)), 470); W = Math.max(240, W);
    const P = W * 2.1, T = flat ? 2 : Math.max(12, W * 0.05), unit = W / (2 * B.span);
    const sin = Math.sin(TH), cos = Math.cos(TH);
    const py = (y) => { const v = y * unit; const s = P / (P - v * sin); return v * cos * s; };
    const top = -py(B.ymin), bot = py(B.ymax);
    L = { vw, W, P, T, unit, sin, cos, TH, flat, cx: vw / 2, cy: top + 8, stageH: top + bot + T + 18, rowsH };
    return L;
  }
  function proj(x, y) {
    const u = x * L.unit, v = y * L.unit; const s = L.P / (L.P - v * L.sin);
    return { x: L.cx + u * s, y: L.cy + v * L.cos * s, s };
  }

  // ---------- मांडणी ----------
  function shell(inner, full) {
    if (full) return DEFS + BG0 + `<div class="ld-main full">${inner}</div>`;
    const G = g(); const k = view === 'game' && G ? kindOf(G) : '';
    const title = view === 'game' && G && G.tour !== undefined ? `<div class="ld-title mid"><span class="ld-kchip">${I('b_trophy', 26)}<b>टिटवी महासंग्राम</b><small>${TROUND[G.tour]}</small></span></div>`
      : k === 'timed' ? `<div class="ld-title mid"><span class="ld-clk">${I('b_clock', 28)}<b id="ldClock">५:००</b></span></div>`
      : k === 'quick' ? `<div class="ld-title mid"><span class="ld-kchip">${I('b_bolt', 26)}<b>झटपट</b><small>२ सोंगट्या घरी</small></span></div>`
      : `<div class="ld-title mid"><span class="lr-plate">${I('lr_crown', 26)}<b>टिटवी लुडो</b></span></div>`;
    if (view === 'lobby') return DEFS + BG + `<div class="ld-main lob">${inner}</div>`;
    return DEFS + BG + `<div class="ld-top"><button class="ld-gb" aria-label="मागे" onclick="LD.back()">${I('mu/b_back', 26)}</button>
${title}
<button class="ld-gb bl" aria-label="आवाज" onclick="LD.sound()">${I('mu/m_speaker', 28, ST.set.sound ? '' : 'opacity:.35;filter:grayscale(1)')}</button>
<button class="ld-gb" aria-label="मेनू" onclick="LD.menu()">${I('mu/b_gear', 28)}</button></div><div class="ld-main">${inner}</div>`;
  }
  const meImg = () => { const A = AVS[ST.set.av]; return A && A.pic ? `<img class="pk" src="${PH(A.pic)}" alt="">` : '<img data-me="1" src="./img/av-me.png" alt="">'; };
  function avatarHtml(pl) {
    if (pl.bot) return `<span class="ld-av"><img src="${PH(FACE[pl.name] || 'lr_v4')}" alt=""></span>`;
    if (pl.me) return `<span class="ld-av">${meImg()}</span>`;
    return `<span class="ld-av ini" style="background:linear-gradient(135deg,${HEX[pl.c][0]},${HEX[pl.c][2]})">${esc(String(pl.name).trim().charAt(0) || '?')}</span>`;
  }
  const status = (G, c) => {
    if (kindOf(G) === 'timed') return '⭐ ' + MR(score(G, c)) + ' गुण';
    const rk = G.rank.indexOf(c); return rk >= 0 ? '🏆 ' + MR(rk + 1) + ' क्रमांक' : '🏠 ' + MR(homeN(G, c)) + '/' + MR(goalOf(G)) + ' घरी';
  };
  const lvBadge = (pl) => { const lv = pl.me ? levelOf(ST.prof.xp).lv : pl.bot ? 2 + hashN(pl.name) % 24 : 0; return lv ? `<em class="ld-lvb">★${MR(lv)}</em>` : ''; };
  function panel(c, right) {
    const G = g(); const pl = G.players.find((p) => p.c === c);
    if (!pl) return `<div class="ld-pan off" data-seat="${c}"></div>`;
    return `<div class="ld-pan${right ? ' rt' : ''}" data-seat="${c}" style="--c:${HEX[c][1]};--d:${HEX[c][2]}"><span class="ld-avw">${avatarHtml(pl)}<svg class="ld-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength="100"/></svg>${lvBadge(pl)}</span><span class="ld-nm"><b>${pl.bot ? '🤖 ' : ''}${esc(pl.name)}</b><small>${status(G, c)}</small></span><span class="ld-dslot" onclick="LD.roll('${c}')"></span></div>`;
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
  const diceVars = (k) => { const D = DICE[k] || DICE.classic; return `--df1:${D.f[0]};--df2:${D.f[1]};--dp1:${D.p[0]};--dp2:${D.p[1]};--dq1:${D.p1[0]};--dq2:${D.p1[1]};--db:${D.b};--dg:${D.g || 'transparent'}`; };
  const dieHtml = () => `<div class="ld-die sk-${ST.set.dice}${(DICE[ST.set.dice] || {}).g ? ' glow' : ''}" id="ldDie" role="button" aria-label="फासा टाका" onclick="LD.roll()" style="${diceVars(ST.set.dice)}"><div class="ld-cube" id="ldCube">${face(1, 'f1')}${face(6, 'f6')}${face(3, 'f3')}${face(4, 'f4')}${face(2, 'f2')}${face(5, 'f5')}</div><span class="ld-tap">टॅप करा</span></div>`;
  const ROT = { 1: 'rotateX(0deg) rotateY(0deg)', 6: 'rotateY(180deg)', 3: 'rotateY(-90deg)', 4: 'rotateY(90deg)', 2: 'rotateX(-90deg)', 5: 'rotateX(90deg)' };

  function edgeSvg() {
    const G = g(); const b = L; const T = TT();
    if (b.flat) return '';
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
<svg class="ld-edge6" width="${b.vw}" height="${b.stageH}" viewBox="0 0 ${b.vw} ${b.stageH}"><defs><linearGradient id="ldEg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.e[0]}"/><stop offset=".55" stop-color="${T.e[1]}"/><stop offset="1" stop-color="${T.e[2]}"/></linearGradient></defs><polygon points="${top} ${botp}" fill="url(#ldEg)" stroke-linejoin="round"/></svg>`;
  }
  const emo = (e) => `<button class="ld-em" aria-label="प्रतिक्रिया ${e}" onclick="LD.react('${e}')">${e}</button>`;
  function gameHtml() {
    measure();
    const G = g(); const b = L; const [top, bot] = seatRows(); const three = G.N === 6;
    const pcs = [];
    G.players.forEach((pl) => [0, 1, 2, 3].forEach((i) => pcs.push(`<button class="ld-pw" data-c="${pl.c}" data-i="${i}" aria-label="${CN[pl.c]} सोंगटी ${MR(i + 1)}" onclick="LD.pick('${pl.c}',${i})"><span class="ld-glow"></span>${pawnSvg(pl.c)}<span class="ld-hit"></span></button>`)));
    const row = (list) => `<div class="ld-row${three ? ' three' : ''}">${list.map((c, i) => panel(c, !three && i === 1)).join('')}</div>`;
    return `${row(top)}
<div class="ld-stage" style="height:${b.stageH}px"><div class="ld-rays2" style="top:${b.cy}px"></div>${edgeSvg()}
<div class="ld-board${b.flat ? ' flat' : ''}" style="left:${b.cx - b.W / 2}px;top:${b.cy - b.W / 2}px;width:${b.W}px;height:${b.W}px;transform:perspective(${b.P}px) rotateX(${(b.TH * 180 / Math.PI).toFixed(1)}deg)">${G.N === 4 ? board4Svg() : board6Svg()}</div>
<div class="ld-pcs">${pcs.join('')}</div><div class="ld-fx" id="ldFx"></div></div>
${row(bot)}<div class="ld-msg" id="ldMsg"></div>
<div class="lr-foot"><div class="ld-react">${['👏', '😂', '😮'].map(emo).join('')}</div><button class="lr-roll" id="lrRoll" onclick="LD.roll()">${I('b_dice', 34)}<b>फासा टाका</b>${ST.prof.games < 2 ? '<em>👆</em>' : ''}</button><div class="ld-react">${['😡', '🙏', '🎉'].map(emo).join('')}</div></div>${dieHtml()}`;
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
    const w = L.unit * (L.flat ? (g().N === 6 ? 0.95 : 1.12) : (g().N === 6 ? 1.3 : 1.55)), h = w * 1.6;
    root.querySelectorAll('.ld-pw').forEach((el) => {
      const c = el.dataset.c, i = +el.dataset.i, p = G.pw[c][i];
      let [x, y] = B.pos(c, i, p); let sc = 1;
      if (p !== -1 && p !== B.FINP) {
        const grp = cellMap[x.toFixed(2) + ',' + y.toFixed(2)] || [];
        if (grp.length > 1) { const j = grp.findIndex(([a, b]) => a === c && b === i); const o = (offs[Math.min(4, grp.length)] || offs[4])[Math.min(j, 3)]; x += o[0]; y += o[1]; sc = 0.78; }
      }
      if (p === B.FINP) sc = 0.6;
      if (p === -1) sc = G.N === 6 ? 1.05 : 1.2;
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
      die.classList.toggle('wait', G.phase === 'roll' && !cur().bot && !cur().net); const rb = root.querySelector('#lrRoll'); if (rb) rb.classList.toggle('on', G.phase === 'roll' && !cur().bot && !cur().net);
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

  function paintTheme() {
    if (!root) return; const T = TT();
    root.className = 'ld th-' + ST.set.theme + (view === 'lobby' ? ' v-lobby' : '');
    root.style.setProperty('--e1', T.e[0]); root.style.setProperty('--e2', T.e[1]); root.style.setProperty('--e3', T.e[2]);
  }
  function render() {
    if (!root) return;
    clearT(); paintTheme(); const sh = document.getElementById('ldSheet'); if (sh) sh.remove();
    if (view === 'game' && g()) {
      if (g().net) netReplay(g());
      root.innerHTML = shell(gameHtml());
      layout(); refreshPanels(); say(g().msg || '');
      showDie(g().dice || 1);
      hookAvatar(); resume(); startClock();
    } else if (view === 'result' && g()) {
      root.innerHTML = shell(resultHtml(), true); hookAvatar();
      const rw = g().rw;
      if (rw && !rw.shown) {
        rw.shown = true; save();
        later(() => toast(`⭐ +${MR(rw.xp)} XP • +${MR(rw.xp)} नाणी${rw.tour === 'won' ? ' • 🏆 टिटवी महासंग्राम!' : ''}`), 900);
        if (rw.up) later(() => { banner(`🎉 स्तर ${MR(rw.up)} गाठला!`, '#7c3aed'); SND.home(); }, 2200);
      }
    } else if (view === 'setup') {
      root.innerHTML = shell(setupHtml());
    } else {
      view = 'lobby'; paintTheme(); root.innerHTML = shell(lobbyHtml()); hookAvatar();
    }
  }
  function redrawGame() {
    if (!root || view !== 'game' || !g()) return;
    const keep = g(); paintTheme();
    root.querySelector('.ld-main').innerHTML = gameHtml(); layout(); refreshPanels(); say(keep.msg || ''); showDie(keep.dice || 1); hookAvatar();
    if (keep.phase === 'move' && !cur().bot && !cur().net) marks(legal(keep, cur().c, keep.dice));
    if (ttT) { const t = ttT; stopTT(); clearTimeout(t); startTT(); }
  }
  function hookAvatar() {
    const av = localStorage.getItem('titvi_avatar_media_v1');
    if (av && window.TitviMedia) window.TitviMedia.url(av).then((u) => { if (u && root) root.querySelectorAll('img[data-me="1"]').forEach((i) => { i.src = u; }); }).catch(() => {});
  }

  // ---------- लॉबी ----------
  const meAv = () => `<span class="ld-av me">${meImg()}</span>`;
  let tab = 'home', decorCat = 'dice';
  const CATS = { dice: { t: 'फासे', L: DICE, key: 'dice', ic: 'b_dice' }, pawn: { t: 'गोट्या', L: PAWNS, key: 'pawn', ic: 'b_pin' }, board: { t: 'बोर्ड', L: THEMES, key: 'theme', ic: 'g_ludo' }, av: { t: 'अवतार', L: AVS, key: 'av', ic: 'lr_v3' } };
  const OWN = { dice: 'ownD', pawn: 'ownP', board: 'own', av: 'ownA' };
  const owns = (cat, k) => ST.set[OWN[cat]].includes(k);
  const NAV = [['tasks', 'b_mission', 'कामे'], ['tour', 'b_trophy', 'स्पर्धा'], ['home', 'b_home', 'होम'], ['decor', 'b_paint', 'दुकान'], ['me', 'b_stats', 'माहिती']];
  const VIVID = [['#f472b6', '#db2777'], ['#60a5fa', '#2563eb'], ['#34d399', '#059669'], ['#fbbf24', '#ea580c'], ['#a78bfa', '#7c3aed'], ['#22d3ee', '#0891b2'], ['#fb7185', '#e11d48'], ['#a3e635', '#65a30d']];
  function lobbyHtml() {
    const body = tab === 'tasks' ? tasksHtml() : tab === 'tour' ? tourHtml() : tab === 'decor' ? decorHtml() : tab === 'me' ? meHtml() : homeHtml();
    const nav = NAV.map(([k, ic, t]) => `<button class="n-${k}${tab === k ? ' on' : ''}${k === 'home' ? ' hm' : ''}" onclick="LD.tab('${k}')" aria-label="${t}"><span class="ni">${I(ic, k === 'home' ? 40 : 32)}${k === 'tasks' && mReady() ? '<i class="dot"></i>' : ''}</span><b>${t}</b></button>`).join('');
    return `<div class="ld-lobby t-${tab}">${tab === 'home' ? '<i class="lr-k k1"></i><i class="lr-k k2"></i><i class="lr-k k3"></i><i class="lr-k k4"></i>' : ''}<div class="lr-top"><button class="lr-ib" onclick="LD.back()" aria-label="मागे">${I('mu/b_back', 24)}</button><button class="lr-ib" onclick="LD.menu()" aria-label="सेटिंग">${I('mu/b_gear', 24)}</button><span class="sp"></span><button class="lr-coin" onclick="LD.free()" aria-label="नाणी">${CNI(22)}<b>${MR(ST.prof.coins)}</b><i class="pl">+</i></button></div>${body}</div><nav class="ld-nav">${nav}</nav>`;
  }
  const profBar = () => { const L0 = levelOf(ST.prof.xp); return `<div class="ld-prof"><button class="ld-mebtn" onclick="LD.tab('me')" aria-label="माझी माहिती">${meAv()}<span class="nm"><b>${esc(myName())}</b><span class="lv"><em>★ स्तर ${MR(L0.lv)}</em><span class="bar"><i style="width:${Math.round(L0.cur / L0.need * 100)}%"></i></span></span></span></button>
<button class="cups" onclick="LD.tab('tour')" aria-label="जिंकलेले चषक">${I('b_trophy', 30)}<b>${MR(ST.prof.tw)}</b></button></div>`; };
  const secHead = (ic, t, sub) => `<div class="ld-sech">${I(ic, 46)}<div><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</div></div>`;
  function homeHtml() {
    const G = ST.game;
    const resumeB = G && G.phase !== 'over' ? `<button class="ld-resume" onclick="LD.cont()">${I('mu/b_play', 30)}<span><b>चालू डाव पुढे खेळा</b><small>${G.players.map((p) => esc(p.name)).join(', ')}</small></span><em>›</em></button>` : '';
    const tile = (k, ic, t, t2, sub, cls) => `<button class="lr-tile ${cls}" onclick="LD.mode('${k}')"><b>${t}</b><img src="${PH(ic)}" alt="" draggable="false"><b class="t2">${t2}</b><small>${sub}</small></button>`;
    const pill = (fn, ic, t, cls) => `<button class="lr-pill ${cls || ''}" onclick="${fn}"><img src="${PH(ic)}" alt="" draggable="false"><b>${t}</b></button>`;
    return `<div class="lr-logo"><img class="cr" src="${PH('lr_crown')}" alt=""><img class="d1" src="${PH('lr_ldice')}" alt=""><img class="d2" src="${PH('lr_rdice')}" alt=""><h1 data-t="टिटवी लुडो">टिटवी <span>लुडो</span></h1><em>भव्य गेमिंग अनुभव!</em></div>
<button class="lr-ban" onclick="LD.tab('tour')"><img class="l" src="${PH('lr_cup')}" alt=""><img class="r" src="${PH('lr_pawns')}" alt=""><span><b>✦ महासंग्राम ✦</b><small>रोज खेळा, बक्षिसे जिंका!</small></span><em>टूर्नामेंट सुरू आहे!</em></button>
${resumeB}
<div class="lr-tiles">${tile('online', 'lr_online', 'कोड टाका', 'मित्राची खोली', 'ऑनलाइन', 'bl')}${tile('room', 'lr_friends', 'मित्रांसोबत', 'खोली बनवा', 'ऑनलाइन', 'rd')}${tile('bot', 'lr_robot', 'संगणकासोबत', 'संगणक खेळ', 'ऑफलाइन खेळा', 'gr')}${tile('pass', 'lr_phone', 'पास अँड प्ले', 'स्थानिक खेळ', 'एकाच फोनवर', 'or')}</div>
<div class="lr-pills">${pill("LD.tab('tour')", 'lr_tour', 'टूर्नामेंट')}${pill('LD.wheel()', 'lr_wheel', 'फिरवा आणि जिंका', 'pu')}${pill('LD.rules()', 'lr_book', 'सोपे नियम')}</div>
<button class="lr-free${ST.prof.free === today() ? ' got' : ''}" onclick="LD.free()">${`<img src="${PH('lr_chest')}" alt="">`}<b>मोफत कॉइन्स</b></button>`;
  }
  // ----- रोजची कामे
  function tasksHtml() {
    const P = mDay(); const doneN = MISS.filter((m) => P.mc.includes(m.k)).length;
    const rows = MISS.map((m, i) => { const v = Math.min(m.n, P.mp[m.k] || 0); const done = v >= m.n, got = P.mc.includes(m.k);
      return `<div class="ld-mis m${i}${got ? ' got' : done ? ' done' : ''}"><span class="mi">${I(m.ic, 38)}</span><div class="mt"><b>${m.t}</b><span class="bar"><i style="width:${Math.round(v / m.n * 100)}%"></i></span><small>${MR(v)}/${MR(m.n)}</small></div>${got ? '<em class="ok">✓ मिळालं</em>' : done ? `<button onclick="LD.mclaim('${m.k}')">${CNI(14)} +${MR(m.r)} घ्या</button>` : `<em>${CNI(14)} ${MR(m.r)}</em>`}</div>`; }).join('');
    return `${profBar()}<div class="ld-panel c-pink">${secHead('b_mission', 'रोजची कामे', 'आज पूर्ण करा, नाणी आणि XP मिळवा')}
<div class="ld-tprog"><span>आज पूर्ण</span><b>${MR(doneN)}/${MR(MISS.length)}</b><span class="bar"><i style="width:${Math.round(doneN / MISS.length * 100)}%"></i></span></div>${rows}
<p class="ld-dsub">रोज रात्री १२ नंतर नवी कामे मिळतात</p></div>`;
  }
  // ----- स्पर्धा
  function tourOpp(T) { return T.round === 0 ? 1 : T.round === 1 ? T.r1[1] : T.r2[1]; }
  function tourHtml() {
    const T = ST.tour; const P = ST.prof;
    const active = T && !T.out && !T.won;
    const nm = (i, win, lose) => `<span class="${i === 0 ? 'me ' : ''}${win ? 'w' : ''}${lose ? ' l' : ''}">${esc(T.names[i])}</span>`;
    let bracket = '';
    if (T) {
      const r0done = T.round >= 1 || T.out; const r1done = T.round >= 2 || (T.out && T.round >= 1); const r2done = T.won || (T.out && T.round >= 2);
      const meW0 = T.round >= 1, meW1 = T.round >= 2;
      const m1 = [[0, 1, r0done ? (meW0 ? 0 : 1) : -1], [2, 3, r0done ? T.r1[1] : -1], [4, 5, r0done ? T.r1[2] : -1], [6, 7, r0done ? T.r1[3] : -1]];
      const s1a = meW0 ? 0 : r0done ? 1 : -1, s1b = r0done ? T.r1[1] : -1, s2a = r0done ? T.r1[2] : -1, s2b = r0done ? T.r1[3] : -1;
      const card = (a, b, w, cur) => `<div class="ld-mt${cur ? ' cur' : ''}">${a >= 0 ? nm(a, w === a, w >= 0 && w !== a) : '<span class="q">?</span>'}<i>वि.</i>${b >= 0 ? nm(b, w === b, w >= 0 && w !== b) : '<span class="q">?</span>'}</div>`;
      const fa = meW1 ? 0 : r1done ? T.r1[1] : -1, fb = r1done ? T.r2[1] : -1;
      const fw = T.won ? 0 : r2done ? T.r2[1] : -1;
      bracket = `<div class="ld-br"><b class="rh r0">${TROUND[0]}</b><div class="g4">${m1.map(([a, b, w], i) => card(a, b, w, i === 0 && active && T.round === 0)).join('')}</div>
<b class="rh r1">${TROUND[1]}</b><div class="g2">${card(s1a, s1b, r1done ? (meW1 ? 0 : T.r1[1]) : -1, active && T.round === 1)}${card(s2a, s2b, r1done ? T.r2[1] : -1, false)}</div>
<b class="rh r2">${TROUND[2]}</b><div class="g1">${card(fa, fb, fw, active && T.round === 2)}</div>
<div class="ld-champ">${I('b_trophy', 52)}<span>${fw >= 0 ? `<b>${esc(T.names[fw])}</b><small>टिटवी महासंग्राम विजेता</small>` : '<b>?</b><small>विजेता कोण?</small>'}</span></div></div>`;
    }
    const btn = active ? `<button class="ld-cb gr big" onclick="LD.tourPlay()">${I('mu/b_play', 34)}<span>${TROUND[T.round]} खेळा<small>विरुद्ध ${esc(T.names[tourOpp(T)])} • ${['सोपं', 'मध्यम', 'कठीण'][T.round]}</small></span></button>`
      : `<button class="ld-cb or big" onclick="LD.tourNew()">${I('b_crown', 34)}<span>${T ? 'नवी स्पर्धा सुरू करा' : 'स्पर्धा सुरू करा'}</span></button>`;
    const state = !T ? '' : T.won ? `<p class="ld-tst won">🏆 तुम्ही टिटवी महासंग्राम जिंकलात! +${MR(TXP)} XP</p>` : T.out ? `<p class="ld-tst out">या वेळी बाहेर पडलात — पुन्हा प्रयत्न करा!</p>` : '';
    return `${profBar()}<div class="ld-panel c-gold">${secHead('b_trophy', 'टिटवी महासंग्राम', '८ खेळाडू • ३ फेऱ्या • प्रत्येक डाव झटपट')}
<div class="ld-tinfo"><span class="t1">${I('b_star', 24)} विजेत्याला <b>${MR(TXP)} XP</b></span><span class="t2">${I('b_crown', 24)} जिंकल्या <b>${MR(P.tw)}</b>/${MR(P.tp)}</span></div>${state}${btn}</div>
${T ? `<div class="ld-panel c-purple">${bracket}</div>` : `<div class="ld-panel c-purple"><div class="ld-rules"><b>कसं चालतं?</b><ul><li>तुम्ही आणि ७ संगणक खेळाडू — एकूण ८ जण.</li><li>प्रत्येक फेरी एकास-एक झटपट डाव: दोन सोंगट्या घरी नेणारा पुढे.</li><li>फेरीगणिक संगणक अधिक हुशार खेळतो.</li><li>तिन्ही फेऱ्या जिंका — चषक आणि ★ ${MR(TXP)} XP!</li></ul></div></div>`}`;
  }
  // ----- सजावट: फासे, सोंगट्या, बोर्ड (सगळं मोफत)
  function diceThumb(k) {
    const D = DICE[k] || DICE.classic; const pp = [[24, 24], [56, 24], [40, 40], [24, 56], [56, 56]];
    return `<svg class="ld-dthumb" viewBox="0 0 80 80" width="60" height="60"><defs><linearGradient id="ldDg_${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${D.f[0]}"/><stop offset="1" stop-color="${D.f[1]}"/></linearGradient><radialGradient id="ldDp_${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${D.p[0]}"/><stop offset="1" stop-color="${D.p[1]}"/></radialGradient></defs>
<g transform="rotate(-8 40 40)"><rect x="6" y="8" width="68" height="68" rx="17" fill="${D.b}" opacity=".6"/><rect x="6" y="5" width="68" height="68" rx="17" fill="url(#ldDg_${k})" stroke="${D.b}" stroke-width="3"/>${pp.map(([x, y]) => `<circle cx="${x}" cy="${y - 1}" r="7" fill="url(#ldDp_${k})"/>`).join('')}<path d="M16 16q8-6 20-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/></g></svg>`;
  }
  const pawnThumb = (k) => `<svg class="ld-pthumb" viewBox="0 0 88 64" width="80" height="58"><svg x="0" y="4" width="40" height="60" viewBox="0 0 40 64"><use href="#ld${PAWNS[k].s}r"/></svg><svg x="24" y="0" width="40" height="60" viewBox="0 0 40 64"><use href="#ld${PAWNS[k].s}b"/></svg><svg x="48" y="4" width="40" height="60" viewBox="0 0 40 64"><use href="#ld${PAWNS[k].s}y"/></svg></svg>`;
  const preview = (cat, k) => (CATS[cat].L[k].pic ? `<img class="lr-pic" src="${PH(CATS[cat].L[k].pic)}" alt="">` : cat === 'av' ? `<span class="ld-av me"><img data-me="1" src="./img/av-me.png" alt=""></span>` : cat === 'dice' ? diceThumb(k) : cat === 'pawn' ? pawnThumb(k) : thumb(k));
  function itemCard(cat, k, i) {
    const C = CATS[cat]; const it = C.L[k]; const on = ST.set[C.key] === k; const [a, b] = VIVID[i % VIVID.length];
    const ow = owns(cat, k); return `<button class="ld-th c-${cat}${on ? ' on' : ''}" onclick="LD.item('${cat}','${k}')" style="--a:${a};--b:${b}"><b>${it.t}</b><span class="pv">${preview(cat, k)}</span><small class="${on ? 'us' : ow ? 'ow' : 'bu'}">${on ? '✓ वापरात' : ow ? 'वापरा' : MR(it.price) + ' ' + CNI(15)}</small></button>`;
  }
  const catSeg = (cur, fn) => `<div class="ld-cats">${Object.entries(CATS).map(([k, c]) => `<button class="k-${k}${cur === k ? ' on' : ''}" onclick="${fn}('${k}')">${I(c.ic, 26)}<b>${c.t}</b></button>`).join('')}</div>`;
  function decorHtml() {
    const sec = (cat) => `<div class="lr-sec" id="lrS_${cat}"><div class="lr-grid g-${cat}">${Object.keys(CATS[cat].L).map((k, i) => itemCard(cat, k, i)).join('')}</div></div>`;
    return `<div class="lr-tabs">${['board', 'dice', 'pawn', 'av'].map((k) => `<button class="${decorCat === k ? 'on' : ''}" onclick="LD.decorCat('${k}')">${I(CATS[k].ic, 24)}<b>${CATS[k].t}</b></button>`).join('')}</div><h2 class="lr-h">तुमचे आवडते फासे आणि थीम निवडा!</h2>${['board', 'dice', 'pawn', 'av'].map(sec).join('')}`;
  }
  // ----- माझी माहिती
  function meHtml() {
    const P = ST.prof; const L0 = levelOf(P.xp); const pct = P.games ? Math.round(P.wins / P.games * 100) : 0;
    const box = (ic, v, t, c) => `<div class="ld-st ${c}">${I(ic, 36)}<b>${v}</b><small>${t}</small></div>`;
    return `<div class="ld-mecard">${meAv()}<div><b>${esc(myName())}</b><span class="lv"><em>★ स्तर ${MR(L0.lv)}</em><small>${MR(L0.cur)}/${MR(L0.need)} XP</small></span><span class="bar"><i style="width:${Math.round(L0.cur / L0.need * 100)}%"></i></span><small class="nx">पुढच्या स्तरासाठी ${MR(L0.need - L0.cur)} XP</small></div></div>
<div class="ld-panel c-purple">${secHead('b_stats', 'माझी आकडेवारी', 'आतापर्यंतचे सगळे डाव')}<div class="ld-stg">${box('b_dice', MR(P.games), 'डाव खेळले', 's1')}${box('b_trophy', MR(P.wins), 'जिंकले', 's2')}${box('b_star', MR(pct) + '%', 'जिंकण्याचं प्रमाण', 's3')}${box('b_vs', MR(P.caps), 'सोंगट्या मारल्या', 's4')}${box('b_fire', MR(P.best), 'सलग विजय (सर्वोत्तम)', 's5')}${box('b_crown', MR(P.tw), 'चषक जिंकले', 's6')}${box('b_dice', MR(P.sixes), 'पडलेले ६', 's7')}${box('b_bolt', MR(P.streak), 'आत्ताचे सलग विजय', 's8')}${box('b_mission', MR(MISS.filter((m) => mDay().mc.includes(m.k)).length) + '/' + MR(MISS.length), 'आजची कामे', 's9')}</div></div>
<div class="ld-panel c-orange">${secHead('b_rules', 'खेळाबद्दल', 'नियम आणि सेटिंग')}<button class="ld-cb bl" onclick="LD.rules()">${I('b_rules', 30)}<span>नियम वाचा</span></button><button class="ld-cb pu" onclick="LD.menu()">${I('mu/b_gear', 30)}<span>सेटिंग<small>वेळ, आवाज, ३D बोर्ड</small></span></button></div>`;
  }

  // ---------- डावाची तयारी ----------
  let sMode = 'bot', sMore = false;
  function setupHtml() {
    const s = ST.set; const md = modeOf(s); const N = boardFor(s.n); const palette = board(N).cols;
    if (!palette.includes(s.me)) s.me = 'r';
    const seats = seatsFor(s.n, s.me);
    const list = seats.map((c, i) => {
      const human = i < s.h;
      const nm = human ? (i === 0 && s.h === 1 ? myName() : (i === 0 ? (s.names[0] || myName()) : (s.names[i] || 'खेळाडू ' + MR(i + 1)))) : BOTS[i - s.h] || 'टिटवी';
      return `<div class="ld-seat" style="--c:${HEX[c][1]}"><span class="pin">${pawnSvg(c)}</span>${human
        ? `<input maxlength="14" value="${esc(nm)}" oninput="LD.name(${i},this.value)" aria-label="${CN[c]} खेळाडूचं नाव">`
        : `<span class="bot">${I('b_robot', 30)}<b>${esc(nm)}</b><small>संगणक</small></span>`}
<button class="ld-tg${human ? ' on' : ''}" onclick="LD.toggleSeat(${i})" aria-label="माणूस किंवा संगणक">${human ? '👤 माणूस' : '🤖 संगणक'}</button></div>`;
    }).join('');
    const bot = sMode === 'bot';
    const big = [2, 3, 4, 5, 6].map((n) => `<button class="lr-n n${n}" onclick="LD.quick(${n})" aria-label="${MR(n)} खेळाडू, खेळ सुरू करा"><span class="ps">${seatsFor(n, s.me).map((c) => `<i>${pawnSvg(c)}</i>`).join('')}</span><b>${MR(n)}</b><small>खेळाडू</small></button>`).join('');
    const more = !sMore ? '' : `<div class="lr-more"><div class="ld-lbl">खेळाचा प्रकार</div><div class="lr-kd">${Object.entries(KINDS).map(([k, v]) => `<button class="${s.kind === k ? 'on' : ''}" onclick="LD.set('kind','${k}')">${I(v.ic, 30)}<b>${v.t}</b></button>`).join('')}</div><p class="lr-ks">${KINDS[s.kind].sub}</p>
${bot ? `<div class="ld-lbl">संगणक किती हुशार?</div><div class="lr-kd k4">${[['auto', 'आपोआप', 0], ['easy', 'सोपं', 1], ['mid', 'मध्यम', 2], ['hard', 'कठीण', 3]].map(([k, t, n]) => `<button class="${s.lvl === k ? 'on' : ''}" onclick="LD.set('lvl','${k}')"><span>${n ? '⭐'.repeat(n) : '⚖️'}</span><b>${t}</b></button>`).join('')}</div><p class="lr-ks">आपोआप: तुम्ही सलग हरलात तर संगणक सोपा खेळतो, सलग जिंकलात तर अवघड</p>` : ''}
<div class="ld-lbl">तुमचा रंग</div><div class="lr-cl">${palette.map((c) => `<button class="${s.me === c ? 'on' : ''}" style="--c:${HEX[c][1]}" onclick="LD.set('me','${c}')" aria-label="${CN[c]}">${pawnSvg(c)}</button>`).join('')}</div>
${bot ? '' : `<div class="ld-lbl">खेळाडूंची नावं</div><div class="ld-seats">${list}</div><button class="ld-cb gr big" onclick="LD.start()"><span>${MR(s.n)} जण खेळा!</span></button>`}</div>`;
    return `<div class="ld-setup"><div class="ld-card lr-ez ${sMode}"><img class="hd" src="${PH(bot ? 'lr_robot' : 'lr_phone')}" alt=""><h2>${bot ? 'संगणकासोबत' : 'एकाच फोनवर'}</h2><p class="q">एकूण किती जण खेळणार?</p><p class="t">${bot ? 'तुम्ही एकटे, बाकी संगणक खेळेल' : 'पाळी आली की फोन पुढच्याला द्या'}</p><div class="lr-ns">${big}</div><p class="go">👆 आकडा दाबा, खेळ लगेच सुरू!</p>
<button class="lr-mb" onclick="LD.more()">${sMore ? 'कमी दाखवा ▴' : 'आणखी पर्याय ▾'}</button>${more}</div></div>`;
  }
  // रंगरूपाचे छोटे चित्र
  function thumb(k, tilt) {
    const T = THEMES[k] || THEMES.raja;
    const q = (x, y, c) => `<rect x="${x}" y="${y}" width="26" height="26" rx="4" fill="${HEX[c][1]}"/><rect x="${x + 6}" y="${y + 6}" width="14" height="14" rx="3" fill="${T.cell}"/>`;
    return `<svg class="ld-thumb${tilt ? ' tilt' : ''}" viewBox="0 0 80 80" width="56" height="56"><g><rect x="2" y="2" width="76" height="76" rx="12" fill="${T.fr[0]}" stroke="${T.rim}" stroke-width="2"/><rect x="7" y="7" width="66" height="66" rx="5" fill="${T.cell}"/>${q(7, 7, 'r')}${q(47, 7, 'g')}${q(7, 47, 'y')}${q(47, 47, 'b')}<path d="M33 33h14v14H33z" fill="${T.line}"/>${star(40, 40, 6, 2.6, '#fff')}</g></svg>`;
  }

  // ---------- पत्रके ----------
  function sheet(html) {
    if (!root) return; const old = document.getElementById('ldSheet'); if (old) old.remove();
    const sh = document.createElement('div'); sh.id = 'ldSheet'; sh.className = 'ld-sheet'; sh.onclick = (e) => { if (e.target === sh) sh.remove(); };
    sh.innerHTML = `<div class="ld-sbox">${html}</div>`; root.appendChild(sh);
  }
  const okBtn = (t = 'ठीक आहे') => `<button class="ld-cb gr" onclick="LD.closeSheet()">${I('mu/b_play', 28)}<span>${t}</span></button>`;
  const tgl = (k, ic, t, sub) => { const on = k === 'v3d' ? ST.set.v3d !== false : !!ST.set[k]; return `<button class="ld-tgl${on ? ' on' : ''}" onclick="LD.tog('${k}')"><span class="ti">${I(ic, 32)}</span><span class="tx"><b>${t}</b><small>${sub}</small></span><i class="sw"></i></button>`; };
  function rulesHtml() {
    return `<div class="ld-rules"><b>${I('b_star', 22)} क्लासिक</b><ul><li>सोंगटी बाहेर काढायला ६ पडावे लागतात.</li><li>६ पडले, सोंगटी मारली किंवा घरी पोहोचली की पुन्हा पाळी.</li><li>सलग तीन वेळा ६ पडले तर पाळी जाते.</li><li>⭐ घरांवर आणि एका घरावर एकाच रंगाच्या दोन सोंगट्या असतील तर त्या मारता येत नाहीत.</li><li>घरी पोहोचायला नेमका आकडा पडावा लागतो. चारही सोंगट्या आधी घरी नेणारा जिंकतो.</li></ul></div>
<div class="ld-rules"><b>${I('b_bolt', 22)} झटपट</b><ul><li>१ किंवा ६ पडले तरी सोंगटी बाहेर येते.</li><li>ज्याच्या दोन सोंगट्या आधी घरी पोहोचतील तो जिंकतो — डाव लवकर संपतो.</li></ul></div>
<div class="ld-rules"><b>${I('b_clock', 22)} ५ मिनिटे</b><ul><li>१ किंवा ६ वर सोंगटी बाहेर. प्रत्येक पावलाला १ गुण.</li><li>सोंगटी मारली की +१५ गुण; मारली गेलेल्या सोंगटीचे गुण जातात.</li><li>सोंगटी घरी पोहोचली की +२५ गुण.</li><li>५ मिनिटे संपल्यावर सर्वात जास्त गुण असलेला जिंकतो.</li></ul></div>
<div class="ld-rules"><b>${I('b_clock', 22)} चालीसाठी वेळ</b><ul><li>प्रत्येक चालीसाठी २० सेकंद (५ मिनिटांच्या खेळात १२). वेळ संपली की टिटवी तुमची चाल खेळते. मेनूतून बंद करता येते.</li></ul></div>`;
  }
  LD.closeSheet = () => { const sh = document.getElementById('ldSheet'); if (sh) sh.remove(); };
  LD.rules = () => sheet(`<div class="ld-rh">लुडो • नियम</div>${rulesHtml()}${okBtn()}`);
  LD.stats = () => LD.tab('me');
  function refreshLobby() { if (!root || view !== 'lobby') return; const sc = root.querySelector('.ld-lobby'); const top = sc ? sc.scrollTop : 0; render(); const n = root.querySelector('.ld-lobby'); if (n) n.scrollTop = top; }
  function coinFx(el) {
    if (!root || !el) return; const r = el.getBoundingClientRect(), rr = root.getBoundingClientRect(); const fxb = document.createElement('div'); fxb.className = 'ld-fx'; root.appendChild(fxb);
    for (let k = 0; k < 22; k++) { const p = document.createElement('i'); p.className = 'ld-cf'; const a = Math.random() * Math.PI * 2, rad = 50 + Math.random() * 90; p.style.cssText = `left:${(r.left - rr.left + r.width / 2).toFixed(0)}px;top:${(r.top - rr.top + r.height / 2).toFixed(0)}px;background:${['#fde047', '#f59e0b', '#fff', '#f472b6'][k % 4]};--dx:${(Math.cos(a) * rad).toFixed(0)}px;--dy:${(Math.sin(a) * rad - 30).toFixed(0)}px;--rt:${Math.floor(Math.random() * 540)}deg`; fxb.appendChild(p); }
    setTimeout(() => fxb.remove(), 1200);
  }
  LD.tab = (k) => { if (!NAV.some((n) => n[0] === k)) return; tab = k; if (view !== 'lobby') view = 'lobby'; render(); const sc = root && root.querySelector('.ld-lobby'); if (sc) sc.scrollTop = 0; };
  LD.decorCat = (c) => { if (!CATS[c]) return; decorCat = c; if (tab !== 'decor') { tab = 'decor'; render(); } root.querySelectorAll('.lr-tabs button').forEach((b, i) => b.classList.toggle('on', ['board', 'dice', 'pawn', 'av'][i] === c)); const e = root.querySelector('#lrS_' + c), sc = root.querySelector('.ld-lobby'); if (e && sc) sc.scrollTo({ top: c === 'board' ? 0 : e.offsetTop - 64, behavior: 'smooth' }); };
  LD.mclaim = (k) => {
    const P = mDay(); const m = MISS.find((x) => x.k === k); if (!m || P.mc.includes(k) || (P.mp[k] || 0) < m.n) return;
    coinFx(root && root.querySelector(`.ld-mis button[onclick*="'${k}'"]`));
    P.mc.push(k); addC(m.r); const up = addXp(m.r); save(); SND.home(); toast(`✅ ${m.t} — ★ +${MR(m.r)} XP`);
    later(() => { refreshLobby(); if (up) banner(`🎉 स्तर ${MR(up)} गाठला!`, '#7c3aed'); }, 350);
  };
  const PRZ = [50, 100, 20, 200, 30, 150, 10, 500];
  LD.free = () => {
    const P = ST.prof; if (P.free === today()) { toast('आजची मोफत नाणी घेतली आहेत — उद्या पुन्हा या'); return; }
    P.free = today(); addC(100); save(); coinFx(root && root.querySelector('.lr-free')); SND.home(); toast('🎁 १०० नाणी मिळाली!'); later(refreshLobby, 700);
  };
  LD.wheel = () => {
    const did = ST.prof.spin === today();
    sheet(`<div class="ld-rh">फिरवा आणि जिंका</div><div class="lr-wh"><i class="ptr"></i><div class="w" id="lrW">${PRZ.map((n, i) => `<span style="transform:rotate(${i * 45 + 22.5}deg)"><b>${MR(n)}</b></span>`).join('')}</div></div><p class="ld-dsub">रोज एकदा मोफत</p><button class="ld-cb ${did ? 'gray' : 'gr'}" id="lrSp" onclick="LD.spin()"><span>${did ? 'उद्या पुन्हा या' : 'फिरवा!'}</span></button>`);
  };
  LD.spin = () => {
    const P = ST.prof; const w = document.getElementById('lrW'); if (!w || P.spin === today()) { toast('आजचं चाक फिरवून झालं — उद्या पुन्हा या'); return; }
    const W = [18, 14, 20, 7, 18, 10, 11, 2]; let r = Math.random() * 100, i = 0; while (r >= W[i]) { r -= W[i]; i++; }
    P.spin = today(); addC(PRZ[i]); save(); SND.roll(); w.style.transform = `rotate(${360 * 6 - (i * 45 + 22.5)}deg)`;
    setTimeout(() => { SND.home(); toast(`🎉 ${MR(PRZ[i])} नाणी जिंकलात!`); const b = document.getElementById('lrSp'); if (b) { b.className = 'ld-cb gray'; b.innerHTML = '<span>उद्या पुन्हा या</span>'; } const c = root && root.querySelector('.lr-coin b'); if (c) c.textContent = MR(P.coins); }, 4200);
  };
  LD.tourNew = () => {
    const pool = TBOTS.slice().sort(() => Math.random() - 0.5).slice(0, 7);
    const w = (a, b) => (Math.random() < 0.5 ? a : b); const r1 = [0, w(2, 3), w(4, 5), w(6, 7)]; const r2 = [0, w(r1[2], r1[3])];
    ST.tour = { names: [myName(), ...pool], round: 0, out: false, won: false, r1, r2 }; ST.prof.tp++; save();
    tab = 'tour'; view = 'lobby'; render(); toast('🏆 टिटवी महासंग्राम सुरू! पहिली फेरी खेळा');
  };
  LD.tourPlay = () => {
    const T = ST.tour; if (!T || T.out || T.won || T.round > 2) { LD.toTour(); return; }
    ac(); newGame({ n: 2, h: 1, kind: 'quick', lvl: ['easy', 'mid', 'hard'][T.round], bots: [T.names[tourOpp(T)]], tour: T.round });
    view = 'game'; render(); banner(`🏆 ${TROUND[T.round]}`, '#7c3aed'); later(() => turnStart(), 900);
  };
  LD.toTour = () => { if (ST.game && ST.game.phase === 'over') ST.game = null; save(); tab = 'tour'; view = 'lobby'; render(); };

  let sheetCat = 'board', askK = '';
  LD.shopSheet = (cat) => {
    if (CATS[cat]) sheetCat = cat; const C = CATS[sheetCat];
    sheet(`<div class="ld-rh">सजावट • ${C.t}</div>${catSeg(sheetCat, 'LD.shopSheet')}<div class="ld-thgrid">${Object.keys(C.L).map((k, i) => itemCard(sheetCat, k, i)).join('')}</div>${okBtn()}`);
  };
  LD.themes = () => LD.shopSheet('board');
  LD.item = (cat, k) => {
    const C = CATS[cat]; const it = C && C.L[k]; if (!it) return;
    const inSheet = !!document.getElementById('ldSheet');
    if (ST.set[C.key] === k) { toast(`${it.t} आधीच वापरात आहे`); return; }
    if (!owns(cat, k)) {
      if (ST.prof.coins < it.price) { toast(`आणखी ${MR(it.price - ST.prof.coins)} नाणी हवीत — खेळा किंवा मोफत कॉइन्स घ्या`); return; }
      if (askK !== cat + k) { askK = cat + k; toast(`${it.t} — ${MR(it.price)} नाणी. घ्यायला पुन्हा टॅप करा`); setTimeout(() => { askK = ''; }, 4000); return; }
      askK = ''; addC(-it.price); ST.set[OWN[cat]].push(k); SND.home();
    }
    ST.set[C.key] = k; save(); toast(`✓ ${it.t}`); tone(880, 0.06, 'triangle', 0.06);
    if (view === 'game') redrawGame(); else if (view === 'setup' && inSheet) rerenderSetup();
    if (inSheet) LD.shopSheet(cat); else if (view === 'lobby') refreshLobby();
  };
  LD.theme = (k) => LD.item('board', k);
  LD.tog = (k) => {
    if (k === 'v3d') ST.set.v3d = ST.set.v3d === false; else ST.set[k] = !ST.set[k];
    save();
    if (k === 'v3d' && view === 'game') redrawGame();
    if (k === 'tmr' && view === 'game') { if (!ST.set.tmr) stopTT(); else { const G = g(); if (G && (G.phase === 'roll' || G.phase === 'move') && !cur().bot) startTT(); } }
    if (k === 'sound') { const im = root && root.querySelector('.ld-top .bl img'); if (im) im.style.cssText += ST.set.sound ? ';opacity:1;filter:none' : ';opacity:.35;filter:grayscale(1)'; }
    if (k === 'v3d' && view === 'setup') rerenderSetup();
    LD.menu(true);
  };

  // ---------- निकाल ----------
  const COINC = { gold: ['#fff3b0', '#fbbf24', '#b45309'], silver: ['#ffffff', '#b6c2d3', '#5b6b82'], bronze: ['#fed7aa', '#ea580c', '#7c2d12'] };
  const starSvg = (k) => { const [a, m, d] = COINC[k]; return `<svg viewBox="0 0 40 40" width="30" height="30"><path d="M20 3l5 10.6 11.6 1.5-8.5 8 2.2 11.5L20 29l-10.3 5.6 2.2-11.5-8.5-8L15 13.6z" fill="${d}" transform="translate(0 1.5)"/><path d="M20 3l5 10.6 11.6 1.5-8.5 8 2.2 11.5L20 29l-10.3 5.6 2.2-11.5-8.5-8L15 13.6z" fill="${m}" stroke="${a}" stroke-width="2" stroke-linejoin="round"/><path d="M15 15l3-6" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/></svg>`; };
  const cupSvg = (k) => { const [a, m, d] = COINC[k]; return `<svg viewBox="0 0 40 40" width="34" height="34"><path d="M11 6h18v10a9 9 0 0 1-18 0z" fill="${m}" stroke="${d}" stroke-width="1.5"/><path d="M11 9H6c0 6 3 9 6 9.5M29 9h5c0 6-3 9-6 9.5" fill="none" stroke="${m}" stroke-width="2.5" stroke-linecap="round"/><rect x="18" y="24" width="4" height="5" fill="${d}"/><path d="M12 29h16l2 6H10z" fill="${m}" stroke="${d}" stroke-width="1.2"/>${star(20, 14, 4.5, 2, a)}</svg>`; };
  const ICO = {
    home: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 11.5L12 4l9 7.5" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10v9.5h4.5v-5h4v5h4.5V10" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linejoin="round"/></svg>',
    again: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M19 8.5A7.5 7.5 0 0 0 5.2 9M5 15.5A7.5 7.5 0 0 0 18.8 15" fill="none" stroke="#f97316" stroke-width="2.6" stroke-linecap="round"/><path d="M19.5 3.5v5.2h-5.2M4.5 20.5v-5.2h5.2" fill="none" stroke="#f97316" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="24" height="24"><circle cx="18" cy="5.5" r="3" fill="#fff"/><circle cx="6" cy="12" r="3" fill="#fff"/><circle cx="18" cy="18.5" r="3" fill="#fff"/><path d="M8.6 10.6l6.8-3.7M8.6 13.4l6.8 3.7" stroke="#fff" stroke-width="2.2"/></svg>',
    ppl: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="8" r="4" fill="#a78bfa"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" fill="#a78bfa"/></svg>'
  };
  const warli = (flip) => `<svg viewBox="0 0 60 40" width="60" height="40" style="${flip ? 'transform:scaleX(-1)' : ''}"><g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"><circle cx="12" cy="8" r="3.5" fill="#fff"/><path d="M12 12l-5 9h10zM12 21l-5 10h10zM7 16l-5 4M17 16l6-3"/><circle cx="34" cy="8" r="3.5" fill="#fff"/><path d="M34 12l-5 9h10zM34 21l-5 10h10zM29 16l-6-3M39 16l5 4"/><path d="M48 31l6-18 4 18"/></g></svg>`;
  function resultHtml() {
    const G = g(); const R = G.rank; const timed = kindOf(G) === 'timed';
    const coin = RXP; const med = ['gold', 'silver', 'bronze', 'plain', 'plain', 'plain'];
    const winner = G.players.find((p) => p.c === R[0]);
    const iWon = winner && winner.me;
    const many = R.length > 4;
    const rows = R.map((c, i) => {
      const pl = G.players.find((p) => p.c === c); const k = med[i];
      const ck = k === 'plain' ? 'bronze' : k;
      return `<div class="ld-rk r${i} ${k}${many ? ' sm' : ''}"><span class="med ${k}">${i === 0 ? '<i class="crown">👑</i>' : ''}<em>${i + 1}</em></span><span class="pin big">${pawnSvg(c)}</span><span class="nm"><b>${esc(pl.me && solo() ? 'तुम्ही' : pl.name)}</b>${timed ? `<small class="sc">${i === 0 ? 'विजेता • ' : ''}${MR(score(G, c))} गुण</small>` : i === 0 ? '<small>विजेता</small>' : ''}</span>${pl.me || coin[i] ? `<span class="rw">${cupSvg(ck)}<b>+${coin[i]}</b>${starSvg(ck)}</span>` : ''}</div>`;
    }).join('');
    const tr = G.tour !== undefined && G.rw ? G.rw.tour : '';
    const sub = tr === 'won' ? `🏆 टिटवी महासंग्राम जिंकलात! +${MR(TXP)} XP` : tr === 'next' ? `${TROUND[G.tour]} जिंकलात! पुढे ${TROUND[G.tour + 1]}` : tr === 'out' ? `${esc(winner ? winner.name : '')} जिंकले — स्पर्धेतून बाहेर` :
      solo() ? (iWon ? 'अभिनंदन! तुम्ही जिंकलात!' : `${esc(winner ? winner.name : '')} जिंकले — पुढच्या वेळी नक्की!`) : `अभिनंदन! ${esc(winner ? winner.name : '')} जिंकले!`;
    const CC = ['#fde047', '#f472b6', '#60a5fa', '#4ade80', '#fb923c', '#ffffff', '#c084fc'];
    let seed = 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const conf = Array.from({ length: 46 }, () => `<i style="left:${(rnd() * 100).toFixed(1)}%;top:${(-10 - rnd() * 60).toFixed(1)}%;background:${CC[Math.floor(rnd() * CC.length)]};width:${6 + Math.floor(rnd() * 6)}px;height:${10 + Math.floor(rnd() * 10)}px;animation-duration:${(3 + rnd() * 3).toFixed(2)}s;animation-delay:-${(rnd() * 5).toFixed(2)}s"></i>`).join('');
    return `<div class="ld-res"><div class="ld-conf">${conf}</div>
<div class="ld-hero"><img src="./img/gm/ld_hero.webp" alt="विजेता!" draggable="false"></div>
<div class="ld-sub">★ ${sub} ★</div>
<div class="ld-rank"><div class="ld-rh"><span class="dl"></span><span class="sp">✦</span>${ICO.ppl}<b><i>✦</i>रँकिंग<i>✦</i></b>${ICO.ppl}<span class="sp">✦</span><span class="dl"></span></div>${rows}</div>
<div class="ld-btns"><button class="ld-bb gr" onclick="LD.home()"><span class="ci">${ICO.home}</span><span>मुख्यपृष्ठ</span></button>${G.tour !== undefined ? `<button class="ld-bb or" onclick="${G.rw && G.rw.tour === 'next' ? 'LD.tourPlay()' : 'LD.toTour()'}"><span class="ci">${I('b_crown', 30)}</span><span>${G.rw && G.rw.tour === 'next' ? 'पुढची फेरी' : 'स्पर्धा'}</span></button>` : `<button class="ld-bb or" onclick="LD.again()"><span class="ci">${ICO.again}</span><span>पुन्हा खेळा</span></button>`}</div>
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
    const G = g(); if (!G || G.phase === 'over') return;
    if (kindOf(G) === 'timed' && (G.left ?? TIMED_MS) <= 0) { finish('time'); return; }
    G.phase = 'roll'; G.dice = null; refreshPanels(); marks([]);
    const pl = cur();
    if (pl.net) { say(`${of(pl)} पाळी…`); later(netPump, 60); netIdle(); }
    else if (pl.bot) { say(`${of(pl)} पाळी…`); later(() => doRoll(), 600); }
    else {
      say(solo() ? 'तुमची पाळी — फासा टॅप करा 🎲' : `<b style="color:${HEX[pl.c][0]}">${esc(pl.name)}</b> — तुमची पाळी, फासा टॅप करा 🎲`);
      if (!quiet) { banner(solo() ? 'तुमची पाळी!' : `${esc(pl.name)}ची पाळी!`, HEX[pl.c][1]); SND.turn(); }
      startTT(); if (G.net) later(netPump, 60);
    }
    save();
  }
  // न्याय्य फासा: प्रत्येक खेळाडूची स्वतःची पिशवी (१ ते ६ दोनदा, फेटून) — सगळ्यांना सारखेच आकडे, फक्त क्रम वेगळा.
  // सगळ्या सोंगट्या घरात अडकल्या तर ५ व्या प्रयत्नाला ६ नक्की. नियम माणूस व संगणक दोघांना एकच.
  const rnd = (n) => { try { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; } catch (e) { return Math.floor(Math.random() * n); } };
  function fairDie(G, c) {
    const F = (G.bag = G.bag || {}); const B = board(G.N); const f = (F[c] = F[c] || { b: [], miss: 0 });
    if (f.b.length <= 3) { f.b = f.b.concat([1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6]); for (let i = f.b.length - 1; i > 0; i--) { const j = rnd(i + 1); [f.b[i], f.b[j]] = [f.b[j], f.b[i]]; } }
    const stuck = G.pw[c].every((p) => p === -1 || p === B.FINP);
    let i = f.b.length - 1; if (stuck && f.miss >= 4) { const k = f.b.indexOf(6); if (k >= 0) i = k; else { f.miss = 0; return 6; } }
    const d = f.b.splice(i, 1)[0]; f.miss = stuck && d !== 6 ? f.miss + 1 : 0; return d;
  }
  function doRoll(fd) {
    const G = g(); if (!G || G.phase !== 'roll') return;
    stopTT(); G.phase = 'busy'; refreshPanels();
    const d = fd || fairDie(G, cur().c); if (G.net && !fd) netPush('r' + d);
    SND.roll(); showDie(0, true);
    later(() => { showDie(d); G.dice = d; afterRoll(d); }, 620);
  }
  function afterRoll(d, resumed) {
    const G = g(); const pl = cur();
    if (!resumed) {
      if (d === 6) { G.sixes++; G.sixCount[pl.c] = (G.sixCount[pl.c] || 0) + 1; if (pl.me) mAdd('six'); } else G.sixes = 0;
      if (G.sixes === 3) { say('तीन वेळा सहा — पाळी गेली 😮'); G.sixes = 0; later(nextTurn, 1100); return; }
      if (d === 6) { SND.six(); fx('६!', 'six'); }
    }
    const mv = legal(G, pl.c, d);
    if (!mv.length) {
      say(d === 6 ? 'सहा! पण हलवता येईल अशी सोंगटी नाही — पुन्हा टाका' : 'हलवता येईल अशी सोंगटी नाही');
      later(() => { if (d === 6) turnStart(true); else nextTurn(); }, 750); return;
    }
    G.phase = 'move'; save();
    if (pl.net) { marks([]); say(`फासा: ${MR(d)}`); later(netPump, 60); netIdle(); return; }
    if (pl.bot) { marks([]); later(() => doMove(botPick(G, pl.c, d, mv, G.lvl)), 440); return; }
    marks(mv);
    const same = mv.every((i) => G.pw[pl.c][i] === G.pw[pl.c][mv[0]]);
    if (ST.set.auto && (mv.length === 1 || (same && G.pw[pl.c][mv[0]] === -1))) { say(d === 6 ? 'सहा! 🎉' : `फासा: ${MR(d)}`); later(() => doMove(mv[0]), 420); }
    else { say(d === 6 ? 'सहा! 🎉 चमकणारी सोंगटी निवडा' : `फासा: ${MR(d)} — चमकणारी सोंगटी निवडा`); startTT(); }
  }
  function doMove(i, far) {
    const G = g(); if (!G || G.phase !== 'move') return;
    const pl = cur(), c = pl.c, d = G.dice, from = G.pw[c][i];
    if (!legal(G, c, d).includes(i)) return; if (G.net && !far) netPush('m' + i);
    stopTT(); G.phase = 'busy'; marks([]);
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
    const G = g(); if (!G || G.phase === 'over') return true;
    const k = kindOf(G);
    if (k !== 'classic') { if (G.rank.length) { finish(); return true; } return false; }
    const left = G.players.filter((p) => !G.rank.includes(p.c));
    const humansLeft = G.players.filter((p) => !p.bot && !G.rank.includes(p.c)).length;
    if (left.length <= 1 || humansLeft === 0) { finish(); return true; }
    return false;
  }
  function finish(why) {
    const G = g(); if (!G || G.phase === 'over') return;
    clearT();
    if (kindOf(G) === 'timed') G.rank = G.players.slice().sort((a, b) => score(G, b.c) - score(G, a.c)).map((p) => p.c);
    else G.players.filter((p) => !G.rank.includes(p.c)).sort((a, b) => progress(G, b.c) - progress(G, a.c)).forEach((p) => G.rank.push(p.c));
    G.phase = 'over';
    const w = G.players.find((p) => p.c === G.rank[0]);
    say(why === 'time' ? `⏰ वेळ संपली — ${esc(w.name)} जिंकले!` : `🏆 ${esc(w.name)} जिंकले!`);
    try {
      const me = G.players.find((p) => p.me); const myRank = me ? G.rank.indexOf(me.c) : -1;
      if (window.GM && GM.D) {
        const st = (GM.D.stats.ludo = GM.D.stats.ludo || { w: 0, l: 0, d: 0 }); if (myRank === 0) st.w++; else st.l++;
        if (GM.save) GM.save();
      }
      const P = ST.prof; const lv0 = levelOf(P.xp).lv;
      const myCaps = me ? (G.caps[me.c] || 0) : 0;
      const xp = me ? ([100, 60, 40][myRank] || 20) + 5 * myCaps : 0;
      P.xp += xp; addC(xp); P.games++; P.caps += myCaps; P.sixes += me ? (G.sixCount[me.c] || 0) : 0;
      if (myRank === 0) { P.wins++; P.lose = 0; P.streak++; P.best = Math.max(P.best, P.streak); } else { P.streak = 0; P.lose = (P.lose || 0) + 1; }
      const lv1 = levelOf(P.xp).lv;
      G.rw = { xp, up: lv1 > lv0 ? lv1 : 0, shown: false };
      if (me) { mAdd('play'); if (myRank === 0) mAdd('win'); mAdd('cap', myCaps); }
      const T = ST.tour;
      if (G.tour !== undefined && T && !T.out && !T.won && T.round === G.tour) {
        if (myRank === 0) { T.round++; if (T.round >= 3) { T.won = true; P.tw++; G.rw.xp += TXP; addC(TXP); const up = addXp(TXP); if (up) G.rw.up = up; G.rw.tour = 'won'; } else G.rw.tour = 'next'; }
        else { T.out = true; G.rw.tour = 'out'; }
      }
    } catch (e) {}
    save(); refreshPanels();
    later(() => { SND.win(); view = 'result'; render(); }, why === 'time' ? 1100 : 1300);
  }
  // ---------- मित्रांसोबत ऑनलाइन: प्रत्येकाचा फासा व चाल एका यादीत; सगळ्या फोनवर तीच यादी खेळली जाते ----------
  let NET = { code: '', log: '', off: null, d: null };
  const netX = () => window.TitviCloud && window.TitviCloud.callsReady && window.TitviCloud.x();
  const netRef = (c) => { const x = netX(); return x.F.doc(x.db, 'gameRooms', c); }, evs = () => NET.log.match(/../g) || [];
  function netPush(ev) { const G = g(); NET.log += ev; G.pos = evs().length; G.nlog = NET.log; const x = netX(); if (x) x.F.setDoc(netRef(G.net), { log: NET.log }, { merge: true }).catch(() => toast('नेट कमी आहे — चाल पोहोचली नाही')); }
  function netPump() {
    const G = g(); if (!G || !G.net || !root || view !== 'game' || G.phase === 'over') return; const e = evs(); if ((G.pos || 0) >= e.length) return;
    if (e.length - G.pos > 8) { render(); return; } const ev = e[G.pos], v = +ev[1];
    if (G.phase === 'roll' && ev[0] === 'r') { G.pos++; doRoll(v); } else if (G.phase === 'move' && ev[0] === 'm') { G.pos++; if (legal(G, cur().c, G.dice).includes(v)) doMove(v, 1); else render(); } else if (G.phase !== 'busy') G.pos++;
  }
  // मित्राचं नेट गेलं तर डाव अडकू नये: थोड्या वेळाने त्याची चाल दुसरा फोन खेळतो
  function netIdle() { const G = g(), p = G.pos || 0, t = G.turn, k = G.players.filter((q) => q.net && q !== cur()).filter((q) => G.players.indexOf(q) < G.players.findIndex((z) => z.me)).length; later(() => { const H = g(); if (H !== G || (G.pos || 0) !== p || G.turn !== t || evs().length > p) return; toast(cur().name + ' यांचं नेट गेलं — त्यांची चाल आपोआप'); if (G.phase === 'roll') doRoll(); else if (G.phase === 'move') { const mv = legal(G, cur().c, G.dice); if (mv.length) doMove(botPick(G, cur().c, G.dice, mv, 'mid')); } }, 40000 + k * 9000); }
  function netReplay(G) { // यादीवरून पट पुन्हा मांडणं
    if (NET.code !== G.net) netSub(G.net, G.nlog || ''); const B = board(G.N), next = () => { G.sixes = 0; let n = 0; do { G.turn = (G.turn + 1) % G.players.length; n++; } while (G.rank.includes(cur().c) && n < 8); G.phase = 'roll'; G.dice = null; };
    G.players.forEach((p) => { G.pw[p.c] = [-1, -1, -1, -1]; }); Object.assign(G, { turn: G.first, dice: null, sixes: 0, phase: 'roll', rank: [], caps: {}, sixCount: {} }); let over = false; const e = evs();
    for (const ev of e) {
      if (over) break; const c = cur().c, v = +ev[1];
      if (ev[0] === 'r' && G.phase === 'roll') { if (v === 6) { G.sixes++; G.sixCount[c] = (G.sixCount[c] || 0) + 1; } else G.sixes = 0; if (G.sixes === 3) { next(); continue; } if (!legal(G, c, v).length) { if (v !== 6) next(); continue; } G.dice = v; G.phase = 'move'; }
      else if (ev[0] === 'm' && G.phase === 'move' && legal(G, c, G.dice).includes(v)) {
        const p = G.pw[c][v] = G.pw[c][v] === -1 ? 0 : G.pw[c][v] + G.dice, vic = victims(G, c, p); let ex = G.dice === 6 || vic.length > 0; vic.forEach(([o, j]) => { G.pw[o][j] = -1; }); if (vic.length) G.caps[c] = (G.caps[c] || 0) + vic.length;
        if (p === B.FINP) { ex = true; if (done(G, c) && !G.rank.includes(c)) { G.rank.push(c); ex = false; } } if (G.players.length - G.rank.length <= 1) { over = true; break; } if (ex && !done(G, c)) { G.phase = 'roll'; G.dice = null; } else next();
      }
    }
    G.pos = e.length; if (over) later(() => finish(), 400);
  }
  function netSub(code, log) {
    if (NET.off) NET.off(); NET = { code, log: log || '', off: null, d: null }; const x = netX(); if (!x) { toast('इंटरनेट जोडत आहे…'); return; }
    NET.off = x.F.onSnapshot(netRef(code), (s) => {
      if (NET.code !== code) return; const d = s.exists() ? s.data() : null, G = g(); if (!d) { if (document.getElementById('ldRoom')) { LD.closeSheet(); toast('ही खोली बंद झाली'); } return; } NET.d = d;
      if (d.status === 'waiting') { if (document.getElementById('ldRoom') || !(G && G.net === code)) roomSheet(); return; }
      const lg = typeof d.log === 'string' && /^(r[1-6]|m[0-3])*$/.test(d.log) ? d.log : NET.log;
      if (!(G && G.net === code)) { NET.log = lg; netBegin(d); return; } if (NET.log.startsWith(lg)) return; const okk = lg.startsWith(NET.log); NET.log = lg; G.nlog = lg; save(); if (view !== 'game' || !root) return; if (okk) netPump(); else render();
    }, () => toast('खोली उघडता आली नाही'));
  }
  function netBegin(d) {
    const x = netX(), pl = d.players.slice(0, 4), n = pl.length, N = boardFor(n), cols = seatsFor(n, 'b'), ord = board(N).cols;
    const players = pl.map((p, i) => ({ c: cols[i], name: p.u === x.me ? myName() : x.cname(p.n), me: p.u === x.me, bot: false, net: p.u !== x.me })).sort((a, z) => ord.indexOf(a.c) - ord.indexOf(z.c)); if (!players.some((p) => p.me)) return;
    const pw = {}; players.forEach((p) => { pw[p.c] = [-1, -1, -1, -1]; }); const first = Math.min(n - 1, Math.max(0, d.first | 0));
    ST.game = { N, h: 1, players, pw, kind: 'classic', turn: first, first, dice: null, sixes: 0, phase: 'roll', rank: [], lvl: 'mid', msg: '', t0: Date.now(), caps: {}, sixCount: {}, net: NET.code, nlog: NET.log, pos: 0 }; save(); if (!root) return; LD.closeSheet(); ac(); view = 'game'; render();
  }
  function roomSheet() {
    const d = NET.d, x = netX(); if (!d || !x || !root) return; const host = d.host === x.me, full = d.players.length >= d.max;
    sheet(`<div id="ldRoom"><div class="ld-rh">मित्रांची खोली</div><div class="ld-code"><small>हा कोड मित्रांना पाठवा</small><b>${esc(NET.code)}</b></div><div class="ld-rpl">${d.players.map((p) => `<span>🎲 ${esc(p.u === x.me ? myName() : x.cname(p.n))}</span>`).join('')}${full ? '' : `<span class="w">अजून ${MR(d.max - d.players.length)} जणांची जागा…</span>`}</div>
<button class="ld-cb pu" onclick="LD.roomShare()">${I('mu/b_share', 30)}<span>कोड पाठवा</span></button>${host ? (d.players.length > 1 ? `<button class="ld-cb gr" onclick="LD.roomStart()">${I('mu/b_play', 30)}<span>खेळ सुरू करा</span></button>` : '<p class="ld-dsub">मित्र आला की इथे "सुरू करा" बटण दिसेल</p>') : '<p class="ld-dsub">खोली बनवणाऱ्याने सुरू केलं की खेळ उघडेल</p>'}<button class="ld-cb or" onclick="LD.roomLeave()">${I('nw/b_close', 26)}<span>बाहेर पडा</span></button></div>`);
  }
  const netLogin = () => { if (netX()) return true; toast('आधी लॉगिन करा, मग मित्रांसोबत खेळता येईल'); LD.close(); window.openTab && window.openTab('chats'); window.TitviCloud && window.TitviCloud.friend(); return false; };
  LD.roomNew = async (max) => { if (!netLogin()) return; const x = netX(), A = 'ABCDEFGHJKMNPQRSTUVWXYZ', code = Array.from({ length: 5 }, () => A[rnd(A.length)]).join(''); try { await x.F.setDoc(netRef(code), { host: x.me, uids: [x.me], players: [{ u: x.me, n: myName() }], max, status: 'waiting', log: '', at: Date.now(), g: 'ludo2' }); netSub(code, ''); } catch (e) { toast('खोली बनवता आली नाही. इंटरनेट पाहा.'); } };
  LD.roomJoin = async () => {
    if (!netLogin()) return; const code = String((document.getElementById('ldCode') || {}).value || '').toUpperCase().replace(/[^A-Z]/g, ''); if (code.length !== 5) { toast('५ अक्षरी कोड टाका'); return; } const x = netX();
    try { const s = await x.F.getDoc(netRef(code)), d = s.exists() ? s.data() : null; if (!d || d.g !== 'ludo2') { toast('असा कोड सापडला नाही'); return; } if (!d.uids.includes(x.me)) { if (d.status !== 'waiting') { toast('हा खेळ आधीच सुरू झाला'); return; } if (d.players.length >= d.max) { toast('खोली भरली आहे'); return; } await x.F.setDoc(netRef(code), { uids: [...d.uids, x.me], players: [...d.players, { u: x.me, n: myName() }] }, { merge: true }); } netSub(code, ''); } catch (e) { toast('खोलीत जाता आलं नाही. इंटरनेट पाहा.'); }
  };
  LD.roomStart = () => { const x = netX(); x && x.F.setDoc(netRef(NET.code), { status: 'play', first: rnd(NET.d.players.length), log: '' }, { merge: true }).catch(() => toast('सुरू झालं नाही')); };
  LD.roomLeave = () => { const x = netX(), d = NET.d; if (x && d && d.status === 'waiting') { if (d.host === x.me) x.F.deleteDoc(netRef(NET.code)).catch(() => {}); else x.F.setDoc(netRef(NET.code), { uids: d.uids.filter((u) => u !== x.me), players: d.players.filter((p) => p.u !== x.me) }, { merge: true }).catch(() => {}); } if (NET.off) NET.off(); NET = { code: '', log: '', off: null, d: null }; LD.closeSheet(); };
  LD.roomShare = () => { const t = `🎲 टिटवी लुडो खेळूया!\nकोड: ${NET.code}\nटिटवी → गेम्स → लुडो → कोड टाका`, l = ((window.titviChatList && window.titviChatList()) || []).filter((c) => /^[ng]2~/.test(c.id)); if (!l.length) { try { navigator.clipboard.writeText(t); toast('कोड कॉपी झाला'); } catch (e) {} return; }
    sheet(`<div class="ld-rh">कोणाला पाठवायचा?</div>${l.slice(0, 30).map((c) => `<button class="ld-cb bl" onclick="LD.roomSend('${c.id}')"><span>${esc(c.name)}</span></button>`).join('')}`); LD._rt = t; };
  LD.roomSend = (id) => { window.titviSendToChat(id, LD._rt); toast('कोड पाठवला ✓'); roomSheet(); };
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
  function onResize() { clearTimeout(rzT); rzT = setTimeout(redrawGame, 150); }
  const rerenderSetup = () => { const sc = root.querySelector('.ld-setup'); const top = sc ? sc.scrollTop : 0; render(); const n = root.querySelector('.ld-setup'); if (n) n.scrollTop = top; };
  LD.open = () => { if (!root) load(); mount(); view = 'lobby'; tab = 'home'; render(); };
  LD.close = () => { clearT(); if (!root) return false; window.removeEventListener('resize', onResize); root.remove(); root = null; document.body.classList.remove('ld-open'); save(); if (window.GM && GM.render && document.querySelector('#mainView .gh-wrap')) GM.render(); return true; };
  LD.back = () => {
    if (!root) return false;
    if (document.getElementById('ldSheet')) { document.getElementById('ldSheet').remove(); return true; }
    if (view === 'game') { clearT(); save(); view = 'lobby'; render(); toast('डाव जतन केला — नंतर पुढे खेळा'); return true; }
    if (view === 'lobby' && tab !== 'home') { tab = 'home'; render(); return true; }
    if (view === 'setup' || view === 'result') { if (view === 'result') ST.game = null; save(); view = 'lobby'; render(); return true; }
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
  LD.mode = (m) => {
    if (m === 'online') { sheet(`<div class="ld-rh">कोड टाका</div><input id="ldCode" class="ld-cin" maxlength="5" autocapitalize="characters" autocomplete="off" placeholder="ABCDE" /><button class="ld-cb gr" onclick="LD.roomJoin()">${I('mu/b_play', 30)}<span>खेळात सामील व्हा</span></button>`); return; }
    if (m === 'room') { sheet(`<div class="ld-rh">किती जण खेळणार?</div>${[2, 3, 4].map((n) => `<button class="ld-cb ${['', '', 'gr', 'bl', 'pu'][n]}" onclick="LD.roomNew(${n})">${I('b_dice', 30)}<span>${MR(n)} मित्र</span></button>`).join('')}`); return; }
    const s = ST.set; sMode = m === 'bot' ? 'bot' : 'pass'; sMore = false; if (m === 'bot') s.h = 1; else { if (s.n < 2) s.n = 2; s.h = s.n; }
    save(); view = 'setup'; render(); const sc = root.querySelector('.ld-setup'); if (sc) sc.scrollTop = 0;
  };
  LD.preset = (m) => LD.mode(m);
  LD.toggleSeat = (i) => { const s = ST.set; if (i === 0) { toast('पहिला खेळाडू नेहमी माणूस'); return; } s.h = i < s.h ? i : i + 1; if (s.h < 1) s.h = 1; save(); rerenderSetup(); };
  LD.name = (i, v) => { ST.set.names[i] = String(v).slice(0, 14); save(); };
  LD.more = () => { sMore = !sMore; rerenderSetup(); };
  LD.quick = (n) => { const s = ST.set; s.n = n; s.h = sMode === 'bot' ? 1 : n; if (!board(boardFor(n)).cols.includes(s.me)) s.me = 'b'; save(); LD.start(); };
  LD.start = () => { ac(); newGame(); view = 'game'; render(); later(() => turnStart(), 60); };
  LD.cont = () => { ac(); view = 'game'; render(); };
  LD.again = () => { if (g() && g().net) { LD.home(); LD.mode('room'); return; } ac(); newGame(); view = 'game'; render(); later(() => turnStart(), 60); };
  LD.home = () => { if (g() && g().net && NET.off) { NET.off(); NET = { code: '', log: '', off: null, d: null }; } ST.game = null; save(); view = 'lobby'; tab = 'home'; render(); };
  LD.roll = (c) => { const G = g(); if (!G || view !== 'game') return; if (G.phase !== 'roll' || cur().bot || cur().net || (c && c !== cur().c)) return; ac(); doRoll(); };
  LD.pick = (c, i) => { const G = g(); if (!G || G.phase !== 'move' || cur().bot || cur().net || cur().c !== c) return; if (!legal(G, c, G.dice).includes(i)) return; doMove(i); };
  LD.react = (e) => { const G = g(); if (!G || view !== 'game') return; const me = solo() ? G.players.find((p) => p.me) : cur(); if (me) bubble(me.c, e); tone(880, 0.06, 'triangle', 0.06); };
  LD.sound = () => { ST.set.sound = !ST.set.sound; save(); const im = root && root.querySelector('.ld-top .bl img'); if (im) im.style.cssText += ST.set.sound ? ';opacity:1;filter:none' : ';opacity:.35;filter:grayscale(1)'; toast(ST.set.sound ? 'आवाज चालू' : 'आवाज बंद'); };
  LD.menu = (keep) => {
    if (!root) return; const old = document.getElementById('ldSheet'); if (old && !keep) { old.remove(); return; }
    sheet(`<div class="ld-rh">लुडो • सेटिंग</div>
${view === 'game' && g() && g().tour === undefined ? `<button class="ld-cb or" onclick="LD.closeSheet();LD.again()">${I('b_restart', 30)}<span>नवीन डाव</span></button>` : ''}
${tgl('tmr', 'b_clock', 'चालीसाठी वेळ', 'वेळ संपली की चाल आपोआप')}${tgl('auto', 'b_dice', 'एकच चाल असेल तर आपोआप', 'सोंगटी निवडायची गरज नाही')}${tgl('v3d', 'b_view3d', '३D तिरका बोर्ड', 'बंद केल्यास सरळ बोर्ड')}${tgl('sound', 'mu/m_speaker', 'आवाज', 'फासा, चाल, विजयाचे आवाज')}
<button class="ld-cb pu" onclick="LD.shopSheet('dice')">${I('b_paint', 30)}<span>सजावट: फासे, सोंगट्या, बोर्ड<small>${esc((DICE[ST.set.dice] || DICE.classic).t)} • ${esc((PAWNS[ST.set.pawn] || PAWNS.stand).t)} • ${esc(TT().t)}</small></span></button>
<button class="ld-cb bl" onclick="LD.rules()">${I('b_rules', 30)}<span>नियम</span></button>${okBtn()}`);
  };
  LD.auto = () => LD.tog('auto');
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
  LD._sim = (n = 4, lvl = 'mid', maxT = 6000, kind = 'classic') => {
    const save0 = ST.game; const s0 = JSON.parse(JSON.stringify(ST.set));
    ST.set.n = n; ST.set.h = n; ST.set.kind = kind; newGame();
    const G = ST.game; const B = board(G.N); G.players.forEach((p) => { p.bot = true; }); let turns = 0, caps = 0, sixes3 = 0;
    const over = () => (kind === 'classic' ? G.rank.length >= G.players.length - 1 : G.rank.length >= 1);
    while (!over() && turns < maxT) {
      turns++; const pl = G.players[G.turn]; let again = true, six = 0;
      while (again) {
        again = false; const d = fairDie(G, pl.c); if (d === 6) six++; else six = 0;
        if (six === 3) { sixes3++; break; }
        const mv = legal(G, pl.c, d);
        if (!mv.length) { again = d === 6; continue; }
        const i = botPick(G, pl.c, d, mv, typeof lvl === 'object' ? lvl[pl.c] : lvl); const np = target(G.pw[pl.c][i], d);
        if (np > B.FINP || (G.pw[pl.c][i] === -1 && !opens(G, d))) throw new Error('बेकायदा चाल');
        G.pw[pl.c][i] = np; const v = victims(G, pl.c, np); v.forEach(([oc, j]) => { G.pw[oc][j] = -1; }); caps += v.length; if (v.length) G.caps[pl.c] = (G.caps[pl.c] || 0) + v.length;
        if (np === B.FINP && done(G, pl.c)) { G.rank.push(pl.c); break; }
        again = d === 6 || v.length > 0 || np === B.FINP;
      }
      let k = 0; do { G.turn = (G.turn + 1) % G.players.length; k++; } while (G.rank.includes(G.players[G.turn].c) && k < 8);
    }
    const scores = {}; G.players.forEach((p) => { scores[p.c] = score(G, p.c); });
    const homes = {}; G.players.forEach((p) => { homes[p.c] = homeN(G, p.c); });
    const out = { N: G.N, kind, turns, caps, sixes3, rank: G.rank.slice(), pw: JSON.parse(JSON.stringify(G.pw)), FINP: B.FINP, scores, homes, goal: goalOf(G) };
    ST.game = save0; ST.set = s0; save();
    return out;
  };
})();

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
  // खेळाचे प्रकार
  const KINDS = {
    classic: { t: 'क्लासिक', ic: 'b_star', sub: '६ वर बाहेर • चारही सोंगट्या घरी', goal: 4 },
    quick: { t: 'झटपट', ic: 'b_bolt', sub: '१ किंवा ६ वर बाहेर • दोन सोंगट्या घरी', goal: 2 },
    timed: { t: '५ मिनिटे', ic: 'b_clock', sub: 'गुणांचा खेळ • वेळ संपली की निकाल', goal: 4 }
  };
  const TIMED_MS = 5 * 60 * 1000, TURN_MS = 20000;
  // बोर्डचे रंगरूप
  const THEMES = {
    classic: { t: 'क्लासिक', price: 0, fr: ['#ffffff', '#ece6f6'], rim: '#d6cbeb', in: '#e9e2f5', cell: '#ffffff', line: '#d8d2e4', e: ['#efeaf8', '#cfc4e6', '#a99bd0'] },
    night: { t: 'चांदरात', price: 300, fr: ['#454ba0', '#1d2052'], rim: '#6b72d6', in: '#15173d', cell: '#262a5e', line: '#40468f', e: ['#4d53a8', '#2c2f72', '#16183f'] },
    wood: { t: 'सागवानी', price: 300, fr: ['#dba268', '#8f5729'], rim: '#6b3d1c', in: '#b77d45', cell: '#fdf3df', line: '#e3c99b', e: ['#c08548', '#8a5222', '#553010'] },
    royal: { t: 'राजवाडा', price: 500, fr: ['#a51d48', '#560c25'], rim: '#e8b84a', in: '#f0cf7a', cell: '#fffaf0', line: '#ecd8a6', e: ['#93173d', '#5e0d27', '#360712'] }
  };
  const DAILY = [50, 75, 100, 125, 150, 200, 300];
  // फाशांचे प्रकार (दुकान)
  const DICE = {
    classic: { t: 'साधा', price: 0, f: ['#ffffff', '#e9e4f2'], p: ['#6b5b8a', '#1e1433'], p1: ['#fca5a5', '#dc2626'], b: '#d6cfe6' },
    wood: { t: 'सागवानी', price: 200, f: ['#e9b77f', '#a46630'], p: ['#5a3010', '#2b1405'], p1: ['#5a3010', '#2b1405'], b: '#7a4520' },
    ice: { t: 'बर्फ', price: 300, f: ['#f2fdff', '#9fe3f7'], p: ['#38bdf8', '#075985'], p1: ['#38bdf8', '#075985'], b: '#7dd3fc', g: '#bae6fd' },
    warli: { t: 'वारली', price: 350, f: ['#c86a3e', '#8a3a1a'], p: ['#ffffff', '#efe2d6'], p1: ['#ffffff', '#efe2d6'], b: '#5e230c' },
    gold: { t: 'सोनेरी', price: 400, f: ['#fff3b0', '#dd9d16'], p: ['#7c4a03', '#3f2400'], p1: ['#b91c1c', '#7f1d1d'], b: '#a8670f', g: '#fde68a' },
    diwali: { t: 'दिवाळी', price: 450, f: ['#2c357f', '#10143d'], p: ['#ffe08a', '#f97316'], p1: ['#ffe08a', '#f97316'], b: '#f59e0b', g: '#fbbf24' },
    fire: { t: 'अग्नी', price: 500, f: ['#ff9a4a', '#c81e1e'], p: ['#fffbd1', '#facc15'], p1: ['#fffbd1', '#facc15'], b: '#7f1d1d', g: '#fb923c' },
    paithani: { t: 'पैठणी', price: 600, f: ['#e0349a', '#760e60'], p: ['#fff1b8', '#d4a017'], p1: ['#fff1b8', '#d4a017'], b: '#f2c14e', g: '#f9a8d4' }
  };
  // सोंगट्यांचे प्रकार (दुकान)
  const PAWNS = { stand: { t: 'उभी सोंगटी', price: 0, s: 'P' }, pin: { t: 'पिन टोकन', price: 250, s: 'N' }, coin: { t: 'नाणे', price: 250, s: 'O' }, king: { t: 'राजा', price: 500, s: 'K' } };
  // फिरते चाक
  const WHEEL = [[50, 20], [100, 14], [25, 22], [200, 8], [75, 16], [500, 2], [30, 18], [150, 10]];
  const WCOL = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#06b6d4', '#f97316'];
  // रोजची कामे
  const MISS = [{ k: 'play', n: 3, t: '३ डाव खेळा', r: 50, ic: 'b_dice' }, { k: 'win', n: 2, t: '२ डाव जिंका', r: 100, ic: 'b_trophy' }, { k: 'cap', n: 5, t: '५ सोंगट्या मारा', r: 75, ic: 'b_vs' }, { k: 'six', n: 8, t: '८ वेळा ६ टाका', r: 50, ic: 'b_star' }];
  // स्पर्धा
  const TBOTS = ['टिटवी', 'मैना', 'पोपट', 'कोकिळा', 'मोर', 'बगळा', 'खंड्या', 'सुगरण', 'चंडोल', 'साळुंकी'];
  const TROUND = ['उपांत्यपूर्व फेरी', 'उपांत्य फेरी', 'अंतिम फेरी'];
  const TPRIZE = 500;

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
  const DEFSET = { n: 4, h: 1, me: 'r', lvl: 'mid', names: ['', 'खेळाडू २', 'खेळाडू ३', 'खेळाडू ४', 'खेळाडू ५', 'खेळाडू ६'], sound: true, auto: true, kind: 'classic', tmr: true, v3d: true, theme: 'classic', own: ['classic'], dice: 'classic', ownD: ['classic'], pawn: 'stand', ownP: ['stand'] };
  const DEFPROF = { xp: 0, games: 0, wins: 0, caps: 0, sixes: 0, streak: 0, best: 0, day: '', dst: 0, spin: '', md: '', mp: {}, mc: [], tw: 0, tp: 0 };
  let ST = { set: Object.assign({}, DEFSET), game: null, prof: Object.assign({}, DEFPROF), tour: null };
  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      ST = { set: Object.assign({}, DEFSET, (s && s.set) || {}), game: (s && s.game) || null, prof: Object.assign({}, DEFPROF, (s && s.prof) || {}), tour: (s && s.tour) || null };
      [['ownD', 'dice', DICE, 'classic'], ['ownP', 'pawn', PAWNS, 'stand']].forEach(([o, k, L, d]) => { if (!Array.isArray(ST.set[o])) ST.set[o] = [d]; if (!ST.set[o].includes(d)) ST.set[o].unshift(d); if (!L[ST.set[k]] || !ST.set[o].includes(ST.set[k])) ST.set[k] = d; });
      if (!ST.prof.mp || typeof ST.prof.mp !== 'object') ST.prof.mp = {}; if (!Array.isArray(ST.prof.mc)) ST.prof.mc = [];
      if (!Array.isArray(ST.set.own)) ST.set.own = ['classic'];
      if (!ST.set.own.includes('classic')) ST.set.own.unshift('classic');
      if (!THEMES[ST.set.theme] || !ST.set.own.includes(ST.set.theme)) ST.set.theme = 'classic';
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
  const TT = () => THEMES[ST.set.theme] || THEMES.classic;
  const coins = () => (window.GM && GM.D && GM.D.coins) || 0;
  const addCoins = (n) => { try { if (window.GM && GM.D) { GM.D.coins = Math.max(0, (GM.D.coins || 0) + n); if (GM.save) GM.save(); } } catch (e) {} };
  const levelOf = (xp) => { let lv = 1, need = 150, base = 0; while (xp >= base + need) { base += need; lv++; need = 150 * lv; } return { lv, cur: xp - base, need }; };
  const dstr = (t) => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const today = () => dstr(Date.now());
  const canDaily = () => ST.prof.day !== today();
  const canSpin = () => ST.prof.spin !== today();
  const mDay = () => { const P = ST.prof; if (P.md !== today()) { P.md = today(); P.mp = { play: 0, win: 0, cap: 0, six: 0 }; P.mc = []; } return P; };
  const mAdd = (k, n = 1) => { if (!n) return; const P = mDay(); P.mp[k] = (P.mp[k] || 0) + n; };
  const mReady = () => { const P = mDay(); return MISS.some((m) => (P.mp[m.k] || 0) >= m.n && !P.mc.includes(m.k)); };
  const giftDot = () => canDaily() || canSpin() || mReady();
  const hashN = (t) => { let h = 7; for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h; };
  const streakNow = () => (ST.prof.day === dstr(Date.now() - 86400000) ? ST.prof.dst + 1 : ST.prof.day === today() ? ST.prof.dst : 1);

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
    stopTT(); const G = g(); if (!G || !root || view !== 'game' || !ST.set.tmr || G.phase === 'over' || cur().bot) return;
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
    const first = players.findIndex((p) => p.me);
    const kind = KINDS[s.kind] ? s.kind : 'classic';
    ST.game = { N, h, players, pw, kind, turn: first < 0 ? 0 : first, dice: null, sixes: 0, phase: 'roll', rank: [], lvl: s.lvl, msg: '', t0: Date.now(), caps: {}, sixCount: {} };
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

  const BG = `<div class="ld-bg"></div><div class="ld-glow2"></div><svg class="ld-sil" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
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
  }).join('') + `<linearGradient id="ldFr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece6f6"/></linearGradient>
<linearGradient id="ldGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#fbbf24"/><stop offset="1" stop-color="#b45309"/></linearGradient>
<linearGradient id="ldShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs></svg>`;

  const pawnSvg = (c, st) => `<svg viewBox="0 0 40 64" width="100%" height="100%"><use href="#ld${(PAWNS[st || ST.set.pawn] || PAWNS.stand).s}${c}"/></svg>`;
  const star = (cx, cy, R, r, fill, extra = '') => `<polygon points="${Array.from({ length: 10 }, (_, i) => { const rr = i % 2 ? r : R; const a = i * Math.PI / 5; return `${(cx + rr * Math.sin(a)).toFixed(2)},${(cy - rr * Math.cos(a)).toFixed(2)}`; }).join(' ')}" fill="${fill}" ${extra}/>`;
  const arrowAt = (x, y, ang, s, fill) => `<path transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(ang * 180 / Math.PI).toFixed(1)}) scale(${s})" d="M-.45 -.3L.15 -.3L.15 -.5L.55 0L.15 .5L.15 .3L-.45 .3z" fill="${fill}"/>`;

  const frDefs = (T) => `<defs><linearGradient id="ldFrT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.fr[0]}"/><stop offset="1" stop-color="${T.fr[1]}"/></linearGradient></defs>`;
  // चौकोनी बोर्ड (२–४ जण)
  function board4Svg() {
    const c = 40, o = 20; const X = (k) => o + k * c; const T = TT();
    let s = `<svg class="ld-bsvg" viewBox="0 0 640 640" width="100%" height="100%">${frDefs(T)}<rect x="1" y="1" width="638" height="638" rx="36" fill="url(#ldFrT)" stroke="${T.rim}" stroke-width="2"/>
<rect x="9" y="9" width="622" height="622" rx="29" fill="none" stroke="#fff" stroke-width="3" opacity="${ST.set.theme === 'classic' ? '.9' : '.25'}"/><rect x="${o - 3}" y="${o - 3}" width="606" height="606" rx="10" fill="${T.in}"/>
<rect x="${o}" y="${o}" width="600" height="600" rx="8" fill="${T.cell}"/>`;
    const own = { 8: 'r', 21: 'g', 34: 'b', 47: 'y' };
    const B = board(4);
    for (let r = 0; r < 15; r++) for (let k = 0; k < 15; k++) {
      const arm = (k >= 6 && k <= 8 && (r < 6 || r > 8)) || (r >= 6 && r <= 8 && (k < 6 || k > 8)); if (!arm) continue;
      let f = T.cell;
      COL4.forEach((cc) => { if (HOME4[cc].some(([a, b]) => a === r && b === k)) f = `url(#ldQ${cc})`; const st = TRACK4[B.start[cc]]; if (st[0] === r && st[1] === k) f = `url(#ldQ${cc})`; });
      s += `<rect x="${X(k)}" y="${X(r)}" width="${c}" height="${c}" fill="${f}" stroke="${T.line}" stroke-width="1.4"/>`;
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
<rect x="${X(c0) + 21}" y="${X(r0) + 21}" width="${6 * c - 42}" height="${6 * c - 42}" rx="16" fill="${d}" opacity=".35"/>
<rect x="${X(c0) + 23}" y="${X(r0) + 23}" width="${6 * c - 46}" height="${6 * c - 46}" rx="14" fill="${T.cell}"/>
<rect x="${X(c0) + 23}" y="${X(r0) + 23}" width="${6 * c - 46}" height="${6 * c - 46}" rx="14" fill="none" stroke="${m}" stroke-opacity=".22" stroke-width="5"/>
` + SLOT4.map(([dr, dc]) => `<circle cx="${X(c0) + dc * c}" cy="${X(r0) + dr * c + 2.5}" r="26" fill="${d}" opacity=".55"/><circle cx="${X(c0) + dc * c}" cy="${X(r0) + dr * c}" r="26" fill="${m}"/><ellipse cx="${X(c0) + dc * c}" cy="${X(r0) + dr * c - 9}" rx="17" ry="9" fill="#fff" opacity=".14"/>`).join('');
    });
    const m = o + 7.5 * c, a6 = X(6), a9 = X(9);
    s += `<polygon points="${a6},${a6} ${a6},${a9} ${m},${m}" fill="url(#ldQr)"/><polygon points="${a6},${a6} ${a9},${a6} ${m},${m}" fill="url(#ldQg)"/>
<polygon points="${a9},${a6} ${a9},${a9} ${m},${m}" fill="url(#ldQb)"/><polygon points="${a6},${a9} ${a9},${a9} ${m},${m}" fill="url(#ldQy)"/>` +
      `<circle cx="${m}" cy="${m}" r="30" fill="#fff" opacity=".25"/>` + star(m, m, 26, 11, '#fff', 'stroke="#e8e0f5" stroke-width="2"');
    return s + `<rect x="1" y="1" width="638" height="638" rx="36" fill="url(#ldShine)" pointer-events="none"/></svg>`;
  }

  // षटकोनी बोर्ड (५–६ जण)
  function board6Svg() {
    const B = board(6); const S = B.span; const sc = 40; const U = (v) => (v * sc).toFixed(2); const T = TT();
    const P = (pt) => `${U(pt[0])},${U(pt[1])}`;
    const hexPts = (R) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI * i / 3; return [Math.cos(a) * R, Math.sin(a) * R]; });
    let s = `<svg class="ld-bsvg" viewBox="${-S * sc} ${-S * sc} ${2 * S * sc} ${2 * S * sc}" width="100%" height="100%">
${frDefs(T)}<polygon points="${hexPts(B.Rv + 0.32).map(P).join(' ')}" fill="${T.fr[0]}" stroke="${T.rim}" stroke-width="3" stroke-linejoin="round"/>
<polygon points="${hexPts(B.Rv).map(P).join(' ')}" fill="url(#ldFrT)" stroke="${T.in}" stroke-width="6" stroke-linejoin="round"/>`;
    hexPts(B.Rv - 1.5).forEach(([x, y]) => { s += `<circle cx="${U(x)}" cy="${U(y)}" r="${U(0.55)}" fill="${T.in}" opacity=".6"/>` + star(x * sc, y * sc, 0.5 * sc, 0.22 * sc, T.rim); });
    const quad = (k, col, rft) => {
      const { e, n } = B.arm[B.cols[k]];
      const d = B.d0 + (5 - rft); const pts = [[d, col - 0.5], [d + 1, col - 0.5], [d + 1, col + 0.5], [d, col + 0.5]];
      return pts.map(([a, b]) => [e[0] * a + n[0] * b, e[1] * a + n[1] * b]);
    };
    B.cols.forEach((c, k) => {
      for (const col of [-1, 0, 1]) for (let r = 0; r < 6; r++) {
        let f = T.cell;
        if (col === 0 && r >= 1) f = `url(#ldQ${c})`;
        if (col === 1 && r === 1) f = `url(#ldQ${c})`;
        s += `<polygon points="${quad(k, col, r).map(P).join(' ')}" fill="${f}" stroke="${T.line}" stroke-width="1.6"/>`;
        const ctr = B.cell(k, col, r);
        if (col === 1 && r === 1) s += star(ctr[0] * sc, ctr[1] * sc, 13, 5.6, '#fff');
        if (col === -1 && r === 2) { const prev = B.cols[(k + 5) % 6]; s += star(ctr[0] * sc, ctr[1] * sc, 13, 5.6, HEX[prev][1], 'opacity=".9"'); }
        if (col === 0 && r === 0) s += arrowAt(ctr[0] * sc, ctr[1] * sc, Math.atan2(-B.arm[c].e[1], -B.arm[c].e[0]), 26, HEX[c][1]);
      }
      const [bx, by] = B.baseC[c]; const [, m, d] = HEX[c];
      s += `<circle cx="${U(bx)}" cy="${U(by)}" r="${U(B.rad)}" fill="url(#ldQ${c})" stroke="#fff" stroke-opacity=".6" stroke-width="4"/><circle cx="${U(bx)}" cy="${U(by)}" r="${U(B.rad - 0.42)}" fill="${T.cell}" stroke="${d}" stroke-opacity=".25" stroke-width="3"/>` +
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
    const flat = ST.set.v3d === false;
    const TH = flat ? 0 : (G.N === 6 ? 25 : 30) * Math.PI / 180;
    const rowsH = G.N === 6 ? 92 : 78;
    const avail = vh - 64 - rowsH * 2 - 46 - 60 - 30;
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
    if (full) return DEFS + BG + `<div class="ld-main full">${inner}</div>`;
    const G = g(); const k = view === 'game' && G ? kindOf(G) : '';
    const title = view === 'game' && G && G.tour !== undefined ? `<div class="ld-title mid"><span class="ld-kchip">${I('b_trophy', 26)}<b>टिटवी चषक</b><small>${TROUND[G.tour]}</small></span></div>`
      : k === 'timed' ? `<div class="ld-title mid"><span class="ld-clk">${I('b_clock', 28)}<b id="ldClock">५:००</b></span></div>`
      : k === 'quick' ? `<div class="ld-title mid"><span class="ld-kchip">${I('b_bolt', 26)}<b>झटपट</b><small>२ सोंगट्या घरी</small></span></div>`
      : `<div class="ld-title">${I('g_ludo', 34)}<b>लुडो</b></div>`;
    return DEFS + BG + `<div class="ld-top"><button class="ld-gb" aria-label="मागे" onclick="LD.back()">${I('mu/b_back', 26)}</button>
${title}
<button class="ld-gb bl" aria-label="आवाज" onclick="LD.sound()">${I('mu/m_speaker', 28, ST.set.sound ? '' : 'opacity:.35;filter:grayscale(1)')}</button>
<button class="ld-gb" aria-label="मेनू" onclick="LD.menu()">${I('mu/b_gear', 28)}</button></div><div class="ld-main">${inner}</div>`;
  }
  function avatarHtml(pl) {
    if (pl.bot) return `<span class="ld-av bot">${I('b_robot', 44)}</span>`;
    if (pl.me) return `<span class="ld-av"><img data-me="1" src="./img/av-me.png" alt=""></span>`;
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
    return `<div class="ld-pan${right ? ' rt' : ''}" data-seat="${c}" style="--c:${HEX[c][1]};--d:${HEX[c][2]}"><span class="ld-avw">${avatarHtml(pl)}<svg class="ld-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength="100"/></svg>${lvBadge(pl)}</span><span class="ld-nm"><b>${esc(pl.name)}</b><small>${status(G, c)}</small></span><span class="ld-dslot" onclick="LD.roll('${c}')"></span></div>`;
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
<div class="ld-react">${['👏', '😂', '😮', '😡', '🙏', '🎉'].map((e) => `<button class="ld-em" aria-label="प्रतिक्रिया ${e}" onclick="LD.react('${e}')">${e}</button>`).join('')}</div>${dieHtml()}`;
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
    const w = L.unit * (L.flat ? (g().N === 6 ? 1.05 : 1.15) : (g().N === 6 ? 1.3 : 1.55)), h = w * 1.6;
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

  function paintTheme() {
    if (!root) return; const T = TT();
    root.className = 'ld th-' + ST.set.theme;
    root.style.setProperty('--e1', T.e[0]); root.style.setProperty('--e2', T.e[1]); root.style.setProperty('--e3', T.e[2]);
  }
  function render() {
    if (!root) return;
    clearT(); paintTheme(); const sh = document.getElementById('ldSheet'); if (sh) sh.remove();
    if (view === 'game' && g()) {
      root.innerHTML = shell(gameHtml());
      layout(); refreshPanels(); say(g().msg || '');
      showDie(g().dice || 1);
      hookAvatar(); resume(); startClock();
    } else if (view === 'result' && g()) {
      root.innerHTML = shell(resultHtml(), true); hookAvatar();
      const rw = g().rw;
      if (rw && !rw.shown) {
        rw.shown = true; save();
        later(() => toast(`⭐ +${MR(rw.xp)} XP${rw.coin ? ` • 🪙 +${MR(rw.coin)} नाणी` : ''}`), 900);
        if (rw.up) later(() => { banner(`🎉 स्तर ${MR(rw.up)} गाठला!`, '#7c3aed'); SND.home(); }, 2200);
      }
    } else if (view === 'setup') {
      root.innerHTML = shell(setupHtml());
    } else {
      view = 'lobby'; root.innerHTML = shell(lobbyHtml()); hookAvatar();
    }
  }
  function redrawGame() {
    if (!root || view !== 'game' || !g()) return;
    const keep = g(); paintTheme();
    root.querySelector('.ld-main').innerHTML = gameHtml(); layout(); refreshPanels(); say(keep.msg || ''); showDie(keep.dice || 1); hookAvatar();
    if (keep.phase === 'move' && !cur().bot) marks(legal(keep, cur().c, keep.dice));
    if (ttT) { const t = ttT; stopTT(); clearTimeout(t); startTT(); }
  }
  function hookAvatar() {
    const av = localStorage.getItem('titvi_avatar_media_v1');
    if (av && window.TitviMedia) window.TitviMedia.url(av).then((u) => { if (u && root) root.querySelectorAll('img[data-me="1"]').forEach((i) => { i.src = u; }); }).catch(() => {});
  }

  // ---------- लॉबी ----------
  const meAv = () => `<span class="ld-av me"><img data-me="1" src="./img/av-me.png" alt=""></span>`;
  let tab = 'home', shopCat = 'dice', bagCat = 'dice';
  const CATS = { dice: { t: 'फासे', L: DICE, own: 'ownD', key: 'dice' }, pawn: { t: 'सोंगट्या', L: PAWNS, own: 'ownP', key: 'pawn' }, board: { t: 'बोर्ड', L: THEMES, own: 'own', key: 'theme' } };
  const NAV = [['gifts', 'b_gift', 'बक्षिसे'], ['tour', 'b_crown', 'स्पर्धा'], ['home', 'b_home', 'घर'], ['bag', 'b_bag', 'संग्रह'], ['shop', 'b_shop', 'दुकान']];
  function lobbyHtml() {
    const body = tab === 'gifts' ? giftsHtml() : tab === 'tour' ? tourHtml() : tab === 'shop' ? shopHtml() : tab === 'bag' ? bagHtml() : homeHtml();
    const nav = NAV.map(([k, ic, t]) => `<button class="${tab === k ? 'on' : ''}${k === 'home' ? ' hm' : ''}" onclick="LD.tab('${k}')" aria-label="${t}"><span class="ni">${I(ic, k === 'home' ? 40 : 32)}${k === 'gifts' && giftDot() ? '<i class="dot"></i>' : ''}</span><b>${t}</b></button>`).join('');
    return `<div class="ld-lobby t-${tab}">${body}</div><nav class="ld-nav">${nav}</nav>`;
  }
  const profBar = () => { const L0 = levelOf(ST.prof.xp); return `<div class="ld-prof"><button class="ld-mebtn" onclick="LD.stats()" aria-label="माझी आकडेवारी">${meAv()}<span class="nm"><b>${esc(myName())}</b><span class="lv"><em>★ स्तर ${MR(L0.lv)}</em><span class="bar"><i style="width:${Math.round(L0.cur / L0.need * 100)}%"></i></span></span></span></button>
<button class="coins" onclick="LD.tab('gifts')" aria-label="नाणी">${I('b_coin', 28)}<b id="ldCoins">${MR(coins())}</b><i>+</i></button></div>`; };
  const secHead = (ic, t, sub) => `<div class="ld-sech">${I(ic, 40)}<div><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</div></div>`;
  function homeHtml() {
    const G = ST.game;
    const resumeB = G && G.phase !== 'over' ? `<button class="ld-resume" onclick="LD.cont()">${I('mu/b_play', 34)}<span><b>चालू डाव पुढे खेळा</b><small>${G.tour !== undefined ? 'टिटवी चषक • ' + TROUND[G.tour] : esc(KINDS[kindOf(G)].t)} • ${G.players.map((p) => esc(p.name)).join(', ')}</small></span><em>›</em></button>` : '';
    const tile = (k, ic, t, sub, cls, soon) => `<button class="ld-tile ${cls}${soon ? ' soon' : ''}" onclick="LD.mode('${k}')"><span class="art">${I(ic, 74)}</span><b>${t}</b><small>${sub}</small>${soon ? '<em>लवकरच</em>' : ''}</button>`;
    const chip = (fn, ic, t, dot) => `<button class="ld-chip" onclick="${fn}"><span class="ci">${I(ic, 42)}${dot ? '<i class="dot"></i>' : ''}</span><b>${t}</b></button>`;
    return `${profBar()}
<div class="ld-logo"><span class="lg">${I('g_ludo', 92)}</span><div><b>टिटवी लुडो</b><small>घरचा खेळ • नवा थाट</small></div></div>
${resumeB}
<div class="ld-tiles">${tile('bot', 'b_robot', 'टिटवी सोबत', 'संगणकाशी खेळा', 'pu')}${tile('pass', 'b_pass', 'घरच्यांसोबत', 'एकाच फोनवर २–६ जण', 'or')}${tile('online', 'b_online', 'ऑनलाइन', 'दूरच्या खेळाडूंसोबत', 'bl', true)}${tile('room', 'b_key', 'मित्रांची खोली', 'कोड देऊन मित्र बोलवा', 'gr', true)}</div>
<button class="ld-cup" onclick="LD.tab('tour')"><span class="ci">${I('b_trophy', 58)}</span><span><b>टिटवी चषक</b><small>८ खेळाडू • ३ फेऱ्या • विजेत्याला 🪙 ${MR(TPRIZE)}</small></span><em>›</em></button>
<div class="ld-chips">${chip("LD.tab('gifts')", 'b_wheel', 'फिरते चाक', canSpin())}${chip("LD.tab('gifts')", 'b_mission', 'रोजची कामे', mReady())}${chip('LD.snake()', 'g_snake', 'सापशिडी')}${chip('LD.rules()', 'b_rules', 'नियम')}</div>
<p class="ld-foot">सगळं फोनमध्येच चालतं — इंटरनेट लागत नाही</p>`;
  }
  // ----- बक्षिसे: रोजचं बक्षीस, चाक, कामे
  function dailyHtml() {
    const can = canDaily(); const st = Math.max(1, streakNow()); const idx = (st - 1) % 7;
    const days = DAILY.map((v, i) => { const got = can ? i < idx : i <= idx; const now = can && i === idx; return `<div class="ld-day${got ? ' got' : ''}${now ? ' now' : ''}${i === 6 ? ' big' : ''}"><small>दिवस ${MR(i + 1)}</small>${I(i === 6 ? 'b_chest' : 'b_coin', i === 6 ? 46 : 30)}<b>${MR(v)}</b>${got ? '<i>✓</i>' : ''}</div>`; }).join('');
    return `<div class="ld-days">${days}</div>${can ? `<button class="ld-cb or big" onclick="LD.claim()">${I('b_gift', 34)}<span>आजचं बक्षीस घ्या • 🪙 ${MR(DAILY[idx])}</span></button>` : `<p class="ld-dsub done">✅ आजचं बक्षीस घेतलं — उद्या पुन्हा या!</p>`}`;
  }
  function wheelSvg() {
    const n = WHEEL.length, R = 100, seg = 360 / n;
    const pt = (a, r) => [(Math.cos(a * Math.PI / 180) * r).toFixed(2), (Math.sin(a * Math.PI / 180) * r).toFixed(2)];
    let sv = '';
    WHEEL.forEach(([v], i) => {
      const a0 = -90 - seg / 2 + i * seg, a1 = a0 + seg; const [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R); const [tx, ty] = pt(a0 + seg / 2, 66);
      sv += `<path d="M0 0L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}z" fill="${WCOL[i]}" stroke="#fff" stroke-width="2"/><g transform="translate(${tx} ${ty}) rotate(${(a0 + seg / 2 + 90).toFixed(1)})"><text y="6" text-anchor="middle" font-size="${v >= 500 ? 21 : 19}" font-weight="800" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width="3" paint-order="stroke">${MR(v)}</text><circle cy="-22" r="7" fill="#fde047" stroke="#b45309" stroke-width="1.5"/></g>`;
    });
    const dots = Array.from({ length: 16 }, (_, i) => { const [x, y] = pt(i * 22.5, 108); return `<circle cx="${x}" cy="${y}" r="3.6" fill="#fff"/>`; }).join('');
    return `<div class="ld-wheel"><svg class="ring" viewBox="-118 -118 236 236"><circle r="114" fill="#b45309"/><circle r="110" fill="url(#ldGold)"/>${dots}</svg><svg class="wh" id="ldWheel" viewBox="-104 -104 208 208" style="transform:rotate(${wheelRot}deg)">${sv}<circle r="20" fill="url(#ldGold)" stroke="#fff" stroke-width="3"/>${star(0, 0, 10, 4.5, '#b45309')}</svg><span class="ptr"></span></div>`;
  }
  function missHtml() {
    const P = mDay();
    return MISS.map((m) => { const v = Math.min(m.n, P.mp[m.k] || 0); const done = v >= m.n, got = P.mc.includes(m.k);
      return `<div class="ld-mis${got ? ' got' : done ? ' done' : ''}">${I(m.ic, 38)}<div class="mt"><b>${m.t}</b><span class="bar"><i style="width:${Math.round(v / m.n * 100)}%"></i></span><small>${MR(v)}/${MR(m.n)}</small></div>${got ? '<em class="ok">✓ घेतलं</em>' : done ? `<button onclick="LD.mclaim('${m.k}')">🪙 ${MR(m.r)} घ्या</button>` : `<em>🪙 ${MR(m.r)}</em>`}</div>`; }).join('');
  }
  function giftsHtml() {
    return `${profBar()}
<div class="ld-panel">${secHead('b_gift', 'रोजचं बक्षीस', 'रोज उघडा, सलग दिवस वाढवा — ७व्या दिवशी खजिना!')}${dailyHtml()}</div>
<div class="ld-panel">${secHead('b_wheel', 'फिरते चाक', canSpin() ? 'आज एक फेरी फुकट!' : 'उद्या पुन्हा फिरवा')}${wheelSvg()}<button class="ld-cb ${canSpin() ? 'pu' : 'gray'} big" id="ldSpinB" onclick="LD.spin()">${I('b_wheel', 34)}<span>${canSpin() ? 'चाक फिरवा!' : 'आजची फेरी झाली'}</span></button></div>
<div class="ld-panel">${secHead('b_mission', 'रोजची कामे', 'आज पूर्ण करा, नाणी घ्या')}${missHtml()}</div>`;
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
      bracket = `<div class="ld-br"><b class="rh">${TROUND[0]}</b><div class="g4">${m1.map(([a, b, w], i) => card(a, b, w, i === 0 && active && T.round === 0)).join('')}</div>
<b class="rh">${TROUND[1]}</b><div class="g2">${card(s1a, s1b, r1done ? (meW1 ? 0 : T.r1[1]) : -1, active && T.round === 1)}${card(s2a, s2b, r1done ? T.r2[1] : -1, false)}</div>
<b class="rh">${TROUND[2]}</b><div class="g1">${card(fa, fb, fw, active && T.round === 2)}</div>
<div class="ld-champ">${I('b_trophy', 46)}<span>${fw >= 0 ? `<b>${esc(T.names[fw])}</b><small>टिटवी चषक विजेता</small>` : '<b>?</b><small>विजेता कोण?</small>'}</span></div></div>`;
    }
    const btn = active ? `<button class="ld-cb gr big" onclick="LD.tourPlay()">${I('mu/b_play', 34)}<span>${TROUND[T.round]} खेळा<small>विरुद्ध ${esc(T.names[tourOpp(T)])} • ${['सोपं', 'मध्यम', 'कठीण'][T.round]}</small></span></button>`
      : `<button class="ld-cb or big" onclick="LD.tourNew()">${I('b_crown', 34)}<span>${T ? 'नवी स्पर्धा सुरू करा' : 'स्पर्धा सुरू करा'}</span></button>`;
    const state = !T ? '' : T.won ? `<p class="ld-tst won">🏆 तुम्ही टिटवी चषक जिंकलात! +${MR(TPRIZE)} नाणी</p>` : T.out ? `<p class="ld-tst out">या वेळी बाहेर पडलात — पुन्हा प्रयत्न करा!</p>` : '';
    return `${profBar()}<div class="ld-panel cup">${secHead('b_trophy', 'टिटवी चषक', '८ खेळाडू • ३ फेऱ्या • प्रत्येक डाव झटपट')}
<div class="ld-tinfo"><span>${I('b_coin', 22)} विजेत्याला <b>${MR(TPRIZE)}</b></span><span>${I('b_crown', 22)} जिंकल्या <b>${MR(P.tw)}</b>/${MR(P.tp)}</span></div>${state}${btn}</div>
${T ? `<div class="ld-panel">${bracket}</div>` : `<div class="ld-panel"><div class="ld-rules"><b>कसं चालतं?</b><ul><li>तुम्ही आणि ७ टिटवी-खेळाडू — एकूण ८ जण.</li><li>प्रत्येक फेरी एकास-एक झटपट डाव: दोन सोंगट्या घरी नेणारा पुढे.</li><li>फेरीगणिक टिटवी अधिक हुशार खेळते.</li><li>तिन्ही फेऱ्या जिंका आणि 🪙 ${MR(TPRIZE)} नाणी मिळवा!</li></ul></div></div>`}`;
  }
  // ----- दुकान व संग्रह
  function diceThumb(k) {
    const D = DICE[k] || DICE.classic; const pp = [[24, 24], [56, 24], [40, 40], [24, 56], [56, 56]];
    return `<svg class="ld-dthumb" viewBox="0 0 80 80" width="60" height="60"><defs><linearGradient id="ldDg_${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${D.f[0]}"/><stop offset="1" stop-color="${D.f[1]}"/></linearGradient><radialGradient id="ldDp_${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${D.p[0]}"/><stop offset="1" stop-color="${D.p[1]}"/></radialGradient></defs>
<g transform="rotate(-8 40 40)"><rect x="6" y="8" width="68" height="68" rx="17" fill="${D.b}" opacity=".6"/><rect x="6" y="5" width="68" height="68" rx="17" fill="url(#ldDg_${k})" stroke="${D.b}" stroke-width="3"/>${pp.map(([x, y]) => `<circle cx="${x}" cy="${y - 1}" r="7" fill="url(#ldDp_${k})"/>`).join('')}<path d="M16 16q8-6 20-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/></g></svg>`;
  }
  const pawnThumb = (k) => `<svg class="ld-pthumb" viewBox="0 0 88 64" width="80" height="58"><svg x="0" y="4" width="40" height="60" viewBox="0 0 40 64"><use href="#ld${PAWNS[k].s}r"/></svg><svg x="24" y="0" width="40" height="60" viewBox="0 0 40 64"><use href="#ld${PAWNS[k].s}b"/></svg><svg x="48" y="4" width="40" height="60" viewBox="0 0 40 64"><use href="#ld${PAWNS[k].s}y"/></svg></svg>`;
  const preview = (cat, k) => (cat === 'dice' ? diceThumb(k) : cat === 'pawn' ? pawnThumb(k) : thumb(k));
  function itemCard(cat, k) {
    const C = CATS[cat]; const it = C.L[k]; const own = ST.set[C.own].includes(k); const on = ST.set[C.key] === k; const pend = pendingBuy === cat + ':' + k;
    const st = on ? '<small class="ok">✓ वापरात</small>' : own ? '<small>वापरा</small>' : pend ? `<small class="pr">पुन्हा टॅप करा — 🪙 ${MR(it.price)}</small>` : `<small class="pr">${I('b_coin', 16)} ${MR(it.price)}</small>`;
    return `<button class="ld-th${on ? ' on' : ''}${pend ? ' pend' : ''}" onclick="LD.item('${cat}','${k}')">${preview(cat, k)}<b>${it.t}</b>${st}</button>`;
  }
  const catSeg = (cur, fn) => `<div class="ld-cats">${Object.entries(CATS).map(([k, c]) => `<button class="${cur === k ? 'on' : ''}" onclick="${fn}('${k}')">${I(k === 'dice' ? 'b_dice' : k === 'pawn' ? 'b_pin' : 'b_paint', 24)}<b>${c.t}</b></button>`).join('')}</div>`;
  const coinRow = () => `<div class="ld-coinrow">${I('b_coin', 24)}<b>${MR(coins())}</b> नाणी <span>• जिंकून, चाक फिरवून आणि रोजच्या बक्षिसातून</span></div>`;
  function shopHtml() {
    const C = CATS[shopCat];
    return `${profBar()}<div class="ld-panel">${secHead('b_shop', 'दुकान', 'नाण्यांनी नवे फासे, सोंगट्या आणि बोर्ड घ्या')}${coinRow()}${catSeg(shopCat, 'LD.shopCat')}<div class="ld-thgrid">${Object.keys(C.L).map((k) => itemCard(shopCat, k)).join('')}</div></div>`;
  }
  function bagHtml() {
    const C = CATS[bagCat]; const own = Object.keys(C.L).filter((k) => ST.set[C.own].includes(k));
    const eq = (cat) => `<div class="ld-eq">${preview(cat, ST.set[CATS[cat].key])}<small>${CATS[cat].t}</small><b>${CATS[cat].L[ST.set[CATS[cat].key]].t}</b></div>`;
    const more = Object.keys(C.L).length - own.length;
    return `${profBar()}<div class="ld-panel">${secHead('b_bag', 'माझा संग्रह', 'आत्ता वापरात असलेले')}<div class="ld-eqs">${eq('dice')}${eq('pawn')}${eq('board')}</div></div>
<div class="ld-panel">${catSeg(bagCat, 'LD.bagCat')}<div class="ld-thgrid">${own.map((k) => itemCard(bagCat, k)).join('')}</div>${more ? `<button class="ld-cb bl" onclick="LD.shopCat('${bagCat}')">${I('b_shop', 30)}<span>आणखी ${MR(more)} ${C.t} दुकानात</span></button>` : '<p class="ld-dsub done">सगळे घेतले! 🎉</p>'}</div>`;
  }

  // ---------- डावाची तयारी ----------
  function setupHtml() {
    const s = ST.set; const md = modeOf(s); const N = boardFor(s.n); const palette = board(N).cols;
    if (!palette.includes(s.me)) s.me = 'r';
    const seats = seatsFor(s.n, s.me);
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
    const kinds = Object.entries(KINDS).map(([k, v]) => `<button class="ld-kind${s.kind === k ? ' sel' : ''}" onclick="LD.set('kind','${k}')"><span class="ki">${I(v.ic, 44)}</span><b>${v.t}</b><small>${v.sub}</small>${s.kind === k ? '<em class="ok">✓</em>' : ''}</button>`).join('');
    const title = md === 'bot' ? 'टिटवी सोबत' : 'घरच्यांसोबत';
    return `<div class="ld-setup"><div class="ld-flt">${['r', 'g', 'b', 'y', 'o', 'p'].map((c, i) => `<span class="f${i}">${pawnSvg(c)}</span>`).join('')}</div><div class="ld-card"><div class="ld-rib"><svg viewBox="0 0 300 70" preserveAspectRatio="none"><path d="M18 22h22v38H0l12-19z" fill="#9f1239"/><path d="M282 22h-22v38h40l-12-19z" fill="#9f1239"/><path d="M30 8h240v46H30z" fill="#e11d48"/><path d="M30 8h240v12H30z" fill="#fff" opacity=".25"/></svg><b>${title}</b></div>
<div class="ld-lbl">खेळाचा प्रकार</div><div class="ld-kinds">${kinds}</div>
<div class="ld-lbl">एकूण किती खेळाडू? <span class="hint">${N === 6 ? '६ रंगांचा षटकोनी बोर्ड' : 'चौकोनी बोर्ड'}</span></div>
<div class="ld-seg six">${[2, 3, 4, 5, 6].map((n) => `<button class="ld-opt${s.n === n ? ' sel' : ''}" onclick="LD.set('n',${n})">${pins(n)}<b>${MR(n)}</b></button>`).join('')}</div>
<div class="ld-lbl">यातले माणसं किती? <span class="hint">बाकी टिटवी खेळेल</span></div>
<div class="ld-seg six">${[1, 2, 3, 4, 5, 6].map((k) => `<button class="ld-opt${s.h === k ? ' sel' : ''}${k > s.n ? ' dis' : ''}" onclick="LD.set('h',${k})">${people(Math.min(k, 3))}<b>${MR(k)}</b></button>`).join('')}</div>
<div class="ld-lbl">तुमचा रंग</div><div class="ld-seg">${palette.map((c) => `<button class="ld-opt col${s.me === c ? ' sel' : ''}" style="--c:${HEX[c][1]}" onclick="LD.set('me','${c}')"><span class="pin big">${pawnSvg(c)}</span></button>`).join('')}</div>
<div class="ld-lbl">खेळाडू</div><div class="ld-seats">${list}</div>
${s.h < s.n ? `<div class="ld-lbl">टिटवीचा अवघडपणा</div><div class="ld-seg">${[['easy', 'सोपं', 1], ['mid', 'मध्यम', 2], ['hard', 'कठीण', 3]].map(([k, t, n]) => `<button class="ld-opt lv${s.lvl === k ? ' sel' : ''}" onclick="LD.set('lvl','${k}')"><span>${'⭐'.repeat(n)}</span><b>${t}</b></button>`).join('')}</div>` : ''}
<div class="ld-lbl">बोर्ड</div><div class="ld-seg">${[[true, '३D तिरका'], [false, 'सरळ']].map(([v, t]) => `<button class="ld-opt bv${(s.v3d !== false) === v ? ' sel' : ''}" onclick="LD.set('v3d',${v})">${thumb(s.theme, v)}<b>${t}</b></button>`).join('')}<button class="ld-opt bv" onclick="LD.themes()">${I('b_paint', 40)}<b>${esc(TT().t)}</b></button></div>
<button class="ld-cb gr big" onclick="LD.start()">${I('mu/b_play', 34)}<span>खेळा!</span></button>
<p class="ld-foot">सगळं फोनमध्येच चालतं — इंटरनेट लागत नाही</p></div></div>`;
  }
  // रंगरूपाचे छोटे चित्र
  function thumb(k, tilt) {
    const T = THEMES[k] || THEMES.classic;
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
  LD.stats = () => {
    const P = ST.prof; const L0 = levelOf(P.xp); const pct = P.games ? Math.round(P.wins / P.games * 100) : 0;
    const box = (ic, v, t) => `<div class="ld-st">${I(ic, 34)}<b>${v}</b><small>${t}</small></div>`;
    sheet(`<div class="ld-rh">माझी आकडेवारी</div><div class="ld-sme">${meAv()}<div><b>${esc(myName())}</b><span class="lv"><em>★ स्तर ${MR(L0.lv)}</em><small>${MR(L0.cur)}/${MR(L0.need)} XP</small></span><span class="bar"><i style="width:${Math.round(L0.cur / L0.need * 100)}%"></i></span></div></div>
<div class="ld-stg">${box('b_dice', MR(P.games), 'डाव खेळले')}${box('b_trophy', MR(P.wins), 'जिंकले')}${box('b_star', MR(pct) + '%', 'जिंकण्याचं प्रमाण')}${box('b_vs', MR(P.caps), 'सोंगट्या मारल्या')}${box('b_fire', MR(P.best), 'सलग विजय (सर्वोत्तम)')}${box('b_coin', MR(coins()), 'नाणी')}</div>${okBtn()}`);
    hookAvatar();
  };
  LD.daily = () => sheet(`<div class="ld-rh">रोजचं बक्षीस</div><p class="ld-dsub">रोज उघडा, सलग दिवस वाढवा — ७व्या दिवशी खजिन्याची पेटी!</p>${dailyHtml()}${canDaily() ? '' : okBtn()}`);
  LD.claim = () => {
    if (!canDaily()) return; const st = Math.max(1, streakNow()); const amt = DAILY[(st - 1) % 7];
    ST.prof.dst = st; ST.prof.day = today(); save(); addCoins(amt); ac(); SND.home();
    toast(`🪙 +${MR(amt)} नाणी मिळाली!`);
    const box = document.querySelector('#ldSheet .ld-sbox'); if (box) { const r = box.getBoundingClientRect(), rr = root.getBoundingClientRect(); const fxb = document.createElement('div'); fxb.className = 'ld-fx'; fxb.id = 'ldFxS'; root.appendChild(fxb); for (let k = 0; k < 22; k++) { const p = document.createElement('i'); p.className = 'ld-cf'; const a = Math.random() * Math.PI * 2, rad = 50 + Math.random() * 90; p.style.cssText = `left:${(r.left - rr.left + r.width / 2).toFixed(0)}px;top:${(r.top - rr.top + r.height / 2).toFixed(0)}px;background:${['#fde047', '#f59e0b', '#fff', '#f472b6'][k % 4]};--dx:${(Math.cos(a) * rad).toFixed(0)}px;--dy:${(Math.sin(a) * rad - 30).toFixed(0)}px;--rt:${Math.floor(Math.random() * 540)}deg`; fxb.appendChild(p); } setTimeout(() => fxb.remove(), 1200); }
    if (document.getElementById('ldSheet')) LD.daily(); else if (view === 'lobby') refreshLobby();
  };
  function refreshLobby() { if (!root || view !== 'lobby') return; const sc = root.querySelector('.ld-lobby'); const top = sc ? sc.scrollTop : 0; render(); const n = root.querySelector('.ld-lobby'); if (n) n.scrollTop = top; }
  function coinFx(el) {
    if (!root || !el) return; const r = el.getBoundingClientRect(), rr = root.getBoundingClientRect(); const fxb = document.createElement('div'); fxb.className = 'ld-fx'; root.appendChild(fxb);
    for (let k = 0; k < 22; k++) { const p = document.createElement('i'); p.className = 'ld-cf'; const a = Math.random() * Math.PI * 2, rad = 50 + Math.random() * 90; p.style.cssText = `left:${(r.left - rr.left + r.width / 2).toFixed(0)}px;top:${(r.top - rr.top + r.height / 2).toFixed(0)}px;background:${['#fde047', '#f59e0b', '#fff', '#f472b6'][k % 4]};--dx:${(Math.cos(a) * rad).toFixed(0)}px;--dy:${(Math.sin(a) * rad - 30).toFixed(0)}px;--rt:${Math.floor(Math.random() * 540)}deg`; fxb.appendChild(p); }
    setTimeout(() => fxb.remove(), 1200);
  }
  LD.tab = (k) => { if (!NAV.some((n) => n[0] === k)) return; tab = k; if (view !== 'lobby') view = 'lobby'; render(); const sc = root && root.querySelector('.ld-lobby'); if (sc) sc.scrollTop = 0; };
  LD.shopCat = (c) => { if (!CATS[c]) return; shopCat = c; pendingBuy = ''; tab = 'shop'; render(); };
  LD.bagCat = (c) => { if (!CATS[c]) return; bagCat = c; pendingBuy = ''; render(); };
  let spinning = false, wheelRot = 0;
  LD.spin = () => {
    if (spinning) return;
    if (!canSpin()) { toast('आजची फेरी झाली — उद्या पुन्हा फिरवा'); return; }
    const tot = WHEEL.reduce((a, w) => a + w[1], 0); let r = Math.random() * tot, idx = 0;
    for (let i = 0; i < WHEEL.length; i++) { r -= WHEEL[i][1]; if (r < 0) { idx = i; break; } }
    ST.prof.spin = today(); save(); spinning = true; ac();
    const wh = root && root.querySelector('#ldWheel'); const btn = root && root.querySelector('#ldSpinB'); if (btn) btn.disabled = true;
    const target = (360 - idx * (360 / WHEEL.length)) % 360; const from = wheelRot;
    const to = from + 360 * 6 + (((target - from) % 360) + 360) % 360; wheelRot = target;
    if (wh) { wh.style.transition = 'none'; wh.style.transform = `rotate(${from}deg)`; void wh.getBoundingClientRect(); wh.style.transition = 'transform 4.2s cubic-bezier(.15,.7,.15,1)'; wh.style.transform = `rotate(${to}deg)`; }
    let tk = 0; const tick = setInterval(() => { if (++tk > 24) clearInterval(tick); tone(900 - tk * 20, 0.03, 'triangle', 0.05); }, 150);
    setTimeout(() => {
      spinning = false; const v = WHEEL[idx][0]; addCoins(v); SND.home(); toast(`🎡 ${MR(v)} नाणी मिळाली!`);
      coinFx(root && root.querySelector('.ld-wheel')); later(refreshLobby, 900);
    }, wh ? 4300 : 50);
  };
  LD.mclaim = (k) => {
    const P = mDay(); const m = MISS.find((x) => x.k === k); if (!m || P.mc.includes(k) || (P.mp[k] || 0) < m.n) return;
    P.mc.push(k); save(); addCoins(m.r); SND.home(); toast(`✅ ${m.t} — 🪙 +${MR(m.r)}`);
    coinFx(root && root.querySelector(`.ld-mis button[onclick*="'${k}'"]`)); refreshLobby();
  };
  LD.tourNew = () => {
    const pool = TBOTS.slice().sort(() => Math.random() - 0.5).slice(0, 7);
    const w = (a, b) => (Math.random() < 0.5 ? a : b); const r1 = [0, w(2, 3), w(4, 5), w(6, 7)]; const r2 = [0, w(r1[2], r1[3])];
    ST.tour = { names: [myName(), ...pool], round: 0, out: false, won: false, r1, r2 }; ST.prof.tp++; save();
    tab = 'tour'; view = 'lobby'; render(); toast('🏆 टिटवी चषक सुरू! पहिली फेरी खेळा');
  };
  LD.tourPlay = () => {
    const T = ST.tour; if (!T || T.out || T.won || T.round > 2) { LD.toTour(); return; }
    ac(); newGame({ n: 2, h: 1, kind: 'quick', lvl: ['easy', 'mid', 'hard'][T.round], bots: [T.names[tourOpp(T)]], tour: T.round });
    view = 'game'; render(); banner(`🏆 ${TROUND[T.round]}`, '#7c3aed'); later(() => turnStart(), 900);
  };
  LD.toTour = () => { if (ST.game && ST.game.phase === 'over') ST.game = null; save(); tab = 'tour'; view = 'lobby'; render(); };

  let pendingBuy = '';
  let sheetCat = 'board';
  LD.shopSheet = (cat, keep) => {
    if (keep !== true) pendingBuy = ''; if (CATS[cat]) sheetCat = cat; const C = CATS[sheetCat];
    sheet(`<div class="ld-rh">दुकान • ${C.t}</div>${coinRow()}${catSeg(sheetCat, 'LD.shopSheet')}<div class="ld-thgrid">${Object.keys(C.L).map((k) => itemCard(sheetCat, k)).join('')}</div>${okBtn()}`);
  };
  LD.themes = (keep) => LD.shopSheet('board', keep);
  LD.item = (cat, k) => {
    const C = CATS[cat]; const it = C && C.L[k]; if (!it) return;
    const inSheet = !!document.getElementById('ldSheet');
    const again = () => { if (inSheet) LD.shopSheet(cat, true); else if (view === 'lobby') refreshLobby(); };
    if (ST.set[C.key] === k) { toast(`${it.t} आधीच वापरात आहे`); return; }
    if (!ST.set[C.own].includes(k)) {
      if (pendingBuy !== cat + ':' + k) { pendingBuy = cat + ':' + k; again(); return; }
      pendingBuy = '';
      if (coins() < it.price) { toast(`नाणी कमी आहेत — अजून 🪙 ${MR(it.price - coins())} लागतील. खेळून, चाक फिरवून किंवा रोजच्या बक्षिसातून मिळवा`); again(); return; }
      addCoins(-it.price); ST.set[C.own].push(k); toast(`🎉 ${it.t} घेतलं!`); ac(); SND.home();
    } else toast(`${it.t} वापरात`);
    pendingBuy = ''; ST.set[C.key] = k; save();
    if (view === 'game') redrawGame(); else if (view === 'setup' && inSheet) { rerenderSetup(); }
    if (inSheet) LD.shopSheet(cat, true); else again();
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
    const G = g(); const R = G.rank; const timed = kindOf(G) === 'timed';
    const coin = [100, 50, 25, 10, 5, 0]; const med = ['gold', 'silver', 'bronze', 'plain', 'plain', 'plain'];
    const winner = G.players.find((p) => p.c === R[0]);
    const iWon = winner && winner.me;
    const many = R.length > 4;
    const rows = R.map((c, i) => {
      const pl = G.players.find((p) => p.c === c); const k = med[i];
      const ck = k === 'plain' ? 'bronze' : k;
      return `<div class="ld-rk r${i} ${k}${many ? ' sm' : ''}"><span class="med ${k}">${i === 0 ? '<i class="crown">👑</i>' : ''}<em>${i + 1}</em></span><span class="pin big">${pawnSvg(c)}</span><span class="nm"><b>${esc(pl.me && solo() ? 'तुम्ही' : pl.name)}</b>${timed ? `<small class="sc">${i === 0 ? 'विजेता • ' : ''}${MR(score(G, c))} गुण</small>` : i === 0 ? '<small>विजेता</small>' : ''}</span>${coin[i] ? `<span class="rw">${cupSvg(ck)}<b>+${coin[i]}</b>${coinSvg(ck)}</span>` : ''}</div>`;
    }).join('');
    const tr = G.tour !== undefined && G.rw ? G.rw.tour : '';
    const sub = tr === 'won' ? `🏆 टिटवी चषक जिंकलात! +${MR(TPRIZE)} नाणी` : tr === 'next' ? `${TROUND[G.tour]} जिंकलात! पुढे ${TROUND[G.tour + 1]}` : tr === 'out' ? `${esc(winner ? winner.name : '')} जिंकले — स्पर्धेतून बाहेर` :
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
    if (pl.bot) { say(`${of(pl)} पाळी…`); later(() => doRoll(), 600); }
    else {
      say(solo() ? 'तुमची पाळी — फासा टॅप करा 🎲' : `<b style="color:${HEX[pl.c][0]}">${esc(pl.name)}</b> — तुमची पाळी, फासा टॅप करा 🎲`);
      if (!quiet) { banner(solo() ? 'तुमची पाळी!' : `${esc(pl.name)}ची पाळी!`, HEX[pl.c][1]); SND.turn(); }
      startTT();
    }
    save();
  }
  function doRoll() {
    const G = g(); if (!G || G.phase !== 'roll') return;
    stopTT(); G.phase = 'busy'; refreshPanels();
    const d = 1 + Math.floor(Math.random() * 6);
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
    if (pl.bot) { marks([]); later(() => doMove(botPick(G, pl.c, d, mv, G.lvl)), 440); return; }
    marks(mv);
    const same = mv.every((i) => G.pw[pl.c][i] === G.pw[pl.c][mv[0]]);
    if (ST.set.auto && (mv.length === 1 || (same && G.pw[pl.c][mv[0]] === -1))) { say(d === 6 ? 'सहा! 🎉' : `फासा: ${MR(d)}`); later(() => doMove(mv[0]), 420); }
    else { say(d === 6 ? 'सहा! 🎉 चमकणारी सोंगटी निवडा' : `फासा: ${MR(d)} — चमकणारी सोंगटी निवडा`); startTT(); }
  }
  function doMove(i) {
    const G = g(); if (!G || G.phase !== 'move') return;
    const pl = cur(), c = pl.c, d = G.dice, from = G.pw[c][i];
    if (!legal(G, c, d).includes(i)) return;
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
      const coin = [100, 50, 25, 10, 5, 0][myRank] || 0;
      if (window.GM && GM.D) {
        GM.D.coins = (GM.D.coins || 0) + coin;
        const st = (GM.D.stats.ludo = GM.D.stats.ludo || { w: 0, l: 0, d: 0 }); if (myRank === 0) st.w++; else st.l++;
        if (GM.save) GM.save();
      }
      const P = ST.prof; const lv0 = levelOf(P.xp).lv;
      const myCaps = me ? (G.caps[me.c] || 0) : 0;
      const xp = me ? ([100, 60, 40][myRank] || 20) + 5 * myCaps : 0;
      P.xp += xp; P.games++; P.caps += myCaps; P.sixes += me ? (G.sixCount[me.c] || 0) : 0;
      if (myRank === 0) { P.wins++; P.streak++; P.best = Math.max(P.best, P.streak); } else P.streak = 0;
      const lv1 = levelOf(P.xp).lv;
      G.rw = { coin, xp, up: lv1 > lv0 ? lv1 : 0, shown: false };
      if (me) { mAdd('play'); if (myRank === 0) mAdd('win'); mAdd('cap', myCaps); }
      const T = ST.tour;
      if (G.tour !== undefined && T && !T.out && !T.won && T.round === G.tour) {
        if (myRank === 0) { T.round++; if (T.round >= 3) { T.won = true; P.tw++; addCoins(TPRIZE); G.rw.tour = 'won'; } else G.rw.tour = 'next'; }
        else { T.out = true; G.rw.tour = 'out'; }
      }
    } catch (e) {}
    save(); refreshPanels();
    later(() => { SND.win(); view = 'result'; render(); }, why === 'time' ? 1100 : 1300);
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
  function onResize() { clearTimeout(rzT); rzT = setTimeout(redrawGame, 150); }
  const rerenderSetup = () => { const sc = root.querySelector('.ld-setup'); const top = sc ? sc.scrollTop : 0; render(); const n = root.querySelector('.ld-setup'); if (n) n.scrollTop = top; };
  LD.open = () => { if (!root) load(); mount(); view = 'lobby'; render(); };
  LD.close = () => { clearT(); if (!root) return false; window.removeEventListener('resize', onResize); root.remove(); root = null; document.body.classList.remove('ld-open'); save(); if (window.GM && GM.render && GM.S && GM.S.view === 'hub') GM.render(); return true; };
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
    if (m === 'online') { toast('ऑनलाइन खेळ सर्व्हर जोडल्यावर सुरू होईल — तोपर्यंत टिटवी सोबत किंवा घरच्यांसोबत खेळा'); return; }
    if (m === 'room') { toast('मित्रांची खोली लवकरच — कोड पाठवून मित्रांना बोलवता येईल'); return; }
    const s = ST.set; if (m === 'bot') s.h = 1; else { if (s.n < 2) s.n = 2; s.h = s.n; }
    save(); view = 'setup'; render(); const sc = root.querySelector('.ld-setup'); if (sc) sc.scrollTop = 0;
  };
  LD.preset = (m) => LD.mode(m);
  LD.snake = () => { LD.close(); if (window.GM && GM.open) GM.open('snake'); };
  LD.toggleSeat = (i) => { const s = ST.set; if (i === 0) { toast('पहिला खेळाडू नेहमी माणूस'); return; } s.h = i < s.h ? i : i + 1; if (s.h < 1) s.h = 1; save(); rerenderSetup(); };
  LD.name = (i, v) => { ST.set.names[i] = String(v).slice(0, 14); save(); };
  LD.start = () => { ac(); newGame(); view = 'game'; render(); later(() => turnStart(), 60); };
  LD.cont = () => { ac(); view = 'game'; render(); };
  LD.again = () => { ac(); newGame(); view = 'game'; render(); later(() => turnStart(), 60); };
  LD.home = () => { ST.game = null; save(); view = 'lobby'; tab = 'home'; render(); };
  LD.roll = (c) => { const G = g(); if (!G || view !== 'game') return; if (G.phase !== 'roll' || cur().bot || (c && c !== cur().c)) return; ac(); doRoll(); };
  LD.pick = (c, i) => { const G = g(); if (!G || G.phase !== 'move' || cur().bot || cur().c !== c) return; if (!legal(G, c, G.dice).includes(i)) return; doMove(i); };
  LD.react = (e) => { const G = g(); if (!G || view !== 'game') return; const me = solo() ? G.players.find((p) => p.me) : cur(); if (me) bubble(me.c, e); tone(880, 0.06, 'triangle', 0.06); };
  LD.sound = () => { ST.set.sound = !ST.set.sound; save(); const im = root && root.querySelector('.ld-top .bl img'); if (im) im.style.cssText += ST.set.sound ? ';opacity:1;filter:none' : ';opacity:.35;filter:grayscale(1)'; toast(ST.set.sound ? 'आवाज चालू' : 'आवाज बंद'); };
  LD.menu = (keep) => {
    if (!root) return; const old = document.getElementById('ldSheet'); if (old && !keep) { old.remove(); return; }
    sheet(`<div class="ld-rh">लुडो • सेटिंग</div>
${view === 'game' && g() && g().tour === undefined ? `<button class="ld-cb or" onclick="LD.closeSheet();LD.again()">${I('b_restart', 30)}<span>नवीन डाव</span></button>` : ''}
${tgl('tmr', 'b_clock', 'चालीसाठी वेळ', 'वेळ संपली की चाल आपोआप')}${tgl('auto', 'b_dice', 'एकच चाल असेल तर आपोआप', 'सोंगटी निवडायची गरज नाही')}${tgl('v3d', 'b_view3d', '३D तिरका बोर्ड', 'बंद केल्यास सरळ बोर्ड')}${tgl('sound', 'mu/m_speaker', 'आवाज', 'फासा, चाल, विजयाचे आवाज')}
<button class="ld-cb pu" onclick="LD.shopSheet('dice')">${I('b_shop', 30)}<span>फासे, सोंगट्या, बोर्ड<small>${esc((DICE[ST.set.dice] || DICE.classic).t)} • ${esc((PAWNS[ST.set.pawn] || PAWNS.stand).t)} • ${esc(TT().t)}</small></span></button>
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
        again = false; const d = 1 + Math.floor(Math.random() * 6); if (d === 6) six++; else six = 0;
        if (six === 3) { sixes3++; break; }
        const mv = legal(G, pl.c, d);
        if (!mv.length) { again = d === 6; continue; }
        const i = botPick(G, pl.c, d, mv, lvl); const np = target(G.pw[pl.c][i], d);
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

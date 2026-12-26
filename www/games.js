// टिटवी गेम्स — फुकट, नेटशिवाय: बुद्धिबळ (नियमांसह), सापशिडी, हँड क्रिकेट, टिक-टॅक-टो, २०४८, जोड्या लावा
(function () {
  const GM = (window.GM = window.GM || {});
  const KEY = 'titvi_games_v2';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const PH = (n) => (n.startsWith('av-') || n === 'logo' ? './img/' + n + '.png' : n.includes('/') ? './img/' + n + '.webp' : './img/gm/' + n + '.webp');
  const I = (n, s, st) => `<img class="gm-i" src="${PH(n)}" alt="" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const rnd = (n) => Math.floor(Math.random() * n);
  const DEF = { stats: {}, best2048: 0, bestMem: 0, tttLvl: 'hard', chessMode: 'ai' };
  let D; try { D = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { D = Object.assign({}, DEF); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} };
  const stat = (g) => (D.stats[g] = D.stats[g] || { w: 0, l: 0, d: 0 });
  const win = (g, r) => { stat(g)[r]++; save(); };
  GM.D = D;
  GM.save = save;
  const GAMES = [
    ['ludo', 'g_ludo', 'लुडो', 'घरच्यांसोबत किंवा टिटवी सोबत', '#fee2e2'],
    ['chess', 'g_chess', 'बुद्धिबळ', 'टिटवीसोबत किंवा दोघांत', '#ede9fe'],
    ['snake', 'g_snake', 'सापशिडी', 'फासा टाका, शिडी चढा', '#dcfce7'],
    ['cricket', 'vd/v_bat', 'हँड क्रिकेट', '१ ते ६ — बॅटिंग, बॉलिंग', '#fef3c7'],
    ['ttt', 'g_ttt', 'टिक-टॅक-टो', '❌ विरुद्ध ⭕', '#dbeafe'],
    ['g2048', 'g_2048', '२०४८', 'सरकवा, जोडा, जिंका', '#ffedd5'],
    ['memory', 'g_memory', 'जोड्या लावा', 'स्मरणशक्तीचा खेळ', '#fce7f3']
  ];

  // ---------- दृश्य ----------
  const S = (GM.S = { view: 'hub' });
  const V = {};
  let timers = [];
  const clearT = () => { timers.forEach((t) => clearTimeout(t)); timers = []; };
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  function render() {
    const v = document.getElementById('mainView'); if (!v) return;
    const full = S.view !== 'hub';
    v.innerHTML = `<div class="gm-wrap${full ? ' full' : ''}" data-view="${S.view}">${(V[S.view] || V.hub)()}</div>`;
    v.querySelectorAll('button:not([class])').forEach((x) => { x.className = 'gb'; });
    document.body.classList.toggle('gm-full', full);
    if (typeof hook === 'function') hook();
  }
  GM.render = render;
  GM.open = (g) => { if (g === 'ludo') { if (window.LD) window.LD.open(); return; } clearT(); S.view = g; if (NEW[g]) NEW[g](); render(); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; };
  GM.hub = () => { clearT(); S.view = 'hub'; render(); };
  const head = (title, right) => `<div class="gm-top"><button class="gm-rb" aria-label="मागे" onclick="GM.hub()">${I('nw/b_back', 24)}</button><b>${title}</b>${right || '<i></i>'}</div>`;
  const again = (fn, label) => `<button class="gm-btn grad" onclick="${fn}">${I('nw/b_play', 22)}${label || 'पुन्हा खेळा'}</button>`;

  V.hub = () => {
    const tot = Object.values(D.stats).reduce((a, s) => a + s.w, 0);
    const day = new Date().getDate() % GAMES.length; const f = !(D.stats.ludo && (D.stats.ludo.w || D.stats.ludo.l)) ? GAMES[0] : GAMES[day];
    const sub = (g) => {
      if (g === 'g2048') return D.best2048 ? 'सर्वोत्तम: ' + MR(D.best2048) : 'अजून खेळला नाही';
      if (g === 'memory') return D.bestMem ? 'सर्वोत्तम: ' + MR(D.bestMem) + ' चाली' : 'अजून खेळला नाही';
      const s = D.stats[g]; return s && (s.w || s.l || s.d) ? `जिंकले ${MR(s.w)} • हरले ${MR(s.l)}` : 'अजून खेळला नाही';
    };
    return `<div class="gm-hero">${I('vd/v_pad', 58)}<span><b>गेम्स</b><small>फुकट खेळा • नेट नसतानाही चालतात</small></span><em>${I('mu/m_trophy', 26)}${MR(tot)}</em></div>
<button class="gm-today" onclick="GM.open('${f[0]}')">${I(f[1], 70)}<span><small>आजचा खेळ</small><b>${f[2]}</b><i>${f[3]}</i></span>${I('nw/b_play', 40)}</button>
<div class="gm-grid">${GAMES.map(([g, ic, t, s, bg]) => `<button class="gm-card" style="--bg:${bg}" onclick="GM.open('${g}')"><span class="ic">${I(ic, 62)}</span><b>${t}</b><small>${s}</small><em>${sub(g)}</em></button>`).join('')}</div>
<p class="gm-note">${I('nw/m_shield', 20)}सगळे खेळ फोनमध्येच चालतात — जाहिराती नाहीत, पैसे नाहीत.</p>`;
  };
  const NEW = {};

  // ---------- टिक-टॅक-टो ----------
  const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  let T = null;
  const tWin = (b) => { for (const l of LINES) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return { p: b[l[0]], l }; return b.every(Boolean) ? { p: 'd' } : null; };
  NEW.ttt = () => { T = { b: Array(9).fill(''), over: null, busy: false }; };
  function mm(b, me) {
    const w = tWin(b); if (w) return { s: w.p === 'O' ? 10 : w.p === 'X' ? -10 : 0 };
    let best = { s: me === 'O' ? -99 : 99, i: -1 };
    b.forEach((v, i) => { if (v) return; b[i] = me; const r = mm(b, me === 'O' ? 'X' : 'O'); b[i] = ''; if (me === 'O' ? r.s > best.s : r.s < best.s) best = { s: r.s, i }; });
    return best;
  }
  GM.tPlay = (i) => {
    if (!T || T.over || T.busy || T.b[i]) return;
    T.b[i] = 'X'; T.over = tWin(T.b); render();
    if (T.over) return tEnd();
    T.busy = true;
    later(() => {
      const free = T.b.map((v, k) => (v ? -1 : k)).filter((k) => k >= 0);
      const k = D.tttLvl === 'easy' && Math.random() < 0.6 ? free[rnd(free.length)] : mm(T.b.slice(), 'O').i;
      T.b[k] = 'O'; T.busy = false; T.over = tWin(T.b); render(); if (T.over) tEnd();
    }, 420);
  };
  function tEnd() { win('ttt', T.over.p === 'X' ? 'w' : T.over.p === 'O' ? 'l' : 'd'); render(); }
  GM.tLvl = (l) => { D.tttLvl = l; save(); NEW.ttt(); render(); };
  V.ttt = () => {
    const s = stat('ttt'); const o = T.over; const ln = o && o.l ? o.l : [];
    const msg = o ? (o.p === 'X' ? '🎉 तुम्ही जिंकलात!' : o.p === 'O' ? 'टिटवी जिंकली — पुन्हा प्रयत्न करा' : 'बरोबरी!') : T.busy ? 'टिटवी विचार करतेय…' : 'तुमची पाळी — ❌ ठेवा';
    return head('टिक-टॅक-टो') + `<div class="gm-score"><span><small>तुम्ही ❌</small><b>${MR(s.w)}</b></span><span><small>बरोबरी</small><b>${MR(s.d)}</b></span><span><small>टिटवी ⭕</small><b>${MR(s.l)}</b></span></div>
<div class="gm-msg${o ? ' end' : ''}">${msg}</div>
<div class="gm-ttt">${T.b.map((v, i) => `<button class="${v === 'X' ? 'x' : v === 'O' ? 'o' : ''}${ln.includes(i) ? ' win' : ''}" onclick="GM.tPlay(${i})" aria-label="घर ${i + 1}">${v === 'X' ? '✕' : v === 'O' ? '◯' : ''}</button>`).join('')}</div>
<div class="gm-chips">${[['easy', 'सोपा'], ['hard', 'कठीण']].map(([l, t]) => `<button class="gm-chip${D.tttLvl === l ? ' on' : ''}" onclick="GM.tLvl('${l}')">${t}</button>`).join('')}</div>${again('GM.open(\'ttt\')', 'नवा डाव')}`;
  };

  // ---------- २०४८ ----------
  let G = null;
  function gSpawn() { const e = G.g.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0); if (!e.length) return; G.g[e[rnd(e.length)]] = Math.random() < 0.9 ? 2 : 4; }
  NEW.g2048 = () => { G = { g: Array(16).fill(0), sc: 0, won: false, over: false, keep: false }; gSpawn(); gSpawn(); };
  function gCanMove() { for (let i = 0; i < 16; i++) { if (!G.g[i]) return true; if (i % 4 < 3 && G.g[i] === G.g[i + 1]) return true; if (i < 12 && G.g[i] === G.g[i + 4]) return true; } return false; }
  GM.gMove = (dir) => {
    if (!G || G.over || (G.won && !G.keep)) return;
    let moved = false;
    for (let a = 0; a < 4; a++) {
      const idx = [0, 1, 2, 3].map((b) => (dir === 'l' ? a * 4 + b : dir === 'r' ? a * 4 + 3 - b : dir === 'u' ? b * 4 + a : (3 - b) * 4 + a));
      const vals = idx.map((i) => G.g[i]).filter(Boolean); const out = [];
      for (let k = 0; k < vals.length; k++) { if (vals[k] === vals[k + 1]) { out.push(vals[k] * 2); G.sc += vals[k] * 2; if (vals[k] * 2 === 2048 && !G.won) G.won = true; k++; } else out.push(vals[k]); }
      while (out.length < 4) out.push(0);
      idx.forEach((i, k) => { if (G.g[i] !== out[k]) moved = true; G.g[i] = out[k]; });
    }
    if (!moved) return;
    gSpawn(); if (G.sc > D.best2048) { D.best2048 = G.sc; save(); }
    if (!gCanMove()) G.over = true;
    render();
  };
  GM.gKeep = () => { G.keep = true; render(); };
  V.g2048 = () => {
    const col = (v) => ({ 2: '#fef3c7', 4: '#fde68a', 8: '#fdba74', 16: '#fb923c', 32: '#f87171', 64: '#ef4444', 128: '#f472b6', 256: '#e879f9', 512: '#c084fc', 1024: '#a78bfa', 2048: '#7c3aed' }[v] || '#4c1d95');
    const msg = G.won && !G.keep ? `<div class="gm-over">🏆<b>२०४८ झाले! तुम्ही जिंकलात</b><div class="gm-row2"><button class="gm-btn ghost" onclick="GM.gKeep()">पुढे खेळा</button>${again("GM.open('g2048')", 'नवा डाव')}</div></div>` : G.over ? `<div class="gm-over">😮<b>आता चाल नाही — डाव संपला</b>${again("GM.open('g2048')", 'नवा डाव')}</div>` : '';
    return head('२०४८', `<button class="gm-rb" aria-label="नवा डाव" onclick="GM.open('g2048')">${I('nw/b_edit', 22)}</button>`) +
      `<div class="gm-score two"><span><small>गुण</small><b>${MR(G.sc)}</b></span><span><small>सर्वोत्तम</small><b>${MR(D.best2048)}</b></span></div>
<div class="gm-2048" id="gmB">${G.g.map((v) => `<i style="${v ? `background:${col(v)};color:${v <= 4 ? '#7c2d12' : '#fff'}` : ''}" class="${v >= 1024 ? 's' : v >= 128 ? 'm' : ''}">${v ? MR(v) : ''}</i>`).join('')}${msg}</div>
<p class="gm-hint">बोटाने वर-खाली-डावीकडे-उजवीकडे सरकवा. सारखे आकडे एकत्र होतात.</p>
<div class="gm-pad"><button onclick="GM.gMove('u')" aria-label="वर">▲</button><div><button onclick="GM.gMove('l')" aria-label="डावीकडे">◀</button><button onclick="GM.gMove('d')" aria-label="खाली">▼</button><button onclick="GM.gMove('r')" aria-label="उजवीकडे">▶</button></div></div>`;
  };
  GM.swipe = (el) => {
    let sx = 0, sy = 0;
    el.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchmove', (e) => { e.preventDefault(); }, { passive: false });
    el.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; GM.gMove(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u')); });
  };
  document.addEventListener('keydown', (e) => { if (S.view !== 'g2048' || !document.body.classList.contains('gm-full')) return; const m = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[e.key]; if (m) { e.preventDefault(); GM.gMove(m); } });

  // ---------- सापशिडी ----------
  const SNAKES = { 17: 7, 54: 34, 62: 19, 64: 60, 87: 36, 93: 73, 95: 75, 98: 79 };
  const LADDERS = { 4: 14, 9: 31, 20: 38, 28: 84, 40: 59, 51: 67, 63: 81, 71: 91 };
  let N = null;
  NEW.snake = () => { N = { p: [0, 0], turn: 0, dice: 0, rolling: false, msg: 'तुमची पाळी — फासा टाका', over: -1 }; };
  const cellXY = (n) => { const r = Math.floor((n - 1) / 10); const c = r % 2 === 0 ? (n - 1) % 10 : 9 - ((n - 1) % 10); return [c * 10 + 5, (9 - r) * 10 + 5]; };
  GM.sRoll = () => {
    if (!N || N.rolling || N.over >= 0) return;
    N.rolling = true; let k = 0;
    const spin = () => {
      N.dice = 1 + rnd(6); k++; const d = document.getElementById('gmDice'); if (d) d.textContent = MR(N.dice);
      if (k < 8) { later(spin, 70); return; }
      const who = N.turn; const name = who ? 'टिटवी' : 'तुम्ही'; let pos = N.p[who] + N.dice;
      if (pos > 100) { N.msg = `${name}: ${MR(N.dice)} पडले — १०० च्या पुढे जाता येत नाही`; return next(false); }
      N.p[who] = pos; render();
      later(() => {
        if (LADDERS[pos]) { N.p[who] = LADDERS[pos]; N.msg = `🪜 ${name} शिडीवर चढलात! ${MR(pos)} → ${MR(LADDERS[pos])}`; }
        else if (SNAKES[pos]) { N.p[who] = SNAKES[pos]; N.msg = `🐍 सापाने गिळलं! ${MR(pos)} → ${MR(SNAKES[pos])}`; }
        else N.msg = `${name}: ${MR(N.dice)} पडले`;
        if (N.p[who] === 100) { N.over = who; N.rolling = false; win('snake', who ? 'l' : 'w'); N.msg = who ? 'टिटवी आधी पोहोचली — पुन्हा खेळा!' : '🎉 तुम्ही जिंकलात!'; render(); return; }
        next(N.dice === 6);
      }, 380);
    };
    function next(extra) {
      N.rolling = false; if (extra) N.msg += ' • ६ पडले, पुन्हा फासा!'; else N.turn = 1 - N.turn;
      render();
      if (N.turn === 1 && N.over < 0) later(GM.sRoll, 1000);
    }
    spin();
  };
  V.snake = () => {
    const cells = []; for (let r = 9; r >= 0; r--) for (let c = 0; c < 10; c++) { const n = r % 2 === 0 ? r * 10 + c + 1 : r * 10 + 10 - c; cells.push(n); }
    const line = (a, b, cls) => { const [x1, y1] = cellXY(+a), [x2, y2] = cellXY(b); return cls === 'l' ? `<g class="lad"><line x1="${x1 - 1.4}" y1="${y1}" x2="${x2 - 1.4}" y2="${y2}"/><line x1="${x1 + 1.4}" y1="${y1}" x2="${x2 + 1.4}" y2="${y2}"/></g>` : `<path class="snk" d="M${x1} ${y1} C ${x1 + 8} ${(y1 + y2) / 2 - 6}, ${x2 - 8} ${(y1 + y2) / 2 + 6}, ${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="1.9" class="snh"/>`; };
    const tok = (who) => { const n = N.p[who]; if (!n) return ''; const [x, y] = cellXY(n); return `<img class="gm-tok ${who ? 't' : 'm'}" src="${who ? './img/logo.png' : './img/av-me.png'}" data-me="${who ? '' : '1'}" alt="" style="left:${x + (who ? 1.8 : -1.8)}%;top:${y}%">`; };
    return head('सापशिडी', `<button class="gm-rb" aria-label="नवा डाव" onclick="GM.open('snake')">${I('nw/b_edit', 22)}</button>`) +
      `<div class="gm-players"><span class="${N.turn === 0 && N.over < 0 ? 'on' : ''}"><img src="./img/av-me.png" data-me="1" alt="">तुम्ही <b>${MR(N.p[0])}</b></span><span class="${N.turn === 1 && N.over < 0 ? 'on' : ''}"><img src="./img/logo.png" alt="">टिटवी <b>${MR(N.p[1])}</b></span></div>
<div class="gm-board">${cells.map((n) => `<i class="${(n + Math.floor((n - 1) / 10)) % 2 ? 'a' : 'b'}${n === 100 ? ' end' : ''}">${MR(n)}</i>`).join('')}
<svg viewBox="0 0 100 100" preserveAspectRatio="none">${Object.entries(LADDERS).map(([a, b]) => line(a, b, 'l')).join('')}${Object.entries(SNAKES).map(([a, b]) => line(a, b, 's')).join('')}</svg>${tok(0)}${tok(1)}</div>
<div class="gm-msg${N.over >= 0 ? ' end' : ''}">${esc(N.msg)}</div>
${N.over >= 0 ? again("GM.open('snake')") : `<button class="gm-dice${N.turn === 1 ? ' wait' : ''}" onclick="GM.sRoll()" ${N.turn === 1 ? 'disabled' : ''}>${I('g_dice', 46)}<b id="gmDice">${N.dice ? MR(N.dice) : ''}</b><span>${N.turn === 1 ? 'टिटवीची पाळी…' : 'फासा टाका'}</span></button>`}`;
  };

  // ---------- हँड क्रिकेट ----------
  let C = null;
  NEW.cricket = () => { C = { ph: 'toss', inn: 0, bat: null, sc: [0, 0], wk: [0, 0], balls: [0, 0], log: [], last: null }; };
  const BALLS = 12, WKTS = 2;
  GM.cToss = (batFirst) => { C.bat = batFirst ? 0 : 1; C.ph = 'play'; C.inn = 0; render(); };
  GM.cPlay = (n) => {
    if (C.ph !== 'play') return;
    const side = C.inn === 0 ? C.bat : 1 - C.bat; // या डावात बॅटिंग कोण (0 = तुम्ही)
    const ai = 1 + rnd(6); const i = C.inn;
    C.balls[i]++;
    if (ai === n) { C.wk[i]++; C.log.unshift('W'); C.last = `आऊट! तुम्ही ${MR(n)}, टिटवी ${MR(ai)}`; }
    else { const runs = side === 0 ? n : ai; C.sc[i] += runs; C.log.unshift(String(runs)); C.last = side === 0 ? `${MR(runs)} धावा! (टिटवी ${MR(ai)})` : `टिटवीच्या ${MR(runs)} धावा (तुम्ही ${MR(n)})`; }
    C.log = C.log.slice(0, 8);
    const target = i === 1 ? C.sc[0] + 1 : Infinity;
    const done = C.wk[i] >= WKTS || C.balls[i] >= BALLS || C.sc[i] >= target;
    if (done) {
      if (i === 0) { C.inn = 1; C.log = []; C.last = `डाव बदलला — लक्ष्य ${MR(C.sc[0] + 1)} धावा`; }
      else {
        C.ph = 'end';
        const myS = C.bat === 0 ? C.sc[0] : C.sc[1], aiS = C.bat === 0 ? C.sc[1] : C.sc[0];
        C.res = myS > aiS ? 'w' : myS < aiS ? 'l' : 'd'; win('cricket', C.res);
      }
    }
    render();
  };
  V.cricket = () => {
    if (C.ph === 'toss') return head('हँड क्रिकेट') + `<div class="gm-panel center">${I('vd/v_bat', 96)}<h3>नाणेफेक तुम्ही जिंकलात!</h3><p>दोघांनी १ ते ६ मधला आकडा निवडायचा. आकडे सारखे आले तर आऊट. नाहीतर बॅटिंग करणाऱ्याच्या धावा. प्रत्येक डाव २ षटकं (१२ चेंडू), २ विकेट.</p>
<div class="gm-row2"><button class="gm-btn grad" onclick="GM.cToss(true)">${I('vd/v_bat', 26)}आधी बॅटिंग</button><button class="gm-btn ghost" onclick="GM.cToss(false)">🥎 आधी बॉलिंग</button></div></div>`;
    const i = C.inn; const youBat = (i === 0 ? C.bat : 1 - C.bat) === 0;
    const sb = (k, who) => `<span class="${k === i && C.ph === 'play' ? 'on' : ''}"><small>${who}</small><b>${MR(C.sc[k])}/${MR(C.wk[k])}</b><em>${MR(Math.floor(C.balls[k] / 6))}.${MR(C.balls[k] % 6)} षटकं</em></span>`;
    const names = C.bat === 0 ? ['तुम्ही', 'टिटवी'] : ['टिटवी', 'तुम्ही'];
    if (C.ph === 'end') return head('हँड क्रिकेट') + `<div class="gm-score cric">${sb(0, names[0])}${sb(1, names[1])}</div><div class="gm-panel center">${C.res === 'w' ? '🏆' : C.res === 'l' ? '🏏' : '🤝'}<h3>${C.res === 'w' ? 'तुम्ही सामना जिंकलात!' : C.res === 'l' ? 'टिटवीने सामना जिंकला' : 'सामना बरोबरीत!'}</h3>${again("GM.open('cricket')", 'नवा सामना')}</div>`;
    const need = i === 1 ? C.sc[0] + 1 - C.sc[1] : 0;
    return head('हँड क्रिकेट') + `<div class="gm-score cric">${sb(0, names[0])}${sb(1, names[1])}</div>
<div class="gm-msg">${youBat ? '🏏 तुम्ही बॅटिंग करताय' : '🥎 तुम्ही बॉलिंग करताय'}${i === 1 ? ` • हवेत ${MR(need)} धावा, ${MR(BALLS - C.balls[1])} चेंडू` : ''}</div>
${C.last ? `<div class="gm-last">${esc(C.last)}</div>` : ''}<div class="gm-log">${C.log.map((x) => `<i class="${x === 'W' ? 'w' : x === '6' ? 's' : x === '4' ? 'f' : ''}">${x === 'W' ? 'W' : MR(x)}</i>`).join('')}</div>
<div class="gm-nums">${[1, 2, 3, 4, 5, 6].map((n) => `<button onclick="GM.cPlay(${n})">${MR(n)}</button>`).join('')}</div><p class="gm-hint">आकडा निवडा — टिटवीही गुपचूप एक आकडा निवडते.</p>`;
  };

  // ---------- जोड्या लावा ----------
  let M = null;
  const EMO = ['🐄', '🌾', '🪔', '🥭', '🦚', '🏏', '🪁', '🌼'];
  NEW.memory = () => { const a = EMO.concat(EMO).map((e) => ({ e, open: false, done: false })); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } M = { a, pick: [], moves: 0, lock: false, done: false }; };
  GM.mFlip = (i) => {
    const c = M.a[i]; if (M.lock || c.open || c.done) return;
    c.open = true; M.pick.push(i); render();
    if (M.pick.length < 2) return;
    M.moves++; const [x, y] = M.pick;
    if (M.a[x].e === M.a[y].e) { M.a[x].done = M.a[y].done = true; M.pick = []; if (M.a.every((k) => k.done)) { M.done = true; if (!D.bestMem || M.moves < D.bestMem) D.bestMem = M.moves; win('memory', 'w'); } render(); }
    else { M.lock = true; later(() => { M.a[x].open = M.a[y].open = false; M.pick = []; M.lock = false; render(); }, 750); }
  };
  V.memory = () => head('जोड्या लावा', `<button class="gm-rb" aria-label="नवा डाव" onclick="GM.open('memory')">${I('nw/b_edit', 22)}</button>`) +
    `<div class="gm-score two"><span><small>चाली</small><b>${MR(M.moves)}</b></span><span><small>सर्वोत्तम</small><b>${D.bestMem ? MR(D.bestMem) : '—'}</b></span></div>
<div class="gm-mem">${M.a.map((c, i) => `<button class="${c.open || c.done ? 'open' : ''}${c.done ? ' done' : ''}" onclick="GM.mFlip(${i})" aria-label="कार्ड"><span>${c.open || c.done ? c.e : '?'}</span></button>`).join('')}</div>
${M.done ? `<div class="gm-msg end">🎉 सगळ्या जोड्या लागल्या — ${MR(M.moves)} चालींमध्ये!</div>${again("GM.open('memory')")}` : '<p class="gm-hint">दोन कार्डं उघडा — सारखी चित्रं असली की जोडी लागते.</p>'}`;

  // ---------- बुद्धिबळ (नियमांसह) ----------
  // तुकडे: 'wP','bK' इ. पट: 64 घरं, ० = a8
  let B = null;
  const VAL = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 100 };
  const GLY = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟\uFE0E' };
  NEW.chess = () => {
    const back = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
    const b = Array(64).fill(null);
    for (let c = 0; c < 8; c++) { b[c] = 'b' + back[c]; b[8 + c] = 'bP'; b[48 + c] = 'wP'; b[56 + c] = 'w' + back[c]; }
    B = { b, turn: 'w', sel: -1, moves: [], last: null, over: '', cap: { w: [], b: [] }, mode: D.chessMode, think: false };
  };
  const rc = (i) => [i >> 3, i & 7];
  function pseudo(b, i) {
    const p = b[i]; if (!p) return []; const col = p[0], t = p[1]; const [r, c] = rc(i); const out = [];
    const add = (rr, cc) => { if (rr < 0 || rr > 7 || cc < 0 || cc > 7) return false; const j = rr * 8 + cc; if (!b[j]) { out.push(j); return true; } if (b[j][0] !== col) out.push(j); return false; };
    const ray = (dr, dc) => { let rr = r + dr, cc = c + dc; while (add(rr, cc)) { rr += dr; cc += dc; } };
    if (t === 'P') {
      const d = col === 'w' ? -1 : 1; const f = r + d;
      if (f >= 0 && f <= 7 && !b[f * 8 + c]) { out.push(f * 8 + c); const start = col === 'w' ? 6 : 1; if (r === start && !b[(r + 2 * d) * 8 + c]) out.push((r + 2 * d) * 8 + c); }
      [c - 1, c + 1].forEach((cc) => { if (cc >= 0 && cc <= 7 && f >= 0 && f <= 7) { const j = f * 8 + cc; if (b[j] && b[j][0] !== col) out.push(j); } });
    }
    if (t === 'N') [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]].forEach(([a, z]) => add(r + a, c + z));
    if (t === 'B' || t === 'Q') [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, z]) => ray(a, z));
    if (t === 'R' || t === 'Q') [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([a, z]) => ray(a, z));
    if (t === 'K') [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]].forEach(([a, z]) => add(r + a, c + z));
    return out;
  }
  const attacked = (b, sq, by) => { for (let i = 0; i < 64; i++) if (b[i] && b[i][0] === by && pseudo(b, i).includes(sq)) return true; return false; };
  const inCheck = (b, col) => { const k = b.indexOf(col + 'K'); return k < 0 || attacked(b, k, col === 'w' ? 'b' : 'w'); };
  const doMove = (b, f, t) => { const n = b.slice(); n[t] = n[f]; n[f] = null; if (n[t] && n[t][1] === 'P' && (t < 8 || t > 55)) n[t] = n[t][0] + 'Q'; return n; };
  const legal = (b, i) => pseudo(b, i).filter((t) => !inCheck(doMove(b, i, t), b[i][0]));
  const allLegal = (b, col) => { const m = []; for (let i = 0; i < 64; i++) if (b[i] && b[i][0] === col) legal(b, i).forEach((t) => m.push([i, t])); return m; };
  const evalB = (b) => b.reduce((s, p, i) => (p ? s + (p[0] === 'b' ? 1 : -1) * (VAL[p[1]] + (p[1] === 'P' ? (p[0] === 'b' ? (i >> 3) : 7 - (i >> 3)) * 0.05 : 0) + ((i & 7) > 1 && (i & 7) < 6 && (i >> 3) > 1 && (i >> 3) < 6 ? 0.08 : 0)) : s), 0);
  function aiMove(b) {
    const ms = allLegal(b, 'b'); if (!ms.length) return null;
    let best = null, bs = -1e9;
    ms.forEach(([f, t]) => {
      const n = doMove(b, f, t); const rep = allLegal(n, 'w');
      let worst = 1e9;
      if (!rep.length) worst = inCheck(n, 'w') ? 1e6 : 0;
      rep.forEach(([f2, t2]) => { const v = evalB(doMove(n, f2, t2)); if (v < worst) worst = v; });
      const sc = worst + Math.random() * 0.3;
      if (sc > bs) { bs = sc; best = [f, t]; }
    });
    return best;
  }
  function after(f, t) {
    const cap = B.b[t]; if (cap) B.cap[B.turn].push(cap);
    B.b = doMove(B.b, f, t); B.last = [f, t]; B.sel = -1; B.moves = [];
    B.turn = B.turn === 'w' ? 'b' : 'w';
    const ms = allLegal(B.b, B.turn);
    if (!ms.length) { const chk = inCheck(B.b, B.turn); B.over = chk ? (B.turn === 'w' ? 'b' : 'w') : 'd'; if (B.mode === 'ai') win('chess', B.over === 'w' ? 'w' : B.over === 'b' ? 'l' : 'd'); }
  }
  GM.cTap = (i) => {
    if (!B || B.over || B.think) return;
    if (B.mode === 'ai' && B.turn === 'b') return;
    const p = B.b[i];
    if (B.sel >= 0 && B.moves.includes(i)) {
      after(B.sel, i); render();
      if (B.mode === 'ai' && !B.over && B.turn === 'b') { B.think = true; render(); later(() => { const m = aiMove(B.b); B.think = false; if (m) after(m[0], m[1]); render(); }, 350); }
      return;
    }
    if (p && p[0] === B.turn) { B.sel = i; B.moves = legal(B.b, i); } else { B.sel = -1; B.moves = []; }
    render();
  };
  GM.cMode = (m) => { D.chessMode = m; save(); NEW.chess(); render(); };
  V.chess = () => {
    const chk = !B.over && inCheck(B.b, B.turn); const kSq = chk ? B.b.indexOf(B.turn + 'K') : -1;
    const who = (c) => (B.mode === 'ai' ? (c === 'w' ? 'तुम्ही (पांढरे)' : 'टिटवी (काळे)') : c === 'w' ? 'पांढरे' : 'काळे');
    const msg = B.over ? (B.over === 'd' ? 'बरोबरी — चाल उरली नाही' : `🏆 शह-मात! ${who(B.over)} जिंकले`) : B.think ? 'टिटवी विचार करतेय…' : `${who(B.turn)} यांची चाल${chk ? ' — शह! ♚' : ''}`;
    const capS = (c) => B.cap[c].map((p) => `<span class="${p[0]}">${GLY[p[1]]}</span>`).join('');
    return head('बुद्धिबळ', `<button class="gm-rb" aria-label="नवा डाव" onclick="GM.open('chess')">${I('nw/b_edit', 22)}</button>`) +
      `<div class="gm-chips">${[['ai', 'टिटवीसोबत'], ['2p', 'दोघांत (एकाच फोनवर)']].map(([m, t]) => `<button class="gm-chip${B.mode === m ? ' on' : ''}" onclick="GM.cMode('${m}')">${t}</button>`).join('')}</div>
<div class="gm-caps top">${capS('b')}</div>
<div class="gm-chess">${B.b.map((p, i) => { const [r, c] = rc(i); const dark = (r + c) % 2 === 1; const cls = [dark ? 'd' : 'l', B.sel === i ? 'sel' : '', B.moves.includes(i) ? (p ? 'cap' : 'mv') : '', B.last && B.last.includes(i) ? 'last' : '', kSq === i ? 'chk' : ''].join(' '); return `<button class="${cls}" onclick="GM.cTap(${i})" aria-label="घर">${p ? `<span class="${p[0]}">${GLY[p[1]]}</span>` : ''}</button>`; }).join('')}</div>
<div class="gm-caps">${capS('w')}</div><div class="gm-msg${B.over ? ' end' : ''}">${msg}</div>${B.over ? again("GM.open('chess')", 'नवा डाव') : '<p class="gm-hint">तुकडा दाबा — कुठे जाता येतं ते ठिपक्यांनी दिसेल. प्यादं शेवटपर्यंत गेलं की वजीर होतं.</p>'}`;
  };

  // ---------- जोडणी ----------
  function hook() {
    if (S.view === 'g2048') { const b = document.getElementById('gmB'); if (b) GM.swipe(b); }
    const av = localStorage.getItem('titvi_avatar_media_v1');
    if (av && window.TitviMedia) window.TitviMedia.url(av).then((u) => { if (u) document.querySelectorAll('.gm-wrap img[data-me="1"]').forEach((i) => { i.src = u; }); });
  }
  GM.hook = hook;
  window.renderGamesModule = function () { clearT(); S.view = 'hub'; render(); return true; };
  window.gmHandleBack = () => { if (!document.querySelector('#mainView .gm-wrap')) return false; if (S.view !== 'hub') { GM.hub(); return true; } return false; };
  window.gmOnTab = (t) => { if (t !== 'gems' && t !== 'games') { clearT(); document.body.classList.remove('gm-full'); if (window.LD) window.LD.close(); } };
  // जुन्या बटणांसाठी (Gems पान)
  window.openMiniGame = (id) => { GM.open(id === 'ludo' ? 'ludo' : 'chess'); };
  window.closeMiniGame = () => GM.hub();
})();

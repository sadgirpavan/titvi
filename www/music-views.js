// टिटवी म्युझिक — प्लेअर व साधनं: प्लेअर, लिरिक्स, रांग, EQ, स्लीप टायमर, क्लिप, आवाज जोडा, एकत्र ऐका
(function () {
  const M = window.MU; if (!M) return;
  const { esc, MR, I, IMG, toast, fmt, cover, jsq, hash, D, S, V } = M;
  M.after = M.after || {};
  const cur = () => M.cur();
  const noSong = () => `<div class="mu-pg">${M.head('आता वाजत आहे', '', 'b_note')}${M.empty('b_note', 'आत्ता काहीही वाजत नाही', 'होममधून एखादं गाणं निवडा', `<button class="mu-btn" onclick="MU.home()">${I('b_note', 22)}गाणी पाहा</button>`)}</div>`;

  // ---------- लिरिक्स ----------
  const LKEY = 'titvi_mu_lyr';
  const lcache = () => { try { return JSON.parse(localStorage.getItem(LKEY) || '{}') || {}; } catch (e) { return {}; } };
  const lsave = (c) => { const k = Object.keys(c); if (k.length > 30) k.sort((a, b) => (c[a].at || 0) - (c[b].at || 0)).slice(0, k.length - 30).forEach((x) => delete c[x]); try { localStorage.setItem(LKEY, JSON.stringify(c)); } catch (e) {} };
  const parseLrc = (s) => (s || '').split('\n').map((l) => { const m = l.match(/^\[(\d+):(\d+(?:\.\d+)?)\](.*)$/); return m ? { t: +m[1] * 60 + +m[2], x: m[3].trim() } : null; }).filter((x) => x && x.x);
  M.getLyr = async (t) => {
    if (!t) return null;
    if (M.lyr && M.lyr.id === t.id && M.lyr.state !== 'loading') return M.lyr;
    const ed = D.lyrEdit[t.id];
    if (ed) { M.lyr = { id: t.id, lines: ed.split('\n').filter((x) => x.trim()).map((x) => ({ t: -1, x: x.trim() })), synced: false, state: 'ok', mine: 1 }; return M.lyr; }
    const c = lcache();
    if (c[t.id]) { const o = c[t.id]; M.lyr = { id: t.id, lines: o.s ? parseLrc(o.s) : (o.p || '').split('\n').filter((x) => x.trim()).map((x) => ({ t: -1, x: x.trim() })), synced: !!o.s, state: o.s || o.p ? 'ok' : 'none' }; return M.lyr; }
    M.lyr = { id: t.id, lines: [], state: 'loading' };
    try {
      const clean = (t.title || '').replace(/\(.*?\)|\[.*?\]|official|video|lyrics?/gi, '').trim();
      const q = new URLSearchParams({ track_name: clean }); if (t.artist) q.set('artist_name', t.artist);
      let hit = null;
      try { const r = await fetch('https://lrclib.net/api/get?' + q + (t.dur ? '&duration=' + Math.round(t.dur) : '')); if (r.ok) hit = await r.json(); } catch (e) {}
      if (!hit || (!hit.syncedLyrics && !hit.plainLyrics)) { const r = await fetch('https://lrclib.net/api/search?' + new URLSearchParams({ q: clean + ' ' + (t.artist || '') })); const j = await r.json(); hit = (j || []).find((x) => x.syncedLyrics) || (j || []).find((x) => x.plainLyrics) || null; }
      const o = { s: (hit && hit.syncedLyrics) || '', p: (hit && hit.plainLyrics) || '', at: Date.now() };
      c[t.id] = o; lsave(c);
      M.lyr = { id: t.id, lines: o.s ? parseLrc(o.s) : o.p.split('\n').filter((x) => x.trim()).map((x) => ({ t: -1, x: x.trim() })), synced: !!o.s, state: o.s || o.p ? 'ok' : 'none' };
    } catch (e) { M.lyr = { id: t.id, lines: [], state: 'err' }; }
    return M.lyr;
  };
  const lyrIdx = (sec) => { const L = M.lyr; if (!L || !L.synced) return -1; let i = -1; for (let k = 0; k < L.lines.length; k++) { if (L.lines[k].t <= sec + 0.3) i = k; else break; } return i; };
  let lastLy = -2;
  M.onTick = (sec) => {
    const L = M.lyr; if (!L || L.state !== 'ok' || !cur() || L.id !== cur().id) return;
    const i = lyrIdx(sec); if (i === lastLy) return; lastLy = i;
    const c = document.getElementById('muLyCard');
    if (c) { const ln = (k) => (L.lines[k] ? esc(L.lines[k].x) : ''); c.querySelector('.p').innerHTML = ln(i - 1) || '&nbsp;'; c.querySelector('.c').innerHTML = ln(Math.max(0, i)) || '&nbsp;'; c.querySelector('.n').innerHTML = ln(Math.max(0, i) + 1) || '&nbsp;'; }
    document.querySelectorAll('[data-ly]').forEach((n) => { const on = +n.dataset.ly === i; n.classList.toggle('on', on); if (on && S.view === 'lyrics' && !M.lyScrollHold) n.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
  };
  M.onTrack = () => { lastLy = -2; M.lyr = null; };
  const lyrThen = () => { const t = cur(); if (!t) return; M.getLyr(t).then(() => { lastLy = -2; if (S.view === 'player' || S.view === 'lyrics') M.render(); }); };

  // ---------- प्लेअर ----------
  const waveBars = (t, n) => { let h = hash(t.id || 'x'); const out = []; for (let i = 0; i < n; i++) { h = (h * 1103515245 + 12345) & 0x7fffffff; const v = 0.25 + ((h % 1000) / 1000) * 0.75; const env = Math.sin((i / n) * Math.PI) * 0.5 + 0.5; out.push(Math.round(10 + v * env * 34)); } return out; };
  const spd = (v) => MR(String(+(+v || 1).toFixed(2)));
  M.spd = spd;
  const repLabel = { off: 'एकदाच', all: 'सगळी पुन्हा', one: 'हेच पुन्हा' };
  M.cycleRepeat = () => { D.set.repeat = { off: 'all', all: 'one', one: 'off' }[D.set.repeat]; M.save(); toast(repLabel[D.set.repeat]); M.render(); };
  M.toggleShuffle = () => { D.set.shuffle = !D.set.shuffle; M.save(); toast(D.set.shuffle ? 'मिसळून वाजवा — चालू' : 'मिसळून वाजवा — बंद'); M.render(); };
  V.player = () => {
    const t = cur(); if (!t) return noSong();
    const el = M.el(); const d = el.duration || t.dur || 0; const k = d ? el.currentTime / d : 0;
    const L = M.lyr && M.lyr.id === t.id ? M.lyr : null;
    const li = L ? Math.max(0, lyrIdx(el.currentTime)) : 0;
    const ln = (i) => (L && L.lines[i] ? esc(L.lines[i].x) : '');
    const lyCard = !L || L.state === 'loading' ? '<span class="n">लिरिक्स शोधत आहे…</span>' : L.state !== 'ok' ? '<span class="n">या गाण्याचे लिरिक्स सापडले नाहीत — जोडा</span>' : `<span class="p">${ln(li - 1) || '&nbsp;'}</span><span class="c">${ln(li) || '&nbsp;'}</span><span class="n">${ln(li + 1) || '&nbsp;'}</span>`;
    const sl = M.sleep ? Math.max(0, Math.round((M.sleep.endAt - Date.now()) / 60000)) : 0;
    const from = M.Q.list.length > 1 ? `रांगेत ${MR(M.Q.idx + 1)} / ${MR(M.Q.list.length)}` : 'टिटवी म्युझिक';
    return `<div class="mu-pg sunset mu-player">
      <div class="mu-top"><button class="mu-back" onclick="MU.back()||MU.home()" aria-label="मागे">${I('b_back', 22)}</button><div class="mu-ptitle"><small>${from}</small><b>आता वाजत आहे</b></div><span class="mu-pillbtns"><button class="mu-ib" onclick="MU.like(MU.cur())" aria-label="आवडलं">${I(M.isLiked(t) ? 'b_heart' : 'b_heartoff', 26)}</button><button class="mu-ib" onclick="MU.menu('${jsq(t.id)}')" aria-label="पर्याय">${I('b_more', 26)}</button></span></div>
      <div class="mu-art"><span class="mu-artglow"></span><img src="${esc(cover(t))}" alt="">${M.isOff(t) || t.kind === 'loc' ? `<span class="mu-artbadge">${I('b_check', 18)}${t.kind === 'loc' ? 'फोनमधील' : 'ऑफलाइन'}</span>` : ''}</div>
      <div class="mu-ptrow"><div><h1>${esc(t.title)}</h1><small>${esc(t.artist || 'टिटवी म्युझिक')}</small></div><button class="mu-round" onclick="MU.plPick('${jsq(t.id)}')" aria-label="प्लेलिस्टमध्ये जोडा">${I('bmk', 32)}</button></div>
      <div class="mu-prog" onclick="MU.seekPct(event,this)"><i class="fill" data-mu-prog style="width:${(k * 100).toFixed(1)}%"></i><i class="knob" data-mu-knob style="left:${(k * 100).toFixed(1)}%"></i></div>
      <div class="mu-times2"><span data-mu-t>${fmt(el.currentTime)}</span><span data-mu-rem>-${fmt(Math.max(0, d - el.currentTime))}</span></div>
      <div class="mu-wave" data-mu-wave onclick="MU.seekPct(event,this)" aria-hidden="true">${waveBars(t, 44).map((h, i) => `<i class="${i / 44 <= k ? 'on' : ''}" style="height:${h}px"></i>`).join('')}</div>
      <div class="mu-ctl"><button class="mu-ib ${D.set.shuffle ? 'act' : ''}" onclick="MU.toggleShuffle()" aria-label="मिसळून वाजवा">${I('b_shuffle', 34)}</button><button class="mu-ib" onclick="MU.next(-1)" aria-label="मागचं गाणं">${I('b_prev', 32)}</button><button class="mu-ib big" data-mu-pp="c" data-s="88" onclick="MU.toggle()" aria-label="${el.paused ? 'वाजवा' : 'थांबवा'}">${I(el.paused ? 'b_play' : 'b_pause', 88)}</button><button class="mu-ib" onclick="MU.next(1)" aria-label="पुढचं गाणं">${I('b_next', 32)}</button><button class="mu-ib ${D.set.repeat !== 'off' ? 'act' : ''}" onclick="MU.cycleRepeat()" aria-label="पुन्हा वाजवा: ${repLabel[D.set.repeat]}">${I('b_repeat', 34)}${D.set.repeat === 'one' ? '<em>१</em>' : ''}</button></div>
      <div class="mu-pills"><button onclick="MU.go('lyrics')">${I('m_lyrics', 28)}लिरिक्स</button><button onclick="MU.go('eq')">${I('m_eq', 28)}EQ</button><button onclick="MU.go('eq')">${I('b_clock', 28)}वेग ${spd(D.set.speed)}x</button><button class="${M.sleep ? 'act' : ''}" onclick="MU.go('sleep')">${I('m_sleep', 28)}${M.sleep ? MR(sl) + ' मि.' : 'टायमर'}</button></div>
      <button class="mu-lycard" id="muLyCard" onclick="MU.go('lyrics')"><span class="h"><em>${I('b_wave', 16)}लिरिक्स</em>${L && L.synced ? '<em class="live"><i></i>लाईव्ह</em>' : ''}</span>${lyCard}</button>
      <div class="mu-pbar"><button onclick="MU.go('queue')">${I('m_queue', 30)}रांग</button><button onclick="MU.openTrim()">${I('m_trim', 30)}क्लिप</button><button onclick="MU.go('together')">${I('m_groupl', 30)}एकत्र</button><button onclick="MU.shareTo(MU.cur().id, Math.floor(MU.el().currentTime))">${I('b_share', 30)}शेअर</button><button onclick="MU.go('quality')">${I('m_gauge', 30)}गुणवत्ता</button></div>
    </div>`;
  };
  M.after.player = () => { const t = cur(); if (t && (!M.lyr || M.lyr.id !== t.id)) lyrThen(); };

  // ---------- लिरिक्स व अर्थ ----------
  S.lytab = 'lyr';
  const MEAN = {};
  const DV = { 'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'n', 'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'n', 'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n', 'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n', 'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm', 'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v', 'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h', 'ळ': 'l' };
  const VW = { 'अ': 'a', 'आ': 'ā', 'इ': 'i', 'ई': 'ī', 'उ': 'u', 'ऊ': 'ū', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'ऋ': 'ru', 'ॲ': 'a', 'ऑ': 'o' };
  const MT = { 'ा': 'ā', 'ि': 'i', 'ी': 'ī', 'ु': 'u', 'ू': 'ū', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ृ': 'ru', 'ॅ': 'e', 'ॉ': 'o' };
  M.roman = (s) => {
    let o = ''; const ch = Array.from(s || '');
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i], n = ch[i + 1];
      if (DV[c]) { o += DV[c]; if (n && MT[n]) { o += MT[n]; i++; } else if (n === '्') { i++; } else if (n && (DV[n] || n === 'ं' || n === 'ँ' || n === 'ः')) { o += 'a'; } else if (n && /[\u0900-\u097F]/.test(n) && !/[।॥]/.test(n)) { o += 'a'; } }
      else if (VW[c]) o += VW[c];
      else if (c === 'ं' || c === 'ँ') o += 'n'; else if (c === 'ः') o += 'h';
      else if (/[०-९]/.test(c)) o += '०१२३४५६७८९'.indexOf(c); else if (c === '।' || c === '॥') o += c === '।' ? '|' : '||';
      else if (c !== '़') o += c;
    }
    return o;
  };
  const aiEndpoint = () => { try { return localStorage.getItem('titvi_ai_endpoint_key_v1') || ''; } catch (e) { return ''; } };
  M.loadMeaning = async () => {
    const t = cur(); const L = M.lyr; if (!t || !L || L.state !== 'ok') return;
    if (MEAN[t.id]) return;
    const ep = aiEndpoint();
    if (!ep) { MEAN[t.id] = { none: 1 }; M.render(); return; }
    MEAN[t.id] = { busy: 1 }; M.render();
    try {
      const text = L.lines.slice(0, 24).map((x) => x.x).join('\n');
      const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: `खालील गाण्याच्या ओळींचा सोपा अर्थ ४-५ वाक्यांत, साध्या मराठीत सांगा. शेवटी कठीण शब्दांचे अर्थ "शब्द — अर्थ" असे ३ ओळींत द्या.\nगाणं: ${t.title}\n${text}` }) });
      const j = await r.json(); const out = (j.reply || j.text || j.output || '').trim();
      MEAN[t.id] = out ? { text: out } : { err: 1 };
    } catch (e) { MEAN[t.id] = { err: 1 }; }
    M.render();
  };
  M.lyTab = (k) => { S.lytab = k; M.render(); if (k === 'mean') M.loadMeaning(); };
  M.lyFontSheet = () => M.sheet('अक्षरांचा आकार', `<div class="mu-row2"><button class="mu-btn ghost" onclick="MU.lyFont(-2)">अ− लहान</button><button class="mu-btn" onclick="MU.lyFont(2)">अ+ मोठी</button></div>`);
  M.lyFont = (d) => { D.set.fontPx = Math.max(13, Math.min(26, (D.set.fontPx || 16) + d)); M.save(); M.render(); };
  M.lyEdit = () => {
    const t = cur(); if (!t) return;
    const curText = D.lyrEdit[t.id] || (M.lyr && M.lyr.lines ? M.lyr.lines.map((x) => x.x).join('\n') : '');
    M.sheet('लिरिक्स दुरुस्त करा', `<textarea id="muLyEd" class="mu-in" rows="10" placeholder="प्रत्येक ओळ नवीन ओळीवर लिहा">${esc(curText)}</textarea>
      <div class="mu-row2"><button class="mu-btn ghost" onclick="MU.lyEditSave(true)">${I('b_trash', 22)}मूळ लिरिक्स</button><button class="mu-btn" onclick="MU.lyEditSave()">${I('b_check', 22)}जतन करा</button></div>`, 'तुमची दुरुस्ती या फोनवर जतन होते');
  };
  M.lyEditSave = (reset) => {
    const t = cur(); if (!t) return;
    if (reset) delete D.lyrEdit[t.id]; else { const v = (document.getElementById('muLyEd') || {}).value || ''; if (v.trim()) D.lyrEdit[t.id] = v.slice(0, 8000); }
    M.save(); M.closeSheet(); M.lyr = null; delete MEAN[t.id]; lyrThen(); toast('जतन केलं ✓');
  };
  M.lyShareLine = () => {
    const t = cur(); if (!t) return;
    const L = M.lyr; const i = lyrIdx(M.el().currentTime);
    const at = L && L.synced && i >= 0 ? Math.floor(L.lines[i].t) : Math.floor(M.el().currentTime);
    M.shareTo(t.id, at, L && i >= 0 ? '“' + L.lines[i].x + '”' : '');
  };
  M.toggleKaraoke = () => { if (!M.canEq()) { toast('कराओके फोनमधील व ऑफलाइन गाण्यांवर चालतं'); return; } D.set.karaoke = !D.set.karaoke; M.save(); M.applyAudio(); M.render(); };
  V.lyrics = () => {
    const t = cur(); if (!t) return noSong();
    const L = M.lyr && M.lyr.id === t.id ? M.lyr : null;
    const i = L ? lyrIdx(M.el().currentTime) : -1;
    const fp = D.set.fontPx || 16;
    let body;
    if (!L || L.state === 'loading') body = M.loading().replace('गाणी आणत आहे…', 'लिरिक्स शोधत आहे…');
    else if (L.state !== 'ok') body = M.empty('m_lyrics', L.state === 'err' ? 'लिरिक्स आणता आले नाहीत' : 'या गाण्याचे लिरिक्स सापडले नाहीत', L.state === 'err' ? 'इंटरनेट चालू आहे का ते पाहा' : 'तुम्हाला माहीत असतील तर स्वतः जोडा', `<button class="mu-btn" onclick="MU.lyEdit()">${I('b_edit', 22)}लिरिक्स जोडा</button>`);
    else if (S.lytab === 'mean') {
      const m = MEAN[t.id];
      body = `<div class="mu-mean">${I('m_diya', 34)}<b>सोपा अर्थ</b><span class="mu-aib">${I('ai', 16)}टिटवी AI</span>
        <p>${!m || m.busy ? 'अर्थ तयार करत आहे…' : m.none ? 'सोपा अर्थ पाहण्यासाठी टिटवी AI सर्व्हर जोडा (सेटिंग्ज → टिटवी AI). लिरिक्स व Roman उच्चार इंटरनेटशिवायही दिसतात.' : m.err ? 'अर्थ आणता आला नाही. नंतर पुन्हा प्रयत्न करा.' : esc(m.text).replace(/\n/g, '<br>')}</p>${m && m.err ? `<button class="mu-btn ghost" onclick="MU.lyMeanRetry()">${I('b_repeat', 20)}पुन्हा</button>` : ''}</div>`;
    } else {
      const lines = L.lines.slice(0, 200);
      body = `<div class="mu-lyr" style="font-size:${fp}px">${L.synced ? '' : '<small class="mu-lynote">वेळेनुसार नसलेले लिरिक्स</small>'}<span class="mu-lyart" style="background-image:url('${esc(cover(t))}')"></span>${lines.map((x, k) => `<button class="mu-ly ${k === i ? 'on' : ''}" data-ly="${k}" onclick="${x.t >= 0 ? `MU.seekTo(${x.t})` : ''}">${x.t >= 0 ? `<em>${fmt(x.t)}</em>` : ''}<span>${esc(S.lytab === 'rom' ? M.roman(x.x) : x.x)}</span></button>`).join('')}</div>`;
    }
    return `<div class="mu-pg">
      ${M.head('लिरिक्स व अर्थ', esc(t.title) + (t.artist ? ' • ' + esc(t.artist) : ''), 'm_lyrics', `<button class="mu-gb" onclick="MU.lyFontSheet()" aria-label="अक्षरांचा आकार">${I('b_gear', 26)}</button>`)}
      <div class="mu-seg"><button class="${S.lytab === 'lyr' ? 'on' : ''}" onclick="MU.lyTab('lyr')">${I('m_lyrics', 24)}लिरिक्स</button><button class="${S.lytab === 'mean' ? 'on' : ''}" onclick="MU.lyTab('mean')">${I('m_lotus', 24)}सोपा अर्थ</button><button class="${S.lytab === 'rom' ? 'on' : ''}" onclick="MU.lyTab('rom')">${I('lang_en', 22)}Roman</button></div>
      ${body}
      <div class="mu-acts3"><button class="hl" onclick="MU.toggle()">${I(M.el().paused ? 'b_playw' : 'b_pausew', 34)}${M.el().paused ? 'ऐका' : 'थांबवा'}</button><button onclick="MU.lyShareLine()">${I('b_share', 34)}ओळ शेअर</button><button onclick="MU.openTrim()">${I('m_trim', 34)}स्टेटसवर</button></div>
      <div class="mu-card row">${I('m_duet', 46)}<span class="t"><b>कराओके मोड <span class="mu-new">नवीन</span></b><small>${M.canEq() ? 'गायकाचा आवाज कमी करा आणि स्वतः गा' : 'फोनमधील व ऑफलाइन गाण्यांवर चालतं'}</small></span>${M.sw(D.set.karaoke && M.canEq(), 'MU.toggleKaraoke()', 'कराओके मोड')}</div>
      <button class="mu-card row" onclick="MU.lyEdit()">${I('b_edit', 42)}<span class="t"><b>लिरिक्स चुकलं? दुरुस्त करा</b><small>तुमची दुरुस्ती या फोनवर जतन होते</small></span>${I('b_chev', 18)}</button>
      <div class="mu-src2">लिरिक्स: LRCLIB (मोफत) • अर्थ: टिटवी AI</div>
    </div>`;
  };
  M.lyMeanRetry = () => { const t = cur(); if (t) delete MEAN[t.id]; M.loadMeaning(); };
  M.after.lyrics = () => { const t = cur(); if (!t) return; if (!M.lyr || M.lyr.id !== t.id) lyrThen(); else if (S.lytab === 'mean') M.loadMeaning(); const on = document.querySelector('.mu-ly.on'); if (on) on.scrollIntoView({ block: 'center' }); };

  // ---------- रांग ----------
  M.qMove = (i) => { if (D.set.qlock) { toast('रांग लॉक आहे'); return; } const Q = M.Q; if (i <= Q.idx + 1) return; const [x] = Q.list.splice(i, 1); Q.list.splice(i - 1, 0, x); M.render(); };
  M.qDel = (i) => { if (D.set.qlock) { toast('रांग लॉक आहे'); return; } const Q = M.Q; Q.list.splice(i, 1); if (i < Q.idx) Q.idx--; M.render(); };
  M.qClear = () => { if (D.set.qlock) { toast('रांग लॉक आहे'); return; } const Q = M.Q; if (!cur()) return; Q.list = [Q.list[Q.idx]]; Q.idx = 0; toast('रांग साफ केली'); M.render(); };
  M.qShuffle = () => { if (D.set.qlock) { toast('रांग लॉक आहे'); return; } const Q = M.Q; const rest = Q.list.slice(Q.idx + 1); for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; } Q.list = Q.list.slice(0, Q.idx + 1).concat(rest); M.render(); };
  M.qSave = () => { const Q = M.Q; if (!Q.list.length) return; const name = (prompt('प्लेलिस्टचं नाव', 'माझी रांग') || '').trim(); if (!name) return; D.playlists.push({ id: 'p_' + Date.now(), name: name.slice(0, 40), ill: 'm_queue', col: 'sky', note: 'रांगेतून', tracks: Q.list.map(M.slim) }); M.save(); toast('प्लेलिस्ट बनवली ✓'); };
  M.qPlayAt = (i) => { const t = M.Q.list[i]; if (t) M.play(t); };
  V.queue = () => {
    const t = cur(); const Q = M.Q;
    if (!t) return noSong();
    const up = Q.list.map((x, i) => [x, i]).filter(([, i]) => i > Q.idx);
    const total = up.reduce((s, [x]) => s + (x.dur || 0), 0);
    const sugg = (D.room && D.room.sugg) || [];
    return `<div class="mu-pg">
      ${M.head('पुढील रांग', MR(up.length + 1) + ' गाणी • ' + MR(Math.round(total / 60)) + ' मि.', 'm_queue', `<button class="mu-gb" onclick="MU.qClear()" aria-label="रांग साफ करा">${I('b_trash', 26)}</button>`)}
      <div class="mu-nowcard"><img src="${esc(cover(t))}" alt=""><span><em>आता वाजत आहे</em><b>${esc(t.title)}</b><small>${esc(t.artist || '')}</small></span>${I('b_wave', 26)}<button class="mu-ib" data-mu-pp="w" data-s="46" onclick="MU.toggle()" aria-label="थांबवा/वाजवा">${I(M.el().paused ? 'b_playw' : 'b_pausew', 46)}</button></div>
      <div class="mu-card row lock">${I('lock', 44)}<span class="t"><b>रांग लॉक</b><small>चुकून कोणी रांग बदलू नये म्हणून</small></span>${M.sw(D.set.qlock, "MU.toggleSet('qlock')", 'रांग लॉक')}</div>
      <div class="mu-lab row">${I('b_next', 22)}<b>पुढे वाजणार</b><small>${D.set.qlock ? 'लॉक आहे' : 'हात दाबा = वर हलवा'}</small></div>
      ${up.length ? `<div class="mu-cards">${up.slice(0, 60).map(([x, i]) => `<div class="mu-row card"><button class="mu-ib xs rot" onclick="MU.qMove(${i})" aria-label="वर हलवा">${I('b_more', 22)}</button><img class="mu-cv sm" src="${esc(cover(x))}" alt="" onclick="MU.qPlayAt(${i})"><div class="mu-rt" onclick="MU.qPlayAt(${i})"><b>${esc(x.title)}</b><small>${esc(x.artist || '')}${x.dur ? ' • ' + fmt(x.dur) : ''}</small></div><button class="mu-ib" onclick="MU.qDel(${i})" aria-label="रांगेतून काढा">${I('b_close', 24)}</button></div>`).join('')}</div>` : M.empty('m_queue', 'पुढे काहीच नाही', 'गाण्याच्या ⋯ मेनूतून “पुढे वाजवा” निवडा')}
      ${sugg.length ? M.sec('group', 'मित्रांनी सुचवलेलं') + `<div class="mu-cards">${sugg.slice(0, 4).map((s, k) => `<div class="mu-row card green"><img class="mu-cv sm" src="${esc(cover(s.t))}" alt=""><div class="mu-rt"><b>${esc(s.t.title)}</b><small>${esc(s.by)} • ${MR(s.votes)} मतं</small></div><button class="mu-ib" onclick="MU.addQueue(MU.reg(MU.D.room.sugg[${k}].t) && MU.D.room.sugg[${k}].t)" aria-label="रांगेत जोडा">${I('b_plus', 32)}</button></div>`).join('')}</div>` : ''}
      <div class="mu-fixbot three"><button class="hl" onclick="MU.go('search')">${I('b_plus', 30)}गाणं जोडा</button><button onclick="MU.qShuffle()">${I('b_shuffle', 30)}मिसळा</button><button onclick="MU.qSave()">${I('m_playlist', 30)}प्लेलिस्ट बनवा</button></div>
    </div>`;
  };

  // ---------- EQ व वेग ----------
  const PRESETS = [['vocal', 'व्होकल', 'm_duet', 'pk'], ['bass', 'बास बूस्ट', 'm_speaker', 'cy'], ['lofi', 'लो-फाय', 'x_phones', 'in'], ['bhajan', 'भजन / कीर्तन', 'm_tabla', 'or'], ['car', 'गाडीत', 'm_wheel', 'sl'], ['night', 'रात्री हळू', 'm_night', 'vi']];
  M.setSpeed = (v) => { D.set.speed = Math.max(0.5, Math.min(2, +v || 1)); M.save(); M.applyAudio(); const b = document.getElementById('muSpd'); if (b) b.textContent = spd(D.set.speed) + 'x'; };
  M.setSpeedR = (v) => { M.setSpeed(v); M.render(); };
  M.eqCustom = (i, v) => { D.set.custom[i] = +v; M.setEq('custom'); M.save(); };
  M.eqReset = () => { D.set.custom = [0, 0, 0, 0, 0]; M.setEq('flat'); M.render(); };
  M.eqPick = (k) => { M.setEq(M.eqName() === k ? 'flat' : k); M.render(); };
  V.eq = () => {
    const e = M.eqName(); const sp = D.set.speed || 1;
    const name = (PRESETS.find((p) => p[0] === e) || [0, e === 'custom' ? 'कस्टम' : 'साधा'])[1];
    return `<div class="mu-pg">
      ${M.head('EQ व वेग', 'आवाज तुमच्या आवडीनुसार', 'm_eq', `<button class="mu-gb" onclick="MU.back()||MU.home()" aria-label="जतन करा">${I('b_check', 28)}</button>`)}
      <div class="mu-card"><div class="mu-ch">${I('b_clock', 28)}<b>वेग</b><b class="v" id="muSpd">${spd(sp)}x</b></div>
        <input class="mu-range" type="range" min="0.5" max="2" step="0.05" value="${sp}" oninput="MU.setSpeed(this.value)" aria-label="वेग">
        <div class="mu-segs">${[0.75, 1, 1.25, 1.5, 2].map((v) => `<button class="${Math.abs(sp - v) < 0.01 ? 'on' : ''}" onclick="MU.setSpeedR(${v})">${MR(String(v))}x</button>`).join('')}</div></div>
      ${M.canEq() || !cur() ? '' : `<div class="mu-note">${I('m_offline', 30)}<span>EQ व कराओके फोनमधील आणि ऑफलाइन गाण्यांवर लागतात. हे गाणं ⋯ मेनूतून “ऑफलाइन ठेवा”.</span></div>`}
      <div class="mu-lab">EQ प्रीसेट</div>
      <div class="mu-presets">${PRESETS.map(([k, t, ill, c]) => `<button class="pr-${c} ${e === k ? 'on' : ''}" aria-pressed="${e === k}" onclick="MU.eqPick('${k}')">${I(ill, 42)}<span>${t}</span>${e === k ? `<i>${I('b_check', 20)}</i>` : ''}</button>`).join('')}</div>
      <div class="mu-card"><div class="mu-ch">${I('b_edit', 26)}<b>कस्टम EQ</b><button class="mu-pillb" onclick="MU.eqReset()">${I('b_repeat', 18)}रीसेट</button></div>
        <div class="mu-bands">${['बास', 'खाली', 'आवाज', 'वर', 'चमक'].map((n, i) => `<label><span class="mu-vr"><input type="range" min="-12" max="12" step="1" value="${e === 'custom' ? D.set.custom[i] : (M.EQP[e] || M.EQP.flat)[i]}" oninput="MU.eqCustom(${i},this.value)" aria-label="${n}"></span><small>${n}</small></label>`).join('')}</div></div>
      <div class="mu-list">
        <div class="mu-srow2">${I('b_wave', 34)}<span class="t"><b>क्रॉस-फेड</b><small>गाणी हळूच एकमेकांत मिसळतात • ${MR(D.set.xfSec)} सेकंद</small></span>${M.sw(D.set.xf, "MU.toggleSet('xf')", 'क्रॉस-फेड')}</div>
        <div class="mu-srow2">${I('m_gauge', 34)}<span class="t"><b>आवाज सारखा ठेवा</b><small>प्रत्येक गाण्याचा आवाज एकसारखा</small></span>${M.sw(D.set.norm, "MU.toggleSet('norm')", 'आवाज सारखा')}</div>
      </div>
      <div class="mu-fixbot"><button class="mu-cta" onclick="${cur() ? "if(MU.el().paused)MU.toggle();MU.go('player')" : "MU.home()"}">${I('b_playw', 38)}${esc(name)} लावून ऐका</button></div>
    </div>`;
  };

  // ---------- स्लीप टायमर ----------
  S.slSel = 30;
  let slT = null;
  M.sleepStart = () => {
    const sel = S.slSel;
    if (sel === 'song' || sel === 'list') { M.sleep = { mode: sel, endAt: Date.now() + 3600000 * 6, total: 0 }; toast(sel === 'song' ? 'हे गाणं संपल्यावर थांबेल' : 'प्लेलिस्ट संपल्यावर थांबेल'); }
    else { M.sleep = { mode: 'min', endAt: Date.now() + sel * 60000, total: sel * 60 }; toast(MR(sel) + ' मिनिटांनी थांबेल'); }
    clearInterval(slT); slT = setInterval(sleepTick, 1000); M.render();
  };
  M.sleepEnd = () => { clearInterval(slT); slT = null; const was = M.sleep; M.sleep = null; M.sleepVol = null; if (M.playing()) M.toggle(); M.applyVol && M.applyVol(); if (was) toast('शुभ रात्री — गाणं थांबवलं'); M.render(); };
  M.sleepCancel = () => { clearInterval(slT); slT = null; M.sleep = null; M.sleepVol = null; M.applyVol && M.applyVol(); toast('टायमर बंद'); M.render(); };
  function sleepTick() {
    const s = M.sleep; if (!s) { clearInterval(slT); return; }
    if (s.mode !== 'min') return;
    const rem = (s.endAt - Date.now()) / 1000;
    if (rem <= 0) { M.sleepEnd(); return; }
    if (D.set.sleepFade && rem < 30) { M.sleepVol = Math.max(0.05, rem / 30); M.applyVol && M.applyVol(); }
    const r = document.getElementById('muRing'); if (r) { r.style.setProperty('--k', (rem / s.total * 360).toFixed(1) + 'deg'); const b = document.getElementById('muRingT'); if (b) b.textContent = fmt(rem); }
  }
  V.sleep = () => {
    const s = M.sleep; const rem = s && s.mode === 'min' ? Math.max(0, (s.endAt - Date.now()) / 1000) : 0;
    const opts = [[15, '१५ मिनिटं', 'b_clock'], [30, '३० मिनिटं', 'b_clock'], [60, '१ तास', 'b_clock'], ['song', 'हे गाणं संपल्यावर', 'b_note'], ['list', 'प्लेलिस्ट संपल्यावर', 'm_playlist']];
    const songs = M.need('q:sleep music', () => M.fetchQ('sleep music calm', ''));
    return `<div class="mu-pg">
      ${M.head('स्लीप टायमर', 'झोप लागली तरी गाणं हळूच थांबेल', 'm_sleep')}
      <div class="mu-ring" id="muRing" style="--k:${s && s.mode === 'min' ? (rem / s.total * 360).toFixed(1) : 200}deg"><span class="in">${I('m_night', 64)}<b id="muRingT">${s ? s.mode === 'min' ? fmt(rem) : s.mode === 'song' ? 'गाणं संपल्यावर' : 'यादी संपल्यावर' : typeof S.slSel === 'number' ? MR(S.slSel) + ':००' : '—'}</b><small>${s ? 'बाकी' : 'टायमर बंद आहे'}</small></span></div>
      <div class="mu-opts">${opts.map(([v, t, ill]) => { const on = S.slSel === v; return `<button class="${on ? 'on' : ''}" aria-pressed="${on}" onclick="MU.S.slSel=${typeof v === 'number' ? v : `'${v}'`};MU.render()">${I(ill, 32)}<span>${t}</span>${on ? I('b_check', 26) : '<i></i>'}</button>`; }).join('')}</div>
      <div class="mu-card row">${I('m_rain', 42)}<span class="t"><b>हळूहळू आवाज कमी</b><small>शेवटच्या ३० सेकंदांत आवाज हलका होतो</small></span>${M.sw(D.set.sleepFade, "MU.toggleSet('sleepFade')", 'फेड-आउट')}</div>
      ${M.sec('m_lotus', 'झोपेसाठी शांत गाणी')}
      ${songs == null ? M.loading() : songs.length ? `<div class="mu-mini3">${M.regList('sleepS', songs) && songs.slice(0, 3).map((t) => `<button onclick="MU.playFrom('sleepS','${jsq(t.id)}')"><img src="${esc(cover(t))}" alt=""><span>${esc(t.title)}</span></button>`).join('')}</div>` : '<div class="mu-hint">इंटरनेट असताना इथे शांत गाणी दिसतील</div>'}
      <div class="mu-fixbot two"><button onclick="MU.sleepCancel()">${I('b_close', 26)}बंद करा</button><button class="hl" onclick="MU.sleepStart()">${I('m_sleep', 34)}टायमर सुरू</button></div>
    </div>`;
  };

  // ---------- क्लिप (स्टेटस / रिंगटोन) ----------
  S.trim = null;
  M.openTrim = (id) => {
    const t = (id && M.t(id)) || cur(); if (!t) { toast('आधी गाणं निवडा'); return; }
    const d = t.dur || (cur() && cur().id === t.id ? M.el().duration : 0) || 180;
    S.trim = { id: t.id, t, start: Math.min(15, Math.max(0, d - 30)), len: 30, dur: d, peaks: null };
    M.go('trim');
    M.blobFor(t).then(async (b) => { if (!b || !S.trim || S.trim.id !== t.id) return; try { const buf = await decode(b); S.trim.buf = buf; S.trim.dur = buf.duration; S.trim.peaks = peaks(buf, 46); if (S.view === 'trim') M.render(); } catch (e) {} });
  };
  const decode = async (blob) => { const ab = await blob.arrayBuffer(); const C = window.OfflineAudioContext || window.webkitOfflineAudioContext; const ctx = new C(2, 44100, 44100); return await new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); }); };
  const peaks = (buf, n) => { const d = buf.getChannelData(0); const step = Math.floor(d.length / n); const out = []; for (let i = 0; i < n; i++) { let m = 0; for (let j = i * step; j < (i + 1) * step; j += 64) m = Math.max(m, Math.abs(d[j] || 0)); out.push(m); } const mx = Math.max(0.01, ...out); return out.map((v) => v / mx); };
  M.trimLen = (n) => { const T = S.trim; T.len = n; T.start = Math.min(T.start, Math.max(0, T.dur - n)); M.render(); };
  M.trimStart = (v) => { const T = S.trim; T.start = Math.max(0, Math.min(+v, T.dur - T.len)); const box = document.getElementById('muTrimSel'); if (box) { box.style.left = (T.start / T.dur * 100) + '%'; } const a = document.getElementById('muTs'); if (a) a.textContent = fmt(T.start); const b = document.getElementById('muTe'); if (b) b.textContent = fmt(T.start + T.len); };
  let prevT = null;
  M.trimPreview = () => {
    const T = S.trim; if (!T) return; clearTimeout(prevT);
    const c = cur();
    if (c && c.id === T.id) { M.seekTo(T.start); if (M.el().paused) M.toggle(); } else M.play(T.t, null, T.start);
    prevT = setTimeout(() => { if (M.playing() && cur() && cur().id === T.id) M.toggle(); }, T.len * 1000 + 600);
  };
  M.trimNudge = (d) => { const T = S.trim; M.trimStart(T.start + d); const r = document.getElementById('muTrimR'); if (r) r.value = T.start; };
  const wavOf = (buf, start, len, fade) => {
    const sr = buf.sampleRate; const ch = Math.min(2, buf.numberOfChannels); const s0 = Math.floor(start * sr); const n = Math.min(Math.floor(len * sr), buf.length - s0);
    const out = new DataView(new ArrayBuffer(44 + n * ch * 2));
    const W = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
    W(0, 'RIFF'); out.setUint32(4, 36 + n * ch * 2, true); W(8, 'WAVE'); W(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, ch, true); out.setUint32(24, sr, true); out.setUint32(28, sr * ch * 2, true); out.setUint16(32, ch * 2, true); out.setUint16(34, 16, true); W(36, 'data'); out.setUint32(40, n * ch * 2, true);
    const data = []; for (let c = 0; c < ch; c++) data.push(buf.getChannelData(c));
    const fl = Math.floor(sr * 0.6);
    for (let i = 0; i < n; i++) { const g = fade ? Math.min(1, i / fl, (n - i) / fl) : 1; for (let c = 0; c < ch; c++) { const v = Math.max(-1, Math.min(1, data[c][s0 + i] * g)); out.setInt16(44 + (i * ch + c) * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true); } }
    return new Blob([out], { type: 'audio/wav' });
  };
  const needBuf = async () => {
    const T = S.trim; if (T.buf) return T.buf;
    toast('गाणं तयार करत आहे…');
    const b = await M.blobOrFetch(T.t); if (!b) throw new Error('nb');
    T.blob = b; T.buf = await decode(b); return T.buf;
  };
  const fileName = (t, ext) => ((t.title || 'clip').replace(/[^\w\u0900-\u097F -]/g, '').trim() || 'clip') + ' क्लिप.' + ext;
  M.trimOut = async (what) => {
    const T = S.trim; if (!T) return;
    if (what === 'chat') { M.shareTo(T.id, Math.floor(T.start)); return; }
    try {
      if (what === 'status') {
        const b = T.blob || (await M.blobOrFetch(T.t)); if (!b) throw new Error('nb');
        const mid = await window.TitviMedia.put(new File([b], fileName(T.t, 'mp3'), { type: b.type || 'audio/mpeg' }));
        const m = { name: (T.t.title || 'गाणं').slice(0, 40), id: mid, start: Math.floor(T.start), len: T.len > 30 ? 30 : T.len, vol: 0.8, dur: T.dur };
        if (window.openTab) window.openTab('status');
        setTimeout(() => { if (window.stNewWithSong) window.stNewWithSong(m, T.t.title, cover(T.t)); else toast('स्टेटस उघडता आला नाही'); }, 120);
        return;
      }
      const buf = await needBuf(); const wav = wavOf(buf, T.start, T.len, D.set.clipFade);
      if (what === 'ring') {
        const f = new File([wav], fileName(T.t, 'wav'), { type: 'audio/wav' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: 'रिंगटोन' }); return; } catch (e) {} }
        const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
        toast('रिंगटोन फाइल तयार ✓ — सेटिंग्जमध्ये रिंगटोन म्हणून निवडा');
      }
      if (what === 'save') { await M.addFiles({ files: [new File([wav], fileName(T.t, 'wav'), { type: 'audio/wav' })], set value(v) {} }); toast('क्लिप “फोनमधील गाणी” मध्ये जतन ✓'); }
    } catch (e) { toast(e.message === 'nb' ? 'या गाण्याची क्लिप बनवायला आधी ते ऑफलाइन ठेवा' : 'क्लिप बनवता आली नाही'); }
  };
  V.trim = () => {
    const T = S.trim; if (!T) return noSong();
    const n = 46; const pk = T.peaks || waveBars(T.t, n).map((h) => (h - 10) / 34);
    const sel0 = T.start / T.dur, sel1 = (T.start + T.len) / T.dur;
    return `<div class="mu-pg">
      ${M.head('क्लिप बनवा', 'आवडता भाग स्टेटस किंवा रिंगटोनसाठी', 'm_trim')}
      <div class="mu-nowcard flat"><img src="${esc(cover(T.t))}" alt=""><span><b>${esc(T.t.title)}</b><small>${esc(T.t.artist || '')} • ${fmt(T.dur)}</small></span><em class="mu-selb">${MR(T.len)} से. निवडले</em></div>
      <div class="mu-tw" id="muTw"><span class="mu-tsel" id="muTrimSel" style="left:${(sel0 * 100).toFixed(2)}%;width:${((sel1 - sel0) * 100).toFixed(2)}%"><em class="a" id="muTs">${fmt(T.start)}</em><em class="b" id="muTe">${fmt(T.start + T.len)}</em><i class="h1"></i><i class="h2"></i></span>
        <span class="bars">${pk.map((v, i) => { const x = i / n; const inn = x >= sel0 - 0.01 && x <= sel1; return `<i class="${inn ? 'in' : ''}" style="height:${Math.round(12 + v * 60)}px"></i>`; }).join('')}</span></div>
      <input id="muTrimR" class="mu-range" type="range" min="0" max="${Math.max(0, T.dur - T.len).toFixed(1)}" step="0.5" value="${T.start}" oninput="MU.trimStart(this.value)" onchange="MU.render()" aria-label="क्लिपची सुरुवात">
      <div class="mu-segs pad">${[15, 30, 60].map((v) => `<button class="${T.len === v ? 'on' : ''}" onclick="MU.trimLen(${v})">${MR(v)} सेकंद</button>`).join('')}</div>
      <div class="mu-ctl sm"><button class="mu-ib" onclick="MU.trimNudge(-5)" aria-label="५ सेकंद मागे">${I('b_prev', 30)}</button><button class="mu-ib big" onclick="MU.trimPreview()" aria-label="निवडलेला भाग ऐका">${I('b_play', 70)}</button><button class="mu-ib" onclick="MU.trimNudge(5)" aria-label="५ सेकंद पुढे">${I('b_next', 30)}</button></div>
      <div class="mu-card row">${I('b_wave', 32)}<span class="t"><b>सुरुवात व शेवट हळू</b><small>क्लिप अचानक सुरू/बंद होत नाही</small></span>${M.sw(D.set.clipFade, "MU.toggleSet('clipFade')", 'फेड')}</div>
      <div class="mu-outs"><button class="hl" onclick="MU.trimOut('status')">${I('ring', 38)}स्टेटसवर लावा</button><button class="gold" onclick="MU.trimOut('ring')">${I('b_bell', 38)}रिंगटोन फाइल</button><button onclick="MU.trimOut('chat')">${I('chat', 38)}चॅटमध्ये पाठवा</button><button onclick="MU.trimOut('save')">${I('b_download', 38)}क्लिप सेव्ह</button></div>
      ${M.sec('ring', 'स्टेटसवर असं दिसेल', '<small class="mu-sx">मित्र तिथूनच ऐकू शकतील</small>')}
      <div class="mu-stprev"><img src="${esc(cover(T.t))}" alt=""><span class="sh"></span><span class="bars2"><i></i><i></i></span><span class="chip">${I('b_note', 26)}<b>${esc(T.t.title)}</b>${I('b_wave', 20)}</span></div>
    </div>`;
  };
  M.after.trim = () => {
    const box = document.getElementById('muTw'); if (!box) return;
    let drag = false;
    const mv = (ev) => { const T = S.trim; const r = box.getBoundingClientRect(); const x = ((ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left) / r.width; M.trimStart(x * T.dur - T.len / 2); const R = document.getElementById('muTrimR'); if (R) R.value = T.start; };
    box.addEventListener('pointerdown', (e) => { drag = true; mv(e); box.setPointerCapture && box.setPointerCapture(e.pointerId); });
    box.addEventListener('pointermove', (e) => { if (drag) mv(e); });
    box.addEventListener('pointerup', () => { if (drag) { drag = false; M.render(); } });
  };

  // ---------- तुमचा आवाज जोडा ----------
  S.duet = { mode: 'duet', voc: 0.4, me: 0.8 };
  let rec = null, recStream = null, recT = null, recStart = 0, R = null;
  M.duetSet = (k, v) => { S.duet[k] = +v; const b = document.getElementById('muDv_' + k); if (b) b.textContent = MR(Math.round(v * 100)) + '%'; };
  M.recStart = async () => {
    const t = cur(); if (!t) { toast('आधी गाणं निवडा'); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('या फोनवर रेकॉर्डिंग चालत नाही'); return; }
    try { recStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { toast('मायक्रोफोनची परवानगी मिळाली नाही — टिटवीचं नवीन APK लागेल'); return; }
    const chunks = []; rec = new MediaRecorder(recStream);
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = async () => {
      recStream.getTracks().forEach((x) => x.stop()); clearInterval(recT);
      const dur = (Date.now() - recStart) / 1000; const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
      if (dur < 2 || !blob.size) { toast('रेकॉर्डिंग खूप लहान होतं'); return; }
      const mid = await window.TitviMedia.put(new File([blob], (t.title || 'cover') + '.webm', { type: blob.type }));
      D.recordings.unshift({ id: 'r_' + Date.now(), song: M.slim(t), mid, dur, at: Date.now(), mode: S.duet.mode, voc: S.duet.voc, me: S.duet.me }); M.save();
      const o = document.getElementById('muOverlay'); if (o) o.remove();
      toast('रेकॉर्डिंग जतन ✓'); M.render();
    };
    M.play(t, null, 0); setTimeout(() => { try { M.el().volume = S.duet.mode === 'duet' ? S.duet.voc : S.duet.voc * 0.6; } catch (e) {} }, 1600);
    rec.start(); recStart = Date.now();
    const o = document.createElement('div'); o.id = 'muOverlay'; o.className = 'mu-voice rec';
    o.innerHTML = `<div>${I('mic', 90)}<span class="mu-recdot"></span><b id="muRecT">०:००</b><small>${esc(t.title)} सोबत रेकॉर्ड होत आहे</small><button class="mu-btn red" onclick="MU.recStop()">${I('b_check', 24)}थांबवा व जतन करा</button></div>`;
    document.body.appendChild(o);
    recT = setInterval(() => { const b = document.getElementById('muRecT'); if (b) b.textContent = fmt((Date.now() - recStart) / 1000); }, 500);
    M.onOverlayClose = () => M.recStop();
  };
  M.recStop = () => { if (rec && rec.state !== 'inactive') rec.stop(); if (M.playing()) M.toggle(); M.applyVol && M.applyVol(); M.onOverlayClose = null; };
  M.recPlay = async (id) => {
    const r = D.recordings.find((x) => x.id === id); if (!r) return;
    if (R) { R.pause(); R = null; }
    const b = await window.TitviMedia.get(r.mid); if (!b) { toast('रेकॉर्डिंग सापडलं नाही'); return; }
    R = new Audio(URL.createObjectURL(b)); R.volume = r.me || 0.8;
    if (r.mode === 'duet') { await M.play(r.song, null, 0); setTimeout(() => { try { M.el().volume = r.voc || 0.4; } catch (e) {} R.play().catch(() => {}); }, 400); }
    else { if (M.playing()) M.toggle(); R.play().catch(() => toast('वाजवता आलं नाही')); }
    R.onended = () => { if (r.mode === 'duet' && M.playing()) M.toggle(); M.applyVol && M.applyVol(); };
    toast('वाजत आहे…');
  };
  M.recMenu = (id) => {
    const r = D.recordings.find((x) => x.id === id); if (!r) return;
    M.sheet(r.song.title + ' — ' + (r.mode === 'duet' ? 'ड्युएट' : 'कव्हर'), `<div class="mu-menu"><button class="mu-mi" onclick="MU.closeSheet();MU.recPlay('${id}')">${I('b_play', 32)}<span>ऐका</span></button><button class="mu-mi" onclick="MU.recShare('${id}')">${I('chat', 32)}<span>चॅटमध्ये पाठवा</span></button><button class="mu-mi red" onclick="MU.recDel('${id}')">${I('b_trash', 32)}<span>काढा</span></button></div>`);
  };
  M.recDel = async (id) => { const r = D.recordings.find((x) => x.id === id); if (!r || !confirm('हे रेकॉर्डिंग काढायचं?')) return; try { await window.TitviMedia.del(r.mid); } catch (e) {} D.recordings = D.recordings.filter((x) => x.id !== id); M.save(); M.closeSheet(); M.render(); };
  M.recShare = (id) => {
    const r = D.recordings.find((x) => x.id === id); const chats = (window.titviChatList && window.titviChatList()) || [];
    if (!r || !chats.length) { toast('आधी एखादी चॅट सुरू करा'); return; }
    M.sheet('कोणाला पाठवायचं?', `<div class="mu-menu">${chats.slice(0, 30).map((c) => `<button class="mu-mi" onclick="MU.recSend('${jsq(c.id)}','${id}')"><span class="mu-av">${esc((c.name || '?').slice(0, 2))}</span><span>${esc(c.name)}</span></button>`).join('')}</div>`);
  };
  M.recSend = (chatId, id) => { const r = D.recordings.find((x) => x.id === id); if (!r) return; window.addChatAttachmentTo(chatId, { type: 'file', mediaId: r.mid, name: r.song.title + ' — माझा आवाज.webm', size: 0, mime: 'audio/webm', text: 'माझा आवाज 🎤 ' + r.song.title }); M.closeSheet(); toast('पाठवलं ✓'); };
  V.duet = () => {
    const t = cur(); const d = S.duet;
    return `<div class="mu-pg">
      ${M.head('तुमचा आवाज जोडा', 'गाण्यासोबत गा आणि रेकॉर्ड करा', 'm_duet')}
      <div class="mu-duethero"><span class="n1">${I('b_note', 30)}</span><span class="n2">${I('b_note', 24)}</span><span class="w1">${I('b_wave', 36)}</span><span class="w2">${I('b_wave', 30)}</span>${I('m_duet', 136)}</div>
      <div class="mu-two"><button class="${d.mode === 'cover' ? 'on' : ''}" aria-pressed="${d.mode === 'cover'}" onclick="MU.S.duet.mode='cover';MU.render()">${I('mic', 36)}<span><b>कव्हर</b><small>फक्त तुमचा आवाज</small></span></button><button class="${d.mode === 'duet' ? 'on' : ''}" aria-pressed="${d.mode === 'duet'}" onclick="MU.S.duet.mode='duet';MU.render()">${I('group', 36)}<span><b>ड्युएट</b><small>गायकासोबत गा</small></span></button></div>
      ${t ? `<div class="mu-nowcard flat"><img src="${esc(cover(t))}" alt=""><span><b>${esc(t.title)}</b><small>${esc(t.artist || '')}${t.dur ? ' • ' + fmt(t.dur) : ''}</small></span><button class="mu-pillb" onclick="MU.go('search')">${I('b_edit', 20)}बदला</button></div>` : `<button class="mu-card row" onclick="MU.go('search')">${I('b_search', 36)}<span class="t"><b>आधी गाणं निवडा</b><small>ज्या गाण्यासोबत गायचं आहे</small></span>${I('b_chev', 18)}</button>`}
      <div class="mu-card"><div class="mu-sl">${I('m_speaker', 28)}<span>गायकाचा आवाज</span><input class="mu-range" type="range" min="0" max="1" step="0.05" value="${d.voc}" oninput="MU.duetSet('voc',this.value)" aria-label="गायकाचा आवाज"><b id="muDv_voc">${MR(Math.round(d.voc * 100))}%</b></div>
        <div class="mu-sl">${I('mic', 28)}<span>तुमचा आवाज</span><input class="mu-range green" type="range" min="0" max="1" step="0.05" value="${d.me}" oninput="MU.duetSet('me',this.value)" aria-label="तुमचा आवाज"><b id="muDv_me">${MR(Math.round(d.me * 100))}%</b></div></div>
      <div class="mu-note cyan">${I('x_phones', 34)}<span>हेडफोन लावा — रेकॉर्डिंग स्वच्छ येतं</span></div>
      ${M.sec('b_star', 'माझी रेकॉर्डिंग्ज', '<small class="mu-sx">फक्त तुमच्या फोनमध्ये</small>')}
      ${D.recordings.length ? `<div class="mu-cards">${D.recordings.slice(0, 20).map((r) => `<div class="mu-row card"><button class="mu-ib" onclick="MU.recPlay('${r.id}')" aria-label="ऐका">${I('b_play', 40)}</button><div class="mu-rt"><b>${esc(r.song.title)} — ${r.mode === 'duet' ? 'ड्युएट' : 'कव्हर'}</b><small>${new Date(r.at).toLocaleDateString('mr-IN', { day: 'numeric', month: 'short' })} • ${fmt(r.dur)}</small></div>${I('b_wave', 28)}<button class="mu-ib sm" onclick="MU.recMenu('${r.id}')" aria-label="पर्याय">${I('b_more', 24)}</button></div>`).join('')}</div>` : '<div class="mu-hint">अजून रेकॉर्डिंग नाही — खालचं बटण दाबा</div>'}
      <div class="mu-fixbot rec"><button onclick="MU.go('library')">${I('b_star', 28)}माझं संगीत</button><button class="red" onclick="MU.recStart()"><span class="mic">${I('mic', 32)}</span>रेकॉर्ड सुरू करा</button></div>
    </div>`;
  };

  // ---------- मित्रांसोबत एकत्र ऐका ----------
  const room = () => (D.room = D.room || { chat: '', name: 'मित्र मंडळ', reacts: { heart: 0, flame: 0, star: 0, diya: 0 }, sugg: [], msgs: [] });
  M.roomPick = () => {
    const chats = (window.titviChatList && window.titviChatList()) || [];
    if (!chats.length) { toast('आधी एखादी चॅट / ग्रुप सुरू करा'); return; }
    M.sheet('कोणासोबत ऐकायचं?', `<div class="mu-menu">${chats.slice(0, 30).map((c) => `<button class="mu-mi" onclick="MU.roomSet('${jsq(c.id)}','${jsq(c.name)}')"><span class="mu-av">${esc((c.name || '?').slice(0, 2))}</span><span>${esc(c.name)}</span></button>`).join('')}</div>`);
  };
  M.roomSet = (id, name) => { const r = room(); r.chat = id; r.name = name; M.save(); M.closeSheet(); M.render(); };
  M.react = (k, el) => { const r = room(); r.reacts[k] = (r.reacts[k] || 0) + 1; M.save(); if (el) { const n = el.querySelector('b'); if (n) n.textContent = MR(r.reacts[k]); const f = document.createElement('span'); f.className = 'mu-float'; f.innerHTML = el.querySelector('img').outerHTML; el.appendChild(f); setTimeout(() => f.remove(), 1200); } };
  M.suggAdd = () => { const t = cur(); if (!t) { toast('आधी गाणं निवडा'); return; } const r = room(); if (r.sugg.some((s) => s.t.id === t.id)) { toast('आधीच सुचवलं आहे'); return; } r.sugg.unshift({ t: M.slim(t), by: 'तुम्ही', votes: 1 }); M.save(); M.render(); };
  M.vote = (i) => { const r = room(); const s = r.sugg[i]; if (!s) return; s.votes += s.mine ? -1 : 1; s.mine = !s.mine; r.sugg.sort((a, b) => b.votes - a.votes); M.save(); M.render(); };
  M.roomMsg = (ev) => { ev.preventDefault(); const inp = document.getElementById('muRoomIn'); const v = ((inp && inp.value) || '').trim(); if (!v) return; const r = room(); r.msgs.push({ by: 'तुम्ही', text: v.slice(0, 200) }); r.msgs = r.msgs.slice(-20); if (r.chat && window.addChatAttachmentTo) window.addChatAttachmentTo(r.chat, { text: v }); M.save(); M.render(); };
  M.roomLink = async () => {
    const t = cur(); const txt = t ? `टिटवीवर एकत्र ऐकूया 🎧 "${t.title}" — टिटवी म्युझिक उघडा` : 'टिटवीवर एकत्र गाणी ऐकूया 🎧';
    try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) {}
    try { await navigator.clipboard.writeText(txt); toast('निमंत्रण कॉपी केलं ✓'); } catch (e) { toast(txt); }
  };
  M.roomInvite = () => { const t = cur(); if (!t) { toast('आधी गाणं निवडा'); return; } const r = room(); const at = Math.floor(M.el().currentTime); if (r.chat) M.sendSong(r.chat, t.id, at, 'together'); else M.shareTo(t.id, at, 'together'); };
  V.together = () => {
    const r = room(); const t = cur(); const R2 = r.reacts;
    return `<div class="mu-pg teal">
      ${M.head('मित्रांसोबत ऐका', 'एकाच वेळी, एकच गाणं', 'm_groupl', M.playing() ? '<span class="mu-live"><i></i>लाईव्ह</span>' : '')}
      <div class="mu-room"><div class="h">${I('group', 40)}<span><b>${esc(r.name)}</b><small>${r.chat ? 'निमंत्रण या चॅटमध्ये जाईल' : 'ग्रुप निवडा'}</small></span><button class="mu-pillb" onclick="MU.roomPick()">${I('b_edit', 20)}बदला</button></div>
        ${t ? `<div class="mu-roomnow"><img src="${esc(cover(t))}" alt=""><span><b>${esc(t.title)}</b><small>${I('b_check', 15)}निमंत्रणातील वेळेपासून सगळ्यांकडे वाजेल</small><i class="mu-minibar"><i data-mu-prog></i></i></span><button class="mu-ib" data-mu-pp="w" data-s="46" onclick="MU.toggle()" aria-label="थांबवा/वाजवा">${I(M.el().paused ? 'b_playw' : 'b_pausew', 46)}</button></div>` : `<button class="mu-roomnow" onclick="MU.go('search')">${I('b_search', 40)}<span><b>गाणं निवडा</b><small>मग मित्रांना बोलवा</small></span></button>`}</div>
      <div class="mu-reacts">${[['heart', 'b_heart'], ['flame', 'flame'], ['star', 'b_star'], ['diya', 'm_diya']].map(([k, ill]) => `<button onclick="MU.react('${k}',this)" aria-label="${k} प्रतिक्रिया">${I(ill, 30)}<b>${MR(R2[k] || 0)}</b></button>`).join('')}</div>
      ${M.sec('m_queue', 'ग्रुप रांग — मत द्या', `<button class="mu-all" onclick="MU.suggAdd()">${I('b_plus', 16)}हे गाणं सुचवा</button>`)}
      ${r.sugg.length ? `<div class="mu-cards">${r.sugg.slice(0, 5).map((s, i) => `<div class="mu-row card" onclick="MU.play(MU.reg(MU.D.room.sugg[${i}].t)&&MU.D.room.sugg[${i}].t)"><img class="mu-cv sm" src="${esc(cover(s.t))}" alt=""><div class="mu-rt"><b>${esc(s.t.title)}</b><small>${esc(s.by)}ने सुचवलं</small></div><button class="mu-vote ${s.mine ? 'on' : ''}" onclick="event.stopPropagation();MU.vote(${i})" aria-label="मत द्या">${I('b_star', 22)}${MR(s.votes)}</button></div>`).join('')}</div>` : '<div class="mu-hint">गाणं वाजवताना “हे गाणं सुचवा” दाबा — सगळे मिळून मत देतील</div>'}
      <div class="mu-roomchat">${r.msgs.slice(-3).map((m) => `<div><span class="mu-av sm">${esc(m.by.slice(0, 2))}</span><span><b>${esc(m.by)}:</b> ${esc(m.text)}</span></div>`).join('')}
        <form class="mu-roomin" onsubmit="MU.roomMsg(event)"><input id="muRoomIn" class="mu-in0" placeholder="ग्रुपला मेसेज लिहा…" autocomplete="off"><button class="mu-ib" type="button" onclick="MU.voice((x)=>{const i=document.getElementById('muRoomIn');if(i)i.value=x;})" aria-label="बोलून लिहा">${I('mic', 26)}</button><button class="mu-send" type="submit" aria-label="पाठवा">${I('b_share', 24)}</button></form></div>
      <div class="mu-hint sm">मित्रांच्या फोनवर लाईव्ह जोडणी टिटवी सर्व्हर जोडल्यावर सुरू होईल. आत्ता निमंत्रण कार्ड चॅटमध्ये जातं — त्यावरून मित्र त्याच वेळेपासून ऐकतात.</div>
      <div class="mu-fixbot two"><button onclick="MU.roomLink()">${I('b_link', 28)}लिंक</button><button class="hl teal" onclick="MU.roomInvite()">${I('chat', 32)}ग्रुपमध्ये बोलवा</button></div>
    </div>`;
  };
})();

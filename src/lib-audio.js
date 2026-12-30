// टिटवी लायब्ररी — ऑडिओ हब: ऑडिओबुक्स, व्हॉईस नोट्स, लेक्चर्स, सराव • वेव्हफॉर्म, स्पीड, ±१०से., स्लीप टायमर,
// टाइम-स्टॅम्प बुकमार्क, आपोआप अध्याय (शांततेवरून), वेळेवर नोट (व्हॉईस-टू-नोट), लॉक स्क्रीन नियंत्रणे
(function () {
  const TL = window.TL; if (!TL) return;
  const { D, S, esc, MR, toast, I, ic, save, uid } = TL;
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const A = new Audio(); A.preload = 'metadata';
  const AU = { id: '', sleepEnd: 0, sleepCh: false, lastSave: 0 };
  const fmtT = (s) => { s = Math.max(0, Math.round(s || 0)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? MR(h) + ':' + MR(String(m).padStart(2, '0')) : MR(m)) + ':' + MR(String(x).padStart(2, '0')); };
  const cur = () => TL.byId(AU.id);
  const SUBS = [['all', 'सर्व', ''], ['audiobook', 'ऑडिओबुक्स', 'music'], ['voice', 'व्हॉईस नोट्स', 'mic'], ['lecture', 'लेक्चर्स', 'ebook'], ['practice', 'सराव', 'target']];

  async function playAudio(it, at) {
    if (!it || !it.mediaId) return;
    if (AU.id !== it.id || !A.src) { const u = await TL.media().url(it.mediaId); if (!u) { toast('ऑडिओ फाइल सापडली नाही'); return; } AU.id = it.id; A.src = u; A.currentTime = 0; await new Promise((r) => { A.onloadedmetadata = r; setTimeout(r, 1500); }); if (A.duration && isFinite(A.duration)) { it.audio.dur = A.duration; save(); } A.currentTime = at != null ? at : (it.audio.pos > 3 && it.audio.pos < (it.audio.dur || 9e9) - 3 ? it.audio.pos : 0); }
    else if (at != null) A.currentTime = at;
    A.playbackRate = it.audio.speed || 1;
    A.play().catch(() => {}); it.opened = Date.now(); save();
    try { if ('mediaSession' in navigator) { navigator.mediaSession.metadata = new MediaMetadata({ title: it.title, artist: 'टिटवी लायब्ररी', artwork: [{ src: './img/lib/music.webp', sizes: '192x192', type: 'image/webp' }] }); navigator.mediaSession.setActionHandler('play', () => A.play()); navigator.mediaSession.setActionHandler('pause', () => A.pause()); navigator.mediaSession.setActionHandler('seekbackward', () => skip(-10)); navigator.mediaSession.setActionHandler('seekforward', () => skip(10)); } } catch (e) {}
    if (!it.audio.peaks && !D.set.lowRam) setTimeout(() => peaks(it), 400);
    ui();
  }
  function skip(d) { A.currentTime = Math.max(0, Math.min((A.duration || 0) - 0.5, A.currentTime + d)); ui(); }
  A.addEventListener('timeupdate', () => {
    const it = cur(); if (!it) return;
    it.audio.pos = A.currentTime; if (Date.now() - AU.lastSave > 5000) { AU.lastSave = Date.now(); save(); }
    if (AU.sleepEnd && Date.now() >= AU.sleepEnd) { A.pause(); AU.sleepEnd = 0; toast('स्लीप टायमर — ऑडिओ थांबवला 🌙'); }
    if (AU.sleepCh) { const ch = chapters(it); const nx = ch.find((c) => c.t > (AU.chStart || 0) + 1); if (nx && A.currentTime >= nx.t) { A.pause(); AU.sleepCh = false; toast('अध्याय संपला — ऑडिओ थांबवला 🌙'); } }
    tick();
  });
  A.addEventListener('play', ui); A.addEventListener('pause', () => { const it = cur(); if (it) { it.audio.pos = A.currentTime; save(); } ui(); });
  A.addEventListener('ended', () => { const it = cur(); if (it) { it.audio.pos = 0; it.audio.done = true; save(); } ui(); });
  function tick() {
    const it = cur(); if (!it) return; const d = A.duration || it.audio.dur || 1; const p = A.currentTime / d;
    const c = document.getElementById('lbACur'); if (c) c.style.left = (p * 100) + '%';
    const t = document.getElementById('lbATime'); if (t) t.textContent = fmtT(A.currentTime);
    const pb = document.getElementById('lbAPB'); if (pb) pb.style.width = (p * 100) + '%';
    document.querySelectorAll('#lbWave i').forEach((b, i, all) => b.classList.toggle('on', i / all.length <= p));
    const nowCh = document.querySelector('.lb-chap.now'); const ch = chapters(it); let k = -1; ch.forEach((x, i) => { if (x.t <= A.currentTime + 0.5) k = i; });
    if (nowCh && +nowCh.dataset.i !== k) TL.S.view === 'player' && TL.render();
  }
  function ui() { if (TL.S.view === 'audio' || TL.S.view === 'player') { const v = document.getElementById('mainView'); const sc = v ? v.scrollTop : 0; TL.render(); if (v) v.scrollTop = sc; } }

  // वेव्हफॉर्म + आपोआप अध्याय (शांततेच्या जागा)
  async function peaks(it) {
    if (it.audio.peaks || (it.size || 0) > 25 * 1048576) return;
    try {
      const b = await TL.media().get(it.mediaId); if (!b) return;
      const AC = window.OfflineAudioContext || window.webkitOfflineAudioContext || window.AudioContext; const ac = new (window.AudioContext || window.webkitAudioContext)();
      const buf = await ac.decodeAudioData(await b.arrayBuffer()); const ch = buf.getChannelData(0); const N = 60, M = 400;
      const fine = new Float32Array(M); const step = Math.floor(ch.length / M);
      for (let i = 0; i < M; i++) { let s = 0; for (let j = i * step; j < (i + 1) * step; j += 64) s += ch[j] * ch[j]; fine[i] = Math.sqrt(s / (step / 64)); }
      const mx = Math.max(...fine) || 1; const pk = []; for (let i = 0; i < N; i++) { let m = 0; for (let j = Math.floor(i * M / N); j < Math.floor((i + 1) * M / N); j++) m = Math.max(m, fine[j]); pk.push(+(m / mx).toFixed(2)); }
      it.audio.peaks = pk; it.audio.dur = it.audio.dur || buf.duration;
      const binSec = buf.duration / M; const auto = []; let run = 0;
      for (let i = 0; i < M; i++) { if (fine[i] < mx * 0.06) run++; else { if (run * binSec >= 1.2 && i * binSec > 20 && (!auto.length || i * binSec - auto[auto.length - 1].t > 60)) auto.push({ t: Math.round(i * binSec), title: 'भाग ' + MR(auto.length + 2) }); run = 0; } }
      it.audio.auto = auto.slice(0, 14); save(); try { ac.close(); } catch (e) {} ui(); void AC;
    } catch (e) {}
  }
  function chapters(it) {
    const a = it.audio; const own = (a.chapters || []).map((c) => Object.assign({ own: 1 }, c));
    const marks = (a.marks || []).map((m) => ({ t: m.t, title: m.label || 'बुकमार्क', mark: 1 }));
    const auto = own.length ? [] : (a.auto || []);
    const all = [{ t: 0, title: 'सुरुवात' }].concat(own, auto, marks).sort((x, y) => x.t - y.t);
    return all.filter((c, i) => i === 0 || Math.abs(c.t - all[i - 1].t) > 1 || c.mark);
  }

  // ---------- १०. ऑडिओ हब ----------
  function audioView() {
    const all = D.items.filter((x) => x.kind === 'audio' && (!x.private || S.unlocked));
    const f = S.audSub || 'all'; const list = all.filter((x) => f === 'all' || x.audio.sub === f).sort((a, b) => (b.opened || b.added) - (a.opened || a.added));
    const it = cur() || list[0];
    let card = '';
    if (it) {
      const a = it.audio; const d = A.src && AU.id === it.id ? (A.duration || a.dur) : a.dur; const pos = AU.id === it.id ? A.currentTime : a.pos; const p = d ? pos / d : 0; const playing = AU.id === it.id && !A.paused;
      const pk = a.peaks || [10, 18, 26, 14, 32, 22, 40, 28, 18, 36, 48, 30, 22, 44, 18, 30, 46, 34, 20, 32, 44, 26, 16, 36, 22, 30, 14, 24, 34, 18, 28, 12, 22, 30, 16, 10].map((v) => v / 48);
      card = `<div class="lb-now dark"><div class="lb-nowh">${it.cover ? `<img class="lb-acov" src="${it.cover}" alt="">` : `<span class="lb-acov">${I(a.sub === 'voice' ? 'mic' : 'music', 64)}</span>`}<div><small class="lb-live">${playing ? 'आता सुरू आहे' : 'शेवटचं ऐकलेलं'} • ${({ audiobook: 'ऑडिओबुक', voice: 'व्हॉईस नोट', lecture: 'लेक्चर', practice: 'सराव' })[a.sub] || 'ऑडिओ'}</small><b>${U(it.title)}</b><span class="lb-off d">${ic('check', 12)} ऑफलाइन</span></div><button class="lb-dots w" onclick="TL.itemMenu('${it.id}')" aria-label="पर्याय">${ic('more', 18)}</button></div>
        <div class="lb-wave" id="lbWave" onclick="TL.waveSeek(event,this)" role="slider" aria-label="ऑडिओ प्रगती" aria-valuenow="${Math.round(p * 100)}">${pk.map((v, i) => `<i class="${i / pk.length <= p ? 'on' : ''}" style="height:${Math.max(6, Math.round(v * 52))}px"></i>`).join('')}<span id="lbACur" style="left:${p * 100}%"></span></div>
        <div class="lb-atimes"><span id="lbATime">${fmtT(pos)}</span><span class="lb-amarks">${(a.marks || []).slice(0, 3).map((m) => `<button onclick="TL.aSeek(${m.t})">${I('bmk', 14)}${fmtT(m.t)}</button>`).join('')}</span><span>${fmtT(d)}</span></div>
        <div class="lb-actl"><button class="lb-aspd" onclick="TL.aSpeed()">${MR(a.speed || 1)}x</button><button class="lb-ab" onclick="TL.aSkip(-10)" aria-label="१० सेकंद मागे">${ic('back', 22, 'style="transform:rotate(-45deg)"')}<small>१०</small></button><button class="lb-aplay" onclick="TL.aToggle('${it.id}')" aria-label="${playing ? 'थांबवा' : 'वाजवा'}">${ic(playing ? 'pause' : 'play', 26)}</button><button class="lb-ab" onclick="TL.aSkip(10)" aria-label="१० सेकंद पुढे">${ic('back', 22, 'style="transform:rotate(225deg)"')}<small>१०</small></button><button class="lb-aspd" onclick="TL.aSleep()">🌙 ${AU.sleepEnd ? MR(Math.max(1, Math.round((AU.sleepEnd - Date.now()) / 60000))) + ' मि.' : AU.sleepCh ? 'अध्याय' : 'बंद'}</button></div>
        <div class="lb-arow"><button class="lb-ap hl" onclick="TL.aPlayer('${it.id}')">${I('ai', 20)}व्हॉईस-टू-नोट</button><button class="lb-ap" onclick="TL.aMark()">${I('bmk', 20)}बुकमार्क</button><button class="lb-ap" onclick="TL.share({item:TL.byId('${it.id}')})">${I('chat', 20)}शेअर</button></div></div>`;
    }
    return `<div class="lb-pg">${TL.head('ऑडिओ व व्हॉईस नोट्स', MR(all.length) + ' ऑडिओ • सगळे ऑफलाइन', 'music', `<button class="lb-circ dk" onclick="TL.recordVoice()" aria-label="व्हॉईस नोट रेकॉर्ड">${ic('mic', 19)}</button><button class="lb-grad lb-add" onclick="TL.addKind('audio')">${ic('plus', 15)}जोडा</button>`)}
      <div class="lb-chips">${SUBS.map(([k, l, ill]) => TL.chip(f === k, l, `TL.audSub('${k}')`, ill)).join('')}</div>
      ${card || TL.empty('music', 'अजून ऑडिओ नाही', 'लेक्चर्स, ऑडिओबुक्स किंवा स्वतःची व्हॉईस नोट जोडा. पुस्तकही "ऐकत वाचा" ने ऐकता येतं.', `<button class="lb-grad lb-pbtn" onclick="TL.addKind('audio')">${ic('plus', 16)} ऑडिओ जोडा</button>`)}
      ${list.filter((x) => x !== it).length ? `<div class="lb-sec">${I('hour', 22)}<b>पुढे ऐकायचं</b><small>स्क्रीन बंद असतानाही वाजू शकतं</small></div><div class="lb-alist">${list.filter((x) => x !== it).map((x) => `<div class="lb-ai"><span class="lb-aic">${I(x.audio.sub === 'voice' ? 'mic' : x.audio.sub === 'practice' ? 'target' : x.audio.sub === 'audiobook' ? 'music' : x.cat === 'शेती' ? 'sprout' : 'ebook', 38)}</span><button class="lb-aim" onclick="TL.open('${x.id}')"><b>${U(x.title)}</b><small>${({ audiobook: 'ऑडिओबुक', voice: 'व्हॉईस नोट', lecture: 'लेक्चर', practice: 'सराव' })[x.audio.sub]} • ${fmtT(x.audio.dur)}${x.audio.pos > 5 && !x.audio.done ? ' • ' + fmtT(x.audio.pos) + ' पासून' : x.audio.done ? ' • ऐकलं ✓' : ''}</small></button><button class="lb-aplaysm" onclick="TL.aToggle('${x.id}')" aria-label="वाजवा">${ic('play', 13)}</button><button class="lb-dots w" onclick="TL.itemMenu('${x.id}')" aria-label="पर्याय">${ic('more', 16)}</button></div>`).join('')}</div>` : ''}</div>`;
  }

  // ---------- ११. चॅप्टर जंप व व्हॉईस-टू-नोट ----------
  function playerView() {
    const it = TL.byId(S.playerId) || cur(); if (!it) return audioView();
    const a = it.audio; const d = a.dur || A.duration || 1; const pos = AU.id === it.id ? A.currentTime : a.pos; const playing = AU.id === it.id && !A.paused;
    const ch = chapters(it); let k = -1; ch.forEach((x, i) => { if (x.t <= pos + 0.5) k = i; });
    const notes = D.notes.filter((n) => n.itemId === it.id && n.type === 'anote').sort((x, y) => x.t - y.t);
    return `<div class="lb-pg"><div class="lb-top mini"><button class="lb-circ dk" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button><span class="lb-acov sm">${I(a.sub === 'voice' ? 'mic' : 'music', 40)}</span><div class="lb-tt"><h1>${U(it.title)}</h1><i class="lb-bar dk"><i id="lbAPB" style="width:${pos / d * 100}%"></i></i></div><button class="lb-aplay sm" onclick="TL.aToggle('${it.id}')" aria-label="${playing ? 'थांबवा' : 'वाजवा'}">${ic(playing ? 'pause' : 'play', 18)}</button></div>
      <div class="lb-sec">${I('ebook', 24)}<b>अध्याय — टॅप करून थेट उडी</b>${a.auto && a.auto.length && !(a.chapters || []).length ? '<em class="lb-autob">आपोआप ओळखले</em>' : ''}</div>
      <div class="lb-chaps">${ch.map((c, i) => `<button class="lb-chap ${i === k ? 'now' : ''}" data-i="${i}" onclick="TL.aSeek(${c.t})"><span class="t">${fmtT(c.t)}</span><span class="n">${U(c.title)}</span>${i === k ? '<span class="eq"><i></i><i></i><i></i></span>' : c.mark ? '<em>बुकमार्क</em>' : i < k ? ic('check', 16, 'style="color:#6ee7b7"') : ic('chev', 16, 'style="color:#8b84a8"')}</button>`).join('')}</div>
      <div class="lb-row pad"><button class="lb-pill dk" onclick="TL.aChapter()">${ic('plus', 14)} इथे अध्याय (${fmtT(pos)})</button>${(a.chapters || []).length ? '<button class="lb-pill dk" onclick="TL.aChClear()">माझे अध्याय काढा</button>' : ''}</div>
      <div class="lb-sec">${I('ai', 24)}<b>व्हॉईस-टू-नोट</b><small>ऐकलेलं → लिहिलेलं</small></div>
      <div class="lb-v2n"><small>या वेळेला नोट: <b>${fmtT(pos)}</b> • बोलून (🎤) किंवा लिहून</small><textarea id="lbV2N" class="lb-in" rows="3" placeholder="उदा. खेलरत्न पुरस्कार — ४ खेळाडू, नावं लक्षात ठेवा"></textarea>
        <div class="lb-row"><button class="lb-pill" onclick="TL.dictate('lbV2N')">${I('mic', 20)}बोलून</button><button class="lb-pill" onclick="TL.v2nCard()">${I('target', 20)}फ्लॅशकार्ड</button><button class="lb-grad lb-pbtn" onclick="TL.v2nSave()">${I('note', 20)}नोट जतन</button></div></div>
      ${notes.length ? `<div class="lb-ncs">${notes.map((n) => `<button class="lb-anote" onclick="TL.aSeek(${n.t})"><span>${fmtT(n.t)}</span><b>${U(n.text)}</b></button>`).join('')}</div>` : ''}
      <div class="lb-darkhint ok">${ic('check', 18)}<span>नोटवर टॅप केल्यावर ऑडिओ त्याच वेळेपासून वाजेल</span></div></div>`;
  }

  TL.V.audio = audioView; TL.V.player = playerView;
  // वेव्हफॉर्म व लांबी — ऑडिओ पाहताच मागे काढा (वाजवायची वाट न पाहता)
  const pkDone = new Set();
  const scanPeaks = () => { if (D.set.lowRam) return; D.items.filter((x) => x.kind === 'audio' && x.audio && !x.audio.peaks && !pkDone.has(x.id)).slice(0, 3).forEach((x, i) => { pkDone.add(x.id); setTimeout(() => peaks(x), 300 + i * 900); }); };
  TL.after = TL.after || {}; TL.after.audio = scanPeaks; TL.after.player = scanPeaks;
  Object.assign(TL, {
    playAudio, fmtT,
    audSub: (k) => { S.audSub = k; TL.render(); },
    aToggle: (id) => { const it = TL.byId(id); if (!it) return; if (AU.id === id && A.src && !A.paused) { A.pause(); return; } playAudio(it); },
    aSkip: skip, aSeek: (t) => { const it = TL.byId(S.view === 'player' ? S.playerId : AU.id) || cur(); if (!it) return; playAudio(it, t); },
    waveSeek: (e, el) => { const r = el.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); const it = cur() || TL.byId((D.items.find((x) => x.kind === 'audio') || {}).id); if (!it) return; playAudio(it, p * (A.duration || it.audio.dur || 0)); },
    aSpeed: () => { const it = cur(); if (!it) return; const r = [0.8, 1, 1.25, 1.5, 2]; it.audio.speed = r[(r.indexOf(it.audio.speed || 1) + 1) % r.length]; A.playbackRate = it.audio.speed; save(); ui(); },
    aSleep: () => TL.menu('स्लीप टायमर', [['बंद', 0], ['१५ मिनिटं', 15], ['३० मिनिटं', 30], ['४५ मिनिटं', 45], ['हा अध्याय संपल्यावर', -1]].map(([l, m]) => ({ label: l, ill: 'hour', fn: () => { AU.sleepEnd = m > 0 ? Date.now() + m * 60000 : 0; AU.sleepCh = m === -1; AU.chStart = A.currentTime; ui(); toast(m ? '🌙 स्लीप टायमर लावला' : 'स्लीप टायमर बंद'); } }))),
    aMark: async () => { const it = cur(); if (!it) { toast('आधी ऑडिओ वाजवा'); return; } const l = (await window.titviPrompt('बुकमार्कचं नाव (' + fmtT(A.currentTime) + '):', 'महत्त्वाचा मुद्दा')); if (l === null) return; it.audio.marks = it.audio.marks || []; it.audio.marks.push({ t: Math.round(A.currentTime), label: l.trim() || 'बुकमार्क' }); save(); ui(); toast('टाइम-स्टॅम्प बुकमार्क ✓'); },
    aPlayer: (id) => { S.playerId = id; const it = TL.byId(id); if (it && AU.id !== id) playAudio(it); TL.go('player'); },
    aChapter: async () => { const it = TL.byId(S.playerId); if (!it) return; const t = (await window.titviPrompt('अध्यायाचं नाव (' + fmtT(A.currentTime || it.audio.pos) + '):')); if (!t) return; it.audio.chapters = it.audio.chapters || []; it.audio.chapters.push({ t: Math.round(AU.id === it.id ? A.currentTime : it.audio.pos), title: t.trim() }); save(); TL.render(); },
    aChClear: async () => { const it = TL.byId(S.playerId); if (it && (await window.titviConfirm('तुम्ही जोडलेले अध्याय काढायचे?'))) { it.audio.chapters = []; save(); TL.render(); } },
    v2nSave: () => { const it = TL.byId(S.playerId); const v = (document.getElementById('lbV2N') || {}).value || ''; if (!it || !v.trim()) { toast('आधी नोट लिहा किंवा बोला'); return; } D.notes.push({ id: uid('n'), itemId: it.id, type: 'anote', t: Math.round(AU.id === it.id ? A.currentTime : it.audio.pos), text: v.trim(), time: Date.now() }); TL.logAdd({ notes: 1 }); save(); toast('नोट जतन ✓ — या वेळेशी जोडली'); TL.render(); },
    v2nCard: () => { const v = (document.getElementById('lbV2N') || {}).value || ''; if (!v.trim()) { toast('आधी नोट लिहा'); return; } TL.cardFrom(v.trim()); },
    seekNote: (id) => { const n = D.notes.find((x) => x.id === id); const it = n && TL.byId(n.itemId); if (!it) return; S.playerId = it.id; playAudio(it, n.t); TL.go('player'); }
  });
})();

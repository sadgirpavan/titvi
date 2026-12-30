// टिटवी लायब्ररी — नोट्स व हायलाइट्स, चुकलेले प्रश्न, ऑटो-रिविजन फ्लॅशकार्ड्स, वाचन फोकस टायमर व स्ट्रीक
(function () {
  const TL = window.TL; if (!TL) return;
  const { D, S, esc, MR, toast, I, ic, save, uid, dayKey } = TL;
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const DAY = 864e5;

  // ---------- ७. नोट्स ----------
  function notesView() {
    const it = S.notesItem ? TL.byId(S.notesItem) : null;
    const all = D.notes.filter((n) => (!it || n.itemId === it.id) && (!TL.byId(n.itemId) || !TL.byId(n.itemId).private || S.unlocked)).sort((a, b) => b.time - a.time);
    const f = S.noteChip || 'all';
    const kinds = { all: () => true, highlight: (n) => n.type === 'highlight', note: (n) => n.type === 'highlight' && n.note, voice: (n) => n.type === 'voice', mistake: (n) => n.type === 'mistake', bookmark: (n) => n.type === 'bookmark' };
    const list = all.filter(kinds[f]);
    const cnt = (k) => all.filter(kinds[k]).length;
    const src = (n) => { const b = TL.byId(n.itemId); return (it ? '' : (b ? esc(b.title) + ' • ' : '')) + (n.page ? 'पान ' + MR(n.page) + ' • ' : '') + TL.ago(n.time); };
    const card = (n) => {
      if (n.type === 'mistake') return `<div class="lb-nc bad"><div class="h">${I('target', 20)}<b>चुकलेला प्रश्न</b><span>${src(n)}</span>${n.times > 1 ? `<em>${MR(n.times)} वेळा चुकला</em>` : ''}</div><div class="lb-nq">${U(n.q)}</div><div class="lb-nans"><span class="bad">तुमचं: ${esc(n.mine || '—')} ✗</span><span class="ok">बरोबर: ${esc(n.opts ? n.opts[n.correct] : '')} ✓</span></div><div class="lb-row">${n.page && TL.byId(n.itemId) ? `<button class="lb-pill" onclick="TL.open('${n.itemId}',${n.page})">पान ${MR(n.page)} वर जा</button>` : ''}<button class="lb-pill on" onclick="TL.redoMistakes('${n.itemId}')">पुन्हा सराव करा</button><button class="lb-x3" onclick="TL.noteDel('${n.id}')" aria-label="काढा">${ic('x', 14)}</button></div></div>`;
      if (n.type === 'voice') return `<div class="lb-nc"><div class="h">${I('mic', 20)}<b>व्हॉईस नोट</b><span>${src(n)}</span></div><div class="lb-vrow"><button class="lb-vplay" onclick="TL.playNote('${n.id}',this)" aria-label="ऐका">${ic('play', 14)}</button><span class="lb-vw">${[8, 16, 22, 12, 20, 26, 14, 18, 10, 22, 12, 8, 16, 20].map((h) => `<i style="height:${h}px"></i>`).join('')}</span><small>${MR(Math.floor((n.dur || 0) / 60))}:${MR(String(Math.round((n.dur || 0) % 60)).padStart(2, '0'))}</small></div>${n.text ? `<div class="lb-nsub">“${esc(n.text.slice(0, 160))}”</div>` : ''}<div class="lb-row"><button class="lb-pill" onclick="TL.open('${n.itemId}',${n.page || 1})">पानावर जा</button><button class="lb-x3" onclick="TL.noteDel('${n.id}')" aria-label="काढा">${ic('x', 14)}</button></div></div>`;
      if (n.type === 'bookmark') return `<div class="lb-nc"><div class="h">${I('bmk', 20)}<b>बुकमार्क</b><span>${src(n)}</span></div><div class="lb-row"><button class="lb-pill on" onclick="TL.open('${n.itemId}',${n.page})">पान ${MR(n.page)} उघडा</button><button class="lb-x3" onclick="TL.noteDel('${n.id}')" aria-label="काढा">${ic('x', 14)}</button></div></div>`;
      if (n.type === 'anote') return `<div class="lb-nc"><div class="h">${I('music', 20)}<b>ऑडिओ नोट</b><span>${esc((TL.byId(n.itemId) || {}).title || '')} • ${TL.fmtT ? TL.fmtT(n.t) : ''}</span></div><div class="lb-nsub">${U(n.text)}</div><div class="lb-row"><button class="lb-pill" onclick="TL.seekNote('${n.id}')">या वेळेवर ऐका</button><button class="lb-x3" onclick="TL.noteDel('${n.id}')" aria-label="काढा">${ic('x', 14)}</button></div></div>`;
      return `<div class="lb-nc"><div class="h">${I('note', 20)}<b>हायलाइट</b><span>${src(n)}</span><button class="lb-icb" onclick="TL.noteLink('${n.id}')" aria-label="परिच्छेदाची लिंक">${I('link', 22)}</button></div><div class="lb-nhl"><span>${U(n.text)}</span></div>${n.note ? `<div class="lb-nsub">नोट: ${esc(n.note)}</div>` : ''}<div class="lb-row"><button class="lb-pill" onclick="TL.open('${n.itemId}',${n.page || 1})">पान ${MR(n.page || 1)} वर जा</button><button class="lb-pill" onclick="TL.noteEdit('${n.id}')">नोट ${n.note ? 'बदला' : 'जोडा'}</button><button class="lb-pill" onclick="TL.cardFrom(${JSON.stringify(n.text).replace(/"/g, '&quot;')})">फ्लॅशकार्ड</button><button class="lb-x3" onclick="TL.noteDel('${n.id}')" aria-label="काढा">${ic('x', 14)}</button></div></div>`;
    };
    const chips = [['all', 'सगळे', ''], ['highlight', 'हायलाइट्स', 'note'], ['note', 'नोट्स', 'pdf'], ['voice', 'व्हॉईस', 'mic'], ['mistake', 'चुकलेले', 'target'], ['bookmark', 'बुकमार्क', 'bmk']];
    return `<div class="lb-pg"><div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button>${it ? TL.cover(it, 30, 44) : I('note', 38)}<div class="lb-tt"><h1>माझ्या नोट्स</h1><small>${it ? esc(it.title) + ' • ' : ''}${MR(all.length)} गोष्टी</small></div><button class="lb-pill" onclick="TL.notesTxt()">${I('pdf', 22)}TXT</button></div>
      <div class="lb-chips">${chips.map(([k, l, ill]) => TL.chip(f === k, l + ' ' + MR(cnt(k)), `TL.noteChip('${k}')`, ill)).join('')}</div>
      ${list.length ? `<div class="lb-ncs">${list.slice(0, 120).map(card).join('')}</div>` : TL.empty('note', 'अजून नोट्स नाहीत', 'पुस्तक "मजकूर" मोडमध्ये उघडा, ओळ निवडा आणि हायलाइट, व्हॉईस नोट किंवा फ्लॅशकार्ड बनवा. सराव प्रश्नांतले चुकलेले इथे जमा होतात.')}
      <div class="lb-darkhint">${I('link', 30)}<span>परिच्छेदाच्या 🔗 ने लिंक कॉपी करा, चॅटमध्ये पाठवल्यावर मित्राला पुस्तक, पान व ओळ दिसते</span></div></div>`;
  }
  let noteAudio = null;
  async function playNote(id, btn) {
    const n = D.notes.find((x) => x.id === id); if (!n) return;
    if (noteAudio) { noteAudio.pause(); noteAudio = null; document.querySelectorAll('.lb-vplay.on').forEach((b) => { b.classList.remove('on'); b.innerHTML = ic('play', 14); }); if (btn && btn.dataset.on) { delete btn.dataset.on; return; } }
    const u = await TL.media().url(n.mediaId); if (!u) { toast('ऑडिओ सापडला नाही'); return; }
    noteAudio = new Audio(u); noteAudio.play().catch(() => {}); if (btn) { btn.classList.add('on'); btn.dataset.on = 1; btn.innerHTML = ic('pause', 14); }
    noteAudio.onended = () => { if (btn) { btn.classList.remove('on'); delete btn.dataset.on; btn.innerHTML = ic('play', 14); } noteAudio = null; };
  }
  function notesTxt() {
    const it = S.notesItem ? TL.byId(S.notesItem) : null;
    const list = D.notes.filter((n) => (!it || n.itemId === it.id) && n.type !== 'bookmark');
    const t = list.map((n) => `[${(TL.byId(n.itemId) || {}).title || ''}${n.page ? ' • पान ' + n.page : ''}] ${n.type === 'mistake' ? 'प्रश्न: ' + n.q + ' | बरोबर: ' + (n.opts ? n.opts[n.correct] : '') : n.text || ''}${n.note ? '\n  नोट: ' + n.note : ''}`).join('\n\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t || 'नोट्स नाहीत'], { type: 'text/plain' })); a.download = (it ? it.title : 'titvi') + ' नोट्स.txt'; a.click(); toast('TXT फाइल सेव्ह होत आहे ✓');
  }
  function redoMistakes(itemId) {
    const ms = D.notes.filter((n) => n.type === 'mistake' && (!itemId || n.itemId === itemId));
    if (!ms.length) return;
    TL.quiz(ms.map((m) => ({ q: m.q, opts: m.opts, correct: m.correct, page: m.page })), TL.byId(itemId), 0, 'चुकलेले प्रश्न, पुन्हा');
  }

  // ---------- ८. फ्लॅशकार्ड्स ----------
  function dueCards() { const now = Date.now(); return D.cards.filter((c) => (c.due || 0) <= now).sort((a, b) => (a.reps || 0) - (b.reps || 0) || a.due - b.due); }
  function cardsView() {
    if (!S.cardT0) S.cardT0 = Date.now();
    const due = S.cardAll ? D.cards.slice() : dueCards(); const c = due[0];
    const today = (D.log[dayKey()] || {}).cards || 0; const goal = D.set.goalCards || 15; const pct = Math.min(100, Math.round(today / goal * 100));
    const again = due.filter((x) => x.bad && x.ivl === 0).length, newer = due.filter((x) => !x.reps).length, rest = due.length - again - newer;
    const ok = D.cards.reduce((a, x) => a + (x.ok || 0), 0), bad = D.cards.reduce((a, x) => a + (x.bad || 0), 0);
    const it = c && c.itemId ? TL.byId(c.itemId) : null;
    const next = D.cards.filter((x) => x.due > Date.now()).sort((a, b) => a.due - b.due)[0];
    const body = !D.cards.length ? TL.empty('target', 'अजून फ्लॅशकार्ड्स नाहीत', 'पुस्तकातली ओळ निवडा → "फ्लॅशकार्ड", किंवा खालचं बटण दाबून स्वतः कार्ड बनवा. टिटवी योग्य दिवशी पुन्हा विचारेल.', `<button class="lb-grad lb-pbtn" onclick="TL.cardFrom('')">${ic('plus', 16)} नवीन कार्ड</button>`)
      : !c ? `<div class="lb-empty">${I('flame', 84)}<b>आजचं रिविजन पूर्ण 🎉</b><small>${next ? 'पुढचं कार्ड ' + new Date(next.due).toLocaleDateString(window.titviLoc(), { day: 'numeric', month: 'short' }) + ' ला' : ''}</small><button class="lb-pill on" onclick="TL.cardAll()">तरीही सगळ्यांचा सराव करा</button></div>`
        : `<div class="lb-fstack"><i></i><i></i><div class="lb-fcard ${S.cardFlip ? 'flip' : ''}" onclick="TL.cardFlip()"><div class="h"><span class="g">${esc(c.tag || 'व्याख्या व नियम')}</span>${it ? `<span class="o">${esc(it.title.slice(0, 22))}${c.page ? ' • पान ' + MR(c.page) : ''}</span>` : ''}</div>
          <div class="m"><span class="lb-fill">${I('ebook', 88)}</span><small>कार्ड ${MR(Math.min(today + 1, today + due.length))} • ${MR(due.length)} बाकी</small><b class="q">${esc(S.cardFlip ? c.a : c.q)}</b>${S.cardFlip ? `<small class="qa">प्रश्न: ${esc(c.q.slice(0, 90))}</small>` : ''}</div>
          <button class="lb-flipb" onclick="event.stopPropagation();TL.cardFlip()">${ic('back', 16, 'style="transform:rotate(90deg)"')}${S.cardFlip ? 'प्रश्न पहा' : 'उत्तर पहा'}</button><small class="t">कार्डवर टॅप करून उलटा</small></div></div>
        <div class="lb-hint c">उत्तर किती आठवलं? पुढचं रिविजन ठरेल</div>
        <div class="lb-grades"><button class="g1" onclick="TL.grade(0)">कठीण<small>लगेच पुन्हा</small></button><button class="g2" onclick="TL.grade(1)">ठीक<small>${MR(Math.max(3, Math.round((c.ivl || 0) * 2)))} दिवसांनी</small></button><button class="g3" onclick="TL.grade(2)">सोपे<small>${MR(Math.max(7, Math.round((c.ivl || 0) * 3)))} दिवसांनी</small></button></div>`;
    return `<div class="lb-pg"><div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button>${I('ai', 38)}<div class="lb-tt"><h1>आजचं रिविजन</h1><small>फ्लॅशकार्ड्स • अभ्यास सराव</small></div><span class="lb-streak">${I('flame', 20)}${MR(TL.streak())} दिवस</span><button class="lb-circ" onclick="TL.cardFrom('')" aria-label="नवीन कार्ड">${ic('plus', 20)}</button></div>
      ${D.cards.length ? `<div class="lb-goal"><div class="h"><b>आजचं ध्येय: ${MR(today)} / ${MR(goal)} कार्ड्स</b><span>${MR(pct)}%</span></div><i class="lb-bar big"><i style="width:${pct}%"></i></i><div class="lb-row"><span class="lb-mini r">पुन्हा: ${MR(again)}</span><span class="lb-mini y">आज देय: ${MR(rest)}</span><span class="lb-mini g">नवीन: ${MR(newer)}</span><button class="lb-link" onclick="TL.goalCards()">ध्येय बदला</button></div></div>` : ''}
      ${body}
      ${D.cards.length ? `<div class="lb-cfoot"><span>वेळ: ${MR(Math.round((Date.now() - S.cardT0) / 60000))} मि.</span><span>लक्षात राहिलेले: ${MR(ok + bad ? Math.round(ok / (ok + bad) * 100) : 0)}%</span>${it ? `<button class="lb-link" onclick="TL.open('${it.id}',${c.page || 1})">पुस्तकाशी जोडलेले</button>` : `<span>${MR(D.cards.length)} कार्ड्स</span>`}</div>` : ''}</div>`;
  }
  function grade(g) {
    const due = S.cardAll ? D.cards.slice() : dueCards(); const c = due[0]; if (!c) return;
    c.reps = (c.reps || 0) + 1;
    if (g === 0) { c.ivl = 0; c.bad = (c.bad || 0) + 1; c.due = Date.now() + 60000; }
    else { c.ok = (c.ok || 0) + 1; c.ivl = g === 1 ? Math.max(3, Math.round((c.ivl || 0) * 2)) : Math.max(7, Math.round((c.ivl || 0) * 3)); c.due = Date.now() + c.ivl * DAY; }
    if (S.cardAll) { D.cards.push(D.cards.splice(D.cards.indexOf(c), 1)[0]); }
    TL.logAdd({ cards: 1 }); S.cardFlip = false; save(); TL.render();
  }

  // ---------- ९. फोकस ----------
  const F = { dur: 25, end: 0, left: 25 * 60, run: false, brk: false, itemId: '', tm: null };
  function focusTick() {
    if (!F.run) return; F.left = Math.max(0, Math.round((F.end - Date.now()) / 1000));
    const t = document.getElementById('lbFT'); if (t) { t.textContent = MR(Math.floor(F.left / 60)) + ':' + MR(String(F.left % 60).padStart(2, '0')); const r = document.getElementById('lbFR'); if (r) r.setAttribute('stroke-dasharray', `${(540 * (1 - F.left / (F.dur * 60))).toFixed(0)} 540`); }
    if (F.left <= 0) {
      F.run = false; clearInterval(F.tm); if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 300]);
      try { const ac = new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(); o.frequency.value = 880; o.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.4); } catch (e) {}
      if (!F.brk) { TL.logAdd({ min: F.dur }); toast('🎉 ' + MR(F.dur) + ' मिनिटांचं फोकस सत्र पूर्ण! ५ मिनिटं विश्रांती घ्या'); F.brk = true; F.dur = 5; F.left = 300; } else { toast('विश्रांती संपली, पुन्हा वाचूया!'); F.brk = false; F.dur = 25; F.left = 1500; }
      if (TL.S.view === 'focus') TL.render();
    }
  }
  function focusStart(min, it) { if (min) { F.dur = min; F.left = min * 60; F.brk = false; } if (it) F.itemId = it.id; F.end = Date.now() + F.left * 1000; F.run = true; clearInterval(F.tm); F.tm = setInterval(focusTick, 1000); if (TL.S.view !== 'focus') { if (document.getElementById('libReader') && TL.closeReader) TL.closeReader(true); TL.go('focus'); } else TL.render(); }
  function focusView() {
    const it = (F.itemId && TL.byId(F.itemId)) || D.items.filter((x) => x.kind === 'book' && x.opened).sort((a, b) => b.opened - a.opened)[0];
    const now = new Date(); const y = now.getFullYear(), m = now.getMonth(); const days = new Date(y, m + 1, 0).getDate();
    let cells = '', read = 0;
    for (let d = 1; d <= days; d++) { const L = D.log[dayKey(new Date(y, m, d).getTime())]; const v = L ? (L.min || 0) + (L.cards || 0) / 3 : 0; if (v > 0) read++; const lv = v === 0 ? 0 : v < 10 ? 1 : v < 25 ? 2 : 3; cells += `<i class="lv${lv} ${d === now.getDate() ? 'today' : ''} ${d > now.getDate() ? 'fut' : ''}" title="${d}"></i>`; }
    const wk = [0, 1, 2, 3, 4, 5, 6].map((i) => D.log[dayKey(Date.now() - i * DAY)] || {}); const wmin = wk.reduce((a, L) => a + (L.min || 0), 0), wpg = wk.reduce((a, L) => a + (L.pages || 0), 0), wn = wk.reduce((a, L) => a + (L.notes || 0), 0);
    const tmin = (D.log[dayKey()] || {}).min || 0; const gp = Math.min(100, Math.round(tmin / (D.set.goalMin || 30) * 100));
    const pct = 1 - F.left / (F.dur * 60);
    return `<div class="lb-pg"><div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button>${I('hour', 38)}<div class="lb-tt"><h1>वाचन फोकस</h1><small>टायमर, ध्येय आणि स्ट्रीक</small></div><span class="lb-streak">${I('flame', 20)}${MR(TL.streak())} दिवस</span></div>
      <div class="lb-focus">${it ? `<button class="lb-fbook" onclick="TL.open('${it.id}')">${TL.cover(it, 22, 30)}${esc(it.title.slice(0, 30))}</button>` : ''}
        <div class="lb-ring"><svg width="196" height="196" viewBox="0 0 200 200" role="img" aria-label="टायमर"><defs><linearGradient id="lbfg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs><circle cx="100" cy="100" r="86" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="14"/><circle id="lbFR" cx="100" cy="100" r="86" fill="none" stroke="url(#lbfg)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${(540 * pct).toFixed(0)} 540" transform="rotate(-90 100 100)"/></svg><div><b id="lbFT">${MR(Math.floor(F.left / 60))}:${MR(String(F.left % 60).padStart(2, '0'))}</b><small>${F.brk ? 'विश्रांती' : MR(F.dur) + ' मि. फोकस सत्र'}</small></div></div>
        <div class="lb-fbtns"><button class="lb-fb" onclick="TL.focusReset()" aria-label="पुन्हा सुरू">${ic('back', 20, 'style="transform:rotate(-45deg)"')}</button><button class="lb-fb big" onclick="TL.focusToggle()" aria-label="${F.run ? 'थांबवा' : 'सुरू करा'}">${ic(F.run ? 'pause' : 'play', 22)}</button><button class="lb-fb wide" onclick="TL.focusBreak()">५ मि. ब्रेक</button></div>
        <div class="lb-fdur">${[15, 25, 45].map((n) => `<button class="${F.dur === n && !F.brk ? 'on' : ''}" onclick="TL.focusDur(${n})">${MR(n)} मि.</button>`).join('')}</div>
        <small class="lb-fnote">फोन बाजूला ठेवा, वेळ संपल्यावर कंपन व आवाज येईल</small></div>
      <div class="lb-cal"><div class="h">${I('cal', 24)}<b>${now.toLocaleDateString(window.titviLoc(), { month: 'long' })}, वाचनाचे दिवस</b><span>${MR(read)} / ${MR(now.getDate())} दिवस</span></div><div class="lb-calg">${cells}</div><div class="lb-leg">कमी<i class="lv0"></i><i class="lv1"></i><i class="lv2"></i><i class="lv3"></i>जास्त</div></div>
      <div class="lb-stats"><div>${I('hour', 34)}<b>${MR(Math.floor(wmin / 60))} ता. ${MR(wmin % 60)} मि.</b><small>या आठवड्यात</small></div><div>${I('ebook', 34)}<b>${MR(wpg)} पानं</b><small>वाचली</small></div><div>${I('note', 34)}<b>${MR(wn)} नोट्स</b><small>लिहिल्या</small></div></div>
      <div class="lb-goalb"><div><b>आजचं ध्येय: ${MR(D.set.goalMin)} मि. (${MR(tmin)} झाले)</b><i class="lb-bar"><i style="width:${gp}%"></i></i></div><button class="lb-pill" onclick="TL.goalMin()">ध्येय बदला</button></div></div>`;
  }

  TL.V.notes = notesView; TL.V.cards = cardsView; TL.V.focus = focusView;
  TL.beforeBack = TL.beforeBack || {}; TL.beforeBack.cards = () => { S.cardT0 = 0; S.cardFlip = false; S.cardAll = false; };
  Object.assign(TL, {
    noteChip: (k) => { S.noteChip = k; TL.render(); }, playNote, notesTxt, redoMistakes,
    noteDel: async (id) => { if (!(await window.titviConfirm('हे काढायचं?'))) return; D.notes = D.notes.filter((n) => n.id !== id); save(); TL.render(); },
    noteEdit: (id) => { const n = D.notes.find((x) => x.id === id); if (!n) return; TL.sheet('नोट', `<p class="lb-quote">“${U(n.text)}”</p><textarea id="lbNE" class="lb-in" rows="4">${esc(n.note || '')}</textarea>`, () => { n.note = document.getElementById('lbNE').value.trim(); save(); TL.render(); }, 'जतन करा'); },
    noteLink: (id) => { const n = D.notes.find((x) => x.id === id); if (!n) return; TL.share({ item: TL.byId(n.itemId), title: (TL.byId(n.itemId) || {}).title, text: n.text, note: n.note, page: n.page }); },
    cardFlip: () => { S.cardFlip = !S.cardFlip; TL.render(); }, grade, cardAll: () => { S.cardAll = true; TL.render(); },
    goalCards: async () => { const v = parseInt((await window.titviPrompt('रोज किती कार्ड्स?', D.set.goalCards)), 10); if (v > 0) { D.set.goalCards = v; save(); TL.render(); } },
    focusStart, focusToggle: () => { if (F.run) { F.run = false; clearInterval(F.tm); F.left = Math.max(0, Math.round((F.end - Date.now()) / 1000)); TL.render(); } else focusStart(0); },
    focusReset: () => { F.run = false; clearInterval(F.tm); F.brk = false; F.left = F.dur * 60; TL.render(); }, focusBreak: () => { F.brk = true; F.dur = 5; F.left = 300; focusStart(0); },
    focusDur: (n) => { if (F.run) return toast('आधी टायमर थांबवा'); F.dur = n; F.left = n * 60; F.brk = false; TL.render(); },
    goalMin: async () => { const v = parseInt((await window.titviPrompt('रोज किती मिनिटं वाचायचं?', D.set.goalMin)), 10); if (v > 0) { D.set.goalMin = v; save(); TL.render(); } }
  });
})();

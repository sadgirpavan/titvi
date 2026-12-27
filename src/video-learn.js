// टिटवी चॅनल — शिकण्याचे भाग: व्हिडिओमधली क्विझ, व्हिडिओला विचारा + सारांश, नोट्स व फ्लॅशकार्ड्स,
// कोर्स व प्रमाणपत्र, स्टेप मोड, वेळेवरच्या कमेंट्स, एकत्र पाहा
(function () {
  const VD = window.VD; if (!VD) return;
  const { esc, jsq, MR, I, ip, toast, fmt, num, today, DATA } = VD;
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const D = VD.D, S = VD.S, V = VD.V, P = VD.P;
  const save = () => VD.save();
  const LET = ['अ', 'ब', 'क', 'ड', 'इ', 'ई'];

  // सलग दिवस
  VD.streakTick = () => {
    const t = today(); if (D.streak.last === t) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    D.streak.n = D.streak.last === y ? D.streak.n + 1 : 1; D.streak.last = t; save();
  };
  VD.onDone = (v) => { VD.streakTick(); if (v.course) { const c = DATA.courses.find((x) => x.id === v.course); if (c && VD.courseProg(c).done === c.lessons.length && !(D.course[c.id] && D.course[c.id].cert)) toast('सगळे धडे पूर्ण! आता अंतिम चाचणी देऊन प्रमाणपत्र मिळवा'); } };

  // ---------- व्हिडिओमधली क्विझ (बोर्ड ४) ----------
  let QZ = null; // {vid, qi, left, timer, picked, mode, list, i, score}
  function qHtml() {
    const v = VD.v(QZ.vid); const q = (QZ.list ? QZ.list[QZ.i] : v.quiz[QZ.qi]); const qv = QZ.list ? VD.v(QZ.list[QZ.i].vid) : v;
    const n = QZ.list ? QZ.list.length : v.quiz.length; const k = QZ.list ? QZ.i : QZ.qi;
    const picked = QZ.picked; const done = picked != null;
    const opts = q.opts.map((o, i) => {
      let cls = ''; if (done) { if (i === q.c) cls = 'ok'; else if (i === picked) cls = 'bad'; else cls = 'dim'; }
      return `<button class="vd-qo ${cls}" ${done ? 'disabled' : ''} onclick="VD.qPick(${i})"><span class="l">${LET[i]}</span><span>${esc(o)}</span>${done && i === q.c ? I('b_check', 22) : ''}</button>`;
    }).join('');
    const right = done && picked === q.c;
    const res = done ? `<div class="vd-qres ${right ? 'ok' : 'bad'}"><b>${picked === -1 ? 'वेळ संपली' : right ? 'बरोबर!' : 'चुकलं'}</b><p>${esc(q.exp || '')}</p>${q.ref != null && !QZ.list ? `<button class="vd-link" onclick="VD.qGo(${q.ref})">${I('b_clock', 16)}हे ${fmt(q.ref)} वर समजावलं आहे — तिथे जा</button>` : ''}</div>
      <div class="vd-qbtns"><button class="vd-ghost" onclick="VD.say(${JSON.stringify(esc((right ? 'बरोबर! ' : 'बरोबर उत्तर: ' + q.opts[q.c] + '. ') + (q.exp || '')))})">${I('m_speaker', 24)}स्पष्टीकरण ऐका</button><button class="vd-cta" onclick="VD.qNext()">${I('v_play', 26)}${QZ.list ? (QZ.i + 1 < QZ.list.length ? 'पुढचा प्रश्न' : 'निकाल पाहा') : 'पुढे पाहा'}</button></div>
      <div class="vd-qstats"><span>${I('m_trophy', 26)}<b>${MR(D.points)}</b><small>तुमचे गुण</small></span><span>${I('flame', 26)}<b>${MR(D.streak.n || 1)} दिवस</b><small>सलग शिकलात</small></span></div>
      <small class="vd-note">चुकलेले प्रश्न आपोआप “माझ्या नोट्स → उजळणी” मध्ये जातात</small>` : '';
    return `<div class="vd-quiz"><div class="vd-qhead">${I('v_q', 52)}<span><b>क्विझ वेळ!</b><small>${QZ.list ? esc(QZ.title || 'सराव चाचणी') : `व्हिडिओ ${fmt(q.t)} वर थांबला आहे`}</small></span>${done ? '' : `<span class="vd-ring" style="--k:${(QZ.left / 20) * 360}deg"><b id="vdQL">${fmt(QZ.left)}</b></span>`}</div>
      <div class="vd-qmeta"><span>प्रश्न ${MR(k + 1)} / ${MR(n)}${qv ? ' • ' + esc((qv.chapters && qv.chapters[P.chapterAt(q.t)] || [0, qv.cat])[1]) : ''}</span><em>+१० गुण</em></div>
      <h3>${U(q.q)}</h3><div class="vd-qopts">${opts}</div>${res}</div>`;
  }
  function qShow() { VD.overlay(qHtml(), 'quizov'); }
  function qTick() {
    clearInterval(QZ && QZ.timer); if (!QZ) return;
    QZ.timer = setInterval(() => {
      if (!QZ || QZ.picked != null) { clearInterval(QZ && QZ.timer); return; }
      QZ.left--; const l = document.getElementById('vdQL'); if (l) { l.textContent = fmt(QZ.left); l.parentNode.style.setProperty('--k', (QZ.left / 20) * 360 + 'deg'); }
      if (QZ.left <= 0) { clearInterval(QZ.timer); QZ.picked = -1; qShow(); }
    }, 1000);
  }
  VD.quizOpen = (vid, qi) => {
    const v = VD.v(vid); if (!v || !v.quiz || !v.quiz[qi]) return;
    QZ = { vid, qi, left: 20, picked: null };
    VD.onOvClose = () => { clearInterval(QZ && QZ.timer); QZ = null; };
    qShow(); qTick();
  };
  VD.quizAll = (vid, list, title) => {
    const v = VD.v(vid);
    const L = list || ((v && v.quiz) || []).map((q) => Object.assign({ vid }, q));
    if (!L.length) { toast('या व्हिडिओत क्विझ नाही'); return; }
    if (P.el && !list) { try { P.el().pause(); } catch (e) {} }
    QZ = { vid: vid || L[0].vid, list: L, i: 0, left: 20, picked: null, score: 0, title };
    VD.onOvClose = () => { clearInterval(QZ && QZ.timer); QZ = null; };
    qShow(); qTick();
  };
  VD.qPick = (i) => {
    if (!QZ || QZ.picked != null) return;
    clearInterval(QZ.timer); QZ.picked = i;
    const q = QZ.list ? QZ.list[QZ.i] : VD.v(QZ.vid).quiz[QZ.qi]; const vid = QZ.list ? q.vid : QZ.vid; const qi = QZ.list ? (VD.v(vid).quiz || []).findIndex((x) => x.q === q.q) : QZ.qi;
    const ok = i === q.c;
    if (ok) { D.points += 10; if (QZ.list) QZ.score++; }
    else if (!D.miss.some((m) => m.vid === vid && m.qi === qi)) D.miss.unshift({ vid, qi, at: Date.now() });
    if (ok) D.miss = D.miss.filter((m) => !(m.vid === vid && m.qi === qi));
    if (!QZ.final) D.quiz[vid + '_' + qi] = { pick: i, ok: ok ? 1 : 0, at: Date.now() };
    const d = today(); D.log[d] = D.log[d] || { views: 0, sec: 0, quiz: 0, mine: {} }; D.log[d].quiz++;
    VD.streakTick(); save(); qShow();
    try { navigator.vibrate && navigator.vibrate(ok ? 30 : [40, 60, 40]); } catch (e) {}
  };
  VD.qNext = () => {
    if (!QZ) return;
    if (QZ.list) {
      if (QZ.i + 1 < QZ.list.length) { QZ.i++; QZ.left = 20; QZ.picked = null; qShow(); qTick(); return; }
      const sc = QZ.score, n = QZ.list.length, fin = QZ.final; clearInterval(QZ.timer); QZ = null; VD.onOvClose = null; VD.closeOverlay();
      if (fin) { VD.finalDone(fin, sc, n); return; }
      toast(`निकाल: ${MR(sc)} / ${MR(n)} बरोबर`); VD.render(); return;
    }
    QZ = null; VD.onOvClose = null; VD.closeOverlay(); VD.hush();
    try { P.el().play(); } catch (e) {}
  };
  VD.qGo = (t) => { QZ = null; VD.onOvClose = null; VD.closeOverlay(); P.seek(t); };

  // ---------- सारांश ----------
  VD.summary = (id) => {
    const v = VD.v(id); if (!v) return;
    const txt = (v.summary || []).map((s) => s[1]).join('. ');
    VD.sheet('AI सारांश — ३० सेकंदात', `<button class="vd-btn wide" onclick="VD.say(${JSON.stringify(esc(txt))})">${I('m_speaker', 22)}ऐका</button><div class="vd-sum">${(v.summary || []).map((s) => `<button class="vd-sumrow" onclick="VD.closeSheet();VD.P.cur&&VD.P.cur.id==='${jsq(id)}'?VD.P.seek(${s[0]}):VD.open('${jsq(id)}',${s[0]})"><em>${fmt(s[0])}</em><span>${esc(s[1])}</span></button>`).join('')}</div>`, 'व्हिडिओच्या मुद्द्यांवरून आपोआप बनवलेला');
  };

  // ---------- व्हिडिओला विचारा (बोर्ड ५) ----------
  const STOP = new Set('काय म्हणजे आहे आहेत कसे कसा कशी कधी का नेमका नेमकं फरक यात यांत मध्ये मधे आणि व की ते तो ती हे ही या त्या कोणता कोणती कोणते कुठे किती सांगा समजवा मला आम्हाला ना रे हो ची चा चे च्या ला ने नी वर साठी पण तर'.split(' '));
  const toks = (s) => String(s).toLowerCase().replace(/[?!.,'"‘’“”:;()\-—।॥]/g, ' ').split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
  const stem = (w) => w.replace(/(ाचा|ाची|ाचे|ाच्या|ाला|ाने|ात|ांचा|ांची|ांचे|ांना|ाने|ची|चा|चे|च्या|ला|ने|त|ही|ं)$/u, '');
  function hit(text, tk) { const t = text.toLowerCase(); const s = stem(tk); return t.includes(tk) ? 2 : s.length >= 2 && t.includes(s) ? 1 : 0; }
  function findCues(v, q) {
    const tk = toks(q); const cc = (v.cc || []).concat((v.summary || []).map((s) => [s[0], s[0] + 3, s[1]]));
    if (!tk.length) return { tk, best: [] };
    const sc = cc.map((c) => ({ c, s: tk.reduce((a, w) => a + hit(c[2], w), 0) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.c[0] - b.c[0]);
    return { tk, best: sc };
  }
  VD.answer = (v, q) => {
    if (!v.cc || !v.cc.length) return { text: 'या व्हिडिओला सबटायटल नाहीत, त्यामुळे मला यातलं ऐकता येत नाही. निर्मात्याने सबटायटल (.srt / .vtt) जोडल्यावर विचारता येईल.' };
    if (/सोप्या|सोपं|समजव/i.test(q)) return { text: 'सोप्या भाषेत मुख्य मुद्दे:\n' + (v.summary || []).slice(0, 5).map((s) => '• ' + s[1]).join('\n'), at: (v.summary[0] || [0])[0] };
    const { tk, best } = findCues(v, q);
    if (/फरक|difference/i.test(q) && tk.length >= 2) {
      const parts = []; const used = new Set();
      tk.slice(0, 3).forEach((w) => { const b = (v.cc || []).filter((c) => hit(c[2], w)).find((c) => !used.has(c[0])); if (b) { used.add(b[0]); parts.push(b); } });
      if (parts.length >= 2) return { text: parts.map((c) => `• ${c[2]} (${fmt(c[0])})`).join('\n'), at: parts[0][0], parts };
    }
    if (!best.length) return { text: `हे या व्हिडिओत सापडलं नाही. या व्हिडिओत हे विषय आहेत: ${(v.chapters || []).map((c) => c[1]).join(', ') || v.title}.` };
    const top = []; best.forEach((b) => { if (top.length < 2 && !top.some((x) => Math.abs(x.c[0] - b.c[0]) < 2)) top.push(b); });
    return { text: top.map((b) => `“${b.c[2]}” (${fmt(b.c[0])})`).join('\n'), at: top[0].c[0], parts: top.map((b) => b.c) };
  };
  const ASK = {};
  V.ask = (id) => {
    const v = VD.v(id); if (!v) return VD.empty('ai', 'व्हिडिओ सापडला नाही');
    const c = VD.ch(v.ch); const log = (ASK[id] = ASK[id] || []);
    const txt = (v.summary || []).map((s) => s[1]).join('. ');
    const sum = v.summary && v.summary.length ? `<div class="vd-card"><div class="vd-cardh">${I('m_lyrics', 28)}<b>AI सारांश — ३० सेकंदात</b><button class="vd-btn sm" onclick="VD.say(${JSON.stringify(esc(txt))})">${I('m_speaker', 18)}ऐका</button></div>${v.summary.map((s) => `<button class="vd-sumrow" onclick="VD.open('${jsq(id)}',${s[0]})"><em>${fmt(s[0])}</em><span>${esc(s[1])}</span></button>`).join('')}</div>` : '';
    const chat = log.map((m) => m.q ? `<div class="vd-qb">${U(m.q)}</div>` : `<div class="vd-ab">${I('ai', 26)}<div><p>${esc(m.a).replace(/\n/g, '<br>')}</p>${m.at != null ? `<button class="vd-link" onclick="VD.open('${jsq(id)}',${m.at})">${I('v_play', 16)}${fmt(m.at)} वर ऐका</button>` : ''}${m.src ? `<small>${m.src}</small>` : ''}</div></div>`).join('');
    return VD.head('व्हिडिओला विचारा', `${U(v.title)} • ${U(c.short)}`, 'ai') + `
      <div class="vd-askv">${VD.thumb(v, 120, 68, { nob: 1 })}<span><b>${U(v.title)}</b><small>${I('m_shield', 14)}उत्तरं फक्त याच व्हिडिओतून</small></span></div>
      ${sum}<div class="vd-chat" id="vdAskLog">${chat}</div>
      <div class="vd-chips wrap">${VD.chip('', 'सोप्या भाषेत समजवा', 0, `VD.ask('${jsq(id)}','सोप्या भाषेत समजवा')`)}${VD.chip('', 'फ्लॅशकार्ड बनवा', 0, `VD.S.ntab='cards';VD.go('notes','${jsq(id)}')`)}${v.quiz && v.quiz.length ? VD.chip('', 'मला प्रश्न विचारा', 0, `VD.quizAll('${jsq(id)}')`) : ''}</div>
      <div class="vd-inbar"><button class="vd-gb" aria-label="बोलून विचारा" onclick="VD.listen((t)=>VD.ask('${jsq(id)}',t),'व्हिडिओबद्दल प्रश्न विचारा')">${I('mic', 26)}</button><input id="vdAskIn" placeholder="व्हिडिओबद्दल काहीही विचारा…" onkeydown="if(event.key==='Enter')VD.ask('${jsq(id)}')"><button class="vd-send" aria-label="पाठवा" onclick="VD.ask('${jsq(id)}')">${I('g_send', 26)}</button></div>`;
  };
  VD.ask = async (id, q) => {
    const inp = document.getElementById('vdAskIn'); q = (q || (inp && inp.value) || '').trim(); if (!q) return;
    const v = VD.v(id); const log = (ASK[id] = ASK[id] || []);
    log.push({ q }); if (inp) inp.value = '';
    let ans = VD.answer(v, q); let src = 'सबटायटलमधून शोधलं (ऑफलाइन)';
    const ep = (localStorage.getItem('titvi_ai_endpoint_key_v1') || '').trim();
    if (ep && /^https:\/\//.test(ep) && navigator.onLine && v.cc && v.cc.length) {
      VD.render();
      try {
        const tr = v.cc.map((c) => `[${fmt(c[0])}] ${c[2]}`).join('\n');
        const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: `खाली एका व्हिडिओचे सबटायटल आहेत. फक्त यावरूनच, सोप्या मराठीत, थोडक्यात उत्तर दे आणि वेळ (mm:ss) सांग. उत्तर यात नसेल तर तसे सांग.\n\n${tr}\n\nप्रश्न: ${q}` }) });
        if (r.ok) { const j = await r.json(); const t = j.reply || j.text; if (t) { ans = { text: String(t), at: ans.at }; src = 'टिटवी AI'; } }
      } catch (e) {}
    }
    log.push({ a: ans.text, at: ans.at, src });
    VD.render();
    const m = document.getElementById('mainView'); if (m) m.scrollTop = m.scrollHeight;
  };

  // ---------- नोट्स व फ्लॅशकार्ड्स (बोर्ड ९) ----------
  VD.deck = (v) => {
    const out = [];
    (v.quiz || []).forEach((q) => out.push({ q: q.q, a: q.opts[q.c] + ' — ' + (q.exp || '') }));
    (v.summary || []).forEach((s) => { const k = s[1].indexOf(':'); if (k > 1) out.push({ q: s[1].slice(0, k) + ' — काय आहे?', a: s[1].slice(k + 1).trim() }); });
    D.notes.filter((n) => n.vid === v.id && n.text.includes('=')).forEach((n) => { const [a, b] = n.text.split('='); out.push({ q: a.trim() + ' = ?', a: b.trim() }); });
    return out;
  };
  V.notes = (id) => {
    const v = VD.v(id); if (!v) return VD.empty('l_note', 'व्हिडिओ सापडला नाही');
    const c = VD.ch(v.ch); const tab = S.ntab || 'notes';
    const mine = D.notes.filter((n) => n.vid === id).sort((a, b) => a.t - b.t);
    const deck = VD.deck(v);
    const st = (D.cards[id] = D.cards[id] || { known: {}, due: {}, i: 0 });
    const t = P.cur && P.cur.id === id ? Math.floor(P.el().currentTime) : 0;
    let body = '';
    if (tab === 'notes') {
      body = (v.notesText ? `<div class="vd-card"><div class="vd-cardh">${I('l_pdf', 30)}<b>चॅनलच्या नोट्स</b><button class="vd-btn sm" onclick="VD.say(${JSON.stringify(esc(v.notesText))})">${I('m_speaker', 18)}ऐका</button></div><p class="vd-pre">${U(v.notesText)}</p><button class="vd-link" onclick="VD.copy(${JSON.stringify(esc(v.notesText))})">${I('b_link', 16)}कॉपी करा</button></div>` : '') +
        (mine.length ? mine.map((n) => `<div class="vd-note-r"><button class="vd-tm" onclick="VD.open('${jsq(id)}',${n.t})">${fmt(n.t)}</button><p>${U(n.text)}</p><button class="vd-more" aria-label="काढा" onclick="VD.noteDel('${n.id}')">${I('b_trash', 18)}</button></div>`).join('') : VD.empty('l_note', 'अजून नोट्स नाहीत', 'व्हिडिओ पाहताना महत्त्वाचं इथे लिहा — वेळेसह जतन होईल')) +
        `<div class="vd-inbar"><span class="vd-tm on">${fmt(t)}</span><input id="vdNoteIn" placeholder="${fmt(t)} वर नवीन नोट लिहा…" onkeydown="if(event.key==='Enter')VD.noteAdd('${jsq(id)}',${t})"><button class="vd-send" aria-label="जतन करा" onclick="VD.noteAdd('${jsq(id)}',${t})">${I('b_check', 24)}</button></div><small class="vd-note pad">टीप: “अनुप्रास = एकच अक्षर पुन्हा” असं “=” वापरून लिहिलं तर त्याचं फ्लॅशकार्डही बनेल</small>`;
    } else {
      if (!deck.length) body = VD.empty('l_dup', 'फ्लॅशकार्ड्स बनवता आली नाहीत', 'या व्हिडिओत क्विझ / सारांश नाही. “=” वापरून नोट लिहा — त्याचं कार्ड बनेल.');
      else {
        const due = deck.map((_, i) => i).filter((i) => !st.known[i] && (!st.due[i] || st.due[i] <= today()));
        const knownN = Object.keys(st.known).length;
        if (!due.length) body = `<div class="vd-card vd-center">${I('m_trophy', 70)}<b>सगळी कार्ड्स झाली!</b><small>${MR(knownN)} आठवले • अवघड कार्ड्स उद्या पुन्हा येतील</small><button class="vd-btn" onclick="VD.cardsReset('${jsq(id)}')">${I('b_repeat', 20)}पुन्हा सुरू करा</button></div>`;
        else {
          const i = due[0]; const cd = deck[i];
          body = `<div class="vd-cardsh"><b>उजळणी — फ्लॅशकार्ड्स</b><span class="vd-gr">${MR(knownN)} आठवले</span></div><small class="vd-sub2">कार्ड ${MR(deck.length - due.length + 1)} / ${MR(deck.length)} • आपोआप बनवलं</small>
            <button class="vd-flip" id="vdFlip" onclick="this.classList.toggle('back')"><span class="f">${U(cd.q)}<small>उत्तर पाहण्यासाठी कार्ड उलटा ↻</small></span><span class="b">${esc(cd.a)}</span></button>
            <div class="vd-qbtns"><button class="vd-ghost" onclick="VD.cardMark('${jsq(id)}',${i},0)">${I('b_close', 22)}माहीत नव्हतं</button><button class="vd-cta green" onclick="VD.cardMark('${jsq(id)}',${i},1)">${I('b_check', 24)}माहीत होतं</button></div>`;
        }
      }
      body += `<small class="vd-note pad">चुकलेले क्विझ प्रश्न आणि अवघड कार्ड्स उद्या पुन्हा येतील</small>`;
    }
    return VD.head('माझ्या नोट्स', `${U(v.title)} • ${U(c.short)}`, 'l_note') + `<div class="vd-tabs">${[['notes', `नोट्स (${MR(mine.length + (v.notesText ? 1 : 0))})`], ['cards', `फ्लॅशकार्ड्स (${MR(deck.length)})`]].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="VD.S.ntab='${k}';VD.render()">${l}</button>`).join('')}</div>` + body;
  };
  VD.noteAdd = (id, t) => { const i = document.getElementById('vdNoteIn'); const x = (i && i.value || '').trim(); if (!x) return; D.notes.push({ id: 'n' + Date.now(), vid: id, t, text: x, at: Date.now() }); save(); VD.render(); toast('नोट जतन ✓'); };
  VD.noteDel = (nid) => { D.notes = D.notes.filter((n) => n.id !== nid); save(); VD.render(); };
  VD.cardMark = (id, i, ok) => { const st = D.cards[id]; if (ok) st.known[i] = 1; else st.due[i] = new Date(Date.now() + 864e5).toISOString().slice(0, 10); save(); VD.render(); };
  VD.cardsReset = (id) => { D.cards[id] = { known: {}, due: {}, i: 0 }; save(); VD.render(); };

  // ---------- कोर्स (बोर्ड ८) ----------
  V.courses = () => VD.head('कोर्स', 'धडे • क्विझ • प्रमाणपत्र', 'v_course') + (DATA.courses.length ? `<div class="vd-grid1">${DATA.courses.map((c) => VD.courseCard(c)).join('')}</div>` : VD.empty('v_course', 'अजून कोर्स नाहीत'));
  VD.lessonScore = (vid) => { const v = VD.v(vid); if (!v || !v.quiz) return null; let ok = 0, n = 0; v.quiz.forEach((q, i) => { const r = D.quiz[vid + '_' + i]; if (r) { n++; ok += r.ok; } }); return n ? [ok, v.quiz.length] : null; };
  V.course = (cid) => {
    const c = DATA.courses.find((x) => x.id === cid); if (!c) return VD.empty('v_course', 'कोर्स सापडला नाही');
    const ch = VD.ch(c.ch); const p = VD.courseProg(c);
    const totalDur = c.lessons.reduce((a, id) => a + ((VD.v(id) || {}).dur || 0), 0);
    const scores = c.lessons.map(VD.lessonScore).filter(Boolean); const avg = scores.length ? Math.round(scores.reduce((a, s) => a + s[0] / s[1], 0) / scores.length * 100) : null;
    const nextId = c.lessons.find((id) => !(D.hist[id] && D.hist[id].done));
    const nextI = c.lessons.indexOf(nextId);
    const rows = c.lessons.map((id, i) => {
      const v = VD.v(id); if (!v) return ''; const h = D.hist[id]; const done = h && h.done; const sc = VD.lessonScore(id);
      const locked = !done && i > (nextI < 0 ? 99 : nextI);
      const sub = done ? `पूर्ण${sc ? ` • क्विझ ${MR(sc[0])}/${MR(sc[1])}` : ''}` : i === nextI ? (h && h.pos > 3 ? `आता पाहत आहात • ${fmt(h.pos)} / ${fmt(v.dur)}` : `पुढचा धडा • ${fmt(v.dur)}`) : `आधीचा धडा पूर्ण करा • ${fmt(v.dur)}`;
      return `<button class="vd-lesson ${done ? 'done' : ''} ${i === nextI ? 'cur' : ''} ${locked ? 'lock' : ''}" onclick="${locked ? `VD.toast('आधीचा धडा पूर्ण करा')` : `VD.P.queue=${esc(JSON.stringify(c.lessons))};VD.open('${jsq(id)}')`}"><span class="n">${done ? I('b_check', 20) : locked ? I('lock', 18) : MR(i + 1)}</span><span><b>${U(v.title)}</b><small>${sub}</small></span></button>`;
    }).join('');
    const cert = D.course[cid] && D.course[cid].cert;
    const allDone = p.done === p.total;
    return VD.head('कोर्स', esc(ch.name), 'v_course') + `
      <div class="vd-chero"><img src="${esc(ip(c.thumb === 't_study' ? 't_study0' : c.thumb))}" alt="">${c.thumb === 't_study' ? '<span class="vd-board">मराठी व्याकरण</span>' : ''}<span class="vd-badge d">${MR(c.lessons.length)} धडे • ${fmt(totalDur)}</span><span class="vd-pring" style="--k:${p.pct * 3.6}deg"><b>${MR(p.pct)}%</b></span></div>
      <div class="vd-wt"><h2>${U(c.title)}</h2><small>${MR(p.total)} पैकी ${MR(p.done)} धडे पूर्ण${avg != null ? ` • सरासरी गुण ${MR(avg)}%` : ''}</small><p class="vd-desc open">${U(c.desc || '')}</p></div>
      <div class="vd-pills">${D.streak.n ? `<span class="vd-pill">${I('flame', 18)}${MR(D.streak.n)} दिवस सलग</span>` : ''}<span class="vd-pill">${I('m_trophy', 18)}${MR(D.points)} गुण</span></div>
      <div class="vd-pad">${nextId ? `<button class="vd-cta" onclick="VD.P.queue=${esc(JSON.stringify(c.lessons))};VD.open('${jsq(nextId)}')">${I('v_play', 28)}धडा ${MR(nextI + 1)} ${D.hist[nextId] ? 'सुरू ठेवा' : 'सुरू करा'}</button>` : ''}</div>
      ${VD.sec('b_note', 'धडे', `<span class="vd-cnt">${MR(p.done)} / ${MR(p.total)}</span>`)}<div class="vd-lessons">${rows}</div>
      ${c.cert ? `<div class="vd-card vd-certc">${I('v_cert', 56)}<span><b>${cert ? 'प्रमाणपत्र मिळालं!' : 'प्रमाणपत्र मिळवा'}</b><small>सगळे ${MR(p.total)} धडे + अंतिम चाचणीत ७०% = टिटवी प्रमाणपत्र (चॅनलच्या नावासह)</small></span></div>
      <div class="vd-pad">${cert ? `<button class="vd-cta" onclick="VD.go('cert','${jsq(cid)}')">${I('v_cert', 28)}प्रमाणपत्र पाहा</button>` : allDone ? `<button class="vd-cta" onclick="VD.finalTest('${jsq(cid)}')">${I('l_target', 28)}अंतिम चाचणी द्या</button>` : `<button class="vd-ghost" disabled>${I('lock', 22)}आधी सगळे धडे पूर्ण करा</button>`}</div>` : ''}`;
  };
  VD.finalTest = (cid) => {
    const c = DATA.courses.find((x) => x.id === cid); const L = [];
    c.lessons.forEach((id) => { const v = VD.v(id); (v && v.quiz || []).forEach((q) => L.push(Object.assign({ vid: id }, q))); });
    if (!L.length) { VD.finalDone(cid, 1, 1); return; }
    VD.quizAll(L[0].vid, L, 'अंतिम चाचणी • ' + c.title); QZ.final = cid;
  };
  VD.finalDone = (cid, sc, n) => {
    const pct = Math.round((sc / n) * 100);
    if (pct >= 70) { D.course[cid] = { final: pct, cert: today() }; save(); toast(`अभिनंदन! ${MR(pct)}% — प्रमाणपत्र मिळालं`); VD.go('cert', cid); }
    else { D.course[cid] = { final: pct }; save(); VD.render(); toast(`${MR(pct)}% मिळाले — ७०% हवेत. उजळणी करून पुन्हा द्या`); }
  };
  V.cert = (cid) => {
    const c = DATA.courses.find((x) => x.id === cid); const r = D.course[cid];
    if (!c || !r || !r.cert) return VD.empty('v_cert', 'प्रमाणपत्र अजून मिळालं नाही');
    return VD.head('प्रमाणपत्र', esc(c.title), 'v_cert') + `<div class="vd-pad"><canvas id="vdCert" width="1200" height="850" class="vd-certcv"></canvas>
      <button class="vd-cta" onclick="VD.certSave()">${I('b_download', 26)}प्रमाणपत्र जतन / शेअर करा</button><button class="vd-ghost" style="margin-top:10px" onclick="VD.certName('${jsq(cid)}')">${I('b_edit', 22)}नाव बदला</button></div>`;
  };
  VD.after.cert = (cid) => {
    const cv = document.getElementById('vdCert'); if (!cv) return; const g = cv.getContext('2d'); const c = DATA.courses.find((x) => x.id === cid); const r = D.course[cid]; const ch = VD.ch(c.ch);
    const name = D.certName || localStorage.getItem('titvi_profile_name_v1') || 'टिटवी विद्यार्थी';
    const gr = g.createLinearGradient(0, 0, 1200, 850); gr.addColorStop(0, '#fff7ed'); gr.addColorStop(1, '#fdf2f8'); g.fillStyle = gr; g.fillRect(0, 0, 1200, 850);
    g.strokeStyle = '#db2777'; g.lineWidth = 14; g.strokeRect(30, 30, 1140, 790); g.strokeStyle = '#f59e0b'; g.lineWidth = 3; g.strokeRect(54, 54, 1092, 742);
    g.textAlign = 'center'; g.fillStyle = '#7c2d12'; g.font = '700 38px sans-serif'; g.fillText('टिटवी चॅनल', 600, 140);
    g.fillStyle = '#9d174d'; g.font = '800 70px sans-serif'; g.fillText('प्रमाणपत्र', 600, 235);
    g.fillStyle = '#44403c'; g.font = '500 30px sans-serif'; g.fillText('हे प्रमाणित करण्यात येते की', 600, 310);
    g.fillStyle = '#1e1b4b'; g.font = '800 62px sans-serif'; g.fillText(name, 600, 395);
    g.fillStyle = '#44403c'; g.font = '500 30px sans-serif'; g.fillText('यांनी खालील कोर्स यशस्वीपणे पूर्ण केला', 600, 460);
    g.fillStyle = '#7c3aed'; g.font = '800 44px sans-serif'; g.fillText(c.title, 600, 530);
    g.fillStyle = '#44403c'; g.font = '500 28px sans-serif'; g.fillText(`${MR(c.lessons.length)} धडे • अंतिम चाचणी ${MR(r.final)}%`, 600, 580);
    g.textAlign = 'left'; g.font = '600 26px sans-serif'; g.fillText('दिनांक: ' + MR(r.cert.split('-').reverse().join('-')), 110, 720);
    g.textAlign = 'right'; g.font = 'italic 700 30px sans-serif'; g.fillStyle = '#1e3a8a'; g.fillText(ch.name, 1090, 700); g.fillStyle = '#44403c'; g.font = '500 22px sans-serif'; g.fillText('चॅनलचे नाव', 1090, 735);
    const im = new Image(); im.onload = () => { g.drawImage(im, 540, 640, 120, 120); }; im.src = './img/vd/logo.webp';
  };
  VD.certName = (cid) => { const n = prompt('प्रमाणपत्रावर कोणतं नाव हवं?', D.certName || localStorage.getItem('titvi_profile_name_v1') || ''); if (n == null) return; D.certName = n.trim(); save(); VD.render(); };
  VD.certSave = async () => {
    const cv = document.getElementById('vdCert'); if (!cv) return;
    cv.toBlob(async (b) => {
      try { const f = new File([b], 'titvi-certificate.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], text: 'माझं टिटवी प्रमाणपत्र!' }); return; } } catch (e) {}
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'titvi-certificate.png'; document.body.appendChild(a); a.click(); a.remove(); toast('प्रमाणपत्र जतन झालं ✓');
    }, 'image/png');
  };

  // ---------- स्टेप मोड (बोर्ड १०) ----------
  let TMR = null;
  VD.stepAt = (i) => { S.stepI = i; if (S.view === 'step') VD.render(); else VD.go('step', P.cur.id); };
  V.step = (id) => {
    const v = VD.v(id); if (!v || !v.steps) return VD.empty('v_step', 'स्टेप मोड या व्हिडिओसाठी नाही');
    const i = S.stepI != null ? S.stepI : 0; const s = v.steps[i]; const n = v.steps.length; const c = VD.ch(v.ch);
    const nx = v.steps[i + 1];
    const list = v.steps.map((x, k) => `<button class="vd-strow ${k < i ? 'done' : k === i ? 'cur' : ''}" onclick="VD.stepGo(${k})"><span class="n">${k <= i ? I('b_check', 18) : MR(k + 1)}</span><span>${U(x.title)}</span></button>`).join('');
    return `<div class="vd-pspace"></div><div class="vd-stephd">${I('v_step', 30)}<b>स्टेप मोड</b><span class="vd-gr">पायरी ${MR(i + 1)} नंतर थांबला</span></div>
      <div class="vd-wt"><h2>${U(v.title)}</h2><small>${U(c.name)} • ${MR(n)} पायऱ्या</small></div>
      <div class="vd-card vd-stepbig"><small>पायरी ${MR(i + 1)} / ${MR(n)}</small><h3>${U(s.title)}</h3><p>${I('v_flash', 22)}${esc(s.tip)}</p>
        <div class="vd-qbtns">${s.timer ? `<button class="vd-cta" onclick="VD.timer(${s.timer},'${jsq(s.title)}')">${I('b_clock', 24)}${MR(s.timer)} मि. टायमर</button>` : ''}<button class="vd-ghost" onclick="VD.stepGo(${i})">${I('b_repeat', 22)}पुन्हा दाखवा</button></div></div>
      <div class="vd-steps">${list}</div>
      ${v.ingredients ? VD.sec('l_note', 'साहित्य') + `<div class="vd-chips wrap">${v.ingredients.map((x) => `<span class="vd-chip">${esc(x)}</span>`).join('')}</div>` : ''}
      <div class="vd-card vd-voicec">${I('mic', 34)}<span><b>हात खरकटे? बोला:</b><small>“पुढे”, “थांब”, “परत दाखव”</small></span><button class="vd-btn sm" onclick="VD.voiceCtl()">${I('mic', 18)}बोला</button></div>
      <div class="vd-pad">${nx ? `<button class="vd-cta green" onclick="VD.stepNext()">${I('b_check', 26)}झालं ✓ पुढची पायरी</button>` : `<button class="vd-cta green" onclick="VD.stepNext()">${I('m_trophy', 26)}सगळ्या पायऱ्या झाल्या!</button>`}</div>`;
  };
  VD.stepGo = (k) => { const v = P.cur; if (!v || !v.steps) return; P.stepStop = -1; S.stepI = k; P.seek(v.steps[k].t); VD.back() || VD.go('watch', v.id); };
  VD.stepNext = () => { const v = P.cur; if (!v) return; VD.back() || VD.go('watch', v.id); try { P.el().play(); } catch (e) {} };
  VD.timer = (min, label) => {
    clearInterval(TMR); let left = min * 60;
    let f = document.getElementById('vdTimer'); if (!f) { f = document.createElement('button'); f.id = 'vdTimer'; f.className = 'vd-timer'; document.body.appendChild(f); }
    f.onclick = () => { if (confirm('टायमर बंद करायचा?')) { clearInterval(TMR); f.remove(); } };
    const upd = () => { f.innerHTML = `${I('b_clock', 22)}<b>${fmt(left)}</b><small>${esc(label)}</small>`; };
    upd(); toast(MR(min) + ' मिनिटांचा टायमर सुरू');
    TMR = setInterval(() => { left--; upd(); if (left <= 0) { clearInterval(TMR); f.remove(); try { navigator.vibrate && navigator.vibrate([300, 150, 300]); } catch (e) {} VD.say('टायमर संपला. ' + label); toast('टायमर संपला: ' + label); } }, 1000);
  };

  // ---------- कमेंट्स (बोर्ड ६) ----------
  const SEED = {
    alankar: [{ id: 'c1', who: 'साई अकॅडमी', av: 'a_nikhil', t: 74, text: 'सराव प्रश्नांच्या नोट्स “नोट्स” मध्ये दिल्या आहेत. रोज एक धडा पूर्ण करा!', likes: 120, pin: 1, h: 2 },
      { id: 'c2', who: 'प्रियंका', av: 'a_priyanka', t: 60, text: 'उत्प्रेक्षा इतकी सोपी कधीच वाटली नव्हती', likes: 48, h: 2 },
      { id: 'c3', who: 'शंकर बाबा', av: 'a_baba', t: 44, text: 'उपमा आणि रूपक यात फरक काय? आमच्या नातवाला विचारायचं आहे', likes: 24, h: 3 },
      { id: 'c4', who: 'सागर', av: 'a_sagar', t: 24, text: 'अनुप्रासाचं अजून एक उदाहरण द्या ना सर', likes: 19, h: 5, rep: [{ who: 'साई अकॅडमी', av: 'a_nikhil', text: '“गडद गर्द गगनात गडगडले” — इथे ‘ग’ पुन्हा पुन्हा येतो.' }] }],
    bondali: [{ id: 'c1', who: 'अमोल', av: 'a_amol', t: 20, text: 'सापळे कुठे मिळतील?', likes: 33, h: 1, rep: [{ who: 'कृषी सल्ला', av: 'a_amol', text: 'जवळच्या कृषी सेवा केंद्रात किंवा कृषी सहायकांकडे विचारा.' }] },
      { id: 'c2', who: 'दादा', av: 'a_dada', t: 40, text: 'डोमकळ्या तोडण्याचा उपाय आमच्या शेतात चालला', likes: 61, h: 2 }],
    puranpoli: [{ id: 'c1', who: 'स्नेहा', av: 'a_sneha', t: 40, text: 'उलथणं उभं राहण्याची टिप भारी!', likes: 210, h: 30 },
      { id: 'c2', who: 'प्रिया', av: 'a_priya', t: 30, text: 'गुळाऐवजी साखर चालेल का?', likes: 40, h: 40, rep: [{ who: 'आईची चव', av: 'a_aai', text: 'चालेल, पण गुळाची चव वेगळीच!' }] }],
    raigad: [{ id: 'c1', who: 'रोहित', av: 'a_rohit', t: 30, text: '६ जून — शिवराज्याभिषेक दिन! जय शिवराय', likes: 540, h: 100 }],
    data: [{ id: 'c1', who: 'सागर', av: 'a_sagar', t: 10, text: 'डेटा सेव्हरची ट्रिक कामाची — धन्यवाद', likes: 88, h: 300 }],
    gavchi: [{ id: 'c1', who: 'प्रियंका', av: 'a_priyanka', t: 110, text: 'आजीचं वाक्य ऐकून डोळे भरून आले', likes: 302, h: 20 }],
    kille1: [{ id: 'c1', who: 'रोहित', av: 'a_rohit', t: 40, text: 'पुढचा भाग लवकर टाका!', likes: 75, h: 30 }]
  };
  VD.commentsOf = (id) => (SEED[id] || []).map((c) => Object.assign({ seed: 1 }, c, { likes: c.likes + (D.clikes[id + c.id] ? 1 : 0) })).concat((D.comments[id] || []).map((c) => Object.assign({}, c, { likes: (c.likes || 0) + (D.clikes[id + c.id] ? 1 : 0) })));
  V.comments = (id) => {
    const v = VD.v(id); if (!v) return VD.empty('chat', 'व्हिडिओ सापडला नाही');
    const tab = S.ctab || 'top'; let list = VD.commentsOf(id);
    if (tab === 'top') list.sort((a, b) => (b.pin || 0) - (a.pin || 0) || b.likes - a.likes);
    else if (tab === 'new') list.sort((a, b) => (a.h || 0) - (b.h || 0) || (b.at || 0) - (a.at || 0));
    else if (tab === 'time') list = list.filter((c) => c.t != null).sort((a, b) => a.t - b.t);
    else list = list.filter((c) => c.voice);
    const all = VD.commentsOf(id); const d = v.dur || 60; const B = 24; const bins = new Array(B).fill(0);
    all.forEach((c) => { if (c.t != null) bins[Math.min(B - 1, Math.floor((c.t / d) * B))]++; });
    const mx = Math.max(1, ...bins); const pk = bins.indexOf(mx);
    const heat = all.some((c) => c.t != null) ? `<div class="vd-card"><small class="vd-sub2">व्हिडिओमध्ये कुठे जास्त कमेंट्स</small><div class="vd-heat">${bins.map((b, i) => `<i style="height:${8 + (b / mx) * 40}px" class="${i === pk ? 'pk' : ''}" onclick="VD.open('${jsq(id)}',${Math.round((i + 0.5) / B * d)})"></i>`).join('')}</div><div class="vd-heatl"><span>०:००</span><b>${fmt((pk + 0.5) / B * d)} — ${MR(mx)} कमेंट्स</b><span>${fmt(d)}</span></div></div>` : '';
    const ago = (c) => c.h != null ? VD.ago(c.h) : VD.ago((Date.now() - c.at) / 36e5);
    const row = (c) => `<div class="vd-cm ${c.pin ? 'pin' : ''}">${c.pin ? `<small class="vd-pinl">${I('v_pin', 14)}निर्मात्याने पिन केलं</small>` : ''}<div class="vd-cmh"><img class="vd-av" src="${esc(ip(c.av || 'a_you'))}" alt="" style="width:34px;height:34px"><b>${U(c.who)}</b><small>• ${ago(c)}</small>${c.t != null ? `<button class="vd-tm" onclick="VD.open('${jsq(id)}',${c.t})">${fmt(c.t)}</button>` : ''}</div>
      ${c.voice ? `<button class="vd-voicecm" onclick="VD.playVoice('${esc(c.voice)}',this)">${I('b_playw', 30)}<span class="w"></span><small>आवाजातली कमेंट</small></button>` : ''}${c.text ? `<p>${U(c.text)}</p>` : ''}
      <div class="vd-cmf"><button class="${D.clikes[id + c.id] ? 'on' : ''}" onclick="VD.clike('${jsq(id)}','${c.id}')">${I('v_like', 18)}${MR(c.likes || 0)}</button><button onclick="VD.creply('${jsq(id)}','${c.id}')">उत्तर द्या</button>${c.mine ? `<button onclick="VD.cdel('${jsq(id)}','${c.id}')">${I('b_trash', 16)}</button>` : ''}</div>
      ${(c.rep || []).map((r) => `<div class="vd-rep"><img class="vd-av" src="${esc(ip(r.av || 'a_you'))}" alt="" style="width:26px;height:26px"><span><b>${U(r.who)}</b> ${U(r.text)}</span></div>`).join('')}</div>`;
    const t = P.cur && P.cur.id === id ? Math.floor(P.el().currentTime) : null;
    return VD.head('कमेंट्स', `${MR(all.length)} • ${U(v.title)}`, 'chat') + `<div class="vd-tabs">${[['top', 'टॉप'], ['new', 'नवीन'], ['time', 'वेळेनुसार'], ['voice', 'आवाजातल्या']].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="VD.S.ctab='${k}';VD.render()">${l}</button>`).join('')}</div>${heat}
      ${list.length ? list.map(row).join('') : VD.empty('chat', tab === 'voice' ? 'आवाजातल्या कमेंट्स नाहीत' : 'अजून कमेंट्स नाहीत', 'पहिली कमेंट तुमची!')}
      <div class="vd-inbar fix">${t != null ? `<button class="vd-tm on" id="vdCmT" onclick="this.classList.toggle('on')">${fmt(t)}</button>` : ''}<input id="vdCmIn" placeholder="${t != null ? fmt(t) + ' वर ' : ''}कमेंट लिहा…" onkeydown="if(event.key==='Enter')VD.cadd('${jsq(id)}',${t == null ? 'null' : t})"><button class="vd-gb" aria-label="आवाजात कमेंट" onclick="VD.crec('${jsq(id)}',${t == null ? 'null' : t})">${I('mic', 24)}</button><button class="vd-send" aria-label="पाठवा" onclick="VD.cadd('${jsq(id)}',${t == null ? 'null' : t})">${I('g_send', 24)}</button></div>`;
  };
  const me = () => localStorage.getItem('titvi_profile_name_v1') || 'तुम्ही';
  VD.cadd = (id, t, voice) => {
    const i = document.getElementById('vdCmIn'); const x = (i && i.value || '').trim(); if (!x && !voice) return;
    if (x && D.blocked.some((w) => w && x.includes(w))) { D.hidden = (D.hidden || 0) + 1; save(); toast('या कमेंटमधला शब्द चालणार नाही'); return; }
    const useT = t != null && (!document.getElementById('vdCmT') || document.getElementById('vdCmT').classList.contains('on'));
    (D.comments[id] = D.comments[id] || []).push({ id: 'm' + Date.now(), who: me(), av: 'a_you', t: useT ? t : null, text: x, voice: voice || '', likes: 0, at: Date.now(), mine: 1 });
    save(); VD.render(); toast('कमेंट जोडली ✓');
  };
  VD.cdel = (id, cid) => { D.comments[id] = (D.comments[id] || []).filter((c) => c.id !== cid); save(); VD.render(); };
  VD.clike = (id, cid) => { D.clikes[id + cid] = D.clikes[id + cid] ? 0 : 1; if (!D.clikes[id + cid]) delete D.clikes[id + cid]; save(); VD.render(); };
  VD.creply = (id, cid) => {
    const x = (prompt('उत्तर लिहा:') || '').trim(); if (!x) return;
    const mine = (D.comments[id] || []).find((c) => c.id === cid);
    if (mine) { (mine.rep = mine.rep || []).push({ who: me(), av: 'a_you', text: x }); }
    else { (D.comments[id] = D.comments[id] || []).push({ id: 'm' + Date.now(), who: me(), av: 'a_you', t: null, text: '↳ ' + x, likes: 0, at: Date.now(), mine: 1 }); }
    save(); VD.render();
  };
  let REC = null;
  VD.crec = async (id, t) => {
    if (REC) { REC.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('या फोनवर आवाज रेकॉर्ड करता येत नाही'); return; }
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true }); const chunks = []; const r = new MediaRecorder(st); REC = r;
      VD.overlay(`<div class="vd-listen">${I('mic', 90)}<b>रेकॉर्डिंग चालू…</b><small>बोला, मग “थांबा” दाबा (जास्तीत जास्त ६० सेकंद)</small><button class="vd-btn" onclick="VD.crec()">${I('b_check', 20)}थांबा व पाठवा</button></div>`, 'dim');
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = async () => { st.getTracks().forEach((x) => x.stop()); REC = null; VD.closeOverlay(); const b = new Blob(chunks, { type: r.mimeType || 'audio/webm' }); if (b.size < 800) return; const mid = await window.TitviMedia.put(b); VD.cadd(id, t, mid); };
      r.start(); setTimeout(() => { if (REC === r) r.stop(); }, 60000);
    } catch (e) { REC = null; toast('मायक्रोफोन सुरू झाला नाही'); }
  };
  VD.playVoice = async (mid, btn) => { const u = await window.TitviMedia.url(mid); if (!u) { toast('आवाज सापडला नाही'); return; } const a = new Audio(u); a.play(); btn.classList.add('on'); a.onended = () => btn.classList.remove('on'); };

  // ---------- एकत्र पाहा (बोर्ड ११) ----------
  V.together = (id) => {
    const v = VD.v(id); if (!v) return VD.empty('group', 'व्हिडिओ सापडला नाही');
    const chats = (window.titviChatList && window.titviChatList()) || [];
    const t = P.cur && P.cur.id === id ? Math.floor(P.el().currentTime) : 0;
    return VD.head('एकत्र पाहा', esc(v.title), 'group') + `
      <div class="vd-askv">${VD.thumb(v, 120, 68, { nob: 1 })}<span><b>${U(v.title)}</b><small>${fmt(t)} पासून एकत्र</small></span></div>
      <div class="vd-card"><div class="vd-cardh">${I('m_groupl', 30)}<b>कसं चालतं?</b></div><p class="vd-p">मित्राला किंवा अभ्यास गटाला आमंत्रण पाठवा. त्यांनी कार्ड टॅप केलं की व्हिडिओ <b>तुमच्या वेळेनुसार त्याच ठिकाणापासून</b> सुरू होईल — म्हणजे सगळे एकाच भागावर. चॅटमध्ये बोलत पाहा.</p><small class="vd-note">कोणीही थांबवलं की सगळ्यांचं थांबणं (लाईव्ह जोडणी) सर्व्हर जोडल्यावर येईल.</small></div>
      ${VD.sec('chat', 'कोणाला बोलवायचं?')}
      ${chats.length ? `<div class="vd-menu pad">${chats.slice(0, 20).map((c) => `<button class="vd-mi" onclick="VD.sendTo('${jsq(c.id)}','${jsq(id)}',${t},'together')"><span class="vd-mav">${esc((c.name || '?').slice(0, 2))}</span><span><b>${U(c.name)}</b><small>आमंत्रण पाठवा</small></span>${I('g_send', 24)}</button>`).join('')}</div>` : VD.empty('chat', 'अजून चॅट नाहीत', 'आधी चॅटमध्ये मित्र जोडा')}
      ${v.quiz && v.quiz.length ? `<div class="vd-card vd-stepc">${I('l_target', 40)}<span><b>सगळ्यांसाठी क्विझ</b><small>व्हिडिओतली क्विझ सगळ्यांना त्याच वेळी येईल</small></span></div>` : ''}`;
  };
})();

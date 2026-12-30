// टिटवी चॅनल — चॅनल पान, पोस्ट, सदस्यत्व, शोध, तुमचं (लायब्ररी), व्हिडिओ टाका + हक्क तपासणी, स्टुडिओ,
// लाईव्ह, जवळचे चॅनल, मुलांचा मोड, रेडिओ मोड
(function () {
  const VD = window.VD; if (!VD) return;
  const { esc, jsq, MR, I, ip, toast, fmt, num, ago, today, DATA } = VD;
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const D = VD.D, S = VD.S, V = VD.V, P = VD.P;
  const save = () => VD.save();
  const media = () => window.TitviMedia;
  const meName = () => localStorage.getItem('titvi_profile_name_v1') || 'तुम्ही';

  // ---------- पोस्ट (बोर्ड २०) ----------
  VD.postsOf = (chId) => DATA.posts.filter((p) => !chId || p.ch === chId).concat(D.myPosts.filter((p) => !chId || chId === 'me').map((p) => Object.assign({ ch: 'me' }, p)));
  VD.postHtml = (p) => {
    const c = VD.ch(p.ch); const my = D.posts[p.id] || {};
    const when = p.at ? ago((Date.now() - p.at) / 36e5) : ago(p.ago);
    const head = `<div class="vd-ph">${VD.avatar(c, 32)}<span><b>${U(c.short || c.name)}</b><small>${when}</small></span>${p.ch === 'me' ? `<button class="vd-more" aria-label="काढा" onclick="VD.postDel('${p.id}')">${I('b_trash', 18)}</button>` : ''}</div>`;
    let b = '';
    if (p.type === 'rate') b = `<b class="vd-pt">${U(p.title)}</b><small class="vd-sub2">${esc(p.unit || '')}</small><div class="vd-rates">${p.rows.map((r) => { const ch = +r[2] || 0; return `<div><span>${esc(r[0])}</span><b>₹${MR((+r[1]).toLocaleString('en-IN'))}</b><em class="${ch > 0 ? 'up' : ch < 0 ? 'dn' : ''}">${ch > 0 ? '▲ ' + MR(ch) : ch < 0 ? '▼ ' + MR(-ch) : '—'}</em></div>`; }).join('')}</div>${p.note ? `<small class="vd-note">${esc(p.note)}</small>` : ''}`;
    else if (p.type === 'poll' || p.type === 'quiz') {
      const votes = (p.votes || p.opts.map(() => 0)).map((x, i) => x + (my.vote === i ? 1 : 0)); const tot = votes.reduce((a, x) => a + x, 0) || 1; const done = my.vote != null;
      b = `<b class="vd-pt">${p.type === 'quiz' ? 'क्विझ: ' : 'पोल: '}${U(p.q)}</b><div class="vd-poll">${p.opts.map((o, i) => { const pc = Math.round((votes[i] / tot) * 100); const cls = done ? (p.type === 'quiz' ? (i === p.c ? 'ok' : my.vote === i ? 'bad' : '') : my.vote === i ? 'me' : '') : ''; return `<button class="${cls}" ${done ? 'disabled' : ''} onclick="VD.vote('${p.id}',${i})">${done ? `<i style="width:${pc}%"></i>` : ''}<span>${done && my.vote === i ? '✓ ' : ''}${U(o)}</span>${done && p.type === 'poll' ? `<em>${MR(pc)}%</em>` : ''}</button>`; }).join('')}</div>${p.type === 'poll' ? `<small class="vd-sub2">${MR(tot)} मतं${done ? ' • तुम्ही मत दिलं' : ''}</small>` : done ? `<small class="vd-sub2">${my.vote === p.c ? 'बरोबर! +१० गुण' : 'बरोबर उत्तर: ' + esc(p.opts[p.c])}</small>` : ''}`;
    } else if (p.type === 'offer') b = `<div class="vd-offer">${I('l_tag', 48)}<span><b>${U(p.title)}</b><small><em>₹${MR(p.price)}</em> ${p.mrp ? `<s>₹${MR(p.mrp)}</s> <span class="vd-gr">${MR(Math.round((1 - p.price / p.mrp) * 100))}% सूट</span>` : ''}</small></span></div><div class="vd-qbtns">${p.phone ? `<button class="vd-btn" onclick="location.href='tel:${jsq(p.phone)}'">${I('m_phone', 20)}कॉल करा</button>` : ''}<button class="vd-ghost" onclick="VD.shareOut('${jsq(p.title + ' — ₹' + p.price + ' • ' + c.name + ' (टिटवी)')}')">${I('b_share', 20)}शेअर</button></div><small class="vd-note">सावधान: न पाहता आगाऊ पैसे पाठवू नका</small>`;
    else if (p.type === 'note') { const v = VD.v(p.vid); b = `<button class="vd-notep" onclick="${v ? `VD.go('notes','${jsq(p.vid)}')` : ''}">${I('l_pdf', 44)}<span><b>${U(p.title)}</b><small>नोट्स • वाचा व ऐका</small></span>${I('b_chev', 18)}</button>`; }
    else if (p.type === 'alert') { const left = p.at ? Math.max(0, p.hours - (Date.now() - p.at) / 36e5) : p.hours; b = `<div class="vd-alert">${I('v_flash', 36)}<span><b>${U(p.text)}</b><small>फ्लॅश अलर्ट • ${left > 0 ? 'फक्त ' + MR(Math.ceil(left)) + ' तास बाकी' : 'संपला'}</small></span></div>`; }
    else b = `<p class="vd-p">${esc(p.text || '')}</p>`;
    return `<div class="vd-post">${head}${b}</div>`;
  };
  VD.vote = (pid, i) => { const p = VD.postsOf().find((x) => x.id === pid); D.posts[pid] = { vote: i }; if (p && p.type === 'quiz' && i === p.c) D.points += 10; save(); VD.render(); };
  VD.postDel = async (pid) => { if (!(await window.titviConfirm('ही पोस्ट काढायची?'))) return; D.myPosts = D.myPosts.filter((p) => p.id !== pid); save(); VD.render(); };
  const PF = [['all', 'सगळं'], ['rate', 'बाजारभाव'], ['poll', 'पोल'], ['quiz', 'क्विझ'], ['offer', 'ऑफर'], ['note', 'नोट्स'], ['alert', 'अलर्ट']];
  V.posts = (chId) => {
    const c = chId ? VD.ch(chId) : null; const f = S.pf || 'all';
    let list = VD.postsOf(chId || null).filter((p) => chId || D.subs[p.ch] || p.ch === 'me');
    const alerts = list.filter((p) => p.type === 'alert');
    if (f !== 'all') list = list.filter((p) => p.type === f); else list = list.filter((p) => p.type !== 'alert');
    return VD.head('पोस्ट', c ? esc(c.name) : 'तुमच्या सदस्य चॅनलच्या', 'g_poll', chId === 'me' ? VD.gbtn('b_plus', 'नवीन पोस्ट', 'VD.postNew()', 42) : '') +
      `<div class="vd-chips">${PF.map(([k, l]) => VD.chip('', l, f === k, `VD.S.pf='${k}';VD.render()`)).join('')}</div>` +
      (f === 'all' ? alerts.map(VD.postHtml).join('') : '') + (list.length ? list.map(VD.postHtml).join('') : VD.empty('g_poll', 'अजून पोस्ट नाहीत', chId === 'me' ? 'बाजारभाव, पोल किंवा ऑफर टाका' : '')) + VD.nav('');
  };
  VD.postNew = () => {
    VD.sheet('नवीन पोस्ट', `<div class="vd-menu">${VD.mi('b_edit', 'मजकूर', "VD.postMake('text')")}${VD.mi('g_poll', 'पोल', "VD.postMake('poll')")}${VD.mi('g_rupee', 'बाजारभाव / दरपत्रक', "VD.postMake('rate')")}${VD.mi('l_tag', 'ऑफर / उत्पादन', "VD.postMake('offer')")}${VD.mi('v_flash', 'फ्लॅश अलर्ट', "VD.postMake('alert')")}</div>`);
  };
  VD.postMake = async (t) => {
    VD.closeSheet(); const id = 'my' + Date.now(); let p = null;
    if (t === 'text') { const x = ((await window.titviPrompt('पोस्ट लिहा:')) || '').trim(); if (x) p = { id, type: 'text', text: x }; }
    if (t === 'poll') { const q = ((await window.titviPrompt('प्रश्न:')) || '').trim(); const o = ((await window.titviPrompt('पर्याय (स्वल्पविरामाने वेगळे करा):', 'हो, नाही')) || '').split(',').map((x) => x.trim()).filter(Boolean); if (q && o.length >= 2) p = { id, type: 'poll', q, opts: o, votes: o.map(() => 0) }; }
    if (t === 'rate') { const title = ((await window.titviPrompt('शीर्षक:', 'आजचे बाजारभाव')) || '').trim(); const rows = ((await window.titviPrompt('वस्तू=दर, स्वल्पविरामाने (उदा. कापूस=7200, कांदा=2450):')) || '').split(',').map((x) => x.split('=').map((y) => y.trim())).filter((r) => r[0] && r[1]).map((r) => [r[0], r[1].replace(/[^\d]/g, ''), '0']); if (title && rows.length) p = { id, type: 'rate', title, unit: '₹', rows }; }
    if (t === 'offer') { const title = ((await window.titviPrompt('उत्पादनाचं नाव:')) || '').trim(); const price = +((await window.titviPrompt('किंमत (₹):')) || 0); const ph = ((await window.titviPrompt('संपर्क क्रमांक:', D.mine.ch && D.mine.ch.phone || '')) || '').trim(); if (title && price) p = { id, type: 'offer', title, price, mrp: 0, phone: ph }; }
    if (t === 'alert') { const x = ((await window.titviPrompt('अलर्ट संदेश:')) || '').trim(); const h = +((await window.titviPrompt('किती तासांसाठी?', '12')) || 12); if (x) p = { id, type: 'alert', text: x, hours: h }; }
    if (!p) return; p.at = Date.now(); D.myPosts.unshift(p); save(); VD.render(); toast('पोस्ट झाली ✓');
  };

  // ---------- चॅनलचं पान (बोर्ड ७) ----------
  V.channel = (id) => {
    if (!id) return V.subs();
    const c = VD.ch(id); const vids = VD.list((v) => v.ch === id); const tab = S.chtab || 'home';
    const courses = DATA.courses.filter((x) => x.ch === id); const posts = VD.postsOf(id);
    const pop = vids.slice().sort((a, b) => b.views - a.views); const first = pop[0];
    const cover = first ? VD.img(first, 'vd-chcover') : '<div class="vd-chcover"></div>';
    const tabs = [['home', 'होम'], ['videos', 'व्हिडिओ'], ['courses', 'कोर्स'], ['live', 'लाईव्ह'], ['posts', 'पोस्ट'], ['info', 'माहिती']];
    let body = '';
    if (tab === 'home') {
      body = (first ? VD.sec('v_play', 'नवीन आहात? आधी हे पाहा') + `<div class="vd-feat">${VD.thumb(first, 358, 201)}<div class="vd-fmeta"><div onclick="VD.open('${jsq(first.id)}')"><b>${U(first.title)}</b><small>${num(first.views)} व्ह्यूज • ${fmt(first.dur)}</small></div></div></div>` : '') +
        (pop.length > 1 ? VD.sec('flame', 'लोकप्रिय', VD.all_("VD.S.chtab='videos';VD.render()")) + `<div class="vd-row">${pop.slice(1, 8).map((v) => VD.card(v, 168)).join('')}</div>` : '') +
        (courses.length ? VD.sec('v_course', 'कोर्स व प्लेलिस्ट', `<span class="vd-cnt">${MR(courses.length)}</span>`) + `<div class="vd-row">${courses.map(VD.courseCard).join('')}</div>` : '') +
        (vids.length > 1 ? `<div class="vd-card vd-stepc" onclick="VD.radioStart('${jsq(id)}')">${I('m_radio', 40)}<span><b>रेडिओ मोड</b><small>या चॅनलचे सगळे व्हिडिओ सलग फक्त आवाजात</small></span>${I('b_playw', 34)}</div>` : '') +
        (posts.length ? VD.sec('g_poll', 'ताजी पोस्ट', VD.all_(`VD.go('posts','${jsq(id)}')`, 'सर्व')) + VD.postHtml(posts[0]) : '') +
        (!vids.length ? VD.empty('v_cam', 'अजून व्हिडिओ नाहीत', c.mine ? 'पहिला व्हिडिओ टाका!' : '', c.mine ? `<button class="vd-btn" onclick="VD.go('upload')">${I('v_cam', 22)}व्हिडिओ टाका</button>` : '') : '');
    } else if (tab === 'videos') {
      const sort = S.chsort || 'new'; const l = vids.slice().sort((a, b) => sort === 'new' ? a.ago - b.ago : b.views - a.views);
      body = `<div class="vd-chips">${VD.chip('', 'नवीन', sort === 'new', "VD.S.chsort='new';VD.render()")}${VD.chip('', 'लोकप्रिय', sort === 'pop', "VD.S.chsort='pop';VD.render()")}</div>` + (l.length ? l.map((v) => VD.vrow(v)).join('') : VD.empty('v_play', 'अजून व्हिडिओ नाहीत'));
    } else if (tab === 'courses') body = courses.length ? `<div class="vd-grid1">${courses.map(VD.courseCard).join('')}</div>` : VD.empty('v_course', 'या चॅनलचे कोर्स नाहीत');
    else if (tab === 'live') body = DATA.live && DATA.live.ch === id ? VD.liveCard() : c.mine ? `<div class="vd-pad"><button class="vd-cta" onclick="VD.go('golive')">${I('v_live', 28)}लाईव्ह जा</button></div>` : VD.empty('v_live', 'आत्ता लाईव्ह नाही', 'सदस्य व्हा आणि 🔔 दाबा — लाईव्ह सुरू झालं की कळेल');
    else if (tab === 'posts') body = (c.mine ? `<div class="vd-pad"><button class="vd-btn wide" onclick="VD.postNew()">${I('b_plus', 20)}नवीन पोस्ट</button></div>` : '') + (posts.length ? posts.map(VD.postHtml).join('') : VD.empty('g_poll', 'अजून पोस्ट नाहीत'));
    else body = `<div class="vd-card"><p class="vd-p">${U(c.desc || '')}</p>${VD.srow('v_pin', 'ठिकाण', esc(c.place || '—'))}${VD.srow('v_subs', 'सदस्य', num(c.subs))}${VD.srow('v_play', 'व्हिडिओ', MR(vids.length))}${c.badge ? VD.srow('v_badge', 'ओळख', esc(c.badge)) : ''}${c.phone ? VD.srow('m_phone', 'संपर्क', esc(c.phone)) : ''}</div>${c.mine ? '' : `<div class="vd-pad"><button class="vd-ghost" onclick="VD.go('rights','ch:${jsq(id)}')">${I('lock', 22)}चॅनलची तक्रार करा</button></div>`}`;
    const right = c.mine ? VD.gbtn('b_edit', 'चॅनल बदला', "VD.go('mych')", 42) : VD.gbtn('b_share', 'शेअर', `VD.shareOut('${jsq('टिटवीवर "' + c.name + '" चॅनल पाहा')}')`, 42);
    return `<div class="vd-chtop">${cover}<div class="vd-chbar">${VD.wbtn('b_back', 'मागे', 'VD.back()||VD.home()', 42)}<span class="vd-cfill"></span>${VD.wbtn('b_search', 'शोधा', "VD.go('search')", 42)}${right}</div></div>
      <div class="vd-chhead">${VD.avatar(c, 78, '#fff')}<div><h2>${U(c.name)} ${VD.badge(c, 18)}</h2>${c.badge ? `<span class="vd-gr">${U(c.badge)}</span>` : ''}<small>@${esc(c.handle || 'me')} • ${num(c.subs + (D.subs[id] && !c.mine ? 1 : 0))} सदस्य • ${MR(vids.length)} व्हिडिओ${courses.length ? ' • ' + MR(courses.length) + ' कोर्स' : ''}</small></div></div>
      <p class="vd-desc" onclick="this.classList.toggle('open')">${U(c.desc || '')}</p>
      <div class="vd-pad row">${c.mine ? `<button class="vd-cta" onclick="VD.go('upload')">${I('v_cam', 26)}व्हिडिओ टाका</button><button class="vd-ghost" onclick="VD.go('studio')">${I('v_chart', 24)}स्टुडिओ</button>` : `<button class="vd-cta ${D.subs[id] ? 'done' : ''}" onclick="VD.sub('${jsq(id)}')">${D.subs[id] ? I('b_check', 24) + 'सदस्य आहात' : 'सदस्य व्हा'}</button><button class="vd-ghost sq ${D.bell[id] ? 'on' : ''}" aria-label="सूचना" onclick="VD.bellT('${jsq(id)}')">${I('b_bell', 24)}${D.bell[id] ? 'सगळ्या' : ''}</button>`}</div>
      <div class="vd-tabs scroll">${tabs.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="VD.S.chtab='${k}';VD.render()">${l}</button>`).join('')}</div>${body}${VD.nav('subs')}`;
  };
  VD.srow = (ill, t, v) => `<div class="vd-srow">${I(ill, 30)}<span><b>${t}</b><small>${v}</small></span></div>`;
  VD.after.channel = () => {};
  const goCh = VD.go;
  VD.go = (view, arg) => { if (view === 'channel' && arg !== S.arg) S.chtab = 'home'; goCh(view, arg); };

  // ---------- सदस्यत्व ----------
  V.subs = () => {
    const cs = VD.chans().filter((c) => D.subs[c.id]);
    const feed = VD.list((v) => D.subs[v.ch]).sort((a, b) => a.ago - b.ago);
    const sug = VD.chans().filter((c) => !D.subs[c.id] && !c.mine && VD.list((v) => v.ch === c.id).length).slice(0, 6);
    return `<div class="vd-hhead">${I('v_subs', 38)}<div class="vd-ht"><h1>सदस्यत्व</h1><small>${MR(cs.length)} चॅनलचे सदस्य</small></div>${VD.wbtn('g_poll', 'पोस्ट', "VD.go('posts')", 42)}</div>
      ${cs.length ? `<div class="vd-row tight">${cs.map((c) => `<button class="vd-subc" onclick="VD.go('channel','${jsq(c.id)}')">${VD.avatar(c, 58, D.bell[c.id] ? '#fb923c' : '')}<span>${U(c.short || c.name)}</span></button>`).join('')}</div>` : ''}
      ${feed.length ? VD.sec('v_play', 'नवीन व्हिडिओ') + feed.slice(0, 20).map((v) => VD.vrow(v)).join('') : VD.empty('v_subs', 'अजून कोणाचे सदस्य नाही', 'खालचे चॅनल पाहा')}
      ${sug.length ? VD.sec('flame', 'हे चॅनल पाहा') + sug.map((c) => `<div class="vd-chl">${VD.avatar(c, 46)}<span onclick="VD.go('channel','${jsq(c.id)}')"><b>${U(c.name)} ${VD.badge(c)}</b><small>${esc(c.cat)} • ${num(c.subs)} सदस्य</small></span><button class="vd-subb" onclick="VD.sub('${jsq(c.id)}')">सदस्य व्हा</button></div>`).join('') : ''}${VD.nav('subs')}`;
  };

  // ---------- शोध (बोर्ड १२) ----------
  const SF = [['all', 'सगळे'], ['video', 'व्हिडिओ'], ['channel', 'चॅनल'], ['course', 'कोर्स'], ['live', 'लाईव्ह']];
  function sRes() {
    const q = (S.q || '').trim(); const f = S.sf || 'all';
    if (!q) {
      const rec = D.searches.slice(0, 8);
      return (rec.length ? VD.sec('b_clock', 'अलीकडचे शोध', `<button class="vd-all" onclick="VD.D.searches=[];VD.save();VD.render()">पुसा</button>`) + `<div class="vd-chips wrap">${rec.map((r) => VD.chip('b_search', esc(r), 0, `VD.sq('${jsq(r)}')`)).join('')}</div>` : '') +
        VD.sec('flame', 'लोक हे शोधतात') + `<div class="vd-chips wrap">${['पुरणपोळी', 'अलंकार', 'बोंडअळी', 'रायगड', 'डेटा वाचवा', 'अभंग', 'मुलांच्या गोष्टी'].map((r) => VD.chip('', r, 0, `VD.sq('${jsq(r)}')`)).join('')}</div>`;
    }
    const lq = q.toLowerCase(); const words = lq.split(/\s+/).filter((w) => w.length > 1);
    const m = (s) => { s = String(s || '').toLowerCase(); return words.length && words.every((w) => s.includes(w.replace(/(ची|चा|चे|ला|ने|त)$/u, '').slice(0, Math.max(2, w.length - 1)))); };
    const any = (s) => { s = String(s || '').toLowerCase(); return words.some((w) => w.length > 2 && s.includes(w.slice(0, Math.max(3, w.length - 2)))); };
    let out = '';
    const chs = VD.chans().filter((c) => m(c.name + ' ' + c.cat + ' ' + c.desc) || any(c.name));
    if ((f === 'all' || f === 'channel') && chs.length) out += chs.slice(0, 3).map((c) => `<div class="vd-chl">${VD.avatar(c, 52)}<span onclick="VD.go('channel','${jsq(c.id)}')"><b>${U(c.name)} ${VD.badge(c)}</b><small>${c.badge ? esc(c.badge) + ' • ' : ''}${num(c.subs)} सदस्य</small></span>${c.mine ? '' : `<button class="vd-subb ${D.subs[c.id] ? 'on' : ''}" onclick="VD.sub('${jsq(c.id)}')">${D.subs[c.id] ? 'सदस्य' : 'सदस्य व्हा'}</button>`}</div>`).join('');
    if (f === 'all' || f === 'video') {
      const inside = [];
      VD.list().forEach((v) => (v.cc || []).forEach((c) => { if (any(c[2]) && inside.filter((x) => x.v === v).length < 1) inside.push({ v, c }); }));
      if (inside.length) out += VD.sec('m_lyrics', 'व्हिडिओच्या आत सापडलं') + inside.slice(0, 4).map(({ v, c }) => `<div class="vd-vrow">${VD.thumb(v, 120, 68, { onclick: `VD.open('${jsq(v.id)}',${c[0]})` })}<div class="vd-vt" onclick="VD.open('${jsq(v.id)}',${c[0]})"><b>${U(v.title)}</b><small><em class="vd-tm on">${fmt(c[0])}</em> “…${esc(c[2])}…”</small></div></div>`).join('');
      let vids = VD.list((v) => m(v.title + ' ' + v.desc + ' ' + (v.tags || '') + ' ' + v.cat + ' ' + VD.ch(v.ch).name) || any(v.title));
      if (S.short) vids = vids.filter((v) => (v.dur || 0) < 1200);
      if (vids.length) out += VD.sec('v_play', 'व्हिडिओ') + vids.map((v) => VD.vrow(v)).join('');
    }
    if (f === 'all' || f === 'course') { const cs = DATA.courses.filter((c) => m(c.title + ' ' + c.desc) || any(c.title)); if (cs.length) out += VD.sec('v_course', 'कोर्स') + `<div class="vd-row">${cs.map(VD.courseCard).join('')}</div>`; }
    if ((f === 'all' || f === 'live') && DATA.live && (m(DATA.live.title) || f === 'live')) out += VD.sec('v_live', 'लाईव्ह') + VD.liveCard();
    return out || VD.empty('b_search', `“${U(q)}” सापडलं नाही`, 'दुसरा शब्द वापरून पाहा');
  }
  V.search = () => `<div class="vd-top">${VD.wbtn('b_back', 'मागे', 'VD.back()||VD.home()', 42)}<div class="vd-sbar">${I('b_search', 22)}<input id="vdQ" value="${esc(S.q || '')}" placeholder="व्हिडिओ, चॅनल, कोर्स शोधा…" oninput="VD.sTyping(this.value)" onkeydown="if(event.key==='Enter')VD.sq(this.value)">${S.q ? `<button class="vd-x" aria-label="पुसा" onclick="VD.sq('')">${I('b_close', 22)}</button>` : ''}</div>${VD.gbtn('mic', 'बोलून शोधा', "VD.listen((t)=>VD.sq(t),'काय शोधायचं ते सांगा')", 44)}</div>
    ${S.heard ? `<small class="vd-heard">${I('mic', 16)}ऐकलं: “${esc(S.heard)}”</small>` : ''}
    <div class="vd-chips">${SF.map(([k, l]) => VD.chip('', l, (S.sf || 'all') === k, `VD.S.sf='${k}';VD.render()`)).join('')}${VD.chip('b_clock', '२० मि.पेक्षा कमी', S.short, 'VD.S.short=!VD.S.short;VD.render()')}${VD.chip('lang_mr', 'मराठी', true, "VD.toast('सगळे व्हिडिओ मराठीत आहेत')")}</div>
    <div id="vdSRes">${sRes()}</div>${VD.nav('explore')}`;
  VD.after.search = () => { const i = document.getElementById('vdQ'); if (i && !S.q) setTimeout(() => i.focus(), 100); };
  let sT = 0;
  VD.sTyping = (v) => { S.q = v; S.heard = ''; clearTimeout(sT); sT = setTimeout(() => { const r = document.getElementById('vdSRes'); if (r) { r.innerHTML = sRes(); VD.hydrate(r); } }, 220); };
  VD.sq = (q, heard) => {
    S.q = (q || '').trim(); S.heard = heard || '';
    if (S.q) { D.searches = [S.q].concat(D.searches.filter((x) => x !== S.q)).slice(0, 10); save(); }
    if (S.view !== 'search') VD.go('search'); else VD.render();
  };

  // ---------- तुमचं (बोर्ड १३) ----------
  V.library = () => {
    const nSubs = Object.keys(D.subs).length; const runC = DATA.courses.filter((c) => { const p = VD.courseProg(c); return p.done > 0 && p.done < p.total; }).length;
    const hist = Object.keys(D.hist).map(VD.v).filter(Boolean).filter(VD.allowed).sort((a, b) => D.hist[b.id].at - D.hist[a.id].at);
    const todayN = Object.keys(D.hist).filter((k) => new Date(D.hist[k].at).toISOString().slice(0, 10) === today()).length;
    const tile = (ill, t, s, fn) => `<button class="vd-tile" onclick="${fn}">${I(ill, 38)}<b>${t}</b><small>${s}</small></button>`;
    const dlN = Object.keys(D.dl).length;
    const scr = D.screen.day === today() ? D.screen.sec : 0; const mins = Math.round(scr / 60); const pct = Math.min(100, Math.round((mins / (D.set.limitMin || 60)) * 100));
    const my = VD.myCh();
    return `<div class="vd-hhead"><img class="vd-av" src="./img/vd/a_you.webp" alt="" style="width:52px;height:52px;box-shadow:0 0 0 3px #fb923c"><div class="vd-ht"><h1>तुमचं</h1><small>${MR(nSubs)} चॅनलचे सदस्य • ${MR(runC)} कोर्स चालू</small></div>${VD.wbtn('b_gear', 'सेटिंग्ज', 'VD.controls()', 42)}</div>
      <div class="vd-tiles">${tile('b_clock', 'इतिहास', `आज ${MR(todayN)} व्हिडिओ`, "VD.go('list','hist')")}${tile('bmk', 'नंतर पाहा', MR(D.later.length) + ' व्हिडिओ', "VD.go('list','later')")}${tile('b_download', 'डाउनलोड', MR(dlN) + ' • नेटशिवाय', "VD.go('list','dl')")}${tile('v_like', 'आवडलेले', MR(Object.keys(D.liked).length) + ' व्हिडिओ', "VD.go('list','liked')")}${tile('v_course', 'माझे कोर्स', MR(runC) + ' चालू', "VD.go('courses')")}${tile('l_note', 'माझ्या नोट्स', MR(D.notes.length) + ' नोट्स', "VD.go('list','notes')")}${tile('l_target', 'उजळणी', MR(D.miss.length) + ' चुकलेले प्रश्न', 'VD.review()')}${tile('m_trophy', 'गुण', MR(D.points) + ' • ' + MR(D.streak.n || 0) + ' दिवस', "VD.toast('क्विझ सोडवा, कोर्स पूर्ण करा — गुण वाढतील')")}</div>
      ${hist.length ? VD.sec('b_clock', 'अलीकडे पाहिलेले', VD.all_("VD.go('list','hist')")) + `<div class="vd-row">${hist.slice(0, 8).map((v) => VD.card(v, 150)).join('')}</div>` : ''}
      ${VD.sec('v_subs', 'तुमचं चॅनल')}
      ${my ? `<div class="vd-chl">${VD.avatar(my, 52)}<span onclick="VD.go('channel','me')"><b>${U(my.name)}</b><small>${MR(VD.myVids().length)} व्हिडिओ • ${MR(D.mine.videos.filter((v) => v.draft).length)} ड्राफ्ट</small></span>${I('b_chev', 18)}</div><div class="vd-pad row"><button class="vd-btn" onclick="VD.go('upload')">${I('v_cam', 20)}टाका</button><button class="vd-btn" onclick="VD.go('studio')">${I('v_chart', 20)}स्टुडिओ</button><button class="vd-btn" onclick="VD.go('golive')">${I('v_live', 20)}लाईव्ह</button></div>` : `<div class="vd-card vd-stepc">${I('v_cam', 44)}<span><b>तुमचं चॅनल बनवा</b><small>शेती, शिक्षण, व्यवसाय — तुमचं ज्ञान व्हिडिओतून सांगा</small></span><button class="vd-btn sm" onclick="VD.go('mych')">बनवा</button></div>`}
      ${VD.sec('m_gauge', 'डेटा वाचवा', '<span class="vd-cnt">कमी नेट? आम्ही सांभाळतो</span>')}
      <div class="vd-card">${VD.srowSw('b_download', 'Wi-Fi वर आपोआप डाउनलोड', '“नंतर पाहा” + कोर्सचे पुढचे धडे (३ पर्यंत)', D.set.wifiDl, "VD.D.set.wifiDl=!VD.D.set.wifiDl;VD.save();VD.render();VD.autoDl()")}${VD.srowSw('x_phones', 'मोबाईल डेटावर फक्त आवाज', 'चित्र नाही, फक्त ऐका', D.set.mobileAudio, "VD.D.set.mobileAudio=!VD.D.set.mobileAudio;VD.save();VD.render()")}</div>
      ${VD.sec('hour', 'आजचा स्क्रीन वेळ')}
      <div class="vd-card"><div class="vd-scr"><span class="vd-pring sm" style="--k:${pct * 3.6}deg"><b>${MR(pct)}%</b></span><span><b>${MR(mins)} मि. • मर्यादा ${MR(D.set.limitMin)} मि.</b><small>मर्यादा ओलांडली की आठवण देऊ</small></span></div><div class="vd-speeds">${[30, 60, 90, 120].map((m) => `<button class="${D.set.limitMin === m ? 'on' : ''}" onclick="VD.D.set.limitMin=${m};VD.save();VD.render()">${MR(m)} मि.</button>`).join('')}</div>${VD.srowSw('m_sleep', 'विश्रांतीची आठवण', 'दर ४५ मिनिटांनी “थोडा ब्रेक घ्या”', D.set.breakRemind, "VD.D.set.breakRemind=!VD.D.set.breakRemind;VD.save();VD.render()")}</div>
      ${VD.sec('group', 'कुटुंब')}
      <div class="vd-menu pad">${VD.mi('v_kids', 'मुलांचा मोड', 'VD.kidsEnter()', 'फक्त मंजूर व्हिडिओ • वेळेची मर्यादा • PIN')}${VD.mi('m_groupl', 'कोण पाहतंय? (प्रोफाइल)', "VD.go('profiles')", 'सध्या: ' + U(VD.prof().name) + ' • ' + esc(VD.prof().age))}${VD.mi('v_pin', 'जवळचे चॅनल', "VD.go('nearby')", esc(D.place))}${window.renderChannelsModule ? VD.mi('l_mega', 'मजकूर चॅनल (पोस्ट, क्विझ, नोट्स)', 'VD.oldChannels()', 'आधीचे चॅनल इथे आहेत') : ''}${VD.mi('lock', 'हक्क व तक्रार', "VD.go('rights')")}</div>${VD.nav('you')}`;
  };
  VD.srowSw = (ill, t, s, on, fn) => `<div class="vd-srow">${I(ill, 32)}<span><b>${t}</b><small>${s}</small></span>${VD.sw(on, fn, t)}</div>`;
  VD.oldChannels = () => { P.close(); document.body.classList.remove('vd-full'); window.renderChannelsModule(); document.body.classList.add('chn-full'); };
  VD.review = () => {
    const L = D.miss.map((m) => { const v = VD.v(m.vid); return v && v.quiz && v.quiz[m.qi] ? Object.assign({ vid: m.vid }, v.quiz[m.qi]) : null; }).filter(Boolean);
    if (!L.length) { toast('चुकलेले प्रश्न नाहीत — छान!'); return; }
    VD.quizAll(L[0].vid, L, 'उजळणी — चुकलेले प्रश्न');
  };

  V.list = (k) => {
    const T = { hist: ['इतिहास', 'b_clock'], later: ['नंतर पाहा', 'bmk'], dl: ['डाउनलोड', 'b_download'], liked: ['आवडलेले', 'v_like'], notes: ['माझ्या सगळ्या नोट्स', 'l_note'], mine: ['माझे व्हिडिओ', 'v_cam'] }[k] || ['यादी', 'v_play'];
    let ids = [];
    if (k === 'hist') ids = Object.keys(D.hist).sort((a, b) => D.hist[b].at - D.hist[a].at);
    if (k === 'later') ids = D.later; if (k === 'dl') ids = Object.keys(D.dl); if (k === 'liked') ids = Object.keys(D.liked);
    if (k === 'notes') {
      const by = {}; D.notes.forEach((n) => (by[n.vid] = by[n.vid] || []).push(n));
      const ks = Object.keys(by);
      return VD.head(T[0], MR(D.notes.length) + ' नोट्स', T[1]) + (ks.length ? ks.map((vid) => { const v = VD.v(vid); if (!v) return ''; return `<div class="vd-card"><div class="vd-cardh" onclick="VD.go('notes','${jsq(vid)}')">${VD.img(v, '', 'width:64px;height:36px;border-radius:8px;object-fit:cover')}<b>${U(v.title)}</b>${I('b_chev', 16)}</div>${by[vid].sort((a, b) => a.t - b.t).map((n) => `<div class="vd-note-r"><button class="vd-tm" onclick="VD.open('${jsq(vid)}',${n.t})">${fmt(n.t)}</button><p>${U(n.text)}</p></div>`).join('')}</div>`; }).join('') : VD.empty('l_note', 'अजून नोट्स नाहीत', 'व्हिडिओ पाहताना “माझ्या नोट्स” मध्ये लिहा'));
    }
    const vids = ids.map(VD.v).filter(Boolean).filter(VD.allowed);
    const clear = k === 'hist' && vids.length ? `<button class="vd-all" onclick="titviConfirm('इतिहास पुसायचा?').then((y)=>{if(y){VD.D.hist={};VD.save();VD.render()}})">पुसा</button>` : '';
    return VD.head(T[0], MR(vids.length) + ' व्हिडिओ', T[1], clear) + (vids.length ? vids.map((v) => VD.vrow(v, k === 'hist' ? { meta: `${U(VD.ch(v.ch).short)} • ${D.hist[v.id].done ? 'पूर्ण पाहिला' : fmt(D.hist[v.id].pos) + ' पर्यंत'}` } : null)).join('') : VD.empty(T[1], 'इथे अजून काही नाही', k === 'dl' ? 'व्हिडिओवर “डाउनलोड” दाबा — नेटशिवाय पाहता येईल' : ''));
  };

  // ---------- माझं चॅनल बनवा ----------
  V.mych = () => {
    const c = D.mine.ch || {}; const cats = ['शिक्षण', 'शेती', 'व्यवसाय', 'खाद्य', 'भक्ती', 'इतिहास', 'तंत्रज्ञान', 'स्थानिक', 'मनोरंजन', 'मुलांचे', 'इतर'];
    S.mc = S.mc || { name: c.name || '', handle: c.handle || '', cat: c.cat || 'शिक्षण', desc: c.desc || '', place: c.place || D.place, phone: c.phone || '', av: c.av || '' };
    const m = S.mc;
    return VD.head(c.name ? 'चॅनल बदला' : 'तुमचं चॅनल बनवा', 'नाव, प्रकार आणि ओळख', 'v_subs') + `<div class="vd-form pad">
      <button class="vd-avpick" onclick="document.getElementById('vdAvF').click()">${m.av ? VD.avatar({ av: m.av }, 84) : I('a_you', 84)}<small>फोटो बदला</small></button><input type="file" id="vdAvF" accept="image/*" hidden onchange="VD.mcAv(this)">
      <label>चॅनलचं नाव<input value="${esc(m.name)}" oninput="VD.S.mc.name=this.value" placeholder="उदा. पाटील शेती सल्ला"></label>
      <label>हँडल (@)<input value="${esc(m.handle)}" oninput="VD.S.mc.handle=this.value.replace(/[^a-z0-9_]/gi,'').toLowerCase()" placeholder="patil_sheti"></label>
      <label>प्रकार</label><div class="vd-chips wrap">${cats.map((k) => VD.chip('', k, m.cat === k, `VD.S.mc.cat='${k}';VD.render()`)).join('')}</div>
      <label>वर्णन<textarea oninput="VD.S.mc.desc=this.value" placeholder="तुमच्या चॅनलवर काय पाहायला मिळेल?">${esc(m.desc)}</textarea></label>
      <label>गाव / शहर<input value="${esc(m.place)}" oninput="VD.S.mc.place=this.value"></label>
      <label>संपर्क (ऐच्छिक)<input value="${esc(m.phone)}" inputmode="tel" oninput="VD.S.mc.phone=this.value"></label>
      <button class="vd-cta" onclick="VD.mcSave()">${I('b_check', 26)}जतन करा</button></div>`;
  };
  VD.mcAv = async (inp) => { const f = inp.files && inp.files[0]; if (!f || !media()) return; const id = await media().put(f); S.mc.av = 'idb:' + id; VD.render(); };
  VD.mcSave = () => {
    const m = S.mc; if (!m.name.trim()) { toast('चॅनलचं नाव लिहा'); return; }
    D.mine.ch = Object.assign(D.mine.ch || { subs: 0, founded: Date.now() }, { name: m.name.trim(), short: m.name.trim(), handle: m.handle || 'me', cat: m.cat, desc: m.desc, place: m.place, phone: m.phone, av: m.av || './img/vd/a_you.webp' });
    save(); S.mc = null; toast('चॅनल तयार ✓'); VD.back() || VD.go('channel', 'me');
  };

  // ---------- व्हिडिओ टाका (बोर्ड १४) + हक्क तपासणी (बोर्ड २७) ----------
  const UCATS = ['शिक्षण', 'शेती', 'व्यवसाय', 'भक्ती', 'खाद्य', 'इतिहास', 'तंत्रज्ञान', 'स्थानिक', 'मनोरंजन', 'मुलांचे'];
  V.upload = () => {
    if (!D.mine.ch) return VD.head('व्हिडिओ टाका', '', 'v_cam') + VD.empty('v_subs', 'आधी तुमचं चॅनल बनवा', 'एकदाच — नाव आणि प्रकार', `<button class="vd-btn" onclick="VD.go('mych')">${I('b_plus', 20)}चॅनल बनवा</button>`);
    const u = S.up;
    if (!u) return VD.head('व्हिडिओ टाका', esc(D.mine.ch.name), 'v_cam') + `<div class="vd-pad"><button class="vd-pick" onclick="document.getElementById('vdUpF').click()">${I('v_cam', 90)}<b>फोनमधून व्हिडिओ निवडा</b><small>किंवा कॅमेऱ्याने आत्ता शूट करा</small></button><input type="file" id="vdUpF" accept="video/*" hidden onchange="VD.upPick(this)"></div>
      <div class="vd-card"><div class="vd-cardh">${I('m_shield', 28)}<b>टाकण्याआधी</b></div><p class="vd-p">• स्वतः बनवलेला किंवा परवानगी असलेलाच व्हिडिओ टाका.<br>• दुसऱ्या कंपनीचं गाणं / चित्रपटाचा भाग परवानगीशिवाय नको.<br>• व्हिडिओ सध्या तुमच्या फोनमध्येच साठवला जातो; सर्व्हर जोडल्यावर सगळ्यांना दिसेल.</p></div>
      ${D.mine.videos.filter((v) => v.draft).length ? VD.sec('b_edit', 'ड्राफ्ट') + D.mine.videos.filter((v) => v.draft).map((v) => `<div class="vd-chl">${I('b_edit', 36)}<span onclick="VD.upDraft('${v.id}')"><b>${esc(v.title || 'नाव नाही')}</b><small>ड्राफ्ट • ${fmt(v.dur)}</small></span><button class="vd-more" aria-label="काढा" onclick="VD.upDel('${v.id}')">${I('b_trash', 18)}</button></div>`).join('') : ''}`;
    if (u.step === 'rights') return VD.rightsStep();
    const d = u.dur || 0; const tr = u.trim || [0, d];
    const th = (u.thumbs || []).map((t, i) => `<button class="vd-thsel ${u.thumbSel === i ? 'on' : ''}" onclick="VD.S.up.thumbSel=${i};VD.render()"><img src="${t.url}" alt="">${i === 3 ? '<em>स्वतःचा</em>' : ''}</button>`).join('');
    const ext = (ill, t, s, fn) => `<button class="vd-ext" onclick="${fn}">${I(ill, 30)}<b>${t}</b><small>${s}</small></button>`;
    return VD.head('व्हिडिओ टाका', esc(D.mine.ch.name), 'v_cam', VD.gbtn('b_close', 'रद्द करा', 'VD.upCancel()', 40)) + `
      <div class="vd-uprev"><video id="vdUpV" src="${u.url}" playsinline controls preload="metadata"></video></div>
      <div class="vd-card"><div class="vd-cardh">${I('m_trim', 26)}<b>कापा: ${fmt(tr[0])} ते ${fmt(tr[1])}</b><span class="vd-cnt">${fmt(tr[1] - tr[0])}</span></div>
        <label class="vd-rng">सुरुवात<input type="range" min="0" max="${Math.floor(d)}" value="${Math.floor(tr[0])}" onchange="VD.upTrim(0,this.value)"></label><label class="vd-rng">शेवट<input type="range" min="0" max="${Math.floor(d)}" value="${Math.floor(tr[1])}" onchange="VD.upTrim(1,this.value)"></label></div>
      ${VD.sec('l_photo', 'थंबनेल')}<div class="vd-row tight">${th || '<small class="vd-sub2">चित्रे बनत आहेत…</small>'}<button class="vd-thsel add" onclick="document.getElementById('vdThF').click()">${I('l_photo', 30)}<em>फोटो</em></button><input type="file" id="vdThF" accept="image/*" hidden onchange="VD.upThumb(this)"></div>
      <div class="vd-form pad"><label>शीर्षक <button class="vd-link" onclick="VD.upSuggest()">${I('ai', 16)}सुचवा</button><input id="vdUT" value="${esc(u.title)}" oninput="VD.S.up.title=this.value" placeholder="उदा. कापसावरील बोंडअळी — सोपे उपाय"></label>
      <label>वर्णन<textarea oninput="VD.S.up.desc=this.value" placeholder="व्हिडिओत काय आहे?">${esc(u.desc)}</textarea></label></div>
      <div class="vd-chips wrap">${UCATS.map((k) => VD.chip('', k, u.cat === k, `VD.S.up.cat='${k}';VD.render()`)).join('')}</div>
      <div class="vd-seg">${[['public', 'सार्वजनिक'], ['link', 'फक्त लिंक'], ['private', 'खाजगी']].map(([k, l]) => `<button class="${u.vis === k ? 'on' : ''}" onclick="VD.S.up.vis='${k}';VD.render()">${l}</button>`).join('')}</div>
      <div class="vd-card">${VD.srowSw('cal', 'वेळ ठरवून प्रकाशित करा', u.sched ? new Date(u.publishAt).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' }) : 'आत्ताच', !!u.sched, 'VD.upSched()')}</div>
      ${VD.sec('v_play', 'टिटवी जोडण्या')}<div class="vd-exts">
        ${ext('b_note', 'अध्याय', u.chapters.length ? MR(u.chapters.length) + ' जोडले' : 'वेळ + नाव', 'VD.upChapter()')}
        ${ext('v_cc', 'सबटायटल', u.cc.length ? 'मराठी ✓ (' + MR(u.cc.length) + ' ओळी)' : '.srt / .vtt फाईल', "document.getElementById('vdCcF').click()")}
        ${ext('l_target', 'क्विझ', u.quiz.length ? MR(u.quiz.length) + ' प्रश्न जोडले' : 'प्रश्न जोडा', 'VD.upQuiz()')}
        ${ext('l_pdf', 'नोट्स', u.notesText ? 'जोडल्या ✓' : 'जोडा', 'VD.upNotes()')}
        ${ext('l_tag', 'उत्पादन', u.product ? '₹' + MR(u.product.price) : 'किंमत, संपर्क', 'VD.upProduct()')}
        ${ext('v_kids', 'मुलांसाठी', u.kids ? 'हो' : 'नाही', 'VD.S.up.kids=!VD.S.up.kids;VD.render()')}
      </div><input type="file" id="vdCcF" accept=".srt,.vtt,text/vtt" hidden onchange="VD.upCc(this)">
      <div class="vd-pad row"><button class="vd-ghost" onclick="VD.upSave(true)">${I('b_edit', 22)}ड्राफ्ट</button><button class="vd-cta" onclick="VD.upNext()">${I('m_shield', 26)}हक्क तपासा व प्रकाशित करा</button></div>`;
  };
  VD.upPick = (inp) => {
    const f = inp.files && inp.files[0]; if (!f) return;
    if (f.size > 600 * 1048576) { toast('व्हिडिओ ६०० MB पेक्षा मोठा आहे — लहान करून टाका'); return; }
    const url = URL.createObjectURL(f);
    S.up = { file: f, url, dur: 0, trim: null, thumbs: [], thumbSel: 0, title: f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 80), desc: '', cat: (D.mine.ch && D.mine.ch.cat) || 'शिक्षण', vis: 'public', sched: false, publishAt: 0, chapters: [], cc: [], quiz: [], notesText: '', product: null, kids: false, rating: 'U', step: 'edit', rights: {} };
    const tv = document.createElement('video'); tv.preload = 'auto'; tv.muted = true; tv.playsInline = true; tv.src = url;
    tv.onloadedmetadata = async () => {
      S.up.dur = tv.duration || 0; S.up.trim = [0, S.up.dur]; VD.render();
      const grab = (t) => new Promise((res) => { tv.onseeked = () => { try { const c = document.createElement('canvas'); const w = 480; c.width = w; c.height = Math.round(w * (tv.videoHeight || 270) / (tv.videoWidth || 480)); c.getContext('2d').drawImage(tv, 0, 0, c.width, c.height); c.toBlob((b) => res(b), 'image/jpeg', 0.8); } catch (e) { res(null); } }; tv.currentTime = t; });
      for (const f2 of [0.2, 0.5, 0.8]) { const b = await grab(S.up.dur * f2); if (b && S.up) S.up.thumbs.push({ blob: b, url: URL.createObjectURL(b) }); }
      if (S.view === 'upload') VD.render();
    };
    VD.render();
  };
  VD.upTrim = (k, v) => { const u = S.up; u.trim[k] = +v; if (u.trim[1] <= u.trim[0] + 1) u.trim[k ? 1 : 0] = k ? Math.min(u.dur, u.trim[0] + 1) : Math.max(0, u.trim[1] - 1); const pv = document.getElementById('vdUpV'); if (pv) pv.currentTime = u.trim[k]; VD.render(); };
  VD.upThumb = (inp) => { const f = inp.files && inp.files[0]; if (!f) return; S.up.thumbs[3] = { blob: f, url: URL.createObjectURL(f) }; S.up.thumbSel = 3; VD.render(); };
  VD.upSuggest = async () => {
    const u = S.up;
    if (u.desc && window.titviAsk) { const t = String(await window.titviAsk('या वर्णनावरून व्हिडिओसाठी एक छोटं, आकर्षक मराठी शीर्षक दे (फक्त शीर्षक): ' + u.desc) || '').replace(/^["“]|["”]$/g, ''); if (t) { u.title = t.slice(0, 90); VD.render(); return; } }
    if (u.desc) { u.title = u.desc.split(/[.?!।\n]/)[0].slice(0, 70); VD.render(); toast('वर्णनावरून सुचवलं'); } else toast('आधी वर्णन लिहा — त्यावरून शीर्षक सुचवू');
  };
  VD.upSched = async () => {
    const u = S.up; if (u.sched) { u.sched = false; u.publishAt = 0; VD.render(); return; }
    const def = new Date(Date.now() + 864e5); def.setHours(8, 0, 0, 0);
    const s = (await window.titviPrompt('कधी प्रकाशित करायचं? (YYYY-MM-DD HH:MM)', def.toISOString().slice(0, 10) + ' 08:00')); if (!s) return;
    const t = new Date(s.replace(' ', 'T')).getTime(); if (!t || t < Date.now()) { toast('भविष्यातली वेळ लिहा'); return; }
    u.sched = true; u.publishAt = t; VD.render();
  };
  VD.upChapter = async () => {
    const u = S.up; const list = u.chapters.map((c) => `${fmt(c[0])} ${c[1]}`).join('\n');
    const s = (await window.titviPrompt(`अध्याय: प्रत्येक ओळीत “मिनिट:सेकंद नाव” (उदा. 0:00 ओळख)\n\nआत्ता:\n${list || '—'}`, list.replace(/[०-९]/g, (d) => '०१२३४५६७८९'.indexOf(d))));
    if (s == null) return;
    u.chapters = s.split('\n').map((l) => { const m = l.trim().match(/^(\d+):(\d{1,2})\s+(.+)$/); return m ? [(+m[1]) * 60 + (+m[2]), m[3]] : null; }).filter(Boolean).sort((a, b) => a[0] - b[0]);
    if (u.chapters.length && u.chapters[0][0] > 0) u.chapters.unshift([0, 'सुरुवात']);
    VD.render();
  };
  function parseSubs(txt) {
    const out = []; const blocks = txt.replace(/\r/g, '').split(/\n\n+/);
    const tm = (s) => { const m = s.trim().replace(',', '.').match(/(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)/); return m ? (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + parseFloat(m[3]) : null; };
    blocks.forEach((b) => { const ls = b.split('\n'); const i = ls.findIndex((l) => l.includes('-->')); if (i < 0) return; const [a, z] = ls[i].split('-->'); const s = tm(a), e = tm(z); const t = ls.slice(i + 1).join(' ').replace(/<[^>]+>/g, '').trim(); if (s != null && e != null && t) out.push([Math.round(s * 100) / 100, Math.round(e * 100) / 100, t]); });
    return out;
  }
  VD.upCc = async (inp) => { const f = inp.files && inp.files[0]; if (!f) return; const cc = parseSubs(await f.text()); if (!cc.length) { toast('सबटायटल फाईल वाचता आली नाही'); return; } S.up.cc = cc; VD.render(); toast(MR(cc.length) + ' ओळी जोडल्या ✓'); };
  VD.upQuiz = async () => {
    const u = S.up; const t = (await window.titviPrompt('कोणत्या वेळी प्रश्न यावा? (मिनिट:सेकंद)', '0:30')); if (!t) return; const m = t.match(/(\d+):(\d+)/); if (!m) return;
    const q = ((await window.titviPrompt('प्रश्न:')) || '').trim(); if (!q) return;
    const opts = ((await window.titviPrompt('४ पर्याय, स्वल्पविरामाने (पहिला बरोबर):')) || '').split(',').map((x) => x.trim()).filter(Boolean); if (opts.length < 2) { toast('किमान २ पर्याय हवेत'); return; }
    const exp = ((await window.titviPrompt('स्पष्टीकरण (ऐच्छिक):')) || '').trim();
    const correct = opts[0]; const sh = opts.slice().sort(() => Math.random() - 0.5);
    u.quiz.push({ t: (+m[1]) * 60 + (+m[2]), q, opts: sh, c: sh.indexOf(correct), exp }); u.quiz.sort((a, b) => a.t - b.t); VD.render();
  };
  VD.upNotes = async () => { const s = (await window.titviPrompt('नोट्स लिहा (प्रेक्षकांना “नोट्स” मध्ये दिसतील):', S.up.notesText || '')); if (s == null) return; S.up.notesText = s.trim(); VD.render(); };
  VD.upProduct = async () => { const t = ((await window.titviPrompt('उत्पादनाचं नाव (रिकामं = काढा):', (S.up.product || {}).title || '')) || '').trim(); if (!t) { S.up.product = null; VD.render(); return; } const p = +((await window.titviPrompt('किंमत ₹:', '')) || 0); const mrp = +((await window.titviPrompt('मूळ किंमत ₹ (ऐच्छिक):', '')) || 0); S.up.product = { title: t, price: p, mrp: mrp > p ? mrp : Math.round(p * 1.0001) }; VD.render(); };
  VD.upCancel = async () => { if (S.up && !(await window.titviConfirm('हा व्हिडिओ टाकणं रद्द करायचं?'))) return; S.up = null; VD.render(); };
  VD.upNext = () => { const u = S.up; if (!u.title.trim()) { toast('शीर्षक लिहा'); return; } if (!u.dur) { toast('व्हिडिओ अजून तयार होत आहे…'); return; } u.step = 'rights'; u.rstep = 1; VD.render(); const m = document.getElementById('mainView'); if (m) m.scrollTop = 0; };
  // हक्क तपासणी — ४ पायऱ्या
  VD.rightsStep = () => {
    const u = S.up; const r = u.rights; const k = u.rstep || 1;
    const stp = ['मालकी', 'संगीत', 'वय', 'नियम'].map((l, i) => `<span class="${i + 1 < k ? 'done' : i + 1 === k ? 'cur' : ''}"><i>${i + 1 < k ? '✓' : MR(i + 1)}</i>${l}</span>`).join('');
    const opt = (key, val, label, sub) => `<button class="vd-ropt ${r[key] === val ? 'on' : ''}" onclick="VD.S.up.rights.${key}='${val}';VD.render()"><i></i><span><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;
    let body = '';
    if (k === 1) body = `<h3 class="vd-rq">हा व्हिडिओ कोणाचा आहे?</h3>${opt('own', 'me', 'मी स्वतः बनवला आहे')}${opt('own', 'perm', 'दुसऱ्याचा — पण लेखी परवानगी आहे')}${opt('own', 'other', 'दुसऱ्याचा आहे (टीव्ही, चित्रपट, दुसऱ्याचा व्हिडिओ)')}${r.own === 'other' ? `<div class="vd-warn">${I('lock', 30)}<span><b>हा व्हिडिओ टाकता येणार नाही</b><small>परवानगीशिवाय दुसऱ्याचा व्हिडिओ टाकणं कायद्याने चुकीचं आहे.</small></span></div>` : ''}`;
    if (k === 2) body = `<h3 class="vd-rq">व्हिडिओमध्ये गाणं / संगीत आहे का?</h3>${opt('music', 'none', 'संगीत नाही / माझं स्वतःचं')}${opt('music', 'titvi', 'टिटवी म्युझिकमधलं मोफत गाणं')}${opt('music', 'perm', 'दुसऱ्या कंपनीचं गाणं — परवानगी आहे')}${opt('music', 'noperm', 'दुसऱ्या कंपनीचं गाणं — परवानगी नाही')}
      ${r.music === 'noperm' ? `<div class="vd-warn">${I('l_music', 34)}<span><b>गाण्याची परवानगी नाही</b><small>काय करायचं ते निवडा:</small></span></div>${opt('fix', 'mute', 'व्हिडिओचा आवाज बंद करून टाका', 'चित्र राहील, गाणं ऐकू येणार नाही')}${opt('fix', 'change', 'गाणं बदला', 'स्वतःचं किंवा मोफत गाणं लावून पुन्हा टाका')}` : ''}`;
    if (k === 3) body = `<h3 class="vd-rq">कोणत्या वयासाठी योग्य?</h3>${[['U', 'सर्वांसाठी (U)'], ['U/A 7+', '७ वर्षांपुढे (U/A 7+)'], ['U/A 13+', '१३ वर्षांपुढे'], ['U/A 16+', '१६ वर्षांपुढे'], ['A', 'फक्त प्रौढ (A)']].map(([v2, l]) => opt('age', v2, l)).join('')}`;
    if (k === 4) body = `<h3 class="vd-rq">टिटवीचे नियम</h3><div class="vd-card"><p class="vd-p">• हिंसा, द्वेष, शिवीगाळ नाही<br>• फसवणूक, खोटी माहिती, खोटे उपचार नाहीत<br>• दुसऱ्याची खाजगी माहिती / फोटो परवानगीशिवाय नाही<br>• मुलांसाठीच्या व्हिडिओत जाहिरात-फसवणूक नाही</p></div>${opt('rules', 'ok', 'मी हे नियम पाळले आहेत')}<small class="vd-note">आपोआप गाणं ओळखणं (Content ID) सर्व्हर जोडल्यावर येईल — आत्ता तपासणी तुमच्या उत्तरांवरून होते. चुकीचं उत्तर दिल्यास व्हिडिओ काढला जाऊ शकतो.</small>`;
    const can = k === 1 ? r.own && r.own !== 'other' : k === 2 ? r.music && (r.music !== 'noperm' || r.fix === 'mute') : k === 3 ? !!r.age : r.rules === 'ok';
    const changeSong = k === 2 && r.music === 'noperm' && r.fix === 'change';
    return VD.head('हक्क तपासणी', 'प्रकाशित करण्याआधी ४ पायऱ्या', 'm_shield', '', `VD.S.up.rstep>1?(VD.S.up.rstep--,VD.render()):(VD.S.up.step='edit',VD.render())`) + `<div class="vd-stepper">${stp}</div><div class="vd-pad">${body}</div>
      <div class="vd-pad">${changeSong ? `<button class="vd-cta" onclick="VD.S.up.step='edit';VD.render()">${I('b_back', 24)}परत जा — गाणं बदला</button>` : k < 4 ? `<button class="vd-cta" ${can ? '' : 'disabled'} onclick="VD.S.up.rstep++;VD.render()">पुढे${I('b_chev', 20)}</button>` : `<button class="vd-cta" ${can ? '' : 'disabled'} onclick="VD.upSave(false)">${I('b_check', 26)}प्रकाशित करा</button>`}</div>`;
  };
  VD.upSave = async (draft) => {
    const u = S.up; if (!u || !media()) return;
    if (!draft && !u.rights.rules) { toast('आधी हक्क तपासणी पूर्ण करा'); return; }
    toast('जतन करत आहे…');
    try {
      const mediaId = u.mediaId || await media().put(u.file); u.mediaId = mediaId;
      let thumbId = ''; const t = u.thumbs[u.thumbSel] || u.thumbs[0]; if (t) thumbId = await media().put(t.blob);
      const id = u.id || 'my' + Date.now();
      const rec = { id, mediaId, thumbId, title: u.title.trim(), desc: u.desc.trim(), cat: u.cat, dur: Math.round(((u.trim ? u.trim[1] - u.trim[0] : u.dur) || u.dur) * 10) / 10, fullDur: u.dur, trim: u.trim && (u.trim[0] > 0.5 || u.trim[1] < u.dur - 0.5) ? u.trim : null, vis: u.vis, at: Date.now(), publishAt: u.sched ? u.publishAt : 0,
        chapters: u.chapters, cc: u.cc, quiz: u.quiz, notesText: u.notesText, product: u.product, kids: u.kids ? 1 : 0, rating: u.rights.age || 'U', muted: u.rights.fix === 'mute' ? 1 : 0, rights: u.rights, views: 0, draft: !!draft,
        summary: u.chapters.map((c) => [c[0], c[1]]) };
      if (rec.kids && D.kids) D.kids.ok.me = 1;
      D.mine.videos = D.mine.videos.filter((x) => x.id !== id); D.mine.videos.unshift(rec); save();
      S.up = null; toast(draft ? 'ड्राफ्ट जतन ✓' : u.sched ? 'ठरलेल्या वेळी प्रकाशित होईल ✓' : 'व्हिडिओ प्रकाशित झाला ✓');
      if (draft) VD.render(); else { S.stack = []; S.view = 'home'; VD.go('channel', 'me'); }
    } catch (e) { toast('जतन झालं नाही — फोनमध्ये जागा आहे का ते पाहा'); }
  };
  VD.upDraft = async (id) => {
    const v = D.mine.videos.find((x) => x.id === id); if (!v || !media()) return; const b = await media().get(v.mediaId); if (!b) { toast('फाईल सापडली नाही'); return; }
    S.up = { id: v.id, mediaId: v.mediaId, file: b, url: URL.createObjectURL(b), dur: v.fullDur || v.dur, trim: v.trim || [0, v.fullDur || v.dur], thumbs: [], thumbSel: 0, title: v.title, desc: v.desc, cat: v.cat, vis: v.vis, sched: !!v.publishAt, publishAt: v.publishAt, chapters: v.chapters || [], cc: v.cc || [], quiz: v.quiz || [], notesText: v.notesText || '', product: v.product, kids: !!v.kids, step: 'edit', rights: v.rights || {} };
    if (v.thumbId) { const tb = await media().get(v.thumbId); if (tb) S.up.thumbs = [{ blob: tb, url: URL.createObjectURL(tb) }]; }
    VD.render();
  };
  VD.upDel = async (id) => { if (!(await window.titviConfirm('ड्राफ्ट काढायचा?'))) return; const v = D.mine.videos.find((x) => x.id === id); D.mine.videos = D.mine.videos.filter((x) => x.id !== id); save(); if (v && media()) { media().del(v.mediaId); if (v.thumbId) media().del(v.thumbId); } VD.render(); };
  VD.myDel = async (id) => { if (!(await window.titviConfirm('हा व्हिडिओ कायमचा काढायचा?'))) return; const v = D.mine.videos.find((x) => x.id === id); D.mine.videos = D.mine.videos.filter((x) => x.id !== id); save(); if (v && media()) { media().del(v.mediaId); if (v.thumbId) media().del(v.thumbId); } if (P.cur && P.cur.id === id) P.close(); VD.render(); };

  // ---------- स्टुडिओ (बोर्ड १५) ----------
  V.studio = () => {
    if (!D.mine.ch) return VD.head('स्टुडिओ', '', 'v_chart') + VD.empty('v_chart', 'आधी तुमचं चॅनल बनवा', '', `<button class="vd-btn" onclick="VD.go('mych')">चॅनल बनवा</button>`);
    const per = S.per || 7; const days = []; for (let i = per - 1; i >= 0; i--) days.push(new Date(Date.now() - i * 864e5).toISOString().slice(0, 10));
    const L = (d) => D.log[d] || { mv: 0, mine: {} };
    const views = days.reduce((a, d) => a + (L(d).mv || 0), 0); const secs = days.reduce((a, d) => a + Object.values(L(d).mine || {}).reduce((x, y) => x + y, 0), 0);
    const mine = VD.myVids(); const qa = Object.keys(D.quiz).filter((k) => mine.some((v) => k.startsWith(v.id + '_'))).length;
    const last7 = []; for (let i = 6; i >= 0; i--) last7.push(new Date(Date.now() - i * 864e5));
    const vals = last7.map((d) => L(d.toISOString().slice(0, 10)).mv || 0); const mx = Math.max(1, ...vals);
    const DN = ['रवि', 'सोम', 'मंगळ', 'बुध', 'गुरू', 'शुक्र', 'शनि'];
    const stuckV = mine.map((v) => [v, (D.stuck[v.id] || [])]).filter((x) => x[1].length).sort((a, b) => b[1].length - a[1].length)[0];
    let stuckH = '';
    if (stuckV) { const [v, ts] = stuckV; const B = 20; const bins = new Array(B).fill(0); ts.forEach((t) => bins[Math.min(B - 1, Math.floor(t / (v.dur || 60) * B))]++); const m2 = Math.max(...bins); const pk = bins.indexOf(m2); stuckH = `<div class="vd-card"><div class="vd-cardh">${I('v_q', 26)}<b>“हे समजलं नाही” — कुठे?</b></div><small class="vd-sub2">${U(v.title)}</small><div class="vd-heat red">${bins.map((b, i) => `<i style="height:${6 + (b / m2) * 40}px" class="${i === pk ? 'pk' : ''}"></i>`).join('')}</div><div class="vd-heatl"><span>०:००</span><b>${fmt((pk + 0.5) / B * v.dur)} — ${MR(m2)} वेळा</b><span>${fmt(v.dur)}</span></div><small class="vd-note">सुचवण: या भागावर छोटा, सोपा व्हिडिओ बनवा</small></div>`; }
    const top = mine.slice().sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);
    return VD.head('स्टुडिओ', esc(D.mine.ch.name), 'v_chart', VD.gbtn('b_plus', 'व्हिडिओ टाका', "VD.go('upload')", 42)) + `
      <div class="vd-seg">${[[7, '७ दिवस'], [28, '२८ दिवस'], [365, 'वर्ष']].map(([k, l]) => `<button class="${per === k ? 'on' : ''}" onclick="VD.S.per=${k};VD.render()">${l}</button>`).join('')}</div>
      <div class="vd-kpis"><div>${I('v_play', 28)}<small>व्ह्यूज</small><b>${num(views)}</b></div><div>${I('b_clock', 28)}<small>पाहण्याचा वेळ</small><b>${MR((secs / 3600).toFixed(1))} तास</b></div><div>${I('v_subs', 28)}<small>सदस्य</small><b>${num(D.mine.ch.subs || 0)}</b></div><div>${I('l_target', 28)}<small>क्विझ उत्तरं</small><b>${MR(qa)}</b></div></div>
      <div class="vd-card"><div class="vd-cardh">${I('v_chart', 26)}<b>व्ह्यूज — या आठवड्यात</b><span class="vd-cnt">${MR(vals.reduce((a, b) => a + b, 0))}</span></div><div class="vd-bars">${vals.map((x, i) => `<span><i style="height:${8 + (x / mx) * 90}px"></i><small>${DN[last7[i].getDay()]}</small></span>`).join('')}</div></div>
      ${stuckH}
      ${VD.sec('flame', 'सर्वात जास्त चाललेले')}${top.length ? top.map((v) => `<div class="vd-vrow">${VD.thumb(v, 120, 68)}<div class="vd-vt"><b>${U(v.title)}</b><small>${MR(v.views || 0)} व्ह्यूज${v.publishAt && v.publishAt > Date.now() ? ' • ठरलेल्या वेळी येईल' : ''} • ${v.vis === 'private' ? 'खाजगी' : v.vis === 'link' ? 'फक्त लिंक' : 'सार्वजनिक'}</small></div><button class="vd-more" aria-label="काढा" onclick="VD.myDel('${v.id}')">${I('b_trash', 18)}</button></div>`).join('') : VD.empty('v_cam', 'अजून व्हिडिओ नाहीत', '', `<button class="vd-btn" onclick="VD.go('upload')">${I('v_cam', 20)}पहिला व्हिडिओ</button>`)}
      ${VD.sec('chat', 'कमेंट्स सांभाळा')}<div class="vd-card">${VD.srow('m_shield', `${MR(D.hidden || 0)} कमेंट्स थांबवल्या`, 'ब्लॉक शब्द: ' + MR(D.blocked.length) + ' — ' + esc(D.blocked.join(', ')))}<button class="vd-btn wide" onclick="VD.blockEdit()">${I('b_edit', 18)}ब्लॉक शब्द बदला</button></div>
      <small class="vd-note pad">आकडे सध्या फक्त या फोनवरचे आहेत. सर्व्हर जोडल्यावर सगळ्या प्रेक्षकांचे आकडे दिसतील.</small>`;
  };
  VD.blockEdit = async () => { const s = (await window.titviPrompt('ब्लॉक करायचे शब्द (स्वल्पविरामाने):', D.blocked.join(', '))); if (s == null) return; D.blocked = s.split(',').map((x) => x.trim()).filter(Boolean); save(); VD.render(); };

  // ---------- लाईव्ह (बोर्ड १६) ----------
  VD.liveCard = () => {
    const L = DATA.live; if (!L) return ''; const c = VD.ch(L.ch); const rk = 'live_' + today(); const h = new Date().getHours();
    return `<div class="vd-livec">${I('v_live', 50)}<span><b>${U(L.title)}</b><small>${U(c.short)} • ${h >= L.hour && h < L.hour + 2 ? 'आत्ता वेळ झाली' : 'आज संध्या ' + MR(L.hour - 12) + ' वा.'}</small></span><button class="vd-rem ${D.reminders[rk] ? 'on' : ''}" onclick="VD.remind('${rk}')">${I(D.reminders[rk] ? 'b_check' : 'b_bell', 18)}${D.reminders[rk] ? 'आठवण ठेवली' : 'आठवण'}</button></div>`;
  };
  V.live = () => {
    const L = DATA.live; const c = L ? VD.ch(L.ch) : null;
    return VD.head('लाईव्ह', 'प्रश्नोत्तरं • पोल • चॅट', 'v_live') + (L ? VD.sec('cal', 'आज ठरलेलं') + VD.liveCard() + `<div class="vd-card"><p class="vd-p">${U(c.name)} यांचं लाईव्ह ठरलेल्या वेळी इथे दिसेल. लाईव्ह पाहणं व चॅट <b>सर्व्हर जोडल्यावर</b> सुरू होईल — तोपर्यंत आठवण ठेवा आणि त्यांचे व्हिडिओ पाहा.</p><button class="vd-btn wide" onclick="VD.go('channel','${jsq(L.ch)}')">${I('v_subs', 20)}चॅनल पाहा</button></div>` : '') +
      VD.sec('v_cam', 'तुम्ही लाईव्ह जा') + `<div class="vd-card vd-stepc">${I('v_live', 48)}<span><b>कॅमेऱ्यासमोर लाईव्ह</b><small>पोल, पिन प्रश्न, चॅट — संपल्यावर रेकॉर्डिंग तुमच्या चॅनलवर जतन होईल</small></span></div><div class="vd-pad"><button class="vd-cta" onclick="VD.go('golive')">${I('v_live', 28)}लाईव्ह सुरू करा</button></div>`;
  };
  const LV = { stream: null, rec: null, chunks: [], start: 0, chat: [], poll: null, pin: '', tick: 0 };
  V.golive = () => {
    if (!D.mine.ch) return VD.head('लाईव्ह', '', 'v_live') + VD.empty('v_subs', 'आधी तुमचं चॅनल बनवा', '', `<button class="vd-btn" onclick="VD.go('mych')">चॅनल बनवा</button>`);
    const on = !!LV.rec; const el = on ? (Date.now() - LV.start) / 1000 : 0;
    const p = LV.poll; const tot = p ? p.votes.reduce((a, b) => a + b, 0) || 1 : 1;
    return `<div class="vd-livebox"><video id="vdCam" playsinline muted autoplay></video>${on ? `<span class="vd-lbadge">LIVE</span><span class="vd-lview">${I('b_clock', 16)}<b id="vdLT">${fmt(el)}</b></span>` : ''}<button class="vd-lflip" onclick="VD.liveFlip()" aria-label="कॅमेरा बदला">${I('b_repeat', 22)}</button></div>
      <div class="vd-wt"><h2 id="vdLTitle">${esc(LV.title || D.mine.ch.name + ' — लाईव्ह')}</h2><small>${U(D.mine.ch.name)} • ${on ? 'चालू आहे • रेकॉर्ड होत आहे' : 'सुरू व्हायचंय'}</small></div>
      ${on ? '' : `<div class="vd-form pad"><label>लाईव्हचं नाव<input value="${esc(LV.title || '')}" oninput="VD.LV.title=this.value" placeholder="उदा. सराव परीक्षा — प्रश्नोत्तरं"></label></div><div class="vd-pad"><button class="vd-cta red" onclick="VD.liveStart()">${I('v_live', 28)}लाईव्ह सुरू करा</button></div><small class="vd-note pad">इतर लोकांना लाईव्ह दिसण्यासाठी सर्व्हर लागेल. आत्ता हे रेकॉर्ड होऊन तुमच्या चॅनलवर व्हिडिओ म्हणून जतन होईल.</small>`}
      ${p ? `<div class="vd-card"><div class="vd-cardh">${I('g_poll', 26)}<b>लाईव्ह पोल: ${U(p.q)}</b><span class="vd-cnt">${MR(tot)} मतं</span></div><div class="vd-poll">${p.opts.map((o, i) => `<button onclick="VD.lvVote(${i})"><i style="width:${Math.round(p.votes[i] / tot * 100)}%"></i><span>${U(o)}</span><em>${MR(Math.round(p.votes[i] / tot * 100))}%</em></button>`).join('')}</div></div>` : ''}
      ${LV.pin ? `<div class="vd-pinq">${I('v_pin', 20)}<span><b>पिन प्रश्न:</b> ${esc(LV.pin)}</span></div>` : ''}
      ${on ? `<div class="vd-pad row"><button class="vd-btn" onclick="VD.lvPoll()">${I('g_poll', 18)}पोल</button><button class="vd-btn" onclick="VD.lvPin()">${I('v_pin', 18)}पिन</button><button class="vd-btn red" onclick="VD.liveEnd(true)">${I('b_close', 18)}संपवा</button></div>` : ''}
      <div class="vd-lchat">${LV.chat.map((m) => `<div><b>${U(m.who)}</b> ${U(m.text)}</div>`).join('') || '<small class="vd-sub2">लाईव्ह चॅट इथे दिसेल</small>'}</div>
      <div class="vd-inbar fix"><input id="vdLIn" placeholder="लाईव्ह चॅटमध्ये लिहा…" onkeydown="if(event.key==='Enter')VD.lvSay()"><button class="vd-send" aria-label="पाठवा" onclick="VD.lvSay()">${I('g_send', 24)}</button></div>`;
  };
  VD.LV = LV;
  VD.after.golive = async () => {
    if (!D.mine.ch) return;
    if (!LV.stream) {
      try { LV.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: LV.face || 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: true }); } catch (e) { toast('कॅमेरा / मायक्रोफोन सुरू झाला नाही — परवानगी द्या'); return; }
    }
    const v = document.getElementById('vdCam'); if (v) { v.srcObject = LV.stream; v.play().catch(() => {}); }
    clearInterval(LV.tick); LV.tick = setInterval(() => { if (S.view !== 'golive') { clearInterval(LV.tick); VD.liveEnd(false); return; } const t = document.getElementById('vdLT'); if (t && LV.rec) t.textContent = fmt((Date.now() - LV.start) / 1000); }, 1000);
  };
  VD.liveFlip = async () => { if (LV.rec) { toast('लाईव्ह चालू असताना कॅमेरा बदलता येत नाही'); return; } LV.face = LV.face === 'environment' ? 'user' : 'environment'; if (LV.stream) LV.stream.getTracks().forEach((t) => t.stop()); LV.stream = null; VD.render(); };
  VD.liveStart = () => {
    if (!LV.stream || !window.MediaRecorder) { toast('या फोनवर लाईव्ह रेकॉर्डिंग चालत नाही'); return; }
    LV.chunks = []; const r = new MediaRecorder(LV.stream); LV.rec = r; LV.start = Date.now(); LV.chat = [{ who: 'टिटवी', text: 'लाईव्ह सुरू झालं — रेकॉर्ड होत आहे' }];
    r.ondataavailable = (e) => { if (e.data && e.data.size) LV.chunks.push(e.data); }; r.start(1000); VD.render();
  };
  VD.liveEnd = async (ask) => {
    const r = LV.rec; LV.rec = null;
    const stopAll = () => { if (LV.stream) LV.stream.getTracks().forEach((t) => t.stop()); LV.stream = null; clearInterval(LV.tick); };
    if (!r) { stopAll(); return; }
    if (ask && !(await window.titviConfirm('लाईव्ह संपवायचं? रेकॉर्डिंग तुमच्या चॅनलवर जतन होईल.'))) { LV.rec = r; return; }
    const secs = (Date.now() - LV.start) / 1000;
    r.onstop = async () => {
      stopAll(); const b = new Blob(LV.chunks, { type: r.mimeType || 'video/webm' }); LV.chunks = [];
      if (b.size < 5000 || !media()) { toast('रेकॉर्डिंग खूप लहान — जतन केलं नाही'); return; }
      const mid = await media().put(b);
      D.mine.videos.unshift({ id: 'my' + Date.now(), mediaId: mid, thumbId: '', title: (LV.title || D.mine.ch.name + ' — लाईव्ह') + ' (रेकॉर्डिंग)', desc: 'लाईव्हचं रेकॉर्डिंग', cat: D.mine.ch.cat, dur: Math.round(secs), at: Date.now(), publishAt: 0, chapters: [], cc: [], quiz: [], views: 0, vis: 'public', rating: 'U', live: 1, rights: { own: 'me', rules: 'ok' } });
      save(); LV.poll = null; LV.pin = ''; LV.chat = []; toast('लाईव्हचं रेकॉर्डिंग चॅनलवर जतन ✓');
      if (S.view === 'golive') VD.go('channel', 'me');
    };
    try { r.stop(); } catch (e) { stopAll(); }
  };
  VD.lvSay = () => { const i = document.getElementById('vdLIn'); const x = (i && i.value || '').trim(); if (!x) return; LV.chat.push({ who: meName(), text: x }); VD.render(); };
  VD.lvPoll = async () => { const q = ((await window.titviPrompt('पोलचा प्रश्न:', 'पुढचा विषय?')) || '').trim(); if (!q) return; const o = ((await window.titviPrompt('पर्याय (स्वल्पविरामाने):', 'समास, वाक्यप्रचार, म्हणी')) || '').split(',').map((x) => x.trim()).filter(Boolean); if (o.length < 2) return; LV.poll = { q, opts: o, votes: o.map(() => 0) }; VD.render(); };
  VD.lvVote = (i) => { if (LV.poll) { LV.poll.votes[i]++; VD.render(); } };
  VD.lvPin = async () => { const q = (await window.titviPrompt('पिन करायचा प्रश्न (रिकामं = काढा):', LV.pin || '')); if (q == null) return; LV.pin = q.trim(); VD.render(); };

  // ---------- जवळचे चॅनल (बोर्ड १७) ----------
  V.nearby = () => {
    const R = { village: 5, taluka: 20, district: 60 }; const sc = S.nsc || 'village';
    const all = VD.chans().filter((c) => !c.mine && c.place === D.place && c.km > 0 && c.km <= R[sc]);
    const trusted = all.filter((c) => c.trust);
    const vids = VD.list((v) => all.some((c) => c.id === v.ch) && !v.ent);
    return VD.head('जवळचे चॅनल', 'तुमच्या गावाचं, तालुक्याचं', 'v_pin', `<button class="vd-place" onclick="VD.setPlace()">${esc(D.place)} ▾</button>`) + `
      <div class="vd-seg">${[['village', 'गाव'], ['taluka', 'तालुका'], ['district', 'जिल्हा']].map(([k, l]) => `<button class="${sc === k ? 'on' : ''}" onclick="VD.S.nsc='${k}';VD.render()">${l}</button>`).join('')}</div>
      <div class="vd-mapc">${I('v_pin', 46)}<span><b>${MR(R[sc])} किमी परिसरात ${MR(all.length)} चॅनल</b><small>${esc(D.place)} आणि आसपास</small></span></div>
      ${trusted.length ? VD.sec('v_badge', 'विश्वासू चॅनल') + trusted.map((c) => `<div class="vd-chl">${VD.avatar(c, 50)}<span onclick="VD.go('channel','${jsq(c.id)}')"><b>${U(c.name)} ${VD.badge(c)}</b>${VD.trust(c)}<small>${U(c.desc)}</small></span><em class="vd-km">${MR(c.km)} किमी</em></div>`).join('') : ''}
      ${vids.length ? VD.sec('v_play', 'जवळचे व्हिडिओ') + vids.map((v) => VD.vrow(v, { meta: `${U(VD.ch(v.ch).short)} • ${MR(VD.ch(v.ch).km)} किमी • ${num(v.views)} व्ह्यूज` })).join('') : VD.empty('v_pin', 'या परिसरात अजून चॅनल नाहीत', 'गावाचं नाव बदलून पाहा, किंवा तुमचं चॅनल बनवा')}
      <div class="vd-card vd-warnc">${I('m_shield', 40)}<span><b>व्हायरल व्हिडिओवर लगेच विश्वास ठेवू नका</b><small>“उद्या वादळ”, “मोफत योजना” असे व्हिडिओ आधी तपासा. हवामानासाठी भारतीय हवामान विभागाची (IMD) अधिकृत माहिती पाहा.</small><button class="vd-link" onclick="window.open('https://mausam.imd.gov.in','_blank')">${I('b_globe', 16)}mausam.imd.gov.in</button></span></div>${VD.nav('')}`;
  };
  VD.setPlace = async () => { const p = ((await window.titviPrompt('तुमचं गाव / शहर:', D.place)) || '').trim(); if (!p) return; D.place = p; save(); VD.render(); };

  // ---------- मुलांचा मोड (बोर्ड १८) ----------
  VD.kidsEnter = () => {
    if (!D.kids.pin) {
      VD.sheet('मुलांचा मोड सुरू करा', `<div class="vd-form"><p class="vd-p">पालकांचा ४ अंकी PIN ठेवा — मुलांच्या मोडमधून बाहेर पडायला लागेल.</p><label>PIN<input id="vdKp1" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></label><label>पुन्हा PIN<input id="vdKp2" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></label><label>रोजची वेळ</label><div class="vd-speeds">${[30, 45, 60, 90].map((m) => `<button class="${D.kids.limit === m ? 'on' : ''}" onclick="VD.D.kids.limit=${m};this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${MR(m)} मि.</button>`).join('')}</div><button class="vd-cta" onclick="VD.kidsSetup()">${I('v_kids', 28)}सुरू करा</button></div>`);
      return;
    }
    D.kids.on = true; save(); P.close(); S.stack = []; S.view = 'kids'; VD.render(true);
  };
  VD.kidsSetup = () => {
    const a = (document.getElementById('vdKp1') || {}).value || '', b = (document.getElementById('vdKp2') || {}).value || '';
    if (!/^\d{4}$/.test(a)) { toast('४ अंकी PIN लिहा'); return; } if (a !== b) { toast('दोन्ही PIN सारखे नाहीत'); return; }
    D.kids.pin = a; save(); VD.closeSheet(); VD.kidsEnter();
  };
  VD.kidsExit = async () => {
    const p = (await window.titviPrompt('बाहेर पडण्यासाठी पालकांचा PIN:')); if (p == null) return;
    if (p !== D.kids.pin) { toast('PIN चुकीचा'); return; }
    D.kids.on = false; save(); P.close(); VD.home(); toast('मुलांचा मोड बंद');
  };
  VD.kidsSettings = async () => {
    const p = (await window.titviPrompt('सेटिंग्जसाठी पालकांचा PIN:')); if (p !== D.kids.pin) { if (p != null) toast('PIN चुकीचा'); return; }
    const kc = VD.chans().filter((c) => c.kids || VD.list((v) => v.ch === c.id && v.kids).length || (c.mine && D.mine.videos.some((v) => v.kids)));
    VD.sheet('पालक सेटिंग्ज', `<div class="vd-form"><label>रोजची वेळ</label><div class="vd-speeds">${[30, 45, 60, 90, 120].map((m) => `<button class="${D.kids.limit === m ? 'on' : ''}" onclick="VD.D.kids.limit=${m};VD.save();VD.closeSheet();VD.render()">${MR(m)} मि.</button>`).join('')}</div><label>मंजूर चॅनल</label>${kc.map((c) => VD.srowSw('v_kids', esc(c.name), esc(c.cat || ''), !!D.kids.ok[c.id], `VD.D.kids.ok['${jsq(c.id)}']=VD.D.kids.ok['${jsq(c.id)}']?0:1;VD.save();VD.closeSheet();VD.render()`)).join('')}<button class="vd-ghost" onclick="VD.D.kids.sec=0;VD.save();VD.closeSheet();VD.render()">${I('b_repeat', 20)}आजची वेळ पुन्हा सुरू करा</button><button class="vd-ghost" onclick="VD.D.kids.pin='';VD.D.kids.on=false;VD.save();VD.closeSheet();VD.home()">PIN काढा व बाहेर पडा</button></div>`);
  };
  V.kids = () => {
    const used = D.kids.day === today() ? Math.round(D.kids.sec / 60) : 0; const lim = D.kids.limit; const left = Math.max(0, lim - used);
    const kc = S.kc || 'all'; const vids = VD.list((v) => kc === 'all' || v.kcat === kc);
    const nOk = Object.values(D.kids.ok).filter(Boolean).length;
    return `<div class="vd-khead">${I('v_kids', 48)}<div class="vd-ht"><h1>मुलांचा मोड</h1><small>फक्त पालकांनी मंजूर केलेलं</small></div>${VD.wbtn('lock', 'बाहेर पडा', 'VD.kidsExit()', 44)}</div>
      <div class="vd-kring"><span class="vd-pring kid" style="--k:${Math.min(360, (used / lim) * 360)}deg"><b>${MR(used)}</b><small>/ ${MR(lim)} मि.</small></span><span><b>आजचा वेळ</b><small>अजून ${MR(left)} मिनिटं पाहता येईल. वेळ संपल्यावर “छान! आता खेळायला जा”</small></span></div>
      ${VD.sec('flame', 'काय पाहायचं?')}<div class="vd-chips wrap">${[['all', 'v_home', 'सगळे'], ['गोष्टी', 'cv_moon', 'गोष्टी'], ['गाणी', 'l_music', 'गाणी'], ['अंक-अक्षरं', 'l_ebook', 'अंक-अक्षरं'], ['विज्ञान', 'v_sun', 'विज्ञान']].map(([k, ic, l]) => VD.chip(ic, l, kc === k, `VD.S.kc='${k}';VD.render()`)).join('')}</div>
      ${VD.sec('v_like', 'आवडते व्हिडिओ')}${vids.length ? `<div class="vd-kgrid">${vids.map((v) => `<button class="vd-kv" onclick="VD.open('${jsq(v.id)}')">${VD.img(v, '')}<span class="vd-dur">${fmt(v.dur)}</span><b>${U(v.title)}</b></button>`).join('')}</div>` : VD.empty('v_kids', 'इथे अजून व्हिडिओ नाहीत', 'पालक सेटिंग्जमधून चॅनल मंजूर करा')}
      <div class="vd-card vd-kpar">${I('lock', 36)}<span><b>पालक PIN ने बंद</b><small>बाहेर पडायला PIN लागेल • मंजूर चॅनल: ${MR(nOk)} • नवीन चॅनलला पालकांची परवानगी</small></span><button class="vd-btn sm" onclick="VD.kidsSettings()">${I('b_gear', 18)}पालक</button></div>`;
  };
  V.kidsLock = () => `<div class="vd-klock">${I('m_trophy', 120)}<h1>छान! आजचा वेळ संपला</h1><p>आता खेळायला जा, चित्र काढा, पुस्तक वाचा. उद्या पुन्हा भेटू!</p><button class="vd-btn" onclick="VD.kidsExit()">${I('lock', 22)}पालक — PIN</button></div>`;

  // ---------- रेडिओ मोड (बोर्ड १९) ----------
  let RT = 0;
  VD.radioStart = (chId) => {
    const ids = VD.list((v) => v.ch === chId).map((v) => v.id); if (!ids.length) return;
    P.queue = ids; S.radio = chId; VD.go('radio', chId); P.load(VD.v(ids[0]), 0);
  };
  V.radio = (chId) => {
    const c = VD.ch(chId); const cur = P.cur && P.queue.includes(P.cur.id) ? P.cur : VD.v(P.queue[0]); if (!cur) return VD.empty('m_radio', 'रेडिओ सुरू झाला नाही');
    const i = P.queue.indexOf(cur.id); const upn = P.queue.slice(i + 1).map(VD.v).filter(Boolean);
    const el = P.el(); const t = el.currentTime || 0, d = cur.dur || el.duration || 1;
    return VD.head('रेडिओ मोड', 'स्क्रीन बंद ठेवूनही ऐका', 'm_radio') + `<div class="vd-radio"><span class="vd-gr">${I('b_wave', 18)}सलग वाजत आहे</span><div class="vd-rart">${VD.img(cur, '')}</div><h2>${U(c.short)} रेडिओ</h2><small>${U(c.name)} • ${U(c.desc || '')}</small>
      <div class="vd-rnow"><b>${U(cur.title)}</b></div>
      <div class="vd-rprog"><span id="vdRt">${fmt(t)}</span><span class="vd-rbar"><i id="vdRP" style="width:${(t / d) * 100}%"></i></span><span>${fmt(d)}</span></div>
      <div class="vd-rctl"><button class="vd-pb lg" onclick="VD.radioJump(-1)" aria-label="मागचा">${I('b_prev', 34)}</button><button class="vd-pp big" data-vdpp="76" onclick="VD.P.toggle()" aria-label="चालू/थांबवा">${I(el.paused ? 'b_playw' : 'b_pausew', 76)}</button><button class="vd-pb lg" onclick="VD.radioJump(1)" aria-label="पुढचा">${I('b_next', 34)}</button></div>
      <div class="vd-speeds">${[[0, 'टायमर बंद'], [15, '१५ मि.'], [30, '३० मि.'], [60, '१ तास']].map(([k, l]) => `<button class="${(k === 0 && !P.sleepAt) ? 'on' : ''}" onclick="VD.radioSleep(${k})">${I('m_sleep', 16)}${l}</button>`).join('')}</div>
      <small class="vd-note">चित्र नसल्याने बॅटरी कमी वापरली जाते. फोन लॉक केला तरी आवाज चालू राहील.</small></div>
      ${upn.length ? VD.sec('m_queue', 'पुढे वाजणार') + upn.map((v) => `<button class="vd-qrow" onclick="VD.P.load(VD.v('${jsq(v.id)}'),0);setTimeout(VD.render,300)">${VD.img(v, '')}<span><b>${U(v.title)}</b><small>${fmt(v.dur)}</small></span></button>`).join('') : ''}`;
  };
  VD.after.radio = () => { clearInterval(RT); RT = setInterval(() => { if (S.view !== 'radio') { clearInterval(RT); return; } const el = P.el(); const d = (P.cur && P.cur.dur) || el.duration || 1; const p = document.getElementById('vdRP'); const t = document.getElementById('vdRt'); if (p) p.style.width = (el.currentTime / d) * 100 + '%'; if (t) t.textContent = fmt(el.currentTime); }, 500); };
  VD.radioJump = (k) => { const i = P.queue.indexOf(P.cur && P.cur.id); const id = P.queue[i + k]; if (!id) { toast(k > 0 ? 'हा शेवटचा आहे' : 'हा पहिला आहे'); return; } P.load(VD.v(id), 0); setTimeout(VD.render, 300); };
  VD.radioSleep = (m) => { P.sleepAt = m ? Date.now() + m * 60000 : 0; toast(m ? MR(m) + ' मिनिटांनी थांबेल' : 'टायमर बंद'); VD.render(); };
})();

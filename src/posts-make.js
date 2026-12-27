// टिटवी पोस्ट — पोस्ट लिहा: ८ प्रकार, फोटो एडिटर, आवाज रेकॉर्ड, टिटवी AI, मसुदे, ठरलेल्या वेळी, ५ सेकंद "थांबवा"
(function () {
  const PS = window.PS; const D = PS.D; const DATA = PS.DATA; const V = PS.V;
  const { esc, jsq, MR, I, toast, uid } = PS;
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const TYPES = [['text', 'nw/n_quote', 'विचार'], ['photo', 'nw/l_photo', 'फोटो'], ['card', 'p_card', 'कार्ड'], ['poll', 'vd/g_poll', 'मत'], ['thread', 'p_thread', 'साखळी'], ['voice', 'nw/mic', 'आवाज'], ['ba', 'p_ba', 'आधी–नंतर'], ['help', 'r_namaste', 'मदत हवी']];
  const MAXT = 500;
  const blank = () => ({ type: 'text', text: '', media: [], parts: ['', ''], poll: { opts: ['', ''], hours: 24 }, card: { tpl: 'sunrise', big: '', small: '' }, ba: { a: null, b: null, la: 'आधी', lb: 'आता' }, help: { kind: 'blood' }, voice: null, quote: null, edit: null, vis: D.set.vis || 'all', reply: D.set.reply || 'all', place: D.me.place || '', alt: '', sens: false, at: '', draftId: null });
  let C = (PS.C = blank());

  PS.compose = (opt) => {
    opt = opt || {}; C = PS.C = blank();
    if (opt.quote) { C.quote = opt.quote; }
    if (opt.type) C.type = opt.type;
    if (opt.edit) {
      const p = D.posts.find((x) => x.id === opt.edit); if (!p) return;
      C.edit = p.id; C.type = p.type === 'card' ? 'card' : (p.media || []).length ? 'photo' : 'text'; C.text = p.text || ''; C.media = (p.media || []).slice(); C.alt = p.alt || ''; C.sens = !!p.sens; C.reply = p.reply || 'all'; C.vis = p.vis || 'all';
      if (p.card) C.card = Object.assign({}, p.card);
    }
    if (opt.draft) { const d = D.drafts.find((x) => x.id === opt.draft); if (d) { C = PS.C = Object.assign(blank(), JSON.parse(JSON.stringify(d.c)), { draftId: d.id }); } }
    PS.go('compose');
  };
  const hasContent = () => C.text.trim() || C.media.length || C.parts.some((x) => x.trim()) || C.card.big.trim() || C.poll.opts.some((x) => x.trim()) || C.voice || C.ba.a || C.ba.b;
  PS.composeBack = () => {
    if (!C.edit && hasContent()) {
      if (confirm('हे मसुद्यात जतन करायचं? ("रद्द" दाबलं तर लिहिलेलं जाईल)')) PS.saveDraft(true);
    }
    C = PS.C = blank(); if (!PS.back()) PS.home();
  };
  PS.saveDraft = (silent) => {
    const snap = JSON.parse(JSON.stringify(Object.assign({}, C, { draftId: null })));
    if (C.draftId) { const d = D.drafts.find((x) => x.id === C.draftId); if (d) { d.c = snap; d.t = Date.now(); } } else { const id = uid('d'); D.drafts.unshift({ id, t: Date.now(), c: snap }); C.draftId = id; }
    D.drafts = D.drafts.slice(0, 20); PS.save(); toast('मसुद्यात जतन केलं');
    if (!silent) { C = PS.C = blank(); if (!PS.back()) PS.home(); }
  };

  // ---------- पोस्ट लिहा: दृश्य ----------
  PS.setType = (t) => { C.type = t; PS.render(); };
  PS.cset = (path, val) => { const ks = path.split('.'); let o = C; for (let i = 0; i < ks.length - 1; i++) o = o[ks[i]]; o[ks[ks.length - 1]] = val; };
  const ring = (n) => {
    const pc = Math.min(100, Math.round(n * 100 / MAXT)); const left = MAXT - n;
    return `<span class="ps-ring${left < 0 ? ' over' : left < 40 ? ' warn' : ''}" style="--p:${pc}%"><b>${MR(left)}</b></span>`;
  };
  function textBox(placeholder) {
    return `<textarea id="psTx" class="ps-ta" maxlength="${MAXT + 50}" placeholder="${placeholder}" oninput="PS.onTx(this)">${esc(C.text)}</textarea><div id="psMent" class="ps-ment"></div><div class="ps-txf"><div id="psSug" class="ps-sug">${sugHtml(C.text)}</div><span id="psRing">${ring(C.text.length)}</span></div>`;
  }
  PS.onTx = (el) => {
    C.text = el.value;
    const r = document.getElementById('psRing'); if (r) r.innerHTML = ring(C.text.length);
    const m = /@([a-z0-9._]*)$/i.exec(C.text.slice(0, el.selectionStart));
    const box = document.getElementById('psMent');
    if (box) {
      if (m) {
        const q = m[1].toLowerCase();
        const us = Object.keys(DATA.users).filter((x) => DATA.users[x].h.includes(q) || DATA.users[x].name.includes(q)).sort((a, b) => (D.follows.includes(b) ? 1 : 0) - (D.follows.includes(a) ? 1 : 0)).slice(0, 5);
        box.innerHTML = us.map((x) => `<button class="nb" onmousedown="event.preventDefault()" onclick="PS.putMention('${x}')">${PS.av(x, 26)}<b>${U(DATA.users[x].name)}</b><small>@${U(DATA.users[x].h)}</small></button>`).join('');
        box.classList.toggle('on', us.length > 0);
      } else { box.innerHTML = ''; box.classList.remove('on'); }
    }
    clearTimeout(PS._sg); PS._sg = setTimeout(() => { const s = document.getElementById('psSug'); if (s) s.innerHTML = sugHtml(C.text); }, 400);
  };
  PS.putMention = (u) => {
    const el = document.getElementById('psTx'); if (!el) return;
    const pos = el.selectionStart; const before = C.text.slice(0, pos).replace(/@([a-z0-9._]*)$/i, '@' + DATA.users[u].h + ' ');
    C.text = before + C.text.slice(pos); el.value = C.text; el.focus(); el.selectionStart = el.selectionEnd = before.length;
    const box = document.getElementById('psMent'); if (box) { box.innerHTML = ''; box.classList.remove('on'); }
  };
  const TAGMAP = [[/शेत|पीक|पेरणी|ठिबक/, 'शेती'], [/पाऊस|पावसा/, 'पाऊस'], [/कापूस/, 'कापूसभाव'], [/जत्रा|यात्रा/, 'जत्रा२०२६'], [/शाळा|परीक्षा|अभ्यास|दहावी/, 'शिक्षण'], [/थंडी|गारठा/, 'थंडी'], [/कबड्डी|क्रिकेट|सामना/, 'खेळ'], [/गाव/, 'गाव'], [/दिवाळी|सण|उत्सव/, 'सण'], [/भजन|कीर्तन|मंदिर/, 'भक्ती'], [/जनावर|गाय|म्हैस|गोठा/, 'पशुधन']];
  function sugTags(text) {
    const have = new Set(PS.tags(text)); const out = [];
    TAGMAP.forEach(([re, t]) => { if (re.test(text) && !have.has(t)) out.push(t); });
    return out.slice(0, 4);
  }
  function sugHtml(text) { return sugTags(text).map((t) => `<button class="ps-chip xs" onclick="PS.addTag('${jsq(t)}')">${I('p_hash', 14)}${esc(t)}</button>`).join(''); }
  PS.addTag = (t) => { C.text = (C.text.trim() + ' #' + t).trim(); const el = document.getElementById('psTx'); if (el) { el.value = C.text; PS.onTx(el); } };

  function mediaStrip(max) {
    return `<div class="ps-mstrip">${C.media.map((m, i) => `<div class="ps-mth"><img src="${PS.src(m)}"${PS.midAttr(m)} alt=""><button class="nb e" aria-label="सजवा" onclick="PS.editPhoto(${i})">${I('nw/b_edit', 16)}</button><button class="nb x" aria-label="काढा" onclick="PS.rmPhoto(${i})">${I('nw/b_close', 13)}</button></div>`).join('')}
${C.media.length < max ? `<label class="ps-madd">${I('nw/b_plus', 34)}<small>फोटो</small><input type="file" accept="image/*" ${max > 1 ? 'multiple' : ''} hidden onchange="PS.addPhotos(this)"></label>` : ''}</div>`;
  }
  V.compose = () => {
    const ttl = C.edit ? 'पोस्ट बदला' : C.quote ? 'टीपसह पुन्हा पोस्ट' : 'नवीन पोस्ट';
    const types = C.edit || C.quote ? '' : `<div class="ps-types">${TYPES.map(([t, ic, l]) => `<button class="${C.type === t ? 'on' : ''}" onclick="PS.setType('${t}')"><span>${I(ic, 32)}</span>${l}</button>`).join('')}</div>`;
    let ed = '';
    const T = C.type;
    if (T === 'text' || T === 'photo') ed = textBox(C.quote ? 'तुमचं मत लिहा…' : T === 'photo' ? 'फोटोबद्दल लिहा…' : 'काय मनात आहे? #विषय, @नाव वापरा') + (T === 'photo' || C.media.length ? mediaStrip(4) + (C.media.length ? `<input class="ps-in" placeholder="फोटोचं वर्णन (ऐकण्यासाठी, ऐच्छिक)" value="${esc(C.alt)}" oninput="PS.cset('alt',this.value)"><label class="ps-check"><input type="checkbox" ${C.sens ? 'checked' : ''} onchange="PS.cset('sens',this.checked)">संवेदनशील फोटो — इतरांना धूसर दिसेल</label>` : '') : '');
    if (T === 'card') ed = `<div class="ps-tpls">${Object.keys(DATA.cards).map((t) => `<button class="${C.card.tpl === t ? 'on' : ''}" style="background:${DATA.cards[t]}" aria-label="${t}" onclick="PS.cset('card.tpl','${t}');PS.render()"></button>`).join('')}</div>
<div class="ps-cardp${C.card.tpl === 'paper' ? ' dk' : ''}" style="background:${PS.cardBg(C.card.tpl)}"><i></i><i></i><b id="psCB">${esc(C.card.big || 'तुमचा मोठा मजकूर')}</b><span id="psCS">${esc(C.card.small || 'छोटी ओळ')}</span></div>
<input class="ps-in" maxlength="60" placeholder="मोठा मजकूर (उदा. शुभ सकाळ! 🌼)" value="${esc(C.card.big)}" oninput="PS.cset('card.big',this.value);document.getElementById('psCB').textContent=this.value||'तुमचा मोठा मजकूर'">
<input class="ps-in" maxlength="80" placeholder="छोटी ओळ (ऐच्छिक)" value="${esc(C.card.small)}" oninput="PS.cset('card.small',this.value);document.getElementById('psCS').textContent=this.value">
<div class="ps-tplq">${['शुभ सकाळ! 🌼', 'शुभ रात्री 🌙', 'वाढदिवसाच्या हार्दिक शुभेच्छा! 🎂', 'शुभ दीपावली 🪔', 'मकर संक्रांतीच्या शुभेच्छा — तिळगूळ घ्या, गोड गोड बोला 🪁'].map((q) => `<button class="ps-chip xs" onclick="PS.cset('card.big','${jsq(q)}');PS.render()">${esc(q.length > 22 ? q.slice(0, 22) + '…' : q)}</button>`).join('')}</div>`;
    if (T === 'poll') ed = textBox('प्रश्न विचारा… (उदा. यंदा जत्रेत कोणता कार्यक्रम हवा?)') + `<div class="ps-pollf">${C.poll.opts.map((o, i) => `<div class="ps-optin"><input class="ps-in" maxlength="40" placeholder="पर्याय ${MR(i + 1)}" value="${esc(o)}" oninput="PS.C.poll.opts[${i}]=this.value">${C.poll.opts.length > 2 ? `<button class="ps-rb sm" aria-label="काढा" onclick="PS.C.poll.opts.splice(${i},1);PS.render()">${I('nw/b_close', 16)}</button>` : ''}</div>`).join('')}
${C.poll.opts.length < 4 ? `<button class="ps-chip" onclick="PS.C.poll.opts.push('');PS.render()">${I('nw/b_plus', 18)}पर्याय जोडा</button>` : ''}<div class="ps-chips nopad">${[[24, '१ दिवस'], [72, '३ दिवस'], [168, '७ दिवस']].map(([h, l]) => PS.chip('nw/b_clock', l, C.poll.hours === h, `PS.C.poll.hours=${h};PS.render()`)).join('')}</div></div>`;
    if (T === 'thread') ed = `<div class="ps-thc">${C.parts.map((x, i) => `<div class="ps-thp">${PS.av('me', 34)}<div><small>भाग ${MR(i + 1)}</small><textarea class="ps-ta sm" maxlength="${MAXT}" placeholder="${i ? 'पुढचा भाग…' : 'साखळीची सुरुवात… (उदा. माझे ३ अनुभव 👇)'}" oninput="PS.C.parts[${i}]=this.value">${esc(x)}</textarea></div>${C.parts.length > 2 ? `<button class="ps-rb sm" aria-label="भाग काढा" onclick="PS.C.parts.splice(${i},1);PS.render()">${I('nw/b_close', 16)}</button>` : ''}</div>`).join('')}</div>
${C.parts.length < 10 ? `<button class="ps-chip dash" onclick="PS.C.parts.push('');PS.render()">${I('nw/b_plus', 20)}साखळीत भाग जोडा</button>` : ''}<span class="ps-badge">${I('p_thread', 14)}${MR(C.parts.length)} भाग</span>` + `<p class="ps-p">पहिल्या भागासोबत फोटो:</p>${mediaStrip(4)}`;
    if (T === 'voice') ed = C.voice ? `<div class="ps-vrec">${I('nw/mic', 40)}<span><b>आवाज रेकॉर्ड झाला • ${MR(C.voice.dur)} सेकंद</b><small>ऐका किंवा पुन्हा रेकॉर्ड करा</small></span><button class="ps-rb sm" onclick="PS.previewVoice()">${I('nw/b_play', 24)}</button></div>
<textarea id="psVt" class="ps-ta sm" placeholder="आवाजाचा मजकूर (ॲपने लिहिलेला — दुरुस्त करू शकता)" oninput="PS.C.voice.text=this.value">${esc(C.voice.text || '')}</textarea>
<input class="ps-in" placeholder="छोटं शीर्षक (ऐच्छिक)" value="${esc(C.text)}" oninput="PS.C.text=this.value"><button class="ps-btn ghost wide" onclick="PS.go('voice')">${I('nw/mic', 24)}पुन्हा रेकॉर्ड करा</button>`
      : `<button class="ps-bigmic" onclick="PS.go('voice')">${I('nw/mic', 86)}<b>बोलून पोस्ट करा</b><small>टाइप न करता — आजी-आजोबांसाठी सोपं. ॲप मजकूरही लिहील.</small></button>`;
    if (T === 'ba') ed = textBox('या बदलाबद्दल लिहा… (उदा. पाणलोटानंतर शेत)') + `<div class="ps-baf">${['a', 'b'].map((s) => `<label class="ps-baslot">${C.ba[s] ? `<img src="${PS.src(C.ba[s])}"${PS.midAttr(C.ba[s])} alt="">` : I('nw/l_photo', 40)}<small>${s === 'a' ? 'आधीचा फोटो' : 'नंतरचा फोटो'}</small><input type="file" accept="image/*" hidden onchange="PS.addBa(this,'${s}')"></label>`).join('')}</div>
<div class="ps-two"><input class="ps-in" maxlength="20" value="${esc(C.ba.la)}" oninput="PS.C.ba.la=this.value" placeholder="आधी • मे"><input class="ps-in" maxlength="20" value="${esc(C.ba.lb)}" oninput="PS.C.ba.lb=this.value" placeholder="आता • डिसेंबर"></div>`;
    if (T === 'help') ed = `<div class="ps-chips nopad">${Object.keys(DATA.helpKinds).map((kk) => PS.chip(DATA.helpKinds[kk][2], DATA.helpKinds[kk][0], C.help.kind === kk, `PS.C.help.kind='${kk}';PS.render()`)).join('')}</div>` + textBox('काय मदत हवी? कधीपर्यंत? कुठे? (उदा. B+ रक्त, आज संध्याकाळपर्यंत, चोपडा रुग्णालय)') + `<div class="ps-tip">${I('nw/m_shield', 24)}<span>फोन नंबर टाकू नका — मदत करणारे लोक तुम्हाला चॅटवर संपर्क करतील. मदत मिळाली की पोस्टवर "मदत मिळाली" दाबा.</span></div>`;
    const quote = C.quote ? PS.quoteBox(PS.get(C.quote)) : '';
    const rowsOpt = `<div class="ps-opts">
${PS.row('vd/v_pin', 'जागा', esc(C.place || 'निवडलेली नाही'), '', 'PS.pickPlace()')}
${PS.row(C.vis === 'all' ? 'nw/b_globe' : 'mu/group', 'कोण पाहू शकतं', C.vis === 'all' ? 'सगळे' : 'फक्त मी जोडलेले लोक', '', "PS.C.vis=PS.C.vis==='all'?'people':'all';PS.render()")}
${PS.row('nw/chat', 'कोण उत्तर देऊ शकतं', { all: 'सगळे', people: 'मी जोडलेले', none: 'कोणी नाही' }[C.reply], '', "PS.C.reply={all:'people',people:'none',none:'all'}[PS.C.reply];PS.render()")}
${C.edit ? '' : `<label class="ps-row">${I('nw/cal', 32)}<span><b>नंतर टाका</b><small>${C.at ? 'ठरलेली वेळ: ' + esc(C.at.replace('T', ' ')) : 'आत्ताच'}</small></span><input type="datetime-local" class="ps-dt" value="${esc(C.at)}" onchange="PS.C.at=this.value;PS.render()"></label>`}</div>`;
    const ai = T === 'voice' ? '' : `<div class="ps-ai">${I('mu/ai', 26)}<b>टिटवी AI</b><button class="ps-chip xs" onclick="PS.aiDo('fix')">${I('nw/b_edit', 15)}सुधारा</button><button class="ps-chip xs" onclick="PS.aiDo('line')">${I('nw/n_quote', 15)}ओळ सुचवा</button><button class="ps-chip xs" onclick="PS.aiDo('tags')">${I('p_hash', 15)}#सुचवा</button><button class="ps-chip xs" onclick="PS.aiDo('tr')">${I('nw/b_globe', 15)}भाषांतर</button></div>`;
    const off = navigator.onLine === false ? `<div class="ps-tip">${I('nw/m_offline', 24)}<span>नेट नाही — पोस्ट फोनमध्ये जतन होईल आणि नेट आल्यावर जाईल.</span></div>` : '';
    return `<div class="ps-top">${PS.rb('nw/b_close', 'बंद करा', 'PS.composeBack()', 22)}<div class="ps-ttl"><b>${ttl}</b></div>${C.edit ? '' : `<button class="ps-chip" onclick="PS.saveDraft()">${I('nw/l_note', 20)}मसुदा</button>`}<button class="ps-chip on" onclick="PS.publish()">${I('nw/g_send', 20)}${C.at ? 'ठरवा' : C.edit ? 'जतन करा' : 'पोस्ट करा'}</button></div>
${types}<div class="ps-panel pad comp"><div class="ps-cme">${PS.av('me', 42)}<b>${U(PS.me().name)}</b><span class="ps-h">@${U(PS.me().h)}</span></div>${ed}${quote}${ai}${rowsOpt}${off}</div>`;
  };
  PS.after.compose = () => { const t = document.getElementById('psTx'); if (t && !t.value) setTimeout(() => t.focus(), 80); };
  PS.pickPlace = () => { const p = prompt('जागा (गाव / तालुका):', C.place || D.me.place || ''); if (p == null) return; C.place = p.trim().slice(0, 40); PS.render(); };

  // ---------- फोटो ----------
  async function shrink(file, max) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = url; });
      const sc = Math.min(1, (max || 1600) / Math.max(img.naturalWidth, img.naturalHeight));
      const cv = document.createElement('canvas'); cv.width = Math.round(img.naturalWidth * sc); cv.height = Math.round(img.naturalHeight * sc);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      return await new Promise((res) => cv.toBlob((b) => res(b || file), 'image/jpeg', 0.86));
    } catch (e) { return file; } finally { URL.revokeObjectURL(url); }
  }
  PS.addPhotos = async (inp) => {
    const fs = Array.from(inp.files || []).filter((f) => /^image\//.test(f.type)).slice(0, 4 - C.media.length);
    if (!fs.length) return; if (!window.TitviMedia) { toast('फोटो जतन करता आला नाही'); return; }
    toast('फोटो जोडतोय…');
    for (const f of fs) { const b = await shrink(f, 1600); const mid = await window.TitviMedia.put(b); C.media.push({ mid }); }
    if (C.type === 'text') C.type = 'photo';
    PS.render();
  };
  PS.rmPhoto = (i) => { const m = C.media[i]; C.media.splice(i, 1); if (m && m.mid && !C.edit && window.TitviMedia) window.TitviMedia.del(m.mid); PS.render(); };
  PS.addBa = async (inp, s) => { const f = (inp.files || [])[0]; if (!f || !window.TitviMedia) return; const b = await shrink(f, 1400); C.ba[s] = { mid: await window.TitviMedia.put(b) }; PS.render(); };

  // ---------- फोटो एडिटर ----------
  const FILTERS = [['मूळ', 'none'], ['सकाळ', 'brightness(1.12) saturate(1.12)'], ['संध्याकाळ', 'sepia(.35) saturate(1.45) hue-rotate(-10deg)'], ['पावसाळा', 'saturate(.75) hue-rotate(12deg) brightness(.96)'], ['जुना काळ', 'grayscale(.85) sepia(.45)'], ['चमक', 'contrast(1.22) saturate(1.35)'], ['काळं-पांढरं', 'grayscale(1) contrast(1.1)']];
  const ASPECTS = [['मूळ', 0], ['चौरस', 1], ['४:५', 0.8], ['१६:९', 16 / 9]];
  const STICK = ['😊', '😂', '❤️', '🙏', '🌼', '🪔', '🎉', '🌾', '🐄', '🏆', '⭐', '👍'];
  let E = null;
  PS.editPhoto = async (i) => {
    const m = C.media[i]; if (!m) return;
    let src = m.mid ? await window.TitviMedia.url(m.mid) : PS.PH(m.src || m);
    E = { i, src, img: null, asp: 0, rot: 0, f: 'none', light: 0, cont: 0, text: '', tcol: '#ffffff', tpos: 'bottom', st: '', tool: 'filter' };
    const img = new Image(); img.onload = () => { E.img = img; PS.go('editor'); }; img.onerror = () => toast('फोटो उघडता आला नाही'); img.src = src;
  };
  function drawE(cv, maxW) {
    if (!E || !E.img) return; const im = E.img; const rot = E.rot % 180 !== 0;
    let sw = im.naturalWidth, sh = im.naturalHeight; const W0 = rot ? sh : sw, H0 = rot ? sw : sh;
    let cw = W0, ch = H0; if (E.asp) { if (W0 / H0 > E.asp) cw = H0 * E.asp; else ch = W0 / E.asp; }
    const sc = Math.min(1, (maxW || 1600) / Math.max(cw, ch)); cv.width = Math.round(cw * sc); cv.height = Math.round(ch * sc);
    const x = cv.getContext('2d'); x.save();
    x.filter = (E.f === 'none' ? '' : E.f + ' ') + `brightness(${1 + E.light / 100}) contrast(${1 + E.cont / 100})`;
    x.translate(cv.width / 2, cv.height / 2); x.rotate(E.rot * Math.PI / 180); x.scale(sc, sc);
    x.drawImage(im, -sw / 2, -sh / 2, sw, sh); x.restore();
    const W = cv.width, H = cv.height;
    if (E.text) {
      const fs = Math.round(W / 11); x.font = `700 ${fs}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      const y = E.tpos === 'top' ? fs * 1.1 : E.tpos === 'mid' ? H / 2 : H - fs * 1.1;
      x.lineWidth = Math.max(3, fs / 7); x.strokeStyle = E.tcol === '#ffffff' ? 'rgba(0,0,0,.65)' : 'rgba(255,255,255,.85)'; x.strokeText(E.text, W / 2, y); x.fillStyle = E.tcol; x.fillText(E.text, W / 2, y);
    }
    if (E.st) { const fs = Math.round(W / 5.5); x.font = `${fs}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(E.st, W - fs * 0.75, H - fs * 0.75); }
  }
  PS.redrawE = () => { const cv = document.getElementById('psEdCv'); if (cv) drawE(cv, 900); };
  PS.eset = (k, v, re) => { E[k] = v; if (re) PS.render(); else PS.redrawE(); };
  V.editor = () => {
    if (!E) return PS.head('फोटो सजवा') + PS.empty('nw/l_photo', 'फोटो निवडलेला नाही');
    const tools = [['crop', 'e_crop', 'कापा'], ['filter', 'e_filter', 'फिल्टर'], ['text', 'e_text', 'अक्षरं'], ['sticker', 'e_sticker', 'स्टिकर'], ['light', 'e_sun', 'उजेड']];
    let panel = '';
    if (E.tool === 'crop') panel = `<div class="ps-chips nopad">${ASPECTS.map(([l, a]) => PS.chip('', l, E.asp === a, `PS.eset('asp',${a},1)`)).join('')}${PS.chip('nw/b_back', 'फिरवा', false, "PS.eset('rot',(PS.E().rot+90)%360,1)", '')}</div>`;
    if (E.tool === 'filter') panel = `<div class="ps-filt">${FILTERS.map(([l, f]) => `<button class="${E.f === f ? 'on' : ''}" onclick="PS.eset('f','${f}',1)"><img src="${esc(E.src)}" alt="" style="filter:${f}"><span>${l}</span></button>`).join('')}</div>`;
    if (E.tool === 'text') panel = `<input class="ps-in" maxlength="30" placeholder="फोटोवर लिहा (उदा. शुभ दीपावली)" value="${esc(E.text)}" oninput="PS.eset('text',this.value)"><div class="ps-chips nopad">${[['#ffffff', 'पांढरं'], ['#fde047', 'पिवळं'], ['#f472b6', 'गुलाबी'], ['#111827', 'काळं']].map(([c, l]) => `<button class="ps-chip${E.tcol === c ? ' on' : ''}" onclick="PS.eset('tcol','${c}',1)"><i class="ps-dot" style="background:${c}"></i>${l}</button>`).join('')}${[['top', 'वर'], ['mid', 'मध्ये'], ['bottom', 'खाली']].map(([p, l]) => PS.chip('', l, E.tpos === p, `PS.eset('tpos','${p}',1)`)).join('')}</div>`;
    if (E.tool === 'sticker') panel = `<div class="ps-stk">${STICK.map((s) => `<button class="${E.st === s ? 'on' : ''}" onclick="PS.eset('st','${s}',1)">${s}</button>`).join('')}<button onclick="PS.eset('st','',1)">${I('nw/b_close', 20)}</button></div>`;
    if (E.tool === 'light') panel = `<label class="ps-slide"><span>उजेड</span><input type="range" min="-40" max="40" value="${E.light}" oninput="PS.eset('light',+this.value)"></label><label class="ps-slide"><span>ठळकपणा</span><input type="range" min="-30" max="40" value="${E.cont}" oninput="PS.eset('cont',+this.value)"></label>`;
    return `<div class="ps-top">${PS.rb('nw/b_back', 'मागे', 'PS.back()')}<div class="ps-ttl"><b>फोटो सजवा</b><small>कापा • फिल्टर • अक्षरं • स्टिकर</small></div><button class="ps-chip on" onclick="PS.edDone()">${I('nw/b_check', 20)}झालं</button></div>
<div class="ps-edcv"><canvas id="psEdCv"></canvas></div><div class="ps-panel pad ed">${panel}<div class="ps-tools">${tools.map(([t, ic, l]) => `<button class="${E.tool === t ? 'on' : ''}" onclick="PS.eset('tool','${t}',1)"><span>${I(ic, 34)}</span>${l}</button>`).join('')}</div></div>`;
  };
  PS.E = () => E;
  PS.after.editor = () => PS.redrawE();
  PS.edDone = async () => {
    if (!E) return; const cv = document.createElement('canvas'); drawE(cv, 1600);
    const b = await new Promise((res) => cv.toBlob(res, 'image/jpeg', 0.88)); if (!b) { toast('जतन करता आलं नाही'); return; }
    const old = C.media[E.i]; const mid = await window.TitviMedia.put(b); C.media[E.i] = { mid };
    if (old && old.mid && !C.edit) window.TitviMedia.del(old.mid);
    E = null; toast('फोटो सजवला'); PS.back();
  };

  // ---------- आवाज रेकॉर्ड ----------
  let R = null;
  V.voice = () => {
    const on = R && R.on; const sec = R ? R.sec : 0;
    return `${PS.head('बोलून पोस्ट करा', 'टाइप न करता — आजी-आजोबांसाठी सोपं', '', 'PS.voiceCancel()')}
<div class="ps-rec"><button class="ps-recbtn${on ? ' on' : ''}" onclick="PS.recToggle()" aria-label="${on ? 'थांबवा' : 'रेकॉर्ड सुरू करा'}">${I(on ? 'nw/b_pause' : 'nw/mic', on ? 70 : 96)}</button>
<b class="ps-rect">${MR(Math.floor(sec / 60))} : ${MR(String(sec % 60).padStart(2, '0'))}</b><small>${on ? 'ऐकतोय… बोलत राहा (जास्तीत जास्त २ मिनिटं)' : R && R.blob ? 'रेकॉर्ड झालं — खाली मजकूर तपासा' : 'मोठं बटण दाबा आणि बोला'}</small>
<div class="ps-lvl" id="psLvl">${Array.from({ length: 24 }, () => '<i></i>').join('')}</div></div>
<div class="ps-panel pad"><div class="ps-cme">${I('mu/ai', 26)}<b>ॲपने लिहिलेला मजकूर</b></div><textarea id="psVtx" class="ps-ta sm" placeholder="बोलल्यावर इथे मजकूर येईल. सोय नसेल तर स्वतः लिहा." oninput="PS.recTxt(this.value)">${esc(R ? R.text : '')}</textarea>
<div class="ps-two"><label class="ps-btn ghost">${I('nw/l_note', 24)}आवाजाची फाइल<input type="file" accept="audio/*" hidden onchange="PS.recFile(this)"></label><button class="ps-btn grad" onclick="PS.recUse()">${I('nw/b_check', 24)}हा आवाज वापरा</button></div></div>`;
  };
  PS.recTxt = (v) => { if (R) R.text = v; else R = { on: false, sec: 0, text: v }; };
  PS.recToggle = async () => {
    if (R && R.on) { stopRec(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('या फोनमध्ये रेकॉर्डिंग चालत नाही — आवाजाची फाइल निवडा'); return; }
    let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('माइकची परवानगी द्या, किंवा आवाजाची फाइल निवडा'); return; }
    R = { on: true, sec: 0, text: R ? R.text || '' : '', chunks: [], st, blob: null };
    const rec = new MediaRecorder(st); R.rec = rec; rec.ondataavailable = (e) => { if (e.data.size) R.chunks.push(e.data); };
    rec.onstop = () => { R.blob = new Blob(R.chunks, { type: rec.mimeType || 'audio/webm' }); st.getTracks().forEach((t) => t.stop()); PS.render(); };
    rec.start();
    try { const ac = new (window.AudioContext || window.webkitAudioContext)(); const an = ac.createAnalyser(); an.fftSize = 64; ac.createMediaStreamSource(st).connect(an); R.ac = ac; R.an = an; } catch (e) {}
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) { try { const s = new SR(); s.lang = 'mr-IN'; s.continuous = true; s.interimResults = true; const base = R.text ? R.text + ' ' : ''; s.onresult = (e) => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; R.text = base + t; const el = document.getElementById('psVtx'); if (el) el.value = R.text; }; s.onerror = () => {}; s.start(); R.sr = s; } catch (e) {} }
    R.tm = setInterval(() => { if (!R || !R.on) return; R.sec++; const t = document.querySelector('.ps-rect'); if (t) t.textContent = MR(Math.floor(R.sec / 60)) + ' : ' + MR(String(R.sec % 60).padStart(2, '0')); if (R.sec >= 120) stopRec(); }, 1000);
    R.lv = setInterval(() => { if (!R || !R.an) return; const a = new Uint8Array(R.an.frequencyBinCount); R.an.getByteFrequencyData(a); document.querySelectorAll('#psLvl i').forEach((el, i) => { el.style.height = (6 + (a[i % a.length] || 0) / 4) + 'px'; }); }, 120);
    PS.render();
  };
  function stopRec() { if (!R) return; R.on = false; clearInterval(R.tm); clearInterval(R.lv); try { R.rec && R.rec.state !== 'inactive' && R.rec.stop(); } catch (e) {} try { R.sr && R.sr.stop(); } catch (e) {} try { R.ac && R.ac.close(); } catch (e) {} PS.render(); }
  PS.voiceCancel = () => { if (R && R.on) stopRec(); R = null; PS.back(); };
  PS.leave.voice = () => { if (R && R.on) stopRec(); };
  PS.recFile = (inp) => { const f = (inp.files || [])[0]; if (!f) return; const a = new Audio(); const u = URL.createObjectURL(f); a.onloadedmetadata = () => { R = Object.assign(R || { text: '' }, { on: false, blob: f, sec: Math.round(a.duration || 0) }); URL.revokeObjectURL(u); PS.render(); }; a.onerror = () => { R = Object.assign(R || { text: '' }, { on: false, blob: f, sec: 0 }); PS.render(); }; a.src = u; };
  PS.recUse = async () => {
    if (!R || !R.blob) { toast('आधी रेकॉर्ड करा किंवा फाइल निवडा'); return; }
    const mid = await window.TitviMedia.put(R.blob); C.voice = { mid, dur: R.sec || 1, text: (R.text || '').trim() }; C.type = 'voice'; R = null; PS.back();
  };
  PS.previewVoice = async () => { if (!C.voice || !C.voice.mid) return; const u = await window.TitviMedia.url(C.voice.mid); if (u) new Audio(u).play().catch(() => toast('वाजवता आलं नाही')); };

  // ---------- टिटवी AI ----------
  PS.aiCall = async (prompt) => {
    const ep = (localStorage.getItem('titvi_ai_endpoint_key_v1') || '').trim();
    if (!ep || !/^https:\/\//.test(ep) || navigator.onLine === false) return null;
    try { const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) }); if (!r.ok) return null; const d = await r.json(); return String(d.reply || d.text || '').trim() || null; } catch (e) { return null; }
  };
  const LINES = [[/शेत|पीक|शेती/, 'मेहनतीचं फळ नेहमी गोड असतं 🌾'], [/पाऊस/, 'पावसाच्या सरी, आनंदाच्या लहरी 🌧️'], [/जत्रा|सण|दिवाळी/, 'सण आपला, आनंद सगळ्यांचा 🎉'], [/शाळा|अभ्यास|परीक्षा/, 'शिकत राहा, पुढे जात राहा 📚'], [/किल्ला|किल्ल्या|डोंगर/, 'इतिहासाच्या कुशीत एक सुंदर दिवस ⛰️'], [/आई|बाबा|आजी|आजोबा/, 'आपली माणसं, आपलं बळ ❤️']];
  PS.aiDo = async (kind) => {
    const el = document.getElementById('psTx'); const txt = (el ? el.value : C.text).trim();
    if (kind === 'tags') { const t = sugTags(txt); if (!t.length) { toast('अजून विषय सापडला नाही — थोडं जास्त लिहा'); return; } t.forEach((x) => PS.addTag(x)); return; }
    if (!txt && kind !== 'line') { toast('आधी काहीतरी लिहा'); return; }
    const prompts = { fix: 'खालचा मराठी मजकूर व्याकरण व शुद्धलेखन सुधारून, अर्थ न बदलता परत द्या. फक्त सुधारलेला मजकूर द्या:\n', line: 'या पोस्टसाठी एक छोटी, आकर्षक मराठी ओळ सुचवा. फक्त ओळ द्या:\n', tr: 'हा मजकूर इंग्रजीत भाषांतर करा (इंग्रजी असेल तर मराठीत). फक्त भाषांतर द्या:\n' };
    toast('टिटवी AI विचार करतोय…');
    let out = await PS.aiCall(prompts[kind] + txt);
    if (!out) {
      if (kind === 'fix') out = txt.replace(/\s+/g, ' ').replace(/\s+([,.!?।])/g, '$1').replace(/([,!?])(?=\S)/g, '$1 ').replace(/!{2,}/g, '!').replace(/([^.!?।…])$/, '$1.');
      else if (kind === 'line') out = txt + (txt ? '\n' : '') + ((LINES.find(([re]) => re.test(txt)) || [0, 'आजचा दिवस खास! ✨'])[1]);
      else { toast('भाषांतरासाठी टिटवी AI जोडलेलं हवं (AI → सेटिंग) आणि नेट चालू हवं'); return; }
    } else if (kind === 'line') out = txt + (txt ? '\n' : '') + out;
    else if (kind === 'tr') out = txt + '\n\n' + out;
    C.text = out.slice(0, MAXT + 40); if (el) { el.value = C.text; PS.onTx(el); } toast('झालं ✓');
  };
  PS.translatePost = async (id) => {
    const p = PS.get(id); const t = PS.postText(p).split('\n').slice(1).join('\n');
    toast('भाषांतर करतोय…');
    const out = await PS.aiCall('हा मजकूर इंग्रजीत भाषांतर करा (इंग्रजी असेल तर मराठीत). फक्त भाषांतर द्या:\n' + t);
    if (!out) { toast('भाषांतरासाठी टिटवी AI जोडलेलं हवं (AI → सेटिंग) आणि नेट चालू हवं'); return; }
    PS.sheet('भाषांतर', `<div class="ps-hist"><div><small>मूळ</small><p>${esc(t)}</p></div><div><small>भाषांतर • टिटवी AI</small><p>${esc(out)}</p></div></div>`);
  };

  // ---------- प्रसिद्ध करा ----------
  function build() {
    const base = { u: 'me', t: Date.now(), vis: C.vis, reply: C.reply, place: C.place, loc: C.place ? 1 : 0, c: { r: 0, rp: 0, q: 0, v: 0, s: 0, x: {} } };
    const tags = PS.tags(C.text); const topOf = (t) => { const m = [['शेती', /शेती|ठिबक|कापूस|पाणलोट|पशुधन/], ['अभ्यास', /शिक्षण|दहावी|शाळा/], ['सण', /सण|जत्रा|दिवाळी/], ['खेळ', /खेळ|कबड्डी|क्रिकेट/], ['भक्ती', /भक्ती/]].find(([, re]) => re.test(t)); return m ? m[0] : 'गाव'; };
    const T = C.type; const text = C.text.trim();
    if (T === 'thread') {
      const parts = C.parts.map((x) => x.trim()).filter(Boolean); if (parts.length < 2) return 'साखळीत किमान २ भाग लिहा';
      const th = uid('th');
      return parts.map((x, i) => Object.assign({}, base, { id: uid('p'), t: base.t + i, thread: th, part: i + 1, total: parts.length, text: x, media: i === 0 ? C.media.slice() : [], top: topOf(parts.join(' ')) }));
    }
    const p = Object.assign({}, base, { id: uid('p'), text, top: topOf(tags.join(' ') + ' ' + text) });
    if (C.quote) p.quote = C.quote;
    if (T === 'text' || T === 'photo') { if (!text && !C.media.length) return 'काहीतरी लिहा किंवा फोटो जोडा'; if (C.media.length) { p.media = C.media.slice(); p.alt = C.alt.trim(); p.sens = !!C.sens; } }
    if (T === 'card') { if (!C.card.big.trim()) return 'कार्डवर मोठा मजकूर लिहा'; p.type = 'card'; p.card = { tpl: C.card.tpl, big: C.card.big.trim(), small: C.card.small.trim(), by: '— ' + PS.me().name }; }
    if (T === 'poll') { const o = C.poll.opts.map((x) => x.trim()).filter(Boolean); if (!text) return 'प्रश्न लिहा'; if (o.length < 2) return 'किमान २ पर्याय लिहा'; p.type = 'poll'; p.poll = { opts: o, votes: o.map(() => 0), hours: C.poll.hours }; }
    if (T === 'voice') { if (!C.voice) return 'आधी आवाज रेकॉर्ड करा'; p.type = 'voice'; p.voice = C.voice; }
    if (T === 'ba') { if (!C.ba.a || !C.ba.b) return 'आधीचा आणि नंतरचा — दोन्ही फोटो निवडा'; p.type = 'ba'; p.ba = Object.assign({}, C.ba); }
    if (T === 'help') { if (!text) return 'काय मदत हवी ते लिहा'; p.type = 'help'; p.help = { kind: C.help.kind, helpers: 0, done: false }; p.loc = 1; }
    if (text.length > MAXT) return 'मजकूर ' + MR(MAXT) + ' अक्षरांपेक्षा जास्त आहे';
    return [p];
  }
  PS.publish = () => {
    if (C.edit) {
      const p = D.posts.find((x) => x.id === C.edit); if (!p) return;
      if (C.text.trim() !== (p.text || '')) { (D.hist[p.id] = D.hist[p.id] || []).push({ t: Date.now(), text: p.text }); p.edited = Date.now(); }
      p.text = C.text.trim(); p.media = C.media.slice(); p.alt = C.alt; p.sens = C.sens; p.reply = C.reply; p.vis = C.vis; if (p.card && C.card) p.card = Object.assign({}, p.card, C.card);
      PS.save(); PS.dirty(); C = PS.C = blank(); toast('पोस्ट बदलली'); if (!PS.back()) PS.home(); return;
    }
    const r = build(); if (typeof r === 'string') { toast(r); return; }
    if (C.draftId) D.drafts = D.drafts.filter((d) => d.id !== C.draftId);
    if (C.at) {
      const at = new Date(C.at).getTime(); if (!(at > Date.now() + 60000)) { toast('पुढची वेळ निवडा'); return; }
      D.sched.push({ id: uid('s'), at, posts: r }); PS.save(); C = PS.C = blank(); toast('ठरलं — त्या वेळी ॲप उघडल्यावर पोस्ट जाईल'); PS.home(); return;
    }
    const snap = JSON.parse(JSON.stringify(C)); C = PS.C = blank();
    PS.pending = { posts: r, snap, left: 5 };
    clearInterval(PS._pt);
    PS._pt = setInterval(() => {
      if (!PS.pending) { clearInterval(PS._pt); return; }
      PS.pending.left--;
      const el = document.querySelector('.ps-undo span'); if (el) el.textContent = 'पोस्ट ' + MR(Math.max(0, PS.pending.left)) + ' सेकंदात जाईल';
      if (PS.pending.left <= 0) { clearInterval(PS._pt); const ps = PS.pending.posts; PS.pending = null; commit(ps); }
    }, 1000);
    PS.home();
  };
  function commit(posts) {
    D.posts = posts.concat(D.posts); PS.save(); PS.dirty();
    if (PS.S.view === 'feed' && document.querySelector('#mainView .ps-wrap')) PS.render();
    toast(posts.length > 1 ? 'साखळी पोस्ट झाली (' + MR(posts.length) + ' भाग)' : 'पोस्ट झाली ✓');
  }
  PS.undoPost = () => { if (!PS.pending) return; clearInterval(PS._pt); const s = PS.pending.snap; PS.pending = null; C = PS.C = Object.assign(blank(), s); toast('थांबवली — बदल करा'); PS.go('compose'); };
  PS.publishDue = () => {
    const now = Date.now(); const due = D.sched.filter((s) => s.at <= now); if (!due.length) return;
    due.forEach((s) => { const ps = s.posts.map((p, i) => Object.assign({}, p, { t: s.at + i })); D.posts = ps.concat(D.posts); D.mineN.unshift({ k: 'sched', t: now, txt: (ps[0].text || (ps[0].card || {}).big || 'पोस्ट').slice(0, 60) }); });
    D.sched = D.sched.filter((s) => s.at > now); PS.save(); PS.dirty(); toast('ठरवलेली पोस्ट प्रसिद्ध झाली');
  };

  // मदत
  PS.help = (id) => { if (D.helped[id]) delete D.helped[id]; else { D.helped[id] = 1; toast('तुमचं नाव मदत करणाऱ्यांत जोडलं — धन्यवाद 🙏'); } PS.save(); PS.render(); };
  PS.helpDone = (id) => { const p = D.posts.find((x) => x.id === id); if (!p) return; p.help.done = true; PS.save(); PS.dirty(); toast('छान! पोस्टवर "मदत मिळाली" दिसेल'); PS.render(); };
})();

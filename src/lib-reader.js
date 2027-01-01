// टिटवी लायब्ररी — वाचक: पान/मजकूर मोड, दिवस/सेपिया/रात्र/सूर्यप्रकाश/लो-रॅम, निवड टूलबार
// (अर्थ • AI सारांश • व्हॉईस नोट • हायलाइट • फ्लॅशकार्ड • संदर्भ), ऐकत वाचा, क्विक इंडेक्स, बुकमार्क, वाचन टायमर, सराव प्रश्न
(function () {
  const TL = window.TL; if (!TL) return;
  const { D, esc, MR, toast, I, ic, save, uid } = TL;
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  let R = null;
  const STOP = new Set('आणि आहे आहेत होते होता होती त्या या ते हा ही हे की व किंवा म्हणजे असे असते असतो नाही पण तर मध्ये साठी एक आपण करून केले त्यांचे त्याचे त्याला यांनी त्यांनी जे जो जी काही सर्व अशी असा आता तसेच म्हणून यांच्या त्यांच्या त्याच्या याचा याची याचे the and of to is in a for on with as are was by an be this that from'.split(' '));
  const GLOSS = {
    'नाम': 'व्यक्ती, वस्तू, स्थळ किंवा भावना यांना दिलेले नाव. उदा. मुलगा, पुणे, आनंद.', 'सामान्यनाम': 'एकाच जातीतील सर्व वस्तूंना लागू पडणारे नाव. उदा. नदी, शहर, मुलगा.', 'विशेषनाम': 'एखाद्या विशिष्ट व्यक्ती, स्थळ किंवा वस्तूचे स्वतःचे नाव; नेहमी एकवचनी. उदा. गोदावरी, नाशिक.',
    'भाववाचक': 'गुण, भावना किंवा स्थिती दाखवणारे नाम. उदा. दया, सौंदर्य, गोडी.', 'सर्वनाम': 'नामाऐवजी वापरला जाणारा शब्द. उदा. मी, तू, तो, ते, हा.', 'विशेषण': 'नामाबद्दल अधिक माहिती देणारा शब्द. उदा. हुशार मुलगा.',
    'क्रियापद': 'वाक्यातील क्रिया दाखवणारा व वाक्य पूर्ण करणारा शब्द. उदा. खेळतो, वाचते.', 'क्रियाविशेषण': 'क्रिया कशी, कधी, कोठे घडते ते सांगणारा शब्द. उदा. हळू, उद्या, इथे.',
    'अव्यय': 'लिंग, वचन, विभक्तीनुसार रूप न बदलणारा शब्द.', 'संधी': 'दोन शब्द जवळ आल्यावर पहिल्याचा शेवटचा व दुसऱ्याचा पहिला वर्ण मिळून होणारा बदल. उदा. सूर्य + उदय = सूर्योदय.',
    'समास': 'दोन किंवा अधिक शब्द एकत्र येऊन बनलेला एक जोडशब्द. उदा. राजपुत्र = राजाचा पुत्र.', 'अलंकार': 'भाषेचे सौंदर्य वाढवणारी शब्दरचना. उदा. उपमा, रूपक.', 'विभक्ती': 'नाम/सर्वनामाचा वाक्यातील इतर शब्दांशी संबंध दाखवणारा प्रत्यय (प्रथमा ते संबोधन).',
    'प्रयोग': 'कर्ता, कर्म व क्रियापद यांच्यातील संबंधाचा प्रकार: कर्तरी, कर्मणी, भावे.', 'वाक्प्रचार': 'शब्दशः अर्थापेक्षा वेगळा अर्थ देणारा शब्दसमूह. उदा. कान उघडणी करणे = कडक शब्दांत समज देणे.',
    'राज्यघटना': 'देशाचा सर्वोच्च कायदा; भारताची राज्यघटना २६ जानेवारी १९५० पासून लागू.', 'संसद': 'भारताचे कायदेमंडळ: लोकसभा, राज्यसभा व राष्ट्रपती.', 'ग्रामपंचायत': 'गावपातळीवरील स्थानिक स्वराज्य संस्था; प्रमुख सरपंच.',
    'खरीप': 'पावसाळ्यात (जून-ऑक्टोबर) घेतले जाणारे पीक. उदा. सोयाबीन, कापूस, भात.', 'रब्बी': 'हिवाळ्यात घेतले जाणारे पीक. उदा. गहू, हरभरा, ज्वारी.', 'हमीभाव': 'सरकारने पिकासाठी जाहीर केलेली किमान आधारभूत किंमत (MSP).'
  };
  const sentences = (t) => String(t || '').replace(/\s+/g, ' ').split(/(?<=[।.!?॥؟۔])\s+|(?<=[。！？])/).map((s) => s.trim()).filter((s) => s.length > 2);
  const words = (t) => (String(t || '').match(/[\u0900-\u097F]+|[A-Za-z]+/g) || []);

  // ---------- AI ----------
  const ai = (prompt) => (window.titviAsk ? window.titviAsk(prompt) : Promise.resolve(null));
  function summarize(text, n) {
    const ss = sentences(text).filter((s) => s.length > 18); n = n || 3; if (ss.length <= n) return ss;
    const f = {}; words(text).forEach((w) => { const k = w.toLowerCase(); if (k.length > 2 && !STOP.has(k)) f[k] = (f[k] || 0) + 1; });
    const sc = ss.map((s, i) => { const ws = words(s); const v = ws.reduce((a, w) => a + (f[w.toLowerCase()] || 0), 0) / Math.sqrt(ws.length + 1); return { s, i, v: v + (i === 0 ? 1.5 : 0) }; });
    return sc.sort((a, b) => b.v - a.v).slice(0, n).sort((a, b) => a.i - b.i).map((x) => x.s);
  }
  function makeQuiz(text, n) {
    const ss = sentences(text).filter((s) => { const w = words(s).length; return w >= 5 && w <= 40; });
    const pool = [...new Set(words(text).filter((w) => w.length >= 4 && !STOP.has(w.toLowerCase())))];
    const out = [];
    for (const s of ss) {
      if (out.length >= (n || 10)) break;
      const cand = words(s).filter((w) => w.length >= 4 && !STOP.has(w.toLowerCase())).sort((a, b) => b.length - a.length)[0];
      if (!cand) continue;
      const others = pool.filter((w) => w !== cand).sort(() => Math.random() - 0.5).slice(0, 3);
      if (others.length < 2) continue;
      const opts = [cand].concat(others).sort(() => Math.random() - 0.5);
      out.push({ q: s.replace(cand, '_____'), opts, correct: opts.indexOf(cand) });
    }
    return out;
  }

  // ---------- उघडा ----------
  async function openReader(it, page) {
    closeReader(true);
    const txt = TL.isTxt(it);
    R = { it, pdf: null, page: Math.max(1, page || it.page || 1), pages: it.pages || 0, view: txt ? 'text' : (D.set.view || 'page'), zoom: 1, ptext: {}, sec: 0, last: Date.now(), visited: new Set(), tts: false, external: !!it.external };
    const el = document.createElement('div'); el.id = 'libReader'; el.className = 'lb-reader m-' + (D.set.mode || 'sepia'); document.body.appendChild(el);
    shell();
    try {
      if (txt) { const a = await TL.textOf(it); if (!a && it.textId) throw new Error('missing'); R.txt = a || ['']; R.pages = R.txt.length; if (it.outline) R.outline = it.outline; }
      else { R.pdf = await TL.openPdf(it.mediaId); R.pages = R.pdf.numPages; if (!it.external) { it.pages = R.pages; save(); setTimeout(() => { TL.makeCover(it, R && R.pdf); TL.extractText(it, R && R.pdf); }, 1500); } }
      R.page = Math.min(R.page, R.pages || 1); shell(); draw();
    } catch (e) {
      const b = document.getElementById('lbRB'); if (b) b.innerHTML = `<div class="lb-rmsg">${I('pdf', 70)}<b>पुस्तक उघडता आलं नाही</b><small>${navigator.onLine ? 'फाइल खराब आहे किंवा फोनमधून काढली गेली.' : 'PDF वाचक पहिल्यांदा उघडताना इंटरनेट लागते. नंतर ऑफलाइन चालेल.'}</small></div>`;
    }
    R.timer = setInterval(tick, 15000);
    document.addEventListener('selectionchange', onSel);
  }
  function tick() { if (!R) return; if (document.visibilityState === 'visible' && Date.now() - R.last < 180000) R.sec += 15; const el = document.getElementById('lbRTime'); if (el) el.innerHTML = I('hour', 18) + (R.sec < 60 ? 'वाचन सुरू' : MR(Math.floor(R.sec / 60)) + ' मि. वाचन'); }
  function closeReader(silent) {
    if (!R) { document.getElementById('libReader')?.remove(); return; }
    clearInterval(R.timer); stopTts(); document.removeEventListener('selectionchange', onSel);
    if (!R.external && (R.sec >= 30 || R.visited.size)) TL.logAdd({ min: Math.round(R.sec / 60), pages: R.visited.size });
    try { R.pdf && R.pdf.destroy(); } catch (e) {}
    const ext = R.external; R = null; document.getElementById('libReader')?.remove(); hideSel(); TL.closeSheet(true);
    if (silent) return;
    if (ext) { if (typeof window.libReturn === 'function') window.libReturn(); } else TL.render();
  }
  window.libClose = () => closeReader();
  window.libOpenMedia = (mediaId, name, mime) => {
    const it = { id: 'ext', external: true, title: (name || 'PDF').replace(/\.pdf$/i, ''), name: name || 'file.pdf', mime: mime || 'application/pdf', mediaId, page: 1 };
    if (!TL.isPdf(it)) { TL.media().url(mediaId).then((u) => { if (!u) return toast('फाइल सापडली नाही'); const a = document.createElement('a'); a.href = u; a.download = it.name; a.click(); }); return; }
    openReader(it, 1);
  };

  // ---------- रचना ----------
  const curChapter = () => { if (!R || !R.outline) return 'पान ' + MR(R ? R.page : 1); let t = ''; R.outline.forEach((o) => { if (o.page <= R.page) t = o.title; }); return t || 'पान ' + MR(R.page); };
  function shell() {
    const el = document.getElementById('libReader'); if (!el || !R) return;
    const it = R.it; const bm = isBm(); const modes = [['day', 'पांढरं'], ['sepia', 'सेपिया'], ['night', 'रात्र'], ['sun', 'सूर्यप्रकाश']];
    el.className = 'lb-reader m-' + (D.set.mode || 'sepia') + (D.set.lowRam ? ' low' : '');
    el.innerHTML = `<div class="lb-rhead"><button class="lb-rb" onclick="libClose()" aria-label="मागे">${ic('back', 22)}</button><div class="lb-rt"><b>${U(it.title)}</b><small id="lbRCh" ${R.outline ? 'data-notr' : ''}>${esc(curChapter())}</small></div>
        <button class="lb-rb" onclick="TL.rView()" aria-label="${R.view === 'page' ? 'मजकूर मोड' : 'पान मोड'}"><b class="lb-aa">${R.view === 'page' ? 'Aa' : '▤'}</b></button>
        <button class="lb-rb" onclick="TL.rIndex()" aria-label="क्विक इंडेक्स">${ic('list', 21)}</button>
        ${it.external ? '' : `<button class="lb-rb ${bm ? 'on' : ''}" id="lbRBm" onclick="TL.rBm()" aria-label="${bm ? 'बुकमार्क काढा' : 'बुकमार्क करा'}"><svg width="19" height="19" viewBox="0 0 24 24" fill="${bm ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></button>`}
        <button class="lb-rb" onclick="TL.rMore()" aria-label="अधिक पर्याय">${ic('more', 20)}</button></div>
      <div class="lb-rbody" id="lbRB" onscroll="TL.rAct()" ontouchstart="TL.rAct()"><div class="lb-rmsg">${I('ebook', 70)}<b>पुस्तक उघडत आहे…</b></div></div>
      <div class="lb-rpanel">
        <div class="lb-rrow"><span id="lbRPg">पान ${MR(R.page)} / ${MR(R.pages || '…')} (${MR(R.pages ? Math.round(R.page / R.pages * 100) : 0)}%)</span><span class="lb-rtime" id="lbRTime">${I('hour', 18)}${R.sec < 60 ? 'वाचन सुरू' : MR(Math.floor(R.sec / 60)) + ' मि. वाचन'}</span></div>
        <div class="lb-rrow"><input type="range" class="lb-rslide" id="lbRSl" min="1" max="${R.pages || 1}" value="${R.page}" onchange="TL.rGo(+this.value)" aria-label="पान"><button class="lb-rb sm" onclick="TL.rStep(-1)" aria-label="मागचं पान">${ic('back', 18, 'style="transform:none"')}</button><button class="lb-rb sm" onclick="TL.rStep(1)" aria-label="पुढचं पान">${ic('chev', 18)}</button></div>
        <div class="lb-rrow"><button class="lb-rpill ${R.tts ? 'on' : ''}" onclick="TL.rTts()">${I('music', 22)}${R.tts ? 'थांबवा' : 'ऐकत वाचा'}<i onclick="event.stopPropagation();TL.rRate()">${MR(D.set.ttsRate)}x</i></button><button class="lb-rsq" onclick="TL.rSize(-1)" aria-label="लहान">A−</button><button class="lb-rsq big" onclick="TL.rSize(1)" aria-label="मोठे">A+</button><small>${R.view === 'page' ? MR(Math.round(R.zoom * 100)) + '%' : MR(D.set.fontPx) + ' pt'}</small></div>
        <div class="lb-rmodes">${modes.map(([k, l]) => `<button class="lb-rm k-${k} ${D.set.mode === k ? 'on' : ''}" onclick="TL.rMode('${k}')">${l}</button>`).join('')}<button class="lb-rm ${D.set.lowRam ? 'on' : ''}" onclick="TL.rLow()">लो-रॅम</button></div>
      </div>`;
  }
  async function pageText(n) {
    if (!R) return '';
    if (R.txt) return R.txt[n - 1] || '';
    if (R.ptext[n] != null) return R.ptext[n];
    const all = TL.TEXTS.get(R.it.id); if (all && all[n - 1] != null) return (R.ptext[n] = all[n - 1]);
    try { const tc = await (await R.pdf.getPage(n)).getTextContent(); let lastY = null, out = ''; tc.items.forEach((x) => { const y = x.transform ? Math.round(x.transform[5]) : 0; if (lastY !== null && Math.abs(y - lastY) > 4) out += '\n'; else if (out && !/\s$/.test(out)) out += ' '; out += x.str; lastY = y; }); if (D.set.lowRam) R.ptext = {}; return (R.ptext[n] = out.trim()); } catch (e) { return ''; }
  }
  async function draw() {
    if (!R) return; const box = document.getElementById('lbRB'); if (!box) return;
    const n = R.page; R.visited.add(n);
    if (!R.it.external) { R.it.page = n; save(); }
    const pg = document.getElementById('lbRPg'); if (pg) pg.textContent = `पान ${MR(n)} / ${MR(R.pages)} (${MR(Math.round(n / R.pages * 100))}%)`;
    const sl = document.getElementById('lbRSl'); if (sl) { sl.max = R.pages; sl.value = n; }
    const ch = document.getElementById('lbRCh'); if (ch) ch.textContent = curChapter();
    const bmb = document.getElementById('lbRBm'); if (bmb) { const on = isBm(); bmb.classList.toggle('on', on); bmb.querySelector('svg').setAttribute('fill', on ? 'currentColor' : 'none'); }
    hideSel();
    if (R.view === 'text') {
      const t = await pageText(n);
      const hls = D.notes.filter((x) => x.itemId === R.it.id && x.page === n && x.type === 'highlight');
      let html = '';
      const paras = t ? t.split(/\n{2,}|\n(?=[\u0900-\u097F0-9A-Z])/).map((p) => p.trim()).filter(Boolean) : [];
      let si = 0;
      paras.forEach((p) => { html += '<p dir="auto">' + sentences(p).map((s) => { let h = esc(s); hls.forEach((x) => { const e = esc(x.text); if (e && h.includes(e)) h = h.split(e).join(`<mark class="hl">${e}</mark>`); }); return `<span class="lb-s" data-i="${si++}">${h}</span>`; }).join(' ') + '</p>'; });
      box.innerHTML = `<div class="lb-rtext" data-notr style="font-size:${D.set.fontPx}px">${html || `<div class="lb-rmsg">${I('note', 60)}<b>या पानावर निवडता येईल असा मजकूर नाही</b><small>हे पान स्कॅन केलेलं (फोटो) असावं. "पान" मोडमध्ये वाचा.</small></div>`}</div>`;
      box.scrollTop = 0; return;
    }
    if (!R.pdf) return;
    try {
      const page = await R.pdf.getPage(n); const base = page.getViewport({ scale: 1 });
      const W = (box.clientWidth - 16) * R.zoom; const scale = W / base.width; const dpr = D.set.lowRam ? 1 : Math.min(window.devicePixelRatio || 1, 2.2);
      const vp = page.getViewport({ scale: scale * dpr }); const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; c.style.width = (vp.width / dpr) + 'px'; c.className = 'lb-rcanvas';
      await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      if (!R || R.page !== n || R.view !== 'page') return;
      box.innerHTML = ''; const wrap = document.createElement('div'); wrap.className = 'lb-rpagew'; wrap.appendChild(c); box.appendChild(wrap); box.scrollTop = 0;
      if (D.set.lowRam) page.cleanup();
    } catch (e) {}
  }
  const isBm = () => R && D.notes.some((x) => x.itemId === R.it.id && x.type === 'bookmark' && x.page === R.page);

  // ---------- निवड टूलबार ----------
  function onSel() {
    if (!R || R.view !== 'text') return;
    const s = window.getSelection(); const t = s ? String(s).trim() : '';
    const box = document.getElementById('lbRB');
    if (!t || !box || !s.anchorNode || !box.contains(s.anchorNode)) { hideSel(); return; }
    R.sel = t.slice(0, 600);
    let bar = document.getElementById('lbSel');
    if (!bar) { bar = document.createElement('div'); bar.id = 'lbSel'; bar.className = 'lb-sel'; document.body.appendChild(bar); }
    const b = (k, ill, l) => `<button onmousedown="event.preventDefault()" onclick="TL.selDo('${k}')">${I(ill, 24)}<span>${l}</span></button>`;
    bar.innerHTML = b('mean', 'ebook', 'अर्थ') + b('ai', 'ai', 'AI सारांश') + b('voice', 'mic', 'व्हॉईस नोट') + b('hl', 'note', 'हायलाइट') + b('card', 'target', 'फ्लॅशकार्ड') + b('ref', 'link', 'संदर्भ');
    // फोनची Copy/Share पट्टी निवडीच्या वर येते, म्हणून आपली खाली
    try { const r = s.getRangeAt(0).getBoundingClientRect(); const pn = document.querySelector('#libReader .lb-rpanel'), low = (pn ? pn.getBoundingClientRect().top : innerHeight) - bar.offsetHeight - 8; bar.style.top = Math.max(70, Math.min(low, r.bottom + 40)) + 'px'; } catch (e) { bar.style.top = '80px'; }
  }
  function hideSel() { document.getElementById('lbSel')?.remove(); }
  function selDo(k) {
    if (!R) return; const t = R.sel || ''; hideSel(); try { window.getSelection().removeAllRanges(); } catch (e) {}
    const base = { id: uid('n'), itemId: R.it.id, page: R.page, text: t, time: Date.now() };
    if (k === 'mean') meaning(t, 'dict');
    else if (k === 'ai') meaning(t, 'ai');
    else if (k === 'hl') {
      if (R.it.external) { toast('ही फाइल आधी लायब्ररीत जतन करा'); return; }
      D.notes.push(Object.assign(base, { type: 'highlight', color: 'y' })); TL.logAdd({ notes: 1 }); save(); draw();
      TL.sheet('हायलाइट केलं ✓', `<p class="lb-quote">“${esc(t)}”</p><textarea id="lbHN" class="lb-in" rows="3" placeholder="नोट जोडा (ऐच्छिक), उदा. परीक्षेत विचारलं"></textarea>`, () => { const v = document.getElementById('lbHN').value.trim(); if (v) { base.note = v; save(); } }, 'जतन करा');
    } else if (k === 'voice') {
      if (R.it.external) { toast('ही फाइल आधी लायब्ररीत जतन करा'); return; }
      TL.recordVoice((v) => { D.notes.push(Object.assign(base, { type: 'voice', mediaId: v.mediaId, dur: v.dur })); TL.logAdd({ notes: 1 }); save(); toast('व्हॉईस नोट या पानाशी जोडली ✓'); });
    } else if (k === 'card') cardFrom(t);
    else if (k === 'ref') TL.share({ item: R.it.external ? null : R.it, title: R.it.title, text: t, page: R.page });
  }
  function cardFrom(t, q0, a0) {
    const ws = words(t).filter((w) => w.length >= 4 && !STOP.has(w.toLowerCase())).sort((a, b) => b.length - a.length);
    const a = a0 || (ws[0] || ''); const q = q0 || (a ? t.replace(a, '_____') : t);
    TL.sheet('फ्लॅशकार्ड बनवा', `<label class="lb-lab">प्रश्न (पुढची बाजू)</label><textarea id="lbCQ" class="lb-in" rows="3">${esc(q)}</textarea><label class="lb-lab">उत्तर (मागची बाजू)</label><textarea id="lbCA" class="lb-in" rows="2">${esc(a)}</textarea>`, () => {
      const qq = document.getElementById('lbCQ').value.trim(), aa = document.getElementById('lbCA').value.trim(); if (!qq || !aa) { alert('प्रश्न व उत्तर दोन्ही लिहा'); return false; }
      D.cards.push({ id: uid('c'), itemId: R && !R.it.external ? R.it.id : '', page: R ? R.page : 0, q: qq, a: aa, due: Date.now(), ivl: 0, reps: 0, ok: 0, bad: 0, tag: R ? TL.catName(R.it.cat) : '' }); save(); toast('फ्लॅशकार्ड जोडलं ✓ आजच्या रिविजनमध्ये');
    }, 'कार्ड जोडा');
  }

  // ---------- शब्दकोश / AI सारांश / सराव प्रश्न ----------
  async function meaning(text, tab) {
    const word = (words(text)[0] || text).trim();
    const tabs = `<div class="lb-tabs3"><button class="${tab === 'dict' ? 'on' : ''}" onclick="TL.mean(${JSON.stringify(text).replace(/"/g, '&quot;')},'dict')">${I('ebook', 20)}शब्दकोश</button><button class="${tab === 'ai' ? 'on' : ''}" onclick="TL.mean(${JSON.stringify(text).replace(/"/g, '&quot;')},'ai')">${I('ai', 20)}AI सारांश</button><button class="${tab === 'quiz' ? 'on' : ''}" onclick="TL.mean(${JSON.stringify(text).replace(/"/g, '&quot;')},'quiz')">${I('target', 20)}सराव प्रश्न</button></div>`;
    if (tab === 'dict') {
      const local = GLOSS[word] || GLOSS[word.replace(/(ाचे|ाची|ाचा|ाला|ात|ने|ांना|ांचे)$/, '')] || '';
      TL.sheet('शब्दकोश', tabs + `<div class="lb-word"><h2>${esc(word)}</h2><button class="lb-circ" onclick="TL.say(${JSON.stringify(word).replace(/"/g, '&quot;')})" aria-label="उच्चार ऐका">${ic('mic', 18)}</button></div><div id="lbDef">${local ? `<p class="lb-def">${esc(local)}</p><span class="lb-tagc">टिटवी शब्दकोश • ऑफलाइन</span>` : '<div class="lb-load">अर्थ शोधत आहे…</div>'}</div>
        <div class="lb-row"><button class="lb-pill" onclick="TL.closeSheet(true);TL.cardFrom(${JSON.stringify(text).replace(/"/g, '&quot;')},'${esc(word).replace(/'/g, '')} म्हणजे काय?',${JSON.stringify(local || '').replace(/"/g, '&quot;')})">${I('note', 22)}फ्लॅशकार्ड बनवा</button></div>`);
      if (!local) {
        let def = '';
        if (navigator.onLine) {
          try {
            if (/^[A-Za-z]+$/.test(word)) { const j = await (await fetch('https://en.wiktionary.org/api/rest_v1/page/definition/' + encodeURIComponent(word.toLowerCase()))).json(); const d = (j.en || [])[0]; if (d) def = d.partOfSpeech + ': ' + (d.definitions || []).slice(0, 2).map((x) => x.definition.replace(/<[^>]+>/g, '')).join(' • '); }
            else {
              const j = await (await fetch('https://mr.wiktionary.org/w/api.php?action=query&prop=extracts&explaintext=1&exintro=1&titles=' + encodeURIComponent(word) + '&format=json&origin=*')).json();
              const pg = Object.values((j.query || {}).pages || {})[0]; if (pg && pg.extract) def = pg.extract.slice(0, 300);
              if (!def) { const w = await (await fetch('https://mr.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(word))).json(); if (w.extract) def = w.extract.slice(0, 320); }
            }
          } catch (e) {}
        }
        const box = document.getElementById('lbDef'); if (box) box.innerHTML = def ? `<p class="lb-def">${esc(def)}</p><span class="lb-tagc">इंटरनेटवरून (विक्शनरी/विकिपीडिया)</span>` : `<p class="lb-def muted">${navigator.onLine ? 'या शब्दाचा अर्थ सापडला नाही.' : 'हा शब्द ऑफलाइन शब्दकोशात नाही, इंटरनेट चालू करून पुन्हा पाहा.'}</p>`;
      }
      return;
    }
    if (tab === 'ai') {
      TL.sheet('AI सारांश', tabs + `<div class="lb-aibox"><div class="h">${I('ai', 24)}<b>निवडलेल्या मजकुराचा सारांश</b></div><div id="lbAiOut"><div class="lb-load">सारांश बनत आहे…</div></div></div>`);
      const r = await ai('खालील मजकुराचा ३ मुद्द्यांत सोप्या मराठीत सारांश द्या:\n\n' + text);
      const box = document.getElementById('lbAiOut'); if (!box) return;
      if (r) box.innerHTML = `<div class="lb-aitext">${esc(r).replace(/\n/g, '<br>')}</div><span class="lb-tagc">टिटवी AI</span>`;
      else { const pts = summarize(text, 3); box.innerHTML = `<ol class="lb-ol">${pts.map((p) => `<li>${esc(p)}</li>`).join('')}</ol><span class="lb-tagc">ऑफलाइन सारांश: महत्त्वाची वाक्यं निवडली.</span>`; }
      return;
    }
    const page = R ? await pageText(R.page) : text; const qs = makeQuiz((text.length > 200 ? text : page) || text, 10);
    if (!qs.length) { TL.sheet('सराव प्रश्न', tabs + '<div class="lb-load">या मजकुरातून प्रश्न बनवता आले नाहीत, थोडा मोठा परिच्छेद निवडा.</div>'); return; }
    TL.closeSheet(true); quiz(qs, R ? R.it : null, R ? R.page : 0);
  }
  function say(t) { if (!window.speechSynthesis) { toast('या फोनमध्ये आवाज नाही'); return; } const u = new SpeechSynthesisUtterance(t); const v = pickVoice(); if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; speechSynthesis.cancel(); speechSynthesis.speak(u); }
  function pickVoice() { const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || []; return vs.find((v) => /mr/i.test(v.lang)) || vs.find((v) => /hi/i.test(v.lang)) || null; }

  // ---------- सराव प्रश्न (क्विझ) ----------
  function quiz(qs, it, page, title) {
    const Q = { qs, i: 0, score: 0, it, page };
    const step = () => {
      if (Q.i >= Q.qs.length) { TL.logAdd({ cards: Q.qs.length }); TL.sheet('सराव पूर्ण 🎉', `<div class="lb-qdone">${I('target', 90)}<b>${MR(Q.score)} / ${MR(Q.qs.length)} बरोबर</b><small>${Q.score === Q.qs.length ? 'शाबास! सगळे बरोबर.' : 'चुकलेले प्रश्न "माझ्या नोट्स → चुकलेले" मध्ये जतन झाले.'}</small></div>`, () => {}, 'झालं'); return; }
      const q = Q.qs[Q.i];
      TL.sheet(title || ('सराव प्रश्न ' + MR(Q.i + 1) + ' / ' + MR(Q.qs.length)), `<div class="lb-qq">${U(q.q)}</div><div class="lb-qopts">${q.opts.map((o, k) => `<button class="lb-qo" data-k="${k}">${esc(o)}</button>`).join('')}</div><div id="lbQF"></div>`);
      document.querySelectorAll('#lbSheet .lb-qo').forEach((b) => b.onclick = () => {
        const k = +b.dataset.k; const ok = k === q.correct;
        document.querySelectorAll('#lbSheet .lb-qo').forEach((x) => { x.disabled = true; const kk = +x.dataset.k; if (kk === q.correct) x.classList.add('ok'); else if (kk === k) x.classList.add('bad'); });
        if (ok) Q.score++; else if (Q.it && !Q.it.external) { const ex = D.notes.find((n) => n.type === 'mistake' && n.q === q.q && n.itemId === Q.it.id); if (ex) { ex.times = (ex.times || 1) + 1; ex.mine = q.opts[k]; } else D.notes.push({ id: uid('n'), itemId: Q.it.id, page: q.page || Q.page, type: 'mistake', q: q.q, opts: q.opts, correct: q.correct, mine: q.opts[k], text: q.q, times: 1, time: Date.now() }); save(); }
        const f = document.getElementById('lbQF'); if (f) f.innerHTML = `<div class="lb-qfb ${ok ? 'ok' : 'bad'}">${ok ? '🎉 बरोबर!' : '❌ बरोबर उत्तर: ' + esc(q.opts[q.correct])}</div><button class="lb-grad lb-big" onclick="TL.quizNext()">${Q.i + 1 < Q.qs.length ? 'पुढचा प्रश्न' : 'निकाल पहा'}</button>`;
      });
    };
    TL.quizNext = () => { Q.i++; step(); };
    step();
  }
  async function quizFromPage() {
    if (!R) return; let text = '';
    for (let p = R.page; p < Math.min(R.pages, R.page + 3) + 1; p++) text += ' ' + await pageText(p);
    if (!text.trim()) { toast('या पानांवर मजकूर नाही (स्कॅन केलेली PDF)'); return; }
    toast('प्रश्न बनत आहेत…');
    let qs = null; const r = await ai('खालील मजकुरावरून मराठीत १० बहुपर्यायी प्रश्न बनवा. फक्त JSON द्या: [{"q":"प्रश्न","opts":["अ","ब","क","ड"],"correct":0}]\n\n' + text.slice(0, 6000));
    if (r) { try { const m = r.match(/\[[\s\S]*\]/); qs = m ? JSON.parse(m[0]).filter((x) => x.q && x.opts && x.opts.length >= 2) : null; } catch (e) { qs = null; } }
    if (!qs || !qs.length) qs = makeQuiz(text, 10);
    if (!qs.length) { toast('प्रश्न बनवता आले नाहीत'); return; }
    quiz(qs, R.it, R.page);
  }

  // ---------- ऐकत वाचा (TTS) ----------
  function stopTts() { if (window.speechSynthesis) speechSynthesis.cancel(); if (R) R.tts = false; document.querySelectorAll('.lb-s.reading').forEach((x) => x.classList.remove('reading')); }
  async function readPage() {
    if (!R || !R.tts) return;
    const t = await pageText(R.page); const ss = sentences(t);
    if (!ss.length) { if (R.page < R.pages) { R.page++; await draw(); return readPage(); } stopTts(); shell(); draw(); return; }
    let i = 0; const v = pickVoice();
    const next = () => {
      if (!R || !R.tts) return;
      document.querySelectorAll('.lb-s.reading').forEach((x) => x.classList.remove('reading'));
      if (i >= ss.length) { if (R.page < R.pages) { R.page++; draw().then(readPage); } else { stopTts(); shell(); draw(); } return; }
      const el = document.querySelector(`.lb-s[data-i="${i}"]`); if (el) { el.classList.add('reading'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      const u = new SpeechSynthesisUtterance(ss[i]); if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; u.rate = D.set.ttsRate || 1; u.onend = () => { i++; R && (R.last = Date.now()); next(); }; u.onerror = () => { i++; next(); };
      speechSynthesis.speak(u);
    };
    next();
  }

  // ---------- इंडेक्स / अधिक ----------
  async function index() {
    if (!R) return;
    if (R.pdf && !R.outline) { try { const ol = await R.pdf.getOutline(); R.outline = []; for (const o of (ol || []).slice(0, 60)) { let p = 0; try { const dest = typeof o.dest === 'string' ? await R.pdf.getDestination(o.dest) : o.dest; if (dest) p = (await R.pdf.getPageIndex(dest[0])) + 1; } catch (e) {} if (p) R.outline.push({ title: o.title, page: p }); } } catch (e) { R.outline = []; } }
    const bms = D.notes.filter((x) => x.itemId === R.it.id && x.type === 'bookmark').sort((a, b) => a.page - b.page);
    const npages = [...new Set(D.notes.filter((x) => x.itemId === R.it.id && x.type !== 'bookmark').map((x) => x.page))].sort((a, b) => a - b);
    TL.sheet('क्विक इंडेक्स', `<div class="lb-row"><input id="lbGo" class="lb-in" type="number" inputmode="numeric" min="1" max="${R.pages}" placeholder="पान नंबर (१–${MR(R.pages)})" style="flex:1;margin:0"><button class="lb-pill on" onclick="TL.rGo(+document.getElementById('lbGo').value);TL.closeSheet(true)">जा</button></div>
      ${R.outline && R.outline.length ? `<div class="lb-lab">प्रकरणे</div><div class="lb-menu">${R.outline.map((o) => `<button class="lb-mi ${o.page <= R.page ? '' : ''}" onclick="TL.closeSheet(true);TL.rGo(${o.page})"><span>${U(o.title)}</span><small>पान ${MR(o.page)}</small></button>`).join('')}</div>` : ''}
      <div class="lb-lab">बुकमार्क्स</div>${bms.length ? `<div class="lb-menu">${bms.map((b) => `<button class="lb-mi" onclick="TL.closeSheet(true);TL.rGo(${b.page})">${I('bmk', 24)}<span>पान ${MR(b.page)}</span><small>${TL.ago(b.time)}</small></button>`).join('')}</div>` : '<div class="lb-hint">वरचं 🔖 दाबून पान बुकमार्क करा.</div>'}
      ${npages.length ? `<div class="lb-lab">नोट्स असलेली पानं</div><div class="lb-row wrap">${npages.map((p) => `<button class="lb-pill" onclick="TL.closeSheet(true);TL.rGo(${p})">${MR(p)}</button>`).join('')}</div>` : ''}`);
  }
  function more() {
    if (!R) return; const it = R.it;
    const opts = [
      { label: R.view === 'page' ? 'मजकूर मोड (निवड, हायलाइट, मोठी अक्षरं)' : 'पान मोड (मूळ PDF)', ill: 'ebook', fn: () => TL.rView() },
      { label: 'या पानांवर सराव प्रश्न', ill: 'target', fn: quizFromPage },
      { label: 'या पानाचा AI सारांश', ill: 'ai', fn: async () => meaning(await pageText(R.page) || '', 'ai') },
      { label: 'फोकस टायमर सुरू करा', ill: 'hour', fn: () => { if (TL.focusStart) TL.focusStart(25, it); } }
    ];
    if (!it.external) opts.push({ label: 'नोट्स व हायलाइट्स', ill: 'note', fn: () => { closeReader(true); TL.S.notesItem = it.id; TL.go('notes'); } }, { label: 'फ्लॅशकार्ड्स', ill: 'flame', fn: () => { closeReader(true); TL.go('cards'); } }, { label: 'मित्रांना शेअर करा', ill: 'chat', fn: () => TL.share({ item: it, page: R.page }) });
    else opts.push({ label: 'लायब्ररीत जतन करा', ill: 'bmk', fn: async () => { const b = await TL.media().get(it.mediaId); if (b) { await TL.addFiles([new File([b], it.name, { type: it.mime })], 'book'); } } });
    TL.menu(esc(it.title), opts);
  }
  async function pageImage(it, n) {
    try { const doc = R && R.it === it && R.pdf ? R.pdf : await TL.openPdf(it.mediaId); const pg = await doc.getPage(n); const v0 = pg.getViewport({ scale: 1 }); const vp = pg.getViewport({ scale: 1100 / v0.width }); const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise; return await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85)); } catch (e) { return null; }
  }

  Object.assign(TL, {
    openReader, closeReader, pageImage, ai, summarize, makeQuiz, quiz, say, cardFrom, mean: (t, tab) => meaning(t, tab), selDo,
    rAct: () => { if (R) R.last = Date.now(); },
    rGo: (n) => { if (!R || !n) return; R.page = Math.max(1, Math.min(R.pages || 1, n)); R.last = Date.now(); draw(); if (R.tts) { speechSynthesis.cancel(); setTimeout(readPage, 200); } },
    rStep: (d) => TL.rGo((R ? R.page : 1) + d),
    rView: () => { if (!R) return; if (R.txt) { toast('हे फक्त मजकूर पुस्तक आहे'); return; } R.view = R.view === 'page' ? 'text' : 'page'; D.set.view = R.view; save(); shell(); draw(); if (R.view === 'text') toast('मजकूर निवडा → अर्थ, हायलाइट, फ्लॅशकार्ड'); },
    rMode: (m) => { D.set.mode = m; save(); const el = document.getElementById('libReader'); if (el) { el.className = 'lb-reader m-' + m + (D.set.lowRam ? ' low' : ''); el.querySelectorAll('.lb-rm').forEach((b) => b.classList.toggle('on', b.classList.contains('k-' + m))); } },
    rLow: () => { D.set.lowRam = !D.set.lowRam; save(); shell(); draw(); toast(D.set.lowRam ? 'लो-रॅम मोड चालू, कमी मेमरी' : 'लो-रॅम मोड बंद'); },
    rSize: (d) => { if (!R) return; if (R.view === 'page') { R.zoom = Math.max(1, Math.min(2.5, +(R.zoom + d * 0.25).toFixed(2))); } else D.set.fontPx = Math.max(13, Math.min(30, D.set.fontPx + d * 1)); save(); shell(); draw(); },
    rTts: () => { if (!R) return; if (!window.speechSynthesis) { toast('या फोनमध्ये वाचून दाखवण्याची सोय नाही'); return; } if (R.tts) { stopTts(); shell(); draw(); return; } R.tts = true; if (R.view === 'page' && !R.txt) { R.view = 'text'; } shell(); draw().then(readPage); if (!pickVoice()) toast('मराठी आवाज फोनमध्ये नाही, सेटिंग्ज → Text-to-speech मध्ये मराठी आवाज डाउनलोड करा'); },
    rRate: () => { const r = [0.8, 1, 1.25, 1.5]; D.set.ttsRate = r[(r.indexOf(D.set.ttsRate) + 1) % r.length]; save(); shell(); draw(); if (R && R.tts) { speechSynthesis.cancel(); setTimeout(readPage, 150); } },
    rBm: () => { if (!R) return; const i = D.notes.findIndex((x) => x.itemId === R.it.id && x.type === 'bookmark' && x.page === R.page); if (i >= 0) D.notes.splice(i, 1); else D.notes.push({ id: uid('n'), itemId: R.it.id, page: R.page, type: 'bookmark', time: Date.now() }); save(); draw(); toast(i >= 0 ? 'बुकमार्क काढला' : 'पान बुकमार्क केलं 🔖'); },
    rIndex: index, rMore: more
  });
})();

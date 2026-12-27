// टिटवी PIN सुरक्षा — चॅट लॉक, लपवलेले चॅट, PIN बदल आणि ॲप लॉक सगळे हाच PIN वापरतात.
// PIN विसरल्यास: सुरक्षा प्रश्नाचं उत्तर देऊन नवीन PIN (चॅट डिलीट होत नाहीत).
// प्रश्न ठेवला नसेल तर: रीसेटची विनंती → २४ तासांनी नवीन PIN (चोराला लगेच उघडता येऊ नये म्हणून).
(function () {
  const KEY = 'titvi_chat_pin_v1', REC = 'titvi_pin_rec_v1', TRY = 'titvi_pin_try_v1', RST = 'titvi_pin_reset_v1';
  const WAIT_RESET = 24 * 36e5;
  const QS = ['तुमच्या पहिल्या शाळेचं नाव?', 'तुमच्या आईचं माहेरचं गाव?', 'तुमचा सगळ्यात आवडता पदार्थ?', 'तुमच्या पहिल्या मित्राचं / मैत्रिणीचं नाव?', 'तुमच्या आजोबांचं नाव?'];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);
  const J = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));

  const has = () => !!localStorage.getItem(KEY);
  const get = () => localStorage.getItem(KEY) || '1234';
  const hasRec = () => { const r = J(REC, null); return !!(r && r.q && r.h); };
  const norm = (a) => String(a || '').trim().toLowerCase().replace(/\s+/g, '');
  async function hash(text, salt) {
    const s = salt + '|' + text;
    try {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
      return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
    } catch (e) { let h = 5381; for (const ch of s) h = (h * 33 + ch.codePointAt(0)) >>> 0; return 'x' + h.toString(16); }
  }

  // चुकीचे प्रयत्न: ५ चुका → थांबा (प्रत्येक वेळी जास्त वेळ)
  const tryState = (kind) => J(TRY, {})[kind] || { n: 0, until: 0, lvl: 0 };
  const saveTry = (kind, st) => { const all = J(TRY, {}); all[kind] = st; put(TRY, all); };
  const waitLeft = (kind) => Math.max(0, tryState(kind).until - Date.now());
  function fail(kind) {
    const st = tryState(kind); st.n++;
    if (st.n >= 5) { st.lvl = (st.lvl || 0) + 1; st.until = Date.now() + Math.min(60, 2 ** (st.lvl - 1) * (kind === 'ans' ? 5 : 1)) * 6e4; st.n = 0; }
    saveTry(kind, st); return st;
  }
  const okTry = (kind) => saveTry(kind, { n: 0, until: 0, lvl: 0 });
  const mins = (ms) => MR(Math.max(1, Math.ceil(ms / 6e4)));

  // ---------- खिडकी ----------
  const close = () => document.getElementById('pinSafe')?.remove();
  function sheet(inner, onMount) {
    close();
    document.body.insertAdjacentHTML('beforeend', `<div class="pn-bg" id="pinSafe" onclick="if(event.target===this)this.remove()"><div class="pn-sh"><i class="pn-grab"></i>${inner}</div></div>`);
    onMount && onMount(document.getElementById('pinSafe'));
  }
  function pinBox({ title, sub, forgot, onPin, cancel = true }) {
    const left = waitLeft('pin');
    sheet(`<div class="pn-box"><img src="./img/rl/rl_lock.webp" alt="" /><b>${title}</b><small>${sub}</small>
      <input id="psPin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="• • • •" ${left ? 'disabled' : ''} />
      <div class="pn-err" id="psErr">${left ? `खूप चुकीचे प्रयत्न — ${mins(left)} मिनिटांनी पुन्हा प्रयत्न करा` : ''}</div>
      <button class="pn-ok" id="psOk" ${left ? 'disabled' : ''}>पुढे</button>
      ${forgot ? '<button class="pn-link" id="psForgot">PIN विसरलात?</button>' : ''}
      ${cancel ? '<button class="pn-link mute" id="psCancel">रद्द करा</button>' : ''}</div>`, (el) => {
      const inp = el.querySelector('#psPin'), err = el.querySelector('#psErr');
      const go = () => { const v = (inp.value || '').trim(); if (!/^\d{4}$/.test(v)) { inp.classList.add('bad'); err.textContent = '४ अंक टाका'; return; } onPin(v, { inp, err }); };
      el.querySelector('#psOk').onclick = go;
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
      inp.addEventListener('input', () => { inp.classList.remove('bad'); if (inp.value.length === 4) go(); });
      el.querySelector('#psForgot') && (el.querySelector('#psForgot').onclick = () => forgot());
      el.querySelector('#psCancel') && (el.querySelector('#psCancel').onclick = close);
      setTimeout(() => !left && inp.focus(), 60);
    });
  }

  // PIN विचारा (योग्य असेल तर ok)
  function ask(title, ok, opts = {}) {
    if (!has() && !opts.allowDefault) return ensure(ok);
    pinBox({ title: title || 'तुमचा PIN टाका', sub: 'तुमचा ४ अंकी PIN', forgot: () => forgot(() => ok()), cancel: opts.cancel !== false,
      onPin: (v, { inp, err }) => {
        if (v === get()) { okTry('pin'); close(); ok(); setTimeout(offerQuestion, 400); return; }
        const st = fail('pin'); inp.value = ''; inp.classList.add('bad');
        if (st.until > Date.now()) { inp.disabled = true; err.textContent = `खूप चुकीचे प्रयत्न — ${mins(st.until - Date.now())} मिनिटांनी पुन्हा प्रयत्न करा`; }
        else err.textContent = `PIN चुकीचा — अजून ${MR(5 - st.n)} प्रयत्न`;
        try { navigator.vibrate && navigator.vibrate(120); } catch (e) {}
      } });
  }
  // स्वतःचा PIN नसेल तर आधी ठेवा, असेल तर खात्रीसाठी विचारा
  function ensure(ok) { if (has()) return ask('खात्री करण्यासाठी PIN', ok); setNew(() => question(ok, true), 'तुमचा स्वतःचा PIN ठेवा'); }
  // नवीन PIN (दोनदा)
  function setNew(done, title) {
    pinBox({ title: title || 'नवीन PIN ठेवा', sub: 'लॉक व लपवलेल्या चॅटसाठी ४ अंकी PIN — लक्षात ठेवा', onPin: (a) => {
      if (/^(\d)\1{3}$/.test(a) || a === '1234') { const e = document.getElementById('psErr'); e.textContent = 'हा PIN सोपा आहे — दुसरा निवडा'; document.getElementById('psPin').value = ''; return; }
      pinBox({ title: 'PIN पुन्हा टाका', sub: 'खात्रीसाठी तोच PIN परत टाका', onPin: (b, { inp, err }) => {
        if (a !== b) { inp.value = ''; err.textContent = 'दोन्ही PIN वेगळे आहेत — पुन्हा टाका'; return; }
        localStorage.setItem(KEY, a); okTry('pin'); put(RST, null); close(); done && done();
      } });
    } });
  }
  // सुरक्षा प्रश्न ठेवा
  function question(done, first) {
    const cur = J(REC, null);
    sheet(`<div class="pn-box left"><div class="pn-qh"><img src="./img/cl/cl_note.webp" alt="" /><div><b>सुरक्षा प्रश्न</b><small>PIN विसरल्यास याच्या उत्तराने नवीन PIN ठेवता येईल — चॅट डिलीट होणार नाहीत</small></div></div>
      <label class="pn-lb">प्रश्न निवडा</label>
      <select id="psQ">${QS.map((q) => `<option ${cur && cur.q === q ? 'selected' : ''}>${q}</option>`).join('')}<option value="__own">✏️ स्वतःचा प्रश्न लिहा</option></select>
      <input id="psQown" class="pn-in" maxlength="80" placeholder="तुमचा प्रश्न" style="display:none" />
      <label class="pn-lb">उत्तर (फक्त तुम्हाला माहीत असलेलं)</label>
      <input id="psA" class="pn-in" maxlength="60" autocomplete="off" placeholder="उत्तर लिहा" />
      <div class="pn-err" id="psErr"></div>
      <button class="pn-ok" id="psSave">जतन करा</button>
      ${first ? '<button class="pn-link mute" id="psSkip">नंतर करू</button>' : '<button class="pn-link mute" id="psSkip">रद्द करा</button>'}</div>`, (el) => {
      const sel = el.querySelector('#psQ'), own = el.querySelector('#psQown');
      sel.onchange = () => { own.style.display = sel.value === '__own' ? '' : 'none'; };
      el.querySelector('#psSkip').onclick = () => { close(); if (first) { toast('🔒 PIN ठेवला. सुरक्षा प्रश्न नंतर सेटिंग्ज → सुरक्षा मध्ये ठेवा'); done && done(); } };
      el.querySelector('#psSave').onclick = async () => {
        const q = sel.value === '__own' ? own.value.trim() : sel.value, a = norm(el.querySelector('#psA').value);
        const err = el.querySelector('#psErr');
        if (!q || q.length < 5) { err.textContent = 'प्रश्न लिहा'; return; }
        if (a.length < 2) { err.textContent = 'उत्तर लिहा (किमान २ अक्षरं)'; return; }
        const salt = Math.random().toString(36).slice(2, 10);
        put(REC, { q, salt, h: await hash(a, salt) }); close(); toast('✅ सुरक्षा प्रश्न जतन झाला'); done && done();
      };
    });
  }
  // PIN विसरलात
  function forgot(after) {
    const r = J(REC, null);
    if (!r || !r.h) return noQuestion(after);
    const left = waitLeft('ans');
    sheet(`<div class="pn-box left"><div class="pn-qh"><img src="./img/cl/cl_note.webp" alt="" /><div><b>PIN विसरलात?</b><small>सुरक्षा प्रश्नाचं उत्तर द्या — तुमचे चॅट जसेच्या तसे राहतील</small></div></div>
      <div class="pn-q">${esc(r.q)}</div>
      <input id="psA" class="pn-in" maxlength="60" autocomplete="off" placeholder="उत्तर लिहा" ${left ? 'disabled' : ''} />
      <div class="pn-err" id="psErr">${left ? `खूप चुकीची उत्तरं — ${mins(left)} मिनिटांनी पुन्हा प्रयत्न करा` : ''}</div>
      <button class="pn-ok" id="psGo" ${left ? 'disabled' : ''}>पुढे</button>
      <button class="pn-link" id="psWait">उत्तरही आठवत नाही?</button>
      <button class="pn-link mute" id="psCancel">रद्द करा</button></div>`, (el) => {
      el.querySelector('#psCancel').onclick = close;
      el.querySelector('#psWait').onclick = () => noQuestion(after, true);
      el.querySelector('#psGo').onclick = async () => {
        const inp = el.querySelector('#psA'), err = el.querySelector('#psErr');
        if ((await hash(norm(inp.value), r.salt)) === r.h) { okTry('ans'); okTry('pin'); setNew(() => { toast('✅ नवीन PIN ठेवला — चॅट सुरक्षित आहेत'); after && after(); }, 'नवीन PIN ठेवा'); return; }
        const st = fail('ans'); inp.value = '';
        err.textContent = st.until > Date.now() ? `खूप चुकीची उत्तरं — ${mins(st.until - Date.now())} मिनिटांनी पुन्हा प्रयत्न करा` : `उत्तर चुकीचं — अजून ${MR(5 - st.n)} प्रयत्न`;
        if (st.until > Date.now()) { inp.disabled = true; el.querySelector('#psGo').disabled = true; }
      };
      setTimeout(() => !left && el.querySelector('#psA').focus(), 60);
    });
  }
  // प्रश्न नाही / उत्तर आठवत नाही → २४ तासांची सुरक्षित प्रतीक्षा
  function noQuestion(after, hadQ) {
    const rs = J(RST, null), now = Date.now();
    if (rs && rs.at && now >= rs.at) {
      return sheet(`<div class="pn-box"><img src="./img/cl/cl_alarm.webp" alt="" /><b>प्रतीक्षा पूर्ण झाली</b><small>आता नवीन PIN ठेवा. तुमचे चॅट जसेच्या तसे राहतील.</small><button class="pn-ok" id="psNew">नवीन PIN ठेवा</button></div>`,
        (el) => { el.querySelector('#psNew').onclick = () => setNew(() => { put(RST, null); toast('✅ नवीन PIN ठेवला'); question(after, true); }, 'नवीन PIN ठेवा'); });
    }
    if (rs && rs.at) {
      const h = Math.ceil((rs.at - now) / 36e5);
      return sheet(`<div class="pn-box"><img src="./img/cl/cl_alarm.webp" alt="" /><b>PIN रीसेटची विनंती चालू आहे</b><small>सुरक्षेसाठी अजून सुमारे ${MR(h)} तासांनी नवीन PIN ठेवता येईल. तोपर्यंत लॉक केलेले चॅट सुरक्षित, जसेच्या तसे राहतील.</small>
        <button class="pn-ok" id="psOkk">ठीक आहे</button><button class="pn-link mute" id="psCancelR">विनंती रद्द करा</button></div>`,
        (el) => { el.querySelector('#psOkk').onclick = close; el.querySelector('#psCancelR').onclick = () => { put(RST, null); close(); toast('विनंती रद्द केली'); }; });
    }
    sheet(`<div class="pn-box"><img src="./img/cl/cl_alarm.webp" alt="" /><b>${hadQ ? 'उत्तर आठवत नाही?' : 'सुरक्षा प्रश्न ठेवलेला नाही'}</b>
      <small>काळजी नको — चॅट डिलीट होणार नाहीत. PIN रीसेटची विनंती करा: सुरक्षेसाठी <b>२४ तासांनी</b> नवीन PIN ठेवता येईल (कोणी तुमचा फोन घेतला तरी लगेच चॅट उघडू नये म्हणून).</small>
      <button class="pn-ok" id="psReq">रीसेटची विनंती करा</button><button class="pn-link mute" id="psCancel">रद्द करा</button></div>`,
      (el) => { el.querySelector('#psCancel').onclick = close; el.querySelector('#psReq').onclick = () => { put(RST, { at: Date.now() + WAIT_RESET }); close(); alert('⏳ विनंती नोंदवली.\n\n२४ तासांनी पुन्हा "PIN विसरलात?" दाबा आणि नवीन PIN ठेवा. तुमचे चॅट सुरक्षित राहतील.'); }; });
  }
  // PIN बरोबर टाकल्यावर, प्रश्न नसेल तर एकदा सुचवा
  let offered = false;
  function offerQuestion() {
    if (offered || !has() || hasRec()) return; offered = true;
    if (confirm('PIN विसरल्यास चॅट न गमावता नवीन PIN ठेवता यावा म्हणून सुरक्षा प्रश्न ठेवायचा का?')) question();
  }
  // PIN बदला (सेटिंग्ज)
  function change() {
    if (!has()) return setNew(() => question(null, true), 'तुमचा स्वतःचा PIN ठेवा');
    ask('सध्याचा PIN टाका', () => setNew(() => toast('✅ PIN बदलला'), 'नवीन PIN टाका'));
  }

  window.TitviPin = { has, get, hasRec, ask, ensure, setNew, question, forgot, change, close };
})();

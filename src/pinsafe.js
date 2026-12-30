// टिटवी PIN सुरक्षा — चॅट लॉक, लपवलेले चॅट, PIN बदल आणि ॲप लॉक सगळे हाच PIN वापरतात.
// • PIN फोनमध्ये कधीच साध्या अक्षरांत ठेवत नाही — फक्त PBKDF2 (१,५०,००० फेऱ्या + मीठ) ने बनवलेला ठसा.
// • ४ किंवा ६ अंकी PIN; सोपे PIN (1111, 1234…) चालत नाहीत; चुकीच्या प्रयत्नांची मर्यादा + नोंद.
// • PIN विसरल्यास: सुरक्षा प्रश्न → नवीन PIN (चॅट डिलीट होत नाहीत); प्रश्न नसेल तर २४ तासांची सुरक्षित प्रतीक्षा.
// • TitviSec: लॉक/लपवलेल्या चॅटचे मेसेज AES-256-GCM ने सांकेतिक करते (किल्ली याच फोनमध्ये, बाहेर काढता न येणारी).
(function () {
  const HKEY = 'titvi_pin_h_v1', OLD = 'titvi_chat_pin_v1', REC = 'titvi_pin_rec_v1', TRY = 'titvi_pin_try_v1', RST = 'titvi_pin_reset_v1';
  const FAIL = 'titvi_pin_fail_v1', SEEN = 'titvi_pin_seen_v1';
  const IT = 150000, WAIT_RESET = 24 * 36e5;
  const QS = ['तुमच्या पहिल्या शाळेचं नाव?', 'तुमच्या आईचं माहेरचं गाव?', 'तुमचा सगळ्यात आवडता पदार्थ?', 'तुमच्या पहिल्या मित्राचं / मैत्रिणीचं नाव?', 'तुमच्या आजोबांचं नाव?'];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);
  const J = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const put = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  const rnd = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));

  // ---------- ठसा (hash) ----------
  async function pbkdf(text, salt, it = IT) {
    try {
      const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(text)), 'PBKDF2', false, ['deriveBits']);
      return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: it }, k, 256));
    } catch (e) { let h = 5381; for (const ch of salt + '|' + text) h = (h * 33 + ch.codePointAt(0)) >>> 0; return 'x' + h.toString(16); }
  }
  async function sha(text, salt) { // जुन्या सुरक्षा-प्रश्न नोंदीसाठी
    try { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + '|' + text))); }
    catch (e) { let h = 5381; for (const ch of salt + '|' + text) h = (h * 33 + ch.codePointAt(0)) >>> 0; return 'x' + h.toString(16); }
  }
  const H = () => J(HKEY, null);
  const has = () => !!H() || !!localStorage.getItem(OLD);
  const len = () => (H() && H().len) || (localStorage.getItem(OLD) || '').length || 4;
  async function savePin(pin) {
    const salt = rnd(16); put(HKEY, { salt, h: await pbkdf(pin, salt), it: IT, len: pin.length });
    localStorage.removeItem(OLD);
  }
  // जुना साधा PIN असेल तर ठशात बदला व साधा पुसा
  const migrated = (async () => { const o = localStorage.getItem(OLD); if (o && !H() && /^\d{4,6}$/.test(o)) await savePin(o); })();
  async function verify(pin) {
    await migrated; const h = H();
    if (h) return (await pbkdf(pin, h.salt, h.it || IT)) === h.h;
    const o = localStorage.getItem(OLD); return pin === (o || '1234');
  }
  const easy = (p) => /^(\d)\1+$/.test(p) || '0123456789'.includes(p) || '9876543210'.includes(p) || ['1212', '121212', '2580', '0852', '1004', '2000', '112233', '123123'].includes(p);

  // ---------- चुकीचे प्रयत्न ----------
  const tryState = (kind) => J(TRY, {})[kind] || { n: 0, until: 0, lvl: 0 };
  const saveTry = (kind, st) => { const all = J(TRY, {}); all[kind] = st; put(TRY, all); };
  const waitLeft = (kind) => Math.max(0, tryState(kind).until - Date.now());
  function fail(kind, where) {
    const st = tryState(kind); st.n++;
    if (st.n >= 5) { st.lvl = (st.lvl || 0) + 1; st.until = Date.now() + Math.min(60, 2 ** (st.lvl - 1) * (kind === 'ans' ? 5 : 1)) * 6e4; st.n = 0; }
    saveTry(kind, st);
    const log = J(FAIL, []); log.unshift({ t: Date.now(), w: where || '' }); put(FAIL, log.slice(0, 30));
    return st;
  }
  const okTry = (kind) => saveTry(kind, { n: 0, until: 0, lvl: 0 });
  const mins = (ms) => MR(Math.max(1, Math.ceil(ms / 6e4)));
  // बरोबर PIN नंतर: तुमच्या गैरहजेरीत कोणी चुकीचा PIN टाकला होता का?
  function reportIntruders() {
    const seen = +(localStorage.getItem(SEEN) || 0), log = J(FAIL, []).filter((f) => f.t > seen);
    localStorage.setItem(SEEN, String(Date.now()));
    if (!log.length) return;
    const when = log.slice(0, 5).map((f) => '• ' + new Date(f.t).toLocaleString('mr-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) + (f.w ? ' — ' + f.w : '')).join('\n');
    setTimeout(() => alert(`⚠️ सावधान: तुमच्या आधी कोणीतरी ${MR(log.length)} वेळा चुकीचा PIN टाकला.\n\n${when}\n\nतुमचा PIN कोणाला माहीत असेल तर तो बदला (सेटिंग्ज → सुरक्षा).`), 350);
  }
  // मोजणीसह तपासणी (ॲप लॉक वगैरे): { ok, wait, left }
  async function check(pin, where) {
    const w = waitLeft('pin'); if (w) return { ok: false, wait: w };
    if (await verify(pin)) { okTry('pin'); reportIntruders(); return { ok: true }; }
    const st = fail('pin', where); return { ok: false, wait: Math.max(0, st.until - Date.now()), left: 5 - st.n };
  }

  // ---------- खिडकी ----------
  const close = () => { document.getElementById('pinSafe')?.remove(); secure(false, 'pin'); };
  function sheet(inner, onMount) {
    document.getElementById('pinSafe')?.remove();
    document.body.insertAdjacentHTML('beforeend', `<div class="pn-bg" id="pinSafe" onclick="if(event.target===this)TitviPin.close()"><div class="pn-sh"><i class="pn-grab"></i>${inner}</div></div>`);
    secure(true, 'pin');
    onMount && onMount(document.getElementById('pinSafe'));
  }
  function pinBox({ title, sub, forgot, onPin, cancel = true, n = len(), lenSwitch }) {
    const left = waitLeft('pin');
    sheet(`<div class="pn-box"><img src="./img/rl/rl_lock.webp" alt="" /><b>${title}</b><small>${sub}</small>
      <input id="psPin" type="password" inputmode="numeric" maxlength="${n}" autocomplete="off" placeholder="${'• '.repeat(n).trim()}" ${left ? 'disabled' : ''} />
      <div class="pn-err" id="psErr">${left ? `खूप चुकीचे प्रयत्न — ${mins(left)} मिनिटांनी पुन्हा प्रयत्न करा` : ''}</div>
      <button class="pn-ok" id="psOk" ${left ? 'disabled' : ''}>पुढे</button>
      ${lenSwitch ? `<button class="pn-link" id="psLen">${n === 4 ? '६ अंकी PIN ठेवा (जास्त सुरक्षित)' : '४ अंकी PIN ठेवा'}</button>` : ''}
      ${forgot ? '<button class="pn-link" id="psForgot">PIN विसरलात?</button>' : ''}
      ${cancel ? '<button class="pn-link mute" id="psCancel">रद्द करा</button>' : ''}</div>`, (el) => {
      const inp = el.querySelector('#psPin'), err = el.querySelector('#psErr');
      let busy = false;
      const go = async () => { if (busy) return; const v = (inp.value || '').trim(); if (!new RegExp('^\\d{' + n + '}$').test(v)) { inp.classList.add('bad'); err.textContent = `${MR(n)} अंक टाका`; return; } busy = true; try { await onPin(v, { inp, err }); } finally { busy = false; } };
      el.querySelector('#psOk').onclick = go;
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
      inp.addEventListener('input', () => { inp.value = inp.value.replace(/\D/g, ''); inp.classList.remove('bad'); if (inp.value.length === n) go(); });
      el.querySelector('#psForgot') && (el.querySelector('#psForgot').onclick = () => forgot());
      el.querySelector('#psCancel') && (el.querySelector('#psCancel').onclick = close);
      el.querySelector('#psLen') && (el.querySelector('#psLen').onclick = () => lenSwitch(n === 4 ? 6 : 4));
      setTimeout(() => !left && inp.focus(), 60);
    });
  }

  // PIN विचारा (योग्य असेल तर ok)
  function ask(title, ok, opts = {}) {
    if (!has() && !opts.allowDefault) return ensure(ok);
    pinBox({ title: title || 'तुमचा PIN टाका', sub: `तुमचा ${MR(len())} अंकी PIN`, forgot: () => forgot(() => ok()), cancel: opts.cancel !== false,
      onPin: async (v, { inp, err }) => {
        const r = await check(v, opts.where || title);
        if (r.ok) { close(); ok(); setTimeout(offerQuestion, 600); return; }
        inp.value = ''; inp.classList.add('bad');
        if (r.wait) { inp.disabled = true; err.textContent = `खूप चुकीचे प्रयत्न — ${mins(r.wait)} मिनिटांनी पुन्हा प्रयत्न करा`; }
        else err.textContent = `PIN चुकीचा — अजून ${MR(r.left)} प्रयत्न`;
        try { navigator.vibrate && navigator.vibrate(120); } catch (e) {}
      } });
  }
  function ensure(ok) { if (has()) return ask('खात्री करण्यासाठी PIN', ok); setNew(() => question(ok, true), 'तुमचा स्वतःचा PIN ठेवा'); }
  // नवीन PIN (दोनदा)
  function setNew(done, title, n = 4) {
    pinBox({ title: title || 'नवीन PIN ठेवा', sub: n === 6 ? '६ अंकी PIN — जास्त सुरक्षित, लक्षात ठेवा' : '४ अंकी PIN — लक्षात ठेवा', n, lenSwitch: (m) => setNew(done, title, m), onPin: (a, { inp, err }) => {
      if (easy(a)) { inp.value = ''; err.textContent = 'हा PIN सोपा आहे, कोणीही ओळखेल — दुसरा निवडा'; return; }
      pinBox({ title: 'PIN पुन्हा टाका', sub: 'खात्रीसाठी तोच PIN परत टाका', n, onPin: async (b, { inp: i2, err: e2 }) => {
        if (a !== b) { i2.value = ''; e2.textContent = 'दोन्ही PIN वेगळे आहेत — पुन्हा टाका'; return; }
        await savePin(a); okTry('pin'); put(RST, null); localStorage.setItem(SEEN, String(Date.now())); close(); done && done();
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
        const salt = rnd(12);
        put(REC, { q, salt, h: await pbkdf(a, salt, 100000), it: 100000 }); close(); toast('✅ सुरक्षा प्रश्न जतन झाला'); done && done();
      };
    });
  }
  const norm = (a) => String(a || '').trim().toLowerCase().replace(/\s+/g, '');
  const hasRec = () => { const r = J(REC, null); return !!(r && r.q && r.h); };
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
        const h = r.it ? await pbkdf(norm(inp.value), r.salt, r.it) : await sha(norm(inp.value), r.salt);
        if (h === r.h) { okTry('ans'); okTry('pin'); setNew(() => { toast('✅ नवीन PIN ठेवला — चॅट सुरक्षित आहेत'); after && after(); }, 'नवीन PIN ठेवा'); return; }
        const st = fail('ans', 'सुरक्षा प्रश्न'); inp.value = '';
        err.textContent = st.until > Date.now() ? `खूप चुकीची उत्तरं — ${mins(st.until - Date.now())} मिनिटांनी पुन्हा प्रयत्न करा` : `उत्तर चुकीचं — अजून ${MR(5 - st.n)} प्रयत्न`;
        if (st.until > Date.now()) { inp.disabled = true; el.querySelector('#psGo').disabled = true; }
      };
      setTimeout(() => !left && el.querySelector('#psA').focus(), 60);
    });
  }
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
  let offered = false;
  async function offerQuestion() {
    if (offered || !has() || hasRec()) return; offered = true;
    if ((await window.titviConfirm('PIN विसरल्यास चॅट न गमावता नवीन PIN ठेवता यावा म्हणून सुरक्षा प्रश्न ठेवायचा का?'))) question();
  }
  function change() {
    if (!has()) return setNew(() => question(null, true), 'तुमचा स्वतःचा PIN ठेवा');
    ask('सध्याचा PIN टाका', () => setNew(() => toast('✅ PIN बदलला'), 'नवीन PIN टाका'));
  }
  const failures = () => J(FAIL, []);

  // ---------- स्क्रीनशॉट / रीसेंट ॲप्समध्ये लपवा (APK मध्ये) ----------
  const secureWhy = new Set(); let lastSecure = null;
  function secure(on, why) {
    if (on) secureWhy.add(why); else secureWhy.delete(why);
    const want = secureWhy.size > 0 || !!window.titviSecureAlways;
    if (want === lastSecure) return; lastSecure = want;
    try { const P = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TitviSecure; P && P.secure({ on: want }).catch(() => {}); } catch (e) {}
  }

  window.TitviPin = { has, len, verify, check, hasRec, ask, ensure, setNew, question, forgot, change, close, failures, secure, ready: () => migrated };

  // ---------- TitviSec: याच फोनमधल्या न काढता येणाऱ्या किल्लीने सांकेतिक करणे ----------
  let keyP = null;
  function devKey() {
    if (keyP) return keyP;
    keyP = new Promise((res) => {
      try {
        if (!window.indexedDB || !crypto.subtle) return res(null);
        const rq = indexedDB.open('titvi_sec_v1', 1);
        rq.onupgradeneeded = () => rq.result.createObjectStore('k');
        rq.onerror = () => res(null);
        rq.onsuccess = () => {
          const db = rq.result;
          const g = db.transaction('k').objectStore('k').get('dek');
          g.onerror = () => res(null);
          g.onsuccess = async () => {
            if (g.result) return res(g.result);
            try {
              const k = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
              const t = db.transaction('k', 'readwrite'); t.objectStore('k').put(k, 'dek');
              t.oncomplete = () => res(k); t.onerror = () => res(null);
            } catch (e) { res(null); }
          };
        };
      } catch (e) { res(null); }
    });
    return keyP;
  }
  const b64 = (u8) => { let s = ''; u8.forEach((x) => { s += String.fromCharCode(x); }); return btoa(s); };
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  async function enc(obj) {
    const k = await devKey(); if (!k) return null;
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(JSON.stringify(obj)));
    return { v: 1, iv: b64(iv), ct: b64(new Uint8Array(ct)) };
  }
  async function dec(blob) {
    const k = await devKey(); if (!k) throw new Error('nokey');
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(blob.iv) }, k, unb64(blob.ct));
    return JSON.parse(new TextDecoder().decode(pt));
  }
  window.TitviSec = { enc, dec, ready: () => devKey().then((k) => !!k) };
})();

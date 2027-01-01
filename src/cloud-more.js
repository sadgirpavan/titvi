// टिटवी — cloud.js वर आधारित: खरे कॉल (WebRTC), ग्रुपची माहिती, मित्रांना स्टेटस, आवाजाचा मेसेज, ऑनलाइन बॅकअप, सूचना.
(function () {
  const X = () => window.TitviCloud.x(), toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const S = () => { try { return window.titviSettings() || {}; } catch (e) { return {}; } };
  const rid16 = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'; return [...crypto.getRandomValues(new Uint8Array(20))].map((b) => a[b % a.length]).join(''); };
  const dec = (b) => new TextDecoder().decode(b), ms = (t) => (t && t.toMillis ? t.toMillis() : 0);
  const plug = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TitviSecure;
  // ॲप मागे असताना फोनची सूचना (नवीन APK मध्ये)
  function notify(title, body, call) { try { const p = plug(); if (p && p.notify) p.notify({ title, body, call: !!call }).catch(() => {}); } catch (e) {} }

  // ==================== १. कॉल ====================
  const ICE = [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }];
  let c = null, callOff = null; const done = new Set();
  const ui = () => window.TC && window.TC._rt && window.TC._rt(c);
  const sealTo = async (rid, label, o) => { const x = X(), pk = await x.pkOf(x.other(rid)); return { s: x.keys.pub, r: pk, c: await x.seal(pk, rid, 'call|' + label, x.enc8(JSON.stringify(o))) }; };
  // फक्त त्याच मित्राच्या किल्लीने आलेलं मान्य: मधला कोणी कॉल बदलू शकत नाही
  const openFrom = async (rid, label, p) => { const x = X(), pk = await x.pkOf(x.other(rid)); if (!p || p.s !== pk || p.r !== x.keys.pub) throw new Error('key'); return JSON.parse(dec(await x.unseal(p.s, rid, 'call|' + label, p.c))); };
  const doc = () => X().D('calls', c.id);
  async function media(kind, facing) {
    const o = S(), low = !!o.lowDataCall, audio = { echoCancellation: true, noiseSuppression: o.noiseCut !== false, autoGainControl: true };
    try { return window.titviKeepMic(await navigator.mediaDevices.getUserMedia({ audio, video: kind === 'video' ? { facingMode: facing || 'user', width: { ideal: low ? 320 : 640 }, height: { ideal: low ? 240 : 480 }, frameRate: { ideal: low ? 15 : 30 } } : false })); }
    catch (e) { if (kind !== 'video') throw e; return window.titviKeepMic(await navigator.mediaDevices.getUserMedia({ audio, video: false })); }
  }
  function peer() {
    const pc = c.pc = new RTCPeerConnection({ iceServers: ICE }), me = c; let buf = [], t = 0;
    c.local.getTracks().forEach((k) => { const sn = pc.addTrack(k, c.local); if (S().lowDataCall) try { const p = sn.getParameters(); if (p.encodings && p.encodings[0]) { p.encodings[0].maxBitrate = k.kind === 'video' ? 150000 : 20000; sn.setParameters(p).catch(() => {}); } } catch (e) {} });
    c.remote = new MediaStream(); c.audio = new Audio(); c.audio.autoplay = true;
    window.titviHushMusic && window.titviHushMusic(); // कॉलमध्ये गाणं नको
    pc.ontrack = (e) => { me.remote.addTrack(e.track); if (e.track.kind === 'audio') { me.audio.srcObject = new MediaStream([e.track]); me.audio.play().catch(() => {}); } else me.rv = true; ui(); };
    me.flushIce = async () => { clearTimeout(t); t = 0; if (!me.ready || !buf.length || c !== me) return; const l = buf; buf = []; const x = X(); try { await x.F.setDoc(x.D('calls', me.id, 'ice', rid16()), { u: x.me, c: await sealTo(me.rid, me.id + '|ice', l) }); } catch (e) { console.warn('cloud ice', e && e.code); } };
    pc.onicecandidate = (e) => { if (!e.candidate) return me.flushIce(); buf.push(e.candidate.toJSON()); if (!t) t = setTimeout(me.flushIce, 250); };
    pc.onconnectionstatechange = () => {
      if (c !== me) return; const s = pc.connectionState;
      if (s === 'connected') { clearTimeout(me.dropT); if (!me.live) { me.live = Date.now(); clearTimeout(me.ringT); clearTimeout(me.connT); } me.phase = 'live'; ui(); }
      else if (s === 'disconnected') { me.phase = 'weak'; ui(); clearTimeout(me.dropT); me.dropT = setTimeout(() => finish('नेट तुटलं'), 15000); }
      else if (s === 'failed') finish(me.live ? 'नेट तुटलं' : 'दोन्ही फोन जोडता आले नाहीत. दुसऱ्या नेटवर (WiFi) करून पाहा');
    };
    const x = X(), had = new Set();
    me.iceOff = null; me.watchIce = () => { me.iceOff = x.F.onSnapshot(x.C('calls', me.id, 'ice'), (q) => q.docs.forEach(async (d) => {
      if (had.has(d.id) || d.data().u === x.me) return; had.add(d.id);
      try { const l = await openFrom(me.rid, me.id + '|ice', d.data().c); for (const k of l) { if (me.hasR) await pc.addIceCandidate(k); else me.rq.push(k); } } catch (e) { console.warn('cloud ice', e && e.message); }
    }), () => {}); };
    me.setR = async (sd) => { await pc.setRemoteDescription(sd); me.hasR = true; for (const k of me.rq.splice(0)) await pc.addIceCandidate(k).catch(() => {}); };
  }
  async function start(rid, kind) {
    const x = X(); if (c) { toast('आधीचा कॉल चालू आहे'); return false; }
    if (navigator.onLine === false) { toast('इंटरनेट चालू नाही'); return false; }
    const me = c = { id: rid16(), rid, kind, out: true, phase: 'dial', t0: Date.now(), rq: [], facing: 'user' }; ui();
    try {
      if (!(await x.pkOf(x.other(rid)))) return finish('मित्राने अजून लॉगिन केलेलं नाही'), false;
      if (!x.rooms.has(rid)) { const s = await x.F.getDoc(x.D('rooms', rid)); if (!s.exists()) await x.F.setDoc(x.D('rooms', rid), { t: 'd', m: [x.me, x.other(rid)].sort(), by: x.me, at: x.F.serverTimestamp(), v2: 1 }); }
      try { me.local = await media(kind); } catch (e) { return finish('माइकची परवानगी द्या: फोनच्या सेटिंग्ज → ॲप्स → टिटवी → परवानग्या'), false; }
      if (c !== me) { me.local.getTracks().forEach((t) => t.stop()); return false; }
      peer(); const o = await me.pc.createOffer(); await me.pc.setLocalDescription(o);
      await x.F.setDoc(doc(), { a: x.me, b: x.other(rid), p: [x.me, x.other(rid)], k: rid, kd: kind, st: 'ring', at: x.F.serverTimestamp(), o: await sealTo(rid, me.id + '|offer', { type: o.type, sdp: o.sdp }) });
      if (c !== me) return false; me.ready = true; me.flushIce(); me.watchIce(); ui();
      me.ringT = setTimeout(() => { if (c === me && !me.live) { x.F.setDoc(doc(), { st: 'miss' }, { merge: true }).catch(() => {}); finish('उत्तर मिळालं नाही', 1); } }, 45000);
      return true;
    } catch (e) { console.warn('cloud call', (e && e.code) || e); finish(e && e.code === 'permission-denied' ? 'हा कॉल जाऊ शकत नाही' : 'कॉल जोडता आला नाही'); return false; }
  }
  async function accept() {
    const me = c, x = X(); if (!me || me.out || me.phase !== 'in') return; stopRing(); me.phase = 'conn'; ui();
    try {
      try { me.local = await media(me.kind); } catch (e) { x.F.setDoc(doc(), { st: 'dec' }, { merge: true }).catch(() => {}); return finish('माइकची परवानगी द्या: फोनच्या सेटिंग्ज → ॲप्स → टिटवी → परवानग्या', 1); }
      if (c !== me) { me.local.getTracks().forEach((t) => t.stop()); return; }
      peer(); me.ready = true; me.watchIce(); await me.setR(me.offer); const a = await me.pc.createAnswer(); await me.pc.setLocalDescription(a);
      await x.F.setDoc(doc(), { st: 'acc', n: await sealTo(me.rid, me.id + '|answer', { type: a.type, sdp: a.sdp }) }, { merge: true }); me.flushIce();
      me.connT = setTimeout(() => { if (c === me && !me.live) hang('दोन्ही फोन जोडता आले नाहीत. दुसऱ्या नेटवर (WiFi) करून पाहा'); }, 30000);
    } catch (e) { console.warn('cloud call', (e && e.code) || e); hang('कॉल जोडता आला नाही'); }
  }
  function hang(why) { if (!c) return; const x = X(), st = !c.live && c.out ? 'miss' : !c.live && !c.out && c.phase === 'in' ? 'dec' : 'end'; if (c.ready || !c.out) x.F.setDoc(doc(), { st }, { merge: true }).catch(() => {}); finish(why || '', 1); }
  function finish(why) {
    const me = c; if (!me) return; stopRing(); c = null; done.add(me.id); [me.ringT, me.connT, me.dropT].forEach(clearTimeout); me.iceOff && me.iceOff();
    try { me.pc && me.pc.close(); } catch (e) {} me.local && me.local.getTracks().forEach((t) => t.stop()); if (me.audio) me.audio.srcObject = null;
    const inn = document.getElementById('tcIn'); inn && inn.remove();
    window.TC && window.TC._end && window.TC._end(me, why || '');
  }
  let ringI = 0;
  const stopRing = () => { clearInterval(ringI); ringI = 0; try { navigator.vibrate && navigator.vibrate(0); } catch (e) {} };
  function incoming(id, d) {
    const x = X(), ch = x.find(d.k) || x.ensure(d.k), nm = ch.nick || ch.name; x.api().save();
    c = { id, rid: d.k, kind: d.kd === 'video' ? 'video' : 'audio', out: false, phase: 'in', t0: Date.now(), rq: [], facing: 'user', name: nm };
    const me = c;
    openFrom(d.k, id + '|offer', d.o).then((o) => {
      if (c !== me) return; me.offer = o;
      document.getElementById('tcIn')?.remove();
      document.body.insertAdjacentHTML('beforeend', `<div class="tci" id="tcIn" role="alertdialog" aria-label="येणारा कॉल"><small>${me.kind === 'video' ? 'व्हिडिओ कॉल' : 'आवाज कॉल'}</small>${ch.avatar ? `<img class="av" src="${esc(ch.avatar)}" alt="" />` : `<i class="av" data-notr>${esc(ch.initials || '')}</i>`}<h3 data-notr>${esc(nm)}</h3><p>तुम्हाला कॉल करत आहे…</p>
        <button class="msg" onclick="TitviRTC.later()">मेसेज पाठवा: "थोड्या वेळाने कॉल करतो"</button><div><button class="no" onclick="TitviRTC.end()"><img src="./img/cl/cl_end.webp" alt="" />नको</button><button class="yes" onclick="TitviRTC.accept()"><img src="./img/cl/cl_phone.webp" alt="" />उचला</button></div></div>`);
      const q = window.TC && window.TC._quiet && window.TC._quiet();
      if (!q) { const r = () => { window.TC && window.TC._ring && window.TC._ring(ch.name); try { S().callVibrate !== false && navigator.vibrate && navigator.vibrate([400, 200, 400]); } catch (e) {} }; r(); ringI = setInterval(r, 3000); }
      if (document.hidden) notify(nm, me.kind === 'video' ? 'व्हिडिओ कॉल येतोय' : 'कॉल येतोय', true);
      me.ringT = setTimeout(() => { if (c === me && me.phase === 'in') finish('', 1); }, 60000);
    }).catch((e) => { console.warn('cloud call', e && e.message); if (c === me) c = null; });
  }
  function watchCalls() {
    const x = X();
    callOff = x.F.onSnapshot(x.F.query(x.C('calls'), x.F.where('p', 'array-contains', x.me)), (q) => q.docChanges().forEach((h) => {
      const id = h.doc.id, d = h.doc.data({ serverTimestamps: 'estimate' }), age = Date.now() - ms(d.at), mine = d.a === x.me, y = X();
      if (h.type === 'removed') { if (c && c.id === id && !c.live) finish('कॉल संपला', 1); return; }
      if (y.moved || !y.other(d.k)) return; const rm = () => y.F.deleteDoc(y.D('calls', id)).catch(() => {});
      if (c && c.id === id) {
        if (d.st === 'acc' && c.out && d.n && !c.hasR && !c.setting) { c.setting = 1; c.phase = 'conn'; clearTimeout(c.ringT); ui(); const me = c; me.connT = setTimeout(() => { if (c === me && !me.live) hang('दोन्ही फोन जोडता आले नाहीत. दुसऱ्या नेटवर (WiFi) करून पाहा'); }, 30000); openFrom(d.k, id + '|answer', d.n).then((a) => c === me && me.setR(a)).catch(() => c === me && hang('कॉल जोडता आला नाही')); return; }
        if (d.st === 'dec') { finish('मित्राने कॉल घेतला नाही', 1); rm(); } else if (d.st === 'busy') { finish('मित्र दुसऱ्या कॉलवर आहे', 1); rm(); } else if (d.st === 'end') { finish('', 1); rm(); }
        else if (d.st === 'miss' && !c.out) { finish('', 1); rm(); }
        return;
      }
      if (mine) { if (age > 7 * 864e5) rm(); return; }
      if (done.has(id)) return;
      const ch = y.find(d.k), miss = () => { done.add(id); if (ch && !ch.blocked) window.TC && window.TC._miss && window.TC._miss(id, ch.name, d.kd, ms(d.at)); rm(); };
      if (d.st === 'miss' || (d.st === 'ring' && age > 6e4)) return miss();
      if (d.st !== 'ring') { if (age > 36e5) rm(); return; }
      if ((ch && ch.blocked) || (S().callWho || 'all') === 'none') { y.F.setDoc(y.D('calls', id), { st: 'dec' }, { merge: true }).catch(() => {}); done.add(id); return; }
      if (S().silenceUnknown && !(ch && ch.messages.some((m) => m.from === 'me'))) return miss();
      if (c) { y.F.setDoc(y.D('calls', id), { st: 'busy' }, { merge: true }).catch(() => {}); return miss(); }
      incoming(id, d);
    }), () => { callOff = null; });
  }
  window.TitviRTC = {
    start, accept, end: () => hang(), active: () => c,
    later() { const me = c; if (!me) return; hang(); window.titviSendToChat && window.titviSendToChat(me.rid, 'आत्ता बोलू शकत नाही, थोड्या वेळाने कॉल करतो.'); },
    mute(v) { c && c.local && c.local.getAudioTracks().forEach((t) => { t.enabled = !v; }); },
    cam(off) { c && c.local && c.local.getVideoTracks().forEach((t) => { t.enabled = !off; }); },
    async flip() { if (!c || !c.pc || c.kind !== 'video') return; const me = c, f = me.facing === 'user' ? 'environment' : 'user'; const old = me.local.getVideoTracks()[0]; if (!old) return; old.stop();
      try { const s = window.titviKeepMic(await navigator.mediaDevices.getUserMedia({ video: { facingMode: f } })), t = s.getVideoTracks()[0]; const sn = me.pc.getSenders().find((k) => k.track && k.track.kind === 'video'); await sn.replaceTrack(t); me.local.removeTrack(old); me.local.addTrack(t); me.facing = f; } catch (e) { toast('कॅमेरा बदलता आला नाही'); } ui(); }
  };

  // ==================== २. ग्रुप ====================
  const friends = () => X().api().all().filter((h) => h.cloud && h.cloud !== 'g' && !h.blocked && X().other(h.id)).map((h) => ({ u: h.cloud, n: h.nick || h.name, av: h.avatar, i: h.initials }));
  const face = (f) => (f.av ? `<img src="${esc(f.av)}" alt="" />` : `<i data-notr>${esc(f.i || (f.n || '?').charAt(0))}</i>`);
  const pick = (l, sel) => l.map((f) => `<label class="cd-pick">${face(f)}<b data-notr>${esc(f.n)}</b><input type="checkbox" value="${f.u}" ${sel ? 'checked' : ''} /></label>`).join('');
  const got = () => [...document.querySelectorAll('#cloudBox .cd-pick input:checked')].map((e) => e.value);
  function groupNew() {
    if (!window.TitviCloud.on()) return window.TitviCloud.friend(); const x = X(), l = friends();
    if (!l.length) { toast('आधी एक मित्र जोडा, मग ग्रुप बनवता येईल'); return window.TitviCloud.friend(); }
    const q = x.box(`<div class="pn-box left"><div class="pn-qh"><img src="./img/mu/group.webp" alt="" /><div><b>नवीन ग्रुप</b><small>यातले मेसेज फक्त सदस्यांना वाचता येतात</small></div></div><form novalidate id="cdF"><label class="pn-lb" for="gN">ग्रुपचं नाव</label><input id="gN" class="pn-in" maxlength="40" placeholder="उदा. आमचं घर" /><label class="pn-lb">कोण कोण?</label><div class="cd-picks">${pick(l)}</div><div class="pn-err" id="cdErr"></div><button class="pn-ok cd-w" id="cdGo">ग्रुप बनवा</button></form></div>`);
    q('#cdF').onsubmit = (e) => { e.preventDefault(); x.busy(q('#cdGo'), q('#cdErr'), async () => {
      const n = x.cname(q('#gN').value, ''), m = got(); if (!q('#gN').value.trim() || !n) { q('#cdErr').textContent = 'ग्रुपचं नाव लिहा'; return; } if (!m.length) { q('#cdErr').textContent = 'किमान एक मित्र निवडा'; return; } if (m.length > 99) { q('#cdErr').textContent = 'एका ग्रुपमध्ये १०० जण'; return; }
      const y = X(), id = 'g2~' + rid16(); y.R(id).last = 0; await y.F.setDoc(y.D('rooms', id), { t: 'g', m: [y.me], by: y.me, at: y.F.serverTimestamp(), v2: 1, n }); await y.F.setDoc(y.D('rooms', id), { m: [y.me, ...m] }, { merge: true });
      for (let i = 0; i < 40 && !y.rooms.has(id); i++) await new Promise((r) => setTimeout(r, 100)); y.close(); openG(id);
    }); };
  }
  function openG(id) { window.openTab && window.openTab('groups'); window.openChatThread(id); }
  function groupInfo(id) {
    const x = X(), r = x.rooms.get(id), g = x.find(id); if (!g) return; if (!r) { toast('तुम्ही आता या ग्रुपमध्ये नाही'); return; }
    const adm = r.by === x.me, row = (u) => { const p = x.people.get(u) || {}, n = u === x.me ? 'तुम्ही' : x.nameOf(u); return `<div class="cd-pick">${face({ av: x.okPh(p.ph), n })}<b data-notr>${esc(n)}</b>${u === r.by ? '<em>ॲडमिन</em>' : adm && u !== x.me ? `<button onclick="TitviMore.gRemove('${id}','${u}')">काढा</button>` : ''}</div>`; };
    x.box(`<div class="pn-box left"><div class="pn-qh"><img src="./img/mu/group.webp" alt="" /><div><b data-notr>${esc(g.name)}</b><small>${r.m.length} सदस्य • 🔐 सांकेतिक</small></div></div><div class="cd-picks">${r.m.filter((u) => x.UID.test(u)).map(row).join('')}</div>
      ${adm ? `<button class="pn-ok cd-w" onclick="TitviMore.gAdd('${id}')">मित्र जोडा</button><button class="pn-link" onclick="TitviMore.gName('${id}')">ग्रुपचं नाव बदला</button><button class="pn-link mute" onclick="TitviMore.gDelete('${id}')">ग्रुप सगळ्यांसाठी बंद करा</button>` : `<button class="pn-link mute" onclick="TitviMore.gLeave('${id}')">ग्रुपमधून बाहेर पडा</button>`}</div>`);
  }
  const setG = async (id, o) => { const x = X(); try { await x.F.setDoc(x.D('rooms', id), o, { merge: true }); return true; } catch (e) { alert('बदल झाला नाही. इंटरनेट चालू आहे का ते पाहा.'); return false; } };
  const G = {
    gRemove: async (id, u) => { const x = X(); if (!(await window.titviConfirm(x.nameOf(u) + ' यांना ग्रुपमधून काढायचं?'))) return; if (await setG(id, { m: x.rooms.get(id).m.filter((k) => k !== u) })) setTimeout(() => groupInfo(id), 400); },
    gAdd: (id) => { const x = X(), m = x.rooms.get(id).m, l = friends().filter((f) => !m.includes(f.u)); if (!l.length) { toast('सगळे मित्र आधीच ग्रुपमध्ये आहेत'); return; }
      const q = x.box(`<div class="pn-box left"><b>मित्र जोडा</b><div class="cd-picks">${pick(l)}</div><button class="pn-ok cd-w" id="cdGo">जोडा</button></div>`); q('#cdGo').onclick = async () => { const a = got(); if (a.length && await setG(id, { m: [...X().rooms.get(id).m, ...a].slice(0, 100) })) setTimeout(() => groupInfo(id), 400); }; },
    gName: async (id) => { const x = X(), v = (await window.titviPrompt('ग्रुपचं नवीन नाव:', x.find(id).name)); if (v && x.cname(v, '') && await setG(id, { n: x.cname(v) })) x.close(); },
    gLeave: async (id) => { const x = X(); if (!(await window.titviConfirm('या ग्रुपमधून बाहेर पडायचं?'))) return; if (await setG(id, { m: x.rooms.get(id).m.filter((u) => u !== x.me) })) x.close(); },
    gDelete: async (id) => { const x = X(); if (!(await window.titviConfirm('हा ग्रुप सगळ्यांसाठी बंद करायचा? जुने मेसेज प्रत्येकाच्या फोनवर राहतील.'))) return; try { await x.F.deleteDoc(x.D('rooms', id)); x.close(); } catch (e) { alert('बंद करता आला नाही.'); } }
  };
  const myG = () => (window.TitviCloud.logged() ? window.titviChatsApi.all().filter((h) => h.cloud === 'g' && !h.hidden) : []);
  const groupsCount = () => myG().length;
  const groupsArch = () => myG().filter((h) => h.archived).length;
  function groupsHtml(arch) { // ग्रुप्स पानावरचा "माझे ग्रुप" भाग; ग्रुप नसेल तर काहीच दिसत नाही
    const l = myG().filter((h) => !!h.archived === !!arch).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)); if (!l.length) return '<div id="cdGs" hidden></div>';
    return `<div class="cd-gs" id="cdGs"><div class="cd-gh"><b>माझे खाजगी ग्रुप</b></div>${l.map((h) => { const m = h.messages[h.messages.length - 1] || {}; return `<button class="cd-g" onclick="window.chatRowTap('${h.id}')" onpointerdown="window.chatRowDown(event,'${h.id}')" oncontextmenu="event.preventDefault()"><i>👥</i><span><b data-notr>${esc(h.nick || h.name)}</b><small data-notr>${h.locked ? '🔒' : esc((m.by ? m.by + ': ' : '') + (window.titviMsgPreview ? window.titviMsgPreview(m) : m.text || '')).slice(0, 80)}</small></span><span class="gr-bd">${h.pinned ? '<img src="./img/vd/g_pin.webp" alt="पिन">' : ''}${h.muted === true || (h.mutedUntil || 0) > Date.now() ? '<img class="off" src="./img/cl/cl_bell.webp" alt="म्यूट">' : ''}</span>${h.unread ? `<em>${h.unread}</em>` : ''}</button>`; }).join('')}</div>`;
  }

  // ==================== ३. स्टेटस ====================
  const SA = () => window.titviStatusApi, RX = ['❤️', '😍', '😂', '😮', '🙏', '🔥'], MAXS = 8 * 1048576; let stOff = null; const busyS = new Set();
  const FIELDS = ['kind', 'bg', 'font', 'dark', 'tag', 'layers', 'strokes', 'img', 'filter', 'adj', 'flip', 'fit', 'frame', 'caption', 'once', 'blur', 'noReply', 'trim', 'dur', 'speed', 'volOrig', 'rate', 'voice', 'music', 'mediaId', 'fs', 'asp', 'ov', 'bc', 'bw', 'vo', 'z', 'px', 'py', 'ox'];
  const TXT = new Set(['text', 'q', 'opts', 'label', 'title', 'name', 'caption', 'unit', 'desc', 'city', 'tag', 'emo', 'rows', 'temp', 'text2', 'by']);
  const soft = (s) => String(s).slice(0, 1500).replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”').replace(/['`]/g, '’').replace(/&/g, '＆').replace(/\\/g, '');
  function san(v, key, d) { // मित्राकडून आलेल्या स्टेटसमधलं काहीही थेट पानात जात नाही
    if (d > 7) return null; if (typeof v === 'number') return Number.isFinite(v) ? v : 0; if (typeof v === 'boolean' || v == null) return v ?? null;
    if (typeof v === 'string') { if (TXT.has(key)) return soft(v); if (key === 'url') return /^https?:\/\/[^\s<>"'`\\]{3,400}$/.test(v) ? v : ''; if (key === 'img') return /^\.\/img\/[\w\/.-]+$/.test(v) ? v : ''; return v.length < 60000 && !/url\s*\(|expression/i.test(v) && /^[\w#(),.%\s+\-]*$/.test(v) ? v : ''; }
    if (Array.isArray(v)) return v.slice(0, 5000).map((k) => san(k, key, d + 1));
    if (typeof v === 'object') { const o = {}; Object.keys(v).slice(0, 60).forEach((k) => { if (/^\w{1,20}$/.test(k) && !['mine', 'val', 'answers', '__proto__', 'constructor', 'prototype'].includes(k)) o[k] = san(v[k], k, d + 1); }); return o; }
    return null;
  }
  const MED = /^f_\d+_\w+$/, TOK = /^m(\d+)$/;
  const walk = (o, fn) => { if (Array.isArray(o)) o.forEach((v, i) => { if (typeof v === 'string') o[i] = fn(v); else walk(v, fn); }); else if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (typeof o[k] === 'string') o[k] = fn(o[k]); else walk(o[k], fn); }); };
  async function postSt(s) {
    const x = X(), sid = 's' + rid16(); if (busyS.has(s.id) || !x.rooms) return;
    const fav = SA().fav(), to = friends().filter((f) => !(s.hide || []).includes(f.n) && (s.aud !== 'close' || fav.includes(f.n))); if (!to.length) return;
    busyS.add(s.id);
    try {
      const o = {}; FIELDS.forEach((k) => { if (s[k] != null) o[k] = JSON.parse(JSON.stringify(s[k])); });
      const ids = []; walk(o, (v) => { if (!MED.test(v)) return v; let i = ids.indexOf(v); if (i < 0) i = ids.push(v) - 1; return 'm' + i; });
      const blobs = []; for (const id of ids) blobs.push(await window.TitviMedia.get(id));
      if (blobs.some((b) => !b)) { s.net = 0; SA().save(); return; }
      if (s.kind === 'video' && o.mediaId) { const i = +TOK.exec(o.mediaId)[1]; if (blobs[i].size > 3 * 1048576) { toast('व्हिडिओ लहान होतोय. ॲप उघडं ठेवा…'); const tr = s.trim || [0, 30], b = await shrink(blobs[i], tr[0], Math.min(30, tr[1] - tr[0])).catch(() => null); if (b) { blobs[i] = b; o.trim = [0, tr[1] - tr[0]]; } } }
      if (blobs.reduce((a, b) => a + b.size, 0) > MAXS) { s.net = 0; s.big = 1; SA().save(); toast('हा स्टेटस खूप मोठा आहे (८ MB पेक्षा जास्त). मित्रांना जाणार नाही.'); return; }
      const raw = crypto.getRandomValues(new Uint8Array(32)), k = await x.rawKey(raw), all = [x.me, ...to.map((f) => f.u)].slice(0, 300), n = [];
      for (let j = 0; j < blobs.length; j++) { const buf = await blobs[j].arrayBuffer(), c2 = Math.max(1, Math.ceil(buf.byteLength / x.CHUNK)); n.push(c2); for (let i = 0; i < c2; i++) await x.put(x.D('pics', sid + '~' + j + '~' + i), { u: x.me, to: all, st: 1, d: await x.sealK(k, sid + '|' + j + '~' + i, buf.slice(i * x.CHUNK, (i + 1) * x.CHUNK)) }); }
      o.types = blobs.map((b) => (/^[\w/.+-]{3,60}/.exec(b.type) || ['application/octet-stream'])[0]);
      await x.F.setDoc(x.D('stories', sid), { u: x.me, to: all, at: x.F.serverTimestamp(), v2: 1, n, p: { s: x.keys.pub, w: await x.wrap(raw, 'st', sid, to.map((f) => f.u)), c: await x.sealK(k, sid, x.enc8(JSON.stringify(o))) } });
      s.cid = sid; s.net = 2; s.sent = to.length; SA().save(); toast('स्टेटस ' + to.length + ' मित्रांना पोहोचला');
    } catch (e) { console.warn('cloud status', (e && e.code) || e); if (e && e.code === 'permission-denied') { s.net = 0; SA().save(); } } finally { busyS.delete(s.id); }
  }
  const flushSt = () => { if (!window.TitviCloud.callsReady || !SA()) return; const t = Date.now(); SA().all().forEach((s) => { const at = s.schedAt || s.time; if (s.mine && s.net === 1 && !s.cid && at <= t && t - at < 864e5) postSt(s); }); };
  async function dropSt(sid, n) { const x = X(); for (let j = 0; j < (n || []).length; j++) for (let i = 0; i < n[j]; i++) x.F.deleteDoc(x.D('pics', sid + '~' + j + '~' + i)).catch(() => {}); await x.F.deleteDoc(x.D('stories', sid)).catch(() => {}); }
  async function takeSt(d, id) {
    const x = X(); if (busyS.has(id) || SA().all().some((s) => s.cid === id)) return; busyS.add(id);
    try {
      const v = d.data({ serverTimestamps: 'estimate' }), at = ms(v.at), from = x.find('n2~' + [x.me, v.u].sort().join('~')); if (!from || from.blocked || Date.now() - at > 864e5) return;
      const raw = await x.unwrap(v.p, 'st', id, v.u); if (!raw) return; const k = await x.rawKey(raw), o0 = JSON.parse(dec(await x.openK(k, id, v.p.c))), types = Array.isArray(o0.types) ? o0.types : [];
      const o = {}; FIELDS.forEach((f) => { if (o0[f] != null) o[f] = san(o0[f], f, 0); }); if (!['photo', 'video', 'voice', 'rate', 'text'].includes(o.kind)) return;
      o.layers = Array.isArray(o.layers) ? o.layers.filter((l) => l && typeof l === 'object').slice(0, 60) : []; if (o.strokes && !Array.isArray(o.strokes)) o.strokes = []; o.layers.forEach((l) => { if (l.opts && !Array.isArray(l.opts)) l.opts = []; if (l.t === 'poll') l.votes = (l.opts || []).map(() => 0); });
      const n = (Array.isArray(v.n) ? v.n : []).slice(0, 12).map((z) => Math.min(20, +z || 0)), med = [];
      for (let j = 0; j < n.length; j++) { const parts = []; for (let i = 0; i < n[j]; i++) { const s = await x.F.getDoc(x.D('pics', id + '~' + j + '~' + i)); if (!s.exists()) return; parts.push(new Uint8Array(await x.openK(k, id + '|' + j + '~' + i, s.data().d))); } med.push(await window.TitviMedia.put(new Blob(parts, { type: /^(image\/(jpeg|png|webp|gif)|video\/|audio\/)/.test(types[j]) ? types[j] : 'application/octet-stream' }))); }
      walk(o, (s) => { const m = TOK.exec(s); return m && med[+m[1]] ? med[+m[1]] : s; });
      SA().add(Object.assign(o, { id: 'n' + id, cid: id, uid: v.u, author: from.name, time: at, views: 0, reacts: {}, med }));
      if (document.hidden) notify(from.name, 'नवीन स्टेटस टाकलं');
    } catch (e) { console.warn('cloud status', (e && e.code) || e); } finally { busyS.delete(id); }
  }
  function watchSt() {
    const x = X();
    stOff = x.F.onSnapshot(x.F.query(x.C('stories'), x.F.where('to', 'array-contains', x.me)), (q) => {
      if (X().moved || !SA()) return; let ch = 0;
      q.docChanges().forEach((h) => {
        const id = h.doc.id, v = h.doc.data({ serverTimestamps: 'estimate' }); if (!v.v2) return;
        if (h.type === 'removed') { if (!q.metadata.fromCache && v.u !== x.me) SA().drop(id); return; }
        if (v.u !== x.me) { takeSt(h.doc, id); return; }
        if (!h.doc.metadata.hasPendingWrites && Date.now() - ms(v.at) > 864e5) { dropSt(id, v.n); return; }
        const s = SA().all().find((k) => k.cid === id); if (!s) return; const nm = (u) => X().nameOf(u);
        const vw = Object.keys(v.vw || {}).filter((u) => u !== x.me); s.views = vw.length; s.viewers = vw.map((u) => ({ n: nm(u), t: +v.vw[u] || 0, e: RX.includes((v.r || {})[u]) ? v.r[u] : '' }));
        s.reacts = {}; Object.values(v.r || {}).forEach((e) => { if (RX.includes(e)) s.reacts[e] = (s.reacts[e] || 0) + 1; });
        (s.layers || []).forEach((L, i) => { if (L.t !== 'poll') return; L.votes = L.opts.map(() => 0); Object.values(v.cm || {}).forEach((c1) => { const k = c1 && c1.v && c1.v['l' + i]; if (L.votes[k] != null) L.votes[k]++; }); }); ch = 1;
      });
      if (ch) { SA().save(); SA().render(); }
    }, () => { stOff = null; });
  }
  const upd = (s, o) => { if (!window.TitviCloud.callsReady || !s || !s.cid || s.mine) return; const x = X(); x.F.setDoc(x.D('stories', s.cid), o, { merge: true }).catch(() => {}); };
  window.TitviStory = {
    seen: (s) => S().readTicks !== false && upd(s, { vw: { [X().me]: Date.now() } }), react: (s, e) => upd(s, { r: { [X().me]: e || '' } }), vote: (s, i, k) => upd(s, { cm: { [X().me]: { v: { ['l' + i]: k } } } }),
    del: (s) => { if (s.cid && window.TitviCloud.on()) { const x = X(); x.F.getDoc(x.D('stories', s.cid)).then((d) => dropSt(s.cid, d.exists() ? d.data().n : [])).catch(() => {}); } }, flush: flushSt, people: () => (window.TitviCloud.on() ? friends() : [])
  };

  // मोठा व्हिडिओ फोनमध्येच लहान करणं (४८० रेषा, कमी जागा)
  async function shrink(blob, from = 0, len = 0) {
    if (!window.MediaRecorder) return null; const v = document.createElement('video'); v.playsInline = true; v.src = URL.createObjectURL(blob);
    await new Promise((r, b) => { v.onloadedmetadata = r; v.onerror = b; }); const L = Math.min(len || v.duration || 60, 90), k = Math.min(1, 480 / Math.min(v.videoWidth, v.videoHeight)), cv = document.createElement('canvas'); cv.width = Math.round(v.videoWidth * k / 2) * 2; cv.height = Math.round(v.videoHeight * k / 2) * 2;
    const g = cv.getContext('2d'), st = cv.captureStream(24); let ac = null;
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); const d = ac.createMediaStreamDestination(); ac.createMediaElementSource(v).connect(d); d.stream.getAudioTracks().forEach((t) => st.addTrack(t)); } catch (e) { v.muted = true; }
    const type = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/webm;codecs=vp8,opus', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t)), rec = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: Math.min(9e5, 5.2e6 * 8 / L - 7e4), audioBitsPerSecond: 64000 }), parts = [];
    rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
    if (from) { v.currentTime = from; await new Promise((r) => { v.onseeked = r; }); }
    await v.play(); rec.start(1000);
    await new Promise((r) => { const t0 = Date.now(), t = setInterval(() => { g.drawImage(v, 0, 0, cv.width, cv.height); if (v.ended || v.currentTime >= from + L || Date.now() - t0 > (L + 8) * 1000) { clearInterval(t); r(); } }, 42); });
    await new Promise((r) => { rec.onstop = r; rec.stop(); }); v.pause(); URL.revokeObjectURL(v.src); ac && ac.close(); const out = new Blob(parts, { type: type.split(';')[0] }); return out.size > 1000 && out.size < blob.size ? out : null;
  }
  window.TitviShrink = shrink;

  // ==================== ४. आवाजाचा मेसेज ====================
  let vr = null;
  async function voice() {
    if (vr) return; const me = vr = { parts: [], t0: Date.now() };
    try { me.s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { vr = null; alert('माइकची परवानगी द्या: फोनच्या सेटिंग्ज → ॲप्स → टिटवी → परवानग्या'); return; }
    const type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported(t)); me.r = new MediaRecorder(me.s, type ? { mimeType: type, audioBitsPerSecond: 32000 } : undefined); me.r.ondataavailable = (e) => e.data.size && me.parts.push(e.data); me.r.start(500); me.t0 = Date.now();
    const b = document.createElement('div'); b.id = 'cdVoice'; b.className = 'cd-voice'; b.innerHTML = '<i></i><b>0:00</b><span>बोला…</span><button onclick="TitviMore.voiceEnd(0)">रद्द</button><button class="go" onclick="TitviMore.voiceEnd(1)">पाठवा</button>'; document.body.appendChild(b);
    me.i = setInterval(() => { const s = Math.floor((Date.now() - me.t0) / 1000); b.querySelector('b').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (s >= 300 || !document.getElementById('chatMsgInput')) voiceEnd(s >= 300 ? 1 : 0); }, 300);
  }
  async function voiceEnd(ok) {
    const me = vr; if (!me) return; vr = null; clearInterval(me.i); document.getElementById('cdVoice')?.remove(); const dur = Math.round((Date.now() - me.t0) / 1000);
    await new Promise((r) => { me.r.onstop = r; me.r.stop(); }); me.s.getTracks().forEach((t) => t.stop()); if (!ok) return; if (Date.now() - me.t0 < 800) { toast('थोडं जास्त वेळ बोला'); return; }
    const blob = new Blob(me.parts, { type: (me.r.mimeType || 'audio/webm').split(';')[0] }), id = await window.TitviMedia.put(blob); window.addChatAttachment({ type: 'voice', mediaId: id, size: blob.size, mime: blob.type, dur, text: '' });
  }

  // ==================== ५. ऑनलाइन बॅकअप (पासवर्डने सांकेतिक) ====================
  const BD = (n) => { const x = X(); return x.F.doc(x.db, 'userdata', x.me, 'private', n); }, PART = 900000, SKIP = /^titvi_(cloud_|chats_v|live_|pin_try|login_hist|tr_|mu_cache)/;
  const bkey = async (pw, salt) => crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 310000 }, await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const zip = async (b, T) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(T)).arrayBuffer());
  async function backup() {
    if (!window.TitviCloud.on()) { toast('आधी लॉगिन करा'); return window.TitviCloud.friend(); } const x = X();
    const q = x.box(`<div class="pn-box left"><div class="pn-qh"><img src="./img/nw/n_archive.webp" alt="" /><div><b>चॅटचा बॅकअप</b><small>फोन बदलला किंवा ॲप पुन्हा टाकलं तरी मेसेज परत येतील</small></div></div><form novalidate id="cdF"><label class="pn-lb" for="bP">बॅकअपचा पासवर्ड</label><input id="bP" class="pn-in" type="password" autocomplete="new-password" placeholder="किमान ८ अक्षरं" /><label class="pn-lb" for="bQ">तोच पासवर्ड पुन्हा</label><input id="bQ" class="pn-in" type="password" autocomplete="new-password" /><div class="pn-err" id="cdErr"></div><button class="pn-ok cd-w" id="cdGo">बॅकअप घ्या</button></form><small class="cd-n">⚠️ हा पासवर्ड विसरलात तर बॅकअप कोणालाच उघडता येणार नाही. मेसेज आणि अलीकडचे फोटो (१० MB पर्यंत) जातात.</small></div>`);
    q('#cdF').onsubmit = (e) => { e.preventDefault(); x.busy(q('#cdGo'), q('#cdErr'), async () => { const p = q('#bP').value; if (p.length < 8) { q('#cdErr').textContent = 'किमान ८ अक्षरं हवीत'; return; } if (p !== q('#bQ').value) { q('#cdErr').textContent = 'दोन्ही पासवर्ड सारखे नाहीत'; return; } await doBackup(p); X().close(); toast('✅ बॅकअप झाला'); }); };
  }
  async function doBackup(pw) {
    const x = X(), ls = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i), v = localStorage.getItem(k); if (k.startsWith('titvi_') && !SKIP.test(k) && v.length < 6e5) ls[k] = v; }
    const chats = JSON.parse(JSON.stringify(x.api().all().filter((h) => h.cloud || h.self))); chats.forEach((h) => { delete h.enc; delete h._dec; delete h._decFail; }); const media = {}; let left = 10 * 1048576;
    for (const m of chats.flatMap((h) => h.messages).filter((m) => m.mediaId).sort((a, b) => (b.at || 0) - (a.at || 0))) { if (media[m.mediaId]) continue; const b = await window.TitviMedia.get(m.mediaId); if (!b || b.size > left) continue; left -= b.size; media[m.mediaId] = { t: b.type, d: x.b64(await b.arrayBuffer()) }; }
    let bytes = x.enc8(JSON.stringify({ v: 1, ls, chats, media, rooms: x.st.rooms })), gz = 0; if (window.CompressionStream) { bytes = await zip(bytes, new CompressionStream('gzip')); gz = 1; }
    const salt = crypto.getRandomValues(new Uint8Array(16)), data = await x.sealK(await bkey(pw, salt), 'titvi-backup', bytes), old = await x.F.getDoc(BD('bkmeta')).then((s) => (s.exists() ? s.data() : null)), g = 'b' + rid16().slice(0, 6), n = Math.ceil(data.length / PART);
    for (let i = 0; i < n; i++) await x.F.setDoc(BD(g + '-' + i), { d: data.slice(i * PART, (i + 1) * PART) }); await x.F.setDoc(BD('bkmeta'), { g, n, gz, salt: x.b64(salt), at: Date.now() });
    if (old && old.g !== g) for (let i = 0; i < old.n; i++) x.F.deleteDoc(BD(old.g + '-' + i)).catch(() => {}); x.st.bkAt = Date.now(); x.save();
  }
  async function restore() {
    if (!window.TitviCloud.on()) { toast('आधी लॉगिन करा'); return window.TitviCloud.friend(); } const x = X(); let mt = null; try { const s = await x.F.getDoc(BD('bkmeta')); mt = s.exists() ? s.data() : null; } catch (e) { toast('इंटरनेट चालू आहे का ते पाहा'); return; }
    if (!mt) { toast('या खात्याचा बॅकअप सापडला नाही'); return; }
    const q = x.box(`<div class="pn-box left"><div class="pn-qh"><img src="./img/nw/n_archive.webp" alt="" /><div><b>बॅकअप परत आणा</b><small>${new Date(mt.at).toLocaleString(window.titviLoc(), { dateStyle: 'medium', timeStyle: 'short' })} चा बॅकअप</small></div></div><form novalidate id="cdF"><label class="pn-lb" for="bP">बॅकअपचा पासवर्ड</label><input id="bP" class="pn-in" type="password" autocomplete="off" /><div class="pn-err" id="cdErr"></div><button class="pn-ok cd-w" id="cdGo">परत आणा</button></form><button class="pn-link mute" id="bN">नको, नव्याने सुरू करतो</button></div>`);
    q('#bN').onclick = () => { x.st.bkNo = 1; x.save(); x.close(); x.api().render(); };
    q('#cdF').onsubmit = (e) => { e.preventDefault(); x.busy(q('#cdGo'), q('#cdErr'), async () => { const r = await doRestore(q('#bP').value, mt); if (r === 'pw') { q('#cdErr').textContent = 'पासवर्ड चुकीचा आहे'; return; } if (!window.__noReload) location.reload(); }); };
  }
  async function doRestore(pw, mt) {
    const x = X(); let s = ''; for (let i = 0; i < mt.n; i++) { const d = await x.F.getDoc(BD(mt.g + '-' + i)); if (!d.exists()) throw { code: 'unavailable' }; s += d.data().d; }
    let b; try { b = new Uint8Array(await x.openK(await bkey(pw, x.un64(mt.salt)), 'titvi-backup', s)); } catch (e) { return 'pw'; } if (mt.gz) b = await zip(b, new DecompressionStream('gzip')); const o = JSON.parse(dec(b)), ids = {};
    for (const id of Object.keys(o.media || {})) ids[id] = await window.TitviMedia.put(new Blob([x.un64(o.media[id].d)], { type: o.media[id].t }));
    const mine = localStorage.getItem('titvi_profile_name_v1'); Object.keys(o.ls || {}).forEach((k) => { if (/^titvi_/.test(k) && !SKIP.test(k)) try { localStorage.setItem(k, o.ls[k]); } catch (e) {} }); if (mine) localStorage.setItem('titvi_profile_name_v1', mine);
    (o.chats || []).forEach((h) => { h.messages.forEach((m) => { if (m.mediaId) { if (ids[m.mediaId]) m.mediaId = ids[m.mediaId]; else { delete m.mediaId; m.lost = 1; } } if (m.st === 'p') m.st = 'f'; }); const cur = x.find(h.id); if (!cur) x.api().add(h); else { const had = new Set(cur.messages.map((m) => m.id)); cur.messages = [...h.messages.filter((m) => !had.has(m.id)), ...cur.messages].sort((a, z) => (a.at || 0) - (z.at || 0)); ['nick', 'pinned', 'locked', 'hidden', 'archived'].forEach((k) => { if (h[k] && !cur[k]) cur[k] = h[k]; }); } });
    Object.keys(o.rooms || {}).forEach((r) => { const a = x.R(r); a.last = Math.max(a.last || 0, o.rooms[r].last || 0); }); x.st.bkNo = 1; x.save(); x.api().save(); await new Promise((r) => setTimeout(r, 400)); return 'ok';
  }

  window.TitviMore = Object.assign({ notify, groupNew, groupInfo, groupsHtml, groupsArch, groupsCount, voice, voiceEnd, backup, restore, openG }, G);
  window.TitviCloud.hook((v) => {
    if (!v) { callOff && callOff(); stOff && stOff(); callOff = stOff = null; if (c) finish(''); return; }
    watchCalls(); watchSt(); setTimeout(flushSt, 1500); window.TC && window.TC._real && window.TC._real(); SA() && SA().render();
    const x = X(); if (!x.api().all().some((h) => h.cloud && h.messages.some((m) => m.from !== 'sys')) && !x.st.bkNo) x.F.getDoc(BD('bkmeta')).then((s) => { if (s.exists()) { x.st.bk = 1; x.save(); x.api().render(); } }).catch(() => {});
    // आठवड्यापेक्षा जुन्या ग्रुपच्या फोटो/फाइल सर्व्हरवरून काढा (त्या सदस्यांच्या फोनवर राहतात)
    x.api().all().filter((h) => h.cloud === 'g').forEach((h) => h.messages.forEach((m) => { if (m.from === 'me' && m.n && m.sat && Date.now() - m.sat > 7 * 864e5) { for (let i = 0; i < m.n; i++) x.F.deleteDoc(x.D('pics', m.id + '~' + i)).catch(() => {}); m.n = 0; } }));
    const p = plug(); if (p && p.askNotify) p.askNotify().catch(() => {});
  });
  setInterval(flushSt, 30000);
})();

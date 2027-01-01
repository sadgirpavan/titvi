// टिटवी — खरे मेसेज (Firebase): लॉगिन, मित्र जोडणं, एंड-टू-एंड सांकेतिक चॅट, फोटो/फाइल.
// • Firebase चा web config गुप्त नसतो; सुरक्षा firestore.rules मधून येते.
// • मेसेज फोनमध्येच सांकेतिक होतो (ECDH P-256 + AES-256-GCM). सर्व्हरला मजकूर वाचता येत नाही. खाजगी किल्ली फोनमधून बाहेर काढता येत नाही.
// • मेसेज फोनमध्ये साठतात; फोटो/फाइल मित्राला मिळाल्यावर सर्व्हरवरून पुसली जाते.
(function () {
  const CFG = { apiKey: 'AIzaSyBk3-cTq7W5SHS4Fyu8z6Fr6fvopueIKzM', authDomain: 'titvi-54b53.firebaseapp.com', projectId: 'titvi-54b53', storageBucket: 'titvi-54b53.firebasestorage.app', messagingSenderId: '1059267442284', appId: '1:1059267442284:web:661cef2364620da5b64a49' };
  const APK = 'https://github.com/sadgirpavan/titvi/releases/download/titvi-new-42/Titvi.apk';
  const KEY = 'titvi_cloud_v1', STASH = 'titvi_cloud_stash_', DAY = 864e5, CHUNK = 660000, MAX_UP = 6 * 1024 * 1024;
  const RID = /^n2~([A-Za-z0-9]{6,128})~([A-Za-z0-9]{6,128})$/, MID = /^[\w~-]{1,80}$/;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } };
  let st = load(); st.rooms = st.rooms || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const S = () => { try { return window.titviSettings() || {}; } catch (e) { return {}; } };
  const api = () => window.titviChatsApi;
  let F = null, auth = null, db = null, me = '', keys = null, on = false, moved = false, active = '';
  const D = (...p) => F.doc(db, 'gapp', 'v1', ...p), C = (...p) => F.collection(db, 'gapp', 'v1', ...p);

  // ---------- SDK ----------
  let sdkP = null;
  function sdk() {
    return sdkP || (sdkP = new Promise((ok, bad) => {
      const s = document.createElement('script'); s.src = './fb.sdk.js?v=' + (window.TITVI_SHA ? window.TITVI_PIN.slice(0, 10) : window.TITVI_V || '1');
      s.onload = () => (window.TitviFB ? ok(window.TitviFB) : bad(new Error('sdk'))); s.onerror = () => bad(new Error('network')); document.head.appendChild(s);
    }).then((f) => {
      F = f; const app = F.initializeApp(CFG), emu = window.TITVI_EMU; // TITVI_EMU: फक्त चाचणीसाठी
      auth = F.initializeAuth(app, { persistence: [F.indexedDBLocalPersistence, F.browserLocalPersistence] });
      db = F.initializeFirestore(app, { localCache: F.persistentLocalCache(), ignoreUndefinedProperties: true });
      if (emu) { F.connectAuthEmulator(auth, emu.auth, { disableWarnings: true }); F.connectFirestoreEmulator(db, emu.host, emu.port); }
      return new Promise((r) => { const off = F.onAuthStateChanged(auth, () => { off(); r(f); }); });
    }).catch((e) => { if (!F) sdkP = null; throw e; }));
  }

  // ---------- किल्ल्या व सांकेतिकरण ----------
  const b64 = (b) => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
  const un64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const enc8 = (s) => new TextEncoder().encode(s);
  const kdb = () => new Promise((ok, bad) => { const r = indexedDB.open('titvi_keys_v1', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => ok(r.result); r.onerror = () => bad(r.error); });
  const kreq = async (mode, fn) => { const d = await kdb(); return new Promise((ok, bad) => { const t = d.transaction('k', mode), q = fn(t.objectStore('k')); t.oncomplete = () => { d.close(); ok(q.result); }; t.onerror = () => bad(t.error); }); };
  async function myKeys(uid) {
    let k = await kreq('readonly', (s) => s.get(uid));
    if (!k) {
      const p = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']);
      k = { priv: p.privateKey, pub: b64(await crypto.subtle.exportKey('raw', p.publicKey)), at: Date.now() };
      await kreq('readwrite', (s) => s.put(k, uid));
    }
    return k;
  }
  const shared = new Map();
  async function secret(pub, rid) {
    const id = pub + rid; if (shared.has(id)) return shared.get(id);
    const pk = await crypto.subtle.importKey('raw', un64(pub), { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const bits = await crypto.subtle.deriveBits({ name: 'ECDH', public: pk }, keys.priv, 256);
    const hk = await crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: enc8('titvi-e2e-v1'), info: enc8(rid) }, hk, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    shared.set(id, k); return k;
  }
  async function seal(pub, rid, aad, bytes) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    return b64(iv) + '.' + b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc8(rid + '|' + aad) }, await secret(pub, rid), bytes));
  }
  async function unseal(pub, rid, aad, s) {
    const [iv, c] = String(s).split('.');
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv: un64(iv), additionalData: enc8(rid + '|' + aad) }, await secret(pub, rid), un64(c));
  }

  // अनेकांसाठी: मजकूर एकाच नव्या किल्लीने, आणि ती किल्ली प्रत्येकासाठी वेगळी सांकेतिक (ग्रुप, स्टेटस)
  const rawKey = (r) => crypto.subtle.importKey('raw', r, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  async function sealK(k, aad, bytes) { const iv = crypto.getRandomValues(new Uint8Array(12)); return b64(iv) + '.' + b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc8(aad) }, k, bytes)); }
  async function openK(k, aad, s) { const [iv, c] = String(s).split('.'); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: un64(iv), additionalData: enc8(aad) }, k, un64(c)); }
  async function wrap(raw, scope, id, uids) { const w = {}; for (const u of uids) { const pk = await pkOf(u); if (pk) w[u] = { r: pk, k: await seal(pk, scope, id + '|' + me + '|' + u, raw) }; } return w; }
  async function unwrap(p, scope, id, from) { const w = p && p.w && p.w[me]; if (!w || w.r !== keys.pub || typeof p.s !== 'string') return null; return new Uint8Array(await unseal(p.s, scope, id + '|' + from + '|' + me, w.k)); }

  // ---------- खोल्या ----------
  const ridOf = (u) => 'n2~' + [me, u].sort().join('~');
  const other = (rid) => { const m = RID.exec(rid); return m ? (m[1] === me ? m[2] : m[2] === me ? m[1] : '') : ''; };
  const people = new Map(), rooms = new Map(), roomOff = new Map(), queue = new Map(), flying = new Set();
  let offs = [], pplOff = [], pplKey = '';
  const RING = ['#14b8a6', '#ec4899', '#3b82f6', '#f59e0b', '#8b5cf6', '#10b981', '#ef4444'];
  const okPh = (p) => typeof p === 'string' && p.length < 40000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p) ? p : '';
  const clock = (t) => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const R = (rid) => (st.rooms[rid] = st.rooms[rid] || { last: 0 });
  const find = (rid) => api().all().find((c) => c.id === rid);
  // नावं बाहेरून येतात: कोड चालवू शकणारी चिन्हं काढा आणि दोन मित्रांचं नाव सारखं असेल तर क्रमांक लावा
  const cname = (s, d) => String(s || '').replace(/[<>"'`\\&\u0000-\u001f\u200e\u200f\u202a-\u202e]/g, '').trim().slice(0, 40) || d || 'टिटवी मित्र';
  const uniq = (n, rid) => { let k = n, i = 2; while (api().all().some((c) => c.cloud && c.id !== rid && c.name === k)) k = n + ' ' + i++; return k; };
  const GID = /^g2~[A-Za-z0-9]{16,24}$/, UID = /^[A-Za-z0-9]{6,128}$/;
  const mates = (rid) => ((rooms.get(rid) || {}).m || []).filter((u) => u !== me && UID.test(u));
  const nameOf = (u) => (u === me ? 'तुम्ही' : cname((people.get(u) || {}).name));
  const sys = (c, text) => c.messages.push({ id: 'k_' + Date.now() + Math.random().toString(36).slice(2, 5), from: 'sys', at: Date.now(), time: clock(Date.now()), text });
  function ensure(rid) {
    const u = other(rid), p = people.get(u) || {}; let c = find(rid);
    if (!c && GID.test(rid)) {
      const r = rooms.get(rid) || {}, name = uniq(cname(r.n, 'ग्रुप'), rid);
      c = { id: rid, cloud: 'g', group: true, by: r.by || '', name, initials: '👥', ring: RING[rid.charCodeAt(4) % RING.length], time: clock(Date.now()), unread: 0, starred: false, locked: false, messages: [] };
      sys(c, r.by === me ? '👥 तुम्ही हा ग्रुप बनवला' : '👥 तुम्हाला या ग्रुपमध्ये जोडलं'); api().add(c); return c;
    }
    if (!c) {
      const name = uniq(cname(p.name), rid);
      c = { id: rid, cloud: u, name, initials: window.nameInitials ? window.nameInitials(name) : name.slice(0, 2), avatar: okPh(p.ph), ring: RING[(u.charCodeAt(0) + u.charCodeAt(1)) % RING.length], time: '', unread: 0, starred: false, locked: false, messages: [] };
      api().add(c);
    }
    return c;
  }
  const inQ = (rid, fn) => { const q = (queue.get(rid) || Promise.resolve()).then(fn).catch((e) => console.warn('cloud', (e && e.code) || e)); queue.set(rid, q); return q; };

  // ---------- मित्रांची नावं, फोटो, किल्ल्या ----------
  function watchPeople() {
    const ids = [...new Set([me, ...[...rooms.keys()].map(other), ...[...rooms.keys()].filter((r) => GID.test(r)).flatMap(mates), ...api().all().filter((c) => c.cloud && c.cloud !== 'g').map((c) => c.cloud)])].filter(Boolean).sort();
    if (ids.join() === pplKey) return; pplKey = ids.join(); pplOff.forEach((f) => f()); pplOff = [];
    for (let i = 0; i < ids.length; i += 30) pplOff.push(F.onSnapshot(F.query(C('people'), F.where(F.documentId(), 'in', ids.slice(i, i + 30))), (q) => {
      let ch = false;
      q.docs.forEach((d) => {
        const p = d.data(); people.set(d.id, p);
        if (d.id === me) { if (p.pk && p.pk !== keys.pub && !d.metadata.hasPendingWrites && !d.metadata.fromCache && !moved) { moved = true; ch = true; } return; }
        const rid = ridOf(d.id), c = find(rid); if (!c) return;
        const r = R(rid);
        if (p.pk && r.pk && r.pk !== p.pk) { c.messages.push({ id: 'k_' + Date.now(), from: 'sys', at: Date.now(), time: clock(Date.now()), text: '🔐 मित्राने फोन बदलला किंवा ॲप पुन्हा टाकलं. नवीन सुरक्षा कोड तयार झाला.' }); ch = true; }
        if (p.pk) r.pk = p.pk;
        const nm = p.name ? uniq(cname(p.name), rid) : '';
        if (nm && nm !== c.name) { c.name = nm; c.initials = window.nameInitials ? window.nameInitials(nm) : nm.slice(0, 2); ch = true; }
        if (okPh(p.ph) !== (c.avatar || '')) { c.avatar = okPh(p.ph); ch = true; }
      });
      save(); if (ch) { api().save(); api().render(); } flush();
    }, () => { pplKey = ''; }));
  }
  async function pkOf(u) {
    let p = people.get(u); if (p && p.pk) return p.pk;
    const s = await F.getDoc(D('people', u)); if (s.exists()) { p = s.data(); people.set(u, p); } return (p && p.pk) || '';
  }

  // ---------- मेसेज येणं ----------
  const T = { image: 1, file: 1, location: 1, contact: 1, voice: 1, song: 1 };
  const song = (x) => { if (!x || typeof x !== 'object') return null; const s = { id: str(x.id, 60), title: str(x.title, 160), artist: str(x.artist, 120), dur: Math.min(36000, Math.max(0, +x.dur || 0)) }; if (/^https:\/\/[\w.-]+\//.test(x.art || '')) s.art = str(x.art, 400); if (/^[\w-]{11}$/.test(x.yt || '')) { s.yt = x.yt; s.id = 'y_' + x.yt; s.kind = 'yt'; if (x.nm) s.nm = 1; } else if (/^[A-Za-z0-9]{3,20}$/.test(x.aid || '')) { s.aid = x.aid; s.id = 'a_' + x.aid; } else return null; return s.title ? s : null; };
  const str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
  function clean(o) { // मित्राकडून आलेली माहिती जशीच्या तशी वापरत नाही
    const m = { text: str(o.text, 8000) };
    if (T[o.type]) {
      m.type = o.type;
      if (o.type === 'song') { m.song = song(o.song); if (!m.song) { delete m.type; return m; } m.text = str(o.note, 400); m.at2 = Math.min(36000, Math.max(0, +o.from || 0)); if (o.together) m.together = 1; m.ts = +o.ts || 0; }
      if (o.type === 'location') { m.lat = +o.lat || 0; m.lon = +o.lon || 0; }
      if (o.type === 'contact' || o.type === 'file') m.name = str(o.name, 120);
      if (o.type === 'contact') m.phone = str(o.phone, 20).replace(/[^0-9+]/g, '');
      if (o.type === 'voice' || o.type === 'file') m.dur = Math.min(3600, Math.max(0, +o.dur || 0));
      if (+o.w > 0 && +o.h > 0 && o.w < 2e4 && o.h < 2e4) { m.w = Math.round(+o.w); m.h = Math.round(+o.h); }
      if (o.type === 'file' || o.type === 'image' || o.type === 'voice') { m.size = +o.size || 0; m.mime = str(o.mime, 80); m.dl = Math.min(12, Math.max(1, +o.n || 1)); }
    }
    return m;
  }
  async function take(rid, ch) {
    const id = ch.doc.id, d = ch.doc.data({ serverTimestamps: 'estimate' }), r = R(rid); if (ch.type === 'removed' || moved || !MID.test(id)) return;
    const pend = ch.doc.metadata.hasPendingWrites, at = d.at && d.at.toMillis ? d.at.toMillis() : 0;
    const c = find(rid), had = c && c.messages.find((m) => m.id === id);
    if (d.u === me) { if (had && !pend && (had.st === 'p' || !had.sat)) { if (had.st !== 'r') had.st = 's'; had.sat = at; return 1; } return; }
    if (d.x) { if (had && !had.gone) { Object.keys(had).forEach((k) => ['id', 'from', 'time', 'at'].includes(k) || delete had[k]); had.gone = 1; had.text = '🚫 हा मेसेज काढून टाकला'; return 1; } r.last = Math.max(r.last, at); return; }
    const G = GID.test(rid); if (had || at <= r.last || (G ? !UID.test(d.u) : d.u !== other(rid))) return;
    let m = null; const p = d.p || {};
    if (G) {
      if (!(p.w && p.w[me])) { r.last = Math.max(r.last, at); return; } // मी ग्रुपमध्ये येण्याआधीचा मेसेज
      if (!people.has(d.u)) await pkOf(d.u).catch(() => {});
      try { const raw = await unwrap(p, rid, id, d.u); if (raw) { m = clean(JSON.parse(new TextDecoder().decode(await openK(await rawKey(raw), rid + '|' + id, p.c)))); if (m.dl) m.mk = b64(raw); } } catch (e) { m = null; }
    } else if (p.r === keys.pub && typeof p.s === 'string') { try { m = clean(JSON.parse(new TextDecoder().decode(await unseal(p.s, rid, id + '|' + d.u, p.c)))); if (m.dl) m.sk = p.s; } catch (e) { m = null; } }
    r.last = Math.max(r.last, at);
    if (!m) { if (at < keys.at) return; m = { text: '🔐 हा मेसेज उघडता आला नाही. मित्राला पुन्हा पाठवायला सांगा.' }; }
    r.gone = 0; const cc = ensure(rid); if (cc.blocked) return;
    Object.assign(m, { id, from: 'them', at, time: clock(at) }, G ? { by: nameOf(d.u) } : null); cc.messages.push(m); cc.time = m.time; api().top(cc);
    if (m.dl) fetchMedia(cc, m);
    if (document.hidden && Date.now() - at < 12e4 && !api().quiet(cc) && window.TitviMore) TitviMore.notify(cc.nick || cc.name, S().preview === false ? 'नवीन मेसेज' : (m.by ? m.by + ': ' : '') + (window.titviMsgPreview ? window.titviMsgPreview(m) : m.text).slice(0, 80));
    if (active === rid && !document.hidden) seen(rid); else { cc.unread = (cc.unread || 0) + 1; if (Date.now() - at < 12e4 && !api().quiet(cc)) toast('💬 ' + (cc.nick || cc.name) + ': ' + (m.by ? m.by + ': ' : '') + (window.titviMsgPreview ? window.titviMsgPreview(m) : m.text).slice(0, 60)); }
    return 1;
  }
  function join(rid) {
    if (roomOff.has(rid)) return;
    const since = Math.max(0, R(rid).last - 2 * DAY);
    const off = F.onSnapshot(F.query(C('rooms', rid, 'msgs'), F.where('at', '>', F.Timestamp.fromMillis(since)), F.orderBy('at', 'asc'), F.limitToLast(300)), { includeMetadataChanges: true }, (q) => {
      const chs = q.docChanges({ includeMetadataChanges: true });
      if (chs.length) inQ('in' + rid, async () => { let any = 0; for (const x of chs) if (await take(rid, x)) any = 1; save(); if (any) { api().save(); api().render(); } });
    }, () => { roomOff.delete(rid); setTimeout(() => on && rooms.has(rid) && join(rid), 4000); });
    roomOff.set(rid, off);
  }
  async function fetchMedia(c, m) {
    if (flying.has(m.id) || !m.dl) return; flying.add(m.id);
    try {
      const parts = [], gk = m.mk ? await rawKey(un64(m.mk)) : null;
      for (let i = 0; i < m.dl; i++) { const s = await F.getDoc(D('pics', m.id + '~' + i)); if (!s.exists()) throw { code: 'gone' }; parts.push(new Uint8Array(gk ? await openK(gk, c.id + '|' + m.id + '~' + i, s.data().d) : await unseal(m.sk, c.id, m.id + '~' + i, s.data().d))); }
      const mime = m.type === 'image' ? (/^image\/(jpeg|png|webp|gif)$/.test(m.mime) ? m.mime : 'image/jpeg') : m.type === 'voice' ? (/^audio\/[\w.+-]+/.exec(m.mime) || ['audio/webm'])[0] : /html|svg|xml|script/i.test(m.mime) || !m.mime ? 'application/octet-stream' : m.mime;
      m.mediaId = await window.TitviMedia.put(new Blob(parts, { type: mime }));
      const n = gk ? 0 : m.dl; delete m.dl; delete m.sk; delete m.mk; delete m.lost; api().save(); api().render();
      for (let i = 0; i < n; i++) F.deleteDoc(D('pics', m.id + '~' + i)).catch(() => {});
    } catch (e) { if (e && e.code === 'gone') { m.lost = 1; delete m.dl; api().save(); api().render(); } } finally { flying.delete(m.id); }
  }

  // ---------- मेसेज पाठवणं ----------
  async function put(ref, data) { // आधीच गेलेलं असेल तर पुन्हा नको
    try { await F.setDoc(ref, data); } catch (e) { const s = await F.getDoc(ref).catch(() => null); if (!(s && s.exists() && !s.metadata.hasPendingWrites)) throw e; }
  }
  async function send(c, m) {
    const rid = c.id, G = GID.test(rid), u = other(rid); if (!u && !G) return;
    try {
      if (G && !rooms.has(rid)) { m.st = 'f'; return; }
      const pk = G ? '' : await pkOf(u); if (!pk && !G) { m.st = 'w'; return; }
      const raw = G ? crypto.getRandomValues(new Uint8Array(32)) : null, gk = G ? await rawKey(raw) : null;
      if (!rooms.has(rid)) { const s = await F.getDoc(D('rooms', rid)); if (!s.exists()) await F.setDoc(D('rooms', rid), { t: 'd', m: [me, u].sort(), by: me, at: F.serverTimestamp(), v2: 1 }).catch(async (e) => { const z = await F.getDoc(D('rooms', rid)); if (!z.exists()) throw e; }); }
      const o = {}; ['text', 'type', 'name', 'phone', 'lat', 'lon', 'size', 'mime', 'dur', 'w', 'h'].forEach((k) => { if (m[k] != null) o[k] = m[k]; });
      if (m.type === 'song') { o.song = song(m.song); if (o.song) { o.note = o.text || ''; o.from = m.at2 || 0; o.ts = m.ts || 0; if (m.together) o.together = 1; o.text = '🎵 ' + o.song.title + (o.song.yt ? '\nhttps://youtu.be/' + o.song.yt : ''); } else { delete o.type; delete o.song; o.text = '🎵 ' + ((m.song && m.song.title) || 'गाणं') + ' (हे गाणं फक्त माझ्या फोनमध्ये आहे)'; } }
      if (m.mediaId) {
        let blob = await window.TitviMedia.get(m.mediaId); if (!blob) throw { code: 'nofile' };
        if (blob.size > MAX_UP && /^video\//.test(blob.type) && window.TitviShrink) { toast('व्हिडिओ लहान करून पाठवतो. ॲप उघडं ठेवा…'); blob = (await window.TitviShrink(blob).catch(() => null)) || blob; }
        if (blob.size > MAX_UP) { m.st = 'f'; m.why = 'big'; toast('फाइल ६ MB पेक्षा मोठी आहे. लहान फाइल पाठवा.'); return; }
        const buf = await blob.arrayBuffer(); o.n = Math.max(1, Math.ceil(buf.byteLength / CHUNK)); o.size = blob.size; o.mime = blob.type || m.mime || '';
        for (let i = 0; i < o.n; i++) await put(D('pics', m.id + '~' + i), { u: me, k: rid, d: G ? await sealK(gk, rid + '|' + m.id + '~' + i, buf.slice(i * CHUNK, (i + 1) * CHUNK)) : await seal(pk, rid, m.id + '~' + i, buf.slice(i * CHUNK, (i + 1) * CHUNK)) });
        m.n = o.n;
      }
      await put(D('rooms', rid, 'msgs', m.id), { u: me, k: rid, at: F.serverTimestamp(), p: G ? { s: keys.pub, w: await wrap(raw, rid, m.id, mates(rid)), c: await sealK(gk, rid + '|' + m.id, enc8(JSON.stringify(o))) } : { s: keys.pub, r: pk, c: await seal(pk, rid, m.id + '|' + me, enc8(JSON.stringify(o))) } });
      if (m.st !== 'r') m.st = 's';
    } catch (e) { const k = (e && e.code) || ''; console.warn('cloud send', k || e); m.st = k === 'permission-denied' || k === 'nofile' ? 'f' : 'p'; }
    finally { flying.delete(m.id); api().save(); api().render(); }
  }
  // चॅटमध्ये नवीन "माझा" मेसेज दिसला की इथून जातो (टाइप केलेला, फोटो, शेड्यूल, शेअर — सगळे)
  function flush() {
    if (!on || moved || !api()) return; let ch = 0;
    api().all().forEach((c) => {
      if (!c.cloud || c._dec === false) return;
      c.messages.forEach((m) => {
        if (m.from === 'them') { if (m.dl) fetchMedia(c, m); return; }
        if (m.from !== 'me' || m.gone || flying.has(m.id) || !(m.st === undefined || m.st === 'p' || (m.st === 'w' && (people.get(c.cloud) || {}).pk))) return;
        if (!MID.test(m.id)) return;
        if (m.st === undefined) m.id = 'm' + Date.now().toString(36) + b64(crypto.getRandomValues(new Uint8Array(9))).replace(/[^A-Za-z0-9]/g, '');
        m.st = 'p'; ch = 1; flying.add(m.id); inQ(c.id, () => send(c, m));
      });
    });
    if (ch) api().save();
  }
  let seenT = {};
  function seen(rid) {
    if (!on || S().readTicks === false || !rooms.has(rid) || GID.test(rid) || Date.now() - (seenT[rid] || 0) < 1500) return; seenT[rid] = Date.now();
    F.setDoc(D('rooms', rid, 'reads', me), { k: rid, u: me, at: F.serverTimestamp() }, { merge: true }).catch(() => {});
  }
  let typT = 0, typSeen = 0;
  function typing() { if (!on || !active || GID.test(active) || !rooms.has(active) || S().typingShow === false || Date.now() - typT < 4000) return; typT = Date.now(); F.setDoc(D('rooms', active, 'reads', me), { k: active, u: me, ty: typT }, { merge: true }).catch(() => {}); }
  // ऑनलाइन: ॲप उघडं असताना दर ४ मिनिटांनी; "कोणीच नाही" निवडलं तर काहीच जात नाही
  function here(v) { if (!on || moved) return; const hide = S().lastSeen === 'none'; if (hide && !st.shown) return; st.shown = hide ? 0 : 1; F.setDoc(D('people', me), hide ? { on: 0, ls: 0 } : { on: v ? Date.now() : 0, ls: Date.now() }, { merge: true }).catch(() => {}); }
  function presence(rid) {
    if (GID.test(rid)) return rooms.has(rid) ? [...mates(rid).map(nameOf), 'तुम्ही'].join(', ') : 'तुम्ही आता या ग्रुपमध्ये नाही';
    if (Date.now() - typSeen < 6000) return 'टाइप करतोय…'; const p = people.get(other(rid)) || {};
    if (+p.on && Date.now() - p.on < 3e5) return 'ऑनलाइन'; const l = +p.ls || 0; if (!l) return '';
    const d = new Date(l), same = d.toDateString() === new Date().toDateString(); return 'शेवटचं: ' + (same ? '' : d.toLocaleDateString(window.titviLoc(), { day: 'numeric', month: 'short' }) + ', ') + clock(l);
  }
  const showP = () => { const e = document.getElementById('thSt'); if (e && active) e.textContent = presence(active); };
  setInterval(showP, 5000); setInterval(() => !document.hidden && here(1), 24e4);
  let readOff = null, readRid = '';
  function watchReads() {
    if (readRid === active && (readOff || !active)) return;
    readOff && readOff(); readOff = null; readRid = active; const rid = active;
    if (!on || !rid || !rooms.has(rid) || GID.test(rid)) { readRid = ''; return; }
    readOff = F.onSnapshot(D('rooms', rid, 'reads', other(rid)), (s) => {
      const ty = s.exists() ? +s.data().ty || 0 : 0; if (ty && Math.abs(Date.now() - ty) < 9000 && !s.metadata.fromCache) { typSeen = Date.now(); showP(); setTimeout(showP, 6200); }
      if (S().readTicks === false) return;
      const t = s.exists() && s.data().at && s.data().at.toMillis ? s.data().at.toMillis() : 0, c = find(rid); let ch = 0;
      c && c.messages.forEach((m) => { if (m.from === 'me' && m.st === 's' && m.sat && m.sat <= t) { m.st = 'r'; ch = 1; } });
      if (ch) { api().save(); api().render(); }
    }, () => { readOff = null; readRid = ''; });
  }

  // ---------- सुरू / बंद ----------
  async function start() {
    if (on) return; const u = auth.currentUser; if (!u || !u.emailVerified) return;
    me = u.uid; keys = await myKeys(me); st.uid = me; st.email = u.email; on = true; moved = false;
    const s0 = find('self'); if (s0 && s0.self !== me) { try { const k = STASH + s0.self, o = JSON.parse(localStorage.getItem(k) || '[]').filter((c) => c.id !== 'self'); localStorage.setItem(k, JSON.stringify(o.concat(api().pack([s0])))); } catch (e) {} api().drop((c) => c === s0); } // दुसऱ्या खात्याचा 'स्वतःशी चॅट'
    try { const k = STASH + me, old = JSON.parse(localStorage.getItem(k) || '[]'); old.forEach((c) => { if (!find(c.id)) api().add(c); }); localStorage.removeItem(k); } catch (e) {}
    // याच फोनवर आधी दुसरं खातं असेल तर त्याचे चॅट बाजूला जपून ठेवा
    const alien = api().all().filter((c) => c.cloud && !other(c.id) && !(GID.test(c.id) && (st.prev || me) === me));
    if (alien.length) { try { if (st.prev) localStorage.setItem(STASH + st.prev, JSON.stringify(api().pack(alien))); } catch (e) {} api().drop((c) => alien.includes(c)); }
    api().self(me); st.prev = me; save(); api().save();
    if (myH() && myH() !== st.h) setTimeout(() => on && syncMe(), 3000); // आधी फक्त फोनमध्ये राहिलेलं यूजरनेम सर्व्हरवर नोंदवतो
    offs.push(F.onSnapshot(F.query(C('rooms'), F.where('m', 'array-contains', me)), { includeMetadataChanges: true }, (q) => {
      if (!q.metadata.fromCache) { const ids = new Set(q.docs.map((d) => d.id)); [...rooms.keys()].forEach((id) => { if (ids.has(id)) return; rooms.delete(id); const f = roomOff.get(id); f && f(); roomOff.delete(id); const c = find(id); if (c && GID.test(id)) { sys(c, 'तुम्ही आता या ग्रुपमध्ये नाही'); api().save(); } }); }
      q.docs.forEach((d) => {
        if (d.metadata.hasPendingWrites || !d.data().v2 || !(other(d.id) || GID.test(d.id))) return;
        if (GID.test(d.id)) {
          const v = d.data(), was = rooms.get(d.id), known = find(d.id) || st.rooms[d.id];
          if (!known && v.by !== me && S().groupAdd === 'none') { F.setDoc(D('rooms', d.id), { m: v.m.filter((u) => u !== me) }, { merge: true }).catch(() => {}); R(d.id).gone = 1; save(); return; }
          rooms.set(d.id, v); join(d.id); if (R(d.id).gone) return; const c = ensure(d.id), nm = uniq(cname(v.n, 'ग्रुप'), d.id); c.by = v.by;
          if (nm !== c.name) { c.name = nm; sys(c, '✏️ ग्रुपचं नाव बदललं: ' + nm); }
          if (was) { const o = new Set(was.m), n = new Set(v.m); if (was.m.length > 1) v.m.filter((u) => !o.has(u)).forEach((u) => pkOf(u).catch(() => {}).then(() => { sys(c, '➕ ' + nameOf(u) + ' ग्रुपमध्ये आले'); api().save(); api().render(); })); was.m.filter((u) => !n.has(u)).forEach((u) => sys(c, '➖ ' + nameOf(u) + ' ग्रुपमधून बाहेर गेले')); }
          save(); api().save(); return;
        }
        rooms.set(d.id, d.data()); join(d.id); if (!R(d.id).gone && find(d.id) === undefined && R(d.id).last) ensure(d.id);
      });
      watchPeople(); watchReads(); api().render();
    }, (e) => console.warn('cloud rooms', e && e.code)));
    watchPeople(); flush(); here(1); hooks.forEach((f) => { try { f(true); } catch (e) { console.warn('cloud hook', e); } }); api().render();
  }
  const hooks = [];
  function stop() { here(0); hooks.forEach((f) => { try { f(false); } catch (e) {} }); on = false; offs.concat(pplOff, [...roomOff.values()]).forEach((f) => f()); readOff && readOff(); readOff = null; readRid = ''; offs = []; pplOff = []; pplKey = ''; roomOff.clear(); rooms.clear(); people.clear(); shared.clear(); flying.clear(); }
  async function claim() { // हा फोन या खात्याचा मुख्य फोन
    keys = await myKeys(auth.currentUser.uid); await F.setDoc(D('people', auth.currentUser.uid), { pk: keys.pub, v2: 1 }, { merge: true }); moved = false;
  }
  async function myPhoto() {
    try {
      const id = localStorage.getItem('titvi_avatar_media_v1'); if (!id || (S().photoWho || 'all') !== 'all') return '';
      const b = await window.TitviMedia.get(id); if (!b) return ''; const bmp = await createImageBitmap(b), n = 128, c = document.createElement('canvas'); c.width = c.height = n;
      const k = Math.max(n / bmp.width, n / bmp.height); c.getContext('2d').drawImage(bmp, (n - bmp.width * k) / 2, (n - bmp.height * k) / 2, bmp.width * k, bmp.height * k); return okPh(c.toDataURL('image/jpeg', 0.75));
    } catch (e) { return ''; }
  }
  const myName = () => (localStorage.getItem('titvi_profile_name_v1') || '').trim().slice(0, 30);
  const myH = () => (localStorage.getItem('titvi_handle_v1') || '').trim().toLowerCase();
  // यूजरनेम: true = मिळालं, false = दुसऱ्याचं, null = सध्या ठेवता येत नाही
  async function setHandle(h) {
    const mine = async () => { const s = await F.getDoc(D('names', h)); return s.exists() ? s.data().u === auth.currentUser.uid : null; };
    try {
      const s = await mine(); if (s === false) return false;
      // दोघांनी एकाच क्षणी तेच नाव घेतलं तर सर्व्हर एकालाच देतो; दुसऱ्याला "घेतलं आहे" असं सांगतो
      if (s === null) { try { await F.setDoc(D('names', h), { u: auth.currentUser.uid }); } catch (e) { if ((await mine()) === false) return false; throw e; } }
      const old = st.h; await F.setDoc(D('people', auth.currentUser.uid), { h }, { merge: true }); st.h = h; save();
      if (old && old !== h) F.deleteDoc(D('names', old)).catch(() => {}); return true;
    } catch (e) { console.warn('cloud name', e && e.code); return null; }
  }
  // सेटिंग्जमधून बदल: सर्व्हरने नाव दिल्याशिवाय फोनमध्ये ठेवत नाही, म्हणजे दोघांचं एकच नाव दिसत नाही
  const rename = async (h) => { if (!on) return null; const ok = await setHandle(h); if (ok) localStorage.setItem('titvi_handle_v1', h); return ok; };
  async function syncMe() { // नाव/फोटो/यूजरनेम बदललं तर सगळीकडे
    if (!on) return; const name = myName(), ph = await myPhoto(), sig = name + '|' + ph.length + ph.slice(-24);
    if (name && st.sig !== sig) await F.setDoc(D('people', me), { name, ph }, { merge: true }).then(() => { st.sig = sig; save(); }).catch(() => {});
    const h = myH(); if (h && h !== st.h) { const ok = await setHandle(h); if (ok === false) { if (st.h) localStorage.setItem('titvi_handle_v1', st.h); else localStorage.removeItem('titvi_handle_v1'); toast('@' + h + ' हे यूजरनेम दुसऱ्याने घेतलं आहे. वेगळं निवडा.'); } }
  }

  // ---------- खिडक्या ----------
  let poll = 0;
  const close = () => { clearInterval(poll); const e = document.getElementById('cloudBox'); if (e) e.remove(); };
  function box(html) {
    close(); const d = document.createElement('div'); d.className = 'pn-bg'; d.id = 'cloudBox';
    d.innerHTML = `<div class="pn-sh cd-sh"><i class="pn-grab"></i><button class="cd-x" aria-label="बंद करा">✕</button>${html}</div>`;
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.cd-x')) close(); }); document.body.appendChild(d); return (q) => d.querySelector(q);
  }
  // पूर्ण पान: रजिस्टर / लॉगिन → ईमेल तपासणी → ओळख. लॉगिन नसेल तर ॲप उघडताच हेच येतं (बंद करता येत नाही).
  const HTML = document.documentElement, gated = () => HTML.classList.contains('gate');
  function page(step, pic, title, sub, html) {
    const old = document.getElementById('cloudBox'), still = old && old.classList.contains('cd-pg'); close();
    const d = document.createElement('div'); d.className = 'cd-pg s' + step + (still ? ' still' : ''); d.id = 'cloudBox'; d.setAttribute('role', 'dialog');
    const fl = [['rl/rl_comment', 7, 20, 42], ['rl/rl_heart', 80, 30, 36], ['cl/cl_phone', 16, 62, 34], ['cl/cl_video', 76, 64, 38]].map(([i, x, y, w], n) => `<img class="fl" src="./img/${i}.webp" alt="" style="left:${x}%;top:${y}%;width:${w}px;animation-delay:${-n * 0.9}s">`).join('');
    const ln = window.getAppLang ? window.getAppLang() : 'mr', pick = [...new Set([ln, 'mr', 'en', ln === 'mr' || ln === 'en' ? 'hi' : ''])].filter(Boolean).slice(0, 3);
    d.innerHTML = `<div class="cd-hero">${fl}${step === 1 ? `<div class="cd-lang" data-notr>${pick.map((k) => `<button data-l="${k}" class="${k === ln ? 'on' : ''}">${esc(((window.TITVI_LANGS || []).find((x) => x[0] === k) || [k, k])[1].replace(/\s*\([^)]*\)$/, ''))}</button>`).join('')}<button data-l="" aria-label="Languages"><img src="./img/mu/b_globe.webp" alt="" /></button></div>` : ''}${gated() ? '' : '<button class="cd-px" aria-label="बंद करा">✕</button>'}
        ${pic}<h1 data-notr>Titvi <span>टिटवी</span></h1><p>गप्पा, स्टेटस, कॉल: सगळं एका ठिकाणी</p></div>
      <div class="cd-body"><div class="cd-steps" aria-hidden="true">${[1, 2, 3].map((n) => `<i class="${n <= step ? 'on' : ''}"></i>`).join('')}</div><h2>${title}</h2><small class="cd-sub">${sub}</small>${html}</div>`;
    const x = d.querySelector('.cd-px'); if (x) x.onclick = close;
    d.addEventListener('focusin', (e) => { if (e.target.matches('input')) setTimeout(() => e.target.isConnected && e.target.scrollIntoView({ block: 'center', behavior: 'smooth' }), 320); });
    d.addEventListener('input', () => { const e = d.querySelector('#cdErr'); if (e) e.textContent = ''; });
    document.body.appendChild(d); return (q) => d.querySelector(q);
  }
  const LOGO = '<div class="cd-logo"><img src="./img/lg/t7.webp" alt="" /></div>';
  const ERR = { 'auth/invalid-email': 'ईमेल नीट लिहा', 'auth/missing-email': 'ईमेल लिहा', 'auth/email-already-in-use': 'या ईमेलचं खातं आधीच आहे. वर "लॉगिन" दाबा.', 'auth/weak-password': 'पासवर्ड किमान ८ अक्षरांचा ठेवा', 'auth/password-does-not-meet-requirements': 'पासवर्ड अजून मजबूत ठेवा (अक्षरं आणि अंक)', 'auth/invalid-credential': 'ईमेल किंवा पासवर्ड चुकीचा आहे', 'auth/wrong-password': 'पासवर्ड चुकीचा आहे', 'auth/user-not-found': 'या ईमेलचं खातं नाही. "नवीन खातं" दाबा.', 'auth/too-many-requests': 'खूप वेळा प्रयत्न झाले. थोड्या वेळाने पुन्हा करा.', 'auth/user-disabled': 'हे खातं बंद केलेलं आहे', 'auth/network-request-failed': 'इंटरनेट चालू आहे का ते पाहा', 'auth/operation-not-allowed': 'ईमेल लॉगिन Firebase मध्ये बंद आहे' };
  const say = (e) => ERR[e && e.code] || (e && (e.message === 'network' || e.code === 'unavailable') ? ERR['auth/network-request-failed'] : 'काहीतरी अडलं. पुन्हा प्रयत्न करा.' + (e && e.code ? ' (' + e.code + ')' : ''));
  async function busy(btn, err, fn) { if (btn.disabled) return; const t = btn.textContent; btn.disabled = true; btn.textContent = 'थांबा…'; err.textContent = ''; try { await fn(); } catch (e) { console.warn('cloud', e && e.code); err.textContent = say(e); } finally { btn.disabled = false; btn.textContent = t; } }

  function login(isNew = true, email = '') {
    if (on) return friend();
    const q = page(1, LOGO, isNew ? 'नवीन खातं बनवा' : 'पुन्हा स्वागत आहे', isNew ? 'एकदाच रजिस्टर करा. पूर्ण मोफत.' : 'तुमच्या ईमेलने लॉगिन करा', `<div class="cd-tabs"><button type="button" class="${isNew ? 'on' : ''}" data-n="1">रजिस्टर</button><button type="button" class="${isNew ? '' : 'on'}" data-n="0">लॉगिन</button></div>
      <form novalidate id="cdF"><label for="cdE">ईमेल</label><div class="cd-in"><img src="./img/nw/n_letter.webp" alt="" /><input id="cdE" type="email" inputmode="email" autocomplete="username" autocapitalize="none" maxlength="120" value="${esc(email)}" placeholder="तुमचा ईमेल" /></div>
      <label for="cdP">पासवर्ड</label><div class="cd-in"><img src="./img/rl/rl_lock.webp" alt="" /><input id="cdP" type="password" autocomplete="${isNew ? 'new-password' : 'current-password'}" maxlength="100" placeholder="${isNew ? 'किमान ८ अक्षरं' : 'तुमचा पासवर्ड'}" /><button type="button" id="cdS">दाखवा</button></div>
      ${isNew ? '' : '<button type="button" class="cd-lnk r" id="cdR">पासवर्ड विसरलात?</button>'}
      <div class="pn-err" id="cdErr" role="alert"></div><button class="cd-go" id="cdGo">${isNew ? 'रजिस्टर करा' : 'लॉगिन करा'}</button></form>
      ${isNew ? '<small class="cd-n">🔐 तुमचे मेसेज फक्त तुम्ही आणि तुमचा मित्र वाचू शकता. तुमचं नाव आणि फोटो इतर टिटवी वापरणाऱ्यांना दिसू शकतो.</small>' : ''}`);
    const E = q('#cdE'), P = q('#cdP'), err = q('#cdErr');
    document.querySelectorAll('#cloudBox .cd-tabs button').forEach((b) => { b.onclick = () => { if (!b.classList.contains('on')) login(b.dataset.n === '1', E.value.trim()); }; });
    document.querySelectorAll('#cloudBox .cd-lang button').forEach((b) => { b.onclick = () => { const again = () => login(isNew, E.value.trim()); if (!b.dataset.l) window.titviLangPick(again); else if (!b.classList.contains('on')) { window.setAppLang(b.dataset.l); again(); } }; });
    q('#cdS').onclick = () => { const s = P.type === 'password'; P.type = s ? 'text' : 'password'; q('#cdS').textContent = s ? 'लपवा' : 'दाखवा'; };
    q('#cdF').onsubmit = (ev) => { ev.preventDefault(); busy(q('#cdGo'), err, async () => {
      const em = E.value.trim(), pw = P.value; if (!em) throw { code: 'auth/missing-email' }; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) throw { code: 'auth/invalid-email' }; if (isNew && pw.length < 8) throw { code: 'auth/weak-password' }; if (!pw) throw { code: 'auth/wrong-password' };
      await sdk();
      if (isNew) { const c = await F.createUserWithEmailAndPassword(auth, em, pw); await F.sendEmailVerification(c.user).catch(() => {}); } else await F.signInWithEmailAndPassword(auth, em, pw);
      await after();
    }); };
    if (!isNew) q('#cdR').onclick = () => busy(q('#cdR'), err, async () => { const em = E.value.trim(); if (!em) throw { code: 'auth/missing-email' }; await sdk(); await F.sendPasswordResetEmail(auth, em); toast('📩 पासवर्ड बदलायची लिंक ईमेलवर पाठवली. Spam मध्येही पाहा.'); });
    sdk().catch(() => {});
  }
  // ॲप उघडताना: लॉगिन नसेल तर आधी हे पान
  function gate() {
    if (st.uid || window.TITVI_NOGATE) { HTML.classList.remove('gate'); return; } // TITVI_NOGATE: फक्त चाचणीसाठी
    HTML.classList.add('gate'); if (st.wait) verify(); else login(!st.email && !st.prev, st.email || '');
    if (st.email) sdk().then(() => { if (auth.currentUser && !st.uid && !document.querySelector('#cloudBox.s3')) return after(); }).catch((e) => console.warn('cloud gate', e && (e.code || e.message))); // अर्धवट राहिलेलं रजिस्टर पुढे चालू
  }
  async function after() { const u = auth.currentUser; st.email = u.email; st.wait = !u.emailVerified; save(); if (!u.emailVerified) return verify(); await u.getIdToken(true); return setup(); }
  function verify() {
    const mail = () => (auth && auth.currentUser && auth.currentUser.email) || st.email || '';
    const q = page(2, '<div class="cd-logo"><img class="pc" src="./img/nw/n_letter.webp" alt="" /></div>', 'ईमेल तपासा', 'खालच्या ईमेलवर आम्ही एक लिंक पाठवली आहे', `<div class="cd-mail" data-notr>${esc(mail())}</div>
      <ol class="cd-ol"><li>तुमचं ईमेल ॲप उघडा</li><li>टिटवीच्या ईमेलमधली लिंक दाबा</li><li>इथे परत या</li></ol><small class="cd-n">ईमेल दिसत नाही? Spam मध्येही पाहा.</small><div class="pn-err" id="cdErr" role="alert"></div>
      <button class="cd-go" id="cdOk">लिंक दाबली, पुढे चला</button><div class="cd-two"><button class="cd-lnk" id="cdA">ईमेल पुन्हा पाठवा</button><button class="cd-lnk mute" id="cdB">वेगळा ईमेल वापरा</button></div>`);
    let going = false; const user = async () => { await sdk(); if (!auth.currentUser) { st.wait = false; save(); login(false, st.email); throw { code: 'auth/user-token-expired' }; } return auth.currentUser; };
    const chk = async (loud) => { if (going || !document.getElementById('cdOk')) return; await (await user()).reload(); if (!auth.currentUser.emailVerified) { if (loud) q('#cdErr').textContent = 'लिंक अजून दाबलेली नाही'; return; } going = true; try { await after(); } catch (e) { going = false; throw e; } };
    q('#cdOk').onclick = () => busy(q('#cdOk'), q('#cdErr'), () => chk(true));
    q('#cdA').onclick = () => busy(q('#cdA'), q('#cdErr'), async () => { await F.sendEmailVerification(await user()); toast('📩 ईमेल पुन्हा पाठवला'); });
    q('#cdB').onclick = () => busy(q('#cdB'), q('#cdErr'), async () => { await sdk(); await F.signOut(auth); st.wait = false; st.email = ''; save(); login(true); });
    poll = setInterval(() => chk(false).catch(() => {}), 5000); api().render();
  }
  async function setup() {
    const u = auth.currentUser, s = await F.getDoc(D('people', u.uid)), p = s.exists() ? s.data() : {};
    if (p.h) st.h = p.h;
    const okh = /^[a-z0-9_]{3,20}$/.test(p.h || '') ? p.h : '', okn = cname(p.name);
    if (p.name && okn) { // आधीचं खातं: नाव, यूजरनेम, फोटो सर्व्हरवरून; पुन्हा विचारत नाही
      localStorage.setItem('titvi_profile_name_v1', okn); if (okh) localStorage.setItem('titvi_handle_v1', okh);
      try { const o = okPh(p.ph); if (o && !localStorage.getItem('titvi_avatar_media_v1')) { localStorage.setItem('titvi_avatar_media_v1', await window.TitviMedia.put(new Blob([un64(o.split(',')[1])], { type: 'image/jpeg' }))); window.titviApplyPhotos && window.titviApplyPhotos(); } } catch (e) {}
      const ph = await myPhoto(); await claim(); st.sig = okn + '|' + ph.length + ph.slice(-24); st.wait = false; save(); await start(); HTML.classList.remove('gate'); close(); window.openTab && window.openTab('chats'); toast('👋 पुन्हा स्वागत, ' + okn); return;
    }
    const nm = myName() || '', h0 = myH() || p.h || '';
    const q = page(3, '<button type="button" class="cd-logo ph" id="cdAv" aria-label="फोटो निवडा"><img src="./img/ed/c_cam.svg" class="pc" alt="" /><i>+</i></button>', 'तुमची ओळख', 'मित्रांना हे नाव आणि फोटो दिसेल', `<form novalidate id="cdF">
      <label for="cdNm">नाव</label><div class="cd-in"><img src="./img/cl/cl_adduser.webp" alt="" /><input id="cdNm" maxlength="30" autocomplete="name" value="${esc(nm)}" placeholder="उदा. राहुल देशमुख" /></div>
      <label for="cdH">यूजरनेम (इंग्रजीत)</label><div class="cd-in"><b data-notr>@</b><input id="cdH" maxlength="20" autocapitalize="none" autocomplete="off" value="${esc(h0)}" placeholder="उदा. rahul_d" /></div>
      <small class="cd-n">यूजरनेम ठेवलं तर मित्र तुम्हाला लगेच शोधू शकतात.</small><div class="pn-err" id="cdErr" role="alert"></div><button class="cd-go" id="cdGo">टिटवी सुरू करा</button></form>`);
    const face = async () => { const id = localStorage.getItem('titvi_avatar_media_v1'), b = id && window.TitviMedia && await window.TitviMedia.get(id).catch(() => null), im = document.querySelector('#cdAv img'); if (b && im) { im.src = URL.createObjectURL(b); im.classList.remove('pc'); } };
    face(); q('#cdAv').onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = async () => { const f = i.files && i.files[0]; if (!f) return; localStorage.setItem('titvi_avatar_media_v1', await window.TitviMedia.put(f)); await face(); window.titviApplyPhotos && window.titviApplyPhotos(); }; i.click(); };
    q('#cdF').onsubmit = (ev) => { ev.preventDefault(); const err = q('#cdErr'); busy(q('#cdGo'), err, async () => {
      const name = q('#cdNm').value.trim(), h = q('#cdH').value.trim().toLowerCase().replace(/^@/, '');
      if (!name) { err.textContent = 'नाव लिहा'; return; } if (h && !/^[a-z0-9_]{3,20}$/.test(h)) { err.textContent = 'यूजरनेम: ३ ते २० अक्षरं, फक्त a-z, 0-9 आणि _'; return; }
      localStorage.setItem('titvi_profile_name_v1', name);
      const ph = await myPhoto(); await F.setDoc(D('people', u.uid), { name, ph }, { merge: true }); await claim();
      await F.setDoc(D('mail', u.email.toLowerCase()), { u: u.uid }).catch(() => {});
      st.sig = name + '|' + ph.length + ph.slice(-24);
      if (h) { const ok = await setHandle(h); if (ok === false) { err.textContent = 'हे यूजरनेम दुसऱ्याने घेतलं आहे. वेगळं निवडा.'; return; } if (ok) localStorage.setItem('titvi_handle_v1', h); else toast('यूजरनेम सध्या ठेवता आलं नाही. मित्र तुम्हाला ईमेलने शोधू शकतात.'); }
      st.wait = false; save(); await start(); HTML.classList.remove('gate'); friend(true); api().render();
    }); };
  }
  function friend(first) {
    if (!on) return login(!st.email, st.email || '');
    const h = st.h;
    const q = first ? page(3, '<div class="cd-logo"><img class="pc" src="./img/rl/rl_friends.webp" alt="" /></div>', 'झालं! आता मित्र जोडा', 'मित्राचा ईमेल किंवा @यूजरनेम लिहा', `<form novalidate id="cdF"><div class="cd-in"><img src="./img/rl/rl_comment.webp" alt="" /><input id="cdQ" autocapitalize="none" autocomplete="off" maxlength="120" placeholder="ईमेल किंवा @यूजरनेम" /><button id="cdGo">शोधा</button></div></form><div class="pn-err" id="cdErr" role="alert"></div><div id="cdRes"></div>
      <div class="cd-mail sm">तुमची ओळख: <b data-notr>${h ? '@' + esc(h) : esc(st.email)}</b></div><button class="cd-go" id="cdI">मित्राला बोलवा</button><button class="cd-lnk mute cd-skip" id="cdLater">आत्ता नको, पुढे चला</button>`) : box(`<div class="pn-box left"><div class="pn-qh"><img src="./img/rl/rl_comment.webp" alt="" /><div><b>${first ? 'झालं! आता मित्र जोडा' : 'मित्र जोडा'}</b><small>मित्राचा ईमेल किंवा @यूजरनेम लिहा</small></div></div>
      <form novalidate id="cdF" class="cd-row"><input id="cdQ" class="pn-in" autocapitalize="none" autocomplete="off" maxlength="120" placeholder="ईमेल किंवा @यूजरनेम" /><button class="pn-ok" id="cdGo">शोधा</button></form><div class="pn-err" id="cdErr"></div><div id="cdRes"></div>
      <div class="cd-me"><span>तुमची ओळख: <b data-notr>${h ? '@' + esc(h) : esc(st.email)}</b></span><button class="pn-link" id="cdI">मित्राला बोलवा</button></div></div>`);
    q('#cdF').onsubmit = (ev) => { ev.preventDefault(); q('#cdRes').innerHTML = ''; busy(q('#cdGo'), q('#cdErr'), async () => {
      const v = q('#cdQ').value.trim().toLowerCase(), err = q('#cdErr'); if (!v) { err.textContent = 'ईमेल किंवा @यूजरनेम लिहा'; return; }
      const mail = v.indexOf('@') > 0, n = v.replace(/^@/, ''); if (/\//.test(v) || (!mail && !/^[a-z0-9._]{3,20}$/.test(n))) { err.textContent = 'नीट लिहा, उदा. rahul_d'; return; }
      const s = await F.getDoc(mail ? D('mail', v) : D('names', n)), u = s.exists() ? s.data().u : '';
      if (!u || !/^[A-Za-z0-9]{6,128}$/.test(u)) { err.textContent = 'सापडलं नाही. मित्राने टिटवीत लॉगिन केलं आहे का?'; return; }
      if (u === me) { err.textContent = 'हे तुम्हीच आहात 🙂'; return; }
      const d = await F.getDoc(D('people', u)); if (!d.exists()) { err.textContent = 'सापडलं नाही. मित्राने टिटवीत लॉगिन केलं आहे का?'; return; }
      const p = d.data(), ph = okPh(p.ph); p.name = cname(p.name); people.set(u, p);
      q('#cdRes').innerHTML = `<div class="cd-hit">${ph ? `<img src="${ph}" alt="" />` : `<i data-notr>${esc(window.nameInitials ? window.nameInitials(p.name || '?') : '?')}</i>`}<span data-notr><b>${esc(p.name || 'टिटवी मित्र')}</b>${p.h ? `<small>@${esc(p.h)}</small>` : ''}</span><button class="pn-ok" id="cdT">मेसेज करा</button></div>`;
      q('#cdT').onclick = () => { const rid = ridOf(u); R(rid).gone = 0; if (p.pk) R(rid).pk = p.pk; save(); ensure(rid); api().save(); close(); watchPeople(); window.openTab && window.openTab('chats'); window.openChatThread(rid); };
    }); };
    q('#cdI').onclick = invite; if (first) q('#cdLater').onclick = close;
  }
  async function invite() {
    const text = window.titviTr('मी टिटवी ॲप वापरतोय. तूही ये, मग आपण गप्पा मारू!') + '\n' + window.titviTr('मला असं शोध:') + ' ' + (st.h ? '@' + st.h : st.email) + '\n' + 'https://sadgirpavan.github.io/titvi/app';
    try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); toast('📋 आमंत्रण कॉपी झालं. मित्राला पेस्ट करून पाठवा.'); } catch (e) { alert(text); }
  }
  async function logout() {
    if (!st.uid && !st.email) return login(false);
    if (!(await window.titviConfirm('लॉगआउट करायचं? तुमचे चॅट या फोनमध्ये जपून राहतील आणि पुन्हा लॉगिन केल्यावर दिसतील.'))) return;
    here(0);
    try { await sdk(); await F.signOut(auth); } catch (e) { alert(say(e)); return; }
    const mine = api().all().filter((c) => c.cloud || c.self); try { if (st.uid && mine.length) localStorage.setItem(STASH + st.uid, JSON.stringify(api().pack(mine))); } catch (e) {}
    const keep = st.rooms; stop(); api().drop((c) => c.cloud || c.self); st = { rooms: keep, prev: st.uid }; save(); location.reload();
  }
  function remove(done) {
    const q = box(`<div class="pn-box left"><b>खातं कायमचं डिलीट करा</b><small>तुमचं नाव, फोटो, यूजरनेम आणि या फोनवरचा सगळा डेटा जाईल. पाठवलेले मेसेज मित्रांच्या फोनवर राहतील. हे परत आणता येणार नाही.</small><form novalidate id="cdF"><label class="pn-lb" for="cdP">खात्रीसाठी पासवर्ड</label><input id="cdP" class="pn-in" type="password" autocomplete="current-password" /><div class="pn-err" id="cdErr"></div><button class="pn-ok cd-w" id="cdGo">खातं डिलीट करा</button></form></div>`);
    q('#cdF').onsubmit = (ev) => { ev.preventDefault(); busy(q('#cdGo'), q('#cdErr'), async () => {
      await sdk(); const u = auth.currentUser; if (!u) return done(); await F.reauthenticateWithCredential(u, F.EmailAuthProvider.credential(u.email, q('#cdP').value)); const uid = u.uid;
      if (st.h) await F.deleteDoc(D('names', st.h)).catch(() => {}); await F.deleteDoc(D('mail', u.email.toLowerCase())).catch(() => {}); await F.deleteDoc(D('people', uid)).catch(() => {});
      stop(); await F.deleteUser(u); await kreq('readwrite', (s) => s.delete(uid)).catch(() => {}); close(); done();
    }); };
  }
  async function code(rid) {
    const pk = (people.get(other(rid)) || {}).pk; if (!on || !pk) { alert('सुरक्षा कोड मित्राने लॉगिन केल्यावर दिसेल.'); return; }
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc8([keys.pub, pk].sort().join('|')))); let s = ''; for (let i = 0; i < 6; i++) s += String((h[i * 3] << 16 | h[i * 3 + 1] << 8 | h[i * 3 + 2]) % 1e5).padStart(5, '0') + (i === 2 ? '\n' : ' ');
    alert('🔐 सुरक्षा कोड\n\n' + s.trim() + '\n\nमित्राच्या फोनवरही हाच कोड दिसला, तर तुमचं बोलणं फक्त तुम्हा दोघांनाच वाचता येतं.');
  }

  // ---------- बाहेरून वापर ----------
  const bk = () => (st.bk && !st.bkNo && !api().all().some((c) => c.cloud && c.messages.some((m) => m.from !== 'sys')));
  window.TitviCloud = { rename,
    x: () => ({ F, db, D, C, me, keys, st, save, api, R, rooms, people, find, ensure, other, mates, nameOf, cname, pkOf, seal, unseal, sealK, openK, wrap, unwrap, rawKey, b64, un64, enc8, put, box, busy, close, toast, esc, okPh, GID, UID, CHUNK, moved, sys, flying }),
    hook: (f) => hooks.push(f), typing, presence, here, get callsReady() { return on && !moved; }, isGroup: (id) => GID.test(id || ''), member: (id) => rooms.has(id),
    gkey: CFG.apiKey, on: () => on, uid: () => me, email: () => (on || st.wait ? st.email : ''), flush, login, friend, logout, remove, syncMe, code, close,
    logged: () => !!st.uid, token: async () => { await sdk(); return auth.currentUser ? auth.currentUser.getIdToken() : ''; },
    banner() {
      if (moved) return `<button class="cd-ban warn" onclick="TitviCloud.here()"><img src="./img/cl/cl_phone.webp" alt="" /><span><b>टिटवी दुसऱ्या फोनवर चालू आहे</b><small>या फोनवर वापरायचं असेल तर इथे दाबा</small></span></button>`;
      if (st.wait) return `<button class="cd-ban" onclick="TitviCloud.resume()"><img src="./img/cl/cl_note.webp" alt="" /><span><b>ईमेल तपासणं बाकी आहे</b><small>ईमेलवरची लिंक दाबा, मग इथे दाबा</small></span></button>`;
      if (!st.uid) return `<button class="cd-ban" onclick="TitviCloud.login(true)"><img src="./img/rl/rl_comment.webp" alt="" /><span><b>खऱ्या मित्रांशी बोला</b><small>खातं बनवा किंवा लॉगिन करा, मोफत</small></span><i>›</i></button>`;
      if (bk()) return `<button class="cd-ban" onclick="TitviMore.restore()"><img src="./img/nw/n_archive.webp" alt="" /><span><b>तुमचा जुना बॅकअप सापडला</b><small>जुने मेसेज परत आणायला इथे दाबा</small></span><i>›</i></button>`;
      if (!api().all().some((c) => c.cloud)) return `<button class="cd-ban" onclick="TitviCloud.friend()"><img src="./img/rl/rl_comment.webp" alt="" /><span><b>पहिला मित्र जोडा</b><small>ईमेल किंवा @यूजरनेम ने शोधा</small></span><i>›</i></button>`;
      return '';
    },
    async resume() { try { await sdk(); if (!auth.currentUser) { st.wait = false; save(); return login(false, st.email); } await auth.currentUser.reload(); await after(); } catch (e) { alert(say(e)); } },
    async here() { if (!(await window.titviConfirm('हे खातं आता या फोनवर वापरायचं? दुसऱ्या फोनवर नवीन मेसेज येणार नाहीत.'))) return; try { await claim(); api().render(); flush(); } catch (e) { alert(say(e)); } },
    opened(rid) { active = RID.test(rid || '') || GID.test(rid || '') ? rid : ''; typSeen = 0; setTimeout(showP, 30); if (active) { seen(active); } if (on) watchReads(); },
    gone(rid) { if (GID.test(rid) && rooms.has(rid)) F.setDoc(D('rooms', rid), { m: rooms.get(rid).m.filter((u) => u !== me) }, { merge: true }).catch(() => {}); if (RID.test(rid) || GID.test(rid)) { R(rid).gone = 1; save(); } },
    block(rid, v) { if (on && rooms.has(rid)) F.setDoc(D('rooms', rid), { bl: { [me]: !!v } }, { merge: true }).catch(() => toast('इंटरनेट आल्यावर पुन्हा प्रयत्न करा')); },
    retry(m) { m.st = 'p'; delete m.why; flush(); },
    async unsend(rid, m) { // दोघांसाठी काढा
      if (!on || !rooms.has(rid)) return false;
      try { await F.setDoc(D('rooms', rid, 'msgs', m.id), { p: '', x: true }, { merge: true }); for (let i = 0; i < (m.n || 0); i++) F.deleteDoc(D('pics', m.id + '~' + i)).catch(() => {}); return true; } catch (e) { return false; }
    },
    gated, back() { if (!document.getElementById('cloudBox')) return false; close(); return true; }
  };
  addEventListener('online', () => setTimeout(flush, 1500));
  document.addEventListener('visibilitychange', () => { if (!on) return; here(!document.hidden); if (!document.hidden) { flush(); if (active) seen(active); } });
  setInterval(() => on && navigator.onLine !== false && flush(), 25000);
  gate();
  if (st.uid) setTimeout(() => sdk().then(() => { if (!auth.currentUser) { const u = st.uid; st.uid = ''; st.email = st.email || ''; save(); console.warn('cloud: signed out', !!u); api().render(); gate(); return null; } return start().then(syncMe); }).catch((e) => console.warn('cloud', e && (e.code || e.message))), 600);
})();

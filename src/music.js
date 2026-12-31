// टिटवी म्युझिक v2 — डिझाईननुसार (१९ स्क्रीन)
// गाणी: Audius (मोफत, कलाकारांनी दिलेली) + फोनमधली गाणी + ऑफलाइन ठेवलेली
// हा मुख्य भाग: डेटा, प्लेअर इंजिन, होम, मूड, प्लेलिस्ट, शोध, मिनी प्लेअर, चॅट कार्ड
(function () {
  const IMG = './img/mu/';
  const KEY = 'titvi_music_v2';
  const APP = 'Titvi';
  const M = (window.MU = window.MU || {});
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const I = (n, s, st) => `<img class="mu-i" src="${IMG}${n}.webp" alt="" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const fmt = (sec) => { sec = Math.max(0, Math.floor(sec || 0)); return MR(`${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`); };
  const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  const COVERS = ['cv_abhang', 'cv_rain', 'cv_moon', 'cv_village', 'cv_fort', 'cv_sea', 'cv_diwali', 'cv_sunset', 'cv_love'];
  const cover = (t) => (t && t.art) || IMG + COVERS[hash((t && t.id) || 'x') % COVERS.length] + '.webp';
  const jsq = (s) => esc(String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
  Object.assign(M, { esc, MR, I, IMG, toast, fmt, cover, jsq, hash });

  // ---------- श्रेणी ----------
  M.GEN = {
    abhang: { t: 'अभंग', en: 'Abhang', s: 'भक्ती • वारी', q: 'abhang', img: 'g_abhang', dark: 1 },
    lavani: { t: 'लावणी', en: 'Lavani', s: 'लोकनृत्य • ठसका', q: 'lavani', img: 'g_lavani' },
    powada: { t: 'पोवाडा', en: 'Powada', s: 'शाहिरी • शौर्य', q: 'powada', img: 'g_powada', dark: 1 },
    dance: { t: 'डान्स', en: 'Dance', s: 'बीट्स • पार्टी', q: 'dance party', img: 'g_dance' },
    lofi: { t: 'लो-फाय', en: 'LoFi', s: 'अभ्यास • शांत', q: 'lofi', img: 'g_lofi' },
    kirtan: { t: 'कीर्तन', en: 'Podcast', s: 'प्रवचन • गप्पा', q: 'kirtan', img: 'g_podcast' }
  };
  M.MOODS = {
    bhakti: { t: 'भक्ती', img: 'm_diya', q: 'devotional bhajan' }, romantic: { t: 'रोमँटिक', img: 'm_heart', q: 'romantic love' },
    dance: { t: 'डान्स / पार्टी', img: 'g_dance', crop: 1, q: 'dance party' }, calm: { t: 'शांत / ध्यान', img: 'm_lotus', q: 'meditation calm' },
    utsav: { t: 'उत्सव / सण', img: 'm_kandil', q: 'festival dhol' }, sad: { t: 'भावपूर्ण', img: 'm_rain', q: 'sad emotional' }
  };
  M.INST = {
    flute: { t: 'बासरी', img: 'm_flute', q: 'flute' }, tabla: { t: 'तबला', img: 'm_tabla', q: 'tabla' }, dholki: { t: 'ढोलकी', img: 'g_lavani', crop: 1, q: 'dholki' },
    veena: { t: 'वीणा', img: 'g_abhang', crop: 1, q: 'veena' }, tutari: { t: 'तुतारी', img: 'm_tutari', q: 'shehnai' }, harmonium: { t: 'हार्मोनियम', img: 'g_harmonium', crop: 1, q: 'harmonium' }
  };
  M.TIMES = { morning: { t: 'सकाळ', s: 'भूपाळी • भक्ती', img: 'm_morning', q: 'morning bhajan', name: 'सकाळची प्रसन्न गाणी' }, noon: { t: 'दुपार', s: 'उत्साही गाणी', img: 'm_noon', q: 'upbeat', name: 'दुपारची उत्साही गाणी' }, night: { t: 'रात्र', s: 'शांत • लो-फाय', img: 'm_night', q: 'lofi calm', name: 'संध्याकाळची शांत गाणी' } };
  M.FEST = { ganpati: { t: 'गणेशोत्सव', s: 'आरती • ढोल-ताशा', img: 'm_modak', q: 'ganpati aarti', m: [7, 8] }, diwali: { t: 'दिवाळी', s: 'पहाट गाणी', img: 'm_kandil', q: 'diwali', m: [9, 10] }, wari: { t: 'आषाढी वारी', s: 'अभंग • भजन', img: 'm_flag', q: 'vitthal abhang', m: [5, 6] } };
  M.LANGS = { mr: { t: 'मराठी', img: 'lang_mr', q: 'marathi' }, hi: { t: 'हिंदी', img: 'lang_hi', q: 'hindi' }, en: { t: 'English', img: 'lang_en', q: 'english pop' } };
  M.WORK = { study: { t: 'अभ्यास', img: 'x_phones', q: 'study lofi' }, farm: { t: 'शेतीकाम', img: 'm_tractor', q: 'folk' }, travel: { t: 'प्रवास', img: 'm_wheel', q: 'road trip' }, sleep: { t: 'झोप', img: 'm_sleep', q: 'sleep music' } };
  M.EQP = { flat: [0, 0, 0, 0, 0], vocal: [-2, -1, 4, 5, 2], bass: [8, 5, 0, -1, 0], lofi: [3, 2, 0, -3, -6], bhajan: [3, 1, 3, 2, 1], car: [5, 2, 0, 2, 4], night: [-2, 0, 1, 0, -3] };
  const timeKey = () => { const h = new Date().getHours(); return h >= 4 && h < 11 ? 'morning' : h >= 11 && h < 17 ? 'noon' : 'night'; };
  M.timeKey = timeKey;

  // ---------- डेटा ----------
  const DEFPL = [
    { id: 'p_morning', name: 'सकाळची साथ', ill: 'm_morning', col: 'gold', note: 'भूपाळी, भक्ती', tracks: [] },
    { id: 'p_travel', name: 'प्रवास प्लेलिस्ट', ill: 'm_wheel', col: 'sky', note: 'गाडीत', tracks: [] },
    { id: 'p_study', name: 'अभ्यासासाठी', ill: 'x_phones', col: 'indigo', note: 'लो-फाय', tracks: [] },
    { id: 'p_farm', name: 'शेतीकाम स्पेशल', ill: 'm_tractor', col: 'green', note: 'लोकगीतं', tracks: [] }
  ];
  const DEFSET = { speed: 1, vol: 1, xf: true, xfSec: 5, norm: true, sleepFade: true, qlock: false, repeat: 'all', shuffle: false, custom: [0, 0, 0, 0, 0], quality: 'normal', qualityWifi: 'high', wifiOnly: true, autoOff: true, autoMood: true, resume: true, heat: true, limitMB: 1000, karaoke: false, clipFade: true, drive: 'car', fontPx: 16 };
  function load() {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { d = {}; }
    d.liked = d.liked || {}; d.recent = d.recent || []; d.playlists = d.playlists || JSON.parse(JSON.stringify(DEFPL));
    d.offline = d.offline || {}; d.recordings = d.recordings || []; d.stats = d.stats || {}; d.searches = d.searches || [];
    d.lyrEdit = d.lyrEdit || {}; d.data = d.data || { m: '', sec: 0, saved: 0 }; d.reports = d.reports || [];
    d.set = Object.assign({}, DEFSET, d.set || {});
    return d;
  }
  const D = load(); M.D = D;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { D.recent = D.recent.slice(0, 20); try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e2) {} }
  }
  M.save = save;
  const settingsGet = (k, d) => { try { const s = window.titviSettings && window.titviSettings(); return s && s[k] != null ? s[k] : d; } catch (e) { return d; } };
  M.eqName = () => { const e = settingsGet('eq', D.set.eq || 'flat'); return M.EQP[e] || e === 'custom' ? e : 'flat'; };
  M.setEq = (name) => { D.set.eq = name; save(); if (window.titviSetting) { try { window.titviSetting('eq', name); } catch (e) {} } applyAudio(); };

  // ---------- Audius ----------
  // उत्तर आलंच नाही तर किती वेळ थांबायचं
  const lim = (ms) => (window.AbortSignal && AbortSignal.timeout ? { signal: AbortSignal.timeout(ms) } : {});
  let host = '';
  try { host = sessionStorage.getItem('titvi_au_host') || ''; } catch (e) {}
  async function getHost() {
    if (host) return host;
    const r = await fetch('https://api.audius.co', { cache: 'no-store', ...lim(6000) });
    const j = await r.json(); const list = (j && j.data) || [];
    host = list[Math.floor(Math.random() * list.length)] || 'https://discoveryprovider.audius.co';
    try { sessionStorage.setItem('titvi_au_host', host); } catch (e) {}
    return host;
  }
  async function au(path, params) {
    let h = await getHost();
    const q = new URLSearchParams(Object.assign({ app_name: APP }, params || {}));
    let r;
    try { r = await fetch(`${h}/v1/${path}?${q}`, lim(7000)); } catch (e) { host = ''; if (e && e.name === 'TimeoutError') throw e; h = await getHost(); r = await fetch(`${h}/v1/${path}?${q}`, lim(7000)); }
    if (!r.ok) { host = ''; throw new Error('HTTP ' + r.status); }
    const j = await r.json(); return (j && j.data) || [];
  }
  const lowData = () => D.set.quality === 'low' || M.batteryLow;
  const mapT = (g) => (t) => ({ id: 'a_' + t.id, aid: t.id, title: t.title, artist: (t.user && t.user.name) || '', art: (t.artwork && (lowData() ? t.artwork['150x150'] : (t.artwork['480x480'] || t.artwork['150x150']))) || '', dur: t.duration || 0, g: g || '' });
  const CACHE = {};
  // Audius जवळचे शब्दही देतं ('marathi' ला 'Marathon'): भारतीय शब्द व शोधासाठी नेमकं जुळणारंच ठेवा
  const IND = /marathi|abhang|lavani|powada|kirtan|bhajan|aarti|vitthal|dhol|diwali|hindi|tabla|shehnai|harmonium|veena|morning/i;
  const fits = (q) => { const w = q.toLowerCase().split(/\s+/).filter((x) => x.length > 2); return (t) => { const s = ` ${t.title} ${(t.user && t.user.name) || ''} ${t.tags || ''} ${t.genre || ''}`.toLowerCase(); return !w.length || w.filter((x) => new RegExp('(^|[^\\p{L}])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\p{L}])', 'u').test(s)).length >= Math.ceil(w.length / 2); }; };
  M.fetchQ = async (q, g, strict) => {
    const k = 'q:' + q;
    if (CACHE[k] && Date.now() - CACHE[k].at < 600000) return CACHE[k].v;
    const v = (await au('tracks/search', { query: q })).filter((t) => t.is_streamable !== false && !t.is_stream_gated).filter(strict || IND.test(q) ? fits(q) : () => true).slice(0, 40).map(mapT(g));
    CACHE[k] = { at: Date.now(), v }; return v;
  };
  M.fetchTrend = async () => {
    if (CACHE.trend && Date.now() - CACHE.trend.at < 600000) return CACHE.trend.v;
    const v = (await au('tracks/trending', { limit: 40 })).filter((t) => t.is_streamable !== false).slice(0, 40).map(mapT('trend'));
    CACHE.trend = { at: Date.now(), v }; return v;
  };
  M.fetchPlaylists = (q) => au('playlists/search', { query: q }).then((l) => l.slice(0, 6)).catch(() => []);
  M.fetchUsers = (q) => au('users/search', { query: q }).then((l) => l.slice(0, 6)).catch(() => []);
  M.streamUrl = async (aid) => `${await getHost()}/v1/tracks/${encodeURIComponent(aid)}/stream?app_name=${APP}`;
  // असिंक्रोनस डेटा: आत्ता असेल ते द्या, नसेल तर आणून पुन्हा रेंडर
  const PEND = {}; M.ERR = {};
  M.need = (key, fn) => {
    if (CACHE['n:' + key]) return CACHE['n:' + key].v;
    if (!PEND[key]) {
      PEND[key] = fn().then((v) => { CACHE['n:' + key] = { v }; delete M.ERR[key]; }).catch(() => { M.ERR[key] = 1; CACHE['n:' + key] = { v: [] }; }).then(() => { delete PEND[key]; render(); });
    }
    return null;
  };
  M.retry = (key) => { delete CACHE['n:' + key]; delete M.ERR[key]; render(); };

  // ---------- फोनमधली गाणी (IndexedDB) ----------
  const DB = 'titvi_music_v1';
  M.LOC = [];
  function db() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('songs', { keyPath: 'id' });
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  M.loadLocal = async () => {
    try {
      const d = await db();
      const all = await new Promise((res, rej) => { const q = d.transaction('songs').objectStore('songs').getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => rej(q.error); });
      M.LOC = all.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'mr')).map((s) => ({ id: s.id, title: s.title, artist: s.artist || '', album: s.album || '', folder: s.folder || 'इतर', dur: s.dur || 0, size: s.size || (s.blob && s.blob.size) || 0, kind: 'loc', added: s.added, mime: s.mime || (s.blob && s.blob.type) || '' }));
    } catch (e) { M.LOC = []; }
    M.locLoaded = true; return M.LOC;
  };
  M.localBlob = async (id) => {
    try { const d = await db(); return await new Promise((res) => { const q = d.transaction('songs').objectStore('songs').get(id); q.onsuccess = () => res(q.result ? q.result.blob : null); q.onerror = () => res(null); }); } catch (e) { return null; }
  };
  // ID3v2 मधून नाव/गायक/अल्बम (MP3)
  async function id3(file) {
    try {
      const b = new Uint8Array(await file.slice(0, 65536).arrayBuffer());
      if (b[0] !== 0x49 || b[1] !== 0x44 || b[2] !== 0x33) return {};
      const v = b[3]; const size = ((b[6] & 127) << 21) | ((b[7] & 127) << 14) | ((b[8] & 127) << 7) | (b[9] & 127);
      let p = 10; const out = {}; const end = Math.min(10 + size, b.length);
      while (p + 10 < end) {
        const id = String.fromCharCode(b[p], b[p + 1], b[p + 2], b[p + 3]);
        if (!/^[A-Z0-9]{4}$/.test(id)) break;
        const fs = v === 4 ? ((b[p + 4] & 127) << 21) | ((b[p + 5] & 127) << 14) | ((b[p + 6] & 127) << 7) | (b[p + 7] & 127) : (b[p + 4] << 24) | (b[p + 5] << 16) | (b[p + 6] << 8) | b[p + 7];
        if (fs <= 0 || p + 10 + fs > end) break;
        if (id === 'TIT2' || id === 'TPE1' || id === 'TALB') {
          const enc = b[p + 10]; const data = b.subarray(p + 11, p + 10 + fs);
          let txt = '';
          try { txt = new TextDecoder(enc === 1 ? 'utf-16' : enc === 2 ? 'utf-16be' : enc === 3 ? 'utf-8' : 'latin1').decode(data); } catch (e) {}
          txt = txt.replace(/\u0000/g, '').trim();
          if (txt) out[{ TIT2: 'title', TPE1: 'artist', TALB: 'album' }[id]] = txt.slice(0, 80);
        }
        p += 10 + fs;
      }
      return out;
    } catch (e) { return {}; }
  }
  const durOf = (f) => new Promise((r) => { const a = new Audio(); const u = URL.createObjectURL(f); a.preload = 'metadata'; a.onloadedmetadata = () => { r(a.duration || 0); URL.revokeObjectURL(u); }; a.onerror = () => { r(0); URL.revokeObjectURL(u); }; a.src = u; setTimeout(() => r(0), 4000); });
  M.addFiles = async (input) => {
    const files = Array.from(input.files || []).filter((f) => (f.type || '').startsWith('audio/') || /\.(mp3|m4a|aac|wav|ogg|opus|flac|amr|3gp)$/i.test(f.name));
    input.value = '';
    if (!files.length) { toast('गाण्याची फाइल सापडली नाही'); return; }
    toast(MR(files.length) + ' गाणी जोडत आहे…');
    const have = new Set(M.LOC.map((x) => x.title + '|' + x.size));
    let n = 0;
    try {
      const d = await db();
      for (let i = 0; i < files.length; i++) {
        const f = files[i]; const tag = await id3(f); const title = tag.title || f.name.replace(/\.[^.]+$/, '');
        if (have.has(title + '|' + f.size)) continue;
        const rel = f.webkitRelativePath || ''; const folder = rel.includes('/') ? rel.split('/').slice(-2, -1)[0] : 'डाउनलोड';
        const rec = { id: 'l_' + Date.now() + '_' + i, title, artist: tag.artist || '', album: tag.album || '', folder, blob: f, size: f.size, mime: f.type, added: Date.now() + i, dur: await durOf(f) };
        await new Promise((res) => { const tx = d.transaction('songs', 'readwrite'); tx.objectStore('songs').put(rec); tx.oncomplete = res; tx.onerror = res; });
        n++;
      }
    } catch (e) { toast('गाणी साठवता आली नाहीत'); }
    await M.loadLocal(); toast(n ? MR(n) + ' नवीन गाणी जोडली ✓' : 'ही गाणी आधीच आहेत'); render();
  };
  M.delLocal = async (id) => {
    if (!(await window.titviConfirm('हे गाणं टिटवीमधून काढायचं? (फोनमधलं मूळ गाणं तसंच राहील)'))) return;
    try { const d = await db(); await new Promise((res) => { const tx = d.transaction('songs', 'readwrite'); tx.objectStore('songs').delete(id); tx.oncomplete = res; tx.onerror = res; }); } catch (e) {}
    if (cur && cur.id === id) stop();
    await M.loadLocal(); render();
  };

  // ---------- ऑफलाइन ----------
  const media = () => window.TitviMedia;
  M.isOff = (t) => !!(t && D.offline[t.id]);
  M.offSize = () => Object.values(D.offline).reduce((a, o) => a + (o.size || 0), 0);
  const netType = () => (navigator.connection && navigator.connection.type) || '';
  M.download = async (t, quiet) => {
    if (!t || t.kind === 'loc' || M.isOff(t)) return true;
    if (t.kind === 'yt') { if (!quiet) toast('YouTube ची गाणी ऑफलाइन ठेवता येत नाहीत'); return false; }
    if (D.set.wifiOnly && netType() === 'cellular') { if (!quiet) toast('फक्त Wi-Fi वर डाउनलोड चालू आहे'); return false; }
    if (M.offSize() / 1048576 > D.set.limitMB) { if (!quiet) toast('ऑफलाइन जागा भरली, मर्यादा वाढवा'); return false; }
    try {
      if (!quiet) toast('ऑफलाइन ठेवत आहे…');
      const r = await fetch(await M.streamUrl(t.aid)); if (!r.ok) throw 0;
      const b = await r.blob(); if (!b.size) throw 0;
      const mid = await media().put(new File([b], (t.title || 'song') + '.mp3', { type: b.type || 'audio/mpeg' }));
      D.offline[t.id] = { mid, size: b.size, at: Date.now(), t: slim(t) }; save();
      if (!quiet) toast('ऑफलाइन ठेवलं ✓'); render(); return true;
    } catch (e) { if (!quiet) toast('हे गाणं ऑफलाइन ठेवता आलं नाही'); return false; }
  };
  M.undownload = async (t) => { const o = D.offline[t.id]; if (!o) return; try { await media().del(o.mid); } catch (e) {} delete D.offline[t.id]; save(); render(); };
  M.blobFor = async (t) => {
    if (!t) return null;
    if (t.kind === 'loc' || String(t.id).startsWith('l_')) return M.localBlob(t.id);
    const o = D.offline[t.id];
    if (o) { try { return await media().get(o.mid); } catch (e) { return null; } }
    return null;
  };
  // क्लिप/स्टेटससाठी: ब्लॉब नसेल तर इंटरनेटवरून आणून पाहा
  M.blobOrFetch = async (t) => {
    const b = await M.blobFor(t); if (b) return b;
    if (!t.aid) return null;
    try { const r = await fetch(await M.streamUrl(t.aid)); if (!r.ok) return null; return await r.blob(); } catch (e) { return null; }
  };
  const slim = (t) => ({ id: t.id, aid: t.aid, title: t.title, artist: t.artist, art: t.art, dur: t.dur, g: t.g, kind: t.kind, yt: t.yt, pl: t.pl, nm: t.nm });
  M.slim = slim;

  // ---------- आवडती, अलीकडची, प्लेलिस्ट ----------
  M.isLiked = (t) => !!(t && D.liked[t.id]);
  M.like = (t) => {
    if (!t) return;
    if (D.liked[t.id]) delete D.liked[t.id]; else { D.liked[t.id] = Object.assign(slim(t), { at: Date.now() }); if (D.set.autoOff) autoOffline(); }
    save(); render(); renderMini();
  };
  M.likedList = () => Object.values(D.liked).sort((a, b) => (b.at || 0) - (a.at || 0));
  function autoOffline() {
    if (!D.set.autoOff) return;
    if (D.set.wifiOnly && netType() === 'cellular') return;
    M.likedList().slice(0, 20).filter((t) => t.aid && !M.isOff(t)).slice(0, 3).forEach((t, i) => setTimeout(() => M.download(t, true), 1500 + i * 4000));
  }
  M.autoOffline = autoOffline;
  function addRecent(t) { D.recent = [slim(t)].concat(D.recent.filter((x) => x.id !== t.id)).slice(0, 40); }
  M.pl = (id) => D.playlists.find((p) => p.id === id);
  M.newPlaylist = async (t) => {
    const name = ((await window.titviPrompt('नवीन प्लेलिस्टचं नाव', t ? t.title + ' सोबत' : 'माझी प्लेलिस्ट')) || '').trim();
    if (!name) return null;
    const ills = ['m_playlist', 'm_heart', 'm_lotus', 'm_kandil', 'm_flute', 'm_tabla', 'm_boat', 'm_radio'];
    const cols = ['pink', 'violet', 'teal', 'gold', 'sky', 'indigo', 'green'];
    const p = { id: 'p_' + Date.now(), name: name.slice(0, 40), ill: ills[D.playlists.length % ills.length], col: cols[D.playlists.length % cols.length], note: '', tracks: t ? [slim(t)] : [] };
    D.playlists.push(p); save(); toast('प्लेलिस्ट बनवली ✓'); render(); return p;
  };
  M.addToPl = (pid, t) => { const p = M.pl(pid); if (!p || !t) return; if (!p.tracks.some((x) => x.id === t.id)) p.tracks.push(slim(t)); save(); M.closeSheet(); toast('"' + p.name + '" मध्ये जोडलं ✓'); render(); };
  M.removeFromPl = (pid, id) => { const p = M.pl(pid); if (!p) return; p.tracks = p.tracks.filter((x) => x.id !== id); save(); render(); };
  M.delPl = async (pid) => { const p = M.pl(pid); if (!p || !(await window.titviConfirm('"' + p.name + '" प्लेलिस्ट काढायची?'))) return; D.playlists = D.playlists.filter((x) => x.id !== pid); save(); M.closeSheet(); if (S.view === 'list') back(); else render(); };
  M.renamePl = async (pid) => { const p = M.pl(pid); if (!p) return; const n = ((await window.titviPrompt('नवीन नाव', p.name)) || '').trim(); if (n) { p.name = n.slice(0, 40); save(); M.closeSheet(); render(); } };

  // ---------- आकडेवारी (माझं संगीत वर्ष) ----------
  let acc = 0, lastTick = 0;
  function flushStat() {
    if (!cur || acc < 3) { acc = 0; return; }
    const sec = acc; acc = 0; const now = new Date(); const y = now.getFullYear();
    const st = D.stats[y] = D.stats[y] || { sec: 0, mon: Array(12).fill(0), songs: {}, artists: {}, genres: {}, hours: Array(24).fill(0), days: {} };
    st.sec += sec; st.mon[now.getMonth()] += sec; st.hours[now.getHours()] += sec;
    const dk = now.toISOString().slice(0, 10); st.days[dk] = (st.days[dk] || 0) + sec;
    const s = st.songs[cur.id] = st.songs[cur.id] || { t: cur.title, a: cur.artist, art: cur.art || '', sec: 0, n: 0 };
    s.sec += sec; if (sec > 25) s.n++;
    if (cur.artist) st.artists[cur.artist] = (st.artists[cur.artist] || 0) + sec;
    const g = cur.g || (cur.kind === 'loc' ? 'phone' : 'other'); st.genres[g] = (st.genres[g] || 0) + sec;
    const keys = Object.keys(st.songs); if (keys.length > 400) keys.sort((a, b) => st.songs[a].sec - st.songs[b].sec).slice(0, 100).forEach((k) => delete st.songs[k]);
    const mk = now.toISOString().slice(0, 7);
    if (D.data.m !== mk) D.data = { m: mk, sec: 0, saved: 0 };
    if (el === A) D.data.sec += sec; else if (D.offline[cur.id]) D.data.saved += sec;
    save();
  }
  M.kbps = () => { const q = netType() === 'wifi' ? D.set.qualityWifi : D.set.quality; return q === 'low' ? 64 : q === 'high' ? 320 : 128; };

  // ---------- प्लेअर इंजिन ----------
  const A = new Audio(); A.preload = 'none';     // इंटरनेट गाणी
  const L = new Audio();                          // फोनमधली / ऑफलाइन (EQ सह)
  const Y = window.TitviYtEl ? new window.TitviYtEl() : null; M.Y = Y; // YouTube प्लेअर
  let el = A, cur = null, curUrl = '', G = null, userPaused = false, sysPaused = false;
  const Q = { list: [], idx: -1 };
  M.Q = Q;
  M.cur = () => cur; M.el = () => el; M.playing = () => !!cur && !el.paused;
  M.canEq = () => el === L;
  function graph() {
    if (G) return G;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaElementSource(L);
      const dry = ctx.createGain(); const kara = ctx.createGain(); kara.gain.value = 0;
      src.connect(dry);
      const split = ctx.createChannelSplitter(2); const inv = ctx.createGain(); inv.gain.value = -1; const mono = ctx.createGain();
      src.connect(split); split.connect(mono, 0); split.connect(inv, 1); inv.connect(mono); mono.connect(kara);
      const fr = [60, 230, 910, 3600, 14000];
      const bands = fr.map((f, i) => { const b = ctx.createBiquadFilter(); b.type = i === 0 ? 'lowshelf' : i === 4 ? 'highshelf' : 'peaking'; b.frequency.value = f; b.Q.value = 1; return b; });
      dry.connect(bands[0]); kara.connect(bands[0]);
      for (let i = 0; i < 4; i++) bands[i].connect(bands[i + 1]);
      const comp = ctx.createDynamicsCompressor(); bands[4].connect(comp); comp.connect(ctx.destination);
      G = { ctx, dry, kara, bands, comp };
    } catch (e) { G = null; }
    return G;
  }
  function applyAudio() {
    el.playbackRate = D.set.speed || 1;
    if (!G) return;
    const n = M.eqName(); const g = n === 'custom' ? D.set.custom : M.EQP[n] || M.EQP.flat;
    G.bands.forEach((b, i) => { b.gain.value = g[i] || 0; });
    G.comp.threshold.value = D.set.norm ? -24 : 0; G.comp.ratio.value = D.set.norm ? 4 : 1;
    G.dry.gain.value = D.set.karaoke ? 0.15 : 1; G.kara.gain.value = D.set.karaoke ? 1 : 0;
  }
  M.applyAudio = applyAudio;
  let fadeT = null, fadingOut = false;
  function fadeTo(v, ms, done) {
    clearInterval(fadeT); const from = el.volume; const t0 = Date.now();
    fadeT = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / ms); try { el.volume = Math.max(0, Math.min(1, from + (v - from) * k)); } catch (e) {} if (k >= 1) { clearInterval(fadeT); done && done(); } }, 60);
  }
  const baseVol = () => (M.sleepVol != null ? M.sleepVol : 1) * (D.set.vol == null ? 1 : D.set.vol);
  M.applyVol = () => { clearInterval(fadeT); try { el.volume = baseVol(); } catch (e) {} };
  async function play(t, list, at) {
    if (!t) return;
    const yt = Y && (t.yt || t.pl);
    if (yt && navigator.onLine === false) { toast('इंटरनेट चालू आहे का ते पाहा'); return; }
    flushStat(); clearInterval(fadeT); fadingOut = false;
    if (list) { Q.list = list.map(slim); Q.idx = Q.list.findIndex((x) => x.id === t.id); if (Q.idx < 0) { Q.list.unshift(slim(t)); Q.idx = 0; } }
    else { const i = Q.list.findIndex((x) => x.id === t.id); if (i >= 0) Q.idx = i; else { Q.list.splice(Q.idx + 1, 0, slim(t)); Q.idx++; } }
    cur = slim(t); M.lyr = null;
    const blob = yt ? null : await M.blobFor(t);
    const next = yt ? Y : blob ? L : A;
    if (next !== el) { el.pause(); if (el === Y) Y.close(); }
    el = next;
    if (curUrl) { URL.revokeObjectURL(curUrl); curUrl = ''; }
    try {
      if (yt) Y.open(t, at);
      else if (blob) { graph(); applyAudio(); if (G && G.ctx.state === 'suspended') G.ctx.resume(); curUrl = URL.createObjectURL(blob); el.src = curUrl; }
      else if (t.aid) { el.src = await M.streamUrl(t.aid); }
      else { toast('हे गाणं या फोनवर उपलब्ध नाही'); return; }
    } catch (e) { toast('इंटरनेट चालू आहे का ते पाहा'); return; }
    applyAudio();
    el.volume = D.set.xf && !yt ? 0 : baseVol();
    if (at && !yt) { const s = () => { try { el.currentTime = at; } catch (e) {} el.removeEventListener('loadedmetadata', s); }; el.addEventListener('loadedmetadata', s); }
    userPaused = false;
    el.play().then(() => { if (D.set.xf && !yt) fadeTo(baseVol(), 1400); }).catch(() => { el.volume = baseVol(); toast('हे गाणं वाजवता आलं नाही, दुसरं निवडा'); render(); });
    if (!t.pl) addRecent(t); save(); session(); render(); renderMini();
    if (M.onTrack) M.onTrack(t);
  }
  M.play = play;
  // YouTube स्वतः पुढच्या गाण्यावर गेला किंवा यादी मिळाली
  M.setCur = (t, i) => { flushStat(); cur = slim(t); Q.idx = i; M.lyr = null; if (!t.pl) addRecent(t); save(); session(); render(); renderMini(); if (M.onTrack) M.onTrack(t); };
  M.playList = (list, i, shuffle) => { if (!list || !list.length) return; if (shuffle) { D.set.shuffle = true; save(); i = Math.floor(Math.random() * list.length); } play(list[i || 0], list); };
  // काहीच वाजत नसताना ▶ / ⏭ दाबलं तर: अलीकडचं, आवडलेलं किंवा ऑफलाइन गाणं सुरू करा
  function startSomething() {
    const off = Object.values(D.offline || {}).map((x) => x && x.t).filter(Boolean);
    const pool = [D.recent || [], Object.values(D.liked || {}), off].find((l) => l && l.filter(Boolean).length);
    if (pool) { M.playList(pool.filter(Boolean), 0); return true; }
    toast('आधी एखादं गाणं निवडा 🎵');
    if (window.MU && MU.go) MU.go('search');
    return false;
  }
  M.toggle = () => {
    if (!cur) { startSomething(); return; }
    if (el.paused) { userPaused = false; if (G && G.ctx.state === 'suspended') G.ctx.resume(); el.volume = baseVol(); el.play().catch(() => toast('वाजवता आलं नाही')); }
    else { userPaused = true; el.pause(); }
  };
  function stop() { el.pause(); if (el === Y) Y.close(); flushStat(); cur = null; Q.list = []; Q.idx = -1; renderMini(); render(); session(); }
  M.stop = stop;
  M.next = (dir = 1, auto) => {
    if (!cur) { if (!auto) startSomething(); return; }
    if (!Q.list.length) return;
    if (auto && D.set.repeat === 'one') { el.currentTime = 0; el.play().catch(() => {}); return; }
    if (auto && M.sleep && M.sleep.mode === 'song') { M.sleepEnd(); return; }
    let i;
    if (D.set.shuffle && Q.list.length > 2) { do { i = Math.floor(Math.random() * Q.list.length); } while (i === Q.idx); }
    else i = Q.idx + dir;
    if (i >= Q.list.length) { if (auto && (D.set.repeat === 'off' || (M.sleep && M.sleep.mode === 'list'))) { if (M.sleep && M.sleep.mode === 'list') M.sleepEnd(); else { el.pause(); render(); renderMini(); } return; } i = 0; }
    if (i < 0) { if (el.currentTime > 4) { el.currentTime = 0; return; } i = Q.list.length - 1; }
    play(Q.list[i]);
  };
  M.seekTo = (sec) => { try { el.currentTime = Math.max(0, Math.min(sec, (el.duration || cur.dur || 0) - 0.5)); } catch (e) {} };
  M.seekPct = (ev, box) => { const r = box.getBoundingClientRect(); const k = Math.max(0, Math.min(1, ((ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left) / r.width)); M.seekTo(k * (el.duration || (cur && cur.dur) || 0)); };
  M.playNext = (t) => { if (D.set.qlock) { toast('रांग लॉक आहे, आधी लॉक काढा'); return; } if (!cur) { play(t, [t]); return; } Q.list = Q.list.filter((x, i) => x.id !== t.id || i === Q.idx); Q.idx = Q.list.findIndex((x) => x.id === cur.id); Q.list.splice(Q.idx + 1, 0, slim(t)); M.closeSheet(); toast('पुढे वाजेल ✓'); render(); };
  M.addQueue = (t) => { if (D.set.qlock) { toast('रांग लॉक आहे'); return; } if (!cur) { play(t, [t]); return; } if (!Q.list.some((x) => x.id === t.id)) Q.list.push(slim(t)); M.closeSheet(); toast('रांगेत जोडलं ✓'); render(); };
  let ticking = false;
  [A, L, Y].filter(Boolean).forEach((a) => {
    a.addEventListener('ended', () => { if (a === el) { flushStat(); M.next(1, true); } });
    a.addEventListener('play', () => { if (a === el) { sysPaused = false; lastTick = Date.now(); renderMini(); updUi(true); } });
    a.addEventListener('pause', () => { if (a !== el) return; if (!userPaused && cur && !a.ended) sysPaused = true; flushStat(); renderMini(); updUi(true); });
    a.addEventListener('timeupdate', () => {
      if (a !== el || !cur) return;
      const now = Date.now(); if (!a.paused && lastTick) acc += Math.min(2, (now - lastTick) / 1000); lastTick = now;
      if (acc > 30) flushStat();
      const d = a.duration || cur.dur || 0;
      if (a !== Y && D.set.xf && d > 20 && !fadingOut && d - a.currentTime < D.set.xfSec && D.set.repeat !== 'one') { fadingOut = true; fadeTo(0, Math.max(800, (d - a.currentTime) * 1000 - 200)); }
      if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; updUi(); }); }
    });
    a.addEventListener('loadedmetadata', () => { if (a === el && cur && a.duration && isFinite(a.duration)) { cur.dur = a.duration; updUi(true); } });
  });
  // दुसरा आवाज/व्हिडिओ (चॅट, स्टेटस, रील) सुरू झाला की गाणं थांबवा
  window.titviHushMusic = () => { if (cur && !el.paused) { userPaused = true; el.pause(); } };
  document.addEventListener('play', (e) => { const x = e.target; if (x && x.tagName && x !== A && x !== L && !x.muted && !x.dataset.muOk) window.titviHushMusic(); }, true);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && Y && el === Y && !el.paused) { userPaused = false; el.pause(); } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && D.set.resume && sysPaused && cur && el.paused) { sysPaused = false; el.play().catch(() => {}); } });
  try { navigator.getBattery && navigator.getBattery().then((b) => { const f = () => { M.batteryLow = D.set.heat && b.level < 0.2 && !b.charging; }; f(); b.addEventListener('levelchange', f); b.addEventListener('chargingchange', f); }); } catch (e) {}
  // वेळ/प्रगती यांचे छोटे अपडेट (पूर्ण रेंडर न करता)
  function updUi(btns) {
    if (!cur) return;
    const d = el.duration || cur.dur || 0; const k = d ? Math.min(1, el.currentTime / d) : 0;
    document.querySelectorAll('[data-mu-prog]').forEach((b) => { b.style.width = (k * 100).toFixed(2) + '%'; });
    document.querySelectorAll('[data-mu-knob]').forEach((b) => { b.style.left = (k * 100).toFixed(2) + '%'; });
    document.querySelectorAll('[data-mu-t]').forEach((b) => { b.textContent = fmt(el.currentTime); });
    document.querySelectorAll('[data-mu-rem]').forEach((b) => { b.textContent = '-' + fmt(Math.max(0, d - el.currentTime)); });
    document.querySelectorAll('[data-mu-wave] i').forEach((b, i, all) => { b.classList.toggle('on', i / all.length <= k); });
    if (btns) document.querySelectorAll('[data-mu-pp]').forEach((b) => { const w = b.dataset.muPp; b.innerHTML = I(el.paused ? (w === 'w' ? 'b_playw' : 'b_play') : (w === 'w' ? 'b_pausew' : 'b_pause'), +b.dataset.s || 48); b.setAttribute('aria-label', el.paused ? 'वाजवा' : 'थांबवा'); });
    if (M.onTick) M.onTick(el.currentTime);
  }
  M.updUi = updUi;
  function session() {
    const ms = navigator.mediaSession; if (!ms) return;
    try {
      if (!cur) { ms.metadata = null; return; }
      const art = cover(cur); const abs = art.startsWith('http') ? art : new URL(art, document.baseURI).href;
      ms.metadata = new window.MediaMetadata({ title: cur.title, artist: cur.artist || 'टिटवी म्युझिक', album: 'टिटवी म्युझिक', artwork: [{ src: abs, sizes: '480x480', type: 'image/webp' }] });
      ms.setActionHandler('play', () => M.toggle()); ms.setActionHandler('pause', () => M.toggle());
      ms.setActionHandler('previoustrack', () => M.next(-1)); ms.setActionHandler('nexttrack', () => M.next(1));
      try { ms.setActionHandler('seekto', (e) => M.seekTo(e.seekTime)); } catch (e) {}
    } catch (e) {}
  }

  // ---------- दृश्य व्यवस्था ----------
  const S = { view: 'home', stack: [], arg: null };
  M.S = S;
  const V = (M.V = M.V || {});
  function render(force) {
    const v = document.getElementById('mainView'); if (!v) return;
    const w = v.querySelector('.mu-wrap');
    if (!force && !w) return;
    const st = w ? v.scrollTop : 0;
    const fn = V[S.view] || V.home;
    let html = '';
    try { html = fn(S.arg); } catch (e) { console.error(e); html = `<div class="mu-pg"><div class="mu-empty">${I('b_close', 48)}<b>काहीतरी चुकलं</b><small>${esc(e.message || '')}</small><button class="mu-btn" onclick="MU.go('home')">होमवर जा</button></div></div>`; }
    v.innerHTML = `<div class="mu-wrap" data-view="${S.view}">${html}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    if (!force) v.scrollTop = st;
    document.body.classList.add('mu-full');
    if (M.after && M.after[S.view]) M.after[S.view](S.arg);
    updUi(true);
  }
  M.render = render;
  M.go = (view, arg) => { const v = document.getElementById('mainView'); S.stack.push([S.view, S.arg, v ? v.scrollTop : 0]); S.view = view; S.arg = arg == null ? null : arg; M.closeSheet(true); render(true); if (v) v.scrollTop = 0; };
  function back() {
    if (!S.stack.length) return false;
    const [vw, arg, st] = S.stack.pop(); S.view = vw; S.arg = arg; render(true);
    const v = document.getElementById('mainView'); if (v) v.scrollTop = st || 0; return true;
  }
  M.back = back;
  M.home = () => { S.stack = []; S.view = 'home'; S.arg = null; render(true); };
  window.muHandleBack = () => {
    if (document.getElementById('muSheet')) { M.closeSheet(); return true; }
    if (document.getElementById('muOverlay')) { document.getElementById('muOverlay').remove(); if (M.onOverlayClose) M.onOverlayClose(); return true; }
    const v = document.querySelector('#mainView .mu-wrap'); if (!v) return false;
    if (S.view !== 'home') { if (!back()) M.home(); return true; }
    return false;
  };
  // खालची शीट
  M.sheet = (title, body, sub) => {
    M.closeSheet(true);
    const d = document.createElement('div'); d.id = 'muSheet'; d.className = 'mu-sheet';
    d.innerHTML = `<div class="mu-sbox" role="dialog" aria-label="${esc(title)}"><div class="mu-handle"></div><div class="mu-sh"><b>${esc(title)}</b><button class="mu-x" onclick="MU.closeSheet()" aria-label="बंद करा">${I('b_close', 30)}</button></div>${sub ? `<small class="mu-ssub">${sub}</small>` : ''}${body}</div>`;
    d.addEventListener('click', (e) => { if (e.target === d) M.closeSheet(); });
    document.body.appendChild(d);
    d.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
  };
  M.closeSheet = () => { const s = document.getElementById('muSheet'); if (s) s.remove(); };
  M.head = (title, sub, ill, right, backTo) => `<div class="mu-top"><button class="mu-back" onclick="MU.back()||MU.home()" aria-label="मागे">${I('b_back', 22)}</button>${ill ? I(ill, 38) : ''}<div class="mu-tt"><h1>${title}</h1>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;
  M.sec = (ill, title, extra) => `<div class="mu-sec">${I(ill, 28)}<b>${title}</b>${extra || ''}</div>`;
  M.all = (onclick, label) => `<button class="mu-all" onclick="${onclick}">${label || 'सर्व पहा'}${I('b_chev', 14)}</button>`;
  M.sw = (on, onclick, label) => `<button class="mu-sw ${on ? 'on' : ''}" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="${esc(label || '')}" onclick="${onclick}"><i></i></button>`;
  M.toggleSet = (k) => { D.set[k] = !D.set[k]; save(); applyAudio(); render(); };
  M.empty = (ill, t, s, btn) => `<div class="mu-empty">${I(ill, 64)}<b>${t}</b>${s ? `<small>${s}</small>` : ''}${btn || ''}</div>`;
  M.loading = () => `<div class="mu-load"><span class="mu-spin"></span>गाणी आणत आहे…</div>`;
  M.err = (key) => `<div class="mu-empty sm">${I('cloud', 48)}<b>इंटरनेटवरून गाणी आणता आली नाहीत</b><small>नेट चालू आहे का ते पाहा</small><button class="mu-btn" onclick="MU.retry('${key}')">${I('b_repeat', 20)}पुन्हा प्रयत्न</button></div>`;

  // गाण्याची ओळ (यादीत)
  const TR = {}; // id → track (onclick साठी)
  M.reg = (t) => { TR[t.id] = t; return t.id; };
  M.t = (id) => TR[id] || (cur && cur.id === id ? cur : null) || Q.list.find((x) => x.id === id) || D.liked[id] || (D.offline[id] && D.offline[id].t) || M.LOC.find((x) => x.id === id) || D.recent.find((x) => x.id === id);
  M.LISTS = {};
  M.regList = (key, list) => { M.LISTS[key] = list; list.forEach(M.reg); return key; };
  M.row = (t, listKey, opts) => {
    opts = opts || {}; M.reg(t);
    const on = cur && cur.id === t.id; const pl = on && !el.paused;
    const right = opts.right != null ? opts.right : (on ? `<button class="mu-ib" data-mu-pp="w" data-s="44" onclick="event.stopPropagation();MU.toggle()" aria-label="${pl ? 'थांबवा' : 'वाजवा'}">${I(pl ? 'b_pausew' : 'b_playw', 44)}</button>${I('b_wave', 22)}`
      : `${t.dur && !opts.noDur ? `<span class="mu-dur">${fmt(t.dur)}</span>` : ''}${M.isOff(t) && !opts.noOff ? `<span class="mu-offb">${I('b_download', 14)}ऑफलाइन</span>` : ''}<button class="mu-ib" onclick="event.stopPropagation();MU.like(MU.t('${jsq(t.id)}'))" aria-label="आवडलं">${I(M.isLiked(t) ? 'b_heart' : 'b_heartoff', 24)}</button>`);
    return `<div class="mu-row ${on ? 'on' : ''} ${opts.cls || ''}" onclick="MU.playFrom('${jsq(listKey || '')}','${jsq(t.id)}')"><img class="mu-cv" src="${esc(cover(t))}" alt="" loading="lazy"><div class="mu-rt"><b>${opts.mark ? opts.mark(t.title) : esc(t.title)}</b><small>${esc(opts.sub ? opts.sub(t) : [t.artist, M.gName(t.g)].filter(Boolean).join(' • ') || 'टिटवी म्युझिक')}</small></div>${right}<button class="mu-ib sm" onclick="event.stopPropagation();MU.menu('${jsq(t.id)}','${jsq(listKey || '')}')" aria-label="पर्याय">${I('b_more', 24)}</button></div>`;
  };
  M.gName = (g) => (M.GEN[g] && M.GEN[g].t) || (M.MOODS[g] && M.MOODS[g].t) || (g === 'phone' ? 'फोनमधील' : '');
  M.playFrom = (key, id) => { const list = M.LISTS[key] || [M.t(id)].filter(Boolean); const t = list.find((x) => x.id === id) || M.t(id); if (!t) return; if (cur && cur.id === id) { M.go('player'); return; } play(t, list); };
  M.menu = (id, key) => {
    const t = M.t(id); if (!t) return;
    const pl = S.view === 'list' && S.arg && S.arg.k === 'pl' ? M.pl(S.arg.id) : null;
    const item = (ill, label, fn, cls) => `<button class="mu-mi ${cls || ''}" onclick="${fn}">${I(ill, 32)}<span>${label}</span></button>`;
    M.sheet(t.title, `<div class="mu-menu">
      ${item('b_next', 'पुढे वाजवा', `MU.playNext(MU.t('${jsq(id)}'))`)}
      ${item('m_queue', 'रांगेत जोडा', `MU.addQueue(MU.t('${jsq(id)}'))`)}
      ${item('m_playlist', 'प्लेलिस्टमध्ये जोडा', `MU.plPick('${jsq(id)}')`)}
      ${item(M.isLiked(t) ? 'b_heart' : 'b_heartoff', M.isLiked(t) ? 'आवडलेल्यांतून काढा' : 'आवडलं', `MU.like(MU.t('${jsq(id)}'));MU.closeSheet()`)}
      ${t.kind === 'loc' || t.kind === 'yt' ? '' : M.isOff(t) ? item('b_trash', 'ऑफलाइन काढा', `MU.undownload(MU.t('${jsq(id)}'));MU.closeSheet()`) : item('b_download', 'ऑफलाइन ठेवा', `MU.closeSheet();MU.download(MU.t('${jsq(id)}'))`)}
      ${t.kind === 'yt' ? item('b_globe', 'YouTube वर उघडा', `MU.closeSheet();MU.openUrl('https://www.youtube.com/watch?v=${esc(t.yt || '')}')`) : item('m_trim', 'क्लिप, स्टेटस / रिंगटोन', `MU.closeSheet();MU.openTrim('${jsq(id)}')`)}
      ${item('chat', 'चॅटमध्ये पाठवा', `MU.shareTo('${jsq(id)}',0)`)}
      ${item('m_lyrics', 'लिरिक्स पाहा', `MU.closeSheet();MU.play(MU.t('${jsq(id)}'));MU.go('lyrics')`)}
      ${pl ? item('b_close', 'या प्लेलिस्टमधून काढा', `MU.removeFromPl('${pl.id}','${jsq(id)}');MU.closeSheet()`) : ''}
      ${t.kind === 'loc' ? item('b_trash', 'टिटवीमधून काढा', `MU.closeSheet();MU.delLocal('${jsq(id)}')`, 'red') : ''}
    </div>`, esc(t.artist || ''));
  };
  M.plPick = (id) => {
    const t = M.t(id);
    M.sheet('प्लेलिस्टमध्ये जोडा', `<div class="mu-menu">${D.playlists.map((p) => `<button class="mu-mi" onclick="MU.addToPl('${p.id}',MU.t('${jsq(id)}'))"><span class="mu-plic c-${p.col}">${I(p.ill, 30)}</span><span>${esc(p.name)}<small>${MR(p.tracks.length)} गाणी</small></span></button>`).join('')}
      <button class="mu-mi" onclick="MU.closeSheet();MU.newPlaylist(MU.t('${jsq(id)}'))">${I('b_plus', 32)}<span>नवीन प्लेलिस्ट</span></button></div>`, esc((t && t.title) || ''));
  };
  // चॅटमध्ये पाठवा
  M.shareTo = (id, at, extra) => {
    const t = M.t(id) || cur; if (!t) return;
    const chats = (window.titviChatList && window.titviChatList()) || [];
    if (!chats.length) { toast('आधी एखादी चॅट सुरू करा'); return; }
    M.sheet('कोणाला पाठवायचं?', `<div class="mu-menu">${chats.slice(0, 30).map((c) => `<button class="mu-mi" onclick="MU.sendSong('${jsq(c.id)}','${jsq(t.id)}',${+at || 0},${extra ? `'${jsq(extra)}'` : 'null'})"><span class="mu-av">${esc((c.name || '?').slice(0, 2))}</span><span>${esc(c.name)}</span></button>`).join('')}</div>`, esc(t.title) + (at ? ' • ' + fmt(at) + ' पासून' : ''));
  };
  M.sendSong = (chatId, id, at, extra) => {
    const t = M.t(id) || cur; if (!t || !window.addChatAttachmentTo) return;
    const together = extra === 'together';
    const msg = { type: 'song', song: slim(t), at2: at || 0, ts: Date.now(), text: together ? 'एकत्र ऐकूया? 🎧' : (extra || '') };
    if (together) msg.together = 1;
    window.addChatAttachmentTo(chatId, msg);
    M.closeSheet(); toast('पाठवलं ✓');
  };
  M.cardHtml = (m) => {
    const t = m.song || {}; const at = m.at2 != null ? +m.at2 || 0 : +m.at < 1e6 ? +m.at || 0 : 0;
    const data = esc(encodeURIComponent(JSON.stringify({ t, at, ts: m.ts || 0, tg: m.together ? 1 : 0 })));
    return `<div class="mu-chatcard ${m.together ? 'tg' : ''}" data-song="${data}" onclick="event.stopPropagation();MU.playSharedEl(this)">
      <img src="${esc(cover(t))}" alt=""><span class="mu-ccshade"></span>
      <span class="mu-cct"><b>${esc(t.title || 'गाणं')}</b><small>${esc(t.artist || 'टिटवी म्युझिक')}</small></span>
      ${m.together ? `<span class="mu-ccchip">${I('m_groupl', 16)}सामील व्हा</span>` : at ? `<span class="mu-ccchip">${I('b_clock', 16)}${fmt(at)} पासून ऐका</span>` : `<span class="mu-ccchip">${I('b_note', 16)}टिटवी म्युझिक</span>`}
      <span class="mu-ccplay">${I('b_playw', 40)}</span></div>`;
  };
  M.playSharedEl = (node) => {
    try {
      const o = JSON.parse(decodeURIComponent(node.dataset.song || ''));
      const t = o.t; if (!t || !t.id) return;
      if (t.kind === 'loc' && !M.LOC.some((x) => x.id === t.id)) { toast('हे गाणं फक्त पाठवणाऱ्याच्या फोनमध्ये आहे'); return; }
      let at = +o.at || 0;
      if (o.tg && o.ts) at += Math.max(0, (Date.now() - o.ts) / 1000);
      if (t.dur && at > t.dur - 5) at = 0;
      if (window.openTab) window.openTab('music');
      setTimeout(() => { play(t, [t], at); M.go('player'); }, 60);
    } catch (e) { toast('गाणं उघडता आलं नाही'); }
  };
  // चॅटमध्ये गाण्याचं कार्ड दाखवा
  const oldMedia = window.titviMsgMedia; const oldPrev = window.titviMsgPreview;
  window.titviMsgMedia = (m) => (m && m.type === 'song' ? M.cardHtml(m) : oldMedia ? oldMedia(m) : '');
  window.titviMsgPreview = (m) => (m && m.type === 'song' ? '🎵 ' + ((m.song && m.song.title) || 'गाणं') : oldPrev ? oldPrev(m) : (m && m.text) || '');

  // ---------- मिनी प्लेअर ----------
  M.miniHtml = () => {
    if (!cur) return '';
    const d = el.duration || cur.dur || 0;
    return `<div class="mu-mini" onclick="MU.go('player')"><div class="mu-minirow"><img src="${esc(cover(cur))}" alt=""><span class="mu-minit"><b>${esc(cur.title)}</b><small>${esc(cur.artist || 'टिटवी म्युझिक')}</small></span>
      <button class="mu-ib" onclick="event.stopPropagation();MU.like(MU.cur())" aria-label="आवडलं">${I(M.isLiked(cur) ? 'b_heart' : 'b_heartoff', 24)}</button>
      <button class="mu-ib" data-mu-pp="c" data-s="48" onclick="event.stopPropagation();MU.toggle()" aria-label="${el.paused ? 'वाजवा' : 'थांबवा'}">${I(el.paused ? 'b_play' : 'b_pause', 48)}</button>
      <button class="mu-ib" onclick="event.stopPropagation();MU.next(1)" aria-label="पुढचं गाणं">${I('b_next', 24)}</button></div>
      <i class="mu-minibar"><i data-mu-prog style="width:${d ? (el.currentTime / d) * 100 : 0}%"></i></i></div>`;
  };
  function renderMini() {
    let n = document.getElementById('miniMusic');
    if (!cur) { if (n) n.remove(); document.body.classList.remove('has-mini-music'); return; }
    if (!n) { n = document.createElement('div'); n.id = 'miniMusic'; document.body.appendChild(n); }
    n.className = 'mu-gmini';
    document.body.classList.add('has-mini-music');
    n.innerHTML = `<div class="mu-minirow"><img src="${esc(cover(cur))}" alt="" onclick="MU.openPlayer()"><span class="mu-minit" onclick="MU.openPlayer()"><small class="mu-brand">${I('b_note', 13)}टिटवी म्युझिक</small><b>${esc(cur.title)}</b></span>
      <button class="mu-ib" data-mu-pp="w" data-s="42" onclick="MU.toggle()" aria-label="${el.paused ? 'वाजवा' : 'थांबवा'}">${I(el.paused ? 'b_playw' : 'b_pausew', 42)}</button>
      <button class="mu-ib" onclick="MU.next(1)" aria-label="पुढचं गाणं">${I('b_next', 22)}</button>
      <button class="mu-ib" onclick="MU.stop()" aria-label="बंद करा">${I('b_close', 24)}</button></div><i class="mu-minibar"><i data-mu-prog></i></i>`;
    updUi();
  }
  M.renderMini = renderMini;
  M.openPlayer = () => { if (window.openTab) window.openTab('music'); setTimeout(() => M.go('player'), 30); };

  // ---------- होम ----------
  M.openCat = (kind, key) => {
    const map = { gen: M.GEN, mood: M.MOODS, inst: M.INST, time: M.TIMES, fest: M.FEST, lang: M.LANGS, work: M.WORK };
    const c = (map[kind] || {})[key]; if (!c) return;
    M.go('list', { k: 'q', q: c.q, t: c.name || c.t, s: c.s || c.en || '', img: c.img, g: kind === 'gen' || kind === 'mood' ? key : '' });
  };
  M.playCat = async (kind, key) => {
    const map = { gen: M.GEN, mood: M.MOODS, time: M.TIMES, fest: M.FEST, work: M.WORK };
    const c = (map[kind] || {})[key]; if (!c) return;
    toast('गाणी आणत आहे…');
    try { const l = await M.fetchQ(c.q, kind === 'gen' || kind === 'mood' ? key : ''); if (l.length) play(l[0], l); else toast('गाणी सापडली नाहीत'); } catch (e) { toast('इंटरनेट चालू आहे का ते पाहा'); }
  };
  V.home = () => {
    const tk = timeKey(); const T = M.TIMES[tk];
    const trend = M.need('trend', M.fetchTrend);
    const m = new Date().getMonth();
    const fest = Object.entries(M.FEST).sort((a, b) => (b[1].m.includes(m) ? 1 : 0) - (a[1].m.includes(m) ? 1 : 0));
    const recent = D.recent.slice(0, 4);
    const picks = recent.length >= 3 ? recent : (trend || []).slice(3, 7);
    const gCard = (k) => { const g = M.GEN[k]; return `<button class="mu-g g-${k} ${g.dark ? 'dk' : ''}" onclick="MU.openCat('gen','${k}')"><img src="${IMG}${g.img}.webp" alt=""><span class="mu-gt"><b>${g.t}</b><small>${window.getAppLang && window.getAppLang() === 'en' ? '' : g.en}</small></span><span class="mu-gs">${g.s}</span><span class="mu-garr">${I('b_chev', 15)}</span></button>`; };
    return `<div class="mu-pg mu-home">
      <div class="mu-top"><button class="mu-back" onclick="openTab('chats')" aria-label="टिटवी होम">${I('b_back', 22)}</button><img class="mu-logo" src="${window.titviLogo()}" data-tlogo alt="टिटवी" onerror="this.style.display='none'"><div class="mu-tt"><h1>टिटवी <span class="mu-grad">म्युझिक</span></h1><small>तुमचा आवाज, तुमची शैली</small></div>
        ${M.dots ? M.dots() : ''}</div>
      <div class="mu-srow"><button class="mu-sbar" onclick="MU.go('search')">${I('b_search', 26)}<span>गाणं, गायक किंवा ओळ शोधा…</span><span class="mu-smic" onclick="event.stopPropagation();MU.go('search',{voice:1})">${I('mic', 28)}</span></button></div>
      ${D.set.autoMood && !(M.abroad && M.abroad()) ? `<div class="mu-auto"><span>${I(T.img, 66)}</span><div><em>आपोआप • वेळेनुसार</em><b>${T.name}</b><small>${T.s}</small></div><button class="mu-ib" onclick="MU.playCat('time','${tk}')" aria-label="${T.name} वाजवा">${I('b_play', 58)}</button></div>` : ''}
      ${M.ytHome ? M.ytHome() : ''}
      ${M.abroad && M.abroad() ? '' : M.sec('m_kandil', 'गाण्यांचे प्रकार', M.all("MU.go('moods')")) + `<div class="mu-ggrid">${Object.keys(M.GEN).map(gCard).join('')}</div>`}
      ${M.sec('flame', 'जगात ट्रेंडिंग', M.all("MU.go('list',{k:'trend'})"))}
      ${trend == null ? M.loading() : M.ERR.trend ? M.err('trend') : `<div class="mu-trend">${M.regList('trend', trend) && trend.slice(0, 3).map((t, i) => `<button class="mu-tc ${i ? '' : 'big'}" onclick="MU.playFrom('trend','${jsq(t.id)}')"><img src="${esc(cover(t))}" alt=""><span class="mu-tshade"></span>${i ? '' : `<span class="mu-tbadge">${I('flame', 16)}#१ ट्रेंडिंग</span>`}<span class="mu-tt2"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></span>${i ? '' : `<span class="mu-tplay">${I('b_playw', 52)}</span>`}</button>`).join('')}</div><div class="mu-dots"><i class="on"></i><i></i><i></i><i></i></div>`}
      ${M.abroad && M.abroad() ? '' : M.sec('cal', 'सणांचं संगीत <span class="mu-new">नवीन</span>', M.all("MU.go('moods')", 'सर्व')) + `
      <div class="mu-fest">${fest.map(([k, f]) => `<button class="mu-fc f-${k}" onclick="MU.openCat('fest','${k}')">${I(f.img, 58)}<b>${f.t}</b><small>${f.s}</small></button>`).join('')}</div>
      <div class="mu-hint">सण जवळ आला की त्याची प्लेलिस्ट आपोआप वर येते</div>`}
      ${picks.length ? M.sec('m_lotus', recent.length >= 3 ? 'अलीकडे ऐकलेली' : 'तुमच्यासाठी निवडलेली', M.all(recent.length >= 3 ? "MU.go('list',{k:'recent'})" : "MU.go('list',{k:'trend'})")) + `<div class="mu-list">${M.regList('picks', picks) && picks.map((t) => M.row(t, 'picks')).join('')}</div>` : ''}
      ${M.miniHtml()}
    </div>`;
  };

  // ---------- मूड व शैली ----------
  S.mood = 'bhakti'; S.inst = {};
  M.pickMood = (k) => { S.mood = S.mood === k ? '' : k; render(); };
  M.pickInst = (k) => { S.inst[k] = !S.inst[k]; render(); };
  M.moodGo = () => {
    const parts = []; const names = [];
    if (S.mood) { parts.push(M.MOODS[S.mood].q); names.push(M.MOODS[S.mood].t); }
    Object.keys(S.inst).filter((k) => S.inst[k]).forEach((k) => { parts.push(M.INST[k].q); names.push(M.INST[k].t); });
    if (!parts.length) { toast('मूड किंवा वाद्य निवडा'); return; }
    M.go('list', { k: 'q', q: parts.join(' '), t: names.join(' + '), s: 'मूड व वाद्यानुसार', img: S.mood ? M.MOODS[S.mood].img : M.INST[Object.keys(S.inst).find((k) => S.inst[k])].img, g: S.mood || '' });
  };
  V.moods = () => {
    const tk = timeKey();
    const inst = Object.keys(S.inst).filter((k) => S.inst[k]);
    const label = [S.mood ? M.MOODS[S.mood].t : ''].concat(inst.map((k) => M.INST[k].t)).filter(Boolean).join(' + ');
    return `<div class="mu-pg">
      ${M.head('मूड व शैली', 'मूड + वाद्य निवडा, गाणी तयार', 'm_lotus', `<button class="mu-gb" onclick="MU.go('search')" aria-label="शोधा">${I('b_search', 26)}</button>`)}
      <div class="mu-lab">मूड निवडा</div>
      <div class="mu-moods">${Object.entries(M.MOODS).map(([k, m]) => `<button class="mu-mood md-${k} ${S.mood === k ? 'on' : ''}" aria-pressed="${S.mood === k}" onclick="MU.pickMood('${k}')">${m.crop ? `<img class="crop" src="${IMG}${m.img}.webp" alt="">` : I(m.img, 58)}<b>${m.t}</b>${S.mood === k ? `<span class="mu-ck">${I('b_check', 26)}</span>` : ''}</button>`).join('')}</div>
      <div class="mu-lab row"><b>वाद्यानुसार</b><small>एक किंवा जास्त निवडा</small></div>
      <div class="mu-inst">${Object.entries(M.INST).map(([k, m]) => `<button class="${S.inst[k] ? 'on' : ''}" aria-pressed="${!!S.inst[k]}" onclick="MU.pickInst('${k}')"><span class="${m.crop ? 'crop' : ''}">${m.crop ? `<img src="${IMG}${m.img}.webp" alt="">` : I(m.img, 44)}</span><small>${m.t}</small></button>`).join('')}</div>
      <div class="mu-lab row"><b>ऑटो-मूड (वेळेनुसार)</b>${M.sw(D.set.autoMood, "MU.toggleSet('autoMood')", 'ऑटो-मूड')}</div>
      <div class="mu-times">${Object.entries(M.TIMES).map(([k, t]) => `<button class="${k === tk ? 'on' : ''}" onclick="MU.openCat('time','${k}')">${I(t.img, 46)}<b>${t.t}</b><small>${t.s}</small>${k === tk ? '<em>आता</em>' : ''}</button>`).join('')}</div>
      <div class="mu-lab">कामानुसार</div>
      <div class="mu-chips wrap">${Object.entries(M.WORK).map(([k, w]) => `<button class="mu-chip img" onclick="MU.openCat('work','${k}')">${I(w.img, 30)}${w.t}</button>`).join('')}</div>
      <div class="mu-lab">सणांचं संगीत</div>
      <div class="mu-chips wrap">${Object.entries(M.FEST).map(([k, f]) => `<button class="mu-chip img" onclick="MU.openCat('fest','${k}')">${I(f.img, 30)}${f.t}</button>`).join('')}</div>
      <div class="mu-fixbot"><button class="mu-cta" onclick="MU.moodGo()">${I('b_playw', 36)}${label ? esc(label) + ' • गाणी ऐका' : 'मूड किंवा वाद्य निवडा'}</button></div>
    </div>`;
  };

  // ---------- प्लेलिस्ट / यादी ----------
  S.sort = 'pop';
  const listData = (a) => {
    if (!a) return [];
    if (a.k === 'trend') return M.need('trend', M.fetchTrend);
    if (a.k === 'q') return M.need('q:' + a.q, () => M.fetchQ(a.q, a.g));
    if (a.k === 'pl') { const p = M.pl(a.id); return p ? p.tracks : []; }
    if (a.k === 'liked') return M.likedList();
    if (a.k === 'recent') return D.recent;
    if (a.k === 'offline') return Object.values(D.offline).sort((x, y) => y.at - x.at).map((o) => o.t);
    if (a.k === 'local') return M.LOC;
    return [];
  };
  M.listData = listData;
  const listMeta = (a) => {
    if (a.k === 'trend') return { t: 'ट्रेंडिंग', t2: 'आताची गाणी', s: 'टॉप गाणी • नवीन • सदाबहार', hero: 'hero_stage' };
    if (a.k === 'pl') { const p = M.pl(a.id) || {}; return { t: p.name || 'प्लेलिस्ट', t2: '', s: p.note || 'माझी प्लेलिस्ट', ill: p.ill, col: p.col }; }
    if (a.k === 'liked') return { t: 'आवडती गाणी', s: 'तुम्ही हृदय दिलेली गाणी', ill: 'b_heart', col: 'pink' };
    if (a.k === 'recent') return { t: 'अलीकडे ऐकलेली', s: 'शेवटची ४० गाणी', ill: 'b_clock', col: 'sky' };
    if (a.k === 'offline') return { t: 'ऑफलाइन गाणी', s: 'इंटरनेटशिवाय वाजतात', ill: 'm_offline', col: 'green' };
    if (a.k === 'local') return { t: 'फोनमधील गाणी', s: 'तुमच्या फोनमधून जोडलेली', ill: 'm_phone', col: 'violet' };
    const isG = M.GEN[a.g];
    return { t: a.t, t2: '', s: a.s, ill: a.img, crop: /^g_/.test(a.img || ''), hero: isG ? '' : '' };
  };
  M.sortCycle = () => { S.sort = { pop: 'name', name: 'len', len: 'pop' }[S.sort]; render(); };
  M.plAction = (what) => {
    const a = S.arg; const l = (listData(a) || []).slice(); if (!l.length) { toast('यादीत गाणी नाहीत'); return; }
    if (what === 'play') M.playList(sorted(l), 0);
    if (what === 'shuffle') M.playList(l, 0, true);
    if (what === 'save') {
      if (a.k === 'pl') { M.renamePl(a.id); return; }
      const m = listMeta(a); const p = { id: 'p_' + Date.now(), name: (m.t + (m.t2 ? ' ' + m.t2 : '')).slice(0, 40), ill: 'm_playlist', col: 'pink', note: m.s || '', tracks: l.slice(0, 60).map(slim) };
      D.playlists.push(p); save(); toast('माझ्या प्लेलिस्टमध्ये जतन केली ✓');
    }
    if (what === 'dl') { const todo = l.filter((t) => t.aid && !M.isOff(t)).slice(0, 25); if (!todo.length) { toast('सगळी गाणी आधीच ऑफलाइन आहेत'); return; } toast(MR(todo.length) + ' गाणी ऑफलाइन ठेवत आहे…'); todo.forEach((t, i) => setTimeout(() => M.download(t, true).then(() => { if (i === todo.length - 1) { toast('ऑफलाइन ठेवली ✓'); render(); } }), i * 2500)); }
  };
  const sorted = (l) => S.sort === 'name' ? l.slice().sort((a, b) => (a.title || '').localeCompare(b.title || '')) : S.sort === 'len' ? l.slice().sort((a, b) => (a.dur || 0) - (b.dur || 0)) : l;
  V.list = (a) => {
    a = a || { k: 'trend' };
    const raw = listData(a); const m = listMeta(a);
    const key = 'L:' + JSON.stringify(a);
    const l = raw ? sorted(raw) : null;
    const total = (l || []).reduce((s, t) => s + (t.dur || 0), 0);
    const heroImg = m.hero ? `<img class="mu-heroimg" src="${IMG}${m.hero}.webp" alt="">` : m.crop ? `<img class="mu-heroimg crop" src="${IMG}${m.ill}.webp" alt="">` : `<span class="mu-heroill c-${m.col || 'violet'}">${I(m.ill || 'm_playlist', 150)}</span>`;
    const isPl = a.k === 'pl';
    return `<div class="mu-pg mu-plpg">
      <div class="mu-hero">${heroImg}<span class="mu-heroshade"></span></div>
      <div class="mu-top over"><button class="mu-back" onclick="MU.back()||MU.home()" aria-label="मागे">${I('b_back', 22)}</button><span style="flex:1"></span><span class="mu-pillbtns"><button class="mu-ib" onclick="MU.go('search')" aria-label="शोधा">${I('b_search', 26)}</button><button class="mu-ib" onclick="MU.plMenu()" aria-label="पर्याय">${I('b_more', 26)}</button></span></div>
      <div class="mu-plhead"><span class="mu-plbadge">${I('flame', 16)}${isPl ? 'माझी प्लेलिस्ट' : 'प्लेलिस्ट'}</span><h1>${esc(m.t)}</h1>${m.t2 ? `<div class="mu-plh2">${esc(m.t2)}</div>` : ''}<p>${esc(m.s || '')}</p>
        <div class="mu-plmeta">${I('b_note', 20)}${l ? MR(l.length) + ' गाणी' : '…'}${total ? ` • ${I('b_clock', 20)}${MR(Math.floor(total / 3600) ? Math.floor(total / 3600) + ' ता. ' : '')}${MR(Math.round((total % 3600) / 60))} मि.` : ''}</div></div>
      <div class="mu-plbtns"><button class="mu-playall" onclick="MU.plAction('play')">${I('b_playw', 36)}सर्व वाजवा</button><button class="mu-cb" onclick="MU.plAction('save')" aria-label="${isPl ? 'नाव बदला' : 'माझ्या प्लेलिस्टमध्ये जतन'}">${I(isPl ? 'b_edit' : 'b_heartoff', 28)}</button><button class="mu-cb" onclick="MU.plAction('dl')" aria-label="ऑफलाइन ठेवा">${I('b_download', 32)}</button><button class="mu-cb" onclick="MU.plAction('shuffle')" aria-label="मिसळून वाजवा">${I('b_shuffle', 28)}</button></div>
      ${M.sec('flame', 'या प्लेलिस्टमधील गाणी', `<button class="mu-sortb" onclick="MU.sortCycle()">${I('b_star', 18)}${{ pop: 'लोकप्रिय', name: 'नावानुसार', len: 'लांबीनुसार' }[S.sort]}</button>`)}
      ${l == null ? M.loading() : M.ERR['q:' + a.q] || (a.k === 'trend' && M.ERR.trend) ? M.err(a.k === 'trend' ? 'trend' : 'q:' + a.q) : !l.length ? M.empty(m.ill || 'm_playlist', isPl ? 'प्लेलिस्ट रिकामी आहे' : 'गाणी सापडली नाहीत', isPl ? 'गाण्याच्या ⋯ मेनूतून “प्लेलिस्टमध्ये जोडा” निवडा' : 'दुसरा मूड किंवा शब्द वापरून पाहा', `<button class="mu-btn" onclick="MU.go('search')">${I('b_search', 22)}गाणी शोधा</button>`) : `<div class="mu-cards">${M.regList(key, l) && l.map((t) => M.row(t, key, { cls: 'card' })).join('')}</div>`}
      ${M.miniHtml()}
    </div>`;
  };
  M.plMenu = () => {
    const a = S.arg || {}; const isPl = a.k === 'pl';
    const item = (ill, label, fn, cls) => `<button class="mu-mi ${cls || ''}" onclick="${fn}">${I(ill, 32)}<span>${label}</span></button>`;
    M.sheet('प्लेलिस्ट', `<div class="mu-menu">${item('b_playw', 'सर्व वाजवा', "MU.closeSheet();MU.plAction('play')")}${item('b_shuffle', 'मिसळून वाजवा', "MU.closeSheet();MU.plAction('shuffle')")}${item('b_download', 'सगळी ऑफलाइन ठेवा', "MU.closeSheet();MU.plAction('dl')")}
      ${isPl ? item('b_edit', 'नाव बदला', `MU.renamePl('${a.id}')`) + item('b_trash', 'प्लेलिस्ट काढा', `MU.delPl('${a.id}')`, 'red') : item('m_playlist', 'माझ्या प्लेलिस्टमध्ये जतन', "MU.closeSheet();MU.plAction('save')")}</div>`);
  };

  // ---------- शोध ----------
  S.sq = ''; S.smode = 'name'; S.ssrc = 'all'; S.sres = null;
  let sT = null, sSeq = 0;
  M.sInput = (v) => { S.sq = v; clearTimeout(sT); sT = setTimeout(() => { M.sRun(); sT = setTimeout(() => { if (S.view === 'search' && S.sq.trim().length > 3 && (S.ssrc === 'all' || S.ssrc === 'online') && M.ytGo) M.ytGo(S.sq, 1); }, 1300); }, 450); };
  M.sMode = (m) => { S.smode = m; if (m === 'voice') { M.voice(); return; } render(); setTimeout(() => { const i = document.getElementById('muQ'); if (i) i.focus(); }, 30); if (S.sq) M.sRun(); };
  M.sSrc = (s) => { S.ssrc = s; M.sRun(true); };
  M.sClear = () => { S.sq = ''; S.sres = null; render(); setTimeout(() => { const i = document.getElementById('muQ'); if (i) i.focus(); }, 30); };
  M.sRecent = (q) => { S.sq = q; render(); M.sRun(); if (M.ytGo) M.ytGo(q, 1); };
  M.sDelRecent = (q) => { D.searches = D.searches.filter((x) => x !== q); save(); render(); };
  M.sRun = async (rerender) => {
    const q = S.sq.trim(); const seq = ++sSeq;
    if (!q) { S.sres = null; paintRes(); return; }
    const low = q.toLowerCase();
    const has = (t) => ((t.title || '') + ' ' + (t.artist || '') + ' ' + (t.album || '')).toLowerCase().includes(low);
    const loc = S.ssrc === 'all' || S.ssrc === 'phone' ? M.LOC.filter(has) : [];
    const off = S.ssrc === 'all' || S.ssrc === 'offline' ? Object.values(D.offline).map((o) => o.t).filter(has) : [];
    S.sres = { q, songs: loc.concat(off), line: [], pls: [], users: [], busy: true };
    paintRes();
    if (q.length > 1 && !D.searches.includes(q)) { D.searches = [q].concat(D.searches).slice(0, 8); save(); }
    const jobs = [];
    if ((S.ssrc === 'all' || S.ssrc === 'online') && S.smode !== 'line') jobs.push(M.fetchQ(q, '', 1).then((l) => { if (seq === sSeq) S.sres.songs = S.sres.songs.concat(l.filter((t) => !S.sres.songs.some((x) => x.id === t.id))); }).catch(() => { if (seq === sSeq) S.sres.err = 1; }));
    if ((S.ssrc === 'all' || S.ssrc === 'online') && S.smode === 'name') jobs.push(Promise.all([M.fetchPlaylists(q), M.fetchUsers(q)]).then(([p, u]) => { if (seq === sSeq) { S.sres.pls = p; S.sres.users = u; } }));
    await Promise.all(jobs);
    if (seq !== sSeq) return;
    S.sres.busy = false; paintRes();
  };
  M.lineFind = async (title, artist) => { S.sq = title + (artist ? ' ' + artist : ''); S.smode = 'name'; render(); M.sRun(); };
  M.openAuPl = async (id, name) => {
    toast('प्लेलिस्ट उघडत आहे…');
    try { const l = (await au('playlists/' + encodeURIComponent(id) + '/tracks', {})).filter((t) => t.is_streamable !== false).map(mapT('')); CACHE['n:q:pl_' + id] = { v: l }; M.go('list', { k: 'q', q: 'pl_' + id, t: name, s: 'Audius प्लेलिस्ट', img: 'm_playlist' }); } catch (e) { toast('प्लेलिस्ट उघडता आली नाही'); }
  };
  M.openUser = async (id, name) => {
    try { const l = (await au('users/' + encodeURIComponent(id) + '/tracks', { limit: 40 })).filter((t) => t.is_streamable !== false).map(mapT('')); CACHE['n:q:u_' + id] = { v: l }; M.go('list', { k: 'q', q: 'u_' + id, t: name, s: 'कलाकार', img: 'group' }); } catch (e) { toast('कलाकाराची गाणी आणता आली नाहीत'); }
  };
  function paintRes() {
    const box = document.getElementById('muRes'); if (!box) return;
    box.innerHTML = resHtml(); box.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    updUi(true);
  }
  M.sPaint = paintRes;
  // हळू इंटरनेटवर बटणांची चित्रं आधीच आणून ठेवतो; एखादं आलं नाही तर पुन्हा मागवतो
  ['b_star', 'm_phone', 'b_globe', 'b_download', 'b_search', 'b_note', 'mic', 'b_close', 'b_back'].forEach((n) => { new Image().src = IMG + n + '.webp'; });
  document.addEventListener('error', (e) => { const i = e.target; if (!i || i.tagName !== 'IMG' || !i.classList.contains('mu-i') || (+i.dataset.rt || 0) > 2) return; const n = i.dataset.rt = (+i.dataset.rt || 0) + 1, u = i.src.split('?')[0]; setTimeout(() => { i.src = u + '?r=' + n; }, n * 1500); }, true);
  const mark = (q) => (s) => { const i = s.toLowerCase().indexOf(q.toLowerCase()); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); };
  function resHtml() {
    const R = S.sres;
    if (!R) {
      return `${D.searches.length ? M.sec('b_clock', 'अलीकडचे शोध') + `<div class="mu-chips wrap">${D.searches.map((q) => `<span class="mu-rchip"><button class="mu-rq" onclick="MU.sRecent('${jsq(q)}')">${esc(q)}</button><button class="mu-ib xs" onclick="MU.sDelRecent('${jsq(q)}')" aria-label="${esc(q)} काढा">${I('b_close', 20)}</button></span>`).join('')}</div>` : ''}
        ${M.sec('b_star', 'लोकप्रिय शोध')}<div class="mu-chips wrap">${['लावणी', 'अभंग', 'लो-फाय अभ्यास', 'कोळीगीत', 'गणपती आरती', 'पावसाची गाणी'].map((q) => `<button class="mu-chip" onclick="MU.sRecent('${q}')">${q}</button>`).join('')}</div>
        <div class="mu-voicetip">${I('mic', 46)}<span><b>बोलून सांगा</b><small>“पावसाची गाणी लाव” किंवा “अभंग वाजव”</small></span><span class="mu-new">नवीन</span></div>`;
    }
    const mk = mark(R.q);
    let h = '', yt = M.ytSearch && S.ssrc !== 'phone' && S.ssrc !== 'offline' ? M.ytSearch(R.q) : '';
    if (R.songs.length) h += M.sec('b_note', 'गाणी') + `<div class="mu-list">${M.regList('srch', R.songs) && R.songs.slice(0, 20).map((t) => M.row(t, 'srch', { mark: mk })).join('')}</div>`;
    if (R.line.length) h += M.sec('m_lyrics', 'ओळीत सापडलं') + R.line.map((x) => `<button class="mu-linehit" onclick="MU.lineFind('${jsq(x.title)}','${jsq(x.artist)}')">${I('m_lyrics', 40)}<span><span class="q">“${x.prev ? esc(x.prev) + ' ' : ''}${mk(x.line)}…”</span><small>${esc(x.title)} • ${esc(x.artist)}</small></span>${I('b_chev', 18)}</button>`).join('');
    if (R.pls.length || R.users.length) h += M.sec('b_star', 'प्लेलिस्ट व कलाकार') + `<div class="mu-hscroll">${R.pls.map((p) => `<button class="mu-hcard" onclick="MU.openAuPl('${jsq(p.id)}','${jsq(p.playlist_name)}')">${p.artwork && p.artwork['150x150'] ? `<img src="${esc(p.artwork['150x150'])}" alt="">` : `<span class="mu-hill c-pink">${I('m_playlist', 60)}</span>`}<b>${esc(p.playlist_name)}</b><small>प्लेलिस्ट • ${MR(p.track_count || 0)} गाणी</small></button>`).join('')}${R.users.map((u) => `<button class="mu-hcard" onclick="MU.openUser('${jsq(u.id)}','${jsq(u.name)}')">${u.profile_picture && u.profile_picture['150x150'] ? `<img class="round" src="${esc(u.profile_picture['150x150'])}" alt="">` : `<span class="mu-hill c-green">${I('group', 60)}</span>`}<b>${esc(u.name)}</b><small>कलाकार • ${MR(u.track_count || 0)} गाणी</small></button>`).join('')}</div>`;
    if (R.busy && !/mu-load/.test(yt)) h += M.loading();
    else if (!h && !yt) h = R.err ? M.err('srch') : M.empty('b_search', `"${esc(R.q)}" सापडलं नाही`, 'दुसरा शब्द किंवा इंग्रजी नाव वापरून पाहा');
    return yt + h;
  }
  V.search = (a) => {
    if (a && a.voice) { S.arg = null; setTimeout(() => M.voice(), 200); }
    const srcB = (k, ill, t) => `<button class="mu-src ${S.ssrc === k ? 'on' : ''}" aria-pressed="${S.ssrc === k}" onclick="MU.sSrc('${k}')">${I(ill, 20)}${t}</button>`;
    const modeB = (k, ill, t) => `<button class="mu-chip img ${S.smode === k ? 'on' : ''}" aria-pressed="${S.smode === k}" onclick="MU.sMode('${k}')">${I(ill, 24)}${t}</button>`;
    return `<div class="mu-pg">
      <div class="mu-top"><button class="mu-back" onclick="MU.back()||MU.home()" aria-label="मागे">${I('b_back', 22)}</button>
        <label class="mu-sfield">${I('b_search', 24)}<span class="sr">गाणं शोधा</span><input id="muQ" class="mu-in0" value="${esc(S.sq)}" placeholder="${S.smode === 'line' ? 'गाण्याची एखादी ओळ लिहा…' : 'गाणं, गायक, अल्बम…'}" oninput="MU.sInput(this.value)" onkeydown="if(event.key==='Enter'){this.blur();MU.sRun();MU.ytGo&&MU.ytGo(this.value,1)}" autocomplete="off">${S.sq ? `<button class="mu-ib xs" onclick="MU.sClear()" aria-label="शोध पुसा">${I('b_close', 24)}</button>` : ''}</label>
        <button class="mu-wb" onclick="MU.voice()" aria-label="बोलून शोधा">${I('mic', 32)}</button></div>
      <div class="mu-chips">${modeB('name', 'b_note', 'नाव / गायक')}${modeB('voice', 'mic', 'बोलून')}</div>
      <div class="mu-chips">${srcB('all', 'b_star', 'सर्व')}${srcB('online', 'b_globe', 'ऑनलाइन')}${srcB('phone', 'm_phone', 'फोनमधील')}${srcB('offline', 'b_download', 'ऑफलाइन')}</div>
      <div id="muRes">${resHtml()}</div>
      ${M.miniHtml()}
    </div>`;
  };
  M.after = M.after || {};
  M.after.search = () => { const i = document.getElementById('muQ'); if (i && !S.sq && !document.getElementById('muVoice')) setTimeout(() => i.focus(), 80); };
  // बोलून शोध / आदेश
  M.voice = (onText) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('या फोनवर बोलून शोध उपलब्ध नाही, लिहून शोधा'); if (S.smode === 'voice') { S.smode = 'name'; render(); } return; }
    const r = new SR(); r.lang = 'mr-IN'; r.interimResults = false; r.maxAlternatives = 1;
    const o = document.createElement('div'); o.id = 'muVoice'; o.className = 'mu-voice'; o.innerHTML = `<div>${I('mic', 90)}<b>ऐकत आहे…</b><small>गाण्याचं नाव किंवा “पुढचं गाणं” सांगा</small><button class="mu-btn" onclick="this.closest('.mu-voice').remove()">${I('b_close', 22)}थांबा</button></div>`;
    document.body.appendChild(o);
    r.onresult = (e) => { const txt = ((e.results[0] || [])[0] || {}).transcript || ''; o.remove(); if (onText) onText(txt); else M.voiceCmd(txt); };
    r.onerror = () => { o.remove(); toast('आवाज ऐकू आला नाही, पुन्हा प्रयत्न करा'); };
    r.onend = () => { setTimeout(() => o.remove(), 300); };
    try { r.start(); } catch (e) { o.remove(); toast('मायक्रोफोन सुरू झाला नाही'); }
  };
  M.voiceCmd = (txt) => {
    const t = (txt || '').trim(); if (!t) return;
    if (/पुढ|next/i.test(t)) { M.next(1); toast('पुढचं गाणं'); return; }
    if (/मागच|previous|back/i.test(t)) { M.next(-1); return; }
    if (/थांब|बंद|pause|stop/i.test(t)) { if (M.playing()) M.toggle(); return; }
    if (/^(वाजव|सुरू|play)$/i.test(t)) { if (!M.playing()) M.toggle(); return; }
    const q = t.replace(/(लाव|वाजव|सुरू कर|play|गाणी|गाणं)/gi, '').trim() || t;
    S.sq = q; S.smode = 'name'; if (S.view !== 'search') M.go('search'); else render();
    M.sRun().then(() => { const r = S.sres; if (r && r.songs.length && /लाव|वाजव|play/i.test(t)) play(r.songs[0], r.songs); });
  };

  // ---------- सुरुवात ----------
  window.renderMusicModule = function () {
    S.view = 'home'; S.arg = null; S.stack = [];
    render(true);
    if (!M.locLoaded) M.loadLocal().then(() => render());
    return true;
  };
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-tab]')) { document.body.classList.remove('mu-full'); M.closeSheet(); setTimeout(renderMini, 0); } }, true);
  // जुन्या फंक्शन्सची सुसंगतता
  window.musicToggle = M.toggle; window.musicNext = M.next; window.musicClose = stop;
  window.titviApplyEq = applyAudio;
  M.loadLocal();
})();

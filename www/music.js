// टिटवी Music — खरं म्युझिक प्लेअर
// १) 🔥 ऑनलाइन: Audius (मोफत, कायदेशीर, लाखो गाणी) — शोध + ट्रेंडिंग
// २) 📱 माझी गाणी: फोनमधली MP3 गाणी निवडा, ॲपमध्ये साठवून वाजवा (IndexedDB)
// गाणं वाजत असताना दुसऱ्या स्क्रीनवर गेलं तरी चालू राहतं (खाली छोटा प्लेअर).
(function () {
  const APP = 'Titvi';
  // दोन प्लेअर: ऑनलाइन गाण्यांसाठी साधा, फोनमधल्या गाण्यांसाठी इक्वलायझरसह
  const onlineAudio = new Audio();
  const localAudio = new Audio();
  onlineAudio.preload = 'none';
  let audio = onlineAudio;

  // 🎚️ इक्वलायझर (फोनमधल्या गाण्यांसाठी)
  let eq = null;
  const EQ_PRESETS = { flat: [0, 0, 0], bass: [7, 0, -1], vocal: [-2, 5, 1], treble: [-1, 0, 7], loud: [4, 2, 4] };
  function setupEq() {
    if (eq) return eq;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaElementSource(localAudio);
      const low = ctx.createBiquadFilter(); low.type = 'lowshelf'; low.frequency.value = 200;
      const mid = ctx.createBiquadFilter(); mid.type = 'peaking'; mid.frequency.value = 1500; mid.Q.value = 1;
      const high = ctx.createBiquadFilter(); high.type = 'highshelf'; high.frequency.value = 4000;
      src.connect(low); low.connect(mid); mid.connect(high); high.connect(ctx.destination);
      eq = { ctx, low, mid, high };
    } catch (e) { eq = null; }
    return eq;
  }
  window.titviApplyEq = () => {
    if (!eq) return;
    const p = EQ_PRESETS[(window.titviSettings && window.titviSettings().eq) || 'flat'] || EQ_PRESETS.flat;
    eq.low.gain.value = p[0]; eq.mid.gain.value = p[1]; eq.high.gain.value = p[2];
  };

  let host = '';
  let tab = 'online';          // 'online' | 'mine'
  let query = '';
  let onlineList = [];
  let myList = [];
  let queue = [];
  let current = null;          // {id, title, artist, art, src, dur}
  let loading = false;
  let errorMsg = '';

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (sec) => {
    sec = Math.max(0, Math.floor(sec || 0));
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  };
  const NOTE = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3" fill="#fff"/><circle cx="18" cy="16" r="3" fill="#fff"/></svg>`;
  const artBox = (t, size) => t.art
    ? `<img class="music-art" src="${esc(t.art)}" alt="" style="width:${size}px;height:${size}px;border-radius:10px;object-fit:cover;flex-shrink:0;" loading="lazy" />`
    : `<div class="music-art" style="width:${size}px;height:${size}px;border-radius:10px;flex-shrink:0;display:grid;place-items:center;">${NOTE}</div>`;

  // ---------- Audius (ऑनलाइन) ----------
  async function getHost() {
    if (host) return host;
    const r = await fetch('https://api.audius.co', { cache: 'no-store' });
    const j = await r.json();
    const list = (j && j.data) || [];
    host = list[Math.floor(Math.random() * list.length)] || 'https://discoveryprovider.audius.co';
    return host;
  }
  const mapTrack = (h) => (t) => ({
    id: 'a_' + t.id,
    title: t.title,
    artist: (t.user && t.user.name) || '',
    art: (t.artwork && (t.artwork['150x150'] || t.artwork['480x480'])) || '',
    dur: t.duration || 0,
    src: `${h}/v1/tracks/${encodeURIComponent(t.id)}/stream?app_name=${APP}`
  });
  async function loadOnline() {
    loading = true; errorMsg = ''; render();
    try {
      const h = await getHost();
      const url = query
        ? `${h}/v1/tracks/search?query=${encodeURIComponent(query)}&app_name=${APP}`
        : `${h}/v1/tracks/trending?app_name=${APP}&limit=40`;
      const r = await fetch(url);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      onlineList = ((j && j.data) || []).filter((t) => t.is_streamable !== false).slice(0, 40).map(mapTrack(h));
      if (!onlineList.length) errorMsg = query ? `"${query}" साठी गाणी सापडली नाहीत. दुसरा शब्द वापरून पाहा.` : 'गाणी मिळाली नाहीत.';
    } catch (e) {
      host = '';
      errorMsg = 'इंटरनेटवरून गाणी आणता आली नाहीत. नेट चालू आहे का ते पाहा आणि पुन्हा प्रयत्न करा.';
    }
    loading = false; render();
  }

  // ---------- माझी गाणी (फोनमधली) ----------
  const DB = 'titvi_music_v1';
  function db() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('songs', { keyPath: 'id' });
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function loadMine() {
    try {
      const d = await db();
      const all = await new Promise((res, rej) => {
        const q = d.transaction('songs').objectStore('songs').getAll();
        q.onsuccess = () => res(q.result || []);
        q.onerror = () => rej(q.error);
      });
      myList.forEach((t) => t.src && URL.revokeObjectURL(t.src));
      myList = all.sort((a, b) => b.added - a.added).map((s) => ({
        id: s.id, title: s.title, artist: 'माझी गाणी', art: '', dur: s.dur || 0, src: URL.createObjectURL(s.blob)
      }));
    } catch (e) { myList = []; }
    render();
  }
  window.musicAddFiles = async (input) => {
    const files = Array.from(input.files || []).filter((f) => f.type.startsWith('audio/') || /\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(f.name));
    if (!files.length) return;
    try {
      const d = await db();
      const tx = d.transaction('songs', 'readwrite');
      files.forEach((f, i) => tx.objectStore('songs').put({
        id: 'l_' + Date.now() + '_' + i, title: f.name.replace(/\.[^.]+$/, ''), blob: f, added: Date.now() + i
      }));
      await new Promise((res) => { tx.oncomplete = res; tx.onerror = res; });
    } catch (e) { alert('गाणी साठवता आली नाहीत.'); }
    input.value = '';
    tab = 'mine';
    loadMine();
  };
  window.musicDeleteMine = async (id, ev) => {
    ev && ev.stopPropagation();
    if (!confirm('हे गाणं टिटवीमधून काढायचं? (फोनमधलं मूळ गाणं तसंच राहील)')) return;
    try {
      const d = await db();
      const tx = d.transaction('songs', 'readwrite');
      tx.objectStore('songs').delete(id);
      await new Promise((res) => { tx.oncomplete = res; });
    } catch (e) {}
    if (current && current.id === id) { audio.pause(); current = null; }
    loadMine();
  };

  // ---------- वाजवणे ----------
  function play(track, list) {
    queue = list || queue;
    current = track;
    const isLocal = String(track.id).startsWith('l_');
    const next = isLocal ? localAudio : onlineAudio;
    if (next !== audio) audio.pause();
    audio = next;
    if (isLocal) { setupEq(); window.titviApplyEq(); if (eq && eq.ctx.state === 'suspended') eq.ctx.resume(); }
    audio.src = track.src;
    audio.play().catch(() => { errorMsg = 'हे गाणं वाजवता आलं नाही. दुसरं गाणं निवडा.'; render(); });
    render();
  }
  window.musicPlay = (id) => {
    const list = tab === 'mine' ? myList : onlineList;
    const t = list.find((x) => x.id === id);
    if (t) play(t, list);
  };
  window.musicToggle = () => {
    if (!current) return;
    if (audio.paused) audio.play().catch(() => {}); else audio.pause();
  };
  window.musicNext = (dir = 1) => {
    if (!current || !queue.length) return;
    const i = queue.findIndex((x) => x.id === current.id);
    const n = queue[(i + dir + queue.length) % queue.length];
    if (n) play(n, queue);
  };
  window.musicClose = () => { audio.pause(); current = null; renderMini(); render(); };
  window.musicSeek = (el) => { if (audio.duration) audio.currentTime = (el.value / 1000) * audio.duration; };

  [onlineAudio, localAudio].forEach((el) => {
  el.addEventListener('ended', () => { if (el === audio) window.musicNext(1); });
  ['play', 'pause'].forEach((ev) => el.addEventListener(ev, () => { if (el === audio) { renderMini(); render(true); } }));
  el.addEventListener('timeupdate', () => {
    if (el !== audio) return;
    const bar = document.getElementById('miniMusicBar');
    if (bar && audio.duration) bar.style.width = (audio.currentTime / audio.duration * 100) + '%';
    const seek = document.getElementById('musicSeek');
    if (seek && audio.duration && document.activeElement !== seek) seek.value = Math.round(audio.currentTime / audio.duration * 1000);
    const tm = document.getElementById('musicTime');
    if (tm) tm.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration || current?.dur)}`;
  });
  });

  // 📝 गाण्याचे बोल (LRCLIB — मोफत)
  window.musicLyrics = async () => {
    if (!current) return;
    const el = document.createElement('div');
    el.className = 'lyrics-view';
    el.innerHTML = `<div class="lyrics-top"><b>📝 ${esc(current.title)}</b><button onclick="this.closest('.lyrics-view').remove()">✕</button></div><div class="lyrics-body">बोल शोधत आहे...</div>`;
    document.body.appendChild(el);
    const body = el.querySelector('.lyrics-body');
    try {
      const q = new URLSearchParams({ track_name: current.title });
      if (current.artist && current.artist !== 'माझी गाणी') q.set('artist_name', current.artist);
      const r = await fetch('https://lrclib.net/api/search?' + q.toString());
      const j = await r.json();
      const hit = (j || []).find((x) => x.plainLyrics) || null;
      body.textContent = hit ? hit.plainLyrics : 'या गाण्याचे बोल सापडले नाहीत.';
    } catch (e) { body.textContent = 'बोल आणता आले नाहीत. इंटरनेट चालू आहे का ते पाहा.'; }
  };
  window.musicEq = (p) => { window.titviSetting && window.titviSetting('eq', p); window.titviApplyEq(); render(true); };

  // ---------- खाली छोटा प्लेअर (सगळ्या स्क्रीनवर) ----------
  function renderMini() {
    let el = document.getElementById('miniMusic');
    if (!current) { if (el) el.remove(); document.body.classList.remove('has-mini-music'); return; }
    if (!el) {
      el = document.createElement('div');
      el.id = 'miniMusic';
      document.body.appendChild(el);
    }
    document.body.classList.add('has-mini-music');
    el.innerHTML = `
      <div class="mini-music-progress"><div id="miniMusicBar"></div></div>
      <div class="mini-music-row">
        <div class="mini-music-info" onclick="openTab('music')">
          ${artBox(current, 38)}
          <div style="min-width:0;">
            <div class="mini-music-title">${esc(current.title)}</div>
            <div class="mini-music-artist">${esc(current.artist)}</div>
          </div>
        </div>
        <button class="mini-music-btn" onclick="window.musicToggle()" aria-label="Play/Pause">${audio.paused ? '▶' : '❚❚'}</button>
        <button class="mini-music-btn" onclick="window.musicNext(1)" aria-label="Next">⏭</button>
        <button class="mini-music-btn" onclick="window.musicClose()" aria-label="Close">✕</button>
      </div>`;
  }

  // ---------- Music स्क्रीन ----------
  function rows(list) {
    return list.map((t) => {
      const on = current && current.id === t.id;
      return `
        <div class="chat-row-card music-row${on ? ' playing' : ''}" onclick="window.musicPlay('${esc(t.id)}')">
          ${artBox(t, 46)}
          <div class="row-main">
            <div class="row-name" style="${on ? 'color:#a21caf;' : ''}">${on && !audio.paused ? '♪ ' : ''}${esc(t.title)}</div>
            <div class="row-last" style="font-size:12px;color:#4b5563;">${esc(t.artist)}${t.dur ? ' • ' + fmt(t.dur) : ''}</div>
          </div>
          ${tab === 'mine'
            ? `<button class="music-del" onclick="window.musicDeleteMine('${esc(t.id)}', event)" aria-label="काढा">🗑</button>`
            : `<span class="music-play-ic">${on && !audio.paused ? '❚❚' : '▶'}</span>`}
        </div>`;
    }).join('');
  }

  function render(soft) {
    const view = document.getElementById('mainView');
    if (!view || !view.querySelector('#musicScreen')) { if (!soft) return; else return; }
    const list = tab === 'mine' ? myList : onlineList;
    view.querySelector('#musicTabs').innerHTML = `
      <button class="pill-btn ${tab === 'online' ? 'active' : ''}" onclick="window.musicTab('online')">🔥 ऑनलाइन गाणी</button>
      <button class="pill-btn ${tab === 'mine' ? 'active' : ''}" onclick="window.musicTab('mine')">📱 माझी गाणी</button>`;
    view.querySelector('#musicSearchWrap').style.display = tab === 'online' ? '' : 'none';
    view.querySelector('#musicAddWrap').style.display = tab === 'mine' ? '' : 'none';
    view.querySelector('#musicNow').innerHTML = current ? `
      <div class="shell-card music-now">
        ${artBox(current, 64)}
        <div style="flex:1;min-width:0;">
          <div style="font-size:11px;color:#a21caf;font-weight:700;">${audio.paused ? 'थांबवलेलं' : 'आत्ता वाजतंय'}</div>
          <div class="row-name">${esc(current.title)}</div>
          <div style="font-size:12px;color:#4b5563;">${esc(current.artist)}</div>
          <input id="musicSeek" type="range" min="0" max="1000" value="0" oninput="window.musicSeek(this)" style="width:100%;margin-top:6px;accent-color:#c026d3;" />
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span id="musicTime" style="font-size:11px;color:#6b7280;">0:00 / ${fmt(current.dur)}</span>
            <span style="display:flex;gap:6px;">
              <button class="mini-music-btn" onclick="window.musicNext(-1)">⏮</button>
              <button class="mini-music-btn big" onclick="window.musicToggle()">${audio.paused ? '▶' : '❚❚'}</button>
              <button class="mini-music-btn" onclick="window.musicNext(1)">⏭</button>
            </span>
          </div>
          <div class="music-extra">
            <button class="pill-btn" onclick="window.musicLyrics()">📝 बोल</button>
            ${String(current.id).startsWith('l_') ? ['flat', 'bass', 'vocal', 'treble', 'loud'].map((p) => `<button class="pill-btn ${((window.titviSettings && window.titviSettings().eq) || 'flat') === p ? 'active' : ''}" onclick="window.musicEq('${p}')">${{ flat: 'साधा', bass: 'बास', vocal: 'आवाज', treble: 'ट्रेबल', loud: 'जोरात' }[p]}</button>`).join('') : '<small style="color:#6b7280;">🎚️ इक्वलायझर फोनमधल्या गाण्यांसाठी</small>'}
          </div>
        </div>
      </div>` : '';
    let body;
    if (tab === 'online' && loading) body = `<div class="shell-card" style="text-align:center;color:#6b7280;">गाणी आणत आहे...</div>`;
    else if (list.length) body = rows(list);
    else if (tab === 'mine') body = `<div class="shell-card" style="text-align:center;color:#4b5563;line-height:1.6;">अजून गाणी नाहीत.<br>वरचं <b>“+ फोनमधली गाणी जोडा”</b> दाबा आणि तुमची MP3 गाणी निवडा.</div>`;
    else body = '';
    view.querySelector('#musicList').innerHTML =
      (errorMsg ? `<div class="shell-card" style="color:#b91c1c;font-size:13px;margin-bottom:10px;">${esc(errorMsg)}</div>` : '') + body;
  }

  window.musicTab = (t) => {
    tab = t; errorMsg = '';
    if (t === 'online' && !onlineList.length) loadOnline();
    if (t === 'mine') loadMine();
    render();
  };
  window.musicSearch = (e) => {
    e.preventDefault();
    query = (document.getElementById('musicSearchBox')?.value || '').trim();
    loadOnline();
  };

  window.renderMusicModule = function renderMusicModule() {
    const view = document.getElementById('mainView');
    if (!view) return;
    view.innerHTML = `
      <div id="musicScreen">
        <h2 style="font-size:19px;margin-bottom:10px;">🎵 Music</h2>
        <div id="musicTabs" style="display:flex;gap:8px;margin-bottom:10px;"></div>
        <form id="musicSearchWrap" class="search-pill-box" onsubmit="window.musicSearch(event)" style="margin-bottom:12px;">
          <span class="search-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>
          <input id="musicSearchBox" value="${esc(query)}" placeholder="गाणं किंवा कलाकार शोधा..." style="flex:1;min-width:0;background:none;border:none !important;outline:none;font-size:13px;padding:6px 0 !important;" />
          <button type="submit" class="pill-btn" style="padding:5px 12px !important;">शोधा</button>
        </form>
        <div id="musicAddWrap" style="margin-bottom:12px;">
          <label class="music-add-btn">+ फोनमधली गाणी जोडा
            <input type="file" accept="audio/*" multiple onchange="window.musicAddFiles(this)" style="display:none;" />
          </label>
        </div>
        <div id="musicNow"></div>
        <div id="musicList"></div>
      </div>`;
    render();
    if (tab === 'online' && !onlineList.length && !loading) loadOnline();
    if (tab === 'mine' && !myList.length) loadMine();
  };
})();

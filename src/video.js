// टिटवी चॅनल (व्हिडिओ) — डिझाईननुसार २७ स्क्रीन
// हा मुख्य भाग: डेटा, प्लेअर इंजिन (अध्याय, सबटायटल, मराठी आवाज, वेग, झोप टायमर), होम, व्हिडिओ पान, प्लेअर सेटिंग्ज, मिनी प्लेअर, चॅट कार्ड
// व्हिडिओ: टिटवीसोबत येणारे नमुना व्हिडिओ (./vd/) + तुम्ही टाकलेले (फोनमध्येच, IndexedDB)
(function () {
  const VD = (window.VD = window.VD || {});
  const DATA = window.VD_DATA || { channels: [], videos: [], courses: [], series: [], films: [], posts: [], live: null };
  const KEY = 'titvi_video_v1';
  const MUSET = new Set('ai b_back b_bell b_check b_chev b_clock b_close b_download b_edit b_gear b_globe b_heart b_heartoff b_link b_more b_next b_note b_pause b_pausew b_play b_playw b_plus b_prev b_repeat b_search b_share b_shuffle b_star b_trash b_wave bmk cal chat clean cloud cv_abhang cv_diwali cv_fort cv_love cv_moon cv_rain cv_sea cv_sunset cv_village flame group heat hero_stage hour lock m_diya m_eq m_gauge m_groupl m_heart m_kandil m_lotus m_lyrics m_night m_offline m_phone m_playlist m_queue m_radio m_rain m_shield m_sleep m_speaker m_trim m_trophy m_wheel mic ring x_phones'.split(' '));
  const ip = (n) => (String(n).startsWith('./') || String(n).startsWith('blob:') || String(n).startsWith('data:') ? n : (MUSET.has(n) ? './img/mu/' : './img/vd/') + n + '.webp');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const jsq = (s) => esc(String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const I = (n, s, st) => `<img class="vd-i" src="${esc(ip(n))}" alt="" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const fmt = (sec) => { sec = Math.max(0, Math.floor(sec || 0)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return MR(h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`); };
  const num = (n) => { n = +n || 0; if (n >= 1e7) return MR((n / 1e7).toFixed(1).replace(/\.0$/, '')) + ' कोटी'; if (n >= 1e5) return MR((n / 1e5).toFixed(1).replace(/\.0$/, '')) + ' लाख'; if (n >= 1e3) return MR((n / 1e3).toFixed(1).replace(/\.0$/, '')) + ' ह.'; return MR(n); };
  const ago = (h) => { h = +h || 0; if (h < 1) return 'आत्ताच'; if (h < 24) return MR(Math.round(h)) + ' तास'; const d = Math.round(h / 24); if (d < 30) return MR(d) + ' दिवस'; const mo = Math.round(d / 30); if (mo < 12) return MR(mo) + ' महिने'; return MR(Math.round(mo / 12)) + ' वर्ष'; };
  const today = () => new Date().toISOString().slice(0, 10);
  Object.assign(VD, { esc, jsq, MR, I, ip, toast, fmt, num, ago, today, DATA });
  // पहिला अध्याय ०:०० पासून (शीर्षक-स्लाइड त्याचाच भाग)
  (DATA.videos || []).forEach((v) => { if (v.chapters && v.chapters[0] && v.chapters[0][0] <= 8) v.chapters[0][0] = 0; });

  // ---------- डेटा (या फोनवर) ----------
  const DEF = {
    subs: { sai: 1, krushi: 1, aai: 1 }, bell: {}, hist: {}, later: [], liked: {}, disliked: {}, dl: {}, notes: [], cards: {}, quiz: {}, points: 0,
    streak: { last: '', n: 0 }, miss: [], comments: {}, clikes: {}, searches: [], posts: {}, myPosts: [], reminders: {}, stuck: {}, course: {},
    set: { speed: 1, cc: true, ccSize: 'm', voice: false, audioOnly: false, autoNext: true, step: false, wifiDl: false, mobileAudio: false, breakRemind: true, limitMin: 60, skipIntro: true, autoEp: true, sub: 'mr' },
    screen: { day: '', sec: 0 }, kids: { on: false, pin: '', limit: 60, day: '', sec: 0, ok: { bal: 1 } },
    profiles: [{ id: 'me', name: 'तुम्ही', av: 'a_you', age: 'A' }], prof: 'me', place: 'येवला', mine: { ch: null, videos: [] }, blocked: ['फसवणूक', 'शिवी'], hidden: 0,
    log: {}, reports: []
  };
  function load() {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { d = {}; }
    const o = Object.assign(JSON.parse(JSON.stringify(DEF)), d);
    o.set = Object.assign({}, DEF.set, d.set || {}); o.kids = Object.assign({}, DEF.kids, d.kids || {}); o.mine = Object.assign({ ch: null, videos: [] }, d.mine || {});
    return o;
  }
  const D = (VD.D = load());
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {
      const ks = Object.keys(D.hist); if (ks.length > 60) ks.sort((a, b) => D.hist[a].at - D.hist[b].at).slice(0, ks.length - 60).forEach((k) => delete D.hist[k]);
      try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e2) { toast('फोनमध्ये जागा कमी आहे'); }
    }
  }
  VD.save = save;
  const media = () => window.TitviMedia;

  // ---------- चॅनल व व्हिडिओ ----------
  const RANK = { U: 0, 'U/A 7+': 1, 'U/A 13+': 2, 'U/A 16+': 3, A: 4 };
  VD.RANK = RANK;
  VD.prof = () => D.profiles.find((p) => p.id === D.prof) || D.profiles[0];
  VD.myCh = () => (D.mine.ch ? Object.assign({ id: 'me', mine: 1, subs: D.mine.ch.subs || 0, verified: 0, badge: 'तुमचं चॅनल', cat: D.mine.ch.cat || 'इतर', short: D.mine.ch.name, av: D.mine.ch.av || './img/vd/a_you.webp' }, D.mine.ch) : null);
  VD.chans = () => { const m = VD.myCh(); return m ? DATA.channels.concat([m]) : DATA.channels.slice(); };
  VD.ch = (id) => VD.chans().find((c) => c.id === id) || { id, name: 'चॅनल', short: 'चॅनल', av: './img/vd/a_you.webp', subs: 0, cat: '' };
  VD.myVids = () => D.mine.videos.filter((v) => !v.draft).map((v) => Object.assign({ ch: 'me', views: v.views || 0, ago: (Date.now() - (v.at || Date.now())) / 36e5, mine: 1, chapters: [], cc: [], summary: [], src: 'idb:' + v.mediaId, thumb: v.thumbId ? 'idb:' + v.thumbId : './img/mu/hero_stage.webp' }, v));
  VD.all = () => { const now = Date.now(); return DATA.videos.concat(VD.myVids().filter((v) => !v.publishAt || v.publishAt <= now)); };
  VD.v = (id) => VD.all().find((x) => x.id === id) || VD.myVids().find((x) => x.id === id) || null;
  VD.allowed = (v) => {
    if (!v) return false;
    if (D.kids.on) return !!v.kids && !!D.kids.ok[v.ch];
    return (RANK[v.rating || 'U'] || 0) <= (RANK[VD.prof().age] ?? 4);
  };
  VD.list = (f) => VD.all().filter((v) => VD.allowed(v) && (!f || f(v)));

  // IndexedDB/ऑफलाइन स्रोत
  VD.srcOf = async (v) => {
    if (D.dl[v.id] && media()) { const u = await media().url(D.dl[v.id]); if (u) return u; }
    if (String(v.src).startsWith('idb:')) return media() ? await media().url(v.src.slice(4)) : '';
    return v.src;
  };
  VD.thumbOf = (v) => (String(v.thumb || '').startsWith('idb:') ? '' : v.thumb || './img/vd/t_study0.webp');
  // idb थंबनेल दाखवा
  VD.hydrate = (root) => {
    (root || document).querySelectorAll('img[data-vdimg]:not([data-ok])').forEach(async (im) => {
      im.dataset.ok = '1'; const id = im.dataset.vdimg; if (!media()) return; const u = await media().url(id); if (u) im.src = u;
    });
  };
  VD.img = (v, cls, st) => {
    const t = String(v.thumb || '');
    if (t.startsWith('idb:')) return `<img class="${cls || ''}" data-vdimg="${esc(t.slice(4))}" src="./img/vd/t_study0.webp" alt="" style="${st || ''}">`;
    return `<img class="${cls || ''}" src="${esc(t || './img/vd/t_study0.webp')}" alt="" loading="lazy" style="${st || ''}">`;
  };
  VD.avatar = (c, s, ring) => `<img class="vd-av" src="${esc(c.av && String(c.av).startsWith('idb:') ? './img/vd/a_you.webp' : c.av)}" ${c.av && String(c.av).startsWith('idb:') ? `data-vdimg="${esc(c.av.slice(4))}"` : ''} alt="" style="width:${s}px;height:${s}px${ring ? ';box-shadow:0 0 0 2.5px ' + ring : ''}">`;
  VD.badge = (c, sz) => (c.verified ? I('v_badge', sz || 15) : '');
  VD.trust = (c) => (c.badge ? `<span class="vd-trust ${c.trust || ''}">${U(c.badge)}</span>` : '');

  // ---------- दृश्य व्यवस्था ----------
  const S = (VD.S = { view: 'home', stack: [], arg: null, cat: 'all' });
  const V = (VD.V = VD.V || {});
  VD.after = VD.after || {};
  const TOPV = new Set(['watch', 'step']);
  function render(force) {
    const v = document.getElementById('mainView'); if (!v) return;
    const w = v.querySelector('.vd-wrap');
    if (!force && !w) return;
    const st = w ? v.scrollTop : 0;
    if (D.kids.on && !['kids', 'kidsLock', 'watch'].includes(S.view)) { S.view = 'kids'; S.arg = null; }
    const fn = V[S.view] || V.home;
    let html = '';
    try { html = fn(S.arg); } catch (e) { console.error(e); html = `<div class="vd-empty">${I('b_close', 56)}<b>काहीतरी चुकलं</b><small>${esc(e.message || '')}</small><button class="vd-btn" onclick="VD.home()">होमवर जा</button></div>`; }
    const theme = S.view === 'kids' || S.view === 'kidsLock' || (D.kids.on && S.view === 'watch') ? 'kids' : ['ent', 'movie', 'series', 'profiles', 'trending', 'rights'].includes(S.view) ? 'cine' : '';
    v.innerHTML = `<div class="vd-wrap ${theme}" data-view="${S.view}">${html}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    if (!force) v.scrollTop = st;
    document.body.classList.add('vd-full');
    VD.hydrate(v);
    if (VD.after[S.view]) try { VD.after[S.view](S.arg); } catch (e) { console.error(e); }
    P.mode();
  }
  VD.render = render;
  VD.go = (view, arg) => {
    const v = document.getElementById('mainView');
    if (S.view === view && S.arg === arg) { render(true); return; }
    S.stack.push([S.view, S.arg, v ? v.scrollTop : 0]); S.view = view; S.arg = arg == null ? null : arg;
    VD.closeSheet(); render(true); if (v) v.scrollTop = 0;
  };
  VD.back = () => {
    if (!S.stack.length) return false;
    const [vw, arg, st] = S.stack.pop(); S.view = vw; S.arg = arg; render(true);
    const v = document.getElementById('mainView'); if (v) v.scrollTop = st || 0; return true;
  };
  VD.home = () => { S.stack = []; S.view = 'home'; S.arg = null; render(true); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; };
  window.vdHandleBack = () => {
    if (document.getElementById('vdSheet')) { VD.closeSheet(); return true; }
    if (document.getElementById('vdOverlay')) { VD.closeOverlay(); return true; }
    if (P.isFull()) { P.exitFull(); return true; }
    if (!document.querySelector('#mainView .vd-wrap')) return false;
    if (D.kids.on) { if (S.view === 'watch') { VD.back() || VD.go('kids'); return true; } VD.kidsExit(); return true; }
    if (S.view !== 'home') { if (!VD.back()) VD.home(); return true; }
    return false;
  };

  // ---------- मदतनीस (HTML) ----------
  VD.head = (title, sub, ill, right, onback) => `<div class="vd-top"><button class="vd-back" onclick="${onback || 'VD.back()||VD.home()'}" aria-label="मागे">${I('b_back', 22)}</button>${ill ? I(ill, 34) : ''}<div class="vd-tt"><h1>${title}</h1>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;
  VD.sec = (ill, title, extra) => `<div class="vd-sec">${I(ill, 26)}<b>${title}</b>${extra || ''}</div>`;
  VD.all_ = (onclick, label) => `<button class="vd-all" onclick="${onclick}">${label || 'सर्व पहा'}${I('b_chev', 13)}</button>`;
  VD.chip = (ill, label, on, onclick) => `<button class="vd-chip ${on ? 'on' : ''}" onclick="${onclick}">${ill ? I(ill, 22) : ''}${label}</button>`;
  VD.sw = (on, onclick, label) => `<button class="vd-sw ${on ? 'on' : ''}" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="${esc(label || '')}" onclick="${onclick}"><i></i></button>`;
  VD.empty = (ill, t, s, btn) => `<div class="vd-empty">${I(ill, 64)}<b>${t}</b>${s ? `<small>${s}</small>` : ''}${btn || ''}</div>`;
  VD.gbtn = (ill, label, onclick, s) => `<button class="vd-gb" aria-label="${esc(label)}" onclick="${onclick}" style="${s ? `width:${s}px;height:${s}px` : ''}">${I(ill, s ? Math.round(s * 0.58) : 24)}</button>`;
  VD.wbtn = (ill, label, onclick, s) => `<button class="vd-wb" aria-label="${esc(label)}" onclick="${onclick}" style="${s ? `width:${s}px;height:${s}px` : ''}">${I(ill, s ? Math.round(s * 0.55) : 24)}</button>`;
  const prog = (v) => { const h = D.hist[v.id]; if (!h || !v.dur) return null; return h.done ? 100 : Math.min(100, Math.round((h.pos / v.dur) * 100)); };
  VD.prog = prog;
  VD.thumb = (v, w, h, opt) => {
    opt = opt || {}; const p = opt.noProg ? null : prog(v);
    const badge = opt.badge || (v.quiz && v.quiz.length && !opt.nob ? `<span class="vd-badge r">${I('l_target', 14)}क्विझ</span>` : '');
    return `<button class="vd-th" style="width:${w}px;height:${h}px" onclick="${opt.onclick || `VD.open('${jsq(v.id)}')`}" aria-label="${esc(v.title)}">${VD.img(v, 'vd-cover')}${opt.text ? `<span class="vd-thtx">${opt.text}</span>` : ''}${badge}${v.dur ? `<span class="vd-dur">${fmt(v.dur)}</span>` : ''}${p != null && p > 0 ? `<span class="vd-prog"><i style="width:${p}%"></i></span>` : ''}</button>`;
  };
  VD.vrow = (v, opt) => {
    opt = opt || {}; const c = VD.ch(v.ch);
    return `<div class="vd-vrow">${VD.thumb(v, opt.w || 148, opt.h || 84, opt)}<div class="vd-vt" onclick="${opt.onclick || `VD.open('${jsq(v.id)}')`}"><b>${U(v.title)}</b><small>${opt.meta || `${U(c.short || c.name)} ${VD.badge(c, 13)} • ${num(v.views)} व्ह्यूज • ${ago(v.ago)}`}</small></div><button class="vd-more" aria-label="पर्याय" onclick="VD.vmenu('${jsq(v.id)}')">${I('b_more', 20)}</button></div>`;
  };
  VD.card = (v, w) => {
    const c = VD.ch(v.ch);
    return `<div class="vd-vcard" style="width:${w}px">${VD.thumb(v, w, Math.round(w * 9 / 16))}<b onclick="VD.open('${jsq(v.id)}')">${U(v.title)}</b><small>${U(c.short || c.name)} • ${num(v.views)}</small></div>`;
  };

  // खालची शीट / आच्छादन
  VD.sheet = (title, body, sub) => {
    VD.closeSheet();
    const d = document.createElement('div'); d.id = 'vdSheet'; d.className = 'vd-sheet';
    d.innerHTML = `<div class="vd-sbox" role="dialog" aria-label="${esc(title)}"><div class="vd-handle"></div><div class="vd-sh"><b>${title}</b><button class="vd-x" onclick="VD.closeSheet()" aria-label="बंद करा">${I('b_close', 28)}</button></div>${sub ? `<small class="vd-ssub">${sub}</small>` : ''}${body}</div>`;
    d.addEventListener('click', (e) => { if (e.target === d) VD.closeSheet(); });
    document.body.appendChild(d);
    d.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    VD.hydrate(d);
  };
  VD.closeSheet = () => { const s = document.getElementById('vdSheet'); if (s) s.remove(); };
  VD.overlay = (html, cls) => {
    const old = document.getElementById('vdOverlay'); if (old) old.remove();
    const d = document.createElement('div'); d.id = 'vdOverlay'; d.className = 'vd-ov ' + (cls || ''); d.innerHTML = html;
    document.body.appendChild(d); d.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    return d;
  };
  VD.closeOverlay = () => { const o = document.getElementById('vdOverlay'); if (o) { o.remove(); if (VD.onOvClose) { const f = VD.onOvClose; VD.onOvClose = null; f(); } } };
  VD.mi = (ill, label, onclick, sub) => `<button class="vd-mi" onclick="${onclick}">${I(ill, 30)}<span><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;

  // बोलणे (मराठी आवाज)
  VD.voiceOf = () => { try { const vs = speechSynthesis.getVoices(); return vs.find((x) => /^mr/i.test(x.lang)) || vs.find((x) => /^hi/i.test(x.lang)) || null; } catch (e) { return null; } };
  VD.say = (text, onend, rate) => {
    if (!('speechSynthesis' in window)) { toast('या फोनमध्ये वाचून दाखवण्याची सोय नाही'); return false; }
    try {
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(text)); const vo = VD.voiceOf();
      if (vo) u.voice = vo; u.lang = vo ? vo.lang : 'mr-IN'; u.rate = rate || 1; if (onend) u.onend = onend;
      speechSynthesis.speak(u); return true;
    } catch (e) { return false; }
  };
  VD.hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
  // बोलून लिहा
  VD.listen = (onText, hint) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('या फोनवर बोलून लिहिण्याची सोय नाही — टाइप करा'); return; }
    const r = new SR(); r.lang = 'mr-IN'; r.interimResults = false; r.maxAlternatives = 1;
    const o = VD.overlay(`<div class="vd-listen">${I('mic', 90)}<b>ऐकत आहे…</b><small>${hint || 'बोला'}</small><button class="vd-btn" onclick="VD.closeOverlay()">${I('b_close', 20)}थांबा</button></div>`, 'dim');
    r.onresult = (e) => { const t = ((e.results[0] || [])[0] || {}).transcript || ''; VD.closeOverlay(); if (t) onText(t); };
    r.onerror = () => { VD.closeOverlay(); toast('आवाज ऐकू आला नाही — पुन्हा प्रयत्न करा'); };
    r.onend = () => setTimeout(() => { if (o.isConnected) VD.closeOverlay(); }, 400);
    try { r.start(); } catch (e) { VD.closeOverlay(); }
  };

  // ---------- प्लेअर इंजिन ----------
  const P = (VD.P = { cur: null, queue: [], quizDone: {}, lastCue: -1, saveT: 0, watchAcc: 0, lastT: 0, sleepAt: 0, sleepEp: false, stepStop: -1, hideT: 0 });
  let box = null, el = null;
  function ensure() {
    if (box && box.isConnected) return;
    box = document.createElement('div'); box.id = 'vdPlayer'; box.className = 'vd-player off';
    box.innerHTML = `<div class="vd-stage"><video id="vdVideo" playsinline webkit-playsinline preload="metadata"></video><img class="vd-aonly" id="vdAonly" alt=""><div class="vd-cc" id="vdCC"></div><div class="vd-tapz" id="vdTap"></div>
      <div class="vd-ctl" id="vdCtl">
        <div class="vd-ctop"><button class="vd-pb" onclick="VD.P.minimize()" aria-label="लहान करा">${I('b_back', 20)}</button><b class="vd-ptitle" id="vdPT"></b><button class="vd-ccb" id="vdCCB" onclick="VD.P.toggleCC()">CC मराठी</button><button class="vd-pb fo" onclick="VD.P.cycleSpeed()" aria-label="वेग" id="vdSpd">१x</button><button class="vd-pb fo" onclick="VD.P.voiceT()" aria-label="मराठी आवाज">${I('v_dub', 22)}</button><button class="vd-pb fo" onclick="VD.P.lockUi(true)" aria-label="स्क्रीन लॉक">${I('lock', 20)}</button><button class="vd-pb" onclick="VD.controls()" aria-label="प्लेअर सेटिंग्ज">${I('b_gear', 22)}</button></div>
        <div class="vd-cmid"><button class="vd-pb lg" onclick="VD.P.skip(-10)" aria-label="१० सेकंद मागे">${I('b_prev', 28)}</button><button class="vd-pp" id="vdPP" onclick="VD.P.toggle()" aria-label="चालू/थांबवा">${I('b_pausew', 60)}</button><button class="vd-pb lg" onclick="VD.P.skip(10)" aria-label="१० सेकंद पुढे">${I('b_next', 28)}</button></div>
        <div class="vd-cbot"><span id="vdTime">०:००</span><span class="vd-cfill"></span><button class="vd-pb sm" onclick="VD.P.toggleAudio()" aria-label="फक्त आवाज">${I('x_phones', 20)}</button><button class="vd-pb sm" onclick="VD.P.full()" aria-label="पूर्ण स्क्रीन">${I('v_tv', 22)}</button></div>
        <div class="vd-bar" id="vdBar"><div class="vd-segs" id="vdSegs"></div><i class="vd-fill" id="vdFill"></i><i class="vd-knob" id="vdKnob"></i></div>
      </div>
      <button class="vd-skipi" id="vdSkipI" onclick="VD.P.skipIntro()">${I('v_play', 22)}सुरुवात वगळा</button>
      <button class="vd-nextep" id="vdNextEp" onclick="VD.P.nextEp()">${I('v_play', 22)}पुढचा भाग</button>
      <button class="vd-unlock" id="vdUnlock" onclick="VD.P.lockUi(false)">${I('lock', 22)}उघडा</button>
      <div class="vd-fx" id="vdFx"></div>
      <div class="vd-mini" id="vdMini"><span class="vd-mt" onclick="VD.P.expand()"><b id="vdMT"></b><small id="vdMC"></small></span><button class="vd-pb" id="vdMPP" onclick="VD.P.toggle()" aria-label="चालू/थांबवा">${I('b_pausew', 34)}</button><button class="vd-pb" onclick="VD.P.close()" aria-label="बंद करा">${I('b_close', 26)}</button><i class="vd-mprog" id="vdMProg"></i></div>
    </div>`;
    document.body.appendChild(box);
    el = box.querySelector('video');
    el.addEventListener('timeupdate', onTime);
    el.addEventListener('play', () => { updPP(); P.showCtl(); session(); });
    el.addEventListener('pause', () => { updPP(); P.showCtl(true); saveHist(true); });
    el.addEventListener('ended', onEnded);
    el.addEventListener('loadedmetadata', () => { if (P.cur && !P.cur.dur && el.duration) P.cur.dur = el.duration; drawSegs(); });
    el.addEventListener('error', () => { if (P.cur) toast(navigator.onLine ? 'व्हिडिओ चालू झाला नाही' : 'इंटरनेट नाही — डाउनलोड केलेले व्हिडिओच चालतील'); });
    // टॅप: मध्ये = नियंत्रणे, कडेला डबल-टॅप = १० सेकंद
    const tap = box.querySelector('#vdTap'); let lastTap = 0, lastX = 0, tapT = 0;
    tap.addEventListener('click', (e) => {
      const r = tap.getBoundingClientRect(); const x = (P.rot ? e.clientY - r.top : e.clientX - r.left) / (P.rot ? r.height : r.width); const now = Date.now();
      if (now - lastTap < 300 && Math.abs(x - lastX) < 0.2 && (x < 0.35 || x > 0.65)) { clearTimeout(tapT); P.skip(x < 0.5 ? -10 : 10); lastTap = 0; return; }
      lastTap = now; lastX = x; clearTimeout(tapT);
      tapT = setTimeout(() => { if (box.classList.contains('mini')) { P.expand(); return; } const c = box.querySelector('#vdCtl'); if (c.classList.contains('show')) c.classList.remove('show'); else P.showCtl(); }, 260);
    });
    // पूर्ण स्क्रीनमध्ये: डावीकडे उभं सरकवा = उजेड, उजवीकडे = आवाज
    let g = null;
    tap.addEventListener('touchstart', (e) => { if (!box.classList.contains('full')) return; const t = e.touches[0]; const r = tap.getBoundingClientRect(); const rx = P.rot ? (t.clientY - r.top) / r.height : (t.clientX - r.left) / r.width; g = { y: P.rot ? t.clientX : t.clientY, side: rx < 0.5 ? 'b' : 'v', b: P.bright || 1, v: el.volume, moved: false }; }, { passive: true });
    tap.addEventListener('touchmove', (e) => {
      if (!g) return; const t = e.touches[0]; const dy = P.rot ? (t.clientX - g.y) : (g.y - t.clientY); if (Math.abs(dy) < 8 && !g.moved) return; g.moved = true;
      const k = dy / 220;
      if (g.side === 'b') { P.bright = Math.max(0.3, Math.min(1.5, g.b + k)); el.style.filter = `brightness(${P.bright})`; fx(`${I('v_sun', 28)}उजेड ${MR(Math.round(P.bright * 100))}%`); }
      else { el.volume = Math.max(0, Math.min(1, g.v + k)); fx(`${I('m_speaker', 28)}आवाज ${MR(Math.round(el.volume * 100))}%`); }
    }, { passive: true });
    tap.addEventListener('touchend', () => { g = null; });
    // प्रगती पट्टी ओढा
    const bar = box.querySelector('#vdBar'); let drag = false;
    const seekAt = (e) => { const r = bar.getBoundingClientRect(); const f = P.rot ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width; const d = dur(); if (d) { el.currentTime = Math.max(0, Math.min(d - 0.3, f * d)); onTime(); } };
    bar.addEventListener('pointerdown', (e) => { drag = true; try { bar.setPointerCapture(e.pointerId); } catch (x) {} seekAt(e); P.showCtl(); });
    bar.addEventListener('pointermove', (e) => { if (drag) seekAt(e); });
    bar.addEventListener('pointerup', () => { drag = false; });
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && box.classList.contains('full') && !P.rot) P.exitFull(true); });
  }
  const dur = () => (P.cur && P.cur.dur) || el.duration || 0;
  const trim = () => (P.cur && P.cur.trim) || null;
  function fx(html) { const f = box.querySelector('#vdFx'); f.innerHTML = html; f.classList.add('show'); clearTimeout(f._t); f._t = setTimeout(() => f.classList.remove('show'), 700); }
  function updPP() {
    if (!box) return; const pl = !el.paused;
    box.querySelector('#vdPP').innerHTML = I(pl ? 'b_pausew' : 'b_playw', 60);
    box.querySelector('#vdMPP').innerHTML = I(pl ? 'b_pausew' : 'b_playw', 34);
    document.querySelectorAll('[data-vdpp]').forEach((b) => { b.innerHTML = I(pl ? 'b_pausew' : 'b_playw', +b.dataset.vdpp || 56); });
  }
  P.updPP = updPP;
  P.showCtl = (stay) => {
    if (!box) return; const c = box.querySelector('#vdCtl'); c.classList.add('show'); clearTimeout(P.hideT);
    if (!stay && !el.paused) P.hideT = setTimeout(() => c.classList.remove('show'), 3200);
  };
  function drawSegs() {
    if (!box || !P.cur) return; const d = dur(); const s = box.querySelector('#vdSegs'); if (!d) { s.innerHTML = ''; return; }
    const ch = P.cur.chapters || []; let h = '';
    ch.forEach((c, i) => { if (i > 0) h += `<i class="cut" style="left:${(c[0] / d) * 100}%"></i>`; });
    (P.cur.quiz || []).forEach((q) => { h += `<i class="qm" style="left:${(q.t / d) * 100}%"></i>`; });
    s.innerHTML = h;
  }
  P.chapterAt = (t) => { const ch = (P.cur && P.cur.chapters) || []; let k = -1; ch.forEach((c, i) => { if (t >= c[0]) k = i; }); return k; };

  function onTime() {
    if (!P.cur) return;
    const t = el.currentTime, d = dur(), v = P.cur;
    const tr = trim(); if (tr && tr[1] && t >= tr[1]) { el.pause(); onEnded(); return; }
    const f = d ? (t / d) * 100 : 0;
    box.querySelector('#vdFill').style.width = f + '%'; box.querySelector('#vdKnob').style.left = f + '%';
    box.querySelector('#vdMProg').style.width = f + '%';
    box.querySelector('#vdTime').textContent = `${fmt(t)} / ${fmt(d)}`;
    // सबटायटल व मराठी आवाज
    const cc = v.cc || []; let k = -1;
    for (let i = 0; i < cc.length; i++) { if (t >= cc[i][0] && t < cc[i][1]) { k = i; break; } }
    const ccEl = box.querySelector('#vdCC');
    const txt = k >= 0 ? cc[k][2] : '';
    ccEl.textContent = D.set.cc ? txt : ''; ccEl.className = 'vd-cc ' + D.set.ccSize + (D.set.cc && txt ? ' on' : '');
    if (k !== P.lastCue) {
      P.lastCue = k;
      if (k >= 0 && D.set.voice && !el.paused) { el.volume = 0.3; VD.say(txt, () => { el.volume = 1; }, Math.min(1.4, D.set.speed)); }
    }
    // पहिल्या भागाची सुरुवात वगळा
    const si = box.querySelector('#vdSkipI');
    const inIntro = v.intro_end && t < v.intro_end - 0.5 && t > 0.2;
    if (inIntro && D.set.skipIntro && v.ent === 'series' && P.autoSkip) { el.currentTime = v.intro_end; P.autoSkip = false; toast('सुरुवात वगळली'); }
    si.classList.toggle('show', !!inIntro);
    const ne = box.querySelector('#vdNextEp'); ne.classList.toggle('show', !!(v.series && d && d - t < 9 && VD.nextOf(v)));
    // अध्याय (व्हिडिओ पानावर)
    const ci = P.chapterAt(t);
    if (ci !== P.lastCh) { P.lastCh = ci; const n = document.getElementById('vdChNow'); if (n && ci >= 0) n.innerHTML = `${I('b_note', 16)}अध्याय ${MR(ci + 1)} • ${esc(v.chapters[ci][1])}`; document.querySelectorAll('.vd-chrow').forEach((r, i) => r.classList.toggle('on', i === ci)); }
    // क्विझ
    if (!el.paused && !P.seeking) {
      (v.quiz || []).forEach((q, qi) => {
        const key = v.id + '_' + qi;
        if (!P.quizDone[key] && t >= q.t && t < q.t + 1.5) { P.quizDone[key] = 1; el.pause(); VD.quizOpen && VD.quizOpen(v.id, qi); }
      });
    }
    // स्टेप मोड: पायरी संपली की थांबा
    if (D.set.step && v.steps && !el.paused) {
      v.steps.forEach((s, i) => { if (P.stepStop !== i && t >= s.end - 0.35 && t < s.end + 0.6) { P.stepStop = i; el.pause(); VD.stepAt && VD.stepAt(i); } });
    }
    // पाहण्याचा वेळ, इतिहास, स्क्रीन वेळ
    const dt = t - P.lastT; P.lastT = t;
    if (dt > 0 && dt < 2 && !el.paused) {
      P.watchAcc += dt; screenTick(dt);
      if (Date.now() - P.saveT > 5000) saveHist(false);
    }
    // झोप टायमर
    if (P.sleepAt && Date.now() >= P.sleepAt) { P.sleepAt = 0; el.pause(); toast('झोप टायमर — व्हिडिओ थांबवला'); }
  }
  function screenTick(dt) {
    const d = today();
    if (D.screen.day !== d) { D.screen = { day: d, sec: 0, warned: 0 }; }
    D.screen.sec += dt;
    const logd = (D.log[d] = D.log[d] || { views: 0, sec: 0, quiz: 0, mine: {} }); logd.sec += dt;
    if (P.cur && P.cur.mine) logd.mine[P.cur.id] = (logd.mine[P.cur.id] || 0) + dt;
    if (D.set.breakRemind && D.screen.sec > 0 && Math.floor(D.screen.sec / 2700) > (D.screen.warned || 0)) { D.screen.warned = Math.floor(D.screen.sec / 2700); el.pause(); toast('४५ मिनिटं झाली — थोडा ब्रेक घ्या, डोळ्यांना आराम द्या'); }
    if (D.kids.on) {
      if (D.kids.day !== d) { D.kids.day = d; D.kids.sec = 0; }
      D.kids.sec += dt;
      if (D.kids.sec >= D.kids.limit * 60) { el.pause(); P.close(); save(); VD.go('kidsLock'); }
    }
  }
  function saveHist(force) {
    if (!P.cur || !el) return; P.saveT = Date.now();
    const v = P.cur, t = el.currentTime, d = dur();
    const h = (D.hist[v.id] = D.hist[v.id] || { pos: 0, at: 0, w: 0, done: 0 });
    h.pos = t; h.at = Date.now(); h.w = Math.max(h.w || 0, P.watchAcc);
    if (d && (t > d * 0.92 || P.watchAcc > d * 0.85)) h.done = 1;
    save();
  }
  P.saveHist = saveHist;
  function onEnded() {
    if (!P.cur) return;
    const v = P.cur; const h = (D.hist[v.id] = D.hist[v.id] || {}); h.done = 1; h.pos = 0; h.at = Date.now(); save();
    VD.onDone && VD.onDone(v);
    if (S.view === 'radio') { const n2 = VD.nextOf(v); if (n2 && !P.sleepEp) { P.load(n2, 0); setTimeout(() => render(), 300); } P.sleepEp = false; return; }
    if (P.sleepEp) { P.sleepEp = false; toast('झोप टायमर — भाग संपला'); return; }
    const nx = VD.nextOf(v);
    if (nx && (v.ent === 'series' ? D.set.autoEp : D.set.autoNext)) {
      let n = 5;
      const o = VD.overlay(`<div class="vd-next"><small>पुढचा व्हिडिओ</small>${VD.img(nx, 'vd-nimg')}<b>${U(nx.title)}</b><span id="vdNx">${MR(n)} सेकंदात सुरू</span><div class="vd-nbtns"><button class="vd-ghost" onclick="VD.closeOverlay()">रद्द करा</button><button class="vd-cta" onclick="VD.closeOverlay();VD.play('${jsq(nx.id)}')">${I('v_play', 26)}आत्ता पाहा</button></div></div>`, 'dim');
      const tm = setInterval(() => { n--; const s = document.getElementById('vdNx'); if (!o.isConnected) { clearInterval(tm); return; } if (s) s.textContent = MR(n) + ' सेकंदात सुरू'; if (n <= 0) { clearInterval(tm); VD.closeOverlay(); VD.play(nx.id); } }, 1000);
    }
  }
  VD.nextOf = (v) => {
    if (!v) return null;
    if (v.series) { const s = (DATA.series.find((x) => x.id === v.series) || { seasons: [] }); for (const se of s.seasons) { const i = se.eps.indexOf(v.id); if (i >= 0 && se.eps[i + 1]) return VD.v(se.eps[i + 1]); } return null; }
    if (v.course) { const c = DATA.courses.find((x) => x.id === v.course); if (c) { const i = c.lessons.indexOf(v.id); if (c.lessons[i + 1]) return VD.v(c.lessons[i + 1]); } }
    if (P.queue.length) { const i = P.queue.indexOf(v.id); const id = P.queue[i + 1]; if (id) return VD.v(id); }
    const same = VD.list((x) => x.ch === v.ch && x.id !== v.id && !x.ent && !(D.hist[x.id] && D.hist[x.id].done));
    if (same.length) return same[0];
    const cat = VD.list((x) => x.cat === v.cat && x.id !== v.id && !x.ent && !(D.hist[x.id] && D.hist[x.id].done));
    return cat[0] || null;
  };
  function session() {
    const ms = navigator.mediaSession; if (!ms || !P.cur) return;
    try {
      const art = new URL(VD.thumbOf(P.cur) || './img/vd/t_study0.webp', document.baseURI).href;
      ms.metadata = new window.MediaMetadata({ title: P.cur.title, artist: VD.ch(P.cur.ch).name, album: 'टिटवी चॅनल', artwork: [{ src: art, sizes: '640x360', type: 'image/webp' }] });
      ms.setActionHandler('play', () => el.play()); ms.setActionHandler('pause', () => el.pause());
      ms.setActionHandler('seekbackward', () => P.skip(-10)); ms.setActionHandler('seekforward', () => P.skip(10));
      const nx = VD.nextOf(P.cur); ms.setActionHandler('nexttrack', nx ? () => VD.play(nx.id) : null);
    } catch (e) {}
  }
  P.el = () => { ensure(); return el; };
  P.load = async (v, at, autoplay) => {
    ensure();
    if (P.cur && P.cur.id !== v.id) saveHist(true);
    P.cur = v; P.lastCue = -1; P.lastCh = -2; P.watchAcc = 0; P.lastT = 0; P.stepStop = -1; P.autoSkip = true; P.quizDone = {};
    const src = await VD.srcOf(v);
    if (!src) { toast('हा व्हिडिओ या फोनमध्ये सापडला नाही'); return; }
    if (el.dataset.vid !== v.id) { el.src = src; el.dataset.vid = v.id; }
    el.poster = VD.thumbOf(v) || '';
    el.playbackRate = D.set.speed || 1; el.style.filter = ''; el.muted = !!v.muted;
    box.querySelector('#vdPT').textContent = v.title;
    box.querySelector('#vdMT').textContent = v.title;
    box.querySelector('#vdMC').textContent = VD.ch(v.ch).name;
    box.querySelector('#vdCCB').classList.toggle('off', !D.set.cc);
    box.querySelector('#vdCCB').style.display = (v.cc && v.cc.length) ? '' : 'none';
    const ao = box.querySelector('#vdAonly'); ao.src = VD.thumbOf(v) || ''; if (String(v.thumb).startsWith('idb:') && media()) media().url(v.thumb.slice(4)).then((u) => { if (u) { ao.src = u; el.poster = u; } });
    box.classList.toggle('aonly', !!D.set.audioOnly || (D.set.mobileAudio && VD.onMobile()));
    const tr = v.trim;
    const h = D.hist[v.id];
    let start = at != null ? at : (h && !h.done && h.pos > 5 && v.dur && h.pos < v.dur - 5 ? h.pos : 0);
    if (tr && tr[0] && start < tr[0]) start = tr[0];
    const go = () => { try { el.currentTime = start; } catch (e) {} if (autoplay !== false) el.play().catch(() => updPP()); drawSegs(); };
    if (el.readyState >= 1) go(); else el.addEventListener('loadedmetadata', go, { once: true });
    if (at == null && start > 5) toast('मागच्या वेळी जिथे थांबलात तिथून सुरू');
    // व्ह्यूज मोजा (फक्त या फोनवर)
    const d = today(); const logd = (D.log[d] = D.log[d] || { views: 0, sec: 0, quiz: 0, mine: {} }); logd.views++;
    if (v.mine) logd.mv = (logd.mv || 0) + 1;
    if (v.mine) { const mv = D.mine.videos.find((x) => x.id === v.id); if (mv) mv.views = (mv.views || 0) + 1; }
    save(); session(); box.classList.remove('off'); P.mode();
  };
  P.toggle = () => { if (!el || !P.cur) return; if (el.paused) el.play().catch(() => {}); else el.pause(); };
  P.skip = (s) => { if (!el || !P.cur) return; el.currentTime = Math.max(0, Math.min(dur() - 0.3, el.currentTime + s)); fx(`${I(s < 0 ? 'b_prev' : 'b_next', 28)}${MR(Math.abs(s))} सेकंद ${s < 0 ? 'मागे' : 'पुढे'}`); P.showCtl(); };
  P.seek = (t, play) => { if (!el || !P.cur) return; P.seeking = true; el.currentTime = Math.max(0, t); setTimeout(() => { P.seeking = false; }, 400); if (play !== false) el.play().catch(() => {}); onTime(); };
  P.skipIntro = () => { if (P.cur && P.cur.intro_end) { el.currentTime = P.cur.intro_end; } };
  P.toggleCC = () => { D.set.cc = !D.set.cc; save(); box.querySelector('#vdCCB').classList.toggle('off', !D.set.cc); P.lastCue = -2; onTime(); toast(D.set.cc ? 'सबटायटल चालू' : 'सबटायटल बंद'); };
  P.toggleAudio = () => { D.set.audioOnly = !D.set.audioOnly; save(); box.classList.toggle('aonly', D.set.audioOnly); toast(D.set.audioOnly ? 'फक्त आवाज — स्क्रीन बंद ठेवूनही ऐका' : 'व्हिडिओ परत दिसेल'); if (S.view === 'controls') render(); };
  P.setSpeed = (s) => { D.set.speed = s; save(); if (el) el.playbackRate = s; const b = box && box.querySelector('#vdSpd'); if (b) b.textContent = MR(s) + 'x'; };
  P.cycleSpeed = () => { const L = [0.75, 1, 1.25, 1.5, 2]; const i = L.indexOf(D.set.speed); P.setSpeed(L[(i + 1) % L.length]); fx(`${I('b_clock', 26)}वेग ${MR(D.set.speed)}x`); };
  P.voiceT = () => { D.set.voice = !D.set.voice; save(); if (!D.set.voice) { VD.hush(); el.volume = 1; } fx(`${I('v_dub', 26)}मराठी आवाज ${D.set.voice ? 'चालू' : 'बंद'}`); };
  P.lockUi = (on) => { box.classList.toggle('lockui', on); if (on) { box.querySelector('#vdCtl').classList.remove('show'); toast('स्क्रीन लॉक — उघडण्यासाठी “उघडा” दाबा'); } };
  P.nextEp = () => { const n = P.cur && VD.nextOf(P.cur); if (n) { const full = P.isFull(); P.load(n, 0); if (!full) VD.go('watch', n.id); } };
  P.minimize = () => { if (P.isFull()) { P.exitFull(); return; } if (S.view === 'watch' || S.view === 'step') { VD.back() || VD.home(); } };
  P.expand = () => { if (!P.cur) return; if (S.view !== 'watch') VD.go('watch', P.cur.id); };
  P.close = () => { if (el) { saveHist(true); el.pause(); } VD.hush(); P.cur = null; document.body.classList.remove('vd-hasmini'); if (box) { box.className = 'vd-player off'; if (el) { el.removeAttribute('src'); el.dataset.vid = ''; el.load(); } } };
  P.isFull = () => !!(box && box.classList.contains('full'));
  P.full = async () => {
    if (!P.cur) return; ensure();
    box.classList.add('full'); box.classList.remove('top', 'mini'); P.rot = false;
    try { if (box.requestFullscreen) await box.requestFullscreen(); } catch (e) {}
    let locked = false;
    try { if (screen.orientation && screen.orientation.lock) { await screen.orientation.lock('landscape'); locked = true; } } catch (e) {}
    if (!locked && window.innerHeight > window.innerWidth) { P.rot = true; box.classList.add('rot'); if (document.fullscreenElement) { try { await document.exitFullscreen(); } catch (e) {} } }
    P.showCtl(); VD.onFull && VD.onFull(true);
  };
  P.exitFull = async (fromEvent) => {
    if (!box) return; box.classList.remove('full', 'rot', 'lockui'); P.rot = false; el.style.filter = ''; P.bright = 1;
    try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) {}
    if (!fromEvent && document.fullscreenElement) { try { await document.exitFullscreen(); } catch (e) {} }
    P.mode(); VD.onFull && VD.onFull(false);
  };
  // कोणत्या पानावर प्लेअर कसा दिसेल
  P.mode = () => {
    if (!box || !P.cur) return;
    if (P.isFull()) return;
    const inMod = !!document.querySelector('#mainView .vd-wrap');
    box.classList.remove('top', 'mini', 'hide', 'nonav');
    if (!inMod) { box.classList.add('off'); document.body.classList.remove('vd-hasmini'); return; }
    box.classList.remove('off');
    if (TOPV.has(S.view) && S.arg === P.cur.id) box.classList.add('top');
    else if (S.view === 'radio' || S.view === 'kidsLock') box.classList.add('hide');
    else { box.classList.add('mini'); if (!document.querySelector('#mainView .vd-nav')) box.classList.add('nonav'); }
    document.body.classList.toggle('vd-hasmini', box.classList.contains('mini') && box.classList.contains('nonav'));
    updPP();
  };
  VD.onMobile = () => { const c = navigator.connection; return !!(c && c.type && c.type !== 'wifi' && c.type !== 'ethernet' && c.type !== 'unknown'); };

  // उघडा / वाजवा
  VD.open = (id, at) => {
    const v = VD.v(id); if (!v) { toast('व्हिडिओ सापडला नाही'); return; }
    if (!VD.allowed(v)) { toast(D.kids.on ? 'हा व्हिडिओ मुलांच्या मोडमध्ये मंजूर नाही' : 'या प्रोफाइलसाठी हा व्हिडिओ वयानुसार उपलब्ध नाही'); return; }
    const same = P.cur && P.cur.id === id;
    VD.go('watch', id);
    if (!same || at != null) P.load(v, at); else if (el && el.paused) el.play().catch(() => {});
  };
  VD.play = (id, at) => VD.open(id, at);

  // ---------- सदस्यत्व, लाईक, नंतर पाहा, डाउनलोड ----------
  VD.sub = (chId) => {
    if (D.subs[chId]) { delete D.subs[chId]; delete D.bell[chId]; toast('सदस्यत्व काढलं'); }
    else { D.subs[chId] = 1; toast('सदस्य झालात ✓'); }
    save(); render();
  };
  VD.bellT = (chId) => { if (!D.subs[chId]) { D.subs[chId] = 1; } D.bell[chId] = D.bell[chId] ? 0 : 1; save(); render(); toast(D.bell[chId] ? 'नवीन व्हिडिओची सूचना चालू' : 'सूचना बंद'); };
  VD.like = (id, k) => {
    if (k > 0) { D.liked[id] = D.liked[id] ? 0 : 1; if (D.liked[id]) delete D.disliked[id]; }
    else { D.disliked[id] = D.disliked[id] ? 0 : 1; if (D.disliked[id]) delete D.liked[id]; }
    if (!D.liked[id]) delete D.liked[id]; if (!D.disliked[id]) delete D.disliked[id];
    save(); render();
  };
  VD.later = (id) => { const i = D.later.indexOf(id); if (i >= 0) { D.later.splice(i, 1); toast('“नंतर पाहा” मधून काढलं'); } else { D.later.unshift(id); toast('“नंतर पाहा” मध्ये ठेवलं ✓'); } save(); render(); VD.closeSheet(); };
  VD.download = async (id) => {
    const v = VD.v(id); if (!v || !media()) return;
    if (D.dl[id]) { if (!(await window.titviConfirm('डाउनलोड केलेला व्हिडिओ फोनमधून काढायचा?'))) return; await media().del(D.dl[id]); delete D.dl[id]; save(); render(); toast('डाउनलोड काढलं'); return; }
    if (v.mine) { toast('हा तुमचा व्हिडिओ आधीच फोनमध्ये आहे'); return; }
    toast('डाउनलोड सुरू…');
    try {
      const r = await fetch(v.src); if (!r.ok) throw new Error('net');
      const b = await r.blob(); const mid = await media().put(new File([b], v.id + '.mp4', { type: 'video/mp4' }));
      D.dl[id] = mid; save(); render(); toast('डाउनलोड झालं — आता नेटशिवाय पाहता येईल ✓');
    } catch (e) { toast('डाउनलोड झालं नाही — नेट तपासा'); }
  };
  VD.share = async (id, at) => {
    const v = VD.v(id); if (!v) return;
    const txt = `टिटवी चॅनलवर पाहा: "${v.title}" — ${VD.ch(v.ch).name}${at ? ` (${fmt(at)} पासून)` : ''}`;
    VD.sheet('शेअर करा', `<div class="vd-menu">${VD.mi('chat', 'टिटवी चॅटमध्ये पाठवा', `VD.shareTo('${jsq(id)}',${at || 0})`, 'मित्र टॅप करून इथेच पाहतील')}${VD.mi('b_share', 'इतर ॲपमध्ये शेअर', `VD.shareOut('${jsq(txt)}')`)}${VD.mi('b_link', 'मजकूर कॉपी करा', `VD.copy('${jsq(txt)}')`)}</div>`, esc(v.title));
  };
  VD.shareOut = async (txt) => { VD.closeSheet(); try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { return; } VD.copy(txt); };
  VD.copy = async (txt) => { VD.closeSheet(); try { await navigator.clipboard.writeText(txt); toast('कॉपी झालं ✓'); } catch (e) { (await window.titviPrompt('कॉपी करा:', txt)); } };
  // चॅटमध्ये व्हिडिओ कार्ड
  VD.shareTo = (id, at, mode, end) => {
    const v = VD.v(id); if (!v) return;
    const chats = (window.titviChatList && window.titviChatList()) || [];
    if (!chats.length) { toast('आधी एखादी चॅट सुरू करा'); return; }
    VD.sheet(mode === 'together' ? 'कोणासोबत एकत्र पाहायचं?' : 'कोणाला पाठवायचं?', `<div class="vd-menu">${chats.slice(0, 40).map((c) => `<button class="vd-mi" onclick="VD.sendTo('${jsq(c.id)}','${jsq(id)}',${+at || 0},'${mode || ''}',${+end || 0})"><span class="vd-mav">${esc((c.name || '?').slice(0, 2))}</span><span><b>${U(c.name)}</b></span></button>`).join('')}</div>`, esc(v.title) + (at ? ' • ' + fmt(at) + ' पासून' : ''));
  };
  VD.sendTo = (chatId, id, at, mode, end) => {
    const v = VD.v(id); if (!v || !window.addChatAttachmentTo) return;
    if (v.mine) toast('टीप: तुमचा व्हिडिओ सध्या फक्त तुमच्याच फोनमध्ये चालेल');
    const msg = { type: 'video', video: { id: v.id, title: v.title, ch: VD.ch(v.ch).name, thumb: VD.thumbOf(v), dur: v.dur || 0, mine: v.mine ? 1 : 0 }, at: at || 0, end: end || 0, ts: Date.now(), text: mode === 'together' ? 'चला, एकत्र पाहूया! 🎬' : end ? 'ही क्लिप पाहा' : '' };
    if (mode === 'together') msg.together = 1;
    window.addChatAttachmentTo(chatId, msg);
    VD.closeSheet(); toast(mode === 'together' ? 'आमंत्रण पाठवलं ✓ — त्यांनी टॅप केलं की त्याच वेळेपासून सुरू होईल' : 'पाठवलं ✓');
  };
  VD.cardHtml = (m) => {
    const v = m.video || {}; const data = esc(encodeURIComponent(JSON.stringify({ id: v.id, at: +m.at || 0, end: +m.end || 0, ts: m.ts || 0, tg: m.together ? 1 : 0 })));
    const chip = m.together ? `${I('group', 16)}एकत्र पाहा — सामील व्हा` : m.end ? `${I('m_trim', 16)}क्लिप ${fmt(m.at)}–${fmt(m.end)}` : m.at ? `${I('b_clock', 16)}${fmt(m.at)} पासून पाहा` : `${I('v_play', 16)}टिटवी चॅनल`;
    return `<div class="vd-chatcard ${m.together ? 'tg' : ''}" data-vdcard="${data}" onclick="event.stopPropagation();VD.openCard(this)"><img src="${esc(v.thumb || './img/vd/t_study0.webp')}" alt=""><span class="vd-ccshade"></span><span class="vd-cct"><b>${esc(v.title || 'व्हिडिओ')}</b><small>${esc(v.ch || '')}</small></span><span class="vd-ccchip">${chip}</span><span class="vd-ccplay">${I('b_playw', 42)}</span></div>`;
  };
  VD.openCard = (node) => {
    try {
      const o = JSON.parse(decodeURIComponent(node.dataset.vdcard || '')); const v = VD.v(o.id);
      if (!v) { toast('हा व्हिडिओ फक्त पाठवणाऱ्याच्या फोनमध्ये आहे'); return; }
      let at = +o.at || 0; if (o.tg && o.ts) at += Math.max(0, (Date.now() - o.ts) / 1000); if (v.dur && at > v.dur - 3) at = 0;
      window.openTab && window.openTab('channel');
      setTimeout(() => { VD.open(v.id, at); if (o.end) P.clipEnd = o.end; if (o.tg) toast('एकत्र पाहत आहात — पाठवणाऱ्याच्या वेळेनुसार सुरू'); }, 60);
    } catch (e) { toast('कार्ड उघडलं नाही'); }
  };
  const oldMedia = window.titviMsgMedia;
  window.titviMsgMedia = (m) => (m && m.type === 'video' && m.video ? VD.cardHtml(m) : oldMedia ? oldMedia(m) : '');
  const oldPrev = window.titviMsgPreview;
  window.titviMsgPreview = (m) => (m && m.type === 'video' ? '🎬 ' + ((m.video && m.video.title) || 'व्हिडिओ') : oldPrev ? oldPrev(m) : '');

  // व्हिडिओचा पर्याय मेनू
  VD.vmenu = (id) => {
    const v = VD.v(id); if (!v) return;
    VD.sheet('पर्याय', `<div class="vd-menu">
      ${VD.mi('b_clock', D.later.includes(id) ? '“नंतर पाहा” मधून काढा' : 'नंतर पाहा', `VD.later('${jsq(id)}')`)}
      ${VD.mi('b_download', D.dl[id] ? 'डाउनलोड काढा' : 'डाउनलोड करा', `VD.closeSheet();VD.download('${jsq(id)}')`, v.mine ? '' : 'नेटशिवाय पाहण्यासाठी')}
      ${VD.mi('b_share', 'शेअर करा', `VD.share('${jsq(id)}')`)}
      ${VD.mi('group', 'एकत्र पाहा', `VD.shareTo('${jsq(id)}',0,'together')`)}
      ${VD.mi('m_radio', 'फक्त आवाजात ऐका', `VD.closeSheet();VD.D.set.audioOnly=true;VD.save();VD.open('${jsq(id)}')`)}
      ${v.mine ? '' : VD.mi('lock', 'तक्रार करा', `VD.closeSheet();VD.go('rights','${jsq(id)}')`, 'चुकीची माहिती, कॉपीराईट…')}
    </div>`, esc(v.title));
  };

  // ---------- होम (बोर्ड १) ----------
  const CATS = [['all', 'v_home', 'सगळे'], ['ent', 'l_clap', 'मनोरंजन'], ['शिक्षण', 'l_ebook', 'शिक्षण'], ['शेती', 'l_sprout', 'शेती'], ['course', 'v_course', 'कोर्स'], ['live', 'v_live', 'लाईव्ह'], ['near', 'v_pin', 'जवळचे'], ['व्यवसाय', 'l_tag', 'व्यवसाय'], ['भक्ती', 'm_diya', 'भक्ती'], ['इतिहास', 'cv_fort', 'इतिहास'], ['खाद्य', 'm_kandil', 'खाद्य'], ['तंत्रज्ञान', 'm_phone', 'तंत्रज्ञान'], ['kids', 'v_kids', 'मुलांचे']];
  VD.cat = (k) => {
    if (k === 'ent') { VD.go('ent'); return; } if (k === 'course') { VD.go('courses'); return; } if (k === 'live') { VD.go('live'); return; }
    if (k === 'near') { VD.go('nearby'); return; } if (k === 'kids') { VD.kidsEnter(); return; }
    S.cat = k; render(true);
  };
  VD.nav = (on) => {
    const it = [['home', 'v_home', 'होम', 'VD.home()'], ['explore', 'v_compass', 'एक्सप्लोर', "VD.go('search')"], ['up', 'v_cam', 'टाका', "VD.go('upload')"], ['subs', 'v_subs', 'सदस्यत्व', "VD.go('subs')"], ['you', 'a_you', 'तुमचं', "VD.go('library')"]];
    return `<nav class="vd-nav">${it.map(([k, ic, lab, fn]) => k === 'up' ? `<button class="vd-up" aria-label="व्हिडिओ टाका" onclick="${fn}">${I('v_cam', 34)}</button>` : `<button class="vd-nb ${on === k ? 'on' : ''}" onclick="${fn}">${k === 'you' ? `<img class="vd-av" src="./img/vd/a_you.webp" alt="" style="width:28px;height:28px${on === k ? ';box-shadow:0 0 0 2.5px #fb923c' : ''}">` : I(ic, 28)}<span>${lab}</span>${on === k ? '<i></i>' : ''}</button>`).join('')}</nav>`;
  };
  V.home = () => {
    const unread = VD.list((v) => D.bell[v.ch] && v.ago < 48 && !D.hist[v.id]).length;
    const head = `<div class="vd-hhead">${VD.wbtn('b_back', 'मागे', "openTab('chats')", 42)}${I('v_play', 36)}<div class="vd-ht"><h1>टिटवी <span class="vd-gt">चॅनल</span></h1><small>पाहा • शिका • आपल्या भाषेत</small></div>${VD.wbtn('b_search', 'शोधा', "VD.go('search')", 42)}<span class="vd-bellw">${VD.wbtn('b_bell', 'सूचना', 'VD.notifs()', 42)}${unread ? `<i>${MR(unread)}</i>` : ''}</span></div>`;
    const cats = `<div class="vd-chips">${CATS.map(([k, ic, l]) => VD.chip(ic, l, S.cat === k, `VD.cat('${k}')`)).join('')}</div>`;
    const flt = (v) => !v.ent && (S.cat === 'all' || v.cat === S.cat);
    const cont = VD.list((v) => D.hist[v.id] && !D.hist[v.id].done && D.hist[v.id].pos > 3).sort((a, b) => D.hist[b.id].at - D.hist[a.id].at).slice(0, 8);
    const contH = cont.length ? VD.sec('b_clock', 'पुढे पाहत राहा', VD.all_("VD.go('list','hist')", 'सर्व')) + `<div class="vd-row">${cont.map((v) => { const left = Math.max(0, (v.dur || 0) - D.hist[v.id].pos); const extra = v.course ? ` • कोर्स ${MR(v.lesson)}/${MR((DATA.courses.find((c) => c.id === v.course) || { lessons: [] }).lessons.length)}` : v.steps ? ' • स्टेप मोड' : ''; return `<div class="vd-vcard" style="width:196px">${VD.thumb(v, 196, 110, { nob: 1 })}<b onclick="VD.open('${jsq(v.id)}')">${U(v.title)}</b><small class="or">${fmt(left)} बाकी${extra}</small></div>`; }).join('')}</div>` : '';
    const pool = VD.list(flt).sort((a, b) => (D.hist[a.id] ? 1 : 0) - (D.hist[b.id] ? 1 : 0) || a.ago - b.ago);
    const feat = pool.find((v) => !D.hist[v.id]) || pool[0];
    let featH = '';
    if (feat) {
      const c = VD.ch(feat.ch);
      featH = VD.sec('flame', S.cat === 'all' ? 'तुमच्यासाठी आज' : esc(S.cat)) + `<div class="vd-feat">${VD.thumb(feat, 358, 201, { badge: `${feat.ago < 72 ? '<span class="vd-badge g">नवीन</span>' : ''}${feat.quiz ? `<span class="vd-badge r">${I('l_target', 14)}क्विझ${feat.notesText ? ' + नोट्स' : ''}</span>` : ''}` })}
        <div class="vd-fmeta">${VD.avatar(c, 40, '#22c55e')}<div onclick="VD.open('${jsq(feat.id)}')"><b>${U(feat.title)}</b><small>${U(c.name)} ${VD.badge(c)} ${c.badge ? `<span class="vd-gr">${U(c.badge)}</span>` : ''} • ${num(feat.views)} व्ह्यूज • ${ago(feat.ago)}</small></div><button class="vd-more" aria-label="पर्याय" onclick="VD.vmenu('${jsq(feat.id)}')">${I('b_more', 22)}</button></div>
        <div class="vd-pills">${feat.summary && feat.summary.length ? `<button class="vd-pill" onclick="VD.go('ask','${jsq(feat.id)}')">${I('ai', 18)}AI सारांश</button>` : ''}${feat.cc && feat.cc.length ? `<button class="vd-pill" onclick="VD.D.set.voice=true;VD.save();VD.open('${jsq(feat.id)}')">${I('v_dub', 18)}मराठी आवाज</button>` : ''}<button class="vd-pill" onclick="VD.D.set.audioOnly=true;VD.save();VD.open('${jsq(feat.id)}')">${I('x_phones', 18)}फक्त आवाज</button></div></div>`;
    }
    const subsC = VD.chans().filter((c) => D.subs[c.id]);
    const subsH = VD.sec('v_subs', 'तुमचे चॅनल', VD.all_("VD.go('subs')", 'सर्व')) + (subsC.length ? `<div class="vd-row tight">${subsC.map((c) => { const live = DATA.live && DATA.live.ch === c.id; const fresh = VD.list((v) => v.ch === c.id && v.ago < 48 && !D.hist[v.id]).length; return `<button class="vd-subc" onclick="VD.go('channel','${jsq(c.id)}')">${VD.avatar(c, 58, live ? '#ef4444' : fresh ? '#fb923c' : '')}<span>${U(c.short || c.name)}</span>${live ? '<em>आज लाईव्ह</em>' : ''}</button>`; }).join('')}</div>` : `<div class="vd-hint">चॅनलचे सदस्य व्हा — त्यांचे नवीन व्हिडिओ इथे दिसतील</div>`);
    const L = DATA.live; let liveH = '';
    if (L && VD.allowed({ rating: 'U' })) {
      const c = VD.ch(L.ch); const rk = 'live_' + today();
      liveH = VD.sec('v_live', 'आज लाईव्ह') + `<div class="vd-livec" onclick="VD.go('live')">${I('v_live', 50)}<span><b>${U(L.title)}</b><small>${U(c.short)} • आज संध्या ${MR(L.hour - 12)} वा.</small></span><button class="vd-rem ${D.reminders[rk] ? 'on' : ''}" onclick="event.stopPropagation();VD.remind('${rk}')">${I(D.reminders[rk] ? 'b_check' : 'b_bell', 18)}${D.reminders[rk] ? 'आठवण ठेवली' : 'आठवण'}</button></div>`;
    }
    const courses = DATA.courses.filter((c) => S.cat === 'all' || VD.ch(c.ch).cat === S.cat);
    const courseH = courses.length ? VD.sec('v_course', 'शिकण्यासाठी कोर्स', VD.all_("VD.go('courses')", 'सर्व')) + `<div class="vd-row">${courses.map((c) => VD.courseCard(c)).join('')}</div>` : '';
    const near = VD.list((v) => { const c = VD.ch(v.ch); return c.km > 0 && c.place === D.place && !v.ent; });
    const nearH = near.length && (S.cat === 'all' || S.cat === 'near') ? VD.sec('v_pin', `जवळचे — ${esc(D.place)}`, VD.all_("VD.go('nearby')", 'नकाशा')) + near.slice(0, 3).map((v) => VD.vrow(v, { meta: `${U(VD.ch(v.ch).name)} ${VD.trust(VD.ch(v.ch))} • ${MR(VD.ch(v.ch).km)} किमी • ${num(v.views)} व्ह्यूज` })).join('') : '';
    const shown = new Set([feat && feat.id].concat(cont.map((v) => v.id)).concat(near.map((v) => v.id)));
    const more = pool.filter((v) => !shown.has(v.id)).slice(0, 12);
    const moreH = more.length ? VD.sec('v_play', 'आणखी पाहा') + more.map((v) => VD.vrow(v)).join('') : (!feat ? VD.empty('v_play', 'या प्रकारात अजून व्हिडिओ नाहीत', 'पहिला व्हिडिओ तुम्हीच टाका!', `<button class="vd-btn" onclick="VD.go('upload')">${I('v_cam', 22)}व्हिडिओ टाका</button>`) : '');
    return head + cats + contH + featH + subsH + liveH + courseH + nearH + moreH + VD.nav('home');
  };
  VD.courseCard = (c) => {
    const p = VD.courseProg(c);
    return `<button class="vd-course" onclick="VD.go('course','${jsq(c.id)}')"><span class="vd-cth"><img src="${esc(ip(c.thumb === 't_study' ? 't_study0' : c.thumb))}" alt=""><span class="vd-badge d">${I('v_course', 14)}${MR(c.lessons.length)} धडे${c.cert ? ' • प्रमाणपत्र' : ''}</span>${c.thumb === 't_study' ? `<span class="vd-board">व्याकरण</span>` : ''}</span><b>${U(c.title)}</b><span class="vd-cprog"><span><i style="width:${p.pct}%"></i></span>${p.pct ? MR(p.pct) + '%' : 'सुरू करा'}</span></button>`;
  };
  VD.courseProg = (c) => {
    const done = c.lessons.filter((id) => D.hist[id] && D.hist[id].done).length;
    return { done, total: c.lessons.length, pct: Math.round((done / c.lessons.length) * 100) };
  };
  VD.remind = (k) => {
    if (D.reminders[k]) { delete D.reminders[k]; save(); render(); toast('आठवण काढली'); return; }
    D.reminders[k] = 1; save(); render();
    try { if (window.Notification && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
    toast('आठवण ठेवली ✓ — ॲप चालू असताना वेळ झाली की सांगू');
  };
  // वेळ झाली का? (ॲप चालू असताना)
  setInterval(() => {
    const L = DATA.live; if (!L) return; const k = 'live_' + today();
    if (D.reminders[k] === 1 && new Date().getHours() >= L.hour) {
      D.reminders[k] = 2; save(); toast(`लाईव्ह सुरू होण्याची वेळ: ${L.title}`);
      try { if (window.Notification && Notification.permission === 'granted') new Notification('टिटवी चॅनल — लाईव्ह', { body: L.title }); } catch (e) {}
    }
  }, 60000);
  // सूचना केंद्रासाठी: सबस्क्राइब केलेल्या चॅनलचे नवीन व्हिडिओ (गेले ३ दिवस)
  VD.notifItems = () => VD.list((v) => D.subs[v.ch] && (v.ago || 0) < 72).sort((a, b) => a.ago - b.ago).slice(0, 8).map((v) => {
    const c = VD.ch(v.ch);
    return { id: 'vd:' + v.id, src: 'channel', tab: 'channel', img: c.av && !String(c.av).startsWith('idb:') ? c.av : '', letter: (c.short || c.name || '?').charAt(0), title: c.short || c.name, body: (v.live ? '🔴 थेट: ' : 'नवीन व्हिडिओ: ') + v.title, t: Date.now() - (v.ago || 0) * 36e5, thumb: VD.thumbOf(v), go: `VD.open('${String(v.id).replace(/'/g, "\\'")}')` };
  });

  VD.notifs = () => {
    const list = VD.list((v) => D.subs[v.ch] && v.ago < 24 * 7).sort((a, b) => a.ago - b.ago).slice(0, 15);
    VD.sheet('सूचना', list.length ? `<div class="vd-menu">${list.map((v) => `<button class="vd-mi" onclick="VD.closeSheet();VD.open('${jsq(v.id)}')">${VD.avatar(VD.ch(v.ch), 36)}<span><b>${U(VD.ch(v.ch).short)}: ${U(v.title)}</b><small>${ago(v.ago)} • ${D.hist[v.id] ? 'पाहिलेला' : 'नवीन'}</small></span></button>`).join('')}</div>` : VD.empty('b_bell', 'नवीन सूचना नाहीत', 'चॅनलच्या 🔔 बटणाने सूचना चालू करा'), 'तुमच्या सदस्य चॅनलचे नवीन व्हिडिओ');
  };

  // ---------- व्हिडिओ पान (बोर्ड २) ----------
  V.watch = (id) => {
    const v = VD.v(id); if (!v) return VD.empty('v_play', 'व्हिडिओ सापडला नाही', '', `<button class="vd-btn" onclick="VD.home()">होम</button>`);
    const c = VD.ch(v.ch);
    const kidsM = D.kids.on;
    const ci = P.cur && P.cur.id === id ? P.chapterAt(el ? el.currentTime : 0) : -1;
    const chNow = v.chapters && v.chapters.length ? `<div class="vd-chnow" id="vdChNow">${ci >= 0 ? `${I('b_note', 16)}अध्याय ${MR(ci + 1)} • ${esc(v.chapters[ci][1])}` : `${I('b_note', 16)}${MR(v.chapters.length)} अध्याय`}</div>` : '';
    const likes = Math.round((v.views || 0) / 20) + (D.liked[id] ? 1 : 0);
    const act = (ill, label, on, fn, hl) => `<button class="vd-act ${on ? 'on' : ''}" onclick="${fn}">${I(ill, 26)}<span>${label}</span>${hl ? '<i></i>' : ''}</button>`;
    const actions = kidsM ? '' : `<div class="vd-acts"><div class="vd-likeg"><button class="vd-act ${D.liked[id] ? 'on' : ''}" onclick="VD.like('${jsq(id)}',1)">${I('v_like', 26)}<span>${num(likes)}</span></button><button class="vd-act ${D.disliked[id] ? 'on' : ''}" onclick="VD.like('${jsq(id)}',-1)" aria-label="नापसंत">${I('v_dislike', 26)}</button></div>${act('b_share', 'शेअर', 0, `VD.share('${jsq(id)}',VD.P.el().currentTime)`)}${v.mine ? '' : act('b_download', D.dl[id] ? 'डाउनलोड झालं' : 'डाउनलोड', D.dl[id], `VD.download('${jsq(id)}')`)}${act('m_trim', 'क्लिप', 0, `VD.clip('${jsq(id)}')`)}${act('bmk', D.later.includes(id) ? 'सेव्ह झालं' : 'सेव्ह', D.later.includes(id), `VD.later('${jsq(id)}')`)}${act('group', 'एकत्र', 0, `VD.go('together','${jsq(id)}')`)}</div>`;
    const chRow = kidsM ? '' : `<div class="vd-chrowx">${VD.avatar(c, 44)}<div onclick="VD.go('channel','${jsq(c.id)}')"><b>${U(c.name)} ${VD.badge(c, 16)}</b><small>${c.badge ? esc(c.badge) + ' • ' : ''}${num(c.subs + (D.subs[c.id] && !c.mine ? 1 : 0))} सदस्य</small></div>${c.mine ? `<button class="vd-subb on" onclick="VD.go('studio')">${I('v_chart', 18)}स्टुडिओ</button>` : `<button class="vd-subb ${D.subs[c.id] ? 'on' : ''}" onclick="VD.sub('${jsq(c.id)}')">${D.subs[c.id] ? I('b_check', 18) + 'सदस्य' : 'सदस्य व्हा'}</button>${VD.wbtn(D.bell[c.id] ? 'b_bell' : 'b_bell', 'सूचना', `VD.bellT('${jsq(c.id)}')`, 38)}`}</div>`;
    const tools = [];
    if (!kidsM) tools.push(`<button class="vd-tool" onclick="VD.go('ask','${jsq(id)}')">${I('ai', 40)}<b>व्हिडिओला विचारा</b><small>${v.cc && v.cc.length ? 'उत्तर याच व्हिडिओतून' : 'सबटायटल जोडल्यावर'}</small></button>`);
    if (v.summary && v.summary.length) tools.push(`<button class="vd-tool" onclick="VD.summary('${jsq(id)}')">${I('m_lyrics', 40)}<b>AI सारांश</b><small>३० सेकंदात मुद्दे</small></button>`);
    if (v.quiz && v.quiz.length) tools.push(`<button class="vd-tool" onclick="VD.quizAll('${jsq(id)}')">${I('l_target', 40)}<b>क्विझ • ${MR(v.quiz.length)} प्रश्न</b><small>व्हिडिओमध्ये येतील</small></button>`);
    if (!kidsM) tools.push(`<button class="vd-tool" onclick="VD.go('notes','${jsq(id)}')">${I(v.notesText ? 'l_pdf' : 'l_note', 40)}<b>${v.notesText ? 'नोट्स' : 'माझ्या नोट्स'}</b><small>${v.notesText ? 'चॅनलच्या नोट्स + तुमच्या' : 'वेळेवर नोट लिहा'}</small></button>`);
    const stepH = v.steps ? `<div class="vd-card vd-stepc">${I('v_step', 40)}<span><b>स्टेप मोड</b><small>प्रत्येक पायरीनंतर व्हिडिओ थांबेल • ${MR(v.steps.length)} पायऱ्या</small></span>${VD.sw(D.set.step, 'VD.toggleStep()', 'स्टेप मोड')}</div>` : '';
    const prod = v.product ? `<div class="vd-card vd-prod">${I('l_tag', 44)}<span><b>${U(v.product.title)}</b><small><s>₹${MR(v.product.mrp)}</s> <em>₹${MR(v.product.price)}</em> • ${MR(Math.round((1 - v.product.price / v.product.mrp) * 100))}% सूट</small></span><button class="vd-btn sm" onclick="VD.contact('${jsq(v.ch)}')">${I('b_link', 18)}संपर्क</button></div>` : '';
    const chs = v.chapters && v.chapters.length ? VD.sec('b_note', 'अध्याय', `<span class="vd-cnt">${MR(v.chapters.length)} भाग</span>`) + `<div class="vd-chlist">${v.chapters.map((x, i) => { const end = v.chapters[i + 1] ? v.chapters[i + 1][0] : v.dur; return `<button class="vd-chrow ${i === ci ? 'on' : ''}" onclick="VD.P.seek(${x[0]})"><span class="n">${MR(i + 1)}</span><span><b>${esc(x[1])}</b><small>${fmt(x[0])} • ${fmt(end - x[0])}</small></span></button>`; }).join('')}</div>` : '';
    const cm = VD.commentsOf ? VD.commentsOf(id) : [];
    const top = cm[0];
    const cmH = kidsM ? '' : VD.sec('chat', 'लोक काय म्हणतात', VD.all_(`VD.go('comments','${jsq(id)}')`, `कमेंट्स ${MR(cm.length)}`)) + `<button class="vd-cmprev" onclick="VD.go('comments','${jsq(id)}')">${top ? `<img class="vd-av" src="${esc(ip(top.av || 'a_you'))}" alt="" style="width:32px;height:32px">${top.t != null ? `<em>${fmt(top.t)}</em>` : ''}<span>${U(top.text)}</span>` : `${I('chat', 28)}<span>पहिली कमेंट लिहा</span>`}</button>`;
    const nx = VD.nextOf(v);
    const rel = VD.list((x) => x.id !== id && (!nx || x.id !== nx.id) && !x.ent && (x.ch === v.ch || x.cat === v.cat)).slice(0, 6);
    const nextH = VD.sec('v_play', 'पुढे पाहा', `<span class="vd-auto">आपोआप ${VD.sw(v.ent === 'series' ? D.set.autoEp : D.set.autoNext, `VD.toggleAuto('${v.ent === 'series' ? 'autoEp' : 'autoNext'}')`, 'आपोआप पुढचा')}</span>`) + (nx ? VD.vrow(nx, { meta: `${U(VD.ch(nx.ch).short)} • ${nx.course ? 'पुढचा धडा' : nx.series ? 'पुढचा भाग' : 'पुढे'} • ${fmt(nx.dur)}` }) : '') + rel.map((x) => VD.vrow(x)).join('');
    const tags = v.tags ? ` • <span class="vd-tag">${esc(v.tags)}</span>` : '';
    const stuck = !kidsM && v.cc && v.cc.length ? `<button class="vd-stuck" onclick="VD.stuck('${jsq(id)}')">${I('v_q', 20)}हे समजलं नाही?</button>` : '';
    return `<div class="vd-pspace"></div>${chNow}<div class="vd-wt"><h2>${U(v.title)}</h2><small>${num(v.views)} व्ह्यूज • ${ago(v.ago)}${tags}${v.rating && v.rating !== 'U' ? ` • <span class="vd-age">${esc(v.rating)}</span>` : ''}</small>${v.desc ? `<p class="vd-desc" onclick="this.classList.toggle('open')">${U(v.desc)}</p>` : ''}</div>${actions}${stuck}${chRow}${tools.length ? `<div class="vd-tools">${tools.join('')}</div>` : ''}${stepH}${prod}${chs}${cmH}${nextH}`;
  };
  VD.after.watch = () => { P.lastCh = -2; };
  VD.toggleAuto = (k) => { D.set[k] = !D.set[k]; save(); render(); };
  VD.toggleStep = () => { D.set.step = !D.set.step; save(); render(); toast(D.set.step ? 'स्टेप मोड चालू — प्रत्येक पायरीनंतर थांबेल' : 'स्टेप मोड बंद'); };
  VD.contact = (chId) => {
    const c = VD.ch(chId); const ph = c.phone || '';
    VD.sheet('संपर्क', `<div class="vd-menu">${ph ? VD.mi('m_phone', 'कॉल करा', `location.href='tel:${jsq(ph)}'`, ph) : ''}${VD.mi('chat', 'चॅनलला संदेश', `VD.closeSheet();VD.toast('संदेश सुविधा सर्व्हर जोडल्यावर — सध्या कॉल करा')`)}</div>`, esc(c.name) + ' • सावधान: आगाऊ पैसे पाठवू नका');
  };
  VD.stuck = (id) => {
    const t = el ? el.currentTime : 0; const v = VD.v(id); if (!v) return;
    (D.stuck[id] = D.stuck[id] || []).push(Math.round(t)); save();
    VD.sheet('हे समजलं नाही?', `<div class="vd-menu">${VD.mi('b_prev', '१५ सेकंद मागे जाऊन परत पाहा', `VD.closeSheet();VD.P.seek(Math.max(0,VD.P.el().currentTime-15))`)}${VD.mi('ai', 'व्हिडिओला विचारा', `VD.closeSheet();VD.go('ask','${jsq(id)}')`, 'याच भागाबद्दल प्रश्न')}${VD.mi('v_q', 'कमेंटमध्ये प्रश्न लिहा', `VD.closeSheet();VD.go('comments','${jsq(id)}')`)}</div>`, `${fmt(t)} वर नोंद केली — ${v.mine ? 'तुमच्या स्टुडिओत दिसेल' : 'निर्मात्याला कळेल (सर्व्हर जोडल्यावर)'}`);
  };
  VD.clip = (id) => {
    const v = VD.v(id); if (!v || !el) return; const t = Math.floor(el.currentTime); const d = Math.floor(v.dur || el.duration || 60);
    const a = Math.max(0, t - 10), b = Math.min(d, a + 30);
    VD.sheet('क्लिप कापा', `<div class="vd-form"><label>सुरुवात <b id="vdCa">${fmt(a)}</b><input type="range" id="vdCsa" min="0" max="${d}" value="${a}" oninput="document.getElementById('vdCa').textContent=VD.fmt(this.value)"></label><label>शेवट <b id="vdCb">${fmt(b)}</b><input type="range" id="vdCsb" min="0" max="${d}" value="${b}" oninput="document.getElementById('vdCb').textContent=VD.fmt(this.value)"></label><small class="vd-note">क्लिप जास्तीत जास्त ६० सेकंदांची • चॅट किंवा गटात पाठवा — ते तेवढाच भाग पाहतील</small><button class="vd-cta" onclick="VD.clipSend('${jsq(id)}')">${I('chat', 26)}चॅटमध्ये पाठवा</button></div>`, esc(v.title));
  };
  VD.clipSend = (id) => {
    let a = +document.getElementById('vdCsa').value, b = +document.getElementById('vdCsb').value;
    if (b <= a) { toast('शेवट सुरुवातीनंतर हवा'); return; } if (b - a > 60) b = a + 60;
    VD.shareTo(id, a, 'clip', b);
  };
  // क्लिप संपली की थांबा
  setInterval(() => { if (P.clipEnd && el && P.cur && el.currentTime >= P.clipEnd) { el.pause(); P.clipEnd = 0; toast('क्लिप संपली'); } }, 400);

  // ---------- प्लेअर सेटिंग्ज (बोर्ड ३) ----------
  VD.controls = () => {
    const s = D.set; const v = P.cur;
    const sp = [0.75, 1, 1.25, 1.5, 2];
    const row = (ill, t, sub, right) => `<div class="vd-srow">${I(ill, 34)}<span><b>${t}</b><small>${sub}</small></span>${right}</div>`;
    const sleep = P.sleepAt ? MR(Math.max(1, Math.round((P.sleepAt - Date.now()) / 60000))) + ' मि. बाकी' : P.sleepEp ? 'भाग संपल्यावर' : 'बंद';
    VD.sheet('प्लेअर सेटिंग्ज', `<div class="vd-sgrid">
      ${row('b_clock', 'वेग', MR(s.speed) + 'x', '')}
      <div class="vd-speeds">${sp.map((x) => `<button class="${s.speed === x ? 'on' : ''}" onclick="VD.P.setSpeed(${x});VD.controls()">${MR(x)}x</button>`).join('')}</div>
      ${row('v_hd', 'गुणवत्ता', v && v.mine ? 'मूळ गुणवत्ता (फोनमधली फाईल)' : '३६०p • कमी डेटा', '')}
      ${v && v.cc && v.cc.length ? row('v_cc', 'सबटायटल', s.cc ? 'मराठी ✓' : 'बंद', VD.sw(s.cc, 'VD.P.toggleCC();VD.controls()', 'सबटायटल')) : row('v_cc', 'सबटायटल', 'या व्हिडिओला सबटायटल नाहीत', '')}
      ${v && v.cc && v.cc.length ? `<div class="vd-speeds">${[['s', 'लहान'], ['m', 'मध्यम'], ['l', 'मोठी']].map(([k, l]) => `<button class="${s.ccSize === k ? 'on' : ''}" onclick="VD.D.set.ccSize='${k}';VD.save();VD.controls()">${l} अक्षरं</button>`).join('')}</div>` : ''}
      ${row('v_dub', 'मराठी आवाज (वाचून दाखवा)', 'सबटायटल फोनच्या मराठी आवाजात ऐका', VD.sw(s.voice, `VD.D.set.voice=!VD.D.set.voice;VD.save();if(!VD.D.set.voice)VD.hush();VD.controls()`, 'मराठी आवाज'))}
      ${row('x_phones', 'फक्त आवाज', 'चित्र बंद — स्क्रीन बंद ठेवूनही ऐका', VD.sw(s.audioOnly, 'VD.P.toggleAudio();VD.controls()', 'फक्त आवाज'))}
      ${v && v.steps ? row('v_step', 'स्टेप मोड', 'पायरी-पायरीने', VD.sw(s.step, 'VD.toggleStep();VD.controls()', 'स्टेप मोड')) : ''}
      ${row('m_sleep', 'झोप टायमर', sleep, '')}
      <div class="vd-speeds">${[[0, 'बंद'], [15, '१५ मि.'], [30, '३० मि.'], [60, '१ तास'], ['ep', 'भाग संपल्यावर']].map(([k, l]) => `<button onclick="VD.sleep('${k}')">${l}</button>`).join('')}</div>
      ${row('mic', 'बोलून चालवा', '“थांब”, “चालू”, “पुढे”, “मागे”', `<button class="vd-btn sm" onclick="VD.voiceCtl()">${I('mic', 18)}बोला</button>`)}
      ${v ? row('m_trim', 'क्लिप कापा', 'चॅट / गटात पाठवा', `<button class="vd-btn sm" onclick="VD.clip('${jsq(v.id)}')">कापा</button>`) : ''}
      ${row('b_download', 'Wi-Fi वर आपोआप डाउनलोड', '“नंतर पाहा” व कोर्सचे पुढचे ३ व्हिडिओ', VD.sw(s.wifiDl, 'VD.D.set.wifiDl=!VD.D.set.wifiDl;VD.save();VD.controls();VD.autoDl()', 'आपोआप डाउनलोड'))}
      ${row('v_course', 'आपोआप पुढचा व्हिडिओ', 'कोर्समधला पुढचा धडा', VD.sw(s.autoNext, 'VD.D.set.autoNext=!VD.D.set.autoNext;VD.save();VD.controls()', 'आपोआप पुढचा'))}
    </div>`);
  };
  VD.sleep = (k) => {
    P.sleepAt = 0; P.sleepEp = false;
    if (k === 'ep') { P.sleepEp = true; toast('हा व्हिडिओ संपल्यावर थांबेल'); }
    else if (+k) { P.sleepAt = Date.now() + (+k) * 60000; toast(MR(k) + ' मिनिटांनी थांबेल'); }
    else toast('झोप टायमर बंद');
    VD.controls();
  };
  VD.voiceCtl = () => {
    VD.closeSheet();
    VD.listen((t) => {
      if (/थांब|बंद|pause|stop/i.test(t)) { el && el.pause(); toast('थांबवलं'); }
      else if (/पुढ|next/i.test(t)) { if (D.set.step && P.cur && P.cur.steps) { el.play(); } else P.skip(10); }
      else if (/मागे|परत|back/i.test(t)) { if (D.set.step && P.cur && P.cur.steps && P.stepStop >= 0) P.seek(P.cur.steps[P.stepStop].t); else P.skip(-10); }
      else if (/चालू|सुरू|play/i.test(t)) { el && el.play(); }
      else toast(`“${t}” — समजलं नाही`);
    }, '“थांब”, “चालू”, “पुढे”, “मागे / परत दाखव”');
  };
  // Wi-Fi वर पुढचे व्हिडिओ आपोआप डाउनलोड
  VD.autoDl = async () => {
    if (!D.set.wifiDl || !navigator.onLine || VD.onMobile() || !media()) return;
    const ids = D.later.slice(0, 3);
    DATA.courses.forEach((c) => { const nx = c.lessons.find((id) => D.hist[c.lessons[0]] && !(D.hist[id] && D.hist[id].done)); if (nx) ids.push(nx); });
    for (const id of ids.slice(0, 3)) {
      const v = VD.v(id); if (!v || v.mine || D.dl[id]) continue;
      try { const r = await fetch(v.src); if (!r.ok) continue; const b = await r.blob(); D.dl[id] = await media().put(new File([b], id + '.mp4', { type: 'video/mp4' })); save(); } catch (e) {}
    }
  };

  // ---------- सुरुवात ----------
  window.renderVideoModule = function () {
    S.stack = []; S.arg = null; S.view = D.kids.on ? 'kids' : 'home';
    render(true);
    setTimeout(VD.autoDl, 3000);
    return true;
  };
  window.vdOnTab = (t) => {
    if (t === 'channel') return;
    VD.closeSheet(); const o = document.getElementById('vdOverlay'); if (o) o.remove();
    if (el && !el.paused) el.pause(); VD.hush(); if (box) box.classList.add('off'); document.body.classList.remove('vd-hasmini');
    if (VD.LV && VD.LV.rec) VD.liveEnd(false);
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('[data-tab]')) { document.body.classList.remove('vd-full'); VD.closeSheet(); if (el && !el.paused) el.pause(); VD.hush(); if (box) box.classList.add('off'); }
  }, true);
})();

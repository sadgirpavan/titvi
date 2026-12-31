// टिटवी पोस्ट — मुख्य भाग: माहिती, दृश्य व्यवस्था, पोस्ट कार्ड, फीड, पोस्ट उघडणं, प्रतिक्रिया, पुन्हा पोस्ट, पत्रकं
// X सारखी मजकूर-प्रधान रचना, पण टिटवीची स्वतःची: चावडी, गावकऱ्यांची टीप, मदत हवी, आधी–नंतर, आवाज पोस्ट.
(function () {
  const PS = (window.PS = window.PS || {});
  const DATA = (PS.DATA = window.PS_DATA || { users: {}, posts: [], replies: {}, notes: {}, rooms: [], notifs: [], rx: [] });
  const KEY = 'titvi_posts_v3';
  const BOOT = Date.now();
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const jsq = (s) => esc(String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const PH = (n) => {
    n = String(n || '');
    if (/^(\.\/|blob:|data:|https?:)/.test(n)) return n;
    if (n.startsWith('av-')) return './img/' + n + '.png';
    return n.includes('/') ? './img/' + n + '.webp' : './img/ps/' + n + '.webp';
  };
  const I = (n, s, st) => `<img class="ps-i" src="${esc(PH(n))}" alt="" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const MONTHS = ['जाने', 'फेब्रु', 'मार्च', 'एप्रि', 'मे', 'जून', 'जुलै', 'ऑग', 'सप्टें', 'ऑक्टो', 'नोव्हें', 'डिसें'];
  const uid = (p) => (p || 'x') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const k = (n) => { n = Math.max(0, Math.round(n || 0)); return n >= 1000 ? MR((n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '')) + ' ह' : MR(n); };
  const ago = (t) => {
    const m = Math.max(0, Math.round((Date.now() - t) / 60000));
    if (m < 1) return 'आत्ता'; if (m < 60) return MR(m) + ' मि';
    const h = Math.round(m / 60); if (h < 24) return MR(h) + ' ता';
    const d = Math.round(h / 24); if (d < 7) return MR(d) + ' दिवस';
    const dt = new Date(t); return MR(dt.getDate()) + ' ' + MONTHS[dt.getMonth()];
  };
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  Object.assign(PS, { esc, jsq, MR, PH, I, toast, uid, k, ago, today, BOOT });

  // ---------- या फोनवरची माहिती ----------
  const DEF = {
    me: { h: '', bio: '', place: '', cover: 'vd/p_sunrise', coverMid: '', joined: Date.now() },
    posts: [], replies: {}, rx: {}, rp: {}, votes: {}, saved: {}, views: {}, hist: {},
    cols: [{ id: 'c1', n: 'आवडते' }, { id: 'c2', n: 'शेती माहिती' }, { id: 'c3', n: 'पाककृती' }],
    follows: (DATA.follows || []).slice(),
    lists: [{ id: 'l1', n: 'शेतकरी मित्र', ic: 'mu/m_tractor', m: ['satish', 'dattu', 'priyanka', 'rahul'], priv: 0 }, { id: 'l2', n: 'गावातील खाती', ic: 'nw/n_gov', m: ['gp', 'school'], priv: 0 }],
    hidden: [], blocked: [], muted: ['शिवी'], reported: [], noteR: {}, myNotes: [], helped: {}, hands: {}, chavRem: {}, myRooms: [],
    drafts: [], sched: [], pinned: '', mineN: [],
    set: { hideCounts: 0, noDl: 0, kids: 0, reply: 'all', vis: 'all', blur: 1, limit: 0, big: 0, quiet: 1 },
    usage: { d: '', s: 0 }, lastSeen: 0, seenNow: 0, notifRead: 0
  };
  function load() {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { d = {}; }
    const o = Object.assign(JSON.parse(JSON.stringify(DEF)), d);
    o.set = Object.assign({}, DEF.set, d.set || {}); o.me = Object.assign({}, DEF.me, d.me || {}); o.usage = Object.assign({}, DEF.usage, d.usage || {});
    return o;
  }
  const D = (PS.D = load());
  function save() {
    if (D.mineN.length > 60) D.mineN = D.mineN.slice(0, 60);
    try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { toast('फोनमध्ये जागा कमी आहे'); }
  }
  PS.save = save;

  // ---------- लोक ----------
  const myName = () => localStorage.getItem('titvi_profile_name_v1') || 'टिटवी वापरकर्ता';
  const myHandle = () => D.me.h || 'titvi.user';
  PS.me = () => ({ id: 'me', name: myName(), h: myHandle(), av: 'av-me', bio: D.me.bio || '', place: D.me.place || '', fol: 0, ing: D.follows.length, me: 1 });
  PS.user = (id) => (id === 'me' ? PS.me() : (DATA.users[id] ? Object.assign({ id }, DATA.users[id]) : { id, name: '?', h: '', av: 'av-me' }));
  PS.byHandle = (h) => { h = String(h).toLowerCase(); if (h === myHandle().toLowerCase() || h === 'me') return 'me'; return Object.keys(DATA.users).find((x) => DATA.users[x].h.toLowerCase() === h) || null; };
  PS.av = (id, s, st) => {
    const u = PS.user(id); const off = u.av && !u.av.startsWith('av-') && !/\/a_|\/a2_/.test(u.av);
    if (id === 'me') return `<img class="ps-av" data-me="1" src="./img/av-me.png" alt="" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
    return off ? `<span class="ps-av ps-avi" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">${I(u.av, Math.round(s * 0.72))}</span>` : `<img class="ps-av" src="${esc(PH(u.av))}" alt="" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  };
  PS.badges = (u) => (u.off ? `<span class="ps-badge ok">नमुना खातं</span>` : '') + (u.role ? `<span class="ps-badge">${U(u.role)}</span>` : '');
  PS.follows = (id) => D.follows.includes(id);
  PS.follow = (id) => {
    const i = D.follows.indexOf(id);
    if (i >= 0) D.follows.splice(i, 1); else { D.follows.push(id); toast(PS.user(id).name + ' यांना जोडलं'); }
    save(); render();
  };

  // ---------- पोस्ट ----------
  let cache = null;
  PS.dirty = () => { cache = null; };
  PS.all = () => {
    if (cache) return cache;
    const s = DATA.posts.map((p) => Object.assign({ t: BOOT - (p.ago || 0) * 60000 }, p));
    cache = D.posts.concat(s).sort((a, b) => b.t - a.t);
    return cache;
  };
  PS.get = (id) => PS.all().find((p) => p.id === id) || null;
  PS.mine = (p) => p && p.u === 'me';
  PS.tags = (text) => (String(text || '').match(/#[\p{L}\p{M}\p{N}_]+/gu) || []).map((x) => x.slice(1));
  PS.thread = (th) => PS.all().filter((p) => p.thread === th).sort((a, b) => a.part - b.part);
  const BAD = ['शिवी', 'मूर्ख', 'हरामी'];
  PS.okPost = (p) => {
    if (!p) return false;
    if (D.hidden.includes(p.id) || D.blocked.includes(p.u)) return false;
    const txt = (p.text || '') + ' ' + ((p.card && (p.card.big + ' ' + p.card.small)) || '');
    const words = D.muted.concat(D.set.kids ? BAD : []);
    if (!PS.mine(p) && words.some((w) => w && txt.includes(w))) return false;
    if (D.set.kids && p.sens) return false;
    return true;
  };
  // आकडे: नमुना + तुमच्या कृती
  PS.cnt = (p) => {
    const c = p.c || {}; const x = Object.assign({ heart: 0, clap: 0, laugh: 0, namaste: 0, bulb: 0 }, c.x || {});
    const my = D.rx[p.id]; if (my) x[my] = (x[my] || 0) + 1;
    const myR = (D.replies[p.id] || []).reduce((a, r) => a + 1 + (r.sub || []).length, 0) + (DATA.replies[p.id] || []).reduce((a, r) => a + (r.mySub || 0), 0);
    const myQ = D.posts.filter((q) => q.quote === p.id).length;
    const tot = Object.values(x).reduce((a, b) => a + b, 0);
    return { x, tot, r: (c.r || 0) + myR, rp: (c.rp || 0) + (D.rp[p.id] ? 1 : 0), q: (c.q || 0) + myQ, v: (c.v || 0) + (D.views[p.id] || 0), s: (c.s || 0) + (D.saved[p.id] ? 1 : 0) };
  };
  PS.rxIcon = (key) => ((DATA.rx.find((r) => r[0] === key) || DATA.rx[0])[1]);
  PS.rxName = (key) => ((DATA.rx.find((r) => r[0] === key) || DATA.rx[0])[2]);
  PS.topRx = (p) => { const x = PS.cnt(p).x; return Object.keys(x).filter((a) => x[a] > 0).sort((a, b) => x[b] - x[a]).slice(0, 3); };

  // मजकूर: #विषय व @नाव दाबता येतात
  PS.rich = (text) => {
    let h = esc(String(text || '').replace(/@ME\b/g, '@' + myHandle()));
    h = h.replace(/#([\p{L}\p{M}\p{N}_]+)/gu, (m, t) => `<b class="ps-tag" onclick="event.stopPropagation();PS.go('tag','${jsq(t)}')">#${t}</b>`);
    h = h.replace(/@([a-z0-9._]+)/gi, (m, hd) => { const u = PS.byHandle(hd); return u ? `<b class="ps-tag" onclick="event.stopPropagation();PS.go('profile','${u}')">@${hd}</b>` : m; });
    return '<span data-notr>' + h.replace(/\n/g, '<br>') + '</span>'; // लिहिलेला मजकूर — भाषांतर नको
  };

  // ---------- दृश्य व्यवस्था ----------
  const S = (PS.S = { view: 'feed', arg: null, stack: [], tab: 'people', topic: 'सगळे' });
  const V = (PS.V = PS.V || {});
  PS.after = PS.after || {};
  PS.leave = PS.leave || {};
  const NOFAB = new Set(['compose', 'editor', 'voice', 'room', 'post', 'thread', 'insights', 'safety']);
  const NONAV = new Set(['compose', 'editor', 'voice', 'room', 'post', 'thread']);
  function render(force) {
    const v = document.getElementById('mainView'); if (!v) return;
    const w = v.querySelector('.ps-wrap');
    if (!force && !w) return;
    const st = w ? v.scrollTop : 0;
    const fn = V[S.view] || V.feed;
    let html = '';
    try { html = fn(S.arg); } catch (e) { console.error(e); html = `<div class="ps-empty">${I('p_block', 56)}<b>काहीतरी चुकलं</b><small>${esc(e.message || '')}</small><button class="ps-btn grad" onclick="PS.home()">फीडवर जा</button></div>`; }
    const fab = NOFAB.has(S.view) ? '' : `<button class="ps-fab" aria-label="नवीन पोस्ट" onclick="PS.compose()">${I('nw/b_edit', 34)}</button>`;
    v.innerHTML = `<div class="ps-wrap${D.set.big ? ' big' : ''}${NONAV.has(S.view) ? ' nonav' : ''}" data-view="${S.view}">${html}${fab}${NONAV.has(S.view) ? '' : PS.nav()}</div>`;
    v.querySelectorAll('button:not([class])').forEach((x) => { x.className = 'nb'; });
    if (!force) v.scrollTop = st;
    document.body.classList.add('ps-full');
    PS.hydrate(v);
    if (PS.after[S.view]) try { PS.after[S.view](S.arg); } catch (e) { console.error(e); }
  }
  PS.render = render;
  const leaveView = () => { const f = PS.leave[S.view]; if (f) try { f(); } catch (e) {} };
  PS.go = (view, arg) => {
    const v = document.getElementById('mainView');
    if (S.view === view && S.arg === (arg == null ? null : arg)) { render(true); return; }
    leaveView();
    S.stack.push([S.view, S.arg, v ? v.scrollTop : 0]); S.view = view; S.arg = arg == null ? null : arg;
    PS.closeSheet(); render(true); if (v) v.scrollTop = 0;
  };
  PS.back = () => {
    if (!S.stack.length) return false;
    leaveView();
    const [vw, arg, st] = S.stack.pop(); S.view = vw; S.arg = arg; render(true);
    const v = document.getElementById('mainView'); if (v) v.scrollTop = st || 0; return true;
  };
  PS.home = () => { leaveView(); S.stack = []; S.view = 'feed'; S.arg = null; render(true); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; };
  PS.tab = (view, arg) => { leaveView(); S.stack = view === 'feed' ? [] : [['feed', null, 0]]; S.view = view; S.arg = arg == null ? null : arg; PS.closeSheet(); render(true); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; };
  PS.exit = () => { leaveView(); PS.markSeen(); document.body.classList.remove('ps-full'); PS.closeSheet(); if (window.openTab) window.openTab('chats'); };
  window.psHandleBack = () => {
    if (document.getElementById('psView')) { PS.closeView(); return true; }
    if (document.getElementById('psRx')) { PS.closeRx(); return true; }
    if (document.getElementById('psSheet')) { PS.closeSheet(); return true; }
    if (!document.querySelector('#mainView .ps-wrap')) return false;
    if (S.view === 'compose' && PS.composeBack) { PS.composeBack(); return true; }
    if (S.view !== 'feed') { if (!PS.back()) PS.home(); return true; }
    return false;
  };

  // ---------- मदतनीस HTML ----------
  PS.rb = (ic, label, on, isz) => `<button class="ps-rb" aria-label="${label}" onclick="${on}">${I(ic, isz || 24)}</button>`;
  PS.head = (title, sub, right, onback) => `<div class="ps-top">${PS.rb('nw/b_back', 'मागे', onback || 'PS.back()||PS.home()')}<div class="ps-ttl"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;
  PS.chip = (ic, label, on, click, extra) => `<button class="ps-chip${on ? ' on' : ''}" onclick="${click || ''}" ${extra || ''}>${ic ? I(ic, 20) : ''}${label}</button>`;
  PS.tog = (on, click, label) => `<button class="ps-tog${on ? ' on' : ''}" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="${label || ''}" onclick="${click}"><i></i></button>`;
  PS.row = (ic, title, sub, right, click) => `<div class="ps-row"${click ? ` onclick="${click}"` : ''}>${ic ? I(ic, 32) : ''}<span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${right || (click ? '<i class="ps-chev">›</i>' : '')}</div>`;
  PS.empty = (ic, t, s, btn) => `<div class="ps-empty">${I(ic, 60)}<b>${t}</b>${s ? `<small>${s}</small>` : ''}${btn || ''}</div>`;
  PS.btn = (label, ic, click, cls) => `<button class="ps-btn ${cls || 'grad'}" onclick="${click}">${ic ? I(ic, 24) : ''}${label}</button>`;
  PS.sec = (ic, t, extra) => `<div class="ps-sec">${ic ? I(ic, 24) : ''}<b>${t}</b>${extra || ''}</div>`;
  PS.tabs = (items, cur, fn) => `<div class="ps-tabs">${items.map(([key, ic, l]) => `<button class="ps-tab${key === cur ? ' on' : ''}" onclick="${fn}('${key}')">${I(ic, 21)}${l}</button>`).join('')}</div>`;
  PS.nav = () => {
    const unread = PS.unread ? PS.unread() : 0;
    const cur = { feed: 'feed', find: 'find', tag: 'find', chav: 'chav', noti: 'noti', profile: S.arg === 'me' || S.arg == null ? 'me' : '' }[S.view] || '';
    const it = [['feed', 'vd/v_home', 'फीड', "PS.tab('feed')"], ['find', 'nw/b_search', 'शोधा', "PS.tab('find')"], ['chav', 'p_chavadi', 'चावडी', "PS.tab('chav')"], ['noti', 'nw/b_bell', 'सूचना', "PS.tab('noti')"], ['me', 'me', 'माझं', "PS.tab('profile','me')"]];
    return `<nav class="ps-nav">${it.map(([key, ic, l, on]) => `<button class="${key === cur ? 'on' : ''}" onclick="${on}">${ic === 'me' ? PS.av('me', 28) : I(ic, 28)}${key === 'noti' && unread ? `<em>${MR(unread)}</em>` : ''}<span>${l}</span></button>`).join('')}</nav>`;
  };

  // फोनमध्ये जपलेले फोटो/आवाज (IndexedDB) दाखवणं
  PS.hydrate = (root) => {
    const M = window.TitviMedia; if (!M) return;
    (root || document).querySelectorAll('[data-mid]').forEach(async (el) => {
      const id = el.getAttribute('data-mid'); el.removeAttribute('data-mid');
      const u = await M.url(id); if (!u) return;
      if (el.tagName === 'IMG') el.src = u; else el.style.backgroundImage = `url("${u}")`;
    });
    const av = localStorage.getItem('titvi_avatar_media_v1');
    if (av) (async () => { const u = await M.url(av); if (u) (root || document).querySelectorAll('img[data-me]').forEach((i) => { i.src = u; }); })();
  };
  PS.src = (m) => (m && typeof m === 'object' ? (m.mid ? 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' : PH(m.src)) : PH(m));
  PS.midAttr = (m) => (m && typeof m === 'object' && m.mid ? ` data-mid="${esc(m.mid)}"` : '');

  // ---------- खालचं पत्रक ----------
  PS.sheet = (title, html, sub) => {
    PS.closeSheet();
    const d = document.createElement('div'); d.id = 'psSheet'; d.className = 'ps-ov';
    d.innerHTML = `<div class="ps-sh" onclick="event.stopPropagation()"><i class="ps-grip"></i><div class="ps-shh"><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span><button class="ps-rb sm" aria-label="बंद करा" onclick="PS.closeSheet()">${I('nw/b_close', 20)}</button></div><div class="ps-shb">${html}</div></div>`;
    d.addEventListener('click', () => PS.closeSheet());
    document.body.appendChild(d);
    d.querySelectorAll('button:not([class])').forEach((x) => { x.className = 'nb'; });
    PS.hydrate(d);
  };
  PS.closeSheet = () => { const s = document.getElementById('psSheet'); if (s) s.remove(); };

  // ---------- पोस्ट कार्ड ----------
  function mediaHtml(p) {
    const ms = p.media || []; if (!ms.length) return '';
    const blur = p.sens && D.set.blur && !PS.mine(p);
    const n = Math.min(ms.length, 4);
    return `<div class="ps-media m${n}${blur ? ' blur' : ''}" onclick="event.stopPropagation();PS.viewer('${p.id}',0)">${ms.slice(0, 4).map((m, i) => `<img src="${esc(PS.src(m))}"${PS.midAttr(m)} alt="${esc(p.alt || '')}" onclick="event.stopPropagation();PS.viewer('${p.id}',${i})">`).join('')}${ms.length > 4 ? `<span class="more">+${MR(ms.length - 4)}</span>` : ''}${blur ? `<span class="ps-sens" onclick="event.stopPropagation();this.parentNode.classList.remove('blur');this.remove()">${I('p_hide', 26)}संवेदनशील फोटो, बघण्यासाठी दाबा</span>` : ''}</div>`;
  }
  function pollHtml(p) {
    const P = p.poll; const my = D.votes[p.id];
    const votes = P.votes.map((v, i) => v + (my === i ? 1 : 0)); const tot = votes.reduce((a, b) => a + b, 0) || 1;
    const ends = p.t + (P.hours || 24) * 3600000; const over = Date.now() > ends; const show = my != null || over || PS.mine(p);
    const left = Math.max(0, ends - Date.now()); const lh = Math.round(left / 3600000);
    return `<div class="ps-poll" onclick="event.stopPropagation()">${P.opts.map((o, i) => {
      const pc = Math.round(votes[i] * 100 / tot);
      return show ? `<div class="ps-opt res${my === i ? ' me' : ''}"><i style="width:${pc}%"></i><span>${my === i ? I('nw/b_check', 16) : ''}${U(o)}</span><b>${MR(pc)}%</b></div>`
        : `<button class="ps-opt" onclick="PS.vote('${p.id}',${i})"><span>${U(o)}</span></button>`;
    }).join('')}<small>${k(tot)} मतं • ${over ? 'मतदान संपलं' : lh >= 24 ? 'अजून ' + MR(Math.round(lh / 24)) + ' दिवस' : 'अजून ' + MR(Math.max(1, lh)) + ' तास'}${my != null ? ' • तुम्ही मत दिलं' : ''}</small></div>`;
  }
  PS.cardBg = (tpl) => (DATA.cards || {})[tpl] || (DATA.cards || {}).sunrise;
  function cardHtml(p) {
    const c = p.card || {}; const dark = c.tpl === 'paper';
    return `<div class="ps-cardp${dark ? ' dk' : ''}" style="background:${PS.cardBg(c.tpl)}"><i></i><i></i><b>${U(c.big)}</b>${c.small ? `<span>${U(c.small)}</span>` : ''}${c.by ? `<small>${U(c.by)}</small>` : ''}</div>`;
  }
  function baHtml(p) {
    const b = p.ba || {};
    const img = (x) => (x && typeof x === 'object' && x.mid ? `src="${PS.src(x)}" data-mid="${esc(x.mid)}"` : `src="${esc(PH(x))}"`);
    return `<div class="ps-ba" style="--c:50%" onclick="event.stopPropagation()"><img ${img(b.b)} alt="नंतर"><img class="a" ${img(b.a)} alt="आधी"><i class="ln"></i><span class="hd">${I('p_ba', 30)}</span>
<span class="lb l">${esc(b.la || 'आधी')}</span><span class="lb r">${esc(b.lb || 'आता')}</span><input type="range" min="0" max="100" value="50" aria-label="आधी आणि नंतर" oninput="this.parentNode.style.setProperty('--c',this.value+'%')"></div>`;
  }
  const WAVE = (seed, n) => { let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) % 9973; return Array.from({ length: n }, (_, i) => { s = (s * 7 + 13 + i) % 101; return 6 + (s % 20); }); };
  function voiceHtml(p) {
    const v = p.voice || {};
    return `<div class="ps-voice" onclick="event.stopPropagation()"><button class="ps-vplay" onclick="PS.playVoice('${p.id}')" aria-label="ऐका">${I(PS.playing === p.id ? 'nw/b_pause' : 'nw/b_play', 34)}</button><span class="ps-wave${PS.playing === p.id ? ' on' : ''}">${WAVE(p.id, 30).map((h) => `<i style="height:${h}px"></i>`).join('')}</span><small>${MR(Math.floor((v.dur || 0) / 60))}:${MR(String((v.dur || 0) % 60).padStart(2, '0'))}</small></div>${v.text ? `<div class="ps-vtxt">${I('mu/ai', 14)}${U(v.text)}</div>` : ''}`;
  }
  function helpHtml(p) {
    const h = p.help || {}; const K = (DATA.helpKinds || {})[h.kind] || ['मदत हवी', '#7c3aed', 'mu/group'];
    const n = (h.helpers || 0) + (D.helped[p.id] ? 1 : 0);
    const act = h.done ? `<span class="ps-hdone">${I('nw/b_check', 18)}मदत मिळाली, धन्यवाद!</span>`
      : PS.mine(p) ? `<button class="ps-btn ghost sm" onclick="event.stopPropagation();PS.helpDone('${p.id}')">${I('nw/b_check', 18)}मदत मिळाली</button>`
        : `<button class="ps-btn ${D.helped[p.id] ? 'ghost' : 'grad'} sm" onclick="event.stopPropagation();PS.help('${p.id}')">${I(D.helped[p.id] ? 'nw/b_check' : 'r_namaste', 18)}${D.helped[p.id] ? 'तुम्ही मदत करताय' : 'मी मदत करतो'}</button>`;
    return `<div class="ps-help${h.done ? ' done' : ''}" style="--hc:${K[1]}"><div class="ps-hh">${I(K[2], 22)}<b>${K[0]}</b>${p.km ? `<span>${I('vd/v_pin', 13)}${MR(p.km)} किमी</span>` : ''}</div><div class="ps-hf"><small>${MR(n)} जण मदत करतायत</small>${act}</div></div>`;
  }
  function noteHtml(p) {
    const n = (DATA.notes || {})[p.note]; if (!n) return '';
    const r = D.noteR[p.note];
    return `<div class="ps-note" onclick="event.stopPropagation()"><div class="ps-nh">${I('p_note', 26)}<b>गावकऱ्यांनी टीप जोडली</b></div><p>${U(n.text)}</p><small>${I('nw/b_link', 13)}स्रोत: ${esc(n.src)}</small>
<div class="ps-nf"><span>ही टीप उपयोगी आहे का?</span>${r ? `<em>${r === 'yes' ? 'तुम्ही "हो" म्हटलं' : 'तुम्ही "नाही" म्हटलं'} • धन्यवाद</em>` : `<span class="b"><button class="ps-chip sm" onclick="PS.rateNote('${p.note}','yes')">${I('nw/b_check', 16)}हो</button><button class="ps-chip sm" onclick="PS.rateNote('${p.note}','no')">${I('p_block', 16)}नाही</button></span>`}</div></div>`;
  }
  PS.quoteBox = (q) => {
    if (!q) return `<div class="ps-qt gone">ही पोस्ट आता उपलब्ध नाही</div>`;
    const u = PS.user(q.u); const pic = (q.media || [])[0] || (q.type === 'ba' ? q.ba.b : null);
    return `<div class="ps-qt" onclick="event.stopPropagation();PS.go('post','${q.id}')"><div class="ps-th">${PS.av(q.u, 20)}<b>${U(u.name)}</b><span class="ps-h">@${U(u.h)} • ${ago(q.t)}</span></div><div class="ps-qtt">${q.type === 'card' ? esc(q.card.big) : PS.rich((q.text || '').slice(0, 160))}${(q.text || '').length > 160 ? '…' : ''}</div>${pic ? `<img src="${esc(PS.src(pic))}"${PS.midAttr(pic)} alt="">` : ''}</div>`;
  };
  PS.acts = (p, big) => {
    const c = PS.cnt(p); const my = D.rx[p.id]; const hide = D.set.hideCounts && PS.mine(p);
    const n = (x) => (hide ? '' : x ? k(x) : '');
    const s = big ? 26 : 20;
    return `<div class="ps-acts${big ? ' big' : ''}" onclick="event.stopPropagation()">
<button class="ps-act" aria-label="उत्तर" onclick="PS.go('post','${p.id}');setTimeout(()=>PS.focusReply&&PS.focusReply(),60)">${I('nw/chat', s)}<span>${n(c.r)}</span></button>
<button class="ps-act${D.rp[p.id] ? ' on g' : ''}" aria-label="पुन्हा पोस्ट" onclick="PS.repostMenu('${p.id}')">${I('p_repost', s)}<span>${n(c.rp + c.q)}</span></button>
<button class="ps-act${my ? ' on' : ''}" aria-label="प्रतिक्रिया" onpointerdown="PS.lp(event,'${p.id}')" onpointerup="PS.lpUp(event,'${p.id}')" onpointerleave="PS.lpX()" onpointercancel="PS.lpX()" oncontextmenu="event.preventDefault()">${I(my ? PS.rxIcon(my) : 'nw/b_heart', s, my ? '' : 'filter:grayscale(.15)')}<span>${n(c.tot)}</span></button>
<button class="ps-act" aria-label="किती जणांनी पाहिलं" onclick="PS.go('insights','${p.id}')">${I('p_views', s)}<span>${hide ? '' : k(c.v)}</span></button>
<button class="ps-act${D.saved[p.id] ? ' on' : ''}" aria-label="सेव्ह" onclick="PS.saveToggle('${p.id}')">${I('nw/bmk', s, D.saved[p.id] ? '' : 'opacity:.55')}</button>
<button class="ps-act" aria-label="पाठवा" onclick="PS.share('${p.id}')">${I('nw/g_send', s)}</button></div>`;
  };
  PS.body = (p, big) => {
    let h = '';
    if (p.type === 'card') h += cardHtml(p);
    if (p.text) h += `<div class="ps-tt${big ? ' big' : ''}">${PS.rich(p.text)}</div>`;
    if (p.type === 'help') h += helpHtml(p);
    if (p.type === 'poll') h += pollHtml(p);
    if (p.type === 'voice') h += voiceHtml(p);
    if (p.type === 'ba') h += baHtml(p);
    h += mediaHtml(p);
    if (p.quote) h += PS.quoteBox(PS.get(p.quote));
    if (p.note) h += noteHtml(p);
    return h;
  };
  PS.card = (p, opt) => {
    opt = opt || {};
    let ctx = opt.ctx || '';
    if (p.type === 'repost') {
      const o = PS.get(p.of); if (!o || !PS.okPost(o)) return '';
      return PS.card(o, { ctx: `${I('p_repost', 16)}${U(PS.user(p.u).name)} यांनी पुन्हा पोस्ट केली`, key: p.id });
    }
    const u = PS.user(p.u);
    if (!ctx && p.quote) ctx = `${I('p_quote', 16)}टीपसह पुन्हा पोस्ट`;
    if (!ctx && D.pinned === p.id && opt.pin) ctx = `${I('nw/g_pin', 16)}पिन केलेली पोस्ट`;
    if (!ctx && D.rp[p.id] && !PS.mine(p)) ctx = `${I('p_repost', 16)}तुम्ही पुन्हा पोस्ट केली`;
    const th = p.thread && p.part === 1 && !opt.inThread ? `<button class="ps-thchip" onclick="event.stopPropagation();PS.go('thread','${p.thread}')">${I('p_thread', 18)}साखळी • ${MR(p.total)} भाग वाचा ›</button>` : '';
    const part = p.thread && opt.inThread ? `<span class="ps-badge">${I('p_thread', 13)}${MR(p.part)}/${MR(p.total)}</span>` : '';
    return `<article class="ps-tw${opt.cls ? ' ' + opt.cls : ''}" onclick="PS.go('post','${p.id}')">${ctx ? `<div class="ps-ctx">${ctx}</div>` : ''}<div class="ps-tr">
<span class="ps-avw" onclick="event.stopPropagation();PS.go('profile','${p.u}')">${PS.av(p.u, 44)}</span><div class="ps-tc">
<div class="ps-th"><b onclick="event.stopPropagation();PS.go('profile','${p.u}')">${U(u.name)}</b>${PS.badges(u)}<span class="ps-h">@${U(u.h)} • ${ago(p.t)}${p.edited ? ' • बदलली' : ''}</span>${part}<button class="ps-more" aria-label="आणखी" onclick="event.stopPropagation();PS.menu('${p.id}')">${I('nw/b_more', 20)}</button></div>
${PS.body(p)}${th}${PS.acts(p)}</div></div></article>`;
  };

  // ---------- फीड ----------
  PS.setTab = (t) => { S.tab = t; render(true); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; };
  PS.setTopic = (t) => { S.topic = t; render(true); };
  PS.feedList = () => {
    const all = PS.all().filter((p) => PS.okPost(p) && !(p.thread && p.part > 1));
    if (S.tab === 'people') return all.filter((p) => p.u === 'me' || D.follows.includes(p.u) || D.rp[p.id] || p.mention);
    if (S.tab === 'village') return all.filter((p) => p.loc || PS.user(p.u).off || p.u === 'me');
    return all.filter((p) => p.type !== 'repost' && (S.topic === 'सगळे' || p.top === S.topic));
  };
  PS.markSeen = () => { if (D.seenNow) { D.lastSeen = D.seenNow; D.seenNow = 0; save(); } };
  V.feed = () => {
    if (PS.publishDue) PS.publishDue();
    if (!D.seenNow) D.seenNow = Date.now();
    const list = PS.feedList();
    const top = `<div class="ps-top feed">${PS.rb('nw/b_back', 'टिटवी होम', 'PS.exit()')}<div class="ps-brand"><img src="${window.titviLogo()}" data-tlogo alt="">पोस्ट</div><button class="ps-rb me" aria-label="मेनू" onclick="PS.menuMain()">${PS.av('me', 40)}</button></div>`;
    const tabs = PS.tabs([['people', 'mu/group', 'माझे लोक'], ['village', 'nw/n_house', window.titviWorld && window.titviWorld() ? 'जवळचे' : 'गावात'], ['topics', 'p_hash', 'विषय']], S.tab, 'PS.setTab');
    let pre = '';
    if (PS.pending) pre += `<div class="ps-undo">${I('nw/b_clock', 22)}<span>पोस्ट ${MR(PS.pending.left)} सेकंदात जाईल</span><button class="ps-chip sm" onclick="PS.undoPost()">थांबवा</button></div>`;
    const lim = D.set.limit; if (lim && D.usage.d === today() && D.usage.s >= lim * 60) pre += `<div class="ps-calm">${I('p_chai', 44)}<span><b>आज ${MR(lim)} मिनिटं पोस्ट बघून झाल्या</b><small>थोडा ब्रेक घ्या, डोळ्यांना आराम, मनाला शांतता ☕</small></span></div>`;
    if (S.tab === 'village') {
      const room = (DATA.rooms || []).find((r) => r.live);
      if (room) pre += `<div class="ps-livebar" onclick="PS.go('room','${room.id}')">${I('p_chavadi', 46)}<span><em class="ps-live">थेट</em><small>चावडी • #${esc(room.tag)}</small><b>${U(room.title)}</b><i>${room.spk.slice(0, 4).map((x, i) => PS.av(x, 26, 'margin-left:' + (i ? -8 : 0) + 'px;border:2px solid #fff')).join('')}<small>${MR(room.lis + (D.hands.joined ? 1 : 0))} जण ऐकत आहेत</small></i></span><button class="ps-chip sm" onclick="event.stopPropagation();PS.go('room','${room.id}')">${I('nw/b_play', 16)}ऐका</button></div>`;
      const helpN = PS.all().filter((p) => p.type === 'help' && !(p.help || {}).done && PS.okPost(p)).length;
      if (helpN) pre += `<button class="ps-helpbar" onclick="PS.go('help')">${I('r_namaste', 26)}<span><b>गावात ${MR(helpN)} जणांना मदत हवी आहे</b><small>मदत बोर्ड बघा</small></span><i class="ps-chev">›</i></button>`;
    }
    if (S.tab === 'topics') pre += `<div class="ps-chips">${(DATA.topics || []).map(([t, ic]) => PS.chip(ic, t, S.topic === t, `PS.setTopic('${jsq(t)}')`)).join('')}</div>`;
    let body = '';
    if (!list.length) body = PS.empty('p_chai', S.tab === 'people' ? 'अजून काही पोस्ट नाहीत' : 'या विषयावर पोस्ट नाहीत', S.tab === 'people' ? 'लोकांना जोडा किंवा तुमची पहिली पोस्ट लिहा' : 'दुसरा विषय निवडा', PS.btn('पोस्ट लिहा', 'nw/b_edit', 'PS.compose()'));
    else {
      const seen = D.lastSeen || 0; let marked = false;
      list.forEach((p) => {
        if (S.tab === 'people' && D.set.quiet && !marked && seen && p.t <= seen) { marked = true; body += endCard(true); }
        body += PS.card(p);
      });
      if (S.tab === 'people' && D.set.quiet && !marked) body += endCard(false);
    }
    return top + `<div class="ps-panel">${tabs}${pre}${body}</div>`;
  };
  function endCard(mid) {
    return `<div class="ps-end">${I('p_chai', 52)}<span><b>${mid ? 'नवीन पोस्ट बघून झाल्या!' : 'आजच्या सगळ्या पोस्ट बघून झाल्या!'}</b><small>${mid ? 'खाली आधी पाहिलेल्या पोस्ट आहेत.' : 'उद्या नव्या येतील. तोपर्यंत एक कप चहा ☕'}</small></span>${mid ? '' : `<div class="ps-endb"><button class="ps-btn ghost sm" onclick="PS.tab('find')">${I('nw/flame', 18)}चर्चेत काय?</button><button class="ps-btn grad sm" onclick="PS.exit()">${I('nw/chat', 18)}चॅटवर जा</button></div>`}</div>`;
  }

  // ---------- पोस्ट उघडली ----------
  V.post = (id) => {
    const p = PS.get(id);
    if (!p) return PS.head('पोस्ट') + PS.empty('p_hide', 'ही पोस्ट आता उपलब्ध नाही');
    if (p.type === 'repost') return V.post(p.of);
    if (!PS.viewedOnce || PS.viewedOnce !== id) { PS.viewedOnce = id; D.views[id] = (D.views[id] || 0) + 1; save(); }
    const u = PS.user(p.u); const c = PS.cnt(p); const dt = new Date(p.t);
    const hm = dt.toLocaleTimeString(window.titviLoc(), { hour: 'numeric', minute: '2-digit' });
    const rxs = DATA.rx.filter(([key]) => c.x[key]).map(([key, ic]) => `<span class="ps-chip sm${D.rx[id] === key ? ' on' : ''}">${I(ic, 17)}${k(c.x[key])}</span>`).join('');
    const reps = PS.repliesHtml(id);
    return PS.head('पोस्ट', p.thread ? 'साखळी • भाग ' + MR(p.part) + '/' + MR(p.total) : '', PS.rb('nw/b_more', 'आणखी', `PS.menu('${id}')`)) +
      `<div class="ps-panel pad"><div class="ps-dh">${`<span onclick="PS.go('profile','${p.u}')">${PS.av(p.u, 50)}</span>`}<div class="ps-tc"><b class="ps-nm" onclick="PS.go('profile','${p.u}')">${U(u.name)} ${PS.badges(u)}</b><span class="ps-h">@${U(u.h)}</span></div>${p.u !== 'me' ? `<button class="ps-fol${PS.follows(p.u) ? ' on' : ''}" onclick="PS.follow('${p.u}')">${I('p_follow', 20)}${PS.follows(p.u) ? 'जोडलेले' : 'जोडा'}</button>` : ''}</div>
${PS.body(p, true)}
${p.thread ? `<button class="ps-thchip" onclick="PS.go('thread','${p.thread}')">${I('p_thread', 18)}पूर्ण साखळी (${MR(p.total)} भाग) ›</button>` : ''}
<div class="ps-meta">${esc(hm)} • ${MR(dt.getDate())} ${MONTHS[dt.getMonth()]} • ${I('p_views', 16)}<b>${k(c.v)}</b> जणांनी पाहिलं${p.edited ? ` • <u onclick="PS.history('${id}')">बदलली</u>` : ''}</div>
${D.set.hideCounts && PS.mine(p) ? '' : `<div class="ps-stats"><span><b>${k(c.rp)}</b> पुन्हा पोस्ट</span><span><b>${k(c.q)}</b> टीपसह</span><span><b>${k(c.tot)}</b> प्रतिक्रिया</span><span><b>${k(c.s)}</b> सेव्ह</span></div>`}
${rxs ? `<div class="ps-rxrow">${rxs}</div>` : ''}${PS.acts(p, true)}
${PS.mine(p) ? `<button class="ps-row-btn" onclick="PS.go('insights','${id}')">${I('vd/v_chart', 26)}पोस्टची आकडेवारी बघा<i class="ps-chev">›</i></button>` : ''}
<div class="ps-replies">${reps}</div></div>
<form class="ps-replybar" onsubmit="event.preventDefault();PS.sendReply('${id}')">${PS.av('me', 36)}<input id="psReplyIn" class="ps-in" autocomplete="off" placeholder="${PS.replyTo ? 'उत्तर द्या…' : '@' + esc(u.h) + ' ला उत्तर द्या…'}" maxlength="500"><button type="button" class="ps-rb sm" aria-label="बोलून लिहा" onclick="PS.dictate('psReplyIn')">${I('nw/mic', 24)}</button><button class="ps-rb sm" aria-label="पाठवा">${I('nw/g_send', 24)}</button></form>`;
  };
  PS.after.post = () => { const i = document.getElementById('psReplyIn'); if (i && PS.replyTo) i.placeholder = (PS.replyTo.name || '') + ' यांना उत्तर द्या…'; };
  PS.focusReply = () => { const i = document.getElementById('psReplyIn'); if (i) i.focus(); };
  function replyRow(r, pid, sub, parent) {
    const u = PS.user(r.u); const t = r.t || BOOT - (r.ago || 0) * 60000;
    const liked = D.rx['r:' + r.id];
    const body = r.voice ? `<div class="ps-voice sm"><button class="ps-vplay" onclick="PS.sayText('${jsq(r.voice.text)}','${r.id}')">${I(PS.playing === r.id ? 'nw/b_pause' : 'nw/b_play', 28)}</button><span class="ps-wave${PS.playing === r.id ? ' on' : ''}">${WAVE(r.id, 22).map((h) => `<i style="height:${h}px"></i>`).join('')}</span><small>०:${MR(String(r.voice.dur).padStart(2, '0'))}</small></div><div class="ps-vtxt">${I('mu/ai', 13)}${U(r.voice.text)}</div>` : `<div class="ps-rt">${PS.rich(r.text)}</div>`;
    return `<div class="ps-rp${sub ? ' sub' : ''}">${PS.av(r.u, sub ? 32 : 40)}<div class="ps-tc"><div class="ps-th"><b onclick="PS.go('profile','${r.u}')">${U(u.name)}</b>${(PS.get(pid) || {}).u === r.u ? '<span class="ps-badge">लेखक</span>' : ''}<span class="ps-h">@${U(u.h)} • ${ago(t)}</span></div>${body}
<div class="ps-rf"><button onclick="PS.replyAt('${pid}','${parent || r.id}','${jsq(u.name)}','${jsq(u.h)}')">उत्तर द्या</button><button class="${liked ? 'on' : ''}" onclick="PS.likeReply('${r.id}')">${I('nw/b_heart', 15, liked ? '' : 'filter:grayscale(1);opacity:.6')}${MR((r.x || 0) + (liked ? 1 : 0))}</button></div></div></div>`;
  }
  PS.repliesHtml = (pid) => {
    const all = (DATA.replies[pid] || []).map((r) => Object.assign({}, r, { sub: (r.sub || []).concat((D.replies[pid] || []).filter((m) => m.parent === r.id)) }))
      .concat((D.replies[pid] || []).filter((m) => !m.parent).map((r) => Object.assign({}, r, { sub: (D.replies[pid] || []).filter((m) => m.parent === r.id) })));
    if (!all.length) return `<div class="ps-noreply">${I('nw/chat', 34)}<span>अजून उत्तर नाही, पहिलं उत्तर तुम्ही द्या</span></div>`;
    return all.filter((r) => !D.blocked.includes(r.u)).map((r) => `<div class="ps-rpg">${replyRow(r, pid, false)}${(r.sub || []).map((s) => replyRow(s, pid, true, r.id)).join('')}</div>`).join('');
  };
  PS.replyTo = null;
  PS.replyAt = (pid, parent, name, h) => { PS.replyTo = { pid, parent, name }; const i = document.getElementById('psReplyIn'); if (i) { i.placeholder = name + ' यांना उत्तर द्या…'; if (!i.value) i.value = '@' + h + ' '; i.focus(); } };
  PS.sendReply = (pid) => {
    const i = document.getElementById('psReplyIn'); const text = (i && i.value || '').trim(); if (!text) { toast('आधी उत्तर लिहा ✍️'); if (i) i.focus(); return; }
    const p = PS.get(pid);
    if (p && p.reply === 'people' && !PS.mine(p) && !D.follows.includes(p.u)) { toast('या पोस्टवर फक्त लेखकाने जोडलेले लोक उत्तर देऊ शकतात'); return; }
    if (p && p.reply === 'none' && !PS.mine(p)) { toast('लेखकाने उत्तरं बंद केली आहेत'); return; }
    const r = { id: uid('r'), u: 'me', t: Date.now(), text, x: 0 };
    if (PS.replyTo && PS.replyTo.pid === pid) r.parent = PS.replyTo.parent;
    (D.replies[pid] = D.replies[pid] || []).push(r); PS.replyTo = null; save(); render();
    toast('उत्तर पोस्ट झालं');
  };
  PS.likeReply = (rid) => { const key = 'r:' + rid; if (D.rx[key]) delete D.rx[key]; else D.rx[key] = 'heart'; save(); render(); };

  // ---------- साखळी ----------
  V.thread = (th) => {
    const ps = PS.thread(th); if (!ps.length) return PS.head('साखळी') + PS.empty('p_thread', 'साखळी सापडली नाही');
    const u = PS.user(ps[0].u);
    return PS.head('साखळी', `${U(u.name)} • ${MR(ps.length)} भाग • ${ago(ps[0].t)}`, PS.rb('nw/b_share', 'पाठवा', `PS.share('${ps[0].id}')`)) +
      `<div class="ps-panel thread">${ps.map((p, i) => PS.card(p, { inThread: 1, cls: i < ps.length - 1 ? 'linked' : '' })).join('')}</div>
<div class="ps-dock"><button class="ps-btn ghost" onclick="PS.saveThread('${th}')">${I('nw/bmk', 24)}साखळी सेव्ह करा</button><button class="ps-btn grad" onclick="PS.readThread('${th}')">${I(PS.playing === 'th:' + th ? 'nw/b_pause' : 'nw/b_play', 24)}ऐका (${MR(ps.length)} भाग)</button></div>`;
  };
  PS.saveThread = (th) => { PS.thread(th).forEach((p) => { D.saved[p.id] = D.saved[p.id] || 'c1'; }); save(); toast('पूर्ण साखळी "आवडते" मध्ये सेव्ह केली'); };
  PS.readThread = (th) => {
    if (PS.playing === 'th:' + th) { PS.hush(); render(); return; }
    const txt = PS.thread(th).map((p, i) => 'भाग ' + (i + 1) + '. ' + (p.text || '').replace(/#/g, '')).join('. ');
    PS.sayText(txt, 'th:' + th);
  };

  // ---------- प्रतिक्रिया (दाबून ठेवा = ५ प्रतिक्रिया) ----------
  let lpT = null, lpFired = false;
  PS.lp = (e, id) => { lpFired = false; clearTimeout(lpT); lpT = setTimeout(() => { lpFired = true; lpT = null; PS.rxPick(id); }, 420); };
  PS.lpUp = (e, id) => { if (lpT) { clearTimeout(lpT); lpT = null; if (!lpFired) PS.react(id, D.rx[id] ? null : 'heart'); } };
  PS.lpX = () => { if (lpT) { clearTimeout(lpT); lpT = null; } };
  PS.react = (id, key) => {
    if (key && D.rx[id] === key) key = null;
    if (key) D.rx[id] = key; else delete D.rx[id];
    save(); PS.closeRx(); render();
    if (key && navigator.vibrate) try { navigator.vibrate(12); } catch (e) {}
  };
  PS.rxPick = (id) => {
    PS.closeRx();
    const d = document.createElement('div'); d.id = 'psRx'; d.className = 'ps-rxov';
    d.innerHTML = `<div class="ps-rxp" onclick="event.stopPropagation()"><small>प्रतिक्रिया निवडा</small><div>${DATA.rx.map(([key, ic, l]) => `<button class="nb${D.rx[id] === key ? ' on' : ''}" onclick="PS.react('${id}','${key}')">${I(ic, 46)}<span>${l}</span></button>`).join('')}</div></div>`;
    d.addEventListener('click', PS.closeRx);
    document.body.appendChild(d);
    if (navigator.vibrate) try { navigator.vibrate(18); } catch (e) {}
  };
  PS.closeRx = () => { const x = document.getElementById('psRx'); if (x) x.remove(); };

  // ---------- मत ----------
  PS.vote = (id, i) => { D.votes[id] = i; save(); render(); toast('मत नोंदवलं'); };

  // ---------- पुन्हा पोस्ट / सेव्ह / पाठवा ----------
  PS.repostMenu = (id) => {
    const on = !!D.rp[id];
    PS.sheet('पुन्हा पोस्ट', `<div class="ps-two"><button class="ps-big${on ? ' on' : ''}" onclick="PS.repost('${id}')">${I('p_repost', 44)}<b>${on ? 'पुन्हा पोस्ट काढा' : 'पुन्हा पोस्ट'}</b><small>${on ? 'तुमच्या लोकांच्या फीडमधून काढा' : 'जशीच्या तशी तुमच्या लोकांना'}</small></button>
<button class="ps-big" onclick="PS.closeSheet();PS.compose({quote:'${id}'})">${I('p_quote', 44)}<b>टीपसह</b><small>तुमचं मत जोडून पोस्ट करा</small></button></div>`);
  };
  PS.repost = (id) => { if (D.rp[id]) { delete D.rp[id]; toast('पुन्हा पोस्ट काढली'); } else { D.rp[id] = Date.now(); toast('पुन्हा पोस्ट केली'); } save(); PS.closeSheet(); render(); };
  PS.saveToggle = (id) => {
    if (D.saved[id]) { delete D.saved[id]; toast('सेव्हमधून काढली'); save(); render(); return; }
    D.saved[id] = 'c1'; save(); render();
    PS.sheet('सेव्ह केली', `<p class="ps-p">कोणत्या संग्रहात ठेवायची? (फक्त तुम्हाला दिसतं)</p><div class="ps-cols">${D.cols.map((c) => `<button class="${D.saved[id] === c.id ? 'on' : ''}" onclick="PS.setCol('${id}','${c.id}')">${I(c.id === 'c2' ? 'vd/l_folderg' : c.id === 'c3' ? 'lib/folderr' : 'lib/folder', 36)}<b>${U(c.n)}</b></button>`).join('')}<button onclick="PS.newCol('${id}')">${I('nw/b_plus', 36)}<b>नवा संग्रह</b></button></div>`);
  };
  PS.setCol = (id, c) => { D.saved[id] = c; save(); PS.closeSheet(); toast('“' + (D.cols.find((x) => x.id === c) || {}).n + '” मध्ये ठेवली'); render(); };
  PS.newCol = async (id) => { const n = ((await window.titviPrompt('नव्या संग्रहाचं नाव:')) || '').trim(); if (!n) return; const c = { id: uid('c'), n: n.slice(0, 30) }; D.cols.push(c); if (id) D.saved[id] = c.id; save(); PS.closeSheet(); toast('संग्रह बनवला'); render(); };
  PS.postText = (p) => {
    const u = PS.user(p.u);
    let t = p.type === 'card' ? (p.card.big + ' ' + (p.card.small || '')) : p.type === 'voice' ? ((p.text || '') + ' ' + ((p.voice || {}).text || '')) : (p.text || '');
    if (p.type === 'poll') t += '\n' + p.poll.opts.map((o, i) => (i + 1) + ') ' + o).join('\n');
    return `${u.name} (@${u.h}), टिटवी पोस्ट:\n${t.replace(/@ME\b/g, '@' + myHandle()).trim()}`;
  };
  PS.share = (id) => {
    const p = PS.get(id); if (!p) return;
    const chats = window.titviChatList ? window.titviChatList() : [];
    PS.shareSel = new Set();
    const ch = chats.length ? `<div class="ps-shr">${chats.slice(0, 8).map((c) => `<button class="nb" onclick="PS.pickChat(this,'${jsq(c.id)}')"><span>${c.avatar ? `<img src="${esc(c.avatar)}" alt="">` : `<b>${esc(c.initials || c.name.slice(0, 1))}</b>`}<i>${I('nw/b_check', 18)}</i></span><small>${U(c.name.split(' ')[0])}</small></button>`).join('')}</div>` : '';
    PS.sheet('पोस्ट पाठवा', `${ch}<div class="ps-grid4">
<button onclick="PS.sysShare('${id}')">${I('p_wa', 36)}<span>व्हॉट्सॲप / इतर</span></button><button onclick="PS.closeSheet();PS.repostMenu('${id}')">${I('p_repost', 36)}<span>पुन्हा पोस्ट</span></button>
<button onclick="PS.copyPost('${id}')">${I('nw/b_link', 36)}<span>मजकूर कॉपी</span></button><button onclick="PS.closeSheet();PS.saveToggle('${id}')">${I('nw/bmk', 36)}<span>सेव्ह</span></button></div>
${chats.length ? `<button class="ps-btn grad wide" onclick="PS.sendToChats('${id}')">${I('nw/g_send', 24)}निवडलेल्या चॅटमध्ये पाठवा</button>` : ''}`);
  };
  PS.pickChat = (el, cid) => { if (PS.shareSel.has(cid)) { PS.shareSel.delete(cid); el.classList.remove('on'); } else { PS.shareSel.add(cid); el.classList.add('on'); } };
  PS.sendToChats = (id) => {
    const p = PS.get(id); if (!PS.shareSel || !PS.shareSel.size) { toast('आधी चॅट निवडा'); return; }
    let n = 0; PS.shareSel.forEach((c) => { if (window.titviSendToChat && window.titviSendToChat(c, PS.postText(p))) n++; });
    PS.closeSheet(); toast(MR(n) + ' चॅटमध्ये पाठवली');
  };
  PS.sysShare = async (id) => {
    const t = PS.postText(PS.get(id)); PS.closeSheet();
    try { if (navigator.share) { await navigator.share({ text: t }); return; } } catch (e) { return; }
    PS.copyText(t);
  };
  PS.copyText = async (t) => { try { await navigator.clipboard.writeText(t); toast('कॉपी झालं, कुठेही पेस्ट करा'); } catch (e) { toast('कॉपी करता आलं नाही'); } };
  PS.copyPost = (id) => { PS.closeSheet(); PS.copyText(PS.postText(PS.get(id))); };

  // ---------- पोस्टचा मेनू ----------
  PS.menu = (id) => {
    const p = PS.get(id); if (!p) return; const u = PS.user(p.u); const mine = PS.mine(p);
    const canEdit = mine && Date.now() - p.t < 30 * 60000 && p.type !== 'poll';
    const rows = mine ? [
      ['nw/g_pin', D.pinned === id ? 'प्रोफाइलवरून पिन काढा' : 'प्रोफाइलवर पिन करा', '', `PS.pin('${id}')`],
      canEdit ? ['nw/b_edit', 'पोस्ट बदला', '३० मिनिटांच्या आत', `PS.closeSheet();PS.compose({edit:'${id}'})`] : null,
      ['vd/v_chart', 'आकडेवारी', '', `PS.closeSheet();PS.go('insights','${id}')`],
      ['nw/chat', 'कोण उत्तर देऊ शकतं', { all: 'सगळे', people: 'मी जोडलेले', none: 'कोणी नाही' }[p.reply || 'all'], `PS.replyCtl('${id}')`],
      ['nw/n_audio', 'ऐका', '', `PS.closeSheet();PS.sayPost('${id}')`],
      ['nw/b_trash', 'पोस्ट हटवा', '', `PS.delPost('${id}')`]
    ] : [
      ['nw/n_audio', 'ऐका', 'मोठ्याने वाचून दाखवा', `PS.closeSheet();PS.sayPost('${id}')`],
      ['nw/b_globe', 'भाषांतर', 'टिटवी AI ने', `PS.closeSheet();PS.translatePost('${id}')`],
      ['p_follow', PS.follows(p.u) ? u.name + ' यांना काढा' : u.name + ' यांना जोडा', '@' + u.h, `PS.closeSheet();PS.follow('${p.u}')`],
      ['p_list', 'यादीत जोडा', 'उदा. शेतकरी मित्र', `PS.addToList('${p.u}')`],
      ['p_note', 'टीप सुचवा', 'चुकीची माहिती वाटते?', `PS.closeSheet();PS.go('notes','${id}')`],
      ['p_hide', 'ही पोस्ट लपवा', 'फीडमधून काढा', `PS.hide('${id}')`],
      ['p_mute', 'असे शब्द नकोत', 'शब्द निवडा', `PS.closeSheet();PS.go('safety')`],
      ['mu/m_flag', 'तक्रार करा', '', `PS.report('${id}')`],
      ['p_block', '@' + u.h + ' ला ब्लॉक करा', 'पुन्हा दिसणार नाही', `PS.block('${p.u}')`]
    ];
    PS.sheet(mine ? 'माझी पोस्ट' : esc(u.name), `<div class="ps-menu">${rows.filter(Boolean).map(([ic, t, s, on]) => PS.row(ic, t, esc(s), '', on)).join('')}</div>`);
  };
  PS.pin = (id) => { D.pinned = D.pinned === id ? '' : id; save(); PS.closeSheet(); toast(D.pinned ? 'प्रोफाइलवर पिन केली' : 'पिन काढली'); render(); };
  PS.replyCtl = (id) => {
    PS.sheet('कोण उत्तर देऊ शकतं', `<div class="ps-menu">${[['all', 'nw/b_globe', 'सगळे'], ['people', 'mu/group', 'मी जोडलेले लोक'], ['none', 'nw/lock', 'कोणी नाही']].map(([key, ic, t]) => PS.row(ic, t, '', (PS.get(id).reply || 'all') === key ? I('nw/b_check', 22) : '', `PS.setReplyCtl('${id}','${key}')`)).join('')}</div>`);
  };
  PS.setReplyCtl = (id, key) => { const p = D.posts.find((x) => x.id === id); if (p) { p.reply = key; save(); PS.dirty(); } PS.closeSheet(); toast('बदल जतन केला'); render(); };
  PS.delPost = async (id) => {
    if (!(await window.titviConfirm('ही पोस्ट कायमची हटवायची? परत आणता येणार नाही.'))) return;
    const p = D.posts.find((x) => x.id === id);
    const ids = p && p.thread ? D.posts.filter((x) => x.thread === p.thread).map((x) => x.id) : [id];
    ids.forEach((x) => { const q = D.posts.find((y) => y.id === x); (q && q.media || []).forEach((m) => { if (m && m.mid && window.TitviMedia) window.TitviMedia.del(m.mid); }); });
    D.posts = D.posts.filter((x) => !ids.includes(x.id)); if (ids.includes(D.pinned)) D.pinned = '';
    save(); PS.dirty(); PS.closeSheet(); toast(ids.length > 1 ? 'पूर्ण साखळी हटवली' : 'पोस्ट हटवली');
    if (S.view === 'post' || S.view === 'thread') { if (!PS.back()) PS.home(); } else render();
  };
  PS.hide = (id) => { D.hidden.push(id); save(); PS.closeSheet(); toast('पोस्ट लपवली, सेटिंगमधून परत आणता येईल'); if (S.view === 'post') { if (!PS.back()) PS.home(); } else render(); };
  PS.block = async (u) => {
    if (!(await window.titviConfirm(PS.user(u).name + ' यांना ब्लॉक करायचं? त्यांच्या पोस्ट व उत्तरं दिसणार नाहीत.'))) return;
    if (!D.blocked.includes(u)) D.blocked.push(u); D.follows = D.follows.filter((x) => x !== u); save(); PS.closeSheet(); toast('ब्लॉक केलं'); if (!PS.back()) PS.home();
  };
  PS.report = (id) => {
    const rs = [['p_mute', 'शिवीगाळ / अपमान'], ['nw/n_check', 'खोटी माहिती'], ['p_block', 'फसवणूक / स्पॅम'], ['p_hide', 'अश्लील / संवेदनशील'], ['nw/m_shield', 'मुलांसाठी धोकादायक'], ['nw/b_more', 'इतर']];
    PS.sheet('तक्रार का?', `<div class="ps-menu">${rs.map(([ic, t]) => PS.row(ic, t, '', '', `PS.doReport('${id}','${jsq(t)}')`)).join('')}</div><p class="ps-p">तुमचं नाव लेखकाला कळणार नाही.</p>`);
  };
  PS.doReport = (id, why) => { D.reported.push({ id, why, t: Date.now() }); if (!D.hidden.includes(id)) D.hidden.push(id); save(); PS.closeSheet(); toast('तक्रार नोंदवली, पोस्ट तुमच्यासाठी लपवली'); if (S.view === 'post') { if (!PS.back()) PS.home(); } else render(); };
  PS.history = (id) => {
    const h = D.hist[id] || []; const p = PS.get(id);
    PS.sheet('बदलांचा इतिहास', `<div class="ps-hist"><div><small>आत्ताची</small><p>${U(p.text)}</p></div>${h.slice().reverse().map((x) => `<div><small>${ago(x.t)} पूर्वीची</small><p>${U(x.text)}</p></div>`).join('')}</div>`);
  };
  PS.addToList = (u) => {
    PS.sheet('यादीत जोडा', `<div class="ps-menu">${D.lists.map((l) => PS.row(l.ic, esc(l.n), MR(l.m.length) + ' जण', l.m.includes(u) ? I('nw/b_check', 22) : '', `PS.toggleList('${l.id}','${u}')`)).join('')}${PS.row('nw/b_plus', 'नवी यादी', '', '', `PS.closeSheet();PS.newList('${u}')`)}</div>`);
  };
  PS.toggleList = (lid, u) => { const l = D.lists.find((x) => x.id === lid); if (!l) return; const i = l.m.indexOf(u); if (i >= 0) l.m.splice(i, 1); else l.m.push(u); save(); PS.addToList(u); };

  // ---------- आवाज: ऐका ----------
  PS.playing = null; let audioEl = null;
  PS.hush = () => { try { speechSynthesis.cancel(); } catch (e) {} if (audioEl) { try { audioEl.pause(); } catch (e) {} audioEl = null; } PS.playing = null; };
  PS.sayText = (text, key) => {
    if (PS.playing === key) { PS.hush(); render(); return; }
    PS.hush();
    if (!('speechSynthesis' in window)) { toast('या फोनमध्ये वाचून दाखवण्याची सोय नाही'); return; }
    const u = new SpeechSynthesisUtterance(String(text).replace(/#/g, ''));
    const vs = speechSynthesis.getVoices(); const v = vs.find((x) => /^mr/i.test(x.lang)) || vs.find((x) => /^hi/i.test(x.lang));
    if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; u.rate = 0.95;
    u.onend = () => { if (PS.playing === key) { PS.playing = null; render(); } };
    PS.playing = key; render();
    try { speechSynthesis.speak(u); } catch (e) { PS.playing = null; toast('वाचून दाखवता आलं नाही'); }
  };
  PS.sayPost = (id) => { const p = PS.get(id); PS.sayText(PS.postText(p).split('\n').slice(1).join('. '), id); };
  PS.playVoice = async (id) => {
    const p = PS.get(id); if (!p) return;
    if (PS.playing === id) { PS.hush(); render(); return; }
    const v = p.voice || {};
    if (v.mid && window.TitviMedia) {
      PS.hush(); const u = await window.TitviMedia.url(v.mid); if (!u) { toast('आवाज सापडला नाही'); return; }
      audioEl = new Audio(u); PS.playing = id; audioEl.onended = () => { PS.playing = null; audioEl = null; render(); };
      audioEl.play().catch(() => { PS.playing = null; toast('आवाज वाजवता आला नाही'); render(); }); render(); return;
    }
    PS.sayText(v.text || p.text, id);
  };

  // ---------- बोलून लिहा ----------
  PS.dictate = (inputId) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('या फोनमध्ये बोलून लिहायची सोय नाही, कृपया टाइप करा'); return; }
    const rec = new SR(); rec.lang = 'mr-IN'; rec.interimResults = false;
    toast('बोला… ऐकतोय');
    rec.onresult = (e) => { const t = e.results[0][0].transcript || ''; const i = document.getElementById(inputId); if (i) { i.value = (i.value ? i.value + ' ' : '') + t; i.dispatchEvent(new Event('input')); i.focus(); } };
    rec.onerror = () => toast('आवाज ऐकू आला नाही, पुन्हा प्रयत्न करा');
    try { rec.start(); } catch (e) { toast('माइक सुरू करता आला नाही'); }
  };

  // ---------- फोटो बघा ----------
  PS.viewer = (id, i) => {
    const p = PS.get(id); if (!p || !(p.media || []).length) return;
    PS.closeView(); PS.vw = { id, i: i || 0 };
    const d = document.createElement('div'); d.id = 'psView'; d.className = 'ps-view';
    document.body.appendChild(d); PS.drawView();
  };
  PS.drawView = () => {
    const d = document.getElementById('psView'); if (!d) return; const p = PS.get(PS.vw.id); const ms = p.media; const m = ms[PS.vw.i];
    const canDl = !(PS.mine(p) ? false : p.noDl);
    d.innerHTML = `<div class="ps-vtop"><button class="ps-rb" onclick="PS.closeView()" aria-label="बंद">${I('nw/b_close', 22)}</button><span>${MR(PS.vw.i + 1)} / ${MR(ms.length)}</span>${canDl ? `<button class="ps-rb" onclick="PS.download()" aria-label="डाउनलोड">${I('nw/b_download', 24)}</button>` : '<i></i>'}</div>
<img src="${esc(PS.src(m))}"${PS.midAttr(m)} alt="${esc(p.alt || '')}">${ms.length > 1 ? `<button class="ps-vnav l" onclick="PS.vstep(-1)" aria-label="मागचा">${I('nw/b_back', 26)}</button><button class="ps-vnav r" onclick="PS.vstep(1)" aria-label="पुढचा">${I('nw/b_back', 26, 'transform:scaleX(-1)')}</button>` : ''}
${p.alt ? `<div class="ps-valt">${I('nw/n_audio', 18)}${U(p.alt)}</div>` : ''}`;
    d.querySelectorAll('button:not([class])').forEach((x) => { x.className = 'nb'; });
    PS.hydrate(d);
    let sx = null; d.ontouchstart = (e) => { sx = e.touches[0].clientX; }; d.ontouchend = (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) PS.vstep(dx < 0 ? 1 : -1); sx = null; };
  };
  PS.vstep = (n) => { const p = PS.get(PS.vw.id); PS.vw.i = (PS.vw.i + n + p.media.length) % p.media.length; PS.drawView(); };
  PS.closeView = () => { const x = document.getElementById('psView'); if (x) x.remove(); };
  PS.download = () => { const im = document.querySelector('#psView > img'); if (!im) return; const a = document.createElement('a'); a.href = im.src; a.download = 'titvi-post.jpg'; document.body.appendChild(a); a.click(); a.remove(); toast('फोटो सेव्ह होतोय'); };

  // ---------- वापराचा वेळ (शांत फीड) ----------
  setInterval(() => {
    if (!document.body.classList.contains('ps-full') || document.visibilityState !== 'visible') return;
    if (D.usage.d !== today()) D.usage = { d: today(), s: 0 };
    D.usage.s += 15; if (D.usage.s % 60 === 0) save();
  }, 15000);

  // ---------- सुरुवात ----------
  window.renderPostsModule = function () {
    S.stack = []; S.arg = null; S.view = 'feed';
    render(true);
    return true;
  };
  window.psOnTab = (t) => { if (t !== 'post') { PS.closeSheet(); PS.closeRx(); PS.closeView(); PS.hush(); leaveView(); PS.markSeen(); } };
  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('[data-tab]')) { document.body.classList.remove('ps-full'); PS.closeSheet(); PS.hush(); }
  }, true);
})();

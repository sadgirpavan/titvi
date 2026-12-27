// टिटवी न्यूज — कागदी वर्तमानपत्रासारखं (डिझाईननुसार)
// मुख्य भाग: डेटा, दृश्य व्यवस्था, होम, पेपर स्टँड, पेपर व आवृत्ती, ई-पेपर उघडणं, माझा सकाळचा पेपर, सेटिंग्ज
// ई-पेपर नेहमी पेपरच्या अधिकृत साइटवर उघडतो; पानं ॲपमध्ये कॉपी होत नाहीत.
(function () {
  const NW = (window.NW = window.NW || {});
  const DATA = (NW.DATA = window.NW_DATA || { papers: [], districts: [], issue: {} });
  const KEY = 'titvi_news_v1';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const jsq = (s) => esc(String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const PH = (n) => (String(n).startsWith('./') || String(n).startsWith('blob:') || String(n).startsWith('data:') ? n : './img/nw/' + n + '.webp');
  const I = (n, s, st) => `<img class="nw-i" src="${esc(PH(n))}" alt="" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => ymd(new Date());
  const MONTHS = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'];
  const WD = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
  const WDS = ['र', 'सो', 'मं', 'बु', 'गु', 'शु', 'श'];
  const mrDate = (d) => `${WD[d.getDay()]}, ${MR(d.getDate())} ${MONTHS[d.getMonth()]} ${MR(d.getFullYear())}`;
  const rs = (n) => '₹' + MR(Math.round(n).toLocaleString('en-IN'));
  Object.assign(NW, { esc, jsq, MR, PH, I, toast, today, ymd, mrDate, MONTHS, WD, WDS, rs, pad });

  // ---------- या फोनवरची माहिती ----------
  const DEF = {
    pins: ['lokmat', 'loksatta'], myPapers: [], ed: {}, district: 'जळगाव',
    routine: { ids: ['lokmat', 'loksatta', 'titvi'], time: '06:30', days: [0, 1, 1, 1, 1, 1, 1], remind: true },
    read: { date: '', ids: [] }, days: {}, streak: { last: '', n: 0, best: 0 }, resume: {},
    set: { big: false, elder: false, night: false, listenTitvi: true, size: 1, autoRead: false, data: true, n_paper: true, n_titvi: true, n_gov: true, n_fc: true, n_mine: false },
    clips: [], notes: [], saved: [], myNews: [], myAds: [], myGreet: [], myLetters: [], fc: [], myPhotos: [], likes: {}, kidsAns: null,
    dlv: { vendor: { name: '', phone: '', time: 'सकाळी ६ ते ७' }, subs: [], pause: null, paid: {} },
    puz: { date: '', cross: {}, sud: [], streak: { last: '', n: 0 } }, govRem: {}, remindShown: '', foldSeen: ''
  };
  function load() {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { d = {}; }
    const o = Object.assign(JSON.parse(JSON.stringify(DEF)), d);
    o.set = Object.assign({}, DEF.set, d.set || {}); o.routine = Object.assign({}, DEF.routine, d.routine || {});
    o.dlv = Object.assign({}, DEF.dlv, d.dlv || {}); o.dlv.vendor = Object.assign({}, DEF.dlv.vendor, (d.dlv || {}).vendor || {});
    o.puz = Object.assign({}, DEF.puz, d.puz || {});
    return o;
  }
  const D = (NW.D = load());
  function save() {
    const ks = Object.keys(D.days); if (ks.length > 70) ks.sort().slice(0, ks.length - 70).forEach((k) => delete D.days[k]);
    try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { toast('फोनमध्ये जागा कमी आहे'); }
  }
  NW.save = save;

  // ---------- पेपर ----------
  const TITVI = { id: 'titvi', name: 'टिटवी', s: 'टि', titvi: 1, lang: 'mr', ed: [] };
  NW.papers = () => DATA.papers.concat(D.myPapers);
  NW.paper = (id) => (id === 'titvi' ? TITVI : NW.papers().find((p) => p.id === id) || null);
  NW.ptile = (p, s, cls) => p && p.titvi
    ? `<span class="nw-pt titvi ${cls || ''}" style="--s:${s}px"><b><i>टि</i></b></span>`
    : `<span class="nw-pt ${cls || ''}" style="--s:${s}px"><b>${esc(p ? p.s : '?')}</b><i></i><i></i><i></i></span>`;
  NW.edOf = (p) => D.ed[p.id] || (p.ed || []).find((e) => e === D.district) || (p.ed || [])[0] || '';
  NW.host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } };
  NW.openUrl = (u) => {
    const B = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser;
    if (B && B.open) { B.open({ url: u }).catch(() => window.open(u, '_blank')); return; }
    try { window.open(u, '_blank', 'noopener'); } catch (e) { location.href = u; }
  };
  NW.share = async (text, url) => {
    try { if (navigator.share) { await navigator.share(url ? { text, url } : { text }); return; } } catch (e) { return; }
    try { await navigator.clipboard.writeText(text + (url ? ' ' + url : '')); toast('कॉपी झालं — कुठेही पेस्ट करा'); } catch (e) { toast(text); }
  };

  // आज वाचलं (मालिका)
  NW.readToday = () => (D.read.date === today() ? D.read.ids : []);
  NW.markRead = (id) => {
    const t = today();
    if (D.read.date !== t) D.read = { date: t, ids: [] };
    if (!D.read.ids.includes(id)) D.read.ids.push(id);
    if (D.streak.last !== t) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      D.streak.n = D.streak.last === ymd(y) ? D.streak.n + 1 : 1;
      D.streak.last = t; D.streak.best = Math.max(D.streak.best || 0, D.streak.n);
    }
    D.days[t] = 1; save();
  };
  NW.streakN = () => { const t = today(); const y = new Date(); y.setDate(y.getDate() - 1); return D.streak.last === t || D.streak.last === ymd(y) ? D.streak.n : 0; };
  NW.next = () => {
    const done = NW.readToday();
    const id = D.routine.ids.find((x) => !done.includes(x));
    if (!id) { toast('आजचे सगळे पेपर वाचून झाले! उद्या भेटू.'); return; }
    if (id === 'titvi') { NW.markRead('titvi'); NW.go(D.foldSeen === today() ? 'p1' : 'fold'); return; }
    NW.go('reader', id);
  };
  NW.openPaper = (id) => {
    const p = NW.paper(id); if (!p) return;
    if (p.titvi) { NW.markRead('titvi'); NW.go('p1'); return; }
    NW.markRead(id); NW.openUrl(p.url); render(true);
  };

  // ---------- दृश्य व्यवस्था ----------
  const S = (NW.S = { view: 'home', arg: null, stack: [] });
  const V = (NW.V = NW.V || {});
  NW.after = NW.after || {};
  const TBL = new Set(['fold', 'p1', 'p2', 'p3', 'p4', 'epaper']);
  function render(force) {
    const v = document.getElementById('mainView'); if (!v) return;
    const w = v.querySelector('.nw-wrap');
    if (!force && !w) return;
    const st = w ? v.scrollTop : 0;
    const fn = V[S.view] || V.home;
    let html = '';
    try { html = fn(S.arg); } catch (e) { console.error(e); html = `<div class="nw-empty">${I('b_close', 56)}<b>काहीतरी चुकलं</b><small>${esc(e.message || '')}</small><button class="nw-cta" onclick="NW.home()">होमवर जा</button></div>`; }
    const z = [0.92, 1, 1.12, 1.28][D.set.size] || 1;
    v.innerHTML = `<div class="nw-wrap ${TBL.has(S.view) ? 'tbl' : 'np'}${D.set.elder ? ' elder' : ''}${D.set.big ? ' big' : ''}" data-view="${S.view}" style="--nwz:${z}">${html}</div>`;
    v.querySelectorAll('button:not([class])').forEach((x) => { x.className = 'nb'; });
    if (!force) v.scrollTop = st;
    document.body.classList.add('nw-full');
    if (NW.after[S.view]) try { NW.after[S.view](S.arg); } catch (e) { console.error(e); }
  }
  NW.render = render;
  NW.go = (view, arg) => {
    const v = document.getElementById('mainView');
    if (S.view === view && S.arg === (arg == null ? null : arg)) { render(true); return; }
    S.stack.push([S.view, S.arg, v ? v.scrollTop : 0]); S.view = view; S.arg = arg == null ? null : arg;
    NW.closeSheet(); render(true); if (v) v.scrollTop = 0;
  };
  NW.back = () => {
    if (!S.stack.length) return false;
    const [vw, arg, st] = S.stack.pop(); S.view = vw; S.arg = arg; render(true);
    const v = document.getElementById('mainView'); if (v) v.scrollTop = st || 0; return true;
  };
  NW.home = () => { S.stack = []; S.view = 'home'; S.arg = null; render(true); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; };
  NW.tab = (view, arg) => { S.stack = view === 'home' ? [] : [['home', null, 0]]; S.view = view; S.arg = arg == null ? null : arg; NW.closeSheet(); render(true); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; };
  window.nwHandleBack = () => {
    if (document.getElementById('nwSheet')) { NW.closeSheet(); return true; }
    if (!document.querySelector('#mainView .nw-wrap')) return false;
    if (S.view !== 'home') { if (!NW.back()) NW.home(); return true; }
    return false;
  };

  // ---------- खालची पत्रक-खिडकी ----------
  NW.sheet = (title, html, sub) => {
    NW.closeSheet();
    const d = document.createElement('div'); d.id = 'nwSheet'; d.className = 'nw-ov';
    d.innerHTML = `<div class="nw-sheet" onclick="event.stopPropagation()"><div class="nw-shh"><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span><button class="nw-rb" aria-label="बंद करा" onclick="NW.closeSheet()">${I('b_close', 20)}</button></div><div class="nw-shb">${html}</div></div>`;
    d.addEventListener('click', () => NW.closeSheet());
    document.body.appendChild(d);
  };
  NW.closeSheet = () => { const s = document.getElementById('nwSheet'); if (s) s.remove(); };

  // ---------- मदतनीस (HTML) ----------
  NW.rb = (ic, label, on, isz) => `<button class="nw-rb" aria-label="${label}" onclick="${on}">${I(ic, isz || 22)}</button>`;
  NW.head = (title, sub, ill, right, onback) => `<div class="nw-top">${NW.rb('b_back', 'मागे', onback || 'NW.back()||NW.home()')}${ill ? I(ill, 34) : ''}<div class="nw-tt"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;
  NW.sec = (ic, title, extra) => `<div class="nw-sec">${ic ? I(ic, 26) : ''}<b>${title}</b>${extra || ''}</div>`;
  NW.more = (label, on) => `<button class="nw-more" onclick="${on}">${label} ›</button>`;
  NW.chip = (ic, label, on, click, extra) => `<button class="nw-chip${on ? ' on' : ''}" onclick="${click || ''}" ${extra || ''}>${ic ? I(ic, 20) : ''}${label}</button>`;
  NW.tog = (on, click, label) => `<button class="nw-tog${on ? ' on' : ''}" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="${label || ''}" onclick="${click}"><i></i></button>`;
  NW.row = (ic, title, sub, right, click) => `<div class="nw-row"${click ? ` onclick="${click}"` : ''}>${ic ? I(ic, 34) : ''}<span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${right || ''}</div>`;
  NW.ok = (t) => `<span class="nw-ok">${I('b_check', 15)}${t || 'तपासलेली बातमी'}</span>`;
  NW.tag = (t, cls) => `<span class="nw-tag ${cls || ''}">${t}</span>`;
  NW.tile = (ic, label, click) => `<button class="nw-tile" onclick="${click}">${I(ic, 44)}<span>${label}</span></button>`;
  NW.bar = (inner) => `<div class="nw-bar">${inner}</div>`;
  NW.cta = (label, ic, click, cls) => `<button class="nw-cta ${cls || ''}" onclick="${click}">${ic ? I(ic, 26) : ''}${label}</button>`;
  NW.empty = (ic, t, s) => `<div class="nw-empty">${I(ic, 56)}<b>${t}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  NW.nav = (active) => {
    const it = [['home', 'n_paper', 'होम', "NW.tab('home')"], ['stand', 'n_stand', 'स्टँड', "NW.tab('stand')"], ['titvi', 'n_archive', 'टिटवी पेपर', "NW.tab('p1')"], ['clips', 'm_trim', 'कात्रणं', "NW.tab('clips')"], ['settings', 'b_gear', 'सेटिंग', "NW.tab('settings')"]];
    return `<nav class="nw-nav">${it.map(([k, ic, l, on]) => `<button class="${k === active ? 'on' : ''}" onclick="${on}">${I(ic, 28)}<span>${l}</span></button>`).join('')}</nav>`;
  };
  NW.toggle = (path) => { const ks = path.split('.'); let o = D; for (let i = 0; i < ks.length - 1; i++) o = o[ks[i]]; o[ks[ks.length - 1]] = !o[ks[ks.length - 1]]; save(); render(); };

  // ---------- मराठी आवाज (ऐका) ----------
  const T = (NW.T = { on: false, rate: 1, voice: '' });
  NW.voices = () => { try { return speechSynthesis.getVoices().filter((v) => /^(mr|hi)/i.test(v.lang)); } catch (e) { return []; } };
  NW.say = (text, opt) => {
    opt = opt || {};
    if (!('speechSynthesis' in window)) { toast('या फोनमध्ये वाचून दाखवण्याची सोय नाही'); return false; }
    try { speechSynthesis.cancel(); } catch (e) {}
    const u = new SpeechSynthesisUtterance(text);
    const vs = speechSynthesis.getVoices();
    const v = vs.find((x) => x.name === T.voice) || vs.find((x) => /^mr/i.test(x.lang)) || vs.find((x) => /^hi/i.test(x.lang));
    if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; u.rate = opt.rate || T.rate || 1;
    u.onend = () => { T.on = false; opt.onend && opt.onend(); };
    u.onerror = () => { T.on = false; };
    T.on = true; speechSynthesis.speak(u); return true;
  };
  NW.hush = () => { try { speechSynthesis.cancel(); } catch (e) {} T.on = false; };

  // ---------- होम (वर्तमानपत्राच्या पहिल्या पानासारखं) ----------
  V.home = () => {
    const d = new Date();
    const ids = D.routine.ids.filter((x) => NW.paper(x));
    const done = NW.readToday().filter((x) => ids.includes(x));
    const names = ids.map((x) => NW.paper(x).name);
    const nm = names.length > 1 ? names.slice(0, -1).join(', ') + ' आणि ' + names[names.length - 1] : names[0] || '';
    const left = ids.length - done.length;
    const sn = NW.streakN();
    const ear = (ic, a, b, on) => `<button class="nw-ear" onclick="${on}">${I(ic, 26)}<b>${a}</b><small>${b}</small></button>`;
    const mast = `<div class="nw-hm"><div class="nw-hmeta"><span>${mrDate(d)}</span><span>तुमचं रोजचं वर्तमानपत्र</span></div>
      <div class="nw-hmr">${ear('flame', sn ? MR(sn) + ' दिवस' : 'आज सुरू', 'सलग वाचन', "NW.go('routine')")}<div class="nw-hname">वर्तमानपत्र</div>${ear('v_sun', 'हवामान', 'IMD अंदाज', "NW.go('daily')")}</div>
      <div class="nw-hslog">शांत • तपासलेलं • आपलं</div></div>`;
    const q = ids.map((x) => { const p = NW.paper(x); return `<span class="nw-qp${done.includes(x) ? ' done' : ''}">${NW.ptile(p, 32)}<b>${U(p.name)}</b>${done.includes(x) ? I('b_check', 15) : ''}</span>`; }).join('');
    const lead = ids.length ? `<div class="nw-lead"><div class="nw-kick">माझा सकाळचा पेपर</div>
      <div class="nw-lh">${left ? `आजचे ${MR(ids.length)} पेपर तयार — ${esc(nm)}` : 'आजचे सगळे पेपर वाचून झाले!'}</div>
      <div class="nw-ld">${left ? (done.length ? `${MR(done.length)} वाचून झाले. उरलेले ${MR(left)} वाचायचे आहेत.` : 'तुमच्या क्रमाने एकामागून एक उघडतील.') : `सलग ${MR(sn)} दिवस वाचन — छान! उद्या पुन्हा भेटू.`}</div>
      <div class="nw-qps">${q}</div>
      <div class="nw-btns">${left ? `<button class="nw-cta" onclick="NW.next()">${I('b_play', 22)}पुढचा पेपर उघडा</button>` : `<button class="nw-cta" onclick="NW.go('daily')">${I('v_sun', 22)}रोजचं पान वाचा</button>`}<button class="nw-ghost" onclick="NW.go('routine')">${I('b_edit', 20)}क्रम</button></div></div>`
      : `<div class="nw-lead"><div class="nw-lh">तुमचा सकाळचा पेपर निवडा</div><button class="nw-cta" onclick="NW.go('routine')">${I('b_plus', 22)}पेपर निवडा</button></div>`;
    const pins = D.pins.map((x) => NW.paper(x)).filter(Boolean);
    const list = (pins.length ? pins : NW.papers()).slice(0, 4);
    const lc = `<div class="nw-hc"><div class="nw-hch">पेपर स्टँड</div>${list.map((p) => `<button class="nw-hrow" onclick="NW.go('paper','${jsq(p.id)}')">${NW.ptile(p, 28)}<span>${U(p.name)}</span>${NW.readToday().includes(p.id) ? I('b_check', 15) : ''}</button>`).join('')}<button class="nw-more" onclick="NW.go('stand')">सर्व ${MR(NW.papers().length)} पेपर ›</button></div>`;
    const L = DATA.issue.p1 ? DATA.issue.p1.lead : null;
    const rc = L ? `<button class="nw-hc nw-ht" onclick="NW.go(D_fold())"><div class="nw-hch">टिटवी साप्ताहिक</div><img src="${PH(L.photo)}" alt="" class="nw-hti"><b>${U(L.title.split(';')[0])}</b><small>${esc(DATA.issue.date.split(',')[0])}चा अंक • ${MR(DATA.issue.pages)} पानं</small><span class="nw-more">पेपर उघडा ›</span></button>` : '';
    const T12 = [['v_sun', 'रोजचं पान', 'daily'], ['n_cross', 'कोडी', 'puzzle'], ['n_job', 'जाहिराती', 'ads'], ['n_cake', 'शुभेच्छा', 'greet'], ['n_gov', 'सरकारी बातमी', 'gov'], ['n_cycle', 'घरपोच पेपर', 'delivery'], ['n_check', 'खरं की खोटं?', 'fact'], ['n_press', 'तुम्हीही पत्रकार', 'reporter'], ['n_letter', 'वाचकांची पत्रं', 'letters'], ['n_archive', 'जुने अंक', 'archive'], ['t_kids', 'बालगाथा', 'kids'], ['l_photo', 'गावचे क्षण', 'photos']];
    const idx = `<div class="nw-idx"><div class="nw-idxh">आतल्या पानांवर</div><div class="nw-tiles">${T12.map(([ic, l, v]) => NW.tile(ic, l, `NW.go('${v}')`)).join('')}</div></div>`;
    const calm = `<div class="nw-calm">${I('m_shield', 30)}<span><b>शांत पेपर.</b> रील्स नाहीत, ब्रेकिंगचा गोंगाट नाही. ई-पेपर फक्त अधिकृत साइटवर, गावची बातमी तपासूनच.</span></div>`;
    const right = NW.rb('b_search', 'शोधा', "NW.go('stand')") + NW.rb('b_bell', 'सूचना', "NW.go('settings')");
    return `<div class="nw-top">${NW.rb('b_back', 'मागे', "openTab('chats')")}<span style="flex:1"></span>${right}</div>${mast}${lead}<div class="nw-hcols">${lc}<i class="nw-vr"></i>${rc}</div>${idx}${calm}${NW.nav('home')}`;
  };
  window.D_fold = () => (D.foldSeen === today() ? 'p1' : 'fold');

  // ---------- पेपर स्टँड ----------
  S.sf = 'all';
  V.stand = () => {
    const t = NW.readToday();
    const row = (p) => {
      const pin = D.pins.includes(p.id);
      return `<div class="nw-prow" data-name="${esc(p.name)}" onclick="NW.go('paper','${jsq(p.id)}')">${NW.ptile(p, 48)}<span><b>${U(p.name)}</b><small>${esc(NW.edOf(p) ? NW.edOf(p) + ' आवृत्ती' : 'तुम्ही जोडलेला')} • ${esc(NW.host(p.url))}</small><em class="${t.includes(p.id) ? 'rd' : ''}">${t.includes(p.id) ? I('b_check', 14) + 'आज वाचला' : 'अधिकृत साइटवर उघडेल'}</em></span><button class="nw-star${pin ? ' on' : ''}" aria-label="${pin ? 'पिन काढा' : 'पिन करा'}" onclick="event.stopPropagation();NW.pin('${jsq(p.id)}')">${I('b_star', 26)}</button></div>`;
    };
    let ps = NW.papers();
    if (S.sf === 'pin') ps = ps.filter((p) => D.pins.includes(p.id));
    if (S.sf === 'mine') ps = ps.filter((p) => p.mine);
    const pinned = S.sf === 'all' ? ps.filter((p) => D.pins.includes(p.id)) : [];
    const rest = S.sf === 'all' ? ps.filter((p) => !D.pins.includes(p.id)) : ps;
    const srch = `<label class="nw-srch">${I('b_search', 22)}<input type="search" placeholder="पेपरचं नाव शोधा…" oninput="NW.filterStand(this.value)" aria-label="पेपर शोधा"></label>`;
    const chips = `<div class="nw-chips">${NW.chip(null, 'सर्व पेपर', S.sf === 'all', "NW.S.sf='all';NW.render()")}${NW.chip('b_star', 'पिन केलेले', S.sf === 'pin', "NW.S.sf='pin';NW.render()")}${NW.chip('b_plus', 'मी जोडलेले', S.sf === 'mine', "NW.S.sf='mine';NW.render()")}${NW.chip('g_pin', 'जिल्हा: ' + esc(D.district), false, 'NW.pickDistrict()')}</div>`;
    const body = (pinned.length ? `<div class="nw-lbl">पिन केलेले — रोज वर दिसतात</div>${pinned.map(row).join('')}<div class="nw-lbl">सर्व मराठी पेपर</div>` : '') + (rest.length ? rest.map(row).join('') : NW.empty('n_stand', S.sf === 'mine' ? 'तुम्ही अजून पेपर जोडला नाही' : 'पिन केलेला पेपर नाही', 'खालच्या बटणाने तुमचा पेपर जोडा'));
    const note = `<div class="nw-note">${I('b_link', 24)}<span>प्रत्येक पेपर त्याच्या <b>अधिकृत साइटवर</b> उघडतो. काही पेपरसाठी त्यांच्या साइटवर लॉग-इन लागू शकतं.</span></div>`;
    return NW.head('पेपर स्टँड', `${MR(NW.papers().length)} मराठी पेपर • अधिकृत ई-पेपर`, 'n_stand', NW.rb('b_plus', 'पेपर जोडा', 'NW.addPaper()')) + srch + chips + `<div id="nwStand">${body}</div>` + note + `<button class="nw-addp" onclick="NW.addPaper()">${I('b_plus', 22)}तुमचा पेपर जोडा (नाव व लिंक)</button>` + NW.nav('stand');
  };
  NW.filterStand = (q) => { q = q.trim(); document.querySelectorAll('#nwStand .nw-prow').forEach((r) => { r.style.display = !q || r.dataset.name.includes(q) ? '' : 'none'; }); };
  NW.pin = (id) => { const i = D.pins.indexOf(id); if (i >= 0) D.pins.splice(i, 1); else D.pins.push(id); save(); render(); };
  NW.pickDistrict = () => NW.sheet('तुमचा जिल्हा', `<div class="nw-grid3">${DATA.districts.map((d) => `<button class="nw-chip${d === D.district ? ' on' : ''}" onclick="NW.setDistrict('${jsq(d)}')">${esc(d)}</button>`).join('')}</div>`, 'आवृत्ती आपोआप तुमच्या जिल्ह्याची निवडली जाईल');
  NW.setDistrict = (d) => { D.district = d; save(); NW.closeSheet(); render(); };
  NW.addPaper = () => NW.sheet('तुमचा पेपर जोडा', `<label class="nw-fl">पेपरचं नाव<input id="nwPn" class="nw-in" maxlength="30" placeholder="उदा. सामना"></label><label class="nw-fl">अधिकृत ई-पेपरची लिंक<input id="nwPu" class="nw-in" type="url" placeholder="https://..."></label><div class="nw-hint">पेपरच्या स्वतःच्या साइटची लिंकच टाका. टिटवी पानं कॉपी करत नाही, फक्त ती साइट उघडतं.</div><button class="nw-cta" onclick="NW.savePaper()">${I('b_check', 22)}जोडा</button>`);
  NW.savePaper = () => {
    const n = (document.getElementById('nwPn').value || '').trim(); let u = (document.getElementById('nwPu').value || '').trim();
    if (!n) { toast('पेपरचं नाव लिहा'); return; }
    if (u && !/^https?:\/\//i.test(u)) u = 'https://' + u;
    try { new URL(u); } catch (e) { toast('योग्य लिंक टाका'); return; }
    const id = 'u' + Date.now(); const s = (window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('mr', { granularity: 'grapheme' }).segment(n)].map((x) => x.segment) : [...n]).slice(0, 2).join('');
    D.myPapers.push({ id, name: n, s, url: u, lang: 'mr', ed: [], mine: 1 }); D.pins.push(id); save(); NW.closeSheet(); toast('पेपर जोडला'); render();
  };

  // ---------- पेपर व आवृत्ती ----------
  S.pday = 0;
  V.paper = (id) => {
    const p = NW.paper(id); if (!p) return NW.head('पेपर', '') + NW.empty('n_stand', 'पेपर सापडला नाही');
    const inR = D.routine.ids.includes(id);
    const days = [];
    for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - i); days.push(`<button class="nw-day${S.pday === i ? ' on' : ''}" onclick="NW.S.pday=${i};NW.render()"><b>${MR(d.getDate())}</b><span>${i ? WDS[d.getDay()] : 'आज'}</span></button>`); }
    const ed = (p.ed || []).map((e) => NW.chip(e === NW.edOf(p) ? 'g_pin' : null, esc(e), e === NW.edOf(p), `NW.setEd('${jsq(id)}','${jsq(e)}')`)).join('');
    const head = `<div class="nw-card nw-ph">${NW.ptile(p, 72)}<span><b>${U(p.name)}</b><small>मराठी दैनिक • ${esc(NW.host(p.url))}</small><span class="nw-tags">${NW.ok('अधिकृत साइट')}${D.pins.includes(id) ? NW.tag('पिन केलेला') : ''}</span></span></div>`;
    const resume = D.resume[id] ? `<div class="nw-note">${I('bmk', 24)}<span>मागच्या वेळी <b>पान ${MR(D.resume[id].p)}</b> वर थांबला होता.</span></div>` : '';
    const opts = `<div class="nw-card">${NW.row('flame', 'माझ्या सकाळच्या पेपरमध्ये', inR ? 'क्रम: ' + MR(D.routine.ids.indexOf(id) + 1) : 'जोडला नाही', NW.tog(inR, `NW.inRoutine('${jsq(id)}')`, 'सकाळचा पेपर'))}${NW.row('b_clock', 'रोज आठवण', 'ॲप उघडल्यावर • ' + MR(D.routine.time), NW.tog(D.routine.remind, "NW.toggle('routine.remind')", 'आठवण'))}${p.mine ? NW.row('b_trash', 'हा पेपर काढा', 'तुम्ही जोडलेला', `<button class="nw-sbtn" onclick="NW.delPaper('${jsq(id)}')">काढा</button>`) : ''}</div>`;
    const note = `<div class="nw-note">${I('m_shield', 26)}<span>टिटवी पेपरची पानं कॉपी किंवा साठवत नाही. <b>वाचन पेपरच्या स्वतःच्या साइटवर</b> होतं — टिटवी फक्त आवृत्ती, जागा आणि आठवण लक्षात ठेवतं. ${S.pday ? 'जुना अंक पेपरच्या साइटवर तारीख निवडून पाहा.' : ''}</span></div>`;
    return NW.head('पेपर व आवृत्ती', 'तारीख आणि जिल्हा निवडा', '', NW.rb('b_share', 'लिंक शेअर', `NW.share('${jsq(p.name)} — अधिकृत ई-पेपर','${jsq(p.url)}')`)) + head + NW.sec('cal', 'कोणत्या दिवसाचा?') + `<div class="nw-days">${days.join('')}</div>` + (ed ? NW.sec('g_pin', 'आवृत्ती') + `<div class="nw-chips">${ed}</div>` : '') + resume + opts + note + NW.bar(NW.cta('अधिकृत ई-पेपर उघडा', 'n_epaper', `NW.go('reader','${jsq(id)}')`));
  };
  NW.setEd = (id, e) => { D.ed[id] = e; save(); render(); };
  NW.inRoutine = (id) => { const i = D.routine.ids.indexOf(id); if (i >= 0) D.routine.ids.splice(i, 1); else { if (D.routine.ids.length >= 5) { toast('जास्तीत जास्त ५ पेपर'); return; } D.routine.ids.push(id); } save(); render(); };
  NW.delPaper = (id) => { D.myPapers = D.myPapers.filter((p) => p.id !== id); D.pins = D.pins.filter((x) => x !== id); D.routine.ids = D.routine.ids.filter((x) => x !== id); save(); NW.back() || NW.home(); };

  // ---------- ई-पेपर उघडणं (अधिकृत साइट) ----------
  V.reader = (id) => {
    const p = NW.paper(id); if (!p) return NW.head('ई-पेपर', '') + NW.empty('n_stand', 'पेपर सापडला नाही');
    const ids = D.routine.ids; const k = ids.indexOf(id); const done = NW.readToday();
    const nx = ids.find((x) => x !== id && !done.includes(x));
    const url = `<div class="nw-url">${I('lock', 18)}<span><b>${U(p.name)} • अधिकृत ई-पेपर</b><small>${esc(NW.host(p.url))} • पेपरची स्वतःची साइट</small></span></div>`;
    const q = k >= 0 ? `<div class="nw-queue">${I('flame', 20)}<span>माझा सकाळचा पेपर: <b>${MR(k + 1)} / ${MR(ids.length)}</b></span><span class="nw-qmini">${ids.map((x) => NW.ptile(NW.paper(x), 22, done.includes(x) ? 'dim' : '')).join('')}</span></div>` : '';
    const r = D.resume[id];
    const card = `<div class="nw-card nw-rc">${NW.ptile(p, 76)}<b class="nw-rct">${U(p.name)}</b><small>${esc(NW.edOf(p) ? NW.edOf(p) + ' आवृत्ती • ' : '')}${mrDate(new Date())}</small>
      ${r ? `<div class="nw-resume">${I('bmk', 22)}<span>मागच्या वेळी <b>पान ${MR(r.p)}</b> वर थांबला होता — साइटवर तिथून पुढे वाचा.</span></div>` : ''}
      <button class="nw-cta" onclick="NW.openPaper('${jsq(id)}')">${I('n_epaper', 26)}${done.includes(id) ? 'पुन्हा उघडा' : 'अधिकृत साइटवर उघडा'}</button>
      <div class="nw-hint">पेपर त्याच्या स्वतःच्या साइटवर उघडेल. वाचून झाल्यावर टिटवीत परत या.</div></div>`;
    const tools = `<div class="nw-tools"><button onclick="NW.markPage('${jsq(id)}')">${I('bmk', 28)}<span>इथे थांबलो</span></button><button onclick="NW.share('${jsq(p.name)} — आजचा ई-पेपर','${jsq(p.url)}')">${I('b_share', 28)}<span>लिंक शेअर</span></button><button onclick="NW.go('paper','${jsq(id)}')">${I('g_pin', 28)}<span>आवृत्ती</span></button><button onclick="NW.go('routine')">${I('b_edit', 28)}<span>क्रम</span></button></div>`;
    const nxt = nx ? `<button class="nw-next" onclick="${nx === 'titvi' ? "NW.markRead('titvi');NW.go(D_fold())" : `NW.go('reader','${jsq(nx)}')`}"><span>पुढे: <b>${U(NW.paper(nx).name)}</b></span>›</button>` : (k >= 0 && done.includes(id) ? `<div class="nw-note">${I('m_trophy', 26)}<span>आजचा सकाळचा पेपर पूर्ण! सलग <b>${MR(NW.streakN())} दिवस</b>.</span></div>` : '');
    return `<div class="nw-top">${NW.rb('b_back', 'मागे', 'NW.back()||NW.home()')}${url}</div>` + q + card + tools + nxt;
  };
  NW.markPage = (id) => NW.sheet('कोणत्या पानावर थांबलात?', `<div class="nw-grid6">${Array.from({ length: 24 }, (_, i) => `<button class="nw-chip${D.resume[id] && D.resume[id].p === i + 1 ? ' on' : ''}" onclick="NW.setPage('${jsq(id)}',${i + 1})">${MR(i + 1)}</button>`).join('')}</div>`, 'पुढच्या वेळी आठवण करून देऊ');
  NW.setPage = (id, n) => { D.resume[id] = { p: n, at: Date.now() }; save(); NW.closeSheet(); toast('पान ' + MR(n) + ' लक्षात ठेवलं'); render(); };

  // ---------- माझा सकाळचा पेपर ----------
  V.routine = () => {
    const ids = D.routine.ids.filter((x) => NW.paper(x)); const done = NW.readToday();
    const items = ids.map((x, i) => { const p = NW.paper(x); return `<div class="nw-ritem"><b class="nw-rn">${MR(i + 1)}</b>${NW.ptile(p, 42)}<span><b>${U(p.name)}</b><small>${p.titvi ? 'टिटवी साप्ताहिक • मंगळवारचा अंक' : esc(NW.edOf(p) + ' आवृत्ती')}</small></span>${done.includes(x) ? NW.ok('वाचला') : ''}<span class="nw-ud"><button aria-label="वर" onclick="NW.moveR(${i},-1)" ${i ? '' : 'disabled'}>▲</button><button aria-label="खाली" onclick="NW.moveR(${i},1)" ${i < ids.length - 1 ? '' : 'disabled'}>▼</button></span><button class="nw-x" aria-label="काढा" onclick="NW.inRoutine('${jsq(x)}')">${I('b_close', 18)}</button></div>`; }).join('');
    const lst = `<div class="nw-card">${items || '<div class="nw-hint">अजून पेपर निवडला नाही.</div>'}${ids.length < 5 ? `<button class="nw-addp in" onclick="NW.addRoutine()">${I('b_plus', 20)}पेपर जोडा (जास्तीत जास्त ५)</button>` : ''}</div>`;
    const days = D.routine.days.map((on, i) => `<button class="nw-wd${on ? ' on' : ''}" onclick="NW.D.routine.days[${i}]=NW.D.routine.days[${i}]?0:1;NW.save();NW.render()">${WDS[i]}</button>`);
    const time = `<div class="nw-card"><div class="nw-trow">${I('b_clock', 42)}<span><small>रोज आठवण (ॲप उघडल्यावर)</small><input type="time" class="nw-time" value="${esc(D.routine.time)}" onchange="NW.D.routine.time=this.value;NW.save()" aria-label="आठवणीची वेळ"></span>${NW.tog(D.routine.remind, "NW.toggle('routine.remind')", 'आठवण')}</div><div class="nw-wds">${days.slice(1).concat(days[0]).join('')}</div></div>`;
    const mon = new Date(); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
    let wk = '';
    for (let i = 0; i < 7; i++) { const d = new Date(mon); d.setDate(mon.getDate() + i); const k = ymd(d); const fut = k > today(); wk += `<span class="nw-wk">${I('flame', 26, D.days[k] ? '' : 'filter:grayscale(1);opacity:' + (fut ? '.15' : '.35'))}<small>${WDS[d.getDay()]}</small></span>`; }
    const streak = `<div class="nw-card"><div class="nw-trow">${I('m_trophy', 44)}<span><b>वाचनाची मालिका — ${MR(NW.streakN())} दिवस</b><small>सर्वात मोठी: ${MR(D.streak.best || 0)} दिवस</small></span></div><div class="nw-wks">${wk}</div></div>`;
    const opts = `<div class="nw-card">${NW.row('n_dict', 'मोठी अक्षरं', 'टिटवीत अक्षरं मोठी', NW.tog(D.set.big, "NW.toggle('set.big')", 'मोठी अक्षरं'))}${NW.row('n_audio', 'टिटवी ऐकून', 'चहा घेताना ऐकायला', NW.tog(D.set.listenTitvi, "NW.toggle('set.listenTitvi')", 'ऐकून'))}</div>`;
    return NW.head('माझा सकाळचा पेपर', 'तुमचे पेपर, तुमचा क्रम, एका बटणावर', 'flame') + NW.sec(null, 'कोणते पेपर, कोणत्या क्रमाने?') + lst + time + streak + opts + NW.bar(NW.cta('आत्ता वाचायला सुरू करा', 'b_playw', 'NW.next()'));
  };
  NW.moveR = (i, dir) => { const a = D.routine.ids; const j = i + dir; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; save(); render(); };
  NW.addRoutine = () => {
    const ps = [TITVI].concat(NW.papers()).filter((p) => !D.routine.ids.includes(p.id));
    NW.sheet('पेपर जोडा', ps.length ? `<div class="nw-menu">${ps.map((p) => `<button class="nw-mi" onclick="NW.closeSheet();NW.inRoutine('${jsq(p.id)}')">${NW.ptile(p, 36)}<span><b>${U(p.name)}</b><small>${p.titvi ? 'टिटवी साप्ताहिक' : esc(NW.host(p.url))}</small></span></button>`).join('')}</div>` : NW.empty('n_stand', 'सगळे पेपर आधीच जोडलेत'));
  };

  // ---------- सूचना व सेटिंग्ज ----------
  V.settings = () => {
    const s = D.set;
    const n = `<div class="nw-card">${NW.row('b_bell', '“आजचा पेपर आला”', 'ॲप उघडल्यावर, ' + MR(D.routine.time) + ' नंतर', NW.tog(D.routine.remind, "NW.toggle('routine.remind')", 'पेपर आला'))}${NW.row('n_archive', 'टिटवीचा नवा अंक', 'दर मंगळवारी', NW.tog(s.n_titvi, "NW.toggle('set.n_titvi')", 'टिटवी'))}${NW.row('n_gov', 'महत्त्वाची सरकारी सूचना', 'आठवण लावलेल्या पत्रकांची', NW.tog(s.n_gov, "NW.toggle('set.n_gov')", 'सरकारी'))}${NW.row('n_check', 'खरं की खोटं — उत्तर आलं', 'तुम्ही विचारलेल्या मेसेजचं', NW.tog(s.n_fc, "NW.toggle('set.n_fc')", 'उत्तर'))}</div>`;
    const sizes = [15, 19, 24, 30].map((px, i) => `<button class="nw-sz${s.size === i ? ' on' : ''}" style="font-size:${px}px" aria-label="आकार ${i + 1}" onclick="NW.D.set.size=${i};NW.save();NW.render()">अ</button>`).join('');
    const rd = `<div class="nw-card"><div class="nw-trow">${I('n_dict', 32)}<b>अक्षरांचा आकार</b></div><div class="nw-szs">${sizes}</div>${NW.row('a_baba', 'आजी-आजोबांचा सोपा मोड', 'मोठी बटणं, मोठी अक्षरं', NW.tog(s.elder, "NW.toggle('set.elder')", 'सोपा मोड'))}${NW.row('n_audio', 'टिटवी उघडताच वाचून दाखवा', 'पान १ आपोआप ऐकू येईल', NW.tog(s.autoRead, "NW.toggle('set.autoRead')", 'वाचून'))}</div>`;
    const o = `<div class="nw-card">${NW.row('lang_mr', 'भाषा', 'मराठी', '')}${NW.row('g_pin', 'जिल्हा', esc(D.district), '›', 'NW.pickDistrict()')}${NW.row('m_gauge', 'डेटा बचत', 'फोटो कमी आकारात', NW.tog(s.data, "NW.toggle('set.data')", 'डेटा बचत'))}${NW.row('b_trash', 'न्यूजची माहिती पुसा', 'कात्रणं, नोंदी, क्रम — फक्त या फोनवरची', '›', 'NW.wipe()')}</div>`;
    const promise = `<div class="nw-promise">${I('m_shield', 40)}<span><b>टिटवी न्यूजचं वचन</b>ब्रेकिंगचा गोंगाट नाही • रील्स नाहीत • ई-पेपर फक्त अधिकृत साइटवर • गावातली प्रत्येक बातमी तपासून • तुमची माहिती विकत नाही</span></div>`;
    return NW.head('सूचना व सेटिंग्ज', 'तुमचा पेपर, तुमच्या पद्धतीने', 'b_gear') + NW.sec('b_bell', 'सूचना') + n + NW.sec('n_dict', 'वाचणं सोपं') + rd + o + promise + NW.nav('settings');
  };
  NW.wipe = () => NW.sheet('माहिती पुसायची?', `<div class="nw-hint">या फोनवरची न्यूजची सगळी माहिती (कात्रणं, नोंदी, पाठवलेल्या बातम्या, क्रम) पुसली जाईल. हे परत येणार नाही.</div><button class="nw-cta red" onclick="localStorage.removeItem('${KEY}');location.reload()">${I('b_trash', 22)}हो, पुसा</button>`);

  // ---------- आठवण: ॲप उघडल्यावर ----------
  setTimeout(() => {
    try {
      const t = today(); const now = new Date(); const [h, m] = (D.routine.time || '06:30').split(':').map(Number);
      if (!D.routine.remind || D.remindShown === t || D.read.date === t || !D.routine.days[now.getDay()]) return;
      if (now.getHours() * 60 + now.getMinutes() < h * 60 + m) return;
      if (document.body.classList.contains('nw-full') || document.body.classList.contains('ps-full')) return;
      D.remindShown = t; save();
      toast('आजचा पेपर आला — वर “News” (बातम्या) उघडा');
    } catch (e) {}
  }, 4000);

  // ---------- सुरुवात ----------
  window.renderNewsModule = function () {
    S.stack = []; S.arg = null; S.view = 'home';
    render(true);
    return true;
  };
  window.nwOnTab = (t) => { if (t !== 'news') { NW.closeSheet(); NW.hush(); } };
  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('[data-tab]')) { document.body.classList.remove('nw-full'); NW.closeSheet(); NW.hush(); }
  }, true);
})();

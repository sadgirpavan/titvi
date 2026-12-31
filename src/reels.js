// टिटवी रील्स — उभे व्हिडिओ: पाहा, लाइक, कमेंट, सेव्ह, शेअर; स्वतःचे रील टाका व "कोण पाहू शकेल" ठरवा.
// आत्ता सगळं फोनमध्येच (व्हिडिओ IndexedDB मध्ये). सर्व्हर जोडल्यावर हेच रील्स मित्रांपर्यंत जातील.
(function () {
  const KEY = 'titvi_reels_v2';
  const MAX_SEC = 300, MAX_MB = 150;
  const IC = (n) => `./img/rl/rl_${n}.webp`;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const VIS = {
    pub: ['globe', 'सर्वांसाठी', 'टिटवीवर कोणालाही दिसेल'],
    fr: ['friends', 'फक्त मित्र', 'तुमच्या मित्रांनाच दिसेल'],
    me: ['lock', 'फक्त मी', 'खाजगी, फक्त तुम्हालाच दिसेल']
  };
  const FX = {
    none: ['सामान्य', ''], bright: ['उजळ', 'brightness(1.15) saturate(1.2)'], vivid: ['रंगीत', 'saturate(1.7) contrast(1.08)'],
    warm: ['उबदार', 'sepia(.25) saturate(1.35)'], cool: ['थंड', 'hue-rotate(-14deg) saturate(1.1) brightness(1.03)'],
    old: ['जुनं', 'sepia(.6) contrast(1.05)'], bw: ['काळं-पांढरं', 'grayscale(1) contrast(1.1)']
  };
  const SAMPLE = [
    ['s1', 'रोहित पाटील', 'rohit_kille', 'rohit', 'किल्ल्याच्या वाटेवर जुना नकाशा सापडला! 🏰 पुढचा भाग लवकरच #किल्ले #सह्याद्री', 'मूळ आवाज, रोहित पाटील', 12400, 320,
      [['सागर', 'पुढचा भाग कधी? 🔥'], ['स्नेहा', 'रायगडची आठवण आली']]],
    ['s2', 'प्रियांका जोशी', 'priyanka_bal', 'priyanka', 'इंद्रधनुष्याचे सात रंग 🌈 मुलांना असं शिकवा #बालविश्व #विज्ञान', 'तानापिहिनिपाजा, प्रियांका', 8700, 210,
      [['आई', 'माझ्या मुलीला खूप आवडलं 😍']]],
    ['s3', 'आईची रसोई', 'aai_kitchen', 'aai', 'पुरणपोळी, आईची खास पद्धत 😋 गूळ आणि डाळ योग्य प्रमाणात #सणवार #मराठमोळं', 'सणाचे सूर, आईची रसोई', 25100, 980,
      [['रोहित', 'आज घरी हेच करायला सांगतो'], ['निखिल', 'तोंडाला पाणी सुटलं 🤤'], ['प्रियांका', 'तूप किती घालायचं?']]],
    ['s4', 'स्नेहा देशमुख', 'sneha_paithani', 'sneha', 'अस्सल पैठणी कशी ओळखायची? ✨ काठ आणि पदर नीट पाहा #पैठणी #वारसा', 'मूळ आवाज, स्नेहा देशमुख', 15800, 640,
      [['आई', 'खूप उपयोगी माहिती 👌']]],
    ['s5', 'बाबांची शेती', 'baba_sheti', 'baba', 'पावसानंतर फवारणी कधी करावी? 🌱 योग्य वेळ पाळा #शेती #शेतकरी', 'मूळ आवाज, बाबांची शेती', 9900, 450,
      [['अमोल', 'आमच्या गावात हेच विचारत होते'], ['सागर', 'धन्यवाद बाबा 🙏']]],
    ['s6', 'निखिल कुलकर्णी', 'nikhil_vidnyan', 'nikhil', 'होडी पाण्यावर का तरंगते? ⛵ सोपं विज्ञान ३० सेकंदात #विज्ञान #शिकूया', 'मूळ आवाज, निखिल', 6300, 150,
      [['प्रियांका', 'छान समजावलं!']]],
    ['s7', 'सागर पवार', 'sagar_goshti', 'sagar', 'चांदोबाची गोष्ट 🌙 झोपताना मुलांना ऐकवा #गोष्टी #बालविश्व', 'चांदोबा चांदोबा, सागर पवार', 11200, 390,
      [['आई', 'रोज रात्री ऐकवते 💛']]],
    ['s8', 'अमोल शिंदे', 'amol_krushi', 'amol', 'ठिबक सिंचन, पाणी वाचवा, पीक वाढवा 💧 #शेती #पाणी', 'मूळ आवाज, अमोल शिंदे', 7400, 260,
      [['बाबा', 'आम्ही यंदा बसवलं, फरक दिसला']]]
  ].map(([id, name, handle, av, cap, music, likes, shares, cm], i) => ({
    id, name, handle, av: `./img/st/av_${av}.jpg`, cap, music, likes, shares, cm,
    src: `./rl/r${i + 1}.mp4`, poster: `./rl/r${i + 1}.webp`, vis: 'pub', allowC: true, fx: 'none'
  }));

  const blank = () => ({ likes: {}, saves: {}, follows: { rohit_kille: 1, aai_kitchen: 1, baba_sheti: 1 }, cm: {}, cl: {}, mine: [], hide: {}, speed: 1, muted: false });
  let st;
  try { st = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { st = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const setting = (k, d) => { try { const v = JSON.parse(localStorage.getItem('titvi_settings_v1') || '{}')[k]; return v === undefined ? d : v; } catch (e) { return d; } };

  let tab = 'foryou', seg = 'mine', list = null, sheet = null, draft = null, obs = null, curId = null;
  const urls = {};

  const me = () => ({
    name: localStorage.getItem('titvi_profile_name_v1') || 'तुम्ही',
    handle: localStorage.getItem('titvi_handle_v1') || 'me',
    av: localStorage.getItem('titvi_avatar_media_v1') || ''
  });
  const smp = () => (window.titviWorld && window.titviWorld() ? [] : SAMPLE); // नमुना रील्स मराठी आहेत
  const mineItems = () => { const m = me(); return st.mine.map((r) => ({ ...r, mine: true, name: m.name, handle: m.handle, avMid: m.av, likes: 0, shares: 0, cm: [], music: 'मूळ आवाज, ' + m.name })); };
  const all = () => [...mineItems(), ...smp()];
  const byId = (id) => all().find((r) => r.id === id);
  const fmt = (n) => n >= 1e5 ? (n / 1e5).toFixed(1).replace(/\.0$/, '') + ' लाख' : n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K' : String(n);
  const likesOf = (r) => r.likes + (st.likes[r.id] ? 1 : 0);
  const cmOf = (r) => [...r.cm.map(([n, t], i) => ({ id: r.id + '_s' + i, n, t, seed: true })), ...(st.cm[r.id] || [])];
  const hideLikes = () => !!setting('hideLikes', false);

  function feedItems() {
    if (list) {
      const src = list.kind === 'saved' ? all().filter((r) => st.saves[r.id]) : list.kind === 'user' ? all().filter((r) => r.handle === list.handle && (!r.mine || true)) : mineItems();
      return src;
    }
    const mine = mineItems();
    if (tab === 'friends') return [...mine.filter((r) => r.vis !== 'me'), ...smp().filter((r) => st.follows[r.handle] && !st.hide[r.id])];
    const fresh = mine.filter((r) => r.vis === 'pub' && Date.now() - r.at < 864e5);
    return [...fresh, ...smp().filter((r) => !st.hide[r.id]), ...mine.filter((r) => r.vis === 'pub' && !fresh.includes(r))];
  }

  function toast(t) {
    t = window.titviPlain ? window.titviPlain(t) : t;
    const w = document.getElementById('rlWrap'); if (!w) return;
    let el = w.querySelector('.rl-toast');
    if (!el) { el = document.createElement('div'); el.className = 'rl-toast'; w.appendChild(el); }
    el.textContent = t; el.classList.add('show');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  const avHtml = (r, cls) => r.mine
    ? `<span class="${cls}" data-avmid="${esc(r.avMid)}"><b>${esc((r.name || '?').charAt(0))}</b></span>`
    : `<span class="${cls}"><img src="${esc(r.av)}" alt="" /></span>`;
  const capHtml = (t) => '<span data-notr>' + esc(t).replace(/(#[^\s#]+)/g, '<span class="rl-tag">$1</span>') + '</span>';
  const SVG = {
    back: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    on: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
    off: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
    more: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="64" height="64" fill="#fff"><path d="M8 5v14l11-7z"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 16-3-6z"/></svg>'
  };

  function topBar() {
    if (list) {
      const t = list.kind === 'saved' ? 'सेव्ह केलेले रील्स' : list.kind === 'user' ? '@' + list.handle : 'माझे रील्स';
      return `<div class="rl-top"><button class="rl-ib" onclick="RL.back()" aria-label="मागे">${SVG.back}</button><div class="rl-title">${esc(t)}</div><button class="rl-ib" onclick="RL.mute()" aria-label="आवाज">${st.muted ? SVG.off : SVG.on}</button></div>`;
    }
    const tabs = [['foryou', 'सगळे'], ['friends', 'मित्र'], ['mine', 'माझे']]
      .map(([k, t]) => `<button class="rl-tab${tab === k ? ' on' : ''}" onclick="RL.tab('${k}')">${t}</button>`).join('');
    return `<div class="rl-top"><button class="rl-ib" onclick="RL.back()" aria-label="मागे">${SVG.back}</button><div class="rl-tabs">${tabs}</div>
      ${tab === 'mine' ? '' : `<button class="rl-ib" onclick="RL.mute()" aria-label="आवाज">${st.muted ? SVG.off : SVG.on}</button>`}
      <button class="rl-newbtn" onclick="RL.newReel()" aria-label="नवीन रील"><img src="${IC('camera')}" alt="" /><b>बनवा</b></button></div>`;
  }

  function itemHtml(r, i) {
    const liked = !!st.likes[r.id], saved = !!st.saves[r.id], fol = !!st.follows[r.handle];
    const v = VIS[r.vis] || VIS.pub;
    return `<section class="rl-item" data-id="${r.id}" data-i="${i}">
      <div class="rl-card">
        <video class="rl-vid" playsinline loop preload="none" ${r.mine ? `data-mid="${esc(r.media)}"` : `data-src="${esc(r.src)}" poster="${esc(r.poster)}"`} ${r.mine && r.pmid ? `data-pmid="${esc(r.pmid)}"` : ''} style="filter:${(FX[r.fx] || FX.none)[1]}"></video>
        <div class="rl-tap" data-id="${r.id}"></div>
        <div class="rl-big"><span>${SVG.play}</span></div>
        <div class="rl-2x">⏩ 2x</div>
        ${r.mine ? '' : '<span class="rl-smp">नमुना</span>'}
        <div class="rl-nav"><button onclick="RL.step(-1)" aria-label="मागचं रील" ${i ? '' : 'disabled'}>▲</button><button onclick="RL.step(1)" aria-label="पुढचं रील">▼</button></div>
        <div class="rl-prog" onclick="RL.seek(event,'${r.id}')"><i></i></div>
      </div>
      <div class="rl-info">
        <div class="rl-who"><button class="rl-av-btn" onclick="RL.user('${r.id}')" aria-label="प्रोफाइल">${avHtml(r, 'rl-av')}</button><span class="rl-nm" onclick="RL.user('${r.id}')"><b>${U(r.name)}</b><small>@${U(r.handle)}</small></span>
          ${r.mine ? `<em class="rl-vis" onclick="RL.privacy('${r.id}')"><img src="${IC(v[0])}" alt="" />${v[1]}</em>` : `<button class="rl-follow${fol ? ' on' : ''}" onclick="RL.follow('${r.handle}')">${fol ? '✓ मित्र' : '+ जोडा'}</button>`}
          <button class="rl-dots" onclick="RL.more('${r.id}')" aria-label="अधिक पर्याय">${SVG.more}</button></div>
        ${r.cap ? `<div class="rl-cap" onclick="this.classList.toggle('open')">${capHtml(r.cap)}</div>` : ''}
      </div>
      <div class="rl-rail">
        <button class="rl-act${liked ? ' on' : ''}" onclick="RL.like('${r.id}')"><img src="${IC('heart')}" alt="" /><b>आवडलं</b><small>${hideLikes() || !r.mine ? (liked ? '✓' : '&nbsp;') : fmt(likesOf(r))}</small></button>
        <button class="rl-act" onclick="RL.comments('${r.id}')"><img src="${IC('comment')}" alt="" /><b>बोला</b><small>${r.allowC ? fmt(cmOf(r).length) : 'बंद'}</small></button>
        <button class="rl-act" onclick="RL.share('${r.id}')"><img src="${IC('share')}" alt="" /><b>पाठवा</b><small>&nbsp;</small></button>
        <button class="rl-act${saved ? ' on' : ''}" onclick="RL.save('${r.id}')"><img src="${IC('save')}" alt="" /><b>जपा</b><small>${saved ? '✓' : '&nbsp;'}</small></button>
      </div>
    </section>`;
  }

  function emptyFeed() {
    const fr = tab === 'friends';
    return `<div class="rl-empty"><img src="${IC(fr ? 'friends' : 'camera')}" alt="" /><h3>${fr ? 'मित्रांचे रील्स इथे दिसतील' : 'अजून रील्स नाहीत'}</h3>
      <p>${fr ? 'आवडत्या लोकांना "फॉलो" करा, त्यांचे रील्स इथे येतील.' : 'पहिलं रील तुम्हीच टाका!'}</p>
      <button class="rl-cta" onclick="${fr ? "RL.tab('foryou')" : 'RL.newReel()'}">${fr ? 'रील्स पाहा' : 'नवीन रील'}</button></div>`;
  }

  function gridHtml() {
    const m = me(), mine = mineItems(), saved = all().filter((r) => st.saves[r.id]);
    const arr = seg === 'saved' ? saved : mine;
    const likeSum = mine.reduce((a, r) => a + (st.likes[r.id] ? 1 : 0), 0);
    const tiles = arr.map((r, i) => `<button class="rl-tile" onclick="RL.openList('${seg}',${i})">
        ${r.mine ? `<img data-pmid="${esc(r.pmid || '')}" alt="" />` : `<img src="${esc(r.poster)}" alt="" />`}
        ${r.mine ? `<em class="rl-tvis"><img src="${IC((VIS[r.vis] || VIS.pub)[0])}" alt="" /></em>` : `<em class="rl-tby">@${U(r.handle)}</em>`}
        <span class="rl-tl"><img src="${IC('heart')}" alt="" />${st.likes[r.id] ? 1 : 0}</span></button>`).join('');
    const empty = seg === 'saved'
      ? `<div class="rl-gempty"><img src="${IC('save')}" alt="" /><b>अजून काही सेव्ह केलं नाही</b><span>रील पाहताना "जपा" दाबा.</span></div>`
      : `<div class="rl-gempty"><img src="${IC('gallery')}" alt="" /><b>तुमचं पहिलं रील टाका</b><span>फोनमधला व्हिडिओ निवडा किंवा आत्ता शूट करा.</span><button class="rl-cta" onclick="RL.newReel()">नवीन रील</button></div>`;
    return `<div class="rl-gwrap">
      <div class="rl-mecard">
        <span class="rl-meav" data-avmid="${esc(m.av)}"><b>${U(m.name.charAt(0))}</b></span>
        <div class="rl-mename"><b>${U(m.name)}</b><span>@${U(m.handle)}</span></div>
        <div class="rl-stats"><div><b>${mine.length}</b><span>रील्स</span></div><div><b>${likeSum}</b><span>लाइक्स</span></div><div><b>${saved.length}</b><span>सेव्ह</span></div></div>
        <button class="rl-cta wide" onclick="RL.newReel()"><img src="${IC('camera')}" alt="" />नवीन रील टाका</button>
      </div>
      <div class="rl-seg"><button class="${seg === 'mine' ? 'on' : ''}" onclick="RL.seg('mine')"><img src="${IC('gallery')}" alt="" />माझे रील्स</button><button class="${seg === 'saved' ? 'on' : ''}" onclick="RL.seg('saved')"><img src="${IC('save')}" alt="" />सेव्ह केलेले</button></div>
      ${arr.length ? `<div class="rl-grid">${tiles}</div>` : empty}
      ${seg === 'mine' && mine.length ? '<p class="rl-note">🔒 "फक्त मी" रील्स फक्त तुम्हालाच दिसतात. रील दाबून "कोण पाहू शकेल" कधीही बदला.</p>' : ''}
    </div>`;
  }

  async function fillMedia(root) {
    if (!window.TitviMedia) return;
    for (const el of root.querySelectorAll('[data-avmid]')) {
      const id = el.dataset.avmid; if (!id) continue;
      const u = await window.TitviMedia.url(id); if (u) el.innerHTML = `<img src="${u}" alt="" />`;
    }
    for (const el of root.querySelectorAll('img[data-pmid], video[data-pmid]')) {
      const id = el.dataset.pmid; if (!id) continue;
      const u = await window.TitviMedia.url(id); if (!u) continue;
      if (el.tagName === 'IMG') el.src = u; else el.poster = u;
    }
  }
  async function srcOf(v) {
    if (v.getAttribute('src')) return;
    if (v.dataset.src) { v.src = v.dataset.src; return; }
    if (v.dataset.mid && window.TitviMedia) { const u = await window.TitviMedia.url(v.dataset.mid); if (u) v.src = u; else v.closest('.rl-item')?.classList.add('gone'); }
  }

  function pauseAll() { document.querySelectorAll('#rlWrap video').forEach((v) => { try { v.pause(); } catch (e) {} }); }
  function stopObs() { if (obs) { obs.disconnect(); obs = null; } }

  async function activate(sec) {
    const id = sec.dataset.id; curId = id;
    const items = [...document.querySelectorAll('#rlFeed .rl-item')], i = items.indexOf(sec);
    items.forEach((s, k) => { const v = s.querySelector('video'); if (s !== sec) { v.pause(); } if (Math.abs(k - i) <= 1) srcOf(v); });
    const v = sec.querySelector('video');
    await srcOf(v);
    v.muted = !!st.muted; v.playbackRate = st.speed || 1;
    sec.classList.remove('paused');
    if (setting('autoplay', 'always') === 'off' && !sec.dataset.started) { sec.classList.add('paused'); return; }
    sec.dataset.started = '1';
    v.play().catch(() => { v.muted = true; v.play().catch(() => sec.classList.add('paused')); if (!st.muted) toast('🔇 आवाजासाठी वरचं 🔊 बटण दाबा'); });
  }

  function wireFeed() {
    const feed = document.getElementById('rlFeed'); if (!feed) return;
    obs = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting && e.intersectionRatio >= 0.6) activate(e.target); }), { root: feed, threshold: [0.6] });
    feed.querySelectorAll('.rl-item').forEach((s) => {
      obs.observe(s);
      const v = s.querySelector('video');
      v.addEventListener('loadedmetadata', () => { if (v.videoWidth > v.videoHeight) s.classList.add('land'); });
      v.addEventListener('timeupdate', () => { if (v.duration) s.querySelector('.rl-prog i').style.width = (v.currentTime / v.duration * 100) + '%'; });
      v.addEventListener('error', () => { if (v.getAttribute('src')) s.classList.add('err'); });
      gesture(s.querySelector('.rl-tap'), s);
    });
    if (list && list.start) { const t = feed.querySelectorAll('.rl-item')[list.start]; if (t) feed.scrollTop = t.offsetTop; }
  }

  function gesture(el, sec) {
    let down = null, lp = null, longOn = false, last = 0, single = null;
    const v = () => sec.querySelector('video');
    el.addEventListener('pointerdown', (e) => {
      down = { x: e.clientX, y: e.clientY }; longOn = false;
      lp = setTimeout(() => { longOn = true; v().playbackRate = 2; sec.classList.add('fast'); }, 450);
    });
    const endLong = () => { clearTimeout(lp); if (longOn) { v().playbackRate = st.speed || 1; sec.classList.remove('fast'); } };
    el.addEventListener('pointercancel', () => { endLong(); down = null; });
    el.addEventListener('pointerup', (e) => {
      endLong(); if (!down) return;
      const moved = Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y) > 14; down = null;
      if (longOn || moved) return;
      const now = Date.now();
      if (now - last < 290) { clearTimeout(single); last = 0; burst(sec, e); if (!st.likes[sec.dataset.id]) RL.like(sec.dataset.id, true); return; }
      last = now;
      single = setTimeout(() => {
        const vid = v();
        if (vid.paused) { srcOf(vid).then(() => vid.play().catch(() => {})); sec.classList.remove('paused'); } else { vid.pause(); sec.classList.add('paused'); }
      }, 290);
    });
  }
  function burst(sec, e) {
    const card = sec.querySelector('.rl-card'); const r = card.getBoundingClientRect(), h = document.createElement('img');
    h.src = IC('heart'); h.className = 'rl-burst'; h.alt = '';
    h.style.left = (e.clientX - r.left - 60) + 'px'; h.style.top = (e.clientY - r.top - 60) + 'px';
    card.appendChild(h); setTimeout(() => h.remove(), 900);
  }

  function render() {
    const view = document.getElementById('mainView'); if (!view) return false;
    stopObs(); pauseAll();
    document.body.classList.add('rl-full');
    const grid = tab === 'mine' && !list;
    const items = grid ? [] : feedItems();
    view.innerHTML = `<div class="rl-wrap${grid ? ' is-grid' : ''}" id="rlWrap">${topBar()}
      ${grid ? gridHtml() : items.length ? `<div class="rl-feed" id="rlFeed">${items.map(itemHtml).join('')}</div>` : emptyFeed()}
      ${draft ? newHtml() : ''}${sheet ? sheetWrap(sheet) : ''}</div>`;
    const w = document.getElementById('rlWrap');
    fillMedia(w);
    if (!grid) wireFeed();
    if (draft) wireNew();
    return true;
  }
  // फक्त एका रीलचा भाग पुन्हा काढायचा (व्हिडिओ न थांबवता)
  function refreshItem(id) {
    const s = document.querySelector(`#rlFeed .rl-item[data-id="${id}"]`), r = byId(id);
    if (!s || !r) return;
    const tmp = document.createElement('div'); tmp.innerHTML = itemHtml(r, s.dataset.i);
    const n = tmp.firstElementChild;
    s.querySelector('.rl-rail').replaceWith(n.querySelector('.rl-rail'));
    s.querySelector('.rl-info').replaceWith(n.querySelector('.rl-info'));
    fillMedia(s);
  }

  // ---------- खालून येणारी शीट ----------
  const sheetWrap = (html) => `<div class="rl-sbg" onclick="RL.closeSheet()"><div class="rl-sheet" onclick="event.stopPropagation()"><i class="rl-grab"></i>${html}</div></div>`;
  function openSheet(html) {
    sheet = html;
    const w = document.getElementById('rlWrap'); if (!w) return;
    w.querySelector('.rl-sbg')?.remove();
    w.insertAdjacentHTML('beforeend', sheetWrap(html));
    fillMedia(w.querySelector('.rl-sheet'));
  }
  function closeSheet() { sheet = null; document.querySelector('#rlWrap .rl-sbg')?.remove(); }
  const row = (ic, t, s, fn, cls = '') => `<button class="rl-row ${cls}" onclick="${fn}"><img src="${IC(ic)}" alt="" /><span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></button>`;

  function commentsHtml(id) {
    const r = byId(id); if (!r) return '';
    if (!r.allowC) return `<h3 class="rl-sh-t">कमेंट्स</h3><div class="rl-sempty"><img src="${IC('comment')}" alt="" /><b>या रीलवर कमेंट बंद आहेत</b></div>`;
    const m = me(), arr = cmOf(r);
    const li = arr.map((c) => `<div class="rl-cm"><span class="rl-cav">${esc((c.mine ? m.name : c.n).charAt(0))}</span>
        <div class="rl-cbody"><b>${esc(c.mine ? m.name : c.n)}</b><p>${esc(c.t)}</p>${c.mine ? `<button onclick="RL.delComment('${id}','${c.id}')">काढा</button>` : ''}</div>
        <button class="rl-clike${st.cl[c.id] ? ' on' : ''}" onclick="RL.likeComment('${id}','${c.id}')"><img src="${IC('heart')}" alt="" /></button></div>`).join('');
    return `<h3 class="rl-sh-t">कमेंट्स <small>${arr.length}</small></h3><div class="rl-cms">${li || '<div class="rl-sempty"><b>पहिली कमेंट तुम्ही लिहा 🙂</b></div>'}</div>
      <form class="rl-cform" onsubmit="RL.addComment(event,'${id}')"><span class="rl-cav me">${U(m.name.charAt(0))}</span><input id="rlCmIn" maxlength="300" placeholder="${esc(m.name)} म्हणून कमेंट लिहा..." autocomplete="off" /><button aria-label="पाठवा">${SVG.send}</button></form>`;
  }
  function privacyHtml(id) {
    const r = byId(id) || {};
    const cur = id === '__draft' ? draft.vis : r.vis;
    return `<h3 class="rl-sh-t">हे रील कोण पाहू शकेल?</h3>` + Object.entries(VIS).map(([k, [ic, t, s]]) =>
      `<button class="rl-row pick${cur === k ? ' on' : ''}" onclick="RL.setVis('${id}','${k}')"><img src="${IC(ic)}" alt="" /><span><b>${t}</b><small>${s}</small></span><i class="rl-chk">${cur === k ? '✓' : ''}</i></button>`).join('')
      + '<p class="rl-note">सर्व्हर जोडल्यावर हीच निवड पाळून रील मित्रांपर्यंत जाईल.</p>';
  }
  const shareText = (r) => `🎬 टिटवी रील, ${r.name} (@${r.handle})\n${r.cap || ''}`;

  // ---------- नवीन रील ----------
  function newHtml() {
    if (!draft.url) {
      return `<div class="rl-new"><div class="rl-nhead"><button class="rl-ib" onclick="RL.closeNew()" aria-label="बंद">${SVG.x}</button><b>नवीन रील</b><span></span></div>
        <div class="rl-pick">
          <button class="rl-pcard" onclick="document.getElementById('rlFile').click()"><img src="${IC('gallery')}" alt="" /><b>गॅलरीतून व्हिडिओ</b><small>फोनमधला व्हिडिओ निवडा</small></button>
          <button class="rl-pcard" onclick="document.getElementById('rlCam').click()"><img src="${IC('camera')}" alt="" /><b>आत्ता शूट करा</b><small>कॅमेरा उघडेल</small></button>
        </div>
        <p class="rl-note">⏱️ ५ मिनिटांपर्यंतचा व्हिडिओ • 🔒 आधी फोनमध्येच जपला जातो</p>
        <input type="file" id="rlFile" accept="video/*" hidden /><input type="file" id="rlCam" accept="video/*" capture="environment" hidden /></div>`;
    }
    const chips = Object.entries(FX).map(([k, [t, f]]) => `<button class="rl-fx${draft.fx === k ? ' on' : ''}" onclick="RL.fx('${k}')"><i style="filter:${f}"></i>${t}</button>`).join('');
    const vis = Object.entries(VIS).map(([k, [ic, t]]) => `<button class="rl-vbtn${draft.vis === k ? ' on' : ''}" onclick="RL.dvis('${k}')"><img src="${IC(ic)}" alt="" />${t}</button>`).join('');
    return `<div class="rl-new"><div class="rl-nhead"><button class="rl-ib" onclick="RL.closeNew()" aria-label="बंद">${SVG.x}</button><b>नवीन रील</b><button class="rl-repick" onclick="RL.repick()">बदला</button></div>
      <div class="rl-nbody">
        <div class="rl-prev"><video id="rlPrev" src="${draft.url}" playsinline loop muted autoplay style="filter:${FX[draft.fx][1]}"></video><span class="rl-dur">${draft.dur ? Math.floor(draft.dur / 60) + ':' + String(Math.round(draft.dur % 60)).padStart(2, '0') : ''}</span></div>
        <div class="rl-lbl"><img src="${IC('wand')}" alt="" />रंग-फिल्टर</div><div class="rl-fxs">${chips}</div>
        <div class="rl-lbl"><img src="${IC('comment')}" alt="" />कॅप्शन</div>
        <textarea id="rlCap" maxlength="500" placeholder="या रीलबद्दल लिहा... #हॅशटॅग वापरा">${esc(draft.cap)}</textarea>
        <div class="rl-lbl"><img src="${IC('lock')}" alt="" />कोण पाहू शकेल?</div><div class="rl-vis3">${vis}</div>
        <label class="rl-sw"><input type="checkbox" id="rlAllowC" ${draft.allowC ? 'checked' : ''} /><span></span>कमेंट चालू ठेवा</label>
        <button class="rl-post" id="rlPost" onclick="RL.post()">रील टाका 🚀</button>
      </div></div>`;
  }
  function wireNew() {
    const pick = async (inp) => {
      const f = inp.files && inp.files[0]; inp.value = ''; if (!f) return;
      if (!/^video\//.test(f.type || 'video/')) { alert('कृपया व्हिडिओ निवडा.'); return; }
      if (f.size > MAX_MB * 1024 * 1024) { alert(`हा व्हिडिओ खूप मोठा आहे (${Math.round(f.size / 1048576)} MB). ${MAX_MB} MB पर्यंतचा निवडा.`); return; }
      const url = URL.createObjectURL(f);
      const dur = await new Promise((res) => { const t = document.createElement('video'); t.preload = 'metadata'; t.onloadedmetadata = () => res(t.duration); t.onerror = () => res(NaN); t.src = url; setTimeout(() => res(NaN), 6000); });
      if (isFinite(dur) && dur > MAX_SEC + 0.5) { URL.revokeObjectURL(url); alert(`हा व्हिडिओ ${Math.ceil(dur / 60)} मिनिटांचा आहे. रील ५ मिनिटांपर्यंतच टाकता येते.`); return; }
      Object.assign(draft, { file: f, url, dur: isFinite(dur) ? dur : 0 });
      render();
    };
    const a = document.getElementById('rlFile'), b = document.getElementById('rlCam');
    if (a) a.onchange = () => pick(a);
    if (b) b.onchange = () => pick(b);
    const cap = document.getElementById('rlCap'); if (cap) cap.oninput = () => { draft.cap = cap.value; };
    const ac = document.getElementById('rlAllowC'); if (ac) ac.onchange = () => { draft.allowC = ac.checked; };
  }
  async function poster(url, fx) {
    return new Promise((res) => {
      const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
      const done = (b) => { res(b); v.removeAttribute('src'); };
      v.onloadeddata = () => { v.currentTime = Math.min(1, (v.duration || 2) * 0.3); };
      v.onseeked = () => {
        try {
          const c = document.createElement('canvas'); c.width = 270; c.height = 480; const x = c.getContext('2d');
          x.fillStyle = '#111'; x.fillRect(0, 0, 270, 480); x.filter = FX[fx][1] || 'none';
          const s = Math.max(270 / v.videoWidth, 480 / v.videoHeight), land = v.videoWidth > v.videoHeight;
          const k = land ? 270 / v.videoWidth : s, w = v.videoWidth * k, h = v.videoHeight * k;
          x.drawImage(v, (270 - w) / 2, (480 - h) / 2, w, h);
          c.toBlob((b) => done(b), 'image/jpeg', 0.72);
        } catch (e) { done(null); }
      };
      v.onerror = () => done(null); setTimeout(() => done(null), 8000);
    });
  }

  // ---------- बाहेरून वापरायची कामं ----------
  const RL = window.RL = {
    tab: (k) => { tab = k; list = null; render(); },
    seg: (k) => { seg = k; render(); },
    back: () => { if (!window.rlHandleBack()) window.openTab('chats'); },
    step: (d) => { const f = document.getElementById('rlFeed'); if (!f) return; const n = f.querySelectorAll('.rl-item').length, k = Math.round(f.scrollTop / f.clientHeight) + d; if (k >= n) { toast('सगळी रील्स पाहून झाली 🎉 पुन्हा सुरुवातीपासून'); f.scrollTo({ top: 0, behavior: 'smooth' }); return; } if (k >= 0) f.scrollTo({ top: k * f.clientHeight, behavior: 'smooth' }); },
    mute: () => {
      st.muted = !st.muted; save();
      document.querySelectorAll('#rlFeed video').forEach((v) => { v.muted = st.muted; });
      const cur = document.querySelector(`#rlFeed .rl-item[data-id="${curId}"] video`); if (cur && !st.muted && cur.paused) cur.play().catch(() => {});
      document.querySelectorAll('#rlWrap .rl-top .rl-ib[aria-label="आवाज"]').forEach((b) => { b.innerHTML = st.muted ? SVG.off : SVG.on; });
      toast(st.muted ? '🔇 आवाज बंद' : '🔊 आवाज चालू');
    },
    like: (id, fromTap) => {
      if (st.likes[id] && !fromTap) delete st.likes[id]; else st.likes[id] = 1; save(); refreshItem(id);
      const b = document.querySelector(`#rlFeed .rl-item[data-id="${id}"] .rl-act`); if (b && st.likes[id]) { b.classList.add('pop'); }
    },
    save: (id) => { if (st.saves[id]) { delete st.saves[id]; toast('सेव्हमधून काढलं'); } else { st.saves[id] = 1; toast('🔖 जपलं, "माझे" मध्ये पाहा'); } save(); refreshItem(id); },
    follow: (h) => {
      if (st.follows[h]) { delete st.follows[h]; toast('अनफॉलो केलं'); } else { st.follows[h] = 1; toast('✅ फॉलो केलं, "मित्र" मध्ये त्यांचे रील्स दिसतील'); }
      save(); document.querySelectorAll('#rlFeed .rl-item').forEach((s) => { const r = byId(s.dataset.id); if (r && r.handle === h) refreshItem(r.id); });
      if (sheet && sheet.includes('rl-ucard')) RL.user(all().find((r) => r.handle === h).id);
    },
    seek: (e, id) => {
      const s = document.querySelector(`#rlFeed .rl-item[data-id="${id}"]`), v = s && s.querySelector('video'); if (!v || !v.duration) return;
      const r = e.currentTarget.getBoundingClientRect(); v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * v.duration;
    },
    music: (id) => { const r = byId(id); if (r) toast('🎵 ' + r.music); },
    comments: (id) => { openSheet(commentsHtml(id)); },
    addComment: (e, id) => {
      e.preventDefault(); const inp = document.getElementById('rlCmIn'); const t = (inp?.value || '').trim(); if (!t) return;
      (st.cm[id] = st.cm[id] || []).push({ id: 'c' + Date.now().toString(36), t, mine: true, at: Date.now() }); save();
      openSheet(commentsHtml(id)); refreshItem(id);
      const box = document.querySelector('#rlWrap .rl-cms'); if (box) box.scrollTop = box.scrollHeight;
    },
    delComment: (id, cid) => { st.cm[id] = (st.cm[id] || []).filter((c) => c.id !== cid); save(); openSheet(commentsHtml(id)); refreshItem(id); },
    likeComment: (id, cid) => { if (st.cl[cid]) delete st.cl[cid]; else st.cl[cid] = 1; save(); openSheet(commentsHtml(id)); },
    share: (id) => {
      const r = byId(id); if (!r) return;
      if (r.mine && r.vis === 'me') { openSheet(`<h3 class="rl-sh-t">शेअर</h3><div class="rl-sempty"><img src="${IC('lock')}" alt="" /><b>हे रील खाजगी (फक्त मी) आहे</b><span>शेअर करायचं असेल तर आधी "कोण पाहू शकेल" बदला.</span></div>${row('globe', 'कोण पाहू शकेल, बदला', '', `RL.privacy('${id}')`)}`); return; }
      openSheet(`<h3 class="rl-sh-t">शेअर करा</h3><div class="rl-shgrid">
        <button onclick="RL.toChat('${id}')"><img src="${IC('comment')}" alt="" />चॅटमध्ये</button>
        <button onclick="RL.sysShare('${id}')"><img src="${IC('share')}" alt="" />इतर ॲप्स</button>
        <button onclick="RL.copy('${id}')"><img src="${IC('link')}" alt="" />कॉपी करा</button>
        <button onclick="RL.save('${id}');RL.closeSheet()"><img src="${IC('save')}" alt="" />${st.saves[id] ? 'सेव्ह काढा' : 'सेव्ह करा'}</button></div>`);
    },
    toChat: (id) => {
      const chats = (window.titviChatList && window.titviChatList()) || [];
      openSheet(`<h3 class="rl-sh-t">कोणाला पाठवायचं?</h3><div class="rl-chats">${chats.length ? chats.map((c) => `<button class="rl-crow" onclick="RL.sendTo('${id}','${esc(c.id)}')"><span class="rl-cav">${esc((c.initials || c.name || '?').charAt(0))}</span><b>${U(c.name)}</b>${SVG.send}</button>`).join('') : '<div class="rl-sempty"><b>अजून कोणतीही चॅट नाही</b></div>'}</div>`);
    },
    sendTo: (id, cid) => { const r = byId(id); if (r && window.titviSendToChat && window.titviSendToChat(cid, shareText(r))) { closeSheet(); toast('✅ चॅटमध्ये पाठवलं'); } },
    sysShare: async (id) => { const r = byId(id); if (!r) return; try { if (navigator.share) { await navigator.share({ title: 'टिटवी रील', text: shareText(r) }); closeSheet(); return; } } catch (e) { return; } RL.copy(id); },
    copy: async (id) => { const r = byId(id); if (!r) return; try { await navigator.clipboard.writeText(shareText(r)); toast('📋 कॉपी झालं'); } catch (e) { toast('कॉपी झालं नाही'); } closeSheet(); },
    privacy: (id) => openSheet(privacyHtml(id)),
    setVis: (id, v) => {
      if (id === '__draft') { draft.vis = v; closeSheet(); render(); return; }
      const r = st.mine.find((x) => x.id === id); if (!r) return; r.vis = v; save(); closeSheet();
      toast(`${VIS[v][1]}, आता ${v === 'me' ? 'फक्त तुम्हालाच' : v === 'fr' ? 'मित्रांना' : 'सगळ्यांना'} दिसेल`);
      if (document.querySelector(`#rlFeed .rl-item[data-id="${id}"]`)) refreshItem(id); else render();
    },
    more: (id) => {
      const r = byId(id); if (!r) return;
      const sp = [0.5, 1, 1.5, 2].map((s) => `<button class="${(st.speed || 1) === s ? 'on' : ''}" onclick="RL.speed(${s})">${s}x</button>`).join('');
      const mineRows = r.mine ? row(VIS[r.vis][0], 'कोण पाहू शकेल', VIS[r.vis][1], `RL.privacy('${id}')`) + row('pencil', 'कॅप्शन बदला', '', `RL.editCap('${id}')`)
        + row('comment', r.allowC ? 'कमेंट बंद करा' : 'कमेंट चालू करा', '', `RL.toggleC('${id}')`) + row('trash', 'रील डिलीट करा', 'डिलीट केल्यावर परत येणार नाही', `RL.del('${id}')`, 'danger')
        : row('eyeoff', 'असे रील्स नकोत', 'हे रील पुन्हा दाखवणार नाही', `RL.hide('${id}')`) + row('friends', st.follows[r.handle] ? 'अनफॉलो करा' : 'फॉलो करा', '@' + r.handle, `RL.follow('${r.handle}');RL.closeSheet()`)
        + row('flag', 'तक्रार करा', 'चुकीचं किंवा त्रासदायक असेल तर', `RL.report('${id}')`, 'danger');
      openSheet(`<h3 class="rl-sh-t">अधिक</h3><div class="rl-speed"><span>⏩ वेग</span>${sp}</div>${mineRows}<p class="rl-note">टीप: व्हिडिओवर बोट दाबून ठेवलं तर 2x वेगाने चालेल.</p>`);
    },
    speed: (s) => { st.speed = s; save(); document.querySelectorAll('#rlFeed video').forEach((v) => { v.playbackRate = s; }); closeSheet(); toast(`⏩ वेग ${s}x`); },
    hide: (id) => { st.hide[id] = 1; save(); closeSheet(); toast('ठीक आहे, हे रील पुन्हा दिसणार नाही'); render(); },
    report: async (id) => {
      const t = (await window.titviPrompt('काय चुकीचं आहे ते थोडक्यात लिहा:')); if (!t) return;
      const a = JSON.parse(localStorage.getItem('titvi_reports_v1') || '[]'); a.push({ t: 'रील ' + id + ': ' + t, d: Date.now() }); localStorage.setItem('titvi_reports_v1', JSON.stringify(a));
      closeSheet(); toast('धन्यवाद! तक्रार नोंदवली 🙏');
    },
    editCap: async (id) => { const r = st.mine.find((x) => x.id === id); if (!r) return; const t = (await window.titviPrompt('नवीन कॅप्शन:', r.cap || '')); if (t === null) return; r.cap = t.trim().slice(0, 500); save(); closeSheet(); refreshItem(id); toast('✏️ कॅप्शन बदललं'); },
    toggleC: (id) => { const r = st.mine.find((x) => x.id === id); if (!r) return; r.allowC = !r.allowC; save(); closeSheet(); refreshItem(id); toast(r.allowC ? '💬 कमेंट चालू' : '💬 कमेंट बंद'); },
    del: async (id) => {
      const r = st.mine.find((x) => x.id === id); if (!r || !(await window.titviConfirm('हे रील कायमचं डिलीट करायचं? परत आणता येणार नाही.'))) return;
      st.mine = st.mine.filter((x) => x.id !== id); delete st.likes[id]; delete st.saves[id]; delete st.cm[id]; save();
      try { if (window.TitviMedia) { await window.TitviMedia.del(r.media); if (r.pmid) await window.TitviMedia.del(r.pmid); } } catch (e) {}
      closeSheet(); toast('🗑️ रील डिलीट झालं');
      if (list && list.kind === 'mine' && !st.mine.length) list = null;
      render();
    },
    user: (id) => {
      const r = byId(id); if (!r) return;
      const theirs = all().filter((x) => x.handle === r.handle && (!x.mine || true));
      const fol = !!st.follows[r.handle];
      openSheet(`<div class="rl-ucard">${avHtml(r, 'rl-uav')}<b>${U(r.name)}</b><span>@${U(r.handle)}</span>
        <div class="rl-ustats"><div><b>${theirs.length}</b><small>रील्स</small></div><div><b>${fmt(theirs.reduce((a, x) => a + (st.likes[x.id] ? 1 : 0), 0))}</b><small>लाइक्स</small></div></div>
        ${r.mine ? '' : `<button class="rl-cta${fol ? ' ghost' : ''}" onclick="RL.follow('${r.handle}')">${fol ? '✓ फॉलो करत आहात' : '+ फॉलो करा'}</button>`}</div>
        <div class="rl-grid mini">${theirs.map((x, i) => `<button class="rl-tile" onclick="RL.openUser('${r.handle}',${i})">${x.mine ? `<img data-pmid="${esc(x.pmid || '')}" alt="" />` : `<img src="${esc(x.poster)}" alt="" />`}</button>`).join('')}</div>`);
    },
    openUser: (h, i) => { closeSheet(); list = { kind: 'user', handle: h, start: i, from: tab }; render(); },
    openList: (kind, i) => { list = { kind, start: i, from: 'mine' }; render(); },
    closeSheet,
    newReel: () => {
      if (!window.TitviMedia) { alert('या फोनवर व्हिडिओ जपायची सोय नाही.'); return; }
      const w = setting('postWho', 'all');
      draft = { vis: w === 'none' ? 'me' : w === 'contacts' ? 'fr' : 'pub', fx: 'none', cap: '', allowC: setting('commentWho', 'all') !== 'none' };
      closeSheet(); render();
    },
    closeNew: () => { if (draft && draft.url) URL.revokeObjectURL(draft.url); draft = null; render(); },
    repick: () => { if (draft.url) URL.revokeObjectURL(draft.url); Object.assign(draft, { file: null, url: '', dur: 0 }); render(); },
    fx: (k) => { draft.fx = k; const p = document.getElementById('rlPrev'); if (p) p.style.filter = FX[k][1]; document.querySelectorAll('#rlWrap .rl-fx').forEach((b) => b.classList.toggle('on', b.getAttribute('onclick').includes(`'${k}'`))); },
    dvis: (k) => { draft.vis = k; document.querySelectorAll('#rlWrap .rl-vbtn').forEach((b) => b.classList.toggle('on', b.getAttribute('onclick').includes(`'${k}'`))); },
    post: async () => {
      if (!draft || !draft.file) return;
      const btn = document.getElementById('rlPost'); if (btn) { btn.disabled = true; btn.textContent = 'रील टाकत आहे…'; }
      try {
        const pb = await poster(draft.url, draft.fx);
        const media = await window.TitviMedia.put(draft.file);
        const pmid = pb ? await window.TitviMedia.put(pb) : '';
        const id = 'm' + Date.now().toString(36);
        st.mine.unshift({ id, media, pmid, cap: (draft.cap || '').trim().slice(0, 500), vis: draft.vis, fx: draft.fx, allowC: draft.allowC, dur: draft.dur, at: Date.now() });
        save();
        URL.revokeObjectURL(draft.url); draft = null;
        tab = 'mine'; seg = 'mine'; list = { kind: 'mine', start: 0, from: 'mine' };
        render(); toast(st.mine[0].vis === 'me' ? '🔒 खाजगी रील टाकलं, फक्त तुम्हाला दिसेल' : '🎉 रील टाकलं!');
      } catch (e) {
        if (btn) { btn.disabled = false; btn.textContent = 'रील टाका 🚀'; }
        alert('रील जपता आलं नाही. फोनमध्ये जागा कमी असेल, थोडी जागा मोकळी करून पुन्हा प्रयत्न करा.');
      }
    },
    _state: () => ({ tab, seg, list, sheet: !!sheet, draft: !!draft, curId, st: JSON.parse(JSON.stringify(st)) })
  };

  window.rlHandleBack = () => {
    if (!document.getElementById('rlWrap')) return false;
    if (sheet) { closeSheet(); return true; }
    if (draft) { RL.closeNew(); return true; }
    if (list) { const f = list.from; list = null; tab = f || tab; render(); return true; }
    if (tab !== 'foryou') { tab = 'foryou'; render(); return true; }
    return false;
  };
  window.rlOnTab = (t) => { if (t !== 'reel') { stopObs(); pauseAll(); sheet = null; if (draft && draft.url) URL.revokeObjectURL(draft.url); draft = null; document.body.classList.remove('rl-full'); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseAll(); });
  window.renderReelsModule = render;
})();

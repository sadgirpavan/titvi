// टिटवी — जगातल्या प्रत्येकासाठी. ॲपची भाषा मराठी नसेल तर गावाकडचा नमुना मजकूर दिसत नाही; त्याजागी त्या माणसाच्या भाषेतलं आणि देशातलं खरं.
// • बातम्या: विकिपीडियाचं रोजचं पान (३०० पेक्षा जास्त भाषा, CC BY-SA) • चॅनल: YouTube वर त्या देशात सध्या गाजणारे व्हिडिओ
(function () {
  const MU = window.MU, esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lang = () => (window.getAppLang ? window.getAppLang() : 'mr'), indiaTz = () => new Date().getTimezoneOffset() === -330;
  const world = () => lang() !== 'mr', main = () => document.getElementById('mainView');
  const im = (n, s) => `<img src="./img/${n}.webp" alt="" style="width:${s}px;height:${s}px">`;
  const url = (u) => (/^https:\/\//.test(u || '') ? u : ''), out = (u) => { if (url(u)) MU.openUrl(u); };
  const RTL = /^(ar|ur|fa|he|ps|sd|ks|ug|yi|ckb)$/;
  window.titviWorld = world;

  // एखादी यादी आली नाही तर ॲप अडकू नये: ठराविक वेळेनंतर सोडून देतो
  async function getJ(u) { const c = new AbortController(), t = setTimeout(() => c.abort(), 14000); try { const r = await fetch(u, { signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); } finally { clearTimeout(t); } }
  const top = (ic, title, sub, right) => `<div class="wd-top"><button class="wd-rb" onclick="openTab('chats')" aria-label="मागे">${im('nw/b_back', 22)}</button>${im(ic, 36)}<div><h1>${title}</h1><small>${sub}</small></div>${right || ''}</div>`;
  const wait = (t) => `<div class="wd-wait"><i></i>${t}</div>`;
  const fail = (f) => `<div class="wd-fail">${im('nw/b_globe', 54)}<b>${navigator.onLine === false ? 'इंटरनेट बंद आहे' : 'माहिती आणता आली नाही'}</b><button class="wd-btn" onclick="${f}">पुन्हा प्रयत्न करा</button></div>`;
  function put(kind, html) { const v = main(); if (!v) return; v.innerHTML = `<div class="wd" data-wd="${kind}">${html}</div>`; document.body.classList.add('wd-full'); }
  const here = (kind) => !!document.querySelector(`#mainView .wd[data-wd="${kind}"]`);

  // ---------- बातम्या ----------
  // विकिपीडियाचा कोड ॲपच्या कोडपेक्षा वेगळा असलेल्या भाषा
  const WL = { fil: 'tl', brx: 'hi', doi: 'hi', kok: 'gom' };
  const N = { key: '', d: null, en: null, busy: false, err: false, more: 0 };
  const strip = (h) => { const d = new DOMParser().parseFromString(String(h || ''), 'text/html'); d.querySelectorAll('style,script,sup').forEach((x) => x.remove()); return (d.body.textContent || '').replace(/\s+/g, ' ').trim(); };
  const link = (p) => url(p && p.content_urls && ((p.content_urls.mobile || {}).page || (p.content_urls.desktop || {}).page)), pic = (p) => url(p && p.thumbnail && p.thumbnail.source), name = (p) => strip((p.titles && p.titles.normalized) || p.normalizedtitle || String(p.title || '').replace(/_/g, ' '));
  async function wiki(l, t) {
    const p = `featured/${t.getUTCFullYear()}/${String(t.getUTCMonth() + 1).padStart(2, '0')}/${String(t.getUTCDate()).padStart(2, '0')}`; let j;
    try { j = await getJ(`https://api.wikimedia.org/feed/v1/wikipedia/${l}/${p}`); } catch (e) { j = await getJ(`https://${l}.wikipedia.org/api/rest_v1/feed/${p}`); }
    return {
      l, news: (j.news || []).map((n) => { const a = (n.links || []).find(pic) || (n.links || [])[0]; return { t: strip(n.story), u: link(a), p: pic(a) }; }).filter((n) => n.t).slice(0, 8),
      read: ((j.mostread && j.mostread.articles) || []).filter((a) => link(a) && !(a.namespace && a.namespace.id)).slice(0, 20).map((a) => ({ t: name(a), s: strip(a.description || a.extract).slice(0, 110), u: link(a), p: pic(a) })),
      day: (j.onthisday || []).slice(0, 5).map((x) => ({ y: String(x.year), t: strip(x.text), u: link((x.pages || [])[0]) })).filter((x) => x.t),
      art: j.tfa ? { t: name(j.tfa), s: strip(j.tfa.extract).slice(0, 220), u: link(j.tfa), p: pic(j.tfa) } : null
    };
  }
  async function loadNews(force) {
    const l = WL[lang()] || lang(), t = new Date(), key = l + t.toISOString().slice(0, 13); if (N.busy === key || (!force && N.key === key && N.d)) return;
    N.busy = key; N.err = false; if (N.l !== l) { N.d = N.en = null; N.more = 0; } N.l = l;
    try { const c = JSON.parse(localStorage.getItem('titvi_world_news') || 'null'); if (c && c.l === l && !N.d) { N.d = c.d; N.en = c.en; } } catch (e) {}
    paintNews();
    // त्या भाषेत बातम्यांचा भाग नसेल तर तेवढा इंग्रजीतून
    const prev = new Date(t.getTime() - 864e5), day = async (x) => { try { return await wiki(x, t); } catch (e) { return await wiki(x, prev); } };
    let d = null, en = null; try { d = await day(l); } catch (e) {} if (l !== 'en' && (!d || !d.news.length)) { try { en = await day('en'); } catch (e) {} }
    if (N.busy !== key) return; N.busy = false;
    if (d || en) { N.d = d || { l, news: [], read: [], day: [], art: null }; N.en = en; N.key = key; try { localStorage.setItem('titvi_world_news', JSON.stringify({ l, d: N.d, en })); } catch (e) {} } else N.err = true;
    paintNews();
  }
  const L = []; const act = (u) => (u ? ` onclick="TitviWorld.open(${L.push(u) - 1})"` : ' disabled');
  const dirOf = (l) => `lang="${l}" dir="${RTL.test(l) ? 'rtl' : 'ltr'}" data-notr`;
  const sec = (ic, t) => `<h2>${im(ic, 26)}<span>${t}</span></h2>`;
  function newsHtml() {
    L.length = 0; const d = N.d, src = d && d.news.length ? d : N.en || (d && d.read.length ? d : null);
    const head = top('nw/n_press', 'जगाच्या बातम्या', new Date().toLocaleDateString(window.titviLoc(), { weekday: 'long', day: 'numeric', month: 'long' }), `<button class="wd-rb" onclick="TitviWorld.reload()" aria-label="पुन्हा आणा">${im('mu/b_repeat', 22)}</button>`);
    if (!d) return head + (N.err ? fail('TitviWorld.reload()') : wait('बातम्या आणत आहे…'));
    const nw = src ? src.news : [], big = nw.find((x) => x.p) || nw[0];
    return head + (indiaTz() ? `<button class="wd-link" onclick="TitviWorld.paper()">${im('nw/n_stand', 28)}<span>पेपर स्टँड</span><b>›</b></button>` : '')
      + (big ? `<div ${dirOf(src.l)}><button class="wd-lead"${act(big.u)}>${big.p ? `<img src="${esc(big.p)}" alt="">` : ''}<b>${esc(big.t)}</b></button>${nw.filter((x) => x !== big).map((x) => `<button class="wd-row"${act(x.u)}>${x.p ? `<img src="${esc(x.p)}" alt="" loading="lazy">` : ''}<span><b>${esc(x.t)}</b></span></button>`).join('')}</div>` : '')
      + (d.read.length ? sec('nw/flame', 'आज सगळ्यात जास्त वाचलेलं') + `<div ${dirOf(d.l)}>${d.read.slice(0, N.more ? 20 : 6).map((x, i) => `<button class="wd-row"${act(x.u)}><em>${i + 1}</em><span><b>${esc(x.t)}</b>${x.s ? `<small>${esc(x.s)}</small>` : ''}</span>${x.p ? `<img src="${esc(x.p)}" alt="" loading="lazy">` : ''}</button>`).join('')}</div>${!N.more && d.read.length > 6 ? '<button class="wd-btn ghost" onclick="TitviWorld.more()">आणखी दाखवा</button>' : ''}` : '')
      + (d.art && d.art.t ? sec('nw/b_star', 'आजचा खास लेख') + `<div ${dirOf(d.l)}><button class="wd-art"${act(d.art.u)}>${d.art.p ? `<img src="${esc(d.art.p)}" alt="" loading="lazy">` : ''}<span><b>${esc(d.art.t)}</b><small>${esc(d.art.s)}</small></span></button></div>` : '')
      + (d.day.length ? sec('nw/cal', 'आजच्या दिवशी, इतिहासात') + `<div ${dirOf(d.l)}>${d.day.map((x) => `<button class="wd-row"${act(x.u)}><em class="y">${esc(x.y)}</em><span><b>${esc(x.t)}</b></span></button>`).join('')}</div>` : '')
      + '<p class="wd-src">माहिती: <span data-notr>Wikipedia, CC BY-SA 4.0</span></p>';
  }
  function paintNews() { if (here('news')) put('news', newsHtml()); }
  const news0 = window.renderNewsModule;
  window.renderNewsModule = () => { if (!world()) return news0 && news0(); put('news', newsHtml()); loadNews(); return true; };

  // ---------- चॅनल ----------
  const CAT = [['0', 'nw/flame', 'गाजणारे'], ['10', 'mu/b_note', 'गाणी'], ['17', 'mu/m_trophy', 'खेळाचे सामने'], ['20', 'vd/v_play', 'गेमिंग'], ['1', 'vd/v_cam', 'चित्रपट'], ['23', 'vd/v_laugh', 'विनोद'], ['26', 'nw/m_diya', 'कसं करायचं'], ['28', 'nw/b_globe', 'विज्ञान'], ['24', 'nw/b_star', 'मनोरंजन'], ['25', 'nw/n_press', 'बातम्या'], ['22', 'nw/cal', 'लोकांचे व्हिडिओ'], ['2', 'vd/v_play', 'गाड्या'], ['15', 'nw/b_star', 'प्राणी']];
  const C = { cat: '0', L: {}, find: false, typ: '' }; let ob = null;
  const cur = () => C.L[C.cat] || (C.L[C.cat] = { l: [], tok: '', busy: false, err: false, end: false, at: 0 });
  async function loadCh() {
    const k = C.cat, e = cur(); if (e.busy || e.end) return; e.busy = true; e.err = false; paintCh();
    if (k.startsWith('q:')) { try { e.l = await MU.ytFindVideos(k.slice(2)); e.end = true; e.at = Date.now(); } catch (x) { e.err = true; } e.busy = false; if (C.cat === k) paintCh(); return; }
    try { const r = await MU.ytPopular(k, e.tok); const has = new Set(e.l.map((x) => x.yt)); e.l.push(...r.list.filter((x) => !has.has(x.yt))); e.tok = r.next; e.end = !r.next; e.at = Date.now(); } catch (x) { if (/HTTP 40[04]/.test(x.message) && k !== '0') e.end = true; else e.err = true; }
    e.busy = false; if (C.cat === k) paintCh();
  }
  const mins = (s) => { s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
  function chHtml() {
    const e = cur(), Q = C.cat.startsWith('q:');
    return top('vd/v_play', 'चॅनल', Q ? 'YouTube वर सापडलेले' : 'तुमच्या देशात गाजणारे', `<button class="wd-rb" onclick="TitviWorld.find()" aria-label="व्हिडिओ शोधा">${im('nw/b_search', 22)}</button>`)
      + (C.find ? `<form class="wd-find" onsubmit="event.preventDefault();TitviWorld.seek()"><input id="wdQ" type="search" enterkeyhint="search" value="${esc(C.typ)}" oninput="TitviWorld.typ(this.value)" placeholder="कोणताही व्हिडिओ शोधा" aria-label="कोणताही व्हिडिओ शोधा"><button type="submit">शोधा</button></form>` : '')
      + `<div class="wd-chips">${CAT.map(([k, ic, t]) => `<button class="${k === C.cat ? 'on' : ''}" onclick="TitviWorld.cat('${k}')">${im(ic, 20)}${t}</button>`).join('')}</div>`
      + `<div data-notr>${e.l.map((x, i) => `<button class="wd-vid" onclick="TitviWorld.play(${i})"><span><img src="${esc(x.art)}" alt="" loading="lazy">${x.dur ? `<em>${mins(x.dur)}</em>` : ''}</span><b dir="auto">${esc(x.title)}</b><small dir="auto">${esc(x.artist)}</small></button>`).join('')}</div>`
      + (e.busy ? wait('व्हिडिओ आणत आहे…') : e.err && Q && /quota|rateLimit/i.test(MU.ytWhy()) ? '<div class="wd-fail"><b>आजचे मोफत शोध संपले. उद्या पुन्हा शोधता येईल.</b></div>' : e.err ? fail('TitviWorld.again()') + (MU.ytWhy() && navigator.onLine !== false ? `<p class="wd-src" data-notr>YouTube: ${esc(MU.ytWhy())}</p>` : '') : !e.l.length ? '<div class="wd-fail"><b>' + (Q ? 'असा व्हिडिओ सापडला नाही' : 'या प्रकारात सध्या व्हिडिओ नाहीत') + '</b></div>' : '') + (Q && !e.busy ? '<button class="wd-btn ghost" onclick="TitviWorld.yt()">YouTube ॲपमध्ये आणखी पाहा</button>' : '') + '<i id="wdEnd"></i>';
  }
  function paintCh() {
    if (!here('ch')) return; const foc = document.activeElement && document.activeElement.id === 'wdQ'; const v = main(), y = v.scrollTop, w = v.querySelector('.wd-chips'), x = w ? w.scrollLeft : 0; put('ch', chHtml()); v.scrollTop = y; const c = v.querySelector('.wd-chips'); if (c) c.scrollLeft = x; if (foc) { const n = document.getElementById('wdQ'); if (n) { n.focus(); n.setSelectionRange(C.typ.length, C.typ.length); } }
    if (ob) ob.disconnect(); const f = document.getElementById('wdEnd'), e = cur(); if (f && !e.busy && !e.err && !e.end && e.l.length) { ob = new IntersectionObserver((r) => { if (r.some((z) => z.isIntersecting)) { ob.disconnect(); loadCh(); } }, { rootMargin: '600px' }); ob.observe(f); }
  }
  const vid0 = window.renderVideoModule;
  window.renderVideoModule = () => {
    if (!world() || !MU || !MU.ytPopular) return vid0 && vid0();
    const e = cur(); if (Date.now() - e.at > 36e5) C.L = {}; put('ch', chHtml()); if (cur().l.length) paintCh(); else loadCh(); return true;
  };
  // प्लेअरमधून मागे आलं की परत चॅनलवर
  let fromCh = false; const mb = window.muHandleBack;
  window.muHandleBack = () => { if (fromCh && MU.S.view === 'player' && document.querySelector('#mainView .mu-wrap, #mainView .ytp')) { fromCh = false; window.openTab('channel'); return true; } return mb ? mb() : false; };
  const mk = MU && MU.back; if (mk) MU.back = () => { if (fromCh && MU.S.view === 'player') { fromCh = false; window.openTab('channel'); return true; } return mk(); };

  // ---------- पोस्ट: नमुना माणसं आणि पोस्ट फक्त मराठीत ----------
  const P = window.PS_DATA, PS = window.PS, keep = P && { users: P.users, posts: P.posts, replies: P.replies, notes: P.notes, rooms: P.rooms, notifs: P.notifs, trendBase: P.trendBase, topics: P.topics };
  let pw = null;
  function posts() {
    if (!P || !PS || pw === world()) return; pw = world();
    Object.assign(P, pw ? { users: {}, posts: [], replies: {}, notes: {}, rooms: [], notifs: [], trendBase: {}, topics: keep.topics.filter((t) => !['शेती', 'गाव', 'भक्ती'].includes(t[0])) } : keep);
    const S = Object.keys(keep.users); if (pw) { PS.fol0 = PS.D.follows.slice(); PS.D.follows = PS.D.follows.filter((x) => !S.includes(x)); } else if (PS.fol0) PS.D.follows = [...new Set(PS.fol0.concat(PS.D.follows))];
  }
  const post0 = window.renderPostsModule; if (post0) window.renderPostsModule = () => { posts(); return post0(); };

  window.TitviWorld = {
    open: (i) => out(L[i]), more: () => { N.more = 1; paintNews(); }, reload: () => { N.err = false; loadNews(true); },
    paper: () => { document.body.classList.remove('wd-full'); if (news0) news0(); if (window.NW) window.NW.go('stand'); },
    cat: (k) => { C.cat = k; const v = main(); if (v) v.scrollTop = 0; if (cur().l.length) paintCh(); else loadCh(); }, again: () => { MU.ytWake(); loadCh(); }, yt: () => out('https://www.youtube.com/results?search_query=' + encodeURIComponent(C.cat.startsWith('q:') ? C.cat.slice(2) : '')),
    find: () => { C.find = !C.find; if (!C.find) { C.typ = ''; if (C.cat.startsWith('q:')) { window.TitviWorld.cat('0'); return; } } const v = main(); if (v) v.scrollTop = 0; paintCh(); const n = document.getElementById('wdQ'); if (n) n.focus(); },
    typ: (t) => { C.typ = t; }, seek: () => { const q = C.typ.trim().replace(/\s+/g, ' ').slice(0, 100); if (!q) return; const n = document.getElementById('wdQ'); if (n) n.blur(); window.TitviWorld.cat('q:' + q); },
    play: (i) => { const l = cur().l; if (!l[i]) return; document.body.classList.remove('wd-full'); fromCh = true; MU.play(l[i], l); MU.S.stack = []; MU.go('player'); }, notCh: () => { fromCh = false; }
  };
})();

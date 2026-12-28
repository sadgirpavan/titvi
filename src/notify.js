// टिटवी — सूचना केंद्र (वरच्या कोपऱ्यातील 🔔 बटण)
// प्रत्येक विभाग स्वतःच्या सूचना देतो: चॅट्स, कॉल्स, ग्रुप्स, स्टेटस, पोस्ट, चॅनल, बातम्या.
(() => {
  const KEY = 'titvi_notif_v1';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const MRD = '०१२३४५६७८९';
  const MR = (n) => String(n).replace(/\d/g, (d) => MRD[d]);
  const IMG = (n) => (n.startsWith('./') ? n : n.includes('/') ? `./img/${n}.webp` : `./img/${n}.png`);
  const ic = (n, s, cls) => `<img class="${cls || 'nt-ic'}" src="${IMG(n)}" alt="" width="${s}" height="${s}" draggable="false">`;

  const SRC = {
    chat: ['mu/chat', 'चॅट्स', 'nMsg'],
    group: ['mu/group', 'ग्रुप्स', 'nGroup'],
    call: ['nt/n_call', 'कॉल्स', 'nCall'],
    status: ['nt/n_status', 'स्टेटस', 'nStatus'],
    post: ['hex-post', 'पोस्ट', 'post'],
    channel: ['vd/v_subs', 'चॅनल', 'channelNotif'],
    news: ['nw/n_epaper', 'बातम्या', '']
  };

  let D = { read: {}, gone: {}, f: 'all' };
  try { D = Object.assign(D, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} };

  const sett = () => { try { return JSON.parse(localStorage.getItem('titvi_settings_v1') || '{}'); } catch (e) { return {}; } };
  const on = (S, k) => S[k] !== false;
  const srcOn = (S, src) => {
    const k = SRC[src] && SRC[src][2];
    if (!k) return true;
    if (k === 'post') return S.nReel === true || on(S, 'nLikes') || on(S, 'nMentions');
    return on(S, k);
  };

  // "10:08 PM", "22:08", "Yesterday", "काल" → वेळ (आजची; पुढची असेल तर कालची)
  function fromLabel(tl) {
    const s = String(tl || '').trim();
    if (!s) return 0;
    if (/yesterday|काल/i.test(s)) return Date.now() - 864e5;
    const m = s.match(/(\d{1,2})[:.](\d{2})\s*(am|pm|AM|PM|सकाळी|दुपारी|संध्याकाळी|रात्री)?/);
    if (!m) return 0;
    let h = +m[1]; const mi = +m[2]; const ap = (m[3] || '').toLowerCase();
    if (ap === 'pm' && h < 12) h += 12;
    if (ap === 'am' && h === 12) h = 0;
    const d = new Date(); d.setHours(h, mi, 0, 0);
    let t = d.getTime();
    if (t > Date.now() + 6e4) t -= 864e5;
    return t;
  }

  const ago = (t) => {
    const s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 60) return 'आत्ताच';
    if (s < 3600) return `${MR(Math.floor(s / 60))} मिनिटांपूर्वी`;
    if (s < 86400) return `${MR(Math.floor(s / 3600))} तासांपूर्वी`;
    if (s < 172800) return 'काल';
    return `${MR(Math.floor(s / 86400))} दिवसांपूर्वी`;
  };

  function newsItem() {
    const d = new Date();
    if (d.getHours() < 6) return null;
    const k = d.toISOString().slice(0, 10);
    const t = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 6, 0, 0).getTime();
    return { id: 'news:' + k, src: 'news', tab: 'news', img: './img/nw/n_epaper.webp', icon: 1, title: 'आजचा टिटवी पेपर', body: 'आजच्या ठळक बातम्या, बाजारभाव व हवामान तयार आहे — वाचा', t };
  }

  function collect() {
    const S = sett();
    const lists = [];
    const take = (src, fn) => { if (!srcOn(S, src)) return; try { const r = fn(); if (Array.isArray(r)) lists.push(...r); } catch (e) { console.warn('titvi notif', src, e); } };
    take('chat', () => window.titviChatNotifs && window.titviChatNotifs());
    take('call', () => window.titviCallNotifs && window.titviCallNotifs());
    take('group', () => window.titviGroupNotifs && window.titviGroupNotifs());
    take('status', () => window.titviStatusNotifs && window.titviStatusNotifs());
    const real = window.TitviCloud && window.TitviCloud.logged(); // लॉगिननंतर नमुना पोस्ट/चॅनलच्या सूचना नकोत
    if (!real) take('post', () => window.PS && PS.notifItems && PS.notifItems());
    if (!real) take('channel', () => window.VD && VD.notifItems && VD.notifItems());
    take('news', () => [newsItem()].filter(Boolean));
    // नाव असलेल्या सूचनांना चॅटमधला फोटो
    let ppl = [];
    try { ppl = (window.titviChatList && window.titviChatList()) || []; } catch (e) {}
    const seen = {};
    const out = [];
    lists.forEach((n) => {
      if (!n || !n.id || seen[n.id] || D.gone[n.id]) return;
      seen[n.id] = 1;
      if (!n.t) n.t = fromLabel(n.tl) || Date.now() - 36e5;
      if (!n.img && n.name) { const p = ppl.find((x) => x.name === n.name); if (p && p.avatar) n.img = p.avatar; }
      if (!n.letter) n.letter = String(n.title || '?').trim().charAt(0);
      if (S.preview === false && n.priv) n.body = 'नवीन मेसेज';
      n.unread = !D.read[n.id];
      out.push(n);
    });
    // अनेक स्टेटस असतील तर एकच सूचना
    const sts = out.filter((n) => n.src === 'status');
    if (sts.length > 1) {
      sts.sort((a, b) => b.t - a.t);
      const id = 'stall:' + hash(sts.map((n) => n.id).sort().join(','));
      const nm = sts.map((n) => n.title);
      const g = { id, src: 'status', tab: 'status', avs: sts.slice(0, 3).map((n) => ({ img: n.img, letter: n.letter })), letter: nm[0].charAt(0),
        title: nm.length > 2 ? `${nm[0]}, ${nm[1]} व ${MR(nm.length - 2)} जण` : `${nm[0]} व ${nm[1]}`, body: `${MR(nm.length)} जणांनी नवीन स्टेटस टाकले — पाहा`, t: sts[0].t };
      if (!D.gone[id]) { g.unread = !D.read[id]; out.splice(0, out.length, ...out.filter((n) => n.src !== 'status'), g); }
      else out.splice(0, out.length, ...out.filter((n) => n.src !== 'status'));
    }
    return out.sort((a, b) => (b.unread - a.unread) || (b.t - a.t));
  }
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

  // जुन्या (३० दिवसांपूर्वीच्या) नोंदी काढून टाका
  (function prune() {
    const lim = Date.now() - 30 * 864e5;
    let ch = 0;
    ['read', 'gone'].forEach((k) => Object.keys(D[k]).forEach((id) => { if (D[k][id] < lim) { delete D[k][id]; ch = 1; } }));
    if (ch) save();
  })();

  // ---------- बॅज ----------
  let cache = [];
  function badge() {
    try {
      cache = collect();
      const n = cache.filter((x) => x.unread).length;
      const b = document.querySelector('.notif-badge');
      const showCount = sett().badge !== false;
      if (b) {
        b.textContent = n > 9 ? '9+' : String(n);
        b.style.display = n && showCount ? '' : 'none';
      }
      const btn = document.querySelector('.notif-wrap .icon-btn');
      if (btn) btn.setAttribute('aria-label', n ? `सूचना — ${n} नवीन` : 'सूचना');
      return n;
    } catch (e) { return 0; }
  }

  // ---------- पॅनल ----------
  const panel = () => document.getElementById('ntPanel');

  function itemHtml(n) {
    const sic = (SRC[n.src] || SRC.news)[0];
    const one = (img, letter, cls) => img ? `<img class="nt-avimg ${cls || ''}" src="${esc(img)}" alt="" loading="lazy">` : `<b class="nt-avl ${cls || ''}">${esc(letter || '?')}</b>`;
    const av = n.avs ? `<span class="nt-stack">${n.avs.map((a, i) => one(a.img, a.letter, 's' + i)).join('')}</span>` : n.img
      ? `<img class="nt-avimg ${n.icon ? 'ic' : ''}" src="${esc(n.img)}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('b'),{className:'nt-avl',textContent:${esc(JSON.stringify(n.letter))}}))">`
      : `<b class="nt-avl" style="${n.hue != null ? `background:linear-gradient(135deg,hsl(${n.hue},72%,58%),hsl(${(n.hue + 50) % 360},70%,52%))` : ''}">${esc(n.letter)}</b>`;
    const act = n.act ? `<button type="button" class="nt-act" onclick="event.stopPropagation();NT.act(this.closest('.nt-item').dataset.id)">${ic(n.act.ic, 18)}${esc(n.act.t)}</button>` : '';
    const thumb = n.thumb ? `<img class="nt-thumb" src="${esc(n.thumb)}" alt="" loading="lazy">` : '';
    return `<div class="nt-item ${n.unread ? 'new' : ''}" role="button" tabindex="0" data-id="${esc(n.id)}" onclick="NT.tap(this.dataset.id)">
      <span class="nt-av">${av}${ic(n.badge || sic, 22, 'nt-src')}</span>
      <div class="nt-tx"><div class="nt-t1"><b>${esc(n.title)}</b>${n.count > 1 ? `<em>${MR(n.count)}</em>` : ''}</div>
        <p>${esc(n.body)}</p><div class="nt-meta">${ic(sic, 14)}<span>${esc((SRC[n.src] || SRC.news)[1])}</span><i>•</i><time>${ago(n.t)}</time></div>${act}</div>
      ${thumb}${n.unread ? '<span class="nt-dot"></span>' : ''}
      <button type="button" class="nt-x" aria-label="ही सूचना काढा" onclick="event.stopPropagation();NT.gone(this.closest('.nt-item').dataset.id)">${ic('nw/b_close', 20)}</button>
    </div>`;
  }

  let sig = '';
  function render(soft) {
    const el = panel(); if (!el) return;
    const all = collect(); cache = all;
    const nsig = D.f + '|' + all.map((n) => n.id + (n.unread ? 1 : 0)).join(',');
    if (soft && nsig === sig) return;
    sig = nsig;
    const f = SRC[D.f] ? D.f : 'all';
    const list = f === 'all' ? all : all.filter((n) => n.src === f);
    const un = all.filter((n) => n.unread).length;
    const cnt = (s) => all.filter((n) => n.unread && (s === 'all' || n.src === s)).length;
    const chip = (k, icn, t) => { const c = cnt(k); return `<button type="button" class="nt-chip ${f === k ? 'on' : ''}" onclick="NT.f('${k}')">${ic(icn, 22)}<span>${t}</span>${c ? `<em>${MR(c)}</em>` : ''}</button>`; };
    const fresh = list.filter((n) => n.unread), old = list.filter((n) => !n.unread);
    const S = sett();
    const offSrc = Object.keys(SRC).filter((k) => !srcOn(S, k));
    const empty = `<div class="nt-empty">${ic('nt/n_done', 110)}<b>${f === 'all' ? 'सगळं वाचून झालं!' : (SRC[f] ? SRC[f][1] : '') + ' — नवीन काही नाही'}</b><small>नवीन मेसेज, कॉल, पोस्ट किंवा व्हिडिओ आले की इथे दिसतील.</small></div>`;
    el.querySelector('.nt-body').innerHTML = `
      <div class="nt-chips">${chip('all', 'mu/b_bell', 'सगळ्या')}${Object.keys(SRC).filter((k) => srcOn(S, k)).map((k) => chip(k, SRC[k][0], SRC[k][1])).join('')}</div>
      ${!list.length ? empty : ''}
      ${fresh.length ? `<div class="nt-sec"><b>नवीन</b><em>${MR(fresh.length)}</em><button type="button" onclick="NT.readAll()">${ic('mu/b_check', 18)}सगळ्या वाचल्या</button></div>${fresh.map(itemHtml).join('')}` : ''}
      ${old.length ? `<div class="nt-sec"><b>आधीच्या</b><button type="button" onclick="NT.clearRead()">${ic('mu/b_trash', 18)}काढून टाका</button></div>${old.map(itemHtml).join('')}` : ''}
      ${offSrc.length ? `<button type="button" class="nt-off" onclick="NT.settings()">${ic('nt/n_tune', 26)}<span><b>${MR(offSrc.length)} प्रकारच्या सूचना बंद आहेत</b><small>${offSrc.map((k) => SRC[k][1]).join(', ')} — सेटिंगमध्ये चालू करा</small></span></button>` : ''}`;
    el.querySelector('.nt-sub').textContent = un ? `${MR(un)} नवीन` : 'सगळं वाचलं';
    badge();
  }

  function open() {
    if (panel()) { close(); return; }
    document.querySelector('.thread-menu.open')?.classList.remove('open');
    const el = document.createElement('div');
    el.id = 'ntPanel';
    el.className = 'nt-panel';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'सूचना');
    el.innerHTML = `<div class="nt-head">
        <button type="button" class="nt-hb" onclick="titviNotifClose()" aria-label="मागे">${ic('mu/b_back', 26)}</button>
        ${ic('mu/b_bell', 38, 'nt-hic')}
        <div class="nt-ht"><b>सूचना</b><small class="nt-sub"></small></div>
        <button type="button" class="nt-hb" onclick="NT.readAll()" title="सगळ्या वाचल्या" aria-label="सगळ्या वाचल्या">${ic('nt/n_done', 30)}</button>
        <button type="button" class="nt-hb" onclick="NT.settings()" title="सूचना सेटिंग" aria-label="सूचना सेटिंग">${ic('nt/n_tune', 28)}</button>
      </div><div class="nt-body"></div>`;
    document.body.appendChild(el);
    document.body.classList.add('nt-open');
    render();
    requestAnimationFrame(() => el.classList.add('in'));
  }

  function close() {
    const el = panel(); if (!el) return false;
    document.body.classList.remove('nt-open');
    el.classList.remove('in');
    el.classList.add('out');
    setTimeout(() => el.remove(), 180);
    badge();
    return true;
  }

  function run(n, js) {
    if (n.tab && window.openTab) window.openTab(n.tab);
    if (js) setTimeout(() => { try { new Function(js)(); } catch (e) { console.warn('titvi notif go', e); } badge(); }, 40);
  }

  window.NT = {
    f(k) { D.f = k; save(); render(); panel()?.querySelector('.nt-body')?.scrollTo(0, 0); },
    tap(id) {
      const n = cache.find((x) => x.id === id) || collect().find((x) => x.id === id);
      if (!n) return;
      D.read[id] = Date.now(); save();
      const el = panel(); if (el) { el.remove(); document.body.classList.remove('nt-open'); }
      run(n, n.go);
    },
    act(id) {
      const n = cache.find((x) => x.id === id); if (!n || !n.act) return;
      D.read[id] = Date.now(); save();
      close();
      run(n, n.act.go);
    },
    gone(id) {
      D.gone[id] = Date.now(); delete D.read[id]; save();
      const row = panel()?.querySelector(`.nt-item[data-id="${CSS.escape(id)}"]`);
      if (row) { row.classList.add('bye'); setTimeout(render, 170); } else render();
    },
    readAll() {
      const t = Date.now();
      collect().forEach((n) => { if (n.unread) D.read[n.id] = t; });
      save(); render();
      window.titviToast && window.titviToast('सगळ्या सूचना वाचल्या');
    },
    clearRead() {
      const t = Date.now();
      collect().forEach((n) => { if (!n.unread) D.gone[n.id] = t; });
      save(); render();
    },
    settings() {
      close();
      window.openTab && window.openTab('profile');
      setTimeout(() => window.titviOpenSection && window.titviOpenSection('notif'), 30);
    },
    badge,
    collect
  };
  window.titviNotifOpen = open;
  window.titviNotifClose = close;
  window.ntHandleBack = () => (panel() ? close() : false);

  // टॅब बदलला की बॅज ताजा करा
  const origOpen = window.openTab;
  if (typeof origOpen === 'function' && !origOpen.__nt) {
    const wrapped = function () { const r = origOpen.apply(this, arguments); setTimeout(badge, 80); return r; };
    wrapped.__nt = 1;
    window.openTab = wrapped;
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) badge(); });
  window.addEventListener('storage', badge);
  setInterval(() => { if (!document.hidden) { if (panel()) render(true); else badge(); } }, 15000);
  setTimeout(badge, 300);
})();

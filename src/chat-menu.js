// चॅटमधला ⋮ मेनू: छोटी गोल चित्रांची बटणं. शोध, भाषा + लाईव्ह भाषांतर, शेड्यूल, स्टार मेसेज, फोटो-फाइल, वॉलपेपर आणि बाकीच्या सोयी.
window.TCM = (function () {
  const esc = window.escapeHtml, API = () => window.titviChatsApi, cur = () => API().cur(), q = (s) => document.querySelector(s), toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const img = (n) => `./img/${n}${/\./.test(n) ? '' : '.webp'}`, loc = () => (window.getAppLang && window.getAppLang() === 'en' ? 'en-IN' : 'mr-IN'), MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);
  const LK = 'titvi_translate_lang_v1', LG = [['mr', 'मराठी'], ['hi', 'हिन्दी'], ['en', 'English'], ['gu', 'ગુજરાતી'], ['kn', 'ಕನ್ನಡ'], ['te', 'తెలుగు'], ['ta', 'தமிழ்'], ['ml', 'മലയാളം'], ['bn', 'বাংলা'], ['pa', 'ਪੰਜਾਬੀ'], ['ur', 'اردو'], ['ar', 'العربية'], ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch'], ['pt', 'Português'], ['ru', 'Русский'], ['ja', '日本語'], ['ko', '한국어'], ['zh', '中文']];
  const lang = () => localStorage.getItem(LK) || 'mr', when = (t) => new Date(t).toLocaleString(loc(), { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  const PIC = (n) => `url(./img/mu/${n}.webp) center/cover`; // पानावर वर हलका पडदा (--wv), म्हणजे मेसेज नीट वाचता येतात
  const WALL = [['lavender', 'लव्हेंडर', 'linear-gradient(160deg,#ede9fe,#fdf2f8)'], ['mint', 'पुदिना', 'linear-gradient(160deg,#dcfce7,#ecfeff)'], ['peach', 'पीच', 'linear-gradient(160deg,#ffedd5,#fef3c7)'], ['sky', 'आकाश', 'linear-gradient(160deg,#dbeafe,#e0e7ff)'], ['dots', 'ठिपके', 'radial-gradient(#c4b5fd 1.2px, transparent 1.3px) 0 0/18px 18px, linear-gradient(#faf5ff,#faf5ff)'], ['village', 'गाव', PIC('cv_village')], ['fort', 'किल्ला', PIC('cv_fort')], ['sunset', 'सूर्यास्त', PIC('cv_sunset')], ['rain', 'पाऊस', PIC('cv_rain')], ['sea', 'समुद्र', PIC('cv_sea')], ['diwali', 'दिवाळी', PIC('cv_diwali')]];
  let find = null;

  // ---------- मेनू ----------
  const n = (l) => (l ? `<i>${MR(l > 99 ? '99+' : l)}</i>` : '');
  function menu(c) {
    const cell = ([ic, t, fn, on, cnt]) => `<button type="button" class="tcm-b${on ? ' on' : ''}" onclick="TCM.do('${fn}')"><span><img src="${img(ic)}" alt="">${n(cnt)}</span><small>${t}</small></button>`;
    const mu = API().muted(c), L = [['mu/b_search', 'शोधा', 'find'], ['mu/b_globe', 'भाषांतर', 'lang', c.live], ['cl/cl_sched', 'शेड्यूल', 'sched', 0, (c.scheduled || []).length], ['cl/cl_star', 'स्टार मेसेज', 'stars', 0, c.messages.filter((m) => m.fav).length], ['lib/photo', 'फोटो-फाइल', 'media'], ['gm/b_paint', 'वॉलपेपर', 'wall']];
    if (c.cloud === 'g') L.push(['cl/cl_bell', mu ? 'आवाज चालू' : 'म्यूट', 'mute', mu], ['cl/cl_group', 'माहिती', 'info']);
    else if (c.self) L.push(['rl/rl_lock', c.locked ? 'लॉक काढा' : 'चॅट लॉक', 'lock', c.locked], ['mu/b_more', 'आणखी', 'more']);
    else L.push(['cl/cl_bell', mu ? 'आवाज चालू' : 'म्यूट', 'mute', mu], ['cl/cl_alarm', 'आठवण', 'remind', c.remindAt], ['gm/b_clock', 'गायब मेसेज', 'dis', c.disappear && c.disappear.ms], ['rl/rl_lock', c.locked ? 'लॉक काढा' : 'चॅट लॉक', 'lock', c.locked], c.cloud ? ['mu/m_shield', 'सुरक्षा कोड', 'code'] : ['rl/rl_share', 'शेअर', 'export'], ['mu/b_more', 'आणखी', 'more']);
    return `<div class="tcm-g">${L.map(cell).join('')}</div>`;
  }
  const shut = () => { const m = q('#threadMenu'); if (m) m.classList.remove('open'); }, close = () => { const s = q('#crSheet'); if (s) s.remove(); };
  function act(k) {
    const c = cur(); shut(); if (!c) return;
    if (k === 'find') { find = { id: c.id, q: '', at: 0, hit: [] }; window.renderChatsModule(); setTimeout(() => { const i = q('#tcmQ'); if (i) i.focus(); }, 40); }
    else if (k === 'info') window.TitviMore.groupInfo(c.id);
    else if (k === 'code') window.TitviCloud.code(c.id);
    else if (k === 'more') window.chatRowMenu(c.id);
    else if (SHEET[k]) SHEET[k](c);
    else window.chatRowAct(c.id, k);
  }
  function sheet(ic, t, body, cls = '') {
    close(); document.body.insertAdjacentHTML('beforeend', `<div class="cr-bg" id="crSheet" onclick="if(event.target===this)this.remove()"><div class="cr-sheet tcm-s ${cls}"><i class="cr-grab"></i><div class="tcm-h"><img src="${img(ic)}" alt=""><b>${t}</b><button type="button" onclick="TCM.close()" aria-label="बंद करा">✕</button></div>${body}</div></div>`);
    const s = q('#crSheet'); if (window.titviHydrate) window.titviHydrate(s); return s;
  }
  const none = (ic, t, s) => `<div class="tcm-0"><img src="${img(ic)}" alt=""><b>${t}</b><small>${s}</small></div>`;

  // ---------- पाने ----------
  const SHEET = {
    lang(c) {
      sheet('mu/b_globe', 'भाषांतराची भाषा', `${c.self ? '' : `<button type="button" class="tcm-live${c.live ? ' on' : ''}" onclick="TCM.live()"><span><b>लाईव्ह भाषांतर</b><small>मित्राचे नवीन मेसेज आपोआप या भाषेत</small></span><i></i></button>`}
        <div class="tcm-ls" data-notr>${LG.map(([k, t]) => `<button type="button" class="${k === lang() ? 'on' : ''}" onclick="TCM.lang('${k}')">${t}</button>`).join('')}</div>
        <p class="tcm-n">एका मेसेजचं भाषांतर हवं असेल तर त्या मेसेजवर टॅप करा आणि "भाषांतर" दाबा. भाषांतरासाठी तो मेसेज टिटवी AI कडे जातो आणि आजच्या प्रश्नांतला एक प्रश्न वापरला जातो.</p>`);
    },
    sched(c, keep) {
      const p = (x) => String(x).padStart(2, '0'), iso = (t) => { const d = new Date(t); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
      const at = (h, add) => { const d = new Date(); d.setDate(d.getDate() + add); d.setHours(h, 0, 0, 0); return d.getTime(); }, now = Date.now(), eve = at(20, 0) > now + 6e4 ? [at(20, 0), 'आज रात्री ८'] : [at(20, 1), 'उद्या रात्री ८'];
      const Q = [[now + 36e5, '१ तासाने'], eve, [at(9, 1), 'उद्या सकाळी ९']], l = (c.scheduled || []).slice().sort((a, b) => a.at - b.at), bar = q('#chatMsgInput');
      const s = sheet('cl/cl_sched', 'मेसेज ठरवून पाठवा', `<textarea id="tcmT" rows="2" maxlength="4000" placeholder="मेसेज लिहा..."></textarea>
        <div class="tcm-q">${Q.map(([t, x], i) => `<button type="button" data-t="${iso(t)}" class="${i ? '' : 'on'}">${x}</button>`).join('')}</div>
        <label class="tcm-w"><img src="${img('mu/b_clock')}" alt=""><span>वेळ</span><input type="datetime-local" id="tcmW" value="${iso(Q[0][0])}" min="${iso(now)}"></label><div class="tdg-e" id="tcmE" role="alert"></div>
        <button type="button" class="tcm-go" id="tcmGo">शेड्यूल करा</button>
        ${l.length ? `<div class="tcm-l"><h4>ठरलेले मेसेज</h4>${l.map((x) => `<div><span><b data-notr>${esc(x.text)}</b><small>${when(x.at)}</small></span><button type="button" onclick="TCM.unsched(${c.scheduled.indexOf(x)})" aria-label="काढा"><img src="${img('rl/rl_trash')}" alt=""></button></div>`).join('')}</div>` : ''}
        <p class="tcm-n">त्या वेळी टिटवी उघडी असेल तर मेसेज लगेच जातो; बंद असेल तर पुढच्या वेळी उघडल्यावर जातो.</p>`);
      const T = s.querySelector('#tcmT'), W = s.querySelector('#tcmW'), E = s.querySelector('#tcmE'), B = [...s.querySelectorAll('.tcm-q button')]; T.value = keep != null ? keep : bar ? bar.value : '';
      B.forEach((b) => { b.onclick = () => { W.value = b.dataset.t; B.forEach((x) => x.classList.toggle('on', x === b)); E.textContent = ''; }; }); W.oninput = () => { B.forEach((x) => x.classList.toggle('on', x.dataset.t === W.value)); E.textContent = ''; }; T.oninput = () => { E.textContent = ''; };
      s.querySelector('#tcmGo').onclick = () => {
        const t = T.value.trim(), a = W.value ? new Date(W.value).getTime() : 0; if (!t) { E.textContent = window.titviTr('आधी मेसेज लिहा.'); T.focus(); return; } if (!(a > Date.now())) { E.textContent = window.titviTr('पुढची वेळ निवडा.'); return; }
        c.scheduled = (c.scheduled || []).concat({ text: t, at: a }); API().save(); if (bar && bar.value.trim() === t) { bar.value = ''; window.titviBarFit && window.titviBarFit(bar); } const d = bar ? bar.value : ''; window.renderChatsModule(); const b2 = q('#chatMsgInput'); if (b2 && d) b2.value = d; close(); toast(`मेसेज ठरवला ✓ ${when(a)}`);
      };
    },
    stars(c) {
      const l = c.messages.map((m, i) => [m, i]).filter(([m]) => m.fav).reverse();
      sheet('cl/cl_star', 'स्टार मेसेज', l.length ? `<div class="tcm-l">${l.map(([m]) => `<div><span onclick="TCM.go('${esc(m.id)}')"><b data-notr>${esc(window.titviMsgPreview(m) || m.text)}</b><small>${m.at ? when(m.at) : esc(m.time || '')}</small></span><button type="button" onclick="TCM.fav('${esc(m.id)}',1)" aria-label="स्टार काढा"><img src="${img('cl/cl_star')}" alt=""></button></div>`).join('')}</div>` : none('cl/cl_star', 'अजून स्टार केलेला मेसेज नाही', 'महत्त्वाच्या मेसेजवर टॅप करा आणि "स्टार" दाबा. तो इथे सापडेल.'));
    },
    media(c) {
      const isV = (m) => m.type === 'file' && /^video\//.test(m.mime || ''), P = c.messages.filter((m) => m.mediaId && (m.type === 'image' || isV(m))).reverse(), F = c.messages.filter((m) => m.mediaId && m.type === 'file' && !isV(m)).reverse(), U = [];
      c.messages.forEach((m) => (String(m.text || '').match(/https?:\/\/[^\s<>"']+/g) || []).forEach((u) => U.unshift(u)));
      const T = [['फोटो-व्हिडिओ', P.length ? `<div class="tcm-p">${P.map((m) => `<button type="button" onclick="openMediaFull('${esc(m.mediaId)}'${isV(m) ? ',1' : ''})">${isV(m) ? `<video muted playsinline preload="metadata" data-mvid="${esc(m.mediaId)}"></video><i>▶</i>` : `<img data-media="${esc(m.mediaId)}" alt="">`}</button>`).join('')}</div>` : none('lib/photo', 'अजून फोटो नाहीत', 'या चॅटमधले फोटो आणि व्हिडिओ इथे दिसतील.')],
        ['फाइल्स', F.length ? `<div class="tcm-f">${F.map((m) => window.titviMsgMedia(m)).join('')}</div>` : none('lib/pdf', 'अजून फाइल्स नाहीत', 'या चॅटमधल्या PDF आणि बाकीच्या फाइल्स इथे दिसतील.')],
        ['लिंक', U.length ? `<div class="tcm-l">${U.slice(0, 200).map((u) => `<div><a href="${esc(u)}" target="_blank" rel="noopener noreferrer" data-notr>${esc(u)}</a></div>`).join('')}</div>` : none('rl/rl_link', 'अजून लिंक नाहीत', 'या चॅटमधल्या लिंक इथे दिसतील.')]];
      const s = sheet('lib/photo', 'फोटो, फाइल्स आणि लिंक', `<div class="tcm-t">${T.map(([t], i) => `<button type="button" class="${i ? '' : 'on'}">${t} <em>${MR([P, F, U][i].length)}</em></button>`).join('')}</div><div class="tcm-body">${T[0][1]}</div>`, 'tall'), B = [...s.querySelectorAll('.tcm-t button')], D = s.querySelector('.tcm-body');
      B.forEach((b, i) => { b.onclick = () => { B.forEach((x) => x.classList.toggle('on', x === b)); D.innerHTML = T[i][1]; if (window.titviHydrate) window.titviHydrate(s); }; });
    },
    wall(c) {
      sheet('gm/b_paint', 'या चॅटचं वॉलपेपर', `<div class="tcm-wl"><button type="button" class="${c.wall ? '' : 'on'}" onclick="TCM.wall('')"><i class="d"></i><small>नेहमीचं</small></button>${WALL.map(([k, t, bg]) => `<button type="button" class="${c.wall === k ? 'on' : ''}" onclick="TCM.wall('${k}')"><i style="background:${bg}"></i><small>${t}</small></button>`).join('')}</div>`);
    }
  };

  // ---------- कृती ----------
  function setLang(k) { localStorage.setItem(LK, k); const c = cur(); if (c && c.live) c.liveAt = Date.now(); window.renderChatsModule(); if (c) SHEET.lang(c); }
  async function live() {
    const c = cur(); if (!c) return;
    if (!c.live && !(window.titviAiReady && window.titviAiReady())) { close(); if (await window.titviConfirm('आधी टिटवी AI चालू करायचं?\nलाईव्ह भाषांतर टिटवी AI करतो. त्याच्या पानावर एकदा परवानगी द्या.')) window.openTab('ai'); return; }
    c.live = !c.live; c.liveAt = Date.now(); warned = 0; pause = 0; API().save(); window.renderChatsModule(); SHEET.lang(c); toast(c.live ? 'लाईव्ह भाषांतर चालू ✓' : 'लाईव्ह भाषांतर बंद');
  }
  // उघड्या चॅटमधले नवीन मेसेज एकामागून एक भाषांतर करा
  let busy = false, warned = 0, pause = 0;
  const same = (t, k) => { if (!/\p{L}/u.test(t)) return true; if (k === 'mr') return /ळ|आहे|नाही|काय|मला|तुला|आम्ही|होत[ेाो]|कर[ाू]|येत[ोे]/.test(t); if (k === 'en') return !/[^\x00-\x7F]/.test(t.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '')) && /\b(the|is|are|you|and|to|for|what|how|hello|hi|ok|okay|yes|no|thanks|good|will|not)\b/i.test(t); return false; };
  setInterval(async () => {
    if (busy || document.hidden || Date.now() < pause || !q('#chatMsgs')) return; const c = cur(), k = lang(); if (!c || !c.live) return;
    const m = c.messages.slice(-12).find((x) => x.from !== 'me' && x.from !== 'sys' && x.text && (!x.type || x.type === 'text') && (x.at || 0) >= (c.liveAt || 0) && !(x.translations || {})[k] && x.noTr !== k); if (!m) return;
    if (same(m.text, k)) { m.noTr = k; return; }
    busy = true; let o = null; try { o = await window.translateText(m.text, k); } catch (e) {} busy = false;
    if (!o) { pause = Date.now() + 10 * 6e4; if (!warned) { warned = 1; toast('लाईव्ह भाषांतर थांबलं. इंटरनेट किंवा आजचे AI प्रश्न संपले असतील.'); } return; }
    if (o.trim() === m.text.trim()) { m.noTr = k; return; } m.translations = m.translations || {}; m.translations[k] = o; m.activeLang = k; API().save(); API().render(1);
  }, 2500);
  function fav(id, inSheet) { const c = cur(), m = c && c.messages.find((x) => x.id === id); if (!m) return; m.fav = m.fav ? 0 : 1; window.chatMsgUnselect(); API().save(); window.renderChatsModule(); if (inSheet) SHEET.stars(c); else toast(m.fav ? '⭐ स्टार केला. ⋮ मधल्या "स्टार मेसेज" मध्ये सापडेल' : 'स्टार काढला'); }
  function unsched(i) { const c = cur(); if (!c || !c.scheduled) return; const t = q('#tcmT'), v = t ? t.value : ''; c.scheduled.splice(i, 1); API().save(); const b = q('#chatMsgInput'), d = b ? b.value : ''; window.renderChatsModule(); if (d && q('#chatMsgInput')) q('#chatMsgInput').value = d; SHEET.sched(c, v); }
  function wall(k) { const c = cur(); if (!c) return; if (k) c.wall = k; else delete c.wall; API().save(); paintWall(c); SHEET.wall(c); }
  function paintWall(c) { const v = q('#mainView'), w = c && c.wall && WALL.find((x) => x[0] === c.wall); if (!v) return; if (w) v.style.setProperty('--one-wall', (/^url/.test(w[2]) ? 'linear-gradient(var(--wv),var(--wv)),' : '') + w[2]); else v.style.removeProperty('--one-wall'); v.classList.toggle('one-wall', !!w); }
  const box = () => q('#chatMsgs'), at = (i) => box() && box().children[i];
  function go(id) { const c = cur(), i = c ? c.messages.findIndex((m) => m.id === id) : -1, e = at(i); close(); if (!e) return; e.scrollIntoView({ block: 'center', behavior: 'smooth' }); e.classList.remove('tcm-fl'); void e.offsetWidth; e.classList.add('tcm-fl'); setTimeout(() => e.classList.remove('tcm-fl'), 1800); }

  // ---------- चॅटमध्ये शोध ----------
  const head = (c) => (find && find.id === c.id ? `<div class="tcm-find"><button type="button" onclick="TCM.unfind()" aria-label="शोध बंद करा"><img src="${img('mu/b_back')}" alt=""></button><input id="tcmQ" value="${esc(find.q)}" placeholder="या चॅटमध्ये शोधा..." autocomplete="off" enterkeyhint="search" oninput="TCM.type(this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault();TCM.step(-1)}"><small id="tcmN" data-notr></small><button type="button" onclick="TCM.step(-1)" aria-label="आधीचा">▲</button><button type="button" onclick="TCM.step(1)" aria-label="पुढचा">▼</button></div>` : '');
  function paintFind(jump) {
    const c = cur(); if (!find || !c || find.id !== c.id || !box()) return; const k = find.q.trim().toLowerCase(); find.hit = k ? c.messages.map((m, i) => [m, i]).filter(([m]) => m.from !== 'sys' && `${m.text || ''} ${m.name || ''} ${(m.translations || {})[m.activeLang] || ''}`.toLowerCase().includes(k)).map((x) => x[1]) : [];
    if (jump === 'new') find.at = find.hit.length - 1; find.at = Math.max(0, Math.min(find.at, find.hit.length - 1));
    [...box().children].forEach((e, i) => { e.classList.toggle('tcm-hit', find.hit.includes(i)); e.classList.toggle('tcm-cur', find.hit[find.at] === i); });
    const N = q('#tcmN'); if (N) N.textContent = k ? (find.hit.length ? `${find.at + 1}/${find.hit.length}` : '0') : '';
    if (jump && find.hit.length) { const e = at(find.hit[find.at]); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }
  const step = (d) => { if (!find || !find.hit.length) return; find.at = (find.at + d + find.hit.length) % find.hit.length; paintFind(1); };
  const unfind = () => { if (!find) return false; find = null; const b = q('#chatMsgInput'), d = b ? b.value : ''; window.renderChatsModule(); if (d && q('#chatMsgInput')) q('#chatMsgInput').value = d; return true; };
  function after(c) { if (find && (!c || find.id !== c.id)) find = null; paintWall(c); if (c) paintFind(); }
  return { menu, head, after, do: act, close, lang: setLang, live, fav, unsched, wall, go, type: (v) => { if (find) { find.q = v; paintFind('new'); } }, step, unfind, back: () => !!(find && q('#tcmQ') && unfind()) };
})();

// टिटवी म्युझिक — सगळ्या भाषांची गाणी YouTube च्या अधिकृत प्लेअरमध्ये (yt-el.js), बटणं/रांग/यादी टिटवीची. गाण्यांच्या फाइल टिटवी घेत नाही किंवा साठवत नाही.
// • व्हिडिओ कंपन्यांनी/कलाकारांनी YouTube वर ठेवलेले. प्लेअर झाकायचा नाही, २०० px पेक्षा लहान करायचा नाही (YouTube चे नियम).
(function () {
  const M = window.MU; if (!M) return; const { esc, I, jsq, MR, fmt, cover } = M, S = M.S, D = M.D;
  const SM = 'सारेगामा मराठी', ZM = 'झी म्युझिक मराठी', SG = 'सारेगामा';
  // [id, नाव, कोणाचं]; 'PL' ने सुरू = प्लेलिस्ट
  const Y = {
    abhang: ['अभंग', 'g_abhang', [['bUJms8BL61E', 'भक्ती सुमन: टॉप १० अभंग', SM], ['Y3dAvjE6Z7Y', 'पं. भीमसेन जोशी: टॉप १० अभंग, भाग १', SM], ['2V9mJmz9QwI', 'पं. भीमसेन जोशी: टॉप १० अभंग, भाग २', SM], ['cuTncLlPFAM', 'पं. भीमसेन जोशी: अभंगवाणी', SM]], 'मराठी अभंग'],
    lavani: ['लावणी', 'g_lavani', [['BMTBAXmBCzU', 'लावणी हिट्स', SM], ['NXFDadSAyD0', 'टॉप १० लावणी, भाग १', SM], ['rlI0XZRJltM', 'सुपरहिट मराठी लावणी', SM], ['icHVSc3zpEg', 'सुप्रसिद्ध लावणी गाणी', SM]], 'मराठी लावणी'],
    powada: ['पोवाडा', 'g_powada', [['0_mGN6Jk5wo', 'छत्रपती शिवाजी महाराज: पोवाडा व वीर गाणी', SM], ['jBNdGLKw-m8', 'शिवाजी महाराजांचा पोवाडा', 'शाहीर पिराजीराव सरनाईक'], ['G7bXTP9ECu4', 'शिवजयंती विशेष पोवाडा', 'शाहीर बाबासाहेब देशमुख'], ['jx5XJ5Dbqqo', 'शिवाजी महाराज पोवाडा', 'शिवशाहीर रामानंद उगले']], 'मराठी पोवाडा'],
    marathi: ['मराठी हिट गाणी', 'g_dance', [['PLpjbqr-x3QIqR1Wpokmal52yZ1H1VzdID', 'मराठी हिट गाणी २०२४', ZM], ['PLClKG3RAWVOte20nJvOHgrirZXZkrO6p_', '१०० सर्वाधिक पाहिलेली गाणी', 'YouTube प्लेलिस्ट'], ['YZHwkYyNGG4', 'टॉप १० मराठी पार्टी गाणी', ZM], ['PLpjbqr-x3QIpVm2LA4c0xtcyCZwc5IBQt', 'मालिकांची शीर्षकगीतं', ZM]], 'नवीन मराठी गाणी'],
    morning: ['सकाळची भक्तिगीतं', 'm_morning', [['NLB1kj-xO-Q', 'खूप सुंदर सकाळची भक्तिगीतं', SM], ['4sZf8yOxFMQ', 'गाजलेली सकाळची भक्तिगीतं', SM], ['ysyEKtawJ68', 'पहाटेची भूपाळी भक्तिगीतं', SM], ['jrmONNIytR8', 'सकाळची भूपाळी गीतं', SM], ['HqOhI3hieFI', 'मन प्रसन्न करणारी भक्तिगीतं', SM]], 'मराठी भक्तीगीते'],
    ganpati: ['गणपतीची गाणी', 'm_modak', [['PLpjbqr-x3QIqfRW0DQYbLVhpzEcMsz5fA', 'गणपती विसर्जन: डान्स गाणी', ZM]], 'गणपती आरती मराठी'],
    top: ['भारतातली टॉप १०० गाणी', 'flame', [['PL4fGSI1pDJn4pTWyM3t61lOyZ6_4jcNOw', 'या आठवड्यातली टॉप १०० गाणी', 'YouTube चार्ट']], 'top songs india this week'],
    english: ['इंग्रजी गाणी', 'lang_en', [['PLkqz3S84Tw-S1zaEyTMvByI-wcYUM7GaX', 'आजची पॉप हिट गाणी', 'Taylor Swift, Dua Lipa…'], ['PL9tY0BWXOZFtynbPGh-GPxTsCGAW35GgW', 'डान्स पॉप हिट गाणी', 'Vevo']], 'english songs'],
    punjabi: ['पंजाबी गाणी', 'g_dance', [['PLhGslrRCBNB_3kz5lgkOTWwxPiio-CXk_', 'ट्रेंडिंग पंजाबी गाणी', 'White Hill Music'], ['PLPq-7Rd1Qfng', 'पंजाबी हिट व्हिडिओ गाणी', 'Speed Records'], ['PLhGslrRCBNB-Ghe_Yv4pBBJYi7XzfGelI', 'पंजाबी बीट गाणी', 'White Hill Music'], ['wFT0bAraYdU', '१०० नॉनस्टॉप पंजाबी हिट गाणी', 'Speed Records'], ['1ZSvaMjYETw', 'टॉप १० पंजाबी हिट गाणी', 'Speed Records'], ['3z23BQjVEDY', 'पंजाबी प्रेमगीतं', 'White Hill Music'], ['B_3SzyxqQcY', 'नॉनस्टॉप पार्टी मिक्स', 'White Hill Music']], 'punjabi songs'],
    tamil: ['तमिळ गाणी', 'm_tabla', [['PL_DaWb6RFQc0K6jZFSy6dJmUbCfP3ICOA', 'सदाबहार तमिळ हिट गाणी', 'Sony Music South'], ['tfZ8PSJb7Yw', 'थलपती विजय: डान्स गाणी', 'Sony Music South']], 'tamil songs'],
    telugu: ['तेलुगू गाणी', 'm_flute', [['cUIId2SYvuw', '२०२५ ची सर्वोत्तम तेलुगू गाणी', 'Aditya Music'], ['PN8TlVlQNpw', '९० च्या दशकातली हिट गाणी', 'Aditya Music'], ['EHQxzAX0SlI', 'नॉनस्टॉप तेलुगू रिमिक्स', 'Aditya Music'], ['e-PdUzAFU4g', 'नॉनस्टॉप तेलुगू लो-फाय', 'Aditya Music']], 'telugu songs'],
    gujarati: ['गुजराती गाणी', 'm_kandil', [['PLmTbKImjmOIV6TVaJ5rlKojW9APci0CTD', 'गुजराती गरबा', 'T-Series Gujarati'], ['QXqKuLEg6rU', 'गाजलेली गुजराती गाणी', 'T-Series Gujarati'], ['5JuA20gUMGU', 'गुजराती प्रेमगीतं', 'T-Series Gujarati'], ['d7bT8W_cc8E', 'नवरात्री विशेष गरबा', 'Zee Music Gujarati']], 'gujarati songs'],
    bhojpuri: ['भोजपुरी गाणी', 'g_lavani', [['9C_XyKYu7SQ', 'उदित नारायण व दीपा नारायण', 'T-Series Bhojpuri'], ['vT6dJeK98vE', 'हमार बेटवा: चित्रपटाची गाणी', 'T-Series Bhojpuri'], ['Ez5qVIRI1TI', 'कब होई गवना हमार: गाणी', 'T-Series Bhojpuri']], 'bhojpuri songs'],
    kannada: ['कन्नड गाणी', 'g_harmonium', [['Aav2pAVooNo', 'सुपरहिट कन्नड प्रेमगीतं', 'Anand Audio'], ['C5CMHnHVCag', 'व्ही. हरिकृष्ण हिट गाणी', 'Anand Audio']], 'kannada songs'],
    hindi: ['हिंदी गाणी', 'lang_hi', [['PL9bw4S5ePsEEqCMJSiYZ-KTtEjzVy0YvK', 'टॉप १०० हिंदी प्रेमगीतं', 'YouTube प्लेलिस्ट'], ['PLC12343C91911624A', 'सर्वात रोमँटिक बॉलिवूड गाणी', 'T-Series'], ['5VexNID24A4', 'किशोर कुमार हिट गाणी', SG], ['XnQXA1fJMoA', 'नॉन स्टॉप जुनी हिट गाणी', SG], ['KeKAHVPoAm8', '६० च्या दशकातली युगुलगीतं', SG]], 'hindi songs']
  };
  Y.kirtan = ['कीर्तन व भक्ती', 'g_podcast', Y.morning[2].slice(0, 2).concat(Y.abhang[2].slice(3)), 'मराठी कीर्तन'];
  Y.bhakti = ['भक्तिगीतं', 'm_diya', Y.morning[2].concat(Y.abhang[2]), 'मराठी भक्तीगीते'];
  // भाषा: [यादी, गोलातलं अक्षर, नाव, रंग]
  const LG = [['marathi', 'म', 'मराठी', '#f97316,#db2777'], ['hindi', 'हि', 'हिंदी', '#0ea5a4,#2563eb'], ['english', 'En', 'English', '#6366f1,#a855f7'], ['punjabi', 'ਪੰ', 'पंजाबी', '#eab308,#ea580c'], ['gujarati', 'ગુ', 'गुजराती', '#ec4899,#be123c'], ['tamil', 'த', 'तमिळ', '#10b981,#0f766e'], ['telugu', 'తె', 'तेलुगू', '#38bdf8,#4f46e5'], ['kannada', 'ಕ', 'कन्नड', '#f43f5e,#7c3aed'], ['bhojpuri', 'भो', 'भोजपुरी', '#84cc16,#15803d']];
  const MORE = [['मलयाळम', 'malayalam songs'], ['बंगाली', 'bengali songs'], ['उर्दू गझल', 'urdu ghazal'], ['अहिराणी / खान्देशी', 'अहिराणी गाणी'], ['कोकणी', 'konkani songs'], ['राजस्थानी', 'rajasthani songs'], ['हरियाणवी', 'haryanvi songs'], ['ओडिया', 'odia songs'], ['आसामी', 'assamese songs'], ['नेपाळी', 'nepali songs'], ['कोरियन (K-pop)', 'kpop songs'], ['स्पॅनिश', 'spanish songs'], ['अरबी', 'arabic songs']];
  const MAP = { 'gen:abhang': 'abhang', 'gen:lavani': 'lavani', 'gen:powada': 'powada', 'gen:dance': 'marathi', 'gen:kirtan': 'kirtan', 'lang:mr': 'marathi', 'lang:hi': 'hindi', 'lang:en': 'english', 'time:morning': 'morning', 'time:noon': 'marathi', 'mood:bhakti': 'bhakti', 'mood:dance': 'marathi', 'mood:utsav': 'ganpati', 'fest:ganpati': 'ganpati', 'fest:wari': 'abhang', 'fest:diwali': 'morning', 'work:farm': 'marathi' };
  const isPl = (id) => /^PL/.test(id);
  // ---------- गाण्यांची माहिती (नाव, गायक, वेळ) ----------
  const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const META = LS('titvi_yt_meta', {}), PLS = LS('titvi_yt_pl', {}), FIND = LS('titvi_yt_find', {}), DAY = 864e5;
  let mT = null;
  const saveMeta = () => { clearTimeout(mT); mT = setTimeout(() => { const k = Object.keys(META); if (k.length > 1200) k.slice(0, k.length - 1000).forEach((x) => delete META[x]); put('titvi_yt_meta', META); }, 800); };
  // "गाणं | चित्रपट | Full Video" → नाव + गायक/चित्रपट
  const JUNK = /\s*[([](?=[^)\]]*(official|video|audio|lyric|full|hd|4k|8k|song))[^)\]]*[)\]]/ig, TAIL = /\s*[-–:]?\s*\b(official\s+)?(full\s+)?(lyrical|lyric|music|video|audio|song|4k|8k|hd)(\s+(video|song|audio|hd|4k))*\s*$/i, bare = (t) => String(t).replace(TAIL, '').replace(/^["'“”‘’]+|["'“”‘’]+$/g, '').trim() || t;
  const tidy = (t, a) => { const p = String(t).split(/\s*[|｜]\s*|\s+\/\/\s+/).map((x) => x.replace(JUNK, '').trim()).filter(Boolean); let n = (p[0] || t).replace(/\s+(full\s+|official\s+|lyrical\s+)*(song\s+video|video\s+song|full\s+song|full\s+video|lyrical|video|song)\s*[-–:]\s*/i, ' - ').trim(); n = bare(n); if (n.length < 2) n = p[0] || String(t); const by = String(a || '').replace(/\s*-\s*Topic$/, ''); return [n.slice(0, 90), (p[1] && p[1].length > 2 && !/\b(songs?|video|audio|lyric\w*|jukebox|hits?)\b|गाणी/i.test(p[1]) ? p[1] : by).slice(0, 70) || by]; };
  Object.values(META).forEach((m) => { if (m && m.t) m.t = bare(m.t); }); // आधी जतन झालेली नावं
  const learn = (id, t, a, d) => { const o = META[id] || {}, [n, w] = t ? tidy(t, a) : [o.t, o.a]; if (o.t === n && o.a === w && (!d || o.d === d)) return; META[id] = { t: n, a: w, d: d || o.d || 0 }; saveMeta(); paint(id); };
  const trk = (id, n) => { const m = META[id] || {}; return { id: 'y_' + id, yt: id, kind: 'yt', title: m.t || (n != null ? 'गाणं ' + MR(n + 1) : 'गाणं'), artist: m.a || '', dur: m.d || 0, art: `https://i.ytimg.com/vi/${id}/mqdefault.jpg` }; };
  const own = (x) => Object.assign(trk(x[0]), { title: x[1], artist: x[2], nm: 1 }); // आपण नाव दिलेली
  // नाव कळलं की रांग, आवडती, यादी आणि स्क्रीनवर बदला
  function paint(id) {
    const m = META[id]; if (!m || !m.t) return;
    const fix = (x) => { if (x && x.yt === id) { if (!x.nm) { x.title = m.t; x.artist = m.a || ''; } if (m.d) x.dur = m.d; } };
    M.Q.list.forEach(fix); D.recent.forEach(fix); fix(D.liked['y_' + id]); D.playlists.forEach((p) => p.tracks.forEach(fix)); const c = M.cur(); fix(c);
    document.querySelectorAll(`[data-yt="${id}"]`).forEach((r) => { const b = r.querySelector('b'), w = r.querySelector('small'), q = M.Q.list.find((x) => x.yt === id) || c; if (q && q.yt === id) { b.textContent = q.title; w.textContent = q.artist + (q.dur ? (q.artist ? ' • ' : '') + fmt(q.dur) : ''); } });
    if (c && c.yt === id) { document.querySelectorAll('.ytp-t').forEach((n) => { n.textContent = c.title; }); document.querySelectorAll('.ytp-a').forEach((n) => { n.textContent = c.artist || 'YouTube'; }); M.renderMini(); }
  }
  const native = () => { const P = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.CapacitorHttp; return P && P.get ? P : null; };
  async function getJ(url) { const P = native(); if (P) { const r = await P.get({ url, headers: {}, params: {}, connectTimeout: 9000, readTimeout: 9000 }); if (r.status !== 200) throw new Error('HTTP ' + r.status); return typeof r.data === 'string' ? JSON.parse(r.data) : r.data; } const r = await fetch(url); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }
  // YouTube Data API: प्रोजेक्टमध्ये चालू असेल तरच (नसेल तर शांतपणे YouTube ची oEmbed सेवा)
  const API = 'https://www.googleapis.com/youtube/v3/';
  const apiOn = () => { const k = window.TitviCloud && TitviCloud.gkey, o = LS('titvi_yt_api', {}); return k && !(o.off && Date.now() - o.off < 6e5) ? k : ''; };
  async function api(path, q) { const k = apiOn(); if (!k) throw new Error('off'); const r = await fetch(API + path + '?' + new URLSearchParams(Object.assign({}, q, { key: k })), window.AbortSignal && AbortSignal.timeout ? { signal: AbortSignal.timeout(12000) } : {}); if (!r.ok) { let why = ''; try { const e = (await r.json()).error; why = String(((e.details || []).find((x) => x && x.reason) || {}).reason || (e.errors && e.errors[0] && e.errors[0].reason) || e.status || ''); } catch (e) {} if (r.status === 400 || r.status === 403) put('titvi_yt_api', { off: Date.now(), why: (why || r.status + '').slice(0, 40) }); throw new Error('HTTP ' + r.status); } if (!LS('titvi_yt_api', {}).ok) put('titvi_yt_api', { ok: 1 }); return r.json(); }
  const iso = (t) => { const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(t || '') || []; return (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0); };
  const busy = new Set(); let oeBad = 0;
  async function names(ids) {
    let l = ids.filter((id) => !(META[id] && META[id].t) && !busy.has(id)); if (!l.length) return; l = l.slice(0, 100); l.forEach((x) => busy.add(x));
    try {
      if (apiOn()) { for (let i = 0; i < l.length; i += 50) { const j = await api('videos', { part: 'snippet,contentDetails', id: l.slice(i, i + 50).join(','), maxResults: 50, fields: 'items(id,snippet(title,channelTitle),contentDetails/duration)' }); (j.items || []).forEach((x) => learn(x.id, x.snippet.title, x.snippet.channelTitle, iso(x.contentDetails.duration))); } return; }
    } catch (e) {} finally { l.forEach((x) => busy.delete(x)); }
    l = l.filter((id) => !(META[id] && META[id].t)).slice(0, 60); l.forEach((x) => busy.add(x));
    const one = async () => { while (l.length && oeBad < 4) { const id = l.shift(); try { const j = await getJ('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id)); learn(id, j.title, j.author_name); oeBad = 0; } catch (e) { if (!/40[134]/.test(e.message)) oeBad++; } busy.delete(id); } };
    await Promise.all([one(), one(), one()]); l.forEach((x) => busy.delete(x));
  }
  const thumb = (y, x) => { const v = isPl(x[0]) ? ((PLS[x[0]] || {}).ids || [])[0] : x[0]; return v ? `https://i.ytimg.com/vi/${v}/mqdefault.jpg` : `./img/mu/${y[1]}.webp`; };
  const oc = M.openCat, pc = M.playCat;
  M.openCat = (kind, key) => (MAP[kind + ':' + key] ? M.ytOpen(MAP[kind + ':' + key], 0) : oc(kind, key));
  M.playCat = (kind, key) => (MAP[kind + ':' + key] ? M.ytOpen(MAP[kind + ':' + key], 0) : pc(kind, key));
  const row = (k, y, x, i) => `<button class="yt-r" onclick="MU.ytOpen('${k}',${i})"><span class="yt-th"><img src="${thumb(y, x)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='./img/mu/${y[1]}.webp'"></span><span class="yt-t"><b>${esc(x[1])}</b><small>${esc(x[2])}${isPl(x[0]) ? ' • प्लेलिस्ट' : ''}</small></span>${I('b_playw', 34)}</button>`;
  const card = (k, i) => { const y = Y[k], x = y[2][i]; return `<button onclick="MU.ytOpen('${k}',${i})"><span class="yt-th"><img src="${thumb(y, x)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='./img/mu/${y[1]}.webp'">${I('b_playw', 34)}</span>`; };
  // ३ ठिपके: भाषा + इतर गोष्टी
  const DL = { mr: 'marathi', hi: 'hindi', pa: 'punjabi', gu: 'gujarati', ta: 'tamil', te: 'telugu', kn: 'kannada' };
  const abroad = () => new Date().getTimezoneOffset() !== -330 && !DL[window.getAppLang ? window.getAppLang() : 'mr'];
  M.abroad = abroad;
  const langs = () => { const a = (M.D.set.langs || []).filter((k) => LG.some((l) => l[0] === k)); return a.length ? a : [DL[window.getAppLang ? window.getAppLang() : 'mr'] || (new Date().getTimezoneOffset() === -330 ? 'marathi' : 'english')]; };
  M.dots = () => `<button class="mu-wb mu-3d" onclick="MU.moreMenu()" aria-label="भाषा व इतर पर्याय">${I('b_more', 30)}</button>`;
  const dot = (l, on) => `<button class="mm${on ? ' on' : ''}" onclick="MU.ytLang('${l[0]}')"><i style="background:linear-gradient(135deg,${l[3]})" data-notr>${l[1]}</i><b>${l[2]}</b></button>`;
  const mi = (ill, t, f) => `<button class="mm" onclick="MU.closeSheet();${f}"><i class="p">${I(ill, 36)}</i><b>${t}</b></button>`;
  M.moreMenu = () => {
    const c = M.cur(), yt = S.view === 'player' && c && c.kind === 'yt', now = yt && LG.some((l) => l[0] === S.yk) ? S.yk : langs()[0];
    const more = [['m_playlist', 'माझं संगीत', "MU.go('library')"], ['b_heart', 'आवडती', "MU.go('list',{k:'liked'})"], ['m_phone', 'फोनमधील', "MU.go('phone')"], ['m_sleep', 'स्लीप टायमर', "MU.go('sleep')"]]
      .concat(yt ? [['chat', 'मित्राला पाठवा', 'MU.shareTo(MU.cur().id,0)'], ['b_globe', 'YouTube वर', 'MU.ytOut()'], ['b_search', 'शोधा', "MU.go('search')"]]
        : [['m_wheel', 'गाडी / शेती', "MU.go('drive')"], ['m_eq', 'आवाज सुधारा', "MU.go('eq')"], ['m_gauge', 'डेटा बचत', "MU.go('quality')"]])
      .concat([['m_kandil', 'सर्व प्रकार', "MU.go('moods')"]]);
    M.sheet('गाण्यांची भाषा', `<div class="mm-g l">${LG.map((l) => dot(l, l[0] === now)).join('')}<button class="mm" onclick="MU.ytMore()"><i style="background:linear-gradient(135deg,#94a3b8,#475569)" data-notr>+</i><b>इतर</b></button></div><div class="mm-h">आणखी</div><div class="mm-g">${more.map((x) => mi(...x)).join('')}</div>`);
  };
  M.ytLang = (k) => { M.closeSheet(); D.set.langs = [k].concat(langs().filter((x) => x !== k)); M.save(); M.ytOpen(k, 0); };
  M.ytMore = () => M.sheet('इतर भाषांची गाणी', `<div class="mu-chips wrap yt-m">${MORE.map(([t, q]) => `<button class="mu-chip" onclick="MU.closeSheet();MU.ytFind('${q}')">${t}</button>`).join('')}</div>`, 'भाषा दाबा, गाणी YouTube मध्ये उघडतील');
  // ---------- वाजवणं ----------
  S.yk = 'marathi'; S.yi = 0;
  M.ytOpen = (k, i) => {
    const y = Y[k] ? Y[k] : Y[(k = 'marathi')], x = y[2][i] || y[2][(i = 0)];
    if (navigator.onLine === false) { M.toast('इंटरनेट चालू आहे का ते पाहा'); return; }
    M.closeSheet(); S.yk = k; S.yi = i; S.yf = 0; skips = 0;
    if (isPl(x[0])) {
      const c = PLS[x[0]], ids = c && c.ids && Date.now() - c.at < (k === 'top' ? DAY : 7 * DAY) ? c.ids : null;
      if (ids) { const l = ids.map(trk); M.play(l[0], l); names(ids); } else { const t = { id: 'y_' + x[0], pl: x[0], kind: 'yt', nm: 1, title: x[1], artist: x[2], art: IMGA(y[1]) }; M.play(t, [t]); }
    } else { const l = y[2].filter((z) => !isPl(z[0])).map(own); M.play(l.find((t) => t.yt === x[0]), l); }
    if (S.view === 'player' && document.querySelector('#mainView .ytp')) { M.render(true); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; } else M.go('player');
  };
  const IMGA = (n) => './img/mu/' + n + '.webp';
  // YouTube ॲपमध्ये तिथूनच पुढे उघडा, आणि टिटवीतलं थांबवा (दोन्ही एकत्र वाजू नयेत)
  M.ytOut = () => { const c = M.cur(), t = c && c.yt ? Math.floor(M.el().currentTime || 0) : 0; if (window.titviHushMusic) window.titviHushMusic(); M.openUrl(c && c.yt ? 'https://www.youtube.com/watch?v=' + c.yt + (t > 5 ? '&t=' + t + 's' : '') : c && c.pl ? 'https://www.youtube.com/playlist?list=' + c.pl : 'https://www.youtube.com'); };
  const Yp = M.Y; let skips = 0;
  if (Yp) {
    const on = (n, f) => Yp.addEventListener(n, () => { if (M.el() === Yp && M.cur()) f(M.cur()); });
    // प्लेलिस्टमधली गाणी कळली → टिटवीची रांग
    on('ytlist', (c) => {
      const pl = Yp.pl; if (!pl || !Yp.ids.length) return; PLS[pl] = { ids: Yp.ids.slice(), at: Date.now() }; put('titvi_yt_pl', PLS);
      if (c.pl !== pl && M.Q.list.length > 1) return;
      const l = Yp.ids.map(trk), i = Math.max(0, Yp.ids.indexOf(Yp.vid)); M.Q.list = l.map(M.slim); M.setCur(l[i], i); names(Yp.ids);
    });
    on('ytvideo', (c) => { if (c.yt === Yp.vid) return; const i = M.Q.list.findIndex((x) => x.yt === Yp.vid); if (i >= 0) M.setCur(M.Q.list[i], i); });
    on('ytmeta', () => { const m = Yp.meta; learn(m.id, m.t, m.a, Yp.duration || 0); });
    on('loadedmetadata', (c) => { if (c.yt && c.yt === Yp.vid) learn(c.yt, '', '', Math.round(Yp.duration)); });
    on('play', () => { place(); }); on('pause', () => { place(); });
    on('timeupdate', () => { if (Yp.currentTime > 5) skips = 0; });
    on('yterr', (c) => {
      if (Yp.err === 153 || !c.yt || skips >= 5 || M.Q.list.length < 2) { Yp.pause(); M.toast('हे गाणं इथे वाजत नाही. "YouTube वर" दाबून ऐका.'); return; }
      skips++; M.toast('हे गाणं इथे वाजत नाही, पुढचं लावतो'); setTimeout(() => { if (M.cur() && M.cur().yt === c.yt) M.next(1); }, 700);
    });
    on('ytdead', () => { document.querySelectorAll('.ytp').forEach((n) => n.classList.add('dead')); });
    on('ytlive', () => { document.querySelectorAll('.ytp').forEach((n) => n.classList.remove('dead')); });
  }
  // ---------- व्हिडिओची जागा ----------
  // • प्लेअर पान: वर बसतो. • छोटी खिडकी: कुठेही दाबून हलवा, सोडली तिथेच राहते; दोन बोटांनी किंवा गोल बटणाने लहान-मोठी.
  // • पूर्ण स्क्रीन: आडवा. YouTube चा नियम: व्हिडिओ २००×२०० px पेक्षा लहान नको आणि त्याच्यावर काही दिसू नये, म्हणून बटणं पट्टीवर;
  //   व्हिडिओवरचा .yth-h हा थर पूर्ण पारदर्शक आहे, फक्त छोट्या खिडकीत बोट ओळखतो. दाबलं की प्लेअर पान उघडतं, तिथे थर नसतो.
  const WIN = LS('titvi_yt_win', {}), BAR = 32; let xy = null, G = null, dodge = null; // WIN.x, y: मोकळ्या जागेचा भाग (0–1)
  if (!/^[tb][lr]$/.test(WIN.c || '')) WIN.c = 'bl';
  if (!(WIN.x >= 0 && WIN.x <= 1 && WIN.y >= 0 && WIN.y <= 1)) WIN.x = WIN.y = null;
  const wMax = () => Math.max(200, Math.min(innerWidth - 16, Math.floor((innerHeight - BAR - 24) * 16 / 9))), hOf = (w) => Math.max(200, Math.round(w * 9 / 16)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // खालचा कोपरा: गाण्याची पट्टी, खालची बटणं आणि लिहिण्याची जागा झाकू नये
  const low = () => { let b = innerHeight; document.querySelectorAll('#miniMusic, #mainView .mu-mini, #mainView .mu-fixbot, .bottom-nav, #mainView .cbar').forEach((n) => { const r = n.getBoundingClientRect(); if (r.height && r.width && r.top > innerHeight * 0.4) b = Math.min(b, r.top); }); return b; };
  const typ = () => { const n = document.querySelector('#mainView .cbar'), r = n && n.getBoundingClientRect(); return r && r.height && r.top > innerHeight * 0.3 ? r.top : innerHeight; };
  const spot = (w, h) => {
    if (xy) return xy;
    if (WIN.x == null) return [WIN.c[1] === 'l' ? 8 : innerWidth - 8 - w, WIN.c[0] === 't' ? 8 : Math.max(8, low() - 10 - h)];
    let x = 4 + WIN.x * (innerWidth - 8 - w), y = Math.max(4, Math.min(4 + WIN.y * (innerHeight - 8 - h), (WIN.n ? typ() : low()) - 6 - h));
    const q = dodge && dodge.isConnected && dodge.getBoundingClientRect(); // लिहायची जागा खिडकीखाली: लिहीपर्यंत बाजूला
    if (q && q.right > x && q.left < x + w && q.bottom > y && q.top < y + h) y = q.top - 6 - h >= 4 ? q.top - 6 - h : Math.min(q.bottom + 6, Math.max(4, innerHeight - 4 - h));
    return [x, y];
  };
  // n: खालच्या बटणांवर मुद्दाम सोडली. नाहीतर दुसऱ्या पानावर ती बटणांच्या वरच थांबते
  const keep = (x, y, w, h) => { WIN.n = y + h > low() + 4 ? 1 : 0; const k = (v, m) => (m > 1 ? clamp((v - 4) / m, 0, 1) : 0); WIN.x = k(x, innerWidth - 8 - w); WIN.y = k(y, innerHeight - 8 - h); WIN.c = (y + h / 2 < innerHeight / 2 ? 't' : 'b') + (x + w / 2 <= innerWidth / 2 + 1 ? 'l' : 'r'); };
  const GRIP = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#7c3aed" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.500 4.500H19.500V10.500M10.500 19.500H4.500V13.500M19 5L5 19"/></svg>';
  function place() {
    const b = Yp && Yp.box; if (!b) return;
    const c = M.cur(), yt = c && c.kind === 'yt' && Yp.f, sl = yt && document.querySelector('#mainView .yt-slot'), bar = b.querySelector('.yth-b'), mv = b.classList.contains('mv') ? ' mv' : b.classList.contains('sn') ? ' sn' : '';
    if (!yt) S.yfull = 0;
    if (S.yfull) {
      const turn = innerHeight > innerWidth, w = turn ? innerHeight - 48 : innerWidth, h = turn ? innerWidth : innerHeight - 48;
      if (!b.classList.contains('full')) bar.innerHTML = `<b class="ytp-t">${esc(c.title)}</b><button type="button" class="yth-x" onclick="MU.ytFull(0)" aria-label="पूर्ण स्क्रीन बंद करा">${I('b_close', 24)}</button>`;
      b.className = 'yth full'; b.style.cssText = ''; b.firstElementChild.style.cssText = turn ? `width:${innerWidth}px` : ''; b.querySelector('.yth-f').style.cssText = turn ? `width:${w}px;height:${h}px;transform:translate(${innerWidth}px,48px) rotate(90deg)` : `width:${w}px;height:${h}px;transform:translate(0,48px)`;
    } else {
      b.querySelector('.yth-f').style.cssText = ''; bar.style.cssText = '';
      if (sl) { const r = sl.getBoundingClientRect(); b.className = 'yth dock'; b.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; }
      else if (yt && !Yp.paused) {
        document.body.classList.add('yt-flt'); // खिडकी असताना खालची गाण्याची पट्टी लपते (style.css), म्हणून आधी
        if (!b.classList.contains('flt')) bar.innerHTML = `<button type="button" class="yth-x" onclick="MU.toggle()" aria-label="थांबवा">${I('b_close', 22)}</button><b class="ytp-t">${esc(c.title)}</b><button type="button" class="yth-x" onclick="MU.next(1)" aria-label="पुढचं गाणं">${I('b_next', 20)}</button><button type="button" class="yth-g" aria-label="व्हिडिओ लहान किंवा मोठा करा">${GRIP}</button>`;
        if (G && G.moved && !xy) return; // बोटाने हलवताना जागा तिकडे ठरते
        const w = clamp(WIN.w || 200, 200, wMax()), h = hOf(w) + BAR, [x, y] = spot(w, h), nav = low();
        b.className = `yth flt${WIN.c[1] === 'l' ? '' : ' rt'}${Yp.dead ? ' dd' : ''}${mv}`; b.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
        document.body.style.setProperty('--yth', (y + h / 2 < innerHeight / 2 ? 0 : clamp(Math.round(nav - y + 8), 0, h + 16)) + 'px');
      } else { b.className = 'yth off'; b.style.cssText = ''; }
    }
    document.body.classList.toggle('yt-flt', b.classList.contains('flt'));
  }
  M.ytPlace = place;
  M.ytFull = (on) => { if (on && !(M.cur() && M.cur().kind === 'yt' && Yp.f)) return; S.yfull = on ? 1 : 0; place(); };
  M.ytPop = (on) => { S.yf = on ? 1 : 0; if (on && Yp.paused) M.toggle(); M.render(true); place(); };
  let dragAt = 0, tapT = 0, tapAt = 0; const snap = () => { const b = Yp.box; b.classList.add('sn'); place(); setTimeout(() => b.classList.remove('sn'), 300); put('titvi_yt_win', WIN); };
  // दाबणं click वरच: बोट उचलताच पान बदललं तर तोच स्पर्श खालच्या गाण्याला लागतो
  document.addEventListener('click', (e) => {
    if (e.isTrusted && Date.now() - tapAt < 500) { e.preventDefault(); e.stopPropagation(); return; }
    const h = e.target.closest && e.target.closest('.yth.flt'); if (!h) return; clearTimeout(tapT); const just = Date.now() - dragAt < 350;
    if (!just && e.target.closest('.yth-x')) return; e.preventDefault(); e.stopPropagation(); if (just) return;
    if (e.target.closest('.yth-g')) { WIN.w = (WIN.w || 200) > (200 + wMax()) / 2 ? 200 : wMax(); snap(); return; }
    S.yf = 0; if (document.querySelector('#mainView .ytp')) M.render(true); else M.openPlayer(); place();
  }, true);
  document.addEventListener('contextmenu', (e) => { if (e.target.closest && e.target.closest('.yth.flt')) e.preventDefault(); });
  // खिडकी: एक बोट कुठेही = हलवा, दोन बोटं किंवा गोल बटण = लहान-मोठी
  const gap = (p) => { const [a, b] = [...p.values()]; return Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1])); }, mid = (p) => { const [a, b] = [...p.values()]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  const gpaint = () => {
    const g = G; if (!g) return; g.raf = 0; if (!g.moved) return; const b = Yp.box; if (!b.classList.contains('flt')) return;
    if (g.p.size > 1) { const m = mid(g.p); WIN.w = clamp(Math.round(g.w * gap(g.p) / g.d), 200, wMax()); const h = hOf(WIN.w) + BAR; xy = [clamp(m[0] - g.fx * WIN.w, 4, innerWidth - 4 - WIN.w), clamp(m[1] - g.fy * h, 4, innerHeight - 4 - h)]; place(); return; }
    const [x, y] = g.p.get(g.id), dx = x - g.sx, dy = y - g.sy, r = g.r;
    if (g.grip) {
      const a = g.left ? dx : -dx, z = g.top ? 0 : -dy; WIN.w = clamp(Math.round(r.width + (Math.abs(a) >= Math.abs(z) ? a : z)), 200, wMax());
      const h = hOf(WIN.w) + BAR; xy = [clamp(g.left ? r.left : r.right - WIN.w, 4, innerWidth - 4 - WIN.w), clamp(g.top ? r.top : r.bottom - h, 4, innerHeight - 4 - h)]; place(); return;
    }
    g.x = clamp(r.left + dx, 4, innerWidth - 4 - r.width); g.y = clamp(r.top + dy, 4, innerHeight - 4 - r.height); b.style.transform = `translate3d(${g.x - r.left}px,${g.y - r.top}px,0)`;
  };
  const lift = () => { const b = Yp.box; b.classList.remove('sn'); b.classList.add('mv'); };
  const gmove = (e) => {
    const g = G; if (!g || !g.p.has(e.pointerId)) return; g.p.set(e.pointerId, [e.clientX, e.clientY]);
    if (!g.moved) { if (Math.hypot(e.clientX - g.sx, e.clientY - g.sy) < 7) return; g.moved = 1; clearTimeout(g.t); lift(); }
    if (!g.raf) g.raf = requestAnimationFrame(gpaint);
  };
  const gend = (e) => {
    const g = G; if (!g || !g.p.has(e.pointerId)) return; cancelAnimationFrame(g.raf); clearTimeout(g.t); gpaint(); removeEventListener('pointermove', gmove); removeEventListener('pointerup', gend); removeEventListener('pointercancel', gend);
    G = null; const b = Yp.box, was = xy; xy = null; b.classList.remove('mv'); 
    if (!g.moved && !g.held) { clearTimeout(tapT); if (e.type === 'pointerup') tapT = setTimeout(() => { tapAt = Date.now(); g.el.click(); }, 120); return; } // नुसतं दाबलं: click मध्ये; दोन बोटांनंतर कधी click येत नाही, तेव्हा स्वतः
    dragAt = Date.now(); if (!g.moved || !b.classList.contains('flt')) { place(); return; }
    const w = clamp(WIN.w || 200, 200, wMax()), h = hOf(w) + BAR, at = was || [g.x, g.y]; keep(at[0], at[1], w, h);
    b.style.cssText = `left:${at[0]}px;top:${at[1]}px;width:${w}px;height:${h}px`; void b.offsetWidth; snap();
  };
  document.addEventListener('pointerdown', (e) => {
    const h = e.target.closest && e.target.closest('.yth.flt'); if (!h || e.button > 0) return; const b = Yp.box;
    if (G) { // दुसरं बोट
      if (G.p.size > 1 || G.grip) return; e.preventDefault(); clearTimeout(G.t); G.p.set(e.pointerId, [e.clientX, e.clientY]); const w = clamp(WIN.w || 200, 200, wMax()), hh = hOf(w) + BAR, x = G.x == null ? G.r.left : G.x, y = G.y == null ? G.r.top : G.y, m = mid(G.p);
      Object.assign(G, { d: gap(G.p), w, fx: (m[0] - x) / w, fy: (m[1] - y) / hh, moved: 1 }); xy = [x, y]; lift(); place(); return;
    }
    e.preventDefault(); dragAt = 0; const r = b.getBoundingClientRect(), g = G = { p: new Map([[e.pointerId, [e.clientX, e.clientY]]]), id: e.pointerId, sx: e.clientX, sy: e.clientY, r, el: e.target.closest('button') || e.target, grip: !!e.target.closest('.yth-g'), top: WIN.c[0] === 't', left: WIN.c[1] === 'l' };
    if (!g.grip) g.t = setTimeout(() => { if (G !== g || g.moved) return; g.held = 1; lift(); try { navigator.vibrate && navigator.vibrate(15); } catch (x) {} }, 280);
    addEventListener('pointermove', gmove); addEventListener('pointerup', gend); addEventListener('pointercancel', gend);
  });
  window.addEventListener('resize', place);
  // लिहायची जागा खिडकीखाली गेली तर लिहीपर्यंत खिडकी बाजूला सरकते, मग परत जागेवर
  document.addEventListener('focusin', (e) => {
    const b = Yp && Yp.box, t = e.target; if (!b || !b.classList.contains('flt') || !t.matches || !t.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]), textarea, [contenteditable=true]')) return;
    if (WIN.x == null) { const r = b.getBoundingClientRect(); keep(r.left, r.top, r.width, r.height); } dodge = t; b.classList.add('sn'); place(); setTimeout(() => b.classList.remove('sn'), 300);
  });
  document.addEventListener('focusout', (e) => { if (dodge && e.target === dodge) { dodge = null; const b = Yp && Yp.box; if (b && b.classList.contains('flt')) { b.classList.add('sn'); place(); setTimeout(() => b.classList.remove('sn'), 300); } } });
  let pq = 0; const soon = () => { if (!pq) pq = requestAnimationFrame(() => { pq = 0; place(); }); };
  setTimeout(() => { const v = document.getElementById('mainView'); if (v) { new MutationObserver(soon).observe(v, { childList: true }); v.addEventListener('scroll', soon, { passive: true }); } }, 0);
  // प्रगती पट्टी बोटाने सरकवा
  document.addEventListener('pointerdown', (e) => {
    const p = e.target.closest && e.target.closest('.mu-prog'); if (!p || !M.cur()) return; const el = M.el(), d = el.duration || M.cur().dur; if (!d) return;
    const at = (x) => { const r = p.getBoundingClientRect(); return Math.max(0, Math.min(1, (x.clientX - r.left) / r.width)); }; let k = at(e), moved = 0; p.classList.add('drag');
    const show = () => { p.style.setProperty('--k', k * 100 + '%'); const t = document.querySelector('[data-mu-t]'); if (t) t.textContent = fmt(k * d); };
    const mv = (x) => { k = at(x); moved = 1; show(); }, up = (x) => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); p.classList.remove('drag'); if (moved && x.type === 'pointerup') M.seekTo(k * d); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  });

  // ---------- प्लेअर पान ----------
  const REP = { off: 'एकदाच', all: 'सगळी पुन्हा', one: 'हेच पुन्हा' }, vp = M.V.player;
  const qrow = (x, i) => { const on = i === M.Q.idx; return `<button class="yt-r${on ? ' on' : ''}" data-yt="${esc(x.yt || '')}" onclick="MU.ytJump(${i})"><span class="yt-th"><img src="${esc(cover(x))}" alt="" loading="lazy">${on ? '<i class="yt-eq"><i></i><i></i><i></i></i>' : ''}</span><span class="yt-t"><b>${esc(x.title)}</b><small>${esc(x.artist || '')}${x.dur ? (x.artist ? ' • ' : '') + fmt(x.dur) : ''}</small></span>${on ? '' : I('b_playw', 30)}</button>`; };
  M.ytJump = (i) => { if (i === M.Q.idx) { M.toggle(); return; } skips = 0; M.qPlayAt(i); const v = document.getElementById('mainView'); if (v) v.scrollTo({ top: 0, behavior: 'smooth' }); };
  M.ytAll = () => { S.yall = 1; M.render(); };
  function page(t) {
    const el = M.el(), d = el.duration || t.dur || 0, k = d ? el.currentTime / d : 0, Q = M.Q, y = Y[S.yk] || Y.marathi, sl = M.sleep && M.sleep.mode === 'min' ? Math.max(0, Math.round((M.sleep.endAt - Date.now()) / 60000)) : 0;
    const from = S.yall ? 0 : Math.max(0, Math.min(Q.idx, Q.list.length - 25)), l = Q.list.slice(from, S.yall ? 200 : from + 25), src = y[2].map((x, i) => i).filter((i) => i !== S.yi && (isPl(y[2][i][0]) || !l.some((q) => q.yt === y[2][i][0])));
    return `<div class="mu-pg sunset mu-player ytp${Yp.dead ? ' dead' : ''}">
      <div class="ytp-top"><div class="mu-top"><button class="mu-back" onclick="MU.back()||MU.home()" aria-label="मागे">${I('b_back', 22)}</button><div class="mu-ptitle"><small>${Q.list.length > 1 ? `${MR(Q.idx + 1)} / ${MR(Q.list.length)}` : 'आता वाजत आहे'}</small><b>${esc(t.yt && !Q.list.some((x) => x.yt === t.yt && Q.list.length > 1) ? 'टिटवी म्युझिक' : y[0])}</b></div>${M.dots()}</div>${S.yf ? `<button class="yt-back" onclick="MU.ytPop(0)"><img src="./img/ed/c_pip.svg" alt=""><b>व्हिडिओ छोट्या खिडकीत आहे</b><span>इथे आणा</span></button>` : '<div class="yt-slot"></div>'}</div>
      <div class="mu-ptrow"><div><h1 class="ytp-t">${esc(t.title)}</h1><small class="ytp-a">${esc(t.artist || 'YouTube')}</small></div>${t.yt ? `<button class="mu-round" onclick="MU.like(MU.cur())" aria-label="आवडलं">${I(M.isLiked(t) ? 'b_heart' : 'b_heartoff', 28)}</button><button class="mu-round" onclick="MU.plPick('${jsq(t.id)}')" aria-label="प्लेलिस्टमध्ये जोडा">${I('bmk', 28)}</button>` : ''}</div>
      <div class="mu-prog" onclick="MU.seekPct(event,this)"><i class="fill" data-mu-prog style="width:${(k * 100).toFixed(1)}%"></i><i class="knob" data-mu-knob style="left:${(k * 100).toFixed(1)}%"></i></div>
      <div class="mu-times2"><span data-mu-t>${fmt(el.currentTime)}</span><span data-mu-rem>-${fmt(Math.max(0, d - el.currentTime))}</span></div>
      <div class="mu-ctl"><button class="mu-ib ${D.set.shuffle ? 'act' : ''}" onclick="MU.toggleShuffle()" aria-label="मिसळून वाजवा">${I('b_shuffle', 32)}</button><button class="mu-ib" onclick="MU.next(-1)" aria-label="मागचं गाणं">${I('b_prev', 32)}</button><button class="mu-ib big" data-mu-pp="c" data-s="76" onclick="MU.toggle()" aria-label="${el.paused ? 'वाजवा' : 'थांबवा'}">${I(el.paused ? 'b_play' : 'b_pause', 76)}</button><button class="mu-ib" onclick="MU.next(1)" aria-label="पुढचं गाणं">${I('b_next', 32)}</button><button class="mu-ib ${D.set.repeat !== 'off' ? 'act' : ''}" onclick="MU.cycleRepeat()" aria-label="पुन्हा वाजवा: ${REP[D.set.repeat]}">${I('b_repeat', 32)}${D.set.repeat === 'one' ? '<em>१</em>' : ''}</button></div>
      <div class="mu-hint ytp-dead">व्हिडिओवर दाबून गाणं सुरू किंवा बंद करा.</div>
      <div class="mu-pills">${S.yf ? '' : '<button onclick="MU.ytPop(1)"><img src="./img/ed/c_pip.svg" alt="">छोटी खिडकी</button>'}<button onclick="MU.ytFull(1)"><img src="./img/ed/c_full.svg" alt="">पूर्ण स्क्रीन</button><button class="${M.sleep ? 'act' : ''}" onclick="MU.go('sleep')">${I('m_sleep', 26)}${M.sleep ? (sl ? MR(sl) + ' मि.' : 'चालू') : 'टायमर'}</button>${t.yt ? `<button onclick="MU.shareTo('${jsq(t.id)}',0)">${I('b_share', 26)}पाठवा</button>` : ''}<button onclick="MU.go('eq')">${I('b_clock', 26)}वेग ${MR(String(D.set.speed || 1))}x</button></div>
      ${Q.list.length > 1 ? M.sec('m_queue', 'गाण्यांची यादी') + `<div class="yt-l">${l.map((x, i) => qrow(x, from + i)).join('')}</div>${Q.list.length > l.length ? `<div class="yt-b"><button class="mu-btn ghost" onclick="MU.ytAll()">सगळी ${MR(Q.list.length)} गाणी दाखवा</button></div>` : ''}` : t.pl ? M.loading() : ''}
      ${src.length ? M.sec('m_playlist', 'आणखी याद्या') + `<div class="yt-h">${src.map((i) => card(S.yk, i) + `<b>${esc(y[2][i][1])}</b><small>${esc(y[2][i][2])}</small></button>`).join('')}</div>` : ''}
      <div class="mu-hint">गाणी YouTube वरून वाजतात, म्हणून टिटवी उघडं असतानाच वाजतात.</div></div>`;
  }
  M.V.player = () => { const t = M.cur(); if (!t || t.kind !== 'yt' || !Yp) return vp(); if (M.Q.list.length) setTimeout(() => names(M.Q.list.slice(Math.max(0, M.Q.idx - 2), M.Q.idx + 30).filter((x) => x.yt && !x.nm).map((x) => x.yt)), 0); return page(t); };
  const ap = M.after && M.after.player; M.after = M.after || {}; M.after.player = (a) => { const t = M.cur(); if (t && t.kind === 'yt') place(); else if (ap) ap(a); };
  M.ytFind = (q) => M.openUrl('https://www.youtube.com/results?search_query=' + encodeURIComponent(q));
  // होमवर: निवडलेल्या भाषेची गाणी आधी
  M.ytHome = () => { const L = langs(), ks = L.slice(0, 3).concat(abroad() ? ['english', 'hindi', 'punjabi', 'tamil'] : 'top', abroad() ? [] : ['marathi', 'hindi', 'english', 'morning', 'abhang', 'lavani', 'powada', 'ganpati']).filter((k, i, a) => a.indexOf(k) === i);
    return `${M.sec('b_note', 'आजची गाणी')}<div class="yt-h">${ks.map((k) => card(k, 0) + `<b>${esc(Y[k][0])}</b><small>${esc(Y[k][2][0][2])}</small></button>`).join('')}</div>`; };
  // शोधात: आपल्या यादीतलं जुळणारं + YouTube वर शोध
  const EN = { abhang: 'abhang bhajan bhimsen vitthal', lavani: 'lavani', powada: 'powada povada shivaji', marathi: 'marathi zingaat party dance sairat', morning: 'bhupali morning bhakti', ganpati: 'ganpati ganesh aarti आरती गणेश', hindi: 'hindi kishore lata old bollywood', top: 'top trending india new', english: 'english pop taylor dua', punjabi: 'punjabi', tamil: 'tamil vijay', telugu: 'telugu', gujarati: 'gujarati garba navratri', bhojpuri: 'bhojpuri', kannada: 'kannada' };
  M.ytSearch = (q) => { const w = q.toLowerCase().split(/\s+/).filter((t) => t.length > 2), hit = [], need = Math.ceil(w.length / 2), has = (x) => { const p = x.split(/[^\p{L}\p{M}\p{N}]+/u), n = w.filter((t) => p.some((y) => y.startsWith(t))).length; return n >= need ? n : 0; }; // शब्दाच्या मध्ये जुळलेलं चालत नाही, निम्मे तरी शब्द हवेत
    if (w.length) Object.keys(EN).forEach((k) => Y[k][2].forEach((x, i) => { const n = has((Y[k][0] + ' ' + x[1] + ' ' + x[2] + ' ' + EN[k]).toLowerCase()); if (n) hit.push([k, i, n]); }));
    const c = FIND[q.trim().toLowerCase()], got = c ? c.ids.map((id) => trk(id)) : [], seen = new Set(c ? c.ids : []);
    const mem = w.length ? Object.keys(META).map((id) => [id, has((META[id].t + ' ' + META[id].a).toLowerCase())]).filter((x) => x[1] && !seen.has(x[0])).sort((a, b) => b[1] - a[1]).slice(0, 12).map((x) => trk(x[0])) : [];
    const list = got.concat(mem);
    const o = LS('titvi_yt_api', {}), busy = going === q.trim().toLowerCase();
    return `${c ? '' : busy ? `<div class="mu-load"><span class="mu-spin"></span>YouTube वर शोधत आहे…</div>` : `<button class="yt-s" onclick="MU.ytGo('${jsq(q)}')">${I('b_search', 34)}<span><b>"${esc(q)}" YouTube वर शोधा</b><small>${apiOn() ? 'गाणी इथेच वाजतील' : /quota/i.test(o.why || '') ? 'आजचे मोफत शोध संपले, YouTube मध्ये उघडेल' : 'YouTube मध्ये उघडेल' + (o.why ? ' (' + esc(o.why) + ')' : '')}</small></span>${I('b_chev', 16)}</button>`}${list.length ? `<div class="mu-list">${M.regList('ytq', list) && list.map((t) => M.row(t, 'ytq')).join('')}</div>` : ''}${hit.length ? `<div class="yt-l">${hit.sort((a, b) => b[2] - a[2]).slice(0, 5).map(([k, i]) => row(k, Y[k], Y[k][2][i], i)).join('')}</div>` : ''}`; };
  // टिटवीतच शोध (Data API चालू असेल तर), नाहीतर YouTube उघडा
  let going = '';
  // auto = कीबोर्डवरचं शोध बटण: नाही जमलं तर YouTube आपोआप उघडत नाही, वरचं बटण दिसतं
  M.ytGo = async (q, auto) => {
    const k = q.trim().toLowerCase(); if (!k || going === k || (auto && FIND[k])) return;
    if (!apiOn()) { if (!auto) M.ytFind(q); return; }
    going = k; if (M.sPaint) M.sPaint();
    try {
      const j = await api('search', { part: 'snippet', type: 'video', videoCategoryId: 10, videoEmbeddable: 'true', maxResults: 25, ...(new Date().getTimezoneOffset() === -330 ? { regionCode: 'IN' } : {}), q, fields: 'items(id/videoId,snippet(title,channelTitle))' });
      const tx = document.createElement('textarea'), un = (x) => { tx.innerHTML = x; return tx.value; }, ids = [];
      (j.items || []).forEach((x) => { const id = x.id && x.id.videoId; if (id) { ids.push(id); learn(id, un(x.snippet.title), un(x.snippet.channelTitle)); } });
      if (!ids.length) { M.toast('गाणी सापडली नाहीत'); return; }
      const ks = Object.keys(FIND); if (ks.length > 30) ks.sort((a, b) => FIND[a].at - FIND[b].at).slice(0, 10).forEach((x) => delete FIND[x]);
      FIND[k] = { ids, at: Date.now() }; put('titvi_yt_find', FIND);
    } catch (e) { if (!auto) M.ytFind(q); } finally { if (going === k) going = ''; if (M.sPaint) M.sPaint(); }
  };
  // ---------- न संपणारी गाणी ----------
  // शोध दिवसाला मोजकेच मिळतात, पण याद्या आणि चॅनेल उघडणं जवळजवळ मोफत. म्हणून: देशातली टॉप गाणी, आणि प्रत्येक भाषेच्या कंपन्यांची सगळी गाणी पानापानाने.
  const E = {}, EC = LS('titvi_yt_end', {}), region = () => { const m = /-([A-Z]{2})\b/.exec(navigator.language || ''); return new Date().getTimezoneOffset() === -330 ? 'IN' : m ? m[1] : 'US'; };
  const okV = (v) => { const d = iso(v.contentDetails && v.contentDetails.duration); if (!(v.snippet && v.snippet.categoryId === '10' && d >= 60 && (!v.status || v.status.embeddable !== false))) return 0; learn(v.id, v.snippet.title, v.snippet.channelTitle, d); return 1; };
  const VF = 'items(id,snippet(title,channelTitle,channelId,categoryId),contentDetails/duration,status/embeddable)', info = (ids) => api('videos', { part: 'snippet,contentDetails,status', id: ids.join(','), maxResults: 50, fields: VF }).then((j) => j.items || []), up = (c) => 'UU' + c.slice(2);
  async function srcs(k) { // कोणत्या याद्यांमधून गाणी आणायची
    if (k === 'world') return [{ chart: 1 }];
    const v = k.startsWith('v:') ? [k.slice(2)] : Y[k][2].map((x) => x[0]).filter((x) => !isPl(x)), pl = k.startsWith('v:') ? [] : Y[k][2].map((x) => x[0]).filter(isPl);
    const ch = v.length ? [...new Set((await info(v.slice(0, 50))).map((x) => x.snippet.channelId).filter((c) => /^UC/.test(c)))] : []; return pl.concat(ch.map(up)).map((x) => ({ pl: x }));
  }
  async function pull(e) { // एका यादीचं पुढचं पान
    const s = e.src.filter((x) => !x.end)[e.turn++ % Math.max(1, e.src.filter((x) => !x.end).length)]; if (!s) return 0; let v;
    try {
      if (s.chart) { const j = await api('videos', { part: 'snippet,contentDetails,status', chart: 'mostPopular', videoCategoryId: 10, regionCode: region(), maxResults: 50, ...(s.tok ? { pageToken: s.tok } : {}), fields: 'nextPageToken,' + VF }); v = j.items || []; s.tok = j.nextPageToken; }
      else { const j = await api('playlistItems', { part: 'contentDetails', playlistId: s.pl, maxResults: 50, ...(s.tok ? { pageToken: s.tok } : {}), fields: 'nextPageToken,items/contentDetails/videoId' }), ids = (j.items || []).map((x) => x.contentDetails.videoId).filter((x) => !e.has.has(x)); s.tok = j.nextPageToken; v = ids.length ? await info(ids) : []; }
      if (!s.tok) s.end = 1;
    } catch (x) { if (/404|400/.test(x.message) && !s.chart) { s.end = 1; return 0; } throw x; }
    let n = 0; v.forEach((x) => { if (!e.has.has(x.id) && okV(x)) { e.has.add(x.id); e.ids.push(x.id); n++; } }); return n;
  }
  const more = (k) => { const e = E[k] || (E[k] = { ids: [], has: new Set(), src: null, turn: 0, err: 0, end: 0 }); return e.busy || (e.end ? Promise.resolve(0) : (e.busy = (async () => {
    let n = 0; e.err = 0;
    try {
      const c = EC[k]; if (!e.src && c && Date.now() - c.at < DAY / 2 && c.src && c.ids.every((x) => META[x])) { Object.assign(e, { src: c.src.map((x) => ({ ...x })), ids: c.ids.slice(), has: new Set(c.ids), turn: c.turn }); return e.ids.length; }
      const first = !e.src; if (first) e.src = await srcs(k); for (let i = 0; i < 6 && n < 15 && e.src.some((x) => !x.end); i++) n += await pull(e);
      e.dry = n ? 0 : (e.dry || 0) + 1; if (e.dry > 2 || !e.src.some((x) => !x.end)) e.end = 1; if (first && n && !k.startsWith('v:')) { EC[k] = { at: Date.now(), ids: e.ids.slice(0, 120), src: e.src.map((x) => ({ ...x })), turn: e.turn }; put('titvi_yt_end', EC); }
    } catch (x) { e.err = 1; } return n; })().finally(() => { e.busy = null; }))); };
  // एखाद्या देशातले सध्याचे गाजणारे व्हिडिओ (चॅनल पान). याद्यांना खर्च जवळजवळ नाही.
  M.ytPopular = async (cat, tok) => {
    const j = await api('videos', { part: 'snippet,contentDetails,status', chart: 'mostPopular', regionCode: region(), maxResults: 30, ...(cat && cat !== '0' ? { videoCategoryId: cat } : {}), ...(tok ? { pageToken: tok } : {}), fields: 'nextPageToken,' + VF });
    const l = (j.items || []).filter((v) => v.snippet && (!v.status || v.status.embeddable !== false)); l.forEach((v) => learn(v.id, v.snippet.title, v.snippet.channelTitle, iso(v.contentDetails && v.contentDetails.duration)));
    return { list: l.map((v) => ({ ...trk(v.id), title: v.snippet.title, artist: v.snippet.channelTitle })), next: j.nextPageToken || '' };
  };
  // चॅनल पानावरचा शोध: कोणताही व्हिडिओ. दिवसाचे शोध मोजकेच, म्हणून एकच पान आणि तोच शोध दिवसभर जपलेला.
  M.ytFindVideos = async (q) => {
    const k = 'v ' + q.trim().toLowerCase().replace(/\s+/g, ' '), old = FIND[k]; let ids = old && Date.now() - old.at < DAY ? old.ids : null;
    if (!ids) {
      const j = await api('search', { part: 'snippet', type: 'video', videoEmbeddable: 'true', maxResults: 50, regionCode: region(), q, fields: 'items(id/videoId)' });
      ids = [...new Set((j.items || []).map((x) => x.id && x.id.videoId).filter(Boolean))]; if (!ids.length) return [];
      const ks = Object.keys(FIND); if (ks.length > 30) ks.sort((a, b) => FIND[a].at - FIND[b].at).slice(0, 10).forEach((x) => delete FIND[x]);
      FIND[k] = { ids, at: Date.now() }; put('titvi_yt_find', FIND);
    }
    const by = new Map((await info(ids)).map((v) => [v.id, v]));
    return ids.map((i) => by.get(i)).filter((v) => v && v.snippet && (!v.status || v.status.embeddable !== false)).map((v) => { learn(v.id, v.snippet.title, v.snippet.channelTitle, iso(v.contentDetails && v.contentDetails.duration)); return { ...trk(v.id), title: v.snippet.title, artist: v.snippet.channelTitle }; });
  };
  M.ytWhy = () => LS('titvi_yt_api', {}).why || '';
  M.ytWake = () => { const o = LS('titvi_yt_api', {}); if (o.off) put('titvi_yt_api', {}); };
  M.ytMoreSongs = more; const EL = (k) => ((E[k] || {}).ids || []).map((x) => trk(x)), NM = (k) => (k === 'world' ? 'तुमच्या देशातली टॉप गाणी' : Y[k][0]);
  const endList = (k, from) => { const l = EL(k); M.regList('end:' + k, l); return l.slice(from || 0).map((t) => M.row(t, 'end:' + k)).join(''); };
  const foot = (k) => { const e = E[k] || {}; return e.err ? `<button class="mu-btn" onclick="MU.ytEndMore('${k}')">${I('b_repeat', 20)}पुन्हा प्रयत्न</button>` : e.end ? '' : M.loading(); };
  let ob = null;
  M.V.endless = (a) => { const k = a && (a.k === 'world' || Y[a.k]) ? a.k : 'world', ks = ['world'].concat(langs(), LG.map((x) => x[0])).filter((x, i, z) => z.indexOf(x) === i);
    return `<div class="mu-pg">${M.head('न संपणारी गाणी', NM(k), 'm_playlist', `<button class="mu-gb" onclick="MU.ytEndPlay('${k}')" aria-label="सगळी वाजवा">${I('b_play', 40)}</button>`)}<div class="mu-chips">${ks.map((x) => `<button class="mu-chip${x === k ? ' on' : ''}" onclick="MU.ytEnd('${x}')">${x === 'world' ? 'टॉप' : LG.find((z) => z[0] === x)[2]}</button>`).join('')}</div><div class="mu-list" id="ytEnd">${endList(k)}</div><div id="ytEndF" class="yt-b">${foot(k)}</div>${M.miniHtml()}</div>`; };
  M.ytEnd = (k) => { if (S.view === 'endless') { S.arg = { k }; M.render(true); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; } else M.go('endless', { k }); };
  M.ytEndMore = async (k) => { const f = document.getElementById('ytEndF'); if (f) f.innerHTML = M.loading(); const from = ((E[k] || {}).ids || []).length; await more(k); const b = document.getElementById('ytEnd'), g = document.getElementById('ytEndF'); if (S.view !== 'endless' || (S.arg && S.arg.k || 'world') !== k || !b || !g) return; if (b.children.length <= from) b.insertAdjacentHTML('beforeend', endList(k, b.children.length)); g.innerHTML = foot(k); watch(k); };
  const watch = (k) => { if (ob) ob.disconnect(); const g = document.getElementById('ytEndF'), e = E[k] || {}; if (!g || e.end || e.err) return; ob = new IntersectionObserver((r) => { if (r.some((x) => x.isIntersecting)) { ob.disconnect(); M.ytEndMore(k); } }, { rootMargin: '700px' }); ob.observe(g); };
  M.after.endless = (a) => watch((a && a.k) || 'world');
  M.ytEndPlay = async (k) => { if (!EL(k).length) await more(k); const l = EL(k); if (!l.length) { M.toast('गाणी आणता आली नाहीत'); return; } M.regList('end:' + k, l); M.play(l[0], l); };
  // रांग संपत आली की पुढची गाणी आपोआप: त्याच यादीतली, नाहीतर त्याच गायक/कंपनीची
  const ot = M.onTrack; let adding = 0;
  M.onTrack = async (t) => {
    if (ot) ot(t); const Q = M.Q; if (!t.yt || adding || D.set.qlock || D.set.repeat === 'one' || (Q.list.length > 1 && D.playlists.some((p) => Q.list.every((x) => p.tracks.some((y) => y.id === x.id)))) || Q.list.length - Q.idx > 3 || (M.sleep && M.sleep.mode === 'list') || !apiOn() || (Yp && Yp.pl)) return; adding = 1;
    try { const k = Object.keys(E).find((x) => !E[x].end && E[x].has.has(t.yt)) || 'v:' + t.yt, had = new Set(Q.list.map((x) => x.yt)); for (let i = 0; i < 3; i++) { const l = EL(k).filter((x) => !had.has(x.yt)); if (l.length) { if (M.cur() && M.cur().yt === t.yt || Q.list.some((x) => x.yt === t.yt)) { Q.list.push(...l.slice(0, 50).map(M.slim)); const c = M.cur(); if (Q.list.length > 400) { Q.list.splice(0, Q.list.length - 300); Q.idx = Q.list.findIndex((x) => c && x.id === c.id); } if (S.view === 'player') M.render(); } break; } if (!(await more(k))) break; } } catch (e) {} finally { adding = 0; }
  };
  const yh = M.ytHome; M.ytHome = () => `<button class="yt-s" onclick="MU.ytEnd('world')">${I('m_playlist', 34)}<span><b>न संपणारी गाणी</b><small>खाली सरकवत राहा, नवीन गाणी येत राहतील</small></span>${I('b_chev', 16)}</button>` + yh();
  Object.keys(FIND).forEach((k) => { if (Date.now() - FIND[k].at > 7 * DAY) delete FIND[k]; });
})();

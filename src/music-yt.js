// टिटवी म्युझिक — मराठी/हिंदी गाणी YouTube च्या स्वतःच्या प्लेअरमध्ये (embed). गाण्यांच्या फाइल टिटवी घेत नाही किंवा साठवत नाही.
// • व्हिडिओ कंपन्यांनी/कलाकारांनी YouTube वर ठेवलेले. प्लेअर झाकायचा नाही, २०० px पेक्षा लहान करायचा नाही (YouTube चे नियम).
(function () {
  const M = window.MU; if (!M) return; const { esc, I, jsq } = M, S = M.S;
  const SM = 'सारेगामा मराठी', ZM = 'झी म्युझिक मराठी', SG = 'सारेगामा';
  // [id, नाव, कोणाचं]; 'PL' ने सुरू = प्लेलिस्ट
  const Y = {
    abhang: ['अभंग', 'g_abhang', [['bUJms8BL61E', 'भक्ती सुमन: टॉप १० अभंग', SM], ['Y3dAvjE6Z7Y', 'पं. भीमसेन जोशी: टॉप १० अभंग, भाग १', SM], ['2V9mJmz9QwI', 'पं. भीमसेन जोशी: टॉप १० अभंग, भाग २', SM], ['cuTncLlPFAM', 'पं. भीमसेन जोशी: अभंगवाणी', SM]], 'मराठी अभंग'],
    lavani: ['लावणी', 'g_lavani', [['BMTBAXmBCzU', 'लावणी हिट्स', SM], ['NXFDadSAyD0', 'टॉप १० लावणी, भाग १', SM], ['rlI0XZRJltM', 'सुपरहिट मराठी लावणी', SM], ['icHVSc3zpEg', 'सुप्रसिद्ध लावणी गाणी', SM]], 'मराठी लावणी'],
    powada: ['पोवाडा', 'g_powada', [['0_mGN6Jk5wo', 'छत्रपती शिवाजी महाराज: पोवाडा व वीर गाणी', SM], ['jBNdGLKw-m8', 'शिवाजी महाराजांचा पोवाडा', 'शाहीर पिराजीराव सरनाईक'], ['G7bXTP9ECu4', 'शिवजयंती विशेष पोवाडा', 'शाहीर बाबासाहेब देशमुख'], ['jx5XJ5Dbqqo', 'शिवाजी महाराज पोवाडा', 'शिवशाहीर रामानंद उगले']], 'मराठी पोवाडा'],
    marathi: ['मराठी हिट गाणी', 'g_dance', [['YZHwkYyNGG4', 'टॉप १० मराठी पार्टी गाणी', ZM], ['PLpjbqr-x3QIqR1Wpokmal52yZ1H1VzdID', 'मराठी हिट गाणी २०२४', ZM], ['PLpjbqr-x3QIpVm2LA4c0xtcyCZwc5IBQt', 'मालिकांची शीर्षकगीतं', ZM]], 'नवीन मराठी गाणी'],
    morning: ['सकाळची भक्तिगीतं', 'm_morning', [['NLB1kj-xO-Q', 'खूप सुंदर सकाळची भक्तिगीतं', SM], ['4sZf8yOxFMQ', 'गाजलेली सकाळची भक्तिगीतं', SM], ['ysyEKtawJ68', 'पहाटेची भूपाळी भक्तिगीतं', SM], ['jrmONNIytR8', 'सकाळची भूपाळी गीतं', SM], ['HqOhI3hieFI', 'मन प्रसन्न करणारी भक्तिगीतं', SM]], 'मराठी भक्तीगीते'],
    ganpati: ['गणपतीची गाणी', 'm_modak', [['PLpjbqr-x3QIqfRW0DQYbLVhpzEcMsz5fA', 'गणपती विसर्जन: डान्स गाणी', ZM]], 'गणपती आरती मराठी'],
    top: ['भारतातली टॉप १०० गाणी', 'flame', [['PL4fGSI1pDJn4pTWyM3t61lOyZ6_4jcNOw', 'या आठवड्यातली टॉप १०० गाणी', 'YouTube चार्ट']], 'top songs india this week'],
    english: ['इंग्रजी गाणी', 'lang_en', [['PLkqz3S84Tw-S1zaEyTMvByI-wcYUM7GaX', 'आजची पॉप हिट गाणी', 'Taylor Swift, Dua Lipa…'], ['PL9tY0BWXOZFtynbPGh-GPxTsCGAW35GgW', 'डान्स पॉप हिट गाणी', 'Vevo']], 'english songs'],
    punjabi: ['पंजाबी गाणी', 'g_dance', [['wFT0bAraYdU', '१०० नॉनस्टॉप पंजाबी हिट गाणी', 'Speed Records'], ['1ZSvaMjYETw', 'टॉप १० पंजाबी हिट गाणी', 'Speed Records'], ['3z23BQjVEDY', 'पंजाबी प्रेमगीतं', 'White Hill Music'], ['B_3SzyxqQcY', 'नॉनस्टॉप पार्टी मिक्स', 'White Hill Music']], 'punjabi songs'],
    tamil: ['तमिळ गाणी', 'm_tabla', [['PL_DaWb6RFQc0K6jZFSy6dJmUbCfP3ICOA', 'सदाबहार तमिळ हिट गाणी', 'Sony Music South'], ['tfZ8PSJb7Yw', 'थलपती विजय: डान्स गाणी', 'Sony Music South']], 'tamil songs'],
    telugu: ['तेलुगू गाणी', 'm_flute', [['cUIId2SYvuw', '२०२५ ची सर्वोत्तम तेलुगू गाणी', 'Aditya Music'], ['PN8TlVlQNpw', '९० च्या दशकातली हिट गाणी', 'Aditya Music'], ['EHQxzAX0SlI', 'नॉनस्टॉप तेलुगू रिमिक्स', 'Aditya Music'], ['e-PdUzAFU4g', 'नॉनस्टॉप तेलुगू लो-फाय', 'Aditya Music']], 'telugu songs'],
    gujarati: ['गुजराती गाणी', 'm_kandil', [['PLmTbKImjmOIV6TVaJ5rlKojW9APci0CTD', 'गुजराती गरबा', 'T-Series Gujarati'], ['QXqKuLEg6rU', 'गाजलेली गुजराती गाणी', 'T-Series Gujarati'], ['5JuA20gUMGU', 'गुजराती प्रेमगीतं', 'T-Series Gujarati'], ['d7bT8W_cc8E', 'नवरात्री विशेष गरबा', 'Zee Music Gujarati']], 'gujarati songs'],
    bhojpuri: ['भोजपुरी गाणी', 'g_lavani', [['9C_XyKYu7SQ', 'उदित नारायण व दीपा नारायण', 'T-Series Bhojpuri'], ['vT6dJeK98vE', 'हमार बेटवा: चित्रपटाची गाणी', 'T-Series Bhojpuri'], ['Ez5qVIRI1TI', 'कब होई गवना हमार: गाणी', 'T-Series Bhojpuri']], 'bhojpuri songs'],
    kannada: ['कन्नड गाणी', 'g_harmonium', [['Aav2pAVooNo', 'सुपरहिट कन्नड प्रेमगीतं', 'Anand Audio'], ['C5CMHnHVCag', 'व्ही. हरिकृष्ण हिट गाणी', 'Anand Audio']], 'kannada songs'],
    hindi: ['हिंदी गाणी', 'lang_hi', [['5VexNID24A4', 'किशोर कुमार हिट गाणी', SG], ['XnQXA1fJMoA', 'नॉन स्टॉप जुनी हिट गाणी', SG], ['KeKAHVPoAm8', '६० च्या दशकातली युगुलगीतं', SG]], 'hindi songs']
  };
  Y.kirtan = ['कीर्तन व भक्ती', 'g_podcast', Y.morning[2].slice(0, 2).concat(Y.abhang[2].slice(3)), 'मराठी कीर्तन'];
  Y.bhakti = ['भक्तिगीतं', 'm_diya', Y.morning[2].concat(Y.abhang[2]), 'मराठी भक्तीगीते'];
  // भाषा: [यादी, गोलातलं अक्षर, नाव, रंग]
  const LG = [['marathi', 'म', 'मराठी', '#f97316,#db2777'], ['hindi', 'हि', 'हिंदी', '#0ea5a4,#2563eb'], ['english', 'En', 'English', '#6366f1,#a855f7'], ['punjabi', 'ਪੰ', 'पंजाबी', '#eab308,#ea580c'], ['gujarati', 'ગુ', 'गुजराती', '#ec4899,#be123c'], ['tamil', 'த', 'तमिळ', '#10b981,#0f766e'], ['telugu', 'తె', 'तेलुगू', '#38bdf8,#4f46e5'], ['kannada', 'ಕ', 'कन्नड', '#f43f5e,#7c3aed'], ['bhojpuri', 'भो', 'भोजपुरी', '#84cc16,#15803d']];
  const MORE = [['मलयाळम', 'malayalam songs'], ['बंगाली', 'bengali songs'], ['उर्दू गझल', 'urdu ghazal'], ['अहिराणी / खान्देशी', 'अहिराणी गाणी'], ['कोकणी', 'konkani songs'], ['राजस्थानी', 'rajasthani songs'], ['हरियाणवी', 'haryanvi songs'], ['ओडिया', 'odia songs'], ['आसामी', 'assamese songs'], ['नेपाळी', 'nepali songs'], ['कोरियन (K-pop)', 'kpop songs'], ['स्पॅनिश', 'spanish songs'], ['अरबी', 'arabic songs']];
  const MAP = { 'gen:abhang': 'abhang', 'gen:lavani': 'lavani', 'gen:powada': 'powada', 'gen:dance': 'marathi', 'gen:kirtan': 'kirtan', 'lang:mr': 'marathi', 'lang:hi': 'hindi', 'lang:en': 'english', 'time:morning': 'morning', 'time:noon': 'marathi', 'mood:bhakti': 'bhakti', 'mood:dance': 'marathi', 'mood:utsav': 'ganpati', 'fest:ganpati': 'ganpati', 'fest:wari': 'abhang', 'fest:diwali': 'morning', 'work:farm': 'marathi' };
  const isPl = (id) => /^PL/.test(id);
  const src = (l, i) => { const id = l[i][0], q = 'autoplay=1&playsinline=1&rel=0&modestbranding=1'; if (isPl(id)) return `https://www.youtube.com/embed/videoseries?list=${id}&${q}`; const next = l.slice(i + 1).concat(l.slice(0, i)).map((x) => x[0]).filter((x) => !isPl(x)); return `https://www.youtube.com/embed/${id}?${q}${next.length ? '&playlist=' + next.join(',') : ''}`; };
  const thumb = (y, x) => (isPl(x[0]) ? `./img/mu/${y[1]}.webp` : `https://i.ytimg.com/vi/${x[0]}/mqdefault.jpg`);
  const out = (l, i) => (isPl(l[i][0]) ? 'https://www.youtube.com/playlist?list=' + l[i][0] : 'https://www.youtube.com/watch?v=' + l[i][0]);
  const hush = () => { const e = M.el && M.el(); if (e && !e.paused) M.toggle(); }; // दोन गाणी एकत्र वाजू नयेत
  const oc = M.openCat, pc = M.playCat;
  M.openCat = (kind, key) => (MAP[kind + ':' + key] ? M.go('yt', { k: MAP[kind + ':' + key], i: 0 }) : oc(kind, key));
  M.playCat = (kind, key) => (MAP[kind + ':' + key] ? M.go('yt', { k: MAP[kind + ':' + key], i: 0 }) : pc(kind, key));
  const row = (k, y, x, i, on) => `<button class="yt-r${on ? ' on' : ''}" onclick="${on == null ? `MU.go('yt',{k:'${k}',i:${i}})` : `MU.ytPick(${i})`}"><span class="yt-th"><img src="${thumb(y, x)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='./img/mu/${y[1]}.webp'"></span><span class="yt-t"><b>${esc(x[1])}</b><small>${esc(x[2])}${isPl(x[0]) ? ' • प्लेलिस्ट' : ''}</small></span>${I('b_playw', 34)}</button>`;
  // ३ ठिपके: भाषा + इतर गोष्टी
  const langs = () => { const a = (M.D.set.langs || []).filter((k) => LG.some((l) => l[0] === k)); return a.length ? a : ['marathi']; };
  M.dots = () => `<button class="mu-wb mu-3d" onclick="MU.moreMenu()" aria-label="भाषा व इतर पर्याय">${I('b_more', 30)}</button>`;
  const dot = (l, on) => `<button class="mm${on ? ' on' : ''}" onclick="MU.ytLang('${l[0]}')"><i style="background:linear-gradient(135deg,${l[3]})" data-notr>${l[1]}</i><b>${l[2]}</b></button>`;
  const mi = (ill, t, f) => `<button class="mm" onclick="MU.closeSheet();${f}"><i class="p">${I(ill, 36)}</i><b>${t}</b></button>`;
  M.moreMenu = () => {
    const yt = S.view === 'yt', now = yt ? S.arg.k : langs()[0];
    const more = [['m_playlist', 'माझं संगीत', "MU.go('library')"], ['b_heart', 'आवडती', "MU.go('list',{k:'liked'})"], ['m_phone', 'फोनमधील', "MU.go('phone')"], ['m_sleep', 'स्लीप टायमर', yt ? 'MU.ytSleep()' : "MU.go('sleep')"]]
      .concat(yt ? [['chat', 'मित्राला पाठवा', 'MU.ytSend()'], ['b_globe', 'YouTube वर', 'MU.ytOut()'], ['b_search', 'शोधा', "MU.go('search')"]]
        : [['m_wheel', 'गाडी / शेती', "MU.go('drive')"], ['m_eq', 'आवाज सुधारा', "MU.go('eq')"], ['m_gauge', 'डेटा बचत', "MU.go('quality')"]])
      .concat([['m_kandil', 'सर्व प्रकार', "MU.go('moods')"]]);
    M.sheet('गाण्यांची भाषा', `<div class="mm-g l">${LG.map((l) => dot(l, l[0] === now)).join('')}<button class="mm" onclick="MU.ytMore()"><i style="background:linear-gradient(135deg,#94a3b8,#475569)" data-notr>+</i><b>इतर</b></button></div><div class="mm-h">आणखी</div><div class="mm-g">${more.map((x) => mi(...x)).join('')}</div>`);
  };
  M.ytLang = (k) => { M.closeSheet(); M.D.set.langs = [k].concat(langs().filter((x) => x !== k)); M.save(); if (S.view === 'yt') { S.arg = { k, i: 0 }; M.render(true); } else M.go('yt', { k, i: 0 }); };
  // झोपताना: ठराविक वेळाने YouTube गाणं थांबवा
  let slp = null;
  M.ytSleep = () => M.sheet('स्लीप टायमर', `<div class="mu-chips wrap yt-m">${[15, 30, 45, 60, 90].map((n) => `<button class="mu-chip" onclick="MU.ytSleepSet(${n})">${M.MR(n)} मिनिटे</button>`).join('')}${slp ? '<button class="mu-chip" onclick="MU.ytSleepSet(0)">टायमर बंद करा</button>' : ''}</div>`, 'निवडलेल्या वेळेनंतर गाणं आपोआप थांबेल');
  M.ytSleepSet = (n) => { M.closeSheet(); clearTimeout(slp); slp = null; if (!n) { M.toast('टायमर बंद'); return; } slp = setTimeout(() => { slp = null; if (S.view === 'yt' && document.getElementById('ytF')) { M.home(); M.toast('शुभ रात्री, गाणं थांबवलं'); } }, n * 60000); M.toast(M.MR(n) + ' मिनिटांनी थांबेल'); };
  M.ytSend = () => { const l = window.titviChatList ? window.titviChatList() : []; M.sheet('मित्राला पाठवा', l.length ? `<div class="mu-menu">${l.slice(0, 30).map((c) => `<button class="mu-mi" onclick="MU.ytSendTo('${jsq(String(c.id))}')">${I('chat', 32)}<span data-notr>${esc(c.name)}</span></button>`).join('')}</div>` : '<div class="mu-hint">अजून कोणतीही चॅट नाही. आधी मित्र जोडा.</div>'); };
  M.ytSendTo = (id) => { const a = S.arg, l = (Y[a.k] || Y.marathi)[2], n = a.i || 0; M.closeSheet(); if (window.titviSendToChat && window.titviSendToChat(id, '🎵 ' + l[n][1] + '\n' + out(l, n))) M.toast('गाणं पाठवलं ✓'); };
  M.ytMore = () => M.sheet('इतर भाषांची गाणी', `<div class="mu-chips wrap yt-m">${MORE.map(([t, q]) => `<button class="mu-chip" onclick="MU.closeSheet();MU.ytFind('${q}')">${t}</button>`).join('')}</div>`, 'भाषा दाबा, गाणी YouTube मध्ये उघडतील');
  M.V.yt = (a) => {
    const y = Y[a.k] || Y.marathi, l = y[2], i = Math.min(a.i || 0, l.length - 1);
    return `<div class="mu-pg yt-pg">${M.head(y[0], 'YouTube प्लेअरमध्ये वाजतात', y[1], M.dots())}
      <div class="yt-f"><iframe id="ytF" src="${src(l, i)}" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
      <div class="yt-l">${l.map((x, n) => row(a.k, y, x, n, n === i)).join('')}</div>
      <div class="yt-b"><button class="mu-btn" onclick="MU.ytOut()">${I('b_globe', 22)}YouTube वर उघडा</button><button class="mu-btn ghost" onclick="MU.ytFind('${jsq(y[3])}')">${I('b_search', 22)}आणखी गाणी</button></div>
      <div class="mu-hint">ही गाणी टिटवी उघडं असतानाच वाजतात. व्हिडिओ दिसला नाही तर "YouTube वर उघडा" दाबा.</div></div>`;
  };
  M.after = Object.assign(M.after || {}, { yt: hush });
  M.ytPick = (i) => { const a = S.arg, l = (Y[a.k] || Y.marathi)[2], f = document.getElementById('ytF'); if (!f || !l[i]) return; hush(); a.i = i; f.src = src(l, i); document.querySelectorAll('.yt-l .yt-r').forEach((b, n) => b.classList.toggle('on', n === i)); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; };
  M.ytOut = () => { const a = S.arg; M.openUrl(out((Y[a.k] || Y.marathi)[2], a.i || 0)); };
  M.ytFind = (q) => M.openUrl('https://www.youtube.com/results?search_query=' + encodeURIComponent(q));
  // होमवर: निवडलेल्या भाषेची गाणी आधी
  M.ytHome = () => { const L = langs(), ks = L.slice(0, 3).concat('top', ['marathi', 'hindi', 'english', 'morning', 'abhang', 'lavani', 'powada', 'ganpati']).filter((k, i, a) => a.indexOf(k) === i);
    return `${M.sec('b_note', 'आजची गाणी')}<div class="yt-h">${ks.map((k) => { const y = Y[k], x = y[2][0]; return `<button onclick="MU.go('yt',{k:'${k}',i:0})"><span class="yt-th"><img src="${thumb(y, x)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='./img/mu/${y[1]}.webp'">${I('b_playw', 34)}</span><b>${esc(y[0])}</b><small>${esc(x[2])}</small></button>`; }).join('')}</div>`; };
  // शोधात: आपल्या यादीतलं जुळणारं + YouTube वर शोध
  const EN = { abhang: 'abhang bhajan bhimsen vitthal', lavani: 'lavani', powada: 'powada povada shivaji', marathi: 'marathi zingaat party dance sairat', morning: 'bhupali morning bhakti', ganpati: 'ganpati ganesh aarti आरती गणेश', hindi: 'hindi kishore lata old bollywood', top: 'top trending india new', english: 'english pop taylor dua', punjabi: 'punjabi', tamil: 'tamil vijay', telugu: 'telugu', gujarati: 'gujarati garba navratri', bhojpuri: 'bhojpuri', kannada: 'kannada' };
  M.ytSearch = (q) => { const w = q.toLowerCase().split(/\s+/).filter((t) => t.length > 2), hit = []; if (w.length) Object.keys(EN).forEach((k) => Y[k][2].forEach((x, i) => { const s = (Y[k][0] + ' ' + x[1] + ' ' + x[2] + ' ' + EN[k]).toLowerCase(); if (w.some((t) => s.includes(t))) hit.push([k, i, w.filter((t) => s.includes(t)).length]); }));
    return `<button class="yt-s" onclick="MU.ytFind('${jsq(q)}')">${I('b_search', 34)}<span><b>"${esc(q)}" YouTube वर शोधा</b><small>सगळी गाणी YouTube मध्ये उघडतात</small></span>${I('b_chev', 16)}</button>${hit.length ? `<div class="yt-l">${hit.sort((a, b) => b[2] - a[2]).slice(0, 5).map(([k, i]) => row(k, Y[k], Y[k][2][i], i)).join('')}</div>` : ''}`; };
})();

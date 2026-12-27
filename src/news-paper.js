// टिटवी न्यूज — टिटवी साप्ताहिक: घडीचा पेपर, पान १–४, बातमी पान, ई-पेपर (बातमीवर बोट ठेवा), गावचे क्षण (फोटो), आजचा पेपर ऐका
(function () {
  const NW = window.NW; if (!NW) return;
  const { esc, jsq, MR, PH, I, toast, D, V, DATA } = NW;
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const IS = DATA.issue || {};
  const SW = (w, c) => `<svg viewBox="0 0 220 14" width="${w}" height="12" aria-hidden="true" class="np-sw"><path d="M3 10 C 70 1, 150 2, 217 7" stroke="${c || '#b3261e'}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
  const CAM = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z" fill="none" stroke="#1c1915" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="13.2" r="3.6" fill="none" stroke="#1c1915" stroke-width="1.8"/></svg>';
  const STRIP = [['सरपंच', 'p2'], ['पाणी', 'p2'], ['शेती', 'p1'], ['जत्रा', 'p3'], ['शिक्षण', 'p3'], ['मंडी भाव', 'daily'], ['वाचक पत्रे', 'p4']];
  const name = (cls) => `<span class="np-name ${cls || ''}"><span class="a">टिट</span>वी</span>`;
  const strip = (act) => `<div class="np-strip">${STRIP.map(([t, v]) => `<button class="${t === act ? 'on' : ''}" onclick="NW.go('${v}')">${t}</button>`).join('')}<i></i></div>`;
  const mast = (act) => `<div class="np-meta"><span>वर्ष ३ रे • अंक ${IS.no}</span><span class="r">॥ गाव तेथे, बातमी तेथे ॥</span><span>${esc(IS.date)}</span></div>
    <div class="np-mr">${I('ph_birds', 50, 'height:39px')}<div class="np-mid">${name()}${SW(150)}</div><div class="np-side"><b>गावाचा<br>साप्ताहिक</b><small>पाने: ${MR(IS.pages)} • किंमत: मोफत</small><i>वृत्तपत्र</i></div></div>
    <div class="np-tl">तालुका ${esc(IS.place)} • ग्रामीण जनतेचा विश्वास</div>${strip(act)}`;
  const cmast = (pg, act) => `<div class="np-cm">${I('ph_birds', 34, 'height:26px')}${name('sm')}<b>गावाचा<br>साप्ताहिक</b><span>पान ${pg}<br>${esc(IS.date)}</span></div>${strip(act)}`;
  const rib = (t) => `<div class="np-rib">${t}</div>`;
  const redl = (t, r) => `<div class="np-redl"><span>${t}</span><em>${r || ''}</em></div>`;
  const cap = (t) => `<div class="np-cap">${CAM}<span>${esc(t)}</span></div>`;
  const ph = (n, h, c, cls) => `<img class="np-ph ${cls || ''}" src="${PH(n)}" alt="" loading="lazy" style="height:${h}px">${c ? cap(c) : ''}`;
  const para = (t, c2, st) => `<div class="np-p${c2 ? ' c2' : ''}" ${st ? `style="${st}"` : ''}>${t}</div>`;
  const box = (title, inner, red, st) => `<div class="np-box" ${st ? `style="${st}"` : ''}><div class="np-boxh${red ? ' red' : ''}">${title}</div><div class="np-boxb${red ? ' red' : ''}">${inner}</div></div>`;
  const bul = (arr, fs) => `<div class="np-bul" ${fs ? `style="font-size:${fs}px"` : ''}>${arr.map((t) => `<div><i></i><span>${t}</span></div>`).join('')}</div>`;
  const foot = () => `<div class="np-foot"><div>${I('ph_birds', 26, 'height:20px')}<b>टिटवी • गावासाठी, शेतकऱ्यासाठी, प्रत्येकासाठी</b>${I('ph_birds', 26, 'height:20px;transform:scaleX(-1)')}</div><p><span>प्रकाशक: टिटवी, ${esc(IS.place)}</span><span>पुढील अंक: ${esc(IS.next)}</span></p></div>`;
  const sheet = (inner, to, lbl, lift) => `<div class="np-sheet${to ? ' curl' : ''}">${inner}<i class="np-crease"></i>${to ? `<button class="np-curl" aria-label="पान उलटा" onclick="NW.go('${to}')"></button><span class="np-curlt">${lbl || 'पान उलटा →'}</span>` : ''}${lift ? '<i class="np-lift"></i>' : ''}</div>`;
  const dtop = (title, sub, right, back) => `<div class="np-dtop">${NW.rb('b_back', 'मागे', back || 'NW.back()||NW.home()')}<span><b>${title}</b><small>${sub}</small></span>${right || ''}</div>`;
  const thumbs = (cur, extra) => {
    const pg = [['१', 'p1'], ['२', 'p2'], ['३', 'p3'], ['४', 'p4']].map(([p, v], i) => `<button class="${i === cur ? 'on' : ''}" onclick="NW.go('${v}')"><span class="np-th"><i></i><i></i><i></i><i></i><i></i></span><small>पान ${p}</small></button>`).join('');
    return `<div class="np-thumbs">${pg}<button onclick="NW.go('epaper')"><span class="np-th more">ई</span><small>ई-पेपर</small></button><span style="flex:1"></span>${extra || ''}</div>`;
  };
  const listenBtn = () => `<button class="np-lis" onclick="NW.go('listen')">${I('b_playw', 22)}ऐका</button>`;
  NW.np = { name, mast, cmast, rib, redl, cap, ph, para, box, bul, foot, sheet, SW, CAM };

  // ---------- घडी घातलेला पेपर ----------
  V.fold = () => {
    D.foldSeen = NW.today(); NW.save();
    const L = IS.p1.lead, S = IS.p1.sheti;
    return `<div class="nf"><div class="nf-top">${NW.rb('b_back', 'मागे', 'NW.back()||NW.home()')}</div>
      <div class="nf-h"><small>${esc(IS.date.split(',')[0])} • या आठवड्याचा अंक</small><b>सुप्रभात! या आठवड्याचा टिटवी दारात आला</b><span>अंक ${IS.no} • ${MR(IS.pages)} पानं</span></div>
      <div class="nf-mat"></div>
      <button class="nf-paper" onclick="NW.go('p1')" aria-label="घडी उघडा">
        <span class="nf-in"><span class="nf-meta"><span>अंक ${IS.no}</span><span class="r">॥ गाव तेथे, बातमी तेथे ॥</span><span>मोफत</span></span>
        <span class="nf-mr">${I('ph_birds', 34, 'height:26px')}${name('fd')}<b>गावाचा<br>साप्ताहिक</b></span>${SW(110)}
        <span class="nf-strip"><span>सरपंच</span><span>पाणी</span><span>शेती</span><span>जत्रा</span><span>शिक्षण</span><span>मंडी भाव</span></span>
        <span class="nf-h1">${U(L.title.split(';')[0])}</span>
        <span class="nf-row"><img src="${PH(L.photo)}" alt=""><span>टिटवी प्रतिनिधी, ${esc(IS.place)}: ${esc(L.text.slice(0, 110))}…</span></span>
        <span class="nf-row s"><img src="${PH(S.photo)}" alt=""><span><b>${U(S.title)}</b>${U(S.text)}</span></span></span>
        <i class="nf-shade"></i><i class="nf-band"></i></button>
      <div class="nf-btns"><button class="nw-cta light" onclick="NW.go('p1')">${I('n_paper', 28)}घडी उघडा, पेपर वाचा</button><span><button class="nw-ghost dark" onclick="NW.go('listen')">${I('n_audio', 24)}ऐका</button><button class="nw-ghost dark" onclick="NW.go('epaper')">${I('n_epaper', 24)}ई-पेपर</button></span></div></div>`;
  };

  // ---------- पान १ : मुखपृष्ठ ----------
  V.p1 = () => {
    const P = IS.p1, L = P.lead;
    const lead = `${redl(L.kicker, 'गावातील ताज्या घडामोडी')}<button class="np-h" onclick="NW.go('p2')">${U(L.title)}</button><div class="np-sub">${U(L.sub)}</div>${ph(L.photo, 186, L.cap)}${para(`<b>टिटवी प्रतिनिधी, ${esc(IS.place)}:</b> ${U(L.text)}`, 1, 'margin-top:7px')}<button class="np-more" onclick="NW.go('p2')">पुढील पानावर सविस्तर ▸</button>`;
    const side = `<div class="np-flex">${box('आजची ठळक', bul(P.thalak.map(([a, b]) => `<b>${a}:</b> ${b}`)), 0, 'flex:1.25')}${box('हवामान', `<div class="np-c">${I('v_sun', 40)}</div><div class="np-p" style="text-align:center">आजचा अधिकृत अंदाज भारतीय हवामान विभागाकडे.</div><button class="np-more c" onclick="NW.openUrl('https://mausam.imd.gov.in')">IMD चा अंदाज पहा ▸</button>`, 1, 'flex:1')}</div>`;
    const sh = `<div>${rib('शेती')}<button class="np-sh" onclick="NW.go('story')">${U(P.sheti.title)}</button>${ph(P.sheti.photo, 92)}${para(esc(P.sheti.text), 0, 'margin-top:5px')}<div class="np-red">शेती सल्ला: पान ५ वर</div></div>`;
    const ja = `<div onclick="NW.go('p3')">${rib('जत्रा')}<div class="np-sh">${U(P.jatra.title)}</div><div class="np-flex">${para(esc(P.jatra.text), 0, 'flex:1')}<img src="${PH(P.jatra.photo)}" alt="" class="np-temple"></div></div>`;
    const gb = `<div class="np-mt">${rib('गाव बातम्या')}${bul(P.gav.map(([a, b]) => `<b class="r">${a}:</b> ${b}`), 11)}</div>`;
    const tr = (DATA.mandi || []).map((r) => `<tr><td>${r[0]}</td><td>${MR(r[1].toLocaleString('en-IN'))}</td><td>${MR(r[2].toLocaleString('en-IN'))}</td><td>${MR(r[3].toLocaleString('en-IN'))}</td></tr>`).join('');
    const mandi = `<div class="np-mandi"><div class="np-mh"><span>मंडी भाव</span> (कालचे बाजारभाव)</div><table><tr><th>शेतमाल (क्विंटल)</th><th>किमान</th><th>कमाल</th><th>सरासरी</th></tr>${tr}</table><small>* नमुना दर — खरे दर ${esc(IS.place)} बाजार समितीकडून, प्रति क्विंटल ₹</small></div>`;
    const bottom = `<div class="np-flex np-mt"><button class="np-mini" style="flex:1.2" onclick="NW.go('p4')"><b>वाचक पत्र</b><i>“${U(P.letter[0])}”</i><small>— ${U(P.letter[1])}</small></button><button class="np-mini" onclick="NW.go('ads')"><b>जाहिरात</b><span class="np-flex"><span><b>विकणे:</b> ट्रॅक्टर, २०२१ मॉडेल<br><b>नोकरी:</b> शेतमजूर हवा</span>${I('m_tractor', 34)}</span></button></div>`;
    const inner = mast('शेती') + lead + side + `<div class="np-row2">${sh}<i class="np-vr"></i>${ja}</div>` + gb + mandi + bottom + foot();
    return dtop(`टिटवी • पान १ / ${MR(IS.pages)}`, `अंक ${IS.no} • ${esc(IS.place)} आवृत्ती`, NW.rb('n_audio', 'ऐका', "NW.go('listen')", 28) + NW.rb('n_epaper', 'ई-पेपर', "NW.go('epaper')", 26), "NW.back()||NW.home()") + sheet(inner, 'p2') + thumbs(0, listenBtn());
  };
  NW.after.p1 = () => {
    if (D.set.autoRead && !NW._autoRead) { NW._autoRead = 1; const L = IS.p1.lead; NW.say(L.title + '. ' + L.text); }
  };

  // ---------- पान २ : गावखबर ----------
  V.p2 = () => {
    const P = IS.p2, L = P.lead;
    const lead = `${redl('गावखबर', 'पाणी • रस्ता • ग्रामसभा')}<button class="np-h s" onclick="NW.go('story')">${U(L.title)}</button><div class="np-sub">${U(L.sub)}</div>${ph(L.photo, 190, L.cap)}${para(`<b>टिटवी प्रतिनिधी, ${esc(IS.place)}:</b> ${U(L.text)}`, 1, 'margin-top:7px')}<button class="np-more" onclick="NW.go('story')">सविस्तर बातमी वाचा ▸</button>`;
    const col = (r, d, click) => `<div ${click ? `onclick="${click}"` : ''}>${rib(r)}<div class="np-sh">${U(d.title)}</div>${ph(d.photo, 88, d.cap)}${para(esc(d.text), 0, 'margin-top:4px')}</div>`;
    const th = `<div class="np-mt">${rib('ग्रामसभेत मंजूर ठराव')}<div class="np-flex np-mt6"><div style="width:120px;flex-shrink:0">${ph('ph_gp', 96, 'ग्रामपंचायत कार्यालय.')}</div><div style="flex:1;min-width:0">${bul(P.tharav, 11)}</div></div></div>`;
    const b = (t, d, extra) => `<div class="np-box np-pad" style="flex:1"><div class="np-c">${rib(t)}</div><div class="np-sh s">${U(d.title)}</div>${ph(d.photo, 62)}<div class="np-red">${extra}</div></div>`;
    const inner = cmast('२', 'पाणी') + lead + `<div class="np-row2">${col('पाणी', P.pani, "NW.go('story')")}<i class="np-vr"></i>${col('रस्ता', P.rasta)}</div>` + th + `<div class="np-flex np-mt">${b('शेती बातमी', P.sheti, 'शेतकरी सल्ला: पान ५ वर')}${b('शिक्षण', P.shala, esc(P.shala.text))}</div>` + foot();
    return dtop(`टिटवी • पान २ / ${MR(IS.pages)}`, 'गावखबर • पान उलटलं', NW.rb('n_audio', 'ऐका', "NW.go('listen')", 28)) + sheet(inner, 'p3', 'पान ३ →', 1) + thumbs(1, listenBtn());
  };

  // ---------- पान ३ : जत्रा, उत्सव, शाळा, क्रीडा ----------
  V.p3 = () => {
    const P = IS.p3, L = P.lead;
    const lead = `<div class="np-h s">${U(L.title)}</div><div class="np-sub">${U(L.sub)}</div>${ph(L.photo, 200, L.cap)}<div class="np-flex np-mt">${para(`<b>टिटवी प्रतिनिधी, ${esc(IS.place)}:</b> ${U(L.text)}`, 0, 'flex:1.2')}${box('आजची ठळक', bul(P.thalak.map(([a, b]) => `<b>${a}:</b> ${b}`), 10), 0, 'flex:1')}</div>`;
    const col = (r, d) => `<div>${rib(r)}<div class="np-sh">${U(d.title)}</div>${ph(d.photo, 86, d.cap)}</div>`;
    const res = P.nikal.map(([a, b]) => `<div class="np-res"><b>${a}</b><span>${b}</span></div>`).join('');
    const kr = `<div class="np-mt">${rib('क्रीडा')}<div class="np-sh l">${U(P.krida.title)}</div><div class="np-flex"><div style="flex:1.3;min-width:0">${ph(P.krida.photo, 96, P.krida.cap)}${para(esc(P.krida.text), 0, 'margin-top:4px')}</div>${box('क्रीडा निकाल', res, 1, 'flex:1')}</div></div>`;
    const bottom = `<div class="np-flex np-mt"><button class="np-mini" style="flex:1.2" onclick="NW.go('letters')"><b>वाचक पत्र</b><i>“${U(P.letter[0])}”</i><small>— ${U(P.letter[1])}</small></button><button class="np-mini" onclick="NW.go('ads')"><b>जाहिरात</b><span class="np-flex"><span>शालेय व क्रीडा साहित्य मिळेल. बसस्थानकाजवळ.</span>${I('m_trophy', 34)}</span></button></div>`;
    const inner = cmast('३', 'जत्रा') + lead + `<div class="np-row2">${col('उत्सव', P.utsav)}<i class="np-vr"></i>${col('शाळा', P.shala)}</div>` + kr + bottom + foot();
    return dtop(`टिटवी • पान ३ / ${MR(IS.pages)}`, 'जत्रा • उत्सव • शाळा • क्रीडा', NW.rb('n_audio', 'ऐका', "NW.go('listen')", 28)) + sheet(inner, 'p4', 'पान ४ →') + thumbs(2, listenBtn());
  };

  // ---------- पान ४ : वाचक पत्रे, जाहिरात, शोक संदेश, सूचना ----------
  V.p4 = () => {
    const P = IS.p4;
    const hd = (t, ic) => `<div class="np-hd">${I(ic, 28)}${rib(t)}</div>`;
    const letters = P.letters.map(([t, w, n]) => `<div class="np-let"><div><b class="q">“</b><span>${esc(t)}</span></div><p><b>— ${esc(w)}</b><span>पत्र क्र. ${n}</span></p></div>`).join('');
    const vp = `<div class="np-box np-pad">${hd('वाचक पत्रे', 'n_letter')}${letters}<div class="np-tip">${I('b_edit', 18)}<span>वाचकांनी आपली पत्रं १५० शब्दांत पाठवावीत. निवडक पत्रं प्रसिद्ध केली जातील. — संपादक</span></div><button class="np-more" onclick="NW.go('letters')">पत्र लिहा ▸</button></div>`;
    const ads = `<div class="np-box np-pad np-mt">${hd('जाहिरात', 'n_job')}<div class="np-g2">${P.ads.map(([ic, t, d], i) => `<div class="np-ad"><div>${I(ic, 40)}<b class="${i > 1 ? 'r' : ''}">${t}</b></div><p>${d}</p><button onclick="NW.go('ads')">${I('m_phone', 16)}संपर्क करा</button></div>`).join('')}</div></div>`;
    const s = P.shok;
    const shok = `<div class="np-box np-pad np-mt">${hd('शोक संदेश', 'm_diya')}<div class="np-shok"><img src="${PH(s.photo)}" alt=""><div><b class="r">दुःखद निधन</b><small>आमचे गावचे ज्येष्ठ नागरिक</small><b>${U(s.name)}</b><small>(वय ${s.age} वर्षे)</small><p>${U(s.text)}</p><b class="s">${esc(s.from)}</b></div></div><button class="np-more l" onclick="NW.go('greet')">${I('m_diya', 18)}श्रद्धांजली वाहा ▸</button></div>`;
    const su = `<div class="np-box np-pad np-mt">${hd('सूचना', 'b_bell')}${bul(P.suchana.map(([a, b, c]) => `<b class="r">${a}:</b> ${b} <i>— ${c}</i>`), 11)}</div>`;
    const ctas = `<div class="np-flex np-mt"><button class="nw-cta sm" onclick="NW.go('ads')">${I('b_plus', 22)}जाहिरात द्या</button><button class="nw-ghost sm" onclick="NW.go('reporter')">${I('n_press', 24)}बातमी पाठवा</button></div>`;
    const inner = cmast('४', 'वाचक पत्रे') + '<div style="height:10px"></div>' + vp + ads + shok + su + ctas + foot();
    return dtop(`टिटवी • पान ४ / ${MR(IS.pages)}`, 'वाचक पत्रे • जाहिरात • शोक संदेश • सूचना', '') + sheet(inner) + thumbs(3);
  };

  // ---------- बातमी पान ----------
  const wrapWords = (t) => {
    const keys = Object.keys(DATA.dict || {});
    return esc(t).split(/(\s+)/).map((tok) => {
      const w = tok.replace(/[.,:;!?“”"()]/g, '');
      const k = keys.find((key) => w === key || (key.length >= 4 && w.startsWith(key)));
      return k ? tok.replace(w, `<button class="np-w" onclick="NW.word('${jsq(k)}')">${w}</button>`) : tok;
    }).join('');
  };
  NW.word = (k) => NW.sheet(esc(k), `<div class="nw-trow">${I('n_dict', 44)}<span class="nw-big">${esc(DATA.dict[k] || '')}</span></div><button class="nw-ghost" onclick="NW.say('${jsq(k)}. ${jsq(DATA.dict[k] || '')}')">${I('n_audio', 24)}ऐका</button>`, 'शब्दार्थ');
  V.story = () => {
    const s = IS.story;
    const saved = D.saved.includes('story');
    const drop = `<span class="np-drop">${esc(s.paras[0].slice(0, 2))}</span>`;
    const glance = `<div class="np-gl"><div class="np-glh">${I('b_check', 18)}<b>पाणीपुरवठा: एका नजरेत</b><small>प्रस्तावित</small></div><div class="np-g3">${s.glance.map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div></div>`;
    const art = `<div class="ns">${cmast('२', 'पाणी')}<span class="np-kick">${esc(s.kicker)}</span><div class="np-h st">${U(s.title)}</div><div class="np-c">${SW(200, '#1c1915')}</div><div class="np-sub l">${U(s.sub)}</div>
      <div class="np-by"><span>${esc(s.by)}</span><span>${esc(s.date)}</span><span>${I('b_clock', 16)}वाचन: ${s.min} मिनिटं</span></div>
      <div class="np-mt">${ph(s.photo, 200, s.cap)}</div><div class="np-r">${NW.ok()}</div>
      <div class="ns-p">${drop}${wrapWords(s.paras[0].slice(2))}</div><div class="ns-p">${wrapWords(s.paras[1])}</div>
      <div class="ns-hint">${I('n_dict', 20)}अधोरेखित शब्दावर बोट ठेवा — अर्थ लगेच</div>
      <div class="ns-dec"><b>ग्रामसभेत काय निर्णय झाले?</b>${bul(s.decisions, 13)}</div>
      <b class="ns-h">पुढील पाऊल काय?</b><div class="ns-p s">${wrapWords(s.next)}</div>${glance}
      <div class="ns-tags">${s.tags.map((x) => `<span>#${esc(x)}</span>`).join('')}</div>
      <button class="ns-next" onclick="NW.go('p3')">▸ पुढील बातमी: खंडोबा जत्रेत भाविकांची गर्दी (पान ३)</button></div>`;
    const acts = [['chat', 'व्हॉट्सॲपवर पाठवा', 'NW.shareStory()'], ['b_share', 'शेअर', 'NW.shareStory()'], ['n_audio', 'ऐका', 'NW.readStory()'], ['m_trim', 'कात्रण', 'NW.clipStory()'], ['bmk', saved ? 'सेव्ह केली' : 'सेव्ह', 'NW.saveStory()']];
    return NW.head('बातमी', `टिटवी • पान २`, '', NW.rb('n_audio', 'ऐका', 'NW.readStory()', 26)) + art + `<div class="ns-bar">${acts.map(([ic, l, on]) => `<button onclick="${on}">${I(ic, 28)}<span>${l}</span></button>`).join('')}</div>`;
  };
  const storyText = () => { const s = IS.story; return `${s.title}\n${s.sub}\n\n${s.paras.join('\n\n')}\n\n— टिटवी साप्ताहिक, अंक ${IS.no}`; };
  NW.shareStory = () => NW.share(storyText());
  NW.readStory = () => { if (NW.T.on) { NW.hush(); toast('थांबवलं'); return; } const s = IS.story; NW.say(s.title + '. ' + s.paras.join(' ') + ' ' + s.next) && toast('ऐका… पुन्हा दाबलं की थांबेल'); };
  NW.clipStory = () => { if (D.clips.some((c) => c.ref === 'story')) { toast('हे कात्रण आधीच आहे'); return; } D.clips.unshift({ id: 'c' + Date.now(), ref: 'story', title: IS.story.title, src: `टिटवी • अंक ${IS.no}`, tag: 'गाव', photo: IS.story.photo, at: Date.now() }); NW.save(); toast('कात्रणांत ठेवलं'); };
  NW.saveStory = () => { const i = D.saved.indexOf('story'); if (i >= 0) D.saved.splice(i, 1); else D.saved.push('story'); NW.save(); NW.render(); toast(i >= 0 ? 'सेव्हमधून काढलं' : 'सेव्ह केली'); };

  // ---------- ई-पेपर: पान फोटोसारखं, बातमीवर बोट ठेवा ----------
  const EP = { w: 390, h: 1472, hs: [[10, 158, 370, 429, 'मुख्य बातमी', 'p2'], [10, 740, 174, 221, 'शेती बातमी', 'story'], [206, 740, 174, 221, 'जत्रा बातमी', 'p3'], [10, 1078, 370, 193, 'मंडी भाव', 'daily']] };
  NW.S.epz = 1;
  V.epaper = () => {
    const W = Math.round(330 * NW.S.epz), sc = W / EP.w, H = Math.round(EP.h * sc);
    const hs = EP.hs.map(([x, y, w, h, l, to], i) => `<button class="ne-hs${i ? '' : ' on'}" aria-label="${l}" onclick="NW.go('${to}')" style="left:${Math.round(x * sc)}px;top:${Math.round(y * sc)}px;width:${Math.round(w * sc)}px;height:${Math.round(h * sc)}px"></button>`).join('');
    const [x0, y0, , h0] = EP.hs[0];
    const tip = `<button class="ne-tip" onclick="NW.go('p2')" style="left:${Math.round(x0 * sc + 18)}px;top:${Math.round(y0 * sc + h0 * sc * 0.42)}px">${I('n_dict', 24)}बातमीवर बोट ठेवा — मोठी वाचा</button>`;
    const pgs = Array.from({ length: IS.pages }, (_, i) => `<button class="${i ? '' : 'on'}${i > 3 ? ' dim' : ''}" onclick="${i === 0 ? '' : i < 4 ? `NW.go('p${i + 1}')` : "NW.toast('हे पान पुढच्या आवृत्तीत')"}"><span class="np-th"><i></i><i></i><i></i><i></i><i></i></span><small>${MR(i + 1)}</small></button>`).join('');
    return `<div class="np-dtop">${NW.rb('b_back', 'मागे', 'NW.back()||NW.home()')}<span class="ne-url">${I('lock', 18)}<span><b>टिटवी ई-पेपर • अंक ${IS.no}</b><small>पान १ / ${MR(IS.pages)} • ${esc(IS.date)}</small></span></span>${NW.rb('b_share', 'पान शेअर', 'NW.shareEp()', 22)}</div>
      <div class="ne-box"><div class="ne-pg" style="width:${W}px;height:${H}px"><img src="${PH('ep_p1')}" alt="टिटवी अंक ${IS.no}, पान १" style="width:${W}px;height:${H}px">${hs}${tip}</div></div>
      <div class="ne-zoom"><button aria-label="मोठं करा" onclick="NW.S.epz=Math.min(2.2,NW.S.epz+0.3);NW.render()">+</button><button aria-label="लहान करा" onclick="NW.S.epz=Math.max(1,NW.S.epz-0.3);NW.render()">−</button></div>
      <div class="np-thumbs ne">${pgs}</div>`;
  };
  NW.shareEp = async () => {
    try {
      const r = await fetch(PH('ep_p1')); const b = await r.blob(); const f = new File([b], `titvi-${IS.no}-p1.webp`, { type: b.type || 'image/webp' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'टिटवी — पान १' }); return; }
    } catch (e) {}
    NW.share(`टिटवी साप्ताहिक, अंक ${IS.no} — ${IS.p1.lead.title}`);
  };

  // ---------- गावचे क्षण (फोटो पान) ----------
  V.photos = () => {
    const P = DATA.photos, w = P.week, liked = !!D.likes.week;
    const mine = D.myPhotos.map((p) => `<div class="nph-c"><img data-nwimg="${esc(p.mediaId)}" src="${PH('l_photo')}" alt=""><b>${esc(p.cap || 'माझा फोटो')}</b><small>${I('b_clock', 14)}संपादकाकडे पाठवला</small><button class="nw-x" aria-label="काढा" onclick="NW.delPhoto('${jsq(p.id)}')">${I('b_close', 16)}</button></div>`).join('');
    return NW.head('गावचे क्षण', 'फोटो पान • वाचकांनी पाठवलेले फोटो', 'l_photo', NW.rb('b_share', 'शेअर', `NW.share('टिटवी — गावचे क्षण: ${jsq(w.title)}')`)) +
      `<div class="nph"><div class="np-box np-pad"><div class="nph-wh"><span>आठवड्याचा फोटो</span><small>विषय: पाऊस</small></div><img class="np-ph" src="${PH(w.photo)}" alt="" style="height:200px"><b class="nph-t">${U(w.title)}</b><p class="nph-q">“${esc(w.quote)}”</p><div class="nph-by">${I('l_photo', 24)}<span><b>छाया:</b> ${esc(w.by)}</span><button class="nw-sbtn${liked ? ' on' : ''}" onclick="NW.D.likes.week=!NW.D.likes.week;NW.save();NW.render()">${I('b_heart', 18)}आवडला • ${MR(w.likes + (liked ? 1 : 0))}</button></div></div>
      <div class="nph-comp">${I('l_photo', 46)}<span><small>फोटो स्पर्धा • पुढचा अंक</small><b>विषय: “${esc(P.contest)}”</b><em>शेवटची तारीख: शनिवार • निवडक फोटो छापले जातील</em></span></div>
      ${mine ? `<div class="nw-lbl">माझे पाठवलेले फोटो</div><div class="nph-g">${mine}</div>` : ''}
      <div class="nw-lbl">या आठवड्याचे फोटो</div><div class="nph-g">${P.grid.map(([n, a, b]) => `<div class="nph-c"><img src="${PH(n)}" alt="" loading="lazy"><b>${esc(a)}</b><small>${CAM}छाया: ${esc(b)}</small></div>`).join('')}</div>
      <div class="nw-note">${I('m_shield', 26)}<span>मुलांचे फोटो पालकांच्या परवानगीनेच • दुसऱ्याचा फोटो विचारूनच • अपघात-हिंसेचे फोटो नकोत • फोटो तुमचाच हवा</span></div></div>
      <input type="file" id="nwPhotoIn" accept="image/*" hidden onchange="NW.addPhoto(this)">` + NW.bar(NW.cta('तुमचा फोटो पाठवा', 'l_photo', "document.getElementById('nwPhotoIn').click()"));
  };
  NW.hydrate = () => {
    document.querySelectorAll('#mainView img[data-nwimg]:not([data-ok])').forEach(async (im) => { im.dataset.ok = '1'; if (!window.TitviMedia) return; const u = await window.TitviMedia.url(im.dataset.nwimg); if (u) im.src = u; });
  };
  NW.after.photos = NW.hydrate;
  NW.addPhoto = async (inp) => {
    const f = inp.files && inp.files[0]; inp.value = ''; if (!f) return;
    if (!window.TitviMedia) { toast('फोटो जतन करता आला नाही'); return; }
    NW.sheet('फोटोबद्दल दोन शब्द', `<label class="nw-fl">फोटोचं नाव<input id="nwPhCap" class="nw-in" maxlength="40" placeholder="उदा. माझं हिरवंगार शेत"></label><label class="nw-ck"><input type="checkbox" id="nwPhOk"> फोटो मी काढला आहे आणि फोटोतील लोकांची परवानगी घेतली आहे</label><button class="nw-cta" id="nwPhSend">${I('g_send', 22)}संपादकाकडे पाठवा</button>`);
    document.getElementById('nwPhSend').onclick = async () => {
      if (!document.getElementById('nwPhOk').checked) { toast('आधी खूण करा'); return; }
      const cap = (document.getElementById('nwPhCap').value || '').trim();
      try { const id = await window.TitviMedia.put(f); D.myPhotos.unshift({ id: 'p' + Date.now(), mediaId: id, cap, at: Date.now() }); NW.save(); NW.closeSheet(); toast('फोटो संपादकाकडे पाठवला'); NW.render(); } catch (e) { toast('फोटो जतन करता आला नाही'); }
    };
  };
  NW.delPhoto = (id) => { const p = D.myPhotos.find((x) => x.id === id); if (p && window.TitviMedia) window.TitviMedia.del(p.mediaId).catch(() => {}); D.myPhotos = D.myPhotos.filter((x) => x.id !== id); NW.save(); NW.render(); };

  // ---------- आजचा पेपर ऐका ----------
  const STORIES = () => [IS.p1.lead, { title: IS.p1.sheti.title, text: IS.p1.sheti.text }, { title: IS.p1.jatra.title, text: IS.p1.jatra.text }, IS.p2.lead, IS.p2.pani, IS.p2.rasta, IS.p3.lead, IS.p3.krida, { title: 'सूचना', text: IS.p4.suchana.map((s) => s[0] + ': ' + s[1]).join(' ') }];
  const LS = (NW.LS = { i: 0, play: false, rate: 1, sleep: 0, timer: null });
  const dur = (t) => { const s = Math.round(t.length / 13); return MR(Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')); };
  NW.lPlay = () => {
    if (LS.play) { LS.play = false; NW.hush(); NW.render(); return; }
    const st = STORIES(); LS.play = true; NW.T.rate = LS.rate;
    const go = () => { if (!LS.play) return; const s = st[LS.i]; if (!s) { LS.play = false; LS.i = 0; NW.render(); return; } NW.render(); if (!NW.say(s.title + '. ' + (s.text || ''), { rate: LS.rate, onend: () => { if (LS.play) { LS.i++; go(); } } })) { LS.play = false; NW.render(); } };
    go();
  };
  NW.lJump = (d) => { const n = STORIES().length; LS.i = Math.max(0, Math.min(n - 1, LS.i + d)); if (LS.play) { LS.play = false; NW.hush(); NW.lPlay(); } else NW.render(); };
  NW.lAt = (i) => { LS.i = i; if (LS.play) { LS.play = false; NW.hush(); } NW.lPlay(); };
  NW.lRate = () => { const r = [1, 1.2, 1.5, 0.8]; LS.rate = r[(r.indexOf(LS.rate) + 1) % r.length]; NW.render(); };
  NW.lSleep = () => { const o = [0, 15, 30, 60]; LS.sleep = o[(o.indexOf(LS.sleep) + 1) % o.length]; clearTimeout(LS.timer); if (LS.sleep) LS.timer = setTimeout(() => { LS.play = false; NW.hush(); NW.render(); toast('झोपेचा टायमर: ऐकणं थांबवलं'); }, LS.sleep * 60000); NW.render(); };
  NW.lVoice = () => {
    const vs = NW.voices();
    NW.sheet('आवाज निवडा', vs.length ? `<div class="nw-menu">${vs.map((v) => `<button class="nw-mi" onclick="NW.T.voice='${jsq(v.name)}';NW.closeSheet();NW.render()">${I('mic', 30)}<span><b>${U(v.name)}</b><small>${esc(v.lang)}</small></span>${NW.T.voice === v.name ? I('b_check', 20) : ''}</button>`).join('')}</div>` : NW.empty('mic', 'मराठी/हिंदी आवाज सापडला नाही', 'फोनच्या Settings › Text-to-speech मध्ये मराठी आवाज डाउनलोड करा'));
  };
  V.listen = () => {
    const st = STORIES(), s = st[LS.i];
    const art = `<div class="nl-art"><div class="nl-m"><i></i>${name('lg')}<i></i><small>ऐकायचा अंक • ${esc(IS.date.split(', ')[1] || IS.date)}</small></div><img src="${PH(s.photo || IS.p1.lead.photo)}" alt="">${I('n_audio', 54, 'position:absolute;right:14px;top:96px')}</div>`;
    const prog = `<div class="nl-pr"><i style="width:${Math.round(((LS.i + (LS.play ? 0.5 : 0)) / st.length) * 100)}%"></i></div><div class="nl-pt"><span>बातमी ${MR(LS.i + 1)} / ${MR(st.length)}</span><span>सुमारे ${dur(s.text || '')} मिनिटं</span></div>`;
    const ctrl = `<div class="nl-c">${NW.rb('b_back', 'मागची बातमी', 'NW.lJump(-1)', 26)}<button class="nl-play" aria-label="${LS.play ? 'थांबवा' : 'ऐका'}" onclick="NW.lPlay()">${I(LS.play ? 'b_pausew' : 'b_playw', 44)}</button><button class="nw-rb" aria-label="पुढची बातमी" onclick="NW.lJump(1)">${I('b_back', 26, 'transform:scaleX(-1)')}</button></div>`;
    const opt = `<div class="nl-o">${NW.chip(null, MR(LS.rate) + '×', false, 'NW.lRate()')}${NW.chip('m_sleep', LS.sleep ? MR(LS.sleep) + ' मिनिटांनी बंद' : 'झोप टायमर', !!LS.sleep, 'NW.lSleep()')}${NW.chip('mic', 'आवाज', false, 'NW.lVoice()')}</div>`;
    const list = `<div class="nw-card nl-l"><div class="nw-trow"><b>या अंकातल्या बातम्या</b><small>${MR(st.length)} बातम्या</small></div>${st.map((x, i) => `<button class="${i === LS.i ? 'on' : ''}" onclick="NW.lAt(${i})"><b>${MR(i + 1)}</b><span>${U(x.title)}</span><small>${dur(x.text || '')}</small></button>`).join('')}</div>`;
    return NW.head('आजचा पेपर ऐका', 'चहा घेताना, शेतात जाताना', '', '') + art + `<div class="nl-tt"><b>${U(s.title)}</b><small>टिटवी साप्ताहिक • अंक ${IS.no}</small></div>` + prog + ctrl + opt + list;
  };
})();

// टिटवी न्यूज — छोट्या जाहिराती, शुभेच्छा, तुम्हीही पत्रकार, रोजचं पान, कोडी, वाचकांची पत्रं, जुने अंक, बालगाथा, सरकारी बातमीपत्र, घरपोच पेपर, कात्रणं, खरं की खोटं
(function () {
  const NW = window.NW; if (!NW) return;
  const { esc, jsq, MR, PH, I, toast, D, V, DATA, today, ymd, MONTHS, WDS } = NW;
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const IS = DATA.issue || {};
  const val = (id) => ((document.getElementById(id) || {}).value || '').trim();
  const mhead = (t, s) => `<div class="nw-mh"><b>${t}</b><small>${s}</small></div>`;
  const when = (at) => { const d = new Date(at); return `${MR(d.getDate())} ${MONTHS[d.getMonth()]}`; };
  const tel = (p) => (p ? `<a class="nw-call" href="tel:${esc(p.replace(/[^0-9+]/g, ''))}">${I('m_phone', 16)}फोन करा</a>` : `<span class="nw-call off">${I('m_phone', 16)}संपर्क: टिटवी कार्यालय</span>`);

  // ---------- छोट्या जाहिराती ----------
  NW.S.adc = '';
  const CATS = [['n_job', 'नोकरी'], ['n_house', 'जमीन-घर'], ['n_car', 'गाडी'], ['m_tractor', 'अवजारं'], ['n_rings', 'वधू-वर'], ['b_search', 'हरवलं-सापडलं']];
  V.ads = () => {
    const all = D.myAds.map((a) => Object.assign({ mine: 1 }, a)).concat(DATA.ads);
    const list = all.filter((a) => !NW.S.adc || a.cat === NW.S.adc);
    const cats = CATS.map(([ic, c]) => `<button class="nw-cat${NW.S.adc === c ? ' on' : ''}" onclick="NW.S.adc=NW.S.adc==='${c}'?'':'${c}';NW.render()">${I(ic, 40)}<span>${c}</span><em>${MR(all.filter((a) => a.cat === c).length)}</em></button>`).join('');
    const groups = {};
    list.forEach((a) => { (groups[a.cat] = groups[a.cat] || []).push(a); });
    const ad = (a) => `<div class="nw-ad${a.dbl ? ' dbl' : ''}${a.big ? ' big' : ''}">${a.big ? I(a.ic || 'n_rings', 40) : ''}<p><b>${U(a.lead)}</b> ${U(a.text)} <i>${esc(a.place)}.</i></p>${a.mine ? `<small class="nw-st">${I('b_clock', 14)}तपासणीनंतर छापली जाईल • ${when(a.at)}</small>` : ''}${tel(a.phone)}</div>`;
    const body = Object.keys(groups).map((c) => `<div class="nw-band">${I((CATS.find((x) => x[1] === c) || ['n_job'])[0], 22)}<b>${esc(c)}</b></div><div class="nw-g2">${groups[c].map(ad).join('')}</div>`).join('') || NW.empty('n_job', 'या प्रकारात जाहिरात नाही', 'तुमची पहिली जाहिरात द्या');
    const safe = `<div class="nw-note">${I('m_shield', 26)}<span><b>सावध राहा:</b> वस्तू पाहिल्याशिवाय पैसे आधी पाठवू नका. संशयास्पद जाहिरात टिटवीला कळवा.</span></div>`;
    return NW.head('छोट्या जाहिराती', 'टिटवी • पान ४', '', '') + mhead('छोट्या जाहिराती', `आजच्या ${MR(all.length)} जाहिराती • गावातल्या गावात`) + `<div class="nw-cats">${cats}</div>` + body + safe + NW.bar(NW.cta('जाहिरात द्या — पहिल्या ३ ओळी मोफत', 'b_plus', 'NW.newAd()'));
  };
  NW.newAd = () => NW.sheet('जाहिरात द्या', `<label class="nw-fl">प्रकार<select id="nwAc" class="nw-in">${CATS.map(([, c]) => `<option>${c}</option>`).join('')}</select></label><label class="nw-fl">थोडक्यात शीर्षक<input id="nwAl" class="nw-in" maxlength="40" placeholder="उदा. ट्रॅक्टर विकणे —"></label><label class="nw-fl">माहिती (३ ओळी)<textarea id="nwAt" class="nw-in" rows="3" maxlength="160" placeholder="काय, किती, कसं…"></textarea></label><label class="nw-fl">गाव<input id="nwAp" class="nw-in" maxlength="30" placeholder="उदा. अडावद"></label><label class="nw-fl">फोन (ऐच्छिक)<input id="nwAf" class="nw-in" type="tel" maxlength="14"></label><div class="nw-hint">संपादक तपासून पुढच्या अंकात छापतील. फसवणुकीच्या जाहिराती छापल्या जात नाहीत.</div><button class="nw-cta" onclick="NW.saveAd()">${I('g_send', 22)}जाहिरात पाठवा</button>`);
  NW.saveAd = () => {
    const cat = val('nwAc'), lead = val('nwAl'), text = val('nwAt');
    if (!lead || !text) { toast('शीर्षक आणि माहिती लिहा'); return; }
    D.myAds.unshift({ cat, ic: (CATS.find((x) => x[1] === cat) || ['n_job'])[0], lead: /—$/.test(lead) ? lead : lead + ' —', text, place: val('nwAp') || IS.place, phone: val('nwAf'), at: Date.now() });
    NW.save(); NW.closeSheet(); toast('जाहिरात संपादकाकडे पाठवली'); NW.render();
  };

  // ---------- शुभेच्छा व श्रद्धांजली ----------
  NW.S.gt = '';
  V.greet = () => {
    const types = ['वाढदिवस', 'लग्नाचा वाढदिवस', 'अभिनंदन', 'श्रद्धांजली'];
    const all = D.myGreet.map((g) => Object.assign({ mine: 1 }, g)).concat(DATA.greetings);
    const list = all.filter((g) => !NW.S.gt || g.type === NW.S.gt);
    const card = (g) => {
      if (g.type === 'श्रद्धांजली') return `<div class="nw-rip"><div class="nw-riph">भावपूर्ण श्रद्धांजली</div><div class="nw-ripb">${g.av ? `<img src="${PH(g.av)}" alt="" class="gray">` : I('m_diya', 60)}<span><b>${U(g.name)}</b><small>${esc(g.sub || '')}</small><p>${U(g.msg)}</p><em>${esc(g.from || '')}</em></span></div>${g.mine ? `<small class="nw-st">${I('b_clock', 14)}पुढच्या अंकात छापली जाईल</small>` : ''}</div>`;
      const n = (g.n || 0) + (D.likes[g.id] ? 1 : 0);
      return `<div class="nw-gr"><div class="nw-grh">${I(g.ic || 'n_cake', 36)}<b>${g.type === 'अभिनंदन' ? 'हार्दिक अभिनंदन' : g.type === 'लग्नाचा वाढदिवस' ? 'लग्नाच्या वाढदिवसाच्या शुभेच्छा' : 'वाढदिवसाच्या हार्दिक शुभेच्छा'}</b>${I(g.ic || 'n_cake', 36)}</div>${g.av ? `<img src="${PH(g.av)}" alt="" class="nw-grp">` : ''}<b class="nw-grn">${U(g.name)}</b><small>${esc(g.sub || '')}</small><p>${U(g.msg)}</p>${g.from ? `<div class="nw-grf"><b>शुभेच्छुक:</b> ${esc(g.from)}</div>` : ''}${g.mine ? `<small class="nw-st">${I('b_clock', 14)}पुढच्या अंकात छापली जाईल</small>` : `<button class="nw-sbtn${D.likes[g.id] ? ' on' : ''}" onclick="NW.D.likes['${jsq(g.id)}']=!NW.D.likes['${jsq(g.id)}'];NW.save();NW.render()">${I('b_heart', 18)}${D.likes[g.id] ? 'शुभेच्छा दिल्या' : 'शुभेच्छा द्या'} • ${MR(n)}</button>`}</div>`;
    };
    const s = IS.p4 && IS.p4.shok;
    const rip = !NW.S.gt || NW.S.gt === 'श्रद्धांजली' ? card({ type: 'श्रद्धांजली', av: s.photo, name: s.name, sub: `वय ${s.age} वर्षे`, msg: s.text, from: s.from }) : '';
    return NW.head('शुभेच्छा व श्रद्धांजली', 'टिटवी • पान ४', '', '') + mhead('शुभेच्छा', 'वाढदिवस • अभिनंदन • श्रद्धांजली') + `<div class="nw-chips">${NW.chip(null, 'सर्व', !NW.S.gt, "NW.S.gt='';NW.render()")}${types.map((t, i) => NW.chip(['n_cake', 'n_rings', 'm_trophy', 'm_diya'][i], t, NW.S.gt === t, `NW.S.gt='${t}';NW.render()`)).join('')}</div>` + list.filter((g) => g.type !== 'श्रद्धांजली' || g.mine).map(card).join('') + rip + NW.bar(NW.cta('शुभेच्छा / श्रद्धांजली छापा', 'b_edit', 'NW.newGreet()'));
  };
  NW.newGreet = () => NW.sheet('शुभेच्छा छापा', `<label class="nw-fl">प्रकार<select id="nwGt" class="nw-in"><option>वाढदिवस</option><option>लग्नाचा वाढदिवस</option><option>अभिनंदन</option><option>श्रद्धांजली</option></select></label><label class="nw-fl">कोणासाठी (नाव)<input id="nwGn" class="nw-in" maxlength="40"></label><label class="nw-fl">थोडक्यात (उदा. ५ वा वाढदिवस)<input id="nwGs" class="nw-in" maxlength="40"></label><label class="nw-fl">संदेश<textarea id="nwGm" class="nw-in" rows="3" maxlength="160"></textarea></label><label class="nw-fl">कोणाकडून<input id="nwGf" class="nw-in" maxlength="50"></label><div class="nw-hint">मुलांचे फोटो पालकांच्या परवानगीनेच. संपादक पुढच्या अंकात छापतील.</div><button class="nw-cta" onclick="NW.saveGreet()">${I('g_send', 22)}पाठवा</button>`);
  NW.saveGreet = () => {
    const type = val('nwGt'), name = val('nwGn'), msg = val('nwGm');
    if (!name || !msg) { toast('नाव आणि संदेश लिहा'); return; }
    D.myGreet.unshift({ id: 'mg' + Date.now(), type, ic: { 'वाढदिवस': 'n_cake', 'लग्नाचा वाढदिवस': 'n_rings', 'अभिनंदन': 'm_trophy', 'श्रद्धांजली': 'm_diya' }[type], name, sub: val('nwGs'), msg, from: val('nwGf'), at: Date.now() });
    NW.save(); NW.closeSheet(); toast('संपादकाकडे पाठवलं'); NW.render();
  };

  // ---------- तुम्हीही पत्रकार ----------
  NW.S.rep = { photos: [], src: 'स्वतः पाहिलं' };
  V.reporter = () => {
    const R = NW.S.rep;
    const phs = R.photos.map((p, i) => `<span class="nw-rph"><img data-nwimg="${esc(p)}" src="${PH('l_photo')}" alt=""><button aria-label="काढा" onclick="NW.S.rep.photos.splice(${i},1);NW.render()">${I('b_close', 14)}</button></span>`).join('');
    const seg = ['स्वतः पाहिलं', 'कोणी सांगितलं', 'सूचना फलक'].map((t) => `<button class="${R.src === t ? 'on' : ''}" onclick="NW.S.rep.src='${t}';NW.keepRep();NW.render()">${t}</button>`).join('');
    const form = `<div class="nw-card"><div class="nw-rphs">${phs}${R.photos.length < 3 ? `<button class="nw-rph add" onclick="document.getElementById('nwRepIn').click()">${I('l_photo', 30)}<span>फोटो</span></button>` : ''}</div>
      <label class="nw-fl">बातमीचं शीर्षक<input id="nwRt" class="nw-in" maxlength="70" value="${esc(R.t || '')}" placeholder="उदा. मुख्य रस्त्यावरचा खड्डा अखेर बुजवला"></label>
      <label class="nw-fl">काय घडलं? (थोडक्यात)<textarea id="nwRx" class="nw-in" rows="4" maxlength="600" placeholder="कुठे, कधी, कोणासोबत…">${esc(R.x || '')}</textarea></label>
      <div class="nw-f2"><label class="nw-fl">कुठे?<input id="nwRw" class="nw-in" maxlength="40" value="${esc(R.w || '')}" placeholder="गाव/जागा"></label><label class="nw-fl">कधी?<input id="nwRd" class="nw-in" maxlength="30" value="${esc(R.d || '')}" placeholder="आज सकाळी"></label></div>
      <div class="nw-fl">तुम्हाला कसं कळलं?<div class="nw-seg">${seg}</div></div>
      <label class="nw-ck"><input type="checkbox" id="nwRok"> फोटोतील लोकांची परवानगी घेतली आहे; ही बातमी खरी आहे</label></div>
      <input type="file" id="nwRepIn" accept="image/*" hidden onchange="NW.repPhoto(this)">`;
    const st = (s) => { const k = { 'पाठवली': 1, 'तपासणी': 2, 'छापली': 3 }[s.status] || 1; return `<div class="nw-rs"><div class="nw-trow"><b>${esc(s.t)}</b><small>${when(s.at)}</small></div><div class="nw-steps">${['पाठवली', 'तपासणी', 'छापली'].map((x, i) => `<span class="${i < k ? 'd' : i === k ? 'a' : ''}"><i></i>${x}</span>`).join('')}</div><small class="nw-hint">संपादक बातमी तपासतील. छापली की इथे दिसेल.</small></div>`; };
    const mine = `<div class="nw-card"><div class="nw-trow">${I('n_press', 32)}<b>माझ्या बातम्या</b>${NW.tag(MR(D.myNews.length) + ' पाठवल्या')}</div>${D.myNews.length ? D.myNews.map(st).join('') : '<div class="nw-hint">अजून बातमी पाठवली नाही. पाठवल्यावर “पाठवली → तपासणी → छापली” असा प्रवास इथे दिसेल.</div>'}</div>`;
    const rules = `<div class="nw-note">${I('m_shield', 26)}<span>अफवा नको • मुलांचे फोटो पालकांच्या परवानगीनेच • अपघात-हिंसेचे भीतीदायक फोटो नकोत • प्रत्येक बातमी संपादक तपासतात</span></div>`;
    return NW.head('तुम्हीही पत्रकार', 'गावात काय घडलं? टिटवीला कळवा', 'n_press') + form + mine + rules + NW.bar(NW.cta('संपादकाकडे पाठवा', 'g_send', 'NW.sendNews()'));
  };
  NW.after.reporter = NW.hydrate;
  NW.keepRep = () => { const R = NW.S.rep; R.t = val('nwRt'); R.x = val('nwRx'); R.w = val('nwRw'); R.d = val('nwRd'); };
  NW.repPhoto = async (inp) => {
    const f = inp.files && inp.files[0]; inp.value = ''; if (!f || !window.TitviMedia) return;
    NW.keepRep(); try { NW.S.rep.photos.push(await window.TitviMedia.put(f)); } catch (e) { toast('फोटो जोडता आला नाही'); } NW.render();
  };
  NW.sendNews = () => {
    NW.keepRep(); const R = NW.S.rep;
    if (!R.t || !R.x) { toast('शीर्षक आणि काय घडलं ते लिहा'); return; }
    if (!document.getElementById('nwRok').checked) { toast('आधी खूण करा'); return; }
    D.myNews.unshift({ t: R.t, x: R.x, w: R.w, d: R.d, src: R.src, photos: R.photos.slice(), status: 'पाठवली', at: Date.now() });
    NW.S.rep = { photos: [], src: 'स्वतः पाहिलं' }; NW.save(); toast('बातमी संपादकाकडे पाठवली'); NW.render();
  };

  // ---------- रोजचं पान ----------
  V.daily = () => {
    const d = new Date(); const k = NW.pad(d.getMonth() + 1) + '-' + NW.pad(d.getDate());
    const dv = (DATA.dinvishesh || {})[k];
    const doy = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
    const sv = DATA.suvichar[doy % DATA.suvichar.length], w = DATA.words[doy % DATA.words.length];
    const c1 = `<div class="nw-card">${NW.sec('cal', `दिनविशेष — ${MR(d.getDate())} ${MONTHS[d.getMonth()]}`)}${dv ? dv.map(([y, t]) => `<div class="nw-dv"><b>${y}</b><span>${esc(t)}</span></div>`).join('') : '<div class="nw-hint">आजची विशेष नोंद टिटवीच्या पुढच्या आवृत्तीत.</div>'}</div>`;
    const q = `<div class="nw-quote">${I('n_quote', 44)}<small>आजचा सुविचार</small><b>“${esc(sv)}”</b><span>${NW.chip('b_share', 'शेअर', false, `NW.share('“${jsq(sv)}” — टिटवी')`)}</span></div>`;
    const mk = `<div class="nw-card">${NW.sec('g_rupee', 'बाजारभाव', NW.tag('नमुना दर'))}<small class="nw-hint">${esc(IS.place)} बाजार समिती • प्रति क्विंटल</small>${DATA.mandi.map((r) => `<div class="nw-mk">${I(r[4], 28)}<b>${r[0]}</b><span>${NW.rs(r[3])}</span><small>${NW.rs(r[1])}–${MR(r[2].toLocaleString('en-IN'))}</small></div>`).join('')}<div class="nw-hint">खरे दर रोज बाजार समितीच्या सूचनेवरून भरले जातील.</div></div>`;
    const wx = `<button class="nw-card nw-wx" onclick="NW.openUrl('https://mausam.imd.gov.in')">${I('v_sun', 48)}<span><b>आजचं हवामान</b><small>भारतीय हवामान विभागाचा (IMD) अधिकृत अंदाज उघडा</small></span>${I('b_link', 22)}</button>`;
    const wd = `<div class="nw-card"><div class="nw-trow">${I('n_dict', 46)}<span><small class="g">आजचा शब्द</small><b class="nw-big">${esc(w[0])}</b><small>${esc(w[1])}</small></span><button class="nw-rb" aria-label="ऐका" onclick="NW.say('${jsq(w[0])}. ${jsq(w[1])}')">${I('n_audio', 26)}</button></div></div>`;
    return NW.head('रोजचं पान', NW.mrDate(d), 'v_sun') + c1 + q + mk + wx + wd + NW.nav('home');
  };

  // ---------- कोडी ----------
  NW.S.pz = 'cross';
  const seg = (w) => (window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('mr', { granularity: 'grapheme' }).segment(w)].map((x) => x.segment) : [...w]);
  const pzReset = () => { if (D.puz.date !== today()) { D.puz.date = today(); D.puz.cross = {}; D.puz.sud = []; NW.save(); } };
  V.puzzle = () => {
    pzReset();
    const tabs = `<div class="nw-chips">${NW.chip('n_cross', 'शब्दकोडं', NW.S.pz === 'cross', "NW.S.pz='cross';NW.render()")}${NW.chip('n_sudoku', 'सुडोकू', NW.S.pz === 'sud', "NW.S.pz='sud';NW.render()")}${NW.chip('b_search', 'ओळखा पाहू', NW.S.pz === 'rid', "NW.S.pz='rid';NW.render()")}</div>`;
    let body = '';
    if (NW.S.pz === 'cross') {
      const solved = DATA.cross.filter((c, i) => D.puz.cross[i]).length;
      body = `<div class="nw-card"><div class="nw-trow"><b>${MR(solved)} / ${MR(DATA.cross.length)} सुटले</b><small>उत्तर लिहा आणि “तपासा” दाबा</small></div>${DATA.cross.map(([clue, ans], i) => {
        const g = seg(ans), ok = D.puz.cross[i];
        return `<div class="nw-cl${ok ? ' ok' : ''}"><div><b>${MR(i + 1)}.</b> ${esc(clue)} <small>(${MR(g.length)} अक्षरं)</small></div><div class="nw-cells">${g.map((ch) => `<span>${ok ? esc(ch) : ''}</span>`).join('')}</div>${ok ? `<small class="g">${I('b_check', 14)}बरोबर!</small>` : `<div class="nw-clin"><input class="nw-in" id="nwCx${i}" placeholder="उत्तर" aria-label="उत्तर ${i + 1}"><button class="nw-sbtn" onclick="NW.checkCross(${i})">तपासा</button><button class="nw-sbtn lite" onclick="NW.hint(${i})">मदत</button></div>`}</div>`;
      }).join('')}</div>`;
    } else if (NW.S.pz === 'sud') {
      const q = DATA.sudoku.q, a = DATA.sudoku.a; const u = D.puz.sud.length ? D.puz.sud : q.slice();
      const done = u.every((v, i) => v === a[i]);
      body = `<div class="nw-card"><div class="nw-trow"><b>सोपा सुडोकू (४×४)</b><small>रिकाम्या घरावर बोट ठेवा — १ ते ४</small></div><div class="nw-sud">${u.map((v, i) => `<button class="${q[i] ? 'fx' : ''}${(i % 4) === 1 ? ' br' : ''}${Math.floor(i / 4) === 1 ? ' bb' : ''}" ${q[i] ? 'disabled' : `onclick="NW.sudTap(${i})"`}>${v ? MR(v) : ''}</button>`).join('')}</div>${done ? `<div class="nw-win">${I('m_trophy', 40)}<b>शाब्बास! सुडोकू सुटला.</b></div>` : '<div class="nw-hint">प्रत्येक ओळीत, स्तंभात आणि २×२ चौकोनात १, २, ३, ४ एकदाच.</div>'}<button class="nw-ghost" onclick="NW.D.puz.sud=[];NW.save();NW.render()">पुन्हा सुरू करा</button></div>`;
    } else {
      body = `<div class="nw-card">${DATA.riddles.map(([q, a], i) => `<div class="nw-rid"><b>${MR(i + 1)}. ${U(q)}</b><details><summary>उत्तर पहा</summary><span>${esc(a)}</span></details></div>`).join('')}</div>`;
    }
    const st = `<div class="nw-stats"><div>${I('flame', 30)}<b>${MR(D.puz.streak.last === today() || D.puz.streak.last === ymd(new Date(Date.now() - 864e5)) ? D.puz.streak.n : 0)} दिवस</b><small>सलग सोडवलं</small></div><div>${I('n_cross', 30)}<b>${MR(Object.keys(D.puz.cross).length)}</b><small>आज सुटलेले</small></div></div>`;
    return NW.head('कोडी', 'टिटवी • रोज नवं कोडं', 'n_cross') + `<div class="nw-mh"><b>शब्दकोडं क्र. ${IS.no}</b><small>उत्तरं उद्याच्या अंकात</small></div>` + tabs + body + st + NW.nav('home');
  };
  const pzWin = () => { const t = today(); if (D.puz.streak.last !== t) { const y = ymd(new Date(Date.now() - 864e5)); D.puz.streak.n = D.puz.streak.last === y ? D.puz.streak.n + 1 : 1; D.puz.streak.last = t; } };
  NW.checkCross = (i) => {
    const v = val('nwCx' + i).replace(/\s/g, ''); const ans = DATA.cross[i][1];
    if (!v) return; if (v === ans) { D.puz.cross[i] = 1; pzWin(); NW.save(); toast('बरोबर!'); NW.render(); } else toast('थोडं चुकलं — पुन्हा प्रयत्न करा');
  };
  NW.hint = (i) => toast('पहिलं अक्षर: ' + seg(DATA.cross[i][1])[0]);
  NW.sudTap = (i) => { if (!D.puz.sud.length) D.puz.sud = DATA.sudoku.q.slice(); D.puz.sud[i] = (D.puz.sud[i] % 4) + 1; if (D.puz.sud.every((v, k) => v === DATA.sudoku.a[k])) pzWin(); NW.save(); NW.render(); };

  // ---------- वाचकांची पत्रं ----------
  V.letters = () => {
    const all = D.myLetters.map((l) => Object.assign({ mine: 1 }, l)).concat(DATA.letters);
    const card = (l) => `<div class="nw-let"><b class="nw-lt">${U(l.title)}</b><p>${U(l.text)}</p><div class="nw-sig">— ${esc(l.by)}</div>${l.mine ? `<small class="nw-st">${I('b_clock', 14)}ग्रामपंचायतीकडे पाठवलं • ${when(l.at)}</small>` : `<button class="nw-sbtn${D.likes[l.id] ? ' on' : ''}" onclick="NW.D.likes['${jsq(l.id)}']=!NW.D.likes['${jsq(l.id)}'];NW.save();NW.render()">${I('v_like', 18)}मलाही हेच वाटतं • ${MR((l.n || 0) + (D.likes[l.id] ? 1 : 0))}</button>`}${l.reply ? `<div class="nw-rep"><div>${I('n_gov', 22)}<b>ग्रामपंचायतीचं उत्तर</b><em>${esc(l.status)}</em></div><p>${esc(l.reply)}</p><small>— ग्रामसेवक, ग्रामपंचायत ${esc(IS.place)}</small></div>` : !l.mine ? `<small class="nw-st">${I('b_clock', 14)}ग्रामपंचायतीच्या उत्तराची वाट</small>` : ''}</div>`;
    return NW.head('वाचकांची पत्रं', 'तुमचं म्हणणं • ग्रामपंचायतीचं थेट उत्तर', 'n_letter') + `<div class="nw-mh"><b>संपादकांना पत्रं</b><small>टिटवी • पान ४</small></div>` + all.map(card).join('') + NW.bar(NW.cta('पत्र लिहा', 'b_edit', 'NW.newLetter()'));
  };
  NW.newLetter = () => NW.sheet('पत्र लिहा', `<label class="nw-fl">विषय<input id="nwLt" class="nw-in" maxlength="60" placeholder="उदा. गल्लीतले पथदिवे बंद"></label><label class="nw-fl">पत्र (१५० शब्दांत)<textarea id="nwLx" class="nw-in" rows="5" maxlength="900"></textarea></label><label class="nw-fl">तुमचं नाव, गाव<input id="nwLb" class="nw-in" maxlength="50"></label><div class="nw-hint">निवडक पत्रं छापली जातील आणि ग्रामपंचायतीकडे उत्तरासाठी पाठवली जातील.</div><button class="nw-cta" onclick="NW.saveLetter()">${I('g_send', 22)}पाठवा</button>`);
  NW.saveLetter = () => { const title = val('nwLt'), text = val('nwLx'); if (!title || !text) { toast('विषय आणि पत्र लिहा'); return; } D.myLetters.unshift({ id: 'ml' + Date.now(), title, text, by: val('nwLb') || 'तुम्ही', at: Date.now() }); NW.save(); NW.closeSheet(); toast('पत्र पाठवलं'); NW.render(); };

  // ---------- जुने अंक ----------
  NW.S.am = null;
  V.archive = () => {
    const now = new Date(); const m = NW.S.am || [now.getFullYear(), now.getMonth()];
    const first = new Date(m[0], m[1], 1), days = new Date(m[0], m[1] + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7;
    let cells = WDS.slice(1).concat(WDS[0]).map((w) => `<b>${w}</b>`).join('') + '<span></span>'.repeat(lead);
    for (let d = 1; d <= days; d++) {
      const dt = new Date(m[0], m[1], d); const k = ymd(dt); const isIss = dt.getDay() === 2 && k <= today();
      cells += `<button class="${isIss ? 'iss' : ''}${k === today() ? ' td' : ''}" ${isIss ? `onclick="NW.go('p1')"` : 'disabled'}>${MR(d)}${isIss ? '<i></i>' : ''}</button>`;
    }
    const hl = [['पान १', IS.p1.lead.title.split(';')[0], 'p1'], ['पान २', IS.p2.lead.title, 'p2'], ['पान ३', IS.p3.krida.title.split(',')[0], 'p3']];
    const iss = `<button class="nw-iss" onclick="NW.go('p1')"><div class="nw-issh">${NW.np.name('sm')}<small>${esc(IS.date)} • अंक ${IS.no}</small></div>${hl.map(([p, t]) => `<div><b>${p}</b><span>${esc(t)}</span></div>`).join('')}<em>हा अंक उघडा →</em></button>`;
    const srch = `<label class="nw-srch">${I('b_search', 22)}<input type="search" placeholder="जुन्या अंकात शोधा: “पाणी”" oninput="NW.arcSearch(this.value)" aria-label="जुन्या अंकात शोधा"></label><div id="nwArcRes"></div>`;
    return NW.head('जुने अंक', 'दर मंगळवारचा टिटवी, सगळे एका जागी', 'n_archive') + srch + `<div class="nw-calh">${NW.rb('b_back', 'मागचा महिना', `NW.S.am=[${m[1] ? m[0] : m[0] - 1},${m[1] ? m[1] - 1 : 11}];NW.render()`, 18)}<b>${MONTHS[m[1]]} ${MR(m[0])}</b><button class="nw-rb" aria-label="पुढचा महिना" onclick="NW.S.am=[${m[1] < 11 ? m[0] : m[0] + 1},${m[1] < 11 ? m[1] + 1 : 0}];NW.render()">${I('b_back', 18, 'transform:scaleX(-1)')}</button></div><div class="nw-card"><div class="nw-cal">${cells}</div><div class="nw-hint">ठिपका असलेल्या मंगळवारी अंक आला.</div></div>` + iss + NW.nav('titvi');
  };
  NW.arcSearch = (q) => {
    q = q.trim(); const box = document.getElementById('nwArcRes'); if (!box) return;
    if (!q) { box.innerHTML = ''; return; }
    const items = [[IS.p1.lead.title, 'p1'], [IS.p1.sheti.title, 'p1'], [IS.p1.jatra.title, 'p1'], [IS.p2.lead.title, 'p2'], [IS.p2.pani.title, 'p2'], [IS.p2.rasta.title, 'p2'], [IS.p3.lead.title, 'p3'], [IS.p3.krida.title, 'p3'], [IS.story.title, 'story']].filter(([t]) => t.includes(q));
    box.innerHTML = items.length ? `<div class="nw-card">${items.map(([t, v]) => `<button class="nw-mi" onclick="NW.go('${v}')">${I('n_paper', 28)}<span><b>${esc(t)}</b><small>अंक ${IS.no}</small></span></button>`).join('')}</div>` : `<div class="nw-hint" style="padding:0 16px">“${U(q)}” सापडलं नाही.</div>`;
  };

  // ---------- बालगाथा ----------
  V.kids = () => {
    const K = DATA.kids, a = D.kidsAns;
    const dr = K.drawings.map(([n, t, b], i) => `<div class="nk-d" style="transform:rotate(${[-2, 2, -1][i % 3]}deg)"><img src="${PH(n)}" alt=""><b>${esc(t)}</b><small>${esc(b)}</small></div>`).join('');
    const opts = K.quiz.opts.map((o, i) => `<button class="${a == null ? '' : i === K.quiz.a ? 'ok' : i === a ? 'no' : ''}" onclick="NW.D.kidsAns=${i};NW.save();NW.render()">${a != null && i === K.quiz.a ? I('b_check', 18) : ''}${esc(o)}</button>`).join('');
    return `<div class="nw-top">${NW.rb('b_back', 'मागे', 'NW.back()||NW.home()')}<div class="nw-tt"><b class="nk-t">बालगाथा</b><small>मुलांचं पान • दर रविवारी</small></div>${I('t_kids', 48, 'border-radius:12px;object-fit:cover')}</div>
      ${NW.sec(null, 'गावातल्या मुलांची चित्रं')}<div class="nk-ds">${dr}</div>
      <div class="nw-card nk-s"><div class="nw-trow">${I('logo', 54)}<span><small class="r">छोटी गोष्ट</small><b class="nw-big">${U(K.story.title)}</b></span></div><p class="nk-p">${U(K.story.text)}</p><button class="nw-cta sm" onclick="NW.T.on?NW.hush():NW.say(NW.DATA.kids.story.title+'. '+NW.DATA.kids.story.text,{rate:0.9})">${I('b_playw', 22)}ऐका / थांबवा</button></div>
      <div class="nw-card nk-q"><div class="nw-trow">${I('v_q', 34)}<small class="r">आजचा प्रश्न</small></div><b class="nw-big">${U(K.quiz.q)}</b><div class="nk-opts">${opts}</div>${a != null ? `<div class="${a === K.quiz.a ? 'g' : 'r'} nk-why">${a === K.quiz.a ? 'बरोबर! ' : 'अरे! बरोबर उत्तर: ' + esc(K.quiz.opts[K.quiz.a]) + '. '}${esc(K.quiz.why)}</div>` : ''}</div>
      <div class="nw-note">${I('m_shield', 26)}<span>मुलांचे फोटो नाहीत, फक्त चित्रं आणि पहिलं नाव. पालकांच्या परवानगीनेच छापतात.</span></div>
      <input type="file" id="nwKidIn" accept="image/*" hidden onchange="NW.kidDraw(this)">` + NW.bar(NW.cta('तुमचं चित्र पाठवा', 'l_photo', "document.getElementById('nwKidIn').click()"));
  };
  NW.kidDraw = async (inp) => { const f = inp.files && inp.files[0]; inp.value = ''; if (!f || !window.TitviMedia) return; try { const id = await window.TitviMedia.put(f); D.myPhotos.unshift({ id: 'k' + Date.now(), mediaId: id, cap: 'मुलाचं चित्र (बालगाथा)', at: Date.now() }); NW.save(); toast('चित्र संपादकाकडे पाठवलं — पालकांच्या परवानगीने छापलं जाईल'); } catch (e) { toast('चित्र जतन करता आलं नाही'); } };

  // ---------- सरकारी बातमीपत्र ----------
  NW.S.gs = '';
  V.gov = () => {
    const list = DATA.gov.filter((g) => !NW.S.gs || g.src === NW.S.gs);
    const srcs = [...new Set(DATA.gov.map((g) => g.src))];
    const card = (g, i) => `<div class="nw-card nw-gv"><div class="nw-trow">${I('n_gov', 34)}<span><b>${esc(g.src)}</b><small>${esc(g.dept)}</small></span>${NW.tag('अधिकृत स्रोत', 'g')}</div><b class="nw-gt">${U(g.title)}</b><p><b class="r">सोप्या मराठीत:</b> ${esc(g.sum)}</p><div class="nw-trow"><small class="nw-hint">${esc(NW.host(g.url))}</small><button class="nw-sbtn" onclick="NW.openUrl('${jsq(g.url)}')">${I('l_pdf', 20)}मूळ साइट</button><button class="nw-rb${D.govRem[i] ? ' on' : ''}" aria-label="आठवण" onclick="NW.D.govRem[${i}]=!NW.D.govRem[${i}];NW.save();NW.render();NW.toast(NW.D.govRem[${i}]?'आठवण लावली':'आठवण काढली')">${I('b_bell', 20)}</button></div></div>`;
    const note = `<div class="nw-note">${I('m_shield', 26)}<span>टिटवी सरकारी बातमी स्वतः लिहित नाही. प्रत्येक बातमीसोबत <b>मूळ अधिकृत साइटची लिंक</b>. सारांश आणि मूळ पत्रकात फरक दिसला तर मूळ पत्रकच खरं.</span></div>`;
    return NW.head('सरकारी बातमीपत्र', 'फक्त अधिकृत स्रोत • सोप्या मराठीत', 'n_gov') + `<div class="nw-chips">${NW.chip('n_gov', 'सर्व अधिकृत', !NW.S.gs, "NW.S.gs='';NW.render()")}${srcs.map((s) => NW.chip(null, esc(s), NW.S.gs === s, `NW.S.gs='${jsq(s)}';NW.render()`)).join('')}</div>` + list.map((g) => card(g, DATA.gov.indexOf(g))).join('') + note + NW.nav('home');
  };

  // ---------- घरपोच पेपर ----------
  V.delivery = () => {
    const L = D.dlv, v = L.vendor; const now = new Date(); const ym = ymd(now).slice(0, 7);
    const dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    let paused = 0;
    if (L.pause && L.pause[0] && L.pause[1]) { for (let d = 1; d <= dim; d++) { const k = ym + '-' + NW.pad(d); if (k >= L.pause[0] && k <= L.pause[1]) paused++; } }
    const got = dim - paused; const total = L.subs.reduce((s, x) => s + (+x.price || 0) * (x.daily ? got / dim : 1), 0);
    const vend = `<div class="nw-card"><div class="nw-trow">${I('n_cycle', 60)}<span><small class="r">माझा पेपरवाला</small><b class="nw-big">${esc(v.name || 'पेपरवाला जोडा')}</b><small>${esc(v.phone ? v.phone + ' • ' : '')}${esc(v.time)}</small></span><button class="nw-sbtn" onclick="NW.editVendor()">${v.name ? 'बदला' : 'जोडा'}</button></div>${v.phone ? `<div class="nw-btns">${tel(v.phone)}<button class="nw-sbtn" onclick="NW.toast('आजचा पेपर आला — नोंद केली')">${I('b_check', 18)}आज आला</button></div>` : ''}</div>`;
    const subs = `<div class="nw-card">${NW.sec('n_paper', 'घरी येणारे पेपर', `<button class="nw-sbtn" onclick="NW.addSub()">+ जोडा</button>`)}${L.subs.length ? L.subs.map((s, i) => `<div class="nw-row">${NW.ptile(NW.paper(s.id) || { s: (s.name || '?').slice(0, 1) }, 40)}<span><b>${esc((NW.paper(s.id) || {}).name || s.name)}</b><small>${s.daily ? 'रोज' : 'महिन्यातून एकदा'}</small></span><b>${NW.rs(s.price)}</b><button class="nw-x" aria-label="काढा" onclick="NW.D.dlv.subs.splice(${i},1);NW.save();NW.render()">${I('b_close', 16)}</button></div>`).join('') : '<div class="nw-hint">घरी येणारे पेपर आणि त्यांचं महिन्याचं बिल जोडा.</div>'}</div>`;
    const pause = `<div class="nw-card">${NW.sec('cal', 'गावाला जाताय? पेपर थांबवा')}<div class="nw-f2"><label class="nw-fl">पासून<input type="date" class="nw-in" value="${esc((L.pause || [])[0] || '')}" onchange="NW.setPause(0,this.value)"></label><label class="nw-fl">पर्यंत<input type="date" class="nw-in" value="${esc((L.pause || [])[1] || '')}" onchange="NW.setPause(1,this.value)"></label></div>${paused ? `<div class="nw-red">या महिन्यात ${MR(paused)} दिवस थांबवले</div>` : ''}${L.pause ? `<button class="nw-sbtn lite" onclick="NW.D.dlv.pause=null;NW.save();NW.render()">थांबवणं रद्द करा</button>` : ''}</div>`;
    const paid = L.paid[ym];
    const bill = `<div class="nw-card">${NW.sec('g_rupee', MONTHS[now.getMonth()] + 'चं बिल', NW.tag(paid ? 'दिले' : 'बाकी', paid ? 'g' : ''))}<div class="nw-bl"><span>पेपर आले</span><b>${MR(got)} दिवस</b></div><div class="nw-bl"><span>थांबवले</span><b>${MR(paused)} दिवस</b></div><div class="nw-bl t"><span>एकूण (अंदाजे)</span><b>${NW.rs(total)}</b></div><button class="nw-cta sm" onclick="NW.D.dlv.paid['${ym}']=!NW.D.dlv.paid['${ym}'];NW.save();NW.render()">${I('b_check', 22)}${paid ? 'न दिलेलं म्हणून ठेवा' : 'पैसे दिले'}</button></div>`;
    return NW.head('घरपोच पेपर', 'पेपरवाला, थांबवणं, महिन्याचा हिशोब', 'n_cycle') + vend + subs + pause + (L.subs.length ? bill : '') + NW.nav('home');
  };
  NW.setPause = (i, v) => { D.dlv.pause = D.dlv.pause || ['', '']; D.dlv.pause[i] = v; NW.save(); NW.render(); };
  NW.editVendor = () => { const v = D.dlv.vendor; NW.sheet('माझा पेपरवाला', `<label class="nw-fl">नाव<input id="nwVn" class="nw-in" maxlength="40" value="${esc(v.name)}"></label><label class="nw-fl">फोन<input id="nwVp" class="nw-in" type="tel" maxlength="14" value="${esc(v.phone)}"></label><label class="nw-fl">पेपर येण्याची वेळ<input id="nwVt" class="nw-in" maxlength="30" value="${esc(v.time)}"></label><button class="nw-cta" onclick="NW.D.dlv.vendor={name:document.getElementById('nwVn').value.trim(),phone:document.getElementById('nwVp').value.trim(),time:document.getElementById('nwVt').value.trim()};NW.save();NW.closeSheet();NW.render()">${I('b_check', 22)}जतन करा</button>`); };
  NW.addSub = () => NW.sheet('पेपर जोडा', `<label class="nw-fl">पेपर<select id="nwSp" class="nw-in">${NW.papers().map((p) => `<option value="${esc(p.id)}">${U(p.name)}</option>`).join('')}<option value="other">इतर (मासिक वगैरे)</option></select></label><label class="nw-fl">इतर असल्यास नाव<input id="nwSn" class="nw-in" maxlength="30"></label><label class="nw-fl">महिन्याचे पैसे (₹)<input id="nwSr" class="nw-in" type="number" min="0" inputmode="numeric"></label><label class="nw-ck"><input type="checkbox" id="nwSd" checked> रोज येतो</label><button class="nw-cta" onclick="NW.saveSub()">${I('b_check', 22)}जोडा</button>`);
  NW.saveSub = () => { const id = val('nwSp'), price = +val('nwSr'); if (!price) { toast('महिन्याचे पैसे लिहा'); return; } D.dlv.subs.push({ id: id === 'other' ? '' : id, name: id === 'other' ? val('nwSn') || 'इतर' : '', price, daily: document.getElementById('nwSd').checked }); NW.save(); NW.closeSheet(); NW.render(); };

  // ---------- कात्रणं ----------
  NW.S.ct = '';
  V.clips = () => {
    const tags = [...new Set(D.clips.map((c) => c.tag))];
    const list = D.clips.filter((c) => !NW.S.ct || c.tag === NW.S.ct);
    const clip = (c, i) => `<div class="nw-clip" style="transform:rotate(${[-1.2, 1, -0.6, 1.4][i % 4]}deg)"><i class="tape"></i>${c.photo ? `<img src="${PH(c.photo)}" alt="">` : ''}<b>${U(c.title)}</b><small>${esc(c.src)} • ${when(c.at)}</small><span class="nw-clr">${NW.tag(esc(c.tag))}<button aria-label="काढा" onclick="NW.delClip('${jsq(c.id)}')">${I('b_trash', 16)}</button></span></div>`;
    const half = Math.ceil(list.length / 2);
    const grid = list.length ? `<div class="nw-clips"><div>${list.slice(0, half).map(clip).join('')}</div><div style="padding-top:16px">${list.slice(half).map((c, i) => clip(c, i + 1)).join('')}</div></div>` : NW.empty('m_trim', 'अजून कात्रण नाही', 'बातमी पानावर “कात्रण” दाबा — बातमी इथे जपून राहील');
    const notes = `<div class="nw-card">${NW.sec('l_note', 'चालू घडामोडी वही', `<button class="nw-sbtn" onclick="NW.shareNotes()">${I('b_share', 18)}शेअर</button>`)}${D.notes.map((n, i) => `<div class="nw-nt"><b>${MR(i + 1)}.</b><span>${U(n)}</span><button aria-label="काढा" onclick="NW.D.notes.splice(${i},1);NW.save();NW.render()">${I('b_close', 14)}</button></div>`).join('')}<div class="nw-clin"><input id="nwNote" class="nw-in" maxlength="120" placeholder="नवा मुद्दा लिहा…" aria-label="नवा मुद्दा"><button class="nw-sbtn" onclick="NW.addNote()">जोडा</button></div><div class="nw-hint">स्पर्धा परीक्षेसाठी मुद्दे लिहून ठेवा.</div></div>`;
    return NW.head('कात्रणं', 'आवडलेल्या बातम्या कापून ठेवा', 'm_trim') + (tags.length > 1 ? `<div class="nw-chips">${NW.chip(null, 'सर्व ' + MR(D.clips.length), !NW.S.ct, "NW.S.ct='';NW.render()")}${tags.map((t) => NW.chip(null, esc(t), NW.S.ct === t, `NW.S.ct='${jsq(t)}';NW.render()`)).join('')}</div>` : '') + grid + notes + NW.nav('clips');
  };
  NW.delClip = (id) => { D.clips = D.clips.filter((c) => c.id !== id); NW.save(); NW.render(); };
  NW.addNote = () => { const t = val('nwNote'); if (!t) return; D.notes.push(t); NW.save(); NW.render(); };
  NW.shareNotes = () => { if (!D.notes.length) { toast('वहीत अजून मुद्दा नाही'); return; } NW.share('चालू घडामोडी वही\n' + D.notes.map((n, i) => `${i + 1}. ${n}`).join('\n')); };

  // ---------- खरं की खोटं? ----------
  V.fact = () => {
    const col = { 'खरं': 'g', 'खोटं': 'r', 'दिशाभूल': 'o' };
    const res = (f) => `<div class="nw-card nw-fc"><div class="nw-trow"><span><small>फॉरवर्ड मेसेज • ${MR(f.n)} जणांनी विचारलं</small><b>“${U(f.msg)}”</b></span><em class="nw-stamp ${col[f.v]}">${f.v}</em></div><p class="${col[f.v]}"><b>का?</b> ${esc(f.why)}</p><small class="nw-hint">${I('b_link', 14)}स्रोत: ${esc(f.src)}</small></div>`;
    const mine = D.fc.map((f) => `<div class="nw-card nw-fc"><div class="nw-trow"><span><small>तुम्ही विचारलं • ${when(f.at)}</small><b>“${U(f.msg)}”</b></span><em class="nw-stamp w">तपासणी</em></div><small class="nw-hint">संपादक तपासून उत्तर देतील. तोपर्यंत हा मेसेज पुढे पाठवू नका.</small></div>`).join('');
    const inp = `<div class="nw-card"><b>फॉरवर्ड आलेला मेसेज खरा आहे का?</b><textarea id="nwFc" class="nw-in" rows="3" maxlength="600" placeholder="मेसेज इथे पेस्ट करा…"></textarea><div class="nw-btns"><button class="nw-sbtn" onclick="NW.pasteFc()">${I('l_dup', 18)}पेस्ट</button><span style="flex:1"></span><button class="nw-cta sm" onclick="NW.sendFc()">तपासा</button></div></div>`;
    return NW.head('खरं की खोटं?', 'अफवा थांबवा • संपादक तपासतात', 'n_check') + inp + (mine ? `<div class="nw-lbl">मी विचारलेले</div>${mine}` : '') + `<div class="nw-lbl">नुकतेच तपासलेले (नमुना)</div>` + DATA.fact.map(res).join('') + NW.nav('home');
  };
  NW.pasteFc = async () => { try { const t = await navigator.clipboard.readText(); document.getElementById('nwFc').value = t; } catch (e) { toast('पेस्ट करता आलं नाही — लांब दाबून पेस्ट करा'); } };
  NW.sendFc = () => { const t = val('nwFc'); if (!t) { toast('आधी मेसेज टाका'); return; } D.fc.unshift({ msg: t.slice(0, 300), at: Date.now() }); NW.save(); toast('संपादकाकडे तपासणीसाठी पाठवला'); NW.render(); };
})();

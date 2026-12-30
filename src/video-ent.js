// टिटवी चॅनल — मनोरंजन: होम, चित्रपट पान, वेब सिरीज, कुटुंब प्रोफाइल, ट्रेंडिंग, हक्क व तक्रार
// सगळे चित्रपट / सिरीज टिटवी फिल्म्सचे स्वतःचे (नमुना) — दुसऱ्यांचे चित्रपट परवानगीशिवाय नाहीत
(function () {
  const VD = window.VD; if (!VD) return;
  const { esc, jsq, MR, I, ip, toast, fmt, num, DATA } = VD;
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const D = VD.D, S = VD.S, V = VD.V, P = VD.P;
  const save = () => VD.save();
  const NUMS = ['१', '२', '३', '४', '५', '६', '७', '८', '९', '१०'];
  const ECATS = [['all', 'v_home', 'सगळे'], ['film', 'l_clap', 'चित्रपट'], ['series', 'v_tv', 'वेब सिरीज'], ['songs', 'l_music', 'गाणी'], ['natak', 'v_mask', 'नाटक'], ['short', 'm_trim', 'लघुपट'], ['comedy', 'v_laugh', 'कॉमेडी'], ['cricket', 'v_bat', 'क्रिकेट'], ['gaming', 'v_pad', 'गेमिंग']];
  const RT = { U: 'सर्वांसाठी', 'U/A 7+': '७ वर्षांपुढे', 'U/A 13+': '१३ वर्षांपुढे', 'U/A 16+': '१६ वर्षांपुढे', A: 'फक्त प्रौढ' };
  const ageB = (r) => `<span class="vd-age">${esc(r || 'U')}</span>`;
  const okR = (r) => (VD.RANK[r || 'U'] || 0) <= (VD.RANK[VD.prof().age] ?? 4) && !D.kids.on;

  // ---------- मनोरंजन होम (बोर्ड २१) ----------
  V.ent = () => {
    const ec = S.ecat || 'all'; const pf = VD.prof();
    const heroes = DATA.films.filter((f) => okR(f.rating)).map((f) => ({ k: 'film', id: f.id, title: f.title, img: VD.v(f.vid) ? VD.v(f.vid).thumb : '', meta: `${MR(f.year)} • ${esc(f.genre)} • ${fmt((VD.v(f.vid) || {}).dur)}`, rating: f.rating, play: `VD.watchFilm('${jsq(f.id)}')`, trailer: f.trailer, open: `VD.go('movie','${jsq(f.id)}')` }))
      .concat(DATA.series.filter((s) => okR(s.rating)).map((s) => ({ k: 'series', id: s.id, title: s.title, img: VD.v(s.seasons[0].eps[0]) ? VD.v(s.seasons[0].eps[0]).thumb : '', meta: `वेब सिरीज • सीझन १ • ${esc(s.genre)}`, rating: s.rating, play: `VD.playSeries('${jsq(s.id)}')`, open: `VD.go('series','${jsq(s.id)}')` })));
    const hero = heroes.length ? `<div class="vd-heros">${heroes.map((h) => `<div class="vd-hero"><img src="${esc(h.img)}" alt="" onclick="${h.open}"><span class="vd-hshade"></span><span class="vd-htag">${h.k === 'film' ? 'टिटवी लघुपट' : 'टिटवी ओरिजिनल सिरीज'}</span><div class="vd-hinfo"><h2 onclick="${h.open}">${U(h.title)}</h2><small>${ageB(h.rating)} ${h.meta}</small><div class="vd-hbtns"><button class="vd-cta sm" onclick="${h.play}">${I('v_play', 24)}पाहा</button>${h.trailer ? `<button class="vd-ghost sm" onclick="VD.open('${jsq(h.trailer)}')">${I('l_clap', 22)}ट्रेलर</button>` : `<button class="vd-ghost sm" onclick="${h.open}">${I('b_note', 22)}भाग</button>`}</div></div></div>`).join('')}</div>` : VD.empty('l_clap', 'या प्रोफाइलसाठी अजून काही नाही', 'प्रोफाइल बदला');
    const head = `<div class="vd-hhead">${VD.wbtn('b_back', 'मागे', 'VD.back()||VD.home()', 42)}<div class="vd-ht"><h1>मनोरंजन</h1><small>चित्रपट • वेब सिरीज • गाणी</small></div>${VD.wbtn('b_search', 'शोधा', "VD.go('search')", 42)}<button class="vd-profb" onclick="VD.go('profiles')" aria-label="प्रोफाइल"><img class="vd-av" src="${esc(ip(pf.av))}" alt="" style="width:40px;height:40px;box-shadow:0 0 0 2.5px #fb923c"></button></div>`;
    const chips = `<div class="vd-chips">${ECATS.map(([k, ic, l]) => VD.chip(ic, l, ec === k, k === 'songs' ? "VD.toMusic()" : `VD.S.ecat='${k}';VD.render()`)).join('')}</div>`;
    const entV = VD.list((v) => v.ent && v.ent !== 'trailer');
    if (ec !== 'all') {
      let list = [];
      if (ec === 'film' || ec === 'short') list = entV.filter((v) => v.ent === 'film');
      else if (ec === 'series') list = entV.filter((v) => v.ent === 'series');
      return head + chips + (list.length ? list.map((v) => VD.vrow(v, { meta: `${esc(v.rating || 'U')} • ${fmt(v.dur)} • ${num(v.views)} व्ह्यूज` })).join('') : VD.empty(ECATS.find((x) => x[0] === ec)[1], 'अजून व्हिडिओ नाहीत', 'निर्माते लवकरच टाकतील — तुम्ही तुमचं नाटक, कॉमेडी किंवा गेमिंग व्हिडिओ टाकू शकता!', `<button class="vd-btn" onclick="VD.go('upload')">${I('v_cam', 20)}व्हिडिओ टाका</button>`));
    }
    const cont = entV.filter((v) => D.hist[v.id] && !D.hist[v.id].done && D.hist[v.id].pos > 3);
    const top = VD.list((v) => v.ent !== 'trailer').sort((a, b) => b.views - a.views).slice(0, 5);
    const G = window.MU && window.MU.GEN ? Object.values(window.MU.GEN).slice(0, 6) : [];
    const songs = G.length ? VD.sec('l_music', 'नवीन गाणी', VD.all_('VD.toMusic()', 'म्युझिक')) + `<div class="vd-row">${G.map((g) => `<button class="vd-song" onclick="VD.toMusic()"><img src="./img/mu/${esc(g.img)}.webp" alt=""><b>${esc(g.t)}</b><small>${esc(g.s)}</small></button>`).join('')}</div>` : '';
    const tiles = `<div class="vd-etiles">${[['natak', 'v_mask', 'नाटक'], ['short', 'l_clap', 'लघुपट'], ['comedy', 'v_laugh', 'कॉमेडी'], ['cricket', 'v_bat', 'क्रिकेट'], ['gaming', 'v_pad', 'गेमिंग']].map(([k, ic, l]) => `<button onclick="VD.S.ecat='${k}';VD.render()">${I(ic, 46)}<b>${l}</b></button>`).join('')}</div>`;
    return head + chips + hero +
      (cont.length ? VD.sec('b_clock', 'पुढे पाहत राहा') + `<div class="vd-row">${cont.map((v) => `<div class="vd-vcard" style="width:196px">${VD.thumb(v, 196, 110, { nob: 1 })}<b onclick="VD.open('${jsq(v.id)}')">${U(v.title)}</b><small class="or">${fmt(v.dur - D.hist[v.id].pos)} बाकी</small></div>`).join('')}</div>` : '') +
      VD.sec('m_trophy', 'आज टिटवीवर टॉप ५') + `<div class="vd-row">${top.map((v, i) => `<button class="vd-top5" onclick="VD.open('${jsq(v.id)}')"><span class="n">${NUMS[i]}</span>${VD.img(v, '')}</button>`).join('')}</div>` +
      songs + VD.sec('flame', 'आणखी मनोरंजन') + tiles +
      VD.sec('b_star', 'ट्रेंडिंग', VD.all_("VD.go('trending')")) + VD.list((v) => v.ent).sort((a, b) => a.ago - b.ago).slice(0, 4).map((v) => VD.vrow(v)).join('') +
      `<div class="vd-card vd-stepc">${I('m_shield', 40)}<span><b>हक्क तपासलेलं मनोरंजन</b><small>इथले चित्रपट व सिरीज टिटवी फिल्म्स किंवा परवानगी असलेल्या निर्मात्यांचे आहेत.</small></span><button class="vd-btn sm" onclick="VD.go('rights')">माहिती</button></div>`;
  };
  VD.toMusic = () => { P.close(); window.openTab && window.openTab('music'); };
  VD.watchFilm = (fid) => { const f = DATA.films.find((x) => x.id === fid); if (!f) return; if (!okR(f.rating)) { toast('या प्रोफाइलसाठी हा चित्रपट उपलब्ध नाही'); return; } VD.open(f.vid); setTimeout(() => P.full(), 350); };
  VD.playSeries = (sid) => {
    const s = DATA.series.find((x) => x.id === sid); if (!s) return; if (!okR(s.rating)) { toast('या प्रोफाइलसाठी ही सिरीज उपलब्ध नाही'); return; }
    const eps = s.seasons[0].eps; const id = eps.find((e) => !(D.hist[e] && D.hist[e].done)) || eps[0]; VD.open(id);
  };

  // ---------- चित्रपट पान (बोर्ड २२) ----------
  V.movie = (fid) => {
    const f = DATA.films.find((x) => x.id === fid); if (!f) return VD.empty('l_clap', 'चित्रपट सापडला नाही');
    const v = VD.v(f.vid); const h = D.hist[f.vid];
    const sim = VD.list((x) => x.ent && x.ent !== 'trailer' && x.id !== f.vid);
    return `<div class="vd-mhero"><img src="${esc(v ? v.thumb : '')}" alt=""><span class="vd-hshade"></span><div class="vd-chbar">${VD.wbtn('b_back', 'मागे', 'VD.back()||VD.go(\'ent\')', 42)}<span class="vd-cfill"></span>${VD.wbtn('b_share', 'शेअर', `VD.share('${jsq(f.vid)}')`, 42)}</div>${f.trailer ? `<button class="vd-mtrail" onclick="VD.open('${jsq(f.trailer)}')">${I('b_playw', 54)}<span>ट्रेलर पाहा</span></button>` : ''}</div>
      <div class="vd-wt"><span class="vd-htag in">टिटवी लघुपट</span><h2 class="big">${U(f.title)}</h2><div class="vd-mmeta">${ageB(f.rating)}<span>${MR(f.year)}</span><span>${fmt(v ? v.dur : 0)}</span><span>${esc(f.genre)}</span><span>${esc(f.lang)}</span></div><div class="vd-stars">${I('b_star', 18)}<b>${MR(f.star)}</b><small>टिटवी रेटिंग • ${num(v ? v.views : 0)} व्ह्यूज</small></div></div>
      <div class="vd-pad"><button class="vd-cta" onclick="VD.watchFilm('${jsq(fid)}')">${I('v_play', 30)}${h && !h.done && h.pos > 3 ? fmt(h.pos) + ' पासून पुढे पाहा' : 'पाहा'}</button><div class="row" style="margin-top:10px"><button class="vd-ghost" onclick="VD.later('${jsq(f.vid)}')">${I('bmk', 22)}${D.later.includes(f.vid) ? 'यादीत आहे' : 'यादीत ठेवा'}</button>${v ? `<button class="vd-ghost" onclick="VD.download('${jsq(f.vid)}')">${I('b_download', 22)}${D.dl[f.vid] ? 'डाउनलोड झालं' : 'डाउनलोड'}</button>` : ''}</div></div>
      <div class="vd-avsel"><div><small>आवाज</small><span class="vd-chip on">${I('v_dub', 20)}मराठी</span><button class="vd-chip ${D.set.voice ? 'on' : ''}" onclick="VD.D.set.voice=!VD.D.set.voice;VD.save();VD.render()">${I('m_speaker', 20)}संवाद वाचून दाखवा</button></div><div><small>सबटायटल</small><button class="vd-chip ${D.set.cc ? 'on' : ''}" onclick="VD.D.set.cc=true;VD.save();VD.render()">मराठी</button><button class="vd-chip ${!D.set.cc ? 'on' : ''}" onclick="VD.D.set.cc=false;VD.save();VD.render()">बंद</button></div></div>
      <p class="vd-desc open pad">${U(f.desc)}</p>
      ${VD.sec('group', 'पात्रं')}<div class="vd-row tight">${f.cast.map(([a, n]) => `<div class="vd-cast"><img class="vd-av" src="${esc(ip(a))}" alt="" style="width:62px;height:62px"><b>${U(n)}</b></div>`).join('')}</div>
      <div class="vd-card vd-stepc">${I('m_shield', 40)}<span><b>हक्क तपासलेला चित्रपट</b><small>टिटवी फिल्म्सचा स्वतःचा लघुपट — कथा, चित्रे व संगीत टिटवीचे. सगळे हक्क आमच्याकडे.</small></span></div>
      ${sim.length ? VD.sec('l_clap', 'यासारखे') + `<div class="vd-row">${sim.map((x) => VD.card(x, 168)).join('')}</div>` : ''}`;
  };

  // ---------- वेब सिरीज (बोर्ड २३) ----------
  V.series = (sid) => {
    const s = DATA.series.find((x) => x.id === sid); if (!s) return VD.empty('v_tv', 'सिरीज सापडली नाही');
    const sn = S.season || 1; const se = s.seasons.find((x) => x.n === sn) || s.seasons[0];
    const first = VD.v(s.seasons[0].eps[0]); const nextEp = s.seasons[0].eps.find((e) => !(D.hist[e] && D.hist[e].done));
    const rk = 'season_' + sid + '_2';
    const eps = se.soon ? `<div class="vd-card vd-center">${I('cal', 64)}<b>सीझन ${MR(se.n)} — लवकरच</b><small>नवीन भाग आले की सांगू</small><button class="vd-btn ${D.reminders[rk] ? 'on' : ''}" onclick="VD.remind('${rk}')">${I(D.reminders[rk] ? 'b_check' : 'b_bell', 20)}${D.reminders[rk] ? 'आठवण ठेवली' : 'आठवण ठेवा'}</button></div>` :
      se.eps.map((id, i) => { const v = VD.v(id); if (!v) return ''; const p = VD.prog(v); return `<div class="vd-ep"><button class="vd-th" style="width:150px;height:84px" onclick="VD.open('${jsq(id)}')">${VD.img(v, 'vd-cover')}<span class="vd-epn">${MR(i + 1)}</span><span class="vd-dur">${fmt(v.dur)}</span>${p ? `<span class="vd-prog"><i style="width:${p}%"></i></span>` : ''}</button><div onclick="VD.open('${jsq(id)}')"><b>भाग ${MR(i + 1)}: ${esc(v.title.split(':').pop().trim())}</b><small>${U(v.desc || '')}</small></div></div>`; }).join('');
    return `<div class="vd-mhero"><img src="${esc(first ? first.thumb : '')}" alt=""><span class="vd-hshade"></span><div class="vd-chbar">${VD.wbtn('b_back', 'मागे', 'VD.back()||VD.go(\'ent\')', 42)}<span class="vd-cfill"></span></div></div>
      <div class="vd-wt"><span class="vd-htag in">टिटवी ओरिजिनल</span><h2 class="big">${U(s.title)}</h2><div class="vd-mmeta">${ageB(s.rating)}<span>${MR(s.year)}</span><span>${MR(s.seasons.filter((x) => !x.soon).length)} सीझन</span><span>${esc(s.genre)}</span></div><p class="vd-desc open">${U(s.desc)}</p></div>
      <div class="vd-pad"><button class="vd-cta" onclick="VD.playSeries('${jsq(sid)}')">${I('v_play', 28)}${nextEp && D.hist[s.seasons[0].eps[0]] ? 'भाग ' + MR(s.seasons[0].eps.indexOf(nextEp) + 1) + ' पाहा' : 'भाग १ पाहा'}</button></div>
      <div class="vd-seg">${s.seasons.map((x) => `<button class="${sn === x.n ? 'on' : ''}" onclick="VD.S.season=${x.n};VD.render()">सीझन ${MR(x.n)}${x.soon ? ' • लवकरच' : ''}</button>`).join('')}</div>
      ${eps}
      <div class="vd-card">${VD.srowSw('v_play', 'पुढचा भाग आपोआप', 'भाग संपला की ५ सेकंदांत पुढचा', D.set.autoEp, "VD.D.set.autoEp=!VD.D.set.autoEp;VD.save();VD.render()")}${VD.srowSw('m_trim', 'सुरुवात वगळा', 'प्रत्येक भागाचं शीर्षक-गीत आपोआप वगळा', D.set.skipIntro, "VD.D.set.skipIntro=!VD.D.set.skipIntro;VD.save();VD.render()")}</div>
      ${VD.sec('group', 'पात्रं')}<div class="vd-row tight">${s.cast.map(([a, n]) => `<div class="vd-cast"><img class="vd-av" src="${esc(ip(a))}" alt="" style="width:62px;height:62px"><b>${U(n)}</b></div>`).join('')}</div>`;
  };

  // ---------- कुटुंब प्रोफाइल (बोर्ड २४) ----------
  const AVS = ['a_you', 'a_aai', 'a_baba', 'a_dada', 'a_priya', 'a_sneha', 'a_aarav', 'a_rohit', 'a_sagar', 'a_priyanka', 'a_amol', 'a_nikhil'];
  V.profiles = () => `${VD.head('कोण पाहतंय?', 'प्रत्येकासाठी वयानुसार मनोरंजन', 'm_groupl')}
    <div class="vd-profs">${D.profiles.map((p) => `<button class="vd-prof ${D.prof === p.id ? 'on' : ''}" onclick="VD.pickProf('${p.id}')"><img class="vd-av" src="${esc(ip(p.av))}" alt=""><b>${U(p.name)}</b>${ageB(p.age)}${p.pin ? `<em>${I('lock', 14)}</em>` : ''}</button>`).join('')}<button class="vd-prof add" onclick="VD.profAdd()">${I('b_plus', 40)}<b>जोडा</b></button></div>
    ${VD.sec('m_shield', 'वय-रेटिंग')}<div class="vd-card">${Object.keys(RT).map((k) => `<div class="vd-srow">${ageB(k)}<span><b>${RT[k]}</b><small>${k === 'U' ? 'मुलं, आजी-आजोबा, सगळे' : k === 'A' ? 'फक्त १८ वर्षांपुढे' : 'या वयापुढच्यांसाठी'}</small></span></div>`).join('')}</div>
    ${D.profiles.length > 1 ? `<div class="vd-pad"><button class="vd-ghost" onclick="VD.profManage()">${I('b_edit', 22)}प्रोफाइल सांभाळा</button></div>` : ''}
    <small class="vd-note pad">मुलांच्या प्रोफाइलला फक्त त्या वयापर्यंतचे व्हिडिओ दिसतात. मोठ्यांच्या प्रोफाइलला PIN ठेवा.</small>`;
  VD.pickProf = async (id) => {
    const p = D.profiles.find((x) => x.id === id); if (!p) return;
    if (p.pin && D.prof !== id) { const x = (await window.titviPrompt(`“${p.name}” — PIN:`)); if (x !== p.pin) { if (x != null) toast('PIN चुकीचा'); return; } }
    D.prof = id; save(); if (P.cur && !VD.allowed(P.cur)) P.close(); toast(`${p.name} — प्रोफाइल बदलली`); VD.back() || VD.go('ent');
  };
  VD.profAdd = () => {
    S.np = { name: '', av: 'a_aarav', age: 'U/A 7+', pin: '' };
    const draw = () => VD.sheet('नवीन प्रोफाइल', `<div class="vd-form"><label>नाव<input id="vdPN" value="${esc(S.np.name)}" oninput="VD.S.np.name=this.value" placeholder="उदा. आई, मुलं"></label><label>चित्र</label><div class="vd-avs">${AVS.map((a) => `<button class="${S.np.av === a ? 'on' : ''}" onclick="VD.S.np.av='${a}';VD.profDraw()"><img class="vd-av" src="${esc(ip(a))}" alt=""></button>`).join('')}</div><label>वय-रेटिंग</label><div class="vd-speeds">${Object.keys(RT).map((k) => `<button class="${S.np.age === k ? 'on' : ''}" onclick="VD.S.np.age='${k}';VD.profDraw()">${k}</button>`).join('')}</div><label>PIN (ऐच्छिक, ४ अंक)<input id="vdPP" type="password" inputmode="numeric" maxlength="4" value="${esc(S.np.pin)}" oninput="VD.S.np.pin=this.value"></label><button class="vd-cta" onclick="VD.profSave()">${I('b_check', 26)}जोडा</button></div>`);
    VD.profDraw = draw; draw();
  };
  VD.profSave = () => {
    const n = S.np; if (!n.name.trim()) { toast('नाव लिहा'); return; } if (n.pin && !/^\d{4}$/.test(n.pin)) { toast('PIN ४ अंकी हवा'); return; }
    D.profiles.push({ id: 'p' + Date.now(), name: n.name.trim(), av: n.av, age: n.age, pin: n.pin }); save(); VD.closeSheet(); VD.render(); toast('प्रोफाइल जोडली ✓');
  };
  VD.profManage = () => VD.sheet('प्रोफाइल सांभाळा', `<div class="vd-menu">${D.profiles.filter((p) => p.id !== 'me').map((p) => `<button class="vd-mi" onclick="titviConfirm('“${jsq(p.name)}” प्रोफाइल काढायची?').then((y)=>{if(!y)return;VD.D.profiles=VD.D.profiles.filter(x=>x.id!=='${p.id}');if(VD.D.prof==='${p.id}')VD.D.prof='me';VD.save();VD.closeSheet();VD.render()})"><img class="vd-av" src="${esc(ip(p.av))}" alt="" style="width:36px;height:36px"><span><b>${U(p.name)}</b><small>${esc(p.age)} • काढण्यासाठी दाबा</small></span>${I('b_trash', 20)}</button>`).join('') || '<small class="vd-sub2">दुसऱ्या प्रोफाइल नाहीत</small>'}${VD.mi('lock', 'माझ्या प्रोफाइलला PIN', 'VD.myPin()', D.profiles[0].pin ? 'चालू आहे' : 'बंद')}</div>`);
  VD.myPin = async () => { const x = (await window.titviPrompt('तुमच्या प्रोफाइलचा ४ अंकी PIN (रिकामं = काढा):', '')); if (x == null) return; if (x && !/^\d{4}$/.test(x)) { toast('४ अंक हवेत'); return; } D.profiles[0].pin = x; save(); VD.closeSheet(); toast(x ? 'PIN ठेवला ✓' : 'PIN काढला'); };

  // ---------- ट्रेंडिंग (बोर्ड २५) ----------
  V.trending = () => {
    const tab = S.ttab || 'now';
    const T = [['now', 'आत्ता'], ['ent', 'चित्रपट व सिरीज'], ['शिक्षण', 'शिक्षण'], ['शेती', 'शेती'], ['songs', 'गाणी']];
    if (tab === 'songs') return VD.head('ट्रेंडिंग', 'टिटवीवर लोकप्रिय', 'b_star') + `<div class="vd-tabs scroll">${T.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="VD.S.ttab='${k}';VD.render()">${l}</button>`).join('')}</div>` + VD.empty('l_music', 'गाणी टिटवी म्युझिकमध्ये', 'तिथे “टॉप गाणी” आणि मूडनुसार गाणी आहेत', `<button class="vd-btn" onclick="VD.toMusic()">${I('l_music', 20)}म्युझिक उघडा</button>`);
    const score = (v) => v.views / Math.pow((v.ago || 1) + 2, 0.35);
    const list = VD.list((v) => v.ent !== 'trailer' && (tab === 'now' || (tab === 'ent' ? v.ent : v.cat === tab))).sort((a, b) => score(b) - score(a)).slice(0, 10);
    return VD.head('ट्रेंडिंग', 'टिटवीवर लोकप्रिय', 'b_star') + `<div class="vd-tabs scroll">${T.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="VD.S.ttab='${k}';VD.render()">${l}</button>`).join('')}</div>` +
      (list.length ? list.map((v, i) => `<div class="vd-trow"><span class="vd-rank ${i < 3 ? 'top' : ''}">${NUMS[i]}</span>${VD.thumb(v, 128, 72)}<div class="vd-vt" onclick="VD.open('${jsq(v.id)}')"><b>${U(v.title)}</b><small>${U(VD.ch(v.ch).short)} • ${num(v.views)} व्ह्यूज ${v.ago < 72 ? '<span class="vd-new">नवीन</span>' : ''}</small></div></div>`).join('') : VD.empty('b_star', 'इथे अजून काही नाही')) +
      `<small class="vd-note pad">क्रमांक: व्ह्यूज आणि व्हिडिओ किती नवीन आहे यावरून.</small>`;
  };

  // ---------- हक्क व तक्रार (बोर्ड २७) ----------
  V.rights = (arg) => {
    const v = arg && !String(arg).startsWith('ch:') ? VD.v(arg) : null; const ch = arg && String(arg).startsWith('ch:') ? VD.ch(arg.slice(3)) : null;
    const step = (n, ill, t, s) => `<div class="vd-rstep"><span class="n">${MR(n)}</span>${I(ill, 34)}<span><b>${t}</b><small>${s}</small></span></div>`;
    const R = S.rp || (S.rp = { type: '', text: '', contact: '' });
    const types = [['copy', 'कॉपीराईट — माझा व्हिडिओ / गाणं परवानगीशिवाय'], ['fake', 'खोटी / दिशाभूल करणारी माहिती'], ['abuse', 'अपमानास्पद / द्वेष'], ['fraud', 'फसवणूक / पैसे मागणे'], ['kids', 'मुलांसाठी अयोग्य']];
    return VD.head('हक्क तपासणी व तक्रार', 'टिटवीवर कॉपी नको, खोटं नको', 'm_shield') + `
      ${VD.sec('m_shield', 'व्हिडिओ टाकताना हक्क कसे तपासले जातात')}
      <div class="vd-card">${step(1, 'v_cam', 'मालकी', 'व्हिडिओ स्वतःचा किंवा लेखी परवानगी असलेला')}${step(2, 'l_music', 'संगीत', 'दुसऱ्याचं गाणं असेल तर परवानगी — नाहीतर आवाज बंद किंवा गाणं बदला')}${step(3, 'v_kids', 'वय-रेटिंग', 'U ते A — प्रोफाइलनुसार दिसतो')}${step(4, 'b_check', 'नियम', 'हिंसा, फसवणूक, खोटी माहिती नाही')}<small class="vd-note">आपोआप गाणं / व्हिडिओ ओळखणं (Content ID) सर्व्हर जोडल्यावर येईल.</small></div>
      ${VD.sec('lock', 'तक्रार करा')}
      ${v || ch ? `<div class="vd-askv">${v ? VD.thumb(v, 110, 62, { nob: 1 }) : VD.avatar(ch, 52)}<span><b>${esc(v ? v.title : ch.name)}</b><small>${esc(v ? VD.ch(v.ch).name : 'चॅनल')}</small></span></div>` : ''}
      <div class="vd-pad">${types.map(([k, l]) => `<button class="vd-ropt ${R.type === k ? 'on' : ''}" onclick="VD.S.rp.type='${k}';VD.render()"><i></i><span><b>${l}</b></span></button>`).join('')}</div>
      <div class="vd-form pad"><label>काय चुकीचं आहे? (थोडक्यात)<textarea oninput="VD.S.rp.text=this.value" placeholder="${R.type === 'copy' ? 'तुमचा मूळ व्हिडिओ / गाणं कुठलं, ते लिहा' : 'काय दिसलं ते लिहा'}">${esc(R.text)}</textarea></label><label>तुमचा संपर्क (ऐच्छिक)<input value="${esc(R.contact)}" oninput="VD.S.rp.contact=this.value" placeholder="मोबाईल किंवा ईमेल"></label>
      <button class="vd-cta" ${R.type ? '' : 'disabled'} onclick="VD.report('${jsq(arg || '')}')">${I('g_send', 24)}तक्रार पाठवा</button></div>
      <small class="vd-note pad">तक्रार सध्या या फोनमध्ये नोंदवली जाते; सर्व्हर जोडल्यावर ती टिटवी टीमकडे जाईल आणि तपासली जाईल.</small>`;
  };
  VD.report = (arg) => { const R = S.rp; if (!R || !R.type) return; D.reports.push({ arg, type: R.type, text: R.text, contact: R.contact, at: Date.now() }); save(); S.rp = null; toast('तक्रार नोंदवली ✓ धन्यवाद'); VD.back() || VD.home(); };
})();

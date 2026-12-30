// टिटवी पोस्ट — शोधा व चर्चेत, जवळपास, मदत बोर्ड, चावडी, सूचना, प्रोफाइल, याद्या/सेव्ह/मसुदे, सुरक्षा, आकडेवारी, गावकऱ्यांच्या टिपा
(function () {
  const PS = window.PS; const D = PS.D; const DATA = PS.DATA; const V = PS.V; const S = PS.S;
  const { esc, jsq, MR, I, toast, uid, k, ago } = PS;
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const TAGCAT = { 'कापूसभाव': 'शेती', 'शेती': 'शेती', 'ठिबक': 'शेती', 'पाणलोट': 'शेती', 'पशुधन': 'शेती', 'जत्रा२०२६': 'सण', 'सण': 'सण', 'थंडी': 'हवामान', 'पाऊस': 'हवामान', 'दहावी': 'शिक्षण', 'शिक्षण': 'शिक्षण', 'झाडं': 'शिक्षण', 'कबड्डी': 'खेळ', 'खेळ': 'खेळ', 'किल्ले': 'गाव', 'अडावद': 'गाव', 'गाव': 'गाव', 'रविवार': 'गाव', 'भक्ती': 'भक्ती' };
  const CATIC = { 'शेती': 'mu/m_tractor', 'सण': 'mu/m_diya', 'हवामान': 'vd/v_sun', 'शिक्षण': 'vd/v_course', 'खेळ': 'mu/m_trophy', 'गाव': 'nw/n_house', 'भक्ती': 'mu/m_lotus' };
  const visible = () => PS.all().filter((p) => p.type !== 'repost' && PS.okPost(p));

  // ---------- मुख्य मेनू ----------
  PS.menuMain = () => {
    const rows = [['me', 'माझं प्रोफाइल', '@' + U(PS.me().h), "PS.closeSheet();PS.go('profile','me')"], ['p_list', 'याद्या, सेव्ह व मसुदे', '', "PS.closeSheet();PS.go('lists','lists')"],
      ['vd/v_pin', 'जवळपास', 'गाव-तालुक्यातल्या पोस्ट', "PS.closeSheet();PS.go('near')"], ['r_namaste', 'मदत बोर्ड', 'कोणाला मदत हवी?', "PS.closeSheet();PS.go('help')"],
      ['p_note', 'गावकऱ्यांच्या टिपा', 'खोट्या पोस्टवर खरी माहिती', "PS.closeSheet();PS.go('notes')"], ['nw/m_shield', 'सुरक्षा व सेटिंग', 'शब्द, ब्लॉक, शांत फीड', "PS.closeSheet();PS.go('safety')"],
      ['vd/v_home', 'टिटवी होम', 'चॅट्सवर परत', 'PS.closeSheet();PS.exit()']];
    PS.sheet('पोस्ट मेनू', `<div class="ps-menu">${rows.map(([ic, t, s, on]) => ic === 'me' ? `<div class="ps-row" onclick="${on}">${PS.av('me', 34)}<span><b>${t}</b><small>${s}</small></span><i class="ps-chev">›</i></div>` : PS.row(ic, t, s, '', on)).join('')}</div>`);
  };

  // ---------- शोधा व चर्चेत ----------
  PS.trends = () => {
    const cnt = Object.assign({}, DATA.trendBase || {});
    visible().forEach((p) => PS.tags(p.text).forEach((t) => { cnt[t] = (cnt[t] || 0) + 25; }));
    return Object.keys(cnt).map((t) => ({ t, n: cnt[t], cat: TAGCAT[t] || 'गाव' })).sort((a, b) => b.n - a.n);
  };
  PS.setQ = (q) => { S.q = (q || '').trim(); S.qt = S.qt || 'posts'; PS.render(); };
  PS.setQt = (t) => { S.qt = t; PS.render(); };
  PS.setTc = (c) => { S.tc = c; PS.render(); };
  V.find = () => {
    const q = S.q || '';
    const bar = `<form class="ps-top" onsubmit="event.preventDefault();PS.setQ(document.getElementById('psQ').value)">${PS.av('me', 40)}<label class="ps-search">${I('nw/b_search', 22)}<input id="psQ" value="${esc(q)}" placeholder="लोक, विषय, #शोधा" autocomplete="off" enterkeyhint="search">${q ? `<button type="button" class="nb" aria-label="पुसा" onclick="PS.setQ('')">${I('nw/b_close', 16)}</button>` : `<button type="button" class="nb" aria-label="बोलून शोधा" onclick="PS.dictateSearch()">${I('nw/mic', 22)}</button>`}</label>${PS.rb('nw/b_gear', 'सेटिंग', "PS.go('safety')")}</form>`;
    if (q) {
      const ql = q.toLowerCase().replace(/^[#@]/, '');
      const posts = visible().filter((p) => (p.text || '').toLowerCase().includes(ql) || ((p.card || {}).big || '').includes(ql));
      const users = Object.keys(DATA.users).filter((u) => !D.blocked.includes(u) && (DATA.users[u].name.includes(ql) || DATA.users[u].h.includes(ql)));
      const tags = PS.trends().filter((x) => x.t.toLowerCase().includes(ql));
      const qt = S.qt || 'posts';
      const tabs = PS.tabs([['posts', 'nw/n_quote', 'पोस्ट ' + MR(posts.length)], ['users', 'mu/group', 'लोक ' + MR(users.length)], ['tags', 'p_hash', '# ' + MR(tags.length)]], qt, 'PS.setQt');
      let body = '';
      if (qt === 'posts') body = posts.length ? posts.map((p) => PS.card(p)).join('') : PS.empty('nw/b_search', '“' + U(q) + '” सापडलं नाही', 'दुसरा शब्द वापरून बघा');
      if (qt === 'users') body = users.length ? users.map((u) => PS.userRow(u)).join('') : PS.empty('mu/group', 'कोणी सापडलं नाही');
      if (qt === 'tags') body = tags.length ? tags.map((x, i) => trendRow(x, i)).join('') : PS.empty('p_hash', 'असा विषय नाही');
      return bar + `<div class="ps-panel">${tabs}${body}</div>`;
    }
    const tc = S.tc || 'सगळे';
    const tr = PS.trends().filter((x) => tc === 'सगळे' || x.cat === tc).slice(0, 7);
    const sug = Object.keys(DATA.users).filter((u) => !D.follows.includes(u) && !D.blocked.includes(u) && u !== 'fwd').sort((a, b) => DATA.users[b].fol - DATA.users[a].fol).slice(0, 3);
    return bar + `<div class="ps-panel"><div class="ps-chips">${['सगळे', 'गाव', 'शेती', 'सण', 'शिक्षण', 'खेळ', 'हवामान'].map((c) => PS.chip(CATIC[c] || 'nw/flame', c, tc === c, `PS.setTc('${c}')`)).join('')}</div>
${PS.sec('nw/flame', 'आज काय चाललंय')}${tr.length ? tr.map((x, i) => trendRow(x, i)).join('') : PS.empty('nw/flame', 'या विभागात अजून चर्चा नाही')}
<button class="ps-newsrow" onclick="window.openTab&&window.openTab('news')">${I('nw/n_paper', 40)}<span><small>टिटवी साप्ताहिक • बातमी</small><b>गावात नवं जलशुद्धीकरण केंद्र सुरू</b><small>न्यूजमध्ये पूर्ण बातमी वाचा</small></span><i class="ps-chev">›</i></button>
${sug.length ? PS.sec('p_follow', 'कोणाला जोडायचं?') + sug.map((u) => PS.userRow(u)).join('') : ''}
<button class="ps-row-btn" onclick="PS.go('near')">${I('vd/v_pin', 26)}जवळपासच्या पोस्ट बघा<i class="ps-chev">›</i></button></div>`;
  };
  PS.dictateSearch = () => { PS.dictate('psQ'); const i = document.getElementById('psQ'); if (i) i.oninput = () => {}; setTimeout(() => { const el = document.getElementById('psQ'); if (el && el.value) PS.setQ(el.value); }, 6000); };
  function trendRow(x, i) {
    return `<div class="ps-trend" onclick="PS.go('tag','${jsq(x.t)}')"><span><small>${MR(i + 1)} • ${esc(x.cat)}${i < 3 ? ' • चर्चेत' : ''}</small><b>#${esc(x.t)}</b><small>${k(x.n)} पोस्ट</small></span>${I(CATIC[x.cat] || 'nw/flame', 38)}</div>`;
  }
  PS.userRow = (u) => {
    const x = PS.user(u);
    return `<div class="ps-urow" onclick="PS.go('profile','${u}')">${PS.av(u, 44)}<span><b>${U(x.name)} ${PS.badges(x)}</b><small>@${U(x.h)}${x.bio ? ' • ' + U(x.bio.split('•')[0]) : ''}</small></span>${u === 'me' ? '' : `<button class="ps-fol${PS.follows(u) ? ' on' : ''}" onclick="event.stopPropagation();PS.follow('${u}')">${I('p_follow', 18)}${PS.follows(u) ? 'जोडलेले' : 'जोडा'}</button>`}</div>`;
  };
  V.tag = (t) => {
    const ps = visible().filter((p) => PS.tags(p.text).includes(t)); const n = (PS.trends().find((x) => x.t === t) || {}).n || ps.length;
    return PS.head('#' + esc(t), k(n) + ' पोस्ट • ' + esc(TAGCAT[t] || 'गाव'), `<button class="ps-chip on" onclick="PS.compose();setTimeout(()=>PS.addTag('${jsq(t)}'),120)">${I('nw/b_edit', 18)}लिहा</button>`) +
      `<div class="ps-panel">${ps.length ? ps.map((p) => PS.card(p)).join('') : PS.empty('p_hash', 'या विषयावर अजून पोस्ट नाहीत', 'पहिली पोस्ट तुम्ही लिहा')}</div>`;
  };

  // ---------- जवळपास ----------
  PS.setKm = (n) => { S.km = n; PS.render(); };
  V.near = () => {
    const km = S.km == null ? 5 : S.km;
    const ps = visible().filter((p) => p.loc && (km === 99 || (p.km || 0) <= km) && !(p.thread && p.part > 1));
    const pins = ps.filter((p) => p.u !== 'me').slice(0, 5);
    const pos = [[150, 46], [58, 22], [240, 66], [104, 92], [200, 18]];
    return PS.head('जवळपास', esc(D.me.place || 'चोपडा') + ' परिसर • ' + MR(ps.length) + ' पोस्ट', `<button class="ps-chip" onclick="PS.changePlace()">${I('vd/v_pin', 18)}गाव बदला</button>`) +
      `<div class="ps-chips">${[[1, 'nw/n_house', 'माझं गाव'], [5, 'vd/v_compass', '५ किमी'], [10, 'vd/v_pin', '१० किमी'], [99, 'nw/b_globe', 'सगळे']].map(([n, ic, l]) => PS.chip(ic, l, km === n, `PS.setKm(${n})`)).join('')}</div>
<div class="ps-map"><svg viewBox="0 0 330 150" preserveAspectRatio="none"><rect width="330" height="150" fill="#e9f7ea"/><path d="M-10 108q60-30 120-8t110-20 120 4" stroke="#93c5fd" stroke-width="16" fill="none"/><path d="M20 -10l60 170M0 40h340M200 -10l-30 170" stroke="#fff" stroke-width="9"/><g fill="#d9f0da"><rect x="100" y="56" width="40" height="26" rx="6"/><rect x="226" y="60" width="54" height="30" rx="6"/><rect x="236" y="8" width="44" height="22" rx="6"/></g><circle cx="165" cy="78" r="${km === 1 ? 26 : km === 5 ? 44 : 62}" fill="rgba(124,58,237,.10)" stroke="rgba(124,58,237,.4)" stroke-dasharray="4 4"/></svg>
${pins.map((p, i) => `<button class="ps-pin nb" style="left:${pos[i][0] / 3.3}%;top:${pos[i][1]}px" onclick="PS.go('post','${p.id}')">${PS.av(p.u, 34)}</button>`).join('')}<span class="ps-badge here">${I('vd/v_compass', 14)}तुम्ही इथे</span></div>
<div class="ps-panel">${ps.length ? ps.map((p) => PS.card(p, { ctx: p.km ? `${I('vd/v_pin', 15)}${esc(PS.user(p.u).place || '')} • ${MR(p.km)} किमी` : '' })).join('') : PS.empty('vd/v_pin', 'इतक्या जवळ पोस्ट नाहीत', 'अंतर वाढवून बघा')}</div>`;
  };
  PS.changePlace = async () => { const p = (await window.titviPrompt('तुमचं गाव / तालुका:', D.me.place || '')); if (p == null) return; D.me.place = p.trim().slice(0, 40) || 'चोपडा'; PS.save(); PS.render(); };

  // ---------- मदत बोर्ड ----------
  PS.setHk = (x) => { S.hk = x; PS.render(); };
  V.help = () => {
    const hk = S.hk || 'all';
    const ps = visible().filter((p) => p.type === 'help' && (hk === 'all' || p.help.kind === hk)).sort((a, b) => (a.help.done ? 1 : 0) - (b.help.done ? 1 : 0) || b.t - a.t);
    return PS.head('मदत बोर्ड', 'गावात कोणाला काय मदत हवी', `<button class="ps-chip on" onclick="PS.compose({type:'help'})">${I('nw/b_plus', 18)}मदत हवी</button>`) +
      `<div class="ps-chips">${PS.chip('mu/group', 'सगळे', hk === 'all', "PS.setHk('all')")}${Object.keys(DATA.helpKinds).map((x) => PS.chip(DATA.helpKinds[x][2], DATA.helpKinds[x][0], hk === x, `PS.setHk('${x}')`)).join('')}</div>
<div class="ps-tip m">${I('nw/m_shield', 24)}<span>मदत करताना काळजी घ्या: पैसे मागणाऱ्या अनोळखी पोस्टवर विश्वास ठेवू नका. ग्रामपंचायत किंवा ओळखीच्या लोकांकडून खात्री करा.</span></div>
<div class="ps-panel">${ps.length ? ps.map((p) => PS.card(p)).join('') : PS.empty('r_namaste', 'आत्ता कोणाला मदत नको', 'छान! सगळं ठीक आहे')}</div>`;
  };

  // ---------- चावडी ----------
  V.chav = () => {
    const rooms = (DATA.rooms || []).concat(D.myRooms);
    const live = rooms.filter((r) => r.live); const up = rooms.filter((r) => !r.live);
    return `<div class="ps-top">${PS.rb('nw/b_back', 'मागे', 'PS.back()||PS.home()')}<div class="ps-ttl"><b>चावडी</b><small>गावच्या चावडीसारख्या आवाजातल्या गप्पा</small></div><button class="ps-chip on" onclick="PS.newRoom()">${I('nw/b_plus', 18)}ठरवा</button></div>
<div class="ps-panel pad">${live.map((r) => `<div class="ps-livecard" onclick="PS.go('room','${r.id}')"><div class="ps-lch">${I('p_chavadi', 52)}<span><em class="ps-live">थेट</em><small>#${esc(r.tag)} • ${MR(r.mins)} मिनिटं</small><b>${U(r.title)}</b></span></div>
<div class="ps-lcf"><span>${r.spk.slice(0, 5).map((x, i) => PS.av(x, 32, 'margin-left:' + (i ? -9 : 0) + 'px;border:2px solid #fff')).join('')}<small>${MR(r.lis)} जण ऐकत आहेत</small></span><button class="ps-chip sm">${I('nw/b_play', 16)}ऐका</button></div></div>`).join('')}
${PS.sec('nw/cal', 'पुढच्या चावड्या')}${up.map((r) => `<div class="ps-uprow">${PS.av(r.host, 44)}<span><b>${U(r.title)}</b><small>${esc(r.when || '')} • यजमान: ${U(PS.user(r.host).name)}${r.mine ? ' (तुम्ही)' : ''}</small></span><button class="ps-chip sm${D.chavRem[r.id] ? ' on' : ''}" onclick="PS.chavRemind('${r.id}')">${I('nw/b_bell', 16)}${D.chavRem[r.id] ? 'आठवण लावली' : 'आठवण करा'}</button></div>`).join('') || PS.empty('nw/cal', 'पुढची चावडी ठरलेली नाही')}
<div class="ps-tip">${I('mu/ai', 24)}<span>चावडीत बोललेलं "थेट मजकूर" म्हणून दिसतं, ऐकू न येणाऱ्यांनाही समजतं. थेट आवाजासाठी टिटवीचा सर्व्हर जोडावा लागेल; आत्ता नमुना चावडी दिसते.</span></div></div>`;
  };
  PS.chavRemind = (id) => { if (D.chavRem[id]) delete D.chavRem[id]; else { D.chavRem[id] = 1; toast('चावडी सुरू होताना आठवण दिसेल'); } PS.save(); PS.render(); };
  PS.newRoom = () => {
    PS.sheet('चावडी ठरवा', `<input id="psRt" class="ps-in" maxlength="60" placeholder="विषय (उदा. पीक विमा, प्रश्नोत्तरं)"><div class="ps-chips nopad">${['शेती', 'गाव', 'अभ्यास', 'सण', 'खेळ', 'भक्ती'].map((t, i) => `<button class="ps-chip${i ? '' : ' on'}" onclick="this.parentNode.querySelectorAll('.ps-chip').forEach(b=>b.classList.remove('on'));this.classList.add('on')">#${t}</button>`).join('')}</div>
<label class="ps-row">${I('nw/cal', 30)}<span><b>कधी?</b></span><input id="psRw" type="datetime-local" class="ps-dt"></label><button class="ps-btn grad wide" onclick="PS.saveRoom()">${I('p_chavadi', 26)}चावडी ठरवा</button>`);
  };
  PS.saveRoom = () => {
    const t = (document.getElementById('psRt').value || '').trim(); const w = document.getElementById('psRw').value;
    const tag = ((document.querySelector('#psSheet .ps-chips .ps-chip.on') || {}).textContent || '#गाव').replace('#', '');
    if (!t) { toast('विषय लिहा'); return; } if (!w) { toast('वेळ निवडा'); return; }
    const d = new Date(w); const when = d.toLocaleString(window.titviLoc(), { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
    const id = uid('room'); D.myRooms.push({ id, live: 0, title: t, tag, host: 'me', spk: ['me'], when, at: d.getTime(), lis: 0, mine: 1 }); D.chavRem[id] = 1;
    PS.save(); PS.closeSheet(); toast('चावडी ठरली, लोकांना कळवण्यासाठी शेअर करा'); PS.render();
  };
  let roomT = null, capI = 0, spkI = 0;
  V.room = (id) => {
    const r = (DATA.rooms || []).concat(D.myRooms).find((x) => x.id === id); if (!r) return PS.head('चावडी') + PS.empty('p_chavadi', 'चावडी सापडली नाही');
    if (!r.live) return PS.head('चावडी', esc(r.when || '')) + `<div class="ps-panel pad center">${I('p_chavadi', 96)}<h3 class="ps-h3">${U(r.title)}</h3><p class="ps-p">ही चावडी ${esc(r.when || '')} सुरू होईल • यजमान: ${U(PS.user(r.host).name)}</p>${PS.btn(D.chavRem[r.id] ? 'आठवण लावली ✓' : 'आठवण करा', 'nw/b_bell', `PS.chavRemind('${r.id}')`, D.chavRem[r.id] ? 'ghost' : 'grad')}</div>`;
    const hand = D.hands[id];
    const cap = r.caps[capI % r.caps.length];
    return `<div class="ps-top">${PS.rb('nw/b_back', 'मागे', 'PS.back()')}<div class="ps-ttl"><b>चावडी</b><small>आवाजातल्या गप्पा • #${esc(r.tag)}</small></div><em class="ps-live big">थेट</em>${PS.rb('nw/b_share', 'शेअर', `PS.copyText('टिटवी चावडी: ${jsq(r.title)}')`)}</div>
<div class="ps-panel pad room"><h3 class="ps-h3">${U(r.title)}</h3><small class="ps-p">${I('nw/b_clock', 15)}${MR(r.mins)} मिनिटं चालू • ${MR(r.lis + 1)} जण ऐकत आहेत</small>
<div class="ps-spk">${r.spk.map((x, i) => `<div class="${i === spkI % r.spk.length ? 'talk' : ''}" data-i="${i}"><span>${PS.av(x, 64)}<i>${I('nw/mic', 16, i > 2 ? 'opacity:.35;filter:grayscale(1)' : '')}</i></span><b>${U(PS.user(x).name.split(' ')[0])}</b><small>${x === r.host ? 'यजमान' : PS.user(x).role || 'बोलणारे'}</small></div>`).join('')}</div>
<div class="ps-caps">${I('mu/ai', 22)}<span><small>थेट मजकूर • ऐकू न येणाऱ्यांसाठी</small><p id="psCap"><b>${U(PS.user(cap[0]).name.split(' ')[0])}:</b> ${esc(cap[1])}</p></span></div>
${PS.sec('mu/group', 'ऐकणारे • ' + MR(r.lis + 1))}<div class="ps-lis">${PS.av('me', 40)}${['vd/a_aai', 'vd/a_amol', 'vd/a_rohit', 'av-kiran', 'av-amit'].map((a) => `<img class="ps-av" src="${PS.PH(a)}" alt="" style="width:40px;height:40px">`).join('')}<span>+${MR(Math.max(0, r.lis - 5))}</span></div>
${hand ? `<div class="ps-tip">${I('p_hand', 26)}<span>तुम्ही हात वर केलाय, यजमानांनी परवानगी दिली की बोलता येईल.</span></div>` : ''}</div>
<div class="ps-dock room"><button class="ps-btn ${hand ? 'grad' : 'ghost'}" onclick="PS.hand('${id}')">${I('p_hand', 28)}${hand ? 'हात खाली' : 'हात वर करा'}</button><button class="ps-rb" aria-label="आवडलं" onclick="PS.heartFly()">${I('nw/b_heart', 28)}</button><button class="ps-btn red" onclick="PS.back()">${I('nw/b_close', 20)}निघा</button></div>`;
  };
  PS.after.room = (id) => {
    clearInterval(roomT);
    const r = (DATA.rooms || []).find((x) => x.id === id); if (!r || !r.live) return;
    roomT = setInterval(() => {
      if (PS.S.view !== 'room') { clearInterval(roomT); return; }
      capI++; spkI = r.spk.indexOf(r.caps[capI % r.caps.length][0]); if (spkI < 0) spkI = 0;
      const c = r.caps[capI % r.caps.length]; const el = document.getElementById('psCap');
      if (el) el.innerHTML = `<b>${U(PS.user(c[0]).name.split(' ')[0])}:</b> ${esc(c[1])}`;
      document.querySelectorAll('.ps-spk > div').forEach((d) => d.classList.toggle('talk', +d.dataset.i === spkI));
    }, 4200);
  };
  PS.leave.room = () => clearInterval(roomT);
  PS.hand = (id) => { if (D.hands[id]) delete D.hands[id]; else { D.hands[id] = 1; toast('हात वर केला ✋'); } PS.save(); PS.render(); };
  PS.heartFly = () => { const h = document.createElement('div'); h.className = 'ps-fly'; h.innerHTML = I('nw/b_heart', 40); document.body.appendChild(h); setTimeout(() => h.remove(), 1600); };

  // ---------- सूचना ----------
  function notifs() {
    const out = (DATA.notifs || []).map((n) => Object.assign({ t: PS.BOOT - (n.ago || 0) * 60000 }, n));
    D.mineN.forEach((n) => out.push(n));
    D.posts.forEach((p) => { if (p.type === 'help' && D.helped[p.id]) out.push({ k: 'help', post: p.id, t: p.t }); });
    D.myNotes.forEach((n) => out.push({ k: 'mynote', post: n.post, t: n.t }));
    return out.sort((a, b) => b.t - a.t);
  }
  PS.unread = () => notifs().filter((n) => n.t > (D.notifRead || 0)).length;
  // सूचना केंद्रासाठी: पोस्ट विभागातल्या सूचना (आधी वाचलेल्या वगळून)
  PS.notifItems = () => notifs().filter((n) => n.t > (D.notifRead || 0)).map((n) => {
    const nm = (u) => PS.user(u).name, base = { src: 'post', tab: 'post', t: n.t };
    const av = (u) => (u === 'me' ? './img/av-me.png' : PS.PH(PS.user(u).av));
    const isIc = (u) => { const a = u === 'me' ? '' : PS.user(u).av || ''; return a && !a.startsWith('av-') && !/\/a_|\/a2_/.test(a) ? 1 : 0; };
    const p = n.post ? PS.get(n.post) : null;
    if (n.k === 'mention' && p) return Object.assign(base, { id: 'ps:men:' + n.post, img: av(p.u), icon: isIc(p.u), title: nm(p.u), body: 'ने तुमचा पोस्टमध्ये उल्लेख केला: ' + String(p.text || '').slice(0, 70), go: `PS.go('post','${n.post}')`, badge: 'ps/p_at' });
    if (n.k === 'chav') { const r = DATA.rooms.find((x) => x.id === n.room) || {}; return Object.assign(base, { id: 'ps:chav:' + n.room, img: av(r.host), icon: isIc(r.host), title: nm(r.host), body: 'चावडीवर थेट आहेत, ' + (r.title || ''), go: `PS.go('room','${n.room}')`, badge: 'ps/p_chavadi' }); }
    if (n.k === 'follow') return Object.assign(base, { id: 'ps:fol:' + n.us.join(','), img: av(n.us[0]), icon: isIc(n.us[0]), title: nm(n.us[0]), body: n.us.length > 1 ? `व ${MR(n.us.length - 1)} जणांनी तुम्हाला फॉलो केलं` : 'ने तुम्हाला फॉलो केलं', go: `PS.go('profile','${n.us[0]}')`, badge: 'ps/p_follow' });
    if (n.k === 'help' && p) return Object.assign(base, { id: 'ps:help:' + n.post, img: av(p.u), icon: isIc(p.u), title: PS.mine(p) ? 'मदत मिळते आहे' : nm(p.u), body: PS.mine(p) ? 'तुमच्या "मदत हवी" पोस्टवर लोक प्रतिसाद देत आहेत' : 'यांना मदत हवी आहे: ' + String(p.text || '').slice(0, 60), go: `PS.go('post','${n.post}')`, badge: 'ps/r_namaste' });
    if (n.k === 'note') return Object.assign(base, { id: 'ps:note:' + n.post, img: './img/ps/p_note.webp', icon: 1, title: 'गावकऱ्यांची टीप', body: 'एका पोस्टवर गावकऱ्यांनी खुलासा जोडला, तपासा', go: `PS.go('post','${n.post}')` });
    if (n.k === 'mynote') return Object.assign(base, { id: 'ps:my:' + n.post + ':' + n.t, img: './img/ps/p_note.webp', icon: 1, title: 'तुमची टीप', body: 'तुमची टीप तपासणीत आहे', go: `PS.go('post','${n.post}')` });
    if (n.k === 'sched') return Object.assign(base, { id: 'ps:sch:' + n.t, img: './img/av-me.png', title: 'तुमची पोस्ट', body: 'ठरवलेली पोस्ट प्रसिद्ध झाली: ' + String(n.txt || '').slice(0, 60), go: "PS.go('profile','me')" });
    return null;
  }).filter(Boolean);
  PS.setNt = (t) => { S.nt = t; PS.render(); };
  V.noti = () => {
    const nt = S.nt || 'all';
    const list = notifs().filter((n) => nt === 'all' || (nt === 'men' && n.k === 'mention') || (nt === 'note' && (n.k === 'note' || n.k === 'mynote')));
    const row = (ic, avs, txt, sub, on, t, btn) => `<div class="ps-nrow${t > (PS._nr || 0) ? ' new' : ''}" onclick="${on}">${I(ic, 34)}<div class="ps-tc">${avs.length ? `<div class="ps-nav2"><span class="avs">${avs.map((a, i) => PS.av(a, 30, 'margin-left:' + (i ? -8 : 0) + 'px;border:2px solid var(--card)')).join('')}</span>${btn || ''}</div>` : ''}<p>${txt}</p>${sub ? `<small>${sub}</small>` : ''}<em>${ago(t)}</em></div></div>`;
    const html = list.map((n) => {
      if (n.k === 'mention') { const p = PS.get(n.post); return p ? `<div class="ps-ctx pad">${I('p_at', 16)}तुमचा उल्लेख</div>` + PS.card(p) : ''; }
      if (n.k === 'chav') { const r = DATA.rooms.find((x) => x.id === n.room) || {}; return row('p_chavadi', [r.host], `<b>${U(PS.user(r.host).name)}</b> चावडीवर थेट आहेत, ${esc(r.title || '')}`, '', `PS.go('room','${n.room}')`, n.t, `<button class="ps-chip on xs">${I('nw/b_play', 14)}ऐका</button>`); }
      if (n.k === 'note') return row('p_note', [], 'एका खोट्या पोस्टवर गावकऱ्यांनी टीप जोडली, तुम्हीही उपयोगी आहे का ते सांगा', 'बँका ७ दिवस बंद?', `PS.go('post','${n.post}')`, n.t);
      if (n.k === 'mynote') return row('p_note', ['me'], 'तुमची टीप तपासणीत आहे, वेगवेगळ्या लोकांनी उपयोगी म्हटलं की सगळ्यांना दिसेल', '', "PS.go('notes')", n.t);
      if (n.k === 'follow') return row('p_follow', n.us, `<b>${U(PS.user(n.us[0]).name)}</b> व ${MR(n.us.length - 1)} जणांनी तुम्हाला जोडलं`, '', `PS.go('profile','${n.us[0]}')`, n.t);
      if (n.k === 'help') { const p = PS.get(n.post); if (!p) return ''; return row('r_namaste', [p.u], PS.mine(p) ? 'तुमच्या "मदत हवी" पोस्टवर लोक प्रतिसाद देतायत' : `<b>${U(PS.user(p.u).name)}</b> यांना मदत हवी आहे`, esc((p.text || '').slice(0, 70)), `PS.go('post','${n.post}')`, n.t); }
      if (n.k === 'sched') return row('nw/cal', ['me'], 'तुमची ठरवलेली पोस्ट प्रसिद्ध झाली', esc(n.txt || ''), "PS.go('profile','me')", n.t);
      return '';
    }).join('');
    return `<div class="ps-top">${PS.rb('nw/b_back', 'मागे', 'PS.back()||PS.home()')}<div class="ps-ttl"><b>सूचना</b></div>${PS.rb('nw/b_gear', 'सेटिंग', "PS.go('safety')")}</div>
<div class="ps-panel">${PS.tabs([['all', 'nw/b_bell', 'सगळ्या'], ['men', 'p_at', 'उल्लेख'], ['note', 'p_note', 'टीप']], nt, 'PS.setNt')}${html || PS.empty('nw/b_bell', 'नवीन सूचना नाहीत')}</div>`;
  };
  PS.after.noti = () => { PS._nr = D.notifRead || 0; D.notifRead = Date.now(); PS.save(); };

  // ---------- प्रोफाइल ----------
  PS.setPt = (t) => { S.pt = t; PS.render(); };
  V.profile = (id) => {
    id = id || 'me'; const u = PS.user(id); const me = id === 'me';
    const covers = DATA.covers || ['vd/p_sunrise']; let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 997;
    const cov = me ? (D.me.coverMid ? `<div class="ps-cover" data-mid="${esc(D.me.coverMid)}"></div>` : `<div class="ps-cover" style="background-image:url('${PS.PH(D.me.cover)}')"></div>`) : `<div class="ps-cover" style="background-image:url('${PS.PH(covers[h % covers.length])}')"></div>`;
    const mine = PS.all().filter((p) => p.u === id && p.type !== 'repost' && !(p.thread && p.part > 1) && (me || PS.okPost(p)));
    const pt = S.pt && S.ptFor === id ? S.pt : 'posts'; S.ptFor = id;
    let body = '';
    if (pt === 'posts') {
      const pin = me && D.pinned ? PS.get(D.pinned) : null;
      const reps = me ? Object.keys(D.rp).map((x) => PS.get(x)).filter(Boolean).map((p) => Object.assign({}, p, { _rp: 1, _t: D.rp[p.id] })) : [];
      const list = mine.filter((p) => !pin || p.id !== pin.id).map((p) => ({ p, t: p.t })).concat(reps.map((p) => ({ p, t: p._t, rp: 1 }))).sort((a, b) => b.t - a.t);
      body = (pin ? PS.card(pin, { pin: 1 }) : '') + list.map((x) => PS.card(x.p, x.rp ? { ctx: `${I('p_repost', 16)}तुम्ही पुन्हा पोस्ट केली` } : {})).join('');
      if (!body) body = PS.empty('nw/n_quote', me ? 'तुमची पहिली पोस्ट लिहा' : 'अजून पोस्ट नाहीत', me ? 'विचार, फोटो, मत किंवा आवाज, काहीही' : '', me ? PS.btn('पोस्ट लिहा', 'nw/b_edit', 'PS.compose()') : '');
    }
    if (pt === 'media') {
      const ms = []; mine.forEach((p) => (p.media || []).forEach((m, i) => ms.push([p.id, m, i])));
      body = ms.length ? `<div class="ps-grid">${ms.map(([pid, m, i]) => `<img src="${esc(PS.src(m))}"${PS.midAttr(m)} alt="" onclick="PS.viewer('${pid}',${i})">`).join('')}</div>` : PS.empty('nw/l_photo', 'अजून फोटो नाहीत');
    }
    if (pt === 'replies') {
      const rs = []; Object.keys(D.replies).forEach((pid) => (D.replies[pid] || []).forEach((r) => rs.push([pid, r])));
      body = rs.length ? rs.sort((a, b) => b[1].t - a[1].t).map(([pid, r]) => { const p = PS.get(pid); return `<div class="ps-myrep" onclick="PS.go('post','${pid}')"><small>${p ? '@' + U(PS.user(p.u).h) + ' यांच्या पोस्टवर' : ''} • ${ago(r.t)}</small><p>${PS.rich(r.text)}</p></div>`; }).join('') : PS.empty('nw/chat', 'अजून उत्तरं दिली नाहीत');
    }
    if (pt === 'liked') { const ls = Object.keys(D.rx).filter((x) => !x.startsWith('r:')).map((x) => PS.get(x)).filter(Boolean); body = ls.length ? ls.map((p) => PS.card(p)).join('') : PS.empty('nw/b_heart', 'अजून कोणत्याही पोस्टवर प्रतिक्रिया नाही'); }
    const mem = me ? memory(mine) : '';
    const tabs = me ? [['posts', 'nw/n_quote', 'पोस्ट'], ['replies', 'nw/chat', 'उत्तरं'], ['media', 'nw/l_photo', 'फोटो'], ['liked', 'nw/b_heart', 'आवडलेल्या']] : [['posts', 'nw/n_quote', 'पोस्ट'], ['media', 'nw/l_photo', 'फोटो']];
    const fol = me ? 0 : u.fol + (PS.follows(id) ? 1 : 0);
    return `<div class="ps-prof">${cov}<div class="ps-ptop">${PS.rb('nw/b_back', 'मागे', 'PS.back()||PS.home()')}<span></span>${me ? PS.rb('nw/m_shield', 'सुरक्षा', "PS.go('safety')") : PS.rb('nw/b_more', 'आणखी', `PS.userMenu('${id}')`)}</div>
<div class="ps-pbody"><div class="ps-prow">${PS.av(id, 88, 'border:4px solid var(--card)')}${me ? `<button class="ps-chip" onclick="PS.editProfile()">${I('nw/b_edit', 20)}प्रोफाइल बदला</button>` : `<button class="ps-fol big${PS.follows(id) ? ' on' : ''}" onclick="PS.follow('${id}')">${I('p_follow', 20)}${PS.follows(id) ? 'जोडलेले' : 'जोडा'}</button>`}</div>
<h2 class="ps-pn">${U(u.name)} ${PS.badges(u)}</h2><div class="ps-h">@${U(u.h)}</div>${u.bio ? `<p class="ps-bio">${U(u.bio)}</p>` : me ? `<p class="ps-bio dim" onclick="PS.editProfile()">तुमच्याबद्दल दोन ओळी लिहा ✏️</p>` : ''}
<div class="ps-pmeta">${u.place ? `<span>${I('vd/v_pin', 15)}${esc(u.place)}</span>` : ''}<span>${I('nw/cal', 15)}${me ? 'टिटवीवर डिसेंबर २०२६ पासून' : 'टिटवीवर'}</span></div>
<div class="ps-cnts"><span onclick="${me ? "PS.go('lists','follows')" : ''}"><b>${MR(me ? D.follows.length : u.ing)}</b> जोडलेले</span><span><b>${me ? '०' : k(fol)}</b> जोडणारे</span><span><b>${MR(mine.length)}</b> पोस्ट</span></div></div>
${mem}${PS.tabs(tabs, pt, 'PS.setPt')}<div class="ps-panel flat">${body}</div></div>`;
  };
  function memory(mine) {
    const now = new Date();
    const m = mine.find((p) => { const d = new Date(p.t); return d.getDate() === now.getDate() && (d.getMonth() !== now.getMonth() || d.getFullYear() !== now.getFullYear()); });
    if (!m) return '';
    return `<div class="ps-mem" onclick="PS.go('post','${m.id}')">${I('lib/x_memories', 40)}<span><small>आठवण • याच तारखेला</small><b>${esc((m.text || (m.card || {}).big || '').slice(0, 60))}</b></span><button class="ps-chip xs" onclick="event.stopPropagation();PS.compose({quote:'${m.id}'})">${I('p_repost', 14)}पुन्हा शेअर</button></div>`;
  }
  PS.userMenu = (id) => {
    const u = PS.user(id);
    PS.sheet(esc(u.name), `<div class="ps-menu">${PS.row('p_list', 'यादीत जोडा', '', '', `PS.addToList('${id}')`)}${PS.row('nw/b_link', 'प्रोफाइल कॉपी', '@' + U(u.h), '', `PS.closeSheet();PS.copyText('टिटवीवर @${jsq(u.h)} (${jsq(u.name)})')`)}${PS.row('p_block', 'ब्लॉक करा', 'पोस्ट व उत्तरं दिसणार नाहीत', '', `PS.block('${id}')`)}</div>`);
  };
  PS.editProfile = () => {
    PS.sheet('प्रोफाइल बदला', `<label class="ps-lbl">नाव<input id="psPn" class="ps-in" maxlength="30" value="${esc(PS.me().name)}"></label>
<label class="ps-lbl">@नाव (इंग्रजी अक्षरं, अंक, . _)<input id="psPh" class="ps-in" maxlength="20" value="${esc(PS.me().h)}" autocapitalize="off"></label>
<label class="ps-lbl">तुमच्याबद्दल<textarea id="psPb" class="ps-ta sm" maxlength="120" placeholder="उदा. शेतकरी • फोटोची आवड">${esc(D.me.bio)}</textarea></label>
<label class="ps-lbl">गाव<input id="psPp" class="ps-in" maxlength="40" value="${esc(D.me.place)}"></label>
<div class="ps-lbl">वरचा मोठा फोटो</div><div class="ps-covs">${(DATA.covers || []).map((c) => `<button class="nb${!D.me.coverMid && D.me.cover === c ? ' on' : ''}" style="background-image:url('${PS.PH(c)}')" onclick="PS.setCover('${c}')"></button>`).join('')}<label class="nb">${I('nw/b_plus', 26)}<input type="file" accept="image/*" hidden onchange="PS.upCover(this)"></label></div>
<button class="ps-btn grad wide" onclick="PS.saveProfile()">${I('nw/b_check', 24)}जतन करा</button>`);
  };
  PS.setCover = (c) => { D.me.cover = c; D.me.coverMid = ''; PS.save(); document.querySelectorAll('.ps-covs .on').forEach((b) => b.classList.remove('on')); toast('फोटो निवडला'); };
  PS.upCover = async (inp) => { const f = (inp.files || [])[0]; if (!f || !window.TitviMedia) return; D.me.coverMid = await window.TitviMedia.put(f); PS.save(); toast('फोटो जोडला'); };
  PS.saveProfile = () => {
    const n = document.getElementById('psPn').value.trim(); const h = document.getElementById('psPh').value.trim().toLowerCase().replace(/^@/, '');
    if (h && !/^[a-z0-9._]{3,20}$/.test(h)) { toast('@नाव ३–२० इंग्रजी अक्षरं/अंक असावं'); return; }
    if (h && Object.values(DATA.users).some((u) => u.h === h)) { toast('हे @नाव आधीच कोणाचं तरी आहे'); return; }
    if (n) localStorage.setItem('titvi_profile_name_v1', n);
    D.me.h = h || D.me.h; D.me.bio = document.getElementById('psPb').value.trim(); D.me.place = document.getElementById('psPp').value.trim();
    PS.save(); PS.closeSheet(); toast('प्रोफाइल जतन केलं'); PS.render();
  };

  // ---------- याद्या, सेव्ह, मसुदे ----------
  V.lists = (sub) => {
    sub = sub || 'lists';
    const tabs = `<div class="ps-chips">${PS.chip('p_list', 'याद्या', sub === 'lists', "PS.S.arg='lists';PS.render()")}${PS.chip('nw/bmk', 'सेव्ह', sub === 'saved', "PS.S.arg='saved';PS.render()")}${PS.chip('nw/l_note', 'मसुदे ' + MR(D.drafts.length + D.sched.length), sub === 'drafts', "PS.S.arg='drafts';PS.render()")}${PS.chip('mu/group', 'जोडलेले', sub === 'follows', "PS.S.arg='follows';PS.render()")}</div>`;
    let body = '';
    if (sub === 'lists') body = D.lists.map((l) => `<div class="ps-lcard" onclick="PS.go('list','${l.id}')"><span class="t">${I(l.ic || 'p_list', 38)}</span><span><b>${U(l.n)} ${l.priv ? `<em class="ps-badge">${I('nw/lock', 12)}खाजगी</em>` : ''}</b><small>${MR(l.m.length)} जण</small></span><i>${l.m.slice(0, 3).map((x, i) => PS.av(x, 24, 'margin-left:' + (i ? -8 : 0) + 'px;border:2px solid var(--card)')).join('')}</i></div>`).join('') + `<button class="ps-lcard dash" onclick="PS.newList()">${I('nw/b_plus', 40)}<span><b>नवी यादी बनवा</b><small>उदा. नातेवाईक, क्रिकेट टीम</small></span></button>`;
    if (sub === 'saved') {
      const sc = S.sc || 'all';
      const ids = Object.keys(D.saved).filter((x) => sc === 'all' || D.saved[x] === sc);
      body = `<div class="ps-chips nopad">${PS.chip('', 'सगळे ' + MR(Object.keys(D.saved).length), sc === 'all', "PS.S.sc='all';PS.render()")}${D.cols.map((c) => PS.chip('', esc(c.n) + ' ' + MR(Object.values(D.saved).filter((v) => v === c.id).length), sc === c.id, `PS.S.sc='${c.id}';PS.render()`)).join('')}${PS.chip('nw/b_plus', 'नवा', false, 'PS.newCol()')}</div>` +
        `<div class="ps-panel flat">${ids.length ? ids.map((x) => PS.get(x)).filter(Boolean).map((p) => PS.card(p)).join('') : PS.empty('nw/bmk', 'इथे अजून काही सेव्ह नाही', 'पोस्टखालचं सेव्ह बटण दाबा')}</div>`;
    }
    if (sub === 'drafts') {
      body = (D.sched.length ? PS.sec('nw/cal', 'ठरवलेल्या पोस्ट') + D.sched.map((s) => `<div class="ps-drow">${I('nw/cal', 32)}<span><b>${esc((s.posts[0].text || (s.posts[0].card || {}).big || 'पोस्ट').slice(0, 50))}</b><small>${new Date(s.at).toLocaleString(window.titviLoc(), { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })} ला जाईल</small></span><button class="ps-chip xs" onclick="PS.cancelSched('${s.id}')">रद्द</button></div>`).join('') : '') +
        PS.sec('nw/l_note', 'मसुदे') + (D.drafts.length ? D.drafts.map((d) => `<div class="ps-drow" onclick="PS.compose({draft:'${d.id}'})">${I(({ card: 'p_card', poll: 'vd/g_poll', thread: 'p_thread', voice: 'nw/mic', ba: 'p_ba', help: 'r_namaste', photo: 'nw/l_photo' })[d.c.type] || 'nw/n_quote', 32)}<span><b>${esc((d.c.text || d.c.parts && d.c.parts[0] || (d.c.card || {}).big || 'मसुदा').slice(0, 50) || 'मसुदा')}</b><small>${ago(d.t)} पूर्वी जतन</small></span><button class="ps-chip xs" onclick="event.stopPropagation();PS.delDraft('${d.id}')">${I('nw/b_trash', 14)}</button></div>`).join('') : PS.empty('nw/l_note', 'मसुदे नाहीत', 'पोस्ट लिहिताना "मसुदा" दाबलं की इथे जपली जाते'));
    }
    if (sub === 'follows') body = D.follows.length ? D.follows.map((u) => PS.userRow(u)).join('') : PS.empty('mu/group', 'अजून कोणाला जोडलं नाही');
    return PS.head('याद्या व सेव्ह', 'फक्त तुम्हाला दिसतं') + tabs + `<div class="ps-panel pad lists">${body}</div>`;
  };
  PS.cancelSched = (id) => { D.sched = D.sched.filter((s) => s.id !== id); PS.save(); toast('ठरवलेली पोस्ट रद्द केली'); PS.render(); };
  PS.delDraft = async (id) => { if (!(await window.titviConfirm('हा मसुदा हटवायचा?'))) return; D.drafts = D.drafts.filter((d) => d.id !== id); PS.save(); PS.render(); };
  V.list = (id) => {
    const l = D.lists.find((x) => x.id === id); if (!l) return PS.head('यादी') + PS.empty('p_list', 'यादी सापडली नाही');
    const ps = visible().filter((p) => l.m.includes(p.u) && !(p.thread && p.part > 1));
    return PS.head(U(l.n), MR(l.m.length) + ' जण' + (l.priv ? ' • खाजगी' : ''), PS.rb('nw/b_edit', 'यादी बदला', `PS.editList('${id}')`)) + `<div class="ps-panel">${ps.length ? ps.map((p) => PS.card(p)).join('') : PS.empty('p_list', 'या यादीतल्या लोकांच्या पोस्ट नाहीत', 'यादीत लोक जोडा')}</div>`;
  };
  PS.newList = (u) => PS.editList(null, u);
  PS.editList = (id, preU) => {
    const l = id ? D.lists.find((x) => x.id === id) : { n: '', m: preU ? [preU] : [], priv: 0 };
    PS.sheet(id ? 'यादी बदला' : 'नवी यादी', `<input id="psLn" class="ps-in" maxlength="30" placeholder="यादीचं नाव" value="${esc(l.n)}"><label class="ps-check"><input id="psLp" type="checkbox" ${l.priv ? 'checked' : ''}>खाजगी, फक्त मला दिसेल</label>
<div class="ps-picks">${Object.keys(DATA.users).filter((u) => !D.blocked.includes(u)).map((u) => `<label>${PS.av(u, 34)}<span><b>${U(DATA.users[u].name)}</b><small>@${U(DATA.users[u].h)}</small></span><input type="checkbox" value="${u}" ${l.m.includes(u) ? 'checked' : ''}></label>`).join('')}</div>
<div class="ps-two">${id ? `<button class="ps-btn ghost" onclick="PS.delList('${id}')">${I('nw/b_trash', 22)}हटवा</button>` : ''}<button class="ps-btn grad" onclick="PS.saveList('${id || ''}')">${I('nw/b_check', 22)}जतन करा</button></div>`);
  };
  PS.saveList = (id) => {
    const n = document.getElementById('psLn').value.trim(); if (!n) { toast('यादीला नाव द्या'); return; }
    const m = Array.from(document.querySelectorAll('#psSheet .ps-picks input:checked')).map((x) => x.value); const priv = document.getElementById('psLp').checked ? 1 : 0;
    if (id) Object.assign(D.lists.find((x) => x.id === id), { n, m, priv }); else D.lists.push({ id: uid('l'), n, m, priv, ic: 'p_list' });
    PS.save(); PS.closeSheet(); toast('यादी जतन केली'); PS.render();
  };
  PS.delList = async (id) => { if (!(await window.titviConfirm('ही यादी हटवायची?'))) return; D.lists = D.lists.filter((x) => x.id !== id); PS.save(); PS.closeSheet(); if (!PS.back()) PS.home(); };

  // ---------- सुरक्षा व सेटिंग ----------
  PS.setFlag = (key) => { D.set[key] = D.set[key] ? 0 : 1; PS.save(); PS.dirty(); PS.render(); };
  PS.setLimit = (m) => { D.set.limit = m; PS.save(); PS.render(); };
  PS.addMute = () => { const i = document.getElementById('psMw'); const w = (i.value || '').trim(); if (!w) return; if (!D.muted.includes(w)) D.muted.push(w); PS.save(); PS.dirty(); PS.render(); };
  PS.rmMute = (w) => { D.muted = D.muted.filter((x) => x !== w); PS.save(); PS.dirty(); PS.render(); };
  PS.unblock = (u) => { D.blocked = D.blocked.filter((x) => x !== u); PS.save(); PS.dirty(); toast('ब्लॉक काढला'); PS.render(); };
  PS.unhideAll = () => { D.hidden = []; PS.save(); PS.dirty(); toast('लपवलेल्या पोस्ट परत आल्या'); PS.render(); };
  V.safety = () => {
    const s = D.set; const used = D.usage.d === PS.today() ? Math.round(D.usage.s / 60) : 0;
    const t = (key, ic, title, sub) => PS.row(ic, title, sub, PS.tog(s[key], `PS.setFlag('${key}')`, title));
    return PS.head('सुरक्षा व सेटिंग', 'तुमच्या पोस्ट, तुमचे नियम') + `<div class="ps-panel pad set">
${PS.sec('', 'एखादी पोस्ट नको असेल तर')}<div class="ps-grid3"><div>${I('p_hide', 40)}<b>लपवा</b><small>फीडमधून काढा</small></div><div>${I('mu/m_flag', 40)}<b>तक्रार</b><small>नाव गुप्त राहतं</small></div><div>${I('p_block', 40)}<b>ब्लॉक</b><small>पुन्हा दिसणार नाही</small></div></div><p class="ps-p">पोस्टच्या ⋯ मेनूमधून हे करता येतं.</p>
${PS.sec('p_mute', 'नको असलेले शब्द')}<div class="ps-chips nopad wrap">${D.muted.map((w) => `<button class="ps-chip" onclick="PS.rmMute('${jsq(w)}')">${esc(w)} ✕</button>`).join('')}</div><form class="ps-addw" onsubmit="event.preventDefault();PS.addMute()"><input id="psMw" class="ps-in" maxlength="20" placeholder="शब्द लिहा (उदा. जाहिरात)"><button class="ps-btn grad sm">${I('nw/b_plus', 18)}जोडा</button></form>
${PS.sec('nw/m_shield', 'माझे नियम')}<div class="ps-card0">
${PS.row('nw/chat', 'नव्या पोस्टवर कोण उत्तर देऊ शकतं', { all: 'सगळे', people: 'मी जोडलेले', none: 'कोणी नाही' }[s.reply], '', "PS.D.set.reply={all:'people',people:'none',none:'all'}[PS.D.set.reply];PS.save();PS.render()")}
${PS.row(s.vis === 'all' ? 'nw/b_globe' : 'mu/group', 'नव्या पोस्ट कोण पाहू शकतं', s.vis === 'all' ? 'सगळे' : 'मी जोडलेले', '', "PS.D.set.vis=PS.D.set.vis==='all'?'people':'all';PS.save();PS.render()")}
${t('hideCounts', 'nw/b_heart', 'माझ्या पोस्टचे आकडे लपवा', 'फक्त मला दिसतील')}${t('noDl', 'nw/b_download', 'माझे फोटो डाउनलोड बंद', 'इतरांना सेव्ह करता येणार नाहीत')}
${t('blur', 'p_hide', 'संवेदनशील फोटो धूसर दाखवा', 'दाबल्यावरच दिसतील')}${t('kids', 'vd/v_kids', 'मुलांसाठी सुरक्षित मोड', 'वाईट शब्द व संवेदनशील पोस्ट लपतात')}${t('big', 'nw/n_dict', 'मोठी अक्षरं', 'आजी-आजोबांसाठी वाचायला सोपं')}</div>
${PS.sec('p_chai', 'शांत फीड')}<div class="ps-card0">${t('quiet', 'p_chai', '"आज इतकंच" खूण', 'नवीन पोस्ट संपल्या की फीडमध्ये सांगतो')}
<div class="ps-row">${I('nw/b_clock', 32)}<span><b>रोजची वेळ मर्यादा</b><small>आज ${MR(used)} मिनिटं पोस्ट बघितल्या</small></span></div><div class="ps-chips nopad">${[[0, 'बंद'], [15, '१५ मि'], [30, '३० मि'], [60, '१ तास']].map(([m, l]) => PS.chip('', l, s.limit === m, `PS.setLimit(${m})`)).join('')}</div></div>
${PS.sec('p_block', 'लपवलेलं व ब्लॉक')}<div class="ps-card0">${PS.row('p_hide', 'लपवलेल्या पोस्ट', MR(D.hidden.length) + ' पोस्ट', D.hidden.length ? `<button class="ps-chip xs" onclick="PS.unhideAll()">परत आणा</button>` : '')}
${D.blocked.length ? D.blocked.map((u) => `<div class="ps-row">${PS.av(u, 32)}<span><b>${U(PS.user(u).name)}</b><small>@${U(PS.user(u).h)}</small></span><button class="ps-chip xs" onclick="PS.unblock('${u}')">ब्लॉक काढा</button></div>`).join('') : PS.row('p_block', 'ब्लॉक केलेले', 'कोणी नाही', '')}</div>
<p class="ps-p">पोस्ट, फोटो व आवाज सध्या याच फोनमध्ये जपले जातात. टिटवीचा सर्व्हर जोडल्यावर तुमच्या लोकांपर्यंत पोहोचतील.</p></div>`;
  };

  // ---------- आकडेवारी ----------
  V.insights = (id) => {
    const p = PS.get(id); if (!p) return PS.head('आकडेवारी') + PS.empty('vd/v_chart', 'पोस्ट सापडली नाही');
    const c = PS.cnt(p); const max = Math.max(1, ...Object.values(c.x));
    const tile = (ic, n, l) => `<div>${I(ic, 30)}<b>${k(n)}</b><small>${l}</small></div>`;
    return PS.head('पोस्टची आकडेवारी', PS.mine(p) ? 'फक्त तुम्हाला दिसते' : esc(PS.user(p.u).name) + ' यांची पोस्ट') + `<div class="ps-panel pad">${PS.quoteBox(p)}
<div class="ps-tiles">${tile('p_views', c.v, 'जणांनी पाहिलं')}${tile('nw/b_heart', c.tot, 'प्रतिक्रिया')}${tile('nw/chat', c.r, 'उत्तरं')}${tile('p_repost', c.rp, 'पुन्हा पोस्ट')}${tile('p_quote', c.q, 'टीपसह')}${tile('nw/bmk', c.s, 'सेव्ह')}</div>
${PS.sec('nw/b_heart', 'प्रतिक्रिया')}${DATA.rx.map(([key, ic, l]) => `<div class="ps-bar">${I(ic, 26)}<span>${l}</span><i><em style="width:${Math.round(c.x[key] * 100 / max)}%"></em></i><b>${k(c.x[key])}</b></div>`).join('')}
${PS.mine(p) ? `<div class="ps-tip">${I('vd/v_chart', 24)}<span>आत्ता या फोनवरच्या आकड्यांवरून. टिटवीचा सर्व्हर जोडल्यावर इतर लोकांचे आकडेही इथे दिसतील.</span></div>` : ''}</div>`;
  };

  // ---------- गावकऱ्यांच्या टिपा ----------
  PS.rateNote = (nid, v) => { D.noteR[nid] = v; PS.save(); toast('धन्यवाद! तुमचं मत नोंदवलं'); PS.render(); };
  V.notes = (pid) => {
    const p = pid ? PS.get(pid) : null;
    const form = p ? `${PS.sec('nw/b_edit', 'या पोस्टवर टीप लिहा')}${PS.quoteBox(p)}<textarea id="psNt" class="ps-ta sm" maxlength="400" placeholder="खरी माहिती काय आहे? सोप्या शब्दांत, कोणाचाही अपमान न करता."></textarea><input id="psNs" class="ps-in" maxlength="120" placeholder="पुरावा / स्रोत (उदा. ग्रामपंचायतीची सूचना, अधिकृत साइट)"><button class="ps-btn grad wide" onclick="PS.sendNote('${pid}')">${I('p_note', 24)}टीप पाठवा</button>` : '';
    const need = Object.keys(DATA.notes || {}).map((n) => [n, DATA.notes[n]]);
    return PS.head('गावकऱ्यांच्या टिपा', 'खोट्या पोस्टवर खरी माहिती') + `<div class="ps-panel pad">${form}
<div class="ps-how">${[['nw/b_edit', 'गावकरी टीप लिहितात', 'पुराव्यासह, सोप्या शब्दांत'], ['mu/group', 'वेगवेगळ्या मतांच्या लोकांनी "उपयोगी" म्हटलं तरच दिसते', 'एका गटाच्या मतावर नाही'], ['nw/n_check', 'न्यूजमधल्या "खरं की खोटं" शी जोडलेली', 'तपासलेली माहिती एकाच ठिकाणी']].map(([ic, t, s]) => PS.row(ic, t, s, '')).join('')}</div>
${PS.sec('p_note', 'तुमचं मत हवं असलेल्या टिपा')}${need.map(([n, x]) => { const q = PS.get(x.post); return q ? PS.card(q) : ''; }).join('')}
${D.myNotes.length ? PS.sec('nw/l_note', 'माझ्या टिपा') + D.myNotes.map((n) => `<div class="ps-drow">${I('p_note', 30)}<span><b>${esc(n.text.slice(0, 60))}</b><small>${ago(n.t)} • तपासणीत</small></span></div>`).join('') : ''}
<button class="ps-btn ghost wide" onclick="window.openTab&&window.openTab('news')">${I('nw/n_check', 24)}न्यूजमध्ये "खरं की खोटं" बघा</button></div>`;
  };
  PS.sendNote = (pid) => {
    const t = (document.getElementById('psNt').value || '').trim(); const s = (document.getElementById('psNs').value || '').trim();
    if (t.length < 15) { toast('थोडं सविस्तर लिहा (किमान १५ अक्षरं)'); return; } if (!s) { toast('पुरावा / स्रोत लिहा'); return; }
    D.myNotes.unshift({ id: uid('n'), post: pid, text: t, src: s, t: Date.now() }); PS.save(); toast('टीप पाठवली, तपासणीनंतर दिसेल'); PS.S.arg = null; PS.render();
  };
})();

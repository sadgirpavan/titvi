// टिटवी म्युझिक — माझं संगीत, फोनमधील गाणी, माझं संगीत वर्ष, ड्रायव्हिंग मोड, डेटा व गुणवत्ता, हक्क व परवाने
(function () {
  const M = window.MU; if (!M) return;
  const { esc, MR, I, toast, fmt, cover, jsq, D, S, V } = M;
  const fsize = (b) => (b > 1048576 * 1024 ? MR((b / 1073741824).toFixed(1)) + ' GB' : b > 1048576 ? MR((b / 1048576).toFixed(1)) + ' MB' : MR(Math.max(1, Math.round(b / 1024))) + ' KB');
  M.fsize = fsize;
  const COLS = { gold: '#fde68a, #f59e0b', sky: '#bae6fd, #0284c7', indigo: '#c7d2fe, #4f46e5', green: '#bbf7d0, #16a34a', pink: '#fbcfe8, #db2777', violet: '#ddd6fe, #7c3aed', teal: '#99f6e4, #0d9488' };
  M.COLS = COLS;

  // ---------- माझं संगीत ----------
  S.libTab = 'pl';
  V.library = () => {
    const liked = M.likedList(); const off = Object.values(D.offline);
    const rec = D.recordings.length; const today = new Date().toDateString();
    const todayN = D.recent.length;
    const tile = (cls, title, sub, ill, go, sz) => `<button class="mu-tile ${cls}" onclick="${go}"><b>${title}</b><small>${sub}</small><span>${I(ill, sz || 74)}</span></button>`;
    const plRow = (p) => { const n = p.tracks.length; const offN = p.tracks.filter((t) => M.isOff(t) || t.kind === 'loc').length; return `<div class="mu-row card" onclick="MU.go('list',{k:'pl',id:'${p.id}'})"><span class="mu-plic big" style="background:linear-gradient(150deg,${COLS[p.col] || COLS.violet})">${I(p.ill, 42)}</span><div class="mu-rt"><b>${esc(p.name)}</b><small>${MR(n)} गाणी${p.note ? ' • ' + esc(p.note) : ''}</small></div>${n && offN === n ? I('b_check', 24) : n ? `<button class="mu-ib" onclick="event.stopPropagation();MU.go('list',{k:'pl',id:'${p.id}'});setTimeout(()=>MU.plAction('dl'),200)" aria-label="ऑफलाइन ठेवा">${I('b_download', 24)}</button>` : ''}<button class="mu-ib sm" onclick="event.stopPropagation();MU.plOpts('${p.id}')" aria-label="पर्याय">${I('b_more', 24)}</button></div>`; };
    return `<div class="mu-pg">
      ${M.head('माझं संगीत', 'प्लेलिस्ट, आवडती व ऑफलाइन', 'x_phones', `<button class="mu-newb" onclick="MU.newPlaylist()">${I('b_plus', 32)}नवीन</button>`)}
      <div class="mu-tiles">${tile('t-pink', 'आवडती गाणी', MR(liked.length) + ' गाणी', 'b_heart', "MU.go('list',{k:'liked'})")}${tile('t-violet', 'फोनमधील', MR(M.LOC.length) + ' गाणी', 'm_phone', "MU.go('phone')")}${tile('t-blue', 'अलीकडे ऐकलेली', MR(todayN) + ' गाणी', 'b_clock', "MU.go('list',{k:'recent'})", 70)}${tile('t-mag', 'रेकॉर्डिंग्ज', 'माझा आवाज • ' + MR(rec), 'm_duet', "MU.go('duet')", 76)}</div>
      <div class="mu-seg"><button class="${S.libTab === 'pl' ? 'on' : ''}" onclick="MU.S.libTab='pl';MU.render()">${I('m_playlist', 26)}माझ्या प्लेलिस्ट</button><button class="${S.libTab === 'off' ? 'on' : ''}" onclick="MU.S.libTab='off';MU.render()">${I('b_download', 24)}ऑफलाइन • ${MR(off.length)}</button></div>
      ${S.libTab === 'pl' ? `<div class="mu-cards">${D.playlists.map(plRow).join('')}</div>`
        : off.length ? `<div class="mu-cards">${M.regList('offl', off.map((o) => o.t)) && off.sort((a, b) => b.at - a.at).map((o) => M.row(o.t, 'offl', { cls: 'card', sub: () => (o.t.artist || '') + ' • ' + fsize(o.size), noOff: 1 })).join('')}</div>`
        : M.empty('m_offline', 'अजून ऑफलाइन गाणी नाहीत', 'गाण्याच्या ⋯ मेनूतून “ऑफलाइन ठेवा” निवडा — इंटरनेटशिवाय वाजतील')}
      <div class="mu-card row offc">${I('m_offline', 44)}<span class="t"><b>आवडती २० गाणी ऑफलाइन</b><small>आपोआप • ${D.set.wifiOnly ? 'फक्त Wi-Fi वर' : 'मोबाईल डेटावरही'} डाउनलोड</small></span>${M.sw(D.set.autoOff, "MU.toggleSet('autoOff');MU.autoOffline()", 'आपोआप ऑफलाइन')}</div>
      <div class="mu-quick">${[['m_trophy', 'माझं संगीत वर्ष', 'wrapped'], ['m_wheel', 'ड्रायव्हिंग मोड', 'drive'], ['m_gauge', 'डेटा व गुणवत्ता', 'quality'], ['m_shield', 'हक्क व परवाने', 'rights']].map(([ill, t, v]) => `<button onclick="MU.go('${v}')">${I(ill, 40)}<span>${t}</span></button>`).join('')}</div>
      ${M.miniHtml()}
    </div>`;
  };
  M.plOpts = (id) => { const p = M.pl(id); if (!p) return; M.sheet(p.name, `<div class="mu-menu"><button class="mu-mi" onclick="MU.closeSheet();MU.playList(MU.pl('${id}').tracks,0)">${I('b_playw', 32)}<span>वाजवा</span></button><button class="mu-mi" onclick="MU.renamePl('${id}')">${I('b_edit', 32)}<span>नाव बदला</span></button><button class="mu-mi red" onclick="MU.delPl('${id}')">${I('b_trash', 32)}<span>प्लेलिस्ट काढा</span></button></div>`, MR(p.tracks.length) + ' गाणी'); };

  // ---------- फोनमधील गाणी ----------
  S.phTab = 'songs'; S.phFolder = '';
  const TILE = [['m_diya', '#fdba74, #c2410c'], ['m_heart', '#f9a8d4, #be185d'], ['mic', '#86efac, #15803d'], ['m_tabla', '#93c5fd, #1d4ed8'], ['m_tutari', '#fde68a, #d97706'], ['m_rain', '#a5b4fc, #4338ca'], ['m_flute', '#99f6e4, #0f766e'], ['m_lotus', '#fbcfe8, #db2777']];
  const tileOf = (t) => TILE[M.hash(t.id) % TILE.length];
  M.pickFiles = (folder) => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'audio/*'; i.multiple = true; if (folder) { i.setAttribute('webkitdirectory', ''); i.setAttribute('directory', ''); } i.onchange = () => M.addFiles(i); i.click(); };
  V.phone = () => {
    const L = M.LOC; const total = L.reduce((s, t) => s + (t.size || 0), 0);
    const by = (k) => { const g = {}; L.forEach((t) => { const v = t[k] || (k === 'artist' ? 'माहीत नाही' : k === 'album' ? 'इतर' : 'इतर'); (g[v] = g[v] || []).push(t); }); return Object.entries(g).sort((a, b) => b[1].length - a[1].length); };
    const folders = by('folder');
    const list = S.phFolder ? L.filter((t) => (t[S.phTab === 'artists' ? 'artist' : S.phTab === 'albums' ? 'album' : 'folder'] || 'इतर') === S.phFolder || (S.phTab === 'artists' && !t.artist && S.phFolder === 'माहीत नाही')) : L;
    const chip = (k, ill, t) => `<button class="mu-chip img ${S.phTab === k ? 'on' : ''}" onclick="MU.S.phTab='${k}';MU.S.phFolder='';MU.render()">${I(ill, 24)}${t}</button>`;
    const fIll = (name, i) => (/download|डाउनलोड/i.test(name) ? 'b_download' : /record|रेकॉर्ड/i.test(name) ? 'mic' : /blue|ब्लूटूथ/i.test(name) ? 'm_speaker' : ['m_playlist', 'b_note', 'm_radio'][i % 3]);
    const groups = S.phTab === 'songs' ? null : by(S.phTab === 'folders' ? 'folder' : S.phTab === 'artists' ? 'artist' : 'album');
    const songRow = (t) => { M.reg(t); const [ill, col] = tileOf(t); const on = M.cur() && M.cur().id === t.id; return `<div class="mu-row ${on ? 'on' : ''}" onclick="MU.playFrom('phone','${jsq(t.id)}')"><span class="mu-plic big" style="background:linear-gradient(150deg,${col})">${I(ill, 34)}</span><div class="mu-rt"><b>${esc(t.title)}</b><small>${esc(t.artist ? t.artist + ' • ' : '')}${esc((t.mime.split('/')[1] || 'audio').toUpperCase().replace('MPEG', 'MP3'))} • ${fsize(t.size)}${t.dur ? ' • ' + fmt(t.dur) : ''}</small></div><button class="mu-ib" onclick="event.stopPropagation();MU.playFrom('phone','${jsq(t.id)}')" aria-label="वाजवा">${I(on && M.playing() ? 'b_pausew' : 'b_playw', 36)}</button><button class="mu-ib sm" onclick="event.stopPropagation();MU.menu('${jsq(t.id)}','phone')" aria-label="पर्याय">${I('b_more', 22)}</button></div>`; };
    M.regList('phone', list);
    return `<div class="mu-pg">
      ${M.head('फोनमधील गाणी', MR(L.length) + ' गाणी • ' + fsize(total) + ' • इंटरनेटशिवाय', 'm_phone', `<button class="mu-gb" onclick="MU.S.ssrc='phone';MU.go('search')" aria-label="फोनमधील गाणी शोधा">${I('b_search', 26)}</button>`)}
      <div class="mu-card row grad ph-add">${I('m_phone', 40)}<span class="t"><b>फोनमधली गाणी जोडा</b><small>${M.bgOk && M.bgOk() ? 'स्क्रीन बंद केली तरी वाजतात' : 'एक-एक गाणी किंवा पूर्ण फोल्डर'}</small></span><button class="mu-whiteb" onclick="MU.pickFiles(true)">${I('b_repeat', 24)}फोल्डर</button></div>
      <div class="mu-chips">${chip('songs', 'b_note', 'गाणी')}${chip('folders', 'm_playlist', 'फोल्डर')}${chip('artists', 'group', 'कलाकार')}${chip('albums', 'b_star', 'अल्बम')}</div>
      ${S.phTab === 'songs' && folders.length > 1 ? `<div class="mu-folders">${folders.slice(0, 3).map(([n, l], i) => `<button onclick="MU.S.phTab='folders';MU.S.phFolder='${jsq(n)}';MU.render()">${I(fIll(n, i), 34)}<b>${esc(n)}</b><small>${MR(l.length)} फाइल्स</small></button>`).join('')}</div>` : ''}
      ${!L.length ? M.empty('m_phone', 'अजून गाणी जोडलेली नाहीत', 'खालचं “फाईल जोडा” दाबा आणि फोनमधली MP3 गाणी निवडा. ती टिटवीमध्ये सुरक्षित राहतील.', `<button class="mu-btn" onclick="MU.pickFiles()">${I('b_plus', 24)}गाणी निवडा</button>`)
        : groups && !S.phFolder ? `<div class="mu-cards">${groups.map(([n, l], i) => `<button class="mu-row card" onclick="MU.S.phFolder='${jsq(n)}';MU.render()"><span class="mu-plic big" style="background:linear-gradient(150deg,${TILE[i % TILE.length][1]})">${I(S.phTab === 'artists' ? 'group' : S.phTab === 'albums' ? 'b_star' : fIll(n, i), 34)}</span><div class="mu-rt"><b>${esc(n)}</b><small>${MR(l.length)} गाणी</small></div>${I('b_chev', 18)}</button>`).join('')}</div>`
        : `${S.phFolder ? `<div class="mu-lab row"><b>${esc(S.phFolder)}</b><button class="mu-all" onclick="MU.S.phFolder='';MU.render()">${I('b_close', 16)}सगळी</button></div>` : M.sec('b_note', 'सगळी गाणी', '<button class="mu-sortb">' + I('b_star', 18) + 'क्रम: नाव</button>')}<div class="mu-list">${list.slice(0, 200).map(songRow).join('')}</div>`}
      <div class="mu-fixbot two"><button onclick="MU.pickFiles()">${I('b_plus', 28)}फाईल जोडा</button><button class="hl" onclick="MU.playList(MU.LISTS.phone||[],0)">${I('b_playw', 36)}सगळी वाजवा</button></div>
    </div>`;
  };
  M.after.phone = () => { if (!M.locLoaded) M.loadLocal().then(() => M.render()); };

  // ---------- माझं संगीत वर्ष ----------
  V.wrapped = () => {
    const y = new Date().getFullYear(); const st = D.stats[y];
    const head = M.head('माझं संगीत वर्ष ' + MR(y), 'तुमचं वर्षभराचं संगीत, एका नजरेत', 'm_trophy');
    if (!st || st.sec < 60) return `<div class="mu-pg gold">${head}${M.empty('m_trophy', 'अजून पुरेसं संगीत ऐकलं नाही', 'गाणी ऐकत राहा — इथे तुमची वर्षभराची आकडेवारी तयार होईल', `<button class="mu-btn" onclick="MU.home()">${I('b_note', 22)}गाणी ऐका</button>`)}</div>`;
    const mins = Math.round(st.sec / 60);
    const top = Object.entries(st.songs).sort((a, b) => b[1].sec - a[1].sec)[0];
    const gTop = Object.entries(st.genres).sort((a, b) => b[1] - a[1])[0];
    const hTop = st.hours.indexOf(Math.max(...st.hours));
    const hLabel = hTop >= 4 && hTop < 12 ? 'सकाळी' : hTop < 17 ? 'दुपारी' : hTop < 21 ? 'संध्याकाळी' : 'रात्री';
    const days = Object.keys(st.days).sort(); let streak = 0, best = 0, prev = null;
    days.forEach((d) => { const t = new Date(d).getTime(); streak = prev && t - prev <= 86400000 * 1.5 ? streak + 1 : 1; best = Math.max(best, streak); prev = t; });
    const arts = Object.entries(st.artists).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const mx = Math.max(1, ...st.mon); const mN = ['जा', 'फे', 'मा', 'ए', 'मे', 'जू', 'जु', 'ऑ', 'स', 'ऑ', 'नो', 'डि'];
    const gName = gTop ? M.gName(gTop[0]) || ({ trend: 'ट्रेंडिंग', other: 'इतर' })[gTop[0]] || gTop[0] : '—';
    const gImg = gTop && M.GEN[gTop[0]] ? M.GEN[gTop[0]].img : 'b_note';
    const medal = ['#fde68a, #d97706', '#e5e7eb, #9ca3af', '#fdba74, #9a3412'];
    const share = `माझं संगीत वर्ष ${y} 🎧\n${mins} मिनिटं संगीत ऐकलं!\nआवडता प्रकार: ${gName}${top ? '\nसर्वात जास्त: ' + top[1].t : ''}`;
    M._wrapText = share;
    return `<div class="mu-pg gold">${head}
      <div class="mu-wbig"><span class="tro">${I('m_trophy', 112)}</span><span class="st">${I('b_star', 26)}</span><small>या वर्षी तुम्ही ऐकलं</small><b>${MR(mins.toLocaleString('en-IN'))}</b><em>मिनिटं संगीत</em><p>म्हणजे जवळपास ${MR(Math.max(1, Math.round(mins / 1440)))} दिवस गाणीच गाणी!</p></div>
      <div class="mu-wgrid"><div class="gold">${gImg.startsWith('g_') ? `<img class="crop" src="${M.IMG}${gImg}.webp" alt="">` : I(gImg, 46)}<small>आवडता प्रकार</small><b>${esc(gName)}</b></div>
        <div class="glass">${top ? `<img class="cv" src="${esc(top[1].art || cover({ id: top[0] }))}" alt="">` : ''}<small>सर्वात जास्त ऐकलेलं</small><b>${top ? esc(top[1].t) : '—'}</b><em>${top ? MR(top[1].n) + ' वेळा' : ''}</em></div>
        <div class="indigo">${I('m_night', 46)}<small>आवडती वेळ</small><b>${hLabel} ${MR(hTop)} च्या सुमारास</b></div>
        <div class="fire">${I('flame', 46)}<small>सलग ऐकलं</small><b>${MR(best)} दिवस</b></div></div>
      ${arts.length ? M.sec('group', 'तुमचे टॉप कलाकार') + `<div class="mu-list">${arts.map(([n, s], i) => `<div class="mu-row"><span class="mu-medal" style="background:linear-gradient(150deg,${medal[i]})">${MR(i + 1)}</span><img class="mu-cv round" src="${esc(cover({ id: n }))}" alt=""><div class="mu-rt"><b>${esc(n)}</b><small>${MR(Math.round(s / 60).toLocaleString('en-IN'))} मिनिटं</small></div></div>`).join('')}</div>` : ''}
      <div class="mu-card"><div class="mu-ch">${I('b_clock', 22)}<b>महिन्यानुसार ऐकणं</b><em class="v">${['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'][st.mon.indexOf(mx)]} सर्वात जास्त</em></div>
        <div class="mu-bars" role="img" aria-label="महिन्यानुसार ऐकलेल्या मिनिटांचा आलेख">${st.mon.map((v, i) => `<span><i class="${v === mx ? 'top' : ''}" style="height:${Math.max(4, Math.round((v / mx) * 70))}px"></i><small>${mN[i]}</small></span>`).join('')}</div></div>
      <div class="mu-fixbot two"><button class="hl gold" onclick="MU.wrapStatus()">${I('ring', 32)}स्टेटसवर शेअर</button><button onclick="MU.wrapSend()">${I('b_share', 28)}पाठवा</button></div>
    </div>`;
  };
  M.wrapStatus = () => { if (window.openTab) window.openTab('status'); setTimeout(() => { if (window.stTextNew) window.stTextNew(M._wrapText, 'linear-gradient(160deg,#4a1d6e,#be185d)'); }, 150); };
  M.wrapSend = () => { const chats = (window.titviChatList && window.titviChatList()) || []; if (!chats.length) { toast('आधी एखादी चॅट सुरू करा'); return; } M.sheet('कोणाला पाठवायचं?', `<div class="mu-menu">${chats.slice(0, 30).map((c) => `<button class="mu-mi" onclick="window.addChatAttachmentTo('${jsq(c.id)}',{text:MU._wrapText});MU.closeSheet();MU.toast('पाठवलं ✓')"><span class="mu-av">${esc((c.name || '?').slice(0, 2))}</span><span>${esc(c.name)}</span></button>`).join('')}</div>`); };

  // ---------- ड्रायव्हिंग / शेती मोड ----------
  M.driveMode = (k) => { D.set.drive = k; M.save(); M.setEq('car'); toast(k === 'car' ? 'गाडी मोड — आवाज गाडीसाठी' : 'शेती मोड — मोठा आवाज'); M.render(); };
  M.vol = (d) => { D.set.vol = Math.max(0.1, Math.min(1, (D.set.vol == null ? 1 : D.set.vol) + d)); M.save(); M.applyVol(); toast('आवाज ' + MR(Math.round(D.set.vol * 100)) + '%'); };
  V.drive = () => {
    const t = M.cur(); const Q = M.Q; const nx = t && Q.list[Q.idx + 1];
    return `<div class="mu-pg mu-drive">
      ${M.head('ड्रायव्हिंग मोड', 'मोठी बटणं • आवाजाने चालवा', 'm_wheel')}
      <div class="mu-seg big"><button class="${D.set.drive === 'car' ? 'on or' : ''}" onclick="MU.driveMode('car')">${I('m_wheel', 32)}गाडी</button><button class="${D.set.drive === 'farm' ? 'on gr' : ''}" onclick="MU.driveMode('farm')">${I('m_tractor', 34)}शेती / ट्रॅक्टर</button></div>
      ${t ? `<div class="mu-dnow" onclick="MU.go('player')"><img src="${esc(cover(t))}" alt=""><span><em>आता वाजत आहे</em><b>${esc(t.title)}</b><small>${esc(t.artist || '')}</small></span></div>` : `<button class="mu-dnow" onclick="MU.go('search')">${I('b_search', 80)}<span><em>गाणं निवडा</em><b>शोधा किंवा बोलून सांगा</b></span></button>`}
      <div class="mu-dctl"><button onclick="MU.next(-1)" aria-label="मागचं गाणं">${I('b_prev', 56)}</button><button class="big" data-mu-pp="c" data-s="120" onclick="MU.toggle()" aria-label="थांबवा/वाजवा">${I(M.playing() ? 'b_pause' : 'b_play', 120)}</button><button onclick="MU.next(1)" aria-label="पुढचं गाणं">${I('b_next', 56)}</button></div>
      <button class="mu-dvoice" onclick="MU.voice()"><span>${I('mic', 50)}</span><span><b>बोलून सांगा</b><small>“पुढचं गाणं” • “अभंग लाव” • “थांब”</small></span></button>
      <div class="mu-d3"><button onclick="MU.vol(-0.1)">${I('m_speaker', 44)}आवाज −</button><button onclick="MU.vol(0.1)">${I('m_speaker', 44)}आवाज +</button><button class="pk" onclick="MU.like(MU.cur())">${I(t && M.isLiked(t) ? 'b_heart' : 'b_heartoff', 44)}आवडलं</button></div>
      ${nx ? `<div class="mu-nowcard flat" onclick="MU.next(1)"><img src="${esc(cover(nx))}" alt=""><span><small>पुढे वाजणार</small><b>${esc(nx.title)}</b></span>${I('b_next', 30)}</div>` : ''}
      <div class="mu-note gold">${I('m_shield', 34)}<span>गाडी चालवताना फोनकडे पाहू नका — आवाजाने सांगा</span></div>
    </div>`;
  };

  // ---------- डेटा व गुणवत्ता ----------
  S.qNet = (navigator.connection && navigator.connection.type === 'wifi') ? 'wifi' : 'mob';
  M.setQuality = (v) => { if (S.qNet === 'wifi') D.set.qualityWifi = v; else D.set.quality = v; M.save(); if (window.titviSetting) { try { window.titviSetting('musicQuality', v === 'low' ? 'low' : v === 'high' ? 'high' : 'normal'); } catch (e) {} } M.render(); };
  M.setLimit = () => { const v = parseInt(prompt('ऑफलाइन गाण्यांसाठी जास्तीत जास्त जागा (MB मध्ये)', D.set.limitMB) || '', 10); if (v >= 100) { D.set.limitMB = v; M.save(); M.render(); } };
  M.cacheSize = () => { let n = 0; try { n += (localStorage.getItem('titvi_mu_lyr') || '').length * 2; } catch (e) {} return n; };
  M.clearCache = () => { try { localStorage.removeItem('titvi_mu_lyr'); sessionStorage.removeItem('titvi_au_host'); } catch (e) {} M.lyr = null; toast('कॅशे साफ केली ✓ — ऑफलाइन गाणी सुरक्षित'); M.render(); };
  V.quality = () => {
    const mk = new Date().toISOString().slice(0, 7); const dd = D.data.m === mk ? D.data : { sec: 0, saved: 0 };
    const usedMB = (dd.sec * M.kbps()) / 8 / 1024; const savedMB = (dd.saved * 128) / 8 / 1024;
    const q = S.qNet === 'wifi' ? D.set.qualityWifi : D.set.quality;
    const opt = (v, ill, t, s) => `<button class="${q === v ? 'on' : ''}" aria-pressed="${q === v}" onclick="MU.setQuality('${v}')">${I(ill, 36)}<span><b>${t}</b><small>${s}</small></span>${q === v ? I('b_check', 26) : '<i></i>'}</button>`;
    const offB = M.offSize(); const lim = D.set.limitMB * 1048576;
    return `<div class="mu-pg">
      ${M.head('डेटा व गुणवत्ता', 'कमी डेटामध्ये चांगलं ऐका', 'm_gauge')}
      <div class="mu-card row datac">${I('m_gauge', 62)}<span class="t"><small>या महिन्यात संगीतासाठी डेटा (अंदाजे)</small><b class="big">${MR(usedMB < 10 ? usedMB.toFixed(1) : Math.round(usedMB))} MB</b><i class="mu-minibar"><i style="width:${Math.min(100, usedMB / 10)}%"></i></i><small>ऑफलाइन गाण्यांमुळे ${MR(Math.round(savedMB))} MB वाचले</small></span></div>
      <div class="mu-seg"><button class="${S.qNet === 'mob' ? 'on' : ''}" onclick="MU.S.qNet='mob';MU.render()">${I('m_phone', 26)}मोबाईल डेटा</button><button class="${S.qNet === 'wifi' ? 'on' : ''}" onclick="MU.S.qNet='wifi';MU.render()">${I('b_globe', 24)}Wi-Fi</button></div>
      <div class="mu-opts">${opt('low', 'cloud', 'लो — डेटा बचत', 'एका गाण्याला सुमारे १ MB • लहान कव्हर')}${opt('normal', 'm_gauge', 'सामान्य', 'एका गाण्याला सुमारे ३ MB')}${opt('high', 'b_star', 'उच्च', 'एका गाण्याला सुमारे ८ MB')}</div>
      <div class="mu-list">
        <div class="mu-srow2">${I('m_phone', 32)}<span class="t"><b>थांबल्यावर पुन्हा सुरू</b><small>कॉल किंवा दुसऱ्या ॲपनंतर परत आल्यावर गाणं सुरू</small></span>${M.sw(D.set.resume, "MU.toggleSet('resume')", 'पुन्हा सुरू')}</div>
        <div class="mu-srow2">${I('heat', 32)}<span class="t"><b>उष्णता / बॅटरी रक्षक</b><small>बॅटरी कमी असताना डेटा व काम कमी</small></span>${M.sw(D.set.heat, "MU.toggleSet('heat')", 'उष्णता रक्षक')}</div>
        <div class="mu-srow2">${I('b_globe', 32)}<span class="t"><b>फक्त Wi-Fi वर डाउनलोड</b><small>मोबाईल डेटा वाचतो</small></span>${M.sw(D.set.wifiOnly, "MU.toggleSet('wifiOnly')", 'फक्त Wi-Fi')}</div>
      </div>
      <div class="mu-card"><div class="mu-ch">${I('b_download', 32)}<span class="t"><b>ऑफलाइन गाण्यांची जागा</b><small>${MR(Object.keys(D.offline).length)} गाणी • ${fsize(offB)} / मर्यादा ${fsize(lim)}</small></span><button class="mu-pillb" onclick="MU.setLimit()">${I('b_edit', 20)}बदला</button></div><i class="mu-minibar big"><i style="width:${Math.min(100, (offB / lim) * 100)}%"></i></i></div>
      <div class="mu-fixbot clean">${I('clean', 42)}<span class="t"><b>कॅशे ${fsize(M.cacheSize())}</b><small>ऑफलाइन गाणी सुरक्षित राहतील</small></span><button class="red" onclick="MU.clearCache()">${I('b_trash', 26)}साफ करा</button></div>
    </div>`;
  };

  // ---------- हक्क व परवाने ----------
  M.report = () => { const t = M.cur(); const v = (prompt('काय चुकीचं दिसलं? (गाण्याचं नाव व कारण लिहा)', t ? t.title + ' — ' : '') || '').trim(); if (!v) return; D.reports.push({ text: v.slice(0, 300), at: Date.now(), song: t ? t.id : '' }); M.save(); toast('धन्यवाद — तक्रार नोंदवली ✓'); };
  M.openUrl = (u) => { try { window.open(u, '_blank'); } catch (e) { location.href = u; } };
  V.rights = () => {
    const card = (ill, bg, t, s, badge) => `<div class="mu-card row">${`<span class="mu-plic big" style="background:linear-gradient(150deg,${bg})">${I(ill, 40)}</span>`}<span class="t"><b>${t}</b><small>${s}</small></span>${badge || ''}</div>`;
    return `<div class="mu-pg">
      ${M.head('हक्क व परवाने', 'सुरक्षित व कायदेशीर संगीत', 'm_shield')}
      <div class="mu-rhero"><span>${I('m_shield', 96)}</span><b>टिटवीत फक्त परवानगी असलेलं संगीत</b><small>कलाकारांचा हक्क जपतो आणि तुम्हाला सुरक्षित ठेवतो</small></div>
      ${card('b_globe', 'rgba(56,189,248,.35), rgba(37,99,235,.25)', 'ओपन प्लॅटफॉर्मवरील गाणी', 'Audius वर कलाकारांनी स्वतः मोफत ऐकायला दिलेली', `<span class="mu-okb">${I('b_check', 16)}परवानगी</span>`)}
      ${card('m_phone', 'rgba(168,85,247,.38), rgba(236,72,153,.22)', 'फोनमधील तुमची गाणी', 'फक्त तुमच्या फोनमध्ये वाजतात, कुठेही अपलोड होत नाहीत')}
      ${card('mic', 'rgba(34,197,94,.35), rgba(13,148,136,.22)', 'तुमचं स्वतःचं संगीत', 'रेकॉर्डिंग व कव्हरचे हक्क तुमचेच')}
      ${card('m_lyrics', 'rgba(251,191,36,.35), rgba(234,88,12,.22)', 'लिरिक्स', 'टिटवी बोल आपोआप आणत नाही; फक्त तुम्ही स्वतः लिहिलेले दिसतात')}
      <div class="mu-card row warn">${I('b_bell', 40)}<span class="t"><b>चुकीचं गाणं दिसलं?</b><small>आम्हाला कळवा, लगेच तपासू</small></span><button class="mu-whiteb red" onclick="MU.report()">${I('b_edit', 22)}कळवा</button></div>
      <div class="mu-card artist"><div class="mu-ch">${I('m_duet', 50)}<span class="t"><b>तुम्ही कलाकार आहात?</b><small>तुमचं गाणं Audius वर अपलोड करा — ते टिटवीमध्येही दिसेल</small></span></div>
        <div class="mu-row2"><button class="mu-btn" onclick="MU.openUrl('https://audius.co/signup')">${I('b_plus', 24)}गाणं अपलोड</button><button class="mu-btn ghost" onclick="MU.openUrl('https://audius.co/legal/terms-of-use')">${I('m_shield', 24)}नियम वाचा</button></div></div>
      <div class="mu-safe">${I('b_check', 24)}सुरक्षित व कायदेशीर वापर ही आमची प्राथमिकता</div>
    </div>`;
  };
})();

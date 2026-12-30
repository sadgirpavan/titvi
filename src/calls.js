// टिटवी कॉल्स — इतिहास, आवडते, कीपॅड (फोनचा SIM कॉल), कॅमेरा-तपासणी, ठरवलेले कॉल व निमंत्रण, आठवण, नोट्स,
// स्वतःचे रिंगटोन, शांत वेळ, आठवड्याचा हिशोब. खरे इंटरनेट कॉल cloud-more.js (TitviRTC) मधून जातात.
(function () {
  const KEY = 'titvi_calls_v2', OLD = 'titvi_calls_v1';
  const MIN = 6e4, HR = 36e5, DAY = 864e5;
  const IC = (n) => (n.includes('/') ? `./img/${n}.webp` : `./img/cl/cl_${n}.webp`);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);
  const LOC = () => { const l = document.documentElement.lang || 'mr'; return l === 'mr' ? 'mr-IN' : l === 'en' ? 'en-IN' : l; };
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const hue = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 360; return h; };
  const SERVER = () => !!(window.TitviCloud && window.TitviCloud.callsReady);

  const RINGS = { titvi: 'टिटवी (पक्ष्याची शीळ)', bell: 'घंटी', flute: 'बासरी', dholki: 'ढोलकी', soft: 'शांत किणकिण' };

  function seed() {
    const t = Date.now();
    return [
      { id: 'k1', name: 'राहुल देशमुख', kind: 'audio', dir: 'out', at: t - 40 * MIN, dur: 198 },
      { id: 'k2', name: 'प्रिया पाटील', kind: 'video', dir: 'missed', at: t - 2 * HR },
      { id: 'k3', name: 'प्रिया पाटील', kind: 'video', dir: 'missed', at: t - 2 * HR - 4 * MIN },
      { id: 'k4', name: 'सतीश काळे', kind: 'audio', dir: 'in', at: t - 5 * HR, dur: 105 },
      { id: 'k5', name: 'स्नेहा सावंत', kind: 'video', dir: 'in', at: t - DAY - 3 * HR, dur: 754 },
      { id: 'k6', name: 'कुटुंब', kind: 'group', dir: 'out', at: t - DAY - 6 * HR, dur: 1520, members: ['राहुल देशमुख', 'प्रिया पाटील', 'सतीश काळे'] },
      { id: 'k7', name: 'अमित साळुंखे', kind: 'audio', dir: 'missed', at: t - 2 * DAY - 2 * HR },
      { id: 'k8', name: 'किरण जोशी', kind: 'audio', dir: 'out', at: t - 3 * DAY, dur: 62 },
      { id: 'k9', name: 'राहुल देशमुख', kind: 'video', dir: 'in', at: t - 4 * DAY, dur: 912 }
    ];
  }
  function migrate() {
    try {
      const old = JSON.parse(localStorage.getItem(OLD) || 'null');
      if (!Array.isArray(old) || !old.length) return null;
      const t = Date.now();
      return old.map((c, i) => {
        const dir = c.status === 'incoming' || c.dir === 'in' ? 'in' : c.status === 'missed' || c.dir === 'missed' ? 'missed' : 'out';
        const m = /^(\d+):(\d+)$/.exec(c.duration || '');
        return { id: c.id || 'o' + i, name: c.name || 'अज्ञात', kind: c.type === 'video' ? 'video' : 'audio', dir, at: c.at || c.startedAt || t - (i + 1) * HR, dur: m ? +m[1] * 60 + +m[2] : 0 };
      });
    } catch (e) { return null; }
  }
  const blank = () => ({ log: migrate() || seed(), fav: ['राहुल देशमुख', 'प्रिया पाटील', 'आई'], sched: [], rem: [], notes: {}, phone: {}, ring: {}, defRing: 'titvi', block: [], quiet: { on: false, from: '22:00', to: '07:00' }, seenAt: 0 });
  let D;
  try { D = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { D = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); return true; } catch (e) { toast('फोनमध्ये जागा कमी आहे — कॉलची माहिती जतन झाली नाही'); return false; } };
  if (!localStorage.getItem(KEY)) save();

  const REAL = () => !!(window.TitviCloud && window.TitviCloud.logged());
  let view = 'home', filter = 'all', q = '', searching = false, sheet = null, call = null, lobby = null, keypad = '';

  // ---------- लोक ----------
  function people() {
    const l = ((window.titviChatList && window.titviChatList()) || []).filter((c) => !c.group && !c.self);
    const out = l.map((c) => ({ name: c.name, av: c.avatar || '', chat: c.id }));
    (REAL() ? [] : ['आई', 'बाबा']).forEach((n) => { if (!out.some((p) => p.name === n)) out.push({ name: n, av: '', chat: '' }); });
    D.log.forEach((c) => { if (c.kind !== 'group' && !out.some((p) => p.name === c.name)) out.push({ name: c.name, av: '', chat: '' }); });
    return out;
  }
  const person = (name) => people().find((p) => p.name === name) || { name, av: '', chat: '' };
  function avatar(name, size, cls = '') {
    const p = person(name), s = size || 44;
    if (p.av && /\.(png|jpe?g|webp)$|^data:image\/jpeg;base64,/i.test(p.av)) return `<span class="tc-av ${cls}" style="width:${s}px;height:${s}px"><img src="${esc(p.av)}" alt="" /></span>`;
    const h = hue(name);
    return `<span data-notr class="tc-av ${cls}" style="width:${s}px;height:${s}px;font-size:${Math.round(s * 0.42)}px;background:linear-gradient(135deg,hsl(${h},85%,68%),hsl(${(h + 40) % 360},75%,52%))">${esc(String(name).charAt(0))}</span>`;
  }
  const groupAv = (members, size) => `<span class="tc-gav" style="width:${size}px;height:${size}px">${members.slice(0, 3).map((m) => avatar(m, Math.round(size * 0.58))).join('')}</span>`;

  // ---------- वेळ ----------
  const dur = (s) => { s = Math.round(s || 0); if (!s) return ''; const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h ? `${MR(h)} ता ${MR(m)} मि` : m ? `${MR(m)} मि ${MR(x)} से` : `${MR(x)} से`; };
  const clock = (t) => new Date(t).toLocaleTimeString(LOC(), { hour: 'numeric', minute: '2-digit' });
  function dayLabel(t) {
    const d = new Date(t), n = new Date(); const a = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
    if (t >= a) return 'आज'; if (t >= a - DAY) return 'काल';
    return d.toLocaleDateString(LOC(), { weekday: 'long', day: 'numeric', month: 'long' });
  }
  function until(t) {
    const m = Math.round((t - Date.now()) / MIN);
    if (m <= 0) return 'आत्ता'; if (m < 60) return `${MR(m)} मिनिटांनी`; if (m < 24 * 60) return `${MR(Math.round(m / 60))} तासांनी`;
    return new Date(t).toLocaleDateString(LOC(), { day: 'numeric', month: 'short' }) + ', ' + clock(t);
  }
  const DIR = { in: ['आलेला', '↙', 'in'], out: ['केलेला', '↗', 'out'], missed: ['मिस्ड', '↙', 'miss'] };
  const KIND = { audio: 'आवाज कॉल', video: 'व्हिडिओ', group: 'ग्रुप', sim: 'फोन (SIM)' };

  // ---------- मुख्य पान ----------
  // गोल, लहान 3D बटणे (एका ओळीत सहा)
  function tile(ic, t, s, fn, tint) { return `<button class="tc-tile" style="--tt:${tint}" onclick="${fn}" title="${s}" aria-label="${s}"><span class="tc-tc"><img src="${IC(ic)}" alt="" /></span><b>${t}</b></button>`; }
  function homeHtml() {
    const missedNew = D.log.filter((c) => c.dir === 'missed' && c.at > D.seenAt).length;
    const up = upcoming();
    const favs = D.fav.filter((n) => !D.block.includes(n));
    let rows = D.log.filter((c) => filter === 'all' || (filter === 'missed' && c.dir === 'missed') || (filter === 'in' && c.dir === 'in') || (filter === 'out' && c.dir === 'out') || (filter === c.kind));
    if (q) rows = rows.filter((c) => c.name.includes(q) || (c.members || []).some((m) => m.includes(q)));
    rows = rows.slice().sort((a, b) => b.at - a.at);
    // सलग एकाच व्यक्तीचे सारखे कॉल एकत्र
    const groups = [];
    rows.forEach((c) => { const g = groups[groups.length - 1]; if (g && g.name === c.name && g.dir === c.dir && g.kind === c.kind && g.at - c.at < 30 * MIN && dayLabel(g.at) === dayLabel(c.at)) g.n++; else groups.push(Object.assign({ n: 1 }, c)); });
    let lastDay = '', list = '';
    groups.forEach((c) => {
      const dl = dayLabel(c.at); if (dl !== lastDay) { list += `<div class="tc-day">${dl}</div>`; lastDay = dl; }
      const d = DIR[c.dir] || DIR.out;
      list += `<div class="tc-row ${c.dir === 'missed' ? 'miss' : ''}" onclick="TC.who('${esc(c.id)}')">
        ${c.kind === 'group' ? groupAv(c.members || [], 42) : avatar(c.name, 42)}
        <div class="tc-rmain"><b>${U(c.name)}${c.n > 1 ? ` <em>(${MR(c.n)})</em>` : ''}</b>
          <span><i class="tc-dir ${d[2]}">${d[1]}</i><em>${d[0]}</em> • <em>${KIND[c.kind] || ''}</em>${c.failed ? ' • <em>जोडला नाही</em>' : c.dur ? ' • ' + dur(c.dur) : ''}</span></div>
        <small class="tc-time">${clock(c.at)}</small>
        <button class="tc-mini" onclick="event.stopPropagation();TC.redo('${esc(c.id)}')" aria-label="पुन्हा कॉल"><img src="${IC(c.kind === 'video' ? 'video' : c.kind === 'group' ? 'group' : c.kind === 'sim' ? 'sim' : 'phone')}" alt="" /></button>
      </div>`;
    });
    const chips = [['all', 'सगळे'], ['missed', 'मिस्ड'], ['in', 'आलेले'], ['out', 'केलेले'], ['video', 'व्हिडिओ'], ['group', 'ग्रुप']]
      .map(([k, t]) => `<button class="tc-chip${filter === k ? ' on' : ''}" onclick="TC.filter('${k}')">${t}</button>`).join('');
    return `<div class="tc-wrap" id="tcWrap">
      <div class="tc-head"><div><h2>कॉल्स</h2><small>आवाज • व्हिडिओ • ग्रुप • फोन</small></div>
        <button class="tc-hb${D.quiet.on ? ' on' : ''}" onclick="TC.quietSheet()" aria-label="शांत वेळ"><img src="${IC('moon')}" alt="" /></button>
        <button class="tc-hb" onclick="TC.search()" aria-label="शोधा"><img src="${IC('mu/b_search')}" alt="" /></button></div>
      ${searching ? `<div class="tc-search"><input id="tcQ" value="${esc(q)}" placeholder="नाव शोधा…" oninput="TC.q(this.value)" autocomplete="off" /></div>` : ''}
      <div class="tc-tiles">
        ${tile('phone', 'कॉल', 'नवीन आवाज कॉल', "TC.pick('audio')", '#dcfce7')}${tile('video', 'व्हिडिओ', 'व्हिडिओ कॉल', "TC.pick('video')", '#ede9fe')}${tile('group', 'ग्रुप', 'ग्रुप कॉल', 'TC.pickGroup()', '#fce7f3')}${tile('keypad', 'कीपॅड', 'फोन (SIM) कॉल', "TC.go('keypad')", '#dbeafe')}${tile('sched', 'ठरवा', 'कॉल ठरवा व निमंत्रण', 'TC.schedSheet()', '#fef3c7')}${tile('flip', 'कॅमेरा', 'कॉलआधी कॅमेरा तपासा', "TC.go('lobby')", '#f3e8ff')}
      </div>
      ${missedNew ? `<div class="tc-miss" onclick="TC.filter('missed')"><img src="${IC('missed')}" alt="" /><div><b>${MR(missedNew)} मिस्ड कॉल</b><small>टॅप करून पाहा आणि परत कॉल करा</small></div><span>पाहा ›</span></div>` : ''}
      ${up.length ? `<div class="tc-sec"><b>पुढचे कॉल आणि आठवणी</b></div><div class="tc-ups">${up.map(upHtml).join('')}</div>` : ''}
      <div class="tc-sec"><b>आवडते</b><small>एका टॅपवर कॉल</small></div>
      <div class="tc-favs">${favs.map((n) => `<button class="tc-fav" onclick="TC.whoName('${esc(n)}')">${avatar(n, 50)}<img class="st" src="${IC('star')}" alt="" /><span>${U(n.split(' ')[0])}</span></button>`).join('')}
        <button class="tc-fav add" onclick="TC.favAdd()"><span class="tc-av" style="width:50px;height:50px"><img src="${IC('adduser')}" alt="" /></span><span>जोडा</span></button></div>
      <div class="tc-chips">${chips}</div>
      <div class="tc-list">${list || `<div class="tc-empty"><img src="${IC('phone')}" alt="" /><b>${q ? 'काही सापडलं नाही' : 'इथे अजून कॉल नाहीत'}</b></div>`}</div>
      ${statsHtml()}
      <p class="tc-note">${REAL() ? '🔐 टिटवी कॉल मोफत आणि सांकेतिक असतो. दोघांकडे इंटरनेट हवं.' : 'खरे कॉल करायला चॅट पानावरून लॉगिन करा. तोपर्यंत कीपॅडवरून फोनचा (SIM) कॉल करता येतो.'}</p>
    </div>`;
  }
  function statsHtml() {
    const t = Date.now(), wk = D.log.filter((c) => c.at > t - 7 * DAY && c.dur);
    const total = wk.reduce((a, c) => a + c.dur, 0);
    const days = [...Array(7)].map((_, i) => { const s = new Date(); s.setHours(0, 0, 0, 0); const a = s.getTime() - (6 - i) * DAY; return { a, v: wk.filter((c) => c.at >= a && c.at < a + DAY).reduce((x, c) => x + c.dur, 0) }; });
    const max = Math.max(1, ...days.map((d) => d.v));
    const by = {}; wk.forEach((c) => { by[c.name] = (by[c.name] || 0) + c.dur; });
    const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0];
    return `<div class="tc-stats"><div class="tc-sth"><img src="${IC('stats')}" alt="" /><div><b>${total ? 'या आठवड्यात ' + dur(total) + ' बोललात' : 'या आठवड्यातले कॉल'}</b><small>${top ? 'सगळ्यात जास्त: ' + esc(top[0]) : 'अजून कॉल नाहीत'}</small></div></div>
      <div class="tc-bars">${days.map((d) => `<div><i style="height:${Math.max(4, d.v / max * 40)}px"></i><span>${new Date(d.a).toLocaleDateString(LOC(), { weekday: 'narrow' })}</span></div>`).join('')}</div></div>`;
  }
  function upcoming() {
    const t = Date.now() - 30 * MIN;
    return [...D.sched.filter((s) => s.at > t).map((s) => Object.assign({ type: 'sched' }, s)), ...D.rem.filter((r) => r.at > t - 12 * HR).map((r) => Object.assign({ type: 'rem' }, r))].sort((a, b) => a.at - b.at).slice(0, 5);
  }
  function upHtml(u) {
    if (u.type === 'rem') return `<div class="tc-up rem"><img src="${IC('alarm')}" alt="" /><div><b><span>${U(u.name)}</span> <span>यांना कॉल करा</span></b><small>${until(u.at)}</small></div>
      <button onclick="TC.call('${esc(u.name)}','audio')"><img src="${IC('phone')}" alt="" /></button><button class="x" onclick="TC.remDel('${u.id}')">✕</button></div>`;
    return `<div class="tc-up"><img src="${IC('sched')}" alt="" /><div><b>${U(u.title)}</b><small>${until(u.at)} • ${u.kind === 'video' ? 'व्हिडिओ कॉल' : 'आवाज कॉल'} • ${esc(u.people.join(', '))}</small></div>
      <button onclick="TC.schedCall('${u.id}')"><img src="${IC(u.kind === 'video' ? 'video' : u.people.length > 1 ? 'group' : 'phone')}" alt="" /></button><button onclick="TC.invite('${u.id}')"><img src="${IC('invite')}" alt="" /></button><button class="x" onclick="TC.schedDel('${u.id}')">✕</button></div>`;
  }

  // ---------- व्यक्तीचं पान (शीट) ----------
  function whoHtml(name) {
    const mine = D.log.filter((c) => c.name === name || (c.members || []).includes(name)).sort((a, b) => b.at - a.at).slice(0, 12);
    const fav = D.fav.includes(name), blk = D.block.includes(name), ph = D.phone[name] || '', notes = D.notes[name] || [];
    const N = esc(name);
    const act = (ic, t, fn) => `<button onclick="${fn}"><img src="${IC(ic)}" alt="" /><span>${t}</span></button>`;
    const row = (ic, t, s, fn, cls = '') => `<button class="tc-srow ${cls}" onclick="${fn}"><img src="${IC(ic)}" alt="" /><span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></button>`;
    return `<div class="tc-who">${avatar(name, 84)}<b>${N}</b><button class="tc-ph" onclick="TC.phoneEdit('${N}')">${ph ? '📱 ' + esc(ph) + ' • बदला' : '📱 फोन नंबर जोडा'}</button>${blk ? '<em class="tc-blk">ब्लॉक केलेले</em>' : ''}</div>
      <div class="tc-acts">${act('phone', 'टिटवी कॉल', `TC.call('${N}','audio')`)}${act('video', 'व्हिडिओ', `TC.call('${N}','video')`)}${act('sim', 'फोन (SIM)', `TC.sim('${N}')`)}${act('rl/rl_chat', 'मेसेज', `TC.msg('${N}')`)}</div>
      ${row('star', fav ? 'आवडत्यांतून काढा' : 'आवडत्यांत ठेवा', 'वर एका टॅपवर दिसेल', `TC.fav('${N}')`)}
      ${row('alarm', 'नंतर कॉल करायची आठवण', '३० मि., १ तास, संध्याकाळी…', `TC.remSheet('${N}')`)}
      ${row('note', 'कॉलची नोट लिहा', notes.length ? MR(notes.length) + ' नोट्स' : 'बोलणं विसरू नका', `TC.noteAdd('${N}')`)}
      ${notes.length ? `<div class="tc-notes">${notes.slice(-4).reverse().map((n, i) => `<div><p>${esc(n.t)}</p><small>${dayLabel(n.at)} ${clock(n.at)}</small><button onclick="TC.noteDel('${N}',${notes.length - 1 - i})">✕</button></div>`).join('')}</div>` : ''}
      ${row('bell', 'रिंगटोन', RINGS[D.ring[name] || D.defRing], `TC.ringSheet('${N}')`)}
      ${row('block', blk ? 'अनब्लॉक करा' : 'ब्लॉक करा', blk ? '' : 'यांचे कॉल येणार नाहीत', `TC.block('${N}')`, 'danger')}
      ${mine.length ? `<div class="tc-sec2">कॉलचा इतिहास</div><div class="tc-hist">${mine.map((c) => `<div><i class="tc-dir ${DIR[c.dir][2]}">${DIR[c.dir][1]}</i><span><em>${DIR[c.dir][0]}</em> • <em>${KIND[c.kind] || ''}</em>${c.failed ? ' • <em>जोडला नाही</em>' : c.dur ? ' • ' + dur(c.dur) : ''}</span><small>${dayLabel(c.at)}, ${clock(c.at)}</small></div>`).join('')}</div>
        ${row('rl/rl_trash', 'यांच्यासोबतचा इतिहास काढा', '', `TC.histDel('${N}')`, 'danger')}` : ''}`;
  }

  // ---------- कॉलचा पडदा ----------
  function callHtml() {
    const c = call, members = c.members || [c.name];
    const vid = c.kind === 'video';
    const ctl = (ic, t, fn, cls = '') => `<button class="tc-ctl ${cls}" onclick="${fn}"><img src="${IC(ic)}" alt="" /><span>${t}</span></button>`;
    const ph = c.members ? '' : D.phone[c.name];
    return `<div class="tc-call${vid ? ' vid' : ''}" id="tcCall">
      ${vid && c.real ? '<video id="tcFar" class="tc-far" playsinline muted autoplay></video>' : ''}${vid ? `<video id="tcSelf" class="tc-self${c.real && c.phase === 'live' ? ' pip' : ''}" playsinline muted autoplay></video>` : ''}
      <div class="tc-ctop"><span>🔒 टिटवी ${vid ? 'व्हिडिओ' : 'आवाज'} कॉल${members.length > 1 ? ' • ग्रुप' : ''}</span></div>
      <div class="tc-cmid">
        <div class="tc-pulse${c.phase === 'dial' ? ' go' : ''}">${members.length > 1 ? groupAv(members, 128) : avatar(c.name, 128)}</div>
        <h3>${esc(members.length > 1 ? c.title || 'ग्रुप कॉल' : c.name)}</h3>
        <p id="tcStatus">${c.real ? realTxt(c) : c.phase === 'dial' ? 'जोडत आहे<i class="tc-dots"><b>.</b><b>.</b><b>.</b></i>' : 'हा कॉल जाऊ शकत नाही'}</p>
        ${members.length > 1 ? `<small class="tc-mem">${esc(members.join(', '))}</small>` : ''}
      </div>
      ${c.phase === 'noserver' ? `<div class="tc-nos"><b>${c.members ? 'ग्रुप कॉल अजून जात नाही' : 'यांना टिटवी कॉल जाऊ शकत नाही'}</b><p>${c.members ? 'सध्या एका वेळी एकाच मित्राला कॉल करता येतो.' : REAL() ? 'यांना आधी चॅटमध्ये मित्र म्हणून जोडा.' : 'लॉगिन करून मित्र जोडा, मग खरा कॉल जाईल.'} तोपर्यंत:</p>
        <div class="tc-nbtns">${members.length === 1 ? `<button onclick="TC.sim('${esc(c.name)}')"><img src="${IC('sim')}" alt="" />${ph ? 'फोनने (SIM) कॉल' : 'नंबर जोडून फोन कॉल'}</button>` : ''}
        <button onclick="TC.end();TC.msg('${esc(members[0])}')"><img src="${IC('rl/rl_chat')}" alt="" />मेसेज करा</button>
        <button onclick="TC.end();TC.remSheet('${esc(members[0])}')"><img src="${IC('alarm')}" alt="" />नंतर आठवण</button></div></div>` : ''}
      <div class="tc-ctls">
        ${ctl(c.mute ? 'micoff' : 'mic', c.mute ? 'आवाज बंद' : 'माइक', 'TC.mute()', c.mute ? 'on' : '')}
        ${c.real ? '' : ctl('speaker', c.spk ? 'स्पीकर चालू' : 'स्पीकर', 'TC.spk()', c.spk ? 'on' : '')}
        ${vid ? ctl(c.camOff ? 'camoff' : 'video', c.camOff ? 'कॅमेरा बंद' : 'कॅमेरा', 'TC.cam()', c.camOff ? 'on' : '') + ctl('flip', 'फिरवा', 'TC.flip()') : c.real ? '' : ctl('keypad', 'कीपॅड', "TC.end();TC.go('keypad')")}
        ${ctl('end', 'संपवा', 'TC.end()', 'end')}
      </div></div>`;
  }
  const mmss = (t) => { const s = Math.max(0, Math.floor((Date.now() - t) / 1000)); return MR(Math.floor(s / 60)) + ':' + MR(String(s % 60).padStart(2, '0')); };
  const realTxt = (c) => (c.phase === 'live' ? mmss(c.live) : c.phase === 'weak' ? 'नेट कमी आहे, पुन्हा जोडत आहे…' : c.phase === 'conn' ? 'जोडत आहे…' : c.ringing ? 'रिंग जात आहे…' : 'जोडत आहे…');
  setInterval(() => { if (call && call.real) { const e = document.getElementById('tcStatus'); if (e) e.textContent = realTxt(call); } }, 1000);
  async function camOn(el, facing) {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing || 'user' }, audio: false });
      if (!el.isConnected) { s.getTracks().forEach((t) => t.stop()); return null; }
      el.srcObject = s; el.play().catch(() => {}); return s;
    } catch (e) { return null; }
  }
  const stop = (s) => { try { s && s.getTracks().forEach((t) => t.stop()); } catch (e) {} };

  // ---------- कीपॅड ----------
  const KEYS = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']];
  function keypadHtml() {
    const known = Object.entries(D.phone).filter(([, p]) => keypad && p.replace(/\D/g, '').includes(keypad.replace(/\D/g, '')));
    return `<div class="tc-full" id="tcWrap"><div class="tc-bar"><button class="tc-hb" onclick="TC.go('home')" aria-label="मागे"><img src="${IC('mu/b_back')}" alt="" /></button><b>कीपॅड</b><span class="tc-badge"><img src="${IC('sim')}" alt="" />फोन (SIM)</span></div>
      <div class="tc-num"><span id="tcNum">${esc(keypad) || '<em>नंबर टाका</em>'}</span>${known.length ? `<small>${known.slice(0, 2).map(([n, p]) => `<button onclick="TC.kset('${esc(p)}')">${U(n)} • ${esc(p)}</button>`).join('')}</small>` : ''}</div>
      <div class="tc-keys">${KEYS.map(([k, l]) => `<button class="tc-key" onpointerdown="TC.key('${k}')"><b>${k}</b><small>${k === '0' ? '+' : MR(k) !== k ? MR(k) : l}</small></button>`).join('')}</div>
      <div class="tc-krow"><button class="tc-kside" onclick="TC.kAdd()" aria-label="संपर्कात जोडा"><img src="${IC('adduser')}" alt="" /></button>
        <button class="tc-kcall" onclick="TC.kCall()" aria-label="कॉल करा"><img src="${IC('phone')}" alt="" /></button>
        <button class="tc-kside" onclick="TC.kDel()" aria-label="खोडा">⌫</button></div>
      <p class="tc-note">हा कॉल तुमच्या फोनच्या सिमवरून जातो (नेहमीसारखा).</p></div>`;
  }
  let actx = null;
  function tone(f1, f2, ms = 120, vol = 0.12) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const g = actx.createGain(); g.gain.value = vol; g.connect(actx.destination);
      [f1, f2].filter(Boolean).forEach((f) => { const o = actx.createOscillator(); o.frequency.value = f; o.connect(g); o.start(); o.stop(actx.currentTime + ms / 1000); });
    } catch (e) {}
  }
  const DTMF = { 1: [697, 1209], 2: [697, 1336], 3: [697, 1477], 4: [770, 1209], 5: [770, 1336], 6: [770, 1477], 7: [852, 1209], 8: [852, 1336], 9: [852, 1477], '*': [941, 1209], 0: [941, 1336], '#': [941, 1477] };

  // ---------- कॅमेरा तपासणी ----------
  const FX = { none: ['सामान्य', ''], bright: ['उजळ', 'brightness(1.18) saturate(1.15)'], warm: ['उबदार', 'sepia(.25) saturate(1.35)'], soft: ['मऊ', 'blur(.6px) brightness(1.08) contrast(.95)'], cool: ['थंड', 'hue-rotate(-12deg) saturate(1.1)'], bw: ['काळं-पांढरं', 'grayscale(1) contrast(1.1)'] };
  function lobbyHtml() {
    const L = lobby || {};
    return `<div class="tc-full" id="tcWrap"><div class="tc-bar"><button class="tc-hb" onclick="TC.go('home')" aria-label="मागे"><img src="${IC('mu/b_back')}" alt="" /></button><b>कॉलआधी तयारी</b><span></span></div>
      <div class="tc-prev"><video id="tcLobby" playsinline muted autoplay style="filter:${FX[L.fx || 'none'][1]};${(L.facing || 'user') === 'user' ? 'transform:scaleX(-1)' : ''}"></video>
        <div class="tc-pmsg" id="tcPmsg">कॅमेरा सुरू होत आहे…</div>
        <button class="tc-pflip" onclick="TC.lflip()" aria-label="कॅमेरा फिरवा"><img src="${IC('flip')}" alt="" /></button></div>
      <div class="tc-checks">
        <div><img src="${IC('flip')}" alt="" /><b>उजेड</b><span id="tcLight">—</span></div>
        <div><img src="${IC('mic')}" alt="" /><b>माइक</b><span class="tc-meter"><i id="tcMeter"></i></span><small id="tcMic">बोलून पाहा</small></div>
        <div><img src="${IC('mu/b_globe')}" alt="" /><b>नेट</b><span id="tcNet">—</span></div>
      </div>
      <div class="tc-lbl">इफेक्ट</div><div class="tc-fxs">${Object.entries(FX).map(([k, [t, f]]) => `<button class="${(L.fx || 'none') === k ? 'on' : ''}" onclick="TC.lfx('${k}')"><i style="filter:${f}"></i>${t}</button>`).join('')}</div>
      <p class="tc-note">हा फक्त तुमच्या फोनवरचा सराव आहे — कोणालाही दिसत नाही.</p></div>`;
  }
  async function lobbyStart() {
    const v = document.getElementById('tcLobby'); if (!v) return;
    lobby = lobby || { facing: 'user', fx: 'none' };
    stop(lobby.cam); lobby.cam = await camOn(v, lobby.facing);
    const pm = document.getElementById('tcPmsg');
    if (!lobby.cam) { if (pm) pm.textContent = 'कॅमेरा चालू झाला नाही — फोनच्या सेटिंगमध्ये टिटवीला कॅमेरा परवानगी द्या'; }
    else if (pm) pm.remove();
    const net = navigator.connection && navigator.connection.effectiveType;
    const n = document.getElementById('tcNet'); if (n) n.textContent = navigator.onLine === false ? 'नेट नाही' : net === '4g' ? 'चांगलं ✓' : net ? 'कमी — आवाज कॉल चांगला' : 'चालू ✓';
    if (!lobby.mic) {
      try {
        lobby.mic = await navigator.mediaDevices.getUserMedia({ audio: true });
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        const an = actx.createAnalyser(); an.fftSize = 256; actx.createMediaStreamSource(lobby.mic).connect(an); lobby.an = an;
      } catch (e) { const m = document.getElementById('tcMic'); if (m) m.textContent = 'माइक परवानगी नाही (नवीन APK लागेल)'; }
    }
    clearInterval(lobby.timer);
    const cv = document.createElement('canvas'); cv.width = 32; cv.height = 24; const cx = cv.getContext('2d');
    lobby.timer = setInterval(() => {
      if (!document.getElementById('tcLobby')) { clearInterval(lobby && lobby.timer); return; }
      if (lobby.an) { const d = new Uint8Array(lobby.an.frequencyBinCount); lobby.an.getByteFrequencyData(d); const lv = Math.min(100, d.reduce((a, b) => a + b, 0) / d.length * 2.2); const m = document.getElementById('tcMeter'); if (m) m.style.width = lv + '%'; const t = document.getElementById('tcMic'); if (t && lv > 12) t.textContent = 'आवाज येतोय ✓'; }
      if (lobby.cam && v.videoWidth) {
        try { cx.drawImage(v, 0, 0, 32, 24); const p = cx.getImageData(0, 0, 32, 24).data; let s = 0; for (let i = 0; i < p.length; i += 4) s += p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11; const b = s / (p.length / 4);
          const l = document.getElementById('tcLight'); if (l) l.textContent = b < 60 ? 'थोडा अंधारात' : b > 200 ? 'खूप उजळ' : 'उजेड चांगला ✓'; } catch (e) {}
      }
    }, 300);
  }
  function lobbyStop() { if (!lobby) return; clearInterval(lobby.timer); stop(lobby.cam); stop(lobby.mic); lobby.cam = null; lobby.mic = null; lobby.an = null; }

  // ---------- रिंगटोन (फोनमध्येच तयार होणारे आवाज) ----------
  function playRing(k) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const T = actx.currentTime + 0.05, out = actx.createGain(); out.gain.value = 0.18; out.connect(actx.destination);
      const note = (f, t, d, type = 'sine', v = 1, glide) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = type; o.frequency.setValueAtTime(f, T + t); if (glide) o.frequency.exponentialRampToValueAtTime(glide, T + t + d); g.gain.setValueAtTime(0, T + t); g.gain.linearRampToValueAtTime(v, T + t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, T + t + d); o.connect(g); g.connect(out); o.start(T + t); o.stop(T + t + d + 0.05); };
      if (k === 'titvi') [0, 0.18, 0.36, 1.0, 1.18].forEach((t) => note(2600, t, 0.14, 'sine', 0.9, 3900));
      else if (k === 'bell') [0, 0.9].forEach((t) => { note(880, t, 0.8); note(1760, t, 0.5, 'sine', 0.4); note(2640, t, 0.3, 'sine', 0.2); });
      else if (k === 'flute') [523, 587, 659, 784, 659, 587, 523].forEach((f, i) => note(f, i * 0.24, 0.3, 'sine', 0.8));
      else if (k === 'dholki') [0, 0.25, 0.375, 0.5, 0.75, 1, 1.125, 1.25].forEach((t, i) => note(i % 3 ? 220 : 110, t, 0.14, 'triangle', 1, i % 3 ? 140 : 60));
      else [784, 988, 1175, 1568].forEach((f, i) => note(f, i * 0.2, 0.7, 'triangle', 0.6));
    } catch (e) {}
  }

  // ---------- शीट ----------
  function openSheet(html) { sheet = html; const w = document.getElementById('tcWrap'); if (!w) return; w.querySelector('.tc-sbg')?.remove(); w.insertAdjacentHTML('beforeend', `<div class="tc-sbg" onclick="TC.close()"><div class="tc-sheet" onclick="event.stopPropagation()"><i class="tc-grab"></i>${html}</div></div>`); }
  function closeSheet() { sheet = null; document.querySelector('#tcWrap .tc-sbg')?.remove(); }
  function pickHtml(kind, multi) {
    const ps = people().filter((p) => !D.block.includes(p.name));
    return `<h3 class="tc-sh">${multi ? 'ग्रुप कॉलमध्ये कोण?' : kind === 'video' ? 'कोणाला व्हिडिओ कॉल?' : 'कोणाला कॉल?'}</h3>
      <div class="tc-plist">${ps.map((p) => multi ? `<label class="tc-prow">${avatar(p.name, 40)}<b>${U(p.name)}</b><input type="checkbox" class="tc-pc" value="${esc(p.name)}" /></label>`
        : `<button class="tc-prow" onclick="TC.close();TC.call('${esc(p.name)}','${kind}')">${avatar(p.name, 40)}<b>${U(p.name)}</b><img src="${IC(kind === 'video' ? 'video' : 'phone')}" alt="" /></button>`).join('')}</div>
      ${multi ? `<input class="tc-in" id="tcGT" placeholder="ग्रुप कॉलचं नाव (ऐच्छिक)" /><div class="tc-2"><button class="tc-cta" onclick="TC.groupGo('audio')"><img src="${IC('phone')}" alt="" />आवाज कॉल</button><button class="tc-cta" onclick="TC.groupGo('video')"><img src="${IC('video')}" alt="" />व्हिडिओ कॉल</button></div>` : ''}`;
  }
  const checked = () => [...document.querySelectorAll('#tcWrap .tc-sheet input.tc-pc:checked')].map((x) => x.value);
  function render() {
    const v = document.getElementById('mainView'); if (!v) return false;
    document.body.classList.toggle('tc-full-on', view !== 'home');
    v.innerHTML = view === 'keypad' ? keypadHtml() : view === 'lobby' ? lobbyHtml() : view === 'call' && call ? `<div class="tc-full" id="tcWrap">${callHtml()}</div>` : homeHtml();
    if (sheet) openSheet(sheet);
    if (view === 'lobby') lobbyStart();
    if (view === 'call' && call && call.real) { const a = window.TitviRTC.active(), s = document.getElementById('tcSelf'), f = document.getElementById('tcFar'); if (a && s && a.local) { s.srcObject = a.local; s.style.transform = a.facing === 'user' ? '' : 'none'; } if (a && f && a.rv) f.srcObject = a.remote; document.getElementById('tcCall')?.classList.toggle('far', !!(a && a.rv && call.phase === 'live')); }
    else if (view === 'call' && call && call.kind === 'video' && !call.camOff) { const el = document.getElementById('tcSelf'); if (el) { stop(call.cam); camOn(el, call.facing).then((s) => { call && (call.cam = s); }); } }
    if (searching) setTimeout(() => { const i = document.getElementById('tcQ'); if (i && document.activeElement !== i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 30);
    return true;
  }

  // ---------- आठवणी तपासा (ॲप उघडं असताना) ----------
  setInterval(() => {
    const t = Date.now(); let ch = false;
    D.sched.forEach((s) => { if (!s.told && s.at - (s.remind || 10) * MIN <= t && s.at > t - 30 * MIN) { s.told = 1; ch = true; toast(`📞 ${s.title} — ${until(s.at)} (${s.people.join(', ')})`); } });
    D.rem.forEach((r) => { if (!r.told && r.at <= t) { r.told = 1; ch = true; toast(`⏰ ${r.name} यांना कॉल करायची आठवण`); } });
    if (ch) { save(); if (view === 'home' && document.getElementById('tcWrap')) render(); }
  }, 30000);

  // ---------- बाहेरून वापरायची कामं ----------
  const TC = window.TC = {
    go: (v) => { if (view === 'lobby' && v !== 'lobby') lobbyStop(); closeSheet(); view = v; render(); },
    filter: (k) => { filter = filter === k && k !== 'all' ? 'all' : k; if (k === 'missed') D.seenAt = Date.now(), save(); view = 'home'; render(); },
    search: () => { searching = !searching; if (!searching) q = ''; render(); },
    q: (v) => { q = v.trim(); const w = document.getElementById('tcWrap'); if (!w) return; const tmp = document.createElement('div'); tmp.innerHTML = homeHtml(); w.querySelector('.tc-list').replaceWith(tmp.querySelector('.tc-list')); },
    close: closeSheet,
    pick: (kind) => openSheet(pickHtml(kind, false)),
    pickGroup: () => openSheet(pickHtml('audio', true)),
    groupGo: (kind) => { const m = checked(); if (m.length < 2) { toast('किमान २ जण निवडा'); return; } const t = (document.getElementById('tcGT') || {}).value || ''; closeSheet(); TC.call(m[0], kind, m, t.trim()); },
    who: (id) => { const c = D.log.find((x) => x.id === id); if (!c) return; if (c.kind === 'group') { openSheet(`<h3 class="tc-sh">${U(c.name)}</h3><div class="tc-plist">${(c.members || []).map((m) => `<button class="tc-prow" onclick="TC.whoName('${esc(m)}')">${avatar(m, 40)}<b>${esc(m)}</b></button>`).join('')}</div><div class="tc-2"><button class="tc-cta" onclick="TC.close();TC.call('${esc(c.members[0])}','audio',${esc(JSON.stringify(c.members))},'${esc(c.name)}')"><img src="${IC('group')}" alt="" />पुन्हा ग्रुप कॉल</button></div>`); return; } openSheet(whoHtml(c.name)); },
    whoName: (n) => openSheet(whoHtml(n)),
    redo: (id) => { const c = D.log.find((x) => x.id === id); if (!c) return; if (c.kind === 'sim') TC.sim(c.name); else if (c.kind === 'group') TC.call(c.members[0], 'audio', c.members, c.name); else TC.call(c.name, c.kind); },
    callChat: (rid, kind) => { // खरा कॉल
      const n = window.titviChatName ? window.titviChatName(rid) : ''; if (!n) return;
      const back = document.getElementById('chatMsgs') ? rid : ''; lobbyStop(); if (window.openTab) window.openTab('calls'); closeSheet();
      call = { name: n, rid, kind: kind === 'video' ? 'video' : 'audio', real: 1, phase: 'dial', t0: Date.now(), back }; view = 'call'; render(); window.TitviRTC.start(rid, call.kind);
    },
    _rt: (r) => { if (!r) return; if (!r.out && (!call || call.id !== r.id)) { if (r.phase === 'in') return; document.getElementById('tcIn')?.remove(); if (window.openTab) window.openTab('calls'); call = { id: r.id, name: r.name, rid: r.rid, kind: r.kind, real: 1, t0: r.t0 }; view = 'call'; } if (!call || !call.real) return; call.phase = r.phase; call.live = r.live; call.ringing = r.ready; render(); },
    _end: (r, why) => {
      const nm = r.name || (window.titviChatName ? window.titviChatName(r.rid) : '') || 'मित्र', missed = !r.out && !r.live;
      D.log.unshift({ id: 'r' + r.id, name: nm, kind: r.kind, dir: r.out ? 'out' : missed ? 'missed' : 'in', at: r.t0, dur: r.live ? Math.round((Date.now() - r.live) / 1000) : 0, failed: r.out && !r.live || undefined }); D.log = D.log.slice(0, 300); save(); if (why) toast('📞 ' + why);
      const b = call && call.back; if (call && call.real) { call = null; view = 'home'; document.body.classList.remove('tc-full-on'); if (b) { window.openTab('chats'); window.openChatThread(b); } else if (document.getElementById('tcWrap')) render(); }
    },
    _miss: (id, name, kind, at) => { if (D.log.some((x) => x.id === 'r' + id)) return; D.log.unshift({ id: 'r' + id, name, kind: kind === 'video' ? 'video' : 'audio', dir: 'missed', at: at || Date.now(), dur: 0 }); save(); toast('📞 मिस्ड कॉल: ' + name); if (view === 'home' && document.getElementById('tcWrap')) render(); },
    _ring: (name) => playRing(D.ring[name] || D.defRing),
    _quiet: () => { const Q = D.quiet; if (!Q.on) return false; const n = new Date(), t = String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0'); return Q.from <= Q.to ? t >= Q.from && t < Q.to : t >= Q.from || t < Q.to; },
    _real: () => { if (D.real) return; D.real = 1; D.log = D.log.filter((x) => !/^k\d$/.test(x.id)); D.fav = D.fav.filter((n) => !['राहुल देशमुख', 'प्रिया पाटील', 'आई'].includes(n) || D.phone[n]); save(); },
    call: (name, kind, members, title) => {
      const pr = person(name); if (REAL() && !(members && members.length > 1) && pr.chat && /^n2~/.test(pr.chat)) { if (D.block.includes(name)) { toast('हे ब्लॉक केलेले आहेत — आधी अनब्लॉक करा'); return; } if (!SERVER()) { toast('थोडं थांबा, अजून जोडत आहे'); return; } TC.callChat(pr.chat, kind); return; }
      if (D.block.includes(name)) { toast('हे ब्लॉक केलेले आहेत — आधी अनब्लॉक करा'); return; }
      closeSheet(); lobbyStop();
      call = { name, kind: kind === 'video' ? 'video' : 'audio', members: members && members.length > 1 ? members : null, title: title || '', phase: 'dial', t0: Date.now(), facing: 'user' };
      view = 'call'; render();
      const me = call;
      setTimeout(() => {
        if (call !== me) return;
        me.phase = 'noserver';
        D.log.unshift({ id: 'c' + Date.now(), name: me.members ? (me.title || 'ग्रुप कॉल') : me.name, kind: me.members ? 'group' : me.kind, dir: 'out', at: me.t0, dur: 0, failed: true, members: me.members || undefined });
        save(); render();
      }, 2600);
    },
    end: () => { if (call && call.real) { if (window.TitviRTC.active()) window.TitviRTC.end(); else { call = null; view = 'home'; render(); } return; } if (call) { stop(call.cam); call = null; } view = 'home'; render(); },
    mute: () => { if (!call) return; call.mute = !call.mute; if (call.real) window.TitviRTC.mute(call.mute); render(); },
    spk: () => { if (!call) return; call.spk = !call.spk; render(); },
    cam: () => { if (!call) return; call.camOff = !call.camOff; if (call.real) { window.TitviRTC.cam(call.camOff); render(); return; } if (call.camOff) { stop(call.cam); call.cam = null; } render(); },
    flip: () => { if (!call) return; if (call.real) { window.TitviRTC.flip(); return; } call.facing = call.facing === 'user' ? 'environment' : 'user'; render(); },
    sim: (name) => {
      const ph = D.phone[name];
      if (!ph) { TC.phoneEdit(name, true); return; }
      TC.dial(ph, name);
    },
    dial: (num, name) => {
      const n = String(num).replace(/[^\d+*#]/g, ''); if (!n) { toast('नंबर टाका'); return; }
      const a = document.createElement('a'); a.href = 'tel:' + n; a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 500);
      D.log.unshift({ id: 's' + Date.now(), name: name || n, kind: 'sim', dir: 'out', at: Date.now(), dur: 0 }); save();
      if (call) { stop(call.cam); call = null; view = 'home'; } closeSheet(); render();
    },
    phoneEdit: async (name, thenCall) => {
      const v = (await window.titviPrompt(`${name} यांचा फोन नंबर:`, D.phone[name] || '')); if (v === null) return;
      const n = v.replace(/[^\d+]/g, '');
      if (n && n.replace(/\D/g, '').length < 6) { alert('नंबर बरोबर टाका'); return; }
      if (n) D.phone[name] = n; else delete D.phone[name]; save();
      if (thenCall && n) TC.dial(n, name); else if (sheet) openSheet(whoHtml(name));
    },
    msg: (name) => {
      const p = person(name); closeSheet();
      if (p.chat && window.openChatThread) { window.openTab('chats'); setTimeout(() => window.openChatThread(p.chat), 60); }
      else toast('यांच्याशी अजून चॅट नाही — चॅट्समधून नवीन चॅट सुरू करा');
    },
    fav: (name) => { const k = D.fav.indexOf(name); if (k >= 0) D.fav.splice(k, 1); else D.fav.push(name); save(); toast(k >= 0 ? 'आवडत्यांतून काढलं' : '⭐ आवडत्यांत ठेवलं'); openSheet(whoHtml(name)); render(); },
    favAdd: () => { const ps = people().filter((p) => !D.fav.includes(p.name)); openSheet(`<h3 class="tc-sh">आवडत्यांत कोण?</h3><div class="tc-plist">${ps.map((p) => `<button class="tc-prow" onclick="TC.fav('${esc(p.name)}');TC.close()">${avatar(p.name, 40)}<b>${U(p.name)}</b><img src="${IC('star')}" alt="" /></button>`).join('') || '<p class="tc-note">सगळे आधीच आवडत्यांत आहेत</p>'}</div>`); },
    block: async (name) => { const k = D.block.indexOf(name); if (k >= 0) D.block.splice(k, 1); else { if (!(await window.titviConfirm(`${name} यांना ब्लॉक करायचं?`))) return; D.block.push(name); } save(); openSheet(whoHtml(name)); render(); },
    histDel: async (name) => { if (!(await window.titviConfirm('यांच्यासोबतचा कॉल इतिहास काढायचा?'))) return; D.log = D.log.filter((c) => c.name !== name); save(); closeSheet(); render(); },
    noteAdd: async (name) => { const t = (await window.titviPrompt('कॉलची नोट (काय बोललो, काय करायचं):')); if (!t || !t.trim()) return; (D.notes[name] = D.notes[name] || []).push({ t: t.trim().slice(0, 300), at: Date.now() }); save(); openSheet(whoHtml(name)); },
    noteDel: (name, i) => { (D.notes[name] || []).splice(i, 1); save(); openSheet(whoHtml(name)); },
    remSheet: (name) => {
      const t = new Date(), eve = new Date(t); eve.setHours(19, 0, 0, 0); if (eve <= t) eve.setDate(eve.getDate() + 1);
      const mor = new Date(t); mor.setDate(mor.getDate() + 1); mor.setHours(9, 0, 0, 0);
      const opts = [[30 * MIN, '३० मिनिटांनी'], [HR, '१ तासाने'], [eve - t, 'संध्याकाळी ७ वाजता'], [mor - t, 'उद्या सकाळी ९ वाजता']];
      openSheet(`<h3 class="tc-sh"><span>${U(name)}</span> <span>यांना कधी कॉल करायचा?</span></h3>${opts.map(([d, l]) => `<button class="tc-srow" onclick="TC.remAdd('${esc(name)}',${Math.round(d)})"><img src="${IC('alarm')}" alt="" /><span><b>${l}</b></span></button>`).join('')}<p class="tc-note">ॲप उघडं असताना वेळ झाली की आठवण दिसेल.</p>`);
    },
    remAdd: (name, d) => { D.rem.push({ id: 'r' + Date.now(), name, at: Date.now() + d }); save(); closeSheet(); toast('⏰ आठवण ठेवली — ' + until(Date.now() + d)); view = 'home'; render(); },
    remDel: (id) => { D.rem = D.rem.filter((r) => r.id !== id); save(); render(); },
    ringSheet: (name) => {
      const cur = name ? D.ring[name] || D.defRing : D.defRing;
      openSheet(`<h3 class="tc-sh">${name ? '<span>' + U(name) + '</span> <span>यांचा रिंगटोन</span>' : 'मुख्य रिंगटोन'}</h3>${Object.entries(RINGS).map(([k, t]) => `<div class="tc-ring${cur === k ? ' on' : ''}"><button class="pl" onclick="TC.ringPlay('${k}')" aria-label="ऐका"><img src="${IC('bell')}" alt="" /></button><b onclick="TC.ringSet('${name ? esc(name) : ''}','${k}')">${t}</b><i onclick="TC.ringSet('${name ? esc(name) : ''}','${k}')">${cur === k ? '✓' : ''}</i></div>`).join('')}<p class="tc-note">हे आवाज टिटवी फोनमध्येच तयार करतं — कोणाचंही गाणं कॉपी केलेलं नाही.</p>`);
    },
    ringPlay: playRing,
    ringSet: (name, k) => { if (name) D.ring[name] = k; else D.defRing = k; save(); playRing(k); if (name) openSheet(whoHtml(name)); else TC.ringSheet(''); },
    quietSheet: () => {
      const Q = D.quiet;
      openSheet(`<h3 class="tc-sh">कॉल्ससाठी शांत वेळ</h3><label class="tc-sw"><input type="checkbox" ${Q.on ? 'checked' : ''} onchange="TC.quiet('on',this.checked)" /><span></span>शांत वेळ चालू</label>
        <div class="tc-2"><label class="tc-t">पासून<input type="time" value="${Q.from}" onchange="TC.quiet('from',this.value)" /></label><label class="tc-t">पर्यंत<input type="time" value="${Q.to}" onchange="TC.quiet('to',this.value)" /></label></div>
        <button class="tc-srow" onclick="TC.ringSheet('')"><img src="${IC('bell')}" alt="" /><span><b>मुख्य रिंगटोन</b><small>${RINGS[D.defRing]}</small></span></button>
        <p class="tc-note">या वेळेत येणारे टिटवी कॉल वाजणार नाहीत — ते मिस्ड कॉलमध्ये दिसतील.</p>`);
    },
    quiet: (k, v) => { D.quiet[k] = v; save(); const b = document.querySelector('#tcWrap .tc-head .tc-hb'); if (b) b.classList.toggle('on', !!D.quiet.on); },
    schedSheet: () => {
      const ps = people().filter((p) => !D.block.includes(p.name));
      const d = new Date(Date.now() + HR); const ds = d.toISOString().slice(0, 10), ts = String(d.getHours()).padStart(2, '0') + ':00';
      openSheet(`<h3 class="tc-sh">कॉल ठरवा</h3><input class="tc-in" id="tcST" maxlength="60" placeholder="कशाबद्दल? (उदा. घरगुती बैठक)" />
        <div class="tc-lbl">कोण कोण?</div><div class="tc-plist small">${ps.map((p) => `<label class="tc-prow">${avatar(p.name, 34)}<b>${U(p.name)}</b><input type="checkbox" class="tc-pc" value="${esc(p.name)}" /></label>`).join('')}</div>
        <div class="tc-2"><label class="tc-t">दिवस<input type="date" id="tcSD" value="${ds}" /></label><label class="tc-t">वेळ<input type="time" id="tcSTm" value="${ts}" /></label></div>
        <div class="tc-2"><label class="tc-t">प्रकार<select id="tcSK"><option value="audio">आवाज कॉल</option><option value="video">व्हिडिओ कॉल</option></select></label><label class="tc-t">आठवण<select id="tcSR"><option value="5">५ मि. आधी</option><option value="10" selected>१० मि. आधी</option><option value="30">३० मि. आधी</option></select></label></div>
        <label class="tc-sw"><input type="checkbox" id="tcSI" checked /><span></span>चॅटमध्ये निमंत्रण पाठवा</label>
        <button class="tc-cta wide" onclick="TC.schedSave()"><img src="${IC('sched')}" alt="" />कॉल ठरवा</button>`);
    },
    schedSave: () => {
      const who = checked(), title = (document.getElementById('tcST').value || '').trim() || 'टिटवी कॉल';
      const at = new Date(document.getElementById('tcSD').value + 'T' + document.getElementById('tcSTm').value).getTime();
      if (!who.length) { alert('किमान एक जण निवडा'); return; }
      if (!at || at < Date.now()) { alert('पुढची वेळ निवडा'); return; }
      const s = { id: 'p' + Date.now(), title, people: who, at, kind: document.getElementById('tcSK').value, remind: +document.getElementById('tcSR').value };
      D.sched.push(s); save();
      if (document.getElementById('tcSI').checked) inviteTo(s, who);
      closeSheet(); toast('📅 कॉल ठरला — ' + until(at)); view = 'home'; render();
    },
    schedDel: async (id) => { if (!(await window.titviConfirm('हा ठरलेला कॉल काढायचा?'))) return; D.sched = D.sched.filter((s) => s.id !== id); save(); render(); },
    schedCall: (id) => { const s = D.sched.find((x) => x.id === id); if (s) TC.call(s.people[0], s.kind, s.people.length > 1 ? s.people : null, s.title); },
    invite: (id) => {
      const s = D.sched.find((x) => x.id === id); if (!s) return;
      openSheet(`<h3 class="tc-sh">निमंत्रण पाठवा</h3><div class="tc-shg"><button onclick="TC.inviteChat('${id}')"><img src="${IC('rl/rl_chat')}" alt="" />टिटवी चॅट</button><button onclick="TC.inviteShare('${id}')"><img src="${IC('rl/rl_share')}" alt="" />इतर ॲप्स</button><button onclick="TC.inviteCopy('${id}')"><img src="${IC('rl/rl_link')}" alt="" />कॉपी</button></div>`);
    },
    inviteChat: (id) => { const s = D.sched.find((x) => x.id === id); if (!s) return; const n = inviteTo(s, s.people); closeSheet(); toast(n ? `✅ ${MR(n)} चॅटमध्ये निमंत्रण गेलं` : 'या लोकांशी अजून चॅट नाही'); },
    inviteShare: async (id) => { const s = D.sched.find((x) => x.id === id); if (!s) return; try { if (navigator.share) { await navigator.share({ title: s.title, text: inviteText(s) }); closeSheet(); return; } } catch (e) { return; } TC.inviteCopy(id); },
    inviteCopy: async (id) => { const s = D.sched.find((x) => x.id === id); if (!s) return; try { await navigator.clipboard.writeText(inviteText(s)); toast('📋 निमंत्रण कॉपी झालं'); } catch (e) { toast('कॉपी झालं नाही'); } closeSheet(); },
    key: (k) => { if (keypad.length >= 18) return; keypad += k; tone(...(DTMF[k] || [])); const n = document.getElementById('tcNum'); if (n) n.textContent = keypad; },
    kset: (p) => { keypad = p; render(); },
    kDel: () => { keypad = keypad.slice(0, -1); render(); },
    kCall: () => { if (!keypad) { toast('आधी नंबर टाका'); return; } const name = (Object.entries(D.phone).find(([, p]) => p.replace(/\D/g, '') === keypad.replace(/\D/g, '')) || [])[0]; TC.dial(keypad, name); },
    kAdd: () => { if (!keypad) { toast('आधी नंबर टाका'); return; } const ps = people(); openSheet(`<h3 class="tc-sh">हा नंबर कोणाचा?</h3><div class="tc-plist">${ps.map((p) => `<button class="tc-prow" onclick="TC.kSave('${esc(p.name)}')">${avatar(p.name, 40)}<b>${U(p.name)}</b></button>`).join('')}</div>`); },
    kSave: (name) => { D.phone[name] = keypad; save(); closeSheet(); toast(`📱 ${name} यांचा नंबर जतन झाला`); render(); },
    lfx: (k) => { lobby = lobby || { facing: 'user' }; lobby.fx = k; const v = document.getElementById('tcLobby'); if (v) v.style.filter = FX[k][1]; document.querySelectorAll('#tcWrap .tc-fxs button').forEach((b) => b.classList.toggle('on', b.getAttribute('onclick').includes(`'${k}'`))); },
    lflip: () => { lobby = lobby || { fx: 'none' }; lobby.facing = lobby.facing === 'user' ? 'environment' : 'user'; render(); },
    _state: () => ({ view, filter, call: call && { phase: call.phase, kind: call.kind }, D: JSON.parse(JSON.stringify(D)) })
  };
  const inviteText = (s) => `📞 टिटवी कॉल ठरला: ${s.title}\n🗓️ ${new Date(s.at).toLocaleString(LOC(), { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' })}\n👥 ${s.people.join(', ')}\nटिटवीवर भेटूया! 🐦`;
  function inviteTo(s, who) {
    let n = 0;
    who.forEach((w) => { const p = person(w); if (p.chat && window.titviSendToChat && window.titviSendToChat(p.chat, inviteText(s))) n++; });
    return n;
  }

  // जुन्या जागांसाठी
  window.startTitviCall = (type, name) => { if (name) TC.call(name, type); else { window.openTab('calls'); setTimeout(() => TC.pick(type === 'video' ? 'video' : 'audio'), 50); } };
  window.callBackTitvi = (type, id) => { const c = D.log.find((x) => x.id === id); if (c) TC.call(c.name, type); };
  window.setCallFilter = (mode) => { filter = mode; if (mode === 'missed') { D.seenAt = Date.now(); save(); } view = 'home'; render(); };
  window.titviCallCall = (name, kind) => TC.call(name, kind);
  window.titviCallNotifs = () => D.log.filter((c) => c.dir === 'missed').slice(0, 10).map((c) => ({
    id: 'call:' + c.id, src: 'call', tab: 'calls', name: c.name, title: c.name, body: c.kind === 'video' ? 'मिस्ड व्हिडिओ कॉल' : 'मिस्ड कॉल',
    t: c.at, tl: clock(c.at), act: { ic: 'nt/n_call', t: 'परत कॉल', go: `window.callBackTitvi && window.callBackTitvi('${c.kind === 'video' ? 'video' : 'audio'}','${c.id}')` },
    go: "window.setCallFilter && window.setCallFilter('missed')" }));
  window.tcHandleBack = () => {
    if (!document.getElementById('tcWrap')) return false;
    if (sheet) { closeSheet(); return true; }
    if (view === 'call') { if (call && call.real && call.live) { window.titviConfirm('कॉल संपवायचा?').then((y) => { if (y && view === 'call') TC.end(); }); return true; } TC.end(); return true; }
    if (view !== 'home') { TC.go('home'); return true; }
    if (searching) { searching = false; q = ''; render(); return true; }
    return false;
  };
  window.tcOnTab = (t) => { if (t !== 'calls') { lobbyStop(); if (call && call.real) window.TitviRTC.end(); if (call) { stop(call.cam); call = null; } view = 'home'; sheet = null; document.body.classList.remove('tc-full-on'); } };
  window.renderCallsModule = () => { if (view === 'call' && !call) view = 'home'; return render(); };
})();

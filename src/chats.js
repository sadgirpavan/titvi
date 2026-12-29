(() => {
  const CHATS_KEY = 'titvi_chats_v4'; // v3: फोटोसारख्या नवीन नमुना चॅट्स
  const PIN_KEY = 'titvi_chat_pin_v1';
  const LANG_KEY = 'titvi_translate_lang_v1';

  const esc = (s) =>

    window.escapeHtml
      ? window.escapeHtml(String(s ?? ''))
      : String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको

  // नमुना चॅट्स — Pavan च्या फोटोप्रमाणे
  const DEFAULT_CHATS = [
    {
      id: 'c1', avatar: './img/av-rahul.png', name: 'राहुल देशमुख', initials: 'रा', ring: '#14b8a6', time: '10:08 PM',
      unread: 2, starred: false, locked: false, online: true, voice: true,
      messages: [
        { id: 'm1', from: 'them', text: 'नमस्कार! कसा आहेस?', time: '10:05 PM' },
        { id: 'm2', from: 'them', text: 'उद्या संध्याकाळी ५ वाजता नक्की भेटूया! 👍', time: '10:08 PM' }
      ]
    },
    {
      id: 'c2', avatar: './img/av-priya.png', name: 'प्रिया पाटील', initials: 'प्रि', ring: '#ec4899', time: '09:45 PM',
      unread: 0, starred: false, locked: false,
      messages: [
        { id: 'm3', from: 'me', text: 'प्रोजेक्ट रिपोर्ट शेअर केलाय, चेक कर.', time: '09:45 PM' }
      ]
    },
    {
      id: 'c3', avatar: './img/av-satish.png', name: 'सतीश काळे', initials: 'स', ring: '#3b82f6', time: '08:30 PM',
      unread: 0, starred: false, locked: false,
      messages: [
        { id: 'm4', from: 'them', text: 'नवीन रील्स खूप भारी वाटली! 🔥🚀', time: '08:30 PM' }
      ]
    },
    {
      id: 'c4', avatar: './img/av-sneha.png', name: 'स्नेहा सावंत', initials: 'स्ने', ring: '#f59e0b', time: '07:15 PM',
      unread: 1, starred: false, locked: false,
      messages: [
        { id: 'm5', from: 'them', text: 'टिटवी ॲपवर नवीन अपडेट मिळाले का?', time: '07:15 PM' }
      ]
    },
    {
      id: 'c5', avatar: './img/av-amit.png', name: 'अमित साळुंखे', initials: 'अ', ring: '#8b5cf6', time: '06:12 PM',
      unread: 0, starred: false, locked: false, group: true,
      messages: [
        { id: 'm6', from: 'them', text: '📷 फोटो पाठवला', time: '06:12 PM' }
      ]
    },
    {
      id: 'c6', avatar: './img/av-kiran.png', name: 'किरण जोशी', initials: 'कि', ring: '#10b981', time: 'Yesterday',
      unread: 0, starred: false, locked: false,
      messages: [
        { id: 'm7', from: 'them', text: 'उद्या गावी निघतोय, भेटूया!', time: 'Yesterday' }
      ]
    }
  ];

  const LANGS = [
    ['mr', 'मराठी'], ['hi', 'हिन्दी'], ['en', 'English'], ['ta', 'தமிழ்'],
    ['te', 'తెలుగు'], ['kn', 'ಕನ್ನಡ'], ['ml', 'മലയാളം'], ['gu', 'ગુજરાતી'],
    ['bn', 'বাংলা'], ['pa', 'ਪੰਜਾਬੀ'], ['ur', 'اردو'], ['es', 'Español'],
    ['fr', 'Français'], ['de', 'Deutsch'], ['ja', '日本語'], ['ko', '한국어'],
    ['ar', 'العربية'], ['zh', '中文'], ['ru', 'Русский'], ['pt', 'Português']
  ];

  let chats = loadChats();
  setTimeout(decryptAll, 0);
  chats.forEach((c) => (c.messages || []).forEach((m) => { if (m.text === '📷 Sent a photo') m.text = '📷 फोटो पाठवला'; })); // जुना इंग्रजी नमुना
  let activeChatId = null;
  let unlockedIds = new Set();
  let filterMode = 'all';
  // 📁 चॅट फोल्डर्स
  const FOLDERS = [['all', 'सगळे'], ['family', '👨‍👩‍👧 कुटुंब'], ['friends', '🧑‍🤝‍🧑 मित्र'], ['work', '💼 काम'], ['study', '📚 अभ्यास']];
  let folder = 'all'; // फोल्डर चिप्स काढल्या — होमवर नेहमी सगळे चॅट
  window.setChatFolder = (f) => { folder = f; window.renderChatsModule(); };
  let searchText = '';
  let showArchived = false; // आर्काइव केलेले चॅट पाहताना
  let revealHidden = false; // सेटिंग्ज → लपवलेले चॅट मधून उघडल्यावर
  let pinTried = '';
  let searchOpen = false; // होमवर सर्च पट्टी लपलेली; वरच्या 🔍 ने उघडते
  let selectedMsgIndex = null;

  function loadChats() {
    try {
      const raw = JSON.parse(localStorage.getItem(CHATS_KEY) || 'null');
      return Array.isArray(raw) && raw.length ? raw : structuredClone(DEFAULT_CHATS);
    } catch {
      return structuredClone(DEFAULT_CHATS);
    }
  }

  // ---------- सांकेतिक साठवण: लॉक/लपवलेल्या चॅटचे मेसेज फोनमध्ये AES-256 ने कुलूपबंद ----------
  // फक्त ॲपच्या मेमरीत उघडे; साठवताना { messages: [], enc: {...} } असे.
  const encCache = new Map(); // id -> { sig, enc }
  const sigOf = (msgs) => msgs.length + ':' + ((msgs[msgs.length - 1] || {}).id || '') + ':' + JSON.stringify(msgs).length;
  const needsEnc = (c) => (c.locked || c.hidden) && window.TitviSec;
  let saveQ = Promise.resolve();
  function writeNow() {
    const out = chats.map((c) => {
      const o = Object.assign({}, c); delete o._dec; delete o._decFail;
      if (c._dec === false || c._decFail) { o.messages = []; return o; } // अजून उघडले नाहीत — जुना सांकेतिक भाग तसाच ठेवा
      if (needsEnc(c)) { const e = encCache.get(c.id); if (e && e.sig === sigOf(c.messages)) { o.messages = []; o.enc = e.enc; return o; } o.messages = []; o.enc = c.enc || null; return o; }
      delete o.enc; return o;
    });
    try { localStorage.setItem(CHATS_KEY, JSON.stringify(out)); } catch (e) { /* स्टोरेज भरलं */ }
  }
  function saveChats() {
    if (window.TitviCloud) window.TitviCloud.flush(); // मित्राला जायचे मेसेज पाठवायला घ्या
    writeNow(); // लगेच (लॉक चॅटसाठी जुना सांकेतिक भाग) — मग नवीन सांकेतिक करून पुन्हा
    const todo = chats.filter((c) => needsEnc(c) && c._dec !== false && !c._decFail && (!encCache.get(c.id) || encCache.get(c.id).sig !== sigOf(c.messages)));
    if (!todo.length) return;
    saveQ = saveQ.then(async () => {
      for (const c of todo) {
        const sig = sigOf(c.messages); const enc = await window.TitviSec.enc(c.messages);
        if (!enc) continue; // या फोनमध्ये सांकेतिकरण शक्य नाही
        encCache.set(c.id, { sig, enc }); c.enc = enc;
      }
      writeNow();
    }).catch(() => {});
  }
  // ---------- खऱ्या (Firebase) चॅटसाठी जोडणी: cloud.js ----------
  const SMP = new Set(['c1', 'c2', 'c3', 'c4', 'c5', 'c6']); // नमुना चॅट — लॉगिन केल्यावर दिसत नाहीत
  const vis = (c) => c.cloud !== 'g' && !(SMP.has(c.id) && window.TitviCloud && window.TitviCloud.logged());
  const avaOk = (a) => !!a && (/^\.\/img\/[\w-]+\.png$/.test(a) || /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(a));
  window.titviChatsApi = {
    self: (uid) => { let c = chats.find((x) => x.id === 'self'); if (!c) { c = { id: 'self', name: 'स्वतःशी चॅट', initials: 'मी', ring: '#8b5cf6', time: '', unread: 0, starred: false, locked: false, pinned: true, messages: [] }; chats.unshift(c); } c.self = uid; return c; },
    all: () => chats, cur: () => chats.find((c) => c.id === activeChatId), save: () => saveChats(), add: (c) => { chats.unshift(c); }, drop: (fn) => { chats = chats.filter((c) => !fn(c)); if (!chats.some((c) => c.id === activeChatId)) activeChatId = null; writeNow(); },
    top: (c) => { chats = [c, ...chats.filter((x) => x !== c)]; }, quiet: (c) => isMuted(c) || c.locked || c.hidden || c.archived,
    pack: (list) => { const ids = new Set(list.map((c) => c.id)); try { return JSON.parse(localStorage.getItem(CHATS_KEY) || '[]').filter((c) => ids.has(c.id)); } catch (e) { return []; } },
    render: (now) => { // टाइप करताना कीबोर्ड बंद होऊ नये म्हणून उघड्या चॅटमध्ये फक्त मेसेज बदला
      const view = document.getElementById('mainView'); if (!view) return;
      const box = view.querySelector('#chatMsgs'), a = activeChatId && chats.find((c) => c.id === activeChatId);
      const pl = !now && box && [...box.querySelectorAll('audio')].some((x) => !x.paused); if (pl) { clearTimeout(window.__crw); window.__crw = setTimeout(window.titviChatsApi.render, 1500); return; } // आवाज ऐकताना थांबवू नका
      if (box && a && box.dataset.id === a.id) { if (selectedMsgIndex === null) { const low = view.scrollHeight - view.scrollTop - view.clientHeight < 120; box.innerHTML = msgsHtml(a); stickToBottom(view, a); if (low) view.scrollTop = view.scrollHeight; } return; }
      const gs = view.querySelector('#cdGs'); if (gs && window.grpLists) { window.grpLists(); return; }
      if (view.querySelector('.fab-compose[data-chats]') && document.activeElement?.id !== 'chatSearchBox') window.renderChatsModule();
    }
  };
  // सुरुवातीला: सांकेतिक मेसेज उघडून मेमरीत घ्या (स्क्रीनवर लॉक तसेच राहतात)
  function decryptAll() {
    const todo = chats.filter((c) => c.enc && c.enc.ct);
    if (!todo.length || !window.TitviSec) { if (chats.some((c) => (c.locked || c.hidden))) saveChats(); return; }
    todo.forEach((c) => { c._dec = false; });
    Promise.all(todo.map(async (c) => {
      try { const m = await window.TitviSec.dec(c.enc); const extra = c.messages || []; c.messages = (Array.isArray(m) ? m : []).concat(extra.filter((x) => !(m || []).some((y) => y.id === x.id))); encCache.set(c.id, { sig: sigOf(m || []), enc: c.enc }); c._dec = true; }
      catch (e) { c._decFail = true; c._dec = true; }
    })).then(() => { saveChats(); if (document.querySelector('#mainView .chat-row-card, #mainView .thread-more-btn')) window.renderChatsModule(); });
  }

  function getPin() {
    return localStorage.getItem(PIN_KEY) || '1234';
  }

  function getLang() {
    return localStorage.getItem(LANG_KEY) || 'mr';
  }

  window.setChatFilter = (mode) => {
    if (mode === 'groups') {
      window.openTab?.('groups');
      return;
    }
    filterMode = mode;
    window.renderChatsModule();
  };

  window.openChatThread = (id) => {
    const chat = chats.find((c) => c.id === id);
    if (!chat) return;
    const tab = () => document.querySelector('.bottom-nav .active')?.dataset.tab;
    if (chat.cloud === 'g' && tab() !== 'groups' && window.openTab) window.openTab('groups');

    if (chat.locked && !unlockedIds.has(id)) {
      askPin('हा चॅट उघडण्यासाठी PIN', () => { unlockedIds.add(id); window.openChatThread(id); });
      return;
    }

    chat.unread = 0;
    activeChatId = id;
    selectedMsgIndex = null;
    saveChats();
    window.TitviCloud && window.TitviCloud.opened(id);
    window.renderChatsModule();
  };

  window.closeChatThread = () => {
    const wasG = window.TitviCloud && window.TitviCloud.isGroup(activeChatId);
    activeChatId = null;
    window.TitviCloud && window.TitviCloud.opened('');
    selectedMsgIndex = null;
    if (wasG && window.openTab) { window.openTab('groups'); return; }
    window.renderChatsModule();
  };

  // 📎 फोटो/फाइल/लोकेशन चॅटमध्ये
  window.addChatAttachment = (payload) => {
    const chat = chats.find((c) => c.id === activeChatId);
    if (!chat) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chat.messages.push({ id: 'm_' + Date.now() + Math.random().toString(36).slice(2, 5), from: 'me', time: now, ...payload });
    chat.time = now;
    saveChats();
    window.titviFeedback && window.titviFeedback();
    // फक्त मेसेजची यादी बदला: बाकी स्क्रीन चमकत नाही, लिहिलेला मजकूर जात नाही
    if (selectedMsgIndex === null && document.querySelector('#mainView #chatMsgs')) window.titviChatsApi.render(1); else window.renderChatsModule();
  };

  // AI चं उत्तर मित्राला (कोणत्याही पानावरून)
  window.titviSendTo = (id, text) => {
    const c = chats.find((x) => x.id === id); if (!c || c.blocked || !String(text || '').trim()) return false;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    c.messages.push({ id: 'm_' + Date.now(), from: 'me', text: String(text).trim().slice(0, 8000), time: now, at: Date.now() }); c.time = now; window.titviChatsApi.top(c); saveChats(); return true;
  };

  // Library मधून पुस्तक पाठवण्यासाठी
  // ---------- चॅटवर बोट दाबून ठेवल्यावर पर्याय (फोनचा Copy/Translate मेनू नाही) ----------
  let lpTimer = 0, lpFired = false, lpXY = null;
  const lpCancel = () => { clearTimeout(lpTimer); lpTimer = 0; document.removeEventListener('pointermove', lpMove); document.removeEventListener('pointerup', lpCancel); document.removeEventListener('pointercancel', lpCancel); };
  const lpMove = (e) => { if (lpXY && Math.hypot(e.clientX - lpXY[0], e.clientY - lpXY[1]) > 10) lpCancel(); };
  // बोट उचलताना येणारा टॅप गिळा: नाहीतर नुकताच उघडलेला मेनू लगेच बंद होतो
  const eat = (e) => { e.stopPropagation(); e.preventDefault(); };
  const eatTap = () => document.addEventListener('pointerup', () => { document.addEventListener('click', eat, true); setTimeout(() => document.removeEventListener('click', eat, true), 120); }, { once: true, capture: true });
  window.chatRowDown = (e, id, fn) => {
    lpFired = false; lpXY = [e.clientX, e.clientY]; clearTimeout(lpTimer);
    document.addEventListener('pointermove', lpMove); document.addEventListener('pointerup', lpCancel); document.addEventListener('pointercancel', lpCancel);
    lpTimer = setTimeout(() => { lpFired = true; lpCancel(); eatTap(); try { navigator.vibrate && navigator.vibrate(18); } catch (er) {} (fn || window.chatRowMenu)(id); }, 480);
  };
  window.chatRowTap = (id, fn) => { if (lpFired) { lpFired = false; return; } (fn || window.openChatThread)(id); };
  const crClose = () => document.getElementById('crSheet')?.remove();
  const isMuted = (c) => c.muted === true || (c.mutedUntil || 0) > Date.now();
  const DIS = { 0: 'बंद', 864e5: '२४ तास', 6048e5: '७ दिवस', 7776e6: '९० दिवस' };
  const msgTime = (m) => m.at || +((/^m_(\d{12,})/.exec(m.id || '') || [])[1] || 0);
  // गायब होणारे मेसेज: वेळ संपलेले काढा (चालू केल्यानंतरचे मेसेजच)
  function prune() {
    let ch = false; const now = Date.now();
    chats.forEach((c) => { const d = c.disappear; if (!d || !d.ms) return; const n = c.messages.length;
      c.messages = c.messages.filter((m) => { const t = msgTime(m); return !(t && t >= d.since && now - t > d.ms); }); if (c.messages.length !== n) ch = true; });
    if (ch) saveChats();
  }
  // उत्तर द्यायची आठवण (ॲप उघडं असताना)
  setInterval(() => {
    let ch = false;
    chats.forEach((c) => { if (c.remindAt && c.remindAt <= Date.now()) { c.remindAt = 0; ch = true; tst(`⏰ ${c.nick || c.name} यांना उत्तर द्यायचं आहे`); } });
    if (ch) { saveChats(); if (document.querySelector('#mainView .chat-row-card')) window.renderChatsModule(); }
  }, 30000);
  const shown = (c) => c.nick || c.name;
  const nmH = (c) => (c.self && !c.nick ? 'स्वतःशी चॅट' : U(shown(c))); // स्वतःशी चॅट: नाव ॲपच्या भाषेत
  const SELF = '<img src="./img/ed/c_self.svg" alt="" class="slf" />';
  window.chatRowMenu = (id) => {
    const c = chats.find((x) => x.id === id); if (!c) return;
    const open = !c.locked || unlockedIds.has(id);
    const row = (ic, t, fn, cls = '', sub = '') => `<button class="cr-row ${cls}" onclick="${fn}"><img src="./img/${ic}.webp" alt="" /><span>${t}${sub ? `<small>${sub}</small>` : ''}</span></button>`;
    const q = (ic, t, fn, on) => `<button class="cr-q${on ? ' on' : ''}" onclick="${fn}"><span><img src="./img/${ic}.webp" alt="" /></span><small>${t}</small></button>`;
    const A = (a) => `window.chatRowAct('${id}','${a}')`;
    const muteSub = c.mutedUntil > Date.now() && c.mutedUntil < 9e15 ? 'पर्यंत: ' + new Date(c.mutedUntil).toLocaleString('mr-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '';
    crClose();
    document.body.insertAdjacentHTML('beforeend', `<div class="cr-bg" id="crSheet" onclick="if(event.target===this)this.remove()"><div class="cr-sheet">
      <i class="cr-grab"></i>
      <div class="cr-head">${c.self ? SELF : avaOk(c.avatar) ? `<img src="${c.avatar}" alt="" />` : `<span>${c.group ? '👥' : U(c.initials || c.name.charAt(0))}</span>`}<b>${c.locked ? '🔒 ' : ''}${nmH(c)}</b>${c.nick ? `<small>${U(c.name)}</small>` : ''}</div>
      <div class="cr-qs">
        ${q('vd/g_pin', c.pinned ? 'पिन काढा' : 'पिन', A('pin'), c.pinned)}
        ${c.self ? '' : q('cl/cl_bell', isMuted(c) ? 'आवाज चालू' : 'म्यूट', A('mute'), isMuted(c))}
        ${q('cl/cl_star', c.starred ? 'Star काढा' : 'Star', A('star'), c.starred)}
        ${c.hidden ? '' : q('nw/n_archive', c.archived ? 'बाहेर काढा' : 'आर्काइव', A('arch'), c.archived)}
        ${open && !c.group && !c.blocked && !c.self ? q('cl/cl_phone', 'कॉल', A('audio')) + q('cl/cl_video', 'व्हिडिओ', A('video')) : ''}
      </div>
      <div class="cr-list">
      ${open && !c.self ? row('nw/b_check', c.unread > 0 ? 'वाचलं म्हणून खूण करा' : 'न वाचलेलं म्हणून खूण करा', A('read')) : ''}
      ${open && !c.self ? row('gm/b_clock', 'गायब होणारे मेसेज', A('dis'), '', DIS[(c.disappear && c.disappear.ms) || 0] || 'बंद') : ''}
      ${c.self ? '' : row('rl/rl_pencil', c.nick ? 'टोपणनाव बदला / काढा' : 'टोपणनाव ठेवा', A('nick'), '', c.nick ? U(c.nick) : 'फक्त तुम्हाला दिसेल')}
      ${c.self ? '' : row('cl/cl_alarm', c.remindAt ? 'उत्तराची आठवण काढा' : 'उत्तर द्यायची आठवण', A('remind'), '', c.remindAt ? new Date(c.remindAt).toLocaleString('mr-IN', { weekday: 'short', hour: 'numeric', minute: '2-digit' }) : '')}
      ${row('rl/rl_lock', c.locked ? 'चॅट लॉक काढा' : 'चॅट लॉक करा (PIN)', A('lock'))}
      ${row('rl/rl_eyeoff', c.hidden ? 'लपवलेला चॅट पुन्हा दाखवा' : 'चॅट लपवा (हाईड)', A('hide'))}
      ${row('rl/rl_share', 'चॅट एक्सपोर्ट / शेअर', A('export'))}
      ${row('rl/rl_wand', 'सगळे मेसेज साफ करा', A('clear'), '', 'चॅट यादीत राहील')}
      ${c.group || c.self ? '' : row('cl/cl_block', c.blocked ? 'अनब्लॉक करा' : 'ब्लॉक करा', A('block'), c.blocked ? '' : 'danger')}
      ${c.self ? '' : row('rl/rl_trash', 'चॅट काढून टाका', A('del'), 'danger')}
      </div>
    </div></div>`);
  };
  function subSheet(title, opts) {
    crClose();
    document.body.insertAdjacentHTML('beforeend', `<div class="cr-bg" id="crSheet" onclick="if(event.target===this)this.remove()"><div class="cr-sheet"><i class="cr-grab"></i><div class="cr-head"><b>${title}</b></div>
      ${opts.map(([t, fn, on]) => `<button class="cr-row${on ? ' sel' : ''}" onclick="${fn}"><span>${t}</span>${on ? '<i class="cr-tick">✓</i>' : ''}</button>`).join('')}</div></div>`);
  }
  const needOpen = (c, id, fn, why) => (c.locked && !unlockedIds.has(id) ? askPin(why, () => { unlockedIds.add(id); fn(); }) : fn());
  window.chatRowAct = (id, act, val) => {
    const c = chats.find((x) => x.id === id); if (!c) return crClose();
    const A = (a, v) => `window.chatRowAct('${id}','${a}',${JSON.stringify(v)})`;
    const done = () => { saveChats(); window.renderChatsModule(); };
    crClose();
    if (act === 'pin') { if (!c.pinned && !c.self && chats.filter((x) => x.pinned && !x.self).length >= 3) { alert('जास्तीत जास्त ३ चॅट पिन करता येतात'); return; } c.pinned = !c.pinned; }
    else if (act === 'read') c.unread = c.unread > 0 ? 0 : 1;
    else if (act === 'mute') {
      if (isMuted(c)) { c.muted = false; c.mutedUntil = 0; tst('🔔 सूचना पुन्हा चालू'); }
      else return subSheet('किती वेळ म्यूट करायचं?', [['८ तास', A('muteFor', 8 * 36e5)], ['१ आठवडा', A('muteFor', 6048e5)], ['नेहमी', A('muteFor', 9e15)]]);
    }
    else if (act === 'muteFor') { c.muted = false; c.mutedUntil = val >= 9e15 ? 9e15 : Date.now() + val; tst('🔕 म्यूट केलं'); }
    else if (act === 'star') c.starred = !c.starred;
    else if ((act === 'audio' || act === 'video') && c.cloud) { window.TC.callChat(id, act); return; }
    else if (act === 'audio' || act === 'video') { window.titviCallCall && window.titviCallCall(c.name, act); return; }
    else if (act === 'dis') { const cur = (c.disappear && c.disappear.ms) || 0; return subSheet('गायब होणारे मेसेज — नवीन मेसेज किती वेळाने आपोआप जातील?', Object.entries(DIS).map(([ms, t]) => [t, A('disSet', +ms), +ms === cur])); }
    else if (act === 'disSet') { c.disappear = val ? { ms: val, since: Date.now() } : null; tst(val ? `⏳ आतापासूनचे मेसेज ${DIS[val]}नी आपोआप जातील` : 'गायब होणारे मेसेज बंद'); }
    else if (act === 'nick') { const v = prompt(`"${c.name}" यांचं टोपणनाव (फक्त तुम्हाला दिसेल). काढायचं असेल तर रिकामं ठेवा:`, c.nick || ''); if (v === null) return; c.nick = v.trim().slice(0, 40); }
    else if (act === 'remind') {
      if (c.remindAt) { c.remindAt = 0; tst('आठवण काढली'); }
      else { const t = new Date(), eve = new Date(t); eve.setHours(19, 0, 0, 0); if (eve <= t) eve.setDate(eve.getDate() + 1); const mor = new Date(t); mor.setDate(mor.getDate() + 1); mor.setHours(9, 0, 0, 0);
        return subSheet('केव्हा आठवण करून द्यायची?', [['१ तासाने', A('remindAt', Date.now() + 36e5)], ['३ तासांनी', A('remindAt', Date.now() + 3 * 36e5)], ['संध्याकाळी ७ वाजता', A('remindAt', eve.getTime())], ['उद्या सकाळी ९ वाजता', A('remindAt', mor.getTime())]]); }
    }
    else if (act === 'remindAt') { c.remindAt = val; tst('⏰ आठवण ठेवली (ॲप उघडं असताना दिसेल)'); }
    else if (act === 'export') return needOpen(c, id, async () => {
      const txt = `टिटवी चॅट — ${c.name}\n\n` + c.messages.map((m) => `${m.time || ''} ${m.from === 'me' ? 'मी' : c.name}: ${m.text || (window.titviMsgPreview ? window.titviMsgPreview(m) : '')}`).join('\n');
      try { if (navigator.share) { await navigator.share({ title: 'टिटवी चॅट — ' + c.name, text: txt }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(txt); tst('📋 पूर्ण चॅट कॉपी झाला — कुठेही पेस्ट करा'); } catch (e) { alert('शेअर/कॉपी झालं नाही'); }
    }, 'चॅट शेअर करण्यासाठी PIN');
    else if (act === 'clear') return needOpen(c, id, () => { if (!confirm(`"${c.name}" मधले सगळे मेसेज साफ करायचे? चॅट यादीत राहील.`)) return; c.messages = []; c.unread = 0; done(); tst('🧹 मेसेज साफ केले'); }, 'मेसेज साफ करण्यासाठी PIN');
    else if (act === 'block') { if (!c.blocked && !confirm(`"${c.name}" यांना ब्लॉक करायचं? त्यांचे मेसेज व कॉल येणार नाहीत.`)) return; c.blocked = !c.blocked; if (c.cloud) window.TitviCloud.block(c.id, c.blocked); tst(c.blocked ? '🚫 ब्लॉक केलं' : 'अनब्लॉक केलं'); }
    else if (act === 'arch') { c.archived = !c.archived; if (c.archived) c.pinned = false; tst(c.archived ? '📦 आर्काइव केला — वर "आर्काइव केलेले" मध्ये दिसेल' : 'चॅट पुन्हा यादीत आला'); }
    else if (act === 'lock') {
      if (!c.locked) return withOwnPin(() => { c.locked = true; unlockedIds.delete(id); saveChats(); window.renderChatsModule(); tst('🔒 चॅट लॉक झाला — उघडताना PIN लागेल'); });
      return askPin('लॉक काढण्यासाठी PIN', () => { c.locked = false; c.hidden = false; saveChats(); window.renderChatsModule(); tst('लॉक काढला'); });
    }
    else if (act === 'hide') {
      if (!c.hidden) return withOwnPin(() => { c.hidden = true; c.locked = true; c.pinned = false; c.archived = false; unlockedIds.delete(id); saveChats(); window.renderChatsModule(); alert('🙈 चॅट लपवला.\n\nपुन्हा पाहण्यासाठी: वर 🔍 शोध उघडा आणि तुमचा PIN टाका.'); });
      c.hidden = false; tst('चॅट पुन्हा यादीत दिसेल (लॉक तसाच आहे)');
    }
    else if (act === 'del') {
      const del = () => { if (!confirm(c.cloud === 'g' ? `"${c.name}" या ग्रुपमधून बाहेर पडून तो काढायचा? मेसेज परत आणता येणार नाहीत.` : `"${c.name}" हा चॅट आणि त्यातले सगळे मेसेज काढायचे? हे परत आणता येणार नाही.`)) return; chats = chats.filter((x) => x.id !== id); if (c.cloud) window.TitviCloud.gone(id); saveChats(); if (c.cloud === 'g' && window.openTab) window.openTab('groups'); else window.renderChatsModule(); };
      return c.locked && !unlockedIds.has(id) ? askPin('चॅट काढण्यासाठी PIN', del) : del();
    }
    saveChats(); window.renderChatsModule();
  };
  window.chatRevealHidden = () => { revealHidden = true; window.renderChatsModule(); };
  window.chatHideHidden = () => { revealHidden = false; searchText = ''; window.renderChatsModule(); }; // सेटिंग्जमधल्या व्हॉल्टमधून
  let bgAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { bgAt = Date.now(); return; }
    if (!bgAt || Date.now() - bgAt < 20000) return;
    bgAt = 0; const hadOpen = unlockedIds.size || revealHidden;
    unlockedIds.clear(); revealHidden = false; window.TitviPin && TitviPin.close();
    const act = activeChatId && chats.find((x) => x.id === activeChatId);
    if (act && (act.locked || act.hidden)) activeChatId = null;
    if (hadOpen && document.querySelector('#mainView .chat-row-card, #mainView .thread-more-btn')) window.renderChatsModule();
  });
  window.chatShowArchived = (on) => { showArchived = !!on; window.renderChatsModule(); };
  window.chatArchBack = () => { if (showArchived && document.querySelector('.cr-arch.back')) { showArchived = false; window.renderChatsModule(); return true; } return false; };
  const tst = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  // PIN — सामायिक सुरक्षित खिडकी (pinsafe.js): चुकीच्या प्रयत्नांची मर्यादा, PIN विसरलात? → सुरक्षा प्रश्न
  function askPin(title, ok) { window.TitviPin.ask(title, ok); }
  function withOwnPin(ok) { window.TitviPin.ensure(ok); }
  window.titviChatList = () => chats.map((c) => ({ id: c.id, name: c.name }));
  window.addChatAttachmentTo = (chatId, payload) => {
    const chat = chats.find((c) => c.id === chatId);
    if (!chat) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chat.messages.push({ id: 'm_' + Date.now(), from: 'me', time: now, at: Date.now(), ...payload });
    chat.time = now;
    saveChats();
  };

  window.setChatFolderOf = (id, f) => {
    const c = chats.find((x) => x.id === id); if (!c) return;
    c.folder = f || ''; saveChats();
    const nm = (FOLDERS.find(([k]) => k === f) || [])[1];
    if (window.titviToast) window.titviToast(f ? `"${c.name}" ${nm || f} फोल्डरमध्ये टाकला` : 'फोल्डरमधून काढला');
    document.getElementById('threadMenu')?.classList.remove('open');
  };

  // ⏰ शेड्यूल मेसेज: ठरलेल्या वेळी आपोआप जातो (ॲप उघडं असताना / पुढच्या वेळी उघडल्यावर)
  window.scheduleChatMessage = (id) => {
    const c = chats.find((x) => x.id === id); if (!c) return;
    const text = (prompt('कोणता मेसेज पाठवायचा?') || '').trim(); if (!text) return;
    const def = new Date(Date.now() + 60 * 60000);
    const pad = (n) => String(n).padStart(2, '0');
    const when = prompt('कधी पाठवायचा? (दिवस-महिना-वर्ष तास:मिनिट)\nउदा. ' + `${pad(def.getDate())}-${pad(def.getMonth() + 1)}-${def.getFullYear()} ${pad(def.getHours())}:${pad(def.getMinutes())}`,
      `${pad(def.getDate())}-${pad(def.getMonth() + 1)}-${def.getFullYear()} ${pad(def.getHours())}:${pad(def.getMinutes())}`);
    const m = (when || '').match(/^(\d{1,2})-(\d{1,2})-(\d{4})\s+(\d{1,2}):(\d{2})$/);
    if (!m) { if (when) alert('वेळ नीट लिहा, उदा. 25-12-2026 09:30'); return; }
    const at = new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5]).getTime();
    if (at <= Date.now()) { alert('भविष्यातली वेळ निवडा.'); return; }
    c.scheduled = c.scheduled || [];
    c.scheduled.push({ text, at });
    saveChats();
    alert(`⏰ मेसेज ${new Date(at).toLocaleString('mr-IN')} ला ${c.name} यांना जाईल.`);
    window.renderChatsModule();
  };
  function deliverScheduled() {
    let changed = false;
    chats.forEach((c) => {
      if (!c.scheduled || !c.scheduled.length) return;
      const due = c.scheduled.filter((s) => s.at <= Date.now());
      if (!due.length) return;
      due.forEach((s) => {
        const t = new Date(s.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        c.messages.push({ id: 'm_' + s.at, from: 'me', text: s.text, time: t, scheduled: true });
        c.time = t;
      });
      c.scheduled = c.scheduled.filter((s) => s.at > Date.now());
      changed = true;
    });
    if (changed) {
      saveChats();
      const v = document.getElementById('mainView');
      if (v && v.querySelector('.chats-home, #chatMsgInput')) window.renderChatsModule();
    }
  }
  setInterval(deliverScheduled, 20000);
  setTimeout(deliverScheduled, 1500);

  // सूचना केंद्रासाठी: न वाचलेले चॅट्स (लॉक चॅटचं नाव/मजकूर लपवून)
  window.titviChatNotifs = () => chats.filter((c) => (vis(c) || c.cloud === 'g') && c.unread > 0 && !isMuted(c) && !c.hidden && !c.archived && !c.blocked).map((c) => {
    const last = [...c.messages].reverse().find((m) => m.from !== 'me') || c.messages[c.messages.length - 1] || {};
    const prev = window.titviMsgPreview ? window.titviMsgPreview(last) : last.text;
    return { id: `chat:${c.id}:${last.id || ''}`, src: c.cloud === 'g' ? 'group' : 'chat', tab: c.cloud === 'g' ? 'groups' : 'chats', img: c.locked ? '' : (c.avatar || ''), letter: c.locked ? '🔒' : (c.initials || c.name || '?').charAt(0),
      title: c.locked ? 'लॉक केलेला संवाद' : c.name, body: c.locked ? 'नवीन मेसेज आला आहे' : (prev || 'नवीन मेसेज'), priv: !c.locked,
      count: c.unread, t: last.at || 0, tl: last.time || c.time || '', go: `window.openChatThread('${c.id}')` };
  });

  // पोस्ट विभागातून चॅटमध्ये पाठवणं
  window.titviChatList = () => chats.filter((c) => (vis(c) || c.cloud === 'g') && !c.locked && !c.hidden).sort((a, b) => (a.self ? 1 : 0) - (b.self ? 1 : 0)).map((c) => ({ self: !!c.self, group: !!c.group, id: c.id, name: c.name, avatar: c.avatar || '', initials: c.initials || '' }));
  window.titviChatName = (id) => { const c = chats.find((x) => x.id === id); return c ? c.name : ''; };
  window.titviSendToChat = (id, text) => {
    const chat = chats.find((c) => c.id === id); if (!chat || !text) return false;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chat.messages.push({ id: 'm_' + Date.now() + Math.random().toString(36).slice(2, 5), from: 'me', text, time: now, at: Date.now() });
    chat.time = now; saveChats(); return true;
  };

  window.sendChatMessage = (e) => {
    e.preventDefault();
    const input = document.getElementById('chatMsgInput');
    const text = (input?.value || '').trim();
    const chat = chats.find((c) => c.id === activeChatId);
    if (!text || !chat) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (chat.blocked) { if (confirm('तुम्ही यांना ब्लॉक केलं आहे. मेसेज पाठवण्यासाठी अनब्लॉक करायचं?')) { chat.blocked = false; if (chat.cloud) window.TitviCloud.block(chat.id, false); saveChats(); } else return; }
    chat.messages.push({ id: 'm_' + Date.now(), from: 'me', text, time: now, at: Date.now() });
    chat.time = now;
    input.value = ''; window.titviBarFit(input);
    saveChats();
    window.titviFeedback && window.titviFeedback();
    // यादीच बदला: कीबोर्ड उघडाच राहतो, लगेच पुढचा मेसेज लिहिता येतो
    if (selectedMsgIndex === null && document.querySelector('#mainView #chatMsgs')) { window.titviChatsApi.render(1); input.focus({ preventScroll: true }); } else window.renderChatsModule();
  };

  window.createNewChat = () => {
    if (window.TitviCloud) { window.TitviCloud.friend(); return; } // लॉगिन / मित्र जोडा
    const name = (prompt('नवीन व्यक्तीचे नाव लिहा:') || '').trim();
    if (!name) return;
    // Changed: nameInitials (utils.js) keeps a Devanagari letter whole, e.g. "प्रि" not "प्".
    const initials = window.nameInitials ? window.nameInitials(name) : name.slice(0, 2);
    const id = 'c_' + Date.now();
    chats.unshift({
      id,
      name,
      initials,
      ring: '#34d399',
      time: 'आत्ताच',
      unread: 0,
      starred: false,
      locked: false,
      messages: []
    });
    saveChats();
    activeChatId = id;
    window.renderChatsModule();
  };

  window.toggleChatStar = (id) => {
    const chat = chats.find((c) => c.id === id);
    if (!chat) return;
    chat.starred = !chat.starred;
    saveChats();
    window.renderChatsModule();
  };

  window.selectChatMsg = (idx) => {
    selectedMsgIndex = selectedMsgIndex === idx ? null : idx;
    window.renderChatsModule();
  };

  window.copyChatMsg = async (idx) => {
    const chat = chats.find((c) => c.id === activeChatId);
    const msg = chat?.messages?.[idx];
    if (!msg) return;
    try {
      await navigator.clipboard?.writeText(msg.text);
      alert('मेसेज कॉपी झाला.');
    } catch {
      alert(msg.text);
    }
  };

  // मित्राचा मेसेज/फोटो "स्वतःशी चॅट" मध्ये जपा
  window.keepChatMsg = (idx) => {
    const c = chats.find((x) => x.id === activeChatId), m = c && c.messages[idx], me = chats.find((x) => x.id === 'self'); if (!m) return;
    if (!me) { alert('आधी लॉगिन करा, मग जपता येईल.'); return; }
    const o = { id: 'm_' + Date.now(), from: 'me', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), at: Date.now(), by: shown(c) };
    ['text', 'type', 'mediaId', 'name', 'phone', 'lat', 'lon', 'size', 'mime', 'dur', 'w', 'h'].forEach((k) => { if (m[k] != null) o[k] = m[k]; });
    me.messages.push(o); me.time = o.time; selectedMsgIndex = null; saveChats(); window.renderChatsModule(); tst('📒 "स्वतःशी चॅट" मध्ये जपलं');
  };
  window.deleteChatMsg = (idx) => {
    const chat = chats.find((c) => c.id === activeChatId);
    if (!chat || !chat.messages[idx]) return;
    chat.messages.splice(idx, 1);
    selectedMsgIndex = null;
    saveChats();
    window.renderChatsModule();
  };

  window.translateChatMsg = async (idx) => {
    const chat = chats.find((c) => c.id === activeChatId);
    const msg = chat?.messages?.[idx];
    if (!msg) return;

    const lang = getLang();
    msg.translations = msg.translations || {};

    if (msg.activeLang === lang && msg.translations[lang]) {
      delete msg.activeLang;
      window.renderChatsModule();
      return;
    }

    if (msg.translations[lang]) {
      msg.activeLang = lang;
      window.renderChatsModule();
      return;
    }

    if (window.translateText) {
      const out = await window.translateText(msg.text, lang);
      if (out) {
        msg.translations[lang] = out;
        msg.activeLang = lang;
        saveChats();
        window.renderChatsModule();
        return;
      }
    }

    // Changed: the fallback is shown but not saved, so a later tap (e.g. once online) can retry.
    msg.fallbackTranslation = `[${lang.toUpperCase()}] ${msg.text}`;
    msg.activeLang = lang;
    window.renderChatsModule();
  };

  window.changeChatTranslateLang = (lang) => {
    localStorage.setItem(LANG_KEY, lang);
    window.renderChatsModule();
  };

  // वरच्या 🔍 बटणाने: Chats उघडून सर्च बारवर कर्सर
  window.focusChatSearch = () => {
    if (searchOpen && document.getElementById('chatSearchBox')) { window.closeChatSearch(); return; }
    searchOpen = true;
    window.openTab('chats');
    if (document.getElementById('chatSearchBox') == null) window.renderChatsModule();
    setTimeout(() => document.getElementById('chatSearchBox')?.focus(), 60);
  };
  // ✕ / मागे: सर्च बंद, शोधलेलं व फिल्टर साफ
  window.closeChatSearch = () => {
    searchOpen = false; searchText = ''; filterMode = 'all'; revealHidden = false;
    if (document.getElementById('chatSearchBox')) window.renderChatsModule();
  };
  window.chatSearchBack = () => {
    if (!searchOpen || !document.getElementById('chatSearchBox')) return false;
    window.closeChatSearch(); return true;
  };

  // फिल्टर बटण: All → Unread → Starred
  window.cycleChatFilter = () => {
    const modes = ['all', 'unread', 'starred'];
    window.setChatFilter(modes[(modes.indexOf(filterMode) + 1) % modes.length]);
  };

  // 🎤 बोलून शोधा (फोनमध्ये सोय असेल तर)
  window.voiceChatSearch = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert('या फोनमध्ये बोलून शोधायची सोय अजून नाही. कृपया टाइप करा.');
      return;
    }
    const rec = new SR();
    rec.lang = 'mr-IN';
    rec.onresult = (e) => {
      searchText = e.results[0][0].transcript || '';
      window.renderChatsModule();
    };
    rec.onerror = () => alert('आवाज ऐकू आला नाही. पुन्हा प्रयत्न करा.');
    rec.start();
  };

  function renderList(view) {
    const q = searchText.trim().toLowerCase();
    { const st = searchText.trim(); // शोधात तुमचा PIN टाकला की लपवलेले चॅट (PIN फोनमध्ये ठशाच्या रूपातच)
      if (window.TitviPin && TitviPin.has() && /^\d{4,6}$/.test(st) && st.length === TitviPin.len() && st !== pinTried) {
        pinTried = st;
        TitviPin.verify(st).then((ok) => { if (!ok || searchText.trim() !== st) return; revealHidden = true; searchText = ''; pinTried = ''; window.renderChatsModule();
          setTimeout(() => { document.querySelectorAll('#mainView input').forEach((i) => { if (i.value.trim() === st) i.value = ''; }); }, 0); });
      } }
    const hiddenMode = revealHidden; // शोधात PIN टाकला की लपवलेले चॅट
    if (hiddenMode) chats.forEach((c) => { if (c.hidden) unlockedIds.add(c.id); });
    const archCount = chats.filter((c) => vis(c) && c.archived && !c.hidden).length;
    if (showArchived && !archCount) showArchived = false;
    const list = chats.filter((c) => {
      if (!vis(c)) return false;
      if (hiddenMode) return !!c.hidden;
      if (c.hidden) return false;
      if (showArchived) return !!c.archived;
      if (c.archived) return false;
      if (filterMode === 'unread' && !(c.unread > 0)) return false;
      if (filterMode === 'starred' && !c.starred) return false;
      if (folder !== 'all' && c.folder !== folder) return false;
      if (!q) return true;
      const last = c.messages[c.messages.length - 1]?.text || '';
      return c.name.toLowerCase().includes(q) || (c.nick || '').toLowerCase().includes(q) || (!c.locked && last.toLowerCase().includes(q));
    });
    list.sort((x, y) => (y.pinned ? 1 : 0) - (x.pinned ? 1 : 0)); // पिन केलेले सगळ्यात वर

    const pills = ['all', 'unread', 'groups', 'starred']
      .map((m) => `<button class="pill-btn ${filterMode === m ? 'active' : ''}" onclick="window.setChatFilter('${m}')">${m[0].toUpperCase() + m.slice(1)}</button>`)
      .join('');

    const rows = list.map((c) => {
      const lastMsg = c.locked ? '🔒 PIN लॉक केलेला संवाद' : (window.titviMsgPreview ? window.titviMsgPreview(c.messages[c.messages.length - 1]) : '') || (c.self ? 'महत्त्वाचे मेसेज, फोटो, फाइल इथे जपा' : 'नवीन संवाद सुरू करा');
      const last = c.messages[c.messages.length - 1];
      const ticks = !c.locked && !c.self && last?.from === 'me'
        ? '<svg class="row-ticks" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13l4 4 8-9M10 16l1 1 9-10"/></svg>'
        : '';
      const voice = c.voice
        ? '<svg class="row-voice" viewBox="0 0 28 16" width="26" height="14" fill="none" stroke="#db2777" stroke-width="2" stroke-linecap="round"><path d="M2 6v4M6 3v10M10 5v6M14 2v12M18 5v6M22 3v10M26 6v4"/></svg>'
        : '';
      return `
        <div class="chat-row-card${c.pinned ? ' pinned' : ''}" data-locked="${c.locked ? 1 : 0}" onclick="window.chatRowTap('${c.id}')" onpointerdown="window.chatRowDown(event,'${c.id}')" oncontextmenu="event.preventDefault()">
          <div class="row-avatar${c.online ? ' online' : ''}" style="--ring:${esc(c.ring)}">
            ${c.self ? SELF : avaOk(c.avatar)
              ? `<img src="${c.avatar}" alt="" />`
              : `<span>${c.group ? '👥' : esc(c.initials)}</span>`}
          </div>
          <div class="row-main">
            <div class="row-top">
              <span class="row-name">${nmH(c)}</span>${c.cloud || c.self ? '' : '<i class="chn-smp">नमुना</i>'}
              ${c.starred ? '<span style="color:#f59e0b;">★</span>' : ''}
              ${c.pinned ? '<img class="row-badge" src="./img/vd/g_pin.webp" alt="" />' : ''}${isMuted(c) ? '<img class="row-badge" src="./img/cl/cl_bell.webp" alt="" style="opacity:.45" />' : ''}${c.remindAt ? '<img class="row-badge" src="./img/cl/cl_alarm.webp" alt="" />' : ''}${c.disappear && c.disappear.ms ? '<img class="row-badge" src="./img/gm/b_clock.webp" alt="" />' : ''}${c.blocked ? '<img class="row-badge" src="./img/cl/cl_block.webp" alt="" />' : ''}
              ${c.locked ? '<span>🔒</span>' : ''}
              <span class="row-time">${esc(/^yesterday$/i.test(c.time || '') ? 'काल' : c.time)}</span>
            </div>
            <div class="row-bottom">
              <span class="row-last">${ticks}${(() => { const lm = c.messages[c.messages.length - 1]; return !c.locked && lm && !lm.type && lm.text ? U(lastMsg) : esc(lastMsg); })()}</span>
              ${voice}
              ${c.unread > 0 ? `<span class="row-unread">${c.unread}</span>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    view.innerHTML = `
      ${searchOpen || searchText ? `      <div class="search-pill-box chats-home search-open">
        <span class="search-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>
        <input id="chatSearchBox" value="${esc(searchText)}" placeholder="संवाद किंवा व्यक्ती शोधा... (Search chats...)" style="flex:1;min-width:0;background:none;border:none;outline:none;color:#fff;font-size:13px;" />
        <button class="search-mic-btn" type="button" onclick="window.voiceChatSearch()" title="बोलून शोधा"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button>
        <button class="search-filter-btn2" type="button" onclick="window.cycleChatFilter()" title="फिल्टर"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg></button>
        <button class="search-close-btn" type="button" onclick="window.closeChatSearch()" title="सर्च बंद करा" aria-label="सर्च बंद करा"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>` : ''}
      ${hiddenMode ? `<button class="cr-arch hid" onclick="window.chatHideHidden()"><img src="./img/rl/rl_eyeoff.webp" alt="" /><span>लपवलेले चॅट — फक्त तुम्हाला दिसतात</span><b>✕</b></button>`
        : showArchived ? `<button class="cr-arch back" onclick="window.chatShowArchived(false)"><span class="ar">‹</span><img src="./img/nw/n_archive.webp" alt="" /><span>आर्काइव केलेले चॅट</span><b>${archCount}</b></button>`
        : archCount && !q ? `<button class="cr-arch" onclick="window.chatShowArchived(true)"><img src="./img/nw/n_archive.webp" alt="" /><span>आर्काइव केलेले</span><b>${archCount}</b></button>` : ''}
      ${!q && !hiddenMode && !showArchived && window.TitviCloud ? window.TitviCloud.banner() : ''}
      ${rows || (!q && window.TitviCloud && window.TitviCloud.banner() && !showArchived && !hiddenMode) ? rows : `<div class="shell-card" style="text-align:center;color:#6b7280;">${folder !== 'all' ? 'या फोल्डरमध्ये अजून चॅट नाही.<br>चॅट उघडा → ⋮ → "फोल्डरमध्ये टाका"' : 'कोणतेही संवाद सापडले नाहीत.'}</div>`}
      <button class="fab-compose" data-chats="1" onclick="window.createNewChat()" title="नवीन चॅट"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L12 14.8l-3.8.9.9-3.8z"/></svg></button>
    `;

    const input = document.getElementById('chatSearchBox');
    input?.addEventListener('input', (e) => {
      searchText = e.target.value;
      renderList(view);
      const next = document.getElementById('chatSearchBox');
      if (next) {
        next.focus();
        next.setSelectionRange(next.value.length, next.value.length);
      }
    });
  }

  // ⋮ मेन्यू उघड/बंद
  window.toggleThreadMenu = (e) => {
    e.stopPropagation();
    document.getElementById('threadMenu')?.classList.toggle('open');
  };
  document.addEventListener('click', (e) => {
    if (!e.target.closest?.('.thread-menu-wrap')) document.getElementById('threadMenu')?.classList.remove('open');
  });

  // मेसेज कुठवर पोहोचला — साध्या शब्दांत
  const STT = { p: 'पाठवतोय…', w: 'मित्राने लॉगिन केल्यावर जाईल', s: 'पाठवलं', r: 'वाचलं', f: 'गेला नाही' };
  window.unsendChatMsg = async (idx) => {
    const chat = chats.find((c) => c.id === activeChatId), m = chat && chat.messages[idx]; if (!m || !confirm('हा मेसेज दोघांच्याही फोनमधून काढायचा?')) return;
    if (await window.TitviCloud.unsend(chat.id, m)) { chat.messages = chat.messages.filter((x) => x !== m); selectedMsgIndex = null; saveChats(); window.renderChatsModule(); } else alert('काढता आला नाही. इंटरनेट चालू आहे का ते पाहा.');
  };
  window.retryChatMsg = (idx) => { const chat = chats.find((c) => c.id === activeChatId), m = chat && chat.messages[idx]; if (!m) return; selectedMsgIndex = null; window.TitviCloud.retry(m); window.renderChatsModule(); };
  function msgsHtml(chat) {
    return chat.messages.map((m, idx) => {
      if (m.from === 'sys') return `<div class="cd-sys">${esc(m.text)}</div>`;
      const isMe = m.from === 'me';
      const trans = m.activeLang ? (m.translations?.[m.activeLang] || m.fallbackTranslation) : '';
      const isSel = selectedMsgIndex === idx;
      return `
        <div style="display:flex;justify-content:${isMe ? 'flex-end' : 'flex-start'};margin-bottom:8px;">
          <div onclick="window.selectChatMsg(${idx})" style="max-width:82%;padding:10px 12px;border-radius:16px;background:${isMe ? 'rgba(34,211,238,0.18)' : 'rgba(30,41,59,0.92)'};border:1px solid ${isSel ? '#c084fc' : 'rgba(255,255,255,0.12)'};cursor:pointer;">
            ${m.by ? `<div class="cd-by" data-notr>${esc(m.by)}</div>` : ''}${window.titviMsgMedia ? window.titviMsgMedia(m) : ''}
            ${m.text && (m.type !== 'file' || (/^video\//.test(m.mime || '') && m.text !== m.name)) && m.type !== 'contact' ? `<div class="cm-t" style="font-size:14px;" data-notr>${U(m.text)}</div>` : ''}
            ${trans ? `<div style="margin-top:6px;padding-top:5px;border-top:1px dashed rgba(255,255,255,0.2);font-size:12px;color:#34d399;">${U(trans)}</div>` : ''}
            <div style="font-size:10px;color:#94a3b8;text-align:right;margin-top:4px;">${esc(m.time)}${isMe && m.st ? ` • <span class="cd-st ${m.st}">${STT[m.st] || ''}</span>` : ''}</div>
            ${isSel ? `
              <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;" onclick="event.stopPropagation()">
                <button onclick="window.translateChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">🌐 भाषांतर</button>
                <button onclick="window.copyChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">📋 कॉपी</button>
                ${chat.self ? '' : `<button onclick="window.keepChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">📒 स्वतःकडे जपा</button>`}
                <button onclick="window.deleteChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">🗑️ डिलीट</button>
                ${isMe && (m.st === 's' || m.st === 'r') ? `<button onclick="window.unsendChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">↩️ दोघांसाठी काढा</button>` : ''}${isMe && m.st === 'f' ? `<button onclick="window.retryChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">🔁 पुन्हा पाठवा</button>` : ''}
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('') || (chat.self ? '<div class="cd-self"><img src="./img/ed/c_self.svg" alt="" /><b>तुमची स्वतःची जागा</b><small>महत्त्वाचे मेसेज, फोटो, व्हिडिओ, फाइल आणि लोकेशन इथे जपून ठेवा. हा चॅट फक्त तुम्हाला दिसतो.</small></div>' : chat.cloud ? '<div class="cd-sys">🔐 इथले मेसेज फक्त तुम्ही आणि तुमचा मित्र वाचू शकता. पहिला मेसेज पाठवा.</div>' : '<div class="shell-card">पहिला मेसेज पाठवा.</div>');
  }

  function renderThread(view, chat) {
    const curLang = getLang();
    const opts = LANGS.map(([code, label]) => `<option value="${code}" ${curLang === code ? 'selected' : ''}>${label}</option>`).join('');

    view.innerHTML = `
      <div class="shell-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <button class="back-btn" onclick="window.closeChatThread()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
          <span class="th-nm"${chat.cloud === 'g' ? ` onclick="window.TitviMore.groupInfo('${chat.id}')"` : ''}><strong>${nmH(chat)}</strong>${chat.self ? '<small>फक्त तुम्हाला दिसतो</small>' : chat.cloud ? `<small id="thSt" data-notr>${esc(window.TitviCloud.presence(chat.id))}</small>` : ''}</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          ${chat.cloud === 'g' || chat.self ? '' : `<button type="button" class="thread-call-btn" onclick="${chat.cloud ? `TC.callChat('${chat.id}','video')` : `window.titviCallCall && window.titviCallCall(window.titviChatName('${chat.id}'),'video')`}" title="व्हिडिओ कॉल" aria-label="व्हिडिओ कॉल"><img src="./img/cl/cl_video.webp" alt="" /></button>
          <button type="button" class="thread-call-btn" onclick="${chat.cloud ? `TC.callChat('${chat.id}','audio')` : `window.titviCallCall && window.titviCallCall(window.titviChatName('${chat.id}'),'audio')`}" title="कॉल" aria-label="कॉल"><img src="./img/cl/cl_phone.webp" alt="" /></button>`}
          <div class="thread-menu-wrap">
            <button type="button" class="thread-more-btn" onclick="window.toggleThreadMenu(event)" title="अधिक">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
            </button>
            <div class="thread-menu" id="threadMenu">
              <label class="thread-menu-item">🌐 भाषांतराची भाषा
                <select onchange="window.changeChatTranslateLang(this.value)">
                  ${opts}
                </select>
              </label>
              <button type="button" class="thread-menu-item" onclick="window.toggleChatStar('${chat.id}')">${chat.starred ? '★ Star काढा' : '☆ Star करा'}</button>
              ${chat.cloud === 'g' ? `<button type="button" class="thread-menu-item" onclick="window.TitviMore.groupInfo('${chat.id}')">👥 ग्रुपची माहिती</button>` : chat.cloud ? `<button type="button" class="thread-menu-item" onclick="window.TitviCloud.code('${chat.id}')">🔐 सुरक्षा कोड</button>` : ''}
              <button type="button" class="thread-menu-item" onclick="window.scheduleChatMessage('${chat.id}')">⏰ शेड्यूल मेसेज (टाइम-कॅप्सूल)</button>
              ${(chat.scheduled || []).length ? `<div class="thread-menu-note">⏳ ${chat.scheduled.length} मेसेज ठरलेल्या वेळी जातील</div>` : ''}
            </div>
          </div>
        </div>
      </div>
      <div id="chatMsgs" data-id="${esc(chat.id)}" style="flex:0 0 auto;min-height:240px;margin-bottom:12px;">${msgsHtml(chat)}</div>
      <form class="cbar" onsubmit="window.sendChatMessage(event)">${window.titviBar({ id: 'chatMsgInput', ph: chat.self ? 'इथे लिहून जपा...' : 'मेसेज लिहा...', input: 'window.TitviCloud&&window.TitviCloud.typing()', tools: [["window.openAttachSheet('chat')", 'c_star', 'फोटो, व्हिडिओ, फाइल पाठवा', 1]], right: [['window.TitviMore.voice()', 'c_mic', 'आवाजाचा मेसेज', 4]], send: 'पाठवा' })}</form>
    `;
  }

  // चॅट उघडल्यावर / नवीन मेसेजवर खाली न्या; फोटो उशिरा लोड झाला तरी शेवटचा मेसेज टायपिंग पट्टीखाली लपू नये
  let lastKey = '', stick = true;
  function stickToBottom(view, chat) {
    const key = chat.id + ':' + chat.messages.length;
    const go = () => { view.scrollTop = view.scrollHeight; };
    if (key !== lastKey) { lastKey = key; stick = true; requestAnimationFrame(go); setTimeout(go, 60); }
    const f = () => { stick = view.scrollHeight - view.scrollTop - view.clientHeight < 120; }; f.chat = 1; view.onscroll = f;
    view.querySelectorAll('img.msg-photo').forEach((img) => { if (!img.complete) img.addEventListener('load', () => { if (stick) go(); }, { once: true }); });
  }
  window.renderChatsModule = () => {
    const view = document.getElementById('mainView');
    if (!view) return false;
    if (!activeChatId && view.querySelector('#cdGs') && document.querySelector('.bottom-nav .active')?.dataset.tab === 'groups') { window.titviChatsApi.render(); return true; }
    prune();
    if (activeChatId && document.querySelector('.bottom-nav .active')?.dataset.tab === 'chats' && chats.some((c) => c.id === activeChatId && c.cloud === 'g')) { activeChatId = null; window.TitviCloud && window.TitviCloud.opened(''); }
    const active = activeChatId ? chats.find((c) => c.id === activeChatId) : null;
    if (active) renderThread(view, active);
    else renderList(view);
    if (active) stickToBottom(view, active); // नवीन/उघडलेल्या चॅटमध्ये शेवटचा मेसेज दिसावा
    else if (view.onscroll && view.onscroll.chat) view.onscroll = null;
    // लॉक/लपवलेला चॅट उघडा असताना स्क्रीनशॉट व रीसेंट ॲप्समध्ये दिसू नये (APK)
    window.TitviPin && TitviPin.secure(!!(active && (active.locked || active.hidden)) || revealHidden, 'chat');
    return true;
  };
})();

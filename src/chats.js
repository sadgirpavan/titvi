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

  function saveChats() {
    try {
      localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
    } catch {
      // स्टोरेज मर्यादा आल्यास शांतपणे दुर्लक्ष
    }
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

    if (chat.locked && !unlockedIds.has(id)) {
      askPin('हा चॅट उघडण्यासाठी PIN', () => { unlockedIds.add(id); window.openChatThread(id); });
      return;
    }

    chat.unread = 0;
    activeChatId = id;
    selectedMsgIndex = null;
    saveChats();
    window.renderChatsModule();
  };

  window.closeChatThread = () => {
    activeChatId = null;
    selectedMsgIndex = null;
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
    window.renderChatsModule();
  };

  // Library मधून पुस्तक पाठवण्यासाठी
  // ---------- चॅटवर बोट दाबून ठेवल्यावर पर्याय (फोनचा Copy/Translate मेनू नाही) ----------
  let lpTimer = 0, lpFired = false, lpXY = null;
  const lpCancel = () => { clearTimeout(lpTimer); lpTimer = 0; document.removeEventListener('pointermove', lpMove); document.removeEventListener('pointerup', lpCancel); document.removeEventListener('pointercancel', lpCancel); };
  const lpMove = (e) => { if (lpXY && Math.hypot(e.clientX - lpXY[0], e.clientY - lpXY[1]) > 10) lpCancel(); };
  window.chatRowDown = (e, id) => {
    lpFired = false; lpXY = [e.clientX, e.clientY]; clearTimeout(lpTimer);
    document.addEventListener('pointermove', lpMove); document.addEventListener('pointerup', lpCancel); document.addEventListener('pointercancel', lpCancel);
    lpTimer = setTimeout(() => { lpFired = true; lpCancel(); try { navigator.vibrate && navigator.vibrate(18); } catch (er) {} window.chatRowMenu(id); }, 480);
  };
  window.chatRowTap = (id) => { if (lpFired) { lpFired = false; return; } window.openChatThread(id); };
  const crClose = () => document.getElementById('crSheet')?.remove();
  window.chatRowMenu = (id) => {
    const c = chats.find((x) => x.id === id); if (!c) return;
    const open = !c.locked || unlockedIds.has(id);
    const row = (ic, t, fn, cls = '') => `<button class="cr-row ${cls}" onclick="${fn}"><img src="./img/${ic}.webp" alt="" /><span>${t}</span></button>`;
    crClose();
    document.body.insertAdjacentHTML('beforeend', `<div class="cr-bg" id="crSheet" onclick="if(event.target===this)this.remove()"><div class="cr-sheet">
      <i class="cr-grab"></i>
      <div class="cr-head">${c.avatar && /^\.\/img\/[\w-]+\.png$/.test(c.avatar) ? `<img src="${c.avatar}" alt="" />` : `<span>${c.group ? '👥' : U(c.initials || c.name.charAt(0))}</span>`}<b>${c.locked ? '🔒 ' : ''}${U(c.name)}</b></div>
      ${row('vd/g_pin', c.pinned ? 'पिन काढा' : 'सगळ्यात वर पिन करा', `window.chatRowAct('${id}','pin')`)}
      ${open ? row('nw/b_check', c.unread > 0 ? 'वाचलं म्हणून खूण करा' : 'न वाचलेलं म्हणून खूण करा', `window.chatRowAct('${id}','read')`) : ''}
      ${row('cl/cl_bell', c.muted ? 'सूचना पुन्हा चालू करा' : 'सूचना बंद करा (म्यूट)', `window.chatRowAct('${id}','mute')`)}
      ${row('cl/cl_star', c.starred ? 'Star काढा' : 'Star करा', `window.chatRowAct('${id}','star')`)}
      ${c.hidden ? '' : row('nw/n_archive', c.archived ? 'आर्काइवमधून बाहेर काढा' : 'आर्काइव करा', `window.chatRowAct('${id}','arch')`)}
      ${row('rl/rl_lock', c.locked ? 'चॅट लॉक काढा' : 'चॅट लॉक करा (PIN)', `window.chatRowAct('${id}','lock')`)}
      ${row('rl/rl_eyeoff', c.hidden ? 'लपवलेला चॅट पुन्हा दाखवा' : 'चॅट लपवा (हाईड)', `window.chatRowAct('${id}','hide')`)}
      ${open && !c.group ? `<div class="cr-two">${row('cl/cl_phone', 'कॉल', `window.chatRowAct('${id}','audio')`)}${row('cl/cl_video', 'व्हिडिओ', `window.chatRowAct('${id}','video')`)}</div>` : ''}
      ${row('rl/rl_trash', 'चॅट काढून टाका', `window.chatRowAct('${id}','del')`, 'danger')}
    </div></div>`);
  };
  window.chatRowAct = (id, act) => {
    const c = chats.find((x) => x.id === id); if (!c) return crClose();
    crClose();
    if (act === 'pin') { if (!c.pinned && chats.filter((x) => x.pinned).length >= 3) { alert('जास्तीत जास्त ३ चॅट पिन करता येतात'); return; } c.pinned = !c.pinned; }
    else if (act === 'read') c.unread = c.unread > 0 ? 0 : 1;
    else if (act === 'mute') c.muted = !c.muted;
    else if (act === 'star') c.starred = !c.starred;
    else if (act === 'audio' || act === 'video') { window.titviCallCall && window.titviCallCall(c.name, act); return; }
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
      const del = () => { if (!confirm(`"${c.name}" हा चॅट आणि त्यातले सगळे मेसेज काढायचे? हे परत आणता येणार नाही.`)) return; chats = chats.filter((x) => x.id !== id); saveChats(); window.renderChatsModule(); };
      return c.locked && !unlockedIds.has(id) ? askPin('चॅट काढण्यासाठी PIN', del) : del();
    }
    saveChats(); window.renderChatsModule();
  };
  window.chatRevealHidden = () => { revealHidden = true; window.renderChatsModule(); };
  window.chatHideHidden = () => { revealHidden = false; if (searchText.trim() === getPin()) searchText = ''; window.renderChatsModule(); }; // सेटिंग्जमधल्या व्हॉल्टमधून
  window.chatShowArchived = (on) => { showArchived = !!on; window.renderChatsModule(); };
  window.chatArchBack = () => { if (showArchived && document.querySelector('.cr-arch.back')) { showArchived = false; window.renderChatsModule(); return true; } return false; };
  const tst = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  // PIN विचारणारी छोटी खिडकी (टाकलेले अंक दिसत नाहीत)
  function pinSheet(title, sub, cb) {
    crClose();
    document.body.insertAdjacentHTML('beforeend', `<div class="cr-bg" id="crSheet" onclick="if(event.target===this)this.remove()"><div class="cr-sheet">
      <i class="cr-grab"></i><div class="cr-pin"><img src="./img/rl/rl_lock.webp" alt="" /><b>${title}</b><small>${sub}</small>
      <input id="crPin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="• • • •" />
      <button class="cr-ok" id="crPinOk">पुढे</button></div></div></div>`);
    const inp = document.getElementById('crPin'), go = () => { const v = (inp.value || '').trim(); if (!/^\d{4}$/.test(v)) { inp.classList.add('bad'); return; } crClose(); cb(v); };
    document.getElementById('crPinOk').onclick = go;
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    setTimeout(() => inp.focus(), 60);
  }
  function askPin(title, ok) { pinSheet(title, 'तुमचा ४ अंकी PIN टाका', (v) => { if (v === getPin()) ok(); else alert('चुकीचा PIN!'); }); }
  function withOwnPin(ok) {
    if (localStorage.getItem(PIN_KEY)) return askPin('खात्री करण्यासाठी PIN', ok);
    pinSheet('तुमचा स्वतःचा PIN ठेवा', 'लॉक व लपवलेल्या चॅटसाठी ४ अंकी PIN — लक्षात ठेवा', (a) => {
      pinSheet('PIN पुन्हा टाका', 'खात्रीसाठी तोच PIN परत टाका', (b) => { if (a !== b) { alert('दोन्ही PIN वेगळे आहेत. पुन्हा प्रयत्न करा.'); return; } localStorage.setItem(PIN_KEY, a); ok(); });
    });
  }
  window.titviChatList = () => chats.map((c) => ({ id: c.id, name: c.name }));
  window.addChatAttachmentTo = (chatId, payload) => {
    const chat = chats.find((c) => c.id === chatId);
    if (!chat) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chat.messages.push({ id: 'm_' + Date.now(), from: 'me', time: now, ...payload });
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
  window.titviChatNotifs = () => chats.filter((c) => c.unread > 0 && !c.muted && !c.hidden && !c.archived).map((c) => {
    const last = [...c.messages].reverse().find((m) => m.from !== 'me') || c.messages[c.messages.length - 1] || {};
    const prev = window.titviMsgPreview ? window.titviMsgPreview(last) : last.text;
    return { id: `chat:${c.id}:${last.id || ''}`, src: 'chat', tab: 'chats', img: c.locked ? '' : (c.avatar || ''), letter: c.locked ? '🔒' : (c.initials || c.name || '?').charAt(0),
      title: c.locked ? 'लॉक केलेला संवाद' : c.name, body: c.locked ? 'नवीन मेसेज आला आहे' : (prev || 'नवीन मेसेज'), priv: !c.locked,
      count: c.unread, t: last.at || 0, tl: last.time || c.time || '', go: `window.openChatThread('${c.id}')` };
  });

  // पोस्ट विभागातून चॅटमध्ये पाठवणं
  window.titviChatList = () => chats.filter((c) => !c.locked && !c.hidden).map((c) => ({ id: c.id, name: c.name, avatar: c.avatar || '', initials: c.initials || '' }));
  window.titviChatName = (id) => { const c = chats.find((x) => x.id === id); return c ? c.name : ''; };
  window.titviSendToChat = (id, text) => {
    const chat = chats.find((c) => c.id === id); if (!chat || !text) return false;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chat.messages.push({ id: 'm_' + Date.now() + Math.random().toString(36).slice(2, 5), from: 'me', text, time: now });
    chat.time = now; saveChats(); return true;
  };

  window.sendChatMessage = (e) => {
    e.preventDefault();
    const input = document.getElementById('chatMsgInput');
    const text = (input?.value || '').trim();
    const chat = chats.find((c) => c.id === activeChatId);
    if (!text || !chat) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chat.messages.push({ id: 'm_' + Date.now(), from: 'me', text, time: now });
    chat.time = now;
    input.value = '';
    saveChats();
    window.titviFeedback && window.titviFeedback();
    window.renderChatsModule();
  };

  window.createNewChat = () => {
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
    if (!!localStorage.getItem(PIN_KEY) && searchText.trim() === getPin()) { revealHidden = true; searchText = ''; setTimeout(() => { const si = document.querySelector('#mainView .search-pill-box input, #mainView input[type=search], #mainView input'); if (si && si.value.trim() === getPin()) si.value = ''; }, 0); } // PIN शोधात दिसत राहू नये
    const hiddenMode = revealHidden; // शोधात PIN टाकला की लपवलेले चॅट
    if (hiddenMode) chats.forEach((c) => { if (c.hidden) unlockedIds.add(c.id); });
    const archCount = chats.filter((c) => c.archived && !c.hidden).length;
    if (showArchived && !archCount) showArchived = false;
    const list = chats.filter((c) => {
      if (hiddenMode) return !!c.hidden;
      if (c.hidden) return false;
      if (showArchived) return !!c.archived;
      if (c.archived) return false;
      if (filterMode === 'unread' && !(c.unread > 0)) return false;
      if (filterMode === 'starred' && !c.starred) return false;
      if (folder !== 'all' && c.folder !== folder) return false;
      if (!q) return true;
      const last = c.messages[c.messages.length - 1]?.text || '';
      return c.name.toLowerCase().includes(q) || (!c.locked && last.toLowerCase().includes(q));
    });
    list.sort((x, y) => (y.pinned ? 1 : 0) - (x.pinned ? 1 : 0)); // पिन केलेले सगळ्यात वर

    const pills = ['all', 'unread', 'groups', 'starred']
      .map((m) => `<button class="pill-btn ${filterMode === m ? 'active' : ''}" onclick="window.setChatFilter('${m}')">${m[0].toUpperCase() + m.slice(1)}</button>`)
      .join('');

    const rows = list.map((c) => {
      const lastMsg = c.locked ? '🔒 PIN लॉक केलेला संवाद' : (window.titviMsgPreview ? window.titviMsgPreview(c.messages[c.messages.length - 1]) : '') || 'नवीन संवाद सुरू करा';
      const last = c.messages[c.messages.length - 1];
      const ticks = !c.locked && last?.from === 'me'
        ? '<svg class="row-ticks" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13l4 4 8-9M10 16l1 1 9-10"/></svg>'
        : '';
      const voice = c.voice
        ? '<svg class="row-voice" viewBox="0 0 28 16" width="26" height="14" fill="none" stroke="#db2777" stroke-width="2" stroke-linecap="round"><path d="M2 6v4M6 3v10M10 5v6M14 2v12M18 5v6M22 3v10M26 6v4"/></svg>'
        : '';
      return `
        <div class="chat-row-card${c.pinned ? ' pinned' : ''}" data-locked="${c.locked ? 1 : 0}" onclick="window.chatRowTap('${c.id}')" onpointerdown="window.chatRowDown(event,'${c.id}')" oncontextmenu="event.preventDefault()">
          <div class="row-avatar${c.online ? ' online' : ''}" style="--ring:${esc(c.ring)}">
            ${c.avatar && /^\.\/img\/[\w-]+\.png$/.test(c.avatar)
              ? `<img src="${c.avatar}" alt="" />`
              : `<span>${c.group ? '👥' : esc(c.initials)}</span>`}
          </div>
          <div class="row-main">
            <div class="row-top">
              <span class="row-name">${U(c.name)}</span>
              ${c.starred ? '<span style="color:#f59e0b;">★</span>' : ''}
              ${c.pinned ? '<img class="row-badge" src="./img/vd/g_pin.webp" alt="" />' : ''}${c.muted ? '<img class="row-badge" src="./img/cl/cl_bell.webp" alt="" style="opacity:.45" />' : ''}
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
      ${rows || `<div class="shell-card" style="text-align:center;color:#6b7280;">${folder !== 'all' ? 'या फोल्डरमध्ये अजून चॅट नाही.<br>चॅट उघडा → ⋮ → "फोल्डरमध्ये टाका"' : 'कोणतेही संवाद सापडले नाहीत.'}</div>`}
      <button class="fab-compose" onclick="window.createNewChat()" title="नवीन चॅट"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L12 14.8l-3.8.9.9-3.8z"/></svg></button>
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

  function renderThread(view, chat) {
    const curLang = getLang();
    const opts = LANGS.map(([code, label]) => `<option value="${code}" ${curLang === code ? 'selected' : ''}>${label}</option>`).join('');

    const msgs = chat.messages.map((m, idx) => {
      const isMe = m.from === 'me';
      const trans = m.activeLang ? (m.translations?.[m.activeLang] || m.fallbackTranslation) : '';
      const isSel = selectedMsgIndex === idx;
      return `
        <div style="display:flex;justify-content:${isMe ? 'flex-end' : 'flex-start'};margin-bottom:8px;">
          <div onclick="window.selectChatMsg(${idx})" style="max-width:82%;padding:10px 12px;border-radius:16px;background:${isMe ? 'rgba(34,211,238,0.18)' : 'rgba(30,41,59,0.92)'};border:1px solid ${isSel ? '#c084fc' : 'rgba(255,255,255,0.12)'};cursor:pointer;">
            ${window.titviMsgMedia ? window.titviMsgMedia(m) : ''}
            ${m.text && m.type !== 'file' && m.type !== 'contact' ? `<div style="font-size:14px;" data-notr>${U(m.text)}</div>` : ''}
            ${trans ? `<div style="margin-top:6px;padding-top:5px;border-top:1px dashed rgba(255,255,255,0.2);font-size:12px;color:#34d399;">${U(trans)}</div>` : ''}
            <div style="font-size:10px;color:#94a3b8;text-align:right;margin-top:4px;">${esc(m.time)}</div>
            ${isSel ? `
              <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;" onclick="event.stopPropagation()">
                <button onclick="window.translateChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">🌐 भाषांतर</button>
                <button onclick="window.copyChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">📋 कॉपी</button>
                <button onclick="window.deleteChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">🗑️ डिलीट</button>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    view.innerHTML = `
      <div class="shell-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <button class="back-btn" onclick="window.closeChatThread()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
          <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${U(chat.name)}</strong>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="thread-call-btn" onclick="window.titviCallCall && window.titviCallCall(window.titviChatName('${chat.id}'),'video')" title="व्हिडिओ कॉल" aria-label="व्हिडिओ कॉल"><img src="./img/cl/cl_video.webp" alt="" /></button>
          <button type="button" class="thread-call-btn" onclick="window.titviCallCall && window.titviCallCall(window.titviChatName('${chat.id}'),'audio')" title="कॉल" aria-label="कॉल"><img src="./img/cl/cl_phone.webp" alt="" /></button>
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
              <button type="button" class="thread-menu-item" onclick="window.scheduleChatMessage('${chat.id}')">⏰ शेड्यूल मेसेज (टाइम-कॅप्सूल)</button>
              ${(chat.scheduled || []).length ? `<div class="thread-menu-note">⏳ ${chat.scheduled.length} मेसेज ठरलेल्या वेळी जातील</div>` : ''}
            </div>
          </div>
        </div>
      </div>
      <div style="min-height:240px;margin-bottom:12px;">${msgs || '<div class="shell-card">पहिला मेसेज पाठवा.</div>'}</div>
      <form onsubmit="window.sendChatMessage(event)" style="display:flex;gap:8px;">
        <button type="button" class="attach-btn" onclick="window.openAttachSheet('chat')" aria-label="जोडा"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9.2-9.2a3.7 3.7 0 0 1 5.2 5.2l-9.2 9.2a1.8 1.8 0 0 1-2.6-2.6l8.5-8.5"/></svg></button>
        <input id="chatMsgInput" placeholder="मेसेज लिहा..." style="flex:1;padding:11px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.18);background:#0f172a;color:#fff;outline:none;" />
        <button type="submit" style="padding:10px 16px;border-radius:999px;background:linear-gradient(135deg,#22d3ee,#c084fc);color:#060a13;border:none;">पाठवा</button>
      </form>
    `;
  }

  window.renderChatsModule = () => {
    const view = document.getElementById('mainView');
    if (!view) return false;
    const active = activeChatId ? chats.find((c) => c.id === activeChatId) : null;
    if (active) renderThread(view, active);
    else renderList(view);
    return true;
  };
})();

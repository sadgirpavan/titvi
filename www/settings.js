// टिटवी — पूर्ण सेटिंग्स (१७ विभाग, क्रमाने)
// कल्पना: WhatsApp, Telegram, Instagram, X, Snapchat — पण नाव, मांडणी व डिझाइन टिटवीचं स्वतःचं.
// 🟢 = फोनवर आत्ताच चालतं • "सर्व्हरनंतर" = Firebase जोडल्यावर दुसऱ्यांवर परिणाम होईल (निवड आत्ताच लक्षात राहते)
(function () {
  const KEY = 'titvi_settings_v1';
  const DEF = {
    // खाते
    findByPhone: true, autoDeleteInactive: '12m',
    // गोपनीयता
    lastSeen: 'all', photoWho: 'all', aboutWho: 'all', readTicks: true, moodRing: true, statusWho: 'contacts',
    groupAdd: 'contacts', callWho: 'all', mentionWho: 'all', replyWho: 'all', dmFrom: 'all', ghostMode: false,
    screenshotAlert: true, suggestMe: true, disappearing: 'off', mutedWords: '',
    // सुरक्षा
    appLock: false, hideLocked: true, twoStep: false, loginAlert: true, spamGuard: true, unknownSeparate: true,
    // चॅट्स
    translateLang: 'mr', enterSend: true, drafts: true, voiceText: false, keepArchived: true,
    // फीड / मीडिया
    autoplay: 'wifi', sensitive: 'less', hideLikes: false, commentWho: 'all', allowRemix: true, allowDownload: false,
    statusArchive: true, uploadQuality: 'high', musicQuality: 'normal', rememberPage: true,
    // कॉल्स
    ring: 'ringvib', noiseCut: true, lowDataCall: false, silenceUnknown: false, hideIp: false, liveCaptions: false,
    // नोटिफिकेशन
    nMsg: true, nGroup: true, nCall: true, nStatus: true, nReel: false, nLikes: true, nMentions: true,
    sound: true, vibrate: true, preview: true, badge: true, quiet: false, quietFrom: '22:00', quietTo: '07:00',
    // ग्रुप्स
    joinApproval: true, communityWrite: 'admins', channelNotif: true,
    // दिसणं व सुलभता
    theme: 'sun', wall: 'none', font: 'm', compact: false, reduceMotion: false, highContrast: false, imgCaptions: true,
    hexOrder: 'news,channel,reel,post,library,music',
    // भाषा
    dateFmt: 'dmy', timeFmt: '12',
    // स्टोरेज
    dlMobile: 'photos', dlWifi: 'all', compress: true, dataSaver: false, cooling: false,
    // वेळेचं भान
    dailyLimit: 'off', breakEvery: 'off', sleepMode: false,
    // AI
    aiOn: true, aiMode: 'offline', smartReply: true, chatSummary: true,
    // पालक
    parentMode: false
  };
  let S = { ...DEF };
  try { S = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} apply(); };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const WHO = [['all', 'सर्व'], ['contacts', 'संपर्क'], ['none', 'कोणीच नाही']];
  const WALLS = [
    ['none', 'साधी', 'linear-gradient(180deg,#f1f5fb,#faf7f2)'],
    ['lavender', 'लव्हेंडर', 'linear-gradient(160deg,#ede9fe,#fdf2f8)'],
    ['mint', 'पुदिना', 'linear-gradient(160deg,#dcfce7,#ecfeff)'],
    ['peach', 'पीच', 'linear-gradient(160deg,#ffedd5,#fef3c7)'],
    ['sky', 'आकाश', 'linear-gradient(160deg,#dbeafe,#e0e7ff)'],
    ['dots', 'ठिपके', 'radial-gradient(#c4b5fd 1.2px, transparent 1.3px) 0 0/18px 18px, linear-gradient(#faf5ff,#faf5ff)'],
    ['night', 'रात्र', 'linear-gradient(160deg,#1e1b4b,#312e81)']
  ];
  const HEX_NAMES = { news: '📰 News', channel: '📢 Channel', reel: '🎬 Reel', post: '🖼️ Post', library: '📚 Library', music: '🎵 Music' };

  // ---------- ॲपवर परिणाम ----------
  function apply() {
    const b = document.body;
    if (!b) return;
    b.classList.remove('fs-s', 'fs-m', 'fs-l');
    b.classList.add('fs-' + S.font);
    b.classList.toggle('no-read-ticks', !S.readTicks);
    b.classList.toggle('compact-list', !!S.compact);
    b.classList.toggle('reduce-motion', !!(S.reduceMotion || S.cooling));
    b.classList.toggle('high-contrast', !!S.highContrast);
    b.classList.toggle('hide-locked', !!S.hideLocked && !vaultOpen);
    b.classList.toggle('no-mood-ring', !S.moodRing);
    const w = WALLS.find((x) => x[0] === S.wall) || WALLS[0];
    b.style.setProperty('--chat-wall', w[2]);
    b.classList.toggle('wall-dark', S.wall === 'night');
    // वरच्या षटकोनांचा क्रम
    const nav = document.querySelector('.top-nav');
    if (nav) S.hexOrder.split(',').forEach((t) => { const el = nav.querySelector(`.hub-card[data-tab="${t}"]`); if (el) nav.appendChild(el); });
    window.TITVI_COMPRESS = S.compress !== false;
  }

  function inQuiet() {
    if (!S.quiet) return false;
    const now = new Date(); const m = now.getHours() * 60 + now.getMinutes();
    const p = (t) => { const [h, mm] = t.split(':').map(Number); return h * 60 + mm; };
    const a = p(S.quietFrom), z = p(S.quietTo);
    return a <= z ? (m >= a && m < z) : (m >= a || m < z);
  }
  let ac = null;
  window.titviFeedback = () => {
    if (inQuiet()) return;
    if (S.vibrate && navigator.vibrate) navigator.vibrate(18);
    if (S.sound) {
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        const o = ac.createOscillator(); const g = ac.createGain();
        o.type = 'sine'; o.frequency.value = 880; g.gain.value = 0.06;
        o.connect(g); g.connect(ac.destination); o.start();
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.12); o.stop(ac.currentTime + 0.13);
      } catch (e) {}
    }
  };

  // ---------- वेळेचं भान: आज किती वेळ ----------
  const USE_KEY = 'titvi_usage_v1';
  const today = () => new Date().toISOString().slice(0, 10);
  let usage = {}; try { usage = JSON.parse(localStorage.getItem(USE_KEY) || '{}'); } catch (e) {}
  let sessionMin = 0; let warnedLimit = false;
  setInterval(() => {
    if (document.hidden) return;
    const d = today(); usage[d] = (usage[d] || 0) + 1; sessionMin += 1;
    try { localStorage.setItem(USE_KEY, JSON.stringify(usage)); } catch (e) {}
    if (S.dailyLimit !== 'off' && !warnedLimit && usage[d] >= +S.dailyLimit) {
      warnedLimit = true; alert(`⏰ आज तुम्ही टिटवी ${usage[d]} मिनिटं वापरलं. तुम्ही ठेवलेली मर्यादा पूर्ण झाली.`);
    }
    if (S.breakEvery !== 'off' && sessionMin % +S.breakEvery === 0) alert('🌿 थोडी विश्रांती घ्या — डोळे आणि मन ताजंतवानं करा.');
  }, 60000);
  const minutesToday = () => usage[today()] || 0;

  // ---------- ॲप लॉक व व्हॉल्ट ----------
  let vaultOpen = false;
  const pinOf = () => localStorage.getItem('titvi_chat_pin_v1') || '1234';
  function lockScreen(onOk, title) {
    const el = document.createElement('div');
    el.className = 'app-lock';
    el.innerHTML = `
      <div class="app-lock-box">
        <div style="font-size:38px;">🔐</div>
        <div style="font-weight:800;font-size:18px;margin:6px 0 4px;">${esc(title || 'टिटवी लॉक आहे')}</div>
        <div style="font-size:12.5px;color:#6b7280;margin-bottom:14px;">उघडण्यासाठी तुमचा ४ अंकी PIN टाका</div>
        <input type="password" inputmode="numeric" maxlength="4" class="app-lock-input" autofocus />
        <div class="app-lock-err"></div>
      </div>`;
    document.body.appendChild(el);
    const inp = el.querySelector('input');
    setTimeout(() => inp.focus(), 100);
    inp.addEventListener('input', () => {
      if (inp.value.length < 4) return;
      if (inp.value === pinOf()) { el.remove(); onOk && onOk(); }
      else { el.querySelector('.app-lock-err').textContent = 'PIN चुकीचा आहे'; inp.value = ''; if (navigator.vibrate) navigator.vibrate(120); }
    });
    if (onOk && title) {
      const c = document.createElement('button'); c.className = 'app-lock-cancel'; c.textContent = 'रद्द करा';
      c.onclick = () => el.remove(); el.querySelector('.app-lock-box').appendChild(c);
    }
  }
  document.addEventListener('DOMContentLoaded', () => { if (S.appLock) lockScreen(null); });

  // ---------- क्रिया ----------
  const A = {
    editName: () => window.editProfileName && window.editProfileName(),
    editHandle: () => {
      const v = (prompt('तुमचं @यूजरनेम (इंग्रजी अक्षरं, अंक, _):', localStorage.getItem('titvi_handle_v1') || '') || '').trim().replace(/^@/, '');
      if (!v) return;
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(v)) { alert('३ ते २० अक्षरं: a-z, 0-9 आणि _ एवढंच वापरा.'); return; }
      localStorage.setItem('titvi_handle_v1', v); rerender();
    },
    editBio: () => {
      const v = prompt('माझ्याबद्दल (बायो):', localStorage.getItem('titvi_bio_v1') || '');
      if (v === null) return; localStorage.setItem('titvi_bio_v1', v.trim().slice(0, 140)); rerender();
    },
    editContact: () => {
      const v = prompt('मोबाइल नंबर किंवा ईमेल:', localStorage.getItem('titvi_contact_v1') || '');
      if (v === null) return; localStorage.setItem('titvi_contact_v1', v.trim()); rerender();
    },
    changePin: () => window.changeChatPin && window.changeChatPin(),
    openVault: () => lockScreen(() => { vaultOpen = true; apply(); window.openTab && window.openTab('chats'); alert('🔓 लपवलेल्या चॅट्स आता दिसत आहेत. ॲप बंद केल्यावर पुन्हा लपतील.'); }, 'लपवलेल्या चॅट्स'),
    safetyCheck: () => {
      const tips = [];
      if (!S.appLock) tips.push('• ॲप लॉक बंद आहे — चालू करा');
      if (pinOf() === '1234') tips.push('• PIN अजून 1234 आहे — बदला');
      if (S.lastSeen === 'all') tips.push('• लास्ट सीन सगळ्यांना दिसतो');
      if (!S.spamGuard) tips.push('• स्पॅम संरक्षण बंद आहे');
      alert(tips.length ? '🛡️ सुरक्षा तपासणी:\n\n' + tips.join('\n') : '🛡️ सगळं सुरक्षित आहे ✅');
    },
    downloadData: () => {
      const data = {};
      for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('titvi_')) data[k] = localStorage.getItem(k); }
      const blob = new Blob([JSON.stringify({ app: 'Titvi', date: new Date().toISOString(), data }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'titvi-maza-data.json'; a.click();
    },
    backupChats: () => A.downloadData(),
    clearChats: () => {
      if (!confirm('सगळ्या चॅट्समधले मेसेज साफ करायचे? हे परत आणता येणार नाही.')) return;
      ['titvi_chats_v4', 'titvi_chats_v3', 'titvi_chats_v2', 'titvi_chats_v1'].forEach((k) => localStorage.removeItem(k));
      location.reload();
    },
    storage: async () => {
      let txt = '';
      try { const e = await navigator.storage.estimate(); txt = `टिटवीने फोनमध्ये वापरलेली जागा: ${((e.usage || 0) / 1048576).toFixed(1)} MB`; } catch (e) { txt = 'जागेची माहिती मिळाली नाही.'; }
      alert('🗂️ ' + txt + '\n\n(फोटो, फाइल्स, गाणी आणि पुस्तकं यात मोजली आहेत)');
    },
    clearCache: async () => {
      try { if (window.caches) { const ks = await caches.keys(); await Promise.all(ks.map((k) => caches.delete(k))); } } catch (e) {}
      alert('🧹 जुना कॅशे साफ झाला. तुमच्या चॅट्स, फोटो, गाणी व पुस्तकं सुरक्षित आहेत.');
    },
    clearAi: () => { if (confirm('टिटवी AI सोबतच्या गप्पांचा इतिहास साफ करायचा?')) { localStorage.removeItem('titvi_ai_messages_v1'); alert('AI इतिहास साफ झाला.'); } },
    resetAll: () => window.resetTitviLocalData && window.resetTitviLocalData(),
    deleteAccount: () => {
      if (!confirm('खातं डिलीट केल्यावर या फोनवरचा टिटवीचा सगळा डेटा जाईल. पुढे जायचं?')) return;
      if (prompt('खात्री करण्यासाठी DELETE असं लिहा:') !== 'DELETE') return;
      Object.keys(localStorage).filter((k) => k.startsWith('titvi_')).forEach((k) => localStorage.removeItem(k));
      try { indexedDB.deleteDatabase('titvi_media_v1'); indexedDB.deleteDatabase('titvi_music_v1'); } catch (e) {}
      location.reload();
    },
    invite: async () => {
      const text = 'मी टिटवी (Titvi) वापरतोय — चॅट, ग्रुप, स्टेटस, कॉल, म्युझिक, पुस्तकं सगळं एकाच ॲपमध्ये! 🐦';
      try { if (navigator.share) { await navigator.share({ title: 'Titvi', text }); return; } } catch (e) { return; }
      try { await navigator.clipboard.writeText(text); alert('आमंत्रणाचा मेसेज कॉपी झाला. WhatsApp/SMS मध्ये पेस्ट करा.'); } catch (e) { alert(text); }
    },
    help: () => alert('❓ मदत\n\n• सेटिंग्समध्ये 🔍 शोधा वापरा\n• काही अडलं तर स्क्रीनशॉट काढून पाठवा\n• "सर्व्हरनंतर" लिहिलेल्या सेटिंग्स Firebase जोडल्यावर पूर्ण चालतील'),
    report: () => { const t = prompt('काय अडचण आली ते थोडक्यात लिहा:'); if (t) { const r = JSON.parse(localStorage.getItem('titvi_reports_v1') || '[]'); r.push({ t, d: Date.now() }); localStorage.setItem('titvi_reports_v1', JSON.stringify(r)); alert('धन्यवाद! तक्रार नोंदवली.'); } },
    terms: () => alert('📜 नियम व प्रायव्हसी\n\n• तुमच्या चॅट्स, फोटो, गाणी व पुस्तकं तुमच्या फोनमध्येच साठवली जातात.\n• टिटवी तुमचा डेटा विकत नाही.\n• इतरांना त्रास देणारा, बेकायदेशीर कंटेंट पाठवू नका.\n• सविस्तर पॉलिसी Play Store प्रकाशनावेळी जोडली जाईल.'),
    logout: () => alert('🚪 लॉगआउट सर्व्हर (Firebase) जोडल्यावर चालेल. आत्ता टिटवी फक्त या फोनवर आहे.'),
    addAccount: () => alert('➕ दुसरं खातं जोडणं सर्व्हर (Firebase) जोडल्यावर चालेल.'),
    sessions: () => alert('📱 सक्रिय डिव्हाइस:\n\n• हा फोन (आत्ता वापरात) ✅\n\nइतर डिव्हाइसची यादी सर्व्हर जोडल्यावर दिसेल.'),
    blocked: () => {
      const list = JSON.parse(localStorage.getItem('titvi_blocked_v1') || '[]');
      const add = prompt((list.length ? 'ब्लॉक केलेले:\n' + list.join('\n') + '\n\n' : 'अजून कोणी ब्लॉक नाही.\n\n') + 'ब्लॉक करायचं नाव लिहा (रिकामं सोडलं तर काही बदल नाही):');
      if (add && add.trim()) { list.push(add.trim()); localStorage.setItem('titvi_blocked_v1', JSON.stringify(list)); alert(add.trim() + ' ब्लॉक केलं.'); }
    },
    closeFriends: () => {
      const v = prompt('क्लोज फ्रेंड्सची नावं (स्वल्पविराम , ने वेगळी):', localStorage.getItem('titvi_close_friends_v1') || '');
      if (v !== null) { localStorage.setItem('titvi_close_friends_v1', v); rerender(); }
    },
    mutedWords: () => {
      const v = prompt('म्यूट शब्द (हे शब्द असलेले मेसेज/पोस्ट कमी दाखवा) — स्वल्पविराम , ने वेगळे:', S.mutedWords);
      if (v !== null) { S.mutedWords = v.trim(); save(); rerender(); }
    },
    quietTime: () => {
      const f = prompt('शांत वेळ कधीपासून? (उदा. 22:00)', S.quietFrom); if (!f || !/^\d{1,2}:\d{2}$/.test(f)) return;
      const t = prompt('कधीपर्यंत? (उदा. 07:00)', S.quietTo); if (!t || !/^\d{1,2}:\d{2}$/.test(t)) return;
      S.quietFrom = f.padStart(5, '0'); S.quietTo = t.padStart(5, '0'); S.quiet = true; save(); rerender();
    },
    hexUp: (t) => { const o = S.hexOrder.split(','); const i = o.indexOf(t); if (i > 0) { [o[i - 1], o[i]] = [o[i], o[i - 1]]; S.hexOrder = o.join(','); save(); rerender(); } },
    hexDown: (t) => { const o = S.hexOrder.split(','); const i = o.indexOf(t); if (i >= 0 && i < o.length - 1) { [o[i + 1], o[i]] = [o[i], o[i + 1]]; S.hexOrder = o.join(','); save(); rerender(); } },
    openMusic: () => window.openTab && window.openTab('music'),
    openLibrary: () => window.openTab && window.openTab('library'),
    openGames: () => window.openTab && window.openTab('gems'),
    soon: () => alert('हे लवकरच येतंय 🙂')
  };
  window.titviSetAction = (name, arg) => { if (A[name]) A[name](arg); };

  // ---------- विभाग (क्रमाने) ----------
  const T = (k, label, sub, server) => ({ kind: 't', k, label, sub, server });
  const C = (k, label, opts, server, sub) => ({ kind: 'c', k, label, opts, server, sub });
  const X = (fn, label, sub, danger, server) => ({ kind: 'a', fn, label, sub, danger, server });
  const H = (html, label) => ({ kind: 'h', html, label });

  const SECTIONS = [
    { id: 'account', ic: '👤', t: 'खाते व ओळख', s: 'नाव, यूजरनेम, नंबर, डिव्हाइस', items: () => [
      X('editName', 'नाव बदला', esc(window.getProfileName ? getProfileName() : '')),
      X('editHandle', '@यूजरनेम', localStorage.getItem('titvi_handle_v1') ? '@' + esc(localStorage.getItem('titvi_handle_v1')) : 'अजून ठेवलं नाही'),
      X('editBio', 'माझ्याबद्दल (बायो)', esc(localStorage.getItem('titvi_bio_v1') || 'काहीतरी लिहा...')),
      X('editContact', 'मोबाइल / ईमेल', esc(localStorage.getItem('titvi_contact_v1') || 'जोडा')),
      T('findByPhone', 'नंबर/ईमेलने मला शोधू द्या', 'बंद केलं तर लोक फक्त @यूजरनेमने शोधू शकतील', true),
      X('addAccount', 'दुसरं खातं जोडा', 'एकाच ॲपमध्ये अनेक खाती', false, true),
      X('sessions', 'लॉगिन असलेले डिव्हाइस', 'कुठे कुठे टिटवी उघडं आहे'),
      C('autoDeleteInactive', 'इतके दिवस न वापरल्यास खातं आपोआप डिलीट', [['6m', '६ महिने'], ['12m', '१ वर्ष'], ['never', 'कधीच नाही']], true),
      X('downloadData', 'माझा डेटा डाउनलोड करा', 'सगळ्या चॅट्स व सेटिंग्सची प्रत (JSON)')
    ] },
    { id: 'privacy', ic: '🔒', t: 'गोपनीयता व दृश्यमानता', s: 'कोण काय पाहू शकतो', items: () => [
      C('lastSeen', 'लास्ट सीन व ऑनलाइन', WHO, true),
      C('photoWho', 'प्रोफाइल फोटो', WHO, true),
      C('aboutWho', 'माझ्याबद्दल (बायो)', WHO, true),
      T('readTicks', 'वाचल्याच्या खुणा (✓✓)', 'बंद केलं तर ✓✓ दिसणार नाहीत'),
      T('moodRing', 'मूड रिंग', 'स्टेटसभोवती रंगीत मूड रिंग दाखवा'),
      C('statusWho', '२४ तास स्टेटस कोण पाहू शकतो', [['all', 'सर्व'], ['contacts', 'संपर्क'], ['close', 'क्लोज फ्रेंड्स']], true),
      X('closeFriends', 'क्लोज फ्रेंड्स यादी', esc(localStorage.getItem('titvi_close_friends_v1') || 'अजून कोणी नाही')),
      C('groupAdd', 'कोण मला ग्रुपमध्ये जोडू शकतो', WHO, true),
      C('callWho', 'कोण मला कॉल करू शकतो', WHO, true),
      C('mentionWho', 'कोण मला टॅग/मेन्शन करू शकतो', WHO, true),
      C('dmFrom', 'मेसेज कोणाकडून स्वीकारायचे', [['all', 'सगळ्यांकडून'], ['contacts', 'फक्त ओळखीच्या']], true),
      C('disappearing', 'नवीन चॅटमध्ये आपोआप मिटणारे मेसेज', [['off', 'बंद'], ['24h', '२४ तास'], ['7d', '७ दिवस'], ['90d', '९० दिवस']], true),
      T('screenshotAlert', 'स्क्रीनशॉट अलर्ट', 'कोणी स्क्रीनशॉट घेतला तर कळवा', true),
      T('ghostMode', '👻 घोस्ट मोड', 'माझं लोकेशन कोणालाच दिसणार नाही', true),
      T('suggestMe', 'इतरांना मला "ओळखीचे लोक" मध्ये सुचवा', '', true),
      X('mutedWords', 'म्यूट शब्द', esc(S.mutedWords || 'हे शब्द असलेलं काही दिसू नये')),
      X('blocked', 'ब्लॉक केलेले लोक', 'यादी पाहा / नवीन ब्लॉक करा')
    ] },
    { id: 'security', ic: '🛡️', t: 'सुरक्षा व व्हॉल्ट', s: 'ॲप लॉक, लपवलेल्या चॅट्स, PIN', items: () => [
      T('appLock', 'ॲप लॉक', 'टिटवी उघडताना PIN विचारा'),
      X('changePin', 'PIN बदला', 'ॲप लॉक व लॉक चॅट्ससाठी (सध्या ••••)'),
      T('hideLocked', 'लॉक केलेल्या चॅट्स आपोआप लपवा', 'चॅट यादीत दिसणार नाहीत'),
      X('openVault', '🔐 लपवलेल्या चॅट्स (व्हॉल्ट)', 'PIN टाकून उघडा'),
      T('twoStep', 'दोन टप्प्यांची पडताळणी', 'नवीन फोनवर लॉगिन करताना PIN', true),
      T('loginAlert', 'नवीन लॉगिनचा अलर्ट', '', true),
      T('spamGuard', 'स्पॅम व फसवणुकीपासून संरक्षण', 'संशयास्पद लिंक्सबद्दल सावध करा', true),
      T('unknownSeparate', 'अनोळखी लोकांचे मेसेज वेगळे ठेवा', '', true),
      X('safetyCheck', '🛡️ सुरक्षा तपासणी', 'तुमच्या सेटिंग्स किती सुरक्षित आहेत ते पाहा')
    ] },
    { id: 'chats', ic: '💬', t: 'चॅट्स व भाषांतर', s: 'भाषांतर, Enter, बॅकअप', items: () => [
      C('translateLang', 'आपोआप भाषांतराची भाषा', [['mr', 'मराठी'], ['hi', 'हिंदी'], ['en', 'English']]),
      T('enterSend', 'Enter दाबून पाठवा', ''),
      T('drafts', 'अर्धवट मेसेज (ड्राफ्ट) जपून ठेवा', ''),
      T('voiceText', 'व्हॉइस मेसेजचं लिखाण', 'व्हॉइस मेसेज अक्षरांत दाखवा', true),
      T('keepArchived', 'आर्काइव्ह चॅट्स आर्काइव्हमध्येच ठेवा', 'नवीन मेसेज आला तरी बाहेर येऊ नयेत'),
      X('backupChats', 'चॅट बॅकअप (फोनमध्ये प्रत)', 'सगळ्या चॅट्सची फाइल डाउनलोड'),
      X('clearChats', 'सगळ्या चॅट्स साफ करा', '', true)
    ] },
    { id: 'media', ic: '🎬', t: 'फीड, रील्स, मीडिया, म्युझिक व पुस्तकं', s: 'ऑटो-प्ले, फिल्टर, गुणवत्ता', items: () => [
      C('autoplay', 'व्हिडिओ/रील्स ऑटो-प्ले', [['always', 'नेहमी'], ['wifi', 'फक्त WiFi'], ['off', 'बंद']]),
      C('sensitive', 'संवेदनशील कंटेंट', [['more', 'जास्त'], ['less', 'कमी'], ['least', 'सगळ्यात कमी']]),
      C('commentWho', 'माझ्या पोस्ट/रील्सवर कमेंट कोण करू शकतो', WHO, true),
      T('hideLikes', 'लाइक्सची संख्या लपवा', '', true),
      T('allowRemix', 'माझ्या रील्सचा रिमिक्स करू द्या', '', true),
      T('allowDownload', 'माझ्या रील्स डाउनलोड करू द्या', '', true),
      T('statusArchive', 'स्टेटस आर्काइव्हमध्ये जपा', '२४ तासांनंतरही फक्त तुम्हाला दिसेल'),
      C('uploadQuality', 'अपलोड क्वालिटी', [['high', 'सर्वोत्तम'], ['normal', 'साधारण'], ['saver', 'डेटा वाचवा']]),
      C('musicQuality', '🎵 गाण्यांची क्वालिटी', [['high', 'उच्च'], ['normal', 'साधारण'], ['low', 'कमी डेटा']]),
      X('openMusic', '🎵 माझी गाणी (ऑफलाइन)', 'Music उघडा'),
      T('rememberPage', '📚 पुस्तकात शेवटचं वाचलेलं पान लक्षात ठेवा', ''),
      X('openLibrary', '📚 Library उघडा', '')
    ] },
    { id: 'calls', ic: '📞', t: 'कॉल्स', s: 'रिंगटोन, गोंगाट, डेटा', items: () => [
      C('ring', 'कॉल आल्यावर', [['ringvib', 'रिंग + व्हायब्रेट'], ['ring', 'फक्त रिंग'], ['vib', 'फक्त व्हायब्रेट']]),
      T('noiseCut', 'आवाजातला गोंगाट कमी करा', ''),
      T('lowDataCall', 'कमी डेटामध्ये कॉल', ''),
      T('silenceUnknown', 'अनोळखी कॉल शांत करा', '', true),
      T('hideIp', 'कॉलमध्ये माझा IP लपवा', 'थोडा उशीर होऊ शकतो', true),
      T('liveCaptions', 'लाइव्ह कॅप्शन', 'कॉलमध्ये बोलणं अक्षरांत', true)
    ] },
    { id: 'notif', ic: '🔔', t: 'नोटिफिकेशन', s: 'आवाज, प्रिव्ह्यू, शांत वेळ', items: () => [
      T('nMsg', 'मेसेज', ''), T('nGroup', 'ग्रुप', ''), T('nCall', 'कॉल', ''), T('nStatus', 'स्टेटस', ''),
      T('nReel', 'रील्स', ''), T('nLikes', 'लाइक, कमेंट, फॉलो', ''), T('nMentions', 'मला टॅग/मेन्शन केलं', ''),
      T('sound', 'आवाज', 'मेसेज पाठवताना छोटा आवाज'), T('vibrate', 'व्हायब्रेशन', ''),
      T('preview', 'मेसेज प्रिव्ह्यू', 'नोटिफिकेशनमध्ये मजकूर दाखवा'), T('badge', 'आयकॉनवर न वाचलेल्यांची संख्या', ''),
      T('quiet', '🌙 शांत वेळ', `${S.quietFrom} ते ${S.quietTo} आवाज/व्हायब्रेशन नको`),
      X('quietTime', 'शांत वेळ बदला', `${S.quietFrom} – ${S.quietTo}`)
    ] },
    { id: 'groups', ic: '👥', t: 'ग्रुप्स, चॅनेल्स व कम्युनिटी', s: 'जॉइन, ॲडमिन, लेखन परवानगी', items: () => [
      T('joinApproval', 'माझ्या ग्रुपमध्ये जॉइन होण्याआधी परवानगी', '', true),
      C('communityWrite', 'कम्युनिटी/चॅनेलमध्ये कोण लिहू शकतो', [['all', 'सर्व सदस्य'], ['admins', 'फक्त ॲडमिन']], true),
      C('replyWho', 'माझ्या पोस्टला कोण उत्तर देऊ शकतो', WHO, true),
      T('channelNotif', 'चॅनेलच्या नोटिफिकेशन', '')
    ] },
    { id: 'look', ic: '🎨', t: 'दिसणं, थीम व सुलभता', s: 'थीम, पार्श्वभूमी, अक्षरं, षटकोन', items: () => [
      C('theme', 'थीम', [['sun', '☀️ सनलाइट'], ['aurora', '🌌 ऑरोरा डार्क (लवकरच)'], ['auto', 'फोनप्रमाणे']]),
      H(`<div class="wall-grid">${WALLS.map(([v, t, bg]) => `
        <button type="button" class="wall-opt ${S.wall === v ? 'active' : ''}" onclick="window.titviSetting('wall','${v}')" style="background:${bg};">
          <span style="${v === 'night' ? 'color:#fff;' : ''}">${t}</span></button>`).join('')}</div>`, 'चॅटची पार्श्वभूमी'),
      C('font', 'अक्षराचा आकार', [['s', 'लहान'], ['m', 'मध्यम'], ['l', 'मोठा']]),
      T('compact', 'कॉम्पॅक्ट यादी', 'चॅट यादीत जास्त चॅट्स दिसतील'),
      H(`<div class="hex-order">${S.hexOrder.split(',').map((t, i, arr) => `
        <div class="hex-order-row"><span>${HEX_NAMES[t] || t}</span>
          <button type="button" class="pill-btn" ${i === 0 ? 'disabled' : ''} onclick="window.titviSetAction('hexUp','${t}')">↑</button>
          <button type="button" class="pill-btn" ${i === arr.length - 1 ? 'disabled' : ''} onclick="window.titviSetAction('hexDown','${t}')">↓</button></div>`).join('')}</div>`, 'वरच्या षटकोनांचा क्रम'),
      T('reduceMotion', 'ॲनिमेशन कमी करा', 'बॅटरी वाचते'),
      T('highContrast', 'जास्त कॉन्ट्रास्ट', 'अक्षरं जास्त गडद'),
      T('imgCaptions', 'फोटोंचं वर्णन वाचा (स्क्रीन रीडर)', '')
    ] },
    { id: 'lang', ic: '🌐', t: 'भाषा व प्रदेश', s: 'ॲपची भाषा (३७), तारीख', items: () => [
      H(`<select onchange="window.setAppLang(this.value)" class="set-select">${window.appLangOptions ? window.appLangOptions() : ''}</select>`, 'ॲपची भाषा'),
      C('dateFmt', 'तारखेचा प्रकार', [['dmy', '22/12/2026'], ['mdy', '12/22/2026'], ['ymd', '2026-12-22']]),
      C('timeFmt', 'वेळ', [['12', '१२ तास (PM)'], ['24', '२४ तास']])
    ] },
    { id: 'storage', ic: '🗂️', t: 'स्टोरेज, कूलिंग व नेटवर्क', s: 'जागा, डाउनलोड, कॅशे', items: () => [
      X('storage', 'वापरलेली जागा', 'टिटवीने फोनमध्ये किती जागा घेतली'),
      C('dlMobile', 'मोबाइल डेटावर आपोआप डाउनलोड', [['none', 'काहीच नाही'], ['photos', 'फोटो'], ['all', 'सगळं']]),
      C('dlWifi', 'WiFi वर आपोआप डाउनलोड', [['none', 'काहीच नाही'], ['photos', 'फोटो'], ['all', 'सगळं']]),
      T('compress', 'फोटो आपोआप लहान करा', 'जागा व डेटा वाचतो'),
      T('dataSaver', 'डेटा सेव्हर', 'व्हिडिओ कमी क्वालिटीत'),
      T('cooling', '❄️ कूलिंग / पॉवर सेव्हिंग', 'फोन गरम होऊ नये म्हणून ॲनिमेशन बंद'),
      X('clearCache', 'जुना कॅशे साफ करा', 'तुमचा डेटा जाणार नाही')
    ] },
    { id: 'time', ic: '⏰', t: 'वेळेचं भान', s: `आज ${minutesToday()} मिनिटं`, items: () => [
      H(`<div class="time-today"><b>${minutesToday()}</b><span>मिनिटं आज टिटवीवर</span></div>`, ''),
      C('dailyLimit', 'रोजची मर्यादा', [['off', 'बंद'], ['30', '३० मि.'], ['60', '१ तास'], ['120', '२ तास']]),
      C('breakEvery', '"थोडी विश्रांती घ्या" आठवण', [['off', 'बंद'], ['20', 'दर २० मि.'], ['40', 'दर ४० मि.']]),
      T('sleepMode', '🌙 झोपेचा मोड', 'रात्री नोटिफिकेशन शांत (शांत वेळेसोबत)')
    ] },
    { id: 'ai', ic: '🤖', t: 'टिटवी AI', s: 'AI चालू/बंद, स्मार्ट उत्तरं', items: () => [
      T('aiOn', 'टिटवी AI चालू', ''),
      C('aiMode', 'AI कसं चालावं', [['offline', 'ऑफलाइन बेसिक'], ['online', 'सुरक्षित ऑनलाइन']], false, 'ऑनलाइन AI सुरक्षित सर्व्हरमधूनच — ॲपमध्ये कोणतीही की नसते'),
      T('smartReply', 'चॅटमध्ये स्मार्ट उत्तरं सुचवा', ''),
      T('chatSummary', 'लांब चॅटचा सारांश', ''),
      X('clearAi', 'AI इतिहास साफ करा', '')
    ] },
    { id: 'parent', ic: '👨‍👩‍👧', t: 'पालक नियंत्रण', s: 'मुलांसाठी सुरक्षित टिटवी', items: () => [
      T('parentMode', 'मुलांचा मोड', 'संवेदनशील कंटेंट बंद, अनोळखी मेसेज बंद, वेळेची मर्यादा'),
      X('soon', 'पालकांचं खातं जोडा', 'मुलांच्या खात्यावर देखरेख', false, true)
    ] },
    { id: 'gems', ic: '💎', t: 'Gems व Games', s: 'गेम्स, Gems', items: () => [
      X('openGames', '🎮 Games उघडा', 'लुडो, बुद्धिबळ, सापशिडी, क्रिकेट...')
    ] },
    { id: 'data', ic: '🧰', t: 'डेटा नियंत्रण', s: 'रीसेट, खातं डिलीट', items: () => [
      X('downloadData', 'माझा डेटा डाउनलोड करा', ''),
      X('resetAll', 'सगळा स्थानिक डेटा रीसेट करा', 'चॅट्स, ग्रुप्स, स्टेटस... सुरुवातीसारखं', true),
      X('deleteAccount', 'खातं डिलीट करा', 'या फोनवरचा टिटवीचा सगळा डेटा जाईल', true)
    ] },
    { id: 'about', ic: 'ℹ️', t: 'मदत व माहिती', s: 'आमंत्रण, तक्रार, नियम, आवृत्ती', items: () => [
      X('invite', '📤 मित्रांना आमंत्रण द्या', ''),
      X('help', '❓ मदत', ''),
      X('report', '🚩 अडचण कळवा', ''),
      X('terms', '📜 नियम व प्रायव्हसी पॉलिसी', ''),
      H(`<div class="set-row"><span><b>Titvi (टिटवी)</b><small>आवृत्ती 2.1 • लाइव्ह अपडेट चालू</small></span></div>`, ''),
      X('logout', '🚪 लॉगआउट', '', true)
    ] }
  ];

  // ---------- दाखवणे ----------
  let openSection = null;
  let searchText = '';
  const chip = (server) => server ? '<em class="set-chip">सर्व्हरनंतर</em>' : '';
  function itemHTML(it) {
    if (it.kind === 't') return `
      <label class="set-row">
        <span><b>${it.label}${chip(it.server)}</b>${it.sub ? `<small>${it.sub}</small>` : ''}</span>
        <input type="checkbox" class="set-switch" ${S[it.k] ? 'checked' : ''} onchange="window.titviSetting('${it.k}', this.checked)" />
      </label>`;
    if (it.kind === 'c') return `
      <div class="set-row set-row-col"><span><b>${it.label}${chip(it.server)}</b>${it.sub ? `<small>${it.sub}</small>` : ''}</span>
        <div class="set-choices">${it.opts.map(([v, t]) => `<button type="button" class="pill-btn ${S[it.k] === v ? 'active' : ''}" onclick="window.titviSetting('${it.k}','${v}')">${t}</button>`).join('')}</div>
      </div>`;
    if (it.kind === 'a') return `
      <button type="button" class="set-row set-action ${it.danger ? 'danger' : ''}" onclick="window.titviSetAction('${it.fn}')">
        <span><b>${it.label}${chip(it.server)}</b>${it.sub ? `<small>${it.sub}</small>` : ''}</span><i>›</i>
      </button>`;
    if (it.kind === 'h') return `<div class="set-row set-row-col">${it.label ? `<span><b>${it.label}</b></span>` : ''}${it.html}</div>`;
    return '';
  }
  const plain = (s) => String(s || '').replace(/<[^>]+>/g, '').toLowerCase();

  window.titviSettingsHTML = () => {
    if (openSection) {
      const sec = SECTIONS.find((x) => x.id === openSection);
      return `
        <div class="set-sub-head">
          <button class="back-btn" onclick="window.titviOpenSection(null)" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
          <h2 style="font-size:19px;">${sec.ic} ${sec.t}</h2>
        </div>
        <div class="shell-card set-card">${sec.items().map(itemHTML).join('')}</div>`;
    }
    const q = searchText.trim().toLowerCase();
    let list;
    if (q) {
      const hits = [];
      SECTIONS.forEach((sec) => sec.items().forEach((it) => {
        if (plain(it.label + ' ' + (it.sub || '') + ' ' + sec.t).includes(q)) hits.push({ sec, it });
      }));
      list = hits.length
        ? `<div class="shell-card set-card">${hits.map(({ sec, it }) => `<div class="set-hit-sec">${sec.ic} ${sec.t}</div>${itemHTML(it)}`).join('')}</div>`
        : `<div class="shell-card" style="text-align:center;color:#6b7280;">"${esc(searchText)}" साठी काही सापडलं नाही</div>`;
    } else {
      list = `<div class="shell-card set-card set-menu">${SECTIONS.map((sec) => `
        <button type="button" class="set-row set-action" onclick="window.titviOpenSection('${sec.id}')">
          <span class="set-ic">${sec.ic}</span>
          <span style="flex:1;"><b>${sec.t}</b><small>${typeof sec.s === 'function' ? sec.s() : sec.s}</small></span><i>›</i>
        </button>`).join('')}</div>`;
    }
    return `
      <form class="search-pill-box" onsubmit="event.preventDefault()" style="margin-bottom:12px;">
        <span class="search-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>
        <input id="setSearch" value="${esc(searchText)}" placeholder="सेटिंग्समध्ये शोधा..." oninput="window.titviSettingsSearch(this.value)" style="flex:1;min-width:0;background:none;border:none !important;outline:none;font-size:13px;padding:6px 0 !important;" />
      </form>
      <div id="setList">${list}</div>`;
  };
  function rerender() { if (typeof window.renderProfileModule === 'function' && document.querySelector('#mainView .set-card, #mainView #setSearch')) window.renderProfileModule(); }
  window.titviOpenSection = (id) => { openSection = id; searchText = ''; rerender(); document.getElementById('mainView')?.scrollTo(0, 0); };
  window.titviSettingsSearch = (v) => {
    searchText = v;
    const box = document.getElementById('setList');
    if (!box) return;
    const html = window.titviSettingsHTML();
    const tmp = document.createElement('div'); tmp.innerHTML = html;
    box.innerHTML = tmp.querySelector('#setList').innerHTML;
  };
  window.titviSettingsReset = () => { openSection = null; searchText = ''; };
  window.titviSetting = (k, v) => { S[k] = v; save(); rerender(); };
  window.titviSettings = () => ({ ...S });

  document.addEventListener('DOMContentLoaded', apply);
  apply();
})();

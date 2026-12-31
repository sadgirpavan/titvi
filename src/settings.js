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
    appLock: false, autoLock: 1, secureScreen: false, hideLocked: true, twoStep: false, loginAlert: true, spamGuard: true, unknownSeparate: true,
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
    theme: 'sun', logo: 't7', wall: 'none', font: 'm', compact: false, reduceMotion: false, highContrast: false, imgCaptions: true,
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
    parentMode: false,
    // नवीन (Pavan ची २० विभागांची यादी)
    phoneWho: 'contacts', typingShow: true, recordingShow: true, liveLoc: 'off', bubble: 'theme', autoTranslate: false,
    statusLife: '24h', statusDrafts: true, postWho: 'all', hdUpload: true, inviteWho: 'admins', adminCtl: 'normal',
    memberEdit: 'no', slowMode: 'off', announceMode: false, ringtone: 'titvi', callVibrate: true,
    newsLang: 'mr', newsCats: 'maharashtra,education,tech', breakingAlerts: true, personalFeed: true,
    aiOffline: true, voiceAi: false, accent: 'violet', accentCustom: '#8b5cf6', tint: 45, fontStyle: 'system', largeText: false, focusMode: false,
    gameSound: true, gameNotif: true, bioUnlock: false, eq: 'flat'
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
  const NEWS_CATS = [['maharashtra', 'महाराष्ट्र'], ['india', 'भारत'], ['world', 'जग'], ['education', 'शिक्षण'], ['jobs', 'नोकरी'], ['tech', 'तंत्रज्ञान'], ['sports', 'खेळ'], ['farming', 'शेती'], ['business', 'व्यापार'], ['health', 'आरोग्य']];
  const ACCENTS = [['violet', '#8b5cf6'], ['pink', '#ec4899'], ['red', '#ef4444'], ['orange', '#f97316'], ['amber', '#f59e0b'], ['green', '#22c55e'],
    ['teal', '#14b8a6'], ['sky', '#0ea5e9'], ['blue', '#3b82f6'], ['indigo', '#6366f1'], ['brown', '#a16207'], ['slate', '#475569']];
  // ---------- रंगांचं गणित ----------
  const hx = (h) => { h = String(h || '').replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); const n = parseInt(h, 16); return isNaN(n) ? [139, 92, 246] : [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const toHex = (r) => '#' + r.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  function rgb2hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s2 = 0; const l = (mx + mn) / 2;
    if (mx !== mn) { const d = mx - mn; s2 = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return [h, s2, l]; }
  function hsl2rgb(h, s2, l) { h = ((h % 360) + 360) % 360 / 360; const f = (p, q, t) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    if (!s2) return [l * 255, l * 255, l * 255]; const q = l < .5 ? l * (1 + s2) : l + s2 - l * s2, p2 = 2 * l - q; return [f(p2, q, h + 1 / 3) * 255, f(p2, q, h) * 255, f(p2, q, h - 1 / 3) * 255]; }
  const accentHex = () => S.accent === 'custom' ? (S.accentCustom || '#8b5cf6') : (ACCENTS.find((x) => x[0] === S.accent) || ACCENTS[0])[1];
  function applyAccent(b, dark) {
    const ac = hx(accentHex()); const [h, sat, l] = rgb2hsl(ac);
    const a2 = S.accent === 'violet' ? hx('#ec4899') : hsl2rgb(h + 38, Math.min(1, sat * 1.05), Math.min(.62, Math.max(.45, l)));
    const ad = mix(ac, [0, 0, 0], .14), al = mix(ac, [255, 255, 255], .3);
    const set = (k, v) => b.style.setProperty(k, v);
    set('--accent', toHex(ac)); set('--accent-d', toHex(ad)); set('--accent-l', toHex(al)); set('--accent2', toHex(a2));
    set('--accent-rgb', ac.map(Math.round).join(',')); set('--accent-d-rgb', ad.map(Math.round).join(',')); set('--accent-l-rgb', al.map(Math.round).join(',')); set('--accent2-rgb', a2.map(Math.round).join(','));
    const k = Math.max(0, Math.min(100, +S.tint || 0)) / 100;
    const W = [255, 255, 255], A = ac.map(Math.round).join(','), A2 = a2.map(Math.round).join(',');
    let bg, top, nav;
    if (dark) {
      const base = [11, 16, 32];
      top = toHex(mix(base, ac, .16 * k));
      bg = `radial-gradient(circle at 100% 0%, rgba(${A},${(.12 + .3 * k).toFixed(2)}), transparent 48%), radial-gradient(circle at 0% 100%, rgba(${A2},${(.08 + .22 * k).toFixed(2)}), transparent 48%), linear-gradient(180deg, ${top} 0%, ${toHex(mix([15, 20, 38], ac, .12 * k))} 55%, ${toHex(mix([20, 15, 36], a2, .14 * k))} 100%)`;
      nav = toHex(mix([19, 24, 42], ac, .14 * k));
    } else {
      top = toHex(mix(W, ac, .05 + .17 * k));
      bg = `radial-gradient(circle at 100% 0%, rgba(${A},${(.08 + .32 * k).toFixed(2)}), transparent 46%), radial-gradient(circle at 0% 100%, rgba(${A2},${(.06 + .26 * k).toFixed(2)}), transparent 46%), linear-gradient(180deg, ${top} 0%, ${toHex(mix(W, ac, .03 + .1 * k))} 50%, ${toHex(mix(W, a2, .03 + .1 * k))} 100%)`;
      nav = toHex(mix(W, ac, .02 + .08 * k));
    }
    const isDefault = S.accent === 'violet' && +S.tint === 0;
    if (isDefault) { b.style.removeProperty('background'); b.style.removeProperty('--nav-tint'); }
    else { b.style.setProperty('background', bg, 'important'); set('--nav-tint', nav); }
    b.style.setProperty('--top-tint', top);
    if (!dark && S.wall === 'none') b.style.setProperty('--chat-wall', `linear-gradient(180deg, ${top}, ${toHex(mix(W, a2, .03 + .1 * k))})`);
    if (dark && (S.wall === 'none' || !S.wall)) b.style.setProperty('--chat-wall', `linear-gradient(180deg, ${top}, ${toHex(mix([20, 15, 36], a2, .14 * k))})`);
    const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = top;
  }
  window.titviAccentLive = (k, v) => { S[k] = v; if (k === 'accentCustom' || k === 'hue') S.accent = 'custom'; applyAccent(document.body, document.body.classList.contains('theme-dark')); const pv = document.getElementById('accentPreview'); if (pv) pv.dataset.v = Date.now(); };
  window.titviAccentHue = (deg) => { const [, sat, l] = rgb2hsl(hx(accentHex())); window.titviAccentLive('accentCustom', toHex(hsl2rgb(+deg, Math.max(.55, sat), Math.min(.6, Math.max(.42, l))))); const c = document.getElementById('accentPick'); if (c) c.value = S.accentCustom; };
  window.titviAccentSave = () => { save(); rerender(); };
  window.titviAccentHueOf = () => Math.round(rgb2hsl(hx(accentHex()))[0]);
  const HEX_NAMES = { news: '📰 News', channel: '📢 Channel', reel: '🎬 Reel', post: '🖼️ Post', library: '📚 Library', music: '🎵 Music' };

  // ---------- ॲपचा लोगो (निवडलेला लोगो ॲपमध्ये सगळीकडे; नवीन APK मध्ये फोनचा आयकॉनही) ----------
  const LOGOS = [['t7', 'मोरपंखी'], ['t1', 'गुलाबी'], ['t2', 'लाल'], ['t3', 'केशरी'], ['t4', 'पिवळा'], ['t5', 'हिरवा'], ['t6', 'पोपटी'], ['t8', 'आकाशी'], ['t9', 'शाही निळा'], ['t10', 'पैठणी'], ['t11', 'सोनेरी'], ['t12', 'काळा सोनेरी'], ['t13', 'पांढरा'], ['t14', 'इंद्रधनू'], ['t15', 'पहाट'], ['h1', 'हसरा जांभळा'], ['h2', 'हसरा सूर्यास्त'], ['h3', 'हसरा निळा'], ['h4', 'हसरा गडद'], ['bird', 'पक्षी']];
  const logoSrc = (k) => `./img/lg/${k}.webp`;
  window.titviLogo = () => logoSrc(LOGOS.some((l) => l[0] === S.logo) ? S.logo : 't7');
  window.titviPickLogo = async (k) => {
    if (!LOGOS.some((l) => l[0] === k)) return; S.logo = k; save(); rerender();
    const say = (m) => (window.titviToast ? window.titviToast(m) : 0);
    const C = window.Capacitor; const P = C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.TitviSecure;
    if (!P) { say('लोगो बदलला ✓'); return; }
    try { await P.setIcon({ name: k }); say('लोगो बदलला ✓ फोनचा आयकॉन काही सेकंदांत बदलेल'); } catch (e) { say('ॲपमधला लोगो बदलला ✓ फोनच्या आयकॉनसाठी नवीन APK लागेल'); }
  };

  // ---------- ॲपवर परिणाम ----------
  function apply() {
    const b = document.body;
    if (!b) return;
    document.querySelectorAll('.brand-logo img, img[data-tlogo]').forEach((i) => { const u = window.titviLogo(); if (i.getAttribute('src') !== u) i.src = u; });
    b.classList.remove('fs-s', 'fs-m', 'fs-l');
    b.classList.add('fs-' + S.font);
    b.classList.toggle('no-read-ticks', !S.readTicks);
    b.classList.toggle('compact-list', !!S.compact);
    b.classList.toggle('reduce-motion', !!(S.reduceMotion || S.cooling));
    b.classList.toggle('high-contrast', !!S.highContrast);
    b.classList.remove('hide-locked'); // आता चॅटवर बोट दाबून 'लपवा' निवडल्यावरच चॅट लपतो
    b.classList.toggle('no-mood-ring', !S.moodRing);
    const w = WALLS.find((x) => x[0] === S.wall) || WALLS[0];
    b.style.setProperty('--chat-wall', w[2]);
    b.classList.toggle('wall-dark', S.wall === 'night');
    // वरच्या षटकोनांचा क्रम
    const nav = document.querySelector('.top-nav');
    if (nav) S.hexOrder.split(',').forEach((t) => { const el = nav.querySelector(`.hub-card[data-tab="${t}"]`); if (el) nav.appendChild(el); });
    window.TITVI_COMPRESS = S.compress !== false;
    if (S.largeText && S.font !== 'l') b.classList.add('fs-l');
    b.classList.remove('font-round', 'font-serif');
    if (S.fontStyle === 'round') b.classList.add('font-round');
    if (S.fontStyle === 'serif') b.classList.add('font-serif');
    b.dataset.bubble = S.bubble;
    const dark = S.theme === 'aurora' || (S.theme === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    b.classList.toggle('theme-dark', !!dark);
    if (dark && (S.wall === 'none' || !S.wall)) b.style.setProperty('--chat-wall', 'linear-gradient(180deg,#0f1426,#140f24)');
    applyAccent(b, dark);
    applyPhotos();
  }

  async function applyPhotos() {
    const av = localStorage.getItem('titvi_avatar_media_v1');
    const cv = localStorage.getItem('titvi_cover_media_v1');
    if (!window.TitviMedia) return;
    if (av) { const u = await window.TitviMedia.url(av); if (u) document.querySelectorAll('.avatar-ring img, .profile-hero-ava img').forEach((i) => { i.src = u; }); }
    if (cv) { const u = await window.TitviMedia.url(cv); const h = document.querySelector('.profile-hero'); if (u && h) h.style.setProperty('--cover', `url("${u}")`), h.classList.add('has-cover'); }
  }
  window.titviApplyPhotos = applyPhotos;

  function inQuiet() {
    if (S.focusMode || S.sleepMode) { const h = new Date().getHours(); if (S.focusMode || h >= 22 || h < 7) return true; }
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
    if (S.breakEvery !== 'off' && sessionMin % +S.breakEvery === 0) alert('🌿 थोडी विश्रांती घ्या, डोळे आणि मन ताजंतवानं करा.');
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
        <div style="font-size:12.5px;color:#6b7280;margin-bottom:14px;">उघडण्यासाठी तुमचा PIN टाका</div>
        <input type="password" inputmode="numeric" maxlength="${window.TitviPin ? window.TitviPin.len() : 4}" class="app-lock-input" autofocus />
        <div class="app-lock-err"></div>
      </div>`;
    document.body.appendChild(el);
    const inp = el.querySelector('input');
    setTimeout(() => inp.focus(), 100);
    const bio = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.NativeBiometric;
    if (S.bioUnlock && bio) {
      const bb = document.createElement('button'); bb.className = 'app-lock-bio'; bb.textContent = '👆 फिंगरप्रिंटने उघडा';
      const tryBio = async () => {
        try {
          const ok = await bio.isAvailable();
          if (!ok || !ok.isAvailable) { bb.textContent = 'या फोनमध्ये फिंगरप्रिंट सेट नाही, PIN वापरा'; return; }
          await bio.verifyIdentity({ reason: 'टिटवी उघडा', title: 'टिटवी', subtitle: 'बोट लावा किंवा चेहरा दाखवा', negativeButtonText: 'PIN वापरा' });
          el.remove(); onOk && onOk();
        } catch (e) { /* रद्द केलं — PIN वापरा */ }
      };
      bb.onclick = tryBio;
      el.querySelector('.app-lock-box').appendChild(bb);
      setTimeout(tryBio, 300);
    }
    let busy = false;
    inp.addEventListener('input', async () => {
      inp.value = inp.value.replace(/\D/g, '');
      const n = window.TitviPin ? window.TitviPin.len() : 4;
      if (inp.value.length < n || busy) return;
      busy = true;
      const r = window.TitviPin ? await window.TitviPin.check(inp.value, title || 'ॲप लॉक') : { ok: inp.value === pinOf() };
      busy = false;
      if (r.ok) { el.remove(); onOk && onOk(); return; }
      const er = el.querySelector('.app-lock-err'); inp.value = ''; if (navigator.vibrate) navigator.vibrate(120);
      if (r.wait) { er.textContent = 'खूप चुकीचे प्रयत्न, ' + Math.ceil(r.wait / 60000) + ' मिनिटांनी पुन्हा प्रयत्न करा'; inp.disabled = true; setTimeout(() => { inp.disabled = false; er.textContent = ''; inp.focus(); }, r.wait); }
      else er.textContent = 'PIN चुकीचा आहे' + (r.left != null ? ', अजून ' + r.left + ' प्रयत्न' : '');
    });
    const fg = document.createElement('button'); fg.className = 'app-lock-cancel'; fg.textContent = 'PIN विसरलात?';
    fg.onclick = () => window.TitviPin && window.TitviPin.forgot(() => { el.remove(); onOk && onOk(); });
    el.querySelector('.app-lock-box').appendChild(fg);
    if (onOk && title) {
      const c = document.createElement('button'); c.className = 'app-lock-cancel'; c.textContent = 'रद्द करा';
      c.onclick = () => el.remove(); el.querySelector('.app-lock-box').appendChild(c);
    }
  }
  // ॲप मागे गेल्यावर ठरलेल्या वेळेनंतर परत आल्यास पुन्हा PIN
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (!S.appLock || !hiddenAt || document.querySelector('.app-lock')) return;
    const mins = +S.autoLock || 0; if (Date.now() - hiddenAt >= mins * 60000) lockScreen(null);
    hiddenAt = 0;
  });
  document.addEventListener('DOMContentLoaded', () => {
    window.titviSecureAlways = !!S.secureScreen; window.TitviPin && window.TitviPin.secure(false, 'init');
    if (S.appLock) lockScreen(null);
    try { const h = JSON.parse(localStorage.getItem('titvi_login_hist_v1') || '[]'); h.unshift(Date.now()); localStorage.setItem('titvi_login_hist_v1', JSON.stringify(h.slice(0, 30))); } catch (e) {}
  });

  // ---------- क्रिया ----------
  const A = {
    editName: () => window.editProfileName && window.editProfileName(),
    appLang: () => window.titviLangPick(() => rerender()),
    editHandle: async () => {
      const ok = (x) => /^[a-zA-Z0-9_]{3,20}$/.test(x.trim().replace(/^@/, ''));
      const v = ((await window.titviPrompt('तुमचं @यूजरनेम (इंग्रजी अक्षरं, अंक, _):', localStorage.getItem('titvi_handle_v1') || '', { max: 21, check: (x) => (ok(x) ? '' : '३ ते २० अक्षरं: a-z, 0-9 आणि _ एवढंच वापरा.') })) || '').trim().replace(/^@/, '').toLowerCase();
      if (!v) return;
      const r = window.TitviCloud ? await window.TitviCloud.rename(v) : null; rerender();
      if (r) { if (window.titviToast) window.titviToast('@' + v + ' यूजरनेम ठेवलं ✓'); }
      else if (r === false) { await window.alert('@' + v + ' हे यूजरनेम दुसऱ्याने घेतलं आहे. वेगळं निवडा.'); return A.editHandle(); }
      else window.alert('यूजरनेम बदललं नाही. इंटरनेट चालू आहे का ते पाहा आणि पुन्हा करा.');
    },
    editBio: async () => {
      const v = (await window.titviPrompt('माझ्याबद्दल (बायो):', localStorage.getItem('titvi_bio_v1') || '', { max: 140 }));
      if (v === null) return; localStorage.setItem('titvi_bio_v1', v.trim().slice(0, 140)); rerender();
    },
    editContact: async () => {
      const v = (await window.titviPrompt('मोबाइल नंबर किंवा ईमेल:', localStorage.getItem('titvi_contact_v1') || ''));
      if (v === null) return; localStorage.setItem('titvi_contact_v1', v.trim()); rerender();
    },
    changePin: () => window.changeChatPin && window.changeChatPin(),
    pinFails: () => { const f = window.TitviPin ? window.TitviPin.failures() : []; alert(f.length ? '⚠️ चुकीचे PIN प्रयत्न (नवीन आधी):\n\n' + f.slice(0, 15).map((x) => '• ' + new Date(x.t).toLocaleString(window.titviLoc(), { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) + (x.w ? ', ' + x.w : '')).join('\n') : 'एकही चुकीचा प्रयत्न नाही ✓'); },
    pinQuestion: () => window.TitviPin && window.TitviPin.ask('खात्री करण्यासाठी PIN', () => window.TitviPin.question(() => rerender && rerender())),
    openVault: () => lockScreen(() => { vaultOpen = true; window.openTab && window.openTab('chats'); setTimeout(() => window.chatRevealHidden && window.chatRevealHidden(), 80); }, 'लपवलेले चॅट'),
    safetyCheck: () => {
      const P = window.TitviPin;
      const items = [
        [P && P.has(), 'स्वतःचा PIN ठेवला आहे', 'सेटिंग्ज → PIN बदला'],
        [P && P.len() === 6, '६ अंकी मजबूत PIN', 'PIN बदलताना "६ अंकी PIN" निवडा'],
        [P && P.hasRec(), 'सुरक्षा प्रश्न ठेवला आहे (PIN विसरल्यास)', 'सेटिंग्ज → सुरक्षा प्रश्न'],
        [!!S.appLock, 'ॲप लॉक चालू', 'ॲप लॉक चालू करा'],
        [S.appLock && +S.autoLock <= 1, 'मागे गेल्यावर लगेच/१ मिनिटात पुन्हा लॉक', 'पुन्हा लॉक: लगेच किंवा १ मिनिट'],
        [!!S.spamGuard, 'स्पॅम / फसवणूक संरक्षण चालू', 'स्पॅम संरक्षण चालू करा'],
        [S.lastSeen !== 'all', 'लास्ट सीन सगळ्यांना दिसत नाही', 'गोपनीयता → लास्ट सीन: संपर्क'],
        [!(P && P.failures().some((f) => f.t > Date.now() - 7 * 864e5)), 'या आठवड्यात चुकीचे PIN प्रयत्न नाहीत', 'कोणी PIN ओळखायचा प्रयत्न केला, PIN बदला']
      ];
      const ok = items.filter((x) => x[0]).length, score = Math.round(ok / items.length * 100);
      alert(`🛡️ सुरक्षा तपासणी, ${score}%\n\n` + items.map((x) => (x[0] ? '✅ ' + x[1] : '⚠️ ' + x[1] + '\n     → ' + x[2])).join('\n') + '\n\nकायम चालू: लॉक/लपवलेले चॅट सांकेतिक (AES-256), PIN फोनमध्ये साध्या अक्षरांत नाही, चुकीच्या प्रयत्नांवर मर्यादा.');
    },
    downloadData: () => {
      const data = {};
      for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('titvi_')) data[k] = localStorage.getItem(k); }
      const blob = new Blob([JSON.stringify({ app: 'Titvi', date: new Date().toISOString(), data }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'titvi-maza-data.json'; a.click();
    },
    backupChats: () => window.TitviMore && window.TitviMore.backup(),
    restoreChats: () => window.TitviMore && window.TitviMore.restore(),
    easy: () => window.titviEasy && window.titviEasy(),
    clearChats: async () => {
      if (!(await window.titviConfirm('सगळ्या चॅट्समधले मेसेज साफ करायचे? हे परत आणता येणार नाही.'))) return;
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
    clearAi: async () => { if ((await window.titviConfirm('टिटवी AI सोबतच्या गप्पांचा इतिहास साफ करायचा?'))) { window.TitviAI && TitviAI.clear(); alert('AI इतिहास साफ झाला.'); } },
    resetAll: () => window.resetTitviLocalData && window.resetTitviLocalData(),
    deleteAccount: async () => {
      if (!(await window.titviConfirm('खातं डिलीट केल्यावर या फोनवरचा टिटवीचा सगळा डेटा जाईल. पुढे जायचं?'))) return;
      const wipe = () => {
      Object.keys(localStorage).filter((k) => k.startsWith('titvi_')).forEach((k) => localStorage.removeItem(k));
      try { indexedDB.deleteDatabase('titvi_media_v1'); indexedDB.deleteDatabase('titvi_music_v1'); } catch (e) {}
      location.reload(); };
      if (window.TitviCloud && window.TitviCloud.email()) return window.TitviCloud.remove(wipe); // सर्व्हरवरचं खातंही (पासवर्ड लागतो)
      if ((await window.titviPrompt('खात्री करण्यासाठी DELETE असं लिहा:')) !== 'DELETE') return;
      wipe();
    },
    invite: async () => {
      const text = 'मी टिटवी (Titvi) वापरतोय, चॅट, ग्रुप, स्टेटस, कॉल, म्युझिक, पुस्तकं सगळं एकाच ॲपमध्ये! 🐦';
      try { if (navigator.share) { await navigator.share({ title: 'Titvi', text }); return; } } catch (e) { return; }
      try { await navigator.clipboard.writeText(text); alert('आमंत्रणाचा मेसेज कॉपी झाला. WhatsApp/SMS मध्ये पेस्ट करा.'); } catch (e) { alert(text); }
    },
    help: () => alert('❓ मदत\n\n• सेटिंग्समध्ये 🔍 शोधा वापरा\n• काही अडलं तर स्क्रीनशॉट काढून पाठवा\n• "नंतर" लिहिलेल्या सेटिंग्ज अजून चालू नाहीत'),
    report: async () => { const t = (await window.titviPrompt('काय अडचण आली ते थोडक्यात लिहा:')); if (t) { const r = JSON.parse(localStorage.getItem('titvi_reports_v1') || '[]'); r.push({ t, d: Date.now() }); localStorage.setItem('titvi_reports_v1', JSON.stringify(r)); alert('धन्यवाद! तक्रार नोंदवली.'); } },
    terms: () => alert('📜 नियम व प्रायव्हसी\n\n• मित्रांशी केलेले चॅट, ग्रुप, स्टेटस आणि कॉल सांकेतिक होऊन सर्व्हरमार्फत (Google Firebase) जातात; मजकूर फक्त तुम्हा दोघांना वाचता येतो.\n• सर्व्हरवर तुमचं नाव, यूजरनेम, ईमेल, प्रोफाइल फोटो आणि कोणाशी कधी बोललात , ग्रुपची नावं आणि सदस्य एवढी माहिती असते.\n• गाणी, पुस्तकं आणि बाकीची माहिती फोनमध्येच राहते.\n• टिटवी तुमचा डेटा विकत नाही.\n• इतरांना त्रास देणारा, बेकायदेशीर कंटेंट पाठवू नका.\n• सविस्तर पॉलिसी Play Store प्रकाशनावेळी जोडली जाईल.'),
    logout: () => window.TitviCloud && window.TitviCloud.logout(),
    cloudLogin: () => window.TitviCloud && window.TitviCloud.friend(),
    myCode: async () => { const u = window.TitviCloud.uid(); try { await navigator.clipboard.writeText(u); alert('📋 खाते कोड कॉपी झाला:\n\n' + u + '\n\nहा कोड गुप्त नाही. मदत मागताना पाठवता येतो.'); } catch (e) { (await window.titviPrompt('खाते कोड:', u)); } },
    sessions: () => alert('📱 या खात्याचे मेसेज एका वेळी एकाच फोनवर येतात.\n\nदुसऱ्या फोनवर लॉगिन केलं तर तिथे मेसेज सुरू होतात आणि इथे तसा इशारा दिसतो.'),
    blocked: async () => {
      const list = JSON.parse(localStorage.getItem('titvi_blocked_v1') || '[]');
      const add = (await window.titviPrompt((list.length ? 'ब्लॉक केलेले:\n' + list.join('\n') + '\n\n' : 'अजून कोणी ब्लॉक नाही.\n\n') + 'ब्लॉक करायचं नाव लिहा (रिकामं सोडलं तर काही बदल नाही):'));
      if (add && add.trim()) { list.push(add.trim()); localStorage.setItem('titvi_blocked_v1', JSON.stringify(list)); alert(add.trim() + ' ब्लॉक केलं.'); }
    },
    closeFriends: async () => {
      const v = (await window.titviPrompt('क्लोज फ्रेंड्सची नावं (स्वल्पविराम , ने वेगळी):', localStorage.getItem('titvi_close_friends_v1') || ''));
      if (v !== null) { localStorage.setItem('titvi_close_friends_v1', v); rerender(); }
    },
    mutedWords: async () => {
      const v = (await window.titviPrompt('म्यूट शब्द (हे शब्द असलेले मेसेज/पोस्ट कमी दाखवा), स्वल्पविराम , ने वेगळे:', S.mutedWords));
      if (v !== null) { S.mutedWords = v.trim(); save(); rerender(); }
    },
    quietTime: async () => {
      const f = (await window.titviPrompt('शांत वेळ कधीपासून? (उदा. 22:00)', S.quietFrom)); if (!f || !/^\d{1,2}:\d{2}$/.test(f)) return;
      const t = (await window.titviPrompt('कधीपर्यंत? (उदा. 07:00)', S.quietTo)); if (!t || !/^\d{1,2}:\d{2}$/.test(t)) return;
      S.quietFrom = f.padStart(5, '0'); S.quietTo = t.padStart(5, '0'); S.quiet = true; save(); rerender();
    },
    hexUp: (t) => { const o = S.hexOrder.split(','); const i = o.indexOf(t); if (i > 0) { [o[i - 1], o[i]] = [o[i], o[i - 1]]; S.hexOrder = o.join(','); save(); rerender(); } },
    hexDown: (t) => { const o = S.hexOrder.split(','); const i = o.indexOf(t); if (i >= 0 && i < o.length - 1) { [o[i + 1], o[i]] = [o[i], o[i + 1]]; S.hexOrder = o.join(','); save(); rerender(); } },
    openMusic: () => window.openTab && window.openTab('music'),
    openLibrary: () => window.openTab && window.openTab('library'),
    openGames: () => window.openTab && window.openTab('gems'),
    soon: () => alert('हे लवकरच येतंय 🙂'),
    schedInfo: () => alert('शेड्यूल मेसेज\nकोणतीही चॅट उघडा → वर ⋮ दाबा → “शेड्यूल” → मेसेज लिहा आणि वेळ निवडा.'),
    folderInfo: () => { alert('📁 चॅट यादीत वर कुटुंब/मित्र/काम/अभ्यास फोल्डर्स आहेत. चॅट उघडा → ⋮ → “फोल्डरमध्ये टाका”.'); window.openTab && window.openTab('chats'); },
    profilePhoto: () => pickImage('titvi_avatar_media_v1'),
    coverPhoto: () => pickImage('titvi_cover_media_v1'),
    editPhone: async () => { const v = (await window.titviPrompt('मोबाइल नंबर:', localStorage.getItem('titvi_phone_v1') || '', { max: 16, check: (x) => (!x.trim() || /^\+?[\d ०-९-]{10,16}$/.test(x.trim()) ? '' : 'मोबाइल नंबर बरोबर टाका.') })); if (v !== null) { localStorage.setItem('titvi_phone_v1', v.trim()); rerender(); } },
    editEmail: async () => { const lg = window.TitviCloud && window.TitviCloud.email(); if (lg) { alert('तुमचा लॉगिन ईमेल\n' + lg + '\nटिटवीत याच ईमेलने लॉगिन होतं, म्हणून तो इथून बदलता येत नाही.'); return; } const v = (await window.titviPrompt('ईमेल:', localStorage.getItem('titvi_email_v1') || '', { max: 120, check: (x) => (!x.trim() || /^\S+@\S+\.\S+$/.test(x.trim()) ? '' : 'ईमेल बरोबर टाका.') })); if (v !== null) { localStorage.setItem('titvi_email_v1', v.trim()); rerender(); } },
    qr: () => showQr(),
    loginHistory: () => { const h = JSON.parse(localStorage.getItem('titvi_login_hist_v1') || '[]'); alert('🕒 लॉगिन इतिहास (हा फोन):\n\n' + (h.slice(0, 10).map((t) => new Date(t).toLocaleString(window.titviLoc())).join('\n') || 'नोंद नाही')); },
    hiddenStatus: () => editList('titvi_hide_status_v1', 'स्टेटस कोणापासून लपवायचं'),
    mutedUsers: () => editList('titvi_muted_users_v1', 'म्यूट केलेले लोक'),
    starred: () => { window.openTab && window.openTab('chats'); setTimeout(() => window.setChatFilter && window.setChatFilter('starred'), 50); },
    expenseInfo: () => alert('💰 कोणत्याही ग्रुपमध्ये जा → वर "+ खर्च" दाबा → रक्कम टाका. टिटवी प्रत्येकाचा वाटा मोजेल.'),
    openPosts: () => window.openTab && window.openTab('post'),
    openAi: () => window.openTab && window.openTab('ai'),
    toggleNewsCat: (v) => { const a = S.newsCats.split(',').filter(Boolean); const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); S.newsCats = a.join(','); save(); rerender(); },
    activity: () => { const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10); days.push(`${d.slice(5)} : ${usage[d] || 0} मिनिटं`); } alert('📊 गेल्या ७ दिवसांचा वापर:\n\n' + days.join('\n')); },
    feedback: async () => { const t = (await window.titviPrompt('टिटवीबद्दल तुमचं मत / सूचना:')); if (t) { const r = JSON.parse(localStorage.getItem('titvi_feedback_v1') || '[]'); r.push({ t, d: Date.now() }); localStorage.setItem('titvi_feedback_v1', JSON.stringify(r)); alert('धन्यवाद! 🙏'); } }
  };
  function pickImage(key) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = async () => {
      const f = inp.files && inp.files[0]; if (!f || !window.TitviMedia) return;
      const id = await window.TitviMedia.put(f); localStorage.setItem(key, id); rerender(); applyPhotos();
    };
    inp.click();
  }
  async function editList(key, title) {
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    const v = (await window.titviPrompt(`${title}\n(नावं स्वल्पविराम , ने वेगळी करा)`, list.join(', ')));
    if (v === null) return;
    localStorage.setItem(key, JSON.stringify(v.split(',').map((x) => x.trim()).filter(Boolean))); rerender();
  }
  async function showQr() {
    if (!localStorage.getItem('titvi_handle_v1')) await A.editHandle(); // QR साठी आधी यूजरनेम
    const handle = localStorage.getItem('titvi_handle_v1'); if (!handle) return;
    const el = document.createElement('div'); el.className = 'app-lock';
    el.innerHTML = `<div class="app-lock-box qr-box"><div style="font-weight:800;font-size:18px;">माझा टिटवी QR</div><div id="qrHere" class="qr-here">QR बनवत आहे...</div><div style="color:#7c3aed;font-weight:700;">@${esc(handle)}</div><button class="app-lock-cancel">बंद करा</button></div>`;
    document.body.appendChild(el);
    el.querySelector('button').onclick = () => el.remove();
    const draw = () => { const box = el.querySelector('#qrHere'); box.textContent = ''; new window.QRCode(box, { text: 'titvi://user/' + handle, width: 200, height: 200, colorDark: '#4c1d95', colorLight: '#ffffff' }); };
    if (window.QRCode) draw();
    else { const sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'; sc.onload = draw; sc.onerror = () => { el.querySelector('#qrHere').textContent = 'QR साठी इंटरनेट लागेल.'; }; document.head.appendChild(sc); }
  }
  window.titviSetAction = (name, arg) => { if (A[name]) A[name](arg); };

  // ---------- विभाग (Pavan च्या क्रमाने, २०) ----------
  const T = (k, label, sub, server) => ({ kind: 't', k, label, sub, server });
  const C = (k, label, opts, server, sub) => ({ kind: 'c', k, label, opts, server, sub });
  const X = (fn, label, sub, danger, server) => ({ kind: 'a', fn, label, sub, danger, server });
  const H = (html, label) => ({ kind: 'h', html, label });
  const SOON = (label, sub) => ({ kind: 'a', fn: 'soon', label, sub, server: 'soon' });
  const ls = (k, d) => esc(localStorage.getItem(k) || d);
  const listCount = (k) => { try { return JSON.parse(localStorage.getItem(k) || '[]').length; } catch (e) { return 0; } };

  const PIC = (n) => `<img src="./img/${n}.webp" alt="">`;
  const SECTIONS = [
    { id: 'account', ic: PIC('rl/rl_friends'), t: 'खाते व ओळख', s: 'फोटो, नाव, यूजरनेम, QR, डिव्हाइस', items: () => [
      X('cloudLogin', window.TitviCloud && window.TitviCloud.on() ? 'मित्र जोडा' : 'लॉगिन / नवीन खातं', esc((window.TitviCloud && window.TitviCloud.email()) || 'खऱ्या मित्रांशी बोलण्यासाठी')),
      X('profilePhoto', 'प्रोफाइल फोटो', 'गॅलरीतून फोटो निवडा'),
      ...(window.TitviCloud && window.TitviCloud.on() ? [X('myCode', 'खाते कोड', 'दाबून कॉपी करा; मदत मागताना उपयोगी')] : []),
      X('coverPhoto', 'कव्हर फोटो', 'प्रोफाइलमागचा मोठा फोटो'),
      X('editName', 'नाव', esc(window.getProfileName ? getProfileName() : '')),
      X('editHandle', 'यूजरनेम (बदला)', localStorage.getItem('titvi_handle_v1') ? '@' + ls('titvi_handle_v1', '') : 'अजून ठेवलं नाही'),
      X('editBio', 'बायो', ls('titvi_bio_v1', 'काहीतरी लिहा...')),
      X('qr', 'माझा QR कोड', 'स्कॅन करून लोक तुम्हाला जोडतील'),
      X('editPhone', 'मोबाइल नंबर (बदला)', ls('titvi_phone_v1', 'जोडा')),
      window.TitviCloud && window.TitviCloud.email() ? X('editEmail', 'ईमेल', esc(window.TitviCloud.email())) : X('editEmail', 'ईमेल (बदला)', ls('titvi_email_v1', 'जोडा')),
      X('sessions', 'लिंक केलेले डिव्हाइस', 'कुठे कुठे टिटवी उघडं आहे'),
      X('loginHistory', 'लॉगिन इतिहास', 'या फोनवर टिटवी कधी उघडलं'),
      X('downloadData', 'खात्याचा डेटा डाउनलोड करा', 'सगळ्या चॅट्स व सेटिंग्सची प्रत'),
      ...(window.TitviCloud && window.TitviCloud.email() ? [X('logout', '🚪 लॉगआउट', '', true)] : []),
      X('deleteAccount', 'खातं डिलीट करा', 'या फोनवरचा सगळा डेटा जाईल', true)
    ] },
    { id: 'privacy', ic: PIC('rl/rl_lock'), t: 'गोपनीयता', s: 'कोण काय पाहू शकतो', items: () => [
      C('lastSeen', 'लास्ट सीन व ऑनलाइन', WHO),
      C('photoWho', 'प्रोफाइल फोटो कोण पाहू शकतो', [['all', 'सर्व'], ['none', 'कोणीच नाही']]),
      C('aboutWho', 'बायो कोण पाहू शकतो', WHO, true),
      C('phoneWho', 'मोबाइल नंबर कोण पाहू शकतो', WHO, true),
      T('readTicks', 'वाचल्याच्या खुणा (✓✓)', 'बंद केलं तर ✓✓ दिसणार नाहीत'),
      T('typingShow', 'टाइप करतोय... दाखवा', ''),
      T('recordingShow', 'व्हॉइस रेकॉर्ड करतोय... दाखवा', '', true),
      T('screenshotAlert', 'स्क्रीनशॉट अलर्ट', '', true),
      C('dmFrom', 'कोण मला मेसेज करू शकतो', WHO, true),
      C('callWho', 'कोण मला कॉल करू शकतो', WHO),
      C('groupAdd', 'कोण मला ग्रुपमध्ये जोडू शकतो', WHO),
      C('mentionWho', 'कोण मला टॅग/मेन्शन करू शकतो', WHO, true),
      C('liveLoc', 'लाइव्ह लोकेशन', [['off', 'बंद (घोस्ट)'], ['close', 'क्लोज फ्रेंड्स'], ['contacts', 'संपर्क']], true),
      C('statusWho', 'स्टेटस कोण पाहू शकतो', [['all', 'सर्व'], ['contacts', 'संपर्क'], ['close', 'क्लोज फ्रेंड्स']], true),
      X('closeFriends', 'क्लोज फ्रेंड्स', ls('titvi_close_friends_v1', 'अजून कोणी नाही')),
      X('hiddenStatus', 'स्टेटस कोणापासून लपवायचं', `${listCount('titvi_hide_status_v1')} लोक`),
      X('mutedUsers', 'म्यूट केलेले लोक', `${listCount('titvi_muted_users_v1')} लोक`),
      X('mutedWords', 'म्यूट शब्द', esc(S.mutedWords || 'हे शब्द असलेलं काही दिसू नये')),
      X('blocked', 'ब्लॉक केलेले लोक', `${listCount('titvi_blocked_v1')} लोक`)
    ] },
    { id: 'security', ic: PIC('nw/m_shield'), t: 'सुरक्षा', s: 'ॲप लॉक, व्हॉल्ट, PIN, संरक्षण', items: () => [
      T('appLock', 'ॲप लॉक', 'टिटवी उघडताना PIN विचारा'),
      C('autoLock', 'ॲप मागे गेल्यावर पुन्हा लॉक', [[0, 'लगेच'], [1, '१ मिनिटानंतर'], [5, '५ मिनिटांनंतर'], [30, '३० मिनिटांनंतर']]),
      T('secureScreen', 'स्क्रीनशॉट बंद व रीसेंट ॲप्समध्ये लपवा', 'लॉक/लपवलेले चॅट उघडे असताना हे आपोआप चालू असतं (APK)'),
      X('pinFails', 'चुकीचे PIN प्रयत्न', (window.TitviPin && window.TitviPin.failures().length ? window.TitviPin.failures().length + ' नोंदी, पाहा' : 'एकही नाही ✓')),
      X('openVault', '🔐 लपवलेले चॅट', 'PIN टाकून उघडा • चॅटवर बोट दाबून ठेवा → लपवा'),
      T('bioUnlock', 'फिंगरप्रिंट / फेस अनलॉक', 'ॲप लॉक उघडताना बोट लावा (PIN ऐवजी)'),
      X('changePin', 'PIN / पासवर्ड बदला', 'सध्या ••••'),
      X('pinQuestion', 'सुरक्षा प्रश्न (PIN विसरल्यास)', window.TitviPin && window.TitviPin.hasRec() ? 'ठेवला आहे ✓ बदलण्यासाठी दाबा' : 'ठेवा, PIN विसरल्यास चॅट न गमावता नवीन PIN'),
      T('twoStep', 'दोन टप्प्यांची पडताळणी', '', true),
      X('sessions', 'विश्वासू डिव्हाइस', ''),
      T('loginAlert', 'लॉगिन अलर्ट', '', true),
      T('spamGuard', 'स्पॅम संरक्षण', 'संशयास्पद लिंक्सबद्दल सावध करा', true),
      T('unknownSeparate', 'अनोळखी मेसेज फिल्टर', 'वेगळ्या यादीत ठेवा', true),
      T('silenceUnknown', 'अनोळखी कॉल संरक्षण', 'अनोळखी कॉल शांत करा'),
      X('safetyCheck', '🛡️ सुरक्षा तपासणी', '')
    ] },
    { id: 'chats', ic: PIC('rl/rl_chat'), t: 'चॅट्स', s: 'थीम, भाषांतर, बॅकअप, फोल्डर', items: () => [
      H(`<div class="wall-grid">${WALLS.map(([v, t, bg]) => `
        <button type="button" class="wall-opt ${S.wall === v ? 'active' : ''}" onclick="window.titviSetting('wall','${v}')" style="background:${bg};">
          <span style="${v === 'night' ? 'color:#fff;' : ''}">${t}</span></button>`).join('')}</div>`, 'चॅट वॉलपेपर'),
      C('bubble', 'चॅट थीम (माझ्या मेसेजचा रंग)', [['theme', 'थीम रंग'], ['sky', 'निळा'], ['violet', 'जांभळा'], ['mint', 'हिरवा'], ['rose', 'गुलाबी']]),
      C('font', 'अक्षराचा आकार', [['s', 'लहान'], ['m', 'मध्यम'], ['l', 'मोठा']]),
      T('enterSend', 'Enter दाबून पाठवा', ''),
      T('autoTranslate', 'आपोआप भाषांतर', ''),
      C('translateLang', 'भाषांतराची भाषा', [['mr', 'मराठी'], ['hi', 'हिंदी'], ['en', 'English']]),
      T('voiceText', 'व्हॉइस → मजकूर', '', true),
      X('schedInfo', '⏰ शेड्यूल मेसेज (टाइम-कॅप्सूल)', 'चॅट उघडा → ⋮ → शेड्यूल मेसेज'),
      T('drafts', 'ड्राफ्ट मेसेज जपा', ''),
      X('backupChats', 'चॅट बॅकअप घ्या', 'पासवर्डने सुरक्षित, तुमच्या खात्यात'),
      X('restoreChats', 'बॅकअप परत आणा', 'नवीन फोनवर किंवा ॲप पुन्हा टाकल्यावर'),
      T('keepArchived', 'आर्काइव्ह चॅट्स आर्काइव्हमध्येच ठेवा', ''),
      X('folderInfo', '📁 चॅट फोल्डर्स', 'कुटुंब, मित्र, काम, अभ्यास'),
      X('starred', '⭐ Star केलेल्या चॅट्स', ''),
      X('expenseInfo', '💰 ग्रुप खर्च विभागणी', 'ग्रुपमध्ये "+ खर्च" वापरा'),
      X('clearChats', 'सगळ्या चॅट्स साफ करा', '', true)
    ] },
    { id: 'media', ic: PIC('rl/rl_camera'), t: 'स्टेटस, पोस्ट व रील्स', s: 'प्रायव्हसी, आर्काइव्ह, क्वालिटी', items: () => [
      C('statusWho', 'स्टेटस प्रायव्हसी', [['all', 'सर्व'], ['contacts', 'संपर्क'], ['close', 'क्लोज फ्रेंड्स']], true),
      T('statusArchive', 'स्टेटस आर्काइव्ह', '२४ तासांनंतर फक्त तुम्हाला दिसेल'),
      C('statusLife', 'स्टेटस आपोआप डिलीट', [['24h', '२४ तास'], ['48h', '४८ तास'], ['7d', '७ दिवस']]),
      T('statusDrafts', 'स्टेटस ड्राफ्ट्स जपा', ''),
      C('postWho', 'पोस्ट व रील्स कोण पाहू शकतो', WHO, true),
      C('commentWho', 'कमेंट कोण करू शकतो', WHO, true),
      T('hideLikes', 'लाइक्सची संख्या लपवा', '', true),
      T('allowDownload', 'डाउनलोडला परवानगी', '', true),
      T('allowRemix', 'रिमिक्सला परवानगी', '', true),
      T('hdUpload', 'HD अपलोड क्वालिटी', ''),
      C('autoplay', 'व्हिडिओ ऑटो-प्ले', [['always', 'नेहमी'], ['wifi', 'फक्त WiFi'], ['off', 'बंद']]),
      C('sensitive', 'संवेदनशील कंटेंट फिल्टर', [['more', 'कमी फिल्टर'], ['less', 'मध्यम'], ['least', 'जास्त फिल्टर']]),
      X('openPosts', '🔖 सेव्ह केलेल्या पोस्ट व रील्स', '')
    ] },
    { id: 'groups', ic: PIC('cl/cl_group'), t: 'ग्रुप्स, चॅनेल्स व कम्युनिटी', s: 'परवानग्या, स्लो मोड', items: () => [
      T('joinApproval', 'जॉइन रिक्वेस्ट (आधी परवानगी)', '', true),
      C('inviteWho', 'कोण इतरांना आमंत्रण देऊ शकतो', [['all', 'सर्व सदस्य'], ['admins', 'फक्त ॲडमिन']], true),
      C('adminCtl', 'ॲडमिन नियंत्रण', [['strict', 'कडक'], ['normal', 'साधारण']], true),
      C('memberEdit', 'सदस्य ग्रुपची माहिती बदलू शकतात', [['yes', 'हो'], ['no', 'नाही']], true),
      C('communityWrite', 'पोस्ट कोण करू शकतो', [['all', 'सर्व'], ['admins', 'फक्त ॲडमिन']], true),
      C('replyWho', 'उत्तर कोण देऊ शकतो', WHO, true),
      C('slowMode', 'स्लो मोड', [['off', 'बंद'], ['10s', '१० से.'], ['1m', '१ मि.'], ['5m', '५ मि.']], true),
      T('announceMode', 'घोषणा मोड', 'फक्त ॲडमिन मेसेज पाठवू शकतात', true),
      T('channelNotif', 'चॅनेल नोटिफिकेशन', '')
    ] },
    { id: 'calls', ic: PIC('cl/cl_phone'), t: 'कॉल्स', s: 'रिंगटोन, गोंगाट, डेटा', items: () => [
      C('ringtone', 'रिंगटोन', [['titvi', '🐦 टिटवी'], ['classic', 'क्लासिक'], ['soft', 'सौम्य']]),
      T('callVibrate', 'व्हायब्रेशन', ''),
      T('noiseCut', 'नॉइज कॅन्सलेशन', ''),
      T('lowDataCall', 'कमी डेटा मोड', ''),
      T('silenceUnknown', 'अनोळखी कॉल शांत करा', ''),
      T('liveCaptions', 'लाइव्ह कॅप्शन', '', true),
      T('hideIp', 'IP ॲड्रेस लपवा', '', true)
    ] },
    { id: 'notif', ic: PIC('cl/cl_bell'), t: 'नोटिफिकेशन', s: 'आवाज, प्रिव्ह्यू, शांत वेळ', items: () => [
      T('nMsg', 'मेसेज', ''), T('nGroup', 'ग्रुप', ''), T('nCall', 'कॉल', ''), T('nStatus', 'स्टेटस', ''),
      T('nReel', 'पोस्ट व रील्स', ''), T('channelNotif', 'चॅनेल', ''), T('nLikes', 'लाइक व कमेंट', ''), T('nMentions', 'मेन्शन', ''),
      T('sound', 'आवाज', ''), T('vibrate', 'व्हायब्रेशन', ''),
      T('preview', 'नोटिफिकेशन प्रिव्ह्यू', ''), T('badge', 'बॅज काउंट', ''),
      T('quiet', '🌙 शांत वेळ', `${S.quietFrom} ते ${S.quietTo}`),
      X('quietTime', 'शांत वेळ बदला', `${S.quietFrom} – ${S.quietTo}`)
    ] },
    { id: 'music', ic: PIC('lib/music'), t: 'म्युझिक व लायब्ररी', s: 'क्वालिटी, ऑफलाइन, वाचन', items: () => [
      C('musicQuality', 'ऑडिओ क्वालिटी', [['high', 'उच्च'], ['normal', 'साधारण'], ['low', 'कमी डेटा']]),
      X('openMusic', 'ऑफलाइन डाउनलोड्स', 'म्युझिक → माझं संगीत → ऑफलाइन'),
      X('openMusic', '📝 गाण्याचे बोल (Lyrics)', 'प्लेअरमध्ये स्वतःच्या गाण्याचे बोल लिहा'),
      C('eq', '🎚️ इक्वलायझर', [['flat', 'साधा'], ['vocal', 'व्होकल'], ['bass', 'बास बूस्ट'], ['lofi', 'लो-फाय'], ['bhajan', 'भजन / कीर्तन'], ['car', 'गाडीत'], ['night', 'रात्री हळू']], false, 'फोनमधील व ऑफलाइन गाण्यांसाठी'),
      X('openMusic', 'सेव्ह केलेली गाणी', ''),
      X('openLibrary', 'सेव्ह केलेली पुस्तकं', ''),
      T('rememberPage', 'वाचनाची प्रगती (शेवटचं पान) लक्षात ठेवा', '')
    ] },
    { id: 'news', ic: PIC('nw/n_paper'), t: 'बातम्या', s: 'भाषा, आवडते विषय, अलर्ट', items: () => [
      C('newsLang', 'बातम्यांची भाषा', [['mr', 'मराठी'], ['hi', 'हिंदी'], ['en', 'English']]),
      H(`<div class="set-choices">${NEWS_CATS.map(([v, t]) => `<button type="button" class="pill-btn ${S.newsCats.split(',').includes(v) ? 'active' : ''}" onclick="window.titviSetAction('toggleNewsCat','${v}')">${t}</button>`).join('')}</div>`, 'आवडते विषय (अनेक निवडा)'),
      T('breakingAlerts', 'ब्रेकिंग न्यूज अलर्ट', ''),
      T('personalFeed', 'माझ्या आवडीनुसार फीड', '')
    ] },
    { id: 'ai', ic: PIC('lib/ai'), t: 'टिटवी AI', s: 'AI चालू/बंद, स्मार्ट उत्तरं', items: () => [
      T('aiOn', 'AI चालू / बंद', ''),
      T('aiOffline', 'ऑफलाइन AI मोड', 'नेट नसतानाही साधी उत्तरं'),
      T('smartReply', 'स्मार्ट उत्तरं', ''),
      T('chatSummary', 'चॅटचा सारांश', ''),
      X('openAi', 'टिटवी AI उघडा', 'Gemini, Claude, GPT-6 Luna आणि जुन्या गप्पा'),
      X('clearAi', 'AI इतिहास साफ करा', '', true)
    ] },
    { id: 'lang', ic: PIC('mu/b_globe'), t: 'भाषा', s: 'ॲपची भाषा, तारीख', items: () => [
      X('appLang', 'ॲपची भाषा', `<span data-notr>${esc(((window.TITVI_LANGS || []).find((x) => x[0] === window.getAppLang()) || [0, 'मराठी'])[1])}</span>`),
      C('translateLang', 'भाषांतराची भाषा', [['mr', 'मराठी'], ['hi', 'हिंदी'], ['en', 'English']]),
      C('dateFmt', 'तारखेचा प्रकार', [['dmy', '22/12/2026'], ['mdy', '12/22/2026'], ['ymd', '2026-12-22']]),
      C('timeFmt', 'वेळ', [['12', '१२ तास'], ['24', '२४ तास']])
    ] },
    { id: 'look', ic: PIC('gm/b_paint'), t: 'दिसणं', s: 'थीम, लोगो, रंग, फॉन्ट', items: () => [
      C('theme', 'थीम', [['sun', '☀️ लाइट'], ['aurora', '🌌 डार्क'], ['auto', 'फोनप्रमाणे']]),
      H(`<div class="accent-ed">
        <div class="accent-prev" id="accentPreview"><span class="ap-bar"></span><span class="ap-bubble">नमस्कार! 👋</span><span class="ap-btn">पाठवा</span><span class="ap-chip">निवडलेलं</span></div>
        <div class="accent-row">${ACCENTS.map(([v, c]) => `<button type="button" class="accent-dot ${S.accent === v ? 'active' : ''}" style="background:${c};" onclick="window.titviSetting('accent','${v}')" aria-label="${v}"></button>`).join('')}
          <label class="accent-dot accent-custom ${S.accent === 'custom' ? 'active' : ''}" style="background:${S.accent === 'custom' ? esc(S.accentCustom) : 'conic-gradient(red,yellow,lime,cyan,blue,magenta,red)'}" aria-label="स्वतःचा रंग">
            <input id="accentPick" type="color" value="${esc(accentHex())}" oninput="window.titviAccentLive('accentCustom',this.value);this.parentNode.style.background=this.value" onchange="window.titviAccentSave()"></label></div>
        <div class="accent-lbl">रंगछटा बदला <small>(सरकवा)</small></div>
        <input type="range" class="accent-hue" min="0" max="359" value="${window.titviAccentHueOf ? window.titviAccentHueOf() : 260}" oninput="window.titviAccentHue(this.value)" onchange="window.titviAccentSave()">
        <div class="accent-lbl">बॅकग्राउंडमध्ये रंग <small>${+S.tint || 0}%</small></div>
        <input type="range" class="accent-tint" min="0" max="100" step="5" value="${+S.tint || 0}" oninput="window.titviAccentLive('tint',+this.value);this.previousElementSibling.querySelector('small').textContent=this.value+'%'" onchange="window.titviAccentSave()">
        <div class="accent-hex">निवडलेला रंग: <b>${esc(accentHex()).toUpperCase()}</b> <button type="button" class="pill-btn" onclick="window.titviSetting('accent','violet');window.titviSetting('tint',45)">मूळ रंग</button></div>
      </div>`, 'ॲपचा रंग (थीम कलर)'),
      H(`<div class="logo-grid">${LOGOS.map(([k, n]) => `<button type="button" class="logo-op ${window.titviLogo() === logoSrc(k) ? 'on' : ''}" onclick="window.titviPickLogo('${k}')" aria-label="${n}"><img src="${logoSrc(k)}" alt="" loading="lazy"><small>${n}</small></button>`).join('')}</div>`, 'ॲपचा लोगो आणि आयकॉन'),
      H(`<div class="hex-order">${S.hexOrder.split(',').map((t, i, arr) => `
        <div class="hex-order-row"><span>${HEX_NAMES[t] || t}</span>
          <button type="button" class="pill-btn" ${i === 0 ? 'disabled' : ''} onclick="window.titviSetAction('hexUp','${t}')">↑</button>
          <button type="button" class="pill-btn" ${i === arr.length - 1 ? 'disabled' : ''} onclick="window.titviSetAction('hexDown','${t}')">↓</button></div>`).join('')}</div>`, 'षटकोन मेन्यूचा क्रम'),
      C('fontStyle', 'फॉन्ट शैली', [['system', 'साधा'], ['round', 'गोलसर'], ['serif', 'पुस्तकी']]),
      T('compact', 'कॉम्पॅक्ट मोड', 'यादीत जास्त चॅट्स'),
      T('reduceMotion', 'ॲनिमेशन कमी करा', '')
    ] },
    { id: 'storage', ic: PIC('lib/folder'), t: 'स्टोरेज व नेटवर्क', s: 'जागा, डाउनलोड, बॅटरी', items: () => [
      X('storage', 'स्टोरेज वापर', 'टिटवीने किती जागा घेतली'),
      X('clearCache', 'कॅशे साफ करा', 'तुमचा डेटा जाणार नाही'),
      C('dlMobile', 'मोबाइल डेटावर आपोआप डाउनलोड', [['none', 'काहीच नाही'], ['photos', 'फोटो'], ['all', 'सगळं']]),
      C('dlWifi', 'WiFi वर आपोआप डाउनलोड', [['none', 'काहीच नाही'], ['photos', 'फोटो'], ['all', 'सगळं']]),
      T('dataSaver', 'डेटा सेव्हर', ''),
      T('compress', 'इमेज कॉम्प्रेशन', 'फोटो आपोआप लहान करा'),
      T('cooling', '🔋 बॅटरी सेव्हर', 'ॲनिमेशन बंद, फोन गरम होणार नाही')
    ] },
    { id: 'access', ic: PIC('ps/e_text'), t: 'सुलभता', s: 'मोठी अक्षरं, कॉन्ट्रास्ट', items: () => [
      T('largeText', 'मोठी अक्षरं', ''),
      T('highContrast', 'जास्त कॉन्ट्रास्ट', ''),
      T('reduceMotion', 'हालचाल कमी', ''),
      T('imgCaptions', 'स्क्रीन रीडर (फोटोंचं वर्णन)', ''),
      T('liveCaptions', 'लाइव्ह कॅप्शन', '', true)
    ] },
    { id: 'time', ic: PIC('gm/b_clock'), t: 'डिजिटल वेलबीइंग', s: `आज ${minutesToday()} मिनिटं`, items: () => [
      H(`<div class="time-today"><b>${minutesToday()}</b><span>मिनिटं आज टिटवीवर (स्क्रीन टाइम)</span></div>`, ''),
      C('dailyLimit', 'रोजची मर्यादा', [['off', 'बंद'], ['30', '३० मि.'], ['60', '१ तास'], ['120', '२ तास']]),
      C('breakEvery', 'ब्रेक आठवण', [['off', 'बंद'], ['20', 'दर २० मि.'], ['40', 'दर ४० मि.']]),
      T('sleepMode', '🌙 झोपेचा मोड', 'रात्री आवाज/व्हायब्रेशन बंद'),
      T('focusMode', '🎯 फोकस मोड', 'आवाज बंद, रील्सचे नोटिफिकेशन बंद')
    ] },
    { id: 'family', ic: PIC('nw/t_kids'), t: 'पालक नियंत्रण', s: 'मुलांसाठी सुरक्षित टिटवी', items: () => [
      T('parentMode', 'मुलांचं खातं', 'संवेदनशील कंटेंट व अनोळखी मेसेज बंद'),
      C('dailyLimit', 'स्क्रीन टाइम नियंत्रण', [['off', 'बंद'], ['30', '३० मि.'], ['60', '१ तास'], ['120', '२ तास']]),
      C('sensitive', 'कंटेंट फिल्टर', [['more', 'कमी'], ['less', 'मध्यम'], ['least', 'जास्त']]),
      X('activity', 'ॲक्टिव्हिटी रिपोर्ट', 'गेल्या ७ दिवसांचा वापर')
    ] },
    { id: 'games', ic: PIC('gm/b_dice'), t: 'गेम्स व रिवॉर्ड्स', s: 'गेम सेटिंग्स, Gems', items: () => [
      T('gameSound', 'गेममधले आवाज', ''),
      T('gameNotif', 'गेम नोटिफिकेशन', ''),
      X('openGames', '💎 रिवॉर्ड्स व Gems', 'तुमचे Gems पाहा, गेम खेळा')
    ] },
    { id: 'premium', ic: PIC('gm/b_crown'), t: 'प्रीमियम', s: 'लवकरच सुरू होईल', items: () => [
      H(`<div class="premium-box"><div class="premium-title">💎 Titvi Premium</div>
        <ul><li>जाहिराती नाहीत</li><li>HD अपलोड व जास्त स्टोरेज</li><li>खास थीम व आयकॉन</li><li>क्रिएटर्सना कमाई</li></ul>
        <div class="premium-soon">लवकरच सुरू होईल</div></div>`, ''),
      SOON('प्रीमियम प्लॅन्स', ''),
      SOON('सबस्क्रिप्शन', ''),
      SOON('पेमेंट पद्धती', ''),
      SOON('बिलिंग इतिहास', ''),
      SOON('खरेदी परत आणा (Restore)', '')
    ] },
    { id: 'help', ic: PIC('nw/v_q'), t: 'मदत व माहिती', s: 'मदत, तक्रार, नियम, आवृत्ती', items: () => [
      X('easy', '👋 सोपी मदत', 'काय करायचंय ते निवडा, टिटवी तिथे नेईल'),
      X('help', 'मदत केंद्र', ''),
      X('report', 'सपोर्टशी संपर्क', ''),
      X('report', 'बग कळवा 🐞', ''),
      X('feedback', 'अभिप्राय पाठवा', ''),
      X('terms', 'प्रायव्हसी पॉलिसी', ''),
      X('terms', 'नियम व अटी', ''),
      H(`<div class="set-row"><span><b>ॲप आवृत्ती</b><small>Titvi 2.2 • ${window.titviVersion ? 'आवृत्ती ' + window.titviVersion.slice(0, 7) : 'लाइव्ह अपडेट चालू'}</small></span><button class="cb" style="padding:8px 14px;border-radius:999px;background:var(--accent,#7c3aed);color:#fff;font-weight:700;border:none" onclick="window.titviCheckUpdate ? window.titviCheckUpdate() : location.reload()">अपडेट तपासा</button></div>`, ''),
      SOON('ॲपला रेटिंग द्या ⭐', 'Play Store वर आल्यावर'),
      X('invite', 'ॲप शेअर करा', '')
    ] }
  ];

  // ---------- दाखवणे ----------
  let openSection = null;
  let searchText = '';
  const chip = (server) => server === 'soon' ? '<em class="set-chip soon">लवकरच</em>' : server ? '<em class="set-chip">नंतर</em>' : '';
  function itemHTML(it) {
    if (it.label && /^[^<]/.test(it.label)) it = { ...it, label: window.titviPlain(it.label) }; // ओळीआधीची इमोजी नको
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
    if (openSection && !SECTIONS.some((x) => x.id === openSection)) openSection = null; // चुकीचं नाव आलं तर मुख्य यादी
    if (openSection) {
      const sec = SECTIONS.find((x) => x.id === openSection);
      return `
        <div class="set-sub-head">
          <button class="back-btn" onclick="window.titviOpenSection(null)" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
          <h2 class="set-h2">${sec.ic}<span>${sec.t}</span></h2>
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
        ? `<div class="shell-card set-card">${hits.map(({ sec, it }) => `<div class="set-hit-sec">${sec.ic}<span>${sec.t}</span></div>${itemHTML(it)}`).join('')}</div>`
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
  window.titviSetting = (k, v) => {
    // ॲप लॉक चालू करताना स्वतःचा PIN असायलाच हवा (1234 नको)
    if (k === 'appLock' && v && window.TitviPin && !window.TitviPin.has()) { window.TitviPin.ensure(() => { S.appLock = true; save(); rerender(); }); rerender(); return; }
    if (k === 'appLock' && !v && window.TitviPin && window.TitviPin.has()) { window.TitviPin.ask('ॲप लॉक बंद करण्यासाठी PIN', () => { S.appLock = false; save(); rerender(); }); rerender(); return; }
    S[k] = v; save();
    if (k === 'secureScreen') { window.titviSecureAlways = !!v; window.TitviPin && window.TitviPin.secure(false, 'setting'); }
    rerender();
  };
  window.titviSettings = () => ({ ...S });

  document.addEventListener('DOMContentLoaded', apply);
  apply();
})();

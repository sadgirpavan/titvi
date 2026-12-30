// टिटवी — पूर्ण ॲपचं भाषांतर: स्क्रीनवरचा प्रत्येक मराठी मजकूर निवडलेल्या भाषेत बदलतो.
// English: फोनमध्येच (ऑफलाइन, TITVI_EN). इतर भाषा: पहिल्यांदा इंटरनेटवरून आपोआप भाषांतर, मग फोनमध्ये जपून ऑफलाइन.
// मेसेज, स्वतः लिहिलेला मजकूर ([data-notr]) व भाषांची नावं बदलत नाहीत.
(function () {
  const D = {
    // सेटिंग्स विभाग
    'खाते व ओळख': ['खाता और पहचान', 'Account & Identity'],
    'फोटो, नाव, यूजरनेम, QR, डिव्हाइस': ['फोटो, नाम, यूज़रनेम, QR, डिवाइस', 'Photo, name, username, QR, devices'],
    'गोपनीयता': ['गोपनीयता', 'Privacy'],
    'कोण काय पाहू शकतो': ['कौन क्या देख सकता है', 'Who can see what'],
    'सुरक्षा': ['सुरक्षा', 'Security'],
    'ॲप लॉक, व्हॉल्ट, PIN, संरक्षण': ['ऐप लॉक, वॉल्ट, PIN, सुरक्षा', 'App lock, vault, PIN, protection'],
    'चॅट्स': ['चैट्स', 'Chats'],
    'थीम, भाषांतर, बॅकअप, फोल्डर': ['थीम, अनुवाद, बैकअप, फ़ोल्डर', 'Theme, translation, backup, folders'],
    'स्टेटस, पोस्ट व रील्स': ['स्टेटस, पोस्ट और रील्स', 'Status, Posts & Reels'],
    'प्रायव्हसी, आर्काइव्ह, क्वालिटी': ['प्राइवेसी, आर्काइव, क्वालिटी', 'Privacy, archive, quality'],
    'ग्रुप्स, चॅनेल्स व कम्युनिटी': ['ग्रुप, चैनल और कम्युनिटी', 'Groups, Channels & Communities'],
    'परवानग्या, स्लो मोड': ['अनुमतियाँ, स्लो मोड', 'Permissions, slow mode'],
    'कॉल्स': ['कॉल', 'Calls'],
    'रिंगटोन, गोंगाट, डेटा': ['रिंगटोन, शोर, डेटा', 'Ringtone, noise, data'],
    'नोटिफिकेशन': ['सूचनाएँ', 'Notifications'],
    'आवाज, प्रिव्ह्यू, शांत वेळ': ['आवाज़, प्रीव्यू, शांत समय', 'Sound, preview, quiet hours'],
    'म्युझिक व लायब्ररी': ['म्यूज़िक और लाइब्रेरी', 'Music & Library'],
    'क्वालिटी, ऑफलाइन, वाचन': ['क्वालिटी, ऑफ़लाइन, पढ़ना', 'Quality, offline, reading'],
    'बातम्या': ['समाचार', 'News'],
    'भाषा, आवडते विषय, अलर्ट': ['भाषा, पसंदीदा विषय, अलर्ट', 'Language, favourite topics, alerts'],
    'टिटवी AI': ['टिटवी AI', 'Titvi AI'],
    'AI चालू/बंद, स्मार्ट उत्तरं': ['AI चालू/बंद, स्मार्ट जवाब', 'AI on/off, smart replies'],
    'भाषा': ['भाषा', 'Language'],
    'ॲपची भाषा (३७), तारीख': ['ऐप की भाषा (37), तारीख', 'App language (37), date'],
    'दिसणं': ['दिखावट', 'Appearance'],
    'थीम, रंग, षटकोन, फॉन्ट': ['थीम, रंग, षट्कोण, फ़ॉन्ट', 'Theme, colour, hexagons, font'],
    'स्टोरेज व नेटवर्क': ['स्टोरेज और नेटवर्क', 'Storage & Network'],
    'जागा, डाउनलोड, बॅटरी': ['जगह, डाउनलोड, बैटरी', 'Space, downloads, battery'],
    'सुलभता': ['सुलभता', 'Accessibility'],
    'मोठी अक्षरं, कॉन्ट्रास्ट': ['बड़े अक्षर, कॉन्ट्रास्ट', 'Large text, contrast'],
    'डिजिटल वेलबीइंग': ['डिजिटल वेलबीइंग', 'Digital Wellbeing'],
    'पालक नियंत्रण': ['पेरेंटल कंट्रोल', 'Family Controls'],
    'मुलांसाठी सुरक्षित टिटवी': ['बच्चों के लिए सुरक्षित टिटवी', 'Safe Titvi for kids'],
    'गेम्स व रिवॉर्ड्स': ['गेम्स और रिवॉर्ड्स', 'Games & Rewards'],
    'गेम सेटिंग्स, Gems': ['गेम सेटिंग्स, Gems', 'Game settings, Gems'],
    'प्रीमियम': ['प्रीमियम', 'Premium'],
    'लवकरच सुरू होईल': ['जल्द शुरू होगा', 'Coming soon'],
    'मदत व माहिती': ['मदद और जानकारी', 'Help & About'],
    'मदत, तक्रार, नियम, आवृत्ती': ['मदद, शिकायत, नियम, संस्करण', 'Help, report, terms, version'],
    'सर्व्हरनंतर': ['सर्वर के बाद', 'after server'],
    'लवकरच': ['जल्द', 'soon'],
    'सेटिंग्समध्ये शोधा...': ['सेटिंग्स में खोजें...', 'Search settings...'],
    'बदला': ['बदलें', 'Edit'],
    '+ @यूजरनेम ठेवा': ['+ @यूज़रनेम रखें', '+ Set @username'],
    'माझ्याबद्दल काहीतरी लिहा...': ['अपने बारे में कुछ लिखें...', 'Write something about you...'],
    'टिटवी वापरकर्ता': ['टिटवी यूज़र', 'Titvi user'],
    // वारंवार येणारे पर्याय
    'सर्व': ['सभी', 'All'], 'संपर्क': ['संपर्क', 'Contacts'], 'कोणीच नाही': ['कोई नहीं', 'Nobody'],
    'क्लोज फ्रेंड्स': ['क्लोज़ फ्रेंड्स', 'Close friends'], 'बंद': ['बंद', 'Off'], 'नेहमी': ['हमेशा', 'Always'],
    'फक्त WiFi': ['सिर्फ़ WiFi', 'WiFi only'], 'लहान': ['छोटा', 'Small'], 'मध्यम': ['मध्यम', 'Medium'], 'मोठा': ['बड़ा', 'Large'],
    '☀️ लाइट': ['☀️ लाइट', '☀️ Light'], '🌌 डार्क': ['🌌 डार्क', '🌌 Dark'], 'फोनप्रमाणे': ['फ़ोन के अनुसार', 'System'],
    'थीम': ['थीम', 'Theme'], 'मुख्य रंग (Accent)': ['मुख्य रंग (Accent)', 'Accent colour'],
    'षटकोन मेन्यूचा क्रम': ['षट्कोण मेनू का क्रम', 'Hexagon menu order'], 'फॉन्ट शैली': ['फ़ॉन्ट शैली', 'Font style'],
    'कॉम्पॅक्ट मोड': ['कॉम्पैक्ट मोड', 'Compact mode'], 'ॲनिमेशन कमी करा': ['एनिमेशन कम करें', 'Reduce animations'],
    'ॲपची भाषा': ['ऐप की भाषा', 'App language'], 'भाषांतराची भाषा': ['अनुवाद की भाषा', 'Translation language'],
    'तारखेचा प्रकार': ['तारीख़ का प्रारूप', 'Date format'], 'वेळ': ['समय', 'Time'],
    'लास्ट सीन व ऑनलाइन': ['लास्ट सीन और ऑनलाइन', 'Last seen & online'],
    'वाचल्याच्या खुणा (✓✓)': ['पढ़ने के निशान (✓✓)', 'Read receipts (✓✓)'],
    'ॲप लॉक': ['ऐप लॉक', 'App lock'], 'आवाज': ['आवाज़', 'Sound'], 'व्हायब्रेशन': ['वाइब्रेशन', 'Vibration'],
    'अक्षराचा आकार': ['अक्षर का आकार', 'Font size'], 'चॅट वॉलपेपर': ['चैट वॉलपेपर', 'Chat wallpaper'],
    'मोठी अक्षरं': ['बड़े अक्षर', 'Large text'], 'जास्त कॉन्ट्रास्ट': ['ज़्यादा कॉन्ट्रास्ट', 'High contrast'],
    '🚪 लॉगआउट': ['🚪 लॉगआउट', '🚪 Log out'], 'खातं डिलीट करा': ['खाता डिलीट करें', 'Delete account'],
    // मुख्य स्क्रीन
    'Profile & Settings': ['प्रोफ़ाइल और सेटिंग्स', 'Profile & Settings'],
    '📚 Library': ['📚 लाइब्रेरी', '📚 Library'], '🎵 Music': ['🎵 म्यूज़िक', '🎵 Music'],
    '📱 माझी पुस्तकं': ['📱 मेरी किताबें', '📱 My books'], '📚 अभ्यास': ['📚 पढ़ाई', '📚 Study'], '🌐 मोफत': ['🌐 मुफ़्त', '🌐 Free'],
    '🔥 ऑनलाइन गाणी': ['🔥 ऑनलाइन गाने', '🔥 Online songs'], '📱 माझी गाणी': ['📱 मेरे गाने', '📱 My songs'],
    'शोधा': ['खोजें', 'Search'], 'पाठवा': ['भेजें', 'Send'], 'विचारा': ['पूछें', 'Ask'],
    'मेसेज लिहा...': ['संदेश लिखें...', 'Type a message...'], 'AI ला प्रश्न विचारा...': ['AI से सवाल पूछें...', 'Ask AI anything...'],
    'गाणं किंवा कलाकार शोधा...': ['गाना या कलाकार खोजें...', 'Search song or artist...'],
    'पुस्तक किंवा लेखक शोधा...': ['किताब या लेखक खोजें...', 'Search book or author...'],
    'टिटवी AI': ['टिटवी AI', 'Titvi AI'], 'ऑफलाइन मोड': ['ऑफ़लाइन मोड', 'Offline mode'],
    'सगळे': ['सभी', 'All'], '👨‍👩‍👧 कुटुंब': ['👨‍👩‍👧 परिवार', '👨‍👩‍👧 Family'], '🧑‍🤝‍🧑 मित्र': ['🧑‍🤝‍🧑 दोस्त', '🧑‍🤝‍🧑 Friends'],
    '💼 काम': ['💼 काम', '💼 Work'], 'आत्ता पाहा': ['अभी देखें', 'View now'],
    '+ नवीन ग्रुप': ['+ नया ग्रुप', '+ New group'], 'Muted पहा': ['Muted देखें', 'View muted'],
    'आजचा स्टेटस लिहा...': ['आज का स्टेटस लिखें...', "Write today's status..."], 'शेअर करा': ['शेयर करें', 'Share'],
    '📷 फोटो': ['📷 फोटो', '📷 Photo'], '🎨 रंग': ['🎨 रंग', '🎨 Colour'],
    'फोटो': ['फोटो', 'Photo'], 'कॅमेरा': ['कैमरा', 'Camera'], 'फाइल': ['फ़ाइल', 'File'], 'लोकेशन': ['लोकेशन', 'Location'],
    'ऑडिओ': ['ऑडियो', 'Audio'], '🌐 भाषांतराची भाषा': ['🌐 अनुवाद की भाषा', '🌐 Translation language'],
    '📁 फोल्डरमध्ये टाका': ['📁 फ़ोल्डर में डालें', '📁 Move to folder'],
    '⏰ शेड्यूल मेसेज (टाइम-कॅप्सूल)': ['⏰ शेड्यूल संदेश (टाइम-कैप्सूल)', '⏰ Schedule message (time capsule)'],
    '☆ Star करा': ['☆ Star करें', '☆ Star'], '★ Star काढा': ['★ Star हटाएँ', '★ Unstar']
  };
  const DEV = /[\u0900-\u097F]/;
  const RUN = /[\u0900-\u0963\u0971-\u097F]+(?:[\s\u200c\u200d]+[\u0900-\u0963\u0971-\u097F]+)*/g;
  const DEVA_SCRIPT = new Set(['mr', 'hi', 'ne', 'sa', 'kok', 'mai', 'doi', 'brx']);
  const GCODE = { he: 'iw', fil: 'tl', zh: 'zh-CN', kok: 'gom', mni: 'mni-Mtei' };
  const SKIP = '[data-notr], script, style, textarea, noscript, .notr, #liveDateTime, #netSpeed, .hub-card .sub, .bottom-nav .lbl, [data-i18n]';
  const CORE = /^([^\u0900-\u0963\u0971-\u097F]*)([\s\S]*?[\u0900-\u0963\u0971-\u097F])([^\u0900-\u0963\u0971-\u097F]*)$/;
  const EXTRA = { 'सगळे': 'All', 'पूर्वी': 'ago', 'ह': 'K', 'लाख व्ह्यूज': 'lakh views', 'व्ह्यूज': 'views' };
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const LATIN = new Set(['en', 'es', 'fr', 'de', 'pt', 'it', 'id', 'tr', 'vi', 'sw', 'nl', 'pl', 'ms', 'fil', 'ro', 'cs', 'hu', 'sv', 'da', 'fi', 'no', 'sk', 'hr', 'sl', 'lt', 'lv', 'et', 'sq', 'az', 'uz', 'ha', 'yo', 'ig', 'zu', 'xh', 'so', 'af', 'mg', 'jv', 'ca']);
  const INIT = {};
  'अA आA इI ईI उU ऊU ऋR एE ऐA ओO औA कK खK गG घG ङN चC छC जJ झJ ञN टT ठT डD ढD णN तT थT दD धD नN पP फP बB भB मM यY रR लL ळL वV शS षS सS हH'.split(' ').forEach((p) => { INIT[p[0]] = p[1]; });
  const ONE = /^[\u0904-\u0939\u0958-\u0961\u0972-\u097F][\u0900-\u0903\u093A-\u094F\u0955-\u0957]*$/;
  const lang = () => (window.getAppLang ? window.getAppLang() : 'mr');
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const digits = (s) => s.replace(/[०-९]/g, (d) => String('०१२३४५६७८९'.indexOf(d)));

  let EN = null, L = 'mr', dict = Object.create(null), mem = Object.create(null), memFor = '', words = 0;
  const SRC = new WeakMap(), OUT = new WeakMap(), ASRC = new WeakMap();

  function setPack(l) {
    dict = Object.create(null); words = 0;
    if (l === 'mr') return;
    const i = l === 'hi' ? 0 : l === 'en' ? 1 : -1;
    if (l === 'en' && window.TITVI_EN) for (const k in window.TITVI_EN) dict[norm(k)] = window.TITVI_EN[k];
    if (i >= 0) for (const k in D) dict[norm(k)] = D[k][i];
    if (l === 'en') for (const k in EXTRA) if (dict[k] == null) dict[k] = EXTRA[k];
    for (const k in dict) words = Math.max(words, k.split(' ').length);
    if (l !== 'en' && l !== 'hi' && !EN) { EN = Object.create(null); for (const k in window.TITVI_EN || {}) EN[norm(k)] = window.TITVI_EN[k]; for (const k in D) EN[norm(k)] = D[k][1]; for (const k in EXTRA) if (EN[k] == null) EN[k] = EXTRA[k]; }
  }
  // बाकीच्या भाषांसाठी: भाषांतर येईपर्यंत इंग्रजी मजकूर दाखवा (आणि भाषांतरही त्यावरूनच, ते जास्त बरोबर येतं)
  const viaEn = (k) => { if (!EN || L === 'en' || L === 'hi' || L === 'mr') return null; if (EN[k] != null) return EN[k]; const m = k.match(CORE); return m && m[1] + m[3] && EN[m[2]] != null ? m[1] + EN[m[2]] + m[3] : pattern(k); };

  // शब्दांचे तुकडे: सगळ्यात मोठा ओळखीचा भाग आधी (ऑफलाइन असताना वापरतो)
  function greedy(run) {
    const w = run.split(/\s+/);
    if (w.length > 3) return null; // लांब वाक्याचे शब्दशः तुकडे नकोत — इंटरनेटवरून नीट भाषांतर येईल
    const out = []; let i = 0;
    while (i < w.length) {
      let done = false;
      for (let n = Math.min(words || 1, w.length - i); n > 0; n--) {
        const k = w.slice(i, i + n).join(' '), v = dict[k] ?? mem[k];
        if (v != null) { out.push(v); i += n; done = true; break; }
      }
      if (!done) return null;
    }
    return out.join(' ');
  }

  // मध्ये नाव किंवा आकडा असलेली वाक्यं: "{} यांना ब्लॉक करायचं?" → "Block {}?"
  const DICT = () => dict, RX = /[.*+?^${}()|[\]\\]/g, pmemo = new Map(); let pats = null;
  function pattern(key) {
    if (L === 'mr' || L === 'hi') return null; const dict = EN && L !== 'en' ? EN : DICT();
    if (pmemo.has(key)) return pmemo.get(key);
    if (!pats) pats = (window.TITVI_EN_P || []).map(([k, v]) => [new RegExp('^' + norm(k).split('{}').map((x) => x.replace(RX, '\\$&')).join('([\\s\\S]*?)') + '$'), v, k.replace(/\{\}/g, '').length, norm(k).replace(/\{\}/g, ' ').trim().split(' ').sort((a, b) => b.length - a.length)[0]]).sort((a, b) => b[2] - a[2]);
    let out = null;
    for (const [re, v, , w] of pats) { if (!key.includes(w)) continue; const m = re.exec(key); if (m) { let i = 1; out = v.replace(/\{\}/g, () => { const g = m[i++] || ''; return dict[g] ?? mem[g] ?? (g.length < key.length && DEV.test(g) ? pattern(g) : null) ?? g; }); break; } }
    if (pmemo.size > 3000) pmemo.clear(); pmemo.set(key, out); return out;
  }

  // एका मजकुराचं भाषांतर (मिळालं नाही तर इंटरनेटवरून मागवायला रांगेत)
  function tx(raw) {
    const key = norm(raw);
    if (!key || !DEV.test(key)) return null;
    let out = dict[key];
    if (out == null && ONE.test(key)) return LATIN.has(L) && INIT[key[0]] ? INIT[key[0]] : null; // नावाचं पहिलं अक्षर — इंग्रजी अक्षरात, भाषांतर नको
    if (out == null) out = mem[key];
    if (out == null) {
      const m = key.match(CORE);
      if (m && m[1] + m[3]) { const v = dict[m[2]] ?? mem[m[2]]; if (v != null) out = m[1] + v + m[3]; }
    }
    if (out == null && L === 'en') out = pattern(key);
    if (out == null) {
      queue(key); const en = viaEn(key);
      let changed = false; if (en != null) { out = en; changed = true; } else
      out = key.replace(RUN, (run) => {
        const v = dict[run] ?? mem[run] ?? greedy(run);
        if (v != null) { changed = true; return v; }
        return run;
      });
      if (!changed) out = key;
    }
    if (!DEVA_SCRIPT.has(L)) out = digits(out);
    if (L === 'en') out = out.replace(/(^|[^\d.,:/-])1 (day|hour|minute|second|week|month|year|member|follower|view|post|friend|song|book|file|call|chat|message|comment|photo|video|page|step|vote|question|point|game|player|note|card)s\b/g, '$11 $2');
    const lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
    return lead + out + tail;
  }
  window.titviTr = (s) => (L === 'mr' || typeof s !== 'string') ? s : s.split('\n').map((p) => tx(p) ?? p).join('\n');

  function doText(n) {
    const p = n.parentElement; if (!p || p.closest(SKIP) || p.isContentEditable) return;
    const cur = n.nodeValue;
    let src = SRC.get(n);
    if (src == null || cur !== OUT.get(n)) { if (!DEV.test(cur) && src == null) return; src = cur; SRC.set(n, src); }
    const want = L === 'mr' ? src : (tx(src) ?? src);
    if (want !== cur) n.nodeValue = want;
    OUT.set(n, want);
  }
  function doAttrs(el) {
    if ((el.tagName === 'TEXTAREA' ? el.parentElement || el : el).closest(SKIP) || el.hasAttribute('data-notr')) return; // textarea मधला मजकूर नाही, पण सूचना (placeholder) बदलते
    let m = ASRC.get(el); if (!m) { m = {}; ASRC.set(el, m); }
    for (const a of ATTRS) {
      const cur = el.getAttribute(a); if (cur == null) continue;
      if (m[a] == null || cur !== m['_' + a]) { if (!DEV.test(cur) && m[a] == null) continue; m[a] = cur; }
      const want = L === 'mr' ? m[a] : (tx(m[a]) ?? m[a]);
      m['_' + a] = want;
      if (want !== cur) el.setAttribute(a, want);
    }
  }
  let busy = false;
  function walk(root) {
    if (!root) return;
    busy = true;
    try {
      if (root.nodeType === 3) { doText(root); return; }
      const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n; while ((n = tw.nextNode())) doText(n);
      if (root.nodeType === 1 && root.matches('[placeholder],[title],[aria-label]')) doAttrs(root);
      if (root.querySelectorAll) root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(doAttrs);
    } finally { busy = false; }
  }

  // ---------- इंटरनेटवरून भाषांतर (पहिल्यांदाच; मग फोनमध्ये जपलं जातं) ----------
  const ONLINE = () => L !== 'mr';
  const q = new Set(), pend = new Set();
  let timer = 0, fails = 0, alt = null, failAt = 0;
  function queue(k) {
    if (!ONLINE() || mem[k] != null || pend.has(k) || q.has(k) || k.length > 4000) return;
    q.add(k); if (!timer) timer = setTimeout(pump, 400);
  }
  function chunks(list) {
    const out = []; let cur = [], size = 0;
    for (const s of list) { if (cur.length && (size + s.length > 2400 || cur.length >= 50)) { out.push(cur); cur = []; size = 0; } cur.push(s); size += s.length; }
    if (cur.length) out.push(cur); return out;
  }
  async function gtx(list, tl, sl = 'mr') {
    const go = (u, o) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 8000); return fetch(u, { ...o, signal: c.signal }).finally(() => clearTimeout(t)); };
    const H = { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' };
    const base = 'https://translate.googleapis.com/translate_a/';
    try {
      const r = await go(`${base}t?client=gtx&sl=${sl}&tl=${tl}&dt=t`, { method: 'POST', headers: H, body: list.map((s) => 'q=' + encodeURIComponent(s)).join('&') });
      if (r.status === 400) { const e = new Error('lang'); e.lang = 1; throw e; }
      if (!r.ok) throw new Error('http ' + r.status);
      const j = await r.json();
      const arr = list.length === 1 && !Array.isArray(j) ? [j] : list.length === 1 && Array.isArray(j) && typeof j[0] === 'string' && j.length === 2 && j[1].length < 9 ? [j[0]] : j;
      if (Array.isArray(arr) && arr.length === list.length) return arr.map((x) => (Array.isArray(x) ? x[0] : x));
      throw new Error('shape');
    } catch (e) {
      if (e.lang) throw e;
      const r = await go(`${base}single?client=gtx&sl=${sl}&tl=${tl}&dt=t`, { method: 'POST', headers: H, body: 'q=' + encodeURIComponent(list.join('\n')) });
      if (r.status === 400) { const e2 = new Error('lang'); e2.lang = 1; throw e2; }
      if (!r.ok) throw new Error('http ' + r.status);
      const j = await r.json();
      const parts = (j[0] || []).map((s) => s[0] || '').join('').split('\n');
      if (parts.length !== list.length) throw new Error('count');
      return parts;
    }
  }
  async function pump() {
    timer = 0;
    if (!q.size || !ONLINE()) return;
    if (navigator.onLine === false) { pill('off'); return; }
    const forL = L, list = [...q]; q.clear(); list.forEach((k) => pend.add(k));
    const showT = Date.now() - failAt > 60000 ? setTimeout(() => pill('on'), 900) : 0;
    const jobs = []; { const e = [], m = []; list.forEach((k) => (viaEn(k) != null && !/\{\}/.test(k) ? e : m).push(k)); chunks(e).forEach((b) => jobs.push([b, 1])); chunks(m).forEach((b) => jobs.push([b, 0])); }
    for (const [batch, en] of jobs) {
      if (L !== forL) break;
      try {
        const res = await gtx(en ? batch.map(viaEn) : batch, alt || GCODE[forL] || forL, en ? 'en' : 'mr');
        if (L !== forL) break;
        res.forEach((t, i) => { if (t && typeof t === 'string') mem[batch[i]] = t.trim(); });
        fails = 0; saveMem(); walk(document.body); if (window.applyAppLang) window.applyAppLang();
      } catch (e) {
        if (e.lang && !alt && forL !== 'hi') { alt = 'hi'; batch.forEach((k) => q.add(k)); }
        else fails++;
      } finally { batch.forEach((k) => pend.delete(k)); }
      if (fails >= 2) break;
    }
    clearTimeout(showT);
    if (fails >= 2) { failAt = Date.now(); pill('off'); fails = 0; } else pill('');
    if (q.size && !timer) timer = setTimeout(pump, 600);
  }
  window.addEventListener('online', () => { if (ONLINE()) walk(document.body); });

  // भाषांतर चालू आहे / इंटरनेट नाही — छोटी सूचना
  let pillEl = null, pillT = 0, offShown = '', onShown = '';
  function pill(state) {
    clearTimeout(pillT);
    if (!state) { if (pillEl) pillT = setTimeout(() => pillEl && pillEl.classList.remove('show'), 500); return; }
    if (L === 'en') return; // इंग्रजी ॲपमध्येच आहे
    if (state === 'on') { if (onShown === L) return; onShown = L; }
    if (state === 'off') { if (offShown === L) return; offShown = L; }
    if (!pillEl) { pillEl = document.createElement('div'); pillEl.className = 'tr-pill'; pillEl.setAttribute('data-notr', ''); document.body.appendChild(pillEl); }
    const name = ((window.TITVI_LANGS || []).find((x) => x[0] === L) || [0, L])[1];
    pillEl.textContent = L === 'hi' ? (state === 'on' ? '🌐 हिन्दी में अनुवाद हो रहा है…' : '📶 इंटरनेट नहीं, इंटरनेट आने पर अनुवाद पूरा होगा') : (state === 'on' ? `🌐 Translating to ${name}…` : `📶 No internet, ${name} translation will finish when you're online`);
    pillEl.classList.add('show');
    pillT = setTimeout(() => pillEl.classList.remove('show'), state === 'off' ? 4000 : 5000);
  }

  // फोनमध्ये जपलेलं भाषांतर (IndexedDB)
  const idb = () => new Promise((res, rej) => { const r = indexedDB.open('titvi_lang_v1', 1); r.onupgradeneeded = () => r.result.createObjectStore('tr'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  async function loadMem(l) {
    try { const db = await idb(); return await new Promise((res) => { const g = db.transaction('tr').objectStore('tr').get(l); g.onsuccess = () => res(g.result || {}); g.onerror = () => res({}); }); } catch (e) { return {}; }
  }
  let saveT = 0;
  function saveMem() {
    clearTimeout(saveT); const l = L, data = { ...mem };
    saveT = setTimeout(async () => { try { const db = await idb(); db.transaction('tr', 'readwrite').objectStore('tr').put(data, l); } catch (e) {} }, 900);
  }

  async function setLang(l) {
    L = l; alt = null; q.clear(); setPack(l);
    if (memFor !== l) { mem = Object.create(null); memFor = l; if (l !== 'mr') { const m = await loadMem(l); if (L === l) { mem = Object.assign(Object.create(null), m); } } }
    document.documentElement.setAttribute('data-applang', l);
    walk(document.body);
    if (window.applyAppLang) window.applyAppLang();
  }

  window.titviTranslateScreen = () => {
    const l = lang();
    if (l !== L || (l !== 'mr' && memFor !== l)) { setLang(l); return; }
    walk(document.body);
  };

  // alert / confirm / prompt चे संदेशही निवडलेल्या भाषेत
  ['alert', 'confirm', 'prompt'].forEach((fn) => {
    const o = window[fn] && window[fn].bind(window); if (!o) return;
    window[fn] = (m, ...a) => o(typeof m === 'string' ? window.titviTr(m) : m, ...a);
  });

  // नवीन आलेला भाग एका फ्रेममध्ये एकदाच तपासा
  let queued = null;
  const flush = () => {
    const set = queued; queued = null; if (!set || L === 'mr' && !SRCused) return;
    const roots = [...set].filter((n) => n.isConnected && !(n.parentNode && set.has(n.parentNode)));
    roots.forEach(walk);
  };
  let SRCused = false;
  document.addEventListener('DOMContentLoaded', () => {
    setLang(lang());
    new MutationObserver((recs) => {
      if (busy) return;
      if (L !== 'mr') SRCused = true;
      if (L === 'mr' && !SRCused) return;
      if (!queued) { queued = new Set(); requestAnimationFrame(flush); }
      for (const r of recs) {
        if (r.type === 'characterData') { queued.add(r.target); continue; }
        if (r.type === 'attributes') { queued.add(r.target); continue; }
        for (const n of r.addedNodes) queued.add(n);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  });
})();

// टिटवी — मराठी मजकूराचं हिंदी / इंग्रजी भाषांतर (स्क्रीनवरचा मजकूर आपोआप बदलतो)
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
    'सर्व': ['सभी', 'Everyone'], 'संपर्क': ['संपर्क', 'Contacts'], 'कोणीच नाही': ['कोई नहीं', 'Nobody'],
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
  const IDX = { hi: 0, en: 1 };
  const reverse = {};
  Object.entries(D).forEach(([mr, arr]) => arr.forEach((t) => { reverse[t] = mr; }));

  function tr(root) {
    const lang = window.getAppLang ? window.getAppLang() : 'mr';
    const i = IDX[lang];
    // चॅनल (व्हिडिओ), म्युझिक व लायब्ररी पूर्ण मराठीत आहेत — तिथे एखादाच शब्द बदलू नका (मिश्र भाषा होते)
    const SKIP = '.bottom-nav, .hub-card, #ntPanel, .gm-wrap, .ps-wrap, #psSheet, #psRx, #psView, .nw-wrap, #nwSheet, .vd-wrap, .vd-sheet, .vd-ov, #vdPlayer, .vd-timer, .mu-wrap, .mu-sheet, .lb-wrap, #lbSheet';
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const raw = n.nodeValue; const t = raw.trim();
      if (!t || t.length > 80) return;
      let pre = '', body = t;
      let mr = D[body] ? body : reverse[body];
      if (!mr) { const m = t.match(/^(\S+\s+)(.+)$/); if (m) { pre = m[1]; body = m[2]; mr = D[body] ? body : reverse[body]; } }
      if (!mr) return;
      const want = pre + (i === undefined ? mr : D[mr][i]);
      if (want !== t) n.nodeValue = raw.replace(t, want);
    });
    root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
      if (el.closest(SKIP)) return;
      const t = el.placeholder; const mr = D[t] ? t : reverse[t];
      if (!mr) return;
      const want = i === undefined ? mr : D[mr][i];
      if (want !== t) el.placeholder = want;
    });
  }
  let busy = false;
  window.titviTranslateScreen = () => {
    if (busy) return; busy = true;
    try { tr(document.body); } finally { busy = false; }
  };
  // वेग: प्रत्येक बदलावर पूर्ण पान न तपासता फक्त नवीन आलेला भाग तपासा (एका फ्रेममध्ये एकदाच)
  const lang = () => (window.getAppLang ? window.getAppLang() : 'mr');
  let lastLang = null, queued = null;
  const flush = () => {
    const q = queued; queued = null;
    if (!q) return;
    if (lang() !== lastLang) { lastLang = lang(); window.titviTranslateScreen(); return; }
    busy = true;
    try {
      const roots = [...q].filter((n) => n.isConnected && !(n.parentElement && q.has(n.parentElement)));
      roots.forEach((n) => tr(n));
    } finally { busy = false; }
  };
  document.addEventListener('DOMContentLoaded', () => {
    lastLang = lang();
    window.titviTranslateScreen();
    new MutationObserver((recs) => {
      if (busy) return;
      if (!queued) { queued = new Set(); requestAnimationFrame(flush); }
      for (const r of recs) for (const n of r.addedNodes) {
        const el = n.nodeType === 1 ? n : n.parentElement;
        if (el && el.closest && !el.closest('#liveDateTime, #netSpeed')) queued.add(el);
      }
    }).observe(document.body, { childList: true, subtree: true });
  });
})();

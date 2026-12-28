// टिटवी — ग्रुप्स (सर्व प्रकारचे: शिक्षण, व्यवसाय, बिझनेस, शेती, बातम्या…)
// यादी • ग्रुप फीड • माहिती • अ‍ॅडमिन पॅनल • प्रगत सेटिंग्ज • क्विझ/पोल • नोट्स वाचक • अभ्यास संग्रह • लीडरबोर्ड • चर्चा
(function () {
  const KEY = 'titvi_groups_v3';
  const MISS_KEY = 'titvi_grp_mistakes';
  const BM_KEY = 'titvi_grp_bookmarks';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);

  // ---------- प्रकार (कॅटेगरी) ----------
  const CATS = [
    ['शिक्षण', '📚', ['quiz', 'note', 'text', 'poll']],
    ['व्यवसाय', '💼', ['product', 'text', 'poll', 'alert']],
    ['बिझनेस', '🏪', ['product', 'alert', 'text', 'poll']],
    ['शेती', '🌾', ['rate', 'text', 'poll', 'alert']],
    ['बातम्या', '📰', ['text', 'alert', 'poll']],
    ['मनोरंजन', '🎬', ['text', 'poll', 'quiz']],
    ['तंत्रज्ञान', '💻', ['text', 'poll', 'quiz', 'note']],
    ['नोकरी', '🧑‍💼', ['text', 'alert', 'note', 'quiz']],
    ['आरोग्य', '🩺', ['text', 'note', 'poll']],
    ['क्रीडा', '🏏', ['text', 'poll', 'quiz']],
    ['खाद्य', '🍲', ['text', 'product', 'poll']],
    ['प्रवास', '✈️', ['text', 'poll']],
    ['भक्ती', '🛕', ['text', 'alert']],
    ['गाव / स्थानिक', '🏘️', ['text', 'alert', 'poll', 'rate']],
    ['सरकारी योजना', '🏛️', ['text', 'note', 'alert']],
    ['इतर', '✨', ['text', 'poll', 'quiz']]
  ];
  const catOf = (c) => CATS.find((x) => x[0] === (c && c.cat)) || CATS[CATS.length - 1];
  const PT = {
    text: ['📝', 'पोस्ट / फोटो', 'मजकूर, फोटो, लिंक'],
    quiz: ['✅', 'क्विझ / पोल', 'प्रश्न, पर्याय, टायमर'],
    poll: ['📊', 'पोल (मतदान)', 'लोकांचं मत घ्या'],
    note: ['📄', 'नोट्स / PDF', 'वाचायला नोट्स किंवा PDF'],
    product: ['🛍️', 'उत्पादन / ऑफर', 'फोटो, किंमत, संपर्क'],
    rate: ['📈', 'बाजारभाव / दरपत्रक', 'वस्तू व आजचे दर'],
    alert: ['⚡', 'फ्लॅश अलर्ट', 'ठराविक वेळेची घोषणा']
  };

  // ---------- आयकॉन ----------
  const P = {
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', more: '<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><circle cx="16" cy="16" r="3"/><path d="M16 15v1.2l.8.6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.2a3.5 3.5 0 0 1 0 6.6M18 14.6c2 .7 3.2 2.6 3.6 5.4"/>',
    mega: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    ucheck: '<circle cx="9" cy="8" r="4"/><path d="M2 21c.9-3.8 3.7-6 7-6 1.3 0 2.5.3 3.5.9"/><path d="M15 18l2 2 4-4"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', wifi: '<path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>', aa: '<path d="M3 19l5-14 5 14M5 14h6M15 19v-6a3 3 0 0 1 6 0v6M15 16h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', quiz: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8l1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8.5h3M14 14.5h3"/>',
    pin: '<path d="M15 3l6 6-3 1-4 4 1 5-2 1-4-4-5 5M9 11l-4-1 6-6 1 4"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    fwd: '<path d="M15 5l6 6-6 6"/><path d="M21 11H9a6 6 0 0 0-6 6v2"/>', bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    belloff: '<path d="M6 8a6 6 0 0 1 9.3-5M18 8c0 7 3 9 3 9H9M3 17s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0M3 3l18 18"/>',
    flag: '<path d="M4 22V4M4 4h12l-2 4 2 4H4"/>', logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    check: '<path d="M5 12l5 5L20 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>', mute: '<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>', refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>', chev: '<path d="M9 6l6 6-6 6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>'
  };
  const I = (k, sz) => `<svg class="ci" viewBox="0 0 24 24" width="${sz || 22}" height="${sz || 22}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[k] || ''}</svg>`;

  // ---------- नमुना ग्रुप्स ----------
  const now = Date.now();
  const R = () => ({ '👍': 0, '❤️': 0, '🔥': 0, '💯': 0 });
  const DEFAULTS = [
    { id: 'titvi', name: 'टिटवी अधिकृत ग्रुप', handle: 'titvi', desc: 'नवीन फीचर्स, अपडेट्स आणि टिप्स', followers: 1200, cat: 'तंत्रज्ञान', verified: true, following: true, founded: now - 400 * 864e5,
      pinned: 'टिटवीचे नवीन अपडेट्स इथे सगळ्यात आधी येतात.', notes: [],
      posts: [{ id: 'tp1', type: 'text', text: '🎵 म्युझिक आणि 📚 लायब्ररी आता टिटवीत! वरच्या षटकोनांतून उघडा.', time: now - 864e5, views: 980, react: { '👍': 41, '❤️': 22, '🔥': 9, '💯': 3 } }] },
    { id: 'sai', name: 'साई अकॅडमी चोपडा', handle: 'sai_academy', desc: 'पोलीस भरती, स्पर्धा परीक्षा, चालू घडामोडी आणि मराठी व्याकरण विषयांचे अचूक मार्गदर्शन व सराव क्विझ.', followers: 14600, cat: 'शिक्षण', verified: true, following: true, founded: new Date('2022-12-12').getTime(),
      pinned: 'दररोज सकाळी ८ वाजता नवीन मराठी व्याकरण क्विझ पोस्ट केली जाते.',
      posts: [
        { id: 'q1', type: 'quiz', tag: 'मराठी व्याकरण', question: "'तिचे मुख चंद्रासारखे सुंदर आहे.' या वाक्यातील अलंकार ओळखा?", options: ['उत्प्रेक्षा', 'अपन्हुती', 'उपमा', 'रूपक'], correct: 2, votes: [5, 9, 82, 4], explanation: "'सारखे' हा साम्यवाचक शब्द असल्याने हा उपमा अलंकार आहे.", views: 6300, react: { '👍': 6, '❤️': 2, '🔥': 1, '💯': 0 }, time: now - 36e5 },
        { id: 'q2', type: 'quiz', tag: 'क्रियापद', question: "'आईने मुलाला पुस्तक वाचविले.' या वाक्यातील क्रियापदाचा प्रकार ओळखा.", options: ['शक्य क्रियापद', 'प्रयोजक क्रियापद', 'संयुक्त क्रियापद', 'अकर्मक क्रियापद'], correct: 1, votes: [7, 86, 6, 1], explanation: 'जेव्हा कर्ता स्वतः क्रिया न करता दुसऱ्याकडून करवून घेतो, तेव्हा प्रयोजक क्रियापद होते.', views: 5900, react: { '👍': 9, '❤️': 3, '🔥': 2, '💯': 1 }, time: now - 72e5 },
        { id: 'q3', type: 'quiz', tag: 'समास', question: "'पीतांबर' या शब्दाचा समास ओळखा.", options: ['कर्मधारय', 'बहुव्रीही', 'द्वंद्व', 'तत्पुरुष'], correct: 1, votes: [41, 48, 5, 6], explanation: 'पिवळे आहे अंबर ज्याचे तो (श्रीकृष्ण) — इतर पदाचा बोध होतो म्हणून बहुव्रीही.', views: 4100, react: R(), time: now - 9e6 },
        { id: 'pl1', type: 'poll', question: 'पुढचा सराव पेपर कोणत्या दिवशी घ्यावा?', options: ['शनिवार', 'रविवार'], votes: [120, 310], anon: true, views: 2100, react: R(), time: now - 2e7 }
      ],
      notes: [{ id: 'n1', title: 'प्रकरण ३ : अलंकार व त्यांचे प्रकार', size: 9.5 * 1048576,
        body: '१. शब्दालंकार: शब्दांच्या विशिष्ट वापरामुळे जेव्हा भाषेला सौंदर्य प्राप्त होते, तेव्हा त्याला शब्दालंकार म्हणतात.\n- अनुप्रास अलंकार: उदा. काकूने काकाचे कामाचे कागद…\n- यमक अलंकार: उदा. मना सज्जना भक्तिपंथेचि जावे…\n- श्लेष अलंकार: एकच शब्द वाक्यात दोन अर्थांनी वापरणे.\n२. अर्थालंकार: शब्दांच्या अर्थामुळे भाषेचे सौंदर्य वाढल्यास अर्थालंकार होतो.\n- उपमा अलंकार: दोन वस्तूंतील साम्य दाखवण्यासाठी सम, सारखा, गत, परी हे शब्द येतात. उदा. तिचे मुख चंद्रासारखे सुंदर आहे.\n- उत्प्रेक्षा अलंकार: जणू, काय, गमते, भासे.\n- रूपक अलंकार: उपमेय आणि उपमान एकरूप मानणे.' }] },
    { id: 'patil', name: 'पाटील कापड केंद्र', handle: 'patil_kapad', desc: 'साड्या, ड्रेस मटेरियल आणि लग्नाचा बस्ता — योग्य दरात. होम डिलिव्हरी उपलब्ध.', followers: 3200, cat: 'बिझनेस', verified: false, following: false, founded: now - 200 * 864e5, contact: '9876543210',
      pinned: 'दिवाळी ऑफर: प्रत्येक खरेदीवर १०% सूट!', notes: [],
      posts: [
        { id: 'pr1', type: 'product', title: 'पैठणी साडी (रेशमी)', price: '4500', mrp: '5500', desc: 'हातमागावरची अस्सल पैठणी, ६ रंगांत उपलब्ध.', contact: '9876543210', time: now - 5e6, views: 1800, react: { '👍': 40, '❤️': 31, '🔥': 12, '💯': 4 } },
        { id: 'pr2', type: 'text', text: '🛍️ नवीन कॉटन ड्रेस मटेरियलचा स्टॉक आला आहे. दुकानात नक्की भेट द्या!', time: now - 3e7, views: 900, react: R() }
      ] },
    { id: 'agri', name: 'कृषी सल्ला महाराष्ट्र', handle: 'krushi_salla', desc: 'आजचे बाजारभाव, हवामान अंदाज आणि नवीन सरकारी योजना.', followers: 1200000, cat: 'शेती', verified: true, following: false, founded: now - 900 * 864e5,
      pinned: '', notes: [],
      posts: [
        { id: 'rt1', type: 'rate', title: 'आजचे बाजारभाव — जळगाव बाजार समिती', unit: '₹/क्विंटल', rows: [['कापूस', '7200', '+150'], ['सोयाबीन', '4650', '-40'], ['तूर', '9800', '+200'], ['मका', '2150', '0']], time: now - 4e6, views: 8800, react: { '👍': 210, '❤️': 18, '🔥': 5, '💯': 9 } },
        { id: 'ap1', type: 'text', text: '🌾 पेरणीपूर्वी माती परीक्षण करून घ्या — खताचा खर्च कमी होतो.', time: now - 5e7, views: 8800, react: R() }
      ] },
    { id: 'news', name: 'मराठी ताज्या बातम्या', handle: 'marathi_batmya', desc: 'महाराष्ट्रातील महत्त्वाच्या घडामोडी', followers: 4200000, cat: 'बातम्या', verified: true, following: true, founded: now - 1500 * 864e5, pinned: '', notes: [],
      posts: [{ id: 'np1', type: 'text', text: '📰 आजच्या ठळक बातम्या लवकरच इथे दिसतील.', time: now - 18e5, views: 22000, react: { '👍': 120, '❤️': 14, '🔥': 30, '💯': 2 } }] },
    { id: 'shinde', name: 'शिंदे इलेक्ट्रिकल सर्व्हिस', handle: 'shinde_electric', desc: 'घरगुती वायरिंग, इन्व्हर्टर, सोलर बसवणे व दुरुस्ती. एका कॉलवर सेवा.', followers: 850, cat: 'व्यवसाय', verified: false, following: false, founded: now - 120 * 864e5, contact: '9123456780', pinned: '', notes: [],
      posts: [{ id: 'sv1', type: 'product', title: 'सोलर पॅनल बसवणे (३ kW)', price: '135000', mrp: '', desc: 'सरकारी सबसिडीची संपूर्ण मदत. ५ वर्षे सर्व्हिस वॉरंटी.', contact: '9123456780', time: now - 8e6, views: 400, react: R() }] },
    { id: 'ent', name: 'मराठी कट्टा मनोरंजन', handle: 'marathi_katta', desc: 'सिनेमा, रील्स आणि विनोद', followers: 950000, cat: 'मनोरंजन', verified: false, following: false, founded: now - 700 * 864e5, pinned: '', notes: [],
      posts: [{ id: 'ep1', type: 'text', text: '😄 आजचा विनोद: गुरुजी — "उशिरा का आलास?" बंड्या — "घंटा लवकर वाजली!"', time: now - 4e6, views: 15000, react: { '👍': 90, '❤️': 40, '🔥': 12, '💯': 6 } }] }
  ];

  function norm(c) {
    c.posts = c.posts || []; c.notes = c.notes || []; c.qa = c.qa || []; c.sched = c.sched || []; c.drafts = c.drafts || [];
    c.posts.forEach((p) => { if (p.type === 'quiz' || p.type === 'poll') p.votes = p.votes || p.options.map(() => 0); });
    c.safe = Object.assign({ lock: false, expiry: '24h', approval: false, saver: false, lite: false, font: 16, notif: true, reactions: ['👍', '❤️', '🔥', '💯'], membersVisible: 'admin' }, c.safe || {});
    c.handle = c.handle || (c.id + '').replace(/[^a-z0-9_]/gi, '').toLowerCase() || 'channel';
    c.founded = c.founded || Date.now(); c.privacy = c.privacy || 'public';
    return c;
  }
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (Array.isArray(d) && d.length) {
        DEFAULTS.forEach((x) => { if (!d.some((y) => y.id === x.id)) d.push(JSON.parse(JSON.stringify(x))); });
        return d.map(norm);
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULTS)).map(norm);
  }
  let channels = load();
  const getJ = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  let mistakes = getJ(MISS_KEY, []);
  let bookmarks = getJ(BM_KEY, []);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(channels)); } catch (e) { toast('फोनमध्ये जागा कमी आहे'); } };
  const saveMiss = () => { try { localStorage.setItem(MISS_KEY, JSON.stringify(mistakes)); } catch (e) {} };
  const saveBm = () => { try { localStorage.setItem(BM_KEY, JSON.stringify(bookmarks)); } catch (e) {} };

  function toast(msg) {
    let t = document.getElementById('grpToast');
    if (!t) { t = document.createElement('div'); t.id = 'grpToast'; t.className = 'chn-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
  }
  if (!window.titviToast) window.titviToast = toast;

  // ---------- स्थिती ----------
  const S = { view: 'directory', ch: null, cat: 'सगळे', q: '', tab: 'all', note: null, page: 0, font: 0, speed: 1, mute: false, atab: 'files', stab: 'miss', ctab: 'qa', quiz: null, stack: [] };
  const find = (id) => channels.find((c) => c.id === id);
  const cur = () => find(S.ch);
  const fmt = (n) => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.0', '') + 'K' : String(n | 0);
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)); return m < 60 ? m + ' मि.' : m < 1440 ? Math.round(m / 60) + ' तास' : Math.round(m / 1440) + ' दिवस'; };
  const when = (t) => { const d = new Date(t), n = new Date(); const y = new Date(); y.setDate(n.getDate() - 1);
    const hm = d.toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' });
    if (d.toDateString() === n.toDateString()) return 'आज, ' + hm; if (d.toDateString() === y.toDateString()) return 'काल, ' + hm;
    return d.toLocaleDateString('mr-IN', { day: 'numeric', month: 'short' }) + ' • ' + hm; };
  const sizeT = (n) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round((n || 0) / 1024)) + ' KB';
  const hue = (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const avatar = (c, size) => {
    const z = size || 48;
    const bg = `background:linear-gradient(135deg,hsl(${hue(c.name)},72%,58%),hsl(${(hue(c.name) + 50) % 360},70%,52%))`;
    if (c.logo) return `<div class="chn-av" style="width:${z}px;height:${z}px;${bg}"><img data-media="${esc(c.logo)}" alt=""></div>`;
    return `<div class="chn-av" style="width:${z}px;height:${z}px;font-size:${z / 2.5}px;${bg}">${U((c.name || '?').trim().charAt(0))}</div>`;
  };
  const SEED = new Set(['sai', 'patil', 'agri', 'news', 'shinde', 'ent']);
  const ver = (c) => SEED.has(c.id) ? '<span class="chn-smp">नमुना</span>' : c.verified ? `<span class="chn-ver" title="सत्यापित">${I('check', 11)}</span>` : '';
  const sw = (on, fn) => `<button type="button" class="chn-sw ${on ? 'on' : ''}" onclick="event.stopPropagation();${fn}" role="switch" aria-checked="${!!on}"><i></i></button>`;
  const row = (ic, title, sub, right, fn, cls) => `<div class="chn-lrow2 ${cls || ''}" ${fn ? `onclick="${fn}"` : ''}><span class="li">${I(ic)}</span><div class="lt"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;

  // ---------- हेडर ----------
  function topbar(title, sub, right, opts) {
    const o = opts || {};
    return `<div class="chn-top">
      <button class="chn-ib" onclick="grpBack()" aria-label="मागे">${I('back')}</button>
      ${o.logo ? avatar(o.logo, 40) : ''}
      <div class="chn-tt"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>
      ${right || ''}
    </div>`;
  }

  // ---------- १. यादी ----------
  function directory() {
    const q = S.q.trim().toLowerCase();
    const hit = (c) => (S.cat === 'सगळे' || c.cat === S.cat || (S.cat === 'माझे' && (c.following || c.mine))) && (!q || c.name.toLowerCase().includes(q) || (c.desc || '').toLowerCase().includes(q) || (c.cat || '').includes(q));
    const arch = channels.filter((c) => c.archived), pv = window.TitviMore && window.TitviMore.groupsArch ? window.TitviMore.groupsArch() : 0, ac = arch.length + pv;
    if (S.arch && !ac) S.arch = false;
    const list = (S.arch ? arch : channels.filter((c) => !c.archived && hit(c))).slice().sort((x, y) => (y.top ? 1 : 0) - (x.top ? 1 : 0)); // पिन केलेले सगळ्यात वर
    const miss = mistakes.filter((m) => m.state !== 'ok').length;
    const badge = (c) => `${c.top ? '<img src="./img/vd/g_pin.webp" alt="पिन">' : ''}${c.muted ? '<img class="off" src="./img/cl/cl_bell.webp" alt="म्यूट">' : ''}`;
    return `<div class="chn-dhead"><b>टिटवी ग्रुप्स</b><span></span><button class="gr-pill" onclick="grpGo('study')"><img src="./img/vd/l_target.webp" alt="">माझा संग्रह${miss ? ` (${MR(miss)})` : ''}</button><button class="gr-o" onclick="grpFind()" aria-label="शोधा">${I(S.find ? 'x' : 'search', 19)}</button></div>
      ${S.find ? `<div class="chn-searchw">${I('search', 18)}<input class="chn-search" id="grpQ" placeholder="ग्रुप, व्यवसाय किंवा विषय शोधा..." value="${esc(S.q)}" oninput="grpSearch(this.value)"></div>` : ''}
      ${S.arch ? '' : `<div class="chn-chips">${[['सगळे', '🌐'], ['माझे', '⭐'], ...CATS.map((x) => [x[0], x[1]])].map(([k, e]) => `<button class="${S.cat === k ? 'on' : ''}" onclick="grpCat('${k}')">${e} ${k}</button>`).join('')}</div>`}
      <div id="grpArch">${S.arch ? `<button class="cr-arch back" onclick="grpArch(0)"><span class="ar">‹</span><img src="./img/nw/n_archive.webp" alt="" /><span>आर्काइव केलेले ग्रुप</span><b>${MR(ac)}</b></button>` : ac && !q ? `<button class="cr-arch" onclick="grpArch(1)"><img src="./img/nw/n_archive.webp" alt="" /><span>आर्काइव केलेले</span><b>${MR(ac)}</b></button>` : ''}</div>
      ${window.TitviMore && (S.arch || S.cat === 'सगळे' || S.cat === 'माझे') ? window.TitviMore.groupsHtml(S.arch) : '<div id="cdGs" hidden></div>'}
      <div id="grpList">${list.length ? list.map((c) => {
        const last = c.posts[0];
        const lt = !last ? U(c.desc) : last.type === 'quiz' ? '✅ क्विझ: ' + U(last.question) : last.type === 'poll' ? '📊 पोल: ' + U(last.question) : last.type === 'product' ? '🛍️ ' + U(last.title) + ' — ₹' + esc(last.price) : last.type === 'rate' ? '📈 ' + U(last.title) : U(last.text);
        return `<div class="chn-card chn-row${c.top ? ' top' : ''}" onclick="chatRowTap('${c.id}',grpOpen)" onpointerdown="chatRowDown(event,'${c.id}',grpRowMenu)" oncontextmenu="event.preventDefault()">
          ${avatar(c)}
          <div class="chn-info"><div class="n"><span class="nm">${U(c.name)}</span>${ver(c)}${c.mine ? '<span class="chn-mine">माझा</span>' : ''}</div>
            <div class="m">${catOf(c)[1]} ${esc(c.cat)} • ${fmt(c.followers)} सदस्य${c.privacy === 'private' ? ' • 🔒' : ''}</div>
            <div class="m last">${lt}</div></div>
          <span class="gr-bd">${badge(c)}</span>${c.mine || c.following ? '' : `<button class="chn-follow" onclick="grpFollow(event,'${c.id}')">${c.requested ? 'विनंती पाठवली' : '+ जॉईन'}</button>`}
        </div>`;
      }).join('') : S.arch ? '' : `<div class="chn-empty">असा ग्रुप सापडला नाही.<br><button class="chn-link" onclick="grpGo('create')">स्वतःचा ग्रुप तयार करा</button></div>`}</div><div style="height:84px"></div>`;
  }

  // ---------- २. नवीन ग्रुप ----------
  let draftCh = null;
  function createView() {
    const d = draftCh || (draftCh = { name: '', desc: '', cat: 'शिक्षण', privacy: 'public', logo: null, contact: '' });
    const biz = ['व्यवसाय', 'बिझनेस', 'खाद्य', 'शेती', 'गाव / स्थानिक'].includes(d.cat);
    return `${topbar('नवीन ग्रुप तयार करा', 'टिटवी ग्रुप्स', `<button class="chn-ib" onclick="alert('कोणत्याही विषयाचा ग्रुप बनवा: शिक्षण, व्यवसाय, दुकान, शेती, बातम्या… सदस्यांना पोस्ट, क्विझ, ऑफर, बाजारभाव पाठवा.')">${I('info')}</button>`)}
      <div class="chn-pad">
        <label class="chn-logoup">${d.logo ? `<img data-media="${esc(d.logo)}" alt="">` : I('camera', 30)}<span class="plus">${I('plus', 14)}</span>
          <input type="file" accept="image/*" hidden onchange="grpLogoPick(this)"></label>
        <div class="chn-center"><b>ग्रुप लोगो अपलोड करा</b><small>चौकोनी फोटो, PNG किंवा JPG</small></div>
        <div class="chn-card">
          <label class="chn-fl">ग्रुपचे नाव <i>*</i></label>
          <div class="chn-cnt"><input id="cfN" maxlength="50" value="${esc(d.name)}" placeholder="उदा. पोलीस भरती अपडेट्स / पाटील कापड केंद्र" oninput="grpDraft('name',this.value);this.nextElementSibling.textContent=MRc(this.value.length)+'/५०'"><span>${MR(d.name.length)}/५०</span></div>
          <label class="chn-fl">ग्रुप माहिती <i>*</i></label>
          <div class="chn-cnt"><textarea id="cfD" maxlength="300" rows="2" placeholder="ग्रुपविषयी थोडक्यात माहिती लिहा..." oninput="grpDraft('desc',this.value);this.nextElementSibling.textContent=MRc(this.value.length)+'/३००'">${esc(d.desc)}</textarea><span>${MR(d.desc.length)}/३००</span></div>
          <label class="chn-fl">कॅटेगरी निवडा</label>
          <div class="chn-chips wrap">${CATS.map((x) => `<button type="button" class="${d.cat === x[0] ? 'on' : ''}" onclick="grpDraft('cat','${x[0]}',1)">${x[1]} ${x[0]}${d.cat === x[0] ? ' ✓' : ''}</button>`).join('')}</div>
          ${biz ? `<label class="chn-fl">संपर्क नंबर (ग्राहकांसाठी)</label><input id="cfC" class="chn-in" type="tel" maxlength="13" value="${esc(d.contact)}" placeholder="उदा. 98xxxxxxxx" oninput="grpDraft('contact',this.value)">` : ''}
          <div class="chn-hint">${catOf(d)[2].map((t) => PT[t][0] + ' ' + PT[t][1]).join(' • ')} — या ग्रुपमध्ये सहज पाठवता येईल</div>
        </div>
        <div class="chn-card"><label class="chn-fl">ग्रुपचा प्रकार</label>
          <div class="chn-type">
            <button type="button" class="${d.privacy === 'public' ? 'on' : ''}" onclick="grpDraft('privacy','public',1)"><span class="rd"></span><b>सार्वजनिक (Public)</b><small>कोणीही शोधू आणि जॉईन करू शकेल</small></button>
            <button type="button" class="${d.privacy === 'private' ? 'on' : ''}" onclick="grpDraft('privacy','private',1)"><span class="rd"></span><b>खाजगी (Private)</b><small>फक्त लिंकद्वारेच जॉईन करता येईल</small></button>
          </div></div>
      </div>
      <div class="chn-bottom"><button class="chn-grad big" onclick="grpCreate()">ग्रुप तयार करा ${I('fwd', 18)}</button><small>ग्रुप तयार करून तुम्ही टिटवीच्या नियम व अटी मान्य करत आहात.</small></div>`;
  }
  window.MRc = MR;

  // ---------- ३. फीड ----------
  function linkify(t) {
    return esc(t).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener" onclick="event.stopPropagation()">$1</a>').replace(/\n/g, '<br>');
  }
  function postCard(c, p) {
    const bm = bookmarks.some((b) => b.ch === c.id && b.pid === p.id);
    let body = '';
    if (p.type === 'quiz') body = quizBody(c, p);
    else if (p.type === 'poll') body = pollBody(c, p);
    else if (p.type === 'product') {
      const off = p.mrp && +p.mrp > +p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
      const tel = String(p.contact || c.contact || '').replace(/[^0-9]/g, '');
      body = `${p.mediaId ? `<img class="chn-pimg" data-media="${esc(p.mediaId)}" alt="" onclick="openMediaFull('${esc(p.mediaId)}')">` : ''}
        <span class="chn-badge biz">🛍️ ${c.cat === 'व्यवसाय' ? 'सेवा / ऑफर' : 'उत्पादन / ऑफर'}</span>
        <div class="chn-q">${U(p.title)}</div>
        <div class="chn-price">₹${Number(p.price || 0).toLocaleString('en-IN')} ${off ? `<s>₹${Number(p.mrp).toLocaleString('en-IN')}</s><em>${MR(off)}% सूट</em>` : ''}</div>
        ${p.desc ? `<div class="chn-text">${linkify(p.desc)}</div>` : ''}
        ${tel ? `<div class="chn-row2"><a class="chn-btn green" href="tel:${tel}">${I('phone', 16)} कॉल करा</a><a class="chn-btn wa" href="https://wa.me/${tel.length === 10 ? '91' + tel : tel}?text=${encodeURIComponent('नमस्कार, टिटवीवर पाहिलं: ' + p.title)}" target="_blank" rel="noopener">${I('chat', 16)} WhatsApp</a></div>` : ''}`;
    } else if (p.type === 'rate') {
      body = `<span class="chn-badge farm">📈 बाजारभाव • ${esc(p.unit || '₹')}</span><div class="chn-q">${U(p.title)}</div>
        <div class="chn-rates">${p.rows.map(([n, v, ch]) => { const d = +ch || 0; return `<div><span>${U(n)}</span><b>₹${Number(v).toLocaleString('en-IN')}</b><i class="${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d > 0 ? '▲ ' + d : d < 0 ? '▼ ' + Math.abs(d) : '—'}</i></div>`; }).join('')}</div>`;
    } else {
      body = `${p.mediaId ? `<img class="chn-pimg" data-media="${esc(p.mediaId)}" alt="" onclick="openMediaFull('${esc(p.mediaId)}')">` : ''}<div class="chn-text">${linkify(p.text || '')}</div>`;
    }
    const reacts = (c.safe.reactions || []).filter(Boolean);
    return `<div class="chn-card chn-post" data-post="${p.id}">${body}
      <div class="chn-foot">
        <div class="chn-reacts">${reacts.map((e) => `<button class="${p.my === e ? 'on' : ''}" onclick="grpReact('${c.id}','${p.id}','${e}')">${e} ${MR(((p.react || {})[e]) || 0)}</button>`).join('')}</div>
        <span class="vw">${I('eye', 14)} ${fmt(p.views || 0)} • ${ago(p.time || Date.now())}</span>
      </div>
      <div class="chn-acts">
        <button onclick="grpBm('${c.id}','${p.id}')" class="${bm ? 'on' : ''}">${I('bookmark', 17)} ${bm ? 'सेव्ह केलं' : 'सेव्ह'}</button>
        <button onclick="grpShare('${c.id}','${p.id}')">${I('share', 17)} शेअर</button>
        ${c.mine ? `<button onclick="grpDelPost('${c.id}','${p.id}')">${I('trash', 17)} काढा</button>` : ''}
      </div></div>`;
  }
  const timers = {};
  function quizBody(c, p) {
    const answered = p.selected != null;
    const total = (p.votes || []).reduce((a, b) => a + b, 0) || 1;
    const tm = p.timer && !answered;
    const started = timers[p.id];
    let opts = '';
    if (tm && !started) opts = `<button class="chn-start" onclick="grpStartQuiz('${c.id}','${p.id}')">${I('clock', 16)} क्विझ सुरू करा • ${MR(p.timer)} सेकंद</button>`;
    else opts = `<div class="chn-opts">${p.options.map((o, i) => {
      let cls = ''; if (answered) { if (i === p.correct) cls = 'ok'; else if (i === p.selected) cls = 'bad'; }
      const pct = Math.round((p.votes[i] || 0) * 100 / total);
      return `<button class="chn-opt ${cls}" ${answered ? 'disabled' : ''} onclick="grpAnswer('${c.id}','${p.id}',${i})">${answered ? `<i style="width:${pct}%"></i>` : ''}<span>${U(o)}</span>${answered ? `<b>${MR(pct)}%</b>` : ''}</button>`;
    }).join('')}</div>${tm && started ? `<div class="chn-timer" id="tmr_${p.id}">⏱ ${MR(Math.max(0, Math.ceil((started - Date.now()) / 1000)))} सेकंद</div>` : ''}`;
    return `<span class="chn-badge">✅ क्विझ • ${esc(p.tag || 'सराव')}${p.anon ? ' • गोपनीय' : ''}</span>
      <div class="chn-q">${U(p.question)}</div>${opts}
      ${answered ? `<div class="chn-exp">${p.selected === p.correct ? '🎉 बरोबर! +१० गुण' : p.selected === -1 ? '⏱ वेळ संपली — योग्य उत्तर: <b>' + U(p.options[p.correct]) + '</b>' : '❌ चुकलं — योग्य उत्तर: <b>' + U(p.options[p.correct]) + '</b>'}${p.explanation ? '<br>' + esc(p.explanation) : ''}</div>` : ''}`;
  }
  function pollBody(c, p) {
    const voted = Array.isArray(p.mine) && p.mine.length;
    const total = p.votes.reduce((a, b) => a + b, 0) || 1;
    const pick = (p._pick || []);
    return `<span class="chn-badge poll">📊 पोल${p.multi ? ' • एकापेक्षा जास्त निवडा' : ''}${p.anon ? ' • गोपनीय मतदान' : ''}</span>
      <div class="chn-q">${U(p.question)}</div>
      <div class="chn-poll">${p.options.map((o, i) => {
        const pct = Math.round(p.votes[i] * 100 / total);
        if (voted) return `<div class="po done ${p.mine.includes(i) ? 'me' : ''}"><i style="width:${pct}%"></i><span>${p.mine.includes(i) ? '✓ ' : ''}${U(o)}</span><b>${MR(pct)}%</b></div>`;
        return `<button class="po ${pick.includes(i) ? 'pick' : ''}" onclick="grpPoll('${c.id}','${p.id}',${i})"><span class="rd"></span><span>${U(o)}</span></button>`;
      }).join('')}</div>
      ${!voted && p.multi ? `<button class="chn-grad sm" onclick="grpPollSubmit('${c.id}','${p.id}')">मत द्या</button>` : ''}
      <div class="chn-mut">${MR(p.votes.reduce((a, b) => a + b, 0))} मतं${voted ? ' • तुम्ही मत दिलं' : ''}</div>`;
  }
  function until(t) { const m = Math.max(1, Math.round((t - Date.now()) / 6e4)); return m < 60 ? MR(m) + ' मिनिटे' : m < 1440 ? MR(Math.round(m / 60)) + ' तास' : MR(Math.round(m / 1440)) + ' दिवस'; }

  function feed() {
    const c = cur(); if (!c) { S.view = 'directory'; return directory(); }
    const quizzes = c.posts.filter((p) => p.type === 'quiz');
    const done = quizzes.filter((p) => p.selected != null);
    const right = done.filter((p) => p.selected === p.correct).length;
    const types = [...new Set(c.posts.map((p) => p.type))];
    const posts = S.tab === 'all' ? c.posts : c.posts.filter((p) => p.type === S.tab);
    const alertP = (c.alert && c.alert.until > Date.now()) ? c.alert : null;
    const right2 = `<button class="chn-ib" onclick="grpGo('info')" aria-label="माहिती">${I('info')}</button>${c.mine ? `<button class="chn-ib" onclick="grpGo('admin')" aria-label="अ‍ॅडमिन">${I('gear')}</button>` : ''}`;
    return `${topbar(U(c.name) + ' ' + ver(c), `${fmt(c.followers)} सदस्य • ${catOf(c)[1]} ${esc(c.cat)}`, right2, { logo: c })}
      <div class="chn-pad">
      ${alertP ? `<div class="chn-flash">⚡ <div><b>${U(alertP.text)}</b><small>फक्त ${until(alertP.until)} बाकी</small></div></div>` : ''}
      ${c.pinned ? `<div class="chn-pin" ${c.mine ? `onclick="grpEditPin()"` : ''}>${I('pin', 18)}<div><b>पिन केलेला संदेश:</b> ${U(c.pinned)}</div></div>` : ''}
      ${quizzes.length ? `<div class="chn-score"><div><b>${MR(right)}/${MR(done.length)}</b> बरोबर</div><div class="bar"><i style="width:${done.length * 100 / quizzes.length}%"></i></div><div>${MR(done.length)}/${MR(quizzes.length)} सोडवले</div></div>` : ''}
      <div class="chn-chips">
        <button class="${S.tab === 'all' ? 'on' : ''}" onclick="grpTab('all')">सगळं</button>
        ${types.length > 1 ? types.map((t) => `<button class="${S.tab === t ? 'on' : ''}" onclick="grpTab('${t}')">${PT[t] ? PT[t][0] + ' ' + PT[t][1].split(' ')[0] : t}</button>`).join('') : ''}
        ${c.notes.length || c.mine ? `<button onclick="grpGo('notes')">📄 नोट्स (${MR(c.notes.length)})</button>` : ''}
        <button onclick="grpGo('community')">💬 चर्चा${c.qa.length ? ' (' + MR(c.qa.length) + ')' : ''}</button>
        ${quizzes.length ? `<button onclick="grpGo('board')">🏆 लीडरबोर्ड</button>` : ''}
      </div>
      ${posts.length ? posts.map((p) => postCard(c, p)).join('') : `<div class="chn-empty">${c.mine ? 'अजून काही पोस्ट नाही. खाली "+" दाबून पहिली पोस्ट करा.' : 'अजून काही पोस्ट नाही.'}</div>`}
      </div>
      ${c.mine ? `<button class="chn-fab" onclick="grpNewPost()" aria-label="नवीन पोस्ट">${I('plus', 26)}</button>`
        : !c.following ? `<div class="chn-bottom"><button class="chn-grad big" onclick="grpFollow(null,'${c.id}')">${c.requested ? 'विनंती पाठवली ✓' : '+ जॉईन करा'}</button></div>` : ''}`;
  }

  // ---------- ४. ग्रुप माहिती ----------
  function infoView() {
    const c = cur(); if (!c) return '';
    const lnk = `titvi.app/${c.handle}`;
    const photos = c.posts.filter((p) => p.mediaId);
    const quizzes = c.posts.filter((p) => p.type === 'quiz' || p.type === 'poll');
    const links = []; c.posts.forEach((p) => ((p.text || p.desc || '').match(/https?:\/\/[^\s]+/g) || []).forEach((u) => links.push(u)));
    let media = '';
    if (S.atab === 'media') media = photos.length ? `<div class="chn-grid3">${photos.map((p) => `<img data-media="${esc(p.mediaId)}" onclick="openMediaFull('${esc(p.mediaId)}')" alt="">`).join('')}</div>` : '<div class="chn-empty sm">अजून फोटो नाहीत</div>';
    else if (S.atab === 'files') media = c.notes.length ? c.notes.map((n) => `<div class="chn-frow" onclick="grpOpenNote('${n.id}')"><span class="fi">${n.mediaId ? 'PDF' : '📄'}</span><div><b>${U(n.title)}</b><small>${sizeT(n.size || (n.body || '').length * 3)} • ${when(n.time || c.founded)}</small></div></div>`).join('') : '<div class="chn-empty sm">अजून फाईल्स नाहीत</div>';
    else if (S.atab === 'quiz') media = quizzes.length ? quizzes.map((p) => `<div class="chn-frow" onclick="grpGo('feed');grpTab('${p.type}')"><span class="fi">${p.type === 'quiz' ? '✅' : '📊'}</span><div><b>${U(p.question)}</b><small>${MR(p.votes.reduce((a, b) => a + b, 0))} उत्तरे</small></div></div>`).join('') : '<div class="chn-empty sm">अजून क्विझ नाहीत</div>';
    else media = links.length ? links.map((u) => `<a class="chn-frow" href="${esc(u)}" target="_blank" rel="noopener"><span class="fi">🔗</span><div><b>${esc(u)}</b></div></a>`).join('') : '<div class="chn-empty sm">अजून लिंक्स नाहीत</div>';
    const mt = [['media', 'मीडिया', photos.length], ['files', 'फाईल्स (PDF)', c.notes.length], ['quiz', 'क्विझ', quizzes.length], ['links', 'लिंक्स', links.length]];
    const curT = mt.find((x) => x[0] === S.atab) || mt[1];
    return `${topbar('ग्रुप माहिती', '', `<button class="chn-ib" onclick="grpInfoMenu()">${I('more')}</button>`)}
      <div class="chn-pad">
        <div class="chn-hero2">${avatar(c, 96)}<h2>${U(c.name)} ${ver(c)}</h2><small>${fmt(c.followers)} सदस्य • ${catOf(c)[1]} ${esc(c.cat)}${c.privacy === 'private' ? ' • 🔒 खाजगी' : ''}</small>
          <div class="chn-pills3">
            <button class="p1" onclick="grpMute()">${I(c.muted ? 'bell' : 'belloff', 16)} ${c.muted ? 'अनम्यूट' : 'म्यूट'}</button>
            <button class="p2" onclick="grpShareCh()">${I('share', 16)} शेअर</button>
            <button class="p3" onclick="grpCopyLink()">${I('copy', 16)} लिंक कॉपी</button>
          </div></div>
        <div class="chn-card"><div class="chn-sh"><b>ग्रुपविषयी</b>${c.mine ? `<button class="chn-ib sm" onclick="grpGo('advanced')">${I('edit', 16)}</button>` : I('info', 18)}</div>
          <div class="chn-text">${linkify(c.desc || '')}</div>
          <div class="chn-linkrow">टिटवी लिंक: <a onclick="grpCopyLink()">${esc(lnk)}</a> ${I('copy', 14)}</div>
          ${c.contact ? `<div class="chn-linkrow">संपर्क: <a href="tel:${esc(c.contact)}">${esc(c.contact)}</a></div>` : ''}
          <div class="chn-mut">स्थापना: ${new Date(c.founded).toLocaleDateString('mr-IN', { day: 'numeric', month: 'long', year: 'numeric' })} • अ‍ॅडमिन: ${c.mine ? 'तुम्ही' : esc(c.name) + ' टीम'}</div></div>
        <div class="chn-card"><div class="chn-sh"><b>साहित्य आणि मीडिया</b><small>${curT[1]} • ${MR(curT[2])}</small></div>
          <div class="chn-mtabs">${mt.map(([k, l]) => `<button class="${S.atab === k ? 'on' : ''}" onclick="grpATab('${k}')">${l}</button>`).join('')}</div>${media}</div>
        <div class="chn-card"><div class="chn-sh"><b>सेटिंग्ज</b></div>
          ${row('bell', 'नोटिफिकेशन्स', '', `<span class="chn-r">${c.muted ? 'बंद' : 'चालू'}</span>${sw(!c.muted, 'grpMute()')}`)}
          ${row('chat', 'प्रतिक्रिया (Reactions)', c.mine ? 'बदलण्यासाठी दाबा' : '', `<span class="chn-r">${(c.safe.reactions || []).join(' ') || 'बंद'}</span>${c.mine ? I('chev', 18) : ''}`, c.mine ? 'grpReactPick()' : '')}
          ${row('users', 'सदस्य यादी (Members)', '', `<span class="chn-r">${c.mine || c.safe.membersVisible === 'all' ? 'पाहा' : 'केवळ अ‍ॅडमिन पाहू शकतात'}</span>${I('chev', 18)}`, c.mine || c.safe.membersVisible === 'all' ? "grpGo('community');grpCTab('members')" : "grpToast('सदस्य यादी फक्त अ‍ॅडमिन पाहू शकतात')")}
        </div>
        <div class="chn-card">
          ${row('flag', 'तक्रार करा', '', I('chev', 18), 'grpReport()')}
          ${c.mine ? row('trash', 'ग्रुप काढून टाका', '', '', 'grpDeleteCh()', 'danger') : row('logout', c.following ? 'ग्रुप सोडा' : 'ग्रुप जॉईन करा', '', '', `grpFollow(null,'${c.id}')`, c.following ? 'danger' : '')}
        </div>
      </div>`;
  }

  // ---------- ५. अ‍ॅडमिन पॅनल ----------
  const dayKey = (t) => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function bump(c, f) { c.stats = c.stats || {}; const k = dayKey(); c.stats[k] = c.stats[k] || {}; c.stats[k][f] = (c.stats[k][f] || 0) + 1; }
  function adminView() {
    const c = cur(); if (!c) return '';
    const views = c.posts.reduce((a, p) => a + (p.views || 0), 0);
    const answers = c.posts.filter((p) => p.type === 'quiz' || p.type === 'poll').reduce((a, p) => a + p.votes.reduce((x, y) => x + y, 0), 0);
    const days = ['रवि', 'सोम', 'मं', 'बुध', 'गुरू', 'शुक्र', 'शनि'];
    const week = []; let wk = 0, prev = 0;
    for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const s = (c.stats || {})[dayKey(d)] || {}; const v = Object.values(s).reduce((a, b) => a + b, 0); if (i < 7) { week.push({ day: days[d.getDay()], val: v }); wk += v; } else prev += v; }
    const max = Math.max(1, ...week.map((w) => w.val));
    const cols = ['#93c5fd', '#d8b4fe', '#99f6e4', '#a5b4fc', '#93c5fd', '#d8b4fe', '#99f6e4'];
    const grow = prev ? Math.round((wk - prev) * 100 / prev) : (wk ? 100 : 0);
    const st = (cls, ic, l, v, g) => `<div class="chn-st ${cls}"><span class="si">${I(ic, 20)}</span><small>${l}</small><b>${v}</b><em>${g}</em></div>`;
    return `${topbar(U(c.name) + ' ' + ver(c), 'ग्रुप अ‍ॅडमिन पॅनल', `<button class="chn-ib" onclick="grpGo('info')">${I('info')}</button><button class="chn-ib" onclick="grpGo('advanced')">${I('gear')}</button>`, { logo: c })}
      <div class="chn-pad">
        <div class="chn-h3">ग्रुप आकडेवारी (Analytics)</div>
        <div class="chn-grid2">
          ${st('s1', 'users', 'एकूण सदस्य', fmt(c.followers), `<span class="g">+${MR(Object.values(c.stats || {}).reduce((a, s) => a + (s.f || 0), 0))} नवीन</span>`)}
          ${st('s2', 'eye', 'पोस्ट व्ह्यूज', fmt(views), MR(c.posts.length) + ' पोस्ट')}
          ${st('s3', 'quiz', 'क्विझ / पोल उत्तरे', fmt(answers), 'सक्रिय सहभाग')}
          ${st('s4', 'fwd', 'शेअर्स', fmt(c.shares || 0), 'फॉरवर्ड केलेले')}
        </div>
        <div class="chn-card"><b>साप्ताहिक वाढ (Weekly Growth)</b><div class="chn-mut">व्ह्यूज, उत्तरे, शेअर्स आणि नवीन सदस्य</div>
          <div class="chn-bars">${week.map((w, i) => `<div class="col"><div class="num">${MR(w.val)}</div><div class="bar" style="height:${Math.round(w.val / max * 80) + 8}px;background:${cols[i]}"></div><div class="day">${w.day}</div></div>`).join('')}</div>
          <div class="chn-okline">${I('check', 15)} ${grow >= 0 ? 'मागच्या आठवड्यापेक्षा ' + MR(grow) + '% जास्त सक्रियता' : 'या आठवड्यात सक्रियता ' + MR(-grow) + '% कमी'}</div></div>
        <div class="chn-card"><b>द्रुत कृती (Quick Actions)</b>
          <div class="chn-qa">
            <button onclick="grpNewPost()"><span class="q1">${I('plus')}</span>नवीन पोस्ट</button>
            <button onclick="grpQuizNew()"><span class="q2">${I('quiz')}</span>क्विझ टाका</button>
            <button onclick="grpGo('community');grpCTab('members')"><span class="q3">${I('users')}</span>सदस्य व्यवस्थापन</button>
            <button onclick="grpEditPin()"><span class="q4">${I('pin')}</span>पिन संदेश</button>
            <button onclick="grpGo('advanced')"><span class="q5">${I('gear')}</span>ग्रुप सेटिंग्ज</button>
          </div></div>
        <div class="chn-card">${row('fwd', 'थेट ग्रुपवर जा', '', I('chev', 18), "grpGo('feed')")}</div>
      </div>`;
  }

  // ---------- ६. प्रगत सेटिंग्ज ----------
  function advancedView() {
    const c = cur(); if (!c) return '';
    const s = c.safe;
    const ex = { '24h': '२४ तास', '7d': '७ दिवस', never: 'कधीही नाही' };
    const fs = s.font <= 14 ? 'लहान' : s.font >= 19 ? 'मोठा' : 'मध्यम';
    return `${topbar('प्रगत सेटिंग्ज आणि साधने', esc(c.name) + ' • ग्रुप', `<button class="chn-ib" onclick="grpGo('info')">${I('info')}</button>`)}
      <div class="chn-pad">
        <div class="chn-card"><div class="chn-sh2">${I('edit', 18)} <b>ग्रुपची माहिती</b></div>
          <input class="chn-in" id="aN" value="${esc(c.name)}" maxlength="50" placeholder="नाव">
          <textarea class="chn-in" id="aD" rows="2" maxlength="300" placeholder="माहिती">${esc(c.desc)}</textarea>
          <div class="chn-row2"><select class="chn-in" id="aC" style="flex:1;margin:0">${CATS.map((x) => `<option ${c.cat === x[0] ? 'selected' : ''}>${x[0]}</option>`).join('')}</select>
            <input class="chn-in" id="aT" type="tel" style="flex:1;margin:0" value="${esc(c.contact || '')}" placeholder="संपर्क नंबर"></div>
          <div class="chn-row2"><label class="chn-btn ghost">${I('camera', 16)} लोगो बदला<input type="file" accept="image/*" hidden onchange="grpLogoPick(this,1)"></label>
            <button class="chn-btn ghost" onclick="grpTogglePrivacy()">${c.privacy === 'private' ? '🔒 खाजगी' : '🌐 सार्वजनिक'} — बदला</button></div></div>
        <div class="chn-card"><div class="chn-sh2">${I('gear', 18)} <b>अ‍ॅडमिन टूल्स</b></div>
          ${row('cal', 'शेड्यूल्ड पोस्ट', 'वेळ ठरवून पोस्ट पब्लिश करा', `<span class="chn-bdg v">${MR(c.sched.length)} तयार</span>${I('chev', 18)}`, "grpGo('sched')")}
          ${row('edit', 'ड्राफ्ट्स', 'अपूर्ण पोस्ट आणि क्विझ', `<span class="chn-bdg o">${MR(c.drafts.length)}</span>${I('chev', 18)}`, "grpGo('drafts')")}
          ${row('users', 'को-अ‍ॅडमिन आणि रोल्स', 'परवानग्या व्यवस्थापित करा', I('chev', 18), "grpGo('community');grpCTab('members')")}
          ${row('mega', 'फ्लॅश अलर्ट तयार करा', 'मर्यादित वेळेची महत्त्वाची घोषणा', (c.alert && c.alert.until > Date.now() ? '<span class="chn-bdg r">चालू</span>' : '') + I('chev', 18), 'grpAlertNew()')}
          ${row('globe', 'कॉलॅब (दुसऱ्या ग्रुपसोबत)', 'एकच घोषणा दोन ग्रुप्समध्ये', I('chev', 18), "grpGo('community');grpCTab('collab')")}
        </div>
        <div class="chn-card"><div class="chn-sh2">${I('shield', 18)} <b>सुरक्षितता आणि गोपनीयता</b></div>
          ${row('lock', 'स्क्रीनशॉट व फॉरवर्ड लॉक', 'कंटेंटचे संरक्षण करा', sw(s.lock, "grpSafe('lock')"))}
          ${row('link', 'लिंक एक्सपायरी', 'खाजगी ग्रुप लिंक मर्यादा', `<span class="chn-bdg b">${ex[s.expiry]}</span>${I('chev', 18)}`, 'grpExpiry()')}
          ${row('ucheck', 'नवीन सदस्य मंजुरी (Approval)', 'अ‍ॅडमिनच्या परवानगीने प्रवेश', sw(s.approval, "grpSafe('approval')"))}
          ${row('users', 'सदस्य यादी सर्वांना दिसावी', '', sw(s.membersVisible === 'all', "grpSafe('membersVisible')"))}
        </div>
        <div class="chn-card"><div class="chn-sh2">${I('phone', 18)} <b>मोबाइल व वाचन मोड</b></div>
          ${row('wifi', 'डेटा सेव्हर मोड', 'टॅप केल्यावरच मीडिया लोड करा', sw(s.saver, "grpSafe('saver')"))}
          ${row('book', 'लाईट रीडर मोड', 'कमी अ‍ॅनिमेशनसह जलद वाचन', sw(s.lite, "grpSafe('lite')"))}
          <div class="chn-lrow2"><span class="li">${I('aa')}</span><div class="lt"><b>फॉन्ट साईज (अक्षरांचा आकार)</b><small>लहान • मध्यम • मोठा</small></div><span class="chn-r" id="fsLbl">${fs} (${MR(s.font)}px)</span></div>
          <div class="chn-slider"><span>A-</span><input type="range" min="13" max="21" value="${s.font}" oninput="grpFont(this.value)"><span>A+</span></div>
        </div>
      </div>
      <div class="chn-bottom"><button class="chn-grad big" onclick="grpSaveAdv()">बदल सेव्ह करा</button></div>`;
  }

  function schedView(kind) {
    const c = cur(); if (!c) return '';
    const list = kind === 'drafts' ? c.drafts : c.sched;
    const nowIso = new Date(Date.now() + 36e5 - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    return `${topbar(kind === 'drafts' ? 'ड्राफ्ट्स' : 'शेड्यूल्ड पोस्ट', esc(c.name))}
      <div class="chn-pad">
        <div class="chn-card"><b>${kind === 'drafts' ? 'नवीन ड्राफ्ट' : 'नवीन शेड्यूल्ड पोस्ट'}</b>
          <textarea id="sT" class="chn-in" rows="3" placeholder="उदा. सकाळी ७ ची चालू घडामोडी पोस्ट"></textarea>
          ${kind === 'drafts' ? '' : `<input id="sW" type="datetime-local" class="chn-in" value="${nowIso}">`}
          <div class="chn-row2"><button class="chn-grad" onclick="grpSched(${kind === 'drafts'})">${kind === 'drafts' ? 'ड्राफ्ट सेव्ह' : 'शेड्यूल करा'}</button><button class="chn-btn ghost" onclick="grpQuizNew()">✅ क्विझ / पोल</button></div></div>
        ${list.length ? list.map((i) => `<div class="chn-card"><span class="chn-bdg ${kind === 'drafts' ? 'o' : 'v'}">${kind === 'drafts' ? 'ड्राफ्ट' : 'शेड्यूल्ड'}${i.post ? ' • ' + (PT[i.post.type] || ['', ''])[1] : ''}</span>
            <div class="chn-text" style="margin:8px 0">${esc(i.post ? (i.post.question || i.post.title || i.post.text) : i.text)}</div>
            ${i.at ? `<div class="chn-mut">🕒 ${new Date(i.at).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' })}</div>` : ''}
            <div class="chn-row2"><button class="chn-btn ghost" onclick="grpSchedNow('${kind}','${i.id}')">${I('send', 15)} आत्ता पोस्ट करा</button><button class="chn-btn ghost" onclick="grpSchedDel('${kind}','${i.id}')">${I('trash', 15)} काढा</button></div></div>`).join('')
          : `<div class="chn-empty">अजून काही नाही.</div>`}
      </div>`;
  }

  // ---------- ७. क्विझ / पोल तयार करा ----------
  function quizView() {
    const z = S.quiz || (S.quiz = { mode: 'quiz', q: '', tag: '', opts: ['', '', '', ''], correct: 0, anon: true, exp: '', showExp: false, timer: 0, multi: false });
    const qz = z.mode === 'quiz';
    return `${topbar('क्विझ / पोल तयार करा', esc((cur() || {}).name || ''), `<button class="chn-grad" onclick="grpQuizPost()">${I('send', 16)} पोस्ट करा</button>`)}
      <div class="chn-pad">
        <div class="chn-seg2"><button class="${qz ? 'on g' : ''}" onclick="grpQz('mode','quiz',1)">${I('check', 16)} क्विझ</button><button class="${!qz ? 'on g' : ''}" onclick="grpQz('mode','poll',1)">${I('chart', 16)} पोल</button></div>
        <div class="chn-card"><div class="chn-sh"><b>प्रश्न लिहा (Question)</b><small id="qzCnt">${MR(z.q.length)}/१५०</small></div>
          <textarea class="chn-in" rows="2" maxlength="150" placeholder="${qz ? 'उदा. महाराष्ट्राची राजधानी कोणती?' : 'उदा. पुढची मीटिंग कधी घ्यावी?'}" oninput="grpQz('q',this.value);document.getElementById('qzCnt').textContent=MRc(this.value.length)+'/१५०'">${esc(z.q)}</textarea>
          <input class="chn-in tag" placeholder="विषय टॅग (उदा. मराठी व्याकरण)" value="${esc(z.tag)}" oninput="grpQz('tag',this.value)"></div>
        <div class="chn-card"><div class="chn-sh"><b>पर्याय जोडा (Options)</b><small>${qz ? 'बरोबर उत्तरावर टिक करा' : 'लोक यातून निवडतील'}</small></div>
          ${z.opts.map((o, i) => `<div class="chn-optin ${qz && z.correct === i ? 'ok' : ''}">
            ${qz ? `<button type="button" class="rd" onclick="grpQz('correct',${i},1)">${z.correct === i ? I('check', 14) : ''}</button>` : `<span class="num">${MR(i + 1)}</span>`}
            <input value="${esc(o)}" placeholder="पर्याय ${MR(i + 1)}" maxlength="80" oninput="grpQzOpt(${i},this.value)">
            ${qz && z.correct === i ? '<span class="chn-bdg g">बरोबर उत्तर</span>' : ''}
            ${z.opts.length > 2 ? `<button type="button" class="x" onclick="grpQzDel(${i})">${I('x', 16)}</button>` : ''}</div>`).join('')}
          ${z.opts.length < 6 ? `<button type="button" class="chn-addopt" onclick="grpQzAdd()">${I('plus', 16)} आणखी पर्याय जोडा</button>` : ''}</div>
        <div class="chn-card"><b>${qz ? 'क्विझ' : 'पोल'} सेटिंग्ज</b>
          ${row('lock', 'गोपनीय मतदान (Anonymous Vote)', 'कोणी काय निवडलं ते दिसणार नाही', sw(z.anon, "grpQz('anon',!S_gquiz().anon,1)"))}
          ${qz ? `<div class="chn-lrow2" onclick="grpQz('showExp',true,1)"><span class="li">${I('book')}</span><div class="lt"><b>स्पष्टीकरण जोडा (Add Explanation)</b><small>योग्य उत्तराचे स्पष्टीकरण किंवा संदर्भ द्या...</small></div>${z.showExp ? '' : I('plus', 20)}</div>
            ${z.showExp || z.exp ? `<textarea class="chn-in" rows="2" placeholder="उदा. 'सारखे' हा साम्यवाचक शब्द असल्याने…" oninput="grpQz('exp',this.value)">${esc(z.exp)}</textarea>` : ''}
            <div class="chn-lrow2"><span class="li">${I('clock')}</span><div class="lt"><b>टायमर सेट करा (Timer)</b><small>उत्तर देण्यासाठी वेळ</small></div></div>
            <div class="chn-chips">${[[0, 'टायमर नाही'], [15, '१५ सेकंद'], [30, '३० सेकंद'], [60, '१ मिनिट']].map(([v, l]) => `<button class="${z.timer === v ? 'on' : ''}" onclick="grpQz('timer',${v},1)">${l}</button>`).join('')}</div>`
          : row('quiz', 'मल्टिपल उत्तर पर्याय', 'एकापेक्षा जास्त पर्याय निवडता येतील', sw(z.multi, "grpQz('multi',!S_gquiz().multi,1)"))}
        </div>
      </div>
      <div class="chn-bottom"><button class="chn-btn ghost big" onclick="grpQuizDraft()">${qz ? 'क्विझ' : 'पोल'} ड्राफ्टमध्ये सेव्ह करा</button></div>`;
  }
  window.S_gquiz = () => S.quiz;

  // ---------- ८. नोट्स ----------
  function notesList() {
    const c = cur(); if (!c) return '';
    return `${topbar('नोट्स व फाईल्स', esc(c.name))}
      <div class="chn-pad">
        ${c.notes.length ? c.notes.map((n) => `<div class="chn-card chn-frow" onclick="grpOpenNote('${n.id}')"><span class="fi">${n.mediaId ? 'PDF' : '📄'}</span><div><b>${U(n.title)}</b><small>${sizeT(n.size || (n.body || '').length * 3)} • ${n.mediaId ? 'PDF फाइल' : 'वाचा व ऐका'}</small></div>${I('chev', 18)}</div>`).join('') : '<div class="chn-empty">अजून नोट्स नाहीत.</div>'}
        ${c.mine ? `<div class="chn-row2"><button class="chn-grad" style="flex:1" onclick="grpNoteNew()">${I('edit', 16)} नोट्स लिहा</button><label class="chn-btn ghost" style="flex:1">${I('file', 16)} PDF जोडा<input type="file" accept="application/pdf,.pdf" hidden onchange="grpPdfPick(this)"></label></div>` : ''}
      </div>`;
  }
  function pagesOf(n) {
    const lines = ((n && n.body) || '').split(/\n+/).filter((l) => l.trim());
    const pages = []; let curP = [], len = 0;
    lines.forEach((l) => { if (len > 700 && /^\s*[०-९0-9]+[.)]/.test(l)) { pages.push(curP); curP = []; len = 0; } curP.push(l); len += l.length; });
    if (curP.length) pages.push(curP);
    return pages.length ? pages : [[]];
  }
  function noteHtml(lines) {
    let out = '', inList = false;
    lines.forEach((l) => {
      const t = l.trim(); const bullet = /^[-•*]\s*/.test(t); const head = /^[०-९0-9]+[.)]/.test(t);
      const s2 = t.replace(/^[-•*]\s*/, ''); const parts = s2.split(':'); const h = parts[0]; const r = parts.slice(1).join(':');
      if (bullet && !inList) { out += '<ul>'; inList = true; }
      if (!bullet && inList) { out += '</ul>'; inList = false; }
      if (head) out += `<h4>${esc(parts.length > 1 ? h : s2)}</h4>${parts.length > 1 ? `<p>${esc(r)}</p>` : ''}`;
      else if (bullet) out += `<li>${parts.length > 1 ? `<b>${U(h)}</b><br>${esc(r.trim())}` : esc(s2)}</li>`;
      else out += `<p>${esc(s2)}</p>`;
    });
    return out + (inList ? '</ul>' : '');
  }
  const clock = (s) => MR(String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.round(s % 60)).padStart(2, '0'));
  function noteView() {
    const c = cur(); const n = c && c.notes.find((x) => x.id === S.note); if (!n) return notesList();
    const pages = pagesOf(n); S.page = Math.min(S.page, pages.length - 1);
    const bm = bookmarks.some((b) => b.ch === c.id && b.note === n.id);
    const fs = S.font || c.safe.font || 16;
    const est = Math.max(1, Math.round(pages[S.page].join(' ').length / (14 * S.speed)));
    return `${topbar(U(n.title), `${U(c.name)} • ${sizeT(n.size || (n.body || '').length * 3)} • पृष्ठ ${MR(S.page + 1)}/${MR(pages.length)}`, `<button class="chn-ib" onclick="grpFontStep()">${I('aa')}</button><button class="chn-ib ${bm ? 'on' : ''}" onclick="grpBmNote()">${I('bookmark')}</button><button class="chn-ib" onclick="grpNoteMenu()">${I('more')}</button>`)}
      <div class="chn-pad has-audio">
        <div class="chn-ai"><span class="sp">✦</span><div><b>AI सारांश (AI Summary)</b><small>या नोट्समधील महत्त्वाचे मुद्दे एका क्लिकवर</small></div><button class="chn-grad" onclick="grpSummary()">थोडक्यात वाचा ✨</button></div>
        <div id="grpSum"></div>
        <div class="chn-paper ${c.safe.lock && !c.mine ? 'nosel' : ''}" style="font-size:${fs}px">
          <div class="pp-head">${U(c.name)} — ${esc(catOf(c)[0])}</div>
          <div class="pp-wm">${avatar(c, 150)}</div>
          ${S.page === 0 ? `<h3><mark>${U(n.title)}</mark></h3>` : ''}${noteHtml(pages[S.page])}
          ${pages.length > 1 ? `<div class="pp-nav"><button ${S.page === 0 ? 'disabled' : ''} onclick="grpPage(-1)">← मागील</button><span>पृष्ठ ${MR(S.page + 1)} / ${MR(pages.length)}</span><button ${S.page >= pages.length - 1 ? 'disabled' : ''} onclick="grpPage(1)">पुढील →</button></div>` : ''}
        </div>
      </div>
      <div class="chn-audio2">
        <button class="pl" onclick="grpSpeak()">${I(speaking ? 'pause' : 'play', 20)}</button>
        <div class="mid"><b>ऑडिओ स्पष्टीकरण (Audio Lecture)</b><div class="pr"><span id="auT">${clock(spokenFrac * est)} / ${clock(est)}</span><div class="trk"><i id="auBar" style="width:${spokenFrac * 100}%"></i></div></div></div>
        <button class="chn-chip2" onclick="grpSpeed()">${S.speed}x</button>
        <button class="chn-ib sm" onclick="grpMuteAudio()">${I(S.mute ? 'mute' : 'vol', 20)}</button>
        <button class="chn-chip2 lt" onclick="grpPage(1, true)">पृष्ठ ${MR(S.page + 1)} / ${MR(pages.length)}</button>
      </div>`;
  }

  // ---------- ९. माझा अभ्यास संग्रह ----------
  function studyView() {
    const fixed = mistakes.filter((m) => m.state === 'ok').length;
    const tabs = [['miss', I('check', 16) + ' चुकलेले प्रश्न (' + MR(mistakes.filter((m) => m.state !== 'ok').length) + ')'], ['notes', I('file', 16) + ' सेव्ह नोट्स'], ['bm', I('bookmark', 16) + ' बुकमार्क पोस्ट']];
    let body = '';
    if (S.stab === 'miss') {
      body = mistakes.length ? `<div class="chn-tip">💡 <div><b>चुकलेल्या प्रश्नांचा सराव करा आणि गुण सुधारा!</b><small>${MR(mistakes.length)} पैकी ${MR(fixed)} सुधारले • रिव्हिजन सुरू ठेवा</small></div></div>` + mistakes.map((m, k) => {
        const stt = m.state === 'ok' ? ['g', '✓ सुधारले'] : m.state === 'again' ? ['o', '⚠ सराव बाकी'] : ['r', '⚠ रिव्हिजन आवश्यक'];
        const retry = S.retry === k;
        return `<div class="chn-card chn-miss">
          <div class="mh"><span class="chn-bdg ${stt[0]}">${stt[1]}</span><small>${when(m.time || Date.now())}</small></div>
          <div class="chn-q">${U(m.question)}</div><div class="chn-mut">${esc(m.tag || 'सराव')} • ${esc(m.chName || '')}</div>
          ${retry ? `<div class="chn-opts">${m.options.map((o, i) => `<button class="chn-opt" onclick="grpRetry(${k},${i})"><span>${U(o)}</span></button>`).join('')}</div>`
            : `<div class="chn-ans bad">${I('x', 15)} तुमचे उत्तर: <s>${esc(m.picked != null && m.picked >= 0 ? m.options[m.picked] : 'वेळ संपली')}</s> (चुकले)</div>
               <div class="chn-ans ok">${I('check', 15)} योग्य उत्तर: ${U(m.options[m.correct])}</div>`}
          ${S.exp === k && m.explanation ? `<div class="chn-exp">${esc(m.explanation)}</div>` : ''}
          <div class="chn-row2 sb">${m.explanation ? `<button class="chn-btn ghost" onclick="grpExp(${k})">${I('book', 15)} ${S.exp === k ? 'स्पष्टीकरण लपवा' : 'स्पष्टीकरण (Explanation)'}</button>` : '<span></span>'}
            ${m.state === 'ok' ? `<button class="chn-btn ghost" onclick="grpMissDel(${k})">${I('trash', 15)} काढा</button>` : `<button class="chn-grad sm" onclick="grpRetryOpen(${k})">${I('refresh', 15)} पुन्हा सोडवा</button>`}</div>
        </div>`;
      }).join('') + `<div class="chn-foot3">${MR(mistakes.length)} पैकी सर्व प्रश्नांची रिव्हिजन केल्यास गुण वाढतील</div>`
        : '<div class="chn-empty">🎉 एकही चुकलेला प्रश्न नाही!<br><small>ग्रुप्समधल्या क्विझ सोडवा — चुकलेले प्रश्न इथे आपोआप जमा होतील.</small></div>';
    } else if (S.stab === 'notes') {
      const ns = bookmarks.filter((b) => b.note).map((b) => { const c = find(b.ch); const n = c && c.notes.find((x) => x.id === b.note); return n ? [c, n] : null; }).filter(Boolean);
      body = ns.length ? ns.map(([c, n]) => `<div class="chn-card chn-frow" onclick="grpOpenNoteOf('${c.id}','${n.id}')"><span class="fi">${n.mediaId ? 'PDF' : '📄'}</span><div><b>${U(n.title)}</b><small>${U(c.name)}</small></div>${I('chev', 18)}</div>`).join('') : '<div class="chn-empty">नोट्स वाचताना 🔖 दाबून सेव्ह करा.</div>';
    } else {
      const ps = bookmarks.filter((b) => b.pid).map((b) => { const c = find(b.ch); const p = c && c.posts.find((x) => x.id === b.pid); return p ? [c, p] : null; }).filter(Boolean);
      body = ps.length ? ps.map(([c, p]) => `<div class="chn-mut chn-from" onclick="grpOpen('${c.id}')">${avatar(c, 22)} ${U(c.name)}</div>${postCard(c, p)}`).join('') : '<div class="chn-empty">पोस्टखाली "सेव्ह" दाबा — ती इथे दिसेल.</div>';
    }
    return `${topbar('माझा अभ्यास संग्रह', 'टिटवी ग्रुप्स', '')}
      <div class="chn-pad"><div class="chn-chips big">${tabs.map(([k, l]) => `<button class="${S.stab === k ? 'on' : ''}" onclick="grpSTab('${k}')">${l}</button>`).join('')}</div>${body}</div>`;
  }

  // ---------- १०. लीडरबोर्ड ----------
  function myPoints() { return getJ('titvi_grp_points', { pts: 0, days: [] }); }
  function addPoints(n) { const p = myPoints(); p.pts += n; const k = dayKey(); if (!p.days.includes(k)) p.days.push(k); p.days = p.days.slice(-90); try { localStorage.setItem('titvi_grp_points', JSON.stringify(p)); } catch (e) {} }
  function streak() { const p = myPoints(); let s = 0; const d = new Date(); if (!p.days.includes(dayKey(d))) d.setDate(d.getDate() - 1); while (p.days.includes(dayKey(d))) { s++; d.setDate(d.getDate() - 1); } return s; }
  function boardView() {
    const c = cur(); if (!c) return '';
    const st = streak(); const me = myPoints(); const myPts = c.myPts || 0; const today = me.days.includes(dayKey());
    const others = [['रोहित पाटील', 1450], ['स्नेहा देशमुख', 1320], ['अमित काळे', 1240], ['प्रिया पाटील', 1110], ['सतीश साळुंखे', 1050], ['स्वाती कुलकर्णी', 980], ['सागर शिंदे', 760], ['पूजा जाधव', 540]];
    const all = others.map(([n, p]) => ({ n, p })).concat([{ n: 'तुम्ही', p: myPts, me: true }]).sort((a, b) => b.p - a.p);
    const rank = all.findIndex((x) => x.me) + 1; const need = rank > 1 ? all[rank - 2].p - myPts + 1 : 0;
    const dots = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); dots.push(me.days.includes(dayKey(d))); }
    const badges = [];
    if (myPts >= 30) badges.push(['v', '🎖️ ' + (c.cat === 'शिक्षण' ? 'व्याकरण' : c.cat) + ' योद्धा']);
    if (me.pts >= 50) badges.push(['t', '⭐ क्विझ मास्टर']);
    if (st >= 3) badges.push(['y', '🏅 नियमित विद्यार्थी']);
    const [a, b, d3] = all;
    const pod = (x, n, cls) => `<div class="pd ${cls}"><div class="crown">${n === 1 ? '👑' : n === 2 ? '🥈' : '🥉'}</div><div class="pav ${x.me ? 'me' : ''}">${U(x.n.charAt(0))}<i>${MR(n)}</i></div><b>${U(x.n)}</b><small>${MR(x.p.toLocaleString('en-IN'))} गुण</small><div class="ped">${MR(n)}${n === 1 ? '<span>⭐</span>' : ''}</div></div>`;
    return `${topbar('लीडरबोर्ड आणि प्रगती', esc(c.name) + ' ' + ver(c), `<button class="chn-ib" onclick="grpShareBoard(${rank},${myPts})">${I('share')}</button><button class="chn-ib" onclick="grpToast('बरोबर उत्तर = १० गुण, प्रयत्न = २ गुण')">${I('trophy')}</button>`)}
      <div class="chn-pad has-sticky">
        <div class="chn-streak"><div class="top"><span class="fire">🔥</span><div><b>${MR(st)} दिवस</b><small>सलग स्ट्रीक (Daily Streak)</small></div>
          <div class="dots"><small>${today ? 'तुमची आजची क्विझ पूर्ण! 🔥' : 'आज एक क्विझ सोडवा'}</small><div>${dots.map((x, i) => `<i class="${x ? 'on' : ''} ${i === 6 ? 'last' : ''}">${x && i === 6 ? '✓' : ''}</i>`).join('')}</div></div></div>
          <div class="bd"><small>मिळवलेले बॅज (Badges)</small><div>${badges.length ? badges.map(([k, t]) => `<span class="bg ${k}">${t}</span>`).join('') : '<span class="bg">पहिली क्विझ सोडवून बॅज मिळवा</span>'}</div></div></div>
        <div class="chn-podium2">${pod(b, 2, 's')}${pod(a, 1, 'g')}${pod(d3, 3, 'b')}</div>
        <div class="chn-card chn-list">${all.slice(3).map((x, i) => `<div class="lr ${x.me ? 'me' : ''}"><span class="rk">${MR(i + 4)}</span><span class="pav sm">${U(x.n.charAt(0))}</span><b>${U(x.n)}</b><span>${MR(x.p.toLocaleString('en-IN'))} गुण ${i === 0 ? '🏅' : ''}</span></div>`).join('')}</div>
        <div class="chn-mut center">बाकी खेळाडू नमुना आहेत; सर्व्हर जोडल्यावर खरे सदस्य दिसतील.</div>
      </div>
      <div class="chn-myrank2"><small>तुमचा रँक: #${MR(rank)}</small><div><span class="pav me">तु</span><div class="nm"><b>तुम्ही</b><small>${U(c.name)}</small></div><div class="pt"><b>${MR(myPts)} गुण</b><small>${rank > 1 ? 'पुढील रँकसाठी +' + MR(need) + ' गुण हवेत' : 'तुम्ही पहिले आहात! 👑'}</small></div></div></div>`;
  }

  // ---------- ११. चर्चा / सदस्य / कॉलॅब ----------
  const SAMPLE_MEMBERS = [{ id: 'm1', name: 'रोहित पाटील', role: 'को-अ‍ॅडमिन' }, { id: 'm2', name: 'स्नेहा देशमुख', role: 'मॉडरेटर' }, { id: 'm3', name: 'अमित काळे', role: 'सदस्य' }, { id: 'm4', name: 'अज्ञात युजर #49', role: 'स्पॅम संशय', blocked: true }];
  function communityView() {
    const c = cur(); if (!c) return '';
    const tabs = [['qa', '💬 शंका / चर्चा'], ['members', '👥 सदस्य']].concat(c.mine ? [['collab', '🤝 कॉलॅब']] : []).concat([['cache', '💾 ऑफलाइन']]);
    if (!tabs.some((t) => t[0] === S.ctab)) S.ctab = 'qa';
    let body = '';
    if (S.ctab === 'qa') body = `<div class="chn-card"><b>प्रश्न / शंका विचारा</b><div class="chn-row2"><input id="qaIn" class="chn-in" style="margin:0;flex:1" placeholder="${c.cat === 'शिक्षण' ? 'तुमची शंका लिहा...' : 'तुमचा प्रश्न लिहा (किंमत, वेळ, माहिती...)'}" onkeydown="if(event.key==='Enter')grpAsk()"><button class="chn-grad" onclick="grpAsk()">पाठवा</button></div></div>
      ${c.qa.length ? c.qa.map((q) => `<div class="chn-card"><div class="chn-mut">${esc(q.by || 'तुम्ही')} • ${ago(q.time)}</div><div class="chn-text" style="margin:4px 0">${U(q.text)}</div>
        ${q.ans ? `<div class="chn-exp">✅ <b>अ‍ॅडमिन:</b> ${esc(q.ans)}</div>` : '<div class="chn-mut">⏳ अ‍ॅडमिन उत्तर प्रतीक्षेत</div>'}
        <div class="chn-row2"><button class="chn-btn ghost" onclick="grpQaUp('${q.id}')">👍 ${MR(q.up || 0)}</button>${c.mine ? `<button class="chn-btn ghost" onclick="grpQaAns('${q.id}')">✍️ ${q.ans ? 'उत्तर बदला' : 'उत्तर द्या'}</button>` : ''}<button class="chn-btn ghost" onclick="grpQaDel('${q.id}')">${I('trash', 15)}</button></div></div>`).join('') : '<div class="chn-empty">अजून कोणताही प्रश्न नाही.</div>'}`;
    else if (S.ctab === 'members') {
      c.members = c.members || JSON.parse(JSON.stringify(SAMPLE_MEMBERS));
      body = `<div class="chn-card"><div class="chn-mut">${fmt(c.followers)} सदस्य • काही सदस्य</div>${c.members.map((m) => `<div class="chn-mem"><span class="pav sm">${U(m.name.charAt(0))}</span><div><b>${U(m.name)}</b><small>${esc(m.role)}${m.blocked ? ' • 🚫 ब्लॉक' : ''}</small></div>
        ${c.mine ? `<button class="chn-btn ghost" onclick="grpRole('${m.id}')">भूमिका</button><button class="chn-btn ghost ${m.blocked ? '' : 'red'}" onclick="grpBlock('${m.id}')">${m.blocked ? 'अनब्लॉक' : 'ब्लॉक'}</button>` : ''}</div>`).join('')}</div>
        ${c.mine ? '<div class="chn-mut center">"भूमिका" दाबून सदस्य → मॉडरेटर → को-अ‍ॅडमिन बदला.</div>' : ''}<div class="chn-mut center">सर्व्हर जोडल्यावर खरे सदस्य दिसतील; आत्ता नमुना नावं.</div>`;
    } else if (S.ctab === 'collab') body = `<div class="chn-card"><b>संयुक्त घोषणा (Collab)</b><div class="chn-mut" style="margin-bottom:8px">दोन्ही ग्रुप्समध्ये एकच पोस्ट जाईल.</div>
        <select id="coCh" class="chn-in">${channels.filter((x) => x.id !== c.id).map((x) => `<option value="${x.id}">${U(x.name)}</option>`).join('')}</select>
        <textarea id="coT" class="chn-in" rows="2" placeholder="उदा. रविवारी दोन्ही ग्रुपच्या सदस्यांसाठी खास ऑफर / सराव चाचणी"></textarea><button class="chn-grad big" onclick="grpCollab()">🤝 कॉलॅब पोस्ट करा</button></div>`;
    else body = `<div class="chn-card"><b>💾 ऑफलाइन पॅक</b><div class="chn-mut" style="margin:4px 0 10px">नेट नसतानाही या ग्रुपच्या पोस्ट आणि नोट्स वाचता येतात.</div>
        <div class="chn-mem"><div style="flex:1"><b>${U(c.name)}</b><small>${MR(c.posts.length)} पोस्ट • ${MR(c.notes.length)} नोट्स • शेवटचं सिंक: ${c.synced ? when(c.synced) : 'अजून नाही'}</small></div><button class="chn-grad sm" onclick="grpSync()">सिंक करा</button></div></div>`;
    return `${topbar('चर्चा व सदस्य', esc(c.name))}<div class="chn-pad"><div class="chn-chips">${tabs.map(([k, l]) => `<button class="${S.ctab === k ? 'on' : ''}" onclick="grpCTab('${k}')">${l}</button>`).join('')}</div>${body}</div>`;
  }

  // ---------- रेंडर ----------
  const VIEWS = { directory, create: createView, feed, info: infoView, admin: adminView, advanced: advancedView, sched: () => schedView('sched'), drafts: () => schedView('drafts'), quiz: quizView, notes: notesList, note: noteView, study: studyView, board: boardView, community: communityView };
  function render(keepScroll) {
    const v = document.getElementById('mainView'); if (!v) return;
    const y = window.scrollY, vy = v.scrollTop;
    const c = cur();
    const full = S.view !== 'directory';
    v.innerHTML = `<div class="chn-wrap grp-wrap ${full ? 'full' : ''} ${c && c.safe.lite && full ? 'lite' : ''}" data-view="${S.view}">${(VIEWS[S.view] || directory)()}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    document.body.classList.toggle('chn-full', full);
    if (keepScroll) { window.scrollTo(0, y); v.scrollTop = vy; } else { window.scrollTo(0, 0); v.scrollTop = 0; }
  }
  window.renderGroupsModule = () => { stopSpeak(); closeNew(); S.view = 'directory'; S.stack = []; S.arch = false; S.find = false; S.q = ''; render(); };

  // ---------- नेव्हिगेशन ----------
  window.grpGo = (v) => { stopSpeak(); if (S.view !== v) S.stack.push(S.view); S.view = v; render(); };
  // सूचना केंद्रासाठी: फॉलो केलेल्या ग्रुप्समधील गेल्या ३ दिवसांच्या पोस्ट्स
  window.titviGroupNotifs = () => {
    const out = [], lim = Date.now() - 3 * 864e5;
    channels.filter((c) => !(SEED.has(c.id) && window.TitviCloud && window.TitviCloud.logged()) && c.following && !c.mine && !c.muted && !c.archived && c.safe.notif !== false).forEach((c) => {
      c.posts.filter((p) => (p.time || 0) > lim && !p.sched).slice(-2).forEach((p) => {
        const txt = p.type === 'quiz' ? '✅ नवीन क्विझ: ' + (p.question || '') : p.type === 'poll' ? '📊 मतदान: ' + (p.question || '') : p.type === 'product' ? '🛍️ ' + (p.title || '') + (p.price ? ' — ₹' + p.price : '') : p.type === 'rate' ? '📈 ' + (p.title || 'आजचे भाव') : (p.text || p.title || p.caption || 'नवीन पोस्ट');
        out.push({ id: 'grp:' + c.id + ':' + p.id, src: 'group', tab: 'groups', letter: (c.name || '?').trim().charAt(0), hue: hue(c.name), title: c.name, body: txt, t: p.time, go: `window.grpOpen('${c.id}')` });
      });
    });
    return out;
  };

  window.grpOpen = (id) => {
    stopSpeak(); const c = find(id); if (!c) return;
    S.stack.push(S.view); S.ch = id; S.view = 'feed'; S.tab = 'all';
    c.posts.forEach((p) => { if (!p.seen) { p.views = (p.views || 0) + 1; p.seen = true; bump(c, 'v'); } }); save(); render();
  };
  window.grpBack = () => {
    stopSpeak();
    if (S.view === 'create') draftCh = null;
    if (S.view === 'quiz') S.quiz = null;
    if (S.view === 'note') S.font = 0;
    let nv = S.stack.pop() || 'directory';
    while (nv === S.view && S.stack.length) nv = S.stack.pop();
    S.view = nv === S.view ? 'directory' : nv;
    render(); return true;
  };
  // पूर्ण पान न बदलता फक्त याद्या ताज्या करा (शोधताना कीबोर्ड बंद होत नाही)
  window.grpLists = () => { const v = document.querySelector('#mainView .grp-wrap[data-view="directory"]'); if (!v) return; const tmp = document.createElement('div'); tmp.innerHTML = directory(); ['#grpArch', '#cdGs', '#grpList'].forEach((k) => { const n = tmp.querySelector(k), o = v.querySelector(k); if (n && o) o.replaceWith(n); }); };
  window.grpSearch = (val) => { S.q = val; window.grpLists(); };
  window.grpFind = () => { S.find = !S.find; if (!S.find) S.q = ''; render(true); if (S.find) document.getElementById('grpQ')?.focus(); };
  window.grpArch = (on) => { S.arch = !!on; S.find = false; S.q = ''; render(); };

  // ---------- AI खालचं "नवीन ग्रुप" बटन ----------
  const closeNew = () => { const m = document.getElementById('grpNew'); if (m) { m.remove(); return true; } return false; };
  window.grpNewMenu = () => {
    if (closeNew()) return;
    const it = (fn, ic, t, sub) => `<button onclick="document.getElementById('grpNew').remove();${fn}"><span><img src="./img/ed/${ic}.svg" alt=""></span><i><b>${t}</b><small>${sub}</small></i></button>`;
    document.body.insertAdjacentHTML('beforeend', `<div id="grpNew" onclick="if(event.target===this)this.remove()"><div class="gn-box">${window.TitviMore ? it('TitviMore.groupNew()', 'c_pvt', 'खाजगी ग्रुप', 'घर, मित्र, काम: फक्त सदस्यांसाठी') : ''}${it("grpGo('create')", 'c_topic', 'विषयाचा ग्रुप', 'शिक्षण, व्यवसाय, शेती, बातम्या')}</div></div>`);
  };

  // ---------- ग्रुपवर बोट दाबून ठेवल्यावर पर्याय ----------
  const shut = () => { const m = document.getElementById('crSheet'); if (m) m.remove(); };
  window.grpRowMenu = (id) => {
    const c = find(id); if (!c) return; shut();
    const A = (a) => `grpRowAct('${id}','${a}')`;
    const q = (ic, t, a, on) => `<button class="cr-q${on ? ' on' : ''}" onclick="${A(a)}"><span><img src="./img/${ic}.webp" alt="" /></span><small>${t}</small></button>`;
    const row2 = (ic, t, a, cls = '') => `<button class="cr-row ${cls}" onclick="${A(a)}"><img src="./img/${ic}.webp" alt="" /><span>${t}</span></button>`;
    document.body.insertAdjacentHTML('beforeend', `<div class="cr-bg" id="crSheet" onclick="if(event.target===this)this.remove()"><div class="cr-sheet"><i class="cr-grab"></i>
      <div class="cr-head">${avatar(c, 40)}<b>${U(c.name)}</b></div>
      <div class="cr-qs four">${q('vd/g_pin', c.top ? 'पिन काढा' : 'पिन', 'pin', c.top)}${q('nw/n_archive', c.archived ? 'बाहेर काढा' : 'आर्काइव', 'arch', c.archived)}${q('cl/cl_bell', c.muted ? 'आवाज चालू' : 'म्यूट', 'mute', c.muted)}${q('rl/rl_share', 'शेअर', 'share')}</div>
      <div class="cr-list">${row2('cl/cl_group', 'ग्रुपची माहिती', 'info')}${row2('rl/rl_link', 'लिंक कॉपी करा', 'link')}${c.mine ? row2('rl/rl_pencil', 'ग्रुप सांभाळा (ॲडमिन)', 'admin') : row2('rl/rl_flag', 'तक्रार करा', 'report')}${c.mine ? row2('rl/rl_trash', 'ग्रुप काढून टाका', 'del', 'danger') : c.following ? row2('cl/cl_block', 'ग्रुप सोडा', 'leave', 'danger') : row2('cl/cl_adduser', 'ग्रुप जॉईन करा', 'leave')}</div>
    </div></div>`);
  };
  window.grpRowAct = (id, a) => {
    const c = find(id); shut(); if (!c) return; S.ch = id;
    if (a === 'pin') { if (!c.top && channels.filter((x) => x.top).length >= 3) { alert('जास्तीत जास्त ३ ग्रुप पिन करता येतात'); return; } c.top = !c.top; if (c.top) c.archived = false; toast(c.top ? '📌 ग्रुप सगळ्यात वर ठेवला' : 'पिन काढली'); }
    else if (a === 'arch') { c.archived = !c.archived; if (c.archived) c.top = false; toast(c.archived ? '📦 आर्काइव केला: वर "आर्काइव केलेले" मध्ये दिसेल' : 'ग्रुप पुन्हा यादीत आला'); }
    else if (a === 'mute') return grpMute();
    else if (a === 'share') return grpShareCh();
    else if (a === 'link') return grpCopyLink();
    else if (a === 'info' || a === 'admin') return grpGo(a);
    else if (a === 'report') return grpReport();
    else if (a === 'del') return grpDeleteCh();
    else if (a === 'leave') { if (c.following && !confirm(`"${c.name}" ग्रुप सोडायचा?`)) return; return grpFollow(null, id); }
    save(); render(true);
  };
  window.grpCat = (k) => { S.cat = k; render(true); };
  window.grpTab = (k) => { S.tab = k; render(true); };
  window.grpATab = (k) => { S.atab = k; render(true); };
  window.grpSTab = (k) => { S.stab = k; S.retry = null; render(true); };
  window.grpCTab = (k) => { S.ctab = k; render(true); };
  window.grpToast = toast;

  // ---------- ग्रुप तयार करणे ----------
  window.grpDraft = (k, v, re) => { draftCh = draftCh || {}; draftCh[k] = v; if (re) render(true); };
  async function pickImage(input) {
    const f = input.files && input.files[0]; input.value = '';
    if (!f || !window.TitviMedia) return null;
    const blob = await new Promise((res) => { const img = new Image(); const u = URL.createObjectURL(f); img.onload = () => { const z = 1024, cv = document.createElement('canvas'); const k = Math.min(1, z / Math.max(img.width, img.height)); cv.width = img.width * k; cv.height = img.height * k; cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u); cv.toBlob((b) => res(b || f), 'image/jpeg', .86); }; img.onerror = () => res(f); img.src = u; });
    return window.TitviMedia.put(blob);
  }
  window.grpLogoPick = async (input, existing) => {
    const id = await pickImage(input); if (!id) return;
    if (existing) { const c = cur(); c.logo = id; save(); toast('लोगो बदलला ✓'); } else { draftCh.logo = id; }
    render(true);
  };
  window.grpCreate = () => {
    const d = draftCh || {}; const name = (d.name || '').trim(); const desc = (d.desc || '').trim();
    if (!name) { alert('ग्रुपचे नाव लिहा'); return; }
    if (!desc) { alert('ग्रुपची माहिती लिहा'); return; }
    if (channels.some((c) => c.name.trim() === name)) { alert('या नावाचा ग्रुप आधीच आहे.'); return; }
    const handle = (name.replace(/[^a-z0-9]/gi, '').toLowerCase() || 'ch') + '_' + Math.random().toString(36).slice(2, 6);
    const c = norm({ id: 'c' + Date.now(), name, desc, cat: d.cat || 'इतर', privacy: d.privacy || 'public', logo: d.logo || null, contact: (d.contact || '').replace(/[^0-9+]/g, ''), handle, followers: 1, verified: false, following: true, mine: true, pinned: '', posts: [], notes: [], founded: Date.now() });
    channels.unshift(c); save(); draftCh = null;
    S.stack = ['directory']; S.ch = c.id; S.view = 'feed'; S.tab = 'all'; render();
    toast('🎉 ग्रुप तयार झाला!');
  };

  // ---------- फॉलो, रिअ‍ॅक्शन, बुकमार्क, शेअर ----------
  window.grpFollow = (e, id) => {
    if (e) e.stopPropagation(); const c = find(id); if (!c) return;
    if (!c.following && c.safe.approval && !c.mine) { c.requested = !c.requested; save(); toast(c.requested ? 'जॉईन विनंती पाठवली — अ‍ॅडमिन मंजूर करतील' : 'विनंती रद्द'); render(true); return; }
    if (c.following && S.view === 'info' && !confirm(`"${c.name}" ग्रुप सोडायचा?`)) return;
    c.following = !c.following; c.followers += c.following ? 1 : -1; if (c.following) bump(c, 'f');
    save(); render(true); toast(c.following ? 'जॉईन केले ✓' : 'ग्रुप सोडला');
  };
  window.grpReact = (cid, pid, e) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (!p) return; p.react = p.react || {};
    if (p.my) p.react[p.my] = Math.max(0, (p.react[p.my] || 0) - 1);
    p.my = p.my === e ? null : e; if (p.my) p.react[e] = (p.react[e] || 0) + 1;
    save(); render(true);
  };
  window.grpBm = (cid, pid) => {
    const i = bookmarks.findIndex((b) => b.ch === cid && b.pid === pid);
    if (i >= 0) bookmarks.splice(i, 1); else bookmarks.unshift({ ch: cid, pid, time: Date.now() });
    saveBm(); render(true); toast(i >= 0 ? 'सेव्हमधून काढलं' : 'सेव्ह केलं — "माझा संग्रह" मध्ये पाहा');
  };
  async function shareText(txt) {
    try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { return; }
    try { await navigator.clipboard.writeText(txt); toast('कॉपी झालं — कुठेही पेस्ट करा'); } catch (e) { prompt('कॉपी करा:', txt); }
  }
  window.grpShare = (cid, pid) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (!p) return;
    if (c.safe.lock && !c.mine) { alert('🔒 या ग्रुपने फॉरवर्ड बंद केलं आहे.'); return; }
    c.shares = (c.shares || 0) + 1; bump(c, 's'); save();
    const body = p.type === 'quiz' || p.type === 'poll' ? `${p.type === 'quiz' ? '✅' : '📊'} ${p.question}\n${p.options.map((o, i) => `${i + 1}) ${o}`).join('\n')}`
      : p.type === 'product' ? `🛍️ ${p.title} — ₹${p.price}\n${p.desc || ''}` : p.type === 'rate' ? `📈 ${p.title}\n${p.rows.map((r) => `${r[0]}: ₹${r[1]}`).join('\n')}` : p.text;
    shareText(`${body}\n— ${c.name} (टिटवी: titvi.app/${c.handle})`);
  };
  function chLink(c) { const exp = c.safe.expiry; return `https://titvi.app/${c.handle}${c.privacy === 'private' && exp !== 'never' ? '?exp=' + (Date.now() + (exp === '24h' ? 864e5 : 6048e5)) : ''}`; }
  window.grpShareCh = () => { const c = cur(); shareText(`टिटवीवर "${c.name}" ग्रुप जॉईन करा 👉 ${chLink(c)}`); };
  window.grpCopyLink = async () => { const c = cur(); try { await navigator.clipboard.writeText(chLink(c)); toast('लिंक कॉपी झाली ✓'); } catch (e) { prompt('कॉपी करा:', chLink(c)); } };
  window.grpShareBoard = (rank, pts) => { const c = cur(); shareText(`🏆 "${c.name}" ग्रुपच्या लीडरबोर्डवर माझा रँक #${rank} (${pts} गुण)! तुम्हीही टिटवीवर क्विझ सोडवा.`); };
  window.grpMute = () => { const c = cur(); c.muted = !c.muted; save(); render(true); toast(c.muted ? '🔕 म्यूट केलं' : '🔔 सूचना चालू'); };
  window.grpReport = () => { const r = prompt('काय चुकीचं आहे? (स्पॅम, फसवणूक, खोटी माहिती, अपमानास्पद…)'); if (r) toast('रिपोर्ट नोंदवला. धन्यवाद.'); };
  window.grpInfoMenu = () => { const c = cur(); const a = prompt(`निवडा:\n1 = लिंक कॉपी\n2 = शेअर\n3 = तक्रार${c.mine ? '\n4 = अ‍ॅडमिन पॅनल' : ''}`); if (a === '1') grpCopyLink(); else if (a === '2') grpShareCh(); else if (a === '3') grpReport(); else if (a === '4' && c.mine) grpGo('admin'); };
  window.grpReactPick = () => {
    const c = cur(); const all = ['👍', '❤️', '🔥', '💯', '😂', '😮', '🙏', '👏'];
    const t = prompt('कोणत्या प्रतिक्रिया चालू ठेवायच्या? (रिकामं ठेवलं तर बंद)\nउपलब्ध: ' + all.join(' '), (c.safe.reactions || []).join(' '));
    if (t == null) return; c.safe.reactions = [...new Set(t.split(/\s+/).filter((x) => all.includes(x)))].slice(0, 6); save(); render(true);
  };
  window.grpEditPin = () => { const c = cur(); const t = prompt('पिन संदेश (रिकामा = काढा):', c.pinned || ''); if (t == null) return; c.pinned = t.trim(); save(); render(true); toast('पिन संदेश जतन ✓'); };
  window.grpDelPost = (cid, pid) => { const c = find(cid); if (!c || !confirm('ही पोस्ट काढायची?')) return; c.posts = c.posts.filter((p) => p.id !== pid); save(); render(true); };
  window.grpDeleteCh = () => { const c = cur(); if (!confirm(`"${c.name}" ग्रुप कायमचा काढायचा? हे परत येणार नाही.`)) return; channels = channels.filter((x) => x !== c); save(); S.stack = []; S.view = 'directory'; S.ch = null; render(); toast('ग्रुप काढला'); };

  // ---------- क्विझ / पोल उत्तरं ----------
  function answer(c, p, i) {
    if (p.selected != null) return;
    p.selected = i; if (i >= 0) p.votes[i] = (p.votes[i] || 0) + 1;
    const pts = i === p.correct ? 10 : 2; c.myPts = (c.myPts || 0) + pts; addPoints(pts); bump(c, 'a');
    if (i !== p.correct && !mistakes.some((m) => m.id === p.id)) { mistakes.unshift({ id: p.id, ch: c.id, chName: c.name, tag: p.tag, question: p.question, options: p.options, correct: p.correct, picked: i, explanation: p.explanation || '', time: Date.now(), state: 'new' }); saveMiss(); }
    try { navigator.vibrate && navigator.vibrate(i === p.correct ? 30 : [40, 60, 40]); } catch (e) {}
    save(); render(true);
  }
  window.grpStartQuiz = (cid, pid) => {
    const c = find(cid); const p = c.posts.find((x) => x.id === pid); timers[pid] = Date.now() + p.timer * 1000; render(true);
    const h = setInterval(() => {
      const el = document.getElementById('tmr_' + pid); const left = Math.ceil((timers[pid] - Date.now()) / 1000);
      if (p.selected != null) { clearInterval(h); return; }
      if (left <= 0) { clearInterval(h); answer(c, p, -1); return; }
      if (el) el.textContent = '⏱ ' + MR(left) + ' सेकंद';
    }, 250);
  };
  window.grpAnswer = (cid, pid, i) => { const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (p) answer(c, p, i); };
  window.grpPoll = (cid, pid, i) => {
    const c = find(cid); const p = c.posts.find((x) => x.id === pid); if (!p || (p.mine && p.mine.length)) return;
    if (p.multi) { p._pick = p._pick || []; const k = p._pick.indexOf(i); if (k >= 0) p._pick.splice(k, 1); else p._pick.push(i); render(true); return; }
    p.mine = [i]; p.votes[i]++; bump(c, 'a'); save(); render(true);
  };
  window.grpPollSubmit = (cid, pid) => { const c = find(cid); const p = c.posts.find((x) => x.id === pid); if (!p._pick || !p._pick.length) { toast('किमान एक पर्याय निवडा'); return; } p.mine = p._pick.slice(); p.mine.forEach((i) => p.votes[i]++); delete p._pick; bump(c, 'a'); save(); render(true); };

  // ---------- अभ्यास संग्रह ----------
  window.grpRetryOpen = (k) => { S.retry = k; S.exp = null; render(true); };
  window.grpRetry = (k, i) => {
    const m = mistakes[k]; if (!m) return; S.retry = null;
    if (i === m.correct) { m.state = 'ok'; addPoints(5); toast('🎉 बरोबर! हा प्रश्न सुधारला (+५ गुण)'); } else { m.state = 'again'; m.picked = i; toast('❌ पुन्हा चुकलं — स्पष्टीकरण वाचा'); }
    m.time = Date.now(); saveMiss(); render(true);
  };
  window.grpExp = (k) => { S.exp = S.exp === k ? null : k; render(true); };
  window.grpMissDel = (k) => { mistakes.splice(k, 1); saveMiss(); render(true); };

  // ---------- नवीन पोस्ट ----------
  function sheet(title, html, onOk, okText) {
    closeSheet();
    const d = document.createElement('div'); d.id = 'grpSheet'; d.className = 'chn-sheet';
    d.innerHTML = `<div class="chn-modal" onclick="event.stopPropagation()"><div class="att-handle"></div><div class="chn-mhead"><b>${title}</b><button class="chn-ib sm" onclick="grpCloseSheet()">${I('x', 18)}</button></div>${html}${onOk ? `<button class="chn-grad big" id="grpOk">${okText}</button>` : ''}</div>`;
    d.addEventListener('click', closeSheet); document.body.appendChild(d);
    if (onOk) d.querySelector('#grpOk').onclick = async () => { const r = await onOk(d); if (r !== false) closeSheet(); };
  }
  function closeSheet() { const s = document.getElementById('grpSheet'); if (s) s.remove(); }
  window.grpCloseSheet = closeSheet;
  const val = (d, id) => ((d.querySelector('#' + id) || {}).value || '').trim();
  function publish(c, post) { c.posts.unshift(Object.assign({ id: 'p' + Date.now() + Math.random().toString(36).slice(2, 5), views: 0, react: R(), time: Date.now() }, post)); save(); }

  window.grpNewPost = () => {
    const c = cur(); const pref = catOf(c)[2]; const order = [...pref, ...Object.keys(PT).filter((k) => !pref.includes(k))];
    sheet('काय पोस्ट करायचं?', `<div class="chn-ptypes">${order.map((k) => `<button onclick="grpCloseSheet();grpPostType('${k}')"><span>${PT[k][0]}</span><b>${PT[k][1]}</b><small>${PT[k][2]}</small></button>`).join('')}</div>`);
  };
  let pendingImg = null;
  window.grpPostImg = async (input) => { pendingImg = await pickImage(input); const l = document.getElementById('pImgL'); if (l) l.textContent = pendingImg ? '✓ फोटो जोडला' : 'फोटो जोडा'; };
  window.grpPostType = (k) => {
    const c = cur(); pendingImg = null;
    const imgBtn = `<label class="chn-btn ghost">${I('camera', 16)} <span id="pImgL">फोटो जोडा</span><input type="file" accept="image/*" hidden onchange="grpPostImg(this)"></label>`;
    if (k === 'quiz' || k === 'poll') { grpQuizNew(k); return; }
    if (k === 'note') { grpGo('notes'); return; }
    if (k === 'alert') { grpAlertNew(); return; }
    if (k === 'text') sheet('नवीन पोस्ट', `<textarea id="pT" class="chn-in" rows="5" placeholder="तुमच्या सदस्यांसाठी लिहा... (लिंकही टाकू शकता)"></textarea>${imgBtn}`, (d) => {
      const t = val(d, 'pT'); if (!t && !pendingImg) { alert('काहीतरी लिहा किंवा फोटो जोडा'); return false; }
      publish(c, { type: 'text', text: t, mediaId: pendingImg }); S.tab = 'all'; render(); toast('पोस्ट झाली ✓'); }, 'पोस्ट करा');
    if (k === 'product') sheet(c.cat === 'व्यवसाय' ? 'सेवा / ऑफर' : 'उत्पादन / ऑफर', `${imgBtn}
      <label class="chn-fl">नाव</label><input id="pN" class="chn-in" maxlength="60" placeholder="उदा. पैठणी साडी / सोलर बसवणे">
      <div class="chn-row2"><div style="flex:1"><label class="chn-fl">किंमत (₹)</label><input id="pP" class="chn-in" type="number" inputmode="numeric" placeholder="4500"></div><div style="flex:1"><label class="chn-fl">मूळ किंमत (ऐच्छिक)</label><input id="pM" class="chn-in" type="number" inputmode="numeric" placeholder="5500"></div></div>
      <label class="chn-fl">माहिती</label><textarea id="pD" class="chn-in" rows="2" placeholder="रंग, साईज, डिलिव्हरी..."></textarea>
      <label class="chn-fl">संपर्क नंबर</label><input id="pC" class="chn-in" type="tel" value="${esc(c.contact || '')}" placeholder="98xxxxxxxx">`, (d) => {
      const n = val(d, 'pN'), pr = val(d, 'pP'); if (!n || !pr) { alert('नाव आणि किंमत लिहा'); return false; }
      const tel = val(d, 'pC'); if (tel && !c.contact) c.contact = tel;
      publish(c, { type: 'product', title: n, price: pr, mrp: val(d, 'pM'), desc: val(d, 'pD'), contact: tel, mediaId: pendingImg }); S.tab = 'all'; render(); toast('ऑफर पोस्ट झाली ✓'); }, 'पोस्ट करा');
    if (k === 'rate') sheet('बाजारभाव / दरपत्रक', `<label class="chn-fl">शीर्षक</label><input id="rT" class="chn-in" placeholder="उदा. आजचे बाजारभाव — जळगाव">
      <label class="chn-fl">एकक</label><input id="rU" class="chn-in" value="₹/क्विंटल">
      <label class="chn-fl">दर — प्रत्येक ओळीत: वस्तू, दर, बदल</label><textarea id="rR" class="chn-in" rows="5" placeholder="कापूस, 7200, +150&#10;सोयाबीन, 4650, -40&#10;तूर, 9800, +200"></textarea>`, (d) => {
      const rows = val(d, 'rR').split('\n').map((l) => l.split(/[,，]/).map((x) => x.trim())).filter((r) => r[0] && r[1]).map((r) => [r[0], r[1].replace(/[^0-9.]/g, ''), (r[2] || '0').replace(/[^0-9.+-]/g, '')]);
      if (!val(d, 'rT') || !rows.length) { alert('शीर्षक आणि किमान एक दर लिहा (उदा. कापूस, 7200, +150)'); return false; }
      publish(c, { type: 'rate', title: val(d, 'rT'), unit: val(d, 'rU'), rows }); S.tab = 'all'; render(); toast('दरपत्रक पोस्ट झालं ✓'); }, 'पोस्ट करा');
  };
  window.grpAlertNew = () => {
    const c = cur(); const on = c.alert && c.alert.until > Date.now();
    sheet('⚡ फ्लॅश अलर्ट', `<div class="chn-mut" style="margin-bottom:8px">फीडच्या सर्वात वर ठराविक वेळेसाठी दिसेल.</div><textarea id="fT" class="chn-in" rows="3" maxlength="140" placeholder="उदा. आज संध्याकाळी ६ पर्यंत सर्व साड्यांवर २०% सूट!">${esc(on ? c.alert.text : '')}</textarea>
      <label class="chn-fl">किती वेळ दिसावा?</label><select id="fD" class="chn-in"><option value="1">१ तास</option><option value="6">६ तास</option><option value="24" selected>२४ तास</option><option value="72">३ दिवस</option></select>
      ${on ? '<button class="chn-btn ghost red" onclick="grpAlertStop()">चालू अलर्ट बंद करा</button>' : ''}`, (d) => {
      const t = val(d, 'fT'); if (!t) { alert('अलर्टचा मजकूर लिहा'); return false; }
      c.alert = { text: t, until: Date.now() + (+val(d, 'fD') || 24) * 36e5 }; save(); render(true); toast('⚡ अलर्ट चालू झाला'); }, 'अलर्ट पाठवा');
  };
  window.grpAlertStop = () => { const c = cur(); c.alert = null; save(); closeSheet(); render(true); toast('अलर्ट बंद केला'); };

  // ---------- क्विझ संपादक ----------
  window.grpQuizNew = (mode) => { S.quiz = { mode: mode === 'poll' ? 'poll' : 'quiz', q: '', tag: '', opts: mode === 'poll' ? ['', ''] : ['', '', '', ''], correct: 0, anon: true, exp: '', showExp: false, timer: 0, multi: false }; S.stack.push(S.view); S.view = 'quiz'; render(); };
  window.grpQz = (k, v, re) => { S.quiz[k] = v; if (re) render(true); };
  window.grpQzOpt = (i, v) => { S.quiz.opts[i] = v; };
  window.grpQzAdd = () => { S.quiz.opts.push(''); render(true); };
  window.grpQzDel = (i) => { const z = S.quiz; z.opts.splice(i, 1); if (z.correct >= z.opts.length) z.correct = 0; else if (z.correct > i) z.correct--; render(true); };
  function quizPost() {
    const z = S.quiz; const q = z.q.trim(); const filled = z.opts.map((o) => o.trim());
    if (!q) { alert('प्रश्न लिहा'); return null; }
    if (filled.filter(Boolean).length < 2) { alert('किमान २ पर्याय लिहा'); return null; }
    if (z.mode === 'quiz' && !filled[z.correct]) { alert('बरोबर उत्तर म्हणून टिक केलेला पर्याय रिकामा आहे'); return null; }
    const keep = filled.map((o, i) => [o, i]).filter((x) => x[0]);
    const opts = keep.map((x) => x[0]);
    if (z.mode === 'quiz') return { type: 'quiz', tag: z.tag.trim() || 'सराव', question: q, options: opts, correct: keep.findIndex((x) => x[1] === z.correct), votes: opts.map(() => 0), explanation: z.exp.trim(), timer: z.timer, anon: z.anon };
    return { type: 'poll', question: q, tag: z.tag.trim(), options: opts, votes: opts.map(() => 0), multi: z.multi, anon: z.anon };
  }
  window.grpQuizPost = () => { const p = quizPost(); if (!p) return; publish(cur(), p); S.quiz = null; S.stack = S.stack.filter((v) => v !== 'quiz' && v !== 'feed'); S.view = 'feed'; S.tab = 'all'; render(); toast(p.type === 'quiz' ? 'क्विझ पोस्ट झाली ✓' : 'पोल पोस्ट झाला ✓'); };
  window.grpQuizDraft = () => { const p = quizPost(); if (!p) return; cur().drafts.unshift({ id: 'd' + Date.now(), post: p }); save(); grpBack(); toast('ड्राफ्टमध्ये सेव्ह झालं ✓'); };

  // ---------- शेड्यूल / ड्राफ्ट ----------
  window.grpSched = (draft) => {
    const c = cur(); const v = document.getElementById('mainView'); const t = (v.querySelector('#sT').value || '').trim();
    if (!t) { alert('कृपया मजकूर लिहा.'); return; }
    if (draft) { c.drafts.unshift({ id: 'd' + Date.now(), text: t }); save(); render(true); toast('ड्राफ्ट सेव्ह झाला ✓'); return; }
    const at = new Date(v.querySelector('#sW').value).getTime();
    if (!at || at <= Date.now()) { alert('पुढची वेळ निवडा.'); return; }
    c.sched.unshift({ id: 's' + Date.now(), text: t, at }); c.sched.sort((a, b) => a.at - b.at); save(); render(true); toast('शेड्यूल झाली ✓');
  };
  window.grpSchedNow = (kind, id) => { const c = cur(); const k = kind === 'drafts' ? 'drafts' : 'sched'; const it = c[k].find((x) => x.id === id); if (!it) return; publish(c, it.post || { type: 'text', text: it.text }); c[k] = c[k].filter((x) => x !== it); save(); render(true); toast('पोस्ट झाली ✓'); };
  window.grpSchedDel = (kind, id) => { const c = cur(); const k = kind === 'drafts' ? 'drafts' : 'sched'; c[k] = c[k].filter((x) => x.id !== id); save(); render(true); };
  function deliver() {
    let ch = false;
    channels.forEach((c) => (c.sched || []).slice().forEach((it) => { if (it.at <= Date.now()) { c.posts.unshift({ id: 'p' + Date.now() + Math.random().toString(36).slice(2, 5), type: 'text', text: it.text, views: 0, react: R(), time: it.at }); c.sched = c.sched.filter((x) => x !== it); ch = true; } }));
    if (ch) { save(); const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName); if (document.querySelector('#mainView .grp-wrap') && !typing) render(true); }
  }
  deliver(); setInterval(deliver, 30000);

  // ---------- प्रगत सेटिंग्ज कृती ----------
  window.grpSafe = (k) => { const s = cur().safe; if (k === 'membersVisible') s.membersVisible = s.membersVisible === 'all' ? 'admin' : 'all'; else s[k] = !s[k]; save(); render(true); };
  window.grpExpiry = () => { const s = cur().safe; s.expiry = s.expiry === '24h' ? '7d' : s.expiry === '7d' ? 'never' : '24h'; save(); render(true); };
  window.grpFont = (v) => { const s = cur().safe; s.font = +v; const l = document.getElementById('fsLbl'); if (l) l.textContent = (v <= 14 ? 'लहान' : v >= 19 ? 'मोठा' : 'मध्यम') + ' (' + MR(v) + 'px)'; save(); };
  window.grpTogglePrivacy = () => { const c = cur(); c.privacy = c.privacy === 'private' ? 'public' : 'private'; save(); render(true); };
  window.grpSaveAdv = () => {
    const c = cur(); const v = document.getElementById('mainView');
    const n = v.querySelector('#aN').value.trim(); if (!n) { alert('नाव रिकामं ठेवू नका'); return; }
    c.name = n; c.desc = v.querySelector('#aD').value.trim() || c.desc; c.cat = v.querySelector('#aC').value; c.contact = v.querySelector('#aT').value.replace(/[^0-9+]/g, '');
    save(); toast('बदल सेव्ह झाले ✓'); grpBack();
  };

  // ---------- चर्चा कृती ----------
  window.grpAsk = () => { const c = cur(); const inp = document.getElementById('qaIn'); const t = (inp && inp.value || '').trim(); if (!t) return; c.qa.unshift({ id: 'a' + Date.now(), text: t, time: Date.now(), up: 0 }); save(); render(true); };
  window.grpQaUp = (id) => { const q = cur().qa.find((x) => x.id === id); if (!q) return; q.upd = !q.upd; q.up = (q.up || 0) + (q.upd ? 1 : -1); save(); render(true); };
  window.grpQaAns = (id) => { const q = cur().qa.find((x) => x.id === id); if (!q) return; const a = prompt('उत्तर लिहा:', q.ans || ''); if (a == null) return; q.ans = a.trim(); save(); render(true); };
  window.grpQaDel = (id) => { const c = cur(); c.qa = c.qa.filter((x) => x.id !== id); save(); render(true); };
  window.grpBlock = (id) => { const m = (cur().members || []).find((x) => x.id === id); if (!m) return; m.blocked = !m.blocked; save(); render(true); };
  window.grpRole = (id) => { const m = (cur().members || []).find((x) => x.id === id); if (!m) return; const r = ['सदस्य', 'मॉडरेटर', 'को-अ‍ॅडमिन']; m.role = r[(r.indexOf(m.role) + 1) % r.length]; save(); render(true); toast(m.name + ' → ' + m.role); };
  window.grpCollab = () => {
    const c = cur(); const v = document.getElementById('mainView'); const o = find(v.querySelector('#coCh').value); const t = (v.querySelector('#coT').value || '').trim();
    if (!o || !t) { alert('ग्रुप निवडा आणि घोषणा लिहा.'); return; }
    [c, o].forEach((x) => publish(x, { type: 'text', text: `🤝 ${c.name} × ${o.name}\n📌 ${t}` })); render(true); toast('दोन्ही ग्रुप्समध्ये पोस्ट झाली ✓');
  };
  window.grpSync = () => { const c = cur(); c.synced = Date.now(); save(); render(true); toast('ऑफलाइन पॅक अपडेट झाला ✓'); };

  // ---------- नोट्स कृती ----------
  window.grpOpenNote = (nid) => {
    const c = cur(); const n = c.notes.find((x) => x.id === nid); if (!n) return;
    if (n.mediaId) { window.libReturn = () => render(true); if (window.libOpenMedia) window.libOpenMedia(n.mediaId, n.title + '.pdf', n.mime || 'application/pdf'); return; }
    stopSpeak(); S.stack.push(S.view); S.note = nid; S.page = 0; S.view = 'note'; render();
  };
  window.grpOpenNoteOf = (cid, nid) => { S.ch = cid; grpOpenNote(nid); };
  window.grpNoteNew = () => sheet('नवीन नोट्स', `<label class="chn-fl">शीर्षक</label><input id="nT" class="chn-in" placeholder="उदा. प्रकरण १: संधी / आजची बाजार माहिती">
    <label class="chn-fl">मजकूर</label><textarea id="nB" class="chn-in" rows="8" placeholder="टीप: '१. शीर्षक: माहिती' अशी ओळ = नवीन भाग; '- ' ने सुरू = मुद्दा"></textarea>`, (d) => {
    const t = val(d, 'nT'), b = val(d, 'nB'); if (!t || !b) { alert('शीर्षक आणि मजकूर लिहा'); return false; }
    const c = cur(); c.notes.unshift({ id: 'n' + Date.now(), title: t, body: b, time: Date.now(), size: b.length * 3 }); save(); render(true); toast('नोट्स जतन ✓'); }, 'जतन करा');
  window.grpPdfPick = async (input) => {
    const f = input.files && input.files[0]; input.value = ''; if (!f) return;
    if (f.size > 25 * 1048576) { alert('PDF २५ MB पेक्षा लहान हवी.'); return; }
    const id = await window.TitviMedia.put(f); const c = cur();
    c.notes.unshift({ id: 'n' + Date.now(), title: f.name.replace(/\.pdf$/i, ''), mediaId: id, mime: f.type || 'application/pdf', size: f.size, time: Date.now() }); save(); render(true); toast('PDF जोडली ✓');
  };
  window.grpBmNote = () => { const c = cur(); const i = bookmarks.findIndex((b) => b.ch === c.id && b.note === S.note); if (i >= 0) bookmarks.splice(i, 1); else bookmarks.unshift({ ch: c.id, note: S.note, time: Date.now() }); saveBm(); render(true); toast(i >= 0 ? 'बुकमार्क काढला' : '🔖 सेव्ह केलं — "माझा संग्रह" मध्ये'); };
  window.grpNoteMenu = () => { const c = cur(); const n = c.notes.find((x) => x.id === S.note); const a = prompt(`निवडा:\n1 = शेअर करा${c.mine ? '\n2 = नोट्स काढा' : ''}`); if (a === '1') { if (c.safe.lock && !c.mine) { alert('🔒 फॉरवर्ड बंद आहे.'); return; } shareText(`📄 ${n.title}\n\n${n.body}\n— ${c.name} (टिटवी)`); } else if (a === '2' && c.mine && confirm('या नोट्स काढायच्या?')) { c.notes = c.notes.filter((x) => x !== n); save(); grpBack(); } };
  window.grpFontStep = () => { const c = cur(); const f = S.font || c.safe.font || 16; S.font = f >= 21 ? 14 : f + 2; render(true); };
  window.grpPage = (d, wrap) => { const n = cur().notes.find((x) => x.id === S.note); const L = pagesOf(n).length; let p = S.page + d; if (wrap && p >= L) p = 0; if (p < 0 || p >= L || p === S.page) return; stopSpeak(); S.page = p; render(); };
  window.grpSummary = () => {
    const c = cur(); const n = c.notes.find((x) => x.id === S.note); const box = document.getElementById('grpSum'); if (!n || !box) return;
    if (box.innerHTML) { box.innerHTML = ''; return; }
    const pts = (n.body || '').split(/\n+/).map((l) => l.trim().replace(/^[-•*]\s*/, '')).filter(Boolean).map((l) => { const parts = l.split(':'); const first = (parts.slice(1).join(':') || parts[0]).split(/[.।]/)[0].trim(); return parts.length > 1 ? `<li><b>${esc(parts[0].replace(/^[०-९0-9]+[.)]\s*/, ''))}:</b> ${esc(first)}</li>` : `<li>${esc(first)}</li>`; });
    box.innerHTML = `<div class="chn-card chn-sum"><b>✨ महत्त्वाचे मुद्दे</b><ul>${pts.join('')}</ul></div>`;
  };
  let speaking = false, spokenFrac = 0;
  function stopSpeak() { try { if (speaking) speechSynthesis.cancel(); } catch (e) {} speaking = false; spokenFrac = 0; }
  window.grpSpeak = () => {
    if (speaking) { stopSpeak(); render(true); return; }
    const c = cur(); const n = c.notes.find((x) => x.id === S.note); if (!n) return;
    if (!('speechSynthesis' in window)) { alert('या फोनमध्ये वाचून दाखवण्याची सोय नाही.'); return; }
    const text = (S.page === 0 ? n.title + '. ' : '') + pagesOf(n)[S.page].map((l) => l.replace(/^[-•*]\s*/, '')).join('. ');
    const u = new SpeechSynthesisUtterance(text);
    const vs = speechSynthesis.getVoices(); const v = vs.find((x) => /^mr/i.test(x.lang)) || vs.find((x) => /^hi/i.test(x.lang));
    if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; u.rate = S.speed; u.volume = S.mute ? 0 : 1;
    u.onboundary = (e) => { spokenFrac = Math.min(1, e.charIndex / text.length); const b = document.getElementById('auBar'); if (b) b.style.width = spokenFrac * 100 + '%'; };
    u.onend = u.onerror = () => { speaking = false; spokenFrac = 0; if (S.view === 'note') render(true); };
    speaking = true; speechSynthesis.speak(u); render(true);
  };
  window.grpSpeed = () => { S.speed = S.speed === 1 ? 1.5 : S.speed === 1.5 ? 2 : 1; if (speaking) { stopSpeak(); grpSpeak(); } else render(true); };
  window.grpMuteAudio = () => { S.mute = !S.mute; if (speaking) { stopSpeak(); grpSpeak(); } else render(true); };

  // ---------- बॅक बटण ----------
  window.grpHandleBack = () => {
    if (closeNew()) return true;
    if (document.getElementById('grpSheet')) { closeSheet(); return true; }
    const w = document.querySelector('#mainView .grp-wrap');
    if (w && w.dataset.view !== 'directory') return grpBack();
    if (w && S.arch) { grpArch(0); return true; }
    if (w && S.find) { grpFind(); return true; }
    return false;
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-tab]')) { stopSpeak(); document.body.classList.remove('chn-full'); }
  }, true);
})();

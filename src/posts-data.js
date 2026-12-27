// टिटवी पोस्ट — नमुना माहिती (लोक, पोस्ट, उत्तरं, टिपा, चावडी, सूचना)
// ago = किती मिनिटांपूर्वी. सर्व्हर जोडल्यावर ही माहिती खऱ्या पोस्टनी बदलेल.
window.PS_DATA = {
  users: {
    satish: { name: 'सतीश काळे', h: 'satish.kale', av: 'av-satish', bio: 'शेतकरी • ठिबक व सेंद्रिय शेती', place: 'धानोरा', fol: 312, ing: 180 },
    sneha: { name: 'स्नेहा सावंत', h: 'sneha.teacher', av: 'av-sneha', bio: 'शिक्षिका • मुलांना सोप्या भाषेत शिकवते', place: 'चोपडा', fol: 640, ing: 210 },
    priya: { name: 'प्रिया पाटील', h: 'priya.chopda', av: 'vd/a_priya', bio: 'फोटोची आवड • किल्ले व निसर्ग', place: 'चोपडा', fol: 520, ing: 300 },
    rahul: { name: 'राहुल देशमुख', h: 'rahul.d', av: 'av-rahul', bio: 'पाणलोट कार्यकर्ता', place: 'अडावद', fol: 410, ing: 260 },
    amol: { name: 'अमोल जाधव', h: 'amol.jadhav', av: 'vd/a_amol', bio: 'गावकरी मंडळ • जत्रा समिती', place: 'चोपडा', fol: 290, ing: 150 },
    doc: { name: 'डॉ. अनिल पाटील', h: 'dr.anil.vet', av: 'vd/a_nikhil', bio: 'पशुवैद्य • जनावरांच्या आरोग्याविषयी सल्ला', place: 'चोपडा', fol: 1800, ing: 90, role: 'पशुवैद्य' },
    gp: { name: 'ग्रामपंचायत अडावद', h: 'gp.adavad', av: 'nw/n_gov', bio: 'नमुना खातं — खऱ्या ग्रामपंचायतीचं नाही', place: 'अडावद', fol: 2400, ing: 12, off: 1 },
    school: { name: 'जि.प. शाळा चोपडा', h: 'zp.school.chopda', av: 'vd/v_course', bio: 'नमुना खातं — खऱ्या शाळेचं नाही', place: 'चोपडा', fol: 980, ing: 20, off: 1 },
    aai: { name: 'सुमन देशमुख', h: 'suman.aaji', av: 'vd/a_aai', bio: 'आजी • रोज सकाळी शुभेच्छा', place: 'अडावद', fol: 760, ing: 40 },
    rohit: { name: 'रोहित कोळी', h: 'rohit.k', av: 'vd/a_rohit', bio: 'कबड्डीपटू', place: 'चोपडा', fol: 330, ing: 270 },
    baba: { name: 'बाबा पाटील', h: 'baba.patil', av: 'vd/a_baba', bio: 'भजनी मंडळ', place: 'धानोरा', fol: 120, ing: 60 },
    dattu: { name: 'दत्तू पाटील', h: 'dattu.patil', av: 'vd/a_dada', bio: 'शेतकरी', place: 'धानोरा', fol: 140, ing: 70 },
    priyanka: { name: 'प्रियांका शिंदे', h: 'priyanka.krushi', av: 'vd/a_priyanka', bio: 'कृषी सहायक • पिकांविषयी सल्ला', place: 'चोपडा', fol: 1300, ing: 110, role: 'कृषी सहायक' },
    kiran: { name: 'किरण जोशी', h: 'kiran.j', av: 'av-kiran', bio: 'जत्रा समिती', place: 'चोपडा', fol: 210, ing: 190 },
    amit: { name: 'अमित साळुंखे', h: 'amit.s', av: 'av-amit', bio: 'हवामानाची आवड', place: 'चोपडा', fol: 180, ing: 140 },
    fwd: { name: 'फॉरवर्ड काका', h: 'forward.kaka', av: 'nw/a_dada', bio: 'सगळं पुढे पाठवतो', place: 'चोपडा', fol: 60, ing: 900 }
  },
  follows: ['satish', 'sneha', 'priya', 'rahul', 'aai', 'doc', 'gp', 'rohit', 'amol', 'baba'],
  posts: [
    { id: 'p18', u: 'amit', ago: 20, text: '#थंडी वाढली! सकाळी ६ वाजता ८° 🥶 सगळ्यांनी काळजी घ्या, लहान मुलं आणि आजी-आजोबांना उबदार कपडे घाला.', top: 'गाव', loc: 1, km: 1, c: { r: 9, rp: 22, q: 3, v: 2100, s: 12, x: { heart: 40, bulb: 31, namaste: 8 } } },
    { id: 'p17', u: 'satish', ago: 32, type: 'help', help: { kind: 'blood', helpers: 6 }, text: 'चोपडा रुग्णालयात B+ रक्ताची गरज आहे, आज संध्याकाळपर्यंत. कोणी देऊ शकत असेल तर कळवा 🙏', top: 'गाव', loc: 1, km: 3, c: { r: 14, rp: 48, q: 2, v: 3800, s: 9, x: { namaste: 64, heart: 20 } } },
    { id: 'p4', u: 'gp', ago: 40, text: 'उद्या सकाळी ९ ते १२ गावात वीज बंद राहील. रोहित्राच्या देखभालीचं काम आहे. सहकार्याबद्दल धन्यवाद 🙏 #अडावद', top: 'गाव', loc: 1, km: 1, c: { r: 24, rp: 61, q: 4, v: 3400, s: 30, x: { namaste: 180, heart: 22 } } },
    { id: 'p10', u: 'fwd', ago: 60, text: 'उद्यापासून सगळ्या बँका ७ दिवस बंद राहणार! लगेच पैसे काढून ठेवा!! 🚨 सगळ्यांना पाठवा…', note: 'n1', top: 'गाव', c: { r: 120, rp: 3, q: 9, v: 5600, s: 0, x: { heart: 8 } } },
    { id: 'p2', u: 'sneha', ago: 62, quote: 'p1', text: 'प्रत्येक शेतकऱ्याने वाचावं असं 👇 आमच्या गावातही हे करू या.', top: 'शेती', c: { r: 4, rp: 2, q: 0, v: 640, s: 5, x: { clap: 21 } } },
    { id: 'p16', u: 'kiran', ago: 90, media: ['nw/ph_jatra'], text: '#जत्रा२०२६ ची तयारी जोरात सुरू 🎉 यंदा खंडोबाच्या जत्रेत पाळणे, कुस्ती आणि भजन संध्या!', top: 'सण', loc: 1, km: 2, c: { r: 11, rp: 15, q: 1, v: 1900, s: 7, x: { heart: 88, clap: 30 } } },
    { id: 'p1', u: 'satish', ago: 120, text: 'आज शेतात पहिल्यांदा ठिबक सुरू केलं. पाणी अर्धं लागतंय आणि रोपं हिरवीगार! जुन्या पाटपाण्यापेक्षा खूपच सोपं 🌱 #शेती #ठिबक', top: 'शेती', loc: 1, km: 6, c: { r: 12, rp: 8, q: 3, v: 1200, s: 20, x: { bulb: 46, heart: 32, clap: 18 } } },
    { id: 'r1', u: 'rahul', ago: 150, type: 'repost', of: 'p3' },
    { id: 'p3', u: 'priya', ago: 180, media: ['vd/p_fort', 'vd/p_view', 'vd/p_sunrise', 'vd/p_park'], alt: 'किल्ल्यावरून दिसणारं धरण आणि हिरवे डोंगर', text: 'रविवारी सगळे मिळून किल्ल्यावर गेलो ⛰️ वरून दिसणारं धरण बघून मन भरून आलं! #किल्ले #रविवार', top: 'गाव', c: { r: 18, rp: 9, q: 2, v: 2100, s: 33, x: { heart: 64, clap: 31, namaste: 12, laugh: 9, bulb: 8 } } },
    { id: 'p15', u: 'baba', ago: 200, type: 'voice', voice: { dur: 18, text: 'आज आमच्या गावात हरिनाम सप्ताह सुरू झाला. सगळ्यांनी कीर्तनाला नक्की या. रोज संध्याकाळी सात वाजता मंदिरात.' }, text: 'हरिनाम सप्ताहाचं आमंत्रण 🙏 #भक्ती', top: 'भक्ती', loc: 1, km: 6, c: { r: 6, rp: 12, q: 0, v: 900, s: 4, x: { namaste: 72 } } },
    { id: 'p5', u: 'amol', ago: 300, type: 'poll', poll: { opts: ['कुस्तीचा फड', 'भजन संध्या', 'लोकनाट्य'], votes: [150, 97, 65], hours: 72 }, text: 'यंदा गावच्या जत्रेत कोणता कार्यक्रम हवा? #जत्रा२०२६', top: 'सण', loc: 1, km: 1, c: { r: 30, rp: 14, q: 2, v: 1800, s: 3, x: { heart: 92 } } },
    { id: 'p9', u: 'doc', ago: 305, text: 'थंडीत जनावरांना रात्री गोठ्यात ठेवा, खाली वाळलेलं गवत टाका आणि पाणी कोमट द्या. आपलं पशुधन जपू या! 🐄 #थंडी', top: 'शेती', c: { r: 3, rp: 34, q: 9, v: 2400, s: 58, x: { heart: 140, bulb: 98, namaste: 42, clap: 24, laugh: 8 } } },
    { id: 'p6', u: 'rohit', ago: 360, media: ['nw/ph_kabaddi'], text: 'काल रात्री कबड्डीचा अंतिम सामना — आपलं गाव जिंकलं! 🏆 #कबड्डी', top: 'खेळ', loc: 1, km: 2, c: { r: 44, rp: 20, q: 3, v: 5100, s: 11, x: { clap: 210, heart: 100 } } },
    { id: 'p7', u: 'aai', ago: 370, type: 'card', card: { tpl: 'sunrise', big: 'शुभ सकाळ! 🌼', small: 'हसत राहा, हसवत राहा.', by: '— आजीची शिकवण' }, text: '', top: 'गाव', c: { r: 7, rp: 30, q: 1, v: 1600, s: 14, x: { namaste: 88, heart: 40 } } },
    { id: 't1', u: 'sneha', ago: 480, thread: 'th1', part: 1, total: 5, text: 'दहावीच्या परीक्षेसाठी ५ सोप्या टिप्स — एक साखळी 👇 #दहावी', top: 'अभ्यास', c: { r: 3, rp: 5, q: 1, v: 900, s: 40, x: { bulb: 40 } } },
    { id: 't2', u: 'sneha', ago: 480, thread: 'th1', part: 2, total: 5, text: '१) रोज सकाळी फक्त एक तास गणित — पण न चुकता. सातत्य हेच यशाचं गुपित.', top: 'अभ्यास', c: { r: 3, rp: 5, q: 0, v: 900, s: 6, x: { bulb: 33 } } },
    { id: 't3', u: 'sneha', ago: 480, thread: 'th1', part: 3, total: 5, media: ['nw/ph_school'], text: '२) प्रत्येक धड्यानंतर ५ प्रश्न स्वतः तयार करा आणि उत्तरं लिहा.', top: 'अभ्यास', c: { r: 3, rp: 5, q: 0, v: 900, s: 4, x: { bulb: 26 } } },
    { id: 't4', u: 'sneha', ago: 480, thread: 'th1', part: 4, total: 5, text: '३) रात्री झोपण्याआधी १० मिनिटं उजळणी. मोबाईल दूर ठेवा ✍️', top: 'अभ्यास', c: { r: 3, rp: 5, q: 0, v: 900, s: 3, x: { bulb: 19 } } },
    { id: 't5', u: 'sneha', ago: 480, thread: 'th1', part: 5, total: 5, text: '४) आठवड्यातून एकदा जुना पेपर घड्याळ लावून सोडवा. ५) भरपूर झोप आणि पाणी — डोकं ताजं राहतं 😊', top: 'अभ्यास', c: { r: 5, rp: 7, q: 1, v: 900, s: 9, x: { bulb: 21, heart: 10 } } },
    { id: 'p14', u: 'priyanka', ago: 600, text: 'कापूस वेचणीनंतर शेतात पऱ्हाटी जाळू नका — बारीक करून खत म्हणून वापरा. जमिनीचा कस वाढतो 🌱 #कापूसभाव #शेती', top: 'शेती', c: { r: 21, rp: 40, q: 5, v: 4200, s: 70, x: { bulb: 120, heart: 44 } } },
    { id: 'p13', u: 'dattu', ago: 700, type: 'help', help: { kind: 'work', helpers: 2 }, text: 'सोयाबीन काढणी सुरू आहे — ३ मजूर हवेत, ४ दिवसांसाठी. चॅटवर संपर्क करा.', top: 'शेती', loc: 1, km: 6, c: { r: 5, rp: 8, q: 0, v: 800, s: 1, x: { heart: 6 } } },
    { id: 'p12', u: 'gp', ago: 900, media: ['nw/ph_tank'], text: 'पाण्याच्या टाकीचं काम पूर्ण झालं — उद्यापासून गावात नियमित पाणीपुरवठा 💧 #अडावद', top: 'गाव', loc: 1, km: 1, c: { r: 16, rp: 30, q: 2, v: 3000, s: 9, x: { namaste: 142, clap: 60 } } },
    { id: 'p11', u: 'school', ago: 1500, media: ['nw/ph_trees'], text: 'शाळेच्या मुलांनी आज २०० झाडं लावली 🌳 प्रत्येक मुलगा आपल्या झाडाची काळजी घेणार! #झाडं', top: 'अभ्यास', loc: 1, km: 3, c: { r: 20, rp: 44, q: 6, v: 4400, s: 18, x: { clap: 210, heart: 90 } } },
    { id: 'p8', u: 'rahul', ago: 4320, type: 'ba', ba: { a: 'x_before', b: 'x_after', la: 'आधी • मे', lb: 'आता • डिसेंबर' }, text: 'पाणलोटाचं काम केल्यावर आमच्या शेताचं रूप बघा! 💪 #पाणलोट', top: 'शेती', loc: 1, km: 4, c: { r: 26, rp: 52, q: 8, v: 6200, s: 41, x: { clap: 160, heart: 70, bulb: 33 } } },
    { id: 'p19', u: 'amol', ago: 25, mention: 1, text: '@ME उद्या चावडीवर तुम्ही थंडीतल्या शेतीबद्दल बोलाल का? 🙏', top: 'शेती', c: { r: 1, rp: 0, q: 0, v: 40, s: 0, x: { heart: 3 } } }
  ],
  replies: {
    p9: [
      { id: 'rr1', u: 'rohit', ago: 60, text: '@dr.anil.vet धन्यवाद! कोमट पाणी दिवसातून किती वेळा द्यायचं?', sub: [{ id: 'rr2', u: 'doc', ago: 45, text: 'दोनदा पुरे — सकाळी आणि संध्याकाळी 👍', x: 16 }], x: 4 },
      { id: 'rr3', u: 'baba', ago: 30, voice: { dur: 14, text: 'डॉक्टर साहेब, खूप उपयोगी माहिती. आमच्या गोठ्यात आजच करतो.' }, x: 6 }
    ],
    p1: [{ id: 'rr4', u: 'dattu', ago: 90, text: 'ठिबकसाठी अनुदान कुठे मिळतं?', sub: [{ id: 'rr5', u: 'priyanka', ago: 70, text: 'कृषी कार्यालयात अर्ज करा, मी उद्या माहिती पोस्ट करते.', x: 9 }], x: 2 }],
    p17: [{ id: 'rr6', u: 'rohit', ago: 20, text: 'मी B+ आहे, ४ वाजता येतो 🙏', x: 30 }],
    p3: [{ id: 'rr7', u: 'rohit', ago: 120, text: 'अरे वा! पुढच्या वेळी मलाही घेऊन जा 😄', sub: [{ id: 'rr8', u: 'priya', ago: 100, text: 'नक्की! पुढच्या रविवारी रायगड 🙌', x: 3 }], x: 4 }]
  },
  notes: {
    n1: { post: 'p10', text: 'हे खरं नाही. कोणत्याही अधिकृत संस्थेने अशी सूचना दिलेली नाही. बँका नेहमीप्रमाणे सुरू आहेत.', src: 'बँकेची अधिकृत साइट', yes: 84, no: 6 }
  },
  rooms: [
    { id: 'room1', live: 1, title: 'पाऊस कधी येणार? — शेतकऱ्यांची चावडी', tag: 'शेती', host: 'satish', spk: ['satish', 'dattu', 'priyanka', 'rahul', 'baba', 'sneha'], lis: 86, mins: 45,
      caps: [['satish', 'या वर्षी पाऊस थोडा उशिरा येईल असा अंदाज आहे, म्हणून पेरणीची घाई करू नका.'], ['priyanka', 'जमिनीत पुरेसा ओलावा आल्याशिवाय पेरणी करू नका — किमान ७५ ते १०० मिमी पाऊस हवा.'], ['dattu', 'आमच्याकडे विहिरीला पाणी कमी आहे, ठिबक लावावं का?'], ['satish', 'हो, ठिबकने पाणी अर्ध्यावर येतं. मी माझा अनुभव पोस्ट केलाय.'], ['rahul', 'पाणलोटाचं काम केलं तर विहिरीचं पाणी वाढतं — आमच्या अडावदमध्ये फरक दिसला.']] },
    { id: 'room2', live: 0, title: 'दहावीची तयारी — प्रश्नोत्तरं', tag: 'अभ्यास', host: 'sneha', spk: ['sneha'], when: 'आज संध्याकाळी ७:००', lis: 0 },
    { id: 'room3', live: 0, title: 'जत्रेचं नियोजन — सगळ्यांच्या सूचना', tag: 'सण', host: 'amol', spk: ['amol', 'kiran'], when: 'उद्या सकाळी १०:००', lis: 0 }
  ],
  notifs: [
    { k: 'mention', post: 'p19', ago: 25 },
    { k: 'chav', room: 'room1', ago: 10 },
    { k: 'note', post: 'p10', ago: 50 },
    { k: 'follow', us: ['kiran', 'amit', 'priyanka'], ago: 180 },
    { k: 'help', post: 'p17', ago: 32 }
  ],
  trendBase: { 'कापूसभाव': 2400, 'जत्रा२०२६': 1800, 'थंडी': 1200, 'दहावी': 840, 'कबड्डी': 610, 'पाणलोट': 320, 'किल्ले': 280, 'शेती': 900, 'अडावद': 150 },
  topics: [['सगळे', 'p_grid'], ['शेती', 'mu/m_tractor'], ['अभ्यास', 'vd/v_course'], ['गाव', 'nw/n_house'], ['सण', 'mu/m_diya'], ['खेळ', 'mu/m_trophy'], ['भक्ती', 'mu/m_lotus'], ['विनोद', 'vd/v_laugh'], ['स्वयंपाक', 'mu/m_modak']],
  covers: ['vd/p_sunrise', 'vd/p_fort', 'vd/p_rain', 'vd/p_village', 'nw/ph_wheat', 'x_rangoli'],
  cards: {
    sunrise: 'linear-gradient(135deg,#fb923c,#ec4899 55%,#8b5cf6)', ocean: 'linear-gradient(135deg,#06b6d4,#3b82f6 60%,#6366f1)',
    green: 'linear-gradient(135deg,#22c55e,#0d9488)', pink: 'linear-gradient(135deg,#f472b6,#a855f7)',
    diwali: 'radial-gradient(circle at 30% 20%,#fde68a,#f59e0b 32%,#9a3412 78%)', kite: 'linear-gradient(135deg,#fde047,#f97316 70%)',
    night: 'linear-gradient(135deg,#1e1b4b,#7c3aed)', paper: 'linear-gradient(135deg,#fff7ed,#fde7f3)'
  },
  helpKinds: { blood: ['रक्ताची गरज', '#dc2626', 'r_namaste'], lost: ['हरवलं-सापडलं', '#d97706', 'nw/b_search'], work: ['माणसं हवीत', '#0d9488', 'mu/m_tractor'], health: ['दवाखाना / औषध', '#2563eb', 'nw/m_shield'], other: ['इतर मदत', '#7c3aed', 'mu/group'] },
  rx: [['heart', 'nw/b_heart', 'आवडलं'], ['clap', 'r_clap', 'छान'], ['laugh', 'vd/v_laugh', 'हसू'], ['namaste', 'r_namaste', 'नमस्कार'], ['bulb', 'r_bulb', 'उपयोगी']]
};

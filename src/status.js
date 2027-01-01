// टिटवी स्टेटस v2 — होम • नवीन स्टेटस • निवड • एडिटर (फोटो/व्हिडिओ/मजकूर/बाजारभाव) • स्टिकर्स • व्हॉईस • AI • कॅप्शन व प्रायव्हसी • अपलोड • व्ह्यूअर • सेटिंग्ज • आठवणी
(function () {
  const KEY = 'titvi_status_v2', SET_KEY = 'titvi_status_set_v1', MEM_KEY = 'titvi_status_mem_v1', DRAFT_KEY = 'titvi_status_drafts_v1', SEEN_KEY = 'titvi_status_seen_v1', PPL_KEY = 'titvi_status_people_v1';
  const DAY = 864e5;
  const IMG = './img/st/';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);
  const getJ = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const setJ = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('फोनमध्ये जागा कमी आहे'); return false; } };
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  // चूक झाली तर नक्की काय झालं ते सांगा (फोनवर कारण कळावं म्हणून)
  const stErr = (what, e) => { const m = e && (e.name === 'QuotaExceededError' ? 'फोनमध्ये जागा कमी आहे' : e.message || String(e)); alert(what + (m ? '\n\nकारण: ' + m : '')); };
  // फाइल निवड: input पानात जोडून उघडा (काही Android फोनवर नाहीतर निवड उघडत नाही)
  const filePick = (inp) => { inp.style.display = 'none'; document.body.appendChild(inp); inp.addEventListener('change', () => setTimeout(() => inp.remove(), 1500)); inp.click(); };
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)); return m < 60 ? MR(m) + ' मि.पूर्वी' : MR(Math.round(m / 60)) + ' तासांपूर्वी'; };
  const left = (t) => { const h = Math.max(0, Math.ceil((t + DAY - Date.now()) / 36e5)); return MR(h) + ' तास शिल्लक'; };

  // ---------- आयकॉन ----------
  const P = {
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>', img: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>',
    vid: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>', trend: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>', chev: '<path d="M9 6l6 6-6 6"/>',
    brush: '<path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L11 15.8 8.2 13z"/><path d="M8 14c-2.5 0-4 1.6-4 4 0 1.4-.6 2.3-2 3 4 1 8-.5 8-4.6z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14s1.3 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01"/>', music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    spark: '<path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8zM19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9z" fill="currentColor" stroke="none"/>',
    down: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', check: '<path d="M5 12l5 5L20 7"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', more: '<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>',
    share: '<path d="M15 5l6 6-6 6"/><path d="M21 11H9a6 6 0 0 0-6 6v2"/>', bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
    play: '<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>', pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor" stroke="none"/>', scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/>', star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    home: '<path d="M3 10.5L12 3l9 7.5M5 9v11h14V9"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.2a3.5 3.5 0 0 1 0 6.6M18 14.6c2 .7 3.2 2.6 3.6 5.4"/>',
    bag: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    heart: '<path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.4 3.3 5 6.6 5c2 0 3.4 1.1 4.1 2.3h2.6C14 6.1 15.4 5 17.4 5c3.3 0 5.4 3.4 4.1 6.7C19.5 16.4 12 21 12 21z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5"/>', copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'
  };
  const I = (k, s, extra) => `<svg viewBox="0 0 24 24" width="${s || 20}" height="${s || 20}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra || ''}>${P[k] || ''}</svg>`;

  // ---------- सेटिंग्ज व लोक ----------
  const DEF_SET = { aud: 'fam', hide: [], autoDel: true, archive: true, noReply: false, ssAlert: true, preload: true, dataLimit: false, snooze: {}, muted: [], fav: ['आई'] };
  let SET = Object.assign({}, DEF_SET, getJ(SET_KEY, {}));
  const saveSet = () => setJ(SET_KEY, SET);
  const REAL = () => !!(window.TitviCloud && window.TitviCloud.logged()); // लॉगिननंतर नमुना माणसं व स्टेटस दिसत नाहीत
  const PEOPLE0 = getJ(PPL_KEY, null) || [
    { n: 'आई', a: 'av_aai.jpg', g: 'fam' }, { n: 'बाबा', a: 'av_baba.jpg', g: 'fam' }, { n: 'प्रिया', a: 'av_priya.jpg', g: 'fam' }, { n: 'आरव', a: 'av_aarav.jpg', g: 'fam' }, { n: 'दादा', a: 'av_dada.jpg', g: 'fam' },
    { n: 'रोहित पाटील', a: 'av_rohit.jpg', g: 'fr' }, { n: 'स्नेहा देशमुख', a: 'av_sneha.jpg', g: 'fr' }, { n: 'सागर पाटील', a: 'av_sagar.jpg', g: 'fr' }, { n: 'प्रियांका देशमुख', a: 'av_priyanka.jpg', g: 'fr' },
    { n: 'अमोल जाधव', a: 'av_amol.jpg', g: 'work' }, { n: 'कृषी सल्ला गट', a: '', g: 'work', icon: 1 }
  ];
  const PEOPLE = { get list() { return REAL() && window.TitviStory ? window.TitviStory.people().map((f) => ({ n: f.n, a: '', src: f.av || '', g: 'fr' })) : PEOPLE0; }, map(f) { return this.list.map(f); }, filter(f) { return this.list.filter(f); }, find(f) { return this.list.find(f); } };
  const person = (n) => PEOPLE.find((p) => p.n === n) || { n, a: '', g: 'fr' };
  const ME = { n: 'तुम्ही', a: 'av_nikhil.jpg' };
  const myPic = () => { const i = document.querySelector('.avatar-ring img'); return (i && i.src) || IMG + ME.a; };
  const avatar = (n, size, ring) => {
    const p = n === ME.n ? ME : person(n); const z = size || 48;
    const inner = n === ME.n ? `<img src="${myPic()}" alt="">` : p.src || p.a ? `<img src="${p.src ? esc(p.src) : IMG + p.a}" alt="">` : p.icon ? `<span class="st-avi">${I('trend', z * 0.45)}</span>` : `<span class="st-avl">${U(n.charAt(0))}</span>`;
    return `<span class="st-av" style="width:${z}px;height:${z}px;${ring ? 'background:' + ring : ''}">${inner}</span>`;
  };

  // ---------- नमुना स्टेटस ----------
  const H = 36e5, now = Date.now();
  const W = (a, b) => `linear-gradient(160deg,${a},${b})`;
  const SAMPLE = [
    { id: 's1', author: 'रोहित पाटील', time: now - 2 * H, kind: 'text', bg: W('#fff4e3', '#efe7ff'), font: 'bold', dark: true, tag: 'सुविचार',
      layers: [{ t: 'text', text: 'यश मिळवण्यासाठी कोणत्याही ‘शॉर्टकट’ची गरज नसते, नियमित सराव आणि जिद्द हेच यशाचे खरे रहस्य आहे! 🎯📚', x: 50, y: 34, size: 24, color: '#24124a', font: 'bold' },
        { t: 'poll', q: 'आजची मराठी व्याकरण क्विझ सोडवली का?', opts: ['हो', 'नाही'], votes: [100, 28], x: 50, y: 70 }], views: 142, reacts: { '👍': 9, '❤️': 6, '👏': 4 } },
    { id: 's2', author: 'आई', time: now - 15 * 6e4, kind: 'photo', img: IMG + 'family.jpg', layers: [{ t: 'text', text: 'आजची छोटीशी पार्टी! 🎂', x: 50, y: 18, size: 26, color: '#ffffff', font: 'bold', shadow: 1 }], views: 24, reacts: { '❤️': 12, '😍': 5 } },
    { id: 's3', author: 'आई', time: now - 10 * 6e4, kind: 'photo', img: IMG + 'park.jpg', layers: [{ t: 'loc', text: 'पुणे', x: 26, y: 86 }], views: 18, reacts: { '❤️': 8 } },
    { id: 's4', author: 'कृषी सल्ला गट', time: now - 3 * H, kind: 'voice', bg: W('#14532d', '#065f46'), voice: { src: '', dur: 42, caption: 'आजचा हवामान व बाजारभाव अपडेट, कापूस ७२०० रुपये क्विंटल, पावसाची शक्यता कमी.' }, views: 850, reacts: { '🙏': 30, '👍': 22 } },
    { id: 's5', author: 'स्नेहा देशमुख', time: now - 5 * H, kind: 'text', bg: W('#eefcf7', '#fdf2f8'), font: 'bold', dark: true, tag: 'पोल',
      layers: [{ t: 'text', text: 'रविवारची मराठी व्याकरण सराव चाचणी घ्यायची का? 📝', x: 50, y: 32, size: 25, color: '#1d2433', font: 'bold' }, { t: 'poll', q: 'तुमचं मत?', opts: ['हो', 'नाही'], votes: [301, 49], x: 50, y: 64 }], views: 1200, reacts: { '❤️': 40, '💯': 12 } },
    { id: 's6', author: 'सागर पाटील', time: now - 6 * H, kind: 'photo', img: IMG + 'sunrise.jpg', layers: [{ t: 'text', text: 'शेतातलं सकाळचं दृश्य 🌾', x: 50, y: 22, size: 26, color: '#fff8e1', font: 'bold', shadow: 1 }, { t: 'sticker', text: 'मस्त शेतकरी!', style: 'green', x: 30, y: 74, size: 30 }], views: 96, reacts: { '🔥': 10 } },
    { id: 's7', author: 'प्रियांका देशमुख', time: now - 8 * H, kind: 'photo', img: IMG + 'rain.jpg', layers: [{ t: 'text', text: 'पावसाळी गाव… ☔💙', x: 50, y: 20, size: 26, color: '#ffffff', font: 'pretty', shadow: 1 }], views: 77, reacts: { '😍': 7 } },
    { id: 's8', author: 'अमोल जाधव', time: now - 9 * H, kind: 'rate', bg: W('#ecfdf5', '#f0f9ff'), rate: { title: 'आजचे बाजारभाव, येवला', unit: '₹/क्विंटल', rows: [['कांदा', '2150', '+80'], ['मका', '2100', '-20'], ['सोयाबीन', '4650', '+40']] }, views: 310, reacts: { '👍': 25 } },
    { id: 's9', author: 'प्रिया', time: now - 11 * H, kind: 'text', bg: W('#1e1b4b', '#4338ca'), font: 'bold', layers: [{ t: 'count', label: 'पोलीस भरती लेखी परीक्षा', date: now + 18 * DAY, x: 50, y: 40 }, { t: 'ask', q: 'मला अभ्यासाबद्दल काहीही विचारा!', x: 50, y: 70, answers: [] }], views: 54, reacts: {} },
    { id: 's10', author: 'दादा', time: now - 13 * H, kind: 'photo', img: IMG + 'temple.jpg', once: true, blur: true, layers: [{ t: 'text', text: 'देवदर्शन 🙏', x: 50, y: 18, size: 28, color: '#fff', font: 'bold', shadow: 1 }], views: 33, reacts: {} }
  ];
  function loadItems() {
    let d = getJ(KEY, null);
    if (!Array.isArray(d)) d = SAMPLE.map((s) => Object.assign({}, s));
    // नमुने ताजे ठेवा (जुने झाले तर वेळ पुढे सरकवा) — फक्त नमुना स्टेटससाठी
    d.forEach((s) => { if (!s.mine && /^s\d+$/.test(s.id) && Date.now() - s.time > DAY * 0.95) { const o = SAMPLE.find((x) => x.id === s.id); if (o) s.time = Date.now() - (now - o.time); } });
    return d;
  }
  let items = loadItems();
  const save = () => setJ(KEY, items);
  let seen = getJ(SEEN_KEY, []);
  const markSeen = (id) => { if (!seen.includes(id)) { seen.push(id); seen = seen.slice(-400); setJ(SEEN_KEY, seen); } };

  // २४ तासांनंतर: माझे → आठवणीत; बाकीचे काढा
  function expire() {
    const nowT = Date.now(); const mem = getJ(MEM_KEY, []); let ch = false;
    items = items.filter((s) => {
      const t = s.schedAt || s.time;
      if (s.schedAt && s.schedAt > nowT) return true;
      if (SET.autoDel && nowT - t > DAY) { if (s.mine && SET.archive) mem.unshift(Object.assign({}, s, { archivedAt: nowT })); ch = true; return false; }
      return true;
    });
    if (ch) { setJ(MEM_KEY, mem.slice(0, 200)); save(); }
  }
  expire();
  const live = () => items.filter((s) => (!s.schedAt || s.schedAt <= Date.now()) && !(REAL() && !s.mine && /^s\d+$/.test(s.id)) && (s.mine || !s.cid || Date.now() - s.time < DAY));
  const audKeys = () => (REAL() ? ['all', 'close'] : Object.keys(AUD));

  // ---------- स्थिती ----------
  const S = { view: 'home', chip: 'all', q: '', sheet: null, ed: null, vw: null, share: null, stack: [] };

  // ---------- सामग्री रेंडर (एडिटर व व्ह्यूअर दोन्हीत) ----------
  const FONTS = { bold: "'Mukta',sans-serif", pretty: "'Tiro Devanagari Marathi',serif", hand: "'Kalam','Mukta',sans-serif", neon: "'Mukta',sans-serif", classic: "'Noto Sans Devanagari',sans-serif", baloo: "'Baloo 2','Mukta',sans-serif", rozha: "'Rozha One',serif", yatra: "'Yatra One','Mukta',sans-serif", modak: "'Modak','Mukta',sans-serif", khand: "'Khand','Mukta',sans-serif", gotu: "'Gotu','Mukta',sans-serif", calli: "'Amita','Kalam',serif", type: "'Courier Prime','Courier New',monospace" };
  let fontsOn = false; const needFonts = () => { if (fontsOn) return; fontsOn = true; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Amita:wght@700&family=Courier+Prime:wght@700&family=Baloo+2:wght@800&family=Gotu&family=Khand:wght@700&family=Modak&family=Yatra+One&display=swap'; document.head.appendChild(l); };
  const ANIMS = [['', 'स्थिर'], ['type', 'टायपिंग'], ['pop', 'उडी'], ['wave', 'झुलणं'], ['slide', 'सरकणं'], ['pulse', 'धडधड'], ['blink', 'लुकलुक'], ['spin', 'गिरकी'], ['fade', 'हळूच'], ['shake', 'थरथर']];
  const FXS = [['', 'साधं'], ['gold', 'सोनं'], ['rain', 'इंद्रधनू'], ['fire', 'आग'], ['ice', 'बर्फ'], ['neon', 'निऑन'], ['d3', '३D'], ['glit', 'चकाकी']];
  const STK = { green: ['#15803d', '#fff'], orange: ['#ea580c', '#fff'], purple: ['#7c3aed', '#fff'], amber: ['#d97706', '#fff'], dark: ['#111827', '#fde047'], pink: ['#e11d48', '#fff'], blue: ['#1d4ed8', '#fff'] };
  const X = (f, d, ...a) => (window.StX && window.StX[f] ? window.StX[f](...a) : d); // st-edit.js मधली वाढीव साधनं
  function layerHtml(L, i, edit, st) {
    if (L.hid) return '';
    const pos = `left:${L.x}%;top:${L.y}%;`;
    const sel = edit && S.ed && S.ed.sel === i ? ' sel' : '';
    const common = `class="st-l st-l-${L.t}${sel}" data-i="${i}" style="${pos}${(L.scale || L.rot) ? 'transform:' + tfm(L) + ';' : ''}${L.opacity != null && L.opacity < 1 ? 'opacity:' + L.opacity + ';' : ''}"`;
    const own = X('layer', '', L, i, common, edit, st); if (own) return own;
    if (L.t === 'text') {
      const f = FONTS[L.font] || FONTS.bold; const neon = L.font === 'neon';
      const sh = (L.shadow ? 'text-shadow:0 2px 10px rgba(0,0,0,.5);' : '') + (L.outline ? `-webkit-text-stroke:2px ${L.box ? 'transparent' : (L.color === '#ffffff' || !L.color ? '#111827' : '#ffffff')};paint-order:stroke fill;` : '');
      const box = L.box ? `background:${L.box};padding:6px 12px;border-radius:12px;` : '';
      return `<div ${common}><div class="st-txt" style="font-family:${f};font-size:${L.size || 26}px;text-align:${L.align || 'center'};color:${L.color || '#fff'} !important;${X('txtCss', '', L)}${sh}${box}${neon ? `text-shadow:0 0 6px ${L.color},0 0 16px ${L.color};` : ''}"><span class="st-an ${L.anim ? 'an-' + L.anim : ''}"><span class="${L.g1 && L.g2 ? 'fx-cg' : L.fx ? 'fx-' + L.fx : ''}" style="--tc:${L.color || '#fff'};${L.g1 && L.g2 ? `background-image:linear-gradient(95deg,${L.g1},${L.g2})` : ''}">${esc(L.text).replace(/\n/g, '<br>')}</span></span></div></div>`;
    }
    if (L.t === 'sticker') { const c = STK[L.style] || null; return `<div ${common}><div class="st-stk" style="font-size:${L.size || 30}px;${c ? `color:${c[1]} !important;-webkit-text-stroke:1.2px ${c[0]};text-shadow:3px 3px 0 ${c[0]}` : ''}">${U(L.text)}</div></div>`; }
    if (L.t === 'emoji') return `<div ${common}><div style="font-size:${L.size || 44}px">${U(L.text)}</div></div>`;
    if (L.t === 'tag') return `<div ${common}><div class="st-tagL ${L.text.charAt(0) === '#' ? 'h' : ''}">${U(L.text)}</div></div>`;
    if (L.t === 'meter') return `<div ${common}><div class="st-meter"><b>${U(L.q)}</b><div class="mt" style="--v:${L.val == null ? 50 : L.val}%"><i></i><em>${L.emo || '😍'}</em>${edit || (st && st.mine) || L.val != null ? '' : `<input type="range" min="0" max="100" value="50" aria-label="${esc(L.q)}" onpointerdown="event.stopPropagation();stPause(true)" onclick="event.stopPropagation()" oninput="this.parentNode.style.setProperty('--v',this.value+'%')" onchange="stMeter(${i},+this.value)">`}</div></div></div>`;
    if (L.t === 'loc') return `<div ${common}><div class="st-chipL">${I('pin', 15)} ${U(L.text)}</div></div>`;
    if (L.t === 'count') { const d = Math.max(0, Math.ceil((L.date - Date.now()) / DAY)); return `<div ${common}><div class="st-count"><small>${esc(L.label)}</small><b>${MR(d)}</b><span>दिवस बाकी</span></div></div>`; }
    if (L.t === 'link') return `<div ${common}><a class="st-link" href="${esc(L.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${I('globe', 16)} <span>${esc(L.title || L.url)}</span></a></div>`;
    if (L.t === 'weather') return `<div ${common}><div class="st-weather"><b>${esc(L.temp)}°</b><div><span>${U(L.desc)}</span><small>${esc(L.city)}</small></div></div></div>`;
    if (L.t === 'poll') {
      const tot = (L.votes || [0, 0]).reduce((a, b) => a + b, 0) || 1; const voted = L.mine != null || (st && st.mine && !edit);
      return `<div ${common}><div class="st-poll"><b>${U(L.q)}</b>${L.opts.map((o, k) => voted
        ? `<div class="po done ${L.mine === k ? 'me' : ''}"><i style="width:${Math.round((L.votes[k] || 0) * 100 / tot)}%"></i><span>${U(o)}</span><em>${MR(Math.round((L.votes[k] || 0) * 100 / tot))}%</em></div>`
        : `<button class="po" ${edit ? '' : `onclick="event.stopPropagation();stVote(${i},${k})"`}>${U(o)}</button>`).join('')}${voted ? `<small>${MR(tot === 1 && !L.votes[0] && !L.votes[1] ? 0 : tot)} मतं</small>` : ''}</div></div>`;
    }
    if (L.t === 'quiz') {
      const done = L.mine != null;
      return `<div ${common}><div class="st-poll quiz"><b>❓ ${U(L.q)}</b>${L.opts.map((o, k) => `<button class="po ${done ? (k === L.correct ? 'ok' : k === L.mine ? 'bad' : '') : ''}" ${edit || done ? '' : `onclick="event.stopPropagation();stQuiz(${i},${k})"`}>${U(o)}</button>`).join('')}</div></div>`;
    }
    if (L.t === 'ask') return `<div ${common}><div class="st-ask"><b>${U(L.q)}</b>${edit ? '<span>इथे उत्तर लिहा…</span>' : st && st.mine ? `<span>${MR((L.answers || []).length)} उत्तरे आली</span>` : `<button onclick="event.stopPropagation();stAsk(${i})">उत्तर लिहा…</button>`}</div></div>`;
    return '';
  }
  const FILTERS = { none: 'brightness(100%)', gold: 'saturate(1.2) sepia(.18) contrast(1.05)', fresh: 'saturate(1.5) brightness(1.05)', cool: 'hue-rotate(-12deg) brightness(1.08)', bw: 'grayscale(1)', fade: 'contrast(.85) brightness(1.12) saturate(.7)', drama: 'contrast(1.35) brightness(.92)', sunset: 'sepia(.35) saturate(1.6) hue-rotate(-14deg)', night: 'brightness(.72) contrast(1.2) saturate(1.2) hue-rotate(14deg)', film: 'sepia(.5) contrast(1.1) brightness(1.03) saturate(.85)', green: 'saturate(1.35) hue-rotate(16deg)', pink: 'saturate(1.3) hue-rotate(-28deg) brightness(1.05)', hd: 'contrast(1.18) saturate(1.22) brightness(1.03)', old: 'grayscale(.75) sepia(.55) contrast(.95)' };
  const FNAME = { none: 'मूळ', gold: 'सोनेरी', fresh: 'ताजे', cool: 'थंड', bw: 'काळा-पांढरा', fade: 'फिकट', drama: 'नाट्यमय', sunset: 'सूर्यास्त', night: 'रात्र', film: 'चित्रपट', green: 'हिरवळ', pink: 'गुलाबी', hd: 'सुपर HD', old: 'जुना फोटो' };
  const FRAMES = [['', 'नाही'], ['white', 'पांढरी'], ['gold', 'सोनेरी'], ['toran', 'तोरण'], ['film', 'फिल्म'], ['neon', 'निऑन'], ['polar', 'पोलरॉइड'], ['flower', 'फुलं'], ['paithani', 'पैठणी']];
  const frameHtml = (f) => (f ? `<div class="st-fr fr-${f}">${f === 'toran' ? '<i></i>'.repeat(11) : f === 'flower' ? '<b>🌸</b><b>🌼</b><b>🌺</b><b>🌸</b><b>🌼</b><b>🌺</b>' : ''}</div>` : '');
  const adjF = (a) => { a = a || {}; return `brightness(${a.b || 100}%) contrast(${a.c || 100}%) saturate(${a.s || 100}%) sepia(${a.w || 0}%) blur(${a.z || 0}px)`; };
  const BR = (s) => (s.k === 'mark' ? 'opacity:.45;stroke-linecap:butt;' : s.k === 'neon' ? `stroke:#fff;filter:drop-shadow(0 0 3px ${s.c}) drop-shadow(0 0 8px ${s.c});` : s.k === 'dash' ? `stroke-dasharray:1 ${s.w * 2};` : '');
  function strokesSvg(strokes) {
    if (!strokes || !strokes.length) return '';
    return `<svg class="st-draw" viewBox="0 0 100 100" preserveAspectRatio="none">${strokes.map((s) => `<polyline points="${s.p.map((q) => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="none" stroke="${s.c}" stroke-width="${s.w / 4}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="stroke-width:${s.w}px;${BR(s)}"/>`).join('')}</svg>`;
  }
  function mediaSrc(st) { return st.img || ''; }
  function stageHtml(st, edit) {
    let bg = '';
    const flipCss = X('tf', st.flip ? 'transform:scaleX(-1);' : '', st);
    const adj = st.adj || {}; const adjCss = adjF(adj); const fil = X('filt', FILTERS[st.filter || 'none'], FILTERS[st.filter || 'none'], st.fs); const aspC = X('asp', '', st);
    const vig = adj.v ? `<div class="st-vig" style="background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(0,0,0,${(adj.v / 100 * 0.75).toFixed(2)}) 100%)"></div>` : '';
    if (st.kind === 'photo') bg = st.mediaId ? `<img class="st-bgimg" data-media="${esc(st.mediaId)}" style="filter:${fil} ${adjCss};${flipCss}${st.fit ? 'object-fit:contain;' : ''}${aspC}" alt="">` : `<img class="st-bgimg" src="${esc(mediaSrc(st))}" style="filter:${fil} ${adjCss};${flipCss}${st.fit ? 'object-fit:contain;' : ''}${aspC}" alt="">`;
    if (st.kind === 'video') bg = `<video class="st-bgimg" id="stVid" playsinline ${edit ? 'muted' : ''} data-mid="${esc(st.mediaId || '')}" style="filter:${fil};${flipCss}${st.fit ? 'object-fit:contain;' : ''}${aspC}"></video>`;
    let center = '';
    if (st.kind === 'voice') {
      const bars = [10, 18, 28, 16, 36, 24, 44, 30, 20, 40, 52, 34, 26, 46, 20, 32, 50, 38, 22, 36, 48, 28, 18, 40, 24, 34];
      center = `<div class="st-voice"><button class="st-vplay" onclick="event.stopPropagation();stVoicePlay()" aria-label="ऐका">${I('play', 28)}</button><div class="st-vwave">${bars.map((b) => `<i style="height:${b}px"></i>`).join('')}</div><b>${MR(Math.floor((st.voice.dur || 0) / 60))}:${MR(String(Math.round((st.voice.dur || 0) % 60)).padStart(2, '0'))}</b>${st.voice.caption ? `<p>${U(st.voice.caption)}</p>` : ''}</div>`;
    }
    if (st.kind === 'rate' && st.rate) {
      center = `<div class="st-rate"><div class="rh"><b>${U(st.rate.title)}</b><small>${esc(st.rate.unit || '')}</small></div>${st.rate.rows.map(([n, v, c]) => { const d = +c || 0; return `<div class="rr"><span>${U(n)}</span><b>₹${Number(v).toLocaleString('en-IN')}</b><i class="${d > 0 ? 'up' : d < 0 ? 'dn' : ''}">${d > 0 ? '▲ ' + d : d < 0 ? '▼ ' + Math.abs(d) : '—'}</i></div>`; }).join('')}<small class="rf">${new Date(st.time || Date.now()).toLocaleDateString(window.titviLoc(), { day: 'numeric', month: 'long' })} • टिटवी</small></div>`;
    }
    return `<div class="st-stage ${st.dark ? 'darktext' : ''}" id="stStage" style="background:${st.bg || '#111'}">${(st.fit || aspC) && st.kind === 'photo' ? bg.replace('class="st-bgimg"', 'class="st-bgimg bk"').replace(aspC || '\u0000', '') : ''}${bg}${vig}${X('over', '', st, edit)}${frameHtml(st.frame)}${center}${strokesSvg(st.strokes)}${(st.layers || []).map((L, i) => layerHtml(L, i, edit, st)).join('')}${st.music ? `<div class="st-musicchip">${I('music', 14)} ${U(st.music.name)}</div>` : ''}</div>`;
  }

  // ---------- १. होम ----------
  function cardPreview(st) {
    if (st.kind === 'photo') return `<div class="st-cprev photo ${st.blur || SET.dataLimit ? 'blur' : ''}">${st.mediaId ? `<img data-media="${esc(st.mediaId)}" alt="">` : `<img src="${esc(st.img)}" alt="" loading="lazy">`}${(st.layers || []).find((l) => l.t === 'text') ? `<span>${esc(st.layers.find((l) => l.t === 'text').text)}</span>` : ''}${st.once ? '<em>एकदाच पाहता येईल</em>' : ''}</div>`;
    if (st.kind === 'video') return `<div class="st-cprev photo"><div class="st-vidph">${I('play', 26)}</div><span>${esc(st.caption || 'व्हिडिओ स्टेटस')}</span></div>`;
    if (st.kind === 'voice') { const bars = [8, 14, 10, 20, 16, 24, 12, 18, 22, 10, 16, 26, 14, 20, 12, 8, 18, 24, 16, 10, 22, 14, 18, 12, 20, 26, 10, 16, 22, 12]; return `<div class="st-cprev voice"><div class="t">${esc((st.voice.caption || 'व्हॉईस स्टेटस').slice(0, 60))}</div><div class="w"><span class="pb">${I('play', 12)}</span>${bars.map((b, k) => `<i style="height:${b}px;${k > 10 ? 'opacity:.45' : ''}"></i>`).join('')}<small>${MR(Math.floor(st.voice.dur / 60))}:${MR(String(Math.round(st.voice.dur % 60)).padStart(2, '0'))}</small></div></div>`; }
    if (st.kind === 'rate') return `<div class="st-cprev rate"><b>${U(st.rate.title)}</b>${st.rate.rows.slice(0, 3).map((r) => `<div><span>${esc(r[0])}</span><b>₹${esc(r[1])}</b></div>`).join('')}</div>`;
    const poll = (st.layers || []).find((l) => l.t === 'poll'); const txt = (st.layers || []).find((l) => l.t === 'text'); const cnt = (st.layers || []).find((l) => l.t === 'count');
    let h = `<div class="st-cprev text" style="background:${st.dark ? st.bg : 'linear-gradient(90deg,#fff7e6,#fdf0f7)'}">`;
    if (txt) h += `<div class="t" style="${st.dark ? '' : ''}">${U(txt.text)}</div>`;
    if (cnt) h += `<div class="t">⏳ ${esc(cnt.label)}, ${MR(Math.max(0, Math.ceil((cnt.date - Date.now()) / DAY)))} दिवस बाकी</div>`;
    if (poll) { const tot = poll.votes.reduce((a, b) => a + b, 0) || 1; h += poll.opts.map((o, k) => `<div class="pr"><span>${U(o)} (${MR(Math.round(poll.votes[k] * 100 / tot))}%)</span><div><i style="width:${Math.round(poll.votes[k] * 100 / tot)}%"></i></div></div>`).join(''); }
    return h + '</div>';
  }
  function homeView() {
    const L = live().filter((s) => !s.mine);
    const snoozed = (n) => SET.snooze[n] && SET.snooze[n] > Date.now();
    const muted = (n) => SET.muted.includes(n) || snoozed(n);
    let list = L;
    if (S.chip === 'fam' || S.chip === 'fr' || S.chip === 'work') list = L.filter((s) => person(s.author).g === S.chip);
    if (S.chip === 'fav') list = L.filter((s) => SET.fav.includes(s.author));
    if (S.chip === 'mute') list = L.filter((s) => muted(s.author)); else list = list.filter((s) => !muted(s.author));
    if (S.q) list = list.filter((s) => s.author.includes(S.q) || JSON.stringify(s.layers || '').includes(S.q) || (s.caption || '').includes(S.q));
    const byA = {}; list.forEach((s) => { (byA[s.author] = byA[s.author] || []).push(s); });
    const authors = Object.keys(byA).map((a) => { const arr = byA[a].sort((x, y) => x.time - y.time); return { a, arr, last: arr[arr.length - 1], unseen: arr.filter((s) => !seen.includes(s.id)).length }; }).sort((x, y) => (y.unseen > 0) - (x.unseen > 0) || y.last.time - x.last.time);
    const mine = live().filter((s) => s.mine).sort((a, b) => a.time - b.time);
    const sched = items.filter((s) => s.mine && s.schedAt && s.schedAt > Date.now());
    const mem = getJ(MEM_KEY, []); const yr = mem.find((m) => { const d = new Date(m.time), t = new Date(); return d.getDate() === t.getDate() && d.getMonth() === t.getMonth() && d.getFullYear() < t.getFullYear(); });
    const drafts = getJ(DRAFT_KEY, []);
    const CHIP_L = { all: 'सगळे मित्र', fam: 'कुटुंब', fr: 'मित्र', work: 'काम', fav: 'फेव्हरेट्स', mute: 'म्यूट / स्नूझ' };
    const snip = (st) => { const t = (st.layers || []).find((l) => l.t === 'text'); if (t) return t.text; if (st.caption) return st.caption; if (st.kind === 'voice') return '🎙️ ' + (st.voice.caption || 'व्हॉईस स्टेटस'); if (st.kind === 'rate') return '📈 ' + st.rate.title; if (st.kind === 'video') return '🎬 व्हिडिओ'; const c = (st.layers || []).find((l) => l.t === 'count'); if (c) return '⏳ ' + c.label; const pl = (st.layers || []).find((l) => l.t === 'poll'); if (pl) return '📊 ' + pl.q; return '📷 फोटो'; };
    // ---- गोधडी: प्रत्येक मित्राचा बुडबुडा, आतच त्याचा स्टेटस ----
    const sun = (st) => { const h = Math.max(0.03, Math.min(1, 1 - (Date.now() - st.time) / DAY)), c = 2 * Math.PI * 21; return `<svg class="sq-sun" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="21"/><circle class="v" cx="23" cy="23" r="21" stroke-dasharray="${(c * h).toFixed(1)} ${c.toFixed(1)}"/></svg>`; }; // किती तास उरले
    const face = (a, st) => `<span class="sq-av">${avatar(a, 38, '')}${sun(st)}</span>`;
    const hue = (a) => [...a].reduce((k, c) => (k * 31 + c.charCodeAt(0)) % 997, 7) % 6;
    const txt = (st) => ((st.layers || []).find((l) => l.t === 'text') || {}).text || '';
    const inside = (st) => {
      if (st.once) return `<div class="sq-in once"><img class="ic" src="./img/rl/rl_eyeoff.webp" alt=""><b>एकदाच पाहता येईल</b></div>`;
      if (st.kind === 'photo') { const t = txt(st) || st.caption || ''; return `<div class="sq-in ph ${st.blur || SET.dataLimit ? 'blur' : ''}">${st.mediaId ? `<img class="cv" data-media="${esc(st.mediaId)}" alt="">` : `<img class="cv" src="${esc(st.img)}" alt="" loading="lazy">`}${t ? `<p>${U(t.slice(0, 60))}</p>` : ''}</div>`; }
      if (st.kind === 'video') return `<div class="sq-in ph"><video class="cv" muted playsinline preload="metadata" data-vth="${esc(st.mediaId || '')}"></video><img class="pl" src="./img/vd/v_play.webp" alt="">${st.caption ? `<p>${U(st.caption.slice(0, 60))}</p>` : ''}</div>`;
      if (st.kind === 'voice') return `<div class="sq-in vo"><div><img class="ic" src="./img/cl/cl_mic.webp" alt=""><span class="wv">${[9, 16, 24, 13, 28, 19, 26, 11, 20, 14].map((h) => `<i style="height:${h}px"></i>`).join('')}</span></div><b>${st.voice.caption ? U(st.voice.caption.slice(0, 44)) : 'आवाजाचा स्टेटस'}</b></div>`;
      if (st.kind === 'rate' && st.rate) return `<div class="sq-in rt"><b>${U(st.rate.title)}</b>${st.rate.rows.slice(0, 3).map((r) => `<span>${U(r[0])}<em>₹${esc(r[1])}</em></span>`).join('')}</div>`;
      const pl = (st.layers || []).find((l) => l.t === 'poll'), cn = (st.layers || []).find((l) => l.t === 'count'), t = txt(st) || (cn && cn.label) || (pl && pl.q) || st.caption || snip(st);
      return `<div class="sq-in tx" style="background:${st.bg || '#4c1d95'};color:${st.dark ? '#2a1450' : '#fff'}"><b>${U(t.slice(0, 90))}</b>${pl ? '<small>📊 मत द्या</small>' : cn ? `<small>⏳ ${MR(Math.max(0, Math.ceil((cn.date - Date.now()) / DAY)))} दिवस बाकी</small>` : ''}</div>`;
    };
    const fresh = authors.filter((x) => x.unseen), old = authors.filter((x) => !x.unseen), shown = S.showAll ? fresh : fresh.slice(0, 12);
    const card = ({ a, arr, last, unseen }) => { const st = arr.find((x) => !seen.includes(x.id)) || last; const cap = snip(st), own = txt(st) || st.caption || (st.voice && st.voice.caption);
      return `<div class="sq-c h${hue(a)}" role="button" tabindex="0" onclick="stOpenAuthor('${esc(a)}')" onkeydown="if(event.key==='Enter')this.click()">
        ${face(a, st)}<span class="sq-t"><b>${U(a)}${SET.fav.includes(a) ? ' ⭐' : ''}</b><p>${own ? U(cap.slice(0, 70)) : esc(cap)}</p><small>${ago(st.time)}${unseen > 1 ? ` <em>${MR(unseen)} नवीन</em>` : ''}</small></span>
        ${inside(st)}<button class="sq-m" onclick="event.stopPropagation();stAuthorMenu('${esc(a)}')" aria-label="पर्याय">${I('more', 16)}</button></div>`; };
    const noF = !L.length && !S.q && S.chip === 'all';
    return `<div class="sq-home"><div class="sq-top"><h2>स्टेटस</h2><button class="sq-f" onclick="stFilterSheet()">${CHIP_L[S.chip]} ▾</button><span></span><button class="sq-o" onclick="stSearch()" aria-label="शोधा">${I('search', 19)}</button><button class="sq-o" onclick="stGo('settings')" aria-label="स्टेटस सेटिंग्ज">${I('more', 19)}</button></div>
      ${S.searching ? `<div class="st-searchw">${I('search', 17)}<input id="stQ" placeholder="नाव किंवा मजकूर शोधा…" value="${esc(S.q)}" oninput="stQ(this.value)"><button onclick="stSearch(0)" aria-label="बंद">${I('x', 16)}</button></div>` : ''}
      <div class="sq-me one" role="button" tabindex="0" onclick="stMine()" onkeydown="if(event.key==='Enter')this.click()">${mine.length ? `<span onclick="event.stopPropagation();stOpenAuthor('${ME.n}')">${face(ME.n, mine[mine.length - 1])}</span>` : `<span class="sq-av">${avatar(ME.n, 38, '')}</span>`}<b>माझा स्टेटस</b></div>
      ${sched.length || drafts.length ? `<div class="st-minirow">${sched.length ? `<button onclick="stGo('sched')">${I('cal', 15)} ${MR(sched.length)} शेड्यूल्ड</button>` : ''}${drafts.length ? `<button onclick="stGo('drafts')">${I('bookmark', 15)} ${MR(drafts.length)} ड्राफ्ट्स</button>` : ''}<button onclick="stGo('memories')">${I('heart', 15)} आठवणी</button></div>` : ''}
      ${yr ? `<div class="st-memcard" onclick="stViewMemory('${yr.id}')"><span>🕰️</span><div><b>मागच्या वर्षी आज</b><small>तुमचा स्टेटस पुन्हा पाहा आणि शेअर करा</small></div>${I('chev', 18)}</div>` : ''}
      ${shown.length ? `<div class="sq-h"><b>${S.chip === 'mute' ? 'म्यूट केलेले' : 'नवीन'}</b><i>${MR(fresh.length)}</i>${fresh.length > 12 ? `<button onclick="stShowAll()">${S.showAll ? 'कमी दाखवा' : 'सगळे दाखवा'}</button>` : ''}</div><div class="sq-g">${shown.map(card).join('')}</div>` : ''}
      ${old.length ? `<div class="sq-h"><b>पाहिलेले</b></div><div class="sq-g seen">${old.map(card).join('')}</div>` : ''}
      ${authors.length ? '' : noF ? `<div class="sq-no"><img src="./img/mu/group.webp" alt=""><b>मित्रांचे स्टेटस इथे दिसतील</b><small>आधी एक मित्र जोडा</small><button onclick="${REAL() ? 'TitviCloud.friend()' : "openTab('chats')"}">मित्र जोडा</button></div>` : `<div class="st-empty">${S.chip === 'mute' ? 'कोणालाही म्यूट केलेलं नाही.' : 'काही सापडलं नाही.'}</div>`}
      <div style="height:76px"></div></div>`;
  }

  // ---------- २. नवीन स्टेटस (शीट) ----------
  function newSheet() {
    const drafts = getJ(DRAFT_KEY, []);
    const mine = live().filter((x) => x.mine).sort((a, b) => a.time - b.time), n = mine.length;
    const mk = (fn, ic, t) => `<button class="sq-b" onclick="stCloseSheet();${fn}"><img src="./img/${ic}.webp" alt=""><b>${t}</b></button>`;
    return `<div class="st-sheet" onclick="stCloseSheet()"><div class="st-sheetbox sq-sh" onclick="event.stopPropagation()"><div class="st-handle"></div>
      ${n ? `<button class="sq-see" onclick="stCloseSheet();stOpenAuthor('${ME.n}')"><span class="sq-av">${avatar(ME.n, 40, '')}</span><span><b>माझा स्टेटस पाहा</b><small>${MR(n)} स्टेटस • 👀 ${MR(mine.reduce((a, x) => a + (x.views || 0), 0))} जणांनी पाहिलं • ${left(mine[n - 1].time)}</small></span>${I('chev', 18)}</button>` : ''}
      <div class="sq-shh">${n ? 'आणखी एक टाका' : 'नवीन स्टेटस टाका'}</div>
      <div class="sq-mk3">${mk("stPick('camera')", 'rl/rl_camera', 'कॅमेरा')}${mk("stPick('image')", 'rl/rl_gallery', 'फोटो')}${mk("stPick('video')", 'vd/v_play', 'व्हिडिओ')}${mk("stGo('voice')", 'cl/cl_mic', 'आवाज')}${mk('stTextNew()', 'rl/rl_pencil', 'लिहा')}${mk('stTemplates()', 'rl/rl_wand', 'तयार')}</div>
      ${drafts.length ? `<button class="st-linkbtn" onclick="stCloseSheet();stGo('drafts')">${I('bookmark', 15)} ${MR(drafts.length)} ड्राफ्ट्स पूर्ण करा</button>` : ''}</div></div>`;
  }
  const QUOTES = ['मेहनतीला पर्याय नाही, सातत्य असेल तर यश नक्की!', 'प्रयत्नांती परमेश्वर.', 'जिथे इच्छा, तिथे मार्ग.', 'आजचा दिवस तुमचा आहे, मनापासून जगा!', 'छोटे छोटे प्रयत्न मोठे यश घडवतात.', 'वाचाल तर वाचाल.', 'हसत राहा, पुढे चालत राहा.', 'शिस्त हीच यशाची पहिली पायरी.', 'स्वप्नं मोठी ठेवा आणि मेहनत त्याहून मोठी.', 'चांगले विचार, चांगले दिवस.'];
  const FESTS = [['दीपावलीच्या हार्दिक शुभेच्छा! 🪔', '#7c2d12', '#ea580c'], ['गणपती बाप्पा मोरया! 🙏', '#9a3412', '#f59e0b'], ['गुढीपाडव्याच्या शुभेच्छा! 🚩', '#be185d', '#f97316'], ['मकर संक्रांतीच्या शुभेच्छा! तिळगूळ घ्या, गोड बोला 🪁', '#0e7490', '#f59e0b'], ['होळीच्या रंगीत शुभेच्छा! 🎨', '#7e22ce', '#ec4899'], ['दसऱ्याच्या हार्दिक शुभेच्छा! 🌼', '#b45309', '#facc15'], ['शिवजयंतीच्या शुभेच्छा! जय शिवराय 🚩', '#9a3412', '#dc2626'], ['नववर्षाच्या हार्दिक शुभेच्छा! 🎉', '#1e1b4b', '#7c3aed']];
  function templatesSheet() {
    return `<div class="st-sheet" onclick="stCloseSheet()"><div class="st-sheetbox" onclick="event.stopPropagation()"><div class="st-handle"></div>
      <div class="st-sh"><div><b>टेम्प्लेट्स</b><small>एक निवडा, मग बदला</small></div><button class="st-x" onclick="stCloseSheet()" aria-label="बंद">${I('x', 18)}</button></div>
      <div class="st-tgrid">
        <button onclick="stCloseSheet();stTplQuote()" style="background:linear-gradient(160deg,#fef3c7,#fcd34d);color:#78350f"><small>सुविचार</small><b style="font-family:'Tiro Devanagari Marathi',serif">“प्रयत्नांती परमेश्वर.”</b><span>${MR(QUOTES.length)} सुविचार</span></button>
        <button onclick="stCloseSheet();stTplFest()" style="background:linear-gradient(160deg,#9a3412,#c2410c);color:#fff"><small>सण-उत्सव</small><b>दीपावलीच्या शुभेच्छा!</b><span>${MR(FESTS.length)} सण</span></button>
        <button onclick="stCloseSheet();stTplRate()" style="background:#fff;color:#065f46;border:1px solid #d1fae5"><small>बाजारभाव कार्ड</small><b>कापूस ₹७,२००</b><span>दर बदलून पोस्ट करा</span></button>
        <button onclick="stCloseSheet();stTplCount()" style="background:linear-gradient(160deg,#1e1b4b,#4338ca);color:#fff"><small>परीक्षा काउंटडाउन</small><b style="font-size:26px">१८ दिवस</b><span>तारीख निवडा</span></button>
        <button onclick="stCloseSheet();stTplWeather()" style="background:linear-gradient(160deg,#0ea5e9,#1d4ed8);color:#fff"><small>आजचं हवामान</small><b>☀️ ३०°</b><span>तुमच्या ठिकाणचं</span></button>
        <button onclick="stCloseSheet();stTplAsk()" style="background:linear-gradient(160deg,#fdf2f8,#ede9fe);color:#5b21b6"><small>प्रश्न विचारा</small><b>मला काहीही विचारा!</b><span>मित्र उत्तर लिहितील</span></button>
      </div></div></div>`;
  }

  // ---------- ३. निवड (फोटो/व्हिडिओ) ----------
  let pickedQueue = [];
  window.stPick = (kind, onNone) => {
    const inp = document.createElement('input'); inp.type = 'file';
    inp.accept = kind === 'gallery' ? 'image/*,video/*' : kind === 'video' ? 'video/*' : 'image/*'; if (kind === 'camera') inp.capture = 'environment'; if (kind === 'image' || kind === 'gallery') inp.multiple = true;
    // गॅलरी न निवडता बंद केली तर (onNone) बाकीची बटणं दाखवा; आधी ती क्षणभर चमकू नयेत
    let got = false; const none = () => { if (got || !onNone) return; got = true; if (S.view === 'home') onNone(); };
    if (onNone) { inp.addEventListener('cancel', none); const back = () => { if (document.hidden) return; window.removeEventListener('focus', back); document.removeEventListener('visibilitychange', back); setTimeout(() => { if (!(inp.files || []).length) none(); }, 1500); }; setTimeout(() => { window.addEventListener('focus', back); document.addEventListener('visibilitychange', back); }, 600); }
    inp.onchange = async () => { try {
      let fs = [...(inp.files || [])].slice(0, 10); if (!fs.length) { none(); return; } got = true;
      if (kind === 'gallery') { S.sheet = null; document.getElementById('stOverlay')?.remove(); const ph = fs.filter((f) => !/^video\//.test(f.type)); if (ph.length && ph.length < fs.length) toast('फोटो आधी घेतले. व्हिडिओ वेगळा निवडा.'); kind = ph.length ? 'image' : 'video'; if (ph.length) fs = ph; else if (fs.length > 1) toast('एका वेळी एकच व्हिडिओ घेतला'); }
      if (kind === 'video') {
        const f = fs[0]; if (f.size > 60 * 1048576) { alert('व्हिडिओ ६० MB पेक्षा लहान हवा.'); return; }
        toast('व्हिडिओ तयार होत आहे…'); const id = await window.TitviMedia.put(f); const url = URL.createObjectURL(f);
        const dur = await new Promise((r) => { const v = document.createElement('video'); v.preload = 'metadata'; v.onloadedmetadata = () => r(v.duration || 30); v.onerror = () => r(30); v.src = url; });
        startEditor({ kind: 'video', mediaId: id, localUrl: url, trim: [0, Math.min(30, dur)], dur, speed: 1, volOrig: 1, layers: [], strokes: [] }); return;
      }
      toast('फोटो तयार होत आहेत…');
      pickedQueue = [];
      let bad = 0;
      for (const f of fs) { const blob = await shrink(f); if (!blob) { bad++; continue; } const id = await window.TitviMedia.put(blob); pickedQueue.push({ kind: 'photo', mediaId: id, localUrl: URL.createObjectURL(blob), filter: 'none', layers: [], strokes: [] }); }
      if (!pickedQueue.length) { alert('हा फोटो उघडता आला नाही. तो HEIC प्रकारचा असेल, दुसरा फोटो निवडा, किंवा फोनच्या कॅमेरा सेटिंगमध्ये फोटो प्रकार JPEG ठेवा.'); return; }
      if (bad) toast(MR(bad) + ' फोटो उघडता आले नाहीत, बाकी जोडले');
      if (pickedQueue.length > 1) { S.stack.push(S.view); S.view = 'picked'; render(); } else startEditor(pickedQueue[0], []);
    } catch (e) { stErr(kind === 'video' ? 'व्हिडिओ जोडता आला नाही' : 'फोटो जोडता आला नाही', e); } };
    filePick(inp);
  };
  async function shrink(f) {
    const max = SET.dataLimit ? 720 : 1280, q = SET.dataLimit ? 0.62 : 0.84;
    // जड कॅमेरा फोटो जलद लहान करा (जास्त वेळ लागत होता)
    try {
      if (window.createImageBitmap) {
        const bmp = await createImageBitmap(f, { resizeQuality: 'medium' });
        const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
        const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
        c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); if (bmp.close) bmp.close();
        return await new Promise((r) => c.toBlob((b) => r(b || null), 'image/jpeg', q));
      }
    } catch (e) { /* जुन्या पद्धतीकडे */ }
    return new Promise((res) => { const img = new Image(); const u = URL.createObjectURL(f); img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob((b) => res(b || f), 'image/jpeg', q); }; img.onerror = () => { URL.revokeObjectURL(u); res(null); }; img.src = u; });
  }
  function pickedView() {
    return `<div class="st-lt">
      <div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>फोटो निवडले</b><small>${MR(pickedQueue.length)} फोटो • प्रत्येक वेगळा स्टेटस होईल</small></div><button class="st-newbtn" onclick="stEditPicked(0)">पुढे ${I('arrow', 16)}</button></div>
      <div class="st-pgrid">${pickedQueue.map((p, k) => `<div class="st-pg"><img src="${p.localUrl}" alt=""><span class="n">${MR(k + 1)}</span><button onclick="stPickRemove(${k})" aria-label="काढा">${I('x', 12)}</button></div>`).join('')}<button class="st-pg add" onclick="stPick('image')">${I('plus', 28)}<span>आणखी</span></button></div>
      <div class="st-bottom"><button class="st-grad big" onclick="stEditPicked(0)">एडिट करायला पुढे</button></div></div>`;
  }
  window.stPickRemove = (k) => { pickedQueue.splice(k, 1); if (!pickedQueue.length) { stBack(); return; } render(); };
  window.stEditPicked = (k) => startEditor(pickedQueue[k], pickedQueue);

  // ---------- ४. एडिटर ----------
  const COLORS = ['#ffffff', '#facc15', '#f97316', '#ec4899', '#a855f7', '#3b82f6', '#22c55e', '#111827'];
  // मजकुराच्या तयार शैली (टिटवीच्या स्वतःच्या)
  const TSTYLES = [['plain', 'साधा'], ['bold', 'ठळक'], ['tag', 'पट्टी'], ['glow', 'चमकदार'], ['outline', 'रेषा']];
  window.stTextStyle = (k) => { const L = ED().layers[S.ed.sel]; if (!L) return; const dark = ED().dark; const base = dark ? '#24124a' : '#ffffff';
    const set = { plain: { font: 'classic', box: '', shadow: 0, outline: 0 }, bold: { font: 'bold', box: '', shadow: 1, outline: 0 }, tag: { font: 'bold', box: 'rgba(255,255,255,.92)', shadow: 0, outline: 0, color: '#111827' }, glow: { font: 'neon', box: '', shadow: 0, outline: 0, color: '#f0abfc' }, outline: { font: 'bold', box: '', shadow: 0, outline: 1 } }[k];
    Object.assign(L, set); if (!set.color && k !== 'tag') L.color = base === '#ffffff' ? '#ffffff' : '#24124a'; render(); };
  const TBG = [W('#fff4e3', '#efe7ff'), W('#8b3dff', '#ec4899'), W('#f59e0b', '#dc2626'), W('#14b8a6', '#0f766e'), W('#60a5fa', '#4338ca'), W('#1e1b4b', '#4338ca'), W('#111827', '#374151'), W('#fecdd3', '#c4b5fd')];
  function startEditor(base, queue) {
    S.ed = Object.assign({ mode: 'move', sel: null, color: '#ffffff', brush: 6, tool: null, queue: queue || [], qi: queue ? Math.max(0, queue.indexOf(base)) : 0 }, { st: base });
    if (S.view !== 'editor') S.stack.push(S.view);
    S.view = 'editor'; render();
  }
  window.stTextNew = (text, bg, extra) => {
    const dark = !bg || bg === TBG[0] || bg === TBG[7];
    startEditor({ kind: 'text', bg: bg || TBG[0], dark, font: 'bold', layers: [{ t: 'text', text: text || 'तुमचा विचार इथे लिहा…', x: 50, y: 38, size: 30, color: dark ? '#24124a' : '#ffffff', font: 'bold', placeholder: !text }].concat(extra || []), strokes: [] });
    if (!text) setTimeout(() => stEditText(0), 120);
  };
  // टिटवी म्युझिकमधून गाण्यासह नवीन स्टेटस (गाण्याची क्लिप)
  window.stNewWithSong = (m, title, art) => {
    const bg = 'linear-gradient(160deg,#4a1d6e,#be185d 70%,#f97316)';
    startEditor({ kind: 'text', bg, dark: false, font: 'bold', layers: [{ t: 'text', text: title || m.name || 'आवडतं गाणं', x: 50, y: 40, size: 30, color: '#ffffff', font: 'bold' }], strokes: [], music: m });
  };
  // एडिटर v3: फोटो पूर्ण स्क्रीनवर; खाली एका वेळी एकच साधन उघडतं
  const DK = (fn, ic, l, c) => `<button class="st-dk" onclick="${fn}" aria-label="${l}"><span style="--a:${c[0]};--b:${c[1]}">${ic.length > 4 ? `<img src="./img/${ic}${ic.startsWith('ed/') ? '.svg' : '.webp'}" alt="">` : `<i>${ic}</i>`}</span><small>${l}</small></button>`;
  const seg = (list, on, fn) => `<div class="st-seg">${list.map(([k, l]) => `<button class="${on === k ? 'on' : ''}" onclick="${fn}('${k}')">${l}</button>`).join('')}</div>`;
  const rng = (l, min, max, v, fn, step) => `<label class="st-rng"><small>${l}</small><input type="range" min="${min}" max="${max}" step="${step || 1}" value="${v}" oninput="${fn}" aria-label="${l}"></label>`;
  const swatches = (cur, fn) => `<div class="st-colors">${[...COLORS, ...getJ('titvi_st_colors_v1', [])].filter((c, i, a) => a.indexOf(c) === i).map((c) => `<button class="${cur === c ? 'on' : ''}" style="background:${c}" onclick="${fn}('${c}')" aria-label="रंग"></button>`).join('')}<label class="st-cpick" title="स्वतःचा रंग">+<input type="color" value="${/^#[0-9a-f]{6}$/i.test(cur) ? cur : '#ffffff'}" onchange="stSaveColor(this.value)" aria-label="स्वतःचा रंग"></label></div>`;
  const ADJ = [['b', 'चमक', 50, 150, 100], ['c', 'कॉन्ट्रास्ट', 50, 150, 100], ['s', 'रंगत', 0, 200, 100], ['w', 'उबदार', 0, 80, 0], ['z', 'धूसर', 0, 12, 0], ['v', 'कडा गडद', 0, 100, 0]];
  function panelHtml(E, st, L) {
    const head = (t, extra) => `<div class="st-ph"><b>${t}</b><span></span>${extra || ''}<button class="st-okb" onclick="stPanel('')">${I('check', 15)} झालं</button></div>`;
    if (E.mode === 'draw') return head('ब्रश', `<button class="st-pill" onclick="stUndoStroke()">${I('undo', 14)} मागे</button>`) + seg([['pen', 'पेन'], ['mark', 'मार्कर'], ['neon', 'निऑन'], ['dash', 'ठिपके'], ['erase', 'खोडरबर']], E.bk || 'pen', 'stBk') + (E.bk === 'erase' ? '<p class="st-hint">खोडायच्या रेषेवर बोट फिरवा</p>' : swatches(E.color, 'stColor') + rng('जाडी', 2, 30, E.brush, 'stBrush(this.value)'));
    if (L && L.t === 'text') {
      const T = E.tt || 'font'; let b = '';
      if (T === 'style') b = `<div class="st-fonts">${TSTYLES.map(([k, l]) => `<button onclick="stTextStyle('${k}')">${l}</button>`).join('')}</div>`;
      if (T === 'font') b = `<div class="st-fonts">${[['bold', 'ठळक'], ['pretty', 'सुंदर'], ['hand', 'हाताक्षरी'], ['baloo', 'गुबगुबीत'], ['rozha', 'भारदस्त'], ['yatra', 'यात्रा'], ['modak', 'मोदक'], ['khand', 'उंच'], ['gotu', 'गोटू'], ['neon', 'निऑन'], ['classic', 'क्लासिक'], ['calli', 'सुलेखन'], ['type', 'टाइपरायटर']].map(([k, l]) => `<button class="${L.font === k ? 'on' : ''}" style="font-family:${FONTS[k]}" onclick="stLayerSet('font','${k}')">${l}</button>`).join('')}</div>`;
      if (T === 'color') b = swatches(L.color, 'stTxtColor');
      if (T === 'anim') b = `<div class="st-fonts">${ANIMS.map(([k, l]) => `<button class="${(L.anim || '') === k ? 'on' : ''}" onclick="stLayerSet('anim','${k}')">${l}</button>`).join('')}</div>`;
      if (T === 'fx') b = `<div class="st-fonts">${FXS.map(([k, l]) => `<button class="${(L.fx || '') === k ? 'on' : ''}" onclick="stLayerSet('fx','${k}')"><span class="${k ? 'fx-' + k : ''}" style="--tc:#fff">${l}</span></button>`).join('')}</div>`;
      if (T === 'box') b = `<div class="st-fonts"><button class="${!L.box ? 'on' : ''}" onclick="stLayerSet('box','')">बॉक्स नको</button>${[['rgba(255,255,255,.92)', '#111827'], ['rgba(17,24,39,.8)', '#ffffff'], ['linear-gradient(90deg,#7c3aed,#ec4899)', '#ffffff'], ['linear-gradient(90deg,#f59e0b,#ef4444)', '#ffffff'], ['linear-gradient(90deg,#10b981,#0ea5e9)', '#ffffff'], ['#fde047', '#422006']].map(([bg, c]) => `<button class="st-bxc" style="background:${bg}" onclick="stBoxStyle('${bg}','${c}')" aria-label="बॉक्सचा रंग"></button>`).join('')}<button class="${L.shadow ? 'on' : ''}" onclick="stLayerSet('shadow',${L.shadow ? 0 : 1})">सावली</button><button class="${L.outline ? 'on' : ''}" onclick="stLayerSet('outline',${L.outline ? 0 : 1})">बाह्यरेषा</button></div>`;
      if (T === 'pos') b = `<div class="st-fonts">${[['left', 'डावीकडे'], ['center', 'मध्ये'], ['right', 'उजवीकडे']].map(([a, l]) => `<button class="${(L.align || 'center') === a ? 'on' : ''}" onclick="stAlign('${a}')">${l}</button>`).join('')}<button onclick="stZ(1)">पुढे आणा</button><button onclick="stZ(-1)">मागे पाठवा</button><button onclick="stDupLayer()">कॉपी</button></div>${rng('पारदर्शकता', 20, 100, Math.round((L.opacity || 1) * 100), "stLayerSet('opacity',this.value/100,1)")}`;
      b = b || X('tab', '', T, L);
      return head('मजकूर', `<button class="st-pill" onclick="stEditText(${E.sel})">लिहा</button><button class="st-pill red" onclick="stDelLayer()" aria-label="काढा">${I('trash', 14)}</button>`) + (T === 'pos' ? rng('आकार', 14, 72, L.size || 26, "stLayerSet('size',+this.value,1)") : '') + b + seg([['font', 'फॉन्ट'], ['color', 'रंग'], ['anim', 'हालचाल'], ['fx', 'चमक'], ['style', 'शैली'], ['box', 'बॉक्स'], ['grad', 'दोन रंग'], ['gap', 'अंतर'], ['pos', 'जागा']], T, 'stTt');
    }
    if (L) return head('स्टिकर', `${['poll', 'quiz', 'ask', 'count', 'loc', 'link', 'tag', 'meter'].includes(L.t) ? `<button class="st-pill" onclick="stEditSticker(${E.sel})">बदला</button>` : ''}<button class="st-pill" onclick="stDupLayer()">कॉपी</button><button class="st-pill red" onclick="stDelLayer()" aria-label="काढा">${I('trash', 14)}</button>`) + X('lpanel', '', L, E);
    if (E.panel === 'x') return X('panel', '', head, E, st);
    if (E.panel === 'fx') return head('इफेक्ट') + `<div class="st-filters">${Object.keys(FILTERS).map((k) => `<button class="${(st.filter || 'none') === k ? 'on' : ''}" onclick="stFilter('${k}')"><img ${st.kind === 'photo' ? X('th', 'src="' + esc(st.localUrl || st.img) + '"', st) : `src="${IMG}sunrise.jpg"`} style="filter:${FILTERS[k]}" alt="">${FNAME[k]}</button>`).join('')}</div>` + (st.filter && st.filter !== 'none' ? rng('तीव्रता', 0, 100, st.fs == null ? 100 : st.fs, 'StX.fs(+this.value)') : '');
    if (E.panel === 'adj') { const A = ADJ.find((a) => a[0] === (E.ak || 'b')); const v = (st.adj || {})[A[0]]; return head('समायोजन', `<button class="st-pill" onclick="stResetPhoto()">मूळ</button>`) + rng(A[1], A[2], A[3], v == null ? A[4] : v, `stAdj('${A[0]}',+this.value)`) + `<div class="st-fonts"><button class="${st.flip ? 'on' : ''}" onclick="stFlip()">आरसा</button><button class="${st.fit ? 'on' : ''}" onclick="stFit()">पूर्ण फोटो दाखवा</button></div>` + seg(ADJ.map((a) => [a[0], a[1]]), A[0], 'stAk'); }
    if (E.panel === 'frame') return head('फ्रेम') + `<div class="st-fonts">${FRAMES.map(([k, l]) => `<button class="${(st.frame || '') === k ? 'on' : ''}" onclick="stFrame('${k}')">${l}</button>`).join('')}</div>`;
    if (E.panel === 'bg') return head('पार्श्वभूमी') + `<div class="st-bgs">${TBG.map((g) => `<button class="${st.bg === g ? 'on' : ''}" style="background:${g}" onclick="stBg('${g}')" aria-label="पार्श्वभूमी"></button>`).join('')}<button class="st-bgimgb" onclick="stAI('bg')" aria-label="AI पार्श्वभूमी">${I('spark', 16)}</button></div>`;
    if (E.panel === 'trim') return head('व्हिडिओ') + videoTools(st);
    return '';
  }
  function editorView() {
    needFonts();
    const E = S.ed, st = E.st; const L = E.sel != null ? st.layers[E.sel] : null;
    if (!L) E.full = 0; const pan = L && !E.full && E.mode !== 'draw' ? '' : panelHtml(E, st, L); const media = st.kind === 'photo' || st.kind === 'video';
    const tools = `<div class="st-etools"><button class="st-eb" onclick="stEdClose()" aria-label="बंद">${I('x', 20)}</button><span style="flex:1"></span>
      ${X('bar', '', st, I)}</div>`;
    const queue = E.queue.length > 1 ? `<div class="st-qstrip">${E.queue.map((q, k) => `<button class="${k === E.qi ? 'on' : ''}" onclick="stQueueGo(${k})"><img src="${q.localUrl}" alt=""></button>`).join('')}</div>` : '';
    // रोज लागणारी मोजकीच बटणं, नावासकट. बाकी सगळं "आणखी" मध्ये.
    const dock = `<div class="st-dock nm">${DK('stAddText()', 'ed/text', 'मजकूर', ['#f5f3ff', '#ddd6fe'])}${DK('stStickers()', 'ed/sticker', 'स्टिकर', ['#fff1f2', '#fda4af'])}${st.kind === 'video' ? DK("stPanel('trim')", 'ed/trim', 'कापा', ['#f0f9ff', '#bae6fd']) : ''}${st.kind === 'rate' ? DK('stTplRate(1)', 'ed/rate', 'दर बदला', ['#f0fdf4', '#bbf7d0']) : ''}${DK('stMusic()', 'ed/music', 'गाणं', ['#fdf2f8', '#fbcfe8'])}<button class="st-dk mo" onclick="stMore()" aria-label="आणखी"><span><i></i><i></i><i></i></span><small>आणखी</small></button></div>`;
    return `<div class="st-editor v3"><div class="st-canvaswrap">${stageHtml(st, true)}<svg class="st-drawlive" id="stDrawSvg" viewBox="0 0 100 100" preserveAspectRatio="none" style="pointer-events:${E.mode === 'draw' ? 'auto' : 'none'}"></svg></div>${tools}${queue}${pan ? '' : dock}
      <div class="st-ebottom ${pan ? 'pan' : ''}">${pan || `${L && !E.full ? X('mini', '', L, E) : ''}${!L && !(st.layers || []).length && E.mode !== 'draw' ? `<p class="st-how"><b>${media ? 'लिहायला फोटोवर दाबा' : 'लिहायला कुठेही दाबा'}</b><span>रंग बदलायला बोट डावी-उजवीकडे सरकवा</span></p>` : ''}<div class="st-row end"><button class="st-who" onclick="stShareGo()" aria-label="कोणाला दिसेल?">${I(audNow()[2], 17)}<span>${audNow()[0]}</span><i></i></button><button class="st-post" onclick="stQuick()">${E.queue.length > 1 ? 'सर्व ' + MR(E.queue.length) + ' पोस्ट करा' : 'पोस्ट करा'} ${I('send', 17)}</button></div>`}</div></div>`;
  }
  function videoTools(st) {
    const d = st.dur || 30; const s = st.trim[0], e = st.trim[1];
    return `<div class="st-trim"><div class="th"><b>${I('scissors', 15)} ट्रिम</b><span>${MR(Math.round(e - s))} सेकंद (${MR(s.toFixed(0))} – ${MR(e.toFixed(0))})</span></div>
      <label>सुरुवात<input type="range" min="0" max="${Math.max(0, d - 1).toFixed(1)}" step="0.5" value="${s}" oninput="stTrim(0,+this.value)"></label>
      <label>शेवट<input type="range" min="1" max="${d.toFixed(1)}" step="0.5" value="${e}" oninput="stTrim(1,+this.value)"></label>
      <div class="st-row">${[0.5, 1, 1.5, 2].map((v) => `<button class="st-pill ${st.speed === v ? 'on' : ''}" onclick="stSpeed(${v})">${MR(v)}x</button>`).join('')}<button class="st-pill ${st.volOrig ? 'on' : ''}" onclick="stVolOrig()">${I('vol', 14)} मूळ आवाज</button></div></div>`;
  }
  const AUD = { all: ['सर्व संपर्क', 'तुमचे सगळे टिटवी संपर्क', 'globe'], fam: ['कुटुंब व मित्र', 'कुटुंब आणि मित्रांना', 'home'], work: ['फक्त काम', 'ऑफिस व व्यवसायाचे संपर्क', 'bag'], close: ['जवळचे वर्तुळ', 'तुमच्या फेव्हरेट्सना', 'heart'] };

  // एडिटर कृती
  const ED = () => S.ed && S.ed.st;
  window.stEdClose = async () => {
    const st = ED(); const dirty = st && ((st.layers || []).some((l) => !l.placeholder) || (st.strokes || []).length || st.kind !== 'text');
    if (dirty && !(await window.titviConfirm('हा स्टेटस सोडायचा? (नंतर करायचा असेल तर नको दाबा, मग आणखी → जपून ठेवा)'))) return;
    stopMedia(); S.ed = null; pickedQueue = []; setTimeout(() => X('clean', 0, items), 50); S.view = 'home'; S.stack = []; render();
  };
  const audNow = () => AUD[audKeys().includes(SET.aud) ? SET.aud : 'all'];
  // एका दाबात पोस्ट. कोणाला दिसेल ते शेजारच्या बटणावर दिसतं आणि तिथे बदलता येतं.
  window.stQuick = () => { if (S.view !== 'editor') return; window.stTextDone(); window.stShareGo(); if (S.view === 'share') window.stPost(); };
  window.stAddText = () => { const st = ED(); st.layers.push({ t: 'text', text: 'नवीन मजकूर', placeholder: true, x: 50, y: 56, size: 28, color: st.dark ? '#24124a' : '#ffffff', font: 'bold', shadow: st.kind === 'photo' ? 1 : 0 }); S.ed.sel = st.layers.length - 1; S.ed.mode = 'move'; S.ed.full = 0; S.ed.panel = ''; render(); stEditText(S.ed.sel); };
  // मजकूर थेट फोटोवर लिहायचा: मधे अक्षरं, खाली रंग आणि फॉन्ट. फोटोवर कुठेही दाबलं की झालं.
  let tx = null; const TF = [['bold', 'ठळक'], ['pretty', 'सुंदर'], ['hand', 'हाताक्षरी'], ['baloo', 'गुबगुबीत'], ['yatra', 'यात्रा'], ['modak', 'मोदक'], ['neon', 'निऑन'], ['calli', 'सुलेखन']];
  window.stEditText = (i) => {
    const st = ED(), L = st && st.layers[i]; if (!L) return; if (tx) window.stTextDone(); const E = S.ed; E.mode = 'move'; E.panel = ''; E.full = 0; E.sel = null;
    const t0 = Date.now(), d = document.createElement('div'); d.className = 'sx-txt'; const dots = [...new Set(['#ffffff', '#111827', '#fde047', '#ef4444', '#ec4899', '#8b5cf6', '#0ea5e9', '#22c55e', '#f97316', ...COLORS])].slice(0, 16);
    d.innerHTML = `<div class="tt"><button type="button" data-a="del" aria-label="काढा">${I('trash', 18)}</button><span></span><button type="button" class="ok" data-a="ok">${I('check', 16)} झालं</button></div><textarea id="stTxtIn" rows="1" maxlength="300" placeholder="इथे लिहा…" aria-label="मजकूर"></textarea><div class="tb"><div class="tc">${dots.map((c) => `<button type="button" data-c="${c}" style="background:${c}" aria-label="रंग"></button>`).join('')}</div><div class="tf">${TF.map(([k, l]) => `<button type="button" data-f="${k}" style="font-family:${FONTS[k].replace(/"/g, "'")}">${l}</button>`).join('')}<button type="button" data-a="more">आणखी…</button></div></div>`;
    document.body.appendChild(d); const t = d.querySelector('textarea'), el = document.querySelector(`#stStage .st-l[data-i="${i}"]`); if (el) el.style.visibility = 'hidden'; const wrap = document.querySelector('.st-editor'); if (wrap) wrap.classList.add('sx-ty');
    t.value = L.placeholder ? '' : L.text; tx = { L, st, d, t };
    const look = () => { const n = t.value.length; t.style.color = t.style.webkitTextFillColor = L.color || '#fff'; t.style.fontFamily = FONTS[L.font] || ''; t.style.fontSize = (n > 120 ? 20 : n > 50 ? 25 : 32) + 'px'; t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, innerHeight * 0.45) + 'px'; d.classList.toggle('lt', /^#(1|0|2)/.test(L.color || '')); d.querySelectorAll('[data-c]').forEach((b) => b.classList.toggle('on', b.dataset.c === L.color)); d.querySelectorAll('[data-f]').forEach((b) => b.classList.toggle('on', b.dataset.f === L.font)); };
    t.oninput = look; d.querySelector('.tb').onpointerdown = (e) => { tx.sx = e.clientX; }; d.addEventListener('mousedown', (e) => { if (e.target !== t) e.preventDefault(); });
    d.onclick = (e) => { const b = e.target.closest('button'); if (Date.now() - t0 < 400) return; if (!b) { if (e.target === d) window.stTextDone(); return; } if (b.dataset.c) { L.color = b.dataset.c; if (['gold', 'rain', 'fire', 'ice'].includes(L.fx)) L.fx = ''; delete L.grad; look(); } else if (b.dataset.f) { L.font = b.dataset.f; look(); } else if (b.dataset.a === 'del') { t.value = ''; window.stTextDone(); } else if (b.dataset.a === 'more') { const k = st.layers.indexOf(L); window.stTextDone(); if (st.layers.includes(L)) { S.ed.sel = k; X('full', 0, 'anim'); } } else window.stTextDone(); };
    const vv = window.visualViewport; tx.fit = () => { d.style.top = (vv ? vv.offsetTop : 0) + 'px'; d.style.height = (vv ? vv.height : innerHeight) + 'px'; }; if (vv) { vv.addEventListener('resize', tx.fit); vv.addEventListener('scroll', tx.fit); } tx.fit(); look(); t.focus(); t.setSelectionRange(t.value.length, t.value.length);
  };
  window.stTextDone = () => {
    const m = tx; if (!m) return false; tx = null; const vv = window.visualViewport; if (vv) { vv.removeEventListener('resize', m.fit); vv.removeEventListener('scroll', m.fit); } const v = m.t.value.trim(); m.d.remove();
    if (v) { m.L.text = v; delete m.L.placeholder; } else { const k = m.st.layers.indexOf(m.L); if (k >= 0) m.st.layers.splice(k, 1); } if (S.ed) S.ed.sel = null; if (S.view === 'editor' && S.ed) { render(); if (v && !localStorage.getItem('titvi_st_h1')) { localStorage.setItem('titvi_st_h1', '1'); toast('एका बोटाने सरकवा, दोन बोटांनी मोठं करा. दाबलं की बदलता येईल.'); } } return true;
  };
  // रोज न लागणारी साधनं, नावासकट
  window.stMore = () => {
    const st = ED(), md = st.kind === 'photo' || st.kind === 'video', T = [md ? ["stPanel('fx')", 'ed/fx', 'रंगछटा'] : ["stPanel('bg')", 'ed/bg', 'मागचा रंग'], st.kind === 'photo' && ["stPanel('adj')", 'ed/adj', 'उजेड'], st.kind === 'photo' && ["stCrop()", 'ed/trim', 'क्रॉप'], ['stDraw()', 'ed/brush', 'ब्रश'], ["stPanel('frame')", 'ed/frame', 'फ्रेम'], ['StX.mention()', 'ed/tag', 'मित्राचं नाव'], ['stAI()', 'ed/ai', 'AI'], ['stSaveDraft()', 'ed/bg', 'जपून ठेवा'], (st.layers || []).length > 1 && ['StX.layers()', 'ed/sticker', 'थर'], ['StX.menu()', 'ed/fx', 'सगळी साधनं']].filter(Boolean);
    sheet('आणखी', `<div class="st-more">${T.map(([f, ic, l]) => `<button type="button" onclick="stMoreGo(this)" data-f="${f}"><img src="./img/${ic}.svg" alt=""><b>${l}</b></button>`).join('')}</div>`);
  };
  window.stCrop = () => window.StB.T.geo('crop');
  window.stMoreGo = (b) => { const f = b.dataset.f; closeSheet(); const m = /^([\w.]+)\((?:'(\w+)')?\)$/.exec(f); if (!m) return; const o = m[1].split('.'); setTimeout(() => (o[1] ? window[o[0]][o[1]] : window[o[0]])(...(m[2] ? [m[2]] : [])), 60); };
  window.stQuoteFill = () => { const t = document.getElementById('stTxtIn'); if (t) t.value = QUOTES[Math.floor(Math.random() * QUOTES.length)]; };
  window.stDictate = (id) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('या फोनमध्ये बोलून लिहिण्याची सोय नाही, Google कीबोर्डवरील 🎤 वापरा'); document.getElementById(id)?.focus(); return; }
    const r = new SR(); r.lang = 'mr-IN'; r.interimResults = false; r.onresult = (e) => { const t = document.getElementById(id); if (t) t.value = (t.value + ' ' + e.results[0][0].transcript).trim(); }; r.onerror = () => toast('आवाज ओळखता आला नाही'); r.start(); toast('बोला…');
  };
  window.stLayerSet = (k, v, noRender) => { const L = ED().layers[S.ed.sel]; if (!L) return; L[k] = v; if (noRender) { const el = document.querySelector(`#stStage .st-l[data-i="${S.ed.sel}"]`); if (el) { const tmp = document.createElement('div'); tmp.innerHTML = layerHtml(L, S.ed.sel, true, ED()); const n = tmp.firstChild; el.replaceWith(n); applyScale(n, L); } } else keepSc(render); };
  const tfm = (L) => (L.scale || L.rot) ? `translate(-50%,-50%) scale(${L.scale || 1}) rotate(${L.rot || 0}deg)` : '';
  function applyScale(el, L) { if (el && (L.scale || L.rot)) el.style.transform = tfm(L); }
  window.stDelLayer = () => stDelLayerI(S.ed.sel);
  // लेयर वर/खाली (फ्रंट/बॅक)
  window.stZ = (d) => { const st = ED(); const i = S.ed.sel; const j = i + d; if (i == null || j < 0 || j >= st.layers.length) return; [st.layers[i], st.layers[j]] = [st.layers[j], st.layers[i]]; S.ed.sel = j; render(); };
  function stDelLayerI(i) { ED().layers.splice(i, 1); S.ed.sel = null; render(); }
  window.stSel = (i) => { S.ed.sel = i; S.ed.full = 0; S.ed.panel = ''; render(); };
  const keepSc = (f) => { const o = [...document.querySelectorAll('.st-ebottom .st-seg,.st-ebottom .st-fonts,.st-ebottom .st-filters')].map((e) => [e.className, e.scrollLeft]); f(); o.forEach(([c, x]) => { const e = document.getElementsByClassName(c)[0]; if (e) e.scrollLeft = x; }); };
  window.stPanel = (k) => { const E = S.ed; E.panel = k; E.sel = null; E.mode = 'move'; render(); };
  window.stTt = (k) => { S.ed.tt = k; keepSc(render); };
  window.stAk = (k) => { S.ed.ak = k; keepSc(render); };
  window.stBk = (k) => { S.ed.bk = k; render(); };
  window.stTxtColor = (c) => { const L = ED().layers[S.ed.sel]; if (!L) return; L.color = c; if (['gold', 'rain', 'fire', 'ice'].includes(L.fx)) L.fx = ''; keepSc(render); };
  window.stFrame = (k) => { ED().frame = k; keepSc(render); };
  window.stFit = () => { const st = ED(); ['z', 'px', 'py'].forEach((k) => delete st[k]); st.fit = !st.fit; render(); };
  window.stUndoStroke = () => { const st = ED(); if (st.strokes && st.strokes.length) { st.strokes.pop(); render(); } };
  window.stDraw = () => { S.ed.panel = ''; S.ed.mode = S.ed.mode === 'draw' ? 'move' : 'draw'; S.ed.sel = null; render(); };
  window.stColor = (c) => { S.ed.color = c; render(); };
  window.stBrush = (v) => { S.ed.brush = +v; };
  window.stUndo = () => X('undo', 0);
  // शेवटचा मजकूर/स्टिकर/पोल कॉपी करा (थोडा सरकवून)
  window.stDupLayer = () => { const st = ED(); const L = st.layers[S.ed.sel]; if (!L) return; const c = JSON.parse(JSON.stringify(L)); c.x = Math.min(90, (c.x || 50) + 6); c.y = Math.min(90, (c.y || 50) + 6); st.layers.push(c); S.ed.sel = st.layers.length - 1; render(); };
  // फोटो आडवा फ्लिप (आरसा)
  window.stFlip = () => { const st = ED(); st.flip = !st.flip; render(); };
  window.stResetPhoto = () => { const st = ED(); st.adj = {}; st.flip = false; st.filter = 'none'; render(); };
  // मजकूराच्या बॉक्सला रंग/ग्रेडियंट
  window.stBoxStyle = (bg, color) => { const L = ED().layers[S.ed.sel]; if (!L) return; L.box = bg; L.color = color; render(); };
  // फोटोची चमक / कॉन्ट्रास्ट / रंगत (५०–१५०%)
  window.stAdj = (k, v) => { const st = ED(); st.adj = st.adj || {}; st.adj[k] = v; if (k === 'v') { let vg = document.querySelector('#stStage .st-vig'); if (!vg && v) { vg = document.createElement('div'); vg.className = 'st-vig'; const sg = document.getElementById('stStage'); if (sg) sg.insertBefore(vg, sg.children[1] || null); } if (vg) vg.style.background = v ? `radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(0,0,0,${(v / 100 * 0.75).toFixed(2)}) 100%)` : 'none'; return; } const img = document.querySelector('#stStage .st-bgimg'); if (img) { const a = st.adj; img.style.filter = `${FILTERS[st.filter || 'none']} ${adjF(a)}`; } };
  // मजकूर डावीकडे / मध्ये / उजवीकडे
  // स्वतःचा रंग जपून ठेवा आणि लगेच लेयरला लावा
  window.stSaveColor = (c) => { const L = ED().layers[S.ed.sel]; if (L) L.color = c; else S.ed.color = c; const list = getJ('titvi_st_colors_v1', []); if (!list.includes(c)) { list.unshift(c); setJ('titvi_st_colors_v1', list.slice(0, 12)); } render(); };
  window.stAlign = (a) => { const L = ED().layers[S.ed.sel]; if (!L) return; L.align = a; render(); };
  window.stFilter = (k) => { ED().filter = k; keepSc(render); };
  window.stBg = (g) => { const st = ED(); st.bg = g; st.dark = g === TBG[0] || g === TBG[7]; st.layers.forEach((l) => { if (l.t === 'text' && (l.color === '#24124a' || l.color === '#ffffff')) l.color = st.dark ? '#24124a' : '#ffffff'; }); render(); };
  window.stTrim = (k, v) => { const st = ED(); st.trim[k] = v; if (st.trim[1] - st.trim[0] > 30) { if (k === 0) st.trim[1] = st.trim[0] + 30; else st.trim[0] = st.trim[1] - 30; } if (st.trim[1] <= st.trim[0]) st.trim[k === 0 ? 1 : 0] = k === 0 ? v + 1 : Math.max(0, v - 1); const sp = document.querySelector('.st-trim .th span'); if (sp) sp.textContent = `${MR(Math.round(st.trim[1] - st.trim[0]))} सेकंद (${MR(st.trim[0].toFixed(0))} – ${MR(st.trim[1].toFixed(0))})`; const v2 = document.getElementById('stVid'); if (v2) v2.currentTime = st.trim[0]; };
  window.stSpeed = (v) => { ED().speed = v; render(); };
  window.stVolOrig = () => { ED().volOrig = ED().volOrig ? 0 : 1; render(); };
  window.stQueueGo = (k) => { const E = S.ed; E.qi = k; E.st = E.queue[k]; E.sel = null; render(); };
  window.stSaveDraft = () => {
    const st = ED(); const d = getJ(DRAFT_KEY, []);
    const copy = Object.assign({}, st); delete copy.localUrl; copy.draftAt = Date.now(); copy.id = 'd' + Date.now();
    d.unshift(copy); if (setJ(DRAFT_KEY, d.slice(0, 20))) toast('ड्राफ्ट सेव्ह झाला ✓ "नवीन स्टेटस" मध्ये मिळेल');
  };

  // ओढणे (drag) आणि ड्रॉइंग
  function bindStage() {
    const stage = document.getElementById('stStage'); if (!stage || S.view !== 'editor') return;
    const E = S.ed, st = E.st;
    stage.querySelectorAll('.st-l').forEach((el) => applyScale(el, st.layers[+el.dataset.i]));
    // एक बोट: हलवा. दोन बोटं (स्टिकरवर किंवा त्याच्या आसपास कुठेही): मोठं, लहान, फिरवा. खाली 🗑️ वर सोडलं की निघून जातं.
    let drag = null, pinch = null, dead = false, raf = 0; const ptrs = new Map(), box = stage.closest('.st-editor');
    const mid = (p) => [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2], dist = (p) => Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]), ang = (p) => Math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]) * 180 / Math.PI;
    const elOf = (i) => stage.querySelector(`.st-l[data-i="${i}"]`);
    const gap = (i, q) => { const el = elOf(i), L = st.layers[i]; if (!el || !L || L.lock) return 1e9; const r = el.getBoundingClientRect(); return Math.hypot(Math.max(r.left - q[0], 0, q[0] - r.right), Math.max(r.top - q[1], 0, q[1] - r.bottom)); };
    const near = (qs, max) => { let b = -1, bd = max; for (let i = (st.layers || []).length - 1; i >= 0; i--) { const d = Math.min(...qs.map((q) => gap(i, q))) - (E.sel === i ? 14 : 0); if (d < bd) { bd = d; b = i; } } return b; };
    const paint = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const g = pinch || drag; if (!g) return; const L = st.layers[g.i]; if (!L) return; g.el.style.left = L.x + '%'; g.el.style.top = L.y + '%'; g.el.style.transform = `translate(-50%,-50%) scale(${(L.scale || 1) * (g.bin ? 0.45 : 1)}) rotate(${L.rot || 0}deg)`; g.el.style.opacity = g.bin ? 0.55 : L.opacity == null ? '' : L.opacity; }); };
    stage.onpointerdown = (e) => {
      if (E.mode === 'draw' || dead) return; e.preventDefault(); ptrs.set(e.pointerId, [e.clientX, e.clientY]); try { stage.setPointerCapture(e.pointerId); } catch (x) {}
      const r = stage.getBoundingClientRect(), pts = [...ptrs.values()];
      if (pts.length === 1) { const i = near(pts, 20); if (i < 0) { X('bgDown', 0, e, ptrs, stage); return; } const L = st.layers[i]; drag = { i, el: elOf(i), r, sx: e.clientX, sy: e.clientY, x0: L.x, y0: L.y, moved: false }; return; }
      if (pts.length !== 2) return;
      const i = drag ? drag.i : near([...pts, mid(pts)], E.sel != null ? 90 : 34); if (i < 0) { X('bgDown', 0, e, ptrs, stage); return; }
      const L = st.layers[i], m = mid(pts); X('bgStop', 0); drag = null; X('guide', 0, null, stage); X('bin', 0, null, box); delete L.track; pinch = { i, el: elOf(i), r, d0: dist(pts) || 1, a0: ang(pts), m0: m, s0: L.scale || 1, r0: L.rot || 0, x0: L.x, y0: L.y }; if (box) box.classList.add('sx-mv');
    };
    stage.onpointermove = (e) => {
      if (dead || !ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      if (pinch) { const pts = [...ptrs.values()].slice(0, 2); if (pts.length < 2) return; const L = st.layers[pinch.i], m = mid(pts); let a = pinch.r0 + ang(pts) - pinch.a0; a = ((a + 180) % 360 + 360) % 360 - 180; for (const k of [-180, -90, 0, 90, 180]) if (Math.abs(a - k) < 5) a = k; L.scale = Math.max(0.3, Math.min(8, pinch.s0 * dist(pts) / pinch.d0)); L.rot = Math.round(a); L.x = Math.max(2, Math.min(98, pinch.x0 + (m[0] - pinch.m0[0]) / pinch.r.width * 100)); L.y = Math.max(2, Math.min(98, pinch.y0 + (m[1] - pinch.m0[1]) / pinch.r.height * 100)); paint(); return; }
      if (!drag) { X('bgMove', 0, e, ptrs, stage); return; }
      if (!drag.moved) { if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 7) return; drag.moved = true; if (box) box.classList.add('sx-mv'); }
      const L = st.layers[drag.i]; if (L.track) delete L.track; L.x = Math.max(2, Math.min(98, drag.x0 + (e.clientX - drag.sx) / drag.r.width * 100)); L.y = Math.max(2, Math.min(98, drag.y0 + (e.clientY - drag.sy) / drag.r.height * 100));
      drag.bin = X('bin', 0, e, box); if (!drag.bin) X('guide', 0, L, stage); paint();
    };
    stage.onpointerup = (e) => {
      if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId); X('guide', 0, null, stage); if (dead) { if (!ptrs.size) dead = false; return; }
      if (pinch) { const i = pinch.i; pinch = null; if (box) box.classList.remove('sx-mv'); if (E.sel !== i) E.full = 0; E.sel = st.layers[i] && st.layers[i].t === 'text' ? null : i; E.panel = ''; if (ptrs.size) { ptrs.clear(); } render(); return; }
      if (!drag) { X('bgUp', 0, e, ptrs, stage); return; } const d = drag; drag = null; X('bin', 0, null, box); if (box) box.classList.remove('sx-mv');
      if (d.bin) { stDelLayerI(d.i); toast('काढलं ✓ परत हवं तर ↶ दाबा'); return; }
      if (st.layers[d.i].t === 'text' && !st.layers[d.i].lock) { if (!d.moved) stEditText(d.i); else { E.sel = null; E.panel = ''; render(); } return; } if (!d.moved && E.sel === d.i && st.layers[d.i].t === 'tag') { X('mention', 0, d.i); return; } if (E.sel !== d.i) E.full = 0; E.sel = d.i; E.panel = ''; render(); X('hint', 0);
    };
    stage.onpointercancel = stage.onpointerup;
    const svg = document.getElementById('stDrawSvg'); if (!svg) return;
    let cur = null, poly = null, rub = false, rc = null;
    const at = (e) => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100, r]; };
    const erase = (e) => { const [x, y, r] = at(e); const n = (st.strokes || []).length; st.strokes = (st.strokes || []).filter((s) => !s.p.some((q, k) => { const o = s.p[k + 1] || q; for (let t = 0; t <= 1; t += 0.25) if (Math.hypot((q[0] + (o[0] - q[0]) * t - x) * r.width / 100, (q[1] + (o[1] - q[1]) * t - y) * r.height / 100) < 14 + s.w / 2) return true; return false; })); if (st.strokes.length !== n) { const d = stage.querySelector('.st-draw'); const tmp = document.createElement('div'); tmp.innerHTML = strokesSvg(st.strokes); if (d) { if (tmp.firstChild) d.replaceWith(tmp.firstChild); else d.remove(); } } };
    svg.onpointerdown = (e) => {
      if (E.mode !== 'draw' || cur) return; e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch (x) {}
      if (E.bk === 'erase') { rub = true; erase(e); return; }
      const [x, y, r0] = at(e); rc = r0; if (box) box.classList.add('sx-dr'); cur = { c: E.color, w: E.brush, k: E.bk || 'pen', p: [[x, y]] };
      poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); poly.setAttribute('fill', 'none'); poly.setAttribute('stroke', cur.c); poly.setAttribute('stroke-linecap', 'round'); poly.setAttribute('stroke-linejoin', 'round'); poly.setAttribute('vector-effect', 'non-scaling-stroke'); poly.style.cssText = `stroke-width:${cur.w}px;${BR(cur)}`; svg.appendChild(poly);
    };
    svg.onpointermove = (e) => { if (rub) { erase(e); return; } if (!cur) return; for (const c of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) { const x = (c.clientX - rc.left) / rc.width * 100, y = (c.clientY - rc.top) / rc.height * 100, l = cur.p[cur.p.length - 1]; if (Math.hypot(x - l[0], y - l[1]) < 0.35) continue; const w = [l[0] + (x - l[0]) * 0.72, l[1] + (y - l[1]) * 0.72]; cur.p.push(w); const q = svg.createSVGPoint(); q.x = w[0]; q.y = w[1]; poly.points.appendItem(q); } };
    svg.onpointerup = svg.onpointercancel = () => { if (box) box.classList.remove('sx-dr'); if (rub) { rub = false; return; } if (!cur) return; if (cur.p.length === 1) cur.p.push([cur.p[0][0] + 0.1, cur.p[0][1]]); st.strokes = st.strokes || []; st.strokes.push(cur); cur = null; render(); };
  }

  // ---------- ५. स्टिकर्स ----------
  const TEXT_STK = [['मस्त शेतकरी!', 'green'], ['जय महाराष्ट्र!', 'orange'], ['अभ्यास कट्टा', 'purple'], ['सुप्रभात! ☀️', 'amber'], ['लय भारी! 😎', 'dark'], ['मस्त वाटलं! ❤️', 'pink'], ['सराव सुरू! 🎯', 'blue'], ['मराठी कट्टा', 'orange'], ['शुभ रात्री 🌙', 'blue'], ['जिद्द! 🔥', 'orange'], ['आपला माणूस', 'pink'], ['गावाकडची मजा', 'green']];
  const EMO = ['😍', '😂', '🔥', '🙏', '👍', '❤️', '🎉', '🌾', '🚩', '☀️', '🌧️', '📚', '🎯', '🏏', '🪔', '🌼', '😎', '🥳', '💪', '🐦'];
  window.stStickers = (tab) => {
    S.ed.sel = null; S.ed.mode = 'move'; const t = tab || 'stk';
    const tabs = [['stk', 'स्टिकर्स'], ['poll', 'पोल'], ['quiz', 'क्विझ'], ['ask', 'प्रश्न'], ['loc', 'ठिकाण'], ['meter', 'इमोजी मीटर'], ['count', 'काउंटडाउन'], ['link', 'लिंक'], ['time', 'वेळ']];
    let body = '';
    if (t === 'stk') body = `<div class="st-stkgrid">${TEXT_STK.map(([s, c]) => `<button onclick="stAddLayer({t:'sticker',text:'${s}',style:'${c}',size:28})"><span class="st-stk" style="font-size:19px;color:${STK[c][1]};-webkit-text-stroke:.8px ${STK[c][0]};text-shadow:2px 2px 0 ${STK[c][0]}">${s}</span></button>`).join('')}</div><div class="st-emogrid">${EMO.map((e) => `<button onclick="stAddLayer({t:'emoji',text:'${e}',size:48})">${e}</button>`).join('')}</div>`;
    else if (t === 'poll') body = `<input id="kQ" class="st-in" placeholder="प्रश्न (उदा. रविवारी ट्रेक करूया?)" maxlength="80"><div class="st-row"><input id="kA" class="st-in" placeholder="हो" maxlength="24" style="flex:1"><input id="kB" class="st-in" placeholder="नाही" maxlength="24" style="flex:1"></div><button class="st-grad big" onclick="stMakePoll()">पोल जोडा</button>`;
    else if (t === 'quiz') body = `<input id="kQ" class="st-in" placeholder="प्रश्न (उदा. महाराष्ट्राची राजधानी?)" maxlength="80">${[0, 1, 2].map((k) => `<label class="st-qopt"><input type="radio" name="kC" value="${k}" ${k === 0 ? 'checked' : ''}><input id="kO${k}" class="st-in" placeholder="पर्याय ${MR(k + 1)}${k === 0 ? ' (बरोबर असल्यास टिक)' : ''}" maxlength="30"></label>`).join('')}<button class="st-grad big" onclick="stMakeQuiz()">क्विझ जोडा</button>`;
    else if (t === 'ask') body = `<input id="kQ" class="st-in" value="मला काहीही विचारा!" maxlength="60"><div class="st-note">मित्र उत्तर लिहितील; ती इनसाइट्समध्ये दिसतील आणि तुम्ही पुन्हा स्टेटसवर टाकू शकता.</div><button class="st-grad big" onclick="stAddLayer({t:'ask',q:document.getElementById('kQ').value||'मला काहीही विचारा!',answers:[]})">प्रश्न स्टिकर जोडा</button>`;
    else if (t === 'loc') body = `<input id="kL" class="st-in" placeholder="ठिकाण (उदा. येवला, नाशिक)" maxlength="40"><div class="st-row"><button class="st-pill" onclick="stGeo()">${I('pin', 14)} आत्ताचं ठिकाण</button></div><button class="st-grad big" onclick="stAddLayer({t:'loc',text:document.getElementById('kL').value||'माझं गाव'})">ठिकाण जोडा</button>`;
    else if (t === 'count') body = `<input id="kL" class="st-in" placeholder="कशाचं? (उदा. पोलीस भरती परीक्षा)" maxlength="40"><input id="kD" class="st-in" type="date"><button class="st-grad big" onclick="stMakeCount()">काउंटडाउन जोडा</button>`;
    else if (t === 'link') body = `<input id="kU" class="st-in" placeholder="https://…" inputmode="url"><input id="kT" class="st-in" placeholder="नाव (उदा. नवीन रील पाहा)" maxlength="40"><button class="st-grad big" onclick="stMakeLink()">लिंक जोडा</button>`;
    else if (t === 'meter') body = `<input id="kQ" class="st-in" placeholder="प्रश्न (उदा. किती आवडलं?)" maxlength="50"><div class="st-emogrid">${['😍', '🔥', '😂', '👏', '🙏', '💯'].map((e) => `<button onclick="stAddLayer({t:'meter',emo:'${e}',q:document.getElementById('kQ').value.trim()||'किती आवडलं?'})">${e}</button>`).join('')}</div><div class="st-note">इमोजी निवडला की मीटर जोडला जाईल. मित्र तो ओढून उत्तर देतील.</div>`;
    else if (t === 'time') body = `<button class="st-grad big" onclick="stAddLayer({t:'sticker',text:'${new Date().toLocaleTimeString(window.titviLoc(), { hour: '2-digit', minute: '2-digit' })}',style:'dark',size:34})">आत्ताची वेळ जोडा</button><button class="st-grad big" style="margin-top:8px" onclick="stAddLayer({t:'sticker',text:'${new Date().toLocaleDateString(window.titviLoc(), { weekday: 'long', day: 'numeric', month: 'long' })}',style:'purple',size:22})">आजची तारीख जोडा</button>`;
    sheet('स्टेटसमध्ये जोडा', `<div class="st-tabs">${tabs.map(([k, l]) => `<button class="${t === k ? 'on' : ''}" onclick="stStickers('${k}')">${l}</button>`).join('')}</div>${body}`);
  };
  window.stAddLayer = (L) => { closeSheet(); const st = ED(); const used = st.layers.map((l) => l.y); let y = 58; for (const c of [42, 28, 56, 16, 68]) { if (!used.some((u) => Math.abs(u - c) < 12)) { y = c; break; } } st.layers.push(Object.assign({ x: 50, y }, L)); S.ed.sel = st.layers.length - 1; S.ed.full = 0; S.ed.panel = ''; S.ed.mode = 'move'; render(); X('hint', 0); };
  const val = (id) => ((document.getElementById(id) || {}).value || '').trim();
  window.stMakePoll = () => { const q = val('kQ'); if (!q) { alert('प्रश्न लिहा'); return; } stAddLayer({ t: 'poll', q, opts: [val('kA') || 'हो', val('kB') || 'नाही'], votes: [0, 0] }); };
  window.stMakeQuiz = () => { const q = val('kQ'); const o = [0, 1, 2].map((k) => val('kO' + k)); const c = +(document.querySelector('input[name="kC"]:checked') || {}).value || 0; if (!q || o.filter(Boolean).length < 2 || !o[c]) { alert('प्रश्न, किमान २ पर्याय आणि बरोबर पर्याय निवडा'); return; } const keep = o.map((x, k) => [x, k]).filter((x) => x[0]); stAddLayer({ t: 'quiz', q, opts: keep.map((x) => x[0]), correct: keep.findIndex((x) => x[1] === c) }); };
  window.stMakeCount = () => { const d = val('kD'); if (!d) { alert('तारीख निवडा'); return; } stAddLayer({ t: 'count', label: val('kL') || 'मोठा दिवस', date: new Date(d + 'T09:00').getTime() }); };
  window.stMakeLink = () => { let u = val('kU'); if (!u) { alert('लिंक लिहा'); return; } if (!/^https?:\/\//.test(u)) u = 'https://' + u; stAddLayer({ t: 'link', url: u, title: val('kT') }); };
  window.stGeo = () => {
    if (!navigator.geolocation) { toast('ठिकाण मिळालं नाही'); return; }
    navigator.geolocation.getCurrentPosition(async (p) => {
      const el = document.getElementById('kL'); const ll = p.coords.latitude.toFixed(3) + ', ' + p.coords.longitude.toFixed(3);
      try { const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=mr&zoom=10&lat=${p.coords.latitude}&lon=${p.coords.longitude}`); const j = await r.json(); const a = j.address || {}; if (el) el.value = [a.village || a.town || a.city || a.county, a.state_district || a.state].filter(Boolean).join(', ') || ll; } catch (e) { if (el) el.value = ll; }
    }, () => toast('ठिकाणाची परवानगी द्या'), { timeout: 10000 });
  };
  window.stEditSticker = async (i) => {
    const L = ED().layers[i];
    if (L.t === 'tag') window.StX.mention(i);
    else if (L.t === 'poll' || L.t === 'ask' || L.t === 'meter') { const q = (await window.titviPrompt('प्रश्न:', L.q)); if (q) { L.q = q; render(); } }
    else if (L.t === 'loc') { const q = (await window.titviPrompt('ठिकाण:', L.text)); if (q) { L.text = q; render(); } }
    else if (L.t === 'count') { const q = (await window.titviPrompt('नाव:', L.label)); if (q) { L.label = q; render(); } }
    else if (L.t === 'link') { const q = (await window.titviPrompt('लिंक:', L.url)); if (q) { L.url = q; render(); } }
    else if (L.t === 'quiz') { const q = (await window.titviPrompt('प्रश्न:', L.q)); if (q) { L.q = q; render(); } }
  };

  // ---------- म्युझिक ----------
  window.stMusic = () => {
    const st = ED(); const m = st.music;
    sheet('पार्श्वसंगीत', `${m ? `<div class="st-musicrow">${I('music', 18)} <b>${U(m.name)}</b><button class="st-pill red" onclick="stMusicDel()">काढा</button></div>
      <label class="st-lab">गाण्याची सुरुवात: <b id="mS">${MR(m.start)}</b> सेकंद<input type="range" min="0" max="${Math.max(0, (m.dur || 60) - 15)}" value="${m.start}" oninput="stMusicSet('start',+this.value)"></label>
      <div class="st-row">${[15, 30].map((v) => `<button class="st-pill ${m.len === v ? 'on' : ''}" onclick="stMusicSet('len',${v},1)">${MR(v)} सेकंद</button>`).join('')}<button class="st-pill" onclick="stMusicPreview()">${I('play', 14)} ऐका</button></div>
      <label class="st-lab">आवाज: <b id="mV">${MR(Math.round(m.vol * 100))}%</b><input type="range" min="0.1" max="1" step="0.05" value="${m.vol}" oninput="stMusicSet('vol',+this.value)"></label>` : '<div class="st-note">फोनमधलं गाणं निवडा, स्टेटससोबत १५ किंवा ३० सेकंद वाजेल.</div>'}
      <button class="st-grad big" onclick="stMusicPick()">${I('music', 16)} ${m ? 'दुसरं गाणं निवडा' : 'गाणं निवडा'}</button>`);
  };
  window.stMusicPick = () => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*';
    inp.onchange = async () => { const f = inp.files && inp.files[0]; if (!f) return; if (f.size > 25 * 1048576) { alert('गाणं २५ MB पेक्षा लहान हवं'); return; } const id = await window.TitviMedia.put(f); const url = URL.createObjectURL(f); const dur = await new Promise((r) => { const a = new Audio(); a.onloadedmetadata = () => r(a.duration || 60); a.onerror = () => r(60); a.src = url; }); ED().music = { name: f.name.replace(/\.[^.]+$/, '').slice(0, 40), id, start: 0, len: 15, vol: 0.8, dur }; closeSheet(); render(); stMusic(); };
    filePick(inp);
  };
  window.stMusicSet = (k, v, re) => { const m = ED().music; m[k] = v; if (k === 'start') document.getElementById('mS').textContent = MR(v); if (k === 'vol') document.getElementById('mV').textContent = MR(Math.round(v * 100)) + '%'; if (re) stMusic(); };
  window.stMusicDel = () => { delete ED().music; closeSheet(); render(); };
  let prevAudio = null;
  window.stMusicPreview = async () => { const m = ED().music; if (prevAudio) { prevAudio.pause(); prevAudio = null; return; } const u = await window.TitviMedia.url(m.id); prevAudio = new Audio(u); prevAudio.volume = m.vol; prevAudio.currentTime = m.start; prevAudio.play().catch(() => {}); setTimeout(() => { if (prevAudio) { prevAudio.pause(); prevAudio = null; } }, m.len * 1000); };

  // ---------- AI टूल्स ----------
  const AIBG = [['sunrise.jpg', 'शेतावरचा सूर्योदय'], ['night.jpg', 'चांदणी रात्र'], ['rain.jpg', 'पावसाळी शेत'], ['fort.jpg', 'सह्याद्रीचा किल्ला'], ['view.jpg', 'डोंगरावरचं गाव'], ['village.jpg', 'गावची सकाळ']];
  function captionsFor(st) {
    const h = new Date().getHours(); const base = h < 11 ? ['शुभ सकाळ! नवा दिवस, नवी उमेद ☀️', 'सकाळची ताजी हवा आणि गरम चहा ☕'] : h < 17 ? ['आजचा दिवस मस्त चाललाय! 😊', 'कामात मन लावलं की वेळ कसा जातो कळत नाही'] : ['संध्याकाळचा गारवा आणि आपली माणसं ❤️', 'सूर्यास्ताचा हा सोनेरी क्षण… 🌅'];
    const byKind = { photo: ['माझं गाव, माझी ओळख 🚩', 'या क्षणाची आठवण कायम राहील ✨', 'निसर्गाच्या कुशीत 🌿'], video: ['हा क्षण नक्की पाहा! 🎬', 'आजचा छोटासा व्हिडिओ'], text: QUOTES.slice(0, 3), voice: ['माझा आवाज, माझं मत 🎙️'], rate: ['आजचे ताजे बाजारभाव, शेतकरी मित्रांनो नक्की पाहा 🌾'] };
    return base.concat(byKind[st.kind] || []);
  }
  window.stAI = (focus) => {
    const st = ED(); const caps = captionsFor(st);
    sheet('AI टूल्स', `<div class="st-aitabs"><b>${I('spark', 16)} AI बॅकग्राउंड</b><small>फोटोऐवजी तयार पार्श्वभूमी</small></div>
      <div class="st-aibg">${AIBG.map(([f, n]) => `<button onclick="stAIbg('${f}')"><img src="${IMG + f}" alt=""><span>${n}</span></button>`).join('')}</div>
      <div class="st-aitabs"><b>${I('spark', 16)} AI कॅप्शन सूचना</b><small>टॅप करा, स्टेटसवर जोडलं जाईल</small></div>
      ${caps.map((c) => `<button class="st-capt" onclick="stAICap(this.textContent)">${esc(c)}</button>`).join('')}
      ${st.kind === 'photo' ? `<div class="st-aitabs"><b>${I('spark', 16)} फोटो सुधारा</b></div><div class="st-row"><button class="st-pill" onclick="stAIfix('fresh')">ऑटो सुधारणा</button><button class="st-pill" onclick="stAIfix('gold')">सोनेरी प्रकाश</button><button class="st-pill" onclick="stAIfix('drama')">ठसठशीत</button></div>` : ''}
      <div class="st-note">टीप: हे पर्याय फोनवरच चालतात. नवीन चित्र बनवणारा खरा AI सर्व्हर जोडल्यावर येईल.</div>`);
  };
  window.stAIbg = (f) => { const st = ED(); if (st.kind === 'video') { toast('व्हिडिओवर बॅकग्राउंड बदलता येत नाही'); return; } if (st.kind === 'text' || st.kind === 'voice' || st.kind === 'rate') { st.bg = `url(${IMG + f}) center/cover`; st.dark = false; st.layers.forEach((l) => { if (l.t === 'text') { l.color = '#ffffff'; l.shadow = 1; } }); } else { st.img = IMG + f; delete st.mediaId; st.localUrl = IMG + f; } closeSheet(); render(); };
  window.stAICap = (t) => { const st = ED(); st.layers.push({ t: 'text', text: t, x: 50, y: 80, size: 22, color: st.dark ? '#24124a' : '#ffffff', font: 'bold', shadow: st.dark ? 0 : 1, box: st.kind === 'photo' ? 'rgba(0,0,0,.35)' : '' }); st.caption = st.caption || t; closeSheet(); render(); };
  window.stAIfix = (k) => { ED().filter = k; closeSheet(); render(); };

  // ---------- टेम्प्लेट्स ----------
  window.stTemplates = () => { S.sheet = 'tpl'; render(); };
  window.stTplQuote = () => stTextNew(QUOTES[Math.floor(Math.random() * QUOTES.length)], TBG[0], [{ t: 'sticker', text: 'आजचा सुविचार', style: 'purple', size: 18, x: 50, y: 14 }]);
  window.stTplFest = () => {
    sheet('सण शुभेच्छा', `<div class="st-festgrid">${FESTS.map(([t, a, b], k) => `<button style="background:linear-gradient(160deg,${a},${b})" onclick="stFestPick(${k})">${esc(t)}</button>`).join('')}</div>`);
  };
  window.stFestPick = (k) => { closeSheet(); const [t, a, b] = FESTS[k]; stTextNew(t, W(a, b), [{ t: 'emoji', text: t.match(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u) ? t.match(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u)[0] : '🌼', size: 70, x: 50, y: 72 }]); ED().tag = 'सण शुभेच्छा'; ED().layers[0].color = '#fff8e1'; render(); };
  window.stTplRate = (edit) => {
    const cur = edit && ED() && ED().rate;
    sheet('बाजारभाव कार्ड', `<input id="rT" class="st-in" placeholder="शीर्षक (उदा. आजचे बाजारभाव, जळगाव)" value="${esc(cur ? cur.title : 'आजचे बाजारभाव')}"><input id="rU" class="st-in" value="${esc(cur ? cur.unit : '₹/क्विंटल')}" placeholder="एकक"><label class="st-lab">प्रत्येक ओळीत: वस्तू, दर, बदल</label><textarea id="rR" class="st-in" rows="5" placeholder="कापूस, 7200, +150&#10;सोयाबीन, 4650, -40">${cur ? cur.rows.map((r) => r.join(', ')).join('\n') : 'कापूस, 7200, +150\nसोयाबीन, 4650, -40\nतूर, 9800, +200'}</textarea>`, () => {
      const rows = val('rR').split('\n').map((l) => l.split(/[,，]/).map((x) => x.trim())).filter((r) => r[0] && r[1]).map((r) => [r[0], r[1].replace(/[^0-9.]/g, ''), (r[2] || '0').replace(/[^0-9.+-]/g, '')]);
      if (!rows.length) { alert('किमान एक दर लिहा (उदा. कापूस, 7200, +150)'); return false; }
      const rate = { title: val('rT') || 'आजचे बाजारभाव', unit: val('rU'), rows };
      if (edit && ED()) { ED().rate = rate; render(); } else startEditor({ kind: 'rate', bg: W('#ecfdf5', '#f0f9ff'), dark: true, rate, tag: 'बाजारभाव', layers: [], strokes: [] });
    }, 'कार्ड तयार करा');
  };
  window.stTplCount = () => { stTextNew('परीक्षेची तयारी सुरू! 📚', TBG[5], [{ t: 'count', label: 'परीक्षा', date: Date.now() + 18 * DAY, x: 50, y: 66 }]); setTimeout(() => { S.ed.sel = 1; render(); stEditCountDate(); }, 200); };
  function stEditCountDate() { sheet('काउंटडाउन तारीख', `<input id="kL" class="st-in" value="पोलीस भरती लेखी परीक्षा"><input id="kD" class="st-in" type="date">`, () => { const d = val('kD'); const L = ED().layers.find((l) => l.t === 'count'); if (L) { L.label = val('kL') || L.label; if (d) L.date = new Date(d + 'T09:00').getTime(); } render(); }, 'झालं'); }
  window.stTplAsk = () => stTextNew('तुमचे प्रश्न पाठवा 👇', TBG[7], [{ t: 'ask', q: 'मला काहीही विचारा!', answers: [], x: 50, y: 64 }]);
  window.stTplWeather = () => {
    toast('हवामान शोधत आहे…');
    const fail = () => stTextNew('आजचं हवामान ☀️', W('#0ea5e9', '#1d4ed8'), [{ t: 'weather', temp: '—', desc: 'माहिती मिळाली नाही, इंटरनेट/ठिकाण तपासा', city: 'माझं गाव', x: 50, y: 62 }]);
    if (!navigator.geolocation) { fail(); return; }
    navigator.geolocation.getCurrentPosition(async (p) => {
      try {
        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.coords.latitude}&longitude=${p.coords.longitude}&current=temperature_2m,weather_code&daily=precipitation_probability_max&timezone=auto&forecast_days=1`);
        const j = await r.json(); const c = j.current || {}; const code = c.weather_code;
        const desc = code === 0 ? 'आकाश निरभ्र ☀️' : code <= 3 ? 'अंशतः ढगाळ ⛅' : code <= 48 ? 'धुकं 🌫️' : code <= 67 ? 'पाऊस 🌧️' : code <= 77 ? 'थंडी ❄️' : code <= 82 ? 'सरी 🌦️' : 'वादळी पाऊस ⛈️';
        const rain = ((j.daily || {}).precipitation_probability_max || [null])[0];
        let city = 'माझं ठिकाण'; try { const g = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=mr&zoom=10&lat=${p.coords.latitude}&lon=${p.coords.longitude}`)).json(); const a = g.address || {}; city = a.village || a.town || a.city || a.county || city; } catch (e) {}
        stTextNew('आजचं हवामान', W('#0ea5e9', '#1d4ed8'), [{ t: 'weather', temp: Math.round(c.temperature_2m), desc: desc + (rain != null ? ' • पाऊस ' + rain + '%' : ''), city, x: 50, y: 60 }]); ED().tag = 'हवामान';
      } catch (e) { fail(); }
    }, fail, { timeout: 10000 });
  };

  // ---------- व्हॉईस ----------
  let rec = null, recChunks = [], recStart = 0, recTimer = null, recStream = null, analyser = null, voiceDraft = null;
  function voiceView() {
    const v = voiceDraft || { state: 'idle', bg: TBG[1], caption: '' };
    const secs = v.state === 'rec' ? Math.round((Date.now() - recStart) / 1000) : Math.round(v.dur || 0);
    return `<div class="st-voicev" style="background:${v.bg}">
      <div class="st-top clear"><button class="st-ib w" onclick="stVoiceClose()" aria-label="बंद">${I('x', 20)}</button><div class="st-tt c"><b>व्हॉईस स्टेटस</b><small>१ मिनिटापर्यंत रेकॉर्ड करा</small></div><span style="width:42px"></span></div>
      <div class="st-vrec"><div class="st-vstate">${v.state === 'rec' ? '<i class="dot"></i> रेकॉर्डिंग सुरू आहे' : v.state === 'done' ? '✓ रेकॉर्डिंग तयार' : 'खालचं बटण दाबून बोला'}</div>
        <div class="st-vbars" id="stVBars">${Array.from({ length: 34 }, (_, k) => `<i style="height:${v.state === 'done' ? 10 + ((k * 37) % 50) : 8}px"></i>`).join('')}</div>
        <div class="st-vtime" id="stVTime">${MR(Math.floor(secs / 60))}:${MR(String(secs % 60).padStart(2, '0'))}</div></div>
      <div class="st-vcap"><div class="h">${I('spark', 14)} कॅप्शन (मराठी)</div><textarea id="stVCap" rows="2" placeholder="तुमच्या आवाजाबद्दल थोडक्यात लिहा…" oninput="stVoiceCap(this.value)">${esc(v.caption)}</textarea><div class="st-row"><button class="st-pill" onclick="stDictate('stVCap')">${I('mic', 14)} बोलून कॅप्शन</button></div></div>
      <div class="st-vbg">${TBG.slice(1).map((g) => `<button class="${v.bg === g ? 'on' : ''}" style="background:${g}" onclick="stVoiceBg('${g}')" aria-label="पार्श्वभूमी"></button>`).join('')}</div>
      <div class="st-vbtns">
        <button class="sm" onclick="stVoiceReset()" aria-label="पुन्हा">${I('refresh', 22)}</button>
        <button class="big ${v.state === 'rec' ? 'rec' : ''}" onclick="stVoiceToggle()" aria-label="${v.state === 'rec' ? 'थांबवा' : 'रेकॉर्ड'}">${v.state === 'rec' ? '<span class="sq"></span>' : I('mic', 34)}</button>
        <button class="sm ok" onclick="stVoiceDone()" aria-label="पुढे" ${v.state === 'done' ? '' : 'disabled'}>${I('check', 22)}</button></div>
      <button class="st-linkbtn w" onclick="stVoiceFile()">किंवा फोनमधील ऑडिओ फाइल निवडा</button></div>`;
  }
  window.stVoiceCap = (t) => { voiceDraft = voiceDraft || { state: 'idle', bg: TBG[1] }; voiceDraft.caption = t; };
  window.stVoiceBg = (g) => { voiceDraft = voiceDraft || { state: 'idle', bg: TBG[1], caption: '' }; voiceDraft.bg = g; render(); };
  window.stVoiceToggle = async () => {
    voiceDraft = voiceDraft || { state: 'idle', bg: TBG[1], caption: '' };
    if (voiceDraft.state === 'rec') { stopRec(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { alert('या फोनमध्ये रेकॉर्डिंग चालत नाही. ऑडिओ फाइल निवडा.'); return; }
    try { recStream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { sheet('मायक्रोफोन चालू झाला नाही', '<p style="margin:0 4px 6px;line-height:1.55">या फोनवर टिटवीला मायक्रोफोनची परवानगी मिळाली नाही. आवाज रेकॉर्ड करण्यासाठी टिटवीचं नवीन ॲप (APK) एकदा इन्स्टॉल करा आणि परवानगी विचारल्यावर “परवानगी द्या” दाबा.<br><br>तोपर्यंत फोनमधली ऑडिओ फाइल निवडून व्हॉईस स्टेटस टाकता येईल.</p>', () => stVoiceFile(), 'ऑडिओ फाइल निवडा'); return; }
    recChunks = []; rec = new MediaRecorder(recStream); rec.ondataavailable = (e) => e.data.size && recChunks.push(e.data);
    let vac = null; rec.onstop = async () => { clearInterval(recTimer); const blob = new Blob(recChunks, { type: rec.mimeType || 'audio/webm' }); recStream.getTracks().forEach((t) => t.stop()); try { vac && vac.close(); } catch (e) {} analyser = null; if (!voiceDraft || voiceDraft.state !== 'rec') return; voiceDraft.blob = blob; voiceDraft.dur = (Date.now() - recStart) / 1000; voiceDraft.state = 'done'; if (window.titviOn('status')) render(); };
    try { const ac = new (window.AudioContext || window.webkitAudioContext)(); vac = ac; const src = ac.createMediaStreamSource(recStream); analyser = ac.createAnalyser(); analyser.fftSize = 64; src.connect(analyser); } catch (e) { analyser = null; }
    rec.start(); recStart = Date.now(); voiceDraft.state = 'rec'; render();
    recTimer = setInterval(() => {
      const s = Math.round((Date.now() - recStart) / 1000); const t = document.getElementById('stVTime'); if (t) t.textContent = MR(Math.floor(s / 60)) + ':' + MR(String(s % 60).padStart(2, '0'));
      if (analyser) { const d = new Uint8Array(analyser.frequencyBinCount); analyser.getByteFrequencyData(d); const bars = document.querySelectorAll('#stVBars i'); bars.forEach((b, k) => { b.style.height = Math.max(6, (d[k % d.length] || 0) / 255 * 70) + 'px'; }); }
      if (s >= 60) stopRec();
    }, 120);
  };
  function stopRec() { clearInterval(recTimer); try { rec && rec.state !== 'inactive' && rec.stop(); } catch (e) {} }
  window.stVoiceReset = () => { stopRec(); voiceDraft = { state: 'idle', bg: (voiceDraft || {}).bg || TBG[1], caption: (voiceDraft || {}).caption || '' }; render(); };
  window.stVoiceClose = () => { stopRec(); if (recStream) recStream.getTracks().forEach((t) => t.stop()); voiceDraft = null; stBack(); };
  window.stVoiceFile = () => { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*'; inp.onchange = async () => { const f = inp.files && inp.files[0]; if (!f) return; const url = URL.createObjectURL(f); const dur = await new Promise((r) => { const a = new Audio(); a.onloadedmetadata = () => r(Math.min(a.duration || 30, 60)); a.onerror = () => r(30); a.src = url; }); voiceDraft = Object.assign(voiceDraft || { bg: TBG[1], caption: '' }, { blob: f, dur, state: 'done' }); render(); }; filePick(inp); };
  window.stVoiceDone = async () => { if (!voiceDraft || !voiceDraft.blob) return; let id; try { id = await window.TitviMedia.put(voiceDraft.blob); } catch (e) { stErr('आवाज जतन करता आला नाही', e); return; } const v = voiceDraft; voiceDraft = null; S.view = S.stack.pop() || 'home'; startEditor({ kind: 'voice', bg: v.bg, voice: { id, dur: v.dur, caption: v.caption }, tag: 'व्हॉईस स्टेटस', layers: [], strokes: [] }); };

  // ---------- ६. कॅप्शन व प्रायव्हसी ----------
  window.stShareGo = () => {
    const E = S.ed; if (!E) return;
    const st = E.st; if (st.kind === 'text' && st.layers.every((l) => l.placeholder)) { alert('आधी काहीतरी लिहा'); return; }
    S.share = { caption: st.caption || '', aud: audKeys().includes(SET.aud) ? SET.aud : 'all', hide: SET.hide.slice(), sched: false, schedAt: '', once: !!st.once, blur: !!st.blur, noReply: SET.noReply };
    S.stack.push('editor'); S.view = 'share'; render();
  };
  function shareView() {
    const E = S.ed, st = E.st, sh = S.share;
    const thumb = st.kind === 'photo' ? `<img src="${st.localUrl || st.img}" style="filter:${FILTERS[st.filter || 'none']}" alt="">` : `<div class="st-thumbbg" style="background:${st.bg || '#111'}">${st.kind === 'video' ? I('play', 26) : st.kind === 'voice' ? I('mic', 26) : st.kind === 'rate' ? I('trend', 26) : '<b>अ</b>'}</div>`;
    const sw = (on, fn) => `<button class="st-sw ${on ? 'on' : ''}" onclick="${fn}" role="switch" aria-checked="${!!on}"><i></i></button>`;
    const nowIso = new Date(Date.now() + 36e5 - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    return `<div class="st-lt">
      <div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>कॅप्शन आणि प्रायव्हसी</b><small>शेवटची पायरी</small></div>${E.queue.length > 1 ? `<span class="st-step">${MR(E.queue.length)} फोटो</span>` : ''}</div>
      <div class="st-pad">
        <div class="st-capcard">${thumb}<div><label class="st-capin"><span class="sr">कॅप्शन</span><textarea id="stCap" maxlength="220" placeholder="कॅप्शन लिहा…" oninput="stShare('caption',this.value);document.getElementById('stCapN').textContent=MRs(this.value.length)+' / २२०'">${esc(sh.caption)}</textarea><small id="stCapN">${MR(sh.caption.length)} / २२०</small></label>
          <div class="st-row"><button class="st-pill on" onclick="stCapAI()">${I('spark', 13)} AI कॅप्शन</button><button class="st-pill" onclick="stCapTag()">#टॅग</button></div></div></div>
        <div class="st-sech"><b>कोणाला दिसेल?</b><button class="st-linkbtn" onclick="stHidePick()">ठराविक लोकांपासून लपवा${sh.hide.length ? ' (' + MR(sh.hide.length) + ')' : ''}</button></div>
        <div class="st-list">${audKeys().map((k) => `<button class="st-audrow ${sh.aud === k ? 'on' : ''}" onclick="stShare('aud','${k}',1)"><span class="ic ${k}">${I(AUD[k][2], 21)}</span><div><b>${AUD[k][0]}</b><small>${k === 'fam' ? MR(PEOPLE.filter((p) => p.g !== 'work').length) + ' लोक' : k === 'work' ? MR(PEOPLE.filter((p) => p.g === 'work').length) + ' लोक' : k === 'close' ? MR(SET.fav.length) + ' फेव्हरेट्स' : AUD[k][1]}</small></div><span class="rd"></span></button>`).join('')}</div>
        <div class="st-list">
          <div class="st-srow">${I('cal', 20)}<div><b>नंतर पोस्ट करा</b><small>वेळ ठरवून शेड्यूल करा</small></div>${sw(sh.sched, "stShare('sched',!S_share().sched,1)")}</div>
          ${sh.sched ? `<input type="datetime-local" class="st-in" value="${sh.schedAt || nowIso}" onchange="stShare('schedAt',this.value)" style="margin:0 0 10px">` : ''}
          <div class="st-srow">${I('eye', 20)}<div><b>एकदाच पाहता येईल</b><small>पाहिल्यानंतर पुन्हा उघडणार नाही</small></div>${sw(sh.once, "stShare('once',!S_share().once,1)")}</div>
          <div class="st-srow">${I('lock', 20)}<div><b>ब्लर प्रिव्ह्यू</b><small>यादीत धूसर दिसेल</small></div>${sw(sh.blur, "stShare('blur',!S_share().blur,1)")}</div>
          <div class="st-srow">${I('x', 20)}<div><b>रिप्लाय लॉक</b><small>या स्टेटसवर रिप्लाय बंद</small></div>${sw(sh.noReply, "stShare('noReply',!S_share().noReply,1)")}</div>
        </div>
      </div>
      <div class="st-bottom"><button class="st-grad big" onclick="stPost()">${sh.sched ? 'शेड्यूल करा' : 'स्टेटस पोस्ट करा'} ${I('send', 18)}</button><small>पोस्ट केल्यानंतरही प्रायव्हसी बदलता येईल</small></div></div>`;
  }
  window.MRs = MR; window.S_share = () => S.share;
  window.stShare = (k, v, re) => { S.share[k] = v; if (re) render(); };
  window.stCapAI = () => { const c = captionsFor(S.ed.st); S.share.caption = c[Math.floor(Math.random() * c.length)]; render(); };
  window.stCapTag = async () => { const t = (await window.titviPrompt('टॅग (उदा. सह्याद्री):')); if (t) { S.share.caption = (S.share.caption + ' #' + t.replace(/\s+/g, '')).trim(); render(); } };
  window.stHidePick = () => {
    const names = PEOPLE.map((p) => p.n).concat((window.titviChatList ? window.titviChatList() : []).filter((c) => !c.self).map((c) => c.name)).filter((n, k, a) => a.indexOf(n) === k);
    sheet('यांच्यापासून लपवा', `<div class="st-checklist">${names.map((n) => `<label><input type="checkbox" value="${esc(n)}" ${S.share.hide.includes(n) ? 'checked' : ''}> ${avatar(n, 34)} <span>${U(n)}</span></label>`).join('')}</div>`, (d) => { S.share.hide = [...d.querySelectorAll('input:checked')].map((x) => x.value); render(); }, 'जतन करा');
  };

  // ---------- ७. अपलोड ----------
  // स्टेटस जतन — जागा कमी असेल तर जुने (इतरांचे, संपलेले) स्टेटस काढून पुन्हा प्रयत्न
  function saveRoom() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); return true; } catch (e) {}
    const nowT = Date.now();
    items = items.filter((x) => x.mine || (x.schedAt || x.time) > nowT - DAY);
    items.forEach((x) => { if (!x.mine) { x.viewers = []; x.replies = (x.replies || []).slice(-5); } });
    try { localStorage.setItem(KEY, JSON.stringify(items)); return true; } catch (e) { return false; }
  }
  window.stPost = async () => { try { await postNow(); } catch (e) { stopMedia(); S.view = S.share ? 'share' : 'home'; render(); stErr('स्टेटस पोस्ट करता आला नाही', e); } };
  async function postNow() {
    const E = S.ed, sh = S.share; if (!E || !sh) { S.view = 'home'; render(); return; }
    const list = E.queue.length > 1 ? E.queue : [E.st];
    const schedAt = sh.sched ? new Date(sh.schedAt || Date.now() + 36e5).getTime() : 0;
    if (sh.sched && schedAt <= Date.now()) { alert('पुढची वेळ निवडा'); return; }
    S.upload = { at: Date.now(), pct: 0, title: (list[0].layers || []).find((l) => l.t === 'text')?.text || sh.caption || 'तुमचा स्टेटस', n: list.length, thumb: list[0].localUrl || list[0].img || '', bg: list[0].bg, cancel: false };
    S.view = 'upload'; render();
    // प्रगती (फोनमध्ये जतन होत आहे)
    for (let p = 0; p <= 100; p += 10) { if (S.upload.cancel) { S.view = 'share'; render(); return; } S.upload.pct = p; const el = document.getElementById('stUpPct'); if (el) { el.textContent = MR(p) + '%'; document.getElementById('stUpRing').setAttribute('stroke-dasharray', `${(p / 100 * 591).toFixed(0)} 591`); document.getElementById('stUpBar').style.width = p + '%'; } await new Promise((r) => setTimeout(r, 32)); }
    const nowT = Date.now(); let last = null; const added = [];
    list.forEach((st, k) => {
      const s = Object.assign({}, st); delete s.localUrl;
      Object.assign(s, { id: 'm' + nowT + k, author: ME.n, mine: true, time: schedAt || nowT + k, schedAt: schedAt || 0, caption: sh.caption, aud: sh.aud, hide: sh.hide, once: sh.once, blur: sh.blur, noReply: sh.noReply, views: 0, reacts: {}, replies: [], viewers: [], net: REAL() ? 1 : 0 });
      items.push(s); added.push(s); last = s;
    });
    if (!saveRoom()) { items = items.filter((x) => !added.includes(x)); S.view = 'share'; render(); alert('स्टेटस जतन करता आला नाही, फोनमध्ये जागा कमी आहे. सेटिंग्ज → स्टोरेज मधून थोडी जागा मोकळी करा आणि पुन्हा “स्टेटस पोस्ट करा” दाबा.'); return; }
    stopMedia(); pickedQueue = []; X('clean', 0, items);
    S.ed = null; S.share = null; S.stack = [];
    if (window.TitviStory) setTimeout(window.TitviStory.flush, 200);
    if (schedAt) { S.view = 'home'; render(); toast('शेड्यूल झालं ✓ ' + new Date(schedAt).toLocaleString(window.titviLoc(), { dateStyle: 'medium', timeStyle: 'short' })); return; }
    openViewer(ME.n, authorList(ME.n).length - 1, true);
  }
  function uploadView() {
    const u = S.upload;
    return `<div class="st-lt">
      <div class="st-top"><img src="${window.titviLogo()}" data-tlogo alt="" class="st-logo"><div class="st-tt"><b>टिटवी स्टेटस</b></div></div>
      <div class="st-uph"><b>अपलोड होत आहे…</b><small>थोडा वेळ थांबा</small></div>
      <div class="st-ring"><svg width="210" height="210" viewBox="0 0 220 220" role="img" aria-label="अपलोड प्रगती"><defs><linearGradient id="stug" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b3dff"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><circle cx="110" cy="110" r="94" fill="none" stroke="#e9e5f5" stroke-width="18"/><circle id="stUpRing" cx="110" cy="110" r="94" fill="none" stroke="url(#stug)" stroke-width="18" stroke-linecap="round" stroke-dasharray="0 591" transform="rotate(-90 110 110)"/></svg><div><b id="stUpPct">${MR(u.pct)}%</b><small>अपलोड…</small></div></div>
      <div class="st-upcard">${u.thumb ? `<img src="${esc(u.thumb)}" alt="">` : `<span style="background:${u.bg}"></span>`}<div><b>${esc(u.title.slice(0, 40))}</b><small>${u.n > 1 ? MR(u.n) + ' स्टेटस • ' : ''}${(AUD[S.share.aud] || AUD.all)[0]}</small></div><div class="bar"><i id="stUpBar"></i></div></div>
      <div class="st-upicons"><div><span class="g">${I('lock', 20)}</span>सुरक्षित</div><div><span class="b">${I('down', 20)}</span>${SET.dataLimit ? 'डेटा बचत चालू' : 'चांगली गुणवत्ता'}</div><div><span class="p">${I('eye', 20)}</span>२४ तास</div></div>
      <div class="st-bottom"><button class="st-cancel" onclick="stUpStop()">रद्द करा</button></div></div>`;
  }
  window.S_upload = () => S.upload;
  // पोस्टवर चुकून दोनदा दाबलं तर दुसरा दाब 'रद्द करा' वर पडू नये
  window.stUpStop = () => { if (S.upload && Date.now() - S.upload.at > 500) S.upload.cancel = true; };

  // ---------- ८. व्ह्यूअर ----------
  let vTimer = null, vMedia = null, vMusic = null;
  function stopMedia() { X('stop', 0); clearInterval(vTimer); vTimer = null; [vMedia, vMusic, prevAudio].forEach((m) => { try { m && m.pause(); } catch (e) {} }); vMedia = vMusic = prevAudio = null; }
  function authorList(a) { return live().filter((s) => s.author === a).sort((x, y) => x.time - y.time); }
  function openViewer(a, idx, justPosted) {
    const arr = authorList(a); if (!arr.length) return;
    let i = idx != null ? idx : Math.max(0, arr.findIndex((s) => !seen.includes(s.id))); if (i < 0) i = 0;
    S.vw = { a, i, t0: Date.now(), paused: false, posted: !!justPosted, elapsed: 0 };
    if (S.view !== 'viewer') S.stack.push(S.view === 'upload' ? 'home' : S.view);
    S.view = 'viewer'; render();
  }
  // सूचना केंद्रासाठी: न पाहिलेले स्टेटस (म्यूट केलेले वगळून)
  window.titviStatusNotifs = () => {
    const mut = (n) => SET.muted.includes(n) || (SET.snooze && SET.snooze[n] > Date.now());
    const byA = {}; live().filter((s) => !s.mine && !mut(s.author)).forEach((s) => { (byA[s.author] = byA[s.author] || []).push(s); });
    return Object.keys(byA).map((a) => {
      const arr = byA[a].sort((x, y) => x.time - y.time), un = arr.filter((s) => !seen.includes(s.id)); if (!un.length) return null;
      const p = person(a), last = un[un.length - 1];
      return { id: 'st:' + last.id, src: 'status', tab: 'status', img: p.src || (p.a ? IMG + p.a : ''), letter: a.charAt(0), title: a,
        body: un.length > 1 ? `${un.length} नवीन स्टेटस टाकले` : 'नवीन स्टेटस टाकलं', t: last.time || 0, go: `window.stOpenAuthor(${JSON.stringify(a)})` };
    }).filter(Boolean);
  };

  window.stOpenAuthor = (a) => {
    const arr = authorList(a); const st = arr.find((s) => !seen.includes(s.id)) || arr[0];
    if (st && st.once && seen.includes(st.id) && !st.mine) { toast('हा स्टेटस एकदाच पाहता येतो, तुम्ही पाहिला आहे'); return; }
    openViewer(a);
  };
  function viewerView() {
    needFonts();
    const V = S.vw; const arr = authorList(V.a); const st = arr[V.i]; if (!st) { return homeView(); }
    const mine = st.mine;
    return `<div class="st-viewer sv ${mine ? 'own' : ''}" id="stViewer"><div class="sv-bg" style="background:${st.kind === 'photo' || st.kind === 'video' ? '' : st.bg || ''}">${st.kind === 'photo' ? (st.mediaId ? `<img data-media="${esc(st.mediaId)}" alt="">` : `<img src="${esc(st.img)}" alt="">`) : ''}</div>
      <div class="st-vprog">${arr.map((s, k) => `<i><b id="stPb${k}" style="width:${k < V.i ? 100 : 0}%"></b></i>`).join('')}</div>
      <div class="st-vhead">
        <button class="st-ib w" onclick="closeStatusViewer()" aria-label="मागे">${I('back', 22)}</button>
        ${avatar(mine ? ME.n : st.author, 42, 'linear-gradient(135deg,#f59e0b,#ec4899,#8b3dff)')}
        <div class="st-tt"><b>${mine ? 'तुमचा स्टेटस' : esc(st.author)} ${mine ? '' : `<span class="st-gtag">${{ fam: 'कुटुंब', fr: 'मित्र', work: 'काम' }[person(st.author).g] || ''}</span>`}</b><small>${ago(st.time)} • ${left(st.time)}</small></div>
        <button class="st-ib w" onclick="stPauseToggle()" aria-label="थांबवा">${I(V.paused ? 'play' : 'pause', 18)}</button>
        <button class="st-ib w" onclick="stViewMenu()" aria-label="पर्याय">${I('more', 20)}</button>
      </div>
      <div class="st-vstage">${stageHtml(st, false)}</div>
      ${st.caption ? `<div class="st-vcaption">${U(st.caption)}</div>` : ''}
      ${V.posted ? `<div class="st-posted">${I('check', 18)}<div><b>तुमचा स्टेटस पोस्ट झाला!</b><small>${AUD[st.aud || 'fam'][0]} यांना दिसेल • २४ तासांनी ${SET.archive ? 'आठवणीत जाईल' : 'जाईल'}</small></div></div>` : ''}
      <div class="st-vbottom">
        ${mine ? `<div class="st-row"><button class="st-insbtn" onclick="stInsights()">${I('eye', 19)} <b>${MR(st.views || 0)}</b> व्ह्यूज • इनसाइट्स ${I('chev', 16)}</button><button class="st-ib w box" onclick="stReshare()" aria-label="चॅटमध्ये शेअर">${I('share', 19)}</button><button class="st-ib w box" onclick="stDownload()" aria-label="डाउनलोड">${I('down', 19)}</button></div>`
          : `<div class="st-quick">${['❤️', '😍', '😂', '😮', '🙏', '🔥'].map((e) => `<button class="${st.myReact === e ? 'on' : ''}" onclick="stReact('${e}')">${e}</button>`).join('')}</div>
            ${st.noReply ? '<div class="st-lockmsg">🔒 या स्टेटसवर रिप्लाय बंद आहे</div>' : `<div class="st-row"><label class="st-reply"><span class="sr">रिप्लाय</span><input id="stReplyIn" placeholder="रिप्लाय लिहा…" onfocus="stPause(true)" onblur="stPause(false)" onkeydown="if(event.key==='Enter')stReply()"></label><button class="st-sendr" onclick="stReply()" aria-label="पाठवा">${I('send', 19)}</button></div>`}`}
      </div></div>`;
  }
  async function startViewer() {
    const V = S.vw; if (!V) return; const arr = authorList(V.a); const st = arr[V.i]; if (!st) return;
    stopMedia();
    if (!st.mine && !seen.includes(st.id)) { st.views = (st.views || 0) + 1; save(); if (st.cid && window.TitviStory) window.TitviStory.seen(st); }
    markSeen(st.id);
    X('focus', 0, st); X('hold', 0, st, V); // फोटो पूर्ण स्क्रीन; दाबून धरलं की न कापलेला फोटो
    // पुढचे ३ प्री-लोड
    if (SET.preload) arr.slice(V.i + 1, V.i + 4).forEach((s) => { if (s.img) { const im = new Image(); im.src = s.img; } });
    let dur = 5500;
    if (st.kind === 'video') {
      const v = document.getElementById('stVid'); const u = st.mediaId ? await window.TitviMedia.url(st.mediaId) : '';
      if (v && u) { v.src = u; v.currentTime = (st.trim || [0])[0]; v.playbackRate = st.speed || 1; v.muted = !st.volOrig; balance(v); v.play().catch(() => {}); vMedia = v; dur = ((st.trim || [0, 15])[1] - (st.trim || [0])[0]) / (st.speed || 1) * 1000; }
    }
    if (st.kind === 'voice') dur = Math.max(4000, (st.voice.dur || 5) * 1000 + 600);
    if (st.music) { const u = await window.TitviMedia.url(st.music.id); if (u) { vMusic = new Audio(u); vMusic.volume = st.music.vol || 0.8; vMusic.currentTime = st.music.start || 0; vMusic.play().catch(() => {}); dur = Math.max(dur, st.music.len * 1000); } }
    if (st.kind === 'voice' && st.voice.id) stVoicePlay();
    dur = await X('play', dur, st, dur);
    V.dur = dur; V.elapsed = 0; let lastT = Date.now();
    vTimer = setInterval(() => {
      if (S.view !== 'viewer') { stopMedia(); return; }
      const t = Date.now(); if (!V.paused) V.elapsed += t - lastT; lastT = t;
      if (vMedia && st.kind === 'video' && vMedia.currentTime >= (st.trim || [0, 999])[1]) { V.elapsed = V.dur; }
      X('tick', 0, st, V, vMedia, vMusic);
      const b = document.getElementById('stPb' + V.i); if (b) b.style.width = Math.min(100, V.elapsed / V.dur * 100) + '%';
      if (V.elapsed >= V.dur) stNext();
    }, 60);
  }
  function balance(v) { try { const ac = new (window.AudioContext || window.webkitAudioContext)(); const s = ac.createMediaElementSource(v); const c = ac.createDynamicsCompressor(); c.threshold.value = -24; c.ratio.value = 4; s.connect(c); c.connect(ac.destination); } catch (e) {} }
  window.stVoicePlay = async () => { const V = S.vw; const st = V && authorList(V.a)[V.i]; if (!st || !st.voice) return; if (!st.voice.id) { toast('हा नमुना व्हॉईस आहे, खऱ्या व्हॉईससाठी स्वतः रेकॉर्ड करा'); return; } const u = await window.TitviMedia.url(st.voice.id); if (!u) return; if (vMedia) { vMedia.pause(); } vMedia = new Audio(u); vMedia.play().catch(() => {}); };
  // पुढे/मागे: आधी त्याच मित्राचे, मग यादीतला पुढचा/मागचा मित्र. "एकदाच पाहा" वाला पाहिलेला पुन्हा उघडत नाही.
  const vOk = (x) => !(x.once && !x.mine && seen.includes(x.id));
  const vAuthors = () => [...new Set(live().filter((x) => !x.mine && !SET.muted.includes(x.author)).sort((a, b) => b.time - a.time).map((x) => x.author))];
  const vGo = (a, i, dir) => { S.vw = Object.assign({}, S.vw, { a, i, paused: false, posted: false, elapsed: 0 }); render(); const g = document.querySelector('.sv .st-vstage'); if (g && dir) g.classList.add(dir > 0 ? 'sx-in' : 'sx-inl'); };
  window.stNext = (man) => {
    const V = S.vw; if (!V) return; const arr = authorList(V.a); for (let k = V.i + 1; k < arr.length; k++) if (vOk(arr[k])) { vGo(V.a, k, man ? 1 : 0); return; }
    if (V.a === ME.n) { closeStatusViewer(); return; } const l = vAuthors(), at = l.indexOf(V.a);
    if (man) { for (let q = at + 1; q < l.length; q++) { const r = authorList(l[q]), un = r.findIndex((x) => !seen.includes(x.id)), k = un >= 0 ? un : r.findIndex(vOk); if (k >= 0) { vGo(l[q], k, 1); return; } } closeStatusViewer(); return; }
    const n = l.find((a) => a !== V.a && authorList(a).some((x) => !seen.includes(x.id))); if (n) vGo(n, Math.max(0, authorList(n).findIndex((x) => !seen.includes(x.id))), 1); else closeStatusViewer();
  };
  window.stPrev = () => {
    const V = S.vw; if (!V) return; const arr = authorList(V.a); for (let k = V.i - 1; k >= 0; k--) if (vOk(arr[k])) { vGo(V.a, k, -1); return; }
    if (V.a !== ME.n) { const l = vAuthors(); for (let q = l.indexOf(V.a) - 1; q >= 0; q--) { const r = authorList(l[q]); for (let k = r.length - 1; k >= 0; k--) if (vOk(r[k])) { vGo(l[q], k, -1); return; } } }
    if (vOk(arr[V.i]) || arr[V.i].mine) vGo(V.a, V.i, 0); else V.elapsed = 0;
  };
  window.stPause = (p) => { if (S.vw) { S.vw.paused = p; X('pause', 0, p); if (vMedia) p ? vMedia.pause() : vMedia.play().catch(() => {}); if (vMusic) p ? vMusic.pause() : vMusic.play().catch(() => {}); } };
  // ॲप मागे गेलं की स्टेटस थांबतं, परत आलं की तिथूनच पुढे
  let hidP = false;
  document.addEventListener('visibilitychange', () => { if (S.view !== 'viewer' || !S.vw) { hidP = false; return; } if (document.hidden) { if (!S.vw.paused) { hidP = true; stPause(true); } } else if (hidP) { hidP = false; stPause(false); } });
  window.stPauseToggle = () => { stPause(!S.vw.paused); const b = document.querySelector('.st-vhead button[aria-label="थांबवा"]'); if (b) b.innerHTML = I(S.vw.paused ? 'play' : 'pause', 18); };
  window.titviStatusApi = {
    all: () => items, fav: () => SET.fav, save, render: () => { if (S.view === 'home' && document.querySelector('#mainView .sq-home')) render(); },
    add: (s) => { items.push(s); saveRoom(); window.titviStatusApi.render(); },
    drop: (id) => { const n = items.length; items = items.filter((s) => s.mine || s.cid !== id); if (items.length !== n) { save(); window.titviStatusApi.render(); } }
  };
  window.closeStatusViewer = () => { stopMedia(); S.vw = null; S.view = S.stack.pop() || 'home'; if (S.view === 'viewer' || S.view === 'upload' || S.view === 'share' || S.view === 'editor') S.view = 'home'; render(); };
  const curSt = () => S.vw && authorList(S.vw.a)[S.vw.i];
  window.stMeter = (li, v) => { const st = curSt(); if (!st) return; st.layers[li].val = v; save(); toast('तुमचं उत्तर नोंदवलं ✓'); stPause(false); render(); };
  window.stVote = (li, k) => { const st = curSt(); if (!st) return; const L = st.layers[li]; if (L.mine != null) return; L.mine = k; L.votes[k] = (L.votes[k] || 0) + 1; save(); if (st.cid && window.TitviStory) window.TitviStory.vote(st, li, k); render(); };
  window.stQuiz = (li, k) => { const st = curSt(); const L = st.layers[li]; if (L.mine != null) return; L.mine = k; save(); render(); toast(k === L.correct ? '🎉 बरोबर!' : '❌ चुकलं, बरोबर: ' + L.opts[L.correct]); };
  window.stAsk = async (li) => { stPause(true); const st = curSt(); const L = st.layers[li]; const a = (await window.titviPrompt(L.q)); stPause(false); if (a && a.trim()) { L.answers = L.answers || []; L.answers.push({ by: ME.n, text: a.trim(), time: Date.now() }); save(); if (st.cid) { const c = (window.titviChatList ? window.titviChatList() : []).find((x) => x.name === st.author); if (c) window.titviSendToChat(c.id, '💬 स्टेटस: ' + L.q + '\n' + a.trim()); } toast('उत्तर पाठवलं ✓'); } };
  window.stReact = (e) => { const st = curSt(); st.reacts = st.reacts || {}; if (st.myReact) st.reacts[st.myReact] = Math.max(0, (st.reacts[st.myReact] || 1) - 1); st.myReact = st.myReact === e ? null : e; if (st.myReact) { st.reacts[e] = (st.reacts[e] || 0) + 1; toast(e + ' पाठवलं'); } save(); if (st.cid && window.TitviStory) window.TitviStory.react(st, st.myReact); render(); };
  window.stReply = () => {
    const inp = document.getElementById('stReplyIn'); const t = (inp && inp.value || '').trim(); if (!t) return; const st = curSt();
    st.replies = st.replies || []; st.replies.push({ by: ME.n, text: t, time: Date.now() }); save();
    const chat = (window.titviChatList ? window.titviChatList() : []).find((c) => c.name === st.author || c.name.split(' ')[0] === st.author.split(' ')[0]);
    if (chat && window.addChatAttachmentTo) { window.addChatAttachmentTo(chat.id, { type: 'text', text: `↪ स्टेटसवर रिप्लाय: "${((st.layers || []).find((l) => l.t === 'text') || {}).text || st.caption || 'स्टेटस'}"\n${t}` }); toast('रिप्लाय ' + st.author + ' यांच्या चॅटमध्ये गेला ✓'); }
    else toast('रिप्लाय पाठवला ✓');
    inp.value = ''; inp.blur();
  };
  window.stViewMenu = () => {
    stPause(true); const st = curSt();
    const opts = st.mine ? [['stInsights()', 'इनसाइट्स पाहा'], ['stReshare()', 'चॅट / गटात शेअर'], ['stDownload()', 'फोनमध्ये सेव्ह करा'], ['stToMemory()', 'आठवणीत ठेवा'], ['stDeleteSt()', 'स्टेटस काढा']]
      : [['stSaveLib()', 'लायब्ररीत सेव्ह करा'], ['stFav()', SET.fav.includes(st.author) ? 'फेव्हरेटमधून काढा' : 'फेव्हरेट करा'], ['stSnooze()', '२४ तास स्नूझ करा'], ['stMute()', SET.muted.includes(st.author) ? 'अनम्यूट करा' : 'म्यूट करा'], ['stReshare()', 'चॅटमध्ये शेअर'], ['stReport()', 'तक्रार करा']];
    sheet('पर्याय', `<div class="st-menu">${opts.map(([f, l]) => `<button onclick="stCloseSheet();${f}">${l}</button>`).join('')}</div>`, null, null, () => stPause(false));
  };
  window.stSaveLib = () => {
    const st = curSt(); if (!st || !window.titviSaveToLibrary) return;
    const txt = ((st.layers || []).find((l) => l.t === 'text') || {}).text || st.caption || (st.voice && st.voice.caption) || (st.rate && st.rate.title) || '';
    const poll = (st.layers || []).find((l) => l.t === 'quiz' || l.t === 'poll');
    const o = { src: 'status', who: st.author, text: txt, title: txt || st.author + ' यांचा स्टेटस' };
    if (st.kind === 'photo') Object.assign(o, { type: 'image', mediaId: st.mediaId || '', img: st.mediaId ? '' : st.img });
    else if (st.kind === 'video') Object.assign(o, { type: 'video', mediaId: st.mediaId || '' });
    else if (poll) Object.assign(o, { type: 'quiz', text: poll.q, opts: poll.opts, correct: poll.t === 'quiz' ? poll.correct : undefined });
    else if (st.kind === 'rate' && st.rate) Object.assign(o, { type: 'rate', text: st.rate.title + '\n' + st.rate.rows.map((r) => r[0] + ' ₹' + r[1]).join('\n') });
    window.titviSaveToLibrary(o); stPause(false);
  };
  window.stFav = () => { const a = curSt().author; const k = SET.fav.indexOf(a); if (k >= 0) SET.fav.splice(k, 1); else SET.fav.push(a); saveSet(); toast(k >= 0 ? 'फेव्हरेटमधून काढलं' : '⭐ फेव्हरेट केलं'); stPause(false); };
  window.stSnooze = () => { SET.snooze[curSt().author] = Date.now() + DAY; saveSet(); toast('२४ तास स्नूझ केलं'); closeStatusViewer(); };
  window.stMute = () => { const a = curSt().author; const k = SET.muted.indexOf(a); if (k >= 0) SET.muted.splice(k, 1); else SET.muted.push(a); saveSet(); toast(k >= 0 ? 'अनम्यूट केलं' : 'म्यूट केलं'); closeStatusViewer(); };
  window.stReport = async () => { const r = (await window.titviPrompt('काय चुकीचं आहे? (अश्लील, फसवणूक, खोटी माहिती…)')); if (r) toast('तक्रार नोंदवली. धन्यवाद.'); stPause(false); };
  window.stDeleteSt = async () => { const st = curSt(); if (!(await window.titviConfirm('हा स्टेटस काढायचा?'))) { stPause(false); return; } items = items.filter((s) => s !== st); save(); if (st.mine && window.TitviStory) window.TitviStory.del(st); toast('स्टेटस काढला'); if (!authorList(ME.n).length) closeStatusViewer(); else { S.vw.i = Math.max(0, S.vw.i - 1); render(); } };
  window.stToMemory = () => { const st = curSt(); const m = getJ(MEM_KEY, []); if (!m.some((x) => x.id === st.id)) { m.unshift(Object.assign({}, st, { archivedAt: Date.now() })); setJ(MEM_KEY, m.slice(0, 200)); } toast('आठवणीत ठेवलं ✓'); stPause(false); };
  window.stReshare = () => {
    const st = curSt(); const chats = window.titviChatList ? window.titviChatList() : [];
    if (!st.mine && SET.ssAlert) { /* दुसऱ्याचा स्टेटस शेअर केल्याची नोंद */ st.shared = (st.shared || 0) + 1; save(); }
    sheet('कोणाला पाठवायचा?', chats.length ? `<div class="st-menu">${chats.map((c) => `<button onclick="stCloseSheet();stShareTo('${c.id}')">${avatar(c.name, 32)} ${U(c.name)}</button>`).join('')}</div>` : '<div class="st-note">चॅट्स सापडल्या नाहीत.</div>', null, null, () => stPause(false));
  };
  window.stShareTo = async (cid) => {
    const st = curSt(); const blob = await composeImage(st);
    if (blob && window.addChatAttachmentTo) { const id = await window.TitviMedia.put(blob); window.addChatAttachmentTo(cid, { type: 'image', mediaId: id, name: 'status.jpg', size: blob.size, text: '📷 स्टेटस' }); }
    else if (window.addChatAttachmentTo) window.addChatAttachmentTo(cid, { type: 'text', text: '📢 स्टेटस: ' + (((st.layers || []).find((l) => l.t === 'text') || {}).text || st.caption || '') });
    toast('चॅटमध्ये पाठवला ✓'); stPause(false);
  };
  window.stDownload = async () => { const st = curSt(); const blob = await composeImage(st); if (!blob) { toast('हा स्टेटस सेव्ह करता येत नाही'); return; } const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'titvi-status.jpg'; a.click(); toast('फोनमध्ये सेव्ह झालं ✓'); stPause(false); };
  window.stInsights = () => {
    stPause(true); const st = curSt(); const rx = Object.entries(st.reacts || {}).filter((x) => x[1] > 0);
    const polls = (st.layers || []).filter((l) => l.t === 'poll' || l.t === 'quiz'); const asks = (st.layers || []).filter((l) => l.t === 'ask');
    sheet('इनसाइट्स', `<div class="st-insgrid"><div class="v"><b>${MR(st.views || 0)}</b><small>व्ह्यूज</small></div><div class="r"><b>${MR(rx.reduce((a, x) => a + x[1], 0))}</b><small>रिॲक्शन्स</small></div><div class="g"><b>${MR((st.replies || []).length)}</b><small>रिप्लाय</small></div><div class="b"><b>${MR(st.shared || 0)}</b><small>री-शेअर</small></div></div>
      ${st.shared && SET.ssAlert ? `<div class="st-alert">⚠️ तुमचा स्टेटस ${MR(st.shared)} वेळा पुढे शेअर झाला</div>` : ''}
      ${rx.length ? `<div class="st-rxrow">${rx.map(([e, n]) => `<span>${e} ${MR(n)}</span>`).join('')}</div>` : ''}
      ${polls.map((L) => { const tot = (L.votes || []).reduce((a, b) => a + b, 0) || 0; return `<div class="st-inscard"><b>${L.t === 'quiz' ? '❓' : '📊'} ${U(L.q)}</b>${L.opts.map((o, k) => `<div class="pr"><span>${U(o)}</span><em>${L.votes ? MR(L.votes[k] || 0) + ' मतं' : k === L.correct ? '✓ बरोबर' : ''}</em></div>`).join('')}<small>${MR(tot)} एकूण मतं</small></div>`; }).join('')}
      ${asks.map((L) => `<div class="st-inscard"><b>💬 ${U(L.q)}</b>${(L.answers || []).length ? L.answers.map((a) => `<div class="ans">"${U(a.text)}" <button onclick="stCloseSheet();stTextNew('${esc(a.text).replace(/'/g, '')}',undefined,[{t:'sticker',text:'${esc(L.q).replace(/'/g, '')}',style:'purple',size:18,x:50,y:16}])">स्टेटसवर टाका</button></div>`).join('') : '<small>अजून उत्तरे नाहीत</small>'}</div>`).join('')}
      ${(st.replies || []).length ? `<div class="st-inscard"><b>रिप्लाय</b>${st.replies.map((r) => `<div class="ans">${U(r.text)}</div>`).join('')}</div>` : ''}
      ${st.big ? '<div class="st-alert">हा स्टेटस खूप मोठा असल्यामुळे मित्रांना गेला नाही</div>' : ''}${(st.viewers || []).length && st.cid ? `<div class="st-inscard"><b>कोणी पाहिलं</b>${st.viewers.map((v) => `<div class="ans">${U(v.n)} ${esc(v.e || '')}</div>`).join('')}</div>` : `<div class="st-note">${st.cid ? 'अजून कोणी पाहिलं नाही.' : REAL() ? 'हा स्टेटस अजून मित्रांना गेलेला नाही.' : 'लॉगिन केल्यावर मित्रांना स्टेटस दिसेल आणि कोणी पाहिलं ते कळेल.'}</div>`}`, null, null, () => stPause(false));
  };

  // स्टेटस → चित्र (शेअर/डाउनलोडसाठी)
  async function composeImage(st) {
    if (st.kind === 'video') return null;
    if (window.StX) { const b = await window.StX.photo(st).catch(() => null); if (b) return b; }
    const Wd = 720, Ht = 1280; const c = document.createElement('canvas'); c.width = Wd; c.height = Ht; const x = c.getContext('2d');
    const grad = (bg) => { const m = String(bg || '').match(/#[0-9a-f]{6}/gi); const g = x.createLinearGradient(0, 0, Wd, Ht); g.addColorStop(0, (m && m[0]) || '#4c1d95'); g.addColorStop(1, (m && m[1]) || '#be185d'); return g; };
    x.fillStyle = grad(st.bg); x.fillRect(0, 0, Wd, Ht);
    const loadImg = (src) => new Promise((r) => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });
    let src = st.img || ''; if (st.mediaId && st.kind === 'photo') src = await window.TitviMedia.url(st.mediaId);
    const bgUrl = /url\(([^)]+)\)/.exec(st.bg || ''); if (!src && bgUrl) src = bgUrl[1];
    if (src) { const im = await loadImg(src); if (im) { x.filter = FILTERS[st.filter || 'none'] === 'none' ? 'none' : FILTERS[st.filter]; const k = Math.max(Wd / im.width, Ht / im.height); x.drawImage(im, (Wd - im.width * k) / 2, (Ht - im.height * k) / 2, im.width * k, im.height * k); x.filter = 'none'; } }
    (st.strokes || []).forEach((s) => { x.strokeStyle = s.c; x.lineWidth = s.w * 2; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); s.p.forEach((q, k) => { const px = q[0] / 100 * Wd, py = q[1] / 100 * Ht; k ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke(); });
    const wrap = (t, maxW) => { const words = String(t).split(' '); const lines = []; let l = ''; words.forEach((w) => { const tt = l ? l + ' ' + w : w; if (x.measureText(tt).width > maxW && l) { lines.push(l); l = w; } else l = tt; }); if (l) lines.push(l); return lines; };
    x.textAlign = 'center'; x.textBaseline = 'middle';
    (st.layers || []).forEach((L) => {
      const px = L.x / 100 * Wd, py = L.y / 100 * Ht;
      if (L.t === 'text' || L.t === 'sticker' || L.t === 'emoji' || L.t === 'loc') {
        const size = (L.size || 26) * 2 * (L.scale || 1); x.font = `${L.t === 'text' ? 800 : 700} ${size}px Mukta, 'Noto Sans Devanagari', sans-serif`;
        const text = L.t === 'loc' ? '📍 ' + L.text : L.text; const lines = wrap(text, Wd * 0.82);
        lines.forEach((ln, k) => { const yy = py + (k - (lines.length - 1) / 2) * size * 1.25; if (L.shadow || L.t !== 'text') { x.fillStyle = 'rgba(0,0,0,.45)'; x.fillText(ln, px + 3, yy + 3); } x.fillStyle = L.t === 'sticker' && STK[L.style] ? STK[L.style][1] : L.color || '#fff'; x.fillText(ln, px, yy); });
      } else if (L.t === 'poll' || L.t === 'quiz' || L.t === 'ask' || L.t === 'count' || L.t === 'weather') {
        const bw = Wd * 0.7, bh = L.t === 'ask' ? 150 : 190; x.fillStyle = 'rgba(255,255,255,.92)'; x.beginPath(); x.roundRect ? x.roundRect(px - bw / 2, py - bh / 2, bw, bh, 28) : x.rect(px - bw / 2, py - bh / 2, bw, bh); x.fill();
        x.fillStyle = '#1d2433'; x.font = "700 30px Mukta, sans-serif";
        const title = L.t === 'count' ? L.label : L.t === 'weather' ? `${L.city} • ${L.temp}°` : L.q; x.fillText(title.slice(0, 34), px, py - bh / 2 + 44);
        x.font = "600 28px 'Noto Sans Devanagari', sans-serif";
        const sub = L.opts ? L.opts.join('  •  ') : L.t === 'count' ? Math.max(0, Math.ceil((L.date - Date.now()) / DAY)) + ' दिवस बाकी' : L.t === 'weather' ? L.desc : 'टिटवीवर उत्तर द्या';
        x.fillText(String(sub).slice(0, 40), px, py + 20);
      }
    });
    if (st.kind === 'rate' && st.rate) { x.fillStyle = 'rgba(255,255,255,.95)'; x.fillRect(60, 300, Wd - 120, 120 + st.rate.rows.length * 80); x.fillStyle = '#065f46'; x.font = "800 38px Mukta, sans-serif"; x.fillText(st.rate.title, Wd / 2, 360); x.font = "700 34px 'Noto Sans Devanagari', sans-serif"; st.rate.rows.forEach((r, k) => { x.fillStyle = '#1d2433'; x.textAlign = 'left'; x.fillText(r[0], 100, 450 + k * 80); x.textAlign = 'right'; x.fillText('₹' + r[1] + '  ' + (+r[2] > 0 ? '▲' : +r[2] < 0 ? '▼' : '') + (r[2] || ''), Wd - 100, 450 + k * 80); x.textAlign = 'center'; }); }
    if (st.kind === 'voice') { x.fillStyle = '#fff'; x.font = "800 44px Mukta, sans-serif"; x.fillText('🎙️ व्हॉईस स्टेटस', Wd / 2, Ht / 2 - 40); x.font = "500 30px 'Noto Sans Devanagari', sans-serif"; wrap(st.voice.caption || '', Wd * 0.8).slice(0, 4).forEach((l, k) => x.fillText(l, Wd / 2, Ht / 2 + 30 + k * 42)); }
    x.font = "600 24px 'Noto Sans Devanagari', sans-serif"; x.fillStyle = 'rgba(255,255,255,.85)'; x.fillText('टिटवी स्टेटस', Wd / 2, Ht - 40);
    return new Promise((r) => c.toBlob((b) => r(b), 'image/jpeg', 0.88));
  }

  // ---------- ९. सेटिंग्ज, आठवणी, ड्राफ्ट्स, शेड्यूल ----------
  function settingsView() {
    const sw = (k) => `<button class="st-sw ${SET[k] ? 'on' : ''}" onclick="stSet('${k}')" role="switch" aria-checked="${!!SET[k]}"><i></i></button>`;
    const muted = SET.muted.concat(Object.keys(SET.snooze).filter((n) => SET.snooze[n] > Date.now()));
    return `<div class="st-lt">
      <div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>स्टेटस प्रायव्हसी आणि सेटिंग्ज</b><small>टिटवी स्टेटस</small></div></div>
      <div class="st-pad">
        <div class="st-list p"><div class="st-lh">${I('users', 19)} <b>कोणाला दिसेल? (डिफॉल्ट)</b></div>
          <div class="st-chips in">${audKeys().map((k) => `<button class="${(audKeys().includes(SET.aud) ? SET.aud : 'all') === k ? 'on' : ''}" onclick="stSetAud('${k}')">${AUD[k][0]}</button>`).join('')}</div>
          <button class="st-srow btn" onclick="stHideDefault()">${I('x', 18)}<div><b>ठराविक व्यक्तींपासून लपवा</b><small>${SET.hide.length ? SET.hide.map(esc).join(', ') : 'कोणीही नाही'}</small></div>${I('chev', 16)}</button></div>
        <div class="st-list p"><div class="st-lh">${I('cal', 19)} <b>वेळ व संग्रह</b></div>
          <div class="st-srow"><div><b>२४ तास ऑटो-डिलीट</b><small>२४ तासांनंतर स्टेटस आपोआप जाईल</small></div>${sw('autoDel')}</div>
          <div class="st-srow"><div><b>ऑटो-आर्काइव्ह (माझ्या आठवणी)</b><small>माझे स्टेटस खाजगी संग्रहात जतन</small></div>${sw('archive')}</div>
          <button class="st-srow btn" onclick="stGo('memories')"><div><b>माझ्या आठवणी</b><small>${MR(getJ(MEM_KEY, []).length)} जुने स्टेटस</small></div>${I('chev', 16)}</button></div>
        <div class="st-list p"><div class="st-lh">${I('lock', 19)} <b>मोबाइल व सुरक्षा</b></div>
          <div class="st-srow"><div><b>रिप्लाय लॉक (डिफॉल्ट)</b><small>नवीन स्टेटसवर रिप्लाय बंद</small></div>${sw('noReply')}</div>
          <div class="st-srow"><div><b>फक्त पुढचे ३ स्टेटस प्री-लोड</b><small>डेटा बचत, फोन गरम होत नाही</small></div>${sw('preload')}</div>
          <div class="st-srow"><div><b>डेटा लिमिट मोड</b><small>फोटो आपोआप लहान, धूसर हलका प्रिव्ह्यू</small></div>${sw('dataLimit')}</div>
          <div class="st-lh2">स्नूझ / म्यूट केलेले (${MR(muted.length)})</div>
          ${muted.length ? muted.map((n) => `<div class="st-srow">${avatar(n, 34)}<div><b>${U(n)}</b><small>${SET.muted.includes(n) ? 'म्यूट' : 'स्नूझ, ' + left(SET.snooze[n] - DAY)}</small></div><button class="st-pill" onclick="stUnmute('${esc(n)}')">काढा</button></div>`).join('') : '<div class="st-note l">कोणीही नाही</div>'}
        </div>
        
      </div></div>`;
  }
  window.stSet = (k) => { SET[k] = !SET[k]; saveSet(); render(); };
  window.stSetAud = (k) => { SET.aud = k; saveSet(); render(); };
  window.stUnmute = (n) => { SET.muted = SET.muted.filter((x) => x !== n); delete SET.snooze[n]; saveSet(); render(); };
  window.stHideDefault = () => { const names = PEOPLE.map((p) => p.n); sheet('यांच्यापासून लपवा', `<div class="st-checklist">${names.map((n) => `<label><input type="checkbox" value="${esc(n)}" ${SET.hide.includes(n) ? 'checked' : ''}> ${avatar(n, 34)} <span>${U(n)}</span></label>`).join('')}</div>`, (d) => { SET.hide = [...d.querySelectorAll('input:checked')].map((x) => x.value); saveSet(); render(); }, 'जतन करा'); };
  function memoriesView() {
    const mem = getJ(MEM_KEY, []);
    return `<div class="st-lt"><div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>माझ्या आठवणी</b><small>फक्त तुम्हाला दिसतात</small></div></div>
      <div class="st-pad">${mem.length ? `<div class="st-memgrid">${mem.map((m) => `<button onclick="stViewMemory('${m.id}')" style="background:${m.bg || '#222'}">${m.kind === 'photo' ? (m.mediaId ? `<img data-media="${esc(m.mediaId)}" alt="">` : `<img src="${esc(m.img)}" alt="">`) : `<span>${esc(((m.layers || []).find((l) => l.t === 'text') || {}).text || { voice: '🎙️', rate: '📈', video: '🎬' }[m.kind] || '')}</span>`}<small>${new Date(m.time).toLocaleDateString(window.titviLoc(), { day: 'numeric', month: 'short', year: 'numeric' })}</small></button>`).join('')}</div>` : '<div class="st-empty">अजून आठवणी नाहीत. तुमचे स्टेटस २४ तासांनी इथे जमा होतील.</div>'}</div></div>`;
  }
  window.stViewMemory = (id) => {
    const m = getJ(MEM_KEY, []).find((x) => x.id === id); if (!m) return;
    sheet('आठवण', `<div class="st-memview">${stageHtml(m, false)}</div><button class="st-grad big" onclick="stCloseSheet();stRepostMemory('${id}')">पुन्हा स्टेटस म्हणून टाका</button>`);
  };
  window.stRepostMemory = (id) => { const m = getJ(MEM_KEY, []).find((x) => x.id === id); if (!m) return; const st = JSON.parse(JSON.stringify(m)); ['id', 'author', 'mine', 'time', 'views', 'reacts', 'replies', 'archivedAt', 'schedAt'].forEach((k) => delete st[k]); st.layers = (st.layers || []).concat([{ t: 'sticker', text: 'आठवण 🕰️', style: 'purple', size: 20, x: 50, y: 10 }]); startEditor(st); };
  function draftsView() {
    const d = getJ(DRAFT_KEY, []);
    return `<div class="st-lt"><div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>ड्राफ्ट्स</b><small>अर्धवट स्टेटस</small></div></div>
      <div class="st-pad">${d.length ? d.map((x, k) => `<div class="st-draftrow"><span style="background:${x.bg || '#333'}">${x.kind === 'photo' && x.mediaId ? `<img data-media="${esc(x.mediaId)}" alt="">` : x.img ? `<img src="${esc(x.img)}" alt="">` : ''}</span><div><b>${esc((((x.layers || []).find((l) => l.t === 'text') || {}).text || { photo: 'फोटो स्टेटस', video: 'व्हिडिओ', voice: 'व्हॉईस', rate: 'बाजारभाव', text: 'मजकूर' }[x.kind]).slice(0, 40))}</b><small>${ago(x.draftAt)}</small></div><button class="st-pill on" onclick="stDraftOpen(${k})">पूर्ण करा</button><button class="st-pill red" onclick="stDraftDel(${k})">${I('trash', 14)}</button></div>`).join('') : '<div class="st-empty">ड्राफ्ट नाहीत.</div>'}</div></div>`;
  }
  window.stDraftOpen = async (k) => { const d = getJ(DRAFT_KEY, []); const x = d[k]; if (!x) return; d.splice(k, 1); setJ(DRAFT_KEY, d); if (x.mediaId && (x.kind === 'photo' || x.kind === 'video')) x.localUrl = await window.TitviMedia.url(x.mediaId); startEditor(x); };
  window.stDraftDel = (k) => { const d = getJ(DRAFT_KEY, []); d.splice(k, 1); setJ(DRAFT_KEY, d); render(); };
  function schedView() {
    const sc = items.filter((s) => s.mine && s.schedAt && s.schedAt > Date.now()).sort((a, b) => a.schedAt - b.schedAt);
    return `<div class="st-lt"><div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>शेड्यूल्ड स्टेटस</b><small>वेळ आल्यावर आपोआप पोस्ट होतील</small></div></div>
      <div class="st-pad">${sc.length ? sc.map((s) => `<div class="st-draftrow"><span style="background:${s.bg || '#333'}">${s.img ? `<img src="${esc(s.img)}" alt="">` : s.mediaId && s.kind === 'photo' ? `<img data-media="${esc(s.mediaId)}" alt="">` : ''}</span><div><b>${esc(((s.layers || []).find((l) => l.t === 'text') || {}).text || s.caption || 'स्टेटस')}</b><small>🕒 ${new Date(s.schedAt).toLocaleString(window.titviLoc(), { dateStyle: 'medium', timeStyle: 'short' })}</small></div><button class="st-pill on" onclick="stSchedNow('${s.id}')">आत्ता</button><button class="st-pill red" onclick="stSchedDel('${s.id}')">${I('trash', 14)}</button></div>`).join('') : '<div class="st-empty">काहीही शेड्यूल केलेलं नाही.</div>'}</div></div>`;
  }
  window.stSchedNow = (id) => { const s = items.find((x) => x.id === id); if (s) { s.schedAt = 0; s.time = Date.now(); save(); toast('पोस्ट झाला ✓'); render(); } };
  window.stSchedDel = (id) => { items = items.filter((x) => x.id !== id); save(); render(); };

  // ---------- शीट (पत्रक) ----------
  let sheetOnClose = null;
  function sheet(title, html, onOk, okText, onClose) {
    closeSheet(); sheetOnClose = onClose || null;
    const d = document.createElement('div'); d.id = 'stSheet'; d.className = 'st-sheet';
    d.innerHTML = `<div class="st-sheetbox" onclick="event.stopPropagation()"><div class="st-handle"></div><div class="st-sh"><div><b>${title}</b></div><button class="st-x" onclick="stCloseSheet()" aria-label="बंद">${I('x', 18)}</button></div>${html}${onOk ? `<button class="st-grad big" id="stOk">${okText}</button>` : ''}</div>`;
    d.addEventListener('click', () => closeSheet()); document.body.appendChild(d);
    d.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    if (onOk) d.querySelector('#stOk').onclick = () => { const r = onOk(d); if (r !== false) closeSheet(true); };
  }
  function closeSheet(ok) { const s = document.getElementById('stSheet'); if (s) s.remove(); if (S.sheet) { S.sheet = null; const o = document.getElementById('stOverlay'); if (o) o.remove(); } if (sheetOnClose) { const f = sheetOnClose; sheetOnClose = null; if (!ok) f(); } }
  window.stCloseSheet = () => closeSheet();

  // ---------- रेंडर व नेव्हिगेशन ----------
  const VIEWS = { home: homeView, picked: pickedView, editor: editorView, voice: voiceView, share: shareView, upload: uploadView, viewer: viewerView, settings: settingsView, memories: memoriesView, drafts: draftsView, sched: schedView };
  function render() {
    const v = document.getElementById('mainView'); if (!v) return;
    const full = S.view !== 'home';
    const dark = ['editor', 'viewer', 'voice'].includes(S.view);
    // एडिटरमध्ये तोच फोटो/व्हिडिओ पुन्हा लोड होऊ नये (चमक आणि अडखळणं टाळायला)
    const keep = S.view === 'editor' ? [...v.querySelectorAll('.st-editor #stStage img[data-media][src], .st-editor #stVid')] : [];
    v.innerHTML = `<div class="st-wrap ${dark ? 'dark' : ''}" data-view="${S.view}">${(VIEWS[S.view] || homeView)()}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    document.body.classList.toggle('st-full', full); document.body.classList.toggle('st-home', !full);
    const ov = document.getElementById('stOverlay'); if (ov) ov.remove();
    if (S.sheet) { const d = document.createElement('div'); d.id = 'stOverlay'; d.innerHTML = S.sheet === 'tpl' ? templatesSheet() : newSheet(); document.body.appendChild(d); d.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; }); }
    let vKept = false;
    if (keep.length) v.querySelectorAll('.st-editor #stStage img[data-media], .st-editor #stVid').forEach((n) => { const i = keep.findIndex((o) => o.tagName === n.tagName && (n.id === 'stVid' ? o.dataset.mid === n.dataset.mid : o.dataset.media === n.dataset.media && o.classList.contains('bk') === n.classList.contains('bk'))); if (i < 0) return; const o = keep.splice(i, 1)[0]; o.className = n.className; o.style.cssText = n.style.cssText; n.replaceWith(o); if (o.id === 'stVid' && o.src) vKept = true; });
    if (S.view === 'editor') { bindStage(); const st = S.ed.st; if (st.kind === 'video') { const vid = document.getElementById('stVid'); if (vid && vKept) { vid.playbackRate = st.speed || 1; vid.ontimeupdate = () => { if (!st.trim) return; if (vid.currentTime >= st.trim[1]) vid.currentTime = st.trim[0]; }; vid.play().catch(() => {}); } else if (vid) { const set = (u) => { vid.src = u; vid.currentTime = st.trim[0]; vid.loop = false; vid.playbackRate = st.speed || 1; vid.muted = true; vid.play().catch(() => {}); vid.ontimeupdate = () => { if (!st.trim) return; if (vid.currentTime >= st.trim[1]) vid.currentTime = st.trim[0]; }; }; if (st.localUrl) set(st.localUrl); else window.TitviMedia.url(st.mediaId).then((u) => u && set(u)); } } }
    if (S.view === 'editor') X('after', 0);
    if (S.view === 'viewer') startViewer();
    v.querySelectorAll('video[data-vth]').forEach(async (e) => { const u = e.dataset.vth && await window.TitviMedia.url(e.dataset.vth); if (u) e.src = u + '#t=0.4'; });
    v.scrollTop = 0;
  }
  window.renderStatusModule = () => { if (!['home'].includes(S.view) && S.view !== 'viewer') { /* परत आल्यावर होम */ } stopMedia(); S.sheet = null; document.getElementById('stSheet')?.remove(); X('back', 0); S.view = 'home'; S.stack = []; S.ed = null; S.vw = null; expire(); render(); return true; };
  window.stGo = (v) => { if (S.view !== v) S.stack.push(S.view); S.view = v; render(); };
  window.stBack = () => { if (S.view === 'editor') { stEdClose(); return true; } if (S.view === 'upload') { S.upload.cancel = true; return true; } stopMedia(); S.view = S.stack.pop() || 'home'; render(); return true; };
  window.stNew = () => { S.sheet = 'new'; render(); };
  window.stMine = () => { window.stPick('gallery', () => window.stNew()); }; // थेट गॅलरी; गॅलरी बंद केली तर बाकीची बटणं समोर राहतात
  window.stChip = (k) => { S.chip = k; render(); };
  window.stShowAll = () => { S.showAll = !S.showAll; render(); };
  window.stFilterSheet = () => { const L = [['all', 'सगळे मित्र'], ['fam', 'कुटुंब'], ['fr', 'मित्र'], ['work', 'काम'], ['fav', 'फेव्हरेट्स'], ['mute', 'म्यूट / स्नूझ']]; sheet('कोणाचे स्टेटस?', `<div class="st-menu">${L.map(([k, l]) => `<button onclick="stCloseSheet();stChip('${k}')">${S.chip === k ? '✓ ' : ''}${l}</button>`).join('')}</div>`); };
  window.stSearch = (on) => { S.searching = on === 0 ? false : !S.searching; if (!S.searching) S.q = ''; render(); if (S.searching) setTimeout(() => document.getElementById('stQ')?.focus(), 50); };
  window.stQ = (q) => { S.q = q.trim(); const v = document.getElementById('mainView'); const tmp = document.createElement('div'); tmp.innerHTML = homeView(); v.querySelectorAll('.st-rlist,.st-empty').forEach((n) => n.remove()); let anchor = v.querySelector('.st-sec2'); tmp.querySelectorAll('.st-rlist,.st-empty').forEach((n) => { n.querySelectorAll('button:not([class])').forEach((bb) => { bb.className = 'cb'; }); anchor.after(n); anchor = n; }); };
  window.stAuthorMenu = (a) => { sheet(esc(a), `<div class="st-menu"><button onclick="stCloseSheet();stOpenAuthor('${esc(a)}')">स्टेटस पाहा</button><button onclick="stCloseSheet();stFavA('${esc(a)}')">${SET.fav.includes(a) ? 'फेव्हरेटमधून काढा' : '⭐ फेव्हरेट करा'}</button><button onclick="stCloseSheet();stSnoozeA('${esc(a)}')">२४ तास स्नूझ</button><button onclick="stCloseSheet();stMuteA('${esc(a)}')">${SET.muted.includes(a) ? 'अनम्यूट' : 'म्यूट'} करा</button></div>`); };
  window.stFavA = (a) => { const k = SET.fav.indexOf(a); k >= 0 ? SET.fav.splice(k, 1) : SET.fav.push(a); saveSet(); render(); };
  window.stSnoozeA = (a) => { SET.snooze[a] = Date.now() + DAY; saveSet(); toast('स्नूझ केलं'); render(); };
  window.stMuteA = (a) => { const k = SET.muted.indexOf(a); k >= 0 ? SET.muted.splice(k, 1) : SET.muted.push(a); saveSet(); render(); };

  // बॅक बटण
  window.stHandleBack = () => {
    if (document.getElementById('stSheet')) { closeSheet(); return true; }
    if (X('back', 0)) return true;
    if (S.sheet) { closeSheet(); return true; }
    const w = document.querySelector('#mainView .st-wrap'); if (!w) return false;
    if (S.view === 'viewer') { closeStatusViewer(); return true; }
    if (S.view === 'voice') { stVoiceClose(); return true; }
    if (S.view !== 'home') return stBack();
    if (S.searching) { stSearch(0); return true; }
    return false;
  };
  // शेड्यूल्ड स्टेटस वेळेवर, व मुदत संपलेले काढा
window.StIn = { adjF, PEOPLE, avatar, S, ED, U, I, MR, esc, toast, sheet, closeSheet, render, rng, seg, swatches, filePick, shrink, stageHtml, startEditor, bindStage, captionsFor, stErr, getJ, setJ, keepSc, FILTERS, FNAME, FRAMES, FONTS, TBG, COLORS, DRAFT_KEY, MEM_KEY, needFonts };
  setInterval(() => { const before = live().length; expire(); if (document.querySelector('#mainView .st-wrap[data-view="home"]') && live().length !== before) render(); }, 30000);
  document.addEventListener('click', (e) => { if (e.target.closest('[data-tab]')) { stopMedia(); stopRec(); document.body.classList.remove('st-full', 'st-home'); const o = document.getElementById('stOverlay'); if (o) o.remove(); S.sheet = null; } }, true);
})();

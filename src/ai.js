// साधी ऑफलाइन उत्तरं (नेट नसताना)
function buildOfflineReply(promptText) {
  const q = promptText.toLowerCase().trim();
  const has = (...w) => w.some((x) => q.includes(x));
  // साधं गणित: 12+5, 7*8, 100/4
  const m = q.replace(/[×x]/g, '*').replace(/÷/g, '/').match(/^\s*(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*=?\s*$/);
  if (m) {
    const a = +m[1], b = +m[3];
    const r = { '+': a + b, '-': a - b, '*': a * b, '/': b === 0 ? NaN : a / b }[m[2]];
    return Number.isFinite(r) ? `उत्तर: ${m[1]} ${m[2]} ${m[3]} = ${+r.toFixed(6)}` : 'शून्याने भागता येत नाही 🙂';
  }
  if (has('हाय', 'हॅलो', 'नमस्कार', 'hi', 'hello', 'hey', 'राम राम', 'जय महाराष्ट्र')) {
    const h = new Date().getHours();
    return `${h < 12 ? 'सुप्रभात' : h < 17 ? 'नमस्कार' : 'शुभ संध्याकाळ'}! मी टिटवी AI. काय मदत करू? उदा. "वेळ किती", "25*4", "PIN कसा बदलू", "गाणी कुठे"`;
  }
  if (has('कसा आहेस', 'कशी आहेस', 'how are you')) return 'मी मस्त आहे! 😊 तुम्ही कसे आहात? काही मदत हवी असेल तर विचारा.';
  if (has('तुझं नाव', 'तुझे नाव', 'कोण आहेस', 'your name', 'who are you')) return 'मी टिटवी AI, टिटवी ॲपमधला तुमचा मदतनीस.';
  if (has('धन्यवाद', 'thank', 'थँक')) return 'आपलं स्वागत आहे! 🙏';
  if (has('वेळ', 'time', 'किती वाजले')) return `आत्ता ${new Date().toLocaleTimeString(window.titviLoc(), { hour: '2-digit', minute: '2-digit' })} वाजले आहेत.`;
  if (has('तारीख', 'date', 'आज कोणता', 'वार')) return `आज ${new Date().toLocaleDateString(window.titviLoc(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.`;
  if (has('लुडो', 'बुद्धिबळ', 'गेम', 'game', 'gem')) return 'टिटवीचे नवे गेम्स लवकरच येत आहेत 🎮, तयार झाले की खाली Games बटणात दिसतील.';
  if (has('pin', 'लॉक', 'lock')) return 'वरचा प्रोफाइल फोटो → सेटिंग्स → 🛡️ सुरक्षा → "PIN बदला". तिथेच ॲप लॉक व फिंगरप्रिंटही चालू करता येतं.';
  if (has('गाणी', 'गाणं', 'music', 'song')) return 'वरचा 🎵 Music षटकोन दाबा: मूड व प्रकार निवडा, गाणी शोधा (बोलूनही), फोनमधली गाणी जोडा, लिरिक्स व क्लिप बनवा.';
  if (has('पुस्तक', 'book', 'library', 'pdf')) return 'वरचा 📚 Library षटकोन दाबा: फोनमधली PDF जोडा, अभ्यासाच्या गटांत ठेवा किंवा मोफत पुस्तकं शोधा.';
  if (has('भाषा', 'language')) return 'प्रोफाइल फोटो → सेटिंग्स → 🌐 भाषा: ८४ भाषांपैकी कोणतीही निवडा.';
  if (has('डार्क', 'dark', 'थीम', 'theme')) return 'सेटिंग्स → 🎨 दिसणं → थीम → 🌌 डार्क.';
  if (has('फोटो', 'photo', 'लोकेशन', 'location', 'फाइल', 'file')) return 'चॅट उघडा → "मेसेज लिहा" शेजारचं 📎 बटण → फोटो, कॅमेरा, फाइल, लोकेशन, ऑडिओ, संपर्क.';
  if (has('शेड्यूल', 'schedule', 'टाइम')) return 'चॅट उघडा → ⋮ → "शेड्यूल" → मेसेज व वेळ टाका.';
  if (has('व्याकरण', 'grammar')) return 'मराठी व्याकरण: नाम, सर्वनाम, विशेषण, क्रियापद, क्रियाविशेषण, शब्दयोगी अव्यय, उभयान्वयी अव्यय, केवलप्रयोगी अव्यय, असे ८ शब्दांच्या जाती आहेत. कोणत्याबद्दल सविस्तर हवं?';
  if (has('अभ्यास', 'study', 'परीक्षा', 'exam')) return 'अभ्यासाची सोपी पद्धत: रोज ठरलेली वेळ, २५ मिनिटं अभ्यास + ५ मिनिटं विश्रांती, आणि रोज १ सराव संच. 📚 Library मध्ये तुमच्या नोट्स ठेवा.';
  return `"${promptText}", हा प्रश्न ऑफलाइन मोडमध्ये मला नीट समजला नाही. 🙏 नेट आणि लॉगिन असेल तर कोणत्याही प्रश्नाचं उत्तर मिळेल. आत्ता मी वेळ, तारीख, गणित आणि टिटवी ॲपबद्दल मदत करू शकतो.`;
}

// टिटवी AI: Gemini, Claude आणि GPT-6 Luna (OpenAI) एकाच पानात. OpenAI च्या नियमानुसार "ChatGPT" हे नाव वापरायचं नाही.
// • तिन्हींच्या किल्ल्या ॲपमध्ये नाहीत; त्या आपल्या Cloudflare सर्व्हरवर (worker/) असतात. ॲप फक्त लॉगिनची खूण पाठवतं.
// • गप्पा फक्त फोनमध्ये साठतात. सर्व्हर जोडलेला नसेल किंवा नेट नसेल तर साधी ऑफलाइन उत्तरं.
(function () {
  const HOST = 'https://titvi-ai.sadgirpavan025.workers.dev'; // सर्व्हरचा पत्ता (गुप्त नाही): https://titvi-ai.….workers.dev
  const host = () => window.TITVI_AI_HOST || HOST, KEY = 'titvi_ai_v2';
  const AI = { gemini: { n: 'Gemini', by: 'Google', pic: 'ai_gemini' }, claude: { n: 'Claude', by: 'Anthropic', pic: 'ai_claude' }, gpt: { n: 'GPT-6 Luna', by: 'OpenAI', pic: 'ai_gpt' } }, IDS = Object.keys(AI);
  const esc = window.escapeHtml, toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m)), I = (n, s) => `<img src="./img/${n}" width="${s}" height="${s}" alt="">`, MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);
  const set = () => { try { return window.titviSettings() || {}; } catch (e) { return {}; } }, TC = () => window.TitviCloud;
  let D = (() => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } })();
  D.list = Array.isArray(D.list) ? D.list : []; D.ai = AI[D.ai] ? D.ai : 'gemini';
  const save = () => { D.list = D.list.slice(0, 20); D.list.forEach((c) => { c.ms = c.ms.slice(-60); }); try { localStorage.setItem(KEY, JSON.stringify({ ...D, list: D.list.map((c) => ({ ...c, ms: c.ms.filter((m) => !m.wait).map(({ src, sug, web, ...m }) => m) })) /* Google चे दुवे साठवत नाही (नियम) */ })); } catch (e) {} };
  const cur = () => D.list.find((c) => c.id === D.cur) || null;
  const fresh = () => { const c = { id: 'a' + Date.now().toString(36), t: '', at: Date.now(), ms: [] }; D.list.unshift(c); D.cur = c.id; return c; };
  let left = {}, leftAt = 0, busy = null; // busy: {stop, m}
  const on = () => !!host() && set().aiOn !== false && navigator.onLine !== false;
  const has = (k) => left[k] !== -1, live = () => on() && TC() && TC().logged();

  // ---------- सर्व्हर ----------
  const token = async () => { const x = TC() && TC().logged() && (await TC().token()); if (!x) throw { code: 'login' }; return x; };
  async function look() {
    if (!live()) return; try { const r = await fetch(host() + '/me', { headers: { Authorization: 'Bearer ' + (await token()) } }); if (!r.ok) return; left = (await r.json()).left || {}; leftAt = Date.now(); if (!has(D.ai)) { const k = IDS.find(has); if (k) { D.ai = k; save(); } } top(); } catch (e) {}
  }
  // {ai, ms:[{me,t}], file, task} → उत्तर; on(t) = आतापर्यंतचा मजकूर
  async function ask(o, on2, signal) {
    o = { ...o, tz: -new Date().getTimezoneOffset() }; // AI ला फोनची तारीख-वेळ कळावी
    let r; try { r = await fetch(host() + '/ask', { method: 'POST', headers: { Authorization: 'Bearer ' + (await token()), 'content-type': 'application/json' }, body: JSON.stringify(o), signal }); } catch (e) { throw e && (e.code === 'login' || e.name === 'AbortError') ? e : { code: 'net' }; }
    if (!(r.headers.get('content-type') || '').includes('event-stream')) { const j = await r.json().catch(() => ({})); throw { code: j.err || 'busy' }; }
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', out = '', end = null;
    for (;;) {
      let x; try { x = await rd.read(); } catch (e) { if (e.name === 'AbortError') throw { name: 'AbortError', t: out }; if (out) return { t: out, cut: 1 }; throw { code: 'net' }; }
      if (x.done) break; buf += dec.decode(x.value, { stream: true }); let k;
      while ((k = buf.indexOf('\n\n')) >= 0) { const l = buf.slice(0, k); buf = buf.slice(k + 2); if (!l.startsWith('data: ')) continue; let j; try { j = JSON.parse(l.slice(6)); } catch (e) { continue; } if (j.t) { out += j.t; on2 && on2(out); } else if (j.web) { on2 && on2('', j.web); } else end = j; }
    }
    if (end && end.err && !out) throw { code: end.err }; if (!out) throw { code: 'busy' }; if (end && end.left != null) left[o.ai] = end.left; return { t: out, cut: !end || end.cut, src: (end && end.src) || null, sug: (end && end.sug) || '' };
  }
  // बाकीच्या पानांसाठी (पोस्ट, भाषांतर, लायब्ररी…): फक्त मजकूर किंवा null
  window.titviAsk = async (prompt, chat) => {
    if (!live() || !D.ok) return null; const one = async (ai) => String((await ask({ ai, task: chat ? 0 : 1, ms: [{ me: 1, t: String(prompt).slice(0, 12000) }] })).t).trim() || null;
    if (!leftAt) await look(); const l = [D.ai, ...IDS.filter((k) => k !== D.ai)].filter((k) => left[k] == null || left[k] > 0);
    for (const k of l) { try { return await one(k); } catch (e) { if (['login', 'net', 'blocked', 'big'].includes(e.code)) return null; } } return null;
  };
  window.titviAiReady = () => !!(live() && D.ok);

  // ---------- मजकूर दाखवणं: **ठळक**, याद्या, कोड (आधी esc, म्हणून सुरक्षित) ----------
  function md(t) {
    if ((String(t).match(/\*\*/g) || []).length % 2) t = String(t).replace(/\*\*(?=(?:(?!\*\*)[\s\S])*$)/, ''); // अर्धवट ** दिसू नये
    const o = []; let ul = 0; const inl = (s) => s.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?]|$)/g, '$1<i>$2</i>');
    esc(String(t)).split(/```[\w-]*\n?/).forEach((p, i) => {
      if (i % 2) { o.push(`<pre>${p.replace(/\n$/, '')}</pre>`); return; }
      p.split('\n').forEach((l) => {
        const b = /^\s*(?:[-*•]|(\d+)[.)])\s+(.*)$/.exec(l), h = /^#{1,4}\s+(.*)$/.exec(l);
        if (b) { if (!ul) { o.push('<ul>'); ul = 1; } o.push(`<li${b[1] ? ` class="n" data-n="${b[1]}"` : ''}>${inl(b[2])}</li>`); return; }
        if (ul) { o.push('</ul>'); ul = 0; } if (h) o.push(`<p><b>${inl(h[1])}</b></p>`); else if (l.trim()) o.push(`<p>${inl(l)}</p>`);
      });
      if (ul) { o.push('</ul>'); ul = 0; }
    });
    return o.join('');
  }
  const plain = (t) => String(t).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/```[\w-]*\n?/g, '').replace(/`([^`]+)`/g, '$1').replace(/^#{1,4}\s+/gm, '').replace(/^(\s*)[-*]\s+/gm, '$1• ');
  const ERR = {
    login: () => 'AI साठी आधी टिटवीत लॉगिन करा.', limit: (n) => `${n}: आजचे तुमचे प्रश्न संपले. दुसरा AI निवडा किंवा उद्या विचारा.`, cap: (n) => `${n}: आज सगळ्यांसाठी संपला. दुसरा AI निवडा किंवा उद्या विचारा.`,
    busy: (n) => `${n}: आत्ता गर्दी आहे. थोड्या वेळाने किंवा दुसऱ्या AI ला विचारा.`, off: (n) => `${n}: सध्या बंद आहे. दुसरा AI निवडा.`, blocked: (n) => `${n}: या प्रश्नाचं उत्तर मिळालं नाही. वेगळ्या शब्दांत विचारून बघा.`,
    big: () => 'फोटो किंवा फाइल खूप मोठी आहे. २ MB पेक्षा लहान निवडा.', file: () => 'ही फाइल AI ला वाचता येत नाही. फोटो, PDF किंवा मजकुराची फाइल निवडा.', net: () => 'नेट नीट चालत नाही. पुन्हा विचारा.',
  };
  const errText = (m) => (ERR[m.err] || (['nokey', 'key', 'credit', 'bad', 'path'].includes(m.err) ? ERR.off : ERR.busy))((AI[m.ai] || AI.gemini).n);

  // ---------- पान ----------
  const SUG = [['ed/c_photo.svg', 'फोटोत काय आहे?', 'pic'], ['nw/n_letter.webp', 'पत्र किंवा अर्ज', 'मला एक पत्र लिहून द्या. विषय: '], ['mu/b_globe.webp', 'भाषांतर करा', 'हे इंग्रजीत भाषांतर करा: '], ['nw/m_tractor.webp', 'शेतीचा प्रश्न', 'शेतीबद्दल विचारायचं आहे: '], ['nw/l_ebook.webp', 'अभ्यास समजावा', 'सोप्या शब्दांत समजावून सांगा: '], ['nw/m_diya.webp', 'गोष्ट सांगा', '!एक छोटी, मजेदार मराठी गोष्ट सांगा.']];
  const sug = () => (window.titviWorld && window.titviWorld() ? SUG.map((x) => (x[1] === 'शेतीचा प्रश्न' ? ['mu/m_kandil.webp', 'सहलीचं नियोजन', 'सहलीचं नियोजन करून दे: '] : /^!/.test(x[2]) ? [x[0], x[1], '!एक छोटी, मजेदार गोष्ट सांगा.'] : x)) : SUG);
  const sub = () => { const n = left[D.ai]; return !on() ? 'ऑफलाइन मोड' : !live() ? 'लॉगिन केल्यावर चालू' : n >= 0 ? `आज बाकी प्रश्न: ${MR(n)}` : AI[D.ai].by; };
  const pills = () => `<div class="ai-pick" role="tablist">${IDS.map((k) => `<button type="button" role="tab" aria-selected="${k === D.ai}" class="${k === D.ai ? 'on' : ''}${has(k) ? '' : ' no'}" onclick="TitviAI.pick('${k}')">${I(`ed/${AI[k].pic}.svg`, 30)}<span><b data-notr>${AI[k].n}</b><small${has(k) ? ' data-notr' : ''}>${has(k) ? AI[k].by : 'लवकरच'}</small></span></button>`).join('')}</div>`;
  const acts = (m, i) => (m.wait ? '' : m.err ? `<div class="ai-acts"><button onclick="TitviAI.again(${i})">${I('mu/b_repeat.webp', 20)}पुन्हा विचारा</button>${m.err === 'login' ? `<button onclick="TitviCloud.login(true)">${I('mu/lock.webp', 20)}लॉगिन</button>` : IDS.filter((k) => k !== m.ai && has(k)).map((k) => `<button onclick="TitviAI.again(${i},'${k}')">${I(`ed/${AI[k].pic}.svg`, 20)}<span data-notr>${AI[k].n}</span></button>`).join('')}</div>`
    : `<div class="ai-acts r"><button onclick="TitviAI.copy(${i})" aria-label="कॉपी करा">${I('ed/ai_copy.svg', 21)}</button><button onclick="TitviAI.send(${i})" aria-label="मित्राला पाठवा">${I('rl/rl_share.webp', 21)}</button>${m.ai ? `<button onclick="TitviAI.other(${i})" aria-label="दुसऱ्या AI ला विचारा">${I('mu/b_repeat.webp', 21)}</button><button onclick="TitviAI.report(${i})" aria-label="चुकीचं उत्तर कळवा">${I('rl/rl_flag.webp', 21)}</button>` : ''}${qOf(i) ? `<a href="https://www.google.com/search?q=${qOf(i)}" target="_blank" rel="noopener" aria-label="Google वर शोधा">${I('mu/b_search.webp', 21)}</a><a href="https://www.youtube.com/results?search_query=${qOf(i)}" target="_blank" rel="noopener" aria-label="YouTube वर शोधा">${I('vd/v_play.webp', 21)}</a>` : ''}</div>`);
  const body = (m) => (m.err ? `<p>${errText(m)}</p>` : m.t ? `<div class="sel-ok ai-md"${m.ai ? ' data-notr' : ''}>${md(m.t)}${m.wait ? '<i class="ai-cur"></i>' : ''}</div>${m.cut ? '<small class="ai-cut">उत्तर इथे थांबलं. "पुढे सांगा" असं लिहा.</small>' : ''}` : `<span class="ai-dots" aria-label="विचार करत आहे"><i></i><i></i><i></i></span>${m.web ? `<small class="ai-web">${m.web === 'youtube' ? 'YouTube व्हिडिओ पाहत आहे…' : m.web === 'live' ? 'ताजी माहिती बघत आहे…' : 'Google वर शोधत आहे…'}</small>` : ''}`);
  // Google ने दिलेल्या सूचना जशाच्या तशा, वेगळ्या चौकटीत (त्यात कोड चालत नाही)
  const from = (m) => (m.src && m.src.length ? `<div class="ai-src"><small>माहिती इथून</small><div data-notr>${m.src.map((x) => `<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.t || 'web')}</a>`).join('')}</div></div>` : '') + (m.sug ? `<iframe class="ai-sugg" sandbox="allow-popups allow-popups-to-escape-sandbox" title="Google" srcdoc="${esc('<base target="_blank"><style>body{margin:0;overflow-x:auto}</style>' + m.sug)}"></iframe>` : '');
  const qOf = (i) => { const c = cur(), q = c && c.ms.slice(0, i).reverse().find((x) => x.me && x.t); return encodeURIComponent(String((q && q.t) || '').slice(0, 200)); };
  const row = (m, i) => (m.me ? `<div class="ai-r me"><div class="ai-b">${m.type && window.titviMsgMedia ? `<div class="ai-media">${window.titviMsgMedia(m)}</div>` : ''}${m.t ? `<div class="sel-ok" data-notr>${esc(m.t)}</div>` : ''}</div></div>`
    : `<div class="ai-r"><span class="ai-face">${I(`ed/${(AI[m.ai] || { pic: 'ai' }).pic}.svg`, 30)}</span><div><div class="ai-b${m.err ? ' er' : ''}"><small class="ai-by"${m.ai ? ' data-notr' : ''}>${m.ai ? AI[m.ai].n : 'साधं उत्तर (ऑफलाइन)'}</small>${body(m)}${from(m)}</div>${acts(m, i)}</div></div>`);
  const hello = () => `<div class="ai-hi">${I(`ed/${AI[D.ai].pic}.svg`, 92)}<h2>काय मदत करू?</h2><p>${set().aiOn === false ? 'AI बंद आहे. सेटिंग्ज → टिटवी AI मधून चालू करा.' : !host() ? 'आत्ता साधी उत्तरं मिळतील. पूर्ण AI लवकरच येत आहे.' : !on() ? 'आत्ता साधी उत्तरं मिळतील. नेट चालू असल्यावर पूर्ण AI चालेल.' : live() ? 'लिहून विचारा किंवा फोटो पाठवा. कोणत्याही भाषेत चालेल.' : 'लॉगिन करा आणि AI वापरा.'}</p>${on() && !live() ? '<button class="ai-login" onclick="TitviCloud.login(true)">लॉगिन करा</button>' : `<div class="ai-sug">${sug().map((s, i) => `<button onclick="TitviAI.sug(${i})">${I(s[0], 30)}<span>${s[1]}</span></button>`).join('')}</div>`}</div>`;
  const msgs = () => { const c = cur(); return c && c.ms.length ? c.ms.map(row).join('') : hello(); };
  const head = () => `<button class="back-btn" onclick="openTab('chats')" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button><button type="button" class="ai-tt" onclick="TitviAI.pk()" aria-label="AI निवडा"><b>टिटवी AI <i class="ai-dn"></i></b><small>${sub()}</small></button><button class="ai-rb" onclick="TitviAI.hist()" aria-label="जुन्या गप्पा">${I('ed/ai_hist.svg', 30)}</button><button class="ai-rb" onclick="TitviAI.fresh()" aria-label="नवीन गप्पा">${I('ed/ai_new.svg', 30)}</button>`;
  const el = (s) => document.querySelector('#mainView ' + s), here = () => !!el('#aiPromptInput');
  const top = () => { if (!here()) return; const h = el('.ai-head'), p = el('.ai-pick'); if (h) h.innerHTML = head(); if (p) p.outerHTML = pills(); if (!cur() || !cur().ms.length) el('#aiBubbles').innerHTML = msgs(); };
  const end = (force) => { const b = el('#aiBubbles'); if (b && b.querySelector('.ai-hi')) { b.scrollTop = 0; return; } if (b && (force || b.scrollHeight - b.scrollTop - b.clientHeight < 140)) b.scrollTop = b.scrollHeight; };
  // कीबोर्ड उघडला/बंद झाला किंवा उत्तर वाढलं तरी शेवटी होतो तर शेवटीच राहा
  let stick = true; const tail = () => { if (!here()) return; end(true); requestAnimationFrame(() => stick && end(true)); setTimeout(() => here() && stick && end(true), 320); };
  document.addEventListener('scroll', (e) => { const b = e.target; if (b && b.id === 'aiBubbles') stick = b.scrollHeight - b.scrollTop - b.clientHeight < 90; }, true);
  window.addEventListener('resize', () => { if (stick) tail(); });
  const draw = () => { if (!here()) return; el('#aiBubbles').innerHTML = msgs(); stick = true; tail(); btn(); };
  const btn = () => { const b = el('.cb-send'); if (!b) return; b.classList.toggle('stop', !!busy); b.setAttribute('aria-label', busy ? 'थांबवा' : 'विचारा'); b.innerHTML = `<img src="./img/ed/${busy ? 'ai_stop' : 'c_send'}.svg" alt="">`; };
  const pk = (v) => { const p = document.getElementById('mainView'); if (p) p.classList.toggle('ai-pk', v); };
  window.renderAiModule = () => {
    const v = document.getElementById('mainView'); if (!v) return; const old = (el('#aiPromptInput') || {}).value || '';
    v.innerHTML = `<div class="shell-card ai-head">${head()}</div>${host() ? pills() : ''}<div id="aiBubbles">${msgs()}</div><form class="cbar" onsubmit="window.sendAiMessage(event)">${window.titviBar({ id: 'aiPromptInput', ph: window.titviTr ? window.titviTr('AI ला प्रश्न विचारा...') : 'AI ला प्रश्न विचारा...', tools: [["window.openAttachSheet('ai')", 'c_star', 'फोटो किंवा फाइल पाठवा', 1]], right: !D.nomic && (window.SpeechRecognition || window.webkitSpeechRecognition) ? [['TitviAI.mic()', 'c_mic', 'बोलून विचारा', 2]] : [], send: 'विचारा' })}</form>`;
    const t = el('#aiPromptInput'); if (old && t) { t.value = old; window.titviBarFit(t); } stick = true; tail(); btn(); if (Date.now() - leftAt > 60000) look();
  };

  // ---------- विचारणं ----------
  async function pack(m) { // फोटो/PDF/मजकूर फाइल → सर्व्हरला पाठवण्यासारखं
    const u = m.mediaId && window.TitviMedia ? await window.TitviMedia.url(m.mediaId) : '', b = u ? await fetch(u).then((r) => r.blob()).catch(() => null) : null; if (!b) return null;
    const mime = b.type || m.mime || '', name = m.name || '';
    if (/^text\/|json|csv/.test(mime) || /\.(txt|md|csv|json)$/i.test(name)) return { text: (await b.text()).slice(0, 9000), name };
    let f = b; if (/^image\//.test(mime)) { f = await small(b); if (!f) throw { code: 'file' }; } else if (mime !== 'application/pdf') throw { code: 'file' };
    if (f.size > 2.1e6) throw { code: 'big' }; const data = await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = () => ok(''); r.readAsDataURL(f); }); return { file: { mime: /^image\//.test(mime) ? 'image/jpeg' : mime, data } };
  }
  const small = (b) => new Promise((ok) => { const i = new Image(), u = URL.createObjectURL(b); i.onload = () => { const k = Math.min(1, 1280 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(i.width * k)); c.height = Math.max(1, Math.round(i.height * k)); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(ok, 'image/jpeg', 0.82); }; i.onerror = () => { URL.revokeObjectURL(u); ok(null); }; i.src = u; });
  async function run(ai) { // शेवटच्या प्रश्नाचं उत्तर आणा
    const c = cur(); if (!c || busy) return; const q = c.ms[c.ms.length - 1]; if (!q || !q.me) return;
    if (!on()) { c.ms.push({ me: 0, t: await offline(q), at: Date.now() }); save(); draw(); return; }
    if (!live()) { c.ms.push({ me: 0, ai, err: 'login', at: Date.now() }); save(); draw(); return; }
    if (!D.ok && !(await consent())) { c.ms.pop(); save(); draw(); const t = el('#aiPromptInput'); if (t && q.t) { t.value = q.t; window.titviBarFit(t); } return; }
    const m = { me: 0, ai, t: '', at: Date.now(), wait: 1 }, stop = new AbortController(); c.ms.push(m); busy = { stop, m }; draw();
    let raf = 0; const paint = () => { raf = 0; const r = here() && cur() === c && el('#aiBubbles').lastElementChild, x = r && r.querySelector('.ai-b'); if (!x) return; const low = el('#aiBubbles'), near = low.scrollHeight - low.scrollTop - low.clientHeight < 140; x.innerHTML = `<small class="ai-by" data-notr>${AI[ai].n}</small>${body(m)}`; if (near) end(true); };
    try {
      const past = c.ms.slice(-13, -1).filter((x) => !x.err), fm = past.slice(-6).reverse().find((x) => x.me && x.mediaId); let file, extra = '';
      if (fm) { const p = await pack(fm); if (p && p.file) file = p.file; else if (p && p.text) extra = `फाइल "${p.name}":\n${p.text}\n\n`; else if (fm === q) throw { code: 'file' }; if (file && file.mime === 'application/pdf' && ai === 'gpt') throw { code: 'file' }; }
      const ms = past.map((x) => ({ me: x.me ? 1 : 0, t: (x.me && x.mediaId && !x.t ? (x.type === 'image' ? 'या फोटोत काय आहे ते सांगा.' : 'ही फाइल थोडक्यात समजावून सांगा.') : x.t || '') })); if (extra) ms[ms.length - 1].t = extra + ms[ms.length - 1].t;
      const r = await ask({ ai, ms, file }, (t, web) => { if (web) m.web = web; else m.t = t; if (!raf) raf = requestAnimationFrame(paint); }, stop.signal); m.t = r.t; if (r.cut) m.cut = 1; if (r.src) m.src = r.src; if (r.sug) m.sug = r.sug;
    } catch (e) { if (e && e.name === 'AbortError') { if (!m.t) c.ms.splice(c.ms.indexOf(m), 1); } else { m.err = (e && e.code) || 'busy'; m.t = ''; if (m.err === 'limit') left[ai] = 0; if (m.err === 'nokey') left[ai] = -1; } }
    cancelAnimationFrame(raf); delete m.wait; busy = null; save(); if (here()) { const b = el('#aiBubbles'), near = b.scrollHeight - b.scrollTop - b.clientHeight < 160, y = b.scrollTop; b.innerHTML = msgs(); top(); btn(); if (near) { stick = true; tail(); } else b.scrollTop = y; }
  }
  async function offline(q) { if (set().aiOn === false) return 'AI बंद आहे. सेटिंग्ज → टिटवी AI → "AI चालू / बंद" मधून चालू करा.'; if (set().aiOffline === false) return 'नेट चालू झाल्यावर विचारा.'; if (!q.mediaId) return buildOfflineReply(q.t || ''); return q.type === 'image' ? 'फोटो मिळाला. तो समजून घेण्यासाठी नेट आणि लॉगिन लागतं.' : 'फाइल मिळाली. ती समजून घेण्यासाठी नेट आणि लॉगिन लागतं.'; }
  const say = (m) => { const c = cur() || fresh(); if (!c.t) c.t = (m.t || (m.type === 'image' ? '📷 फोटो' : m.name || 'फाइल')).slice(0, 60); c.at = Date.now(); D.list = [c, ...D.list.filter((x) => x !== c)]; c.ms.push({ me: 1, at: Date.now(), ...m }); save(); draw(); run(D.ai); };
  window.sendAiMessage = (e) => { if (e) e.preventDefault(); if (busy) { busy.stop.abort(); return; } const i = el('#aiPromptInput'), t = ((i && i.value) || '').trim(); if (!t) return; if (SUG.some((s) => /:\s*$/.test(s[2]) && [s[2].trim(), window.titviTr ? window.titviTr(s[2].trim()) : ''].includes(t))) { toast('आता याच्या पुढे तुमचा प्रश्न लिहा'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); return; } i.value = ''; window.titviBarFit(i); say({ t: t.slice(0, 8000) }); };
  window.addAiAttachment = (p) => { if (busy) { toast('आधीचं उत्तर पूर्ण होऊ द्या'); return; } const i = el('#aiPromptInput'), t = String(p.text || (i && i.value) || '').trim(); if (i) { i.value = ''; window.titviBarFit(i); } say({ t, type: p.type, mediaId: p.mediaId, name: p.name, size: p.size, mime: p.mime }); };

  // ---------- खालून येणारं पान ----------
  let shut = null; const close = (v) => { const s = document.getElementById('aiSheet'); if (s) s.remove(); const f = shut; shut = null; if (f) f(v); };
  const sheet = (h) => { close(); const s = document.createElement('div'); s.id = 'aiSheet'; s.innerHTML = `<div class="ai-bd" onclick="TitviAI.close()"></div><div class="ai-pn">${h}</div>`; document.body.appendChild(s); };
  const consent = () => new Promise((ok) => {
    sheet(`<div class="ai-pn-h">${I('ed/ai_gemini.svg', 46)}${I('ed/ai_claude.svg', 46)}${I('ed/ai_gpt.svg', 46)}</div><h3>AI वापरण्याआधी</h3><ul class="ai-ru"><li>${I('mu/cloud.webp', 26)}<span>तुमचा प्रश्न आणि फोटो निवडलेल्या AI कंपनीकडे (Google, Anthropic किंवा OpenAI) जातो. चॅट जात नाहीत; फक्त तुम्ही "भाषांतर" दाबलेला मेसेज जातो.</span></li><li>${I('mu/b_search.webp', 26)}<span>ताज्या माहितीसाठी Gemini Google वर शोधू शकतो आणि YouTube ची लिंक पाहू शकतो.</span></li><li>${I('mu/lock.webp', 26)}<span>पासवर्ड, OTP, बँक किंवा आधार क्रमांक लिहू नका. Gemini चे मोफत प्रश्न Google सुधारणेसाठी वापरू शकतं.</span></li><li>${I('nw/m_shield.webp', 26)}<span>AI चुकू शकतो. आरोग्य, पैसे आणि कायद्याच्या गोष्टी जाणकारांना विचारून खात्री करा.</span></li></ul><button class="ai-go" onclick="TitviAI.agree()">माझं वय १८ किंवा जास्त आहे, सुरू करा</button><button class="ai-no" onclick="TitviAI.close()">आत्ता नको</button>`);
    shut = (v) => ok(v === true);
  });
  const nomic = () => { D.nomic = 1; save(); if (here()) window.renderAiModule(); toast('इथून बोलता येत नाही. कीबोर्डवरचा माइक वापरा.'); };
  const when = (t) => new Date(t).toLocaleDateString(window.titviLoc(), { day: 'numeric', month: 'short' });
  window.TitviAI = { pk: () => pk(),
    close, back: () => { if (!document.getElementById('aiSheet')) return false; close(); return true; }, agree: () => { D.ok = Date.now(); save(); close(true); },
    pick: (k) => { if (!has(k)) { toast(`${AI[k].n}: लवकरच येईल`); return; } D.ai = k; save(); pk(false); top(); }, fresh: () => { if (busy) busy.stop.abort(); D.cur = ''; save(); window.renderAiModule(); const i = el('#aiPromptInput'); if (i) { i.value = ''; window.titviBarFit(i); } },
    sug: (i) => { const s = sug()[i]; if (s[2] === 'pic') { window.openAttachSheet('ai'); return; } if (s[2][0] === '!') { say({ t: window.titviTr ? window.titviTr(s[2].slice(1)) : s[2].slice(1) }); return; } const t = el('#aiPromptInput'); t.value = window.titviTr ? window.titviTr(s[2].trim()) + ' ' : s[2]; window.titviBarFit(t); t.focus(); t.setSelectionRange(t.value.length, t.value.length); },
    again: (i, k) => { const c = cur(); if (!c || busy) return; c.ms = c.ms.slice(0, i); if (k) D.ai = k; save(); top(); run(D.ai); },
    other: (i) => { const m = cur().ms[i]; sheet(`<h3>हाच प्रश्न कोणाला विचारू?</h3><div class="ai-ls">${IDS.filter(has).map((k) => `<button onclick="TitviAI.close();TitviAI.again(${i},'${k}')">${I(`ed/${AI[k].pic}.svg`, 38)}<span><b data-notr>${AI[k].n}</b><small>${k === m.ai ? 'पुन्हा वेगळं उत्तर' : AI[k].by}</small></span></button>`).join('')}</div>`); },
    copy: async (i) => { const t = plain(cur().ms[i].t); try { await navigator.clipboard.writeText(t); } catch (e) { const x = document.createElement('textarea'); x.value = t; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (z) {} x.remove(); } toast('कॉपी झालं'); },
    send: (i) => {
      const a = window.titviChatsApi, l = a ? a.all().filter((c) => !c.locked && !c.hidden).slice(0, 40) : [];
      sheet(`<h3>कोणाला पाठवायचं?</h3><div class="ai-ls">${l.map((c) => `<button onclick="TitviAI.to('${esc(c.id)}',${i})"><span class="ai-av" style="background:${/^#[\da-f]{3,8}$/i.test(c.ring || '') ? c.ring : '#8b5cf6'}" data-notr>${esc(c.initials || (c.name || '?')[0])}</span><span><b data-notr>${esc(c.name)}</b></span></button>`).join('') || '<p>अजून चॅट नाही.</p>'}</div>`);
    },
    to: (id, i) => { const t = plain(cur().ms[i].t); close(); if (window.titviSendTo && window.titviSendTo(id, t)) toast('पाठवलं'); else toast('पाठवता आलं नाही'); },
    report: (i) => { const m = cur().ms[i]; sheet(`<h3>या उत्तरात काय चुकलं?</h3><div class="ai-ls">${['माहिती चुकीची आहे', 'वाईट किंवा त्रासदायक आहे', 'धोकादायक सल्ला आहे', 'दुसरं काही'].map((x) => `<button onclick="TitviAI.rep(${i},'${x}')">${I('rl/rl_flag.webp', 28)}<span><b>${x}</b></span></button>`).join('')}</div><p class="ai-nt">हे उत्तर टिटवी टीमकडे जाईल.</p>`); return m; },
    rep: async (i, why) => { const m = cur().ms[i]; close(); try { const x = TC().x(); await x.F.addDoc(x.C('reports'), { by: x.me, k: 'ai', ai: m.ai, why: (why + ': ' + m.t).slice(0, 590), at: Date.now() }); toast('कळवलं. धन्यवाद!'); } catch (e) { toast('कळवता आलं नाही. नेट तपासा.'); } },
    hist: () => sheet(`<h3>जुन्या गप्पा</h3><div class="ai-ls">${D.list.filter((c) => c.ms.length).map((c) => `<div class="ai-hr${c.id === D.cur ? ' on' : ''}"><button onclick="TitviAI.open('${c.id}')">${I(`ed/${(AI[(c.ms.find((m) => m.ai) || {}).ai] || { pic: 'ai' }).pic}.svg`, 34)}<span><b data-notr>${esc(c.t || 'गप्पा')}</b><small>${when(c.at)}</small></span></button><button class="x" onclick="TitviAI.del('${c.id}')" aria-label="पुसा">${I('mu/b_trash.webp', 22)}</button></div>`).join('') || '<p class="ai-nt">अजून गप्पा नाहीत.</p>'}</div>`),
    open: (id) => { if (busy) busy.stop.abort(); D.cur = id; save(); close(); window.renderAiModule(); },
    del: (id) => { D.list = D.list.filter((c) => c.id !== id); if (D.cur === id) D.cur = ''; save(); window.TitviAI.hist(); if (here()) draw(); },
    clear: () => { if (busy) busy.stop.abort(); D.list = []; D.cur = ''; save(); localStorage.removeItem('titvi_ai_messages_v1'); if (here()) window.renderAiModule(); },
    mic: () => { const R = window.SpeechRecognition || window.webkitSpeechRecognition, r = new R(); r.lang = 'mr-IN'; r.onresult = (e) => { const t = el('#aiPromptInput'); if (t) { t.value = (t.value + ' ' + e.results[0][0].transcript).trim(); window.titviBarFit(t); } }; r.onerror = (e) => { if (/not-allowed|service|network|language/.test((e && e.error) || '')) nomic(); else if (!e || e.error !== 'aborted') toast('आवाज ऐकू आला नाही. पुन्हा प्रयत्न करा.'); }; try { r.start(); toast('बोला…'); } catch (e) { nomic(); } },
  };
  localStorage.removeItem('titvi_ai_endpoint_key_v1'); // जुना "AI सर्व्हर सेट करा" पर्याय बंद
  window.addEventListener('online', top); window.addEventListener('offline', top);
})();

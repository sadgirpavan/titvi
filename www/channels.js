// टिटवी — चॅनेल्स: यादी, फॉलो, क्विझ फीड, चुकलेले प्रश्न, नोट्स (AI सारांश + ऐकणं)
(function () {
  const KEY = 'titvi_channels_v2';
  const MISS_KEY = 'titvi_mistakes';
  const esc = (s) => window.escapeHtml ? window.escapeHtml(String(s == null ? '' : s)) : String(s);
  const CATS = ['सगळे', 'शिक्षण', 'बातम्या', 'शेती', 'मनोरंजन', 'तंत्रज्ञान', 'नोकरी'];

  const DEFAULTS = [
    {
      id: 'titvi', name: 'टिटवी अधिकृत चॅनेल', desc: 'नवीन फीचर्स, अपडेट्स आणि टिप्स', followers: 1200, cat: 'तंत्रज्ञान',
      verified: true, following: true, pinned: 'टिटवीचे नवीन अपडेट्स इथे सगळ्यात आधी येतात.',
      posts: [
        { id: 'tp1', type: 'text', text: '🎵 म्युझिक आणि 📚 लायब्ररी आता टिटवीत! वरच्या षटकोनांतून उघडा.', time: Date.now() - 864e5, views: 980, react: { '👍': 41, '❤️': 22, '🔥': 9 } }
      ],
      notes: []
    },
    {
      id: 'sai', name: 'साई अकॅडमी चोपडा', desc: 'पोलीस भरती सराव क्विझ व नोट्स', followers: 14600, cat: 'शिक्षण',
      verified: true, following: true, pinned: 'दररोज सकाळी ८ वाजता नवीन मराठी व्याकरण क्विझ पोस्ट केली जाते.',
      posts: [
        { id: 'q1', type: 'quiz', tag: 'मराठी व्याकरण', question: "'तिचे मुख चंद्रासारखे सुंदर आहे.' या वाक्यातील अलंकार ओळखा?",
          options: ['उत्प्रेक्षा', 'अपन्हुती', 'उपमा', 'रूपक'], correct: 2, votes: [5, 9, 82, 4],
          explanation: "'सारखे' हा साम्यवाचक शब्द असल्याने हा उपमा अलंकार आहे.", views: 6300, react: { '👍': 6, '❤️': 2, '🔥': 1 }, time: Date.now() - 36e5 },
        { id: 'q2', type: 'quiz', tag: 'क्रियापद', question: "'आईने मुलाला पुस्तक वाचविले.' या वाक्यातील क्रियापदाचा प्रकार ओळखा.",
          options: ['शक्य क्रियापद', 'प्रयोजक क्रियापद', 'संयुक्त क्रियापद', 'अकर्मक क्रियापद'], correct: 1, votes: [7, 86, 6, 1],
          explanation: 'जेव्हा कर्ता स्वतः क्रिया न करता दुसऱ्याकडून करवून घेतो, तेव्हा प्रयोजक क्रियापद होते.', views: 5900, react: { '👍': 9, '❤️': 3, '🔥': 2 }, time: Date.now() - 72e5 },
        { id: 'q3', type: 'quiz', tag: 'सामान्य ज्ञान', question: 'महाराष्ट्राची राजधानी कोणती?',
          options: ['पुणे', 'नागपूर', 'मुंबई', 'नाशिक'], correct: 2, votes: [8, 10, 79, 3],
          explanation: 'मुंबई ही महाराष्ट्राची राजधानी आहे; नागपूर उपराजधानी आहे.', views: 4100, react: { '👍': 12, '❤️': 1, '🔥': 0 }, time: Date.now() - 9e6 }
      ],
      notes: [
        { id: 'n1', title: 'प्रकरण ३: अलंकार व प्रकार',
          body: 'उपमा अलंकार: दोन वस्तूंतील साम्य दाखवण्यासाठी सम, सारखा, गत, परी हे शब्द येतात. उदाहरण: तिचे मुख चंद्रासारखे सुंदर आहे.\nउत्प्रेक्षा अलंकार: उपमेय हे जणू उपमानच आहे असे मानले जाते. यात जणू, काय, गमते, भासे हे शब्द येतात.\nरूपक अलंकार: उपमेय आणि उपमान एकच आहेत असे दाखवले जाते. उदाहरण: बाळ म्हणजे घरातील दिवा आहे.\nशब्दालंकार: अनुप्रास, यमक, श्लेष हे शब्दालंकाराचे प्रकार आहेत.' }
      ]
    },
    {
      id: 'news', name: 'मराठी ताज्या बातम्या', desc: 'महाराष्ट्रातील महत्त्वाच्या घडामोडी', followers: 4200000, cat: 'बातम्या',
      verified: true, following: true, pinned: '',
      posts: [{ id: 'np1', type: 'text', text: '📰 आजच्या ठळक बातम्या लवकरच इथे दिसतील.', time: Date.now() - 18e5, views: 22000, react: { '👍': 120, '❤️': 14, '🔥': 30 } }],
      notes: []
    },
    {
      id: 'agri', name: 'कृषी सल्ला महाराष्ट्र', desc: 'बाजारभाव आणि नवीन योजना', followers: 1200000, cat: 'शेती',
      verified: true, following: false, pinned: '',
      posts: [{ id: 'ap1', type: 'text', text: '🌾 पेरणीपूर्वी माती परीक्षण करून घ्या — खताचा खर्च कमी होतो.', time: Date.now() - 5e6, views: 8800, react: { '👍': 210, '❤️': 18, '🔥': 5 } }],
      notes: []
    },
    {
      id: 'ent', name: 'मराठी कट्टा मनोरंजन', desc: 'सिनेमा, रील्स आणि विनोद', followers: 950000, cat: 'मनोरंजन',
      verified: false, following: false, pinned: '',
      posts: [{ id: 'ep1', type: 'text', text: '😄 आजचा विनोद: गुरुजी — "उशिरा का आलास?" बंड्या — "घंटा लवकर वाजली!"', time: Date.now() - 4e6, views: 15000, react: { '👍': 90, '❤️': 40, '🔥': 12 } }],
      notes: []
    }
  ];

  function load() {
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(d) && d.length) return d; } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULTS));
  }
  let channels = load();
  let mistakes = (() => { try { return JSON.parse(localStorage.getItem(MISS_KEY)) || []; } catch (e) { return []; } })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(channels)); } catch (e) {} };
  const saveMiss = () => { try { localStorage.setItem(MISS_KEY, JSON.stringify(mistakes)); } catch (e) {} };

  // छोटा संदेश (टोस्ट)
  if (!window.titviToast) {
    window.titviToast = function (msg) {
      let t = document.getElementById('chnToast');
      if (!t) { t = document.createElement('div'); t.id = 'chnToast'; t.className = 'chn-toast'; document.body.appendChild(t); }
      t.textContent = msg; t.classList.add('show');
      clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
    };
  }
  const S = { view: 'directory', ch: null, cat: 'सगळे', q: '', tab: 'all', note: null, font: 15, speed: 1 };
  const find = (id) => channels.find((c) => c.id === id);
  const fmt = (n) => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.0', '') + 'K' : String(n);
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)); return m < 60 ? m + ' मि.' : m < 1440 ? Math.round(m / 60) + ' तास' : Math.round(m / 1440) + ' दिवस'; };
  const initial = (n) => (n || '?').trim().charAt(0);
  const hue = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const avatar = (c, size) => `<div class="chn-av" style="${size ? `width:${size}px;height:${size}px;font-size:${size / 2.6}px;` : ''}background:linear-gradient(135deg,hsl(${hue(c.name)},75%,60%),hsl(${(hue(c.name) + 50) % 360},70%,55%))">${esc(initial(c.name))}</div>`;

  function head() {
    const c = S.ch && find(S.ch);
    let title = 'टिटवी चॅनेल्स', sub = 'बातम्या, अभ्यास आणि क्विझ', action = `<button class="chn-grad" onclick="chnNewChannel()">+ नवीन चॅनल</button>`;
    if (S.view === 'feed' && c) {
      title = esc(c.name) + (c.verified ? ' <span class="chn-ver">✓</span>' : '');
      sub = fmt(c.followers) + ' फॉलोअर्स';
      action = c.mine ? `<button class="chn-gear" onclick="chnAdmin()" aria-label="अ‍ॅडमिन">⚙️</button><button class="chn-grad" onclick="chnNewPost()">+ पोस्ट</button>`
        : `<button class="chn-follow ${c.following ? 'on' : ''}" onclick="chnFollow(event,'${c.id}')">${c.following ? 'फॉलो केले' : '+ फॉलो'}</button>`;
    } else if (S.view === 'mistakes') {
      title = 'चुकलेले प्रश्न'; sub = 'एकूण ' + mistakes.length + ' प्रश्न सराव बाकी'; action = '';
    } else if (S.view === 'admin' && c) {
      title = esc(c.name) + (c.mine ? ' • अ‍ॅडमिन' : ''); sub = c.mine ? 'अ‍ॅनालिटिक्स, लीडरबोर्ड आणि सेटिंग्ज' : 'लीडरबोर्ड'; action = '';
    } else if (S.view === 'community' && c) {
      title = 'कम्युनिटी • ' + esc(c.name); sub = 'शंका, सदस्य, कॉलॅब आणि ऑफलाइन'; action = c.mine ? `<button class="chn-gear" onclick="chnAdmin()">अ‍ॅडमिन →</button>` : '';
    } else if (S.view === 'notes') {
      const n = c && c.notes.find((x) => x.id === S.note);
      title = n ? esc(n.title) : 'नोट्स'; sub = c ? esc(c.name) : ''; action = '';
    }
    return `<div class="chn-head">
      ${S.view !== 'directory' ? `<button class="chn-back" onclick="chnBack()" aria-label="मागे">←</button>` : ''}
      ${S.view === 'feed' && c ? avatar(c, 38) : ''}
      <div class="chn-title"><div class="t">${title}</div><div class="s">${sub}</div></div>
      ${action}
    </div>`;
  }

  function segs() {
    const it = [['directory', '📢', 'चॅनेल्स'], ['mistakes', '🎯', 'चुकलेले' + (mistakes.length ? ` (${mistakes.length})` : '')]];
    if (S.view !== 'directory' && S.view !== 'mistakes') return '';
    return `<div class="chn-seg">${it.map(([v, i, l]) => `<button class="${S.view === v ? 'on' : ''}" onclick="chnGo('${v}')">${i} ${l}</button>`).join('')}</div>`;
  }

  function directory() {
    const q = S.q.trim().toLowerCase();
    const list = channels.filter((c) => (S.cat === 'सगळे' || c.cat === S.cat || (S.cat === 'माझे' && (c.following || c.mine)))
      && (!q || c.name.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)));
    const cats = ['सगळे', 'माझे', ...CATS.slice(1)];
    return `<input class="chn-search" placeholder="🔍 चॅनेल्स किंवा विषय शोधा..." value="${esc(S.q)}" oninput="chnSearch(this.value)">
      <div class="chn-chips">${cats.map((k) => `<button class="${S.cat === k ? 'on' : ''}" onclick="chnCat('${k}')">${k}</button>`).join('')}</div>
      <div id="chnList">${list.length ? list.map((c) => {
        const last = c.posts[0];
        return `<div class="chn-card chn-row" onclick="chnOpen('${c.id}')">
          ${avatar(c)}
          <div class="chn-info"><div class="n">${esc(c.name)} ${c.verified ? '<span class="chn-ver">✓</span>' : ''}${c.mine ? ' <span class="chn-mine">माझा</span>' : ''}</div>
            <div class="m">${esc(c.desc)} • ${fmt(c.followers)}</div>
            ${last ? `<div class="m last">${last.type === 'quiz' ? '📝 क्विझ: ' + esc(last.question) : esc(last.text)}</div>` : ''}</div>
          ${c.mine ? '' : `<button class="chn-follow ${c.following ? 'on' : ''}" onclick="chnFollow(event,'${c.id}')">${c.following ? 'फॉलो केले' : '+ फॉलो'}</button>`}
        </div>`;
      }).join('') : '<div class="chn-empty">असा चॅनल सापडला नाही. <button class="chn-link" onclick="chnNewChannel()">स्वतःचा तयार करा</button></div>'}</div>`;
  }

  function quizCard(c, p, mode) {
    const answered = p.selected != null;
    const total = p.votes.reduce((a, b) => a + b, 0) || 1;
    return `<div class="chn-card" data-post="${p.id}">
      <span class="chn-badge">क्विझ • ${esc(p.tag || 'सराव')}</span>
      <div class="chn-q">${esc(p.question)}</div>
      <div class="chn-opts">${p.options.map((o, i) => {
        let cls = '';
        if (answered) { if (i === p.correct) cls = 'ok'; else if (i === p.selected) cls = 'bad'; }
        const pct = Math.round(p.votes[i] * 100 / total);
        return `<button class="chn-opt ${cls}" ${answered ? 'disabled' : ''} onclick="chnAnswer('${c.id}','${p.id}',${i})">
          ${answered ? `<i style="width:${pct}%"></i>` : ''}<span>${esc(o)}</span>${answered ? `<b>${pct}%</b>` : ''}</button>`;
      }).join('')}</div>
      ${answered ? `<div class="chn-exp">${p.selected === p.correct ? '🎉 बरोबर!' : '❌ चुकलं — योग्य उत्तर: <b>' + esc(p.options[p.correct]) + '</b>'}${p.explanation ? '<br>' + esc(p.explanation) : ''}</div>` : ''}
      ${footer(c, p)}
    </div>`;
  }

  function footer(c, p) {
    return `<div class="chn-foot">
      <div class="chn-reacts">${(c.safe || {}).comments ? '<span class="chn-mut">रिअ‍ॅक्शन्स बंद</span>' : Object.keys(p.react || {}).map((e) => `<button class="${p.my === e ? 'on' : ''}" onclick="chnReact('${c.id}','${p.id}','${e}')">${e} ${p.react[e]}</button>`).join('')}</div>
      <span>👁 ${fmt(p.views || 0)} • ${ago(p.time || Date.now())}</span>
      <button class="chn-more" onclick="chnShare('${c.id}','${p.id}')" aria-label="शेअर">↗</button>
      ${c.mine ? `<button class="chn-more" onclick="chnDelPost('${c.id}','${p.id}')" aria-label="काढा">🗑</button>` : ''}
    </div>`;
  }

  function feed() {
    const c = find(S.ch);
    if (!c) { S.view = 'directory'; return directory(); }
    const quizzes = c.posts.filter((p) => p.type === 'quiz');
    const done = quizzes.filter((p) => p.selected != null);
    const right = done.filter((p) => p.selected === p.correct).length;
    let posts = c.posts;
    if (S.tab === 'quiz') posts = quizzes;
    if (S.tab === 'text') posts = c.posts.filter((p) => p.type === 'text');
    return `${c.pinned || c.mine ? `<div class="chn-pin" ${c.mine ? `onclick="chnEditPin('${c.id}')"` : ''}><span>📌</span><div><b>पिन केलेला संदेश:</b> ${c.pinned ? esc(c.pinned) : '<i>पिन संदेश लिहा (दाबा)</i>'}</div></div>` : ''}
      ${quizzes.length ? `<div class="chn-score"><div><b>${right}/${done.length}</b> बरोबर</div><div class="bar"><i style="width:${quizzes.length ? done.length * 100 / quizzes.length : 0}%"></i></div><div>${done.length}/${quizzes.length} सोडवले</div></div>` : ''}
      <div class="chn-chips">
        ${[['all', 'सगळं'], ['quiz', '📝 क्विझ'], ['text', '💬 पोस्ट']].map(([k, l]) => `<button class="${S.tab === k ? 'on' : ''}" onclick="chnTab('${k}')">${l}</button>`).join('')}
        <button onclick="chnNotes('${c.id}')">📄 नोट्स (${c.notes.length})</button>
        <button onclick="chnCommunity()">💬 चर्चा${(c.qa || []).length ? ' (' + c.qa.length + ')' : ''}</button>
        <button onclick="chnAdmin('leaderboard')">🏆 लीडरबोर्ड</button>
        ${c.mine ? `<button onclick="chnNewQuiz()">+ नवीन क्विझ</button>` : ''}
      </div>
      ${posts.length ? posts.map((p) => p.type === 'quiz' ? quizCard(c, p) : `<div class="chn-card" data-post="${p.id}"><div class="chn-text">${esc(p.text)}</div>${footer(c, p)}</div>`).join('')
        : `<div class="chn-empty">${c.mine ? 'अजून काही पोस्ट नाही. वर "+ पोस्ट" किंवा "+ नवीन क्विझ" दाबा.' : 'अजून काही पोस्ट नाही.'}</div>`}
      ${!c.mine ? `<div class="chn-foot2"><button class="chn-link" onclick="chnMute('${c.id}')">${c.muted ? '🔕 म्यूट केलेला — सूचना चालू करा' : '🔔 सूचना म्यूट करा'}</button> · <button class="chn-link" onclick="chnReport('${c.id}')">⚠️ रिपोर्ट</button></div>` : ''}`;
  }

  function mistakesView() {
    if (!mistakes.length) return `<div class="chn-card chn-hero"><b>🔥 माझा अभ्यास संग्रह</b><div>चुकलेले प्रश्न इथे आपोआप जमा होतात. सध्या एकही नाही — छान! 👏</div></div>`;
    return `<div class="chn-card chn-hero"><b>🔥 माझा अभ्यास संग्रह</b><div>पुन्हा सोडवा. बरोबर आलं की प्रश्न यादीतून निघून जाईल.</div></div>
      ${mistakes.map((m, k) => `<div class="chn-card">
        <span class="chn-badge red">पुन्हा सराव • ${esc(m.chName || '')}</span>
        <div class="chn-q">${esc(m.question)}</div>
        <div class="chn-opts">${m.options.map((o, i) => {
          const cls = m.retry == null ? '' : i === m.correct ? 'ok' : i === m.retry ? 'bad' : '';
          return `<button class="chn-opt ${cls}" ${m.retry != null ? 'disabled' : ''} onclick="chnRetry(${k},${i})"><span>${esc(o)}</span></button>`;
        }).join('')}</div>
        ${m.retry != null ? `<div class="chn-exp">${m.retry === m.correct ? '🎉 बरोबर! हा प्रश्न पक्का झाला.' : '❌ पुन्हा चुकलं. योग्य: <b>' + esc(m.options[m.correct]) + '</b>'}${m.explanation ? '<br>' + esc(m.explanation) : ''}</div>` : ''}
      </div>`).join('')}
      <button class="chn-link center" onclick="chnClearMiss()">सगळे काढून टाका</button>`;
  }

  function summarize(body) {
    return body.split(/\n+/).map((l) => l.trim()).filter(Boolean).map((l) => {
      const [h, ...rest] = l.split(':');
      const first = (rest.join(':') || h).split(/[.।]/)[0].trim();
      return rest.length ? `• <b>${esc(h)}:</b> ${esc(first)}` : `• ${esc(first)}`;
    }).join('<br>');
  }

  function notesView() {
    const c = find(S.ch);
    if (!c) return '';
    const n = c.notes.find((x) => x.id === S.note);
    if (!n) {
      return `${c.notes.length ? c.notes.map((x) => `<div class="chn-card chn-row" onclick="chnOpenNote('${x.id}')"><div class="chn-doc">📄</div><div class="chn-info"><div class="n">${esc(x.title)}</div><div class="m">${esc(x.body.slice(0, 70))}…</div></div></div>`).join('')
        : '<div class="chn-empty">या चॅनलमध्ये अजून नोट्स नाहीत.</div>'}
        ${c.mine ? `<button class="chn-grad wide" onclick="chnNewNote()">+ नवीन नोट्स लिहा</button>` : ''}
        <button class="chn-link center" onclick="openTab('library')">📚 PDF पुस्तकं लायब्ररीमध्ये उघडा</button>`;
    }
    return `<div class="chn-ai"><div><b>✨ AI सारांश</b><div>महत्त्वाचे मुद्दे एका क्लिकवर</div></div><button class="chn-grad" onclick="chnSummary()">थोडक्यात वाचा</button></div>
      <div id="chnSum"></div>
      <div class="chn-card">
        <div class="chn-notehead"><b>${esc(n.title)}</b><div><button class="chn-sm" onclick="chnFont(-1)">A-</button><button class="chn-sm" onclick="chnFont(1)">A+</button></div></div>
        <div class="chn-note" style="font-size:${S.font}px">${n.body.split(/\n+/).map((l) => { const [h, ...r] = l.split(':'); return `<p>${r.length ? `<b>${esc(h)}:</b>${esc(r.join(':'))}` : esc(l)}</p>`; }).join('')}</div>
      </div>
      <div class="chn-audio">
        <button class="chn-grad" id="chnPlay" onclick="chnSpeak()">${speaking ? '⏸ थांबवा' : '▶ ऐका (ऑडिओ)'}</button>
        <span id="chnAudioSt">${speaking ? 'वाचत आहे…' : 'नोट्स मोठ्याने वाचून दाखवेल'}</span>
        <button class="chn-sm" onclick="chnSpeed()">${S.speed}x</button>
      </div>`;
  }

  function render() {
    const v = document.getElementById('mainView');
    if (!v) return;
    const body = S.view === 'community' ? communityView() : S.view === 'admin' ? adminView() : S.view === 'feed' ? feed() : S.view === 'mistakes' ? mistakesView() : S.view === 'notes' ? notesView() : directory();
    v.innerHTML = `<div class="chn-wrap" data-view="${S.view}">${head()}${segs()}<div class="chn-body">${body}</div></div>`;
    applySafe();
  }

  // ---------- बटणं ----------
  let speaking = false;
  function stopSpeak() { try { speechSynthesis.cancel(); } catch (e) {} speaking = false; }

  window.renderChannelsModule = function () { render(); };
  window.chnGo = (v) => { stopSpeak(); S.view = v; render(); };
  window.chnOpen = (id) => { stopSpeak(); S.ch = id; S.view = 'feed'; S.tab = 'all'; const c = find(id); if (c) { c.posts.forEach((p) => { if (!p.seen) bump(c, 'v'); p.views = (p.views || 0) + (p.seen ? 0 : 1); p.seen = true; }); save(); } render(); window.scrollTo(0, 0); };
  window.chnBack = () => {
    stopSpeak();
    if (S.view === 'notes' && S.note) { S.note = null; }
    else if (S.view === 'notes' || S.view === 'admin' || S.view === 'community') { S.view = 'feed'; }
    else { S.view = 'directory'; }
    render(); return true;
  };
  window.chnSearch = (val) => { S.q = val; const v = document.getElementById('mainView'); const tmp = document.createElement('div'); tmp.innerHTML = directory(); const nl = tmp.querySelector('#chnList'); const ol = v && v.querySelector('#chnList'); if (ol && nl) ol.innerHTML = nl.innerHTML; };
  window.chnCat = (k) => { S.cat = k; render(); };
  window.chnTab = (k) => { S.tab = k; render(); };
  window.chnFollow = (e, id) => {
    if (e) e.stopPropagation();
    const c = find(id); if (!c) return;
    c.following = !c.following; c.followers += c.following ? 1 : -1; if (c.following) bump(c, 'f');
    save(); render();
    window.titviToast && window.titviToast(c.following ? 'फॉलो केले ✓' : 'अनफॉलो केले');
  };
  window.chnAnswer = (cid, pid, i) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid);
    if (!p || p.selected != null) return;
    p.selected = i; p.votes[i] = (p.votes[i] || 0) + 1;
    const pts = i === p.correct ? 10 : 2; c.myPts = (c.myPts || 0) + pts; addPoints(pts); bump(c, 'a');
    if (i !== p.correct && !mistakes.some((m) => m.id === pid)) {
      mistakes.unshift({ id: pid, ch: cid, chName: c.name, question: p.question, options: p.options, correct: p.correct, explanation: p.explanation || '' });
      saveMiss();
    }
    try { navigator.vibrate && navigator.vibrate(i === p.correct ? 30 : [40, 60, 40]); } catch (e) {}
    save(); render();
  };
  window.chnRetry = (k, i) => {
    const m = mistakes[k]; if (!m || m.retry != null) return;
    m.retry = i; render();
    if (i === m.correct) setTimeout(() => { mistakes = mistakes.filter((x) => x !== m); saveMiss(); if (S.view === 'mistakes') render(); }, 1800);
    else setTimeout(() => { delete m.retry; if (S.view === 'mistakes') render(); }, 2500);
  };
  window.chnClearMiss = () => { if (confirm('सगळे चुकलेले प्रश्न काढायचे?')) { mistakes = []; saveMiss(); render(); } };
  window.chnReact = (cid, pid, e) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (!p) return;
    if (p.my) p.react[p.my] = Math.max(0, p.react[p.my] - 1);
    p.my = p.my === e ? null : e;
    if (p.my) p.react[e] = (p.react[e] || 0) + 1;
    save(); render();
  };
  window.chnShare = async (cid, pid) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (!p) return;
    if ((c.safe || {}).lock && !c.mine) { alert('🔒 या चॅनलने फॉरवर्ड बंद केलं आहे.'); return; }
    c.shares = (c.shares || 0) + 1; bump(c, 's'); save();
    const txt = p.type === 'quiz' ? `📝 ${p.question}\n${p.options.map((o, i) => `${i + 1}) ${o}`).join('\n')}\n— ${c.name} (टिटवी)` : `${p.text}\n— ${c.name} (टिटवी)`;
    try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { return; }
    try { await navigator.clipboard.writeText(txt); window.titviToast('कॉपी झालं — कुठेही पेस्ट करा'); } catch (e) { prompt('कॉपी करा:', txt); }
  };
  window.chnDelPost = (cid, pid) => { const c = find(cid); if (!c || !confirm('ही पोस्ट काढायची?')) return; c.posts = c.posts.filter((p) => p.id !== pid); save(); render(); };
  window.chnEditPin = (cid) => { const c = find(cid); if (!c) return; const t = prompt('पिन संदेश:', c.pinned || ''); if (t == null) return; c.pinned = t.trim(); save(); render(); };
  window.chnMute = (cid) => { const c = find(cid); if (!c) return; c.muted = !c.muted; save(); render(); };
  window.chnReport = (cid) => { const r = prompt('काय चुकीचं आहे? (स्पॅम, खोटी माहिती, अपमानास्पद…)'); if (r) alert('धन्यवाद. रिपोर्ट नोंदवला. सर्व्हर जोडल्यावर तो टीमकडे जाईल.'); };
  window.chnNotes = (cid) => { stopSpeak(); S.ch = cid; S.view = 'notes'; S.note = null; render(); };
  window.chnOpenNote = (nid) => { S.note = nid; render(); window.scrollTo(0, 0); };
  window.chnFont = (d) => { S.font = Math.min(24, Math.max(12, S.font + d)); render(); };
  window.chnSpeed = () => { S.speed = S.speed === 1 ? 1.5 : S.speed === 1.5 ? 2 : 1; if (speaking) { stopSpeak(); window.chnSpeak(); } else render(); };
  window.chnSummary = () => {
    const c = find(S.ch); const n = c && c.notes.find((x) => x.id === S.note); const box = document.getElementById('chnSum'); if (!n || !box) return;
    box.innerHTML = box.innerHTML ? '' : `<div class="chn-card chn-sum">${summarize(n.body)}</div>`;
  };
  window.chnSpeak = () => {
    if (speaking) { stopSpeak(); render(); return; }
    const c = find(S.ch); const n = c && c.notes.find((x) => x.id === S.note); if (!n) return;
    if (!('speechSynthesis' in window)) { alert('या फोनमध्ये वाचून दाखवण्याची सोय नाही.'); return; }
    const u = new SpeechSynthesisUtterance(n.title + '. ' + n.body.replace(/\n+/g, '. '));
    const voices = speechSynthesis.getVoices();
    const v = voices.find((x) => /^mr/i.test(x.lang)) || voices.find((x) => /^hi/i.test(x.lang));
    if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; u.rate = S.speed;
    u.onend = u.onerror = () => { speaking = false; if (S.view === 'notes') render(); };
    speaking = true; speechSynthesis.speak(u); render();
  };

  // ---------- तयार करा (पत्रकं) ----------
  function sheet(title, html, onOk, okText) {
    closeSheet();
    const d = document.createElement('div');
    d.id = 'chnSheet'; d.className = 'chn-sheet open';
    d.innerHTML = `<div class="chn-modal" onclick="event.stopPropagation()"><div class="chn-mhead"><b>${title}</b><button class="chn-back" onclick="chnCloseSheet()">✕</button></div>${html}<button class="chn-grad wide" id="chnOk">${okText}</button></div>`;
    d.addEventListener('click', closeSheet);
    document.body.appendChild(d);
    d.querySelector('#chnOk').onclick = () => { if (onOk(d) !== false) closeSheet(); };
    const f = d.querySelector('input,textarea'); if (f) setTimeout(() => f.focus(), 50);
  }
  function closeSheet() { const s = document.getElementById('chnSheet'); if (s) s.remove(); }
  window.chnCloseSheet = closeSheet;
  const val = (d, id) => (d.querySelector('#' + id).value || '').trim();

  window.chnNewChannel = () => sheet('नवीन चॅनल तयार करा', `
    <label>चॅनलचे नाव</label><input id="cN" maxlength="40" placeholder="उदा. पोलीस भरती अपडेट्स">
    <label>माहिती</label><input id="cD" maxlength="80" placeholder="चॅनलविषयी थोडक्यात लिहा...">
    <label>कॅटेगरी</label><select id="cC">${CATS.slice(1).map((k) => `<option>${k}</option>`).join('')}</select>`, (d) => {
    const name = val(d, 'cN'); if (!name) { alert('चॅनलचे नाव लिहा'); return false; }
    const c = { id: 'c' + Date.now(), name, desc: val(d, 'cD') || 'नवीन चॅनल', cat: d.querySelector('#cC').value, followers: 1, verified: false, following: true, mine: true, pinned: '', posts: [], notes: [] };
    channels.unshift(c); save(); window.chnOpen(c.id);
  }, 'चॅनल तयार करा');

  window.chnNewQuiz = () => sheet('नवीन क्विझ पोस्ट करा', `
    <label>विषय</label><input id="qT" placeholder="उदा. मराठी व्याकरण">
    <label>प्रश्न</label><textarea id="qQ" rows="2" placeholder="प्रश्न लिहा..."></textarea>
    ${[1, 2, 3, 4].map((i) => `<label>पर्याय ${i}${i === 1 ? ' (बरोबर उत्तर)' : ''}</label><input id="qO${i}" placeholder="${i === 1 ? 'बरोबर पर्याय' : 'पर्याय ' + i}">`).join('')}
    <label>स्पष्टीकरण (ऐच्छिक)</label><input id="qE" placeholder="योग्य उत्तर का आहे?">`, (d) => {
    const q = val(d, 'qQ'); const opts = [1, 2, 3, 4].map((i) => val(d, 'qO' + i));
    if (!q || opts.filter(Boolean).length < 2 || !opts[0]) { alert('प्रश्न आणि किमान २ पर्याय (पहिला बरोबर) लिहा'); return false; }
    const clean = opts.filter(Boolean);
    const order = clean.map((o, i) => [Math.random(), o, i]).sort((a, b) => a[0] - b[0]);
    const c = find(S.ch);
    c.posts.unshift({ id: 'q' + Date.now(), type: 'quiz', tag: val(d, 'qT') || 'सराव', question: q, options: order.map((x) => x[1]), correct: order.findIndex((x) => x[2] === 0), votes: order.map(() => 0), explanation: val(d, 'qE'), views: 0, react: { '👍': 0, '❤️': 0, '🔥': 0 }, time: Date.now() });
    save(); S.tab = 'all'; render(); window.titviToast('क्विझ पोस्ट झाली ✓');
  }, 'पोस्ट करा');

  window.chnNewPost = () => sheet('नवीन पोस्ट', `<label>संदेश</label><textarea id="pT" rows="4" placeholder="तुमच्या फॉलोअर्ससाठी लिहा..."></textarea>
    <div class="chn-row2"><button class="chn-sm" onclick="chnCloseSheet();chnNewQuiz()">📝 त्याऐवजी क्विझ</button><button class="chn-sm" onclick="chnCloseSheet();chnNewNote()">📄 नोट्स</button></div>`, (d) => {
    const t = val(d, 'pT'); if (!t) { alert('काहीतरी लिहा'); return false; }
    find(S.ch).posts.unshift({ id: 'p' + Date.now(), type: 'text', text: t, views: 0, react: { '👍': 0, '❤️': 0, '🔥': 0 }, time: Date.now() });
    save(); render(); window.titviToast('पोस्ट झाली ✓');
  }, 'पोस्ट करा');

  window.chnNewNote = () => sheet('नवीन नोट्स', `<label>शीर्षक</label><input id="nT" placeholder="उदा. प्रकरण १: संधी">
    <label>मजकूर</label><textarea id="nB" rows="7" placeholder="प्रत्येक मुद्दा नवीन ओळीत. 'शीर्षक: माहिती' असं लिहिलं तर AI सारांश छान येईल."></textarea>`, (d) => {
    const t = val(d, 'nT'), b = val(d, 'nB'); if (!t || !b) { alert('शीर्षक आणि मजकूर लिहा'); return false; }
    const c = find(S.ch); const n = { id: 'n' + Date.now(), title: t, body: b }; c.notes.unshift(n);
    save(); S.view = 'notes'; S.note = n.id; render();
  }, 'जतन करा');


  // ---------- अ‍ॅडमिन: अ‍ॅनालिटिक्स, लीडरबोर्ड, शेड्यूल, सुरक्षितता ----------
  const dayKey = (t) => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function bump(c, field, n) {
    c.stats = c.stats || {};
    const k = dayKey(); c.stats[k] = c.stats[k] || { v: 0, a: 0, s: 0, f: 0 };
    c.stats[k][field] = (c.stats[k][field] || 0) + (n || 1);
  }
  window.chnBump = bump;
  function myPoints() { try { return JSON.parse(localStorage.getItem('titvi_ch_points')) || { pts: 0, days: [] }; } catch (e) { return { pts: 0, days: [] }; } }
  function addPoints(n) {
    const p = myPoints(); p.pts += n; const k = dayKey(); if (!p.days.includes(k)) p.days.push(k);
    p.days = p.days.slice(-60); try { localStorage.setItem('titvi_ch_points', JSON.stringify(p)); } catch (e) {}
  }
  window.chnAddPoints = addPoints;
  function streak() {
    const p = myPoints(); let s = 0; const d = new Date();
    if (!p.days.includes(dayKey(d))) d.setDate(d.getDate() - 1);
    while (p.days.includes(dayKey(d))) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }

  function analytics(c) {
    const posts = c.posts;
    const views = posts.reduce((a, p) => a + (p.views || 0), 0);
    const answers = posts.filter((p) => p.type === 'quiz').reduce((a, p) => a + p.votes.reduce((x, y) => x + y, 0), 0);
    const days = ['रवि', 'सोम', 'मं', 'बुध', 'गुरू', 'शुक्र', 'शनि'];
    const week = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const s = (c.stats || {})[dayKey(d)] || {}; week.push({ day: days[d.getDay()], val: (s.v || 0) + (s.a || 0) + (s.s || 0) + (s.f || 0) }); }
    const max = Math.max(1, ...week.map((w) => w.val));
    const top = posts.slice().sort((a, b) => (b.views || 0) - (a.views || 0))[0];
    return `<div class="chn-grid2">
        <div class="chn-stat"><div class="l">एकूण फॉलोअर्स</div><div class="v">${fmt(c.followers)}</div><div class="g">${c.mine ? 'तुमचा चॅनल' : ''}</div></div>
        <div class="chn-stat"><div class="l">पोस्ट व्ह्यूज</div><div class="v">${fmt(views)}</div><div class="g">${posts.length} पोस्ट</div></div>
        <div class="chn-stat"><div class="l">क्विझ उत्तरे</div><div class="v">${fmt(answers)}</div><div class="g">सक्रिय सहभाग</div></div>
        <div class="chn-stat"><div class="l">शेअर्स</div><div class="v">${fmt(c.shares || 0)}</div><div class="g">फॉरवर्ड केलेले</div></div>
      </div>
      <div class="chn-card"><b>साप्ताहिक वाढ</b><div class="chn-mut">व्ह्यूज, उत्तरे, शेअर्स आणि फॉलो — गेले ७ दिवस</div>
        <div class="chn-bars">${week.map((w) => `<div class="col"><div class="num">${w.val}</div><div class="bar" style="height:${Math.round(w.val / max * 86) + 6}px"></div><div class="day">${w.day}</div></div>`).join('')}</div></div>
      ${top ? `<div class="chn-card"><b>⭐ सगळ्यात जास्त पाहिलेली पोस्ट</b><div class="chn-mut" style="margin-top:6px">${esc(top.type === 'quiz' ? top.question : top.text)}</div><div class="chn-mut">👁 ${fmt(top.views || 0)}</div></div>` : ''}
      <div class="chn-mut center">सर्व्हर जोडल्यावर सगळ्या फॉलोअर्सचे खरे आकडे इथे दिसतील.</div>`;
  }

  function leaderboard(c) {
    const me = myPoints(); const st = streak();
    const myPts = (c.myPts || 0);
    const others = [['रोहित पाटील', 1450], ['स्नेहा देशमुख', 1320], ['अमित काळे', 1240], ['प्रिया जाधव', 980], ['सागर शिंदे', 900]];
    const all = others.map(([n, p]) => ({ n, p })).concat([{ n: 'तुम्ही', p: myPts, me: true }]).sort((a, b) => b.p - a.p);
    const rank = all.findIndex((x) => x.me) + 1;
    const next = rank > 1 ? all[rank - 2].p - myPts + 1 : 0;
    const badges = [];
    if (st >= 3) badges.push('🔥 ' + st + ' दिवस स्ट्रीक');
    if (me.pts >= 50) badges.push('⭐ क्विझ मास्टर');
    if (myPts >= 30) badges.push('🏅 ' + esc(c.cat) + ' योद्धा');
    if (!mistakes.length && me.pts) badges.push('🎯 अचूक');
    const [a, b, cc] = all;
    return `<div class="chn-card chn-hero"><b>🔥 ${st} दिवस सलग स्ट्रीक</b><div>रोज किमान एक क्विझ सोडवा — स्ट्रीक वाढत राहील.</div>
        <div class="chn-pills">${badges.length ? badges.map((x) => `<span class="chn-pill">${x}</span>`).join('') : '<span class="chn-pill">पहिली क्विझ सोडवून बॅज मिळवा</span>'}</div></div>
      <div class="chn-podium">
        <div class="box"><div>🥈</div><b>${esc(b.n)}</b><div class="chn-mut">${b.p} गुण</div></div>
        <div class="box first"><div>👑</div><b>${esc(a.n)}</b><div class="chn-mut">${a.p} गुण</div></div>
        <div class="box"><div>🥉</div><b>${esc(cc.n)}</b><div class="chn-mut">${cc.p} गुण</div></div>
      </div>
      <div class="chn-card chn-myrank"><div><b>तुमचा रँक: #${rank}</b><div class="chn-mut">${rank > 1 ? 'पुढील रँकसाठी +' + next + ' गुण हवेत' : 'तुम्ही पहिले आहात! 👑'}</div></div><b class="pts">${myPts} गुण</b></div>
      <div class="chn-card">${all.slice(3).map((x, i) => `<div class="chn-lrow ${x.me ? 'me' : ''}"><span>#${i + 4}</span><b>${esc(x.n)}</b><span>${x.p} गुण</span></div>`).join('')}</div>
      <div class="chn-mut center">बरोबर उत्तर = 10 गुण, प्रयत्न = 2 गुण. बाकी खेळाडू नमुना आहेत; सर्व्हरनंतर खरे फॉलोअर्स दिसतील.</div>`;
  }

  function scheduleView(c) {
    const items = c.sched || [];
    const now = new Date(Date.now() + 36e5 - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    return `<div class="chn-card"><b>नवीन शेड्यूल्ड पोस्ट / ड्राफ्ट</b>
        <textarea id="sT" class="chn-in" rows="2" placeholder="उदा. सकाळी ७ ची चालू घडामोडी पोस्ट"></textarea>
        <input id="sW" type="datetime-local" class="chn-in" value="${now}">
        <div class="chn-row2"><button class="chn-grad" onclick="chnSched(false)">शेड्यूल करा</button><button class="chn-sm" onclick="chnSched(true)">ड्राफ्ट सेव्ह</button><button class="chn-sm" onclick="chnNewQuiz()">📝 क्विझ</button></div></div>
      ${items.length ? items.map((i) => `<div class="chn-card"><span class="chn-pill">${i.draft ? 'ड्राफ्ट' : 'शेड्यूल्ड'}</span>
          <div class="chn-text" style="margin:6px 0">${esc(i.text)}</div>
          <div class="chn-mut">🕒 ${i.draft ? 'वेळ ठरवलेली नाही' : new Date(i.at).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' })}</div>
          <div class="chn-row2"><button class="chn-sm" onclick="chnSchedNow('${i.id}')">आत्ता पोस्ट करा</button><button class="chn-sm" onclick="chnSchedDel('${i.id}')">🗑 काढा</button></div></div>`).join('')
        : '<div class="chn-card chn-mut center">अजून कोणतीही शेड्यूल्ड पोस्ट किंवा ड्राफ्ट नाही.</div>'}`;
  }

  function safety(c) {
    const s = c.safe || {};
    const sw = (k, t, d) => `<div class="chn-srow"><div><b>${t}</b><div class="chn-mut">${d}</div></div><input type="checkbox" class="set-switch" ${s[k] ? 'checked' : ''} onchange="chnSafe('${k}',this.checked)"></div>`;
    return `<div class="chn-card">
        ${sw('lock', 'स्क्रीनशॉट व फॉरवर्ड लॉक', 'पोस्ट कॉपी/शेअर करता येणार नाहीत')}
        ${sw('saver', 'डेटा सेव्हर मोड', 'टॅप केल्यावरच मीडिया लोड करा')}
        ${sw('lite', 'लाईट रीडर मोड', 'कमी सावल्या आणि अ‍ॅनिमेशन — जलद वाचन')}
        ${sw('comments', 'रिअ‍ॅक्शन्स बंद', 'फॉलोअर्स 👍❤️🔥 देऊ शकणार नाहीत')}
        <div class="chn-srow"><div><b>लिंक एक्सपायरी</b><div class="chn-mut">खाजगी चॅनल लिंक मर्यादा</div></div>
          <select class="chn-in" style="width:auto;margin:0" onchange="chnSafe('expiry',this.value)">${[['24h', '24 तास'], ['7d', '7 दिवस'], ['never', 'कधीही नाही']].map(([v, l]) => `<option value="${v}" ${(s.expiry || 'never') === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      </div>
      <button class="chn-grad wide" onclick="chnInvite()">🔗 आमंत्रण लिंक कॉपी करा</button>
      <div class="chn-card"><b>चॅनल माहिती</b>
        <input id="eN" class="chn-in" value="${esc(c.name)}" maxlength="40"><input id="eD" class="chn-in" value="${esc(c.desc)}" maxlength="80">
        <div class="chn-row2"><button class="chn-sm" onclick="chnSaveInfo()">जतन करा</button><button class="chn-sm danger" onclick="chnDeleteCh()">🗑 चॅनल काढा</button></div></div>`;
  }

  function adminView() {
    const c = find(S.ch); if (!c) return '';
    const tabs = c.mine ? [['analytics', '📊 अ‍ॅनालिटिक्स'], ['leaderboard', '🏆 लीडरबोर्ड'], ['schedule', '🗓️ शेड्यूल व ड्राफ्ट'], ['settings', '🛡️ सुरक्षितता']] : [['leaderboard', '🏆 लीडरबोर्ड']];
    if (!tabs.some((t) => t[0] === S.atab)) S.atab = tabs[0][0];
    const body = S.atab === 'analytics' ? analytics(c) : S.atab === 'schedule' ? scheduleView(c) : S.atab === 'settings' ? safety(c) : leaderboard(c);
    return `${tabs.length > 1 ? `<div class="chn-chips">${tabs.map(([k, l]) => `<button class="${S.atab === k ? 'on' : ''}" onclick="chnATab('${k}')">${l}</button>`).join('')}</div>` : ''}${body}`;
  }
  window.chnAdminView = adminView;
  window.chnAdmin = (tab) => { stopSpeak(); S.view = 'admin'; S.atab = tab || 'analytics'; render(); window.scrollTo(0, 0); };
  window.chnATab = (k) => { S.atab = k; render(); };
  window.chnSched = (draft) => {
    const c = find(S.ch); const v = document.getElementById('mainView');
    const t = (v.querySelector('#sT').value || '').trim(); const w = v.querySelector('#sW').value;
    if (!t) { alert('कृपया मजकूर लिहा.'); return; }
    const at = w ? new Date(w).getTime() : 0;
    if (!draft && (!at || at <= Date.now())) { alert('पुढची वेळ निवडा.'); return; }
    c.sched = c.sched || []; c.sched.unshift({ id: 's' + Date.now(), text: t, at, draft });
    save(); render(); window.titviToast(draft ? 'ड्राफ्ट सेव्ह झाला ✓' : 'शेड्यूल झाली ✓');
  };
  function publish(c, item) {
    c.posts.unshift({ id: 'p' + Date.now() + Math.random().toString(36).slice(2, 5), type: 'text', text: item.text, views: 0, react: { '👍': 0, '❤️': 0, '🔥': 0 }, time: Date.now() });
    c.sched = (c.sched || []).filter((x) => x !== item);
  }
  window.chnSchedNow = (id) => { const c = find(S.ch); const it = (c.sched || []).find((x) => x.id === id); if (!it) return; publish(c, it); save(); render(); window.titviToast && window.titviToast('पोस्ट झाली ✓'); };
  window.chnSchedDel = (id) => { const c = find(S.ch); c.sched = (c.sched || []).filter((x) => x.id !== id); save(); render(); };
  window.chnSafe = (k, v) => { const c = find(S.ch); c.safe = c.safe || {}; c.safe[k] = v; save(); applySafe(); };
  window.chnInvite = async () => {
    const c = find(S.ch); const exp = (c.safe || {}).expiry || 'never';
    const link = `https://titvi.app/c/${c.id}${exp !== 'never' ? '?exp=' + (Date.now() + (exp === '24h' ? 864e5 : 6048e5)) : ''}`;
    const txt = `टिटवीवर "${c.name}" चॅनल जॉइन करा: ${link}`;
    try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { return; }
    try { await navigator.clipboard.writeText(txt); alert('लिंक कॉपी झाली.'); } catch (e) { prompt('कॉपी करा:', txt); }
  };
  window.chnSaveInfo = () => { const c = find(S.ch); const v = document.getElementById('mainView'); const n = v.querySelector('#eN').value.trim(); if (!n) return; c.name = n; c.desc = v.querySelector('#eD').value.trim() || c.desc; save(); render(); window.titviToast && window.titviToast('जतन झालं ✓'); };
  window.chnDeleteCh = () => { const c = find(S.ch); if (!confirm(`"${c.name}" चॅनल कायमचा काढायचा? हे परत येणार नाही.`)) return; channels = channels.filter((x) => x !== c); save(); S.view = 'directory'; S.ch = null; render(); };
  function applySafe() {
    const c = S.ch && find(S.ch); const s = (c && S.view !== 'directory' && c.safe) || {};
    document.body.classList.toggle('chn-lite', !!s.lite);
    document.body.classList.toggle('chn-locked', !!s.lock);
  }
  window.chnApplySafe = applySafe;
  // वेळ झालेल्या शेड्यूल पोस्ट आपोआप टाका
  function deliver() {
    let changed = false;
    channels.forEach((c) => (c.sched || []).slice().forEach((it) => { if (!it.draft && it.at && it.at <= Date.now()) { publish(c, it); changed = true; } }));
    if (changed) { save(); const w = document.querySelector('#mainView .chn-wrap'); const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName); if (w && !typing) render(); }
  }
  deliver(); setInterval(deliver, 30000);


  // ---------- कम्युनिटी: शंका/चर्चा, सदस्य, कॉलॅब, ऑफलाइन कॅशे ----------
  const SAMPLE_MEMBERS = [
    { id: 'm1', name: 'रोहित पाटील', role: 'को-अ‍ॅडमिन', blocked: false },
    { id: 'm2', name: 'स्नेहा देशमुख', role: 'सदस्य', blocked: false },
    { id: 'm3', name: 'अमित काळे', role: 'सदस्य', blocked: false },
    { id: 'm4', name: 'अज्ञात युजर #49', role: 'स्पॅम संशय', blocked: true }
  ];
  function qaView(c) {
    const qa = c.qa || [];
    return `<div class="chn-card"><b>शंका विचारा</b>
        <div class="chn-row2"><input id="qaIn" class="chn-in" style="margin:0;flex:1" placeholder="तुमचा प्रश्न किंवा शंका लिहा..." onkeydown="if(event.key==='Enter')chnAsk()"><button class="chn-grad" onclick="chnAsk()">पाठवा</button></div></div>
      ${qa.length ? qa.map((q) => `<div class="chn-card">
          <div class="chn-mut">${esc(q.by || 'तुम्ही')} • ${ago(q.time)}</div>
          <div class="chn-text" style="margin:4px 0">${esc(q.text)}</div>
          ${q.ans ? `<div class="chn-exp">✅ <b>अ‍ॅडमिन:</b> ${esc(q.ans)}</div>` : `<div class="chn-mut">⏳ अ‍ॅडमिन उत्तर प्रतीक्षेत</div>`}
          <div class="chn-row2">
            <button class="chn-sm" onclick="chnQaUp('${q.id}')">👍 ${q.up || 0}</button>
            ${c.mine ? `<button class="chn-sm" onclick="chnQaAns('${q.id}')">${q.ans ? 'उत्तर बदला' : '✍️ उत्तर द्या'}</button>` : ''}
            ${c.mine || !q.by ? `<button class="chn-sm" onclick="chnQaDel('${q.id}')">🗑</button>` : ''}
          </div></div>`).join('')
        : '<div class="chn-card chn-mut center">अजून कोणतीही शंका विचारलेली नाही.</div>'}`;
  }
  function membersView(c) {
    c.members = c.members || JSON.parse(JSON.stringify(SAMPLE_MEMBERS));
    const list = c.members;
    return `<div class="chn-card"><div class="chn-mut">${fmt(c.followers)} फॉलोअर्स • खाली काही सदस्य</div>
      ${list.map((m) => `<div class="chn-srow"><div class="chn-mrow">${avatar({ name: m.name }, 34)}<div><b>${esc(m.name)}</b><div class="chn-mut">${esc(m.role)}${m.blocked ? ' • 🚫 ब्लॉक केलेले' : ''}</div></div></div>
        ${c.mine ? `<div class="chn-row2" style="margin:0"><button class="chn-sm" onclick="chnRole('${m.id}')">भूमिका</button><button class="chn-sm ${m.blocked ? '' : 'danger'}" onclick="chnBlock('${m.id}')">${m.blocked ? 'अनब्लॉक' : 'ब्लॉक'}</button></div>` : ''}
      </div>`).join('')}</div>
      ${c.mine ? '' : '<div class="chn-mut center">सदस्य सांभाळणं फक्त चॅनल अ‍ॅडमिनला शक्य.</div>'}
      <div class="chn-mut center">सर्व्हर जोडल्यावर खरे सदस्य दिसतील; आत्ता नमुना नावं.</div>`;
  }
  function collabView(c) {
    const others = channels.filter((x) => x.id !== c.id);
    const list = c.collabs || [];
    return `<div class="chn-card"><b>संयुक्त क्विझ / घोषणा (Collab)</b><div class="chn-mut" style="margin-bottom:8px">दोन्ही चॅनेल्समध्ये एकच पोस्ट जाईल.</div>
        <select id="coCh" class="chn-in">${others.map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select>
        <textarea id="coT" class="chn-in" rows="2" placeholder="उदा. रविवारच्या मोफत सराव चाचणीसाठी दोन्ही चॅनेलचे सदस्य सहभागी होऊ शकतात."></textarea>
        <button class="chn-grad wide" onclick="chnCollab()">🤝 कॉलॅब पोस्ट करा</button></div>
      ${list.map((k) => `<div class="chn-card"><span class="chn-pill">${esc(c.name)} × ${esc(k.with)}</span><div class="chn-text" style="margin-top:6px">📌 ${esc(k.text)}</div><div class="chn-mut">${ago(k.time)}</div></div>`).join('')}`;
  }
  function cacheView(c) {
    const kb = Math.max(1, Math.round(JSON.stringify(c).length / 1024));
    const last = c.synced ? new Date(c.synced).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' }) : 'अजून नाही';
    return `<div class="chn-card"><b>💾 ऑफलाइन पॅक</b><div class="chn-mut" style="margin:4px 0 10px">नेट नसतानाही या चॅनलच्या पोस्ट, क्विझ आणि नोट्स फोनमध्ये वाचता येतात.</div>
        <div class="chn-srow"><div><b>${esc(c.name)}</b><div class="chn-mut">${c.posts.length} पोस्ट • ${c.notes.length} नोट्स • ${kb} KB • शेवटचं सिंक: ${last}</div></div><button class="chn-grad" onclick="chnSync()">सिंक करा</button></div>
        <div class="chn-srow"><div><b>चुकलेले प्रश्न</b><div class="chn-mut">${mistakes.length} प्रश्न ऑफलाइन सरावासाठी तयार</div></div><span class="chn-ok">✓ तयार</span></div>
        <div class="chn-srow"><div><b>नेटवर्क</b><div class="chn-mut">${navigator.onLine ? 'ऑनलाइन' : 'ऑफलाइन — जतन केलेला डेटा दाखवत आहे'}</div></div><span class="chn-ok">${navigator.onLine ? '🟢' : '🟠'}</span></div>
      </div>`;
  }
  function communityView() {
    const c = find(S.ch); if (!c) return '';
    const tabs = [['qa', '💬 शंका / चर्चा'], ['members', '👥 सदस्य']].concat(c.mine ? [['collab', '🤝 कॉलॅब']] : []).concat([['cache', '💾 ऑफलाइन']]);
    if (!tabs.some((t) => t[0] === S.ctab)) S.ctab = 'qa';
    const body = S.ctab === 'members' ? membersView(c) : S.ctab === 'collab' ? collabView(c) : S.ctab === 'cache' ? cacheView(c) : qaView(c);
    return `<div class="chn-chips">${tabs.map(([k, l]) => `<button class="${S.ctab === k ? 'on' : ''}" onclick="chnCTab('${k}')">${l}</button>`).join('')}</div>${body}`;
  }
  window.chnCommunity = (tab) => { stopSpeak(); S.view = 'community'; S.ctab = tab || 'qa'; render(); window.scrollTo(0, 0); };
  window.chnCTab = (k) => { S.ctab = k; render(); };
  window.chnAsk = () => {
    const c = find(S.ch); const inp = document.getElementById('qaIn'); const t = (inp && inp.value || '').trim(); if (!t) return;
    c.qa = c.qa || []; c.qa.unshift({ id: 'a' + Date.now(), text: t, time: Date.now(), up: 0 }); save(); render();
  };
  window.chnQaUp = (id) => { const c = find(S.ch); const q = (c.qa || []).find((x) => x.id === id); if (!q) return; q.upd = !q.upd; q.up = (q.up || 0) + (q.upd ? 1 : -1); save(); render(); };
  window.chnQaAns = (id) => { const c = find(S.ch); const q = (c.qa || []).find((x) => x.id === id); if (!q) return; const a = prompt('उत्तर लिहा:', q.ans || ''); if (a == null) return; q.ans = a.trim(); save(); render(); };
  window.chnQaDel = (id) => { const c = find(S.ch); c.qa = (c.qa || []).filter((x) => x.id !== id); save(); render(); };
  window.chnBlock = (id) => { const c = find(S.ch); const m = (c.members || []).find((x) => x.id === id); if (!m) return; m.blocked = !m.blocked; save(); render(); };
  window.chnRole = (id) => {
    const c = find(S.ch); const m = (c.members || []).find((x) => x.id === id); if (!m) return;
    const roles = ['सदस्य', 'को-अ‍ॅडमिन', 'मॉडरेटर']; m.role = roles[(roles.indexOf(m.role) + 1) % roles.length]; save(); render();
  };
  window.chnCollab = () => {
    const c = find(S.ch); const v = document.getElementById('mainView');
    const o = find(v.querySelector('#coCh').value); const t = (v.querySelector('#coT').value || '').trim();
    if (!o || !t) { alert('चॅनल निवडा आणि घोषणा लिहा.'); return; }
    const mk = (by) => ({ id: 'k' + Date.now() + by.id, type: 'text', text: `🤝 ${c.name} × ${o.name}\n📌 ${t}`, views: 0, react: { '👍': 0, '❤️': 0, '🔥': 0 }, time: Date.now() });
    c.posts.unshift(mk(c)); o.posts.unshift(mk(o));
    c.collabs = c.collabs || []; c.collabs.unshift({ with: o.name, text: t, time: Date.now() });
    save(); render(); window.titviToast && window.titviToast('दोन्ही चॅनेल्समध्ये पोस्ट झाली ✓');
  };
  window.chnSync = () => { const c = find(S.ch); c.synced = Date.now(); save(); render(); window.titviToast('ऑफलाइन पॅक अपडेट झाला ✓'); };

  // बॅक बटणासाठी
  window.chnHandleBack = () => {
    if (document.getElementById('chnSheet')) { closeSheet(); return true; }
    const w = document.querySelector('#mainView .chn-wrap');
    if (w && w.dataset.view !== 'directory') return window.chnBack();
    return false;
  };
  // दुसरा टॅब उघडला की वाचन थांबवा
  document.addEventListener('click', (e) => { if (speaking && e.target.closest('[data-tab]')) stopSpeak(); }, true);
})();

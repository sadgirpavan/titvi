// टिटवी — सोपी मदत: "काय करायचंय?" मोठी चित्रं दाबा, टिटवी थेट तिथे नेतो. पहिल्यांदा ॲप उघडल्यावर एकदाच आपोआप.
(function () {
  const KEY = 'titvi_easy_v1';
  const DO = {
    msg: ['rl/rl_comment', 'मेसेज पाठवा', () => { window.openTab('chats'); setTimeout(() => window.createNewChat && window.createNewChat(), 250); }],
    call: ['cl/cl_phone', 'कॉल करा', () => window.openTab('calls')],
    photo: ['rl/rl_camera', 'स्टेटस टाका', () => window.openTab('status')],
    group: ['mu/group', 'ग्रुप पाहा', () => window.openTab('groups')],
    reel: ['vd/v_play', 'रील्स पाहा', () => window.openTab('reel')],
    music: ['mu/b_note', 'गाणी ऐका', () => window.openTab('music')],
    news: ['nw/n_epaper', 'पेपर वाचा', () => window.openTab('news')],
    ludo: ['gm/g_ludo', 'लुडो खेळा', () => window.LD && window.LD.open()],
    lang: ['vd/lang_mr', 'भाषा बदला', () => { window.openTab('profile'); setTimeout(() => window.titviOpenSection && window.titviOpenSection('lang'), 200); }]
  };
  const big = () => { try { return !!window.titviSettings().largeText; } catch (e) { return false; } };
  const close = () => { const e = document.getElementById('ezHelp'); if (e) e.remove(); };
  const seen = () => { try { localStorage.setItem(KEY, '1'); } catch (e) {} };
  function open(first) {
    close();
    const d = document.createElement('div'); d.id = 'ezHelp'; d.className = 'ez-bg';
    d.innerHTML = `<div class="ez-box" role="dialog" aria-label="सोपी मदत"><button class="ez-x" onclick="titviEasyClose()" aria-label="बंद करा">✕</button>
      <h2>${first ? 'टिटवीत स्वागत! 👋' : 'सोपी मदत'}</h2><p>काय करायचंय? चित्र दाबा.</p>
      <div class="ez-grid">${Object.entries(DO).map(([k, [ic, t]]) => `<button onclick="titviEasyGo('${k}')"><img src="./img/${ic}.webp" alt=""><b>${t}</b></button>`).join('')}</div>
      <button class="ez-aa ${big() ? 'on' : ''}" onclick="titviEasyBig()"><span>अ</span><b>${big() ? 'अक्षरं मोठी आहेत ✓' : 'अक्षरं मोठी करा'}</b></button>
      <small>ही मदत पुन्हा हवी? प्रोफाइल → मदत व माहिती → सोपी मदत</small></div>`;
    d.addEventListener('click', (e) => { if (e.target === d) window.titviEasyClose(); });
    document.body.appendChild(d);
  }
  window.titviEasy = () => open(false);
  window.titviEasyClose = () => { seen(); close(); };
  window.titviEasyGo = (k) => { seen(); close(); DO[k] && DO[k][2](); };
  window.titviEasyBig = () => { window.titviSetting('largeText', !big()); open(false); };
  window.ezHandleBack = () => { if (!document.getElementById('ezHelp')) return false; window.titviEasyClose(); return true; };
  function firstRun() {
    try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
    const a = document.querySelector('.bottom-nav .active');
    if (document.getElementById('cloudBox') || document.documentElement.classList.contains('gate') || document.querySelector('.app-lock') || !a || a.dataset.tab !== 'chats' || document.querySelector('#chatMsgInput')) { setTimeout(firstRun, 3000); return; }
    open(true);
  }
  setTimeout(firstRun, 1500);
})();

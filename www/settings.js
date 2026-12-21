// टिटवी — सेटिंग्स (नोटिफिकेशन, प्रायव्हसी, चॅट पार्श्वभूमी, अक्षराचा आकार)
(function () {
  const KEY = 'titvi_settings_v1';
  const DEF = { sound: true, vibrate: true, preview: true, lastSeen: true, readTicks: true, photoWho: 'all', wall: 'none', font: 'm' };
  let S = { ...DEF };
  try { S = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}

  const WALLS = [
    ['none', 'साधी', 'linear-gradient(180deg,#f1f5fb,#faf7f2)'],
    ['lavender', 'लव्हेंडर', 'linear-gradient(160deg,#ede9fe,#fdf2f8)'],
    ['mint', 'पुदिना', 'linear-gradient(160deg,#dcfce7,#ecfeff)'],
    ['peach', 'पीच', 'linear-gradient(160deg,#ffedd5,#fef3c7)'],
    ['sky', 'आकाश', 'linear-gradient(160deg,#dbeafe,#e0e7ff)'],
    ['dots', 'ठिपके', 'radial-gradient(#c4b5fd 1.2px, transparent 1.3px) 0 0/18px 18px, linear-gradient(#faf5ff,#faf5ff)'],
    ['night', 'रात्र', 'linear-gradient(160deg,#1e1b4b,#312e81)']
  ];

  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} apply(); }
  function apply() {
    const b = document.body;
    if (!b) return;
    b.classList.remove('fs-s', 'fs-m', 'fs-l');
    b.classList.add('fs-' + S.font);
    b.classList.toggle('no-read-ticks', !S.readTicks);
    const w = WALLS.find((x) => x[0] === S.wall) || WALLS[0];
    b.style.setProperty('--chat-wall', w[2]);
    b.classList.toggle('wall-dark', S.wall === 'night');
  }

  // पाठवताना छोटा आवाज / व्हायब्रेशन
  let ac = null;
  window.titviFeedback = () => {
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

  window.titviSetting = (k, v) => { S[k] = v; save(); if (typeof window.renderProfileModule === 'function') window.renderProfileModule(); };
  window.titviSettings = () => ({ ...S });

  const toggle = (k, label, sub) => `
    <label class="set-row">
      <span><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span>
      <input type="checkbox" class="set-switch" ${S[k] ? 'checked' : ''} onchange="window.titviSetting('${k}', this.checked)" />
    </label>`;
  const choice = (k, label, opts) => `
    <div class="set-row"><span><b>${label}</b></span></div>
    <div class="set-choices">${opts.map(([v, t]) => `<button type="button" class="pill-btn ${S[k] === v ? 'active' : ''}" onclick="window.titviSetting('${k}','${v}')">${t}</button>`).join('')}</div>`;

  window.titviSettingsHTML = () => `
    <div class="shell-card set-card">
      <div class="set-head">🔔 नोटिफिकेशन</div>
      ${toggle('sound', 'मेसेज आवाज', 'मेसेज पाठवताना छोटा आवाज')}
      ${toggle('vibrate', 'व्हायब्रेशन', 'मेसेज पाठवताना हलकं व्हायब्रेशन')}
      ${toggle('preview', 'मेसेज प्रिव्ह्यू', 'नोटिफिकेशनमध्ये मेसेजचा मजकूर दाखवा')}
    </div>
    <div class="shell-card set-card">
      <div class="set-head">🔒 प्रायव्हसी</div>
      ${toggle('lastSeen', 'लास्ट सीन दाखवा', 'तुम्ही शेवटचं कधी ऑनलाइन होता ते इतरांना दिसेल')}
      ${toggle('readTicks', 'वाचल्याच्या खुणा (✓✓)', 'बंद केलं तर चॅटमध्ये ✓✓ दिसणार नाहीत')}
      ${choice('photoWho', 'प्रोफाइल फोटो कोण पाहू शकतो', [['all', 'सर्व'], ['contacts', 'संपर्क'], ['none', 'कोणीच नाही']])}
    </div>
    <div class="shell-card set-card">
      <div class="set-head">💬 चॅट</div>
      <div class="set-row"><span><b>चॅटची पार्श्वभूमी</b></span></div>
      <div class="wall-grid">${WALLS.map(([v, t, bg]) => `
        <button type="button" class="wall-opt ${S.wall === v ? 'active' : ''}" onclick="window.titviSetting('wall','${v}')" style="background:${bg};">
          <span style="${v === 'night' ? 'color:#fff;' : ''}">${t}</span></button>`).join('')}</div>
      ${choice('font', 'अक्षराचा आकार', [['s', 'लहान'], ['m', 'मध्यम'], ['l', 'मोठा']])}
    </div>
    <div class="shell-card set-card">
      <div class="set-head">ℹ️ ॲपबद्दल</div>
      <div class="set-row"><span><b>Titvi (टिटवी)</b><small>आवृत्ती 2.0 • लाइव्ह अपडेट चालू</small></span></div>
    </div>`;

  document.addEventListener('DOMContentLoaded', apply);
  apply();
})();

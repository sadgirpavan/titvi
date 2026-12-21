const PROFILE_NAME_KEY = 'titvi_profile_name_v1';
const CHAT_PIN_KEY_P = 'titvi_chat_pin_v1';

// escapeHtml(), formatNow() and nameInitials() come from utils.js.

function getProfileName() {
  return localStorage.getItem(PROFILE_NAME_KEY) || 'टिटवी वापरकर्ता';
}

window.editProfileName = function editProfileName() {
  const next = (prompt('तुमचे नाव बदला:', getProfileName()) || '').trim();
  if (!next) return;
  localStorage.setItem(PROFILE_NAME_KEY, next);
  window.renderProfileModule();
};

window.changeChatPin = function changeChatPin() {
  const current = localStorage.getItem(CHAT_PIN_KEY_P) || '1234';
  const old = (prompt('सध्याचा PIN टाका:') || '').trim();
  if (old !== current) {
    alert('PIN चुकीचा आहे.');
    return;
  }
  const next = (prompt('नवीन ४-अंकी PIN टाका:') || '').trim();
  if (!/^\d{4}$/.test(next)) {
    alert('कृपया ४ अंकी PIN टाका.');
    return;
  }
  localStorage.setItem(CHAT_PIN_KEY_P, next);
  alert('PIN अपडेट झाला.');
  window.renderProfileModule();
};

window.resetTitviLocalData = function resetTitviLocalData() {
  if (!confirm('स्थानिक चॅट्स, ग्रुप्स, स्टेटस, कॉल्स आणि हब (News, Reels, Posts, Gems) डेटा रीसेट करायचा का?')) return;
  ['titvi_chats_v1', 'titvi_chats_v2', 'titvi_groups_v1', 'titvi_status_v1', 'titvi_calls_v1', 'titvi_top_hub_v1', 'titvi_games_state_v1', 'titvi_ai_messages_v1', 'titvi_posts_v2'].forEach((k) => localStorage.removeItem(k));
  alert('डेटा रीसेट झाला.');
  // Reload so every module re-reads its (now default) data instead of keeping old data in memory.
  location.reload();
};

window.renderProfileModule = function renderProfileModule() {
  const container = document.getElementById('mainView');
  if (!container) return;

  const name = getProfileName();
  const pin = localStorage.getItem(CHAT_PIN_KEY_P) || '1234';

  container.innerHTML = `
    <h2 data-i18n="settings" style="font-size:19px;margin-bottom:10px;">${window.titviT ? window.titviT('settings') : 'Profile &amp; Settings'}</h2>

    <div class="shell-card" style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
      <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#34d399,#22d3ee,#c084fc);display:grid;place-items:center;color:#070b14;font-weight:800;font-size:18px;">${escapeHtml(nameInitials(name))}</div>
      <div style="flex:1;">
        <div style="font-weight:700;font-size:16px;">${escapeHtml(name)}</div>
        <div style="font-size:12px;color:#94a3b8;">PWA स्थानिक प्रोफाइल</div>
      </div>
      <button onclick="window.editProfileName()" style="padding:6px 11px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;cursor:pointer;">बदला</button>
    </div>

    <div class="shell-card" style="margin-bottom:10px;">
      <div data-i18n="applang" style="font-weight:600;margin-bottom:8px;">🌐 ${window.titviT ? window.titviT('applang') : 'ॲपची भाषा'}</div>
      <select onchange="window.setAppLang(this.value)" style="width:100%;padding:10px 12px;border-radius:12px;font-size:14px;">
        ${window.appLangOptions ? window.appLangOptions() : ''}
      </select>
      <div style="font-size:11.5px;color:#94a3b8;margin-top:6px;">२२ भारतीय भाषा + १५ आंतरराष्ट्रीय भाषा</div>
    </div>

    <div style="display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:10px;">
      <button class="profile-quick" onclick="openTab('music')"><span>🎵</span>Music</button>
    </div>

    <div class="shell-card" style="margin-bottom:10px;">
      <div style="font-weight:600;margin-bottom:4px;">🔐 सुरक्षा व चॅट PIN लॉक</div>
      <div style="font-size:12.5px;color:#94a3b8;margin-bottom:10px;">PIN सेट आहे: ••••</div>
      <button onclick="window.changeChatPin()" style="padding:8px 13px;border-radius:10px;border:none;background:linear-gradient(135deg,#34d399,#22d3ee);color:#070b14;font-weight:700;font-size:12.5px;cursor:pointer;">PIN बदला</button>
    </div>

    <div class="shell-card">
      <div style="font-weight:600;margin-bottom:4px;">🗄 डेटा व स्टोरेज</div>
      <div style="font-size:12.5px;color:#94a3b8;margin-bottom:10px;">सर्व मॉड्यूल्स स्थानिक ब्राउझर स्टोरेजमध्ये वेगळे आहेत.</div>
      <button onclick="window.resetTitviLocalData()" style="padding:8px 13px;border-radius:10px;border:1px solid rgba(244,114,182,0.5);background:rgba(244,114,182,0.15);color:#fbcfe8;font-weight:600;font-size:12.5px;cursor:pointer;">डेटा रीसेट करा</button>
    </div>
  `;
};

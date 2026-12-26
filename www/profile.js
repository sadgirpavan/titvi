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
  ['titvi_chats_v1', 'titvi_chats_v2', 'titvi_groups_v1', 'titvi_groups_v3', 'titvi_status_v1', 'titvi_calls_v1', 'titvi_top_hub_v1', 'titvi_games_state_v1', 'titvi_ai_messages_v1', 'titvi_posts_v2', 'titvi_posts_v3', 'titvi_games_v2', 'titvi_ludo_v1', 'titvi_video_v1', 'titvi_news_v1'].forEach((k) => localStorage.removeItem(k));
  alert('डेटा रीसेट झाला.');
  // Reload so every module re-reads its (now default) data instead of keeping old data in memory.
  location.reload();
};

// वरचा प्रोफाइल फोटो दाबला की सेटिंग्सची मुख्य यादी उघडा
document.addEventListener('click', (e) => {
  if (e.target.closest && e.target.closest('.avatar-ring') && window.titviSettingsReset) window.titviSettingsReset();
}, true);

window.renderProfileModule = function renderProfileModule() {
  const container = document.getElementById('mainView');
  if (!container) return;
  const name = getProfileName();
  const handle = localStorage.getItem('titvi_handle_v1');
  const bio = localStorage.getItem('titvi_bio_v1');
  const inSection = !!document.querySelector('#mainView .set-sub-head') && false;

  container.innerHTML = `
    <div class="profile-hero shell-card">
      <div class="profile-hero-ava"><img src="./img/av-me.png" alt="" /></div>
      <div style="flex:1;min-width:0;">
        <div class="profile-hero-name">${escapeHtml(name)}</div>
        <div class="profile-hero-handle">${handle ? '@' + escapeHtml(handle) : '<span onclick="window.titviSetAction(\'editHandle\')">+ @यूजरनेम ठेवा</span>'}</div>
        <div class="profile-hero-bio">${escapeHtml(bio || 'माझ्याबद्दल काहीतरी लिहा...')}</div>
      </div>
      <button class="pill-btn" onclick="window.titviOpenSection('account')">बदला</button>
    </div>
    ${window.titviSettingsHTML ? window.titviSettingsHTML() : ''}
  `;
  window.titviApplyPhotos && window.titviApplyPhotos();
};

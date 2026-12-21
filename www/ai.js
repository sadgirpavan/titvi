const AI_STORAGE_KEY = 'titvi_ai_messages_v1';
const AI_KEY_STORAGE = 'titvi_ai_endpoint_key_v1';

const DEFAULT_AI_MESSAGES = [
  {
    from: 'ai',
    text: 'नमस्कार! मी टिटवी AI आहे. अभ्यास, मराठी व्याकरण, ॲप फीचर्स किंवा सामान्य प्रश्नांवर मदत करू शकतो.',
    time: 'आत्ता'
  }
];

// escapeHtml(), formatNow() and nameInitials() come from utils.js.

function loadAiMessages() {
  try {
    const raw = localStorage.getItem(AI_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : DEFAULT_AI_MESSAGES;
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_AI_MESSAGES;
  } catch {
    return DEFAULT_AI_MESSAGES;
  }
}

function saveAiMessages(list) {
  localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(list.slice(-40)));
}

let aiMessages = loadAiMessages();
// Changed: remember the mode after a reload if an endpoint is already saved.
let aiProvider = (localStorage.getItem(AI_KEY_STORAGE) || '').trim() ? 'Custom Endpoint' : 'Basic (Offline)';

function buildOfflineReply(promptText) {
  const q = promptText.toLowerCase();
  if (q.includes('लुडो') || q.includes('बुद्धिबळ') || q.includes('gem')) {
    return 'Gems टॅबमधून लुडो आणि बुद्धिबळ थेट खेळता येतात. तुमचा प्रगती डेटा स्थानिक स्टोरेजमध्ये सेव्ह होतो.';
  }
  if (q.includes('pin') || q.includes('लॉक')) {
    return 'Chats मध्ये PIN लॉक आहे आणि Profile टॅबमधून ४-अंकी PIN बदलता येतो.';
  }
  if (q.includes('व्याकरण') || q.includes('अभ्यास') || q.includes('गणित')) {
    return 'अभ्यासासाठी टॉपिक निवडा, सूत्रे लिहा आणि रोज किमान १ सराव संच सोडवा. कोणता विषय हवा आहे?';
  }
  return `ऑफलाइन बेसिक मोडमध्ये नोंद: "${promptText}". लाइव्ह AI साठी वर "API सेट करा" बटणावरून सेटिंग्ज तपासा.`;
}

window.configureAiEndpoint = function configureAiEndpoint() {
  const current = localStorage.getItem(AI_KEY_STORAGE) || '';
  const next = (prompt('ऐच्छिक AI Endpoint URL (उदा. https://...) टाका, किंवा रिकामे ठेवून ऑफलाइन मोड वापरा:', current) || '').trim();
  if (next && !isSafeUrl(next)) {
    alert('फक्त https:// ने सुरू होणारा URL चालेल.');
    return;
  }
  localStorage.setItem(AI_KEY_STORAGE, next);
  aiProvider = next ? 'Custom Endpoint' : 'Basic (Offline)';
  window.renderAiModule();
};

window.clearAiHistory = function clearAiHistory() {
  aiMessages = [...DEFAULT_AI_MESSAGES];
  saveAiMessages(aiMessages);
  window.renderAiModule();
};

window.sendAiMessage = async function sendAiMessage(event) {
  event.preventDefault();
  const input = document.getElementById('aiPromptInput');
  const text = (input?.value || '').trim();
  if (!text) return;

  aiMessages.push({ from: 'me', text, time: formatNow() });
  input.value = '';
  saveAiMessages(aiMessages);
  window.renderAiModule();

  const endpoint = (localStorage.getItem(AI_KEY_STORAGE) || '').trim();
  let reply = buildOfflineReply(text);

  if (endpoint && isSafeUrl(endpoint) && navigator.onLine) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text })
      });
      if (res.ok) {
        const data = await res.json();
        reply = data.reply || data.text || reply;
        aiProvider = 'Custom Endpoint';
      }
    } catch {
      aiProvider = 'Basic (Fallback)';
    }
  }

  aiMessages.push({ from: 'ai', text: String(reply), time: formatNow() });
  saveAiMessages(aiMessages);
  window.renderAiModule();
};

window.renderAiModule = function renderAiModule() {
  const container = document.getElementById('mainView');
  if (!container) return;

  const endpointSet = Boolean((localStorage.getItem(AI_KEY_STORAGE) || '').trim());
  const bubbles = aiMessages.map((m) => {
    const isMe = m.from === 'me';
    return `
      <div style="display:flex;justify-content:${isMe ? 'flex-end' : 'flex-start'};margin-bottom:8px;">
        <div style="max-width:82%;padding:9px 12px;border-radius:14px;background:${isMe ? 'rgba(192,132,252,0.22)' : 'rgba(19,27,46,0.92)'};border:1px solid rgba(255,255,255,0.12);font-size:13px;line-height:1.45;">
          <div style="white-space:pre-wrap;word-break:break-word;">${escapeHtml(m.text)}</div>
          <div style="font-size:10px;color:#94a3b8;text-align:right;margin-top:3px;">${isMe ? 'तुम्ही' : 'Titvi AI'} • ${escapeHtml(m.time)}</div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:10px;">
      <div>
        <h2 style="font-size:19px;">Titvi AI</h2>
        <div style="font-size:11px;color:#22d3ee;">मोड: ${endpointSet ? aiProvider : 'Basic (Offline)'}</div>
      </div>
      <div style="display:flex;gap:6px;">
        <button onclick="window.configureAiEndpoint()" style="padding:6px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:rgba(19,27,46,0.9);color:#fff;font-size:11.5px;cursor:pointer;">API सेट करा</button>
        <button onclick="window.clearAiHistory()" style="padding:6px 10px;border-radius:10px;border:1px solid rgba(244,114,182,0.45);background:rgba(244,114,182,0.14);color:#fbcfe8;font-size:11.5px;cursor:pointer;">साफ करा</button>
      </div>
    </div>

    <div id="aiBubbles" style="min-height:240px;max-height:52dvh;overflow-y:auto;padding-bottom:8px;">${bubbles}</div>

    <form onsubmit="window.sendAiMessage(event)" style="display:flex;gap:8px;">
      <input id="aiPromptInput" placeholder="AI ला प्रश्न विचारा..." autocomplete="off" style="flex:1;padding:10px 13px;border-radius:999px;border:1px solid rgba(255,255,255,0.15);background:rgba(15,23,42,0.9);color:#fff;outline:none;" />
      <button type="submit" style="padding:0 16px;border-radius:999px;border:none;background:linear-gradient(135deg,#c084fc,#22d3ee);color:#070b14;font-weight:700;cursor:pointer;">विचारा</button>
    </form>
  `;

  const box = document.getElementById('aiBubbles');
  if (box) box.scrollTop = box.scrollHeight;
};

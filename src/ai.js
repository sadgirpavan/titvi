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
    return `${h < 12 ? 'सुप्रभात' : h < 17 ? 'नमस्कार' : 'शुभ संध्याकाळ'}! 🐦 मी टिटवी AI. काय मदत करू? उदा. "वेळ किती", "25*4", "PIN कसा बदलू", "गाणी कुठे"`;
  }
  if (has('कसा आहेस', 'कशी आहेस', 'how are you')) return 'मी मस्त आहे! 😊 तुम्ही कसे आहात? काही मदत हवी असेल तर विचारा.';
  if (has('तुझं नाव', 'तुझे नाव', 'कोण आहेस', 'your name', 'who are you')) return 'मी टिटवी AI 🐦 — टिटवी ॲपमधला तुमचा मदतनीस.';
  if (has('धन्यवाद', 'thank', 'थँक')) return 'आपलं स्वागत आहे! 🙏';
  if (has('वेळ', 'time', 'किती वाजले')) return `आत्ता ${new Date().toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' })} वाजले आहेत.`;
  if (has('तारीख', 'date', 'आज कोणता', 'वार')) return `आज ${new Date().toLocaleDateString('mr-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.`;
  if (has('लुडो', 'बुद्धिबळ', 'गेम', 'game', 'gem')) return 'टिटवीचे नवे गेम्स लवकरच येत आहेत 🎮 — तयार झाले की खाली Games बटणात दिसतील.';
  if (has('pin', 'लॉक', 'lock')) return 'वरचा प्रोफाइल फोटो → सेटिंग्स → 🛡️ सुरक्षा → "PIN बदला". तिथेच ॲप लॉक व फिंगरप्रिंटही चालू करता येतं.';
  if (has('गाणी', 'गाणं', 'music', 'song')) return 'वरचा 🎵 Music षटकोन दाबा: मूड व प्रकार निवडा, गाणी शोधा (बोलूनही), फोनमधली गाणी जोडा, लिरिक्स व क्लिप बनवा.';
  if (has('पुस्तक', 'book', 'library', 'pdf')) return 'वरचा 📚 Library षटकोन दाबा: फोनमधली PDF जोडा, अभ्यासाच्या गटांत ठेवा किंवा मोफत पुस्तकं शोधा.';
  if (has('भाषा', 'language')) return 'प्रोफाइल फोटो → सेटिंग्स → 🌐 भाषा: ३७ भाषांपैकी कोणतीही निवडा.';
  if (has('डार्क', 'dark', 'थीम', 'theme')) return 'सेटिंग्स → 🎨 दिसणं → थीम → 🌌 डार्क.';
  if (has('फोटो', 'photo', 'लोकेशन', 'location', 'फाइल', 'file')) return 'चॅट उघडा → "मेसेज लिहा" शेजारचं 📎 बटण → फोटो, कॅमेरा, फाइल, लोकेशन, ऑडिओ, संपर्क.';
  if (has('शेड्यूल', 'schedule', 'टाइम')) return 'चॅट उघडा → ⋮ → "शेड्यूल मेसेज" → मेसेज व वेळ टाका.';
  if (has('व्याकरण', 'grammar')) return 'मराठी व्याकरण: नाम, सर्वनाम, विशेषण, क्रियापद, क्रियाविशेषण, शब्दयोगी अव्यय, उभयान्वयी अव्यय, केवलप्रयोगी अव्यय — असे ८ शब्दांच्या जाती आहेत. कोणत्याबद्दल सविस्तर हवं?';
  if (has('अभ्यास', 'study', 'परीक्षा', 'exam')) return 'अभ्यासाची सोपी पद्धत: रोज ठरलेली वेळ, २५ मिनिटं अभ्यास + ५ मिनिटं विश्रांती, आणि रोज १ सराव संच. 📚 Library मध्ये तुमच्या नोट्स ठेवा.';
  return `"${promptText}" — हा प्रश्न ऑफलाइन मोडमध्ये मला नीट समजला नाही. 🙏 पूर्ण AI (Gemini) सर्व्हर जोडल्यावर कोणत्याही प्रश्नाचं उत्तर देईन. आत्ता मी वेळ, तारीख, गणित आणि टिटवी ॲपबद्दल मदत करू शकतो.`;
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
          ${m.type && window.titviMsgMedia ? `<div class="ai-media">${window.titviMsgMedia(m)}</div>` : ''}
          ${m.text ? `<div class="sel-ok" style="white-space:pre-wrap;word-break:break-word;"${isMe ? ' data-notr' : ''}>${escapeHtml(m.text)}</div>` : ''}
          <div style="font-size:10px;color:#94a3b8;text-align:right;margin-top:3px;">${isMe ? 'तुम्ही' : 'Titvi AI'} • ${escapeHtml(m.time)}</div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="shell-card ai-head">
      <button class="back-btn" onclick="openTab('chats')" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
      <div class="ai-head-ava">✨</div>
      <div style="flex:1;min-width:0;">
        <div style="font-weight:800;font-size:16px;">टिटवी AI</div>
        <div style="font-size:11px;color:#7c3aed;">${endpointSet ? 'ऑनलाइन' : 'ऑफलाइन मोड'}</div>
      </div>
      <div class="thread-menu-wrap">
        <button type="button" class="thread-more-btn" onclick="window.toggleThreadMenu(event)" aria-label="अधिक"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button>
        <div class="thread-menu" id="threadMenu">
          <button type="button" class="thread-menu-item" onclick="window.configureAiEndpoint()">⚙️ AI सर्व्हर सेट करा</button>
          <button type="button" class="thread-menu-item" onclick="window.clearAiHistory()">🗑 इतिहास साफ करा</button>
        </div>
      </div>
    </div>

    <div id="aiBubbles" style="padding-bottom:8px;">${bubbles}</div>

    <form onsubmit="window.sendAiMessage(event)" style="display:flex;gap:8px;">
      <button type="button" class="attach-btn" onclick="window.openAttachSheet('ai')" aria-label="फोटो / फाइल"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9.2-9.2a3.7 3.7 0 0 1 5.2 5.2l-9.2 9.2a1.8 1.8 0 0 1-2.6-2.6l8.5-8.5"/></svg></button>
      <input id="aiPromptInput" placeholder="AI ला प्रश्न विचारा..." autocomplete="off" style="flex:1;padding:10px 13px;border-radius:999px;border:1px solid rgba(255,255,255,0.15);background:rgba(15,23,42,0.9);color:#fff;outline:none;" />
      <button type="submit" style="padding:0 16px;border-radius:999px;border:none;background:linear-gradient(135deg,#c084fc,#22d3ee);color:#070b14;font-weight:700;cursor:pointer;">विचारा</button>
    </form>
  `;

  const box = document.getElementById('aiBubbles');
  if (box) box.scrollTop = box.scrollHeight;
};


// ---------- AI ला फोटो / फाइल ----------
async function aiGetBlob(id) {
  const u = window.TitviMedia ? await window.TitviMedia.url(id) : '';
  if (!u) return null;
  try { return await (await fetch(u)).blob(); } catch { return null; }
}
function aiColorName(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max - min < 24) return l > 200 ? 'पांढरा' : l < 55 ? 'काळा' : 'राखाडी';
  let h; const d = max - min;
  if (max === r) h = ((g - b) / d) % 6; else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  if (h < 15 || h >= 345) return 'लाल'; if (h < 40) return 'केशरी'; if (h < 65) return 'पिवळा';
  if (h < 160) return 'हिरवा'; if (h < 200) return 'आकाशी'; if (h < 255) return 'निळा'; if (h < 290) return 'जांभळा'; return 'गुलाबी';
}
async function aiLookAtImage(blob) {
  return new Promise((res) => {
    const img = new Image(); const u = URL.createObjectURL(blob);
    img.onload = () => {
      const c = document.createElement('canvas'); const k = 48 / Math.max(img.width, img.height);
      c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
      const x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height);
      const d = x.getImageData(0, 0, c.width, c.height).data; const counts = {}; let lum = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { const nm = aiColorName(d[i], d[i + 1], d[i + 2]); counts[nm] = (counts[nm] || 0) + 1; lum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; n++; }
      const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 2).map((e) => e[0]);
      URL.revokeObjectURL(u);
      res({ w: img.width, h: img.height, colors: top, light: lum / n });
    };
    img.onerror = () => { URL.revokeObjectURL(u); res(null); };
    img.src = u;
  });
}
function aiSize(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
async function aiOfflineFileReply(m, blob, question) {
  const tail = '\n\nफोटो/फाइलमधला मजकूर नीट समजून उत्तर देण्यासाठी लाइव्ह AI लागेल (⋮ → AI सर्व्हर सेट करा).';
  if (m.type === 'image') {
    const info = blob ? await aiLookAtImage(blob) : null;
    if (!info) return '📷 फोटो मिळाला.' + tail;
    const shape = info.w > info.h * 1.15 ? 'आडवा' : info.h > info.w * 1.15 ? 'उभा' : 'चौकोनी';
    const light = info.light > 170 ? 'खूप उजळ' : info.light > 95 ? 'उजेड चांगला' : 'थोडा अंधारात';
    return `📷 फोटो मिळाला!\n• आकार: ${info.w}×${info.h} (${shape})\n• मुख्य रंग: ${info.colors.join(', ')}\n• प्रकाश: ${light}` + (info.light < 95 ? '\nटीप: उजेडात पुन्हा फोटो काढला तर जास्त स्पष्ट येईल.' : '') + (question ? `\n\nतुमचा प्रश्न: "${question}"` : '') + tail;
  }
  const name = m.name || 'फाइल'; const ext = (name.split('.').pop() || '').toLowerCase();
  let out = `📄 "${name}" मिळाली (${aiSize(m.size || 0)}).`;
  if (blob && /^(txt|md|csv|json|html?|xml|js|css|py|log)$/.test(ext) && blob.size < 400000) {
    const t = await blob.text(); const lines = t.split(/\r?\n/).filter((l) => l.trim());
    const words = t.split(/\s+/).filter(Boolean).length;
    out += `\n• ओळी: ${lines.length}, शब्द: ${words}`;
    if (ext === 'csv' && lines.length) out += `\n• स्तंभ: ${lines[0].split(',').length} (${lines[0].slice(0, 80)})`;
    out += `\n• सुरुवात:\n${lines.slice(0, 3).map((l) => '  ' + l.slice(0, 90)).join('\n')}`;
    return out;
  }
  if (blob && ext === 'pdf') {
    const raw = new TextDecoder('latin1').decode(await blob.slice(0, Math.min(blob.size, 8000000)).arrayBuffer());
    const pages = (raw.match(/\/Type\s*\/Page[^s]/g) || []).length;
    if (pages) out += `\n• पानं: ${pages}`;
    out += '\nही PDF 📚 लायब्ररीमध्ये उघडून वाचता येईल.';
    return out + tail;
  }
  return out + tail;
}
function aiToBase64(blob) {
  return new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => res(''); r.readAsDataURL(blob); });
}
window.addAiAttachment = async function addAiAttachment(payload) {
  const input = document.getElementById('aiPromptInput');
  const question = (input?.value || '').trim();
  if (input) input.value = '';
  const m = { from: 'me', type: payload.type, mediaId: payload.mediaId, name: payload.name, size: payload.size, mime: payload.mime, text: question, time: formatNow() };
  aiMessages.push(m); saveAiMessages(aiMessages); window.renderAiModule();
  aiMessages.push({ from: 'ai', text: '⏳ पाहत आहे…', time: formatNow(), pending: true }); window.renderAiModule();
  const blob = payload.mediaId ? await aiGetBlob(payload.mediaId) : null;
  let reply = await aiOfflineFileReply(m, blob, question);
  const endpoint = (localStorage.getItem(AI_KEY_STORAGE) || '').trim();
  if (endpoint && isSafeUrl(endpoint) && navigator.onLine && blob && blob.size < 8 * 1048576) {
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: question || (m.type === 'image' ? 'हा फोटो मराठीत समजावून सांगा.' : 'ही फाइल मराठीत थोडक्यात समजावून सांगा.'), file: { name: m.name || 'photo.jpg', mime: blob.type || m.mime || '', data: await aiToBase64(blob) } }) });
      if (res.ok) { const data = await res.json(); reply = data.reply || data.text || reply; }
    } catch {}
  }
  aiMessages = aiMessages.filter((x) => !x.pending);
  aiMessages.push({ from: 'ai', text: reply, time: formatNow() });
  saveAiMessages(aiMessages); window.renderAiModule();
};

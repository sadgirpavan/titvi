(() => {
  const STATUS_KEY = 'titvi_status_v1';
  const TTL_MS = 24 * 60 * 60 * 1000;

  const esc = (s) =>
    window.escapeHtml
      ? window.escapeHtml(String(s ?? ''))
      : String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  // Added: old saved statuses (from the earlier status.js) have no initials; work them out from the name.
  const initialsOf = (st) => st.initials || (window.nameInitials ? window.nameInitials(st.author || '') : String(st.author || '').slice(0, 2));
  // Added: only show images that are our own compressed photos (data:image/...), nothing else in src.
  const safeImg = (src) => (typeof src === 'string' && src.startsWith('data:image/') ? src : '');

  const BG_LIST = [
    'linear-gradient(135deg,#0f172a,#065f46)',
    'linear-gradient(135deg,#1e1b4b,#701a75)',
    'linear-gradient(135deg,#0c4a6e,#1d4ed8)',
    'linear-gradient(135deg,#78350f,#be185d)'
  ];

  const DEFAULT_ITEMS = [
    {
      id: 's1',
      author: 'राहुल देशमुख',
      initials: 'रा',
      type: 'text',
      text: 'आजचा सराव पूर्ण! उद्या सकाळी भेटूया.',
      bg: BG_LIST[0],
      image: '',
      createdAt: Date.now() - 2 * 60 * 60 * 1000,
      views: 8,
      muted: false
    },
    {
      id: 's2',
      author: 'प्रिया पाटील',
      initials: 'प्रि',
      type: 'text',
      text: 'टिटवी PWA ऑरोरा डिझाइन भारी वाटतेय ✨',
      bg: BG_LIST[1],
      image: '',
      createdAt: Date.now() - 5 * 60 * 60 * 1000,
      views: 14,
      muted: false
    }
  ];

  let items = loadStatuses();
  let activeId = null;
  let draftBgIdx = 0;
  let draftImage = '';
  let showMuted = false;

  function loadStatuses() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATUS_KEY) || 'null');
      const now = Date.now();
      const valid = Array.isArray(raw) ? raw.filter((x) => now - (x.createdAt || 0) < TTL_MS) : [];
      return valid.length ? valid : structuredClone(DEFAULT_ITEMS);
    } catch {
      return structuredClone(DEFAULT_ITEMS);
    }
  }

  function saveStatuses() {
    try {
      localStorage.setItem(STATUS_KEY, JSON.stringify(items));
    } catch {
      // स्टोरेज मर्यादा आल्यास शांतपणे दुर्लक्ष
    }
  }

  function compressImage(file, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 720;
        const scale = Math.min(1, maxW / (img.width || maxW));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round((img.width || maxW) * scale);
        canvas.height = Math.round((img.height || maxW) * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        cb(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  }

  window.onStatusPhotoPick = (input) => {
    const file = input?.files?.[0];
    if (!file) return;
    compressImage(file, (dataUrl) => {
      draftImage = dataUrl;
      window.renderStatusModule();
    });
  };

  window.cycleStatusBg = () => {
    draftBgIdx = (draftBgIdx + 1) % BG_LIST.length;
    window.renderStatusModule();
  };

  window.publishStatus = (e) => {
    e.preventDefault();
    const el = document.getElementById('statusTextInput');
    const text = (el?.value || '').trim();
    if (!text && !draftImage) return;

    items.unshift({
      id: 's_' + Date.now(),
      author: 'तुम्ही',
      initials: 'टि',
      type: draftImage ? 'photo' : 'text',
      text: text || 'फोटो स्टेटस',
      bg: BG_LIST[draftBgIdx],
      image: draftImage,
      createdAt: Date.now(),
      views: 0,
      muted: false
    });
    draftImage = '';
    saveStatuses();
    window.renderStatusModule();
  };

  window.openStatusViewer = (id) => {
    const st = items.find((x) => x.id === id);
    if (!st) return;
    st.views = (st.views || 0) + 1;
    activeId = id;
    saveStatuses();
    window.renderStatusModule();
  };

  window.closeStatusViewer = () => {
    activeId = null;
    window.renderStatusModule();
  };

  window.toggleMuteStatus = (id) => {
    const st = items.find((x) => x.id === id);
    if (!st) return;
    st.muted = !st.muted;
    saveStatuses();
    window.renderStatusModule();
  };

  window.toggleShowMutedStatus = () => {
    showMuted = !showMuted;
    window.renderStatusModule();
  };

  function timeAgo(ts) {
    const mins = Math.max(1, Math.floor((Date.now() - ts) / 60000));
    if (mins < 60) return `${mins} मि. आधी`;
    return `${Math.floor(mins / 60)} तास आधी`;
  }

  function renderViewer(view, st) {
    const img = safeImg(st.image);
    view.innerHTML = `
      <div class="shell-card" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <button class="back-btn" onclick="window.closeStatusViewer()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
        <strong>${esc(st.author)}</strong>
        <button onclick="window.toggleMuteStatus('${st.id}')" style="padding:6px 10px;">${st.muted ? 'Unmute' : 'Mute'}</button>
      </div>
      <div style="border-radius:20px;overflow:hidden;min-height:320px;background:${esc(st.bg)};display:flex;flex-direction:column;justify-content:center;align-items:center;padding:18px;text-align:center;border:1px solid rgba(255,255,255,0.16);">
        ${img ? `<img src="${img}" alt="" style="max-width:100%;max-height:240px;border-radius:14px;margin-bottom:12px;object-fit:cover;" />` : ''}
        <div style="font-size:18px;font-weight:700;color:#fff;">${esc(st.text)}</div>
      </div>
      <div style="display:flex;justify-content:space-between;color:#94a3b8;font-size:12px;margin-top:8px;">
        <span>${timeAgo(st.createdAt)}</span>
        <span>👁️ ${Number(st.views) || 0} views</span>
      </div>
    `;
  }

  window.renderStatusModule = () => {
    const view = document.getElementById('mainView');
    if (!view) return false;

    const active = activeId ? items.find((x) => x.id === activeId) : null;
    if (active) {
      renderViewer(view, active);
      return true;
    }

    const visible = items.filter((x) => showMuted || !x.muted);
    const listHtml = visible.map((st) => `
      <div class="chat-row-card" onclick="window.openStatusViewer('${st.id}')">
        <div style="width:46px;height:46px;border-radius:50%;padding:2px;background:linear-gradient(135deg,#34d399,#c084fc);display:grid;place-items:center;flex-shrink:0;">
          <div style="width:100%;height:100%;border-radius:50%;background:#0f172a;display:grid;place-items:center;font-weight:700;">${esc(initialsOf(st))}</div>
        </div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:700;">${esc(st.author)} ${st.muted ? '<small style="color:#94a3b8;">(Muted)</small>' : ''}</div>
          <div style="font-size:12.5px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(st.text)}</div>
        </div>
        <div style="font-size:11px;color:#94a3b8;text-align:right;">
          <div>${timeAgo(st.createdAt)}</div>
          <div>👁️ ${Number(st.views) || 0}</div>
        </div>
      </div>
    `).join('');

    view.innerHTML = `
      <div class="chats-header-row">
        <h2 style="font-size:19px;">Status <small style="color:#34d399;font-size:13px;">(24h)</small></h2>
        <button onclick="window.toggleShowMutedStatus()" style="padding:5px 10px;font-size:11px;border-radius:999px;">${showMuted ? 'Muted लपवा' : 'Muted पहा'}</button>
      </div>
      <form class="shell-card" onsubmit="window.publishStatus(event)" style="margin-bottom:12px;">
        <div style="border-radius:14px;padding:14px;background:${esc(BG_LIST[draftBgIdx])};margin-bottom:10px;text-align:center;">
          ${draftImage ? `<img src="${safeImg(draftImage)}" alt="" style="max-height:140px;border-radius:10px;margin-bottom:8px;" />` : ''}
          <input id="statusTextInput" placeholder="आजचा स्टेटस लिहा..." style="width:100%;background:rgba(0,0,0,0.28);border:1px solid rgba(255,255,255,0.25);border-radius:10px;padding:9px 12px;color:#fff;outline:none;" />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;">
          <div style="display:flex;gap:8px;">
            <label style="padding:7px 11px;border-radius:10px;background:#1e293b;cursor:pointer;font-size:12px;">
              📷 फोटो
              <input type="file" accept="image/*" onchange="window.onStatusPhotoPick(this)" style="display:none;" />
            </label>
            <button type="button" onclick="window.cycleStatusBg()" style="padding:7px 11px;font-size:12px;">🎨 रंग</button>
          </div>
          <button type="submit" style="padding:7px 14px;background:linear-gradient(135deg,#34d399,#22d3ee);color:#060a13;border:none;font-size:12px;">शेअर करा</button>
        </div>
      </form>
      ${listHtml || '<div class="shell-card">सध्या कोणताही स्टेटस नाही.</div>'}
    `;
    return true;
  };
})();

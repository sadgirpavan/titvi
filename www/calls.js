(() => {
  const CALLS_KEY = 'titvi_calls_v1';

  const esc = (s) =>
    window.escapeHtml
      ? window.escapeHtml(String(s ?? ''))
      : String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const DEFAULT_CALLS = [
    { id: 'cl1', name: 'राहुल देशमुख', type: 'audio', status: 'outgoing', time: '10:02 PM', duration: '03:18' },
    { id: 'cl2', name: 'प्रिया पाटील', type: 'video', status: 'missed', time: '08:40 PM', duration: '—' },
    { id: 'cl3', name: 'सतीश काळे', type: 'audio', status: 'incoming', time: '06:15 PM', duration: '01:45' }
  ];

  // Added: calls saved by the earlier calls.js used dir: 'out' | 'in' | 'missed' instead of status.
  const DIR_TO_STATUS = { out: 'outgoing', in: 'incoming', missed: 'missed' };
  const normalize = (c) => ({ ...c, status: c.status || DIR_TO_STATUS[c.dir] || 'outgoing' });

  let calls = loadCalls();
  let filter = 'all';
  let activeCall = null;

  function loadCalls() {
    try {
      const raw = JSON.parse(localStorage.getItem(CALLS_KEY) || 'null');
      return Array.isArray(raw) && raw.length ? raw.map(normalize) : structuredClone(DEFAULT_CALLS);
    } catch {
      return structuredClone(DEFAULT_CALLS);
    }
  }

  function saveCalls() {
    try {
      localStorage.setItem(CALLS_KEY, JSON.stringify(calls));
    } catch {
      // स्टोरेज मर्यादा आल्यास शांतपणे दुर्लक्ष
    }
  }

  // Added: real call length (mm:ss) from when the call started, instead of a fixed 00:24.
  function formatDuration(ms) {
    const total = Math.max(1, Math.round(ms / 1000));
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  }

  // सूचना केंद्रासाठी: मिस्ड कॉल्स
  window.titviCallNotifs = () => calls.filter((c) => c.status === 'missed').slice(0, 10).map((c) => ({
    id: 'call:' + c.id, src: 'call', tab: 'calls', name: c.name, title: c.name, body: c.type === 'video' ? 'मिस्ड व्हिडिओ कॉल' : 'मिस्ड कॉल',
    t: c.at || c.startedAt || 0, tl: c.time || '', act: { ic: 'nt/n_call', t: 'परत कॉल', go: `window.callBackTitvi && window.callBackTitvi('${c.type === 'video' ? 'video' : 'audio'}','${c.id}')` },
    go: "window.setCallFilter && window.setCallFilter('missed')" }));

  window.setCallFilter = (mode) => {
    filter = mode;
    window.renderCallsModule();
  };

  window.startTitviCall = (type, presetName = '') => {
    const name = (presetName || prompt('कोणाशी कॉल करायचा आहे? नाव लिहा:') || '').trim();
    if (!name) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    activeCall = {
      id: 'cl_' + Date.now(),
      name,
      type: type === 'video' ? 'video' : 'audio',
      status: 'outgoing',
      time: now,
      duration: 'कनेक्ट होत आहे...',
      startedAt: Date.now(),
      muted: false
    };
    window.renderCallsModule();
  };

  // Added: call back from the log by id, so a name with ' or " can't break the onclick code.
  window.callBackTitvi = (type, id) => {
    const c = calls.find((x) => x.id === id);
    if (c) window.startTitviCall(type, c.name);
  };

  window.toggleCallMute = () => {
    if (!activeCall) return;
    activeCall.muted = !activeCall.muted;
    window.renderCallsModule();
  };

  window.endTitviCall = () => {
    if (!activeCall) return;
    calls.unshift({
      id: activeCall.id,
      name: activeCall.name,
      type: activeCall.type,
      status: 'outgoing',
      time: activeCall.time,
      duration: formatDuration(Date.now() - (activeCall.startedAt || Date.now()))
    });
    saveCalls();
    activeCall = null;
    window.renderCallsModule();
  };

  window.clearCallHistory = () => {
    calls = [];
    saveCalls();
    window.renderCallsModule();
  };

  window.renderCallsModule = () => {
    const view = document.getElementById('mainView');
    if (!view) return false;

    if (activeCall) {
      view.innerHTML = `
        <div class="shell-card" style="text-align:center;padding:28px 18px;">
          <div style="width:74px;height:74px;margin:0 auto 12px;border-radius:50%;background:linear-gradient(135deg,#22d3ee,#c084fc);display:grid;place-items:center;font-size:28px;color:#060a13;font-weight:800;">
            ${activeCall.type === 'video' ? '📹' : '📞'}
          </div>
          <h3 style="font-size:20px;margin-bottom:4px;">${esc(activeCall.name)}</h3>
          <div style="font-size:13px;color:#34d399;margin-bottom:20px;">
            ${activeCall.type === 'video' ? 'व्हिडिओ कॉल' : 'ऑडिओ कॉल'} • ${activeCall.muted ? 'Muted' : 'Active'}
          </div>
          <div style="display:flex;gap:12px;justify-content:center;">
            <button onclick="window.toggleCallMute()" style="padding:10px 16px;">${activeCall.muted ? '🎙️ Unmute' : '🔇 Mute'}</button>
            <button onclick="window.endTitviCall()" style="padding:10px 18px;background:#e11d48;color:#fff;border:none;">📵 समाप्त</button>
          </div>
        </div>
      `;
      return true;
    }

    const filtered = calls.filter((c) => (filter === 'missed' ? c.status === 'missed' : true));
    const rows = filtered.map((c) => {
      const icon = c.type === 'video' ? '📹' : '📞';
      const badge = c.status === 'missed' ? 'मिस कॉल' : c.status === 'incoming' ? 'इनकमिंग' : 'आऊटगोइंग';
      const color = c.status === 'missed' ? '#fb7185' : '#34d399';
      const safeId = esc(c.id);
      return `
        <div class="chat-row-card" style="justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="width:42px;height:42px;border-radius:50%;background:rgba(30,41,59,0.95);display:grid;place-items:center;font-size:18px;">${icon}</div>
            <div style="min-width:0;">
              <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.name)}</div>
              <div style="font-size:12px;color:${color};">${badge} • ${esc(c.time)} • ${esc(c.duration)}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;">
            <button onclick="window.callBackTitvi('audio','${safeId}')" style="padding:6px 9px;font-size:12px;">📞</button>
            <button onclick="window.callBackTitvi('video','${safeId}')" style="padding:6px 9px;font-size:12px;">📹</button>
          </div>
        </div>
      `;
    }).join('');

    view.innerHTML = `
      <div class="chats-header-row">
        <h2 style="font-size:19px;">Calls <small style="color:#34d399;font-size:13px;">(${filtered.length})</small></h2>
        <div style="display:flex;gap:6px;">
          <button onclick="window.startTitviCall('audio')" style="padding:6px 10px;font-size:12px;">+ ऑडिओ</button>
          <button onclick="window.startTitviCall('video')" style="padding:6px 10px;font-size:12px;">+ व्हिडिओ</button>
        </div>
      </div>
      <div class="filter-pills" style="margin-bottom:10px;">
        <button class="pill-btn ${filter === 'all' ? 'active' : ''}" onclick="window.setCallFilter('all')">सर्व</button>
        <button class="pill-btn ${filter === 'missed' ? 'active' : ''}" onclick="window.setCallFilter('missed')">मिस कॉल</button>
        <button class="pill-btn" onclick="window.clearCallHistory()">लॉग साफ करा</button>
      </div>
      ${rows || '<div class="shell-card">कोणताही कॉल लॉग नाही.</div>'}
    `;
    return true;
  };
})();

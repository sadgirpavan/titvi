(() => {
  const GROUPS_KEY = 'titvi_groups_v1';

  const esc = (s) =>
    window.escapeHtml
      ? window.escapeHtml(String(s ?? ''))
      : String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const DEFAULT_GROUPS = [
    {
      id: 'g1',
      name: 'येवला अभ्यास गट',
      members: 18,
      ring: '#34d399',
      unread: 3,
      expenseTotal: 0,
      messages: [
        { sender: 'राहुल', text: 'आजचा मराठी व्याकरणाचा सराव पूर्ण झाला का?', time: '09:15 PM' },
        { sender: 'सतीश', text: 'हो, उद्या सकाळी प्रश्नपत्रिका चर्चा करूया.', time: '09:20 PM' }
      ]
    },
    {
      id: 'g2',
      name: 'टिटवी बीटा टेस्टर्स',
      members: 9,
      ring: '#c084fc',
      unread: 0,
      expenseTotal: 0,
      messages: [
        { sender: 'प्रिया', text: 'षटकोनी ऑरोरा डिझाइन छान दिसतेय.', time: '08:05 PM' }
      ]
    }
  ];

  let groups = loadGroups();
  let activeGroupId = null;

  // जुना सेव्ह केलेला डेटा (tag/border) नवीन रचनेत बसवा
  function normalize(g) {
    return {
      id: String(g.id || 'g_' + Date.now()),
      name: String(g.name || 'ग्रुप'),
      members: Number(g.members) || 1,
      ring: /^#[0-9a-f]{3,8}$/i.test(g.ring || '') ? g.ring : (/^#[0-9a-f]{3,8}$/i.test(g.border || '') ? g.border : '#22d3ee'),
      unread: Number(g.unread) || 0,
      expenseTotal: Number(g.expenseTotal) || 0,
      messages: Array.isArray(g.messages) ? g.messages : []
    };
  }

  function loadGroups() {
    try {
      const raw = JSON.parse(localStorage.getItem(GROUPS_KEY) || 'null');
      return Array.isArray(raw) && raw.length ? raw.map(normalize) : structuredClone(DEFAULT_GROUPS);
    } catch {
      return structuredClone(DEFAULT_GROUPS);
    }
  }

  function saveGroups() {
    try {
      localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
    } catch {
      // स्टोरेज मर्यादा आल्यास शांतपणे दुर्लक्ष
    }
  }

  const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  window.openGroupThread = (id) => {
    const g = groups.find((item) => item.id === id);
    if (!g) return;
    g.unread = 0;
    activeGroupId = id;
    saveGroups();
    window.renderGroupsModule();
  };

  window.closeGroupThread = () => {
    activeGroupId = null;
    window.renderGroupsModule();
  };

  window.createNewGroup = () => {
    const name = (prompt('नवीन ग्रुपचे नाव लिहा:') || '').trim();
    if (!name) return;
    const id = 'g_' + Date.now();
    groups.unshift({ id, name, members: 1, ring: '#22d3ee', unread: 0, expenseTotal: 0, messages: [] });
    saveGroups();
    activeGroupId = id;
    window.renderGroupsModule();
  };

  // 📎 फोटो/फाइल/लोकेशन ग्रुपमध्ये
  window.addGroupAttachment = (payload) => {
    const g = groups.find((item) => item.id === activeGroupId);
    if (!g) return;
    g.messages.push({ sender: 'तुम्ही', time: nowTime(), ...payload });
    saveGroups();
    window.renderGroupsModule();
  };

  window.sendGroupMessage = (e) => {
    e.preventDefault();
    const input = document.getElementById('groupMsgInput');
    const text = (input?.value || '').trim();
    const g = groups.find((item) => item.id === activeGroupId);
    if (!text || !g) return;
    g.messages.push({ sender: 'तुम्ही', text, time: nowTime() });
    input.value = '';
    saveGroups();
    window.titviFeedback && window.titviFeedback();
    window.renderGroupsModule();
  };

  // जुने "+ खर्च" फीचर (Pavan: ठेवायचे)
  window.addGroupExpense = (groupId) => {
    const g = groups.find((item) => item.id === (groupId || activeGroupId));
    if (!g) return;
    const val = Number(prompt('नवीन खर्च (₹) टाका:') || '0');
    if (!Number.isFinite(val) || val <= 0) return;
    g.expenseTotal = (Number(g.expenseTotal) || 0) + val;
    g.messages.push({ sender: 'खर्च', text: `₹${val} खर्च जोडला (एकूण ₹${g.expenseTotal})`, time: nowTime() });
    saveGroups();
    window.renderGroupsModule();
  };

  function renderList(view) {
    const rows = groups.map((g) => {
      const last = g.messages[g.messages.length - 1];
      const preview = last ? `${last.sender}: ${window.titviMsgPreview ? window.titviMsgPreview(last) : last.text}` : 'अद्याप कोणताही मेसेज नाही';
      return `
        <div class="chat-row-card" onclick="window.openGroupThread('${esc(g.id)}')">
          <div style="width:44px;height:44px;border-radius:50%;border:2px solid ${esc(g.ring)};display:grid;place-items:center;font-weight:700;flex-shrink:0;">👥</div>
          <div style="flex:1;min-width:0;">
            <div style="display:flex;align-items:center;gap:6px;font-weight:700;">
              <span>${esc(g.name)}</span>
              <span style="font-size:11px;color:#94a3b8;">(${Number(g.members) || 1})</span>
            </div>
            <div style="font-size:12.5px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(preview)}</div>
            ${g.expenseTotal ? `<div style="font-size:11px;color:#fbbf24;margin-top:2px;">एकूण खर्च: ₹${Number(g.expenseTotal) || 0}</div>` : ''}
          </div>
          <div style="text-align:right;flex-shrink:0;">
            ${g.unread > 0 ? `<span style="display:inline-block;padding:1px 7px;border-radius:999px;background:#ec4899;color:#fff;font-size:11px;font-weight:700;">${Number(g.unread)}</span>` : ''}
          </div>
        </div>
      `;
    }).join('');

    view.innerHTML = `
      <div class="chats-header-row">
        <h2 style="font-size:19px;">Groups <small style="color:#34d399;font-size:13px;">(${groups.length})</small></h2>
        <button onclick="window.createNewGroup()" style="padding:6px 12px;border-radius:999px;background:linear-gradient(135deg,#22d3ee,#c084fc);color:#060a13;border:none;font-size:12px;">+ नवीन ग्रुप</button>
      </div>
      ${rows || '<div class="shell-card">कोणतेही ग्रुप्स नाहीत.</div>'}
    `;
  }

  function renderThread(view, g) {
    const msgs = g.messages.map((m) => `
      <div style="margin-bottom:8px;padding:10px 12px;border-radius:16px;background:${m.sender === 'खर्च' ? 'rgba(251,191,36,0.12)' : 'rgba(30,41,59,0.92)'};border:1px solid rgba(255,255,255,0.12);">
        <div style="display:flex;justify-content:space-between;gap:8px;font-size:11px;color:${m.sender === 'खर्च' ? '#fbbf24' : '#34d399'};margin-bottom:3px;">
          <strong>${esc(m.sender)}</strong>
          <span style="color:#94a3b8;">${esc(m.time)}</span>
        </div>
        ${window.titviMsgMedia ? window.titviMsgMedia(m) : ''}
        ${m.text && m.type !== 'file' && m.type !== 'contact' ? `<div style="font-size:14px;">${esc(m.text)}</div>` : ''}
      </div>
    `).join('');

    view.innerHTML = `
      <div class="shell-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <button class="back-btn" onclick="window.closeGroupThread()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
          <div style="min-width:0;">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(g.name)}</div>
            <div style="font-size:11px;color:#94a3b8;">${Number(g.members) || 1} सदस्य • <span style="color:#fbbf24;">खर्च ₹${Number(g.expenseTotal) || 0}</span></div>
          </div>
        </div>
        <button onclick="window.addGroupExpense('${esc(g.id)}')" style="padding:6px 10px;border-radius:10px;border:none;background:#fbbf24;color:#070b14;font-weight:700;font-size:12px;cursor:pointer;flex-shrink:0;">+ खर्च</button>
      </div>
      <div style="min-height:240px;margin-bottom:12px;">${msgs || '<div class="shell-card">पहिला मेसेज पाठवा.</div>'}</div>
      <form onsubmit="window.sendGroupMessage(event)" style="display:flex;gap:8px;">
        <button type="button" class="attach-btn" onclick="window.openAttachSheet('group')" aria-label="जोडा"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9.2-9.2a3.7 3.7 0 0 1 5.2 5.2l-9.2 9.2a1.8 1.8 0 0 1-2.6-2.6l8.5-8.5"/></svg></button>
        <input id="groupMsgInput" placeholder="ग्रुपमध्ये मेसेज लिहा..." style="flex:1;padding:11px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.18);background:#0f172a;color:#fff;outline:none;" />
        <button type="submit" style="padding:10px 16px;border-radius:999px;background:linear-gradient(135deg,#22d3ee,#c084fc);color:#060a13;border:none;">पाठवा</button>
      </form>
    `;
  }

  window.renderGroupsModule = () => {
    const view = document.getElementById('mainView');
    if (!view) return false;
    const active = activeGroupId ? groups.find((g) => g.id === activeGroupId) : null;
    if (active) renderThread(view, active);
    else renderList(view);
    return true;
  };
})();

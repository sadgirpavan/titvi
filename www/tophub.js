const HUB_STORAGE_KEY = 'titvi_top_hub_v1';

const DEFAULT_HUB = {
  gems: 120,
  news: [
    { id: 'n1', title: 'महाराष्ट्र भरती व अभ्यास अपडेट्स', tag: 'LIVE', desc: 'नवीन वेळापत्रक आणि सराव संच इथे तपासा.' },
    { id: 'n2', title: 'मोबाईल PWA तंत्रज्ञान', tag: 'Tech', desc: 'कमी मेमरीत वेगवान चालणारी वेब ॲप्स.' }
  ],
  channels: [
    { id: 'ch1', name: 'टिटवी अधिकृत चॅनेल', subs: '1.2K', joined: true },
    { id: 'ch2', name: 'मराठी करंट अफेअर्स', subs: '4.5K', joined: false }
  ],
  reels: [
    { id: 'r1', title: '५+ मिनिटे रील #1 • गावाकडची सकाळ', likes: 48, saved: false, replies: ['खूप छान!'] },
    { id: 'r2', title: 'शॉर्ट ट्रिक: गणित सराव', likes: 92, saved: true, replies: [] }
  ],
  posts: [
    { id: 'p1', author: 'सतीश काळे', text: 'षटकोनी UI आणि ऑरोरा थीम एकदम फ्रेश वाटते.', likes: 19 }
  ],
  gameLogs: []
};

// escapeHtml(), formatNow() and nameInitials() come from utils.js.

function loadHub() {
  try {
    const raw = localStorage.getItem(HUB_STORAGE_KEY);
    if (!raw) return DEFAULT_HUB;
    const parsed = JSON.parse(raw);
    return {
      gems: typeof parsed.gems === 'number' ? parsed.gems : DEFAULT_HUB.gems,
      news: Array.isArray(parsed.news) ? parsed.news : DEFAULT_HUB.news,
      channels: Array.isArray(parsed.channels) ? parsed.channels : DEFAULT_HUB.channels,
      reels: Array.isArray(parsed.reels) ? parsed.reels : DEFAULT_HUB.reels,
      posts: Array.isArray(parsed.posts) ? parsed.posts : DEFAULT_HUB.posts,
      gameLogs: Array.isArray(parsed.gameLogs) ? parsed.gameLogs : []
    };
  } catch {
    return DEFAULT_HUB;
  }
}

function saveHub(data) {
  localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(data));
}

let hubState = loadHub();

window.toggleChannelJoin = function toggleChannelJoin(id) {
  const ch = hubState.channels.find((c) => c.id === id);
  if (!ch) return;
  ch.joined = !ch.joined;
  saveHub(hubState);
  window.renderTopHubModule('channel');
};

window.likeReel = function likeReel(id) {
  const r = hubState.reels.find((item) => item.id === id);
  if (!r) return;
  r.likes += 1;
  saveHub(hubState);
  window.renderTopHubModule('reel');
};

window.saveReelToggle = function saveReelToggle(id) {
  const r = hubState.reels.find((item) => item.id === id);
  if (!r) return;
  r.saved = !r.saved;
  saveHub(hubState);
  window.renderTopHubModule('reel');
};

window.replyReel = function replyReel(id) {
  const r = hubState.reels.find((item) => item.id === id);
  if (!r) return;
  const text = (prompt('रीलवर रिप्लाय लिहा:') || '').trim();
  if (!text) return;
  r.replies.push(text);
  saveHub(hubState);
  window.renderTopHubModule('reel');
};

window.addNewPost = function addNewPost() {
  const text = (prompt('नवीन पोस्ट लिहा:') || '').trim();
  if (!text) return;
  hubState.posts.unshift({
    id: `p-${Date.now()}`,
    author: localStorage.getItem('titvi_profile_name_v1') || 'तुम्ही',
    text,
    likes: 1
  });
  saveHub(hubState);
  window.renderTopHubModule('post');
};

window.likePost = function likePost(id) {
  const p = hubState.posts.find((item) => item.id === id);
  if (!p) return;
  p.likes += 1;
  saveHub(hubState);
  window.renderTopHubModule('post');
};

window.playGemGame = function playGemGame(gameName, cost) {
  if (hubState.gems < cost) {
    alert('पुरेसे Gems नाहीत.');
    return;
  }
  hubState.gems -= cost;
  hubState.gameLogs.unshift({ game: gameName, cost, time: formatNow() });
  saveHub(hubState);
  if (gameName.includes('लुडो') && typeof window.openMiniGame === 'function') {
    window.openMiniGame('ludo');
    return;
  }
  if (gameName.includes('बुद्धिबळ') && typeof window.openMiniGame === 'function') {
    window.openMiniGame('chess');
    return;
  }
  window.renderTopHubModule('gems');
};

window.renderTopHubModule = function renderTopHubModule(tabName) {
  const container = document.getElementById('mainView');
  if (!container) return;

  if (tabName === 'news') {
    container.innerHTML = `
      <h2 style="font-size:19px;margin-bottom:10px;">News (बातम्या)</h2>
      ${hubState.news.map((n) => `
        <div class="shell-card" style="margin-bottom:9px;">
          <div style="font-size:11px;color:#34d399;font-weight:700;">${escapeHtml(n.tag)}</div>
          <div style="font-weight:700;font-size:15px;margin:3px 0;">${escapeHtml(n.title)}</div>
          <p>${escapeHtml(n.desc)}</p>
        </div>
      `).join('')}
    `;
    return;
  }

  if (tabName === 'channel') {
    container.innerHTML = `
      <h2 style="font-size:19px;margin-bottom:10px;">Channels</h2>
      ${hubState.channels.map((ch) => `
        <div class="shell-card" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;">
          <div>
            <div style="font-weight:700;">${escapeHtml(ch.name)}</div>
            <div style="font-size:12px;color:#94a3b8;">${escapeHtml(ch.subs)} सदस्य</div>
          </div>
          <button onclick="window.toggleChannelJoin('${ch.id}')" style="padding:7px 12px;border-radius:999px;border:none;background:${ch.joined ? 'rgba(255,255,255,0.14)' : 'linear-gradient(135deg,#22d3ee,#c084fc)'};color:${ch.joined ? '#fff' : '#070b14'};font-weight:700;font-size:12px;cursor:pointer;">
            ${ch.joined ? 'जोडलेले' : 'जोडा'}
          </button>
        </div>
      `).join('')}
    `;
    return;
  }

  if (tabName === 'reel') {
    container.innerHTML = `
      <h2 style="font-size:19px;margin-bottom:10px;">Reels (५+ मिनिटे)</h2>
      ${hubState.reels.map((r) => `
        <div class="shell-card" style="margin-bottom:10px;">
          <div style="font-weight:700;font-size:15px;margin-bottom:6px;">${escapeHtml(r.title)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <button onclick="window.likeReel('${r.id}')" style="padding:6px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;cursor:pointer;">❤ ${r.likes}</button>
            <button onclick="window.saveReelToggle('${r.id}')" style="padding:6px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;cursor:pointer;">${r.saved ? '🔖 सेव्ह' : 'सेव्ह करा'}</button>
            <button onclick="window.replyReel('${r.id}')" style="padding:6px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;cursor:pointer;">💬 रिप्लाय (${r.replies.length})</button>
          </div>
          ${r.replies.length ? `<div style="font-size:12px;color:#94a3b8;">शेवटचा रिप्लाय: ${escapeHtml(r.replies[r.replies.length - 1])}</div>` : ''}
        </div>
      `).join('')}
    `;
    return;
  }

  if (tabName === 'post') {
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h2 style="font-size:19px;">Posts</h2>
        <button onclick="window.addNewPost()" style="padding:7px 12px;border-radius:999px;border:none;background:linear-gradient(135deg,#34d399,#60a5fa);color:#070b14;font-weight:700;font-size:12px;cursor:pointer;">+ नवीन पोस्ट</button>
      </div>
      ${hubState.posts.map((p) => `
        <div class="shell-card" style="margin-bottom:9px;">
          <div style="font-size:12px;color:#22d3ee;font-weight:600;">${escapeHtml(p.author)}</div>
          <div style="font-size:14px;margin:5px 0 8px;word-break:break-word;">${escapeHtml(p.text)}</div>
          <button onclick="window.likePost('${p.id}')" style="padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;cursor:pointer;">👍 ${p.likes}</button>
        </div>
      `).join('')}
    `;
    return;
  }

  const games = [
    { name: '🎲 लुडो', cost: 10 },
    { name: '♟ बुद्धिबळ', cost: 15 },
    { name: '🪜 सापशिडी', cost: 5 },
    { name: '🏏 क्रिकेट', cost: 10 }
  ];

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h2 style="font-size:19px;">Gems &amp; Games</h2>
      <span style="padding:5px 12px;border-radius:999px;background:rgba(251,191,36,0.18);border:1px solid rgba(251,191,36,0.5);color:#fbbf24;font-weight:700;font-size:13px;">💎 ${hubState.gems}</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:12px;">
      ${games.map((g) => `
        <button onclick="window.playGemGame('${g.name}', ${g.cost})" class="shell-card" style="text-align:left;cursor:pointer;color:#fff;">
          <div style="font-weight:700;font-size:14px;">${g.name}</div>
          <div style="font-size:11.5px;color:#fbbf24;margin-top:4px;">खेळा (-${g.cost} Gems)</div>
        </button>
      `).join('')}
    </div>
    ${hubState.gameLogs.slice(0, 4).map((l) => `
      <div class="shell-card" style="margin-bottom:7px;font-size:12.5px;color:#cbd5e1;">${escapeHtml(l.game)} • -${l.cost} Gems • ${l.time}</div>
    `).join('')}
  `;
};

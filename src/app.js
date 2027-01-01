function updateClock() {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
  const el = document.getElementById('liveDateTime');
  const txt = `${dateStr} • ${timeStr}`;
  if (el && el.textContent !== txt) el.textContent = txt; // बदललं तरच लिहा — दर सेकंदाचं काम वाचतं
}

function updateSpeed() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const el = document.getElementById('netSpeed');
  if (!el) return;
  const txt = conn && typeof conn.downlink === 'number'
    ? `↓ ${conn.downlink.toFixed(1)} Mbps • ${String(conn.effectiveType || '').toUpperCase()}`
    : (navigator.onLine ? '↓ ऑनलाइन' : 'ऑफलाइन');
  if (el.textContent !== txt) el.textContent = txt;
}

// Calls a module's render function if it exists. Returns true when something was drawn.
function callRenderer(name, ...args) {
  const fn = window[name];
  if (typeof fn !== 'function') return false;
  fn(...args);
  return true;
}

const TAB_RENDERERS = {
  chats: () => callRenderer('renderChatsModule'),
  groups: () => callRenderer('renderGroupsModule'),
  status: () => callRenderer('renderStatusModule'),
  calls: () => callRenderer('renderCallsModule'),
  profile: () => callRenderer('renderProfileModule'),
  post: () => callRenderer('renderPostsModule'),
  music: () => callRenderer('renderMusicModule'),
  library: () => callRenderer('renderLibraryModule'),
  games: () => callRenderer('renderGamesModule'),
  ai: () => callRenderer('renderAiModule'),
  // The top hub's function is named renderTopHubModule in tophub.js.
  news: () => callRenderer('renderNewsModule') || callRenderer('renderTopHubModule', 'news'),
  channel: () => callRenderer('renderVideoModule') || callRenderer('renderChannelsModule'),
  reel: () => callRenderer('renderReelsModule') || callRenderer('renderTopHubModule', 'reel'),
  gems: () => callRenderer('renderGamesModule') || callRenderer('renderTopHubModule', 'gems')
};

window.openTab = function openTab(tabName) {
  const safeTab = TAB_RENDERERS[tabName] ? tabName : 'chats';
  try { window.vdOnTab && window.vdOnTab(safeTab); } catch {}
  try { window.nwOnTab && window.nwOnTab(safeTab); } catch {}
  try { window.psOnTab && window.psOnTab(safeTab); } catch {}
  try { window.gmOnTab && window.gmOnTab(safeTab); } catch {}
  try { window.rlOnTab && window.rlOnTab(safeTab); } catch {}
  try { window.TitviWorld && window.TitviWorld.notCh(); } catch {}
  try { window.tcOnTab && window.tcOnTab(safeTab); } catch {}
  try { if (safeTab !== 'chats') window.TitviPin && window.TitviPin.secure(false, 'chat'); } catch {}
  try { if (localStorage.getItem('titvi_active_tab_v1') !== safeTab) window.titviFreeMic && window.titviFreeMic(); } catch {}
  try {
    localStorage.setItem('titvi_active_tab_v1', safeTab);
  } catch {}

  document.querySelectorAll('[data-tab]').forEach((el) => {
    el.classList.toggle('active', el.dataset.tab === safeTab);
  });

  document.body.classList.remove('wd-full', 'chn-full', 'st-full', 'st-home', 'lib-full', 'mu-full', 'vd-full', 'nw-full', 'ps-full', 'gm-full', 'rl-full', 'tc-full-on');
  // षटकोनी बटणे फक्त Chats (होम) वर; Groups/Status/Calls/Games वर लपवा
  document.body.classList.toggle('hub-off', ['groups', 'status', 'calls', 'gems', 'profile', 'ai'].includes(safeTab));
  const view = document.getElementById('mainView');
  if (!view) return;

  const fn = TAB_RENDERERS[safeTab];
  const result = fn?.();
  // Show the placeholder whenever the module is missing, not only when the view is empty.
  if (!result) {
    view.innerHTML = `<div class="shell-card"><h3>${safeTab}</h3><p>हे मॉड्यूल अद्याप जोडलेले नाही.</p></div>`;
  }
};

updateClock();
updateSpeed();
// ॲप दिसत नसताना घड्याळ आणि नेटचा वेग मोजायची गरज नाही
setInterval(() => { if (!document.hidden) updateClock(); }, 1000);
setInterval(() => { if (!document.hidden) updateSpeed(); }, 3000);
window.addEventListener('online', updateSpeed);
window.addEventListener('offline', updateSpeed);

if ('serviceWorker' in navigator && !window.Capacitor) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Reopen the tab the person used last.
let lastTab = 'chats';
try {
  lastTab = 'chats'; // ॲप नेहमी Chats वर उघडेल
} catch {}
openTab(lastTab);

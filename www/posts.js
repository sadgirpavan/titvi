const POSTS_STORAGE_KEY = 'titvi_posts_v2';

const DEFAULT_POSTS = [
  {
    id: 'p-101',
    mode: 'note',
    author: 'सतीश काळे',
    topic: 'टिटवी',
    text: 'स्वतंत्र रचना असेल तर ॲपला स्वतःची ओळख मिळते. कॉपी न करता स्वच्छ UI ठेवणं जास्त महत्त्वाचं.',
    accent: '#22d3ee',
    likes: 24,
    saved: false,
    replies: ['अगदी बरोबर!']
  },
  {
    id: 'p-102',
    mode: 'card',
    author: 'स्नेहा सावंत',
    topic: 'अभ्यास',
    text: 'रोज सकाळी १ तास सराव आणि संध्याकाळी उजळणी — सातत्यच यश देतं.',
    accent: '#c084fc',
    likes: 41,
    saved: true,
    replies: []
  }
];

// escapeHtml(), formatNow() and nameInitials() come from utils.js.

function loadPosts() {
  try {
    const raw = localStorage.getItem(POSTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : DEFAULT_POSTS;
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_POSTS;
  } catch {
    return DEFAULT_POSTS;
  }
}

function savePosts(list) {
  localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(list));
}

let postsState = loadPosts();
let activeComposerMode = 'note';
let activePostFilter = 'all';

window.setPostComposerMode = function setPostComposerMode(mode) {
  activeComposerMode = mode === 'card' ? 'card' : 'note';
  window.renderPostsModule();
};

window.setPostFilter = function setPostFilter(filter) {
  activePostFilter = filter;
  window.renderPostsModule();
};

window.submitTitviPost = function submitTitviPost(event) {
  event.preventDefault();
  const textEl = document.getElementById('titviPostText');
  const topicEl = document.getElementById('titviPostTopic');
  const text = (textEl?.value || '').trim();
  const topic = (topicEl?.value || 'सामान्य').trim() || 'सामान्य';
  if (!text) return;

  const author = localStorage.getItem('titvi_profile_name_v1') || 'तुम्ही';
  const accents = ['#22d3ee', '#c084fc', '#34d399', '#fbbf24'];

  postsState.unshift({
    id: `p-${Date.now()}`,
    mode: activeComposerMode,
    author,
    topic,
    text,
    accent: accents[postsState.length % accents.length],
    likes: 1,
    saved: false,
    replies: []
  });

  savePosts(postsState);
  window.renderPostsModule();
};

window.likeTitviPost = function likeTitviPost(id) {
  const item = postsState.find((p) => p.id === id);
  if (!item) return;
  item.likes += 1;
  savePosts(postsState);
  window.renderPostsModule();
};

window.saveTitviPost = function saveTitviPost(id) {
  const item = postsState.find((p) => p.id === id);
  if (!item) return;
  item.saved = !item.saved;
  savePosts(postsState);
  window.renderPostsModule();
};

window.replyTitviPost = function replyTitviPost(id) {
  const item = postsState.find((p) => p.id === id);
  if (!item) return;
  const reply = (prompt('पोस्टवर प्रतिक्रिया लिहा:') || '').trim();
  if (!reply) return;
  item.replies.push(reply);
  savePosts(postsState);
  window.renderPostsModule();
};

window.renderPostsModule = function renderPostsModule() {
  const container = document.getElementById('mainView');
  if (!container) return;

  const filtered = postsState.filter((p) => {
    if (activePostFilter === 'note') return p.mode === 'note';
    if (activePostFilter === 'card') return p.mode === 'card';
    if (activePostFilter === 'saved') return p.saved;
    return true;
  });

  const cardsHtml = filtered.map((p) => {
    const isCard = p.mode === 'card';
    return `
      <div class="shell-card" style="margin-bottom:10px;border-left:3px solid ${p.accent};">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <div style="font-weight:700;font-size:13.5px;">${escapeHtml(p.author)}</div>
          <span style="font-size:10.5px;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,0.08);color:${p.accent};">
            ${isCard ? 'कार्ड' : 'नोंद'} • #${escapeHtml(p.topic)}
          </span>
        </div>

        <div style="${isCard
          ? 'padding:14px;border-radius:12px;background:linear-gradient(135deg,rgba(34,211,238,0.14),rgba(192,132,252,0.16));font-size:15px;font-weight:600;line-height:1.45;margin-bottom:8px;'
          : 'font-size:13.5px;line-height:1.5;margin-bottom:8px;color:#e2e8f0;'
        }white-space:pre-wrap;word-break:break-word;">${escapeHtml(p.text)}</div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button onclick="window.likeTitviPost('${p.id}')" style="padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#fff;font-size:11.5px;cursor:pointer;">♥ ${p.likes}</button>
          <button onclick="window.replyTitviPost('${p.id}')" style="padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#fff;font-size:11.5px;cursor:pointer;">↩ ${p.replies.length}</button>
          <button onclick="window.saveTitviPost('${p.id}')" style="padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#fff;font-size:11.5px;cursor:pointer;">${p.saved ? '★ सेव्ह' : '☆ सेव्ह'}</button>
        </div>

        ${p.replies.length ? `<div style="margin-top:7px;font-size:11.5px;color:#94a3b8;">शेवटची प्रतिक्रिया: ${escapeHtml(p.replies[p.replies.length - 1])}</div>` : ''}
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <h2 style="font-size:19px;margin-bottom:10px;">Posts (टिटवी फीड)</h2>

    <form onsubmit="window.submitTitviPost(event)" class="shell-card" style="margin-bottom:10px;">
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <button type="button" onclick="window.setPostComposerMode('note')" style="flex:1;padding:6px;border-radius:10px;border:1px solid rgba(255,255,255,0.15);background:${activeComposerMode === 'note' ? 'rgba(34,211,238,0.22)' : 'transparent'};color:#fff;font-size:12px;cursor:pointer;">✍ लहान नोंद</button>
        <button type="button" onclick="window.setPostComposerMode('card')" style="flex:1;padding:6px;border-radius:10px;border:1px solid rgba(255,255,255,0.15);background:${activeComposerMode === 'card' ? 'rgba(192,132,252,0.24)' : 'transparent'};color:#fff;font-size:12px;cursor:pointer;">🖼 व्हिज्युअल कार्ड</button>
      </div>
      <textarea id="titviPostText" rows="2" placeholder="${activeComposerMode === 'card' ? 'कार्डवर ठळक मजकूर लिहा...' : 'तुमचा विचार किंवा अपडेट लिहा...'}" style="width:100%;padding:9px 11px;border-radius:12px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#fff;outline:none;resize:none;margin-bottom:8px;font-family:inherit;"></textarea>
      <div style="display:flex;gap:8px;">
        <input id="titviPostTopic" placeholder="विषय (उदा. अभ्यास)" style="flex:1;min-width:0;padding:7px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;outline:none;" />
        <button type="submit" style="padding:7px 14px;border-radius:10px;border:none;background:linear-gradient(135deg,#34d399,#22d3ee);color:#070b14;font-weight:700;font-size:12px;cursor:pointer;">प्रकाशित करा</button>
      </div>
    </form>

    <div style="display:flex;gap:6px;margin-bottom:10px;overflow-x:auto;">
      <button onclick="window.setPostFilter('all')" style="padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:${activePostFilter === 'all' ? 'rgba(255,255,255,0.16)' : 'transparent'};color:#fff;font-size:11.5px;cursor:pointer;">सर्व</button>
      <button onclick="window.setPostFilter('note')" style="padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:${activePostFilter === 'note' ? 'rgba(255,255,255,0.16)' : 'transparent'};color:#fff;font-size:11.5px;cursor:pointer;">नोंदी</button>
      <button onclick="window.setPostFilter('card')" style="padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:${activePostFilter === 'card' ? 'rgba(255,255,255,0.16)' : 'transparent'};color:#fff;font-size:11.5px;cursor:pointer;">कार्ड्स</button>
      <button onclick="window.setPostFilter('saved')" style="padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:${activePostFilter === 'saved' ? 'rgba(255,255,255,0.16)' : 'transparent'};color:#fff;font-size:11.5px;cursor:pointer;">सेव्ह</button>
    </div>

    ${cardsHtml || '<div class="shell-card"><p>या फिल्टरमध्ये पोस्ट नाहीत.</p></div>'}
  `;
};

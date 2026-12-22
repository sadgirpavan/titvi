// टिटवी — चॅटमध्ये 📎 जोडणी: फोटो, कॅमेरा, फाइल, लोकेशन
// फोटो/फाइल्स फोनमध्येच (IndexedDB) साठवल्या जातात; मेसेजमध्ये फक्त त्यांचा id.
(function () {
  const DB = 'titvi_media_v1';
  const MAX_FILE = 25 * 1024 * 1024; // २५ MB

  function db() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('files');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function put(blob) {
    const id = 'f_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const d = await db();
    await new Promise((res, rej) => {
      const tx = d.transaction('files', 'readwrite');
      tx.objectStore('files').put(blob, id);
      tx.oncomplete = res; tx.onerror = () => rej(tx.error);
    });
    return id;
  }
  const urlCache = new Map();
  async function url(id) {
    if (urlCache.has(id)) return urlCache.get(id);
    const d = await db();
    const blob = await new Promise((res) => {
      const q = d.transaction('files').objectStore('files').get(id);
      q.onsuccess = () => res(q.result); q.onerror = () => res(null);
    });
    if (!blob) return '';
    const u = URL.createObjectURL(blob);
    urlCache.set(id, u);
    return u;
  }
  window.TitviMedia = { put, url };
  window.titviMsgPreview = (m) => {
    if (!m) return '';
    if (m.type === 'image') return '📷 फोटो';
    if (m.type === 'file') return '📄 ' + (m.name || 'फाइल');
    if (m.type === 'location') return '📍 लोकेशन';
    if (m.type === 'contact') return '👤 ' + (m.name || 'संपर्क');
    return m.text || '';
  };
  window.onTitviAttach = (t, payload) => {
    if (t === 'group') window.addGroupAttachment && window.addGroupAttachment(payload);
    else window.addChatAttachment && window.addChatAttachment(payload);
  };

  // मोठा फोटो लहान करा (जागा वाचवायला)
  function shrinkImage(file, max = 1280) {
    return new Promise((res) => {
      const img = new Image();
      const u = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u);
        c.toBlob((b) => res(b || file), 'image/jpeg', 0.85);
      };
      img.onerror = () => { URL.revokeObjectURL(u); res(file); };
      img.src = u;
    });
  }
  const sizeText = (n) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- 📎 मेन्यू ----------
  let target = null; // 'chat' | 'group'
  window.openAttachSheet = (t) => {
    target = t;
    let s = document.getElementById('attachSheet');
    if (!s) {
      s = document.createElement('div');
      s.id = 'attachSheet';
      s.innerHTML = `
        <div class="attach-backdrop" onclick="window.closeAttachSheet()"></div>
        <div class="attach-panel">
          <div class="attach-grid">
            <label class="attach-item"><span class="attach-ic" style="background:linear-gradient(135deg,#a855f7,#ec4899)">🖼️</span>फोटो
              <input type="file" accept="image/*" multiple onchange="window.attachPicked(this,'image')" hidden /></label>
            <label class="attach-item"><span class="attach-ic" style="background:linear-gradient(135deg,#f43f5e,#fb923c)">📷</span>कॅमेरा
              <input type="file" accept="image/*" capture="environment" onchange="window.attachPicked(this,'image')" hidden /></label>
            <label class="attach-item"><span class="attach-ic" style="background:linear-gradient(135deg,#3b82f6,#06b6d4)">📄</span>फाइल
              <input type="file" multiple onchange="window.attachPicked(this,'file')" hidden /></label>
            <button type="button" class="attach-item" onclick="window.attachLocation()"><span class="attach-ic" style="background:linear-gradient(135deg,#10b981,#84cc16)">📍</span>लोकेशन</button>
            <label class="attach-item"><span class="attach-ic" style="background:linear-gradient(135deg,#f59e0b,#ef4444)">🎵</span>ऑडिओ
              <input type="file" accept="audio/*" onchange="window.attachPicked(this,'file')" hidden /></label>
            <button type="button" class="attach-item" onclick="window.attachContact()"><span class="attach-ic" style="background:linear-gradient(135deg,#6366f1,#8b5cf6)">👤</span>संपर्क</button>
          </div>
        </div>`;
      document.body.appendChild(s);
    }
    requestAnimationFrame(() => s.classList.add('open'));
  };
  window.closeAttachSheet = () => document.getElementById('attachSheet')?.classList.remove('open');

  function send(payload) {
    window.closeAttachSheet();
    if (typeof window.onTitviAttach === 'function') window.onTitviAttach(target, payload);
  }

  window.attachPicked = async (input, kind) => {
    const files = Array.from(input.files || []);
    input.value = '';
    for (const f of files) {
      if (f.size > MAX_FILE) { alert(`"${f.name}" खूप मोठी आहे (२५ MB पेक्षा जास्त).`); continue; }
      try {
        if (kind === 'image' && f.type.startsWith('image/')) {
          const blob = window.TITVI_COMPRESS === false ? f : await shrinkImage(f);
          send({ type: 'image', mediaId: await put(blob), text: '' });
        } else {
          send({ type: 'file', mediaId: await put(f), name: f.name, size: f.size, mime: f.type || '', text: f.name });
        }
      } catch (e) { alert('फाइल जोडता आली नाही.'); }
    }
  };

  window.attachLocation = () => {
    if (!navigator.geolocation) { alert('या फोनमध्ये लोकेशनची सोय नाही.'); return; }
    window.closeAttachSheet();
    navigator.geolocation.getCurrentPosition(
      (p) => send({ type: 'location', lat: +p.coords.latitude.toFixed(6), lon: +p.coords.longitude.toFixed(6), text: '📍 माझं लोकेशन' }),
      (err) => alert(err && err.code === 1
        ? 'लोकेशनची परवानगी मिळाली नाही. फोनच्या Settings मध्ये टिटवीला Location परवानगी द्या.'
        : 'लोकेशन मिळालं नाही. GPS चालू आहे का ते पाहा.'),
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  window.attachContact = () => {
    const name = (prompt('संपर्काचं नाव:') || '').trim();
    if (!name) return;
    const phone = (prompt('मोबाइल नंबर:') || '').trim();
    send({ type: 'contact', name, phone, text: '👤 ' + name });
  };

  // ---------- मेसेजमध्ये दाखवणे ----------
  window.titviMsgMedia = (m) => {
    if (!m || !m.type) return '';
    if (m.type === 'image') return `<img class="msg-photo" data-media="${esc(m.mediaId)}" alt="फोटो" onclick="event.stopPropagation();window.openMediaFull('${esc(m.mediaId)}')" />`;
    if (m.type === 'file') return `
      <a class="msg-file" data-media-link="${esc(m.mediaId)}" data-name="${esc(m.name)}" onclick="event.stopPropagation()" href="#">
        <span class="msg-file-ic">📄</span>
        <span style="min-width:0;"><b>${esc(m.name)}</b><small>${sizeText(m.size || 0)} • उघडा</small></span>
      </a>`;
    if (m.type === 'location') {
      const q = `${m.lat},${m.lon}`;
      return `
        <a class="msg-loc" href="https://www.google.com/maps?q=${encodeURIComponent(q)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">
          <span class="msg-loc-map">📍</span>
          <span><b>लोकेशन</b><small>${esc(q)} • नकाशावर उघडा</small></span>
        </a>`;
    }
    if (m.type === 'contact') return `
      <a class="msg-file" href="tel:${esc(m.phone)}" onclick="event.stopPropagation()">
        <span class="msg-file-ic">👤</span>
        <span style="min-width:0;"><b>${esc(m.name)}</b><small>${esc(m.phone || '')} • कॉल करा</small></span>
      </a>`;
    return '';
  };

  // फोटो/फाइल्स स्क्रीनवर आल्यावर लोड करा
  async function hydrate(root) {
    root.querySelectorAll('img[data-media]:not([src])').forEach(async (img) => {
      const u = await url(img.dataset.media);
      if (u) img.src = u; else img.alt = 'फोटो सापडला नाही';
    });
    root.querySelectorAll('a[data-media-link]:not([data-ready])').forEach(async (a) => {
      a.dataset.ready = '1';
      const u = await url(a.dataset.mediaLink);
      if (u) { a.href = u; a.download = a.dataset.name || 'file'; }
    });
  }
  window.openMediaFull = async (id) => {
    const u = await url(id);
    if (!u) return;
    const v = document.createElement('div');
    v.className = 'media-full';
    v.innerHTML = `<img src="${u}" alt="" /><button aria-label="बंद">✕</button>`;
    v.onclick = () => v.remove();
    document.body.appendChild(v);
  };

  document.addEventListener('DOMContentLoaded', () => {
    const view = document.getElementById('mainView');
    if (view) new MutationObserver(() => hydrate(view)).observe(view, { childList: true, subtree: true });
  });
})();

// ---------- कीबोर्ड उघडल्यावर टायपिंग बार कीबोर्डच्या वर ----------
(function () {
  const vv = window.visualViewport;
  function fit() {
    const h = vv ? vv.height : window.innerHeight;
    document.body.style.height = h + 'px';
    const kbOpen = window.screen && (window.screen.height - h > 200);
    document.body.classList.toggle('kb-open', !!kbOpen && document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName));
    if (vv) window.scrollTo(0, 0);
  }
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  window.addEventListener('resize', fit);
  document.addEventListener('focusin', (e) => {
    if (!/INPUT|TEXTAREA/.test(e.target.tagName)) return;
    setTimeout(() => {
      fit();
      const view = document.getElementById('mainView');
      if (view && (e.target.id === 'chatMsgInput' || e.target.id === 'groupMsgInput')) view.scrollTop = view.scrollHeight;
      e.target.scrollIntoView({ block: 'nearest' });
    }, 350);
  });
  document.addEventListener('focusout', () => setTimeout(fit, 200));
  document.addEventListener('DOMContentLoaded', fit);
})();

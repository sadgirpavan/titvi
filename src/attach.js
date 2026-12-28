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
  async function get(id) {
    const d = await db();
    return new Promise((res) => { const q = d.transaction('files').objectStore('files').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); });
  }
  async function del(id) {
    const d = await db();
    if (urlCache.has(id)) { try { URL.revokeObjectURL(urlCache.get(id)); } catch (e) {} urlCache.delete(id); }
    return new Promise((res) => { const tx = d.transaction('files', 'readwrite'); tx.objectStore('files').delete(id); tx.oncomplete = () => res(true); tx.onerror = () => res(false); });
  }
  window.TitviMedia = { put, url, get, del };
  window.titviMsgPreview = (m) => {
    if (!m) return '';
    if (m.type === 'image') return '📷 फोटो';
    if (m.type === 'file') return '📄 ' + (m.name || 'फाइल');
    if (m.type === 'voice') return '🎤 आवाजाचा मेसेज';
    if (m.type === 'location') return '📍 लोकेशन';
    if (m.type === 'contact') return '👤 ' + (m.name || 'संपर्क');
    return m.text || '';
  };
  window.onTitviAttach = (t, payload) => {
    if (t === 'ai') window.addAiAttachment && window.addAiAttachment(payload);
    else if (t === 'group') window.addGroupAttachment && window.addGroupAttachment(payload);
    else window.addChatAttachment && window.addChatAttachment(payload);
  };

  // मोठा फोटो लहान करा (जागा वाचवायला)
  async function shrinkImage(file, max = 1280) {
    try {
      if (window.createImageBitmap) {
        const bmp = await createImageBitmap(file, { resizeQuality: 'medium' });
        const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
        const c = document.createElement('canvas');
        c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
        c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
        if (bmp.close) bmp.close();
        return await new Promise((r) => c.toBlob((b) => r(b || file), 'image/jpeg', 0.85));
      }
    } catch (e) { /* नेहमीच्या पद्धतीकडे जा */ }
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
  const IC = {
    photo: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    location: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    audio: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    contact: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/>'
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
  function tile(k, label, hint, inner) {
    return `<label class="att-tile att-${k}"><span class="att-ic">${svg(k)}</span><b>${label}</b><small>${hint}</small>${inner}</label>`;
  }
  function sheetBody() {
    const ai = target === 'ai';
    return `
      <div class="att-handle"></div>
      <div class="att-head"><b>${ai ? 'AI ला पाठवा' : 'शेअर करा'}</b><button type="button" class="att-x" onclick="window.closeAttachSheet()" aria-label="बंद">✕</button></div>
      <div class="att-grid">
        ${tile('photo', 'फोटो', 'गॅलरीतून', `<input type="file" accept="image/*" ${ai ? '' : 'multiple'} onchange="window.attachPicked(this,'image')" hidden />`)}
        ${tile('camera', 'कॅमेरा', 'आत्ता फोटो काढा', `<input type="file" accept="image/*" capture="environment" onchange="window.attachPicked(this,'image')" hidden />`)}
        ${tile('file', 'फाइल', 'PDF, डॉक्स, इतर', `<input type="file" ${ai ? '' : 'multiple'} onchange="window.attachPicked(this,'file')" hidden />`)}
        ${ai ? '' : `
        ${tile('location', 'लोकेशन', 'आत्ताची जागा', `<button type="button" hidden></button>`).replace('<label class="att-tile att-location"', '<label class="att-tile att-location" onclick="event.preventDefault();window.attachLocation()"')}
        ${tile('audio', 'ऑडिओ', 'गाणी, रेकॉर्डिंग', `<input type="file" accept="audio/*" onchange="window.attachPicked(this,'file')" hidden />`)}
        ${tile('contact', 'संपर्क', 'नाव व नंबर', '').replace('<label class="att-tile att-contact"', '<label class="att-tile att-contact" onclick="event.preventDefault();window.attachContact()"')}`}
      </div>
      ${ai ? '<div class="att-note">AI फोटो आणि फाइल पाहून उत्तर देईल</div>' : ''}`;
  }
  window.openAttachSheet = (t) => {
    target = t;
    let s = document.getElementById('attachSheet');
    if (!s) {
      s = document.createElement('div');
      s.id = 'attachSheet';
      s.innerHTML = `<div class="attach-backdrop" onclick="window.closeAttachSheet()"></div><div class="attach-panel att-panel"></div>`;
      document.body.appendChild(s);
    }
    s.querySelector('.attach-panel').innerHTML = sheetBody();
    requestAnimationFrame(() => s.classList.add('open'));
  };
  window.closeAttachSheet = () => document.getElementById('attachSheet')?.classList.remove('open');

  function send(payload) {
    window.closeAttachSheet();
    if (typeof window.onTitviAttach === 'function') window.onTitviAttach(target, payload);
  }

  // फोटो पाठवण्याआधी पाहणे: कॅप्शन लिहा, रद्द करा किंवा पाठवा. पाठवला तर {text}, रद्द केला तर null
  async function photoPreview(src) {
    let s = document.getElementById('photoPrev');
    if (!s) { s = document.createElement('div'); s.id = 'photoPrev'; document.body.appendChild(s); }
    return new Promise((resolve) => {
      const done = (ok) => {
        const cap = ok ? (s.querySelector('#ppCap').value || '').trim() : '';
        s.classList.remove('open'); s.innerHTML = '';
        resolve(ok ? { text: cap } : null);
      };
      s.innerHTML = `
        <div class="pp-bar"><button type="button" class="pp-btn pp-cancel">रद्द करा</button><b>फोटो पाठवा</b><span class="pp-sp"></span></div>
        <div class="pp-img"><img alt="फोटो" /></div>
        <form class="pp-form" autocomplete="off"><input id="ppCap" placeholder="कॅप्शन लिहा (ऐच्छिक)" maxlength="500" /><button type="submit" class="pp-btn pp-send">पाठवा</button></form>`;
      s.querySelector('.pp-img img').src = src || '';
      s.querySelector('.pp-cancel').onclick = () => done(false);
      s.querySelector('form').onsubmit = (e) => { e.preventDefault(); done(true); };
      s.classList.add('open');
      window.titviPhotoPrevOpen = () => done(false);
    });
  }

  window.attachPicked = async (input, kind) => {
    const files = Array.from(input.files || []);
    input.value = '';
    for (const f of files) {
      if (f.size > MAX_FILE) { alert(`"${f.name}" खूप मोठी आहे (२५ MB पेक्षा जास्त).`); continue; }
      try {
        if (kind === 'image' && f.type.startsWith('image/')) {
          // पूर्वावलोकन लगेच दाखवा (मूळ फाइलवरून); लहान करणे व साठवणे फक्त 'पाठवा' नंतर
          const pvUrl = URL.createObjectURL(f);
          window.closeAttachSheet();
          const ok = await photoPreview(pvUrl);
          try { URL.revokeObjectURL(pvUrl); } catch (e) {}
          if (!ok) continue;
          const blob = window.TITVI_COMPRESS === false ? f : await shrinkImage(f);
          const mediaId = await put(blob);
          send({ type: 'image', mediaId, text: ok.text });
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
    const panel = document.querySelector('#attachSheet .attach-panel');
    if (!panel) return;
    panel.innerHTML = `
      <div class="att-handle"></div>
      <div class="att-head"><button type="button" class="att-x" onclick="window.openAttachSheet(target_)" aria-label="मागे">←</button><b>संपर्क पाठवा</b><span style="width:34px"></span></div>
      <div class="att-form">
        <label>नाव</label><input id="attCName" placeholder="उदा. राहुल देशमुख" maxlength="40" />
        <label>मोबाइल नंबर</label><input id="attCPhone" type="tel" inputmode="tel" placeholder="उदा. 98xxxxxxxx" maxlength="15" />
        <button type="button" class="att-send" onclick="window.attachContactSend()">पाठवा</button>
      </div>`.replace('target_', "'" + target + "'");
    setTimeout(() => document.getElementById('attCName')?.focus(), 60);
  };
  window.attachContactSend = () => {
    const name = (document.getElementById('attCName')?.value || '').trim();
    const phone = (document.getElementById('attCPhone')?.value || '').replace(/[^0-9+]/g, '');
    if (!name) { alert('नाव लिहा'); return; }
    if (phone.replace('+', '').length < 6) { alert('बरोबर मोबाइल नंबर लिहा'); return; }
    send({ type: 'contact', name, phone, text: '👤 ' + name });
  };

  // ---------- मेसेजमध्ये दाखवणे ----------
  window.titviMsgMedia = (m) => {
    if (!m || !m.type) return '';
    if ((m.type === 'image' || m.type === 'file' || m.type === 'voice') && !m.mediaId) return `<div class="cd-dl">${m.lost ? 'ही फाइल आता सर्व्हरवर नाही' : (m.type === 'image' ? 'फोटो येतोय…' : m.type === 'voice' ? 'आवाज येतोय…' : esc(m.name) + ' येतेय…')}</div>`;
    if (m.type === 'voice') return `<div class="cd-aud" onclick="event.stopPropagation()"><audio controls preload="metadata" data-maud="${esc(m.mediaId)}"></audio><small>🎤 ${Math.floor((m.dur || 0) / 60)}:${String((m.dur || 0) % 60).padStart(2, '0')}</small></div>`;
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
      if (u) {
        img.src = u;
        // फोटो नंतर लोड होतो, तेव्हा उंची बदलते: चॅट खालीच असेल तर शेवटचा मेसेज पुन्हा खाली न्या
        img.addEventListener('load', () => {
          const v = document.getElementById('mainView');
          if (v && document.getElementById('chatMsgInput') && v.scrollHeight - v.scrollTop - v.clientHeight < 600) v.scrollTop = v.scrollHeight;
        }, { once: true });
      } else img.alt = 'फोटो सापडला नाही';
    });
    root.querySelectorAll('audio[data-maud]:not([src])').forEach(async (a) => { const u = await url(a.dataset.maud); if (u && !a.src) a.src = u; });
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
    const typing = !!(document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName));
    const kbOpen = !!(window.screen && (window.screen.height - h > 200)) && typing;
    // कीबोर्ड उघडलेला नसेल तर जुनी उंची ठेवू नका (फोटो पिकरनंतर बार मधेच अडकत होता); CSS ची पूर्ण उंची वापरा
    if (kbOpen) document.body.style.height = h + 'px';
    else document.body.style.height = '';
    document.body.classList.toggle('kb-open', kbOpen);
    if (vv) window.scrollTo(0, 0);
  }
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  window.addEventListener('resize', fit);
  window.addEventListener('pageshow', () => setTimeout(fit, 300));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(fit, 300); });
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

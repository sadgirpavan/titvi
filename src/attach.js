// टिटवी — चॅटमध्ये 📎 जोडणी: फोटो, कॅमेरा, फाइल, लोकेशन
// फोटो/फाइल्स फोनमध्येच (IndexedDB) साठवल्या जातात; मेसेजमध्ये फक्त त्यांचा id.
(function () {
  const DB = 'titvi_media_v1';
  const MAX_FILE = 25 * 1024 * 1024, MAX_VID = 100 * 1024 * 1024; // २५ MB, व्हिडिओ १०० MB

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
    if (blob.size < 4194304) urlCache.set(id, URL.createObjectURL(blob)); // लगेच दाखवता यावा म्हणून
    return id;
  }
  const isVid = (m) => m.type === 'file' && /^video\//.test(m.mime || '');
  const urlCache = new Map();
  const peek = (id) => urlCache.get(id) || '';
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
  window.TitviMedia = { put, url, get, del, peek };
  window.titviMsgPreview = (m) => {
    if (!m) return '';
    if (m.type === 'image') return '📷 फोटो';
    if (isVid(m)) return '🎬 व्हिडिओ';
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
        const w = c.width, h = c.height; return await new Promise((r) => c.toBlob((b) => { if (b) { b.tw = w; b.th = h; } r(b || file); }, 'image/jpeg', 0.85));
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

  // ---------- टायपिंग पट्टी (टिटवीची स्वतःची): वर मजकूर, खाली चित्रांची गोल बटणं ----------
  const barBtn = ([fn, ic, l, k]) => `<button type="button" class="cb-t t${k}" onclick="${fn}" aria-label="${l}"><img src="./img/ed/${ic}.svg" alt=""></button>`;
  window.titviBar = (o) => `<div class="cb-card"><textarea id="${o.id}" rows="1" autocomplete="off" placeholder="${o.ph}" aria-label="${o.ph}" oninput="window.titviBarFit(this);${o.input || ''}"></textarea><div class="cb-row">${o.tools.map(barBtn).join('')}<span class="cb-sp"></span>${(o.right || []).map(barBtn).join('')}<button type="submit" class="cb-send" aria-label="${o.send}"><img src="./img/ed/c_send.svg" alt=""></button></div></div>`;
  // मजकूर वाढेल तशी पट्टी ५ ओळींपर्यंत वाढते; शेवटचा मेसेज तिच्या मागे लपत नाही
  window.titviBarFit = (t) => {
    if (!t || !t.closest) return; const c = t.closest('.cbar'); if (!c) return; t.style.height = 'auto'; t.style.height = Math.min(124, t.scrollHeight) + 'px'; t.style.overflowY = t.scrollHeight > 124 ? 'auto' : 'hidden'; c.classList.toggle('has', !!t.value.trim());
    const v = document.getElementById('mainView'), h = c.offsetHeight; if (!v) return; const low = v.scrollHeight - v.scrollTop - v.clientHeight < 60; const p = h - 2 + 'px'; if (v.style.getPropertyValue('--cbh') !== p) { v.style.setProperty('--cbh', p); if (low) v.scrollTop = v.scrollHeight; }
  };
  // संगणकावर Enter = पाठवा, Shift+Enter = नवीन ओळ. फोनवर Enter = नवीन ओळ.
  document.addEventListener('keydown', (e) => { if (e.key !== 'Enter' || e.shiftKey || e.isComposing || !e.target.closest || !e.target.closest('.cbar textarea') || !matchMedia('(hover: hover) and (pointer: fine)').matches) return; e.preventDefault(); e.target.form.requestSubmit(); });
  // स्टारमधून निवड: कॅमेरा, फोटो, व्हिडिओ, शूट, फाइल, ऑडिओ
  let pickEl = null; const ACC = { photo: 'image/*', camera: 'image/*', video: 'video/*', shoot: 'video/*', audio: 'audio/*' };
  window.titviPick = (k) => { const i = pickEl = document.createElement('input'); i.type = 'file'; if (ACC[k]) i.accept = ACC[k]; if (k === 'camera' || k === 'shoot') i.setAttribute('capture', 'environment'); else if (target !== 'ai' && (k === 'photo' || k === 'file')) i.multiple = true; i.onchange = () => { pickEl = null; window.attachPicked(i, ACC[k] === 'image/*' ? 'image' : ACC[k] === 'video/*' ? 'video' : 'file'); }; window.closeAttachSheet(); i.click(); };

  // ---------- 📎 मेन्यू ----------
  let target = null; // 'chat' | 'group'
  const TILES = [['camera', 'c_cam', 'कॅमेरा'], ['photo', 'c_photo', 'फोटो'], ['video', 'c_vid', 'व्हिडिओ'], ['shoot', 'c_shoot', 'शूट करा'], ['file', 'c_file', 'फाइल'], ['location', 'c_loc', 'लोकेशन'], ['audio', 'music', 'ऑडिओ'], ['contact', 'c_contact', 'संपर्क']];
  const sheetBody = () => `<div class="sm-grid${target === 'ai' ? ' three' : ''}">${TILES.filter((t) => target !== 'ai' || ['camera', 'photo', 'file'].includes(t[0])).map(([k, ic, l], i) => `<button type="button" class="sm-t sm-${k}" style="--i:${i}" onclick="${k === 'location' ? 'window.attachLocation()' : k === 'contact' ? 'window.attachContact()' : `window.titviPick('${k}')`}"><span><img src="./img/ed/${ic}.svg" alt=""></span><b>${l}</b></button>`).join('')}</div>`;
  window.openAttachSheet = (t) => {
    target = t;
    let s = document.getElementById('attachSheet');
    if (!s) {
      s = document.createElement('div');
      s.id = 'attachSheet';
      s.innerHTML = `<div class="attach-backdrop" onclick="window.closeAttachSheet()"></div><div class="attach-panel att-panel"></div>`;
      document.body.appendChild(s);
    }
    const p = s.querySelector('.attach-panel'), bar = document.querySelector('#mainView .cb-card'), ta = document.querySelector('.cbar textarea');
    if (ta && document.activeElement === ta) ta.blur(); // कीबोर्ड बंद, मेनू पट्टीच्या वर
    p.classList.remove('form'); p.innerHTML = sheetBody(); p.style.setProperty('--bh', (bar ? bar.offsetHeight : 0) + 'px');
    requestAnimationFrame(() => { s.classList.add('open'); document.body.classList.add('star-on'); });
  };
  window.closeAttachSheet = () => { document.getElementById('attachSheet')?.classList.remove('open'); document.body.classList.remove('star-on'); };

  function send(payload) {
    window.closeAttachSheet();
    if (typeof window.onTitviAttach === 'function') window.onTitviAttach(target, payload);
  }

  // फोटो पाठवण्याआधी पाहणे: कॅप्शन लिहा, रद्द करा किंवा पाठवा. पाठवला तर {text}, रद्द केला तर null
  async function photoPreview(src, vid, big) {
    let s = document.getElementById('photoPrev');
    if (!s) { s = document.createElement('div'); s.id = 'photoPrev'; document.body.appendChild(s); }
    return new Promise((resolve) => {
      const done = (ok) => {
        const cap = ok ? (s.querySelector('#ppCap').value || '').trim() : '';
        const v = s.querySelector('video'), z = v ? { w: v.videoWidth, h: v.videoHeight, dur: isFinite(v.duration) ? Math.round(v.duration) : 0 } : {};
        s.classList.remove('open'); s.innerHTML = '';
        resolve(ok ? Object.assign({ text: cap }, z) : null);
      };
      s.innerHTML = `
        <div class="pp-bar"><button type="button" class="pp-btn pp-cancel">रद्द करा</button><b>${vid ? 'व्हिडिओ पाठवा' : 'फोटो पाठवा'}</b><span class="pp-sp"></span></div>
        <div class="pp-img">${vid ? '<video controls playsinline preload="metadata"></video>' : '<img alt="फोटो" />'}</div><div class="pp-note" hidden>व्हिडिओ मोठा आहे. मित्राला सुरुवातीची ९० सेकंद दिसतील.</div>
        <form class="pp-form" autocomplete="off"><input id="ppCap" placeholder="कॅप्शन लिहा (ऐच्छिक)" maxlength="500" /><button type="submit" class="pp-btn pp-send">पाठवा</button></form>`;
      const md = s.querySelector('.pp-img img, .pp-img video'); if (vid && big) md.onloadedmetadata = () => { if (md.duration > 91) s.querySelector('.pp-note').hidden = false; };
      md.src = (src || '') + (vid ? '#t=0.1' : '');
      s.querySelector('.pp-cancel').onclick = () => done(false);
      s.querySelector('form').onsubmit = (e) => { e.preventDefault(); done(true); };
      s.classList.add('open');
      window.titviPhotoPrevOpen = () => done(false);
    });
  }

  window.attachPicked = async (input, kind) => {
    const files = Array.from(input.files || []);
    input.value = '';
    for (let f of files) {
      const vid = target !== 'ai' && (kind === 'video' || /^video\//.test(f.type));
      if (f.size > (vid ? MAX_VID : MAX_FILE)) { alert(vid ? 'व्हिडिओ खूप मोठा आहे (१०० MB पेक्षा जास्त). लहान व्हिडिओ निवडा.' : `"${f.name}" खूप मोठी आहे (२५ MB पेक्षा जास्त).`); continue; }
      try {
        if (kind === 'image' && f.type.startsWith('image/')) {
          // पूर्वावलोकन लगेच दाखवा (मूळ फाइलवरून); लहान करणे व साठवणे फक्त 'पाठवा' नंतर
          const pvUrl = URL.createObjectURL(f);
          window.closeAttachSheet();
          const ready = window.TITVI_COMPRESS === false ? Promise.resolve(f) : shrinkImage(f); // कॅप्शन लिहीपर्यंत फोटो तयार होतो
          const ok = await photoPreview(pvUrl);
          try { URL.revokeObjectURL(pvUrl); } catch (e) {}
          if (!ok) continue;
          const slow = setTimeout(() => { window.titviToast ? window.titviToast('फोटो पाठवत आहे…') : 0; }, 500);
          let blob, mediaId; try { blob = await ready; mediaId = await put(blob); } finally { clearTimeout(slow); }
          send(Object.assign({ type: 'image', mediaId, text: ok.text }, blob.tw ? { w: blob.tw, h: blob.th } : {}));
        } else if (vid) {
          const name = f.name || 'video.mp4', mime = /^video\//.test(f.type) ? f.type : 'video/mp4'; if (f.type !== mime) f = new Blob([f], { type: mime });
          const u = URL.createObjectURL(f), cur = window.titviChatsApi && window.titviChatsApi.cur && window.titviChatsApi.cur(); window.closeAttachSheet();
          const ok = await photoPreview(u, 1, !!(cur && cur.cloud) && f.size > 6291456); try { URL.revokeObjectURL(u); } catch (e) {}
          if (!ok) continue;
          send(Object.assign({ type: 'file', mediaId: await put(f), name, size: f.size, mime }, ok));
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
    panel.classList.add('form'); panel.innerHTML = `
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
    if ((m.type === 'image' || m.type === 'file' || m.type === 'voice') && !m.mediaId) return `<div class="cd-dl">${m.lost ? 'ही फाइल आता सर्व्हरवर नाही' : (m.type === 'image' ? 'फोटो येतोय…' : isVid(m) ? 'व्हिडिओ येतोय…' : m.type === 'voice' ? 'आवाज येतोय…' : esc(m.name) + ' येतेय…')}</div>`;
    if (m.type === 'voice') return `<div class="cd-aud" onclick="event.stopPropagation()"><audio controls preload="metadata" data-maud="${esc(m.mediaId)}"></audio><small>🎤 ${Math.floor((m.dur || 0) / 60)}:${String((m.dur || 0) % 60).padStart(2, '0')}</small></div>`;
    if (m.type === 'image') return `<img class="msg-photo" data-media="${esc(m.mediaId)}"${peek(m.mediaId) ? ` src="${peek(m.mediaId)}"` : ''}${+m.w > 0 && +m.h > 0 ? ` style="aspect-ratio:${+m.w}/${+m.h}"` : ''} alt="फोटो" onclick="event.stopPropagation();window.openMediaFull('${esc(m.mediaId)}')" />`;
    if (isVid(m)) return `<div class="msg-vid" role="button" aria-label="व्हिडिओ पाहा" onclick="event.stopPropagation();window.openMediaFull('${esc(m.mediaId)}',1)"${+m.w > 0 && +m.h > 0 ? ` style="aspect-ratio:${+m.w}/${+m.h}"` : ''}><video muted playsinline preload="metadata" data-mvid="${esc(m.mediaId)}"${peek(m.mediaId) ? ` src="${peek(m.mediaId)}#t=0.1"` : ''}></video><i></i>${+m.dur > 0 ? `<small>${Math.floor(m.dur / 60)}:${String(Math.floor(m.dur % 60)).padStart(2, '0')}</small>` : ''}</div>`;
    if (m.type === 'file') return `
      <a class="msg-file" data-media-link="${esc(m.mediaId)}" data-name="${esc(m.name)}" onclick="event.stopPropagation()" href="#">
        <span class="msg-file-ic">📄</span>
        <span style="min-width:0;"><b data-notr>${esc(m.name)}</b><small>${sizeText(m.size || 0)} • उघडा</small></span>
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
        <span style="min-width:0;"><b data-notr>${esc(m.name)}</b><small>${esc(m.phone || '')} • कॉल करा</small></span>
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
      } else { img.alt = 'फोटो सापडला नाही'; img.classList.add('gone'); }
    });
    root.querySelectorAll('video[data-mvid]:not([src])').forEach(async (a) => { const u = await url(a.dataset.mvid); if (u && !a.src) a.src = u + '#t=0.1'; });
    root.querySelectorAll('audio[data-maud]:not([src])').forEach(async (a) => { const u = await url(a.dataset.maud); if (u && !a.src) a.src = u; });
    root.querySelectorAll('a[data-media-link]:not([data-ready])').forEach(async (a) => {
      a.dataset.ready = '1';
      const u = await url(a.dataset.mediaLink);
      if (u) { a.href = u; a.download = a.dataset.name || 'file'; }
    });
  }
  window.titviHydrate = hydrate;
  window.openMediaFull = async (id, vid) => {
    const u = await url(id);
    if (!u) return;
    document.querySelector('.media-full')?.remove(); const v = document.createElement('div');
    v.className = 'media-full';
    if (vid) { v.innerHTML = `<video src="${u}" controls autoplay playsinline></video><button aria-label="बंद">✕</button>`; document.body.appendChild(v); v.querySelector('button').onclick = () => v.remove(); return; }
    v.innerHTML = `<img src="${u}" alt="" draggable="false" /><button aria-label="बंद">✕</button>`;
    document.body.appendChild(v); zoomable(v, v.querySelector('img')); v.querySelector('button').onclick = () => v.remove();
  };
  // पूर्ण फोटो: दोन बोटांनी झूम, दोनदा टॅप = मोठा/मूळ, झूम असताना सरकवा, खाली ओढलं किंवा एकदा टॅप = बंद
  function zoomable(v, im) {
    let z = 1, x = 0, y = 0, g = null, tap = 0, tm = 0; const P = new Map();
    const put2 = (an) => { im.style.transition = an ? 'transform .18s' : 'none'; im.style.transform = `translate(${x}px,${y}px) scale(${z})`; };
    const lim = () => { const mx = Math.max(0, (im.clientWidth * z - v.clientWidth) / 2), my = Math.max(0, (im.clientHeight * z - v.clientHeight) / 2); x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y)); };
    const start = () => { const p = [...P.values()]; g = p.length > 1 ? { d: Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) || 1, c: [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2], z, x, y, two: 1, mv: 1 } : p.length ? { c: p[0].slice(), x, y, mv: (g && g.mv) || 0 } : null; };
    v.addEventListener('touchstart', (e) => { if (!e.target.closest('button')) e.preventDefault(); }, { passive: false });
    v.onpointerdown = (e) => { if (e.target.closest('button')) return; e.preventDefault(); try { v.setPointerCapture(e.pointerId); } catch (q) {} P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) g = null; start(); };
    v.onpointermove = (e) => { if (!P.has(e.pointerId) || !g) return; P.set(e.pointerId, [e.clientX, e.clientY]); const p = [...P.values()], ox = v.clientWidth / 2, oy = v.clientHeight / 2; if (g.two && p.length > 1) { const c = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2]; z = Math.max(0.8, Math.min(6, g.z * Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / g.d)); const k = z / g.z; x = c[0] - ox - (g.c[0] - ox - g.x) * k; y = c[1] - oy - (g.c[1] - oy - g.y) * k; put2(); return; } const dx = p[0][0] - g.c[0], dy = p[0][1] - g.c[1]; if (!g.mv && Math.hypot(dx, dy) < 8) return; g.mv = 1; if (z > 1.02) { x = g.x + dx; y = g.y + dy; lim(); put2(); } else { y = Math.max(0, dy); v.style.background = `rgba(0,0,0,${Math.max(0.35, 1 - y / 500)})`; put2(); } };
    const up = (e) => { if (!P.delete(e.pointerId)) return; const m = g && g.mv; if (P.size) { start(); return; } g = null; if (z <= 1.02) { if (y > 90 && m) { y = v.clientHeight; put2(1); v.style.transition = 'opacity .18s'; v.style.opacity = 0; v.style.pointerEvents = 'none'; setTimeout(() => v.remove(), 190); return; } z = 1; x = y = 0; v.style.background = ''; put2(1); } else { lim(); put2(1); } if (m || e.type !== 'pointerup') return; const t = Date.now(); if (t - tap < 300) { clearTimeout(tm); tap = 0; if (z > 1) { z = 1; x = y = 0; } else { z = 2.6; x = -(e.clientX - v.clientWidth / 2) * 1.6; y = -(e.clientY - v.clientHeight / 2) * 1.6; lim(); } put2(1); } else { tap = t; if (z === 1) tm = setTimeout(() => v.remove(), 310); } };
    v.onpointerup = up; v.onpointercancel = up;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const view = document.getElementById('mainView');
    if (view) new MutationObserver(() => { hydrate(view); const t = view.querySelector('.cbar textarea'); if (t && !t._fit) { t._fit = 1; window.titviBarFit(t); } }).observe(view, { childList: true, subtree: true });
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

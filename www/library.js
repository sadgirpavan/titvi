// टिटवी Library — पुस्तकं
// 📱 माझी पुस्तकं: फोनमधली PDF जोडा, ॲपमध्येच वाचा (शेवटचं पान लक्षात राहतं)
// 📚 अभ्यास: इयत्ता / विषय / स्पर्धा परीक्षा प्रमाणे गट
// 🌐 मोफत पुस्तकं: Project Gutenberg (Gutendex) — कायदेशीर मोफत पुस्तकं
// 💬 मित्रांना पाठवा: कोणतंही पुस्तक चॅटमध्ये पाठवा
(function () {
  const KEY = 'titvi_library_v1';
  const CATS = ['सामान्य', 'इयत्ता १-१०', 'इयत्ता ११-१२', 'कॉलेज', 'स्पर्धा परीक्षा', 'कथा / कादंबरी', 'नोट्स'];
  const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';

  let books = [];
  try { books = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  let tab = 'mine';      // mine | study | free
  let studyCat = CATS[1];
  let freeQuery = '';
  let freeList = [];
  let freeLoading = false;
  let freeErr = '';
  let reader = null;     // {book, pdf, page}

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(books)); } catch (e) {} };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sizeText = (n) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';

  // ---------- पुस्तक जोडा ----------
  window.libAdd = async (input) => {
    const files = Array.from(input.files || []);
    input.value = '';
    if (!files.length) return;
    const cat = tab === 'study' ? studyCat : 'सामान्य';
    for (const f of files) {
      if (f.size > 60 * 1024 * 1024) { alert(`"${f.name}" खूप मोठं आहे (६० MB पेक्षा जास्त).`); continue; }
      try {
        const mediaId = await window.TitviMedia.put(f);
        books.unshift({ id: 'b_' + Date.now() + Math.random().toString(36).slice(2, 5), title: f.name.replace(/\.[^.]+$/, ''), name: f.name, mime: f.type || '', size: f.size, mediaId, cat, page: 1, pages: 0, added: Date.now() });
      } catch (e) { alert('पुस्तक साठवता आलं नाही.'); }
    }
    save();
    render();
  };
  window.libDelete = (id, ev) => {
    ev && ev.stopPropagation();
    if (!confirm('हे पुस्तक Library मधून काढायचं?')) return;
    books = books.filter((b) => b.id !== id);
    save(); render();
  };
  window.libShare = (id, ev) => {
    ev && ev.stopPropagation();
    const b = books.find((x) => x.id === id);
    if (!b) return;
    const list = (window.titviChatList && window.titviChatList()) || [];
    if (!list.length) { alert('अजून कोणतीही चॅट नाही.'); return; }
    const pick = prompt('कोणाला पाठवायचं? नंबर लिहा:\n' + list.map((c, i) => `${i + 1}. ${c.name}`).join('\n'));
    const c = list[(parseInt(pick, 10) || 0) - 1];
    if (!c) return;
    window.addChatAttachmentTo && window.addChatAttachmentTo(c.id, { type: 'file', mediaId: b.mediaId, name: b.name, size: b.size, mime: b.mime, text: b.name });
    alert(`📚 "${b.title}" ${c.name} यांना पाठवलं.`);
  };

  // ---------- PDF वाचक ----------
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = PDFJS + 'pdf.min.js';
      s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; res(window.pdfjsLib); };
      s.onerror = () => rej(new Error('pdfjs'));
      document.head.appendChild(s);
    });
  }
  window.libOpen = async (id) => {
    const b = books.find((x) => x.id === id);
    if (!b) return;
    const url = await window.TitviMedia.url(b.mediaId);
    if (!url) { alert('हे पुस्तक फोनमध्ये सापडलं नाही.'); return; }
    const isPdf = /pdf/i.test(b.mime) || /\.pdf$/i.test(b.name);
    if (!isPdf) { // PDF नसेल तर (txt/epub...) फोनच्या ॲपमध्ये उघडा
      const a = document.createElement('a'); a.href = url; a.download = b.name; a.click();
      return;
    }
    reader = { book: b, pdf: null, page: b.page || 1, loading: true, err: '' };
    renderReader();
    try {
      const lib = await loadPdfJs();
      const buf = await (await fetch(url)).arrayBuffer();
      reader.pdf = await lib.getDocument({ data: buf }).promise;
      b.pages = reader.pdf.numPages; save();
      reader.page = Math.min(Math.max(1, reader.page), b.pages);
      reader.loading = false;
      renderReader();
    } catch (e) {
      reader.loading = false;
      reader.err = 'PDF उघडता आली नाही. पहिल्यांदा वाचताना इंटरनेट चालू ठेवा.';
      renderReader();
    }
  };
  window.libPage = (d) => {
    if (!reader || !reader.pdf) return;
    const n = reader.page + d;
    if (n < 1 || n > reader.pdf.numPages) return;
    reader.page = n; reader.book.page = n; save();
    renderReader();
  };
  window.libGoto = () => {
    if (!reader || !reader.pdf) return;
    const n = parseInt(prompt(`पान नंबर (१ ते ${reader.pdf.numPages}):`, reader.page), 10);
    if (n >= 1 && n <= reader.pdf.numPages) { reader.page = n; reader.book.page = n; save(); renderReader(); }
  };
  window.libClose = () => {
    const ext = reader && reader.external; reader = null; document.getElementById('libReader')?.remove();
    if (ext) { if (typeof window.libReturn === 'function') window.libReturn(); } else render();
  };
  // दुसऱ्या भागातून (उदा. चॅनल) PDF उघडा — लायब्ररीत जतन न करता
  window.libOpenMedia = async (mediaId, name, mime) => {
    const url = await window.TitviMedia.url(mediaId);
    if (!url) { alert('फाइल फोनमध्ये सापडली नाही.'); return; }
    if (!(/pdf/i.test(mime || '') || /\.pdf$/i.test(name || ''))) { const a = document.createElement('a'); a.href = url; a.download = name || 'file'; a.click(); return; }
    const b = { id: 'ext', name: name || 'PDF', mediaId, mime, page: 1 };
    reader = { book: b, pdf: null, page: 1, loading: true, err: '', external: true };
    renderReader();
    try {
      const lib = await loadPdfJs();
      const buf = await (await fetch(url)).arrayBuffer();
      reader.pdf = await lib.getDocument({ data: buf }).promise;
      reader.loading = false; renderReader();
    } catch (e) { reader.loading = false; reader.err = 'PDF उघडता आली नाही. पहिल्यांदा वाचताना इंटरनेट चालू ठेवा.'; renderReader(); }
  };

  async function renderReader() {
    let el = document.getElementById('libReader');
    if (!el) { el = document.createElement('div'); el.id = 'libReader'; document.body.appendChild(el); }
    const r = reader;
    el.innerHTML = `
      <div class="lib-reader-top">
        <button class="lib-btn" onclick="window.libClose()" aria-label="मागे">←</button>
        <div class="lib-reader-title">${esc(r.book.title)}</div>
        <button class="lib-btn" onclick="window.libShare('${r.book.id}')" aria-label="पाठवा">📤</button>
      </div>
      <div class="lib-reader-body" id="libPageBox">
        ${r.loading ? '<div class="lib-msg">पुस्तक उघडत आहे...</div>' : r.err ? `<div class="lib-msg">${esc(r.err)}</div>` : '<canvas id="libCanvas"></canvas>'}
      </div>
      ${r.pdf ? `
      <div class="lib-reader-bar">
        <button class="lib-btn" onclick="window.libPage(-1)" ${r.page <= 1 ? 'disabled' : ''}>‹ मागे</button>
        <button class="lib-page" onclick="window.libGoto()">पान ${r.page} / ${r.pdf.numPages}</button>
        <button class="lib-btn" onclick="window.libPage(1)" ${r.page >= r.pdf.numPages ? 'disabled' : ''}>पुढे ›</button>
      </div>` : ''}`;
    if (!r.pdf) return;
    const page = await r.pdf.getPage(r.page);
    const box = document.getElementById('libPageBox');
    const canvas = document.getElementById('libCanvas');
    if (!box || !canvas) return;
    const base = page.getViewport({ scale: 1 });
    const scale = (box.clientWidth - 16) / base.width;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const vp = page.getViewport({ scale: scale * dpr });
    canvas.width = vp.width; canvas.height = vp.height;
    canvas.style.width = (vp.width / dpr) + 'px';
    await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
    box.scrollTop = 0;
  }

  // ---------- मोफत पुस्तकं (Project Gutenberg) ----------
  async function loadFree() {
    freeLoading = true; freeErr = ''; render();
    try {
      const url = 'https://gutendex.com/books/?' + (freeQuery ? 'search=' + encodeURIComponent(freeQuery) : 'sort=popular');
      const r = await fetch(url);
      const j = await r.json();
      freeList = (j.results || []).slice(0, 30).map((b) => ({
        id: b.id,
        title: b.title,
        author: (b.authors && b.authors[0] && b.authors[0].name) || '',
        cover: b.formats && b.formats['image/jpeg'],
        read: `https://www.gutenberg.org/ebooks/${b.id}.html.images`,
        lang: (b.languages || []).join(', ')
      }));
      if (!freeList.length) freeErr = 'पुस्तकं सापडली नाहीत. इंग्रजीत शोधून पाहा (उदा. Gandhi, Tagore, Panchatantra).';
    } catch (e) {
      freeErr = 'इंटरनेटवरून पुस्तकं आणता आली नाहीत. नेट चालू आहे का ते पाहा.';
    }
    freeLoading = false; render();
  }
  window.libFreeSearch = (e) => {
    e.preventDefault();
    freeQuery = (document.getElementById('libFreeBox')?.value || '').trim();
    loadFree();
  };

  // ---------- स्क्रीन ----------
  function bookRows(list) {
    if (!list.length) return '';
    return list.map((b) => {
      const pct = b.pages ? Math.round((b.page / b.pages) * 100) : 0;
      return `
        <div class="chat-row-card lib-row" onclick="window.libOpen('${b.id}')">
          <div class="lib-cover"><span>${/pdf/i.test(b.mime) || /\.pdf$/i.test(b.name) ? 'PDF' : '📄'}</span></div>
          <div class="row-main">
            <div class="row-name">${esc(b.title)}</div>
            <div class="row-last" style="font-size:12px;color:#4b5563;">${esc(b.cat)} • ${sizeText(b.size)}${b.pages ? ` • पान ${b.page}/${b.pages}` : ''}</div>
            ${b.pages ? `<div class="lib-progress"><div style="width:${pct}%"></div></div>` : ''}
          </div>
          <button class="lib-mini" onclick="window.libShare('${b.id}', event)" aria-label="पाठवा">📤</button>
          <button class="lib-mini" onclick="window.libDelete('${b.id}', event)" aria-label="काढा">🗑</button>
        </div>`;
    }).join('');
  }
  const addBtn = (label) => `
    <label class="music-add-btn lib-add">${label}
      <input type="file" accept="application/pdf,.pdf,.epub,.txt" multiple onchange="window.libAdd(this)" hidden />
    </label>`;

  function render() {
    const view = document.getElementById('mainView');
    if (!view || !view.querySelector('#libScreen')) return;
    view.querySelector('#libTabs').innerHTML = `
      <button class="pill-btn ${tab === 'mine' ? 'active' : ''}" onclick="window.libTab('mine')">📱 माझी पुस्तकं</button>
      <button class="pill-btn ${tab === 'study' ? 'active' : ''}" onclick="window.libTab('study')">📚 अभ्यास</button>
      <button class="pill-btn ${tab === 'free' ? 'active' : ''}" onclick="window.libTab('free')">🌐 मोफत</button>`;
    let html = '';
    if (tab === 'mine') {
      html = addBtn('+ फोनमधली PDF पुस्तकं जोडा') + (bookRows(books) || `<div class="shell-card lib-empty">अजून पुस्तकं नाहीत.<br>वरचं बटण दाबून फोनमधली PDF पुस्तकं निवडा.</div>`);
    } else if (tab === 'study') {
      const list = books.filter((b) => b.cat === studyCat);
      html = `<div class="lib-cats">${CATS.slice(1).map((c) => `<button class="pill-btn ${c === studyCat ? 'active' : ''}" onclick="window.libCat('${c}')">${c}</button>`).join('')}</div>`
        + addBtn(`+ "${studyCat}" मध्ये PDF जोडा`)
        + (bookRows(list) || `<div class="shell-card lib-empty">"${esc(studyCat)}" मध्ये अजून काही नाही.<br>तुमच्या नोट्स, पाठ्यपुस्तकं, प्रश्नपत्रिका PDF इथे जोडा.</div>`);
    } else {
      html = `
        <form class="search-pill-box" onsubmit="window.libFreeSearch(event)" style="margin-bottom:12px;">
          <span class="search-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>
          <input id="libFreeBox" value="${esc(freeQuery)}" placeholder="पुस्तक किंवा लेखक शोधा..." style="flex:1;min-width:0;background:none;border:none !important;outline:none;font-size:13px;padding:6px 0 !important;" />
          <button type="submit" class="pill-btn" style="padding:5px 12px !important;">शोधा</button>
        </form>
        <div class="lib-note">Project Gutenberg ची ७०,००० पेक्षा जास्त मोफत आणि कायदेशीर पुस्तकं (बहुतेक इंग्रजी, जुनी अभिजात पुस्तकं).</div>
        ${freeErr ? `<div class="shell-card" style="color:#b91c1c;font-size:13px;">${esc(freeErr)}</div>` : ''}
        ${freeLoading ? '<div class="shell-card lib-empty">पुस्तकं आणत आहे...</div>' : freeList.map((b) => `
          <a class="chat-row-card lib-row" href="${esc(b.read)}" target="_blank" rel="noopener">
            ${b.cover ? `<img class="lib-cover-img" src="${esc(b.cover)}" alt="" loading="lazy" />` : '<div class="lib-cover"><span>📖</span></div>'}
            <div class="row-main">
              <div class="row-name">${esc(b.title)}</div>
              <div class="row-last" style="font-size:12px;color:#4b5563;">${esc(b.author)}${b.lang ? ' • ' + esc(b.lang) : ''}</div>
            </div>
            <span class="music-play-ic" style="background:linear-gradient(135deg,#f59e0b,#b45309);">📖</span>
          </a>`).join('')}`;
    }
    view.querySelector('#libBody').innerHTML = html;
  }

  window.libTab = (t) => { tab = t; if (t === 'free' && !freeList.length && !freeLoading) loadFree(); render(); };
  window.libCat = (c) => { studyCat = c; render(); };

  window.renderLibraryModule = function renderLibraryModule() {
    const view = document.getElementById('mainView');
    if (!view) return;
    view.innerHTML = `
      <div id="libScreen">
        <h2 style="font-size:19px;margin-bottom:10px;">📚 Library</h2>
        <div id="libTabs" style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;"></div>
        <div id="libBody"></div>
      </div>`;
    render();
  };
})();

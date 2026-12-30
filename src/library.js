// टिटवी लायब्ररी v2 — मुख्य भाग
// होम • + जोडा (PDF, स्कॅन→PDF, फोटो/व्हिडिओ, ऑडिओ, व्हॉईस नोट, नोट, लिंक, खाजगी) • शोध (आतल्या मजकुरातही)
// पुस्तक कपाट (+ मोफत पुस्तकं) • सेव्ह केलेले • फाइल्स व मीडिया • आठवणी • स्टोरेज व सुरक्षा • PIN लॉक • शेअर
// वाचक: lib-reader.js • नोट्स/फ्लॅशकार्ड्स/फोकस: lib-study.js • ऑडिओ: lib-audio.js
(function () {
  const KEY = 'titvi_lib_v2', OLD_KEY = 'titvi_library_v1', MEM_KEY = 'titvi_status_mem_v1';
  const IMG = './img/lib/';
  const DAY = 864e5;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const U = (s) => '<span data-notr>' + esc(s) + '</span>'; // लोकांनी लिहिलेला मजकूर — भाषांतर नको
  const MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const fmtSize = (n) => !n ? '०' : n >= 1073741824 ? MR((n / 1073741824).toFixed(1)) + ' GB' : n >= 1048576 ? MR((n / 1048576).toFixed(1)) + ' MB' : MR(Math.max(1, Math.round(n / 1024))) + ' KB';
  const dayKey = (t) => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const ago = (t) => { const m = Math.round((Date.now() - t) / 6e4); if (m < 1) return 'आत्ताच'; if (m < 60) return MR(m) + ' मि.पूर्वी'; const h = Math.round(m / 60); if (h < 24) return MR(h) + ' तासांपूर्वी'; const d = Math.round(h / 24); return d === 1 ? 'काल' : d < 30 ? MR(d) + ' दिवसांपूर्वी' : new Date(t).toLocaleDateString(window.titviLoc(), { day: 'numeric', month: 'short' }); };
  const uid = (p) => (p || 'i') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // ---------- चित्रं व आयकॉन ----------
  const I = (k, s, extra) => `<img class="lb-ill" src="${IMG}${k}.webp" alt="" style="width:${s}px;height:${s}px;${extra || ''}">`;
  const P = {
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    more: '<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>', chev: '<path d="M9 6l6 6-6 6"/>',
    upr: '<path d="M7 17L17 7M9 7h8v8"/>', check: '<path d="M5 12l5 5L20 7"/>', play: '<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>', pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor" stroke="none"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>', send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', down: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', bksp: '<path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1zM12 9l6 6M18 9l-6 6"/>', cam: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    pin: '<path d="M12 17v5M9 3h6l-1 6 4 4H6l4-4z"/>', star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>'
  };
  const ic = (k, s, extra) => `<svg viewBox="0 0 24 24" width="${s || 20}" height="${s || 20}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra || ''}>${P[k] || ''}</svg>`;

  // ---------- डेटा ----------
  const CATS = [['साहित्य', 'मराठी साहित्य', 'ebook'], ['स्पर्धा', 'स्पर्धा परीक्षा', 'target'], ['शेती', 'शेतीविषयक', 'sprout'], ['आत्मचरित्र', 'आत्मचरित्र', 'note'], ['इतर', 'इतर', 'folder']];
  const catName = (c) => (CATS.find((x) => x[0] === c) || CATS[4])[1];
  function guessCat(t) {
    t = String(t || '').toLowerCase();
    if (/शेती|कृषी|पीक|खत|बियाणे|कापूस|सोयाबीन|बाजारभाव|agri|farm|crop/.test(t)) return 'शेती';
    if (/पोलीस|भरती|mpsc|upsc|तलाठी|सामान्य ज्ञान|व्याकरण|परीक्षा|सराव|प्रश्नपत्रिका|चालू घडामोडी|gk|exam|quiz|गणित|बुद्धिमत्ता/.test(t)) return 'स्पर्धा';
    if (/आत्मचरित्र|चरित्र|जीवन|biography|autobiography|शिवचरित्र/.test(t)) return 'आत्मचरित्र';
    if (/कादंबरी|कथा|कविता|साहित्य|novel|story|poem|श्यामची|पुराण|गोष्ट/.test(t)) return 'साहित्य';
    return 'इतर';
  }
  const isPdf = (it) => /pdf/i.test(it.mime || '') || /\.pdf$/i.test(it.name || '');
  const isTxt = (it) => /^text\//i.test(it.mime || '') || /\.txt$/i.test(it.name || '');
  const isImg = (it) => /^image\//i.test(it.mime || '');
  const isVid = (it) => /^video\//i.test(it.mime || '');
  const isAud = (it) => /^audio\//i.test(it.mime || '') || it.kind === 'audio';
  const DEF_SET = { goalMin: 30, goalCards: 15, lowRam: false, heatGuard: true, autoClean: 30, ttsRate: 1, mode: 'sepia', fontPx: 18, view: 'page', pinHash: '', pinQ: '', pinA: '', memLock: false, recent: [] };
  function load() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!d || typeof d !== 'object') d = {};
    d.items = d.items || []; d.notes = d.notes || []; d.cards = d.cards || []; d.log = d.log || {}; d.folders = d.folders || [];
    d.set = Object.assign({}, DEF_SET, d.set || {});
    if (!d.migrated) {
      try {
        const old = JSON.parse(localStorage.getItem(OLD_KEY) || '[]');
        old.forEach((b) => { if (b && b.mediaId && !d.items.some((x) => x.mediaId === b.mediaId)) d.items.push({ id: b.id || uid('b'), kind: 'book', title: b.title || b.name, name: b.name, mime: b.mime, size: b.size, mediaId: b.mediaId, cat: /स्पर्धा/.test(b.cat) ? 'स्पर्धा' : /कथा|कादंबरी/.test(b.cat) ? 'साहित्य' : guessCat(b.title), page: b.page || 1, pages: b.pages || 0, added: b.added || Date.now() }); });
      } catch (e) {}
      d.migrated = 1;
    }
    return d;
  }
  const D = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); return true; } catch (e) { toast('फोनमध्ये जागा कमी आहे, काही जतन झालं नाही'); return false; } };
  const byId = (id) => D.items.find((x) => x.id === id);
  function logAdd(f) { const k = dayKey(); const L = D.log[k] = D.log[k] || { min: 0, pages: 0, notes: 0, cards: 0 }; Object.keys(f).forEach((x) => { L[x] = (L[x] || 0) + f[x]; }); save(); }
  function streak() { let n = 0; for (let i = 0; i < 400; i++) { const L = D.log[dayKey(Date.now() - i * DAY)]; if (L && (L.min || L.cards || L.pages)) n++; else if (i > 0) break; } return n; }

  // ---------- स्थिती ----------
  const S = { view: 'home', stack: [], q: '', qType: 'all', qTag: '', qDate: 'any', bookCat: 'all', bookSort: 'recent', fileType: 'all', fileSort: 'date', fileGrid: false, folder: '', savedSrc: 'all', memChip: 'all', unlocked: false, lockNext: '', free: { q: '', list: [], loading: false, err: '' }, est: null, pinBuf: '', pinStage: '', pinTmp: '', lockUntil: 0, wrong: 0 };

  // ---------- मीडिया ----------
  const media = () => window.TitviMedia || { put: async () => '', url: async () => '', get: async () => null, del: async () => false };
  async function hashBlob(b) {
    try { if (!crypto.subtle || b.size > 40 * 1048576) return 'n:' + (b.name || '') + ':' + b.size; const h = await crypto.subtle.digest('SHA-256', await b.arrayBuffer()); return Array.from(new Uint8Array(h)).slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return 'n:' + b.size; }
  }
  function pickFiles(accept, opts) {
    return new Promise((res) => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = accept || ''; if (opts && opts.multiple) inp.multiple = true; if (opts && opts.capture) inp.capture = opts.capture;
      inp.onchange = () => res([...(inp.files || [])]); inp.click();
    });
  }
  // नवीन फाइल्स लायब्ररीत
  async function addFiles(files, kindHint, extra) {
    let added = 0;
    for (const f of files) {
      if (f.size > 80 * 1048576) { alert(`"${f.name}" खूप मोठी आहे (८० MB पेक्षा जास्त).`); continue; }
      if (/\.titvi\.json$/i.test(f.name)) { await importPack(f); continue; }
      const hash = await hashBlob(f);
      const dup = D.items.find((x) => x.hash === hash);
      if (dup && !(await window.titviConfirm(`"${f.name}" आधीच लायब्ररीत आहे (${dup.title}). तरी पुन्हा जोडायची?`))) continue;
      let mediaId = '';
      try { mediaId = await media().put(f); } catch (e) { alert('फाइल जतन करता आली नाही, फोनमध्ये जागा तपासा.'); continue; }
      const title = f.name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ');
      const m = { name: f.name, mime: f.type || '' };
      let kind = kindHint || 'file';
      if (kind === 'auto') kind = (isPdf(m) || isTxt(m) || /\.epub$/i.test(f.name)) ? 'book' : isAud(m) ? 'audio' : 'file';
      if (kind === 'book' && !(isPdf(m) || isTxt(m) || /\.epub$/i.test(f.name))) kind = isAud(m) ? 'audio' : 'file';
      const it = Object.assign({ id: uid('i'), kind, title, name: f.name, mime: f.type || '', size: f.size, mediaId, hash, cat: guessCat(title), added: Date.now(), page: 1, pages: 0 }, extra || {});
      if (kind === 'audio') it.audio = { sub: /ऑडिओबुक|audiobook|भाग|प्रकरण/i.test(title) ? 'audiobook' : /सराव|practice/i.test(title) ? 'practice' : 'lecture', pos: 0, dur: 0, marks: [], chapters: [] };
      D.items.unshift(it); added++;
    }
    save();
    if (added) { toast(`${MR(added)} जोडलं ✓ योग्य फोल्डरमध्ये ठेवलं`); bgWork(); }
    return added;
  }

  // ---------- PDF (pdf.js) ----------
  const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((res, rej) => { const s = document.createElement('script'); s.src = PDFJS + 'pdf.min.js'; s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; res(window.pdfjsLib); }; s.onerror = () => rej(new Error('pdfjs')); document.head.appendChild(s); });
  }
  async function openPdf(mediaId) { const lib = await loadPdfJs(); const b = await media().get(mediaId); if (!b) throw new Error('missing'); return lib.getDocument({ data: await b.arrayBuffer() }).promise; }
  async function makeCover(it, pdf) {
    if (it.cover || !isPdf(it)) return;
    try { const doc = pdf || await openPdf(it.mediaId); const pg = await doc.getPage(1); const vp0 = pg.getViewport({ scale: 1 }); const vp = pg.getViewport({ scale: 150 / vp0.width }); const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise; it.cover = c.toDataURL('image/jpeg', 0.7); if (!it.pages) it.pages = doc.numPages; save(); } catch (e) {}
  }
  async function extractText(it, pdf) {
    if (it.textId || !isPdf(it)) return;
    try {
      const doc = pdf || await openPdf(it.mediaId); const n = Math.min(doc.numPages, 400); const pages = [];
      for (let i = 1; i <= n; i++) {
        const tc = await (await doc.getPage(i)).getTextContent(); let lastY = null, out = '';
        tc.items.forEach((x) => { const y = x.transform ? Math.round(x.transform[5]) : 0; if (lastY !== null && Math.abs(y - lastY) > 4) out += '\n'; else if (out && !/\s$/.test(out)) out += ' '; out += x.str; lastY = y; });
        pages.push(out.replace(/[ \t]+/g, ' ').trim());
      }
      it.textId = await media().put(new Blob([JSON.stringify(pages)], { type: 'application/json' })); it.pages = it.pages || doc.numPages; TEXTS.set(it.id, pages); save();
    } catch (e) {}
  }
  const TEXTS = new Map();
  async function textOf(it) {
    if (TEXTS.has(it.id)) return TEXTS.get(it.id);
    if (it.kind === 'note' || it.kind === 'saved') { const a = [it.text || '']; TEXTS.set(it.id, a); return a; }
    if (isTxt(it) && it.mediaId) { const b = await media().get(it.mediaId); const t = b ? await b.text() : ''; const a = []; for (let i = 0; i < t.length; i += 1800) a.push(t.slice(i, i + 1800)); TEXTS.set(it.id, a); return a; }
    if (!it.textId) return null;
    try { const b = await media().get(it.textId); const a = b ? JSON.parse(await b.text()) : null; if (a) TEXTS.set(it.id, a); return a; } catch (e) { return null; }
  }
  // पार्श्वभूमीत कव्हर व मजकूर (हीट गार्ड चालू असेल तर बॅटरी पुरेशी असतानाच)
  let bgBusy = false;
  async function bgWork() {
    if (bgBusy || D.set.lowRam) return; bgBusy = true;
    try {
      if (D.set.heatGuard && navigator.getBattery) { const b = await navigator.getBattery(); if (!b.charging && b.level < 0.3) { bgBusy = false; return; } }
      for (const it of D.items.filter((x) => isPdf(x) && x.mediaId && (!x.cover || !x.textId) && x.size < 30 * 1048576).slice(0, 4)) {
        const doc = await openPdf(it.mediaId).catch(() => null); if (!doc) continue;
        await makeCover(it, doc); await extractText(it, doc); try { doc.destroy(); } catch (e) {}
      }
    } catch (e) {}
    bgBusy = false; if (S.view === 'home' || S.view === 'books') render();
  }

  // ---------- स्कॅन → PDF ----------
  function makePdf(pages) {
    const enc = new TextEncoder(); const chunks = []; let len = 0; const offs = [];
    const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
    const obj = (num, body) => { offs[num] = len; push(num + ' 0 obj\n' + body + '\nendobj\n'); };
    push('%PDF-1.4\n');
    const n = pages.length;
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, `<< /Type /Pages /Kids [${pages.map((_, i) => (3 + 3 * i) + ' 0 R').join(' ')}] /Count ${n} >>`);
    pages.forEach((p, i) => {
      const W = 595, H = Math.round(595 * p.h / p.w), pn = 3 + 3 * i, im = 4 + 3 * i, cn = 5 + 3 * i;
      obj(pn, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im${i} ${im} 0 R >> >> /Contents ${cn} 0 R >>`);
      offs[im] = len; push(`${im} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`); push(p.bytes); push('\nendstream\nendobj\n');
      const cs = `q ${W} 0 0 ${H} 0 0 cm /Im${i} Do Q`; obj(cn, `<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
    });
    const xref = len, total = 3 + 3 * n;
    let x = `xref\n0 ${total}\n0000000000 65535 f \n`; for (let k = 1; k < total; k++) x += String(offs[k]).padStart(10, '0') + ' 00000 n \n';
    push(x); push(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(chunks, { type: 'application/pdf' });
  }
  function scanImage(file, doc) {
    return new Promise((res) => { const img = new Image(); const u = URL.createObjectURL(file); img.onload = () => { const k = Math.min(1, 1600 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); const x = c.getContext('2d'); if (doc) x.filter = 'grayscale(1) contrast(1.45) brightness(1.08)'; x.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(async (b) => res({ bytes: new Uint8Array(await b.arrayBuffer()), w: c.width, h: c.height, url: URL.createObjectURL(b) }), 'image/jpeg', 0.82); }; img.onerror = () => res(null); img.src = u; });
  }
  const SCAN = { pages: [], files: [], doc: true };
  async function scanAdd() { const fs = await pickFiles('image/*', { capture: 'environment' }); if (!fs.length) return; SCAN.files.push(fs[0]); const p = await scanImage(fs[0], SCAN.doc); if (p) SCAN.pages.push(p); scanSheet(); }
  function scanSheet() {
    sheet('स्कॅन → PDF', `<div class="lb-scan">${SCAN.pages.map((p, i) => `<div class="lb-scanpg"><img src="${p.url}" alt="पान ${MR(i + 1)}"><span>${MR(i + 1)}</span><button class="lb-x" onclick="TL.scanDel(${i})" aria-label="पान काढा">${ic('x', 12)}</button></div>`).join('')}<button class="lb-scanadd" onclick="TL.scanAdd()">${I('scan', 46)}<span>${SCAN.pages.length ? 'पुढचं पान' : 'पहिलं पान काढा'}</span></button></div>
      <label class="lb-check"><input type="checkbox" ${SCAN.doc ? 'checked' : ''} onchange="TL.scanDoc(this.checked)"> दस्तऐवज रंग (काळा-पांढरा, स्पष्ट अक्षरं)</label>
      <input id="lbScanName" class="lb-in" placeholder="PDF चं नाव (उदा. इतिहास नोट्स)" value="स्कॅन ${new Date().toLocaleDateString(window.titviLoc())}">`, async () => {
      if (!SCAN.pages.length) { alert('आधी किमान एक पान काढा'); return false; }
      const name = (document.getElementById('lbScanName').value || 'स्कॅन').trim();
      const blob = makePdf(SCAN.pages); const f = new File([blob], name + '.pdf', { type: 'application/pdf' });
      SCAN.pages.forEach((p) => URL.revokeObjectURL(p.url)); SCAN.pages = []; SCAN.files = [];
      await addFiles([f], 'file', { scanned: true }); render();
    }, 'PDF बनवा');
  }

  // ---------- चॅट/गटात आलेल्या फाइल्स ----------
  function chatFiles() {
    const out = []; const have = new Set(D.items.map((x) => x.mediaId));
    const scan = (arr, src) => (arr || []).forEach((c) => (c.messages || []).forEach((m) => { if (m.type === 'file' && m.mediaId && !have.has(m.mediaId) && !(D.dismissed || []).includes(m.mediaId)) out.push({ mediaId: m.mediaId, name: m.name || 'फाइल', size: m.size || 0, mime: m.mime || '', who: c.name || '', src }); }));
    try { scan(JSON.parse(localStorage.getItem('titvi_chats_v4') || '[]'), 'chat'); } catch (e) {}
    try { const g = JSON.parse(localStorage.getItem('titvi_groups_v3') || '[]'); (Array.isArray(g) ? g : []).forEach((c) => (c.notes || []).forEach((n) => { if (n.mediaId && !have.has(n.mediaId) && !(D.dismissed || []).includes(n.mediaId)) out.push({ mediaId: n.mediaId, name: (n.title || 'फाइल') + '.pdf', size: n.size || 0, mime: n.mime || 'application/pdf', who: c.name || '', src: 'group' }); })); } catch (e) {}
    return out.reverse();
  }
  function importChatFile(mediaId) {
    const f = chatFiles().find((x) => x.mediaId === mediaId); if (!f) return;
    const title = f.name.replace(/\.[^.]+$/, ''); const m = { name: f.name, mime: f.mime };
    const kind = isPdf(m) || isTxt(m) ? 'book' : isAud(m) ? 'audio' : 'file';
    const it = { id: uid('i'), kind, title, name: f.name, mime: f.mime, size: f.size, mediaId: f.mediaId, hash: 'm:' + f.mediaId, cat: guessCat(title), added: Date.now(), page: 1, pages: 0, src: { from: f.src, who: f.who } };
    if (kind === 'audio') it.audio = { sub: 'lecture', pos: 0, dur: 0, marks: [], chapters: [] };
    D.items.unshift(it); save(); toast('लायब्ररीत जतन केलं ✓'); bgWork();
  }

  // ---------- इतर भागांतून सेव्ह ----------
  window.titviSaveToLibrary = (o) => {
    if (!o) return;
    const it = { id: uid('s'), kind: 'saved', title: (o.title || o.text || 'सेव्ह').slice(0, 80), text: o.text || '', mediaId: o.mediaId || '', img: o.img || '', mime: o.mime || (o.mediaId || o.img ? 'image/jpeg' : ''), stype: o.type || (o.mediaId || o.img ? 'image' : 'text'), opts: o.opts, correct: o.correct, rows: o.rows, src: { from: o.src || 'chat', who: o.who || '' }, added: Date.now(), cat: guessCat(o.text || o.title) };
    D.items.unshift(it); save(); toast('लायब्ररीत सेव्ह केलं ✓');
  };

  // ---------- शीट ----------
  let sheetClose = null;
  function sheet(title, html, onOk, okText, onClose) {
    closeSheet(true); sheetClose = onClose || null;
    const d = document.createElement('div'); d.id = 'lbSheet'; d.className = 'lb-sheet';
    d.innerHTML = `<div class="lb-sbox" onclick="event.stopPropagation()"><div class="lb-handle"></div><div class="lb-sh"><b>${title}</b><button class="lb-x2" onclick="TL.closeSheet()" aria-label="बंद">${ic('x', 18)}</button></div><div class="lb-sbody">${html}</div>${onOk ? `<button class="lb-grad lb-big" id="lbOk">${okText || 'झालं'}</button>` : ''}</div>`;
    d.addEventListener('click', () => closeSheet()); document.body.appendChild(d);
    if (onOk) d.querySelector('#lbOk').onclick = async () => { const r = await onOk(d); if (r !== false) closeSheet(true); };
    return d;
  }
  function closeSheet(silent) { const s = document.getElementById('lbSheet'); if (s) s.remove(); if (sheetClose) { const f = sheetClose; sheetClose = null; if (!silent) f(); } }
  function menu(title, opts) { sheet(title, `<div class="lb-menu">${opts.map((o, i) => `<button class="lb-mi ${o.red ? 'red' : ''}" data-i="${i}">${o.ill ? I(o.ill, 26) : ''}<span>${o.label}</span></button>`).join('')}</div>`); document.querySelectorAll('#lbSheet .lb-mi').forEach((b) => { b.onclick = () => { closeSheet(true); opts[+b.dataset.i].fn(); }; }); }

  // ---------- सामायिक भाग ----------
  const head = (title, sub, ill, right) => `<div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button>${ill ? I(ill, 38) : ''}<div class="lb-tt"><h1>${title}</h1>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;
  const chip = (on, label, fn, ill) => `<button class="lb-chip ${on ? 'on' : ''} ${ill ? 'wi' : ''}" onclick="${fn}">${ill ? I(ill, 22) : ''}${label}</button>`;
  const cover = (it, w, h) => it.cover ? `<img class="lb-cover" src="${it.cover}" alt="" style="width:${w}px;height:${h}px">` : `<span class="lb-cover gen c${(it.title || '').length % 5}" style="width:${w}px;height:${h}px"><b>${esc((it.title || '').slice(0, 28))}</b></span>`;
  const empty = (ill, t, s, btn) => `<div class="lb-empty">${I(ill, 84)}<b>${t}</b><small>${s}</small>${btn || ''}</div>`;
  const visible = (it) => !it.private || S.unlocked;

  // ---------- १. होम ----------
  function homeView() {
    const items = D.items.filter((x) => !x.private);
    const books = items.filter((x) => x.kind === 'book');
    const cnt = (c) => books.filter((b) => b.cat === c).length;
    const farm = items.filter((x) => x.cat === 'शेती' && (x.kind === 'book' || x.kind === 'file')).length;
    const docs = items.filter((x) => (x.kind === 'file' && !isImg(x) && !isVid(x)) || x.kind === 'note' || x.kind === 'link').length;
    const auds = items.filter((x) => x.kind === 'audio').length;
    const priv = D.items.filter((x) => x.private).length;
    const pinned = items.filter((x) => x.pinned || x.later || (x.kind === 'book' && x.opened && x.page > 1 && x.page < (x.pages || 9e9)) || (x.kind === 'audio' && x.audio && x.audio.pos > 5)).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.opened || b.added) - (a.opened || a.added)).slice(0, 10);
    const used = D.items.reduce((a, x) => a + (x.size || 0), 0);
    const due = D.cards.filter((c) => (c.due || 0) <= Date.now()).length;
    const card = (cls, ill, w, title, sub, fn, label) => `<button class="lb-fold ${cls}" onclick="${fn}" aria-label="${label || title}"><img class="lb-ill" src="${IMG}${ill}.webp" alt="" style="height:64px;width:${w}px">${''}<b>${title}</b><small>${sub}</small><span class="lb-upr">${ic('upr', 14)}</span></button>`;
    return `<div class="lb-home">
      <div class="lb-htop"><button class="lb-circ" onclick="openTab('chats')" aria-label="मागे">${ic('back', 21)}</button><img src="${window.titviLogo()}" data-tlogo alt="टिटवी" class="lb-logo"><div class="lb-tt"><h1>लायब्ररी</h1><small>पुस्तके, फाइल्स आणि ऑडिओ</small></div>
        <button class="lb-circ" onclick="TL.offlineInfo()" aria-label="ऑफलाइन उपलब्ध">${I('cloud', 28)}<i class="lb-okdot ${navigator.onLine ? '' : 'off'}">${ic('check', 8)}</i></button>
        <button class="lb-grad lb-add" onclick="TL.addSheet()">${ic('plus', 16)}जोडा</button></div>
      <div class="lb-search" onclick="TL.go('search')"><span class="lb-sico">${ic('search', 18)}</span><span class="lb-sph">नाव, टॅग, तारीख किंवा आतला मजकूर…</span><button class="lb-micb" onclick="event.stopPropagation();TL.voiceSearch()" aria-label="बोलून शोधा">${I('mic', 26)}</button></div>
      <div class="lb-chips">${chip(true, 'पुस्तके', "TL.go('books')", 'ebook')}${chip(false, 'सेव्ह केलेले', "TL.go('saved')", 'bmk')}${chip(false, 'फाइल्स', "TL.go('files')", 'folder')}${chip(false, 'ऑडिओ', "TL.go('audio')", 'music')}${chip(false, 'आठवणी', "TL.openMemories()", 'photo')}</div>
      <div class="lb-sec">${ic('pin', 17, 'style="color:#7c3aed"')}<b>पिन केलेले व नंतर वाचा</b><button class="lb-link" onclick="TL.go('books')">सर्व पहा ›</button></div>
      ${pinned.length ? `<div class="lb-pinrow">${pinned.map((x) => `<button class="lb-pin" onclick="TL.open('${x.id}')">${x.kind === 'audio' ? `<span class="lb-pinaud">${I('music', 40)}</span>` : cover(x, 46, 66)}<span class="lb-pint"><b>${U(x.title)}</b>${x.kind === 'audio' ? `<small>${x.audio.dur ? MR(Math.max(0, Math.round((x.audio.dur - x.audio.pos) / 60))) + ' मि. उरले' : 'ऐकायचं बाकी'}</small>` : x.pages ? `<small>${MR(Math.round((x.page / x.pages) * 100))}% वाचले</small><i class="lb-bar"><i style="width:${Math.round((x.page / x.pages) * 100)}%"></i></i>` : `<small>${x.later ? 'नंतर वाचा' : 'नवीन'}</small>`}${x.later ? '<em>नंतर</em>' : x.pinned ? '<em class="p">पिन</em>' : ''}</span></button>`).join('')}</div>`
        : `<button class="lb-pinempty" onclick="TL.addSheet()">${I('ebook', 44)}<span><b>पहिलं पुस्तक जोडा</b><small>फोनमधली PDF, नोट्स किंवा ऑडिओ, इंटरनेटशिवाय वाचा</small></span></button>`}
      <div class="lb-sec">${I('folder', 20)}<b>स्मार्ट ऑटो-फोल्डर्स</b><small>आपोआप वर्गीकरण</small></div>
      <div class="lb-folds">
        ${card('f1', 'x_books', 88, 'मराठी साहित्य', MR(cnt('साहित्य')) + ' पुस्तके • कादंबरी, कथा', "TL.books('साहित्य')")}
        ${card('f2', 'target', 64, 'स्पर्धा परीक्षा', MR(cnt('स्पर्धा')) + ' पुस्तके • चालू घडामोडी', "TL.books('स्पर्धा')")}
        ${card('f3', 'sprout', 64, 'शेतीविषयक', MR(farm) + ' मार्गदर्शिका • बाजारभाव', "TL.books('शेती')")}
        ${card('f4', 'pdf', 64, 'PDF व नोट्स', MR(docs) + ' फाइल्स • स्वतःच्या नोट्स', "TL.files('docs')")}
        ${card('f5', 'x_phones', 110, 'ऑडिओ व लेक्चर्स', MR(auds) + ' फाइल्स • व्हॉईस नोट्स', "TL.go('audio')")}
        ${card('f6', 'lock', 64, 'खाजगी फोल्डर', (priv ? MR(priv) + ' • ' : '') + 'PIN लॉक • आठवणी, कागदपत्रे', "TL.openPrivate()")}
      </div>
      <div class="lb-sec">${I('ai', 20)}<b>अभ्यास साधने</b></div>
      <div class="lb-tools">
        <button class="lb-tool" onclick="TL.go('cards')">${I('target', 40)}<b>आजचं रिविजन</b><small>${due ? MR(due) + ' कार्ड्स देय' : MR(D.cards.length) + ' फ्लॅशकार्ड्स'}</small></button>
        <button class="lb-tool" onclick="TL.go('focus')">${I('hour', 40)}<b>वाचन फोकस</b><small>${I('flame', 14, 'vertical-align:-2px')} ${MR(streak())} दिवस स्ट्रीक</small></button>
        <button class="lb-tool" onclick="TL.notes('')">${I('note', 40)}<b>माझ्या नोट्स</b><small>${MR(D.notes.filter((n) => n.type !== 'bookmark').length)} हायलाइट्स व नोट्स</small></button>
      </div>
      <div class="lb-store"><div><b>${fmtSize(used)} वापरले${S.est ? ' • ' + fmtSize(Math.max(0, S.est.quota - S.est.usage)) + ' मोकळे' : ''}</b><i class="lb-sbar">${storeBar()}</i><small>${MR(D.items.filter((x) => x.mediaId).length)} फाइल्स ऑफलाइन उपलब्ध</small></div><button class="lb-clean" onclick="TL.go('storage')">${I('clean', 34)}कॅशे साफ करा</button></div>
    </div>`;
  }
  function storeBar() {
    const s = sizes(); const tot = Math.max(1, s.books + s.audio + s.files + s.mem);
    const w = (v) => Math.max(v ? 3 : 0, Math.round(v / tot * 100));
    return `<i style="width:${w(s.books)}%;background:#7c3aed"></i><i style="width:${w(s.audio)}%;background:#0d9488"></i><i style="width:${w(s.files)}%;background:#d97706"></i><i style="width:${w(s.mem)}%;background:#e11d48"></i>`;
  }
  function sizes() {
    const s = { books: 0, audio: 0, files: 0, mem: 0 };
    D.items.forEach((x) => { const z = x.size || 0; if (x.kind === 'book') s.books += z; else if (x.kind === 'audio') s.audio += z; else s.files += z; });
    try { s.mem = JSON.parse(localStorage.getItem(MEM_KEY) || '[]').length * 180 * 1024; } catch (e) {}
    return s;
  }

  // ---------- २. + जोडा ----------
  function addSheet() {
    const cf = chatFiles();
    const tile = (ill, label, fn, isNew) => `<button class="lb-tile" onclick="TL.closeSheet(true);${fn}">${isNew ? '<em>नवीन</em>' : ''}${I(ill, 52)}<span>${label}</span></button>`;
    sheet('लायब्ररीत जोडा', `<small class="lb-ssub">पुस्तक, फाइल, ऑडिओ किंवा नोट</small>
      <div class="lb-tiles">${tile('ebook', 'PDF / ई-बुक', "TL.addKind('book')")}${tile('scan', 'स्कॅन → PDF', 'TL.scanAdd()', 1)}${tile('photo', 'फोटो / व्हिडिओ', "TL.addKind('media')")}${tile('music', 'ऑडिओ फाइल', "TL.addKind('audio')")}
        ${tile('mic', 'व्हॉईस नोट', 'TL.recordVoice()')}${tile('note', 'नोट लिहा', 'TL.noteEditor()')}${tile('link', 'लिंक सेव्ह', 'TL.linkSave()', 1)}${tile('lock', 'खाजगीत ठेवा', 'TL.addPrivate()')}</div>
      ${cf.length ? `<div class="lb-cf"><div class="h">${I('ai', 22)}<b>चॅटमधून आलेल्या फाइल्स</b><span>${MR(cf.length)} नवीन</span></div><small>गट व चॅटमध्ये आलेल्या फाइल्स सापडल्या. एक टॅप करा आणि लायब्ररीत जतन करा.</small>
        ${cf.slice(0, 3).map((f) => `<div class="lb-cfrow">${isPdf(f) ? I('pdf', 36) : isAud(f) ? I('music', 36) : I('folder', 36)}<div><b>${U(f.name)}</b><small>${U(f.who)} • ${fmtSize(f.size)}</small></div><button class="lb-pill on" onclick="TL.importChat('${f.mediaId}')">जतन</button></div>`).join('')}</div>` : ''}
      <div class="lb-foot">${I('folder', 22)}जोडल्यावर टिटवी स्वतः योग्य फोल्डरमध्ये ठेवेल</div>`);
  }
  async function addKind(k) {
    const acc = { book: 'application/pdf,.pdf,.epub,.txt,text/plain', media: 'image/*,video/*', audio: 'audio/*' }[k];
    const fs = await pickFiles(acc, { multiple: true }); if (!fs.length) return;
    await addFiles(fs, k === 'book' ? 'book' : k === 'audio' ? 'audio' : 'file'); render();
  }
  function noteEditor(id) {
    const it = id ? byId(id) : null;
    sheet(it ? 'नोट' : 'नवीन नोट', `<input id="lbNT" class="lb-in" placeholder="शीर्षक" value="${esc(it ? it.title : '')}"><textarea id="lbNB" class="lb-in" rows="8" placeholder="इथे लिहा…">${esc(it ? it.text : '')}</textarea><div class="lb-row"><button class="lb-pill" onclick="TL.dictate('lbNB')">${I('mic', 20)} बोलून लिहा</button></div>`, () => {
      const t = document.getElementById('lbNT').value.trim(), b = document.getElementById('lbNB').value.trim(); if (!t && !b) return false;
      if (it) { it.title = t || b.slice(0, 40); it.text = b; it.size = b.length * 2; TEXTS.delete(it.id); } else D.items.unshift({ id: uid('n'), kind: 'note', title: t || b.slice(0, 40), text: b, size: b.length * 2, cat: guessCat(t + ' ' + b), added: Date.now() });
      save(); toast('नोट जतन ✓'); render();
    }, 'जतन करा');
  }
  function linkSave() {
    sheet('लिंक सेव्ह करा', `<input id="lbLU" class="lb-in" placeholder="https://…" inputmode="url"><input id="lbLT" class="lb-in" placeholder="नाव (उदा. भरती जाहिरात)">`, () => {
      let u = document.getElementById('lbLU').value.trim(); if (!u) return false; if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
      const t = document.getElementById('lbLT').value.trim() || u.replace(/^https?:\/\//, '').slice(0, 50);
      D.items.unshift({ id: uid('l'), kind: 'link', title: t, url: u, cat: guessCat(t + u), added: Date.now(), later: true }); save(); toast('लिंक सेव्ह ✓ "नंतर वाचा" मध्ये'); render();
    }, 'सेव्ह करा');
  }
  async function addPrivate() {
    if (!D.set.pinHash) { toast('आधी PIN ठरवा'); S.lockNext = 'addPrivate'; S.pinStage = 'new1'; go('lock'); return; }
    if (!S.unlocked) { S.lockNext = 'addPrivate'; S.pinStage = 'unlock'; go('lock'); return; }
    const fs = await pickFiles('', { multiple: true }); if (!fs.length) return; await addFiles(fs, 'auto', { private: true }); if (S.view !== 'private') go('private'); else render();
  }
  // व्हॉईस नोट (नंतर नोट्स/पुस्तकाशी जोडता येते)
  let rec = null;
  async function recordVoice(cb) {
    if (!navigator.mediaDevices || !window.MediaRecorder) { alert('या फोनमध्ये रेकॉर्डिंग चालत नाही.'); return; }
    let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { alert('मायक्रोफोनची परवानगी मिळाली नाही. फोन सेटिंग्जमध्ये टिटवीला मायक्रोफोन परवानगी द्या.'); return; }
    const chunks = []; const r = new MediaRecorder(stream); r.ondataavailable = (e) => e.data.size && chunks.push(e.data); const t0 = Date.now(); rec = { r, stream };
    let tm = setInterval(() => { const el = document.getElementById('lbRecT'); if (el) { const s = Math.round((Date.now() - t0) / 1000); el.textContent = MR(Math.floor(s / 60)) + ':' + MR(String(s % 60).padStart(2, '0')); } if (Date.now() - t0 > 600000) stop(); }, 300);
    const stop = () => { clearInterval(tm); try { r.state !== 'inactive' && r.stop(); } catch (e) {} };
    r.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop()); rec = null;
      const blob = new Blob(chunks, { type: r.mimeType || 'audio/webm' }); const dur = (Date.now() - t0) / 1000;
      if (dur < 1) { closeSheet(true); return; }
      const mediaId = await media().put(blob);
      if (cb) { closeSheet(true); cb({ mediaId, dur, size: blob.size, mime: blob.type }); return; }
      const title = (document.getElementById('lbRecN') || {}).value || ('व्हॉईस नोट ' + new Date().toLocaleString(window.titviLoc(), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }));
      D.items.unshift({ id: uid('v'), kind: 'audio', title, name: title + '.webm', mime: blob.type, size: blob.size, mediaId, cat: guessCat(title), added: Date.now(), audio: { sub: 'voice', pos: 0, dur, marks: [], chapters: [] } }); save(); closeSheet(true); toast('व्हॉईस नोट जतन ✓'); render();
    };
    r.start();
    sheet('रेकॉर्डिंग सुरू…', `<div class="lb-rec"><span class="lb-recdot"></span><b id="lbRecT">०:००</b></div>${cb ? '' : '<input id="lbRecN" class="lb-in" placeholder="नाव (ऐच्छिक)">'}<button class="lb-grad lb-big" onclick="TL.stopRec()">थांबवा व जतन करा</button>`, null, null, () => { stop(); });
    TL.stopRec = stop;
  }
  function dictate(id) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('बोलून लिहिण्याची सोय नाही, कीबोर्डवरील 🎤 वापरा'); document.getElementById(id)?.focus(); return; }
    const r = new SR(); r.lang = 'mr-IN'; r.onresult = (e) => { const el = document.getElementById(id); if (el) { el.value = (el.value + ' ' + e.results[0][0].transcript).trim(); el.dispatchEvent(new Event('input')); } }; r.onerror = () => toast('आवाज ओळखता आला नाही'); r.start(); toast('बोला…');
  }

  // ---------- ३. शोध ----------
  let sTimer = null;
  function searchView() {
    const types = [['all', 'सगळे'], ['book', 'पुस्तकांत'], ['note', 'नोट्स'], ['audio', 'ऑडिओ'], ['file', 'फाइल्स']];
    const dates = { any: 'कधीही', today: 'आज', week: 'या आठवड्यात', month: 'या महिन्यात' };
    return `<div class="lb-pg">
      <div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button>
        <label class="lb-sfield"><span class="lb-sico">${ic('search', 18)}</span><span class="sr">शोधा</span><input id="lbQ" value="${esc(S.q)}" placeholder="नाव, टॅग, तारीख किंवा मजकूर…" oninput="TL.qIn(this.value)" autocomplete="off">${S.q ? `<button class="lb-x" onclick="TL.qIn('');document.getElementById('lbQ').value=''" aria-label="पुसा">${ic('x', 14)}</button>` : ''}</label>
        <button class="lb-grad lb-micc" onclick="TL.voiceSearch()" aria-label="बोलून शोधा">${ic('mic', 20)}</button></div>
      <div class="lb-chips">${types.map(([k, l]) => chip(S.qType === k, l + (S.qCounts ? ' ' + MR(S.qCounts[k] || 0) : ''), `TL.qType('${k}')`)).join('')}</div>
      <div class="lb-row pad"><button class="lb-dash" onclick="TL.qTagPick()">${I('tag', 20)}टॅग: ${S.qTag ? catName(S.qTag) : 'सगळे'} ▾</button><button class="lb-dash" onclick="TL.qDatePick()">${I('cal', 20)}तारीख: ${dates[S.qDate]} ▾</button></div>
      <div id="lbSRes">${S.q ? '<div class="lb-load">शोधत आहे…</div>' : recentHtml()}</div></div>`;
  }
  const recentHtml = () => `<div class="lb-recent">${(D.set.recent || []).length ? 'अलीकडचे शोध:' + D.set.recent.map((r) => `<button class="lb-pill" onclick="TL.qSet('${esc(r).replace(/'/g, '')}')">${esc(r)}</button>`).join('') : '<div class="lb-hint">पुस्तकाचं नाव, लेखक, टॅग (उदा. शेती), तारीख किंवा पुस्तकाच्या आतला कोणताही शब्द शोधा. एकदा उघडलेल्या PDF च्या आतलाही मजकूर सापडतो.</div>'}</div>`;
  async function runSearch() {
    const box = document.getElementById('lbSRes'); if (!box) return;
    const q = S.q.trim().toLowerCase(); if (!q) { S.qCounts = null; box.innerHTML = recentHtml(); return; }
    const now = Date.now(); const inDate = (t) => S.qDate === 'any' || (S.qDate === 'today' && dayKey(t) === dayKey()) || (S.qDate === 'week' && now - t < 7 * DAY) || (S.qDate === 'month' && now - t < 31 * DAY);
    const pool = D.items.filter((x) => visible(x) && (!S.qTag || x.cat === S.qTag) && inDate(x.added));
    const mark = (s) => esc(s).replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), (m) => `<mark>${m}</mark>`);
    const snip = (t, i) => { const a = Math.max(0, i - 40); return (a ? '…' : '') + t.slice(a, i + q.length + 70).replace(/\s+/g, ' ') + '…'; };
    const inText = [];
    for (const it of pool.filter((x) => x.kind === 'book' || x.kind === 'note' || isPdf(x))) {
      const pages = await textOf(it); if (!pages) continue;
      for (let p = 0; p < pages.length && inText.length < 30; p++) { const t = pages[p] || ''; const i = t.toLowerCase().indexOf(q); if (i >= 0) inText.push({ it, p: p + 1, s: snip(t, i) }); }
    }
    const titleHit = pool.filter((x) => (x.title + ' ' + (x.name || '') + ' ' + catName(x.cat) + ' ' + (x.text || '') + ' ' + new Date(x.added).toLocaleDateString(window.titviLoc())).toLowerCase().includes(q));
    const notes = D.notes.filter((n) => ((n.text || '') + ' ' + (n.note || '') + ' ' + (n.q || '')).toLowerCase().includes(q) && (!byId(n.itemId) || visible(byId(n.itemId))));
    const aud = pool.filter((x) => x.kind === 'audio' && (x.title.toLowerCase().includes(q) || (x.audio.marks || []).some((m) => (m.label || '').toLowerCase().includes(q)) || (x.audio.chapters || []).some((c) => (c.title || '').toLowerCase().includes(q)) || D.notes.some((n) => n.itemId === x.id && (n.text || '').toLowerCase().includes(q))));
    const files = titleHit.filter((x) => x.kind === 'file' || x.kind === 'link' || x.kind === 'saved');
    S.qCounts = { all: inText.length + titleHit.length + notes.length + aud.length, book: inText.length + titleHit.filter((x) => x.kind === 'book').length, note: notes.length + titleHit.filter((x) => x.kind === 'note').length, audio: aud.length, file: files.length };
    document.querySelectorAll('.lb-pg .lb-chips .lb-chip').forEach((b, i) => { const k = ['all', 'book', 'note', 'audio', 'file'][i]; b.textContent = ['सगळे', 'पुस्तकांत', 'नोट्स', 'ऑडिओ', 'फाइल्स'][i] + ' ' + MR(S.qCounts[k] || 0); });
    const T = S.qType; let h = '';
    const books = titleHit.filter((x) => x.kind === 'book' || x.kind === 'note');
    if ((T === 'all' || T === 'book') && (inText.length || books.length)) h += `<div class="lb-sec">${I('ebook', 24)}<b>पुस्तकांत व नावांत</b></div><div class="lb-list">${books.map((x) => `<button class="lb-li" onclick="TL.open('${x.id}')">${cover(x, 36, 52)}<div><b>${mark(x.title)}</b><small>${catName(x.cat)} • ${ago(x.added)}</small></div></button>`).join('')}${inText.map((r) => `<button class="lb-li" onclick="TL.open('${r.it.id}',${r.p})">${cover(r.it, 36, 52)}<div><b>${U(r.it.title)} • पान ${MR(r.p)}</b><small class="snip">${mark(r.s)}</small></div></button>`).join('')}</div>`;
    if ((T === 'all' || T === 'note') && notes.length) h += `<div class="lb-sec">${I('note', 24)}<b>तुमचे हायलाइट्स व नोट्स</b></div>${notes.slice(0, 20).map((n) => `<button class="lb-hl" onclick="TL.open('${n.itemId}',${n.page || 1})"><span>“${mark(n.text || n.q || '')}”</span>${n.note ? `<small>नोट: ${mark(n.note)}</small>` : ''}<small>${esc((byId(n.itemId) || {}).title || '')}${n.page ? ' • पान ' + MR(n.page) : ''}</small></button>`).join('')}`;
    if ((T === 'all' || T === 'audio') && aud.length) h += `<div class="lb-sec">${I('music', 24)}<b>ऑडिओ (नाव, बुकमार्क, नोट्स)</b></div><div class="lb-list">${aud.map((x) => `<button class="lb-li" onclick="TL.open('${x.id}')">${I(x.audio.sub === 'voice' ? 'mic' : 'music', 40)}<div><b>${mark(x.title)}</b><small>${MR(Math.round((x.audio.dur || 0) / 60))} मि.</small></div></button>`).join('')}</div>`;
    if ((T === 'all' || T === 'file') && files.length) h += `<div class="lb-sec">${I('folder', 24)}<b>फाइल्स, लिंक्स व सेव्ह</b></div><div class="lb-list">${files.map((x) => `<button class="lb-li" onclick="TL.open('${x.id}')">${fileIcon(x, 40)}<div><b>${mark(x.title)}</b><small>${fmtSize(x.size)} • ${ago(x.added)}</small></div></button>`).join('')}</div>`;
    box.innerHTML = h || `<div class="lb-load">“${U(S.q)}” सापडलं नाही. PDF च्या आतला मजकूर शोधायला ते पुस्तक एकदा उघडा.</div>`;
  }
  function qIn(v) { S.q = v; clearTimeout(sTimer); sTimer = setTimeout(() => { runSearch(); if (v.trim().length > 2) { D.set.recent = [v.trim()].concat((D.set.recent || []).filter((r) => r !== v.trim())).slice(0, 6); save(); } }, 350); }
  function voiceSearch() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (S.view !== 'search') go('search');
    if (!SR) { toast('बोलून शोधण्याची सोय नाही, कीबोर्डवरील 🎤 वापरा'); setTimeout(() => document.getElementById('lbQ')?.focus(), 100); return; }
    const r = new SR(); r.lang = 'mr-IN'; r.onresult = (e) => { const v = e.results[0][0].transcript; S.q = v; const el = document.getElementById('lbQ'); if (el) el.value = v; runSearch(); }; r.onerror = () => toast('आवाज ओळखता आला नाही'); r.start(); toast('बोला…');
  }

  // ---------- ४. पुस्तक कपाट ----------
  function booksView() {
    let list = D.items.filter((x) => x.kind === 'book' && visible(x) && !x.private);
    if (S.bookCat !== 'all' && S.bookCat !== 'free') list = list.filter((x) => x.cat === S.bookCat);
    const sorts = { recent: (a, b) => (b.opened || b.added) - (a.opened || a.added), name: (a, b) => a.title.localeCompare(b.title, 'mr'), progress: (a, b) => (b.pages ? b.page / b.pages : 0) - (a.pages ? a.page / a.pages : 0) };
    list.sort(sorts[S.bookSort]);
    const all = D.items.filter((x) => x.kind === 'book' && !x.private);
    const now = all.filter((x) => x.opened).sort((a, b) => b.opened - a.opened)[0];
    const chips = chip(S.bookCat === 'all', 'सगळी', "TL.bookCat('all')") + CATS.map(([k, l, ill]) => chip(S.bookCat === k, l, `TL.bookCat('${k}')`, ill)).join('') + chip(S.bookCat === 'free', 'मोफत (इंटरनेट)', "TL.bookCat('free')", 'cloud');
    const tints = ['t1', 't2', 't3', 't4'];
    let body = '';
    if (S.bookCat === 'free') body = freeHtml();
    else {
      if (now && S.bookCat === 'all') {
        const pct = now.pages ? Math.round(now.page / now.pages * 100) : 0;
        body += `<div class="lb-sec">${I('flame', 22)}<b>आता वाचत आहात</b></div><div class="lb-now">${cover(now, 98, 150)}<div><b class="t">${U(now.title)}</b><small>${catName(now.cat)}${now.pages ? ' • ' + MR(now.pages) + ' पानं' : ''}</small><i class="lb-bar big"><i style="width:${pct}%"></i></i><small>${MR(pct)}% • पान ${MR(now.page || 1)}${now.pages ? ' / ' + MR(now.pages) : ''}</small><span class="lb-off">${ic('check', 12)} ऑफलाइन</span><button class="lb-pbtn" onclick="TL.open('${now.id}')">पुढे वाचा ${ic('back', 15, 'style="transform:rotate(180deg)"')}</button></div></div>`;
      }
      body += `<div class="lb-sec">${I('ebook', 22)}<b>तुमचं पुस्तक कपाट</b><small>${MR(list.length)}</small></div>`;
      body += list.length ? `<div class="lb-shelf">${list.map((x, i) => { const pct = x.pages ? Math.round(x.page / x.pages * 100) : 0; return `<div class="lb-bk ${tints[i % 4]}"><button class="lb-bkm" onclick="TL.open('${x.id}')">${cover(x, 62, 94)}<span><b>${U(x.title)}</b><small>${catName(x.cat)}${x.pinned ? ' • पिन' : ''}</small><small class="pc">${x.pages ? MR(pct) + '% वाचले' : 'नवीन'}</small><i class="lb-bar"><i style="width:${pct}%"></i></i></span></button><button class="lb-dots" onclick="TL.itemMenu('${x.id}')" aria-label="पर्याय">${ic('more', 18)}</button></div>`; }).join('')}</div>`
        : empty('ebook', S.bookCat === 'all' ? 'अजून पुस्तकं नाहीत' : catName(S.bookCat) + ' मध्ये अजून काही नाही', 'फोनमधली PDF / ई-बुक जोडा, ॲपमध्येच वाचा, हायलाइट करा, ऐका.', `<button class="lb-grad lb-pbtn" onclick="TL.addKind('book')">${ic('plus', 16)} PDF जोडा</button>`);
      body += `<button class="lb-lowram ${D.set.lowRam ? 'on' : ''}" onclick="TL.toggleSet('lowRam')">${I('heat', 40)}<span><b>लो-रॅम मोड ${D.set.lowRam ? 'चालू' : 'बंद'}</b><small>मोठी PDF पानानुसार उघडते, फोन अडकत नाही</small></span><i class="lb-sw ${D.set.lowRam ? 'on' : ''}"><i></i></i></button>`;
    }
    return `<div class="lb-pg">${head('पुस्तके', MR(all.length) + ' पुस्तके • सगळी ऑफलाइन', 'ebook', `<button class="lb-circ" onclick="TL.bookSortPick()" aria-label="क्रम">${ic('filter', 20)}</button><button class="lb-grad lb-add" onclick="TL.addKind('book')">${ic('plus', 15)}PDF</button>`)}<div class="lb-chips">${chips}</div>${body}</div>`;
  }
  function freeHtml() {
    const F = S.free;
    return `<form class="lb-sfield wide" onsubmit="event.preventDefault();TL.freeSearch(document.getElementById('lbFQ').value)"><span class="lb-sico">${ic('search', 18)}</span><span class="sr">मोफत पुस्तक शोधा</span><input id="lbFQ" value="${esc(F.q)}" placeholder="पुस्तक किंवा लेखक (इंग्रजीत)…"><button class="lb-pill on" type="submit">शोधा</button></form>
      <div class="lb-hint">Project Gutenberg ची ७०,००० पेक्षा जास्त मोफत व कायदेशीर पुस्तकं (बहुतेक इंग्रजी अभिजात). इंटरनेट लागते.</div>
      ${F.err ? `<div class="lb-load">${esc(F.err)}</div>` : ''}${F.loading ? '<div class="lb-load">पुस्तकं आणत आहे…</div>' : `<div class="lb-list">${F.list.map((b) => `<a class="lb-li" href="${esc(b.read)}" target="_blank" rel="noopener">${b.cover ? `<img class="lb-cover" src="${esc(b.cover)}" alt="" style="width:40px;height:58px" loading="lazy">` : I('ebook', 40)}<div><b>${U(b.title)}</b><small>${U(b.author)}${b.lang ? ' • ' + esc(b.lang) : ''}</small></div>${ic('upr', 16)}</a>`).join('')}</div>`}`;
  }
  async function freeSearch(q) {
    const F = S.free; F.q = (q || '').trim(); F.loading = true; F.err = ''; render();
    try { const j = await (await fetch('https://gutendex.com/books/?' + (F.q ? 'search=' + encodeURIComponent(F.q) : 'sort=popular'))).json(); F.list = (j.results || []).slice(0, 30).map((b) => ({ title: b.title, author: (b.authors && b.authors[0] && b.authors[0].name) || '', cover: b.formats && b.formats['image/jpeg'], read: `https://www.gutenberg.org/ebooks/${b.id}.html.images`, lang: (b.languages || []).join(', ') })); if (!F.list.length) F.err = 'सापडलं नाही. इंग्रजीत शोधा (उदा. Tagore, Gandhi).'; } catch (e) { F.err = 'इंटरनेटवरून आणता आलं नाही.'; }
    F.loading = false; render();
  }

  // ---------- आयटम मेनू ----------
  function itemMenu(id) {
    const it = byId(id); if (!it) return;
    const opts = [];
    if (it.kind !== 'saved') opts.push({ label: it.pinned ? 'पिन काढा' : 'वर पिन करा', ill: 'bmk', fn: () => { it.pinned = !it.pinned; save(); render(); } });
    opts.push({ label: it.later ? '"नंतर वाचा" मधून काढा' : 'नंतर वाचा / ऐका', ill: 'hour', fn: () => { it.later = !it.later; save(); render(); toast(it.later ? 'नंतर वाचा रांगेत ✓' : 'रांगेतून काढलं'); } });
    if (it.kind === 'book' || it.kind === 'file') opts.push({ label: 'श्रेणी बदला (' + catName(it.cat) + ')', ill: 'tag', fn: () => menu('श्रेणी', CATS.map(([k, l, ill]) => ({ label: l, ill, fn: () => { it.cat = k; save(); render(); } }))) });
    if (it.kind === 'book' && isPdf(it)) opts.push({ label: 'नोट्स व हायलाइट्स', ill: 'note', fn: () => notesOf(it.id) });
    opts.push({ label: 'नाव बदला', ill: 'note', fn: async () => { const n = (await window.titviPrompt('नवीन नाव:', it.title)); if (n && n.trim()) { it.title = n.trim(); save(); render(); } } });
    if (it.kind === 'file' || it.kind === 'book') opts.push({ label: 'फोल्डरमध्ये हलवा', ill: 'folder', fn: () => folderPick(it) });
    opts.push({ label: it.private ? 'खाजगीतून बाहेर काढा' : 'खाजगी फोल्डरमध्ये हलवा', ill: 'lock', fn: () => { if (!it.private && !D.set.pinHash) { toast('आधी PIN ठरवा'); S.pinStage = 'new1'; go('lock'); return; } it.private = !it.private; save(); render(); toast(it.private ? 'खाजगीत हलवलं 🔒' : 'बाहेर काढलं'); } });
    if (it.mediaId || it.text || it.url) opts.push({ label: 'चॅटमध्ये शेअर करा', ill: 'chat', fn: () => share({ item: it }) });
    if (it.mediaId) opts.push({ label: 'फोनमध्ये सेव्ह करा', ill: 'cloud', fn: () => download(it) });
    opts.push({ label: 'लायब्ररीतून काढा', ill: 'dup', red: true, fn: () => removeItem(it) });
    menu(esc(it.title), opts);
  }
  async function removeItem(it, silent) {
    if (!silent && !(await window.titviConfirm(`"${it.title}" काढायचं? फोनमधूनही ही प्रत जाईल.`))) return;
    D.items = D.items.filter((x) => x !== it); D.notes = D.notes.filter((n) => n.itemId !== it.id); D.cards = D.cards.filter((c) => c.itemId !== it.id);
    const sharedUse = it.mediaId && (it.src || D.items.some((x) => x.mediaId === it.mediaId));
    if (it.mediaId && !sharedUse) media().del(it.mediaId); if (it.textId) media().del(it.textId);
    TEXTS.delete(it.id); save(); if (!silent) { toast('काढलं'); render(); }
  }
  async function download(it) { const u = await media().url(it.mediaId); if (!u) { toast('फाइल सापडली नाही'); return; } const a = document.createElement('a'); a.href = u; a.download = it.name || (it.title + (isPdf(it) ? '.pdf' : '')); a.click(); toast('फोनमध्ये सेव्ह करत आहे…'); }
  function folderPick(it) {
    const opts = D.folders.map((f) => ({ label: f.name, ill: 'folder', fn: () => { it.folder = f.id; save(); render(); toast('हलवलं ✓'); } }));
    opts.push({ label: '+ नवीन फोल्डर', ill: 'folderg', fn: async () => { const n = (await window.titviPrompt('फोल्डरचं नाव:')); if (n && n.trim()) { const f = { id: uid('d'), name: n.trim() }; D.folders.push(f); it.folder = f.id; save(); render(); } } });
    if (it.folder) opts.push({ label: 'फोल्डरमधून काढा', ill: 'dup', fn: () => { it.folder = ''; save(); render(); } });
    menu('फोल्डर निवडा', opts);
  }

  // ---------- उघडा ----------
  async function open(id, page) {
    const it = byId(id); if (!it) return;
    if (it.private && !S.unlocked) { S.lockNext = 'open:' + id; S.pinStage = 'unlock'; go('lock'); return; }
    it.opened = Date.now(); save();
    if (it.kind === 'book' || (it.kind === 'file' && (isPdf(it) || isTxt(it)))) { if (/\.epub$/i.test(it.name || '')) { download(it); toast('EPUB फोनच्या ई-बुक ॲपमध्ये उघडा'); return; } if (TL.openReader) TL.openReader(it, page); return; }
    if (it.kind === 'audio') { S.audioId = it.id; if (TL.playAudio) TL.playAudio(it); go('audio'); return; }
    if (it.kind === 'note') { noteEditor(it.id); return; }
    if (it.kind === 'link') { window.open(it.url, '_blank', 'noopener'); it.later = false; save(); return; }
    if (it.kind === 'saved') { savedOpen(it); return; }
    if (isImg(it)) { if (window.openMediaFull) window.openMediaFull(it.mediaId); return; }
    if (isVid(it)) { const u = await media().url(it.mediaId); sheet(esc(it.title), `<video class="lb-video" src="${u}" controls playsinline autoplay></video>`); return; }
    download(it);
  }

  // ---------- १२. सेव्ह केलेले ----------
  function chBookmarks() {
    try {
      const bm = JSON.parse(localStorage.getItem('titvi_ch_bookmarks') || '[]'); const chs = JSON.parse(localStorage.getItem('titvi_channels_v2') || '[]');
      return bm.map((b) => { const c = (Array.isArray(chs) ? chs : []).find((x) => x.id === b.ch); if (!c) return null; const p = b.pid ? (c.posts || []).find((x) => x.id === b.pid) : null; const n = b.note ? (c.notes || []).find((x) => x.id === b.note) : null; const o = p || n; if (!o) return null; return { id: 'cb_' + (b.pid || b.note), kind: 'saved', virtual: true, title: o.title || o.text || o.q || 'पोस्ट', text: o.text || o.body || o.q || o.title || '', stype: o.type === 'quiz' || o.type === 'poll' ? 'quiz' : o.mediaId ? 'pdf' : 'text', opts: o.options, correct: o.answer != null ? o.answer : o.correct, mediaId: o.mediaId || '', mime: o.mime || '', src: { from: 'channel', who: c.name }, added: b.time || Date.now(), cat: guessCat(o.text || o.title) }; }).filter(Boolean);
    } catch (e) { return []; }
  }
  function savedView() {
    const all = D.items.filter((x) => x.kind === 'saved').concat(chBookmarks());
    const srcs = [['all', 'सगळे', ''], ['chat', 'चॅट', 'chat'], ['group', 'गट', 'group'], ['channel', 'चॅनल', 'mega'], ['reel', 'रील्स', 'clap'], ['status', 'स्टेटस', 'ring']];
    const list = all.filter((x) => S.savedSrc === 'all' || (x.src && x.src.from === S.savedSrc)).sort((a, b) => b.added - a.added);
    const tags = {}; all.forEach((x) => { const t = catName(x.cat); tags[t] = (tags[t] || 0) + 1; });
    const cols = [[], []]; list.forEach((x, i) => cols[i % 2].push(x));
    const card = (x) => {
      const src = `<span class="lb-src">${{ chat: 'चॅट', group: 'गट', channel: 'चॅनल', reel: 'रील', status: 'स्टेटस' }[x.src && x.src.from] || 'सेव्ह'}${x.src && x.src.who ? ' • ' + esc(x.src.who) : ''}</span>`;
      const tap = x.virtual ? `TL.savedOpenV('${x.id}')` : `TL.open('${x.id}')`;
      if ((x.stype === 'image' || x.stype === 'video') && (x.mediaId || x.img)) return `<button class="lb-sv img" onclick="${tap}">${x.mediaId ? `<img data-media="${esc(x.mediaId)}" alt="">` : `<img src="${esc(x.img)}" alt="">`}${x.stype === 'video' ? `<i class="lb-play">${ic('play', 14)}</i>` : ''}<span class="lb-svcap">${src}</span></button>`;
      if (x.stype === 'quiz' && x.opts) return `<button class="lb-sv" onclick="${tap}">${src}<b>${esc(x.text || x.title)}</b>${x.opts.map((o, k) => `<span class="lb-opt ${k === x.correct ? 'ok' : ''}">${esc(o)}${k === x.correct ? ' ✓' : ''}</span>`).join('')}</button>`;
      return `<button class="lb-sv ${x.stype === 'rate' ? 'rate' : ''}" onclick="${tap}">${src}<span class="lb-svt">${esc((x.text || x.title).slice(0, 220))}</span>${x.later ? '<em>नंतर वाचा</em>' : ''}</button>`;
    };
    return `<div class="lb-pg">${head('सेव्ह केलेले', 'चॅट, गट, चॅनल, रील्स व स्टेटसमधून • ' + MR(all.length), 'bmk', `<button class="lb-circ" onclick="TL.go('search')" aria-label="शोधा">${ic('search', 20)}</button>`)}
      <div class="lb-chips">${srcs.map(([k, l, ill]) => chip(S.savedSrc === k, l, `TL.savedSrc('${k}')`, ill)).join('')}</div>
      ${all.length ? `<div class="lb-tagbar">${I('ai', 22)}<span>आपोआप टॅग: <b>${Object.entries(tags).slice(0, 4).map(([t, n]) => esc(t) + ' ' + MR(n)).join(' • ')}</b></span></div>` : ''}
      ${list.length ? `<div class="lb-mason"><div>${cols[0].map(card).join('')}</div><div>${cols[1].map(card).join('')}</div></div>` : empty('bmk', 'अजून काही सेव्ह केलं नाही', 'स्टेटस पाहताना ⋮ → "लायब्ररीत सेव्ह" किंवा चॅनलमध्ये 🔖 दाबा, इथे जमा होईल.')}</div>`;
  }
  function savedOpen(x) {
    const body = (x.stype === 'image' || x.stype === 'video') && (x.mediaId || x.img) ? (x.mediaId ? `<img class="lb-video" data-media="${esc(x.mediaId)}" alt="">` : `<img class="lb-video" src="${esc(x.img)}" alt="">`) : `<p class="lb-ptext">${esc(x.text || x.title)}</p>`;
    sheet('सेव्ह', body + `<div class="lb-row">${x.virtual ? '' : `<button class="lb-pill" onclick="TL.closeSheet(true);TL.itemMenu('${x.id}')">पर्याय</button>`}<button class="lb-pill" onclick="TL.copy(${JSON.stringify(x.text || x.title).replace(/"/g, '&quot;')})">मजकूर कॉपी</button>${x.mediaId && x.stype === 'pdf' && window.libOpenMedia ? `<button class="lb-pill on" onclick="TL.closeSheet(true);window.libOpenMedia('${x.mediaId}','${esc(x.title).replace(/'/g, '')}.pdf','application/pdf')">PDF उघडा</button>` : ''}</div>`);
    hydrate();
  }

  // ---------- १३. फाइल्स व मीडिया ----------
  function filesView() {
    const all = D.items.filter((x) => (x.kind === 'file' || x.kind === 'note' || x.kind === 'link') && !x.private);
    const types = [['all', 'सगळे', ''], ['pdf', 'PDF', 'pdf'], ['img', 'फोटो', 'photo'], ['vid', 'व्हिडिओ', 'clap'], ['docs', 'कागदपत्रे', 'folderr'], ['note', 'नोट्स', 'note'], ['link', 'लिंक्स', 'link']];
    const f = { all: () => true, pdf: isPdf, img: isImg, vid: isVid, docs: (x) => x.kind === 'file' && !isImg(x) && !isVid(x), note: (x) => x.kind === 'note', link: (x) => x.kind === 'link' };
    let list = all.filter(f[S.fileType] || f.all);
    if (S.folder) list = list.filter((x) => (S.folder === '_exam' ? x.cat === 'स्पर्धा' : S.folder === '_farm' ? x.cat === 'शेती' : x.folder === S.folder));
    const sorts = { date: (a, b) => b.added - a.added, size: (a, b) => (b.size || 0) - (a.size || 0), name: (a, b) => a.title.localeCompare(b.title, 'mr') };
    list.sort(sorts[S.fileSort]);
    const dups = dupGroups(); const dupN = dups.reduce((a, g) => a + g.length - 1, 0); const dupSz = dups.reduce((a, g) => a + g.slice(1).reduce((s, x) => s + (x.size || 0), 0), 0);
    const big = D.items.filter((x) => (x.size || 0) > 50 * 1048576).length;
    const folders = [{ id: '_exam', name: 'परीक्षा पेपर्स', ill: 'folder', n: all.filter((x) => x.cat === 'स्पर्धा').length }, { id: '_farm', name: 'शेती माहिती', ill: 'folderg', n: all.filter((x) => x.cat === 'शेती').length }].concat(D.folders.map((d) => ({ id: d.id, name: d.name, ill: 'folder', n: all.filter((x) => x.folder === d.id).length })));
    const tot = all.reduce((a, x) => a + (x.size || 0), 0);
    return `<div class="lb-pg">${head('फाइल्स व मीडिया', MR(all.length) + ' फाइल्स • ' + fmtSize(tot), 'folder', `<button class="lb-circ" onclick="TL.toggleGrid()" aria-label="${S.fileGrid ? 'यादी दृश्य' : 'ग्रिड दृश्य'}">${ic(S.fileGrid ? 'list' : 'grid', 19)}</button>`)}
      <div class="lb-chips">${types.map(([k, l, ill]) => chip(S.fileType === k, l + ' ' + MR(all.filter(f[k]).length), `TL.fileType('${k}')`, ill)).join('')}</div>
      ${dupN ? `<button class="lb-warn" onclick="TL.dupSheet()"><span class="lb-badge">${I('dup', 42)}<i>${MR(dupN)}</i></span><span><b>सारख्या फाइल्स सापडल्या</b><small>एक ठेवा, दुसरी काढा • ${fmtSize(dupSz)} मोकळे</small></span><i class="lb-pill org">पहा</i></button>` : ''}
      <div class="lb-sec">${I('folder', 22)}<b>फोल्डर्स</b><button class="lb-link" onclick="TL.newFolder()">+ नवीन</button></div>
      <div class="lb-frow">${S.folder ? `<button class="lb-fc on" onclick="TL.setFolder('')">${I('dup', 40)}<b>सगळ्या फाइल्स</b><small>फिल्टर काढा</small></button>` : ''}${folders.map((d) => `<button class="lb-fc ${S.folder === d.id ? 'on' : ''}" onclick="TL.setFolder('${d.id}')">${I(d.ill, 46)}<b>${U(d.name)}</b><small>${MR(d.n)} फाइल्स</small></button>`).join('')}<button class="lb-fc" onclick="TL.openPrivate()">${I('folderr', 46)}<b>कागदपत्रे</b><small>लॉक • ${MR(D.items.filter((x) => x.private).length)}</small></button></div>
      <div class="lb-sec">${I('hour', 22)}<b>${S.folder ? 'या फोल्डरमधील' : 'अलीकडच्या'} फाइल्स</b><button class="lb-link" onclick="TL.fileSortPick()">क्रम: ${{ date: 'तारीख', size: 'आकार', name: 'नाव' }[S.fileSort]} ▾</button></div>
      ${list.length ? (S.fileGrid ? `<div class="lb-fgrid">${list.map((x) => `<button class="lb-fg" onclick="TL.open('${x.id}')" oncontextmenu="event.preventDefault();TL.itemMenu('${x.id}')">${isImg(x) ? `<img data-media="${esc(x.mediaId)}" alt="">` : fileIcon(x, 54)}<small>${U(x.title)}</small></button>`).join('')}</div>`
        : `<div class="lb-list">${list.map((x) => `<div class="lb-li"><button class="lb-lim" onclick="TL.open('${x.id}')">${fileIcon(x, 40)}<div><b>${U(x.title)}</b><small>${x.src ? (x.src.from === 'group' ? 'गट: ' : 'चॅट: ') + esc(x.src.who) + ' • ' : ''}${ago(x.added)}</small></div><span class="lb-size ${(x.size || 0) > 50 * 1048576 ? 'big' : ''}">${x.kind === 'link' ? 'लिंक' : fmtSize(x.size)}</span></button><button class="lb-dots" onclick="TL.itemMenu('${x.id}')" aria-label="पर्याय">${ic('more', 18)}</button></div>`).join('')}</div>`)
        : empty('folder', 'इथे अजून फाइल्स नाहीत', 'फोटो, व्हिडिओ, PDF, नोट्स किंवा लिंक्स जोडा.', `<button class="lb-grad lb-pbtn" onclick="TL.addSheet()">${ic('plus', 16)} जोडा</button>`)}
      ${big ? `<button class="lb-bottom" onclick="TL.go('storage')">${I('heat', 30)}<span>${MR(big)} मोठ्या फाइल्स (५० MB+) फोन भरवत आहेत</span><b>तपासा ›</b></button>` : ''}</div>`;
  }
  function fileIcon(x, s) {
    if (isImg(x) && x.mediaId) return `<img class="lb-thumb" data-media="${esc(x.mediaId)}" alt="" style="width:${s}px;height:${s}px">`;
    if (x.cover) return `<img class="lb-thumb" src="${x.cover}" alt="" style="width:${s}px;height:${s}px">`;
    return I(isPdf(x) ? 'pdf' : isVid(x) ? 'clap' : isAud(x) ? 'music' : x.kind === 'note' ? 'note' : x.kind === 'link' ? 'link' : x.kind === 'saved' ? 'bmk' : 'folder', s);
  }
  function dupGroups() { const m = {}; D.items.forEach((x) => { if (!x.hash || x.hash.startsWith('m:')) return; (m[x.hash] = m[x.hash] || []).push(x); }); return Object.values(m).filter((g) => g.length > 1); }
  function dupSheet() {
    const g = dupGroups(); if (!g.length) { toast('सारख्या फाइल्स नाहीत ✓'); return; }
    sheet('सारख्या फाइल्स', g.map((grp) => `<div class="lb-dupg">${grp.map((x, i) => `<div class="lb-li">${fileIcon(x, 36)}<div><b>${U(x.title)}</b><small>${fmtSize(x.size)} • ${ago(x.added)}${i === 0 ? ' • ठेवणार' : ''}</small></div></div>`).join('')}</div>`).join(''), async () => { for (const grp of g) for (const x of grp.slice(1)) await removeItem(x, true); save(); toast('सारख्या फाइल्स काढल्या ✓'); render(); }, 'पहिली ठेवा, बाकी काढा');
  }

  // ---------- १४. आठवणी ----------
  function mems() { try { return JSON.parse(localStorage.getItem(MEM_KEY) || '[]'); } catch (e) { return []; } }
  const memKind = (m) => m.kind === 'photo' ? 'photo' : m.kind === 'voice' ? 'voice' : m.kind === 'rate' ? 'rate' : m.kind === 'video' ? 'video' : 'text';
  const memText = (m) => ((m.layers || []).find((l) => l.t === 'text') || {}).text || m.caption || '';
  function memoriesView() {
    const all = mems().sort((a, b) => b.time - a.time);
    const chips = [['all', 'सर्व ' + MR(all.length), ''], ['text', 'सुविचार', 'note'], ['photo', 'फोटो', 'photo'], ['voice', 'व्हॉईस', 'mic'], ['rate', 'बाजारभाव', 'sprout'], ['video', 'व्हिडिओ', 'clap']];
    const list = all.filter((m) => S.memChip === 'all' || memKind(m) === S.memChip);
    const t = new Date(); const yr = all.find((m) => { const d = new Date(m.time); return d.getDate() === t.getDate() && d.getMonth() === t.getMonth() && d.getFullYear() < t.getFullYear(); });
    const groups = {}; list.forEach((m) => { const k = new Date(m.time).toLocaleDateString(window.titviLoc(), { month: 'long', year: 'numeric' }); (groups[k] = groups[k] || []).push(m); });
    const tile = (m) => { const d = new Date(m.time).toLocaleDateString(window.titviLoc(), { day: '2-digit', month: 'short' }); const k = memKind(m);
      const inner = k === 'photo' ? (m.mediaId ? `<img data-media="${esc(m.mediaId)}" alt="">` : m.img ? `<img src="${esc(m.img)}" alt="">` : '') : k === 'voice' ? `<span class="lb-mwave">${[14, 26, 40, 22, 34, 18, 30, 12].map((h) => `<i style="height:${h}px"></i>`).join('')}</span>` : k === 'rate' && m.rate ? `<span class="lb-mrate"><b>बाजारभाव</b>${m.rate.rows.slice(0, 3).map((r) => `${esc(r[0])} ₹${esc(r[1])}`).join('<br>')}</span>` : k === 'video' ? `<i class="lb-play">${ic('play', 14)}</i>` : `<b class="lb-mtext">${esc(memText(m).slice(0, 60))}</b>`;
      const bg = k === 'text' || k === 'voice' ? (String(m.bg || '').startsWith('url') ? '' : m.bg || '') : '';
      return `<button class="lb-mt k-${k}" style="${bg ? 'background:' + esc(bg) : ''}" onclick="TL.memOpen('${esc(m.id)}')">${inner}<span class="lb-mdate">${d}</span>${k === 'voice' ? `<span class="lb-mdur">व्हॉईस ${MR(Math.round((m.voice && m.voice.dur) || 0))} से.</span>` : ''}</button>`; };
    return `<div class="lb-pg warm">${head('माझ्या आठवणी', 'जुने स्टेटस • फक्त तुम्हाला दिसतात', 'photo', `<span class="lb-privb">${I('lock', 18)}खाजगी</span>`)}
      <div class="lb-chips">${chips.map(([k, l, ill]) => chip(S.memChip === k, l, `TL.memChip('${k}')`, ill)).join('')}</div>
      ${yr ? `<div class="lb-yr">${yr.mediaId ? `<img data-media="${esc(yr.mediaId)}" alt="">` : I('cal', 56)}<div><b>मागच्या वर्षी आज</b><small>${new Date(yr.time).toLocaleDateString(window.titviLoc(), { day: 'numeric', month: 'short', year: 'numeric' })} • ${esc(memText(yr).slice(0, 30) || 'स्टेटस')}</small></div><button class="lb-pill" onclick="TL.memRepost('${esc(yr.id)}')">पुन्हा टाका</button></div>` : ''}
      ${Object.keys(groups).length ? Object.entries(groups).map(([k, arr]) => `<div class="lb-mhead">${I('cal', 24)}<b>${k}</b><i></i><small>${MR(arr.length)} स्टेटस</small></div><div class="lb-mgrid">${arr.map(tile).join('')}</div>`).join('')
        : empty('photo', 'अजून आठवणी नाहीत', 'तुमचे स्टेटस २४ तासांनंतर इथे खाजगीरीत्या जमा होतात (स्टेटस सेटिंग्जमध्ये "ऑटो-आर्काइव्ह" चालू ठेवा).')}
      <div class="lb-mbar"><button class="lb-pill gold" onclick="TL.memLock()">${I('lock', 24)}${D.set.memLock ? 'लॉक चालू' : 'PIN लॉक'}</button><button class="lb-grad lb-big" onclick="TL.collage()"><span class="lb-wc">${I('photo', 22)}</span>महिन्याचा कोलाज बनवा</button></div></div>`;
  }
  function memOpen(id) {
    const m = mems().find((x) => x.id === id); if (!m) return;
    const k = memKind(m);
    const body = k === 'photo' && (m.mediaId || m.img) ? (m.mediaId ? `<img class="lb-video" data-media="${esc(m.mediaId)}" alt="">` : `<img class="lb-video" src="${esc(m.img)}" alt="">`) : `<div class="lb-mview" style="background:${esc(String(m.bg || '#4c1d95').startsWith('url') ? '#4c1d95' : m.bg || '#4c1d95')}">${esc(memText(m) || (k === 'voice' ? '🎙️ व्हॉईस स्टेटस' : k === 'rate' ? (m.rate ? m.rate.title : '') : 'स्टेटस'))}</div>`;
    sheet(new Date(m.time).toLocaleDateString(window.titviLoc(), { day: 'numeric', month: 'long', year: 'numeric' }), body + `<div class="lb-row"><button class="lb-pill on" onclick="TL.memRepost('${esc(m.id)}')">पुन्हा स्टेटस टाका</button><button class="lb-pill red" onclick="TL.memDel('${esc(m.id)}')">काढा</button></div>`);
    hydrate();
  }
  function memRepost(id) { closeSheet(true); if (window.openTab) window.openTab('status'); setTimeout(() => { if (window.stRepostMemory) window.stRepostMemory(id); }, 250); }
  async function memDel(id) { if (!(await window.titviConfirm('ही आठवण कायमची काढायची?'))) return; const a = mems().filter((x) => x.id !== id); try { localStorage.setItem(MEM_KEY, JSON.stringify(a)); } catch (e) {} closeSheet(true); render(); }
  async function collage() {
    const now = new Date(); const arr = mems().filter((m) => { const d = new Date(m.time); return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear(); });
    const pool = (arr.length ? arr : mems()).slice(0, 9); if (!pool.length) { toast('कोलाजसाठी आठवणी नाहीत'); return; }
    toast('कोलाज बनत आहे…');
    const N = pool.length <= 4 ? 2 : 3, S2 = 1080, cell = S2 / N, c = document.createElement('canvas'); c.width = S2; c.height = S2 + 120; const x = c.getContext('2d');
    x.fillStyle = '#1e1b4b'; x.fillRect(0, 0, c.width, c.height);
    const load = (src) => new Promise((r) => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });
    for (let i = 0; i < N * N; i++) {
      const m = pool[i % pool.length]; const cx = (i % N) * cell, cy = Math.floor(i / N) * cell; let src = m.img || '';
      if (m.mediaId && memKind(m) === 'photo') src = await media().url(m.mediaId);
      const im = src ? await load(src) : null;
      x.save(); x.beginPath(); x.rect(cx + 6, cy + 6, cell - 12, cell - 12); x.clip();
      if (im) { const k = Math.max(cell / im.width, cell / im.height); x.drawImage(im, cx + (cell - im.width * k) / 2, cy + (cell - im.height * k) / 2, im.width * k, im.height * k); }
      else { const g = x.createLinearGradient(cx, cy, cx + cell, cy + cell); g.addColorStop(0, '#8b3dff'); g.addColorStop(1, '#ec4899'); x.fillStyle = g; x.fillRect(cx, cy, cell, cell); x.fillStyle = '#fff'; x.font = '700 34px Mukta, sans-serif'; x.textAlign = 'center'; const t = memText(m).slice(0, 40) || 'आठवण'; x.fillText(t.slice(0, 20), cx + cell / 2, cy + cell / 2 - 10); x.fillText(t.slice(20, 40), cx + cell / 2, cy + cell / 2 + 34); }
      x.restore();
    }
    x.fillStyle = '#fff'; x.font = '800 46px Mukta, sans-serif'; x.textAlign = 'center'; x.fillText(now.toLocaleDateString(window.titviLoc(), { month: 'long', year: 'numeric' }) + ', माझ्या आठवणी', S2 / 2, S2 + 75);
    c.toBlob(async (b) => { if (!b) return; const f = new File([b], 'कोलाज ' + now.toLocaleDateString(window.titviLoc(), { month: 'long', year: 'numeric' }) + '.jpg', { type: 'image/jpeg' }); await addFiles([f], 'file', { cat: 'इतर' }); const u = URL.createObjectURL(b); sheet('तुमचा कोलाज', `<img class="lb-video" src="${u}" alt="कोलाज"><div class="lb-row"><a class="lb-pill on" href="${u}" download="titvi-collage.jpg">फोनमध्ये सेव्ह</a></div><div class="lb-hint">"फाइल्स व मीडिया" मध्येही जतन केला.</div>`); }, 'image/jpeg', 0.88);
  }
  function openMemories() { if (D.set.memLock && !S.unlocked && D.set.pinHash) { S.lockNext = 'memories'; S.pinStage = 'unlock'; go('lock'); return; } go('memories'); }
  function memLock() { if (!D.set.pinHash) { S.lockNext = 'memlock'; S.pinStage = 'new1'; go('lock'); return; } D.set.memLock = !D.set.memLock; save(); render(); toast(D.set.memLock ? 'आठवणी PIN ने लॉक ✓' : 'आठवणींचा लॉक काढला'); }

  // ---------- १६. स्टोरेज व सुरक्षा ----------
  function storageView() {
    const s = sizes(); const tot = s.books + s.audio + s.files + s.mem; const fl = (v) => Math.max(v ? 8 : 0, v);
    const dupN = dupGroups().reduce((a, g) => a + g.length - 1, 0);
    const cache = D.items.filter((x) => x.textId || x.cover).length;
    const sw = (k) => `<button class="lb-sw ${D.set[k] ? 'on' : ''}" onclick="TL.toggleSet('${k}')" role="switch" aria-checked="${!!D.set[k]}" aria-label="बदला"><i></i></button>`;
    const row = (ill, t, s2, right, fn) => `<div class="lb-srow" ${fn ? `onclick="${fn}"` : ''}><span class="lb-sq">${I(ill, 40)}</span><div><b>${t}</b><small>${s2}</small></div>${right}</div>`;
    return `<div class="lb-pg">${head('स्टोरेज व सुरक्षा', 'ऑफलाइन व्यवस्थापन', 'clean')}
      <div class="lb-usage"><div class="h">${I('cloud', 30)}<b>${fmtSize(tot)} वापरले</b><small>${S.est ? 'फोनमध्ये ' + fmtSize(Math.max(0, S.est.quota - S.est.usage)) + ' मोकळे' : 'मोजत आहे…'}</small></div>
        <div class="lb-ubar"><span style="flex:${fl(s.books)};background:#7c3aed">${s.books > tot * 0.12 ? fmtSize(s.books) : ''}</span><span style="flex:${fl(s.audio)};background:#0d9488">${s.audio > tot * 0.12 ? fmtSize(s.audio) : ''}</span><span style="flex:${fl(s.files)};background:#d97706">${s.files > tot * 0.12 ? fmtSize(s.files) : ''}</span><span style="flex:${fl(s.mem)};background:#e11d48">${s.mem > tot * 0.12 ? fmtSize(s.mem) : ''}</span></div>
        <div class="lb-uleg"><span>पुस्तके</span><span>ऑडिओ</span><span>फाइल्स</span><span>आठवणी</span></div></div>
      <div class="lb-sec2">${I('clean', 22)}क्लिनर</div>
      <div class="lb-card">${row('dup', `सारख्या फाइल्स (${MR(dupN)})`, 'नाव किंवा आकार सारखा', dupN ? '<button class="lb-pill red" onclick="event.stopPropagation();TL.dupSheet()">साफ करा</button>' : '<span class="lb-ok">✓ नाहीत</span>')}
        ${row('clean', 'इमर्जन्सी कॅशे क्लीनअप', 'शोधासाठी जतन केलेला मजकूर, कव्हर्स, वेव्हफॉर्म', `<button class="lb-pill" onclick="event.stopPropagation();TL.cleanCache()">${MR(cache)} आयटम</button>`)}
        ${row('heat', 'हीट गार्ड', 'बॅटरी कमी असताना पार्श्वभूमीतलं काम थांबवा', sw('heatGuard'))}
        ${row('hour', 'जुने कॅशे आपोआप साफ', 'न उघडलेल्या पुस्तकांचा मजकूर-कॅशे', `<button class="lb-pill" onclick="event.stopPropagation();TL.autoCleanPick()">${D.set.autoClean ? MR(D.set.autoClean) + ' दिवस' : 'कधीच नाही'} ▾</button>`)}</div>
      <div class="lb-sec2">${I('lock', 22)}सुरक्षा व बॅकअप</div>
      <div class="lb-card">${row('lock', 'PIN लॉक व लपवलेला फोल्डर', D.set.pinHash ? 'PIN ठरलेला आहे • बदलण्यासाठी टॅप' : 'खाजगी कागदपत्रे व आठवणी सुरक्षित ठेवा', ic('chev', 16, 'style="color:#98a2b3"'), "TL.pinSetup()")}
        ${row('cloud', 'बॅकअप', 'हायलाइट्स, बुकमार्क, नोट्स, फ्लॅशकार्ड्स • JSON / TXT', '<button class="lb-pill blue" onclick="event.stopPropagation();TL.backup()">बॅकअप घ्या</button>')}
        ${row('folder', 'रिस्टोअर', 'आधी घेतलेला बॅकअप (JSON) परत आणा', '<button class="lb-pill" onclick="event.stopPropagation();TL.restore()">निवडा</button>')}</div>
      <button class="lb-grad lb-big lb-fixbtn" onclick="TL.refreshStore()"><span class="lb-wc">${I('clean', 24)}</span>स्टोरेज रीफ्रेश करा</button>
      <div class="lb-hint c">तुमचा डेटा फोनमध्येच राहतो • फोन वेगवान राहतो</div></div>`;
  }
  async function refreshStore() { try { if (navigator.storage && navigator.storage.estimate) S.est = await navigator.storage.estimate(); } catch (e) {} render(); toast('स्टोरेज मोजलं ✓'); }
  async function cleanCache(silentDays) {
    let n = 0;
    for (const it of D.items) {
      if (silentDays && (Date.now() - (it.opened || it.added)) < silentDays * DAY) continue;
      if (it.textId) { await media().del(it.textId); delete it.textId; n++; }
      if (!silentDays && it.cover) { delete it.cover; n++; }
      if (!silentDays && it.audio && it.audio.peaks) { delete it.audio.peaks; n++; }
    }
    TEXTS.clear(); save(); if (!silentDays) { toast(MR(n) + ' कॅशे आयटम साफ ✓'); render(); }
  }
  function backup() {
    const data = { app: 'titvi-library', v: 2, at: Date.now(), items: D.items.map((x) => { const y = Object.assign({}, x); delete y.cover; return y; }), notes: D.notes, cards: D.cards, log: D.log, folders: D.folders };
    const dl = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); };
    dl(new Blob([JSON.stringify(data)], { type: 'application/json' }), 'titvi-library-backup.json');
    const txt = D.notes.filter((n) => n.type !== 'bookmark').map((n) => `[${(byId(n.itemId) || {}).title || ''}${n.page ? ' • पान ' + n.page : ''}] ${n.text || n.q || ''}${n.note ? '\n  नोट: ' + n.note : ''}`).join('\n\n');
    setTimeout(() => dl(new Blob([txt || 'नोट्स नाहीत'], { type: 'text/plain' }), 'titvi-notes.txt'), 600);
    toast('बॅकअप फाइल्स फोनमध्ये सेव्ह होत आहेत ✓');
  }
  async function restore() {
    const fs = await pickFiles('application/json,.json'); if (!fs.length) return;
    try { const d = JSON.parse(await fs[0].text()); if (d.app !== 'titvi-library') throw 0;
      let n = 0; (d.items || []).forEach((x) => { if (!byId(x.id)) { D.items.push(x); n++; } }); (d.notes || []).forEach((x) => { if (!D.notes.some((y) => y.id === x.id)) D.notes.push(x); }); (d.cards || []).forEach((x) => { if (!D.cards.some((y) => y.id === x.id)) D.cards.push(x); }); Object.assign(D.log, d.log || {}); (d.folders || []).forEach((f) => { if (!D.folders.some((y) => y.id === f.id)) D.folders.push(f); });
      save(); render(); toast('रिस्टोअर झालं ✓ (' + MR(n) + ' नवीन)');
    } catch (e) { alert('ही टिटवी लायब्ररीची बॅकअप फाइल वाटत नाही.'); }
  }
  async function importPack(f) {
    try { const d = JSON.parse(await f.text()); if (d.app !== 'titvi-pack') throw 0;
      const it = { id: uid('p'), kind: 'note', title: 'स्टडी पॅक: ' + (d.title || ''), text: (d.notes || []).map((n) => '• ' + (n.text || '') + (n.note ? ', ' + n.note : '')).join('\n'), cat: guessCat(d.title), added: Date.now(), size: f.size };
      D.items.unshift(it); (d.notes || []).forEach((n) => D.notes.push(Object.assign({}, n, { id: uid('n'), itemId: it.id }))); (d.cards || []).forEach((c) => D.cards.push(Object.assign({}, c, { id: uid('c'), itemId: it.id, due: Date.now(), ivl: 0 })));
      save(); toast('स्टडी पॅक आयात ✓ ' + MR((d.cards || []).length) + ' फ्लॅशकार्ड्स');
    } catch (e) { alert('स्टडी पॅक उघडता आला नाही.'); }
  }

  // ---------- १७. PIN लॉक ----------
  async function pinHash(p) { try { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('titvi-lib:' + p)); return Array.from(new Uint8Array(h)).map((x) => x.toString(16).padStart(2, '0')).join(''); } catch (e) { let h = 0; for (const c of 'titvi' + p) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h; } }
  function lockView() {
    const stage = S.pinStage || (D.set.pinHash ? 'unlock' : 'new1');
    const titles = { unlock: ['खाजगी फोल्डर', 'उघडण्यासाठी तुमचा ४ अंकी PIN टाका'], new1: ['नवीन PIN ठरवा', '४ अंक निवडा, लक्षात ठेवा'], new2: ['PIN पुन्हा टाका', 'खात्रीसाठी तोच PIN'], old: ['जुना PIN टाका', 'PIN बदलण्यासाठी'] };
    const [t, s] = titles[stage]; const locked = S.lockUntil > Date.now();
    const key = (d) => `<button class="lb-key" onclick="TL.pinKey('${d}')" ${locked ? 'disabled' : ''}>${MR(d)}</button>`;
    return `<div class="lb-pg lock"><div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button></div>
      <div class="lb-lockc"><div class="lb-lockic">${I('lock', 74)}</div><h1>${t}</h1><small>${locked ? 'खूप चुकीचे प्रयत्न, ' + MR(Math.ceil((S.lockUntil - Date.now()) / 1000)) + ' सेकंद थांबा' : s}</small>
      <div class="lb-dots4" role="img" aria-label="${MR(S.pinBuf.length)} अंक टाकले">${[0, 1, 2, 3].map((i) => `<i class="${i < S.pinBuf.length ? 'on' : ''}"></i>`).join('')}</div></div>
      <div class="lb-keys">${['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(key).join('')}<span></span>${key('0')}<button class="lb-key bk" onclick="TL.pinDel()" aria-label="मागचा अंक पुसा">${ic('bksp', 26)}</button></div>
      <div class="lb-lockf">${stage === 'unlock' && D.set.pinQ ? '<button class="lb-link" onclick="TL.pinForgot()">PIN विसरलात? बॅकअप प्रश्नाने उघडा</button>' : ''}<small>३ चुकीच्या प्रयत्नांनंतर ३० सेकंद थांबावं लागेल</small></div></div>`;
  }
  async function pinKey(d) {
    if (S.lockUntil > Date.now() || S.pinBuf.length >= 4) return;
    S.pinBuf += d; if (navigator.vibrate) navigator.vibrate(12); render();
    if (S.pinBuf.length < 4) return;
    const p = S.pinBuf; S.pinBuf = ''; const stage = S.pinStage || (D.set.pinHash ? 'unlock' : 'new1');
    await new Promise((r) => setTimeout(r, 120));
    if (stage === 'new1') { S.pinTmp = p; S.pinStage = 'new2'; render(); return; }
    if (stage === 'new2') {
      if (p !== S.pinTmp) { toast('PIN जुळला नाही, पुन्हा ठरवा'); S.pinStage = 'new1'; render(); return; }
      D.set.pinHash = await pinHash(p); save(); S.unlocked = true;
      sheet('बॅकअप प्रश्न (PIN विसरल्यास)', `<input id="lbPQ" class="lb-in" placeholder="प्रश्न (उदा. माझ्या शाळेचं नाव?)"><input id="lbPA" class="lb-in" placeholder="उत्तर">`, async () => { const q = document.getElementById('lbPQ').value.trim(), a = document.getElementById('lbPA').value.trim().toLowerCase(); if (q && a) { D.set.pinQ = q; D.set.pinA = await pinHash('a:' + a); save(); } afterUnlock(); }, 'जतन करा', () => afterUnlock());
      toast('PIN ठरला ✓'); return;
    }
    if (stage === 'old') { if (await pinHash(p) === D.set.pinHash) { S.pinStage = 'new1'; render(); } else wrong(); return; }
    if (await pinHash(p) === D.set.pinHash) { S.unlocked = true; S.wrong = 0; afterUnlock(); } else wrong();
  }
  function wrong() { S.wrong++; if (navigator.vibrate) navigator.vibrate([60, 40, 60]); if (S.wrong >= 3) { S.lockUntil = Date.now() + 30000; S.wrong = 0; const t = setInterval(() => { if (S.view !== 'lock') { clearInterval(t); return; } render(); if (S.lockUntil <= Date.now()) clearInterval(t); }, 1000); } toast('चुकीचा PIN'); render(); }
  function afterUnlock() {
    const n = S.lockNext; S.lockNext = ''; S.pinStage = '';
    S.view = S.stack.pop() || 'home';
    if (n === 'addPrivate') { addPrivate(); return; }
    if (n === 'memories') { go('memories'); return; }
    if (n === 'memlock') { D.set.memLock = true; save(); go('memories'); toast('आठवणी PIN ने लॉक ✓'); return; }
    if (n && n.startsWith('open:')) { render(); open(n.slice(5)); return; }
    if (n === 'private' || !n) { go('private'); return; }
    render();
  }
  function pinForgot() {
    sheet(esc(D.set.pinQ), `<input id="lbFA" class="lb-in" placeholder="उत्तर">`, async () => { const a = document.getElementById('lbFA').value.trim().toLowerCase(); if (await pinHash('a:' + a) === D.set.pinA) { S.pinStage = 'new1'; S.unlocked = true; render(); toast('बरोबर, नवीन PIN ठरवा'); } else { toast('उत्तर चुकीचं'); return false; } }, 'तपासा');
  }
  function pinSetup() { S.lockNext = 'none'; S.pinStage = D.set.pinHash ? 'old' : 'new1'; go('lock'); }
  function openPrivate() { if (!D.set.pinHash) { S.lockNext = 'private'; S.pinStage = 'new1'; go('lock'); return; } if (!S.unlocked) { S.lockNext = 'private'; S.pinStage = 'unlock'; go('lock'); return; } go('private'); }
  function privateView() {
    const list = D.items.filter((x) => x.private);
    return `<div class="lb-pg">${head('खाजगी फोल्डर', 'PIN लॉक • फक्त तुम्हाला', 'lock', `<button class="lb-grad lb-add" onclick="TL.addPrivate()">${ic('plus', 15)}जोडा</button>`)}
      ${list.length ? `<div class="lb-list">${list.map((x) => `<div class="lb-li"><button class="lb-lim" onclick="TL.open('${x.id}')">${fileIcon(x, 40)}<div><b>${U(x.title)}</b><small>${fmtSize(x.size)} • ${ago(x.added)}</small></div></button><button class="lb-dots" onclick="TL.itemMenu('${x.id}')" aria-label="पर्याय">${ic('more', 18)}</button></div>`).join('')}</div>`
        : empty('folderr', 'खाजगी फोल्डर रिकामा आहे', 'आधार, जमीन कागद, गुणपत्रिका… इथे ठेवा, PIN शिवाय कोणालाही दिसणार नाहीत.')}
      <button class="lb-pill" style="margin:14px" onclick="TL.lockNow()">${I('lock', 22)} आत्ता लॉक करा</button></div>`;
  }

  // ---------- १५. शेअर ----------
  function maskSafe(t) { return String(t || '').replace(/(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}/g, '••••• •••••').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '•••@•••'); }
  function share(o) {
    const it = o.item || null; const chats = (window.titviChatList && window.titviChatList()) || [];
    const hasText = !!(o.text || (it && (it.text || it.url)));
    S.shareO = o; S.shareTo = (chats[0] || {}).id || ''; S.shareSafe = { notes: true, nums: true, page: false };
    const tgt = (id, label, inner, on) => `<button class="lb-tgt ${on ? 'on' : ''}" data-id="${id}" onclick="TL.shareTo('${id}')"><span>${inner}</span><small>${esc(label)}</small></button>`;
    const html = `<small class="lb-ssub">${esc(o.title || (it && it.title) || '')}</small>
      <div class="lb-tgts">${chats.slice(0, 8).map((c, i) => tgt(c.id, c.name, `<b>${esc(c.name.slice(0, 2))}</b>`, i === 0)).join('')}${hasText ? tgt('_status', 'माझा स्टेटस', I('ring', 52)) : ''}${tgt('_copy', 'लिंक कॉपी', I('link', 40))}</div>
      ${hasText ? `<div class="lb-safe"><div class="h">${I('lock', 40)}<div><b>शेअर-सेफ कॉपी</b><small>पाठवण्याआधी वैयक्तिक माहिती काढा</small></div><em>नवीन</em></div>
        <label class="lb-check"><input type="checkbox" checked onchange="TL.shareOpt('notes',this.checked)"> माझ्या खाजगी नोट्स लपवा</label>
        <label class="lb-check"><input type="checkbox" checked onchange="TL.shareOpt('nums',this.checked)"> फोन नंबर व ई-मेल लपवा</label>
        ${o.page && it && isPdf(it) ? '<label class="lb-check"><input type="checkbox" onchange="TL.shareOpt(\'page\',this.checked)"> पुस्तकातलं मूळ पान फोटो म्हणून जोडा</label>' : ''}</div>` : ''}
      ${it && (D.notes.some((n) => n.itemId === it.id) || D.cards.some((c) => c.itemId === it.id)) ? `<div class="lb-pack"><div class="h">${I('ebook', 40)}<div><b>स्टडी पॅक, एका क्लिकमध्ये</b><small>नोट्स, हायलाइट्स व फ्लॅशकार्ड्स एका छोट्या फाइलमध्ये</small></div></div><div class="lb-packg"><span>${MR(D.notes.filter((n) => n.itemId === it.id && n.type === 'highlight').length)} हायलाइट्स</span><span>${MR(D.notes.filter((n) => n.itemId === it.id && n.type === 'note').length)} नोट्स</span><span>${MR(D.cards.filter((c) => c.itemId === it.id).length)} फ्लॅशकार्ड्स</span><span>${MR(D.notes.filter((n) => n.itemId === it.id && n.type === 'mistake').length)} चुकलेले प्रश्न</span></div><label class="lb-check"><input type="checkbox" id="lbPackOn"> स्टडी पॅक सोबत पाठवा</label></div>` : ''}`;
    sheet('शेअर करा', html, () => doShare(), 'पाठवा');
  }
  async function doShare() {
    const o = S.shareO, it = o.item, to = S.shareTo, safe = S.shareSafe;
    let text = o.text || (it ? (it.kind === 'link' ? it.title + '\n' + it.url : it.text || '') : '');
    if (o.note && !safe.notes) text += '\nनोट: ' + o.note;
    if (safe.nums) text = maskSafe(text);
    if (o.text) text = `📖 ${o.title || (it && it.title) || ''}${o.page ? ', पान ' + MR(o.page) : ''}\n“${text}”\n— टिटवी लायब्ररी`;
    if (to === '_copy') { copy(text || (it && it.title) || ''); return; }
    if (to === '_status') { if (window.openTab) window.openTab('status'); setTimeout(() => window.stTextNew && window.stTextNew(text.slice(0, 280)), 250); return; }
    const chat = ((window.titviChatList && window.titviChatList()) || []).find((c) => c.id === to);
    if (!chat || !window.addChatAttachmentTo) { toast('चॅट निवडा'); return false; }
    if (text) window.addChatAttachmentTo(chat.id, { text });
    if (it && it.mediaId && !o.text) window.addChatAttachmentTo(chat.id, isImg(it) ? { type: 'image', mediaId: it.mediaId, text: '' } : { type: 'file', mediaId: it.mediaId, name: it.name || it.title, size: it.size, mime: it.mime, text: it.name || it.title });
    if (safe.page && it && o.page && TL.pageImage) { const b = await TL.pageImage(it, o.page); if (b) window.addChatAttachmentTo(chat.id, { type: 'image', mediaId: await media().put(b), text: '' }); }
    if (document.getElementById('lbPackOn') && document.getElementById('lbPackOn').checked && it) {
      const pack = { app: 'titvi-pack', v: 1, title: it.title, notes: D.notes.filter((n) => n.itemId === it.id && n.type !== 'voice').map((n) => ({ type: n.type, page: n.page, text: safe.nums ? maskSafe(n.text) : n.text, note: safe.notes ? '' : n.note, q: n.q, opts: n.opts, correct: n.correct })), cards: D.cards.filter((c) => c.itemId === it.id).map((c) => ({ q: c.q, a: c.a, page: c.page })) };
      const blob = new Blob([JSON.stringify(pack)], { type: 'application/json' }); const name = it.title.slice(0, 40) + ' स्टडी पॅक.titvi.json';
      window.addChatAttachmentTo(chat.id, { type: 'file', mediaId: await media().put(blob), name, size: blob.size, mime: 'application/json', text: name });
    }
    toast(chat.name + ' यांना पाठवलं ✓');
  }
  async function copy(t) { const done = () => toast('कॉपी केलं ✓ चॅटमध्ये पेस्ट करा'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, async () => { (await window.titviPrompt('कॉपी करा:', t)); }); else (await window.titviPrompt('कॉपी करा:', t)); }

  // ---------- रेंडर व नेव्हिगेशन ----------
  const V = { home: homeView, search: searchView, books: booksView, saved: savedView, files: filesView, memories: memoriesView, storage: storageView, lock: lockView, private: privateView };
  function hydrate() { document.querySelectorAll('img[data-media]:not([src])').forEach(async (im) => { const u = await media().url(im.dataset.media); if (u) im.src = u; }); }
  function render(force) {
    const v = document.getElementById('mainView'); if (!v) return;
    if (!force && !v.querySelector('.lb-wrap')) return;
    const fn = V[S.view] || (TL.V && TL.V[S.view]) || homeView;
    const dark = (S.view === 'audio' || S.view === 'player') && document.body.classList.contains('theme-dark');
    v.innerHTML = `<div class="lb-wrap ${dark ? 'dark' : ''}" data-view="${S.view}">${fn()}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    document.body.classList.add('lib-full'); // होमवरही ॲपचा वरचा भाग लपवा — लायब्ररीचा स्वतःचा हेडर आहे
    hydrate();
    if (S.view === 'search') { const q = document.getElementById('lbQ'); if (q && !S.q) setTimeout(() => q.focus(), 60); if (S.q) runSearch(); }
    if (TL.after && TL.after[S.view]) TL.after[S.view]();
    if (!force) v.scrollTop = S.keepScroll ? v.scrollTop : 0;
  }
  function go(view) { if (S.view !== view) S.stack.push(S.view); S.view = view; render(true); document.getElementById('mainView') && (document.getElementById('mainView').scrollTop = 0); }
  function back() { if (TL.beforeBack && TL.beforeBack[S.view] && TL.beforeBack[S.view]() === false) return true; S.view = S.stack.pop() || 'home'; if (S.view === 'lock') S.view = S.stack.pop() || 'home'; render(true); return true; }
  window.libHandleBack = () => {
    if (document.getElementById('lbSheet')) { closeSheet(); return true; }
    const w = document.querySelector('#mainView .lb-wrap'); if (!w) return false;
    if (S.view !== 'home') return back();
    return false;
  };
  window.renderLibraryModule = function () {
    S.view = 'home'; S.stack = []; S.unlocked = false; render(true);
    if (!S.est && navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then((e) => { S.est = e; if (S.view === 'home' || S.view === 'storage') render(); }).catch(() => {});
    setTimeout(bgWork, 2500);
    return true;
  };
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-tab]')) { document.body.classList.remove('lib-full'); closeSheet(true); } }, true);
  // जुने कॅशे आपोआप साफ (दिवसातून एकदा)
  setTimeout(() => { if (D.set.autoClean && D.lastClean !== dayKey()) { D.lastClean = dayKey(); cleanCache(D.set.autoClean); } }, 8000);

  // ---------- सार्वजनिक ----------
  const TL = window.TL = Object.assign(window.TL || {}, {
    D, S, save, render, go, back, esc, MR, toast, I, ic, fmtSize, ago, dayKey, uid, sheet, closeSheet, menu, head, chip, cover, empty, hydrate, byId, logAdd, streak, isPdf, isTxt, isImg, isVid, isAud, catName, guessCat, CATS,
    media, openPdf, makeCover, extractText, textOf, TEXTS, addFiles, pickFiles, share, copy, dictate, recordVoice, itemMenu, open, download, removeItem, fileIcon,
    addSheet, addKind, noteEditor, linkSave, addPrivate, scanAdd, scanDel: (i) => { const p = SCAN.pages.splice(i, 1)[0]; if (p) URL.revokeObjectURL(p.url); scanSheet(); }, scanDoc: (v) => { SCAN.doc = v; },
    importChat: (id) => { importChatFile(id); addSheet(); }, offlineInfo: () => toast(`${MR(D.items.filter((x) => x.mediaId).length)} फाइल्स फोनमध्येच आहेत, इंटरनेटशिवाय उघडतात ${navigator.onLine ? '' : '(सध्या ऑफलाइन)'}`),
    voiceSearch, qIn, qSet: (v) => { S.q = v; render(); }, qType: (k) => { S.qType = k; render(); }, qTagPick: () => menu('टॅग', [{ label: 'सगळे', fn: () => { S.qTag = ''; render(); } }].concat(CATS.map(([k, l, ill]) => ({ label: l, ill, fn: () => { S.qTag = k; render(); } })))),
    qDatePick: () => menu('तारीख', [['any', 'कधीही'], ['today', 'आज'], ['week', 'या आठवड्यात'], ['month', 'या महिन्यात']].map(([k, l]) => ({ label: l, ill: 'cal', fn: () => { S.qDate = k; render(); } }))),
    books: (c) => { S.bookCat = c || 'all'; go('books'); }, bookCat: (c) => { S.bookCat = c; if (c === 'free' && !S.free.list.length && !S.free.loading) freeSearch(''); render(); }, freeSearch,
    bookSortPick: () => menu('क्रम', [['recent', 'अलीकडे उघडलेले'], ['name', 'नावानुसार'], ['progress', 'प्रगतीनुसार']].map(([k, l]) => ({ label: l, ill: 'tag', fn: () => { S.bookSort = k; render(); } }))),
    toggleSet: (k) => { D.set[k] = !D.set[k]; save(); render(); }, savedSrc: (k) => { S.savedSrc = k; render(); }, savedOpenV: (id) => { const x = chBookmarks().find((y) => y.id === id); if (x) savedOpen(x); },
    files: (t) => { S.fileType = t || 'all'; S.folder = ''; go('files'); }, fileType: (t) => { S.fileType = t; render(); }, toggleGrid: () => { S.fileGrid = !S.fileGrid; render(); }, setFolder: (f) => { S.folder = S.folder === f ? '' : f; render(); },
    fileSortPick: () => menu('क्रम', [['date', 'तारीख'], ['size', 'आकार'], ['name', 'नाव']].map(([k, l]) => ({ label: l, ill: 'tag', fn: () => { S.fileSort = k; render(); } }))), newFolder: async () => { const n = (await window.titviPrompt('फोल्डरचं नाव:')); if (n && n.trim()) { D.folders.push({ id: uid('d'), name: n.trim() }); save(); render(); } }, dupSheet,
    openMemories, memChip: (k) => { S.memChip = k; render(); }, memOpen, memRepost, memDel, collage, memLock,
    refreshStore, cleanCache: () => cleanCache(0), autoCleanPick: () => menu('जुने कॅशे साफ करा', [[7, '७ दिवसांनी'], [30, '३० दिवसांनी'], [90, '९० दिवसांनी'], [0, 'कधीच नाही']].map(([k, l]) => ({ label: l, ill: 'hour', fn: () => { D.set.autoClean = k; save(); render(); } }))), backup, restore,
    pinKey, pinDel: () => { S.pinBuf = S.pinBuf.slice(0, -1); render(); }, pinForgot, pinSetup, openPrivate, lockNow: () => { S.unlocked = false; toast('लॉक केलं 🔒'); back(); },
    shareTo: (id) => { S.shareTo = id; document.querySelectorAll('#lbSheet .lb-tgt').forEach((b) => b.classList.toggle('on', b.dataset.id === id)); }, shareOpt: (k, v) => { S.shareSafe[k] = v; },
    notes: (id) => { S.notesItem = id || ''; go('notes'); }, maskSafe, V: TL_V()
  });
  function notesOf(id) { TL.notes(id); }
  function TL_V() { return (window.TL && window.TL.V) || {}; }
})();

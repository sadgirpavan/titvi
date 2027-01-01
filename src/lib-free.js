// टिटवी लायब्ररी: मोफत पुस्तकं
// • विकिस्रोत (मराठी, हिंदी, संस्कृत… लेखकाचे हक्क संपलेली किंवा मोफत वाटायला परवानगी असलेली पुस्तकं) • Project Gutenberg (इंग्रजी आणि इतर)
// पुस्तक एकदा उघडलं की पूर्ण फोनमध्ये जतन होतं आणि आपल्याच वाचकात उघडतं, नंतर इंटरनेट लागत नाही.
(function () {
  const TL = window.TL; if (!TL) return;
  const { D, S, esc, MR, toast, I, ic, save, uid } = TL, U = (s) => '<span data-notr>' + esc(s) + '</span>';
  // w = विकिस्रोत, g = Gutenberg
  const W = 'mr hi sa gu bn kn te ta ml pa or as ar fa he tr ru uk ja ko id vi th ro cs bg sr hr no da pl ca sk sl et lt mk be az hy is la eu gl jv my cy yi'.split(' '), G = 'en fr de es it pt nl fi sv zh el hu eo tl'.split(' ');
  const NAME = { la: 'Latina', yi: 'ייִדיש', be: 'Беларуская', mk: 'Македонски', is: 'Íslenska', eu: 'Euskara', gl: 'Galego', cy: 'Cymraeg', jv: 'Basa Jawa', my: 'မြန်မာ', hy: 'Հայերեն', az: 'Azərbaycanca', et: 'Eesti', lt: 'Lietuvių', sk: 'Slovenčina', sl: 'Slovenščina', ca: 'Català', no: 'Norsk', da: 'Dansk', hr: 'Hrvatski', sr: 'Српски', bg: 'Български', sa: 'संस्कृतम्', or: 'ଓଡ଼ିଆ', as: 'অসমীয়া', eo: 'Esperanto' }, ALL = ['mr', 'hi', 'en', 'sa', ...W.slice(3), ...G.slice(1)];
  const nameOf = (c) => NAME[c] || String(((window.TITVI_LANGS || []).find((x) => x[0] === c) || [0, c.toUpperCase()])[1]).replace(/\s*\([^)]*\)$/, '');
  const F = S.free = { lang: '', q: '', list: [], show: 40, next: null, total: 0, loading: false, err: '', run: 0, job: null };
  const isW = (c) => W.includes(c), appL = () => (window.getAppLang ? window.getAppLang() : 'mr'), inIndia = () => new Date().getTimezoneOffset() === -330 || 'mr hi sa gu bn kn te ta ml pa or as ne ur kok mai brx doi ks mni sat sd'.split(' ').includes(appL()), rt = () => { if (S.view === 'search') net(); else if (S.view === 'books' && S.bookCat === 'free') TL.render(); };

  // ---------- इंटरनेट: फोनमध्ये थेट, नाहीतर ब्राउझरची पद्धत ----------
  const native = () => { const P = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.Plugins && window.Capacitor.Plugins.CapacitorHttp; return P && P.get ? P : null; };
  async function web(url, asText) { const c = new AbortController(), t = setTimeout(() => c.abort(), asText ? 40000 : 15000); try { const r = await fetch(url, { signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return asText ? await r.text() : await r.json(); } finally { clearTimeout(t); } }
  async function phone(url, asText) { const r = await native().get({ url, headers: {}, params: {}, responseType: asText ? 'text' : 'json', connectTimeout: 12000, readTimeout: asText ? 40000 : 15000 }); if (r.status !== 200) throw new Error('HTTP ' + r.status); return asText ? String(r.data) : typeof r.data === 'string' ? JSON.parse(r.data) : r.data; }
  async function get(url, asText) { const l = native() ? (asText ? [phone, web] : [web, phone]) : [web]; let e; for (const f of l) { try { return await f(url, asText); } catch (x) { e = x; } } throw e; }
  const api = (c, q) => get(`https://${c}.wikisource.org/w/api.php?` + new URLSearchParams({ format: 'json', formatversion: '2', origin: '*', ...q }));
  const dig = (s) => String(s).replace(/[\u0660-\u0669\u06F0-\u06F9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F]/g, (d) => { const n = d.charCodeAt(0); return n < 0x06F0 ? n - 0x0660 : n < 0x0900 ? n - 0x06F0 : (n - 0x0966) % 128; });
  // "रात्र पहिली, दुसरी, तिसरी…" अक्षरांत लिहिलेले क्रमही बरोबर लागतात
  const ORD = 'पहिल दुसर तिसर चौथ पाचव सहाव सातव आठव नवव दहाव अकराव बाराव तेराव चौदाव पंधराव सोळाव सतराव अठराव एकोणिसाव विसाव एकविसाव बाविसाव तेविसाव चोविसाव पंचविसाव सव्विसाव सत्ताविसाव अठ्ठाविसाव एकोणतिसाव तिसाव एकतिसाव बत्तिसाव तेहतिसाव चौतिसाव पस्तिसाव छत्तिसाव सदतिसाव अडतिसाव एकोणचाळिसाव चाळिसाव एकेचाळिसाव बेचाळिसाव'.split(' ');
  const ord = (t) => { for (const w of String(t).split('/').pop().replace(/ी/g, 'ि').split(/\s+/)) { const i = ORD.findIndex((x) => w.startsWith(x)); if (i >= 0) return i + 1; } return 0; };
  const byNo = (a, b) => (ord(a) && ord(b) && ord(a) - ord(b)) || dig(a).localeCompare(dig(b), undefined, { numeric: true });

  // ---------- यादी ----------
  // विकिस्रोत: "पुस्तक/प्रकरण" अशी पानं येतात, ती एका पुस्तकात जोडतो
  function group(titles, m, c) { const o = []; titles.forEach((t) => { const k = t.split('/')[0].trim(); if (!k) return; let b = m.get(c + ':' + k); if (!b) { b = { w: c, title: k, author: '', n: 0 }; m.set(c + ':' + k, b); o.push(b); } if (t !== k) b.n++; }); return o; }
  async function wPart(run) {
    // मराठी, हिंदी अशा भाषांची पूर्ण यादी एकदम; खूप मोठी असेल तर उरलेली "आणखी" वर
    const c = F.lang; for (let i = 0; i < (isW(c) ? 14 : 2); i++) {
      const j = await api(c, { action: 'query', list: 'allpages', apnamespace: '0', apfilterredir: 'nonredirects', apminsize: '400', aplimit: '500', ...(F.next ? { apcontinue: F.next } : {}) }); if (run !== F.run) return;
      group(((j.query && j.query.allpages) || []).map((x) => x.title), F.map, c); F.list = [...F.map.values()].sort((a, b) => (b.n > 2) - (a.n > 2)); F.next = (j.continue && j.continue.apcontinue) || null; if (!F.next) break; if (!i) { F.loading = false; F.more = true; rt(); }
    }
  }
  const gRow = (b) => { const f = b.formats || {}, k = Object.keys(f).find((x) => /^text\/plain/.test(x) && !/\.zip$/.test(f[x])), pic = String(f['image/jpeg'] || ''); return { g: b.id, title: String(b.title || ''), author: (b.authors || []).map((a) => String(a.name || '').split(', ').reverse().join(' ')).join(', '), pic: /^https:\/\//.test(pic) ? pic : '', url: k && b.copyright !== true ? f[k] : '' }; };
  const gut = (c, q) => get('https://gutendex.com/books/?' + new URLSearchParams({ languages: c, ...(q ? { search: q } : {}) }));
  async function gPart(run) {
    let j; try { j = await (F.next ? get(F.next) : gut(F.lang)); } catch (e) { if (F.list.length || F.lang === 'tl' || run !== F.run) throw e; F.alt = 1; return wPart(run); } if (run !== F.run) return; // Gutenberg ची यादी आली नाही तर त्याच भाषेचं विकिस्रोत
    F.total = j.count || 0; F.next = /^https:\/\/gutendex\.com\//.test(j.next || '') ? j.next : null; F.list = F.list.concat((j.results || []).map(gRow).filter((b) => b.url));
  }
  // शोध: निवडलेली भाषा + माणसाच्या जवळच्या भाषा, सगळीकडे एकदम. इंग्रजी अक्षरांत लिहिलेलं मराठी नाव (Shyamchi aai) आधी देवनागरीत बदलतो.
  async function seek(run) {
    const q = F.q, l = appL(), ls = [...new Set([F.lang, ...(ALL.includes(l) ? [l] : []), ...(inIndia() ? ['mr', 'hi'] : []), 'en'])], latin = !/[^\u0000-\u024f]/.test(q), dv = ls.filter((c) => c === 'mr' || c === 'hi' || c === 'sa');
    const norm = (t) => String(t).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ''), add = (l2, v) => { if (run !== F.run) return; const n = norm(v), sc = (b) => (norm(b.title) === n ? 3 : norm(b.title).includes(n) ? 2 : 0) - (b.sz && b.sz < 1500 && !b.n ? 1.5 : 0) + (b.w === F.lang || (b.g && b.gl === F.lang) ? 0.5 : 0); l2.forEach((b) => { b.sc = Math.max(b.sc || 0, sc(b)); if (!F.list.includes(b)) F.list.push(b); }); F.list.sort((x, y) => y.sc - x.sc); if (F.list.length) { F.loading = false; F.more = true; rt(); } };
    let ok = 0; const W1 = async (c, v) => { const j = await api(c, { action: 'query', list: 'search', srsearch: v, srnamespace: '0', srlimit: '40', srprop: 'size' }); ok++; if (run === F.run) { const t = ((j.query && j.query.search) || []).map((x) => x.title); group(t, F.map, c); ((j.query && j.query.search) || []).forEach((x) => { const b = F.map.get(c + ':' + x.title); if (b) b.sz = x.size; }); add([...new Set(t.map((x) => F.map.get(c + ':' + x.split('/')[0].trim())).filter(Boolean))], v); } };
    const jobs = ls.filter((c) => c !== 'tl' && !(latin && dv.includes(c))).map((c) => W1(c, q)); if (!isW(F.lang)) jobs.push(gut(F.lang, q).then((j) => { ok++; add((j.results || []).map(gRow).filter((b) => b.url).map((b) => ({ ...b, gl: F.lang })), q); }));
    if (latin && dv.length) jobs.push((async () => { let v = ''; try { v = String((window.titviAsk && (await Promise.race([window.titviAsk(`"${q.slice(0, 80)}" is probably an Indian book title or author typed in Roman letters, maybe misspelled. Write only its correct name in ${dv[0] === 'hi' ? 'Hindi' : 'Marathi'} Devanagari, nothing else. If it is an English name, write the same text back.`), new Promise((r) => setTimeout(() => r(''), 9000))]))) || '').replace(/["'*“”.\n]/g, ' ').trim().slice(0, 80); } catch (e) {} if (/[\u0900-\u097f]/.test(v) && run === F.run) F.as = v; await Promise.allSettled(dv.map((c) => W1(c, F.as || q))); })());
    await Promise.allSettled(jobs); if (run === F.run && !ok) throw new Error('net');
  }
  async function load(more) {
    if (more && (F.more || F.loading)) return; const run = more ? F.run : ++F.run; F.err = ''; F.off = 0;
    if (!more) { F.list = []; F.map = new Map(); F.next = null; F.total = 0; F.show = 40; F.loading = true; F.more = false; F.alt = 0; F.as = ''; } else F.more = true; rt();
    try { await (F.q ? seek : isW(F.lang) || F.alt ? wPart : gPart)(run); if (run === F.run && !F.list.length) F.err = F.q ? 'सापडलं नाही. दुसरं नाव किंवा लेखक लिहून बघा.' : 'इथे अजून पुस्तकं नाहीत.'; }
    catch (e) { if (run === F.run) F.off = 1; if (run === F.run) F.err = navigator.onLine === false ? 'इंटरनेट बंद आहे. आधी जतन केलेली पुस्तकं "सगळी" मध्ये आहेत.' : 'यादी आणता आली नाही.'; }
    if (run === F.run) { F.loading = F.more = false; rt(); }
  }
  const keyOf = (b) => (b.g ? 'g' + b.g : b.w + ':' + b.title), have = (b) => D.items.find((x) => x.free === keyOf(b)), gone = (b) => (D.set.freeNo || []).includes(keyOf(b));
  function lang() { if (!F.lang) { const l = window.getAppLang ? window.getAppLang() : 'mr'; F.lang = D.set.freeLang && ALL.includes(D.set.freeLang) ? D.set.freeLang : ALL.includes(l) ? l : 'en'; } }
  function start() { lang(); if (F.wait) { clearTimeout(nT); F.wait(); } else if (!F.list.length && !F.loading) load(); }
  const row = (b, i) => { const c = F.lang; return `<button class="lb-li" onclick="TL.freeOpen(${i})">${b.pic ? `<img class="lb-cover" src="${esc(b.pic)}" alt="" style="width:40px;height:58px" loading="lazy">` : TL.cover(b, 40, 58)}<div><b>${U(b.title)}</b><small>${(b.w && b.w !== c ? U(nameOf(b.w)) + ' • ' : '') + (b.author ? U(b.author) : gone(b) ? 'फक्त माहिती, पूर्ण पुस्तक नाही' : b.n > 1 ? MR(b.n) + ' प्रकरणं' : 'एक भाग')}</small></div>${have(b) ? `<span class="lb-off">${ic('check', 12)} जतन</span>` : gone(b) ? '' : ic('down', 18)}</button>`; };
  // लायब्ररीच्या मुख्य शोधात: फोनमधल्या पुस्तकांखाली इंटरनेटवरची मोफत पुस्तकं
  let nT = null;
  function netFind(q) {
    q = String(q || '').trim(); clearTimeout(nT); if (q.length < 3 || !['all', 'book'].includes(S.qType)) { net(); return; }
    if (F.q === q && (F.loading || F.list.length || F.err)) { if (F.wait) nT = setTimeout(F.wait, 900); net(); return; }
    F.run++; F.q = q; F.list = []; F.err = F.as = ''; F.loading = true; net();
    F.wait = () => { F.wait = null; lang(); load(); }; nT = setTimeout(F.wait, 900);
  }
  function net() {
    const x = document.getElementById('lbNet'); if (!x) return; const q = S.q.trim(); if (q.length < 3 || F.q !== q || !['all', 'book'].includes(S.qType)) { x.innerHTML = ''; return; }
    x.innerHTML = `<div class="lb-sec">${I('ebook', 24)}<b>इंटरनेटवरची मोफत पुस्तकं</b></div>` + (F.as ? `<div class="lb-hint">“${U(F.as)}” <span>या नावानेही शोधलं.</span></div>` : '') + (F.list.length ? `<div class="lb-list">${F.list.slice(0, 20).map(row).join('')}</div>` : '')
      + (F.loading || F.more ? '<div class="lb-load">मोफत पुस्तकं शोधत आहे…</div>' : F.err ? `<div class="lb-load">${F.off ? F.err : 'हे पुस्तक मोफत पुस्तकांत सापडलं नाही. तुमच्याकडे PDF असेल तर ती लायब्ररीत जोडा.'}<br><button class="lb-pill on" style="margin-top:10px" onclick="TL.freeAgain()">पुन्हा शोधा</button></div>` : '');
    if (F.as && F.asDone !== q + F.as) { F.asDone = q + F.as; TL.localFind(); }
  }
  function html() {
    const c = F.lang, l = appL(), IN = inIndia(), top = [...new Set([c, ALL.includes(l) ? l : 'en', ...(IN ? ['mr', 'hi', 'en', 'sa'] : ['en', 'es', 'fr', 'ar', 'zh'])])].slice(0, 5), left = F.list.length - F.show, n = F.total || F.list.length;
    return `<div class="lb-chips">${top.map((x) => TL.chip(x === c, U(nameOf(x)), `TL.freeLang('${x}')`)).join('')}${TL.chip(false, 'इतर भाषा', 'TL.freeLangs()')}</div>
      <form class="lb-sfield wide" onsubmit="event.preventDefault();TL.freeSearch(document.getElementById('lbFQ').value)"><span class="lb-sico">${ic('search', 18)}</span><span class="sr">मोफत पुस्तक शोधा</span><input id="lbFQ" value="${esc(F.q)}" placeholder="पुस्तक किंवा लेखक…"><button class="lb-pill on" type="submit">शोधा</button></form>
      <div class="lb-hint">${isW(c) || F.alt ? 'विकिस्रोत वरची मोफत पुस्तकं आणि लेख.' : 'Project Gutenberg वरची मोफत पुस्तकं.'} एकदा उघडलं की पुस्तक फोनमध्ये राहतं.</div>
      ${F.loading ? '<div class="lb-load">पुस्तकं आणत आहे…</div>' : F.list.length ? `<div class="lb-sec">${I('ebook', 22)}<b>${F.as ? U(F.as) : F.q ? 'सापडलेली पुस्तकं' : 'मोफत पुस्तकं'}</b><small>${MR(n)}${F.next && !F.total ? '+' : ''}</small></div><div class="lb-list">${F.list.slice(0, F.show).map(row).join('')}</div>` : ''}
      ${F.err ? `<div class="lb-load">${F.err}<br><button class="lb-pill on" style="margin-top:10px" onclick="TL.freeAgain()">पुन्हा आणा</button></div>` : F.loading ? '' : F.more ? '<div class="lb-load">आणखी पुस्तकं आणत आहे…</div>' : left > 0 || F.next ? '<div class="lb-load"><button class="lb-pill on" onclick="TL.freeMore()">आणखी पुस्तकं दाखवा</button></div>' : ''}`;
  }

  // ---------- पुस्तक आणणं ----------
  const BLOCK = /^(P|DIV|H[1-6]|LI|TR|BLOCKQUOTE|DD|DT|SECTION|PRE|CENTER|TABLE|UL|OL|DL|POEM|HR)$/;
  function plain(h) {
    const d = new DOMParser().parseFromString(h, 'text/html'); // DOMParser: त्यातला कोड किंवा चित्रं चालत नाहीत
    d.querySelectorAll('style,script,.noprint,.ws-noexport,.mw-editsection,.pagenum,.ws-pagenum,.pagenumber,sup.reference,.toc,.navbox,.metadata,.mw-empty-elt,.licenseContainer,.catlinks,#headertemplate,.headertemplate,.wst-header,.ws-header').forEach((x) => x.remove());
    let o = ''; const walk = (n) => { for (const x of n.childNodes) { if (x.nodeType === 3) { o += x.nodeValue.replace(/\s+/g, ' '); continue; } if (x.nodeType !== 1) continue; if (x.tagName === 'BR') { o += '\n'; continue; } const b = BLOCK.test(x.tagName); if (b) o += '\n\n'; else if (x.tagName === 'TD') o += ' '; walk(x); if (b) o += '\n\n'; } }; walk(d.body);
    return { t: o.replace(/[ \t\u00a0]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim(), links: [...d.querySelectorAll('a[title]')].filter((a) => !a.classList.contains('new') && !a.classList.contains('extiw')).map((a) => a.getAttribute('title')) };
  }
  // वाक्य किंवा शब्द न तोडता पानं
  function cut(t, max) { const o = []; t = String(t); while (t.length > max) { const s = t.slice(0, max); let k = s.lastIndexOf('\n'); if (k < max * 0.5) k = Math.max(s.lastIndexOf('. '), s.lastIndexOf('। '), s.lastIndexOf('? '), s.lastIndexOf('! ')) + 1; if (k < max * 0.5) k = s.lastIndexOf(' '); if (k < max * 0.3) k = max; o.push(t.slice(0, k).trim()); t = t.slice(k).trim(); } if (t) o.push(t); return o; }
  async function wBook(b, job) {
    const pre = b.title + '/', page = async (t) => { for (let i = 0; ; i++) { try { const j = await api(b.w, { action: 'parse', page: t, prop: 'text', redirects: '1', disableeditsection: '1', disablelimitreport: '1' }); if (!j.parse) return { t: '', links: [] }; return plain(j.parse.text); } catch (e) { if (i > 1 || job.stop) throw e; await new Promise((r) => setTimeout(r, 1500 * (i + 1))); } } };
    const root = await page(b.title), subs = new Set(); let nx = null;
    do { const j = await api(b.w, { action: 'query', list: 'allpages', apnamespace: '0', apfilterredir: 'nonredirects', apprefix: pre, aplimit: '500', ...(nx ? { apcontinue: nx } : {}) }); ((j.query && j.query.allpages) || []).forEach((x) => subs.add(x.title)); nx = j.continue && j.continue.apcontinue; } while (nx && !job.stop);
    // फक्त नावाचं पान (एकाच नावाची दोन पुस्तकं, किंवा पुढच्या पानाची लिंक): त्या लिंकवरचं खरं पुस्तक आणतो
    if (!subs.size && root.t.length < 900 && !job.hop && !job.stop) {
      const key = b.title.replace(/\s*\(.*?\)\s*$/, ''), to = [...new Set(root.links)].filter((t) => t !== b.title && t.split('/')[0] !== b.title && t.includes(key) && !/^[^\s:]+:/.test(t)).slice(0, 6); job.hop = 1; let best = null;
      for (const t of [...new Set(to.map((x) => x.split('/')[0]))]) { const r = await wBook({ ...b, title: t }, job).catch(() => []), n = r.reduce((a, x) => a + x.t.length, 0); if (n > 900 && (!best || n > best.n)) best = { r, n }; }
      if (best) return best.r; if (/निःसंदिग्धीकरण|नि:संदिग्धीकरण|निसंदिग्धीकरण|बहुविकल्पी|disambiguation/i.test(root.t) || root.t.length < 160) throw Object.assign(new Error('stub'), { stub: 1 });
    }
    const first = [...new Set(root.links)].filter((t) => subs.has(t)), rest = [...subs].filter((t) => !first.includes(t)).sort(byNo), list = [...first, ...rest], got = new Array(list.length); let i = 0, n = 0;
    const one = async () => { while (i < list.length && !job.stop) { const k = i++; got[k] = (await page(list[k])).t; job.at(++n, list.length); } }; await Promise.all([one(), one(), one()]);
    return [{ h: b.title, t: root.t }, ...list.map((t, k) => ({ h: t.slice(pre.length), t: got[k] }))].filter((x) => x.t);
  }
  async function gBook(b) {
    const t = (await get(b.url.replace(/^http:/, 'https:'), true)).replace(/\r/g, '').replace(/^\uFEFF/, ''); if (t.length < 200 || /^\s*<(!doctype|html)/i.test(t)) throw new Error('text');
    // ७० अक्षरांवर तोडलेल्या ओळी जोडतो; कविता तशीच
    const ps = t.split(/\n{2,}/).map((p) => { const l = p.split('\n'); return l.length > 1 && l.slice(0, -1).every((x) => x.length > 50) ? l.map((x) => x.trim()).join(' ') : p; }), o = [{ h: '', t: '' }];
    ps.forEach((p, k) => { const s = p.trim(); if (/^(chapter|book|part|act|canto|chapitre|kapitel|cap[ií]tulo|capitolo|hoofdstuk|luku|第.{1,6}[章回])\b.{0,70}$/i.test(s) || /^第.{1,6}[章回]/.test(s)) o.push({ h: s.slice(0, 70), t: s }); else o[o.length - 1].t += (o[o.length - 1].t ? '\n\n' : '') + p; });
    return o.filter((x) => x.t.trim());
  }
  async function freeOpen(i) {
    const b = F.list[i]; if (!b) return; let old = have(b); if (old && b.w && old.pages === 1 && old.size < 2600 && !old.chk) { D.items.splice(D.items.indexOf(old), 1); TL.media().del(old.textId); save(); old = null; } if (old) { TL.open(old.id); return; } if (F.job) return;
    const job = F.job = { stop: false, at: (n, m) => { const e = document.getElementById('lbFJ'); if (e) e.textContent = `${MR(n)} / ${MR(m)} भाग आले`; const w = document.getElementById('lbFJb'); if (w) w.style.width = Math.round(n / m * 100) + '%'; } };
    const end = () => { job.stop = true; if (F.job === job) F.job = null; };
    TL.sheet('पुस्तक आणत आहे', `<div class="lb-menu" style="text-align:center;padding:6px 0 12px">${I('ebook', 64)}<p style="margin:8px 0"><b>${U(b.title)}</b></p><i class="lb-bar big"><i id="lbFJb" style="width:4%"></i></i><p id="lbFJ" class="lb-hint c">थोडा वेळ थांबा…</p></div>`, null, '', end);
    try {
      const ch = b.g ? await gBook(b) : await wBook(b, job); if (job.stop) return; const pages = [], out = [];
      ch.forEach((c) => { if (c.h) out.push({ title: c.h.slice(0, 60), page: pages.length + 1 }); cut((c.h && !c.t.startsWith(c.h) ? c.h + '\n\n' : '') + c.t, 1700).forEach((p) => pages.push(p)); });
      if (!pages.length) throw new Error('empty');
      const blob = new Blob([JSON.stringify(pages)], { type: 'application/json' }), textId = await TL.media().put(blob); if (!textId) throw Object.assign(new Error('full'), { full: 1 }); if (job.stop) { TL.media().del(textId); return; }
      const it = { id: uid('i'), kind: 'book', title: b.title, name: b.title + '.txt', mime: 'text/plain', size: blob.size, textId, free: keyOf(b), author: b.author || '', outline: out.length > 1 ? out.slice(0, 200) : [], from: b.g ? 'https://www.gutenberg.org/ebooks/' + b.g : `https://${b.w}.wikisource.org/wiki/` + encodeURIComponent(b.title.replace(/ /g, '_')), cat: /चरित्र|biograph/i.test(b.title) ? 'आत्मचरित्र' : TL.catName(TL.guessCat(b.title)) === 'इतर' ? 'साहित्य' : TL.guessCat(b.title), added: Date.now(), page: 1, pages: pages.length, chk: 1 };
      D.items.unshift(it); if (!save()) { D.items.shift(); TL.media().del(textId); return; } F.job = null; TL.closeSheet(true); rt(); TL.open(it.id);
    } catch (e) {
      if (job.stop) return; F.job = null; TL.closeSheet(true); if (e.stub && !gone(b)) { D.set.freeNo = [keyOf(b), ...(D.set.freeNo || [])].slice(0, 60); save(); } if (e.stub) { if (document.getElementById('lbNet')) { net(); TL.localFind(); } else rt(); }
      toast(e.full ? 'फोनमध्ये जागा कमी आहे' : e.stub ? 'या नावाचं फक्त माहितीचं पान आहे, पूर्ण पुस्तक अजून तिथे नाही.' : e.message === 'empty' ? 'या पुस्तकाचा मजकूर अजून तयार नाही. दुसरं निवडा.' : navigator.onLine === false ? 'इंटरनेट बंद आहे' : 'पुस्तक आणता आलं नाही. पुन्हा दाबा.');
    } finally { if (F.job === job) F.job = null; }
  }
  Object.assign(TL, {
    netFind, freeHtml: html, freeStart: start, freeOpen, freeAgain: () => load(!!F.list.length), freeSearch: (q) => { F.q = String(q || '').trim(); load(); },
    freeLang: (c) => { if (!ALL.includes(c)) return; F.lang = D.set.freeLang = c; F.q = ''; save(); load(); },
    freeLangs: () => TL.menu('पुस्तकांची भाषा', ALL.map((c) => ({ label: U(nameOf(c)), ill: 'ebook', fn: () => TL.freeLang(c) }))),
    freeMore: () => { F.show += 40; if (F.show > F.list.length && F.next) load(true); else rt(); }
  });
})();

// टिटवीच्या स्वतःच्या छोट्या खिडक्या: फोनच्या साध्या पांढऱ्या alert / confirm / prompt ऐवजी.
// titviPrompt(संदेश, आधीची किंमत, {check, max}) → मजकूर किंवा null · titviConfirm(संदेश) → true / false / null (मागे दाबलं) · alert(संदेश) → सूचना
(function () {
  const esc = window.escapeHtml, tr = (s) => (window.titviTr ? window.titviTr(s) : s), native = window.alert.bind(window);
  const PIC = [[/PIN|पासवर्ड|लॉगिन|लॉगआउट|हे खातं/, 'mu/lock.webp'], [/ब्लॉक/, 'cl/cl_block.webp'], [/काढाय|पुसाय|काढू|हटवाय|डिलीट|साफ कराय|रीसेट|DELETE/, 'mu/b_trash.webp'], [/कॉपी/, 'ed/ai_copy.svg'], [/ईमेल|मत \/|रिप्लाय/, 'nw/n_letter.webp'], [/चुकीचं|अडचण|तक्रार/, 'rl/rl_flag.webp'], [/धन्यवाद|✅|झालं\b|झाला\b|कळवलं/, 'nw/b_check.webp'], [/मोबाइल|फोन नंबर|संपर्क|कॉल/, 'cl/cl_phone.webp'], [/माइक|व्हॉईस|रेकॉर्ड/, 'mu/mic.webp'], [/प्लेलिस्ट|गाण/, 'mu/m_playlist.webp'], [/फोल्डर/, 'lib/folderg.webp'], [/गाव|जागा|ठिकाण/, 'nw/g_pin.webp'], [/किंमत|बाजारभाव|दर,/, 'nw/g_rupee.webp'], [/लिंक/, 'rl/rl_link.webp'], [/कधी|वेळ|तास|मिनिट|ठरलेला/, 'mu/b_clock.webp'], [/प्रश्न|पर्याय|\?$/, 'nw/v_q.webp'], [/ग्रुप|फ्रेंड्स|यूजरनेम|नाव/, 'rl/rl_friends.webp']];
  const BAD = /काढाय|पुसाय|हटवाय|डिलीट|साफ कराय|रीसेट|ब्लॉक करायचं|लॉगआउट|संपवाय|बंद करायचा/;
  let cur = null, line = Promise.resolve();
  const clean = (s) => s.replace(/^(?:[\p{Extended_Pictographic}\uFE0F\u200D]+\s*)+/u, '');
  // पहिली ओळ शीर्षक, कंसातला भाग आणि बाकीच्या ओळी खाली बारीक
  function split(kind, m) {
    const [a, ...r] = clean(m).split('\n'); let t = a.trim(), s = r.join('\n').trim(), x;
    if (kind === 'p') { x = /^(.+?)\s*\(([^()]+)\)\s*:?$/.exec(t); if (x && !/^(बायो|bio)$/i.test(x[2])) { t = x[1]; s = [x[2], s].filter(Boolean).join('\n'); } t = t.replace(/\s*:$/, ''); }
    if (kind === 'c') { x = /^(.*?\?)\s*(.+)$/.exec(t); if (x) { t = x[1]; s = [x[2].replace(/^\((.*)\)$/, '$1'), s].filter(Boolean).join('\n'); } }
    return [t, s];
  }
  const show = (kind, msg, def, o) => (line = line.then(() => new Promise((ok) => {
    const mr = String(msg == null ? '' : msg), m = tr(mr), pick = kind === 'p' ? m.split('\n').map((l) => /^(\d) = (.+)$/.exec(l)).filter(Boolean) : [], copy = kind === 'p' && /^कॉपी करा|^खाते कोड/.test(mr);
    let [t, s] = split(kind, pick.length ? m.split('\n')[0] : m); if (copy) t = tr('कॉपी करा');
    const pin = /PIN/.test(mr) && kind === 'p', long = kind === 'p' && /बायो|मत \/|अडचण|चुकीचं|लिहा:|संदेश|नोट|अध्याय: /.test(mr) && !/नाव/.test(mr), type = pin ? 'password' : /ईमेल:/.test(mr) ? 'email' : /मोबाइल नंबर:|फोन नंबर|संपर्क क्रमांक/.test(mr) ? 'tel' : 'text', num = pin || /किती|किंमत|MB/.test(mr);
    const bad = kind === 'c' && BAD.test(mr), pic = (o.pic || (PIC.find((x) => x[0].test(mr)) || [0, kind === 'p' ? 'rl/rl_pencil.webp' : kind === 'c' ? 'nw/v_q.webp' : 'mu/b_bell.webp'])[1]);
    const val = def == null ? '' : String(def), max = o.max ? ` maxlength="${o.max}"` : '';
    const el = document.createElement('div'); el.className = 'tdg' + (bad ? ' bad' : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('data-notr', '');
    el.innerHTML = `<div class="tdg-c"><span class="tdg-i"><img src="./img/${pic}" alt="" onerror="if(!this.dataset.r){this.dataset.r=1;setTimeout(()=>{this.src=this.src.split('?')[0]+'?r=1'},700)}" /></span>${t ? `<h3${kind === 'a' && !s ? ' class="p"' : ''}>${esc(t)}</h3>` : ''}${s ? `<p>${esc(s)}</p>` : ''}${pick.length ? `<div class="tdg-l">${pick.map((p) => `<button type="button" data-v="${p[1]}">${esc(clean(p[2]))}</button>`).join('')}</div><button type="button" class="tdg-n w">${esc(tr('रद्द करा'))}</button>`
      : `${kind !== 'p' ? '' : long ? `<textarea rows="3"${max}>${esc(val)}</textarea>` : `<input type="${type}" value="${esc(val)}"${num ? ' inputmode="numeric"' : ''} autocomplete="off" autocapitalize="${type === 'text' && !/यूजरनेम/.test(mr) ? 'sentences' : 'none'}"${max} />`}${kind === 'p' ? '<div class="tdg-e" role="alert"></div>' : ''}<div class="tdg-b">${kind === 'a' ? '' : `<button type="button" class="tdg-n">${esc(tr(kind === 'c' ? 'नको' : 'रद्द करा'))}</button>`}<button type="button" class="tdg-y">${esc(tr(kind === 'c' ? 'हो' : copy ? 'कॉपी करा' : 'ठीक आहे'))}</button></div>`}</div>`;
    const f = el.querySelector('input, textarea'), e = el.querySelector('.tdg-e'), was = document.activeElement;
    const end = (v) => { if (cur !== me) return; cur = null; el.classList.add('off'); setTimeout(() => el.remove(), 160); if (!f && was && was.focus && was.isConnected && /INPUT|TEXTAREA/.test(was.tagName) && kind !== 'a') was.focus(); ok(v); };
    const yes = async () => {
      if (kind !== 'p') { end(true); return; }
      if (copy) { try { await navigator.clipboard.writeText(f.value); } catch (x) { f.select(); try { document.execCommand('copy'); } catch (z) {} } window.titviToast && window.titviToast(tr('कॉपी झालं')); end(f.value); return; }
      const er = o.check ? o.check(f.value) : ''; if (er) { e.textContent = tr(er); f.focus(); return; } end(f.value);
    };
    const no = () => end(kind === 'p' ? null : kind === 'c' ? false : true), me = cur = { back: () => end(kind === 'a' ? true : null) };
    el.addEventListener('click', (x) => { x.stopPropagation(); const b = x.target.closest('button'); if (!b) { if (x.target === el && !(f && f.value !== val)) me.back(); return; } if (b.dataset.v) end(b.dataset.v); else if (b.classList.contains('tdg-y')) yes(); else no(); });
    if (f) { f.addEventListener('input', () => { e.textContent = ''; }); f.addEventListener('keydown', (x) => { x.stopPropagation(); if (x.key === 'Enter' && f.tagName === 'INPUT') { x.preventDefault(); yes(); } }); }
    document.body.appendChild(el); if (f) setTimeout(() => { f.focus(); if (copy) f.select(); else f.setSelectionRange && type !== 'email' && f.setSelectionRange(f.value.length, f.value.length); }, 60); else el.querySelector('.tdg-y, .tdg-l button').focus({ preventScroll: true });
  })));
  window.titviPrompt = (m, d, o) => show('p', m, d, o || {});
  window.titviConfirm = (m, o) => show('c', m, null, o || {});
  window.alert = (m) => { if (document.body) return show('a', m, null, {}); native(m); };
  // सगळ्या भाषांची यादी (लॉगिनचं पहिलं पान आणि सेटिंग्ज)
  let lang = null;
  window.titviLangPick = (done) => {
    if (lang) lang.remove(); const c = window.getAppLang(), L = window.TITVI_LANGS || [], G = (g) => L.filter((x) => x[2] === g).map((x) => `<button type="button" data-l="${x[0]}" class="${x[0] === c ? 'on' : ''}" lang="${x[0]}">${esc(x[1].replace(/\s*\([^)]*\)$/, ''))}</button>`).join('');
    const el = lang = document.createElement('div'); el.className = 'cr-bg lng'; el.setAttribute('data-notr', ''); el.innerHTML = `<div class="cr-sheet tcm-s"><i class="cr-grab"></i><div class="tcm-h"><img src="./img/mu/b_globe.webp" alt=""><b>Language</b><button type="button" aria-label="Close">✕</button></div><div class="tcm-ls">${G('in')}</div><div class="lng-l"></div><div class="tcm-ls">${G('world')}</div></div>`;
    const off = () => { el.remove(); if (lang === el) lang = null; };
    el.onclick = (e) => { const b = e.target.closest('button'); if (e.target === el || (b && !b.dataset.l)) { off(); return; } if (b) { off(); window.setAppLang(b.dataset.l); if (done) done(b.dataset.l); } };
    document.body.appendChild(el); const o = el.querySelector('.on'); if (o) o.scrollIntoView({ block: 'nearest' });
  };
  window.titviDialogBack = () => { if (lang) { lang.remove(); lang = null; return true; } if (!cur) return false; cur.back(); return true; };
})();

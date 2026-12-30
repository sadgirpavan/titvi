// टिटवी AI सर्व्हर (Cloudflare Worker): Gemini, Claude आणि OpenAI (GPT-6 Luna).
// • किल्ल्या फक्त इथे (Cloudflare secrets). • फक्त टिटवीत लॉगिन केलेल्यांना. • दिवसाची मर्यादा + पैशांची मर्यादा.
// • प्रश्न-उत्तरं साठवत नाही आणि लॉगमध्ये लिहीत नाही.
import { DurableObject } from 'cloudflare:workers';

const ORIGINS = /^(https:\/\/localhost|https:\/\/sadgirpavan\.github\.io|http:\/\/localhost:8765)$/;
const WAIT = 4000, MAX_OUT = 2000, MAX_BODY = 3_200_000, MAX_CHARS = 14000, IMG = /^image\/(jpeg|png|webp)$/;
// in, out: दहा लाख टोकनला डॉलर (डिसेंबर २०२६)
const AI = {
  gemini: { key: 'GEMINI_API_KEY', user: 'USER_GEMINI', models: ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'], in: 0, out: 0, who: 'Gemini by Google' },
  claude: { key: 'ANTHROPIC_API_KEY', user: 'USER_CLAUDE', models: ['claude-haiku-5-5'], in: 0.1, out: 0.5, who: 'Claude by Anthropic' },
  gpt: { key: 'OPENAI_API_KEY', user: 'USER_GPT', models: ['gpt-6-luna'], in: 0.1, out: 0.5, who: 'GPT-6 Luna by OpenAI' },
};
const SMART = 'gemini-3.8-flash'; // मोफत किल्लीवर याचं एक उत्तर ८०+ सेकंद घेतं, म्हणून फक्त शेवटचा पर्याय
const has = (env, p) => String(env[AI[p].key] || '').trim().length > 20;
const day = () => new Date(Date.now() + 19800000).toISOString().slice(0, 10); // भारतीय दिवस
// आज/आत्ता, बातमी, भाव, हवामान… असे प्रश्न: Google वर शोधून उत्तर द्या
const FRESH = /आज|आत्ता|सध्या|ताज[ाीे]|नव[ीाे]न|नव[ीाे] |बातम|भाव|दर |किंमत|हवामान|पाऊस|पावस|निकाल|स्कोअर|सामना|कोण आहे|मुख्यमंत्री|पंतप्रधान|राष्ट्रपती|मंत्री|कधी आहे|रिलीज|चित्रपट|सिनेमा|भरती|योजना|गूगल|गुगल|शोध|यूट्यूब|युट्यूब|यूटूब|२०(२[५-९]|३)|\b(20(2[5-9]|3\d)|news|today|latest|now|price|rate|weather|score|result|who is|current|release|movie|film|winner|live|google|search|youtube|aaj|batmi|batmya|bhav|havaman|paus|nikal|kimat)\b/i;
const YT = /https?:\/\/(?:www\.|m\.|music\.)?(?:youtube\.com\/(?:watch\?(?:[^\s]*&)?v=|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/;
const now = (tz) => { const o = Number.isFinite(+tz) && Math.abs(+tz) <= 840 ? Math.round(+tz) : 330, d = new Date(Date.now() + o * 60000); return d.toLocaleString('en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }); };
const NET = {
  google: 'You can search Google. Search for news, prices, weather, results, films, jobs, schemes, people in office, anything recent, and anything you are not sure of; then answer from what you found and say in a few words which site it is from. If the search does not give a clear answer, say so.',
  youtube: 'A YouTube video from the user\'s link is attached. Answer from what is said and shown in it.',
  '': 'You have no internet right now: for news, prices, weather or anything recent, say that it may be out of date. If a YouTube link is sent, say that the video could not be opened.',
};
const sysText = (p, task, web, tz) => task
  ? 'You are a careful writing and language tool inside the Titvi app. Do exactly what the user asks and return only the result: no preamble, no notes, no markdown.'
  : `You are the assistant inside "Titvi" (टिटवी), a chat and entertainment app from Maharashtra, India. You run on ${AI[p].who}; say so plainly if asked which AI you are.
Reply in the language the user writes in (Marathi in Devanagari, also when they type Marathi in Roman letters). Use simple everyday words and keep it short unless asked for more; the reader is on a small phone screen. Use **bold** and simple "- " lists only when they help, never tables.
On the user's phone it is now ${now(tz)}; use this for questions about the date, day or time.
Answer the question first, directly and completely; add a short reason, example or next step when it helps. Do not open with greetings or praise.
You cannot see the user's Titvi chats, contacts or files, only what is sent here, and you cannot do things in the app. ${NET[web || '']} If you are unsure, say so instead of guessing.
For health, legal or money questions give general information and suggest the right professional. If someone may be in danger or thinking of harming themselves, respond with care first and point them to local emergency help (112 in India) or a person they trust.`;

export default {
  async fetch(req, env, ctx) {
    const o = req.headers.get('Origin') || '', cors = { 'Access-Control-Allow-Origin': ORIGINS.test(o) ? o : 'https://localhost', 'Access-Control-Allow-Headers': 'authorization,content-type', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
    const say = (code, body) => new Response(JSON.stringify(body), { status: code, headers: { ...cors, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const path = new URL(req.url).pathname;
    if (path === '/' && req.method === 'GET') return say(200, { app: 'titvi-ai', gemini: has(env, 'gemini'), claude: has(env, 'claude'), gpt: has(env, 'gpt') });
    if (path !== '/ask' && path !== '/me') return say(404, { err: 'path' });
    let uid; try { uid = await who(req, env); } catch (e) { return say(401, { err: 'login' }); }
    const lim = env.LIMIT.get(env.LIMIT.idFromName('all'));
    const max = Object.fromEntries(Object.keys(AI).map((p) => [p, has(env, p) ? Math.max(0, +env[AI[p].user] || 0) : 0]));
    if (path === '/me') { const n = await lim.used(uid, day()); return say(200, { left: Object.fromEntries(Object.keys(AI).map((p) => [p, has(env, p) ? Math.max(0, max[p] - (n[p] || 0)) : -1])) }); }
    if (req.method !== 'POST') return say(405, { err: 'method' });
    if (+(req.headers.get('content-length') || 0) > MAX_BODY) return say(413, { err: 'big' });
    let b; try { const t = await req.text(); if (t.length > MAX_BODY) return say(413, { err: 'big' }); b = JSON.parse(t); } catch (e) { return say(400, { err: 'bad' }); }
    const p = Object.hasOwn(AI, b.ai) ? b.ai : 'gemini', a = AI[p]; if (!has(env, p)) return say(503, { err: 'nokey' });
    const ms = clean(b.ms); if (!ms) return say(400, { err: 'bad' });
    const file = b.file && typeof b.file.data === 'string' && /^[A-Za-z0-9+/=]+$/.test(b.file.data) && (IMG.test(b.file.mime) || (b.file.mime === 'application/pdf' && p !== 'gpt')) ? { mime: b.file.mime, data: b.file.data } : null;
    if (b.file && !file) return say(400, { err: 'file' });

    // आधी जागा राखून ठेवा (सगळ्यात जास्त खर्च धरून), उत्तर झाल्यावर खरा खर्च लिहा
    const inEst = Math.ceil(ms.reduce((n, m) => n + m.t.length, 0) * 0.9) + 600 + (file ? 2500 : 0), micro = (i, u) => Math.ceil(i * a.in + u * a.out), hold = micro(inEst, MAX_OUT), d = day();
    const got = await lim.take(uid, p, d, max[p], hold, Math.round((+env.DAY_USD || 0) * 1e6)); if (got.err) return say(429, { err: got.err });
    let done = false; const settle = (ok, i, u) => { if (done) return; done = true; ctx.waitUntil(lim.settle(uid, p, d, hold, ok ? micro(i || inEst, u) : 0, !ok)); };
    const stop = new AbortController(); let why = 'busy';
    const ask = ms[ms.length - 1].t, yt = p === 'gemini' && !b.task && !file && YT.exec(ask), id = await tag(uid), off = new Set(got.off || []); let web = '';
    // Gemini: YouTube लिंक / ताज्या प्रश्नाला Google शोध, मग जलद मॉडेल. ठरलेल्या वेळेत उत्तर सुरू झालं नाही तर पुढचं मॉडेल.
    const L = a.models, plan = p !== 'gemini' ? L.map((m) => [m, '']) : [...(yt ? [[L[0], 'youtube']] : []), ...(!b.task && !file && !yt && FRESH.test(ask) ? [[L[0], 'google']] : []), ...L.map((m) => [m, '']), [SMART, '']];
    // शर्यत: ठरलेल्या वेळेत उत्तर सुरू झालं नाही तर पुढचं मॉडेलही सोबत सुरू; जे आधी बोलेल त्याचं उत्तर, बाकीची थांबवतो.
    const steps = plan.filter(([m, w], n) => n === plan.length - 1 || !off.has(m + (w ? '|' + w : ''))), kills = [];
    const win = await new Promise((yes) => {
      let next = 0, open = 0, over = false, timer = 0; const end = (x) => { if (over) return; over = true; clearTimeout(timer); clearTimeout(cap); kills.forEach((c, i) => { if (!x || i !== x.i) c.abort(); }); yes(x); }, cap = setTimeout(() => end(null), 75000);
      const go = () => {
        clearTimeout(timer); if (over) return; if (next >= steps.length) { if (!open) end(null); return; }
        const i = next++, [model, w] = steps[i], k = model + (w ? '|' + w : ''), c = kills[i] = new AbortController(); open++;
        timer = setTimeout(go, w === 'youtube' ? 25000 : w || file ? WAIT * 2 : WAIT);
        (async () => {
          let r; try { r = await CALL[p](env[a.key].trim(), model, sysText(p, !!b.task, w, b.tz), ms, file, id, c.signal, w, yt && yt[1]); if (r.ok) { const rd = r.body.getReader(), first = await rd.read(); return end({ i, w, rd, first }); } } catch (e) { open--; if (!over) { why = 'busy'; go(); } return; }
          const st = r.status, t = (await r.text().catch(() => '')).slice(0, 3000); open--; if (over) return; why = reason(st, t); console.log('ai', p, k, st, why); // मजकूर लॉगमध्ये लिहीत नाही
          if (p === 'gemini' && w !== 'youtube' && (st === 429 || st === 403 || st === 404 || (w && st === 400))) { const long = st !== 429 || /limit: 0|PerDay|per day|search|grounding/i.test(t); ctx.waitUntil(lim.rest(k, Date.now() + (long ? (w ? 6 : 1) * 36e5 : 6e4))); }
          if (st === 401 || /API key/i.test(t)) { why = 'key'; return end(null); } if (why !== 'busy' && !w && !(p === 'gemini' && st === 429)) { if (!open) end(null); else next = steps.length; return; } go();
        })();
      };
      stop.signal.addEventListener('abort', () => end(null)); go();
    });
    if (win) stop.signal.addEventListener('abort', () => kills[win.i].abort()); web = win ? win.w : '';
    const rd = win && win.rd; let first = win && win.first;
    if (!win) { settle(false); return say(502, { err: why }); }

    const enc = new TextEncoder(), dec = new TextDecoder(), use = { i: 0, u: 0, src: [], sug: '' }; let buf = '', chars = 0, end = '', told = !web;
    const out = new ReadableStream({
      async pull(c) {
        const put = (x) => c.enqueue(enc.encode('data: ' + JSON.stringify(x) + '\n\n'));
        try {
          if (!told) { told = true; put({ web }); }
          for (;;) {
            const { done: fin, value } = first || (await rd.read()); first = null; let txt = '';
            if (!fin) { buf += dec.decode(value, { stream: true }); let k; while ((k = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, k).trim(); buf = buf.slice(k + 1); if (!l.startsWith('data:')) continue; const s = l.slice(5).trim(); if (!s || s === '[DONE]') continue; let j; try { j = JSON.parse(s); } catch (e) { continue; } const r = READ[p](j, use); if (r.t) txt += r.t; if (r.end) end = r.end; } }
            if (txt) { chars += txt.length; put({ t: txt }); }
            if (fin) { settle(chars > 0, use.i, use.u || Math.ceil(chars * 0.9)); put(chars ? { done: 1, left: got.left, ...(end === 'cut' ? { cut: 1 } : {}), ...(use.src.length ? { src: use.src } : {}), ...(use.sug ? { sug: use.sug } : {}) } : { err: end === 'blocked' ? 'blocked' : 'busy' }); c.close(); return; }
            if (txt) return;
          }
        } catch (e) { settle(chars > 0, use.i, Math.ceil(chars * 0.9)); try { put({ err: 'busy' }); c.close(); } catch (x) {} }
      },
      cancel() { settle(true, use.i, Math.max(use.u, Math.ceil(chars * 0.9))); stop.abort(); },
    });
    return new Response(out, { headers: { ...cors, 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store' } });
  },
};

// शेवटचे १२ मेसेज, एकूण लांबीची मर्यादा, आलटून-पालटून user/assistant, सुरुवात आणि शेवट user चा
function clean(ms) {
  if (!Array.isArray(ms)) return null; const o = []; let n = 0;
  for (const m of ms.slice(-12).reverse()) { const t = String((m && m.t) || '').trim().slice(0, 12000); if (!t) continue; if (n && n + t.length > MAX_CHARS) break; n += t.length; o.unshift({ me: m.me !== 0 && m.me !== false, t }); }
  const r = []; for (const m of o) { const l = r[r.length - 1]; if (l && l.me === m.me) l.t += '\n' + m.t; else r.push(m); }
  while (r.length && !r[0].me) r.shift(); return r.length && r[r.length - 1].me ? r : null;
}
const reason = (st, t) => (/credit balance|insufficient_quota|billing/i.test(t) ? 'credit' : st === 401 || st === 403 || /API key not valid|invalid x-api-key/i.test(t) ? 'key' : st === 413 ? 'big' : st === 400 ? 'bad' : 'busy');

// ---------- तीन AI ----------
const post = (u, h, body, signal) => fetch(u, { method: 'POST', headers: { 'content-type': 'application/json', ...h }, body: JSON.stringify(body), signal });
// एखादा ऐच्छिक पर्याय त्या मॉडेलला चालला नाही तर त्याशिवाय पुन्हा
async function soft(u, h, body, extra, signal) { const r = await post(u, h, { ...body, ...extra }, signal); if (r.status !== 400) return r; const t = await r.text(); if (reason(400, t) !== 'bad') return new Response(t, { status: 400 }); return post(u, h, body, signal); }
const CALL = {
  gemini: (key, model, sys, ms, f, id, s, web, yt) => post(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`, { 'x-goog-api-key': key }, {
    systemInstruction: { parts: [{ text: sys }] },
    contents: ms.map((m, i) => ({ role: m.me ? 'user' : 'model', parts: [...(f && i === ms.length - 1 ? [{ inlineData: { mimeType: f.mime, data: f.data } }] : []), ...(web === 'youtube' && i === ms.length - 1 ? [{ fileData: { fileUri: 'https://www.youtube.com/watch?v=' + yt } }] : []), { text: m.t }] })),
    ...(web === 'google' ? { tools: [{ google_search: {} }] } : {}),
    generationConfig: { maxOutputTokens: model === SMART ? MAX_OUT * 2 : MAX_OUT, ...(model === SMART ? { thinkingConfig: { thinkingLevel: 'low' } } : {}), ...(web === 'youtube' ? { mediaResolution: 'MEDIA_RESOLUTION_LOW' } : {}) },
    safetySettings: ['HARASSMENT', 'HATE_SPEECH', 'SEXUALLY_EXPLICIT', 'DANGEROUS_CONTENT'].map((c) => ({ category: 'HARM_CATEGORY_' + c, threshold: 'BLOCK_MEDIUM_AND_ABOVE' })),
  }, s),
  claude: (key, model, sys, ms, f, id, s) => soft('https://api.anthropic.com/v1/messages', { 'x-api-key': key, 'anthropic-version': '2023-06-01' }, {
    model, max_tokens: MAX_OUT, system: sys, stream: true, metadata: { user_id: id },
    messages: ms.map((m, i) => ({ role: m.me ? 'user' : 'assistant', content: f && i === ms.length - 1 ? [{ type: f.mime === 'application/pdf' ? 'document' : 'image', source: { type: 'base64', media_type: f.mime, data: f.data } }, { type: 'text', text: m.t }] : m.t })),
  }, { output_config: { effort: 'low' } }, s),
  gpt: (key, model, sys, ms, f, id, s) => soft('https://api.openai.com/v1/chat/completions', { authorization: 'Bearer ' + key }, {
    model, max_completion_tokens: MAX_OUT, stream: true, stream_options: { include_usage: true }, store: false,
    messages: [{ role: 'developer', content: sys }, ...ms.map((m, i) => ({ role: m.me ? 'user' : 'assistant', content: f && i === ms.length - 1 ? [{ type: 'image_url', image_url: { url: `data:${f.mime};base64,${f.data}` } }, { type: 'text', text: m.t }] : m.t }))],
  }, { reasoning_effort: 'none', safety_identifier: id }, s),
};
const READ = {
  gemini: (j, u) => {
    const c = (j.candidates || [])[0] || {}, m = j.usageMetadata; if (m) { u.i = m.promptTokenCount || u.i; u.u = (m.candidatesTokenCount || 0) + (m.thoughtsTokenCount || 0) || u.u; }
    const g = c.groundingMetadata; if (g) { for (const x of g.groundingChunks || []) { const w = x.web; if (w && /^https:\/\//.test(w.uri || '') && u.src.length < 6 && !u.src.some((y) => y.t === w.title)) u.src.push({ u: w.uri.slice(0, 1500), t: String(w.title || '').slice(0, 80) }); } const h = g.searchEntryPoint && g.searchEntryPoint.renderedContent; if (h && h.length < 20000) u.sug = h; }
    return { t: ((c.content && c.content.parts) || []).filter((x) => x.text && !x.thought).map((x) => x.text).join(''), end: (j.promptFeedback && j.promptFeedback.blockReason) || /SAFETY|PROHIBITED|BLOCKLIST|SPII/.test(c.finishReason || '') ? 'blocked' : c.finishReason === 'MAX_TOKENS' ? 'cut' : '' };
  },
  claude: (j, u) => {
    if (j.type === 'message_start' && j.message && j.message.usage) u.i = j.message.usage.input_tokens || 0;
    if (j.usage && j.usage.output_tokens) u.u = j.usage.output_tokens;
    const r = j.delta && j.delta.stop_reason; return { t: j.delta && j.delta.type === 'text_delta' ? j.delta.text : '', end: r === 'refusal' ? 'blocked' : r === 'max_tokens' ? 'cut' : '' };
  },
  gpt: (j, u) => {
    if (j.usage) { u.i = j.usage.prompt_tokens || 0; u.u = j.usage.completion_tokens || 0; }
    const c = (j.choices || [])[0] || {}; return { t: (c.delta && (c.delta.content || c.delta.refusal)) || '', end: c.finish_reason === 'content_filter' ? 'blocked' : c.finish_reason === 'length' ? 'cut' : '' };
  },
};

// ---------- लॉगिन तपासणं (Firebase ID token) ----------
const b64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
let KEYS = null, keysTill = 0;
async function jwks(force) {
  if (KEYS && !force && Date.now() < keysTill) return KEYS;
  const r = await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'); if (!r.ok) throw new Error('keys');
  const age = +((/max-age=(\d+)/.exec(r.headers.get('cache-control') || '') || [])[1] || 3600); KEYS = (await r.json()).keys; keysTill = Date.now() + Math.min(age, 21600) * 1000; return KEYS;
}
async function who(req, env) {
  const t = (req.headers.get('Authorization') || '').replace(/^Bearer /, ''), [h, p, s] = t.split('.'); if (!s || t.length > 4096) throw new Error('token');
  const J = (x) => JSON.parse(new TextDecoder().decode(b64(x))), hd = J(h), c = J(p), now = Date.now() / 1000;
  if (hd.alg !== 'RS256' || c.aud !== env.PROJECT || c.iss !== 'https://securetoken.google.com/' + env.PROJECT || !(c.exp > now) || !(c.iat <= now + 60) || typeof c.sub !== 'string' || !c.sub || c.sub.length > 128) throw new Error('claims');
  if ((c.firebase && c.firebase.sign_in_provider) === 'anonymous' || c.email_verified !== true) throw new Error('email');
  let k = (await jwks()).find((x) => x.kid === hd.kid) || (await jwks(true)).find((x) => x.kid === hd.kid); if (!k) throw new Error('kid');
  const key = await crypto.subtle.importKey('jwk', { kty: k.kty, n: k.n, e: k.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  if (!(await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64(s), new TextEncoder().encode(h + '.' + p)))) throw new Error('sign');
  return c.sub;
}
// AI कंपन्यांना खरा uid न देता फक्त ठसा
const tag = async (uid) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('titvi-ai:' + uid)))].slice(0, 16).map((x) => x.toString(16).padStart(2, '0')).join('');

// ---------- मर्यादा: फक्त आकडे, मजकूर नाही ----------
export class Limit extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.q = (s, ...a) => ctx.storage.sql.exec(s, ...a).toArray(); this.q('CREATE TABLE IF NOT EXISTS n (d TEXT, u TEXT, p TEXT, c INTEGER, PRIMARY KEY (d, u, p))'); this.q('CREATE TABLE IF NOT EXISTS m (d TEXT, p TEXT, c INTEGER, PRIMARY KEY (d, p))'); this.q('CREATE TABLE IF NOT EXISTS r (k TEXT PRIMARY KEY, t INTEGER)'); this.d = ''; }
  roll(d) { if (this.d === d) return; this.d = d; this.q('DELETE FROM n WHERE d < ?', d); this.q('DELETE FROM m WHERE d < ?', new Date(Date.parse(d) - 40 * 864e5).toISOString().slice(0, 10)); }
  used(u, d) { return Object.fromEntries(this.q('SELECT p, c FROM n WHERE d = ? AND u = ?', d, u).map((r) => [r.p, r.c])); }
  take(u, p, d, max, hold, cap) {
    this.roll(d); const n = this.used(u, d)[p] || 0; if (n >= max) return { err: 'limit' };
    const m = (this.q('SELECT c FROM m WHERE d = ? AND p = ?', d, p)[0] || { c: 0 }).c; if (hold && m + hold > cap) return { err: 'cap' };
    this.q('INSERT INTO n VALUES (?, ?, ?, 1) ON CONFLICT (d, u, p) DO UPDATE SET c = c + 1', d, u, p); this.q('INSERT INTO m VALUES (?, ?, ?) ON CONFLICT (d, p) DO UPDATE SET c = c + ?', d, p, hold, hold); return { left: max - n - 1, off: this.q('SELECT k FROM r WHERE t > ?', Date.now()).map((r) => r.k) };
  }
  rest(k, t) { this.q('INSERT INTO r VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET t = ?', String(k).slice(0, 80), t, t); }
  settle(u, p, d, hold, real, back) { this.q('UPDATE m SET c = MAX(0, c + ?) WHERE d = ? AND p = ?', real - hold, d, p); if (back) this.q('UPDATE n SET c = MAX(0, c - 1) WHERE d = ? AND u = ? AND p = ?', d, u, p); }
}

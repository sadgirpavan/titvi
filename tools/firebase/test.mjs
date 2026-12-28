// दोन "फोन" (Chrome) + Firebase Emulator: खऱ्या नियमांसोबत पूर्ण चाचणी
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path'; import crypto from 'crypto';
const TAG = process.argv[2] || 'x', OUT = 'fbout'; fs.mkdirSync(OUT, { recursive: true });
const MT = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', json: 'application/json', svg: 'image/svg+xml' };
http.createServer((q, r) => { const f = path.join('www', decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MT[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); }); }).listen(8765);
const P = 'titvi-54b53', AU = 'http://127.0.0.1:9099', FS = `http://127.0.0.1:8080/v1/projects/${P}/databases/(default)/documents`;
const own = { headers: { Authorization: 'Bearer owner' } }; let bad = 0;
const ok = (n, v, x = '') => { console.log(v ? 'PASS' : 'FAIL', n, v ? '' : JSON.stringify(x)); if (!v) bad++; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (fn, ms = 15000) => { const t = Date.now(); let v; while (Date.now() - t < ms) { try { v = await fn(); if (v) return v; } catch (e) {} await wait(200); } return v; };
const br = await chromium.launch({ args: ['--no-sandbox'] });
async function phone(n, w = 390, h = 844) {
  const c = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1.5, hasTouch: true, serviceWorkers: 'block' });
  await c.addInitScript(() => { window.TITVI_EMU = { auth: 'http://127.0.0.1:9099', host: '127.0.0.1', port: 8080 }; localStorage.setItem('titvi_easy_v1', '1'); });
  const g = await c.newPage(); g.er = []; g.on('pageerror', (e) => g.er.push(String(e))); g.on('dialog', (d) => { g.dlg = d.message(); d.accept(d.type() === 'prompt' ? 'DELETE' : undefined).catch(() => {}); });
  g.on('console', (m) => { if (/cloud/.test(m.text())) console.log('  [' + n + ']', m.text().slice(0, 200)); });
  g.n = n; g.shot = async (s) => { await wait(450); return g.screenshot({ path: `${OUT}/${TAG}-${s}.png` }); }; await g.goto('http://localhost:8765/app.html'); await wait(2500); return g;
}
const verify = async (em) => { const l = await (await fetch(`${AU}/emulator/v1/projects/${P}/oobCodes`)).json(); const o = l.oobCodes.filter((x) => x.email === em && x.requestType === 'VERIFY_EMAIL').pop(); await fetch(o.oobLink); };
async function signup(g, em, name, h) {
  await g.click('.cd-ban'); await g.fill('#cdE', em); await g.fill('#cdP', 'Test-pass-91'); await g.shot('login'); await g.click('#cdGo');
  await g.waitForSelector('#cdOk', { timeout: 15000 }); await g.shot('verify'); await g.click('#cdOk'); await wait(700); ok(g.n + ' unverified blocked', /अजून/.test(await g.textContent('#cdErr')));
  await verify(em); await g.click('#cdOk').catch(() => {}); await g.waitForSelector('#cdNm', { timeout: 15000 }); await g.fill('#cdNm', name); await g.fill('#cdH', h); await g.shot('setup'); await g.click('#cdGo');
}
const last = (g) => g.evaluate(() => { const c = titviChatsApi.all().find((x) => x.cloud); return c && c.messages.filter((m) => m.from !== 'sys').slice(-1)[0]; });
const cnt = (g) => g.evaluate(() => (titviChatsApi.all().find((x) => x.cloud) || { messages: [] }).messages.length);
const say = async (g, t) => { await g.fill('#chatMsgInput', t); await g.press('#chatMsgInput', 'Enter'); };
const openC = (g) => g.evaluate(() => { openTab('chats'); openChatThread(titviChatsApi.all().find((x) => x.cloud).id); });

const A = await phone('A'); await A.shot('home0'); ok('samples shown before login', await A.locator('.chat-row-card').count() >= 6);
const names = TAG === 'new';
await signup(A, 'a@t.in', 'पवन <b>x</b>', 'pavan_t'); await A.waitForSelector('#cdQ', { timeout: 15000 }); await A.shot('friend');
await A.fill('#cdQ', 'b@t.in'); await A.click('#cdGo'); await until(async () => /सापडलं नाही/.test(await A.textContent('#cdErr'))); ok('unknown friend', /सापडलं नाही/.test(await A.textContent('#cdErr')));
const B = await phone('B', 360, 640);
if (names) { await signup(B, 'b@t.in', 'राहुल', 'pavan_t'); await until(async () => /दुसऱ्याने/.test(await B.textContent('#cdErr'))); ok('taken username refused', /दुसऱ्याने/.test(await B.textContent('#cdErr'))); await B.fill('#cdH', 'rahul_t'); await B.click('#cdGo'); } else await signup(B, 'b@t.in', 'राहुल', 'rahul_t');
await B.waitForSelector('#cdQ', { timeout: 15000 }); await B.shot('friend360'); await B.evaluate(() => TitviCloud.close());
await A.fill('#cdQ', names ? '@rahul_t' : 'b@t.in'); await A.click('#cdGo'); await A.waitForSelector('#cdT', { timeout: 10000 }); await A.shot('found'); await A.click('#cdT');
await A.waitForSelector('#chatMsgInput'); await A.shot('thread0');
const SEC = 'नमस्कार राहुल! गुप्त-' + 7319; await say(A, SEC); await say(A, 'दुसरा मेसेज');
ok('B gets text', await until(async () => (await last(B))?.text === 'दुसरा मेसेज'), await last(B)); ok('order+count', await cnt(B) === 2, await cnt(B));
ok('A shows sent', await until(async () => (await last(A))?.st === 's'), await last(A)); await B.shot('list360'); ok('unread 2', await B.locator('.row-unread').first().textContent() === '2'); ok('samples hidden', await B.locator('.chat-row-card').count() === 1);
ok('html name not executed', !(await B.locator('.row-name b').count()));
await openC(B); ok('A sees read', await until(async () => (await last(A))?.st === 'r'), await last(A));
await A.fill('#chatMsgInput', 'अर्धवट टाइप'); await A.focus('#chatMsgInput'); await say(B, 'हो, मिळाला 👍'); ok('A gets reply', await until(async () => (await last(A))?.text === 'हो, मिळाला 👍'));
ok('typing kept', await A.inputValue('#chatMsgInput') === 'अर्धवट टाइप' && await A.evaluate(() => document.activeElement.id === 'chatMsgInput')); await A.shot('thread1');
// सर्व्हरवर मजकूर दिसतो का?
const rid = await A.evaluate(() => titviChatsApi.all().find((x) => x.cloud).id); const dump = async (p) => await (await fetch(`${FS}/${p}`, own)).text();
const raw = await dump(`gapp/v1/rooms/${rid}/msgs`); ok('server has msgs', /"c"/.test(raw), raw.slice(0, 200)); ok('no plaintext on server', !raw.includes('गुप्त') && !raw.includes('मिळाला') && !raw.includes('7319'));
// फोटो (मोठा) व फाइल (१.५ MB)
const send = (g, type, kb, nm) => g.evaluate(async ([type, kb, nm]) => { let b; if (type === 'image') { const c = document.createElement('canvas'); c.width = 1200; c.height = 900; const x = c.getContext('2d'); x.fillStyle = '#0ea5a4'; x.fillRect(0, 0, 1200, 900); x.fillStyle = '#fff'; x.font = '90px sans-serif'; x.fillText('Titvi photo', 300, 460); b = await new Promise((r) => c.toBlob(r, 'image/jpeg', .85)); } else { const u = new Uint8Array(kb * 1024); for (let i = 0; i < u.length; i++) u[i] = (i * 31 + (i >> 9)) & 255; b = new Blob([u], { type: 'application/pdf' }); }
  const id = await TitviMedia.put(b); addChatAttachment({ type, mediaId: id, name: nm, size: b.size, mime: b.type, text: type === 'image' ? 'फोटो बघ' : nm }); return b.size; }, [type, kb, nm]);
await send(A, 'image'); ok('photo arrives', await until(async () => { const m = await last(B); return m?.type === 'image' && m.mediaId; }), await last(B)); await wait(600); await B.shot('photo360'); ok('photo visible', await B.evaluate(() => { const i = [...document.querySelectorAll('#chatMsgs img.msg-photo')].pop(); return i && i.naturalWidth === 1200; }));
const sz = await send(A, 'file', 1500, 'hishob.pdf'); ok('file arrives', await until(async () => { const m = await last(B); return m?.type === 'file' && m.mediaId; }, 25000), await last(B));
const sum = (g) => g.evaluate(async () => { const m = titviChatsApi.all().find((x) => x.cloud).messages.slice(-1)[0], b = await TitviMedia.get(m.mediaId); return b.size + ':' + [...new Uint8Array(await crypto.subtle.digest('SHA-256', await b.arrayBuffer()))].join(''); }); ok('file identical', await sum(A) === await sum(B)); ok('media wiped from server', await until(async () => !/"d"/.test(await dump('gapp/v1/pics'))));
await A.evaluate(() => addChatAttachment({ type: 'location', lat: 18.52, lon: 73.85, text: '📍 माझं लोकेशन' })); ok('location', await until(async () => (await last(B))?.lat === 18.52));
// ऑफलाइन
await A.context().setOffline(true); await say(A, 'ऑफलाइन मेसेज'); await wait(1500); ok('offline pending', (await last(A)).st === 'p'); await A.context().setOffline(false); ok('sent after online', await until(async () => (await last(B))?.text === 'ऑफलाइन मेसेज', 60000), await last(B)); ok('A pending cleared', await until(async () => ['s', 'r'].includes((await last(A))?.st), 30000), await last(A));
// ऑफलाइन मध्ये ॲप बंद → पुन्हा उघडल्यावर एकदाच
const n0 = await cnt(B); await A.context().setOffline(true); await say(A, 'बंद करून उघडल्यावर'); await wait(500); await A.context().setOffline(false); await A.reload(); await wait(3000); ok('sent after restart', await until(async () => (await last(B))?.text === 'बंद करून उघडल्यावर', 60000), await last(B)); await wait(3000); ok('no duplicate', await cnt(B) === n0 + 1, [n0, await cnt(B)]);
// दोघांसाठी काढा
await openC(A); await until(async () => ['s', 'r'].includes((await last(A))?.st), 30000); await A.evaluate(() => { const c = titviChatsApi.all().find((x) => x.cloud); return unsendChatMsg(c.messages.length - 1); }); ok('unsend', await until(async () => /काढून टाकला/.test((await last(B))?.text || '')), await last(B));
// पुन्हा उघडल्यावर जुने मेसेज तसेच, दुप्पट नाहीत
const n1 = await cnt(B); await B.reload(); await wait(5000); ok('reload keeps msgs', await cnt(B) === n1, [n1, await cnt(B)]); ok('no unread after reload', !(await B.locator('.row-unread').count()));
// डिलीट केलेला चॅट नवीन मेसेजवरच परत येतो
await B.evaluate(() => { chatRowAct(titviChatsApi.all().find((x) => x.cloud).id, 'del'); }); await wait(500); await B.reload(); await wait(4500); ok('deleted chat stays away', await cnt(B) === 0 && await B.locator('.chat-row-card').count() === 0, await cnt(B)); await say(A, 'परत आलास?'); ok('comes back with new msg only', await until(async () => await cnt(B) === 1), await cnt(B));
// तिसरा माणूस
const mk = async (em) => { const r = await (await fetch(`${AU}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=x`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em, password: 'Test-pass-91', returnSecureToken: true }) })).json(); await fetch(`${AU}/identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=x`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ requestType: 'VERIFY_EMAIL', idToken: r.idToken }) }); await verify(em); return (await (await fetch(`${AU}/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=x`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em, password: 'Test-pass-91', returnSecureToken: true }) })).json()).idToken; };
const tk = await mk('c@t.in'), H = { headers: { Authorization: 'Bearer ' + tk } }; ok('outsider cannot read room', (await fetch(`${FS}/gapp/v1/rooms/${rid}/msgs`, H)).status === 403); ok('outsider cannot list emails', (await fetch(`${FS}/gapp/v1/mail`, H)).status === 403);
ok('no-login cannot read', (await fetch(`${FS}/gapp/v1/people`)).status === 403);
// ब्लॉक
await B.evaluate(() => { chatRowAct(titviChatsApi.all().find((x) => x.cloud).id, 'block'); }); await wait(1500); await say(A, 'ब्लॉक नंतर'); ok('blocked msg fails', await until(async () => (await last(A))?.st === 'f'), await last(A)); await A.shot('blocked');
await B.evaluate(() => { chatRowAct(titviChatsApi.all().find((x) => x.cloud).id, 'block'); }); await wait(1500); await A.evaluate(() => { const c = titviChatsApi.all().find((x) => x.cloud); retryChatMsg(c.messages.length - 1); }); ok('retry after unblock', await until(async () => (await last(B))?.text === 'ब्लॉक नंतर'), await last(B));
// सुरक्षा कोड दोन्हीकडे सारखा
await A.evaluate((r) => TitviCloud.code(r), rid); await B.evaluate((r) => TitviCloud.code(r), rid); await wait(500); ok('same security code', A.dlg && A.dlg === B.dlg && /\d{5} \d{5}/.test(A.dlg), [A.dlg, B.dlg]);
// B नवीन फोनवर
const B2 = await phone('B2'); await B2.click('.cd-ban'); await B2.click('.cd-tabs button[data-n="0"]'); await B2.fill('#cdE', 'b@t.in'); await B2.fill('#cdP', 'nope-nope'); await B2.click('#cdGo'); await until(async () => /चुकीचा/.test(await B2.textContent('#cdErr'))); ok('wrong password msg', /चुकीचा/.test(await B2.textContent('#cdErr')), await B2.textContent('#cdErr'));
await B2.fill('#cdP', 'Test-pass-91'); await B2.click('#cdGo'); await B2.waitForSelector('#cdNm', { timeout: 15000 }); ok('name prefilled', await B2.inputValue('#cdNm') === 'राहुल'); await B2.click('#cdGo'); await B2.waitForSelector('#cdQ', { timeout: 15000 });
ok('old phone told', await until(() => B.locator('.cd-ban.warn').count())); await B.shot('moved360'); ok('A told key changed', await until(() => A.evaluate(() => titviChatsApi.all().find((x) => x.cloud).messages.some((m) => m.from === 'sys')))); await say(A, 'नवीन फोनवर'); ok('new phone reads', await until(async () => (await last(B2))?.text === 'नवीन फोनवर'), await last(B2));
// लॉगआउट → लॉगिन
const n2 = await cnt(A); await A.evaluate(() => { TitviCloud.logout(); }); await wait(4000); ok('logged out', await A.evaluate(() => !TitviCloud.on() && !titviChatsApi.all().some((c) => c.cloud))); await A.click('.cd-ban'); await A.click('.cd-tabs button[data-n="0"]'); await A.fill('#cdE', 'a@t.in'); await A.fill('#cdP', 'Test-pass-91'); await A.click('#cdGo'); await A.waitForSelector('#cdNm', { timeout: 15000 }); await A.click('#cdGo'); await A.waitForSelector('#cdQ', { timeout: 15000 }); ok('chats back after login', await until(async () => await cnt(A) >= n2), [n2, await cnt(A)]);
await A.evaluate(() => { TitviCloud.close(); openTab('profile'); titviOpenSection('account'); }); await wait(600); await A.shot('settings');
// खातं डिलीट
await B2.evaluate(() => { TitviCloud.close(); TitviCloud.remove(() => { window.wiped = 1; }); }); await B2.fill('#cdP', 'Test-pass-91'); await B2.click('#cdGo'); ok('account deleted', await until(() => B2.evaluate(() => window.wiped === 1))); ok('email lookup gone', !(await dump('gapp/v1/mail')).includes('b@t.in'));
for (const g of [A, B, B2]) ok(g.n + ' no page errors', !g.er.length, g.er);
console.log(bad ? `RESULT ${TAG}: ${bad} FAILED` : `RESULT ${TAG}: ALL PASS`); await br.close(); process.exit(bad ? 1 : 0);

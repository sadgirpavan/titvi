// एम्युलेटरवर: फोनमधली ३ गाणी लावतो, स्क्रीन बंद करतो आणि गाणी पुढे जातात का ते पाहतो.
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const PK = 'com.sadgirpavan.titvi.app', wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
const sh = (c, q) => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 5e7, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { if (!q) console.log('!', c, String(e.stderr || e.message).slice(0, 300)); return String(e.stdout || ''); } };
const adb = (c, q) => sh('adb shell ' + JSON.stringify(c), q);
const shot = (n) => { try { writeFileSync(`mt-${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 5e7 })); } catch (e) { console.log('shot', e.message); } };
let bad = 0; const ok = (n, v, x) => { console.log((v ? 'PASS ' : 'FAIL ') + n + (x === undefined ? '' : ' — ' + (typeof x === 'string' ? x : JSON.stringify(x)))); if (!v) bad++; };
sh('adb install -r Titvi.apk'); adb('svc wifi disable'); adb('svc data disable'); // आतली (APK मधली) आवृत्ती उघडावी म्हणून
adb(`pm grant ${PK} android.permission.POST_NOTIFICATIONS`, 1); sh('adb logcat -c');
adb(`am start -W -n ${PK}/.MainActivity`); await wait(25);
let ws = null, id = 0; const wait4 = new Map();
async function connect() {
  const s = /@(webview_devtools_remote_\d+)/.exec(adb('cat /proc/net/unix')); if (!s) throw new Error('no webview');
  sh(`adb forward tcp:9222 localabstract:${s[1]}`); const l = await (await fetch('http://127.0.0.1:9222/json')).json(); console.log('pages', l.map((x) => x.type + ' ' + x.url));
  const p = l.find((x) => x.type === 'page' && /localhost/.test(x.url)) || l[0]; ws = new WebSocket(p.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; }); ws.onmessage = (m) => { const d = JSON.parse(m.data), f = wait4.get(d.id); if (f) { wait4.delete(d.id); f(d); } };
}
const J = (expression) => new Promise((r) => { const n = ++id; wait4.set(n, (d) => { const x = d.result && d.result.result; if (d.result && d.result.exceptionDetails) console.log('JS', JSON.stringify(d.result.exceptionDetails).slice(0, 500)); r(x && x.value); }); ws.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); setTimeout(() => { if (wait4.delete(n)) r('TIMEOUT'); }, 20000); });
for (let i = 0; ; i++) { try { await connect(); if (await J("typeof MU==='object'&&!!MU.bgOk") === true) break; throw new Error('app not ready'); } catch (e) { console.log('wait', e.message || e); if (i > 11) throw e; await wait(8); } } // हळू सुरू झालं तर थांबा
const st = () => J('({p:MU.playing(),i:MU.Q.idx,t:Math.round(MU.el().currentTime*10)/10,n:MU.cur()&&MU.cur().title,v:document.visibilityState,log:window.LG})');
const ses = () => { const d = adb('dumpsys media_session'); const i = d.indexOf('Titvi'); return i < 0 ? 'none' : (/state=PlaybackState \{state=([A-Z]*\(?\d+\)?)/.exec(d.slice(i)) || [, '?'])[1] + ' | ' + (/description=([^\n]*)/.exec(d.slice(i)) || [, '?'])[1].trim(); };
const svc = () => { const d = adb(`dumpsys activity services ${PK}`); return /TitviMusicService/.test(d) ? (/isForeground=(\w+)[^\n]*/.exec(d) || ['?'])[0] : 'none'; };
const wl = () => /_WAKE_LOCK\s+'titvi:music'/.test(adb('dumpsys power')); // फक्त सध्या धरलेलं, जुनी नोंद नाही
console.log('app', await J('({url:location.href,base:document.baseURI,plug:Object.keys(Capacitor.Plugins),mu:typeof MU,v:navigator.userAgent})'));
ok('music part is in the app', await J('MU.bgOk()'));
console.log('songs', await J(`(async()=>{window.LG=[];const wav=(f,s)=>{const r=16000,n=r*s,b=new DataView(new ArrayBuffer(44+n*2)),w=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));w(0,'RIFF');b.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,r,true);b.setUint32(28,r*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,n*2,true);for(let i=0;i<n;i++)b.setInt16(44+i*2,6000*Math.sin(i*f*6.283/r),true);return new Blob([b],{type:'audio/wav'})};
const d=await new Promise((r,j)=>{const q=indexedDB.open('titvi_music_v1',1);q.onupgradeneeded=()=>q.result.createObjectStore('songs',{keyPath:'id'});q.onsuccess=()=>r(q.result);q.onerror=j});const x=d.transaction('songs','readwrite');['माझं गाणं एक','माझं गाणं दोन','माझं गाणं तीन','माझं गाणं चार'].forEach((t,i)=>x.objectStore('songs').put({id:'l_'+i,title:t,artist:'गावाकडची गाणी',blob:wav(300+i*80,i?40:30),dur:i?40:30,added:Date.now()}));await new Promise((r)=>{x.oncomplete=r});
await MU.loadLocal();const l=MU.LOC.filter((s)=>/^l_/.test(s.id)).sort((a,b)=>a.id<b.id?-1:1);MU.els.forEach((a)=>['play','pause','ended'].forEach((n)=>a.addEventListener(n,()=>LG.push(n+' '+MU.Q.idx+' '+document.visibilityState+' '+Math.round(performance.now()/1000)))));MU.D.set.repeat='all';MU.play(l[0],l);return l.map((s)=>s.title)})()`));
await wait(5); let a = await st(); ok('song plays', a && a.p && a.t > 2, a); console.log('session', ses(), '| service', svc());
ok('service in foreground', /isForeground=true/.test(svc())); ok('lock-screen session playing', /PLAYING|\(3\)|^3/.test(ses())); ok('phone kept awake for music', wl());
adb('cmd statusbar expand-notifications'); await wait(3); shot('notification'); adb('cmd statusbar collapse');
adb('input keyevent 223'); await wait(2); console.log('screen', (/mWakefulness=\w+/.exec(adb('dumpsys power')) || [])[0]); adb('dumpsys deviceidle force-idle', 1);
await wait(400); a = await st(); { const e = a.log.filter((x) => /^ended .*hidden/.test(x)).length; ok('screen off 400 s: next songs came by themselves', a.p && e >= 9 && a.v === 'hidden', [e, a.i, a.t, a.v]); } ok('still in foreground', /isForeground=true/.test(svc()), ses());
for (const [k, f] of [['pause', (x) => !x.p], ['play', (x) => x.p]]) { adb(`cmd media_session dispatch ${k}`); await wait(4); const x = await st(); ok('screen off: ' + k + ' button', x && f(x), [x.p, x.i, x.t, ses()]); }
let b = await st(); adb('cmd media_session dispatch next'); await wait(4); a = await st(); ok('screen off: next button', a.p && a.i === (b.i + 1) % 4, [b.i, a.i]); adb('cmd media_session dispatch previous'); await wait(4); a = await st(); ok('screen off: previous button', a.p && (a.i === b.i || a.t < 5), [b.i, a.i, a.t]); // ४ सेकंदांनंतर दाबलं तर तेच गाणं सुरुवातीपासून
adb('dumpsys deviceidle unforce', 1); adb('input keyevent 224'); await wait(3); shot('lockscreen'); adb('wm dismiss-keyguard'); adb('input keyevent 82'); await wait(3); a = await st(); ok('screen on again, still playing', a.p, [a.i, a.t, a.v]); shot('app');
adb('input keyevent 3'); await wait(12); b = await st(); ok('home button: keeps playing', b.p && b.v === 'hidden', [b.i, b.t, b.v]); shot('home');
adb(`am start -n ${PK}/.MainActivity`); await wait(4); await J("document.documentElement.classList.remove('gate');document.querySelectorAll('#cloudBox').forEach((x)=>x.remove());1"); for (let i = 0; i < 4; i++) { adb('input keyevent 4'); await wait(3); if ((await J('document.visibilityState')) !== 'visible') break; } a = await st(); ok('back button: app goes behind, song stays', a && a.p && a.v === 'hidden', [a && a.i, a && a.t, a && a.v]);
adb(`am start -n ${PK}/.MainActivity`); await wait(4);
// YouTube चं गाणं असेल तर हा भाग बंदच राहिला पाहिजे
await J("(()=>{const y=MU.Y;window.OY=[y.open,y.play];y.open=function(){this.vid='x'};y.play=function(){this.paused=false;return Promise.resolve()};Object.defineProperty(navigator,'onLine',{value:true,configurable:true});MU.play({id:'y_KeKAHVPoAm8',yt:'KeKAHVPoAm8',kind:'yt',title:'yt'},null)})()"); await wait(4); ok('YouTube song: no background part', svc() === 'none' && !wl(), [svc(), await J('MU.cur().kind')]);
adb('input keyevent 3'); await wait(3); ok('YouTube song: pauses when the app is hidden', !(await J('MU.playing()'))); adb(`am start -n ${PK}/.MainActivity`); await wait(3);
await J("MU.play(MU.LOC.find((s)=>s.id==='l_1'),MU.LOC)"); await wait(4); ok('phone song again', /isForeground=true/.test(svc())); await J('MU.toggle()'); await wait(35); ok('paused: phone may sleep', !wl()); await J('MU.stop()'); await wait(3); ok('stop: service gone', svc() === 'none', svc());
const lg = sh('adb logcat -d'); writeFileSync('mt-log.txt', lg.split('\n').filter((l) => /AndroidRuntime|Titvi|ForegroundService|titvi/i.test(l)).slice(-400).join('\n')); ok('no crash', !/FATAL EXCEPTION[\s\S]{0,300}titvi/i.test(lg));
console.log('log', JSON.stringify((await st()).log)); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);

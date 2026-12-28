// टिटवी — चित्र तयार करणं वेगवान. ब्राउझरचं canvas.toBlob फोन "रिकामा" होईपर्यंत थांबतं (फोनवर ४-५ सेकंद लागत होते).
// म्हणून ते काम वेगळ्या धाग्यात (worker) करतो: लगेच होतं आणि स्क्रीन अडखळत नाही. worker नसेल तर थेट.
(function () {
  const P = window.HTMLCanvasElement && HTMLCanvasElement.prototype; if (!P || !P.toBlob) return; const old = P.toBlob; let W = null, bad = false, n = 0; const wait = new Map();
  const direct = (c, t, q) => { const s = c.toDataURL(t, q), i = s.indexOf(','), b = atob(s.slice(i + 1)), u = new Uint8Array(b.length); for (let k = 0; k < b.length; k++) u[k] = b.charCodeAt(k); return new Blob([u], { type: s.slice(5, s.indexOf(';')) }); };
  const fail = () => { bad = true; W = null; const l = [...wait.values()]; wait.clear(); l.forEach((f) => f(null)); };
  const worker = () => {
    if (W || bad || !window.OffscreenCanvas || !window.createImageBitmap || !window.Worker) return W;
    try {
      const u = URL.createObjectURL(new Blob(['onmessage=async(e)=>{const{id,b,t,q}=e.data;let r=null;try{const c=new OffscreenCanvas(b.width,b.height);c.getContext("2d").drawImage(b,0,0);b.close();r=await c.convertToBlob({type:t,quality:q})}catch(x){}postMessage({id,r})}'], { type: 'text/javascript' }));
      W = new Worker(u); W.onmessage = (e) => { const f = wait.get(e.data.id); wait.delete(e.data.id); if (f) f(e.data.r); }; W.onerror = fail;
    } catch (e) { bad = true; W = null; } return W;
  };
  P.toBlob = function (cb, type, q) {
    const c = this, t = type || 'image/png'; if (typeof cb !== 'function' || !c.width || !c.height) return old.call(c, cb, type, q);
    const plain = () => { let b = null; try { b = direct(c, t, q); } catch (e) { try { old.call(c, cb, type, q); } catch (x) { cb(null); } return; } cb(b); };
    const w = worker(); if (!w) { setTimeout(plain, 0); return undefined; }
    createImageBitmap(c).then((b) => { const id = ++n; let done = false; const end = (r) => { if (done) return; done = true; clearTimeout(tm); wait.delete(id); if (r) cb(r); else plain(); }; const tm = setTimeout(() => { fail(); end(null); }, 4000); wait.set(id, end); w.postMessage({ id, b, t, q }, [b]); }).catch(plain); return undefined;
  };
  window.TitviBlobDirect = direct;
})();

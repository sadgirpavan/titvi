// टिटवी म्युझिक — स्क्रीन बंद असताना आणि दुसऱ्या ॲपमध्ये असतानाही गाणं चालू (फोनमधली, ऑफलाइन आणि मोफत ऑनलाइन गाणी).
// Android चा TitviMusic भाग नवीन APK मध्येच आहे; जुन्या ॲपमध्ये हे काहीच करत नाही.
// YouTube ची गाणी इथे मुद्दाम येत नाहीत: YouTube चा नियम आहे की प्लेअर दिसत असतानाच वाजावं (music.js पाहा).
(function () {
  const M = window.MU; if (!M || !M.el) return;
  const P = () => { const c = window.Capacitor; return (c && c.Plugins && c.Plugins.TitviMusic) || null; };
  let on = false, artOf = '', t = null, bound = false;
  M.bgOk = () => !!P();
  // चित्र लहान करून पाठवा (लॉक स्क्रीनवर दिसतं)
  const pic = (src) => new Promise((ok) => {
    const im = new Image(); im.crossOrigin = 'anonymous'; const end = (v) => { clearTimeout(w); ok(v); }, w = setTimeout(() => end(''), 5000);
    im.onload = () => { try { const c = document.createElement('canvas'), s = Math.min(im.naturalWidth, im.naturalHeight) || 1; c.width = c.height = 320; c.getContext('2d').drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, 0, 0, 320, 320); end(c.toDataURL('image/jpeg', 0.85)); } catch (e) { end(''); } };
    im.onerror = () => end(''); im.src = src;
  });
  const act = (e) => {
    const a = e && e.a, c = M.cur(); if (!c || c.kind === 'yt') return;
    if (a === 'play') { if (!M.playing()) M.toggle(); } else if (a === 'pause') { if (M.playing()) M.toggle(); }
    else if (a === 'next') M.next(1); else if (a === 'prev') M.next(-1); else if (a === 'seek') { M.seekTo(+e.pos || 0); tell(); } else if (a === 'stop') M.stop();
  };
  async function push() {
    t = null; const p = P(); if (!p) return;
    const c = M.cur(), el = M.el();
    if (!c || c.kind === 'yt' || el === M.Y) { if (on) { on = false; artOf = ''; try { await p.stop(); } catch (e) {} } return; }
    if (!on && el.paused) return; // गाणं सुरू झाल्याशिवाय सूचना नको
    if (!bound) { bound = true; try { p.addListener('action', act); } catch (e) {} }
    on = true;
    const o = () => ({ title: c.title || 'गाणं', artist: c.artist || 'टिटवी म्युझिक', playing: !el.paused || (el.ended && M.Q.idx < M.Q.list.length - 1), pos: el.currentTime || 0, dur: isFinite(el.duration) && el.duration ? el.duration : c.dur || 0, speed: el.playbackRate || 1 });
    try { await p.update(o()); } catch (e) {}
    if (artOf !== c.id) { artOf = c.id; const a = await pic(M.cover(c)); if (on && M.cur() && M.cur().id === c.id) { try { await p.update(Object.assign(o(), { art: a })); } catch (e) {} } }
  }
  const tell = () => { if (!t) t = setTimeout(push, document.visibilityState === 'hidden' ? 0 : 120); };
  M.bgTell = tell;
  M.els.forEach((a) => ['play', 'pause', 'seeked', 'loadedmetadata', 'ratechange'].forEach((n) => a.addEventListener(n, () => { if (a === M.el()) tell(); })));
})();

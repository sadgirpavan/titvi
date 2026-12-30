// टिटवी — अधिकृत ग्रुप: मालकाने केलेली पोस्ट सगळ्या टिटवी वापरणाऱ्यांना दिसते (Firebase).
// • फक्त OWNER (मालकाचा खाते कोड) ने लिहिलेल्याच पोस्ट दाखवल्या जातात; दुसऱ्याच्या नावाने पोस्ट करणं firestore.rules अडवतात.
// • खाते कोड गुप्त नसतो. रिकामा असेल तर ॲपसोबत येणाऱ्या पोस्टच दिसतात.
(function () {
  const OWNER = 'Ilix1Upot7N1EEDsAJ6IxEYRoCy2';
  const PK = 'titvi_og_pics_v1', X = () => window.TitviCloud.x();
  let off = null; const busyPic = new Set();
  const pics = () => { try { return JSON.parse(localStorage.getItem(PK) || '{}'); } catch (e) { return {}; } };
  const owner = () => !!OWNER && !!window.TitviCloud && window.TitviCloud.on() && window.TitviCloud.uid() === OWNER;
  async function pic(id) { // फोटो एकदाच आणा, मग फोनमध्येच
    if (busyPic.has(id) || pics()[id]) return; busyPic.add(id);
    try { const x = X(), s = await x.F.getDoc(x.D('pics', id)), d = s.exists() ? s.data() : null; if (!d || d.u !== OWNER || typeof d.d !== 'string') return;
      const m = await window.TitviMedia.put(new Blob([x.un64(d.d)], { type: 'image/jpeg' })), p = pics(); p[id] = m; localStorage.setItem(PK, JSON.stringify(p)); show(); } catch (e) {} finally { busyPic.delete(id); }
  }
  let docs = [];
  function show() {
    const me = window.TitviCloud.uid(), p = pics();
    window.grpOfficial && window.grpOfficial(docs.map((d) => {
      const v = d.v, react = {}; Object.values(v.lk || {}).forEach((e) => { if (typeof e === 'string' && e.length < 9) react[e] = (react[e] || 0) + 1; });
      const ph = /^[\w~-]{6,60}$/.test(v.ph || '') ? v.ph : ''; if (ph && !p[ph]) pic(ph);
      return { id: d.id, og: 1, type: 'text', text: String(v.t || v.c || '').slice(0, 4000), time: v.at && v.at.toMillis ? v.at.toMillis() : Date.now(), react, my: (v.lk || {})[me] || null, mediaId: (ph && p[ph]) || null, ph };
    }).sort((a, b) => b.time - a.time));
  }
  function watch() {
    if (!OWNER || off) return; const x = X();
    off = x.F.onSnapshot(x.F.query(x.C('reels'), x.F.where('u', '==', OWNER), x.F.where('pub', '==', true)), (q) => { docs = q.docs.filter((d) => d.data().k === 'og' && /^[\w~-]{1,60}$/.test(d.id)).map((d) => ({ id: d.id, v: d.data() })); show(); }, (e) => { console.warn('official', e && e.code); off = null; });
  }
  async function publish(post) {
    const x = X(), id = 'og' + Date.now() + Math.random().toString(36).slice(2, 6), o = { u: x.me, pub: true, to: [x.me], k: 'og', c: (post.text || '').slice(0, 200), t: (post.text || '').slice(0, 4000), at: x.F.serverTimestamp() };
    if (post.mediaId) {
      let b = await window.TitviMedia.get(post.mediaId); if (b.size > 6e5) { const bm = await createImageBitmap(b), k = Math.min(1, 900 / Math.max(bm.width, bm.height)), c = document.createElement('canvas'); c.width = bm.width * k; c.height = bm.height * k; c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height); b = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.75)); }
      await x.F.setDoc(x.D('pics', id + 'p'), { u: x.me, pub: true, d: x.b64(await b.arrayBuffer()) }); o.ph = id + 'p'; const p = pics(); p[o.ph] = post.mediaId; localStorage.setItem(PK, JSON.stringify(p));
    }
    await x.F.setDoc(x.D('reels', id), o);
  }
  const react = (id, e) => { const x = X(); return x.F.setDoc(x.D('reels', id), { lk: { [x.me]: e } }, { merge: true }); };
  const remove = async (p) => { const x = X(); await x.F.deleteDoc(x.D('reels', p.id)); if (p.ph) x.F.deleteDoc(x.D('pics', p.ph)).catch(() => {}); };
  window.TitviOfficial = { owner, publish, react, remove, _own: OWNER };
  if (window.TitviCloud) window.TitviCloud.hook((v) => { if (v) watch(); else { off && off(); off = null; docs = []; } });
})();

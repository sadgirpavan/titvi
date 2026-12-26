// टिटवी गेम्स — गेम्स बटण तसेच ठेवले; आतले खेळ सध्या काढले आहेत, नंतर इथेच जोडायचे.
// (टिटवी लुडोचा कोड www/later/ मध्ये जपून ठेवला आहे.)
(function () {
  const GM = (window.GM = window.GM || {});
  const PH = (n) => (n.includes('/') ? './img/' + n + '.webp' : './img/gm/' + n + '.webp');
  const I = (n, s) => `<img class="gh-i" src="${PH(n)}" alt="" draggable="false" style="width:${s}px;height:${s}px">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : 0);
  GM.S = { view: 'hub' };

  function render() {
    const v = document.getElementById('mainView'); if (!v) return;
    v.innerHTML = `<div class="gh-wrap">
<div class="gh-head"><span class="hi">${I('b_dice', 50)}</span><span class="ht"><b>गेम्स</b><small>फुकट खेळा • नेट नसतानाही चालतील</small></span></div>
<div class="gh-empty">
  <div class="gh-art"><span class="a1">${I('b_dice', 74)}</span><span class="a2">${I('b_trophy', 62)}</span><span class="a3">${I('b_crown', 58)}</span><span class="a4">${I('b_star', 52)}</span></div>
  <b>नवे गेम्स लवकरच!</b>
  <p>टिटवीचे नवे, खऱ्या गेमसारखे खेळ तयार होत आहेत. तयार झाले की ते इथेच दिसतील.</p>
  <span class="gh-badge">${I('b_gift', 26)}लवकरच येत आहे</span>
</div>
</div>`;
  }
  GM.render = render;
  GM.hub = render;
  GM.open = () => toast('गेम्स लवकरच येत आहेत 🎮');
  window.renderGamesModule = function () { render(); return true; };
  window.gmHandleBack = () => false;
  window.gmOnTab = () => { document.body.classList.remove('gm-full'); };
  // जुन्या बटणांसाठी
  window.openMiniGame = () => toast('गेम्स लवकरच येत आहेत 🎮');
  window.closeMiniGame = () => {};
})();

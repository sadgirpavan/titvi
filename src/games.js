// टिटवी गेम्स — खेळांची यादी. लुडोचा कोड ludo.js मध्ये.
(function () {
  const GM = (window.GM = window.GM || {});
  const PH = (n) => (n.includes('/') ? './img/' + n + '.webp' : './img/gm/' + n + '.webp');
  const I = (n, s) => `<img class="gh-i" src="${PH(n)}" alt="" draggable="false" style="width:${s}px;height:${s}px">`;
  GM.S = { view: 'hub' };

  function render() {
    const v = document.getElementById('mainView'); if (!v) return;
    v.innerHTML = `<div class="gh-wrap">
<div class="gh-head"><span class="hi">${I('b_dice', 50)}</span><span class="ht"><b>गेम्स</b><small>फुकट खेळा • नेट नसतानाही चालतील</small></span></div>
<button class="gh-ludo" onclick="LD.open()"><b>टिटवी लुडो</b><small>२ ते ६ खेळाडू • नेट लागत नाही</small><em>खेळा</em><img src="./img/gm/lr_bfort.webp" alt=""></button>
</div>`;
  }
  GM.render = render;
  GM.hub = render;
  GM.open = () => LD.open();
  window.renderGamesModule = function () { render(); return true; };
  window.gmHandleBack = () => false;
  window.gmOnTab = () => { document.body.classList.remove('gm-full'); };
  // जुन्या बटणांसाठी
  window.openMiniGame = () => LD.open();
  window.closeMiniGame = () => {};
})();

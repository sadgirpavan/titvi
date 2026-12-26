// टिटवी गेम्स — आता फक्त नवीन टिटवी लुडो (जुने खेळ काढले). नवे खेळ पुढे इथेच जोडले जातील.
(function () {
  const GM = (window.GM = window.GM || {});
  const KEY = 'titvi_games_v2';
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const PH = (n) => (n.includes('/') ? './img/' + n + '.webp' : './img/gm/' + n + '.webp');
  const I = (n, s) => `<img class="gh-i" src="${PH(n)}" alt="" draggable="false" style="width:${s}px;height:${s}px">`;
  // लुडोचे विजय-पराजय इथे जतन होतात (जुनी नोंद तशीच ठेवली)
  let D; try { D = Object.assign({ stats: {} }, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { D = { stats: {} }; }
  if (!D.stats || typeof D.stats !== 'object') D.stats = {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} };
  GM.D = D;
  GM.save = save;
  const S = (GM.S = { view: 'hub' });

  // लुडोची प्रगती (स्तर, विजय, चषक)
  function ludoInfo() {
    let p = {}; try { p = (JSON.parse(localStorage.getItem('titvi_ludo_v1') || '{}') || {}).prof || {}; } catch (e) {}
    const xp = p.xp || 0; let lv = 1, need = 150, base = 0; while (xp >= base + need) { base += need; lv++; need = 150 * lv; }
    let g = null; try { g = (JSON.parse(localStorage.getItem('titvi_ludo_v1') || '{}') || {}).game; } catch (e) {}
    return { lv, cur: xp - base, need, wins: p.wins || 0, games: p.games || 0, cups: p.tw || 0, live: !!(g && g.phase !== 'over') };
  }

  function hubHtml() {
    const L = ludoInfo();
    const q = (fn, ic, t, sub, cls) => `<button class="gh-q ${cls}" onclick="${fn}"><span class="qi">${I(ic, 46)}</span><b>${t}</b><small>${sub}</small></button>`;
    return `<div class="gh-head"><span class="hi">${I('b_dice', 50)}</span><span class="ht"><b>गेम्स</b><small>फुकट खेळा • नेट नसतानाही चालतात</small></span></div>
<div class="gh-ludo">
  <div class="gh-top"><span class="art">${I('g_ludo', 104)}</span><span class="tx"><small>नवीन</small><b>टिटवी लुडो</b><i>१ ते ६ खेळाडू • ३D बोर्ड • टिटवी चषक</i></span></div>
  <div class="gh-stats"><span>${I('b_star', 24)}<b>स्तर ${MR(L.lv)}</b></span><span>${I('b_trophy', 24)}<b>${MR(L.wins)}</b> विजय</span><span>${I('b_crown', 24)}<b>${MR(L.cups)}</b> चषक</span></div>
  <button class="gh-play" onclick="GM.ludo()">${I('mu/b_play', 34)}<span>${L.live ? 'चालू डाव पुढे खेळा' : 'लुडो खेळा'}</span></button>
</div>
<div class="gh-lbl">झटपट सुरुवात</div>
<div class="gh-qs">${q("GM.ludo('bot')", 'b_robot', 'टिटवी सोबत', 'संगणकाशी', 'q1')}${q("GM.ludo('pass')", 'b_pass', 'घरच्यांसोबत', 'एकाच फोनवर', 'q2')}${q("GM.ludo('','tour')", 'b_trophy', 'टिटवी चषक', '३ फेऱ्या', 'q3')}${q("GM.ludo('','tasks')", 'b_mission', 'रोजची कामे', 'XP मिळवा', 'q4')}</div>
<div class="gh-soon">${I('b_gift', 44)}<span><b>नवे गेम लवकरच</b><small>टिटवीचे नवे, खऱ्या गेमसारखे खेळ एकेक करून इथे येतील.</small></span></div>`;
  }
  function render() {
    const v = document.getElementById('mainView'); if (!v) return;
    S.view = 'hub';
    v.innerHTML = `<div class="gh-wrap">${hubHtml()}</div>`;
  }
  GM.render = render;
  GM.hub = render;
  GM.open = () => { if (window.LD) window.LD.open(); };
  // लुडो उघडा: हवा तर थेट प्रकार (टिटवी/घरच्यांसोबत) किंवा विभाग (स्पर्धा/कामे)
  GM.ludo = (mode, tab) => {
    const LD = window.LD; if (!LD) return;
    if (!mode && !tab) { const L = ludoInfo(); LD.open(); if (L.live) LD.cont(); return; }
    LD.open(); if (mode) LD.mode(mode); else if (tab) LD.tab(tab);
  };
  window.renderGamesModule = function () { render(); return true; };
  window.gmHandleBack = () => false;
  window.gmOnTab = (t) => { if (t !== 'gems' && t !== 'games') { document.body.classList.remove('gm-full'); if (window.LD) window.LD.close(); } };
  // जुन्या बटणांसाठी: कोणताही खेळ मागितला तरी लुडो उघडतो
  window.openMiniGame = () => GM.ludo();
  window.closeMiniGame = () => { if (window.LD) window.LD.close(); };
})();

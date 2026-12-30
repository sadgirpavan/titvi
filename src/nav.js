// टिटवी — फोनचं ◁ बॅक बटण: आधी ॲपमध्येच मागे, शेवटी (Chats वर) ॲप बंद
(function () {
  function closeTop() {
    const q = (s) => document.querySelector(s);
    if (window.TitviCloud && window.TitviCloud.gated()) return false; // रजिस्टर/लॉगिन पान: बॅकने ॲप बंद
    if (window.titviDialogBack && window.titviDialogBack()) return true; // टिटवीची छोटी खिडकी
    if (q('.app-lock')) return true;                       // लॉक स्क्रीनवर बॅकने काही नाही
    if (window.TitviCloud && window.TitviCloud.back()) return true; // लॉगिन / मित्र जोडा
    if (q('.media-full')) { q('.media-full').remove(); return true; }
    if (q('#crSheet')) { q('#crSheet').remove(); return true; } // दाबून धरल्यावरचा मेनू
    if (window.ezHandleBack && window.ezHandleBack()) return true; // सोपी मदत
    if (window.ntHandleBack && window.ntHandleBack()) return true; // सूचना पॅनल
    if (window.ldHandleBack && window.ldHandleBack()) return true; // लुडो (नंतर)
    if (window.rlHandleBack && window.rlHandleBack()) return true; // रील्स
    if (window.tcHandleBack && window.tcHandleBack()) return true; // कॉल्स
    if (window.MU && window.MU.S && window.MU.S.yfull) { window.MU.ytFull(0); return true; } // पूर्ण स्क्रीन व्हिडिओ
    if (window.chatArchBack && window.chatArchBack()) return true; // आर्काइव केलेले चॅट
    const rm = q('.media-full') || q('.lyrics-view');
    if (rm) { rm.remove(); return true; }
    if (q('#libReader')) { window.libClose && window.libClose(); return true; }
    if (window.chatSearchBack && window.chatSearchBack()) return true;
    if (window.psHandleBack && window.psHandleBack()) return true;
    if (window.gmHandleBack && window.gmHandleBack()) return true;
    if (window.nwHandleBack && window.nwHandleBack()) return true;
    if (window.vdHandleBack && window.vdHandleBack()) return true;
    if (window.chnHandleBack && window.chnHandleBack()) return true;
    if (window.grpHandleBack && window.grpHandleBack()) return true;
    if (window.stHandleBack && window.stHandleBack()) return true;
    if (window.libHandleBack && window.libHandleBack()) return true;
    if (window.muHandleBack && window.muHandleBack()) return true;
    if (q('#photoPrev.open')) { window.titviPhotoPrevOpen && window.titviPhotoPrevOpen(); return true; }
    if (q('#attachSheet.open')) { window.closeAttachSheet(); return true; }
    if (window.TitviAI && window.TitviAI.back()) return true; // टिटवी AI चं खालचं पान
    if (window.TCM && window.TCM.back()) return true; // चॅटमधला शोध
    if (q('#threadMenu.open')) { q('#threadMenu').classList.remove('open'); return true; }
    if (q('#mainView #chatMsgInput')) { window.closeChatThread && window.closeChatThread(); return true; }
    if (q('#mainView #groupMsgInput')) { window.closeGroupThread && window.closeGroupThread(); return true; }
    if (q('#mainView [onclick*="closeStatusViewer"]') && window.closeStatusViewer) { window.closeStatusViewer(); return true; }
    if (q('#mainView #aiPromptInput')) { window.openTab('chats'); return true; }
    if (q('#mainView .set-sub-head')) { window.titviOpenSection && window.titviOpenSection(null); return true; }
    if (q('[onclick*="closeMiniGame"]') && window.closeMiniGame) { window.closeMiniGame(); return true; }
    const active = q('[data-tab].active');
    if (!active || active.dataset.tab !== 'chats') { window.openTab && window.openTab('chats'); return true; }
    return false; // Chats यादीवर आहोत → ॲप बंद होऊ द्या
  }
  window.titviHandleBack = closeTop;

  const AppPlugin = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (AppPlugin && AppPlugin.addListener) {
    // नवीन APK: थेट बॅक बटण पकडा
    AppPlugin.addListener('backButton', () => { if (!closeTop()) AppPlugin.exitApp(); });
  } else {
    // जुनं APK: ब्राउझरच्या इतिहासाने बॅक पकडा
    const arm = () => { try { history.pushState({ titvi: Date.now() }, ''); } catch (e) {} };
    document.addEventListener('DOMContentLoaded', arm);
    window.addEventListener('popstate', () => { if (closeTop()) arm(); else history.back(); });
  }
})();

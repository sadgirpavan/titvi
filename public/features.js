/* Titvi features hub: registry for News, AI, Reels, Games + the quick-access strip on the Chats tab + shared helpers.
   Other modules call:  TA.features.register({id,icon,titleKey,descKey,color,open()})
   and  TU.addStrings({mr:{..},hi:{..},en:{..}})  to add translations,  TU.addIcons({name:'<svg path markup>'})  to add icons. */
(function(){
"use strict";
const {h,icon}=TU;const t=(k,v)=>TI.t(k,v);
TU.addStrings=function(o){for(const l of ["mr","hi","en"])if(o[l])Object.assign(TI.dict[l],o[l])};
const reg=[];
TU.addCSS=function(css,id){const e=document.createElement('style');if(id)e.id=id;e.textContent=css;document.head.append(e)};
TU.addIcons({
 news:'<rect x="3" y="4" width="15" height="16" rx="2.5"/><path d="M18 8h2.5a.5.5 0 01.5.5V18a2 2 0 01-2 2M7 8h7M7 12h7M7 16h4"/>',
 ai:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
 reels:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M10 9.5v5l4.2-2.5z"/>',
 games:'<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7.5 10.5v4M5.5 12.5h4M15.5 11h.01M18 13.5h.01"/>',
 send:'<path d="M4 12l16-8-6 16-2.5-6.5z"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/>',
 comment:'<path d="M4 5h16v11H9l-5 4z"/>',share:'<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4"/>',
 refresh:'<path d="M20 5v5h-5M4 19v-5h5"/><path d="M18.5 10A7 7 0 006 7.5M5.5 14A7 7 0 0018 16.5"/>',
 live:'<circle cx="12" cy="12" r="2.2"/><path d="M7.5 7.5a6.4 6.4 0 000 9M16.5 7.5a6.4 6.4 0 010 9M4.5 4.5a10.6 10.6 0 000 15M19.5 4.5a10.6 10.6 0 010 15"/>',
 bolt:'<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',trophy:'<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4.5a3 3 0 003.5 4M16 6h3.5A3 3 0 0116 10M12 13v4M8.5 20h7M10 17h4"/>',
 pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="M8 5l11 7-11 7z"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
 users2:'<circle cx="9" cy="9" r="3.2"/><path d="M3 19c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5M16 6.5a3 3 0 010 5.5M18 14.8c1.8.6 3 2 3.4 4"/>',
 bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>',external:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
 volume:'<path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M16.5 9a4 4 0 010 6"/>',mute:'<path d="M4 9.5v5h4l5 4v-13l-5 4zM16 9.5l5 5M21 9.5l-5 5"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>'
});
const API=TA.features={
  register(f){if(!reg.find(x=>x.id===f.id))reg.push(f)},
  list(){return reg.slice()},
  open(id){const f=reg.find(x=>x.id===id);if(f)f.open()},
  /* standard full-screen section: returns {scr,body,close}. opts:{title,sub,right:[els],id} */
  screen(o){
    const body=h("div",{class:"body fx-body"});
    const api={body};
    const scr=TA.pushScreen(h("section",{class:"sc fx-sc",id:o.id||null},
      TA.header({title:o.title,sub:o.sub,backId:(o.id||"fx")+"Back",onBack:()=>{o.onBack?o.onBack(api):scr.close()},right:o.right||[]}),
      body),{onClose:o.onClose});
    api.scr=scr;api.close=()=>scr.close();return api}
};
TU.addStrings({
 mr:{fx_news:"बातम्या",fx_ai:"टिटवी AI",fx_reels:"रील्स",fx_games:"गेम्स",fx_newsD:"ताज्या बातम्या",fx_aiD:"प्रश्न विचारा",fx_reelsD:"छोटे व्हिडिओ",fx_gamesD:"खेळा आणि जिंका",fx_explore:"एक्सप्लोर"},
 hi:{fx_news:"समाचार",fx_ai:"टिटवी AI",fx_reels:"रील्स",fx_games:"गेम्स",fx_newsD:"ताज़ा खबरें",fx_aiD:"सवाल पूछें",fx_reelsD:"छोटे वीडियो",fx_gamesD:"खेलें और जीतें",fx_explore:"एक्सप्लोर"},
 en:{fx_news:"News",fx_ai:"Titvi AI",fx_reels:"Reels",fx_games:"Games",fx_newsD:"Latest headlines",fx_aiD:"Ask anything",fx_reelsD:"Short videos",fx_gamesD:"Play & win",fx_explore:"Explore"}});
/* quick-access strip under the banner (Chats tab only) */
let strip=null;
function build(){
  if(strip)strip.remove();
  strip=h("div",{class:"fx-strip",id:"fxStrip",role:"navigation"},
    reg.filter(f=>f.strip!==false).map(f=>h("button",{type:"button",class:"fx-card",id:"fx_"+f.id,"data-fx":f.id,onclick:()=>API.open(f.id),style:"--c:"+(f.color||"#6D3FD6")},
      h("span",{class:"fx-ic"},icon(f.icon,24,1.9)),h("b",{text:t(f.titleKey)}),h("small",{text:t(f.descKey||f.titleKey)}))));
  const list=document.getElementById("list");if(list&&list.parentNode)list.parentNode.insertBefore(strip,list);
  strip.hidden=TA.S.tab!=="chats"}
TA.mod({sessionStarted(){build()},langChanged(){if(strip)build()},tabChanged(k){if(strip)strip.hidden=k!=="chats"}});
API.rebuild=build;
})();
/* share text into one of my chats (used by games invites, news, reels) */
(function(){
const {toast,actionSheet}=TU;const S=TA.S;const t=(k,v)=>TI.t(k,v);
TA.shareText=function(text,title){
  const chats=(TA.visibleChats?TA.visibleChats():S.chats).slice(0,14);
  const items=chats.map(c=>({icon:c.type==="group"?"users":"user",label:TA.chatTitle(c),fn:async()=>{
    const ts=Date.now();
    try{await S.db.collection("chats/"+c.id+"/msgs").doc().set({by:S.myId,ts,kind:"text",text});
      const unread={};(c.members||[]).forEach(u=>{if(u!==S.myId)unread[u]=((c.unread&&c.unread[u])||0)+1});
      await S.db.doc("chats/"+c.id).update({lastAt:ts,lastText:text.slice(0,90),lastKind:"text",lastBy:S.myId,unread,read:{[S.myId]:ts}});toast(t("fx_sent"))}catch(e){TA.handleErr(e)}}}));
  if(navigator.share)items.push({icon:"share",label:t("fx_otherApps"),fn:()=>navigator.share({text,title:title||"Titvi"}).catch(()=>{})});
  items.push({icon:"copy",label:t("fx_copy"),fn:()=>{try{navigator.clipboard.writeText(text);toast(t("copied"))}catch(e){}}});
  actionSheet(title||t("fx_shareTo"),items)};
TU.addStrings({mr:{fx_sent:"पाठवले",fx_otherApps:"इतर ॲप्स",fx_copy:"कॉपी करा",fx_shareTo:"यांना पाठवा"},hi:{fx_sent:"भेज दिया",fx_otherApps:"दूसरे ऐप",fx_copy:"कॉपी करें",fx_shareTo:"इन्हें भेजें"},en:{fx_sent:"Sent",fx_otherApps:"Other apps",fx_copy:"Copy",fx_shareTo:"Share to"}});
})();

/* Titvi app core: state, shell (header, tabs, drawer), lists, profile, auth screens, session.
   Other files extend window.TA: chat.js, status.js, callui.js. TA.start() is called by the loader. */
(function(){
"use strict";
const {h,icon,avatar,toast,sheet,actionSheet,confirm,prompt}=TU;
const t=(k,v)=>TI.t(k,v);
const TA=window.TA={mods:[]};
const S=TA.S={B:null,db:null,myId:null,authUser:null,me:null,contact:null,blocks:[],users:{},chats:[],statuses:[],calls:[],
  tab:"chats",ready:false,sessionOf:null,openChatId:null,offline:false};
let root,mainEl,stackEl,layerEl,listEl,fabEl,navEl,headerEl,pillsEl,searchEl,searchIn,titleEl;
let unsubs=[],hb=0,notifyReady=false;
const lastSeenChat={};

/* ---------- small local prefs ---------- */
const ls=TA.ls={get(k,d){try{const v=localStorage.getItem("titvi.ui."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.ui."+k,JSON.stringify(v))}catch(e){}}};

/* ---------- people helpers ---------- */
const me=()=>S.myId;
TA.myId=me;
TA.user=id=>S.users[id]||null;
TA.realName=id=>(S.users[id]&&S.users[id].name)||(id===S.myId&&S.authUser&&S.authUser.displayName)||t("someone");
TA.nm=id=>id===S.myId?t("you"):((S.users[id]&&S.users[id].name)||t("someone"));
TA.photo=id=>{const u=S.users[id];if(!u)return null;if(id===S.myId)return u.photo||null;return u.hidePhoto?null:(u.photo||null)};
TA.av=(id,size)=>avatar({name:TA.realName(id),photo:TA.photo(id),id,size});
TA.online=id=>{const u=S.users[id];return !!(u&&u.lastSeen&&!u.hideSeen&&Date.now()-u.lastSeen<100000)};
TA.seenText=id=>{const u=S.users[id];if(!u||u.hideSeen||!u.lastSeen)return "";return TA.online(id)?t("online"):t("lastSeen",{when:TU.when(u.lastSeen)})};
TA.isBlocked=id=>S.blocks.includes(id);
const other=TA.other=c=>(c.members||[]).find(x=>x!==S.myId)||null;
TA.chatTitle=c=>c.type==="dm"?TA.nm(other(c)):(c.name||"");
TA.chatPhoto=c=>c.type==="dm"?TA.photo(other(c)):(c.photo||null);
TA.chatAv=(c,size)=>avatar({name:TA.chatTitle(c),photo:TA.chatPhoto(c),id:c.type==="dm"?other(c):c.id,group:c.type==="group"&&!c.photo,size});
TA.chatById=id=>S.chats.find(c=>c.id===id)||null;
TA.priv=name=>S.B.priv(S.myId,name);
TA.canWrite=()=>!S.B.caps.readOnly;
const unreadN=TA.unreadN=c=>{
  if(c.lastBy===S.myId||!c.lastText&&!c.lastKind)return 0;
  if(c.unread&&c.unread[S.myId]!=null)return c.unread[S.myId]|0;
  return (c.lastAt||0)>((c.read&&c.read[S.myId])||0)?1:0};
TA.previewOf=c=>{
  if(!c.lastText&&!c.lastKind)return c.type==="group"?t("newGroupTxt"):t("sayHi");
  let s=c.lastKind==="image"?"📷 "+t("photoMsg"):c.lastKind==="audio"?"🎤 "+t("voiceMsg"):(c.lastText||"");
  if(c.lastBy===S.myId)s=t("you")+": "+s;else if(c.type==="group"&&c.lastBy)s=TA.nm(c.lastBy)+": "+s;
  return window.TS?window.TS.maskPreview(c.id,s):s};
function handleErr(e,soft){const c=e&&e.code;
  if(c==="permission_denied"&&!soft)toast(t("noPerm"));
  else if(c==="quota_exceeded")toast(t("full"));
  else if(c==="resource_exhausted")toast(t("slow"));
  else toast(t("err"))}
TA.handleErr=handleErr;

/* ---------- screens ---------- */
TA.pushScreen=function(el,o){
  o=o||{};el.classList.add("screen");stackEl.append(el);
  let closed=false,entry=null;
  const api={el,close(fromBack){if(closed)return;closed=true;el.classList.add("out");setTimeout(()=>el.remove(),170);if(!fromBack)TU.nav.close(entry);o.onClose&&o.onClose()}};
  entry=TU.nav.push(()=>api.close(true));return api};
TA.header=function(o){
  const hd=h("header",{class:"hd"});
  if(o.back!==false)hd.append(h("button",{type:"button",class:"ib",id:o.backId||null,"aria-label":t("back"),onclick:o.onBack||(()=>{})},icon("back",24)));
  const mid=h("div",{class:"hd-mid"+(o.onMid?" tap":""),onclick:o.onMid||null},o.lead||null,
    h("div",{class:"hd-tx"},h("h2",{text:o.title||""}),o.sub!=null?h("p",{text:o.sub}):null));
  hd.append(mid);(o.right||[]).forEach(x=>x&&hd.append(x));return hd};
TA.sw=function(on,fn,label){return h("button",{type:"button",class:"sw"+(on?" on":""),role:"switch","aria-checked":String(!!on),"aria-label":label||"",onclick:fn},h("i"))};
TA.illus=function(name,badge){
  return h("div",{class:"illus"},h("div",{class:"illus-c"},icon(name,56,1.5)),badge?h("div",{class:"illus-b"},icon(badge,22,2.4)):null)};
TA.empty=function(o){
  const w=h("div",{class:"empty"},o.illus||null,h("h3",{text:o.title}),o.body?h("p",{text:o.body}):null);
  if(o.btn)w.append(h("button",{type:"button",class:"btn lg",onclick:o.btn.fn},o.btn.icon?icon(o.btn.icon,20,2.2):null," ",o.btn.label));
  return w};
function save(path,fn){return fn}

/* ---------- boot ---------- */
TA.start=async function(){
  const B=S.B=await window.TitviBackendReady;S.db=B.db;
  TU.nav.enabled=window.top===window&&B.kind!=="claude";
  buildShell();
  const splashAt=Date.now();
  const hideSplash=()=>{const w=Math.max(0,900-(Date.now()-splashAt));setTimeout(()=>{const s=document.getElementById("splash");if(s){s.classList.add("out");setTimeout(()=>s.remove(),400)}},w)};
  window.TS=window.TitviSettings.init({shell:root,ctx:settingsCtx()});
  paintAll();
  if(B.kind==="firebase"&&!B.configured){showSetup();hideSplash();return}
  B.auth.onUser(u=>{
    if(!u){stopSession();showAuth();hideSplash();return}
    if(B.auth.needsVerification&&B.auth.needsVerification(u)){S.authUser=u;showVerify(u);hideSplash();return}
    hideAuthScreens();startSession(u);hideSplash();
  });
  window.TI.onChange(()=>{paintAll();window.TS&&TS.langChanged();TA.mods.forEach(m=>m.langChanged&&m.langChanged())});
};

/* ---------- shell ---------- */
function buildShell(){
  root=h("div",{class:"app",id:"app"});
  mainEl=h("div",{class:"main"});stackEl=h("div",{class:"stack"});layerEl=h("div",{class:"layer"});
  titleEl=h("h1",{class:"wordmark",text:"Titvi"});
  searchIn=h("input",{id:"searchIn",type:"search",class:"field",autocomplete:"off"});
  searchIn.addEventListener("input",()=>renderList());
  searchEl=h("div",{class:"searchbar",hidden:true},icon("search",18),searchIn,
    h("button",{type:"button",class:"ib",id:"searchClose",onclick:()=>toggleSearch(false)},icon("close",18)));
  headerEl=h("header",{class:"top"},
    h("button",{type:"button",class:"ib",id:"menuBtn","aria-label":"menu",onclick:()=>openDrawer()},icon("menu",26)),titleEl,
    h("div",{class:"hd-clock",id:"hdClock","aria-live":"off"},h("b",{id:"hdTime"}),h("small",{id:"hdDate"})),
    h("button",{type:"button",class:"hd-me",id:"hdMe","aria-label":"profile",onclick:()=>openProfile()}),
    h("button",{type:"button",class:"ib",id:"searchBtn","aria-label":"search",onclick:()=>toggleSearch(true)},icon("search",24)));
  pillsEl=h("div",{class:"pills",id:"pills",role:"tablist"});
  listEl=h("div",{class:"list",id:"list"});
  fabEl=h("button",{type:"button",class:"fab",id:"fab"});
  navEl=h("nav",{class:"bnav",id:"bnav",role:"tablist"});
  ["chats","groups","status","calls"].forEach(k=>{
    navEl.append(h("button",{type:"button",class:"bn",role:"tab","data-tab":k,id:"nav_"+k,onclick:()=>setTab(k)},
      h("span",{class:"bn-ic"},icon({chats:"chat",groups:"users",status:"status",calls:"phone"}[k],22),h("i",{class:"bn-dot",hidden:true})),h("span",{class:"bn-lb","data-i":k})))});
  mainEl.append(headerEl,searchEl,listEl,fabEl,navEl);
  const splash=h("div",{class:"splash",id:"splash"},
    h("div",{class:"splash-c"},h("div",{class:"splash-logo"},TU.logo(96,{body:"#2A1458",eye:"#fff"})),
      h("div",{class:"splash-name"},"Titvi"),h("div",{class:"splash-tag",id:"splashTag"})),
    h("div",{class:"splash-load"},h("div",{class:"spin"}),h("div",{id:"splashLoad"})),
    h("div",{class:"splash-wave"}));
  root.append(mainEl,stackEl,layerEl,splash);
  document.body.append(root);TU.root=root;TU.layer=layerEl;
  tab_init();
}
function tab_init(){S.tab=["chats","groups","status","calls"].includes(ls.get("tab","chats"))?ls.get("tab","chats"):"chats";}
function paintStatic(){
  root.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
  searchIn.placeholder=t("search");
  const st=$s("#splashTag"),sl=$s("#splashLoad");if(st)st.textContent=t("tagline");if(sl)sl.textContent=t("loading");
}
const $s=s=>root.querySelector(s);
function paintAll(){startClock();paintStatic();paintPills();paintNav();renderFab();renderList();document.documentElement.lang=window.TI.lang}
function setTab(k){
  if(S.tab===k&&k!=="chats")return;
  S.tab=k;ls.set("tab",k);searchIn.value="";if(k==="calls")ls.set("callsSeen",Date.now());
  paintPills();paintNav();renderFab();renderList();listEl.scrollTop=0}
TA.setTab=setTab;
function toggleSearch(on){searchEl.hidden=!on;if(on)searchIn.focus();else{searchIn.value="";renderList()}}
let hdKey="",hdTimer=0;
function paintClock(){
  const n=new Date(),L=TU.loc();
  const tm=$s("#hdTime"),dt=$s("#hdDate");if(!tm)return;
  tm.textContent=n.toLocaleTimeString(L,{hour:"numeric",minute:"2-digit"});
  dt.textContent=n.toLocaleDateString(L,{day:"numeric",month:"short"});
  const u=(S.users&&S.users[S.myId])||{},k=S.myId+"|"+(u.name||"")+"|"+((u.photo||u.avatar||"")+"").length;
  if(k!==hdKey){hdKey=k;const me=$s("#hdMe");if(me&&S.myId){me.textContent="";me.append(TA.av(S.myId,40))}}}
function startClock(){paintClock();clearInterval(hdTimer);hdTimer=setInterval(()=>{if(!document.hidden)paintClock()},15000)}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&hdTimer)paintClock()});
function paintPills(){paintClock();TA.mods.forEach(m=>m.tabChanged&&m.tabChanged(S.tab))}
function counts(){
  const vis=visibleChats();
  const seenAt=ls.get("callsSeen",0);
  const missed=(S.calls||[]).filter(d=>window.TitviCalls&&TitviCalls.describe(d).kind==="missed"&&(d.ts||0)>seenAt).length;
  const unseen=(window.TA.unseenStatuses?TA.unseenStatuses():0);
  return {chats:vis.filter(c=>c.type==="dm"&&unreadN(c)).length,groups:vis.filter(c=>c.type==="group"&&unreadN(c)).length,status:unseen,calls:missed}}
function paintNav(){
  const cnt=counts();
  navEl.querySelectorAll(".bn").forEach(b=>{const k=b.dataset.tab;b.classList.toggle("on",S.tab===k);b.setAttribute("aria-selected",String(S.tab===k));
    const d=b.querySelector(".bn-dot");const n=cnt[k];d.hidden=!(n>0&&S.tab!==k);d.textContent=(k==="chats"||k==="groups")&&n>0?String(n):""})}
function renderFab(){
  const m={chats:["chatplus","newChat",()=>pickNewChat()],groups:["plus","newGroup",()=>TA.newGroup()],status:["camera","addStatus",()=>TA.addStatusMenu()],calls:["phoneplus","newCall",()=>TA.pickNewCall()]}[S.tab];
  fabEl.textContent="";fabEl.append(icon(m[0],26,2));fabEl.setAttribute("aria-label",t(m[1]));fabEl.onclick=m[2];
  fabEl.hidden=!(S.ready&&TA.canWrite()&&S.myId)}
function visibleChats(){return S.chats.filter(c=>!(c.type==="dm"&&TA.isBlocked(other(c)))&&!(TA.hideFilter&&TA.hideFilter(c)))}
TA.visibleChats=visibleChats;
TA.refresh=function(){paintPills();paintNav();renderList()};

/* ---------- lists ---------- */
function renderList(){
  if(!listEl)return;
  const q=searchIn?searchIn.value.trim().toLowerCase():"";
  listEl.textContent="";
  if(!S.ready){listEl.append(h("div",{class:"empty"},h("div",{class:"spin dark"}),h("p",{text:S.offline?t("offline"):t("loading")})));return}
  if(S.tab==="chats")return renderChatList(q,"dm");
  if(S.tab==="groups")return renderChatList(q,"group");
  if(S.tab==="status")return TA.renderStatusList(listEl,q);
  if(S.tab==="calls")return TA.renderCallList(listEl,q);
}
TA.renderList=renderList;
function sortedChats(type){
  const pins=window.TS?window.TS.pref("pinned"):[];
  return visibleChats().filter(c=>c.type===type).sort((a,b)=>{const pa=pins.includes(a.id)?1:0,pb=pins.includes(b.id)?1:0;return pb-pa||(b.lastAt||0)-(a.lastAt||0)})}
function renderChatList(q,type){
  const all=sortedChats(type);
  if(!all.length){
    listEl.append(type==="dm"
      ?TA.empty({illus:TA.illus("chat","plus"),title:t("noChats"),body:t("noChatsBody"),btn:S.myId&&TA.canWrite()?{label:t("newChat"),icon:"chatplus",fn:()=>pickNewChat()}:null})
      :TA.empty({illus:TA.illus("group","plus"),title:t("noGroups"),body:t("noGroupsBody"),btn:S.myId&&TA.canWrite()?{label:t("newGroup"),icon:"plus",fn:()=>TA.newGroup()}:null}));
    listEl.classList.add("leafy");return}
  listEl.classList.remove("leafy");
  const shown=all.filter(c=>!q||TA.chatTitle(c).toLowerCase().includes(q)||(c.lastText||"").toLowerCase().includes(q));
  if(!shown.length){listEl.append(h("div",{class:"empty"},h("p",{text:t("noMatch")})));return}
  const pins=window.TS?window.TS.pref("pinned"):[],muted=window.TS?window.TS.pref("muted"):[];
  for(const c of shown){
    const n=unreadN(c);let pressT=0,long=false;
    const row=h("button",{type:"button",class:"li"+(n?" unread":""),"data-chat":c.id,
      onclick:()=>{if(long){long=false;return}TA.openChat(c.id)},
      oncontextmenu:e=>{e.preventDefault();chatMenu(c)},
      ontouchstart:()=>{long=false;pressT=setTimeout(()=>{long=true;chatMenu(c)},550)},ontouchend:()=>clearTimeout(pressT),ontouchmove:()=>clearTimeout(pressT),ontouchcancel:()=>clearTimeout(pressT)},
      h("span",{class:"li-av"},TA.chatAv(c,52),c.type==="dm"&&TA.online(other(c))?h("i",{class:"on-dot"}):null),
      h("span",{class:"li-tx"},h("b",null,TA.chatTitle(c),window.TS&&window.TS.isChatLocked(c.id)?h("span",{class:"li-ic"},icon("lock",14)):null),
        h("span",{class:"li-sub"+(n?" strong":"")},TA.previewOf(c))),
      h("span",{class:"li-side"},h("time",null,TU.when(c.lastAt)),
        h("span",{class:"li-badges"},muted.includes(c.id)?h("span",{class:"li-ic"},icon("belloff",15)):null,pins.includes(c.id)?h("span",{class:"li-ic"},icon("pin",15)):null,
          n?h("span",{class:"badge"+(muted.includes(c.id)?" mute":""),text:n>99?"99+":String(n)}):null)));
    listEl.append(row)}
}
function chatMenu(c){
  const pins=TS.pref("pinned"),muted=TS.pref("muted"),locked=TS.isChatLocked(c.id);
  actionSheet(TA.chatTitle(c),[
    {icon:"chat",label:t("open"),fn:()=>TA.openChat(c.id)},
    {icon:"pin",label:pins.includes(c.id)?t("unpin"):t("pin"),fn:()=>{TS.togglePref("pinned",c.id);renderList()}},
    {icon:muted.includes(c.id)?"bell":"belloff",label:muted.includes(c.id)?t("unmute"):t("mute"),fn:()=>{TS.togglePref("muted",c.id);renderList()}},
    {icon:"lock",label:locked?t("removeLock"):t("lockChat"),fn:()=>TS.setChatLocked(c.id,!locked)}])}

/* ---------- invite ---------- */
function invite(){
  const link=(S.B.link)||(/^https?:/.test(location.href)&&!/localhost|127\.0\.0\.1/.test(location.host)?location.href.split("#")[0]:"");
  const text=t("inviteText")+(link?"\n"+link:"");
  const body=h("div",{class:"inv"},h("div",{class:"inv-box",id:"inviteText"},text),
    h("div",{class:"row-btns"},
      h("button",{type:"button",class:"btn",id:"inviteCopy",onclick:async()=>{try{await navigator.clipboard.writeText(text);toast(t("copied"))}catch(e){const r=document.createRange();r.selectNodeContents($s("#inviteText"));const s=getSelection();s.removeAllRanges();s.addRange(r);toast(t("selectCopy"))}}},icon("copy",18)," ",t("copy")),
      navigator.share?h("button",{type:"button",class:"btn ghost",onclick:()=>navigator.share({text}).catch(()=>{})},icon("share",18)," ",t("share")):null));
  sheet({title:t("inviteTitle"),body})}
TA.invite=invite;

/* ---------- people picker ---------- */
TA.pickPeople=function(o){
  // o: {title, multi, exclude:[], ctaLabel, onDone(ids), extra:Node, icon}
  const chosen=new Set(),listE=h("div",{class:"list inner"});
  const inp=h("input",{class:"field",id:"pickIn",type:"search",placeholder:t("search"),autocomplete:"off","aria-label":t("search")});
  const cta=h("button",{type:"button",class:"btn lg",id:"pickDone",onclick:()=>{if(!chosen.size)return;scr.close();o.onDone([...chosen])}},o.ctaLabel||t("done"));
  const scr=TA.pushScreen(h("section",{class:"sc"},
    TA.header({title:o.title,backId:"pickBack",onBack:()=>scr.close()}),
    h("div",{class:"pad"},h("div",{class:"searchbar flat"},icon("search",18),inp)),o.extra||null,listE,
    o.multi?h("div",{class:"foot"},cta):null));
  const draw=()=>{
    listE.textContent="";
    const q=inp.value.trim().toLowerCase();
    const ppl=Object.keys(S.users).filter(id=>id!==S.myId&&id!=="bot"||(id==="bot"&&S.B.kind==="local")).filter(id=>id!==S.myId&&!(o.exclude||[]).includes(id)&&!TA.isBlocked(id));
    const sorted=ppl.sort((a,b)=>TA.nm(a).localeCompare(TA.nm(b)));
    const shown=sorted.filter(id=>!q||TA.nm(id).toLowerCase().includes(q));
    if(!sorted.length){listE.append(TA.empty({illus:TA.illus("users"),title:t("nobodyTitle"),body:t("nobody"),btn:{label:t("inviteTitle"),icon:"share",fn:invite}}));return}
    if(!shown.length){listE.append(h("div",{class:"empty"},h("p",{text:t("noMatch")})));return}
    for(const id of shown){
      const u=S.users[id];
      const sub=[u.about,u.share&&u.phone].filter(Boolean).join(" · ");
      const row=h("button",{type:"button",class:"li pick"+(chosen.has(id)?" on":""),"data-uid":id,onclick:()=>{
        if(!o.multi){scr.close();o.onDone([id]);return}
        chosen.has(id)?chosen.delete(id):chosen.add(id);row.classList.toggle("on",chosen.has(id));cta.disabled=!chosen.size;cta.textContent=(o.ctaLabel||t("done"))+(chosen.size?" ("+chosen.size+")":"")}},
        h("span",{class:"li-av"},TA.av(id,48)),h("span",{class:"li-tx"},h("b",{text:TA.nm(id)}),sub?h("span",{class:"li-sub",text:sub}):null),
        o.multi?h("span",{class:"ck"},icon("check",16,3)):null);
      listE.append(row)}};
  inp.addEventListener("input",draw);draw();cta.disabled=true;
  return scr};
function pickNewChat(){
  TA.pickPeople({title:t("newChat"),onDone:ids=>startDM(ids[0])})}
TA.startDM=startDM;
async function startDM(uid){
  const id="dm_"+[S.myId,uid].sort().join("_");
  try{
    const d=await S.db.doc("chats/"+id).get();
    if(!d.exists){const now=Date.now();await S.db.doc("chats/"+id).set({type:"dm",members:[S.myId,uid].sort(),createdBy:S.myId,createdAt:now,lastAt:now,lastText:"",lastBy:null,read:{},unread:{}})}
    if(S.tab!=="chats")setTab("chats");TA.openChat(id)}catch(e){handleErr(e)}}

/* ---------- drawer ---------- */
function openDrawer(){
  const wrap=h("div",{class:"dr-wrap"});let entry=null,closed=false;
  const close=fromBack=>{if(closed)return;closed=true;wrap.classList.add("out");setTimeout(()=>wrap.remove(),200);if(!fromBack)TU.nav.close(entry)};
  const go=fn=>()=>{close();setTimeout(fn,60)};
  const item=(ic,label,fn,id)=>h("button",{type:"button",class:"dr-item",id:id||null,onclick:go(fn)},h("span",{class:"dr-ic"},icon(ic,20)),h("span",{text:label}));
  const phone=((S.contact&&S.contact.phone)||"").replace(/^0+$/,"");
  const panel=h("aside",{class:"dr",role:"dialog","aria-modal":"true"},
    h("div",{class:"dr-head"},h("div",{class:"dr-av"},TA.av(S.myId,72)),
      h("div",{class:"dr-who"},h("b",{id:"drName",text:TA.realName(S.myId)}),h("small",{text:phone||(S.authUser&&S.authUser.email)||""})),
      h("button",{type:"button",class:"dr-edit",id:"drEdit","aria-label":t("editProfile"),onclick:go(()=>openProfile())},icon("edit",18))),
    h("div",{class:"dr-list"},
      ...((TA.features&&TA.features.list())||[]).filter(f=>f.menu!==false).map(f=>item(f.icon,t(f.titleKey),()=>TA.features.open(f.id),"dr_f_"+f.id)),
      item("user",t("myProfile"),()=>openProfile(),"dr_profile"),
      item("gear",t("settings"),()=>TS.open("home"),"dr_settings")),
    S.B.caps.logout?h("button",{type:"button",class:"dr-out",id:"drLogout",onclick:go(()=>doLogout())},icon("logout",20)," ",t("logout")):null);
  wrap.addEventListener("click",e=>{if(e.target===wrap)close()});
  wrap.append(panel);layerEl.append(wrap);entry=TU.nav.push(()=>close(true))}
TA.openDrawer=openDrawer;
async function doLogout(){
  if(!(await confirm({title:t("logout"),body:t("logoutAsk"),ok:t("logout"),danger:true})))return;
  try{await S.B.auth.logout()}catch(e){toast(t("err"))}}
TA.logout=doLogout;
TA.deleteAccount=async function(){
  if(!S.B.auth.deleteAccount)return;
  if(!(await confirm({title:t("delAccT"),body:t("delAccB"),ok:t("delAcc"),danger:true})))return;
  try{await S.B.auth.deleteAccount();toast(t("delAccDone"))}
  catch(e){toast(e&&e.code==="auth/requires-recent-login"?t("delAccRecent"):t("err"))}};

/* ---------- profile ---------- */
function openProfile(first){
  const u=S.me||{},c=S.contact||{};
  let photo=u.photo||null;
  const avWrap=h("div",{class:"pf-av"});
  const paintAv=()=>{avWrap.textContent="";avWrap.append(avatar({name:nameIn.value||u.name,photo,id:S.myId,size:112}),
    h("button",{type:"button",class:"pf-cam",id:"pfCam","aria-label":t("changePhoto"),onclick:changePhoto},icon("camera",18)))};
  const mk=(id,label,type,max,val,ph)=>[h("label",{for:id,text:label}),h("input",{class:"field",id,type,maxlength:max,value:val||"",placeholder:ph||"",autocomplete:"off"})];
  const [l1,nameIn]=mk("pfName",t("yourName"),"text",30,u.name||(S.authUser&&S.authUser.displayName)||"");
  const [l2,aboutIn]=mk("pfAbout",t("about"),"text",80,u.about||"",t("aboutPh"));
  const [l3,phoneIn]=mk("pfPhone",t("phone"),"tel",16,c.phone||(S.B.kind==="local"?"":""),"+91 98765 43210");
  phoneIn.setAttribute("inputmode","tel");
  const [l4,emailIn]=mk("pfEmail",t("email"),"email",80,c.email||(S.authUser&&S.authUser.email)||"","name@example.com");
  emailIn.setAttribute("inputmode","email");
  let share=!!u.share;
  const shareRow=h("div",{class:"sw-row"},h("span",{text:t("shareContact")}),TA.sw(share,e=>{share=!share;e.currentTarget.classList.toggle("on",share);e.currentTarget.setAttribute("aria-checked",String(share))},t("shareContact")));
  const note=h("p",{class:"note",text:t("loginNote")});
  const go=h("button",{type:"button",class:"btn lg",id:"pfSave",onclick:async()=>{
    go.disabled=true;const ok=await saveProfile({name:nameIn.value.trim(),about:aboutIn.value.trim(),phone:phoneIn.value,email:emailIn.value,share,photo});go.disabled=false;
    if(ok){toast(t("saved"));scr.close()}}},first?t("start"):t("save"));
  async function changePhoto(){
    const items=[{icon:"image",label:t("fromGallery"),fn:()=>pick(false)},S.B.caps.media?{icon:"camera",label:t("takePhoto"),fn:()=>pick(true)}:null,photo?{icon:"trash",label:t("removePhoto"),danger:true,fn:()=>{photo=null;paintAv()}}:null];
    actionSheet(t("changePhoto"),items)}
  async function pick(cam){const f=await TU.pickFile("image/*",cam?"user":null);if(!f)return;
    try{photo=await TU.squareToData(f,S.B.limits.avatar,.8);paintAv()}catch(e){toast(t("photoBad"))}}
  const scr=TA.pushScreen(h("section",{class:"sc",id:"profileScreen"},
    TA.header({title:first?t("welcome"):t("myProfile"),back:!first,backId:"pfBack",onBack:()=>scr.close()}),
    h("div",{class:"body form"},first?h("p",{class:"lead",text:t("welcomeBody")}):null,avWrap,l1,nameIn,l2,aboutIn,l3,phoneIn,l4,emailIn,shareRow,note,go)),
    first?{}:{});
  nameIn.addEventListener("input",()=>{if(!photo)paintAv()});
  paintAv();if(first||!TA.canWrite()){}
  if(!TA.canWrite()){go.hidden=true;[nameIn,aboutIn,phoneIn,emailIn].forEach(x=>x.disabled=true)}
  return scr}
TA.openProfile=openProfile;
async function saveProfile(v){
  if(!v.name){toast(t("needYourName"));return false}
  const phone=(v.phone||"").replace(/[\s().-]/g,"");
  if(!/^\+?\d{10,15}$/.test(phone)){toast(t("badPhone"));return false}
  const email=(v.email||"").trim();
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){toast(t("badEmail"));return false}
  try{
    const c={phone,email};
    await S.db.doc(TA.priv("contact")).set(c);S.contact=c;
    const data={name:v.name,about:v.about||"",share:!!v.share,phone:v.share?phone:"",email:v.share?email:"",photo:v.photo||null};
    if(S.me){await S.db.doc("users/"+S.myId).update(data)}else await S.db.doc("users/"+S.myId).set(Object.assign({joinedAt:Date.now()},data));
    S.me=Object.assign({},S.me||{},data);S.users[S.myId]=Object.assign({},S.users[S.myId]||{},data);
    TA.refresh();return true}catch(e){handleErr(e);return false}}
TA.setProfileFlag=async function(k,v){
  try{if(S.me)await S.db.doc("users/"+S.myId).update({[k]:v});else await S.db.doc("users/"+S.myId).set({joinedAt:Date.now(),[k]:v});
    S.me=Object.assign({},S.me||{},{[k]:v});S.users[S.myId]=Object.assign({},S.users[S.myId]||{},{[k]:v})}catch(e){handleErr(e)}};

/* ---------- contact info ---------- */
TA.openContact=function(uid){
  if(uid===S.myId)return openProfile();
  const u=S.users[uid]||{},blocked=TA.isBlocked(uid);
  const big=h("div",{class:"ci-av"},TA.av(uid,120));
  const act=(ic,label,fn,id)=>h("button",{type:"button",class:"ci-act",id,onclick:fn},h("span",null,icon(ic,22)),h("small",{text:label}));
  const rows=h("div",{class:"card"});
  if(u.about)rows.append(h("div",{class:"kv"},h("small",{text:t("about")}),h("b",{text:u.about})));
  if(u.share&&u.phone)rows.append(h("div",{class:"kv"},h("small",{text:t("phone")}),h("b",{text:u.phone})));
  if(u.share&&u.email)rows.append(h("div",{class:"kv"},h("small",{text:t("email")}),h("b",{text:u.email})));
  const seen=TA.seenText(uid);if(seen)rows.append(h("div",{class:"kv"},h("small",{text:t("seen")}),h("b",{text:seen})));
  const scr=TA.pushScreen(h("section",{class:"sc",id:"contactScreen"},
    TA.header({title:t("contactInfo"),backId:"ciBack",onBack:()=>scr.close()}),
    h("div",{class:"body"},big,h("h2",{class:"ci-name",text:TA.nm(uid)}),
      h("div",{class:"ci-acts"},act("chat",t("message"),()=>{scr.close();startDM(uid)},"ciMsg"),act("phone",t("voiceCall"),()=>TA.placeCall(uid,"voice"),"ciVoice"),act("video",t("videoCall"),()=>TA.placeCall(uid,"video"),"ciVideo")),
      rows.childNodes.length?rows:null,
      h("button",{type:"button",class:"btn ghost wide"+(blocked?"":" dangerline"),id:"ciBlock",onclick:async()=>{
        if(blocked){await TA.unblock(uid);scr.close();TA.openContact(uid)}
        else if(await confirm({title:t("blockAsk",{name:TA.nm(uid)}),body:t("blockBody"),ok:t("block"),danger:true})){await TA.block(uid);scr.close()}}},icon("block",18)," ",blocked?t("unblock"):t("block")))));
  return scr};
TA.block=async function(uid){
  const list=[...new Set([...S.blocks,uid])];
  try{await S.db.doc(TA.priv("blocks")).set({list});S.blocks=list;TA.refresh();toast(t("blocked"))}catch(e){handleErr(e)}};
TA.unblock=async function(uid){
  const list=S.blocks.filter(x=>x!==uid);
  try{await S.db.doc(TA.priv("blocks")).set({list});S.blocks=list;TA.refresh();toast(t("unblocked"))}catch(e){handleErr(e)}};

/* ---------- auth screens (Firebase build) ---------- */
let authEl=null,verifyEl=null,setupEl=null,authMode="login";
function authWrap(inner){
  return h("section",{class:"screen auth"},h("div",{class:"auth-top"}),h("div",{class:"auth-card"},h("div",{class:"auth-logo"},TU.logo(64,{body:"#2A1458",eye:"#fff"})),inner))}
function showAuth(){
  hideAuthScreens();
  const err=h("p",{class:"err",id:"aErr",role:"alert"});
  const em=h("input",{class:"field",id:"aEmail",type:"email",inputmode:"email",autocomplete:"email",maxlength:80,"aria-label":t("aEmail")});
  const pw=h("input",{class:"field",id:"aPass",type:"password",autocomplete:"current-password",maxlength:64,"aria-label":t("aPass")});
  const title=h("h2",{id:"aTitle"}),go=h("button",{type:"submit",class:"btn lg",id:"aGo"}),sw2=h("button",{type:"button",class:"link",id:"aSwitch"}),forgot=h("button",{type:"button",class:"link",id:"aForgot",text:t("aForgot")});
  const paint=()=>{const reg=authMode==="register";title.textContent=t(reg?"aRegTitle":"aLoginTitle");go.textContent=t(reg?"aRegister":"aLogin");sw2.textContent=t(reg?"aHave":"aNew");forgot.hidden=reg;pw.autocomplete=reg?"new-password":"current-password";err.textContent=""};
  const msg=e=>{const c=(e&&e.code)||"";
    if(c.includes("invalid-email"))return t("aBadEmail");if(c.includes("email-already-in-use"))return t("aInUse");if(c.includes("weak-password"))return t("aWeak");
    if(c.includes("invalid-credential")||c.includes("wrong-password")||c.includes("user-not-found"))return t("aWrong");if(c.includes("too-many-requests"))return t("slow");
    if(c.includes("network"))return t("offline");if(c.includes("popup-closed")||c.includes("cancelled"))return "";return t("err")};
  const form=h("form",{class:"form",id:"authForm",novalidate:true},title,h("label",{for:"aEmail",text:t("aEmail")}),em,h("label",{for:"aPass",text:t("aPass")}),pw,err,go,forgot);
  form.addEventListener("submit",async e=>{e.preventDefault();err.textContent="";
    const a=em.value.trim(),p=pw.value;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a)){err.textContent=t("aBadEmail");return}if(p.length<6){err.textContent=t("aWeak");return}
    go.disabled=true;try{authMode==="register"?await S.B.auth.register(a,p):await S.B.auth.login(a,p)}catch(x){err.textContent=msg(x)}go.disabled=false});
  forgot.onclick=async()=>{const a=em.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a)){err.textContent=t("aBadEmail");return}try{await S.B.auth.resetPassword(a);toast(t("aResetSent"))}catch(x){err.textContent=msg(x)}};
  sw2.onclick=()=>{authMode=authMode==="login"?"register":"login";paint()};
  const g=S.B.auth.googleAvailable?h("div",{class:"or"},h("span",{text:t("aOr")}),h("button",{type:"button",class:"btn ghost wide",id:"aGoogle",onclick:async()=>{err.textContent="";try{await S.B.auth.googleLogin()}catch(x){err.textContent=msg(x)}}},t("aGoogle"))):null;
  authEl=authWrap(h("div",null,form,g,sw2));paint();stackEl.append(authEl)}
function showVerify(u){
  hideAuthScreens();
  const body=h("div",{class:"form"},h("h2",{text:t("vTitle")}),h("p",{class:"lead",text:t("vBody")}),h("div",{class:"acct",id:"vMail",text:u.email||""}),
    h("button",{type:"button",class:"btn lg",id:"vCheck",onclick:async()=>{try{if(await S.B.auth.refreshVerified()){hideAuthScreens();startSession(S.B.auth.current?S.B.auth.current():u)}else toast(t("vNot"))}catch(e){toast(t("err"))}}},t("vCheck")),
    h("button",{type:"button",class:"link",id:"vResend",onclick:async()=>{try{await S.B.auth.resendVerification();toast(t("vSent"))}catch(e){toast(t("err"))}}},t("vResend")),
    h("button",{type:"button",class:"link",id:"vOut",onclick:()=>S.B.auth.logout()},t("logout")));
  verifyEl=authWrap(body);stackEl.append(verifyEl)}
function showSetup(){hideAuthScreens();setupEl=authWrap(h("div",{class:"form"},h("h2",{text:t("setupTitle")}),h("p",{class:"lead",text:t("setupBody")})));stackEl.append(setupEl)}
function hideAuthScreens(){[authEl,verifyEl,setupEl].forEach(e=>e&&e.remove());authEl=verifyEl=setupEl=null}

/* ---------- session ---------- */
function stopSession(){
  unsubs.forEach(f=>{try{f()}catch(e){}});unsubs=[];clearInterval(hb);
  if(window.TitviCalls)TitviCalls.stop();
  TA.mods.forEach(m=>m.reset&&m.reset());
  Object.assign(S,{myId:null,me:null,contact:null,blocks:[],users:{},chats:[],statuses:[],calls:[],ready:false,sessionOf:null,openChatId:null});
  stackEl&&[...stackEl.children].forEach(c=>{if(!c.classList.contains("auth"))c.remove()});
  notifyReady=false;paintAll()}
async function startSession(u){
  if(S.sessionOf===u.uid)return;
  S.sessionOf=u.uid;S.authUser=u;S.myId=u.uid;S.offline=false;
  const db=S.db;
  if(S.B.seed)S.B.seed(t);
  const timer=setTimeout(()=>{S.offline=true;if(!S.ready)renderList()},10000);
  try{const d=await db.doc("users/"+S.myId).get();S.me=d.exists?d.data():null}catch(e){}
  try{const c=await db.doc(TA.priv("contact")).get();S.contact=c.exists?c.data():null}catch(e){}
  try{const b=await db.doc(TA.priv("blocks")).get();S.blocks=b.exists&&b.data().list||[]}catch(e){}
  if(S.B.kind==="local"&&!S.me){const nm=new URLSearchParams(location.search).get("name")||"";if(nm){S.me={name:nm,about:"",share:false,joinedAt:Date.now()};try{await db.doc("users/"+S.myId).set(S.me)}catch(e){}}}
  if(S.B.kind==="local"&&!S.contact){S.contact={phone:"0000000000",email:""};try{await db.doc(TA.priv("contact")).set(S.contact)}catch(e){}}
  if(S.B.kind==="local"&&(!S.me||!S.me.name)){const nm=new URLSearchParams(location.search).get("name")||(S.myId&&S.myId!=="me"?S.myId.charAt(0).toUpperCase()+S.myId.slice(1):t("you"));S.me=Object.assign({about:"",share:false,joinedAt:Date.now()},S.me||{},{name:nm});try{await db.doc("users/"+S.myId).set(S.me)}catch(e){}}
  if((!S.me||!S.me.name||!S.contact||!S.contact.phone)&&TA.canWrite())openProfile(true);
  unsubs.push(db.collection("users").limit(500).onSnapshot(s=>{
    const m={};s.docs.forEach(d=>m[d.id]=d.data());S.users=m;if(m[S.myId])S.me=m[S.myId];
    if(S.ready){TA.refresh();TA.mods.forEach(x=>x.usersChanged&&x.usersChanged())}},()=>{}));
  unsubs.push(db.collection("chats").where("members","array-contains",S.myId).limit(300).onSnapshot(s=>{
    if(!s.metadata.fromCache){clearTimeout(timer);S.offline=false}
    const prev=S.chats;S.chats=s.docs.map(d=>Object.assign({id:d.id},d.data()));S.ready=true;
    notifyNew(prev);paintAll();TA.mods.forEach(x=>x.chatsChanged&&x.chatsChanged())},()=>{clearTimeout(timer);S.offline=true;renderList()}));
  unsubs.push(db.collection("statuses").orderBy("ts","desc").limit(300).onSnapshot(s=>{
    S.statuses=s.docs.map(d=>Object.assign({id:d.id},d.data()));if(S.tab==="status")renderList();else TA.refresh();
    TA.mods.forEach(x=>x.statusesChanged&&x.statusesChanged())},()=>{}));
  if(window.TitviCalls)TitviCalls.init({db,myId:()=>S.myId,allow:id=>!!id&&id!==S.myId&&!TA.isBlocked(id),ice:S.B.ice,enabled:S.B.caps.rtc,onHistory:l=>{S.calls=l;if(S.tab==="calls")renderList();paintNav();paintPills()},onChange:c=>TA.onCallChange(c),onEnd:(c,why)=>TA.onCallEnd(c,why)});
  heartbeat();hb=setInterval(heartbeat,60000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)heartbeat()});
  TA.mods.forEach(x=>x.sessionStarted&&x.sessionStarted());
}
function heartbeat(){
  if(!S.myId||document.hidden||!S.me||S.me.hideSeen||!TA.canWrite())return;
  S.db.doc("users/"+S.myId).update({lastSeen:Date.now()}).catch(()=>{})}
function notifyNew(prev){
  if(!notifyReady){notifyReady=true;S.chats.forEach(c=>lastSeenChat[c.id]=c.lastAt||0);return}
  const dnd=TS.pref("dnd");
  for(const c of S.chats){
    const was=lastSeenChat[c.id]||0;lastSeenChat[c.id]=c.lastAt||0;
    if((c.lastAt||0)<=was||c.lastBy===S.myId||!c.lastBy)continue;
    if(c.type==="dm"&&TA.isBlocked(other(c)))continue;
    if(S.openChatId===c.id&&!document.hidden)continue;
    if(dnd||TS.pref("muted").includes(c.id))continue;
    if(c.type==="group"&&!TS.pref("groupSound"))continue;
    if(TS.pref("sound"))TU.sfx.msg();if(TS.pref("vibrate"))TU.sfx.vibrate(60);
    if(TS.pref("inapp")&&!TS.isChatLocked(c.id)&&!TS.pref("hidePreviewNotif"))toast(TA.chatTitle(c)+": "+(c.lastKind==="image"?"📷":c.lastKind==="audio"?"🎤":(c.lastText||"")));
    else if(TS.pref("inapp"))toast(TA.chatTitle(c));
  }}

/* ---------- settings context ---------- */
function settingsCtx(){
  return {
    getLang:()=>window.TI.lang,setLang:l=>window.TI.setLang(l),t,toast,
    backend:()=>S.B,
    account:()=>({email:(S.authUser&&S.authUser.email)||"",phone:(S.contact&&S.contact.phone)||"",name:TA.realName(S.myId)}),
    profile:()=>({name:S.me&&S.me.name||"",sub:S.me&&S.me.about||"",photo:S.me&&S.me.photo||null,id:S.myId}),
    openProfile:()=>openProfile(),
    flags:()=>({hideSeen:!!(S.me&&S.me.hideSeen),hidePhoto:!!(S.me&&S.me.hidePhoto),noReceipts:!!(S.me&&S.me.noReceipts)}),
    setFlag:(k,v)=>TA.setProfileFlag(k,v),
    blocked:()=>S.blocks.map(id=>({id,name:TA.nm(id),photo:TA.photo(id)})),unblock:id=>TA.unblock(id),
    canLogout:()=>!!S.B.caps.logout,logout:()=>doLogout(),canDeleteAccount:()=>!!(S.B.auth&&S.B.auth.deleteAccount),deleteAccount:()=>TA.deleteAccount(),
    changePassword:async()=>{const em=S.authUser&&S.authUser.email;if(!em||!S.B.auth.resetPassword)return false;try{await S.B.auth.resetPassword(em);return true}catch(e){return false}},
    chatTitle:id=>{const c=TA.chatById(id);return c?TA.chatTitle(c):""},
    openChatId:()=>S.openChatId,leaveChat:id=>{if(S.openChatId===id&&TA.closeChat)TA.closeChat()},
    refreshList:()=>TA.refresh(),
    onLocked:()=>{TA.onAppLocked&&TA.onAppLocked()},
    chatIds:()=>S.chats.map(c=>c.id),
    wipeLocal:()=>{S.B.wipe&&S.B.wipe()},dbBytes:()=>S.B.usageBytes?S.B.usageBytes():0,
    invite:()=>TA.invite(),applyWallpaperNow:()=>TA.applyWallpaperNow&&TA.applyWallpaperNow(),feedback:async text=>{const r=S.db.collection("feedback").doc();await r.set({by:S.myId,text,ts:Date.now(),v:"1.0.0"});return true},
    statusSeenClear:()=>TA.clearSeenStatuses&&TA.clearSeenStatuses(),
    link:()=>S.B.link||"",invite:()=>TA.invite(),applyWallpaperNow:()=>TA.applyWallpaperNow&&TA.applyWallpaperNow(),invite:()=>invite(),applyWallpaperNow:()=>TA.applyWallpaperNow&&TA.applyWallpaperNow()
  }}
TA.settingsCtx=settingsCtx;
TA.mod=m=>{TA.mods.push(m)};
})();

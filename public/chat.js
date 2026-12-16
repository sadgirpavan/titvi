/* Titvi chat screen: messages, photos, voice notes, stickers, reactions, replies, wallpaper. */
(function(){
"use strict";
const {h,icon,toast,actionSheet,confirm,sheet}=TU;
const t=(k,v)=>TI.t(k,v);
const S=TA.S;
let cur=null;
/* Extension points (additive; used by feature modules): all arrays/objects start empty so behaviour is unchanged without modules */
const X=TA.chatExt={msgItems:[],attachItems:[],menuItems:[],decorate:[],kinds:{},filter:[],beforeSend:[],composer:[],onMsgs:[],onHead:[],onOpen:[],onClose:[]};
TA.chatCur=()=>cur;TA.chatMsgs=()=>cur?cur.msgs:[];TA.chatSend=m=>send(m);TA.chatRedraw=()=>draw();
const xs=(a,...args)=>{const o=[];for(const f of a){try{const r=f(...args);if(r)o.push(r)}catch(e){console.error(e)}}return o};
const EMOJI="😀 😃 😄 😁 😆 😅 😂 🤣 😊 🙂 😉 😍 🥰 😘 😗 😋 😜 🤪 😎 🤩 🥳 😏 😌 😔 😢 😭 😤 😡 🤯 😱 😴 🤔 🤗 🙄 😬 😇 🤝 👍 👎 👏 🙌 🙏 💪 👋 ✌️ 🤞 👌 ❤️ 🧡 💛 💚 💙 💜 🖤 💔 💕 💖 🔥 ✨ ⭐ 🎉 🎂 🎁 🌹 🌸 🌞 🌙 ☕ 🍕 🍔 🍰 🏏 ⚽ 🚗 ✈️ 🏠 📷 🎵 💯 ✅ ❌".split(" ");
const STICKERS="🥰 😍 ❤️ 😂 🤣 👍 🙏 🎉 😎 🤗 😭 😘 🔥 💐 🎂 🤝 😴 😡 🥳 💪 🐦 ☕ 🌞 💯".split(" ");
const REACT=["❤️","😂","😮","😢","🙏","👍"];
const lsClear=()=>TA.ls.get("cleared",{});

TA.closeChat=function(){if(cur)cur.scr.close()};
TA.applyWallpaperNow=function(){if(cur)TS.applyWallpaper(cur.id,cur.stream)};
TA.onAppLocked=function(){if(cur&&TS.isChatLocked(cur.id))TA.closeChat()};
TA.mod({reset(){TA.closeChat()},chatsChanged(){if(cur)onChatDoc()},usersChanged(){if(cur){paintHead();draw()}},langChanged(){if(cur){paintHead();paintComposer();draw()}}});

TA.openChat=async function(id){
  if(cur&&cur.id===id)return;
  if(cur)cur.scr.close();
  if(!(await TS.unlockChat(id)))return;
  for(let i=0;i<30&&!TA.chatById(id);i++)await TU.sleep(100);
  if(!TA.chatById(id)){toast(t("err"));return}
  if(cur&&cur.id===id)return;
  build(id)};

function build(id){
  const st={id,msgs:[],reply:null,q:"",rec:null,panel:null,stick:true};
  const backBtn=h("button",{type:"button",class:"ib",id:"chBack","aria-label":t("back"),onclick:()=>st.scr.close()},icon("back",24));
  st.avBox=h("span",{class:"hd-av"});st.title=h("h2",{id:"chTitle"});st.sub=h("p",{id:"chSub"});
  st.callBtns=h("span",{class:"hd-calls"});
  st.head=h("header",{class:"hd chat-hd"},backBtn,h("div",{class:"hd-mid tap",id:"chInfo",onclick:()=>openInfo()},st.avBox,h("div",{class:"hd-tx"},st.title,st.sub)),st.callBtns,
    h("button",{type:"button",class:"ib",id:"chMenu","aria-label":t("menu"),onclick:()=>menu()},icon("dots",24)));
  st.searchBar=h("div",{class:"searchbar flat",hidden:true},icon("search",18),h("input",{id:"chSearchIn",class:"field",type:"search",placeholder:t("search"),oninput:e=>{st.q=e.target.value.trim().toLowerCase();draw()}}),
    h("button",{type:"button",class:"ib",id:"chSearchX",onclick:()=>{st.searchBar.hidden=true;st.q="";st.searchBar.querySelector("input").value="";draw()}},icon("close",18)));
  st.stream=h("div",{class:"stream wp-doodle",id:"stream"});
  st.stream.addEventListener("scroll",()=>{st.stick=st.stream.scrollHeight-st.stream.scrollTop-st.stream.clientHeight<80});
  st.replyBar=h("div",{class:"replybar",hidden:true});
  st.panelEl=h("div",{class:"panel",hidden:true});
  st.comp=h("div",{class:"composer"});
  const el=h("section",{class:"sc chat",id:"chatScreen","data-chat":id},st.head,st.searchBar,st.stream,st.replyBar,st.panelEl,st.comp);
  st.scr=TA.pushScreen(el,{onClose:()=>{TS.relockChat(id);stopRec(true);if(st.unsub)st.unsub();S.openChatId=null;X.onClose.forEach(f=>{try{f(id)}catch(e){}});cur=null;TA.refresh()}});
  cur=st;S.openChatId=id;
  TS.applyWallpaper(id,st.stream);
  st.unsub=S.db.collection("chats/"+id+"/msgs").orderBy("ts","desc").limit(300).onSnapshot(s=>{
    st.msgs=s.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>(a.ts||0)-(b.ts||0));
    X.onMsgs.forEach(f=>{try{f(st.msgs,chat())}catch(e){console.error(e)}});draw();markRead()},()=>{});
  paintHead();paintComposer();st.stick=true;X.onOpen.forEach(f=>{try{f(id,st)}catch(e){console.error(e)}});draw()}

const chat=()=>cur&&TA.chatById(cur.id);
function onChatDoc(){const c=chat();if(!c){TA.closeChat();return}paintHead();paintComposer();markRead()}
function paintHead(){
  const c=chat();if(!c||!cur)return;
  cur.avBox.textContent="";cur.avBox.append(TA.chatAv(c,40));
  cur.title.textContent=TA.chatTitle(c);
  cur.sub.textContent=c.type==="dm"?TA.seenText(TA.other(c)):(c.members||[]).map(TA.nm).join(", ");
  cur.sub.classList.toggle("online",c.type==="dm"&&TA.online(TA.other(c)));
  cur.callBtns.textContent="";
  if(c.type==="dm"&&!TA.isBlocked(TA.other(c))&&TA.canWrite()){
    const o=TA.other(c);
    cur.callBtns.append(h("button",{type:"button",class:"ib acc",id:"chVideo","aria-label":t("videoCall"),onclick:()=>TA.placeCall(o,"video")},icon("video",24)),
      h("button",{type:"button",class:"ib acc",id:"chVoice","aria-label":t("voiceCall"),onclick:()=>TA.placeCall(o,"voice")},icon("phone",22)))}
  X.onHead.forEach(f=>{try{f(cur,c)}catch(e){console.error(e)}})}
function markRead(){
  const c=chat();if(!c||!cur||document.hidden||!TA.canWrite())return;
  const un=(c.unread&&c.unread[S.myId])||0,rd=(c.read&&c.read[S.myId])||0;
  if(un>0||rd<(c.lastAt||0)){const now=Date.now();S.db.doc("chats/"+c.id).update({read:{[S.myId]:Math.max(now,c.lastAt||0)},unread:{[S.myId]:0}}).catch(()=>{})}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)markRead()});

/* ---------- messages ---------- */
function ticks(m,c){
  if(m.by!==S.myId)return null;
  const others=(c.members||[]).filter(x=>x!==S.myId);
  const seen=others.length&&others.every(u=>((c.read&&c.read[u])||0)>=m.ts&&!(S.users[u]&&S.users[u].noReceipts));
  return h("span",{class:"tk"+(seen?" rd":"")},icon(seen||others.some(u=>S.users[u]&&S.users[u].lastSeen)?"checks":"check",15,2.4))}
function draw(){
  const c=chat();if(!c||!cur)return;
  const st=cur,box=st.stream,prevTop=box.scrollTop;
  box.textContent="";
  const clr=lsClear()[c.id]||0;
  let list=st.msgs.filter(m=>(m.ts||0)>clr&&(!st.q||(m.text||"").toLowerCase().includes(st.q)));
  for(const f of X.filter){try{list=f(list,c)||list}catch(e){console.error(e)}}
  if(!list.length){box.append(h("div",{class:"chat-empty"},h("span",null,icon("chat",30,1.6)),h("p",{text:st.q?t("noMatch"):t("sayHi")})))}
  let lastDay="",prev=null;
  for(const m of list){
    const dk=TU.dkey(m.ts||0);
    if(dk!==lastDay){lastDay=dk;box.append(h("div",{class:"day"},h("span",null,TU.dayLabel(m.ts||0))));prev=null}
    if(m.kind==="sys"){box.append(h("div",{class:"sysmsg"},h("span",{text:t("sys_"+m.ev,{a:TA.nm(m.by),b:m.target?TA.nm(m.target):"",n:m.text||""})})));prev=null;continue}
    box.append(msgEl(m,c,prev));prev=m}
  if(st.stick)box.scrollTop=box.scrollHeight;else box.scrollTop=prevTop}
function msgEl(m,c,prev){
  const mine=m.by===S.myId,grp=c.type==="group";
  const reacts=m.reactions||{},rc={};Object.values(reacts).forEach(e=>{if(e)rc[e]=(rc[e]||0)+1});
  const isSticker=m.kind==="sticker";
  const b=h("div",{class:"bubble "+(mine?"out":"in")+(isSticker?" sticker":"")+(m.kind==="image"?" photo":""),"data-mid":m.id});
  if(grp&&!mine&&(!prev||prev.by!==m.by))b.append(h("div",{class:"who",style:"color:"+TU.colorFor(m.by),text:TA.nm(m.by)}));
  if(m.replyTo)b.append(h("div",{class:"quote"},h("b",{text:m.replyTo.by===S.myId?t("you"):TA.nm(m.replyTo.by)}),h("span",{text:m.replyTo.text||""})));
  if(m.kind==="image"&&m.img){const im=h("img",{src:m.img,alt:t("photoMsg"),class:"mimg",loading:"lazy",onclick:()=>viewImage(m.img)});b.append(im);if(m.text)b.append(h("div",{class:"txt",text:m.text}))}
  else if(m.kind==="audio"&&m.aud)b.append(audioEl(m));
  else if(X.kinds[m.kind])X.kinds[m.kind](m,b,c);
  else if(isSticker)b.append(h("div",{class:"stk",text:m.text}));
  else b.append(h("div",{class:"txt",text:m.text||""}));
  if(!isSticker)b.append(h("div",{class:"meta"},h("time",{text:TU.tm(m.ts||0)}),ticks(m,c)));
  else b.append(h("div",{class:"meta stk-meta"},h("time",{text:TU.tm(m.ts||0)})));
  if(Object.keys(rc).length)b.append(h("div",{class:"reacts"},Object.entries(rc).map(([e,n])=>h("span",{class:"rx"+(reacts[S.myId]===e?" me":""),onclick:ev=>{ev.stopPropagation();react(m,e)}},e+(n>1?" "+n:"")))));
  X.decorate.forEach(f=>{try{f(b,m,c)}catch(e){console.error(e)}});
  let pt=0,long=false;
  b.addEventListener("contextmenu",e=>{e.preventDefault();msgMenu(m)});
  b.addEventListener("touchstart",()=>{long=false;pt=setTimeout(()=>{long=true;msgMenu(m)},480)},{passive:true});
  ["touchend","touchmove","touchcancel"].forEach(ev=>b.addEventListener(ev,()=>clearTimeout(pt),{passive:true}));
  b.addEventListener("dblclick",()=>react(m,"❤️"));
  return h("div",{class:"mrow "+(mine?"out":"in")},b)}
function audioEl(m){
  let a=null,url=null;
  const btn=h("button",{type:"button",class:"play","aria-label":"play"},icon("play",20));
  const bar=h("i"),time=h("small",{text:TU.dur(m.dur||0)});
  btn.onclick=()=>{
    if(!a){const bl=TU.dataToBlob(m.aud);if(!bl){toast(t("err"));return}url=URL.createObjectURL(bl);a=new Audio(url);
      a.ontimeupdate=()=>{const d=a.duration&&isFinite(a.duration)?a.duration:(m.dur||1);bar.style.width=Math.min(100,a.currentTime/d*100)+"%";time.textContent=TU.dur(a.currentTime)};
      a.onended=()=>{btn.textContent="";btn.append(icon("play",20));bar.style.width="0";time.textContent=TU.dur(m.dur||0)}}
    if(a.paused){a.play().catch(()=>toast(t("err")));btn.textContent="";btn.append(icon("pause",20))}else{a.pause();btn.textContent="";btn.append(icon("play",20))}};
  return h("div",{class:"aud"},btn,h("div",{class:"wave"},bar),time)}
function viewImage(src){
  const scr=TA.pushScreen(h("section",{class:"sc viewer",id:"imgViewer"},
    h("header",{class:"hd dark"},h("button",{type:"button",class:"ib",id:"ivBack",onclick:()=>scr.close()},icon("back",24)),h("span",{class:"grow"}),
      h("a",{class:"ib",id:"ivSave",href:src,download:"titvi-photo.jpg","aria-label":t("save")},icon("download",22))),
    h("div",{class:"vwr"},h("img",{src,alt:""}))))}
function react(m,e){
  const cur_=(m.reactions||{})[S.myId];
  S.db.doc("chats/"+cur.id+"/msgs/"+m.id).update({reactions:{[S.myId]:cur_===e?null:e}}).catch(TA.handleErr)}
function msgMenu(m){
  const mine=m.by===S.myId;
  const rx=h("div",{class:"rxrow"},REACT.map(e=>h("button",{type:"button",class:"rxb",onclick:()=>{sh.close();react(m,e)}},e)));
  const items=[
    TA.canWrite()?{icon:"reply",label:t("reply"),fn:()=>setReply(m)}:null,
    m.kind==="text"?{icon:"copy",label:t("copy"),fn:async()=>{try{await navigator.clipboard.writeText(m.text);toast(t("copied"))}catch(e){toast(t("err"))}}}:null,
    ...xs(X.msgItems,m,chat()),
    mine&&TA.canWrite()?{icon:"trash",label:t("deleteMsg"),danger:true,fn:async()=>{if(await confirm({title:t("deleteMsg"),body:t("deleteMsgBody"),ok:t("delete"),danger:true}))S.db.doc("chats/"+cur.id+"/msgs/"+m.id).delete().catch(TA.handleErr)}}:null].filter(Boolean);
  const list=h("div",{class:"sh-list"},items.map(it=>h("button",{type:"button",class:"sh-item"+(it.danger?" danger":""),onclick:()=>{sh.close();setTimeout(it.fn,0)}},h("span",{class:"sh-ic"},icon(it.icon,20)),h("span",{class:"sh-tx"},h("b",null,it.label)))));
  const sh=sheet({title:false,body:[TA.canWrite()?rx:null,list]})}
function setReply(m){
  cur.reply={id:m.id,by:m.by,text:m.kind==="image"?"📷 "+t("photoMsg"):m.kind==="audio"?"🎤 "+t("voiceMsg"):(m.text||"").slice(0,80)};
  paintReply();const i=cur.comp.querySelector("textarea");i&&i.focus()}
function paintReply(){
  const r=cur.reply,rb=cur.replyBar;rb.textContent="";rb.hidden=!r;if(!r)return;
  rb.append(h("div",{class:"rq"},h("b",{text:r.by===S.myId?t("you"):TA.nm(r.by)}),h("span",{text:r.text})),h("button",{type:"button",class:"ib",id:"replyX",onclick:()=>{cur.reply=null;paintReply()}},icon("close",18)))}

/* ---------- composer ---------- */
function paintComposer(){
  const c=chat();if(!c||!cur)return;
  const st=cur;st.comp.textContent="";
  const blocked=c.type==="dm"&&TA.isBlocked(TA.other(c));
  if(!TA.canWrite()){st.comp.append(h("p",{class:"comp-note",text:t("readOnly")}));return}
  if(blocked){st.comp.append(h("div",{class:"comp-note"},h("span",{text:t("youBlocked")}),h("button",{type:"button",class:"link",id:"unblockBtn",onclick:()=>TA.unblock(TA.other(c))},t("unblock"))));return}
  const ta=h("textarea",{id:"msgIn",rows:"1",maxlength:"2000",placeholder:t("typeMsg"),"aria-label":t("typeMsg"),autocomplete:"off"});
  const act=h("button",{type:"button",class:"sendbtn",id:"sendBtn"});
  const paintAct=()=>{const has=!!ta.value.trim();act.textContent="";act.append(icon(has?"send":"mic",22,2));act.setAttribute("aria-label",t(has?"send":"voiceMsg"));act.dataset.mode=has?"send":"mic"};
  const grow=()=>{ta.style.height="auto";ta.style.height=Math.min(120,ta.scrollHeight)+"px"};
  ta.addEventListener("input",()=>{paintAct();grow()});
  ta.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&(TS.enterSendMobile()||!/Android|iPhone|iPad/i.test(navigator.userAgent))){e.preventDefault();doSend()}});
  ta.addEventListener("focus",()=>{setPanel(null)});
  const doSend=()=>{const v=ta.value.trim();if(!v)return;ta.value="";paintAct();grow();send({kind:"text",text:v})};
  act.onclick=()=>{act.dataset.mode==="send"?doSend():startRec()};
  st.comp.append(
    h("button",{type:"button",class:"ib",id:"emojiBtn","aria-label":t("emoji"),onclick:()=>setPanel(st.panel?null:"emoji")},icon("smile",24)),
    h("div",{class:"inwrap"},ta),
    h("button",{type:"button",class:"ib",id:"clipBtn","aria-label":t("attach"),onclick:()=>attach()},icon("clip",22)),
    h("button",{type:"button",class:"ib",id:"chCam","aria-label":t("camera"),onclick:()=>sendPhoto(true)},icon("camera",23)),act);
  X.composer.forEach(f=>{try{f(st,ta,chat(),{doSend,paintAct})}catch(e){console.error(e)}});
  paintAct()}
function setPanel(name){
  const st=cur;st.panel=name;st.panelEl.hidden=!name;st.panelEl.textContent="";if(!name)return;
  const tab=name;
  const grid=h("div",{class:"pgrid "+(tab==="sticker"?"stk":"emo")});
  (tab==="sticker"?STICKERS:EMOJI).forEach(e=>grid.append(h("button",{type:"button",class:"pe","data-e":e,onclick:()=>{
    if(tab==="sticker"){send({kind:"sticker",text:e});setPanel(null)}
    else{const ta=st.comp.querySelector("textarea");if(ta){ta.value+=e;ta.dispatchEvent(new Event("input"))}}}},e)));
  st.panelEl.append(h("div",{class:"ptabs"},h("button",{type:"button",class:tab==="emoji"?"on":"",id:"tabEmoji",onclick:()=>setPanel("emoji")},icon("smile",18)," ",t("emoji")),
    h("button",{type:"button",class:tab==="sticker"?"on":"",id:"tabSticker",onclick:()=>setPanel("sticker")},icon("sticker",18)," ",t("stickers"))),grid)}
function attach(){
  actionSheet(t("attach"),[{icon:"image",label:t("fromGallery"),fn:()=>sendPhoto(false)},{icon:"camera",label:t("takePhoto"),fn:()=>sendPhoto(true)},{icon:"sticker",label:t("stickers"),fn:()=>setPanel("sticker")},...xs(X.attachItems,chat())])}
async function sendPhoto(cam){
  const f=await TU.pickFile("image/*",cam?"environment":null);if(!f)return;
  const L=S.B.limits,saver=TS.dataSaver();
  try{const img=await TU.imageToData(f,saver?Math.round(L.img*.6):L.img,saver?L.imgQ*.8:L.imgQ);send({kind:"image",text:"",img})}catch(e){toast(t("photoBad"))}}

async function send(m){
  const c=chat();if(!c||!TA.canWrite())return;
  const ts=Date.now();
  let doc=Object.assign({by:S.myId,ts,kind:"text"},m);
  if(cur.reply&&m.kind!=="sticker")doc.replyTo=cur.reply;
  for(const f of X.beforeSend){try{const r=await f(doc,c);if(r===false)return;if(r)doc=r}catch(e){console.error(e)}}
  if(JSON.stringify(doc).length>S.B.limits.docChars){toast(t("tooBig"));return}
  cur.reply=null;paintReply();cur.stick=true;
  const prev=doc.kind==="image"?"":doc.kind==="audio"?"":doc.text;
  const unread={};(c.members||[]).forEach(u=>{if(u!==S.myId)unread[u]=((c.unread&&c.unread[u])||0)+1});
  try{
    await S.db.collection("chats/"+c.id+"/msgs").doc().set(doc);
    await S.db.doc("chats/"+c.id).update({lastAt:ts,lastText:doc.kind==="sticker"?doc.text:prev,lastKind:doc.kind==="sticker"?"text":doc.kind,lastBy:S.myId,unread,read:{[S.myId]:ts}});
    if(TS.pref("sound"))TU.sfx.sent();
    botReply(c,doc)}catch(e){TA.handleErr(e)}}
function botReply(c,doc){
  if(S.B.kind!=="local"||!(c.members||[]).includes("bot"))return;
  setTimeout(async()=>{
    const r=doc.kind==="image"?t("botPhoto"):t("botR"+(1+Math.floor(Math.random()*4)));const ts=Date.now();
    try{await S.db.collection("chats/"+c.id+"/msgs").doc().set({by:"bot",ts,kind:"text",text:r});
      const open=S.openChatId===c.id;
      await S.db.doc("chats/"+c.id).update({lastAt:ts,lastText:r,lastKind:"text",lastBy:"bot",unread:{[S.myId]:open?0:1},read:open?{[S.myId]:ts}:{}})}catch(e){}},1100)}

/* ---------- voice notes ---------- */
async function startRec(){
  if(!S.B.caps.media||!navigator.mediaDevices||!window.MediaRecorder){toast(t("noMediaHere"));return}
  if(cur.rec)return;
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:TA.audioConstraints?TA.audioConstraints():true})}catch(e){toast(t(e&&e.name==="NotFoundError"?"noMic":"micDenied"));return}
  const rec=new MediaRecorder(stream),chunks=[];const t0=Date.now();
  const timeEl=h("b",{id:"recTime",text:"0:00"});
  const bar=h("div",{class:"recbar",id:"recBar"},h("i",{class:"recdot"}),timeEl,h("span",{class:"grow"}),
    h("button",{type:"button",class:"btn ghost",id:"recCancel",onclick:()=>stopRec(true)},t("cancel")),
    h("button",{type:"button",class:"sendbtn",id:"recSend","aria-label":t("send"),onclick:()=>stopRec(false)},icon("send",22,2)));
  cur.rec={rec,stream,chunks,t0,bar,cancel:false,timer:setInterval(()=>{const s=(Date.now()-t0)/1000;timeEl.textContent=TU.dur(s);if(s>=90)stopRec(false)},300)};
  rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  const r=cur.rec;
  rec.onstop=async()=>{
    stream.getTracks().forEach(x=>x.stop());clearInterval(r.timer);bar.remove();if(cur)cur.comp.hidden=false;
    if(cur&&cur.rec===r)cur.rec=null;
    if(r.cancel||!chunks.length)return;
    const dur=Math.round((Date.now()-t0)/1000);if(dur<1)return;
    const data=await TU.blobToData(new Blob(chunks,{type:rec.mimeType||"audio/webm"}));
    send({kind:"audio",text:"",aud:data,dur})};
  rec.start();cur.comp.hidden=true;cur.comp.after(bar)}
function stopRec(cancel){
  if(!cur||!cur.rec)return;const r=cur.rec;r.cancel=!!cancel;try{r.rec.state!=="inactive"&&r.rec.stop()}catch(e){}
  if(cancel){try{r.stream.getTracks().forEach(x=>x.stop())}catch(e){}clearInterval(r.timer);r.bar.remove();if(cur)cur.comp.hidden=false;cur.rec=null}}

/* ---------- menu / info ---------- */
function openInfo(){const c=chat();if(!c)return;c.type==="dm"?TA.openContact(TA.other(c)):TA.groupInfo(c.id)}
function menu(){
  const c=chat();if(!c)return;
  const muted=TS.pref("muted").includes(c.id),dm=c.type==="dm",o=dm?TA.other(c):null;
  actionSheet(TA.chatTitle(c),[
    {icon:dm?"user":"group",label:dm?t("contactInfo"):t("groupInfo"),fn:openInfo},
    {icon:"search",label:t("searchChat"),fn:()=>{cur.searchBar.hidden=false;cur.searchBar.querySelector("input").focus()}},
    {icon:"image",label:t("wallpaperLock"),fn:()=>TS.chatOptions(c.id)},
    ...xs(X.menuItems,c),
    {icon:muted?"bell":"belloff",label:muted?t("unmute"):t("mute"),fn:()=>{TS.togglePref("muted",c.id);TA.refresh()}},
    {icon:"trash",label:t("clearChat"),fn:async()=>{if(await confirm({title:t("clearChat"),body:t("clearChatBody"),ok:t("clear"),danger:true})){const m=lsClear();m[c.id]=Date.now();TA.ls.set("cleared",m);draw()}}},
    dm?{icon:"block",label:TA.isBlocked(o)?t("unblock"):t("block"),danger:!TA.isBlocked(o),fn:async()=>{if(TA.isBlocked(o))await TA.unblock(o);else if(await confirm({title:t("blockAsk",{name:TA.nm(o)}),body:t("blockBody"),ok:t("block"),danger:true}))await TA.block(o);paintHead();paintComposer()}}:null])}
})();

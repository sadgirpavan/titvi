/* Titvi status: text, photo and video updates that expire after 24 hours. */
(function(){
"use strict";
const {h,icon,toast,actionSheet,confirm}=TU;
const t=(k,v)=>TI.t(k,v);
const S=TA.S;
const DAY=864e5;
const BG=["#6D3FD6,#2B1B5E","#2F6FED,#1B3A8A","#1F9D63,#0F5A39","#D6407A,#7A1B48","#E8833A,#9A4310","#111114,#3A3A46","#0E7C86,#064A50","#B8352A,#6A150E"];
let timer=0,viewer=null;
const seenMap=()=>TA.ls.get("seenStatus",{});
const live=()=>{const n=Date.now();return S.statuses.filter(x=>x.exp>n&&!x.pending&&!(x.by!==S.myId&&TA.isBlocked(x.by)))};
const byUser=()=>{const m={};live().forEach(x=>(m[x.by]=m[x.by]||[]).push(x));Object.values(m).forEach(a=>a.sort((p,q)=>p.ts-q.ts));return m};
TA.unseenStatuses=()=>{const sm=seenMap();return Object.entries(byUser()).filter(([u,a])=>u!==S.myId&&a.some(x=>!sm[x.id])).length};
TA.clearSeenStatuses=()=>{TA.ls.set("seenStatus",{});TA.refresh()};
TA.mod({sessionStarted(){clearInterval(timer);timer=setInterval(()=>{if(S.tab==="status")TA.renderList();cleanup()},60000);setTimeout(cleanup,4000)},reset(){clearInterval(timer);viewer=null},langChanged(){}});

async function cleanup(){
  if(!S.myId||!TA.canWrite())return;
  const n=Date.now();
  for(const x of S.statuses){
    if(x.by!==S.myId||x.exp>n)continue;
    try{
      for(let i=0;i<((x.vid&&x.vid.n)||0);i++)await S.db.doc("statuses/"+x.id+"/chunks/"+i).delete();
      for(const u of Object.keys(S.users))await S.db.doc("statuses/"+x.id+"/views/"+u).delete();
      await S.db.doc("statuses/"+x.id).delete()}catch(e){}}}

/* ---------- list ---------- */
const ring=(el,seen)=>h("span",{class:"ring"+(seen?" seen":"")},el);
TA.renderStatusList=function(box,q){
  const groups=byUser(),mine=groups[S.myId]||[],sm=seenMap();
  box.classList.remove("leafy");
  if(!mine.length)box.append(h("div",{class:"sec-h",text:t("myStatus")}));
  const last=mine[mine.length-1];
  box.append(h("div",{class:"my-st"},
    h("button",{type:"button",class:"my-main",id:"myStatus",onclick:()=>mine.length?openViewer(S.myId):TA.addStatusMenu()},
      h("span",{class:"li-av"},mine.length?ring(TA.av(S.myId,52),false):TA.av(S.myId,56),mine.length?null:h("i",{class:"plus"},icon("plus",12,3))),
      h("span",{class:"li-tx"},h("b",{text:mine.length?t("myStatusN",{n:mine.length}):t("tapAddStatus")}),mine.length?h("span",{class:"li-sub",text:TU.ago(last.ts)}):null)),
    TA.canWrite()?h("button",{type:"button",class:"mini-fab",id:"myStatusCam","aria-label":t("addStatus"),onclick:()=>TA.addStatusMenu()},icon("camera",20)):null));
  box.append(h("div",{class:"sec-h",text:t("recentUpdates")}));
  const rows=Object.entries(groups).filter(([u])=>u!==S.myId).sort((a,b)=>b[1][b[1].length-1].ts-a[1][a[1].length-1].ts)
    .filter(([u])=>!q||TA.nm(u).toLowerCase().includes(q));
  if(!rows.length){box.append(TA.empty({illus:TA.illus("status","camera"),title:t("noStatus"),body:t("noStatusBody")}));return}
  rows.forEach(([u,arr])=>{
    const unseen=arr.some(x=>!sm[x.id]);
    box.append(h("div",{class:"li st-row","data-st":u,onclick:()=>openViewer(u)},
      h("span",{class:"li-av"},ring(TA.av(u,52),!unseen)),
      h("span",{class:"li-tx"},h("b",{text:TA.nm(u)}),h("span",{class:"li-sub",text:TU.ago(arr[arr.length-1].ts)})),
      h("button",{type:"button",class:"ib","aria-label":t("menu"),onclick:e=>{e.stopPropagation();actionSheet(TA.nm(u),[{icon:"play",label:t("viewStatus"),fn:()=>openViewer(u)},{icon:"chat",label:t("message"),fn:()=>TA.startDM(u)}])}},icon("dots",22))))})};

/* ---------- add ---------- */
TA.addStatusMenu=function(){
  if(!TA.canWrite())return;
  actionSheet(t("addStatus"),[
    {icon:"text",label:t("textStatus"),fn:textStatus},
    {icon:"image",label:t("photoStatus"),fn:()=>photoStatus(false)},
    {icon:"camera",label:t("cameraStatus"),fn:()=>photoStatus(true)},
    {icon:"video",label:t("videoStatus"),fn:videoStatus}])};
async function post(doc,chunks){
  const id=S.db.collection("statuses").doc().id,now=Date.now();
  const full=Object.assign({by:S.myId,ts:now,exp:now+DAY},doc);
  if(JSON.stringify(full).length>S.B.limits.docChars){toast(t("tooBig"));return false}
  try{
    if(chunks){full.pending=true;await S.db.doc("statuses/"+id).set(full);
      for(let i=0;i<chunks.length;i++)await S.db.doc("statuses/"+id+"/chunks/"+i).set({d:chunks[i],by:S.myId});
      await S.db.doc("statuses/"+id).update({pending:false})}
    else await S.db.doc("statuses/"+id).set(full);
    return true}catch(e){TA.handleErr(e);return false}}
function textStatus(){
  let bg=0;const SG=TA.songs&&TA.songs.control();
  const ta=h("textarea",{id:"stText",class:"st-ta",maxlength:200,placeholder:t("typeStatus"),"aria-label":t("typeStatus")});
  const paint=()=>{pg.style.background="linear-gradient(160deg,"+BG[bg].split(",").join(",")+")"};
  const go=h("button",{type:"button",class:"sendbtn",id:"stPost","aria-label":t("post"),onclick:async()=>{
    const v=ta.value.trim();if(!v){ta.focus();return}go.disabled=true;
    const sg=SG&&SG.get();if(await post(Object.assign({kind:"text",text:v,color:BG[bg]},sg?{song:sg}:{}))){scr.close();toast(t("statusPosted"))}go.disabled=false}},icon("send",22,2));
  const pg=h("section",{class:"sc st-compose",id:"statusText"},
    h("header",{class:"hd dark"},h("button",{type:"button",class:"ib",id:"stBack",onclick:()=>scr.close()},icon("close",24)),h("span",{class:"grow"}),
      SG&&SG.button,h("button",{type:"button",class:"ib",id:"stColor","aria-label":t("color"),onclick:()=>{bg=(bg+1)%BG.length;paint()}},icon("palette",24))),
    h("div",{class:"st-mid"},ta),h("div",{class:"st-foot"},h("span",{class:"grow"}),go));
  const scr=TA.pushScreen(pg);paint();setTimeout(()=>ta.focus(),150)}
async function photoStatus(cam){
  const f=await TU.pickFile("image/*",cam?"environment":null);if(!f)return;
  let img;try{img=await TU.imageToData(f,S.B.limits.img,S.B.limits.imgQ)}catch(e){toast(t("photoBad"));return}
  const cap=h("input",{class:"field",id:"stCaption",maxlength:120,placeholder:t("addCaption"),"aria-label":t("addCaption")});
  const SG=TA.songs&&TA.songs.control();
  const go=h("button",{type:"button",class:"sendbtn",id:"stPost","aria-label":t("post"),onclick:async()=>{go.disabled=true;
    const sg=SG&&SG.get();if(await post(Object.assign({kind:"image",text:cap.value.trim(),img},sg?{song:sg}:{}))){scr.close();toast(t("statusPosted"))}go.disabled=false}},icon("send",22,2));
  const scr=TA.pushScreen(h("section",{class:"sc st-compose img",id:"statusPhoto"},
    h("header",{class:"hd dark"},h("button",{type:"button",class:"ib",id:"stBack",onclick:()=>scr.close()},icon("close",24)),h("span",{class:"grow"}),SG&&SG.button),
    h("div",{class:"st-mid"},h("img",{src:img,alt:""})),h("div",{class:"st-foot"},cap,go)))}

/* video: use as is when small enough, otherwise re-encode at a lower bitrate */
function loadVideo(file){return new Promise((res,rej)=>{const v=document.createElement("video");v.preload="metadata";v.muted=true;v.playsInline=true;const u=URL.createObjectURL(file);v.src=u;
  v.onloadedmetadata=()=>res({v,u});v.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("bad"))}})}
async function transcode(v,maxBytes,maxSec){
  if(!v.captureStream||!window.MediaRecorder)throw new Error("nosupport");
  const dur=Math.min(isFinite(v.duration)?v.duration:maxSec,maxSec);
  const bps=Math.max(60000,Math.floor(maxBytes*8*.7/dur));
  v.muted=false;v.volume=1;await v.play();
  const stream=v.captureStream();
  const mime=["video/webm;codecs=vp8,opus","video/webm"].find(m=>MediaRecorder.isTypeSupported(m))||"";
  const rec=new MediaRecorder(stream,{mimeType:mime||undefined,videoBitsPerSecond:bps,audioBitsPerSecond:32000}),parts=[];
  rec.ondataavailable=e=>e.data&&e.data.size&&parts.push(e.data);
  const done=new Promise(r=>rec.onstop=r);
  rec.start(500);
  await new Promise(r=>{const stop=()=>{v.pause();r()};v.onended=stop;setTimeout(stop,dur*1000+400)});
  rec.state!=="inactive"&&rec.stop();await done;
  return new Blob(parts,{type:rec.mimeType||"video/webm"})}
async function videoStatus(){
  if(!window.MediaRecorder&&!S.B.limits.vidBytes){toast(t("noMediaHere"));return}
  const f=await TU.pickFile("video/*");if(!f)return;
  const L=S.B.limits;
  const wait=TU.sheet({title:t("processing"),body:h("div",{class:"empty"},h("div",{class:"spin dark"}),h("p",{text:t("processingBody")}))});
  let blob=null,vi=null;
  try{
    vi=await loadVideo(f);
    if(f.size<=L.vidBytes&&vi.v.duration<=L.vidSec+.5)blob=f;
    else blob=await transcode(vi.v,L.vidBytes,L.vidSec);
  }catch(e){blob=null}
  if(vi)URL.revokeObjectURL(vi.u);
  wait.close();
  if(!blob||blob.size>L.vidBytes*1.25){toast(t("videoBig",{n:L.vidSec}));return}
  const data=await TU.blobToData(blob);
  const CH=Math.max(50000,Math.min(L.docChars-2000,400000));const chunks=[];for(let i=0;i<data.length;i+=CH)chunks.push(data.slice(i,i+CH));
  const cap=h("input",{class:"field",id:"stCaption",maxlength:120,placeholder:t("addCaption"),"aria-label":t("addCaption")});
  const prev=h("video",{src:URL.createObjectURL(blob),controls:true,playsinline:true,class:"vprev"});
  const go=h("button",{type:"button",class:"sendbtn",id:"stPost","aria-label":t("post"),onclick:async()=>{go.disabled=true;
    if(await post({kind:"video",text:cap.value.trim(),vid:{n:chunks.length,mime:blob.type||"video/webm"}},chunks)){scr.close();toast(t("statusPosted"))}go.disabled=false}},icon("send",22,2));
  const scr=TA.pushScreen(h("section",{class:"sc st-compose img",id:"statusVideo"},
    h("header",{class:"hd dark"},h("button",{type:"button",class:"ib",id:"stBack",onclick:()=>scr.close()},icon("close",24))),
    h("div",{class:"st-mid"},prev),h("div",{class:"st-foot"},cap,go)),{onClose:()=>URL.revokeObjectURL(prev.src)})}

/* ---------- viewer ---------- */
async function loadVideoSrc(x){
  let s="";for(let i=0;i<x.vid.n;i++){const d=await S.db.doc("statuses/"+x.id+"/chunks/"+i).get();if(!d.exists)throw new Error("missing");s+=d.data().d}
  const b=TU.dataToBlob(s);return URL.createObjectURL(b)}
function openViewer(uid){
  const items=(byUser()[uid]||[]);if(!items.length)return;
  const sm=seenMap();let idx=Math.max(0,items.findIndex(x=>!sm[x.id]));if(uid===S.myId)idx=0;
  let tm=null,vurl=null,vsub=null,paused=false,gone=false,sga=null;const stopSong=()=>{if(sga){try{sga.pause()}catch(e){}sga=null}};
  const bars=h("div",{class:"st-bars"},items.map(()=>h("i",null,h("b"))));
  const stage=h("div",{class:"st-stage"});
  const nameEl=h("b",{text:uid===S.myId?t("myStatus"):TA.nm(uid)}),timeEl=h("small");
  const foot=h("div",{class:"st-vfoot"});
  const hdr=h("div",{class:"st-vhead"},h("button",{type:"button",class:"ib",id:"svBack",onclick:()=>scr.close()},icon("back",24)),TA.av(uid,38),h("div",{class:"st-who"},nameEl,timeEl));
  const left=h("button",{type:"button",class:"st-nav l","aria-label":"prev",id:"svPrev",onclick:()=>go(idx-1)}),right=h("button",{type:"button",class:"st-nav r","aria-label":"next",id:"svNext",onclick:()=>go(idx+1)});
  const scr=TA.pushScreen(h("section",{class:"sc st-view",id:"statusViewer"},stage,left,right,bars,hdr,foot),{onClose:()=>{gone=true;stopSong();clearTimeout(tm);if(vurl)URL.revokeObjectURL(vurl);if(vsub)vsub();viewer=null}});
  viewer=scr;
  function go(i){
    clearTimeout(tm);stopSong();if(vsub){vsub();vsub=null}
    if(i<0)i=0;if(i>=items.length){scr.close();return}
    idx=i;show()}
  async function show(){
    const x=items[idx];if(!x||gone)return;
    stage.textContent="";foot.textContent="";timeEl.textContent=TU.ago(x.ts);
    [...bars.children].forEach((b,j)=>{b.classList.toggle("done",j<idx);const f=b.firstChild;f.style.transition="none";f.style.width=j<idx?"100%":"0";});
    const sm2=seenMap();if(!sm2[x.id]){sm2[x.id]=1;TA.ls.set("seenStatus",sm2);TA.refresh()}
    if(uid!==S.myId&&TA.canWrite()){const me=S.me||{};if(!me.noReceipts)S.db.doc("statuses/"+x.id+"/views/"+S.myId).set({ts:Date.now()}).catch(()=>{})}
    let ms=5500;
    if(vurl){URL.revokeObjectURL(vurl);vurl=null}
    if(x.kind==="text"){const [a,b]=(x.color||BG[0]).split(",");stage.style.background="linear-gradient(160deg,"+a+","+b+")";stage.append(h("p",{class:"st-text",text:x.text}))}
    else if(x.kind==="image"){stage.style.background="#000";stage.append(h("img",{src:x.img,alt:""}));if(x.text)stage.append(h("p",{class:"st-cap",text:x.text}))}
    else{
      stage.style.background="#000";stage.append(h("div",{class:"spin"}));
      try{vurl=await loadVideoSrc(x)}catch(e){stage.textContent="";stage.append(h("p",{class:"st-text",text:t("err")}));ms=2500}
      if(vurl&&!gone&&items[idx]===x){
        stage.textContent="";
        const v=h("video",{src:vurl,autoplay:true,playsinline:true,class:"st-video",id:"svVideo"});v.onended=()=>go(idx+1);
        v.onloadedmetadata=()=>animate(((isFinite(v.duration)&&v.duration)||10)*1000,false);v.play().catch(()=>{});stage.append(v);if(x.text)stage.append(h("p",{class:"st-cap",text:x.text}));ms=0}}
    if(x.song&&x.kind!=="video"&&TA.songs&&TA.songs.ok(x.song)){try{sga=new Audio(x.song.u);sga.loop=true;sga.volume=.9;sga.play().catch(()=>{});stage.append(h("p",{class:"st-song",text:"🎵 "+String(x.song.t||"").slice(0,60)}))}catch(e){sga=null}}
    if(ms)animate(ms,true);
    if(uid===S.myId)ownFoot(x);else replyFoot(x)}
  function animate(ms,timed){
    const f=bars.children[idx]&&bars.children[idx].firstChild;if(!f)return;
    f.style.transition="none";f.style.width="0";void f.offsetWidth;f.style.transition="width "+ms+"ms linear";f.style.width="100%";
    if(timed){clearTimeout(tm);tm=setTimeout(()=>go(idx+1),ms)}}
  function ownFoot(x){
    const views=h("button",{type:"button",class:"views",id:"svViews"},icon("eye",18)," ",h("span",{id:"svViewN",text:"0"}));
    const del=h("button",{type:"button",class:"ib",id:"svDelete","aria-label":t("delete"),onclick:async()=>{
      if(!(await confirm({title:t("deleteStatus"),body:t("deleteStatusBody"),ok:t("delete"),danger:true})))return;
      try{for(let i=0;i<((x.vid&&x.vid.n)||0);i++)await S.db.doc("statuses/"+x.id+"/chunks/"+i).delete();await S.db.doc("statuses/"+x.id).delete();toast(t("deleted"));scr.close()}catch(e){TA.handleErr(e)}}},icon("trash",22));
    foot.append(views,h("span",{class:"grow"}),del);
    let list=[];
    vsub=S.db.collection("statuses/"+x.id+"/views").limit(200).onSnapshot(s=>{list=s.docs.map(d=>({id:d.id,ts:d.data().ts}));const n=document.getElementById("svViewN");if(n)n.textContent=String(list.length)},()=>{});
    views.onclick=()=>{clearTimeout(tm);const body=h("div",{class:"list inner"});
      if(!list.length)body.append(h("div",{class:"empty"},h("p",{text:t("noViews")})));
      list.sort((a,b)=>b.ts-a.ts).forEach(v=>body.append(h("div",{class:"li"},h("span",{class:"li-av"},TA.av(v.id,44)),h("span",{class:"li-tx"},h("b",{text:TA.nm(v.id)}),h("span",{class:"li-sub",text:TU.ago(v.ts)})))));
      TU.sheet({title:t("viewedBy",{n:list.length}),body})}}
  function replyFoot(x){
    if(!TA.canWrite())return;
    const inp=h("input",{class:"field",id:"svReply",maxlength:300,placeholder:t("replyStatus"),"aria-label":t("replyStatus")});
    inp.addEventListener("focus",()=>{clearTimeout(tm);const v=stage.querySelector("video");v&&v.pause()});
    const btn=h("button",{type:"button",class:"sendbtn",id:"svSend","aria-label":t("send"),onclick:async()=>{
      const v=inp.value.trim();if(!v)return;btn.disabled=true;
      try{await replyTo(uid,x,v);inp.value="";toast(t("sent"));scr.close();}catch(e){TA.handleErr(e)}btn.disabled=false}},icon("send",20,2));
    foot.append(inp,btn)}
  go(idx)}
async function replyTo(uid,x,text){
  const id="dm_"+[S.myId,uid].sort().join("_"),now=Date.now();
  const d=await S.db.doc("chats/"+id).get();
  if(!d.exists)await S.db.doc("chats/"+id).set({type:"dm",members:[S.myId,uid].sort(),createdBy:S.myId,createdAt:now,lastAt:now,lastText:"",lastBy:null,read:{},unread:{}});
  const c=d.exists?d.data():{unread:{}};
  await S.db.collection("chats/"+id+"/msgs").doc().set({by:S.myId,ts:now,kind:"text",text,replyTo:{id:x.id,by:uid,text:"⭘ "+t("myStatus")+(x.text?": "+x.text.slice(0,50):"")}});
  await S.db.doc("chats/"+id).update({lastAt:now,lastText:text,lastKind:"text",lastBy:S.myId,unread:{[uid]:(((c.unread||{})[uid])||0)+1},read:{[S.myId]:now}})}
TA.media={loadVideo,transcode};
})();

/* Titvi Reels: vertical short-video feed with like, comment, share, follow, upload (chunked like Status videos). */
(function(){
"use strict";
if(!window.TA||!TA.features)return;
const {h,icon,toast,actionSheet}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;
TU.addStrings({
 mr:{rlTitle:"रील्स",rlFor:"तुमच्यासाठी",rlFollowing:"फॉलोइंग",rlFollow:"फॉलो",rlFollowed:"फॉलो केले",rlUpload:"रील अपलोड करा",rlGallery:"गॅलरीतून निवडा",rlRecord:"कॅमेऱ्याने रेकॉर्ड करा",rlCaption:"कॅप्शन लिहा…",rlPost:"पोस्ट करा",rlPosted:"रील पोस्ट झाली",rlEmpty:"अजून रील्स नाहीत. पहिली रील तुम्हीच अपलोड करा!",rlEmptyF:"तुम्ही फॉलो केलेल्यांच्या रील्स इथे दिसतील.",rlComments:"कमेंट्स",rlAddC:"कमेंट लिहा…",rlNoC:"अजून कमेंट नाही",rlLoadErr:"व्हिडिओ लोड झाला नाही",rlDelAsk:"ही रील हटवायची?",rlDel:"हटवा",rlDeleted:"रील हटवली",rlProc:"व्हिडिओ तयार करत आहे…",rlShare:"रील शेअर करा",rlTap:"दोनदा टॅप करून लाईक करा",rlUpl:"अपलोड होत आहे… {p}%",rlNoVid:"या डिव्हाइसवर व्हिडिओ अपलोड उपलब्ध नाही",rlLoading:"लोड होत आहे…"},
 hi:{rlTitle:"रील्स",rlFor:"आपके लिए",rlFollowing:"फ़ॉलोइंग",rlFollow:"फ़ॉलो",rlFollowed:"फ़ॉलो किया",rlUpload:"रील अपलोड करें",rlGallery:"गैलरी से चुनें",rlRecord:"कैमरे से रिकॉर्ड करें",rlCaption:"कैप्शन लिखें…",rlPost:"पोस्ट करें",rlPosted:"रील पोस्ट हो गई",rlEmpty:"अभी कोई रील नहीं। पहली रील आप ही अपलोड करें!",rlEmptyF:"आपके फ़ॉलो किए लोगों की रील्स यहाँ दिखेंगी।",rlComments:"कमेंट्स",rlAddC:"कमेंट लिखें…",rlNoC:"अभी कोई कमेंट नहीं",rlLoadErr:"वीडियो लोड नहीं हुआ",rlDelAsk:"यह रील हटाएँ?",rlDel:"हटाएँ",rlDeleted:"रील हटाई गई",rlProc:"वीडियो तैयार हो रहा है…",rlShare:"रील शेयर करें",rlTap:"लाइक के लिए दो बार टैप करें",rlUpl:"अपलोड हो रहा है… {p}%",rlNoVid:"इस डिवाइस पर वीडियो अपलोड उपलब्ध नहीं",rlLoading:"लोड हो रहा है…"},
 en:{rlTitle:"Reels",rlFor:"For you",rlFollowing:"Following",rlFollow:"Follow",rlFollowed:"Following",rlUpload:"Upload reel",rlGallery:"Choose from gallery",rlRecord:"Record with camera",rlCaption:"Write a caption…",rlPost:"Post",rlPosted:"Reel posted",rlEmpty:"No reels yet. Be the first to upload one!",rlEmptyF:"Reels from people you follow appear here.",rlComments:"Comments",rlAddC:"Add a comment…",rlNoC:"No comments yet",rlLoadErr:"Couldn't load the video",rlDelAsk:"Delete this reel?",rlDel:"Delete",rlDeleted:"Reel deleted",rlProc:"Preparing video…",rlShare:"Share reel",rlTap:"Double-tap to like",rlUpl:"Uploading… {p}%",rlNoVid:"Video upload isn't available on this device",rlLoading:"Loading…"}});
TU.addIcons({heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.4a4.3 4.3 0 017.5 2.4C19.5 15.4 12 20 12 20z"/>',more:'<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>'});
TU.addIcons({bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>'});
TU.addStrings({
 mr:{rlSave:"सेव्ह",rlSavedTab:"सेव्ह केलेले",rlSaveOn:"रील सेव्ह केली",rlSaveOff:"सेव्हमधून काढली",rlNoSaved:"अजून कोणतीही रील सेव्ह केलेली नाही",rlReply:"रिप्लाय",rlReplyTo:"{name} ला रिप्लाय",rlDelC:"कमेंट डिलीट करा",rlReelBy:"{name} ची रील",rlOpenReel:"रील उघडा",rlGone:"ही रील आता उपलब्ध नाही"},
 hi:{rlSave:"सेव",rlSavedTab:"सेव की हुई",rlSaveOn:"रील सेव की",rlSaveOff:"सेव से हटाई",rlNoSaved:"अभी कोई रील सेव नहीं है",rlReply:"रिप्लाई",rlReplyTo:"{name} को रिप्लाई",rlDelC:"कमेंट डिलीट करें",rlReelBy:"{name} की रील",rlOpenReel:"रील खोलें",rlGone:"यह रील अब उपलब्ध नहीं है"},
 en:{rlSave:"Save",rlSavedTab:"Saved",rlSaveOn:"Reel saved",rlSaveOff:"Removed from saved",rlNoSaved:"No saved reels yet",rlReply:"Reply",rlReplyTo:"Replying to {name}",rlDelC:"Delete comment",rlReelBy:"Reel by {name}",rlOpenReel:"Open reel",rlGone:"This reel is no longer available"}});
TU.addCSS(`
.rl-rail .saved .ic{background:#7C3AED}.rl-rail .saved svg{fill:#fff}
.rl-cm .c.rp{margin-left:42px}.rl-cm .c .acts{display:flex;gap:14px;margin-top:2px}
.rl-cm .c .acts button{background:none;color:var(--muted);font-size:12.5px;font-weight:600;padding:2px 0}
.rl-cm .c .to{color:#7C3AED;font-weight:600}
.rl-rp{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;margin-top:6px;border-radius:10px;background:var(--soft);font-size:13px}
.rl-rp .ib{width:30px;height:30px}
.rl-card{display:flex;align-items:center;gap:10px;min-width:200px;max-width:260px;padding:10px 12px;border-radius:14px;background:linear-gradient(135deg,#2A1458,#6D28D9);color:#fff;text-align:left}
.rl-card-ic{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center;flex:none}
.rl-card-tx{display:flex;flex-direction:column;min-width:0}.rl-card-tx b{font-size:14px}.rl-card-tx small{opacity:.8;font-size:12.5px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
`);
TU.addCSS(`
.rl-sc{background:#0E0820!important}
.rl-sc .hd{background:transparent!important;color:#fff;position:absolute;top:0;left:0;right:0;z-index:5;border:0}
.rl-sc .hd *{color:#fff}
.rl-feed{flex:1;min-height:0;overflow-y:scroll;scroll-snap-type:y mandatory;background:#0E0820;scrollbar-width:none}
.rl-feed::-webkit-scrollbar{display:none}
.rl-item{position:relative;height:100%;scroll-snap-align:start;scroll-snap-stop:always;display:grid;place-items:center;overflow:hidden;background:#0E0820}
.rl-item video{width:100%;height:100%;object-fit:contain;background:#0E0820}
.rl-ph{position:absolute;inset:0;display:grid;place-items:center;color:#cbb8ff;font-size:14px;pointer-events:none}
.rl-rail{position:absolute;right:10px;bottom:90px;display:flex;flex-direction:column;gap:16px;align-items:center;z-index:3}
.rl-rail button{display:flex;flex-direction:column;align-items:center;gap:2px;color:#fff;font-size:12px;font-weight:600;background:none;text-shadow:0 1px 4px rgba(0,0,0,.6)}
.rl-rail .ic{width:46px;height:46px;border-radius:50%;background:rgba(20,10,50,.45);backdrop-filter:blur(6px);display:grid;place-items:center}
.rl-rail .liked .ic{background:#E11D48}.rl-rail .liked svg{fill:#fff}
.rl-info{position:absolute;left:14px;right:80px;bottom:calc(22px + var(--sab));color:#fff;z-index:3;text-shadow:0 1px 4px rgba(0,0,0,.7)}
.rl-info .by{display:flex;align-items:center;gap:8px;font-weight:700}
.rl-info .fol{padding:4px 12px;border:1.5px solid #fff;border-radius:99px;font-size:12.5px;font-weight:600;color:#fff;background:none}
.rl-info .fol.on{background:rgba(255,255,255,.22)}
.rl-info p{margin:6px 0 0;font-size:14px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.rl-heart{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%) scale(0);color:#fff;pointer-events:none;z-index:4}
.rl-heart svg{width:110px;height:110px;fill:#E11D48;stroke:#fff}
.rl-heart.go{animation:rlH .7s}
@keyframes rlH{0%{transform:translate(-50%,-50%) scale(0);opacity:1}40%{transform:translate(-50%,-50%) scale(1.1)}100%{transform:translate(-50%,-50%) scale(1);opacity:0}}
.rl-tabs{position:absolute;top:calc(8px + var(--sat));left:50%;transform:translateX(-50%);z-index:6;display:flex;gap:6px;background:rgba(20,10,50,.45);backdrop-filter:blur(8px);padding:4px;border-radius:99px}
.rl-tabs button{white-space:nowrap;padding:6px 12px;border-radius:99px;color:#fff;font-weight:600;background:none;font-size:13.5px}
.rl-tabs button.on{background:#fff;color:#4B21A8}
.rl-empty{position:absolute;inset:0;display:grid;place-items:center;text-align:center;color:#d9ccff;padding:30px;gap:14px}
.rl-cm{max-height:50vh;overflow-y:auto;display:flex;flex-direction:column;gap:12px;padding:4px 2px 10px}
.rl-cm .c{display:flex;gap:10px}.rl-cm .c b{font-size:13px}.rl-cm .c p{margin:2px 0 0;font-size:14.5px}
.rl-cin{display:flex;gap:8px;padding-top:8px;border-top:1px solid var(--line)}
.rl-cin input{flex:1}
.rl-prog{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.2);z-index:5}.rl-prog i{display:block;height:100%;width:0;background:#fff}
`,"rl-css");
const vcache=new Map();
async function loadSrc(x){
  if(vcache.has(x.id))return vcache.get(x.id);
  const p=(async()=>{let s="";for(let i=0;i<x.vid.n;i++){const d=await S.db.doc("reels/"+x.id+"/chunks/"+i).get();if(!d.exists)throw new Error("missing");s+=d.data().d}
    return URL.createObjectURL(TU.dataToBlob(s))})();
  vcache.set(x.id,p);p.catch(()=>vcache.delete(x.id));return p}
async function postReel(blob,cap,onProg){
  const L=S.B.limits,data=await TU.blobToData(blob);
  const CH=Math.max(50000,Math.min(L.docChars-2000,400000));const chunks=[];for(let i=0;i<data.length;i+=CH)chunks.push(data.slice(i,i+CH));
  const id=S.db.collection("reels").doc().id,now=Date.now();
  const doc={by:S.myId,ts:now,cap:(cap||"").slice(0,150),vid:{n:chunks.length,mime:blob.type||"video/webm"},pending:true};
  await S.db.doc("reels/"+id).set(doc);
  for(let i=0;i<chunks.length;i++){await S.db.doc("reels/"+id+"/chunks/"+i).set({d:chunks[i],by:S.myId});onProg&&onProg(Math.round((i+1)/chunks.length*100))}
  await S.db.doc("reels/"+id).update({pending:false});return id}
async function pickAndPrepare(capture){
  const f=await TU.pickFile("video/*",capture);if(!f)return null;
  const L=S.B.limits,wait=TU.sheet({title:t("rlProc"),body:h("div",{class:"empty"},h("div",{class:"spin dark"}))});
  let blob=null,vi=null;
  try{vi=await TA.media.loadVideo(f);
    if(f.size<=L.vidBytes&&vi.v.duration<=L.vidSec+.5)blob=f;else blob=await TA.media.transcode(vi.v,L.vidBytes,L.vidSec)}catch(e){blob=null}
  if(vi)URL.revokeObjectURL(vi.u);wait.close();
  if(!blob||blob.size>L.vidBytes*1.25){toast(t("videoBig",{n:L.vidSec}));return null}
  return blob}
function composeReel(blob,after){
  const cap=h("input",{class:"field",id:"rlCap",maxlength:150,placeholder:t("rlCaption"),"aria-label":t("rlCaption")});
  const prev=h("video",{src:URL.createObjectURL(blob),controls:true,playsinline:true,class:"vprev",loop:true});
  const go=h("button",{type:"button",class:"sendbtn",id:"rlPost","aria-label":t("rlPost"),onclick:async()=>{go.disabled=true;
    try{await postReel(blob,cap.value.trim(),p=>{go.title=t("rlUpl",{p})});toast(t("rlPosted"));scr.close();after&&after()}catch(e){TA.handleErr(e);go.disabled=false}}},icon("send",22,2));
  const scr=TA.pushScreen(h("section",{class:"sc st-compose img",id:"reelCompose"},
    h("header",{class:"hd dark"},h("button",{type:"button",class:"ib",id:"rlComposeBack",onclick:()=>scr.close()},icon("close",24))),
    h("div",{class:"st-mid"},prev),h("div",{class:"st-foot"},cap,go)),{onClose:()=>URL.revokeObjectURL(prev.src)})}
TA.reels={post:postReel,pickAndPrepare,compose:composeReel};
/* ---------- feed ---------- */
function open(startId){
  if(typeof startId!=="string")startId=null;
  let reels=[],follows=new Set(),tab="for",unsubs=[],active=null,muted=false,pending={},io=null,savedIds=new Set(),extra=[],pinned=null;
  const sc=TA.features.screen({id:"reelsScreen",title:"",sub:"",
    right:[h("button",{type:"button",class:"ib",id:"rlAdd","aria-label":t("rlUpload"),onclick:addMenu},icon("plus",24))],
    onClose:()=>{unsubs.forEach(u=>{try{u()}catch(e){}});io&&io.disconnect()}});
  sc.scr.el&&sc.scr.el.classList.add("rl-sc");
  const root=sc.body.closest?sc.body.closest("section"):null;if(root)root.classList.add("rl-sc");
  const feed=h("div",{class:"rl-feed",id:"rlFeed"});
  const tabs=h("div",{class:"rl-tabs",id:"rlTabs"},[["for",t("rlFor")],["fol",t("rlFollowing")],["saved",t("rlSavedTab")]].map(([k,n])=>h("button",{type:"button",id:"rlt_"+k,class:k===tab?"on":"",onclick:()=>{tab=k;tabs.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.id==="rlt_"+k));if(k==="saved")fetchSaved();render()}},n)));
  sc.body.style.position="relative";sc.body.append(tabs,feed);
  function addMenu(){
    if(!TA.canWrite())return;
    if(!window.MediaRecorder&&!S.B.limits.vidBytes){toast(t("rlNoVid"));return}
    actionSheet(t("rlUpload"),[{icon:"image",label:t("rlGallery"),fn:()=>go(null)},{icon:"camera",label:t("rlRecord"),fn:()=>go("environment")},{icon:"studio",label:t("rmTitle"),fn:()=>TA.reelMaker&&TA.reelMaker.open()}])}
  async function go(cap){const b=await pickAndPrepare(cap);if(b)composeReel(b)}
  unsubs.push(S.db.collection("reels").orderBy("ts","desc").limit(40).onSnapshot(s=>{reels=s.docs.map(d=>Object.assign({id:d.id},d.data())).filter(r=>!r.pending);render();if(startId){const id=startId;startId=null;goTo(id)}}));
  S.db.doc(TA.priv("savedreels")).get().then(d=>{if(d.exists)savedIds=new Set((d.data()||{}).ids||[]);feed.querySelectorAll(".rl-item").forEach(e=>paintSave(e))}).catch(()=>{});
  unsubs.push(S.db.collection("follows").where("a","==",S.myId).limit(500).onSnapshot(s=>{follows=new Set(s.docs.map(d=>d.data().b));if(tab==="fol")render();else refreshFollowBtns()}));
  function list(){
    if(tab==="fol")return reels.filter(r=>follows.has(r.by));
    if(tab==="saved")return [...reels.filter(r=>savedIds.has(r.id)),...extra.filter(r=>savedIds.has(r.id)&&!reels.some(x=>x.id===r.id))].sort((a,b)=>(b.ts||0)-(a.ts||0));
    return pinned&&!reels.some(x=>x.id===pinned.id)?[pinned,...reels]:reels}
  async function getReel(id){try{const d=await S.db.doc("reels/"+id).get();if(d.exists&&!d.data().pending)return Object.assign({id},d.data())}catch(e){}return null}
  async function fetchSaved(){
    for(const id of savedIds){if(reels.some(r=>r.id===id)||extra.some(r=>r.id===id))continue;const r=await getReel(id);if(r)extra.push(r)}
    if(tab==="saved")render()}
  async function goTo(id){
    let el=feed.querySelector('[data-id="'+id+'"]');
    if(!el){const r=await getReel(id);if(!r){toast(t("rlGone"));return}pinned=r;tab="for";tabs.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.id==="rlt_for"));render();el=feed.querySelector('[data-id="'+id+'"]')}
    if(el)el.scrollIntoView()}
  function paintSave(el){if(el&&el._saveBtn)el._saveBtn.classList.toggle("saved",savedIds.has(el._r.id))}
  async function toggleSave(r,el){
    if(!TA.canWrite())return;
    const on=!savedIds.has(r.id);on?savedIds.add(r.id):savedIds.delete(r.id);paintSave(el);
    try{await S.db.doc(TA.priv("savedreels")).set({ids:[...savedIds]});toast(t(on?"rlSaveOn":"rlSaveOff"));if(tab==="saved"&&!on)render()}
    catch(e){on?savedIds.delete(r.id):savedIds.add(r.id);paintSave(el);TA.handleErr(e)}}
  function render(){
    const keep=active&&active.dataset.id;feed.textContent="";io&&io.disconnect();
    const items=list();
    if(!items.length){feed.append(h("div",{class:"rl-empty",id:"rlEmpty"},h("div",null,h("p",{text:tab==="fol"?t("rlEmptyF"):tab==="saved"?t("rlNoSaved"):t("rlEmpty")}),tab==="for"?h("button",{type:"button",class:"btn",id:"rlEmptyAdd",onclick:addMenu},icon("upload",18)," ",t("rlUpload")):null)));return}
    io=new IntersectionObserver(es=>{es.forEach(e=>{const el=e.target;if(e.isIntersecting&&e.intersectionRatio>.6)activate(el);else deactivate(el)})},{root:feed,threshold:[0,.6,1]});
    items.forEach(r=>{const el=item(r);feed.append(el);io.observe(el)});
    if(keep){const k=feed.querySelector('[data-id="'+keep+'"]');if(k)k.scrollIntoView()}}
  function item(r){
    const el=h("section",{class:"rl-item","data-id":r.id});
    const ph=h("div",{class:"rl-ph",text:t("rlLoading")});
    const heart=h("div",{class:"rl-heart"},icon("heart",110));
    const likeN=h("span",{text:"0"}),comN=h("span",{text:"0"});
    const likeBtn=h("button",{type:"button",class:"rl-like","aria-label":"like",onclick:e=>{e.stopPropagation();toggleLike(r,el)}},h("span",{class:"ic"},icon("heart",26)),likeN);
    const comBtn=h("button",{type:"button",class:"rl-com","aria-label":t("rlComments"),onclick:e=>{e.stopPropagation();comments(r,comN)}},h("span",{class:"ic"},icon("comment",24)),comN);
    const saveBtn=h("button",{type:"button",class:"rl-save","aria-label":t("rlSave"),onclick:e=>{e.stopPropagation();toggleSave(r,el)}},h("span",{class:"ic"},icon("bookmark",24)),h("span",{text:t("rlSave")}));
    const shBtn=h("button",{type:"button",class:"rl-share","aria-label":t("rlShare"),onclick:e=>{e.stopPropagation();shareReel(r)}},h("span",{class:"ic"},icon("share",24)),h("span",{text:t("rlShare").split(" ")[0]}));
    const muteBtn=h("button",{type:"button",class:"rl-mute","aria-label":"sound",onclick:e=>{e.stopPropagation();muted=!muted;document.querySelectorAll(".rl-item video").forEach(v=>v.muted=muted);paintMute()}},h("span",{class:"ic"},icon(muted?"mute":"volume",22)));
    const rail=h("div",{class:"rl-rail"},likeBtn,comBtn,saveBtn,shBtn,muteBtn);
    rail.append(h("button",{type:"button",class:"rl-more","aria-label":"more",onclick:e=>{e.stopPropagation();r.by===S.myId?delReel(r):TA.report({kind:"reel",target:r.id,owner:r.by,text:r.cap})}},h("span",{class:"ic"},icon("more",22))));
    const fol=r.by===S.myId?null:h("button",{type:"button",class:"fol","data-by":r.by,onclick:e=>{e.stopPropagation();toggleFollow(r.by)}});
    const info=h("div",{class:"rl-info"},h("div",{class:"by"},TA.av(r.by,34),h("span",{text:TA.nm(r.by)}),fol),r.cap?h("p",{text:r.cap}):null);
    el.append(ph,heart,rail,info,h("div",{class:"rl-prog"},h("i")));
    el._r=r;el._saveBtn=saveBtn;el._ph=ph;el._heart=heart;el._likeBtn=likeBtn;el._likeN=likeN;el._comN=comN;el._fol=fol;
    paintFollow(fol,r.by);paintSave(el);
    // tap / double tap
    let last=0,tt=null;
    el.addEventListener("click",()=>{const now=Date.now();
      if(now-last<320){clearTimeout(tt);like(r,el,true);}
      else{tt=setTimeout(()=>{const v=el.querySelector("video");if(v){v.paused?v.play().catch(()=>{}):v.pause()}},330)}
      last=now});
    return el}
  function paintMute(){document.querySelectorAll(".rl-mute .ic").forEach(e=>{e.textContent="";e.append(icon(muted?"mute":"volume",22))})}
  function paintFollow(b,uid){if(!b)return;const on=follows.has(uid);b.classList.toggle("on",on);b.textContent=on?t("rlFollowed"):t("rlFollow")}
  function refreshFollowBtns(){feed.querySelectorAll(".fol").forEach(b=>paintFollow(b,b.dataset.by))}
  async function toggleFollow(uid){
    if(!TA.canWrite())return;const id=S.myId+"__"+uid;
    try{if(follows.has(uid)){await S.db.doc("follows/"+id).delete();follows.delete(uid)}else{await S.db.doc("follows/"+id).set({a:S.myId,b:uid,ts:Date.now()});follows.add(uid)}refreshFollowBtns()}catch(e){TA.handleErr(e)}}
  /* activation */
  async function activate(el){
    if(active===el&&el.querySelector("video"))return;
    if(active&&active!==el)deactivate(active);active=el;const r=el._r;
    subscribe(el,r);
    if(!el.querySelector("video")){
      try{const src=await loadSrc(r);if(active!==el&&false)return;
        const v=h("video",{src,playsinline:true,loop:true,muted:muted,preload:"auto"});v.muted=muted;
        el.insertBefore(v,el.firstChild);el._ph.hidden=true;
        v.addEventListener("timeupdate",()=>{const i=el.querySelector(".rl-prog i");if(i&&v.duration)i.style.width=(v.currentTime/v.duration*100)+"%"});
        if(active===el)v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}
      catch(e){el._ph.textContent=t("rlLoadErr")}}
    else{const v=el.querySelector("video");v.play().catch(()=>{})}}
  function deactivate(el){const v=el.querySelector&&el.querySelector("video");if(v){v.pause()}if(el._subs){el._subs.forEach(u=>{try{u()}catch(e){}});el._subs=null}if(active===el)active=null}
  function subscribe(el,r){
    if(el._subs)return;
    const u1=S.db.collection("reels/"+r.id+"/likes").limit(2000).onSnapshot(s=>{const n=s.docs.length,mine=s.docs.some(d=>d.id===S.myId);el._likeN.textContent=String(n);el._likeBtn.classList.toggle("liked",mine);el._liked=mine});
    const u2=S.db.collection("reels/"+r.id+"/comments").limit(500).onSnapshot(s=>{el._comN.textContent=String(s.docs.length)});
    el._subs=[u1,u2]}
  async function like(r,el,only){ // double-tap: only add
    el._heart.classList.remove("go");void el._heart.offsetWidth;el._heart.classList.add("go");
    if(el._liked)return;await setLike(r,true)}
  async function toggleLike(r,el){await setLike(r,!el._liked)}
  async function setLike(r,on){if(!TA.canWrite())return;try{const d=S.db.doc("reels/"+r.id+"/likes/"+S.myId);if(on)await d.set({ts:Date.now()});else await d.delete()}catch(e){TA.handleErr(e)}}
  function shareReel(r){
    const chats=(TA.visibleChats?TA.visibleChats():S.chats).slice(0,14);
    const text=(r.cap?r.cap+"\n":"")+t("rlReelBy",{name:TA.nm(r.by)})+" · Titvi";
    const items=chats.map(c=>({icon:c.type==="group"?"users":"user",label:TA.chatTitle(c),fn:async()=>{
      const ts=Date.now(),last="🎬 "+t("rlReelBy",{name:TA.nm(r.by)});
      try{await S.db.collection("chats/"+c.id+"/msgs").doc().set({by:S.myId,ts,kind:"reel",text:last,reel:{id:r.id,by:r.by,cap:(r.cap||"").slice(0,100)}});
        const unread={};(c.members||[]).forEach(u=>{if(u!==S.myId)unread[u]=((c.unread&&c.unread[u])||0)+1});
        await S.db.doc("chats/"+c.id).update({lastAt:ts,lastText:last.slice(0,90),lastKind:"text",lastBy:S.myId,unread,read:{[S.myId]:ts}});toast(t("fx_sent"))}catch(e){TA.handleErr(e)}}}));
    if(navigator.share)items.push({icon:"share",label:t("fx_otherApps"),fn:()=>navigator.share({text,title:"Titvi"}).catch(()=>{})});
    items.push({icon:"copy",label:t("fx_copy"),fn:()=>{try{navigator.clipboard.writeText(text);toast(t("copied"))}catch(e){}}});
    actionSheet(t("rlShare"),items)}
  function comments(r,countEl){
    let replyTo=null,all=[];
    const listEl=h("div",{class:"rl-cm",id:"rlCmList"}),inp=h("input",{class:"field",id:"rlCmInput",maxlength:300,placeholder:t("rlAddC"),"aria-label":t("rlAddC")});
    const chip=h("div",{class:"rl-rp",id:"rlReplyChip",hidden:true});
    const setReply=c=>{replyTo=c;chip.hidden=!c;chip.textContent="";if(c){chip.append(h("span",{text:t("rlReplyTo",{name:TA.nm(c.by)})}),h("button",{type:"button",class:"ib",id:"rlReplyX","aria-label":"cancel",onclick:()=>setReply(null)},icon("close",16)));inp.focus()}};
    const send=h("button",{type:"button",class:"sendbtn",id:"rlCmSend","aria-label":"send",onclick:async()=>{const v=inp.value.trim();if(!v||!TA.canWrite())return;inp.value="";
      const d={by:S.myId,ts:Date.now(),text:v.slice(0,300)};if(replyTo){d.parent=replyTo.parent||replyTo.id;d.to=replyTo.by}
      setReply(null);
      try{await S.db.collection("reels/"+r.id+"/comments").doc().set(d)}catch(e){TA.handleErr(e)}}},icon("send",20,2));
    inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();send.click()}});
    let un=null;
    const sh=TU.sheet({title:t("rlComments"),body:h("div",null,listEl,chip,h("div",{class:"rl-cin"},inp,send)),onClose:()=>{un&&un()}});
    const row=c=>h("div",{class:"c"+(c.parent?" rp":""),"data-cid":c.id},TA.av(c.by,c.parent?26:32),h("div",null,h("b",{text:TA.nm(c.by)}),
      h("p",null,c.to&&c.parent?h("span",{class:"to",text:"@"+TA.nm(c.to)+" "}):null,document.createTextNode(c.text||"")),
      h("div",{class:"acts"},TA.canWrite()?h("button",{type:"button","data-reply":c.id,onclick:()=>setReply(c)},t("rlReply")):null,
        (c.by===S.myId||r.by===S.myId)?h("button",{type:"button","data-delc":c.id,onclick:()=>delComment(c)},t("rlDelC")):null)));
    async function delComment(c){
      try{const kids=c.parent?[]:all.filter(x=>x.parent===c.id);
        for(const k of kids)if(k.by===S.myId||r.by===S.myId)await S.db.doc("reels/"+r.id+"/comments/"+k.id).delete();
        await S.db.doc("reels/"+r.id+"/comments/"+c.id).delete()}catch(e){TA.handleErr(e)}}
    un=S.db.collection("reels/"+r.id+"/comments").orderBy("ts","asc").limit(300).onSnapshot(s=>{
      all=s.docs.map(d=>Object.assign({id:d.id},d.data()));
      listEl.textContent="";if(!all.length)listEl.append(h("p",{class:"bg-msg",text:t("rlNoC")}));
      const ids=new Set(all.map(c=>c.id));
      const tops=all.filter(c=>!c.parent||!ids.has(c.parent));
      tops.forEach(c=>{listEl.append(row(c));all.filter(x=>x.parent===c.id).forEach(k=>listEl.append(row(k)))});
      listEl.scrollTop=listEl.scrollHeight})}
  async function delReel(r){
    if(!await TU.confirm({title:t("rlDelAsk"),ok:t("rlDel")}))return;
    try{for(let i=0;i<r.vid.n;i++)await S.db.doc("reels/"+r.id+"/chunks/"+i).delete();await S.db.doc("reels/"+r.id).delete();vcache.delete(r.id);toast(t("rlDeleted"))}catch(e){TA.handleErr(e)}}
  window.__rlCtx={reels:()=>reels,follows:()=>[...follows],active:()=>active&&active.dataset.id};
}
TA.reelsOpen=id=>open(id);
TA.chatExt&&(TA.chatExt.kinds.reel=(m,b)=>{const r=m.reel||{};b.append(h("button",{type:"button",class:"rl-card","data-reel":r.id,onclick:()=>TA.reelsOpen(r.id)},h("span",{class:"rl-card-ic"},icon("reels",22)),h("span",{class:"rl-card-tx"},h("b",{text:t("rlReelBy",{name:TA.nm(r.by)})}),h("small",{text:r.cap||t("rlOpenReel")}))))});
TA.features.register({id:"reels",icon:"reels",titleKey:"fx_reels",descKey:"fx_reelsD",color:"#E11D74",open});
})();

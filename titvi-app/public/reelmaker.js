/* Titvi Reel Creator: build a reel from photos (slideshow) or a video, with filter, text, effect and music; records it in the app and hands it to the reel composer. */
(function(){
"use strict";
if(!window.TA||!TA.reels||!TA.features)return;
const {h,icon,toast}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;
TU.addStrings({
 mr:{rmTitle:"रील क्रिएटर",rmPhotos:"फोटोंमधून रील",rmVideo:"व्हिडिओमधून रील",rmPickP:"1 ते 8 फोटो निवडा",rmSec:"प्रत्येक फोटो: {n} सेक",rmEffect:"इफेक्ट",rmZoom:"झूम",rmFade:"फेड",rmSlide:"स्लाइड",rmFilter:"फिल्टर",rmText:"मजकूर (पर्यायी)",rmMusic:"संगीत",rmNoMusic:"नाही",rmCalm:"शांत सूर",rmUpbeat:"उत्साही सूर",rmFile:"माझी ऑडिओ फाइल",rmCreate:"रील तयार करा",rmMaking:"रील तयार होत आहे… {p}%",rmKeep:"ॲप उघडे ठेवा",rmBig:"रील मोठी झाली, कमी फोटो/वेळ वापरा",rmNone:"आधी फोटो किंवा व्हिडिओ निवडा",rmNoRec:"या डिव्हाइसवर रील बनवणे उपलब्ध नाही",rmPreview:"पूर्वावलोकन",rmN:"{n} फोटो निवडले"},
 hi:{rmTitle:"रील क्रिएटर",rmPhotos:"फोटो से रील",rmVideo:"वीडियो से रील",rmPickP:"1 से 8 फोटो चुनें",rmSec:"हर फोटो: {n} सेकंड",rmEffect:"इफ़ेक्ट",rmZoom:"ज़ूम",rmFade:"फ़ेड",rmSlide:"स्लाइड",rmFilter:"फ़िल्टर",rmText:"टेक्स्ट (वैकल्पिक)",rmMusic:"संगीत",rmNoMusic:"नहीं",rmCalm:"शांत धुन",rmUpbeat:"जोशीली धुन",rmFile:"मेरी ऑडियो फ़ाइल",rmCreate:"रील बनाएँ",rmMaking:"रील बन रही है… {p}%",rmKeep:"ऐप खुला रखें",rmBig:"रील बड़ी हो गई, कम फोटो/समय रखें",rmNone:"पहले फोटो या वीडियो चुनें",rmNoRec:"इस डिवाइस पर रील बनाना उपलब्ध नहीं",rmPreview:"पूर्वावलोकन",rmN:"{n} फोटो चुने"},
 en:{rmTitle:"Reel creator",rmPhotos:"Reel from photos",rmVideo:"Reel from a video",rmPickP:"Pick 1 to 8 photos",rmSec:"Each photo: {n}s",rmEffect:"Effect",rmZoom:"Zoom",rmFade:"Fade",rmSlide:"Slide",rmFilter:"Filter",rmText:"Text (optional)",rmMusic:"Music",rmNoMusic:"None",rmCalm:"Calm tune",rmUpbeat:"Upbeat tune",rmFile:"My audio file",rmCreate:"Create reel",rmMaking:"Making your reel… {p}%",rmKeep:"Keep the app open",rmBig:"Reel is too big, use fewer photos/shorter time",rmNone:"Pick photos or a video first",rmNoRec:"Reel creation isn't available on this device",rmPreview:"Preview",rmN:"{n} photos selected"}});
TU.addCSS(`
.rm-wrap{display:flex;flex-direction:column;gap:12px;padding:12px 14px;overflow-y:auto;flex:1;min-height:0}
.rm-prev{display:grid;place-items:center;background:#120A2B;border-radius:16px;padding:8px}
.rm-prev canvas{height:44vh;aspect-ratio:9/16;border-radius:10px;background:#000}
.rm-wrap h4{margin:4px 0 0;font-size:13px;color:var(--muted);font-weight:600}
.rm-chips{display:flex;gap:8px;flex-wrap:wrap}
.rm-chips button{padding:8px 14px;border-radius:99px;background:var(--tint);border:1.5px solid var(--line);font-weight:500;color:var(--text)}
.rm-chips button.on{background:var(--grad);color:#fff;border-color:transparent}
.rm-prog{height:8px;border-radius:99px;background:var(--line);overflow:hidden}.rm-prog i{display:block;height:100%;width:0;background:var(--grad)}
`,"rm-css");
const FIL={none:"",bw:"grayscale(1)",sepia:"sepia(.85)",warm:"sepia(.35) saturate(1.3) hue-rotate(-12deg)",cool:"saturate(1.1) hue-rotate(18deg)",vivid:"saturate(1.7) contrast(1.1)"};
const FILN={none:"mdNone",bw:"mdBW",sepia:"mdSepia",warm:"mdWarm",cool:"mdCool",vivid:"mdVivid"};
const W=360,H=640;
const loadImg=f=>new Promise((res,rej)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{res(i)};i.onerror=rej;i.src=u});
function cover(x,img,sc,ox){const iw=img.naturalWidth||img.videoWidth,ih=img.naturalHeight||img.videoHeight;const k=Math.max(W/iw,H/ih)*sc;const w=iw*k,hh=ih*k;x.drawImage(img,(W-w)/2+(ox||0),(H-hh)/2,w,hh)}
function open(){
  if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){toast(t("rmNoRec"));return}
  const st={src:null,imgs:[],video:null,sec:3,effect:"zoom",filter:"none",text:"",music:"none",audioFile:null};
  const sc=TA.features.screen({id:"reelMakerScreen",title:t("rmTitle")});
  const cv=h("canvas",{id:"rmCanvas",width:W,height:H});
  const info=h("p",{class:"bg-msg",id:"rmInfo",text:t("rmPickP")});
  const chips=(items,key,fn)=>{const box=h("div",{class:"rm-chips"});const paint=()=>{box.textContent="";items.forEach(([k,l])=>box.append(h("button",{type:"button","data-v":k,class:st[key]===k?"on":"",onclick:()=>{st[key]=k;paint();fn&&fn();render(0)}},l)))};paint();return box};
  const text=h("input",{class:"field",id:"rmText",maxlength:60,placeholder:t("rmText"),oninput:e=>{st.text=e.target.value;render(0)}});
  const prog=h("div",{class:"rm-prog",hidden:true},h("i",{id:"rmProg"}));
  const go=h("button",{type:"button",class:"btn lg",id:"rmCreate",onclick:create},t("rmCreate"));
  const secChips=chips([[2,"2s"],[3,"3s"],[4,"4s"]],"sec",()=>{});
  sc.body.append(h("div",{class:"rm-wrap"},
    h("div",{class:"rm-prev"},cv),info,
    h("div",{class:"rm-chips"},h("button",{type:"button",id:"rmPickPhotos",onclick:pickPhotos},icon("image",18)," ",t("rmPhotos")),h("button",{type:"button",id:"rmPickVideo",onclick:pickVideo},icon("video",18)," ",t("rmVideo"))),
    h("h4",{text:t("rmSec",{n:""}).replace(/\s*:?\s*$/,"")}),secChips,
    h("h4",{text:t("rmEffect")}),chips([["zoom",t("rmZoom")],["fade",t("rmFade")],["slide",t("rmSlide")]],"effect"),
    h("h4",{text:t("rmFilter")}),chips(Object.keys(FIL).map(k=>[k,t(FILN[k])]),"filter"),
    h("h4",{text:t("rmText")}),text,
    h("h4",{text:t("rmMusic")}),chips([["none",t("rmNoMusic")],["calm",t("rmCalm")],["upbeat",t("rmUpbeat")],["file",t("rmFile")]],"music",async()=>{if(st.music==="file"){const f=await TU.pickFile("audio/*");if(f)st.audioFile=f;else{st.music="none"}}}),
    prog,go));
  async function pickPhotos(){
    const f=await new Promise(res=>{const i=h("input",{type:"file",accept:"image/*",multiple:true,hidden:true});i.addEventListener("change",()=>{res([...i.files]);i.remove()});i.addEventListener("cancel",()=>{res(null);i.remove()});document.body.append(i);i.click()});
    if(!f||!f.length)return;st.imgs=[];for(const x of f.slice(0,8))try{st.imgs.push(await loadImg(x))}catch(e){}
    st.src="photos";st.video=null;info.textContent=t("rmN",{n:st.imgs.length});render(0)}
  async function pickVideo(){
    const f=await TU.pickFile("video/*");if(!f)return;
    const v=document.createElement("video");v.src=URL.createObjectURL(f);v.playsInline=true;v.muted=true;v.preload="auto";v.crossOrigin="anonymous";
    await new Promise((res,rej)=>{v.onloadeddata=res;v.onerror=rej;setTimeout(rej,8000)}).catch(()=>{});
    if(!v.videoWidth){toast(t("err"));return}
    st.video=v;st.src="video";st.imgs=[];info.textContent=Math.round(Math.min(30,v.duration))+"s";render(0)}
  const total=()=>st.src==="video"?Math.min(30,st.video.duration||10):Math.min(30,st.imgs.length*st.sec);
  function render(time){
    const x=cv.getContext("2d");x.fillStyle="#000";x.fillRect(0,0,W,H);
    if(st.src==="photos"&&st.imgs.length){
      const d=st.sec,i=Math.min(st.imgs.length-1,Math.floor(time/d)),p=Math.min(1,(time-i*d)/d);
      x.filter=FIL[st.filter]||"none";
      const zoom=st.effect==="zoom"?1+.14*p:1.02,slide=st.effect==="slide"?(1-Math.min(1,p*4))*W:0;
      if(st.effect==="fade"){x.globalAlpha=Math.min(1,p*5)}
      if(st.effect==="fade"&&i>0){cover(x,st.imgs[i-1],1.02,0);x.globalAlpha=Math.min(1,p*5)}
      cover(x,st.imgs[i],zoom,slide);x.globalAlpha=1;x.filter="none"}
    else if(st.src==="video"&&st.video){x.filter=FIL[st.filter]||"none";cover(x,st.video,1,0);x.filter="none"}
    if(st.text.trim()){x.font="700 30px sans-serif";x.textAlign="center";x.textBaseline="middle";x.lineWidth=6;x.strokeStyle="#000";x.fillStyle="#fff";const s=st.text.trim();x.strokeText(s,W/2,H*.82,W-30);x.fillText(s,W/2,H*.82,W-30)}}
  render(0);
  /* ---- audio ---- */
  function makeAudio(ac,dest,dur){
    const nodes=[];
    if(st.music==="file"&&st.audioFile){const a=new Audio(URL.createObjectURL(st.audioFile));a.loop=true;const src=ac.createMediaElementSource(a);src.connect(dest);a.play().catch(()=>{});nodes.push(()=>a.pause());return nodes}
    if(st.music==="calm"||st.music==="upbeat"){
      const scale=st.music==="calm"?[261.6,293.7,329.6,392,440,392,329.6,293.7]:[329.6,392,440,523.3,440,392,329.6,392,523.3,587.3,523.3,440];
      const step=st.music==="calm"?.6:.28,g=ac.createGain();g.gain.value=.18;g.connect(dest);
      for(let t0=0,i=0;t0<dur;t0+=step,i++){const o=ac.createOscillator(),e=ac.createGain();o.type=st.music==="calm"?"sine":"triangle";o.frequency.value=scale[i%scale.length];
        e.gain.setValueAtTime(0,ac.currentTime+t0);e.gain.linearRampToValueAtTime(.9,ac.currentTime+t0+.04);e.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t0+step*.95);o.connect(e);e.connect(g);o.start(ac.currentTime+t0);o.stop(ac.currentTime+t0+step)}}
    return nodes}
  /* ---- record ---- */
  async function create(){
    if(!st.src){toast(t("rmNone"));return}
    const dur=total();go.disabled=true;prog.hidden=false;
    const stream=cv.captureStream(24);let ac=null,cleanup=[];
    try{
      ac=new (window.AudioContext||window.webkitAudioContext)();const dest=ac.createMediaStreamDestination();
      cleanup=makeAudio(ac,dest,dur);
      if(st.src==="video"){try{const vs=st.video.captureStream?st.video.captureStream():null;if(vs&&vs.getAudioTracks().length&&st.music==="none"){const s=ac.createMediaStreamSource(new MediaStream([vs.getAudioTracks()[0]]));s.connect(dest)}}catch(e){}}
      dest.stream.getAudioTracks().forEach(tr=>stream.addTrack(tr))}catch(e){}
    const mt=["video/webm;codecs=vp8,opus","video/webm;codecs=vp9,opus","video/webm"].find(m=>MediaRecorder.isTypeSupported(m))||"";
    const bps=dur>20?550000:800000;
    const rec=new MediaRecorder(stream,{mimeType:mt||undefined,videoBitsPerSecond:bps,audioBitsPerSecond:64000}),chunks=[];
    rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    const done=new Promise(res=>rec.onstop=res);
    rec.start(500);const t0=performance.now();
    if(st.src==="video"){st.video.currentTime=0;st.video.muted=st.music!=="none"?true:false;st.video.volume=0;try{await st.video.play()}catch(e){}}
    await new Promise(res=>{const tick=()=>{const el=(performance.now()-t0)/1000;render(el);document.getElementById("rmProg")&&(document.getElementById("rmProg").style.width=Math.min(100,el/dur*100)+"%");info.textContent=t("rmMaking",{p:Math.min(100,Math.round(el/dur*100))})+" · "+t("rmKeep");
      if(el>=dur||(st.src==="video"&&st.video.ended)){res()}else requestAnimationFrame(tick)};tick()});
    rec.stop();await done;cleanup.forEach(f=>f());try{st.video&&st.video.pause()}catch(e){}try{ac&&ac.close()}catch(e){}stream.getTracks().forEach(x=>x.stop());
    const blob=new Blob(chunks,{type:"video/webm"});go.disabled=false;prog.hidden=true;info.textContent="";
    if(!blob.size||blob.size>S.B.limits.vidBytes*1.25){toast(t("rmBig"));return}
    sc.close();TA.reels.compose(blob)}
  window.__rm={st,render,create,total};
}
TA.reelMaker={open};
TA.features.register({id:"reelmaker",menu:false,icon:"reels",titleKey:"rmTitle",descKey:"rmTitle",color:"#E11D74",strip:false,open});
})();

/* Titvi Music Sharing: send a song (file or 25s preview clip) or a music link in chat, with an inline player. */
(function(){
"use strict";
if(!window.TA||!TA.chatExt)return;
const {h,icon,toast,actionSheet,sheet}=TU;const t=(k,v)=>TI.t(k,v);
const budget=()=>Math.floor((((TA.S.B&&TA.S.B.limits&&TA.S.B.limits.docChars)||190000)-4000)*0.72);/* bytes that fit one message doc */
TU.addStrings({
 mr:{muShare:"संगीत शेअर करा",muFile:"गाण्याची फाईल",muLink:"गाण्याची लिंक",muTitle:"गाण्याचे नाव",muUrl:"लिंक (YouTube, Spotify…)",muSend:"पाठवा",muClip:"फाईल मोठी आहे; पहिले 25 सेकंद पाठवले",muBadAud:"ही ऑडिओ फाईल वाचता आली नाही",muOpen:"उघडा",muNote:"संगीत",muBadUrl:"वैध https लिंक टाका",muWorking:"तयार करत आहे…"},
 hi:{muShare:"संगीत शेयर करें",muFile:"गाने की फ़ाइल",muLink:"गाने का लिंक",muTitle:"गाने का नाम",muUrl:"लिंक (YouTube, Spotify…)",muSend:"भेजें",muClip:"फ़ाइल बड़ी है; पहले 25 सेकंड भेजे गए",muBadAud:"यह ऑडियो फ़ाइल पढ़ी नहीं जा सकी",muOpen:"खोलें",muNote:"संगीत",muBadUrl:"वैध https लिंक डालें",muWorking:"तैयार हो रहा है…"},
 en:{muShare:"Share music",muFile:"Song file",muLink:"Song link",muTitle:"Song title",muUrl:"Link (YouTube, Spotify…)",muSend:"Send",muClip:"File was large; sent the first seconds",muBadAud:"Couldn't read that audio file",muOpen:"Open",muNote:"Music",muBadUrl:"Enter a valid https link",muWorking:"Preparing…"}});
TU.addIcons({link:'<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',music:'<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>'});
TU.addCSS(`.mu-card{display:flex;align-items:center;gap:10px;min-width:210px;max-width:260px}
.mu-art{width:46px;height:46px;border-radius:12px;background:var(--grad);color:#fff;display:grid;place-items:center;flex:none}
.mu-card .mu-t{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}
.mu-card .mu-bar{height:4px;border-radius:4px;background:rgba(124,58,237,.2);margin-top:6px;overflow:hidden}
.mu-card .mu-bar i{display:block;height:100%;width:0;background:var(--accent,#7c3aed)}
.mu-card button.mu-p{width:38px;height:38px;border-radius:50%;background:var(--accent,#7c3aed);color:#fff;display:grid;place-items:center;flex:none}
.mu-link{color:var(--accent,#7c3aed);font-size:12px;text-decoration:underline;display:block;margin-top:2px}`,"mu-css");
const clean=s=>(s||"").replace(/\.[a-z0-9]{2,4}$/i,"").replace(/[_]+/g," ").trim().slice(0,60);
/* decode a long file and make a mono 11 kHz 16-bit WAV of the first 25 s */
async function clipWav(file){const bud=budget();
  const AC=window.AudioContext||window.webkitAudioContext;const ctx=new AC();
  let buf;try{buf=await ctx.decodeAudioData(await file.arrayBuffer())}finally{try{ctx.close()}catch(e){}}
  const rate=11025,secs=Math.max(3,Math.min(25,buf.duration,Math.floor(bud/(rate*2)))),n=Math.floor(secs*rate);
  const off=new OfflineAudioContext(1,n,rate);const src=off.createBufferSource();src.buffer=buf;src.connect(off.destination);src.start(0);
  const out=(await off.startRendering()).getChannelData(0);
  const ab=new ArrayBuffer(44+n*2),v=new DataView(ab);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  w(0,"RIFF");v.setUint32(4,36+n*2,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++){const s=Math.max(-1,Math.min(1,out[i]));v.setInt16(44+i*2,s<0?s*0x8000:s*0x7fff,true)}
  return {blob:new Blob([ab],{type:"audio/wav"}),dur:Math.round(secs)}}
async function sendFile(file,title){
  let blob=file,dur=0,clipped=false;
  try{
    if(file.size>budget()){toast(t("muWorking"));const c=await clipWav(file);blob=c.blob;dur=c.dur;clipped=true}
    else{dur=await new Promise(r=>{const a=new Audio(URL.createObjectURL(file));a.onloadedmetadata=()=>r(isFinite(a.duration)?Math.round(a.duration):0);a.onerror=()=>r(-1)});if(dur<0){toast(t("muBadAud"));return}}
  }catch(e){toast(t("muBadAud"));return}
  const data=await TU.blobToData(blob);
  TA.chatSend({kind:"music",text:"🎵 "+title,title,aud:data,dur,clip:clipped});
  if(clipped)toast(t("muClip"))}
function sendLink(title,url){
  if(!/^https:\/\/[^\s]+$/i.test(url)){toast(t("muBadUrl"));return false}
  TA.chatSend({kind:"music",text:"🎵 "+title+" "+url,title:title||url,url});return true}
function openShare(){
  actionSheet(t("muShare"),[
   {icon:"music",label:t("muFile"),fn:async()=>{const f=await TU.pickFile("audio/*");if(f)sendFile(f,clean(f.name)||t("muNote"))}},
   {icon:"link",label:t("muLink"),fn:()=>{
     const ti=h("input",{class:"field",id:"muTitle",maxlength:80,placeholder:t("muTitle")}),ur=h("input",{class:"field",id:"muUrl",maxlength:300,placeholder:t("muUrl"),inputmode:"url"});
     const sh=sheet({title:t("muLink"),body:h("div",{style:"display:flex;flex-direction:column;gap:10px"},ti,ur,h("button",{type:"button",class:"btn lg",id:"muSendLink",onclick:()=>{if(sendLink(ti.value.trim(),ur.value.trim()))sh.close()}},t("muSend")))})}}])}
function renderMusic(m,b){
  const btn=h("button",{type:"button",class:"mu-p","aria-label":"play"},icon("play",18));const bar=h("i");
  let a=null;
  const setIc=p=>{btn.textContent="";btn.append(icon(p?"pause":"play",18))};
  if(m.aud){btn.onclick=()=>{
    if(!a){const bl=TU.dataToBlob(m.aud);if(!bl){toast(t("err"));return}a=new Audio(URL.createObjectURL(bl));
      a.ontimeupdate=()=>{const d=a.duration&&isFinite(a.duration)?a.duration:(m.dur||1);bar.style.width=Math.min(100,a.currentTime/d*100)+"%"};a.onended=()=>{setIc(false);bar.style.width="0"}}
    if(a.paused){a.play().catch(()=>toast(t("err")));setIc(true)}else{a.pause();setIc(false)}}}
  else{btn.onclick=()=>{try{window.open(m.url,"_blank","noopener")}catch(e){}};btn.textContent="";btn.append(icon("link",18))}
  const info=h("div",{style:"flex:1;min-width:0"},h("div",{class:"mu-t",text:m.title||t("muNote")}),
    m.aud?h("div",{class:"mu-bar"},bar):h("a",{class:"mu-link",href:m.url,target:"_blank",rel:"noopener noreferrer",text:t("muOpen")}));
  if(m.aud&&m.clip)info.append(h("small",{style:"opacity:.7",text:(m.dur||25)+"s"}));
  b.append(h("div",{class:"mu-card"},h("span",{class:"mu-art"},icon("music",22)),info,btn))}
TA.chatExt.attachItems.push(()=>({icon:"music",label:t("muShare"),fn:openShare}));
TA.chatExt.kinds.music=renderMusic;
window.__music={sendFile,sendLink,clipWav};
})();

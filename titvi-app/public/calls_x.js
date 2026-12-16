/* Titvi call extras: screen sharing, live call captions, voice noise reduction (calls + voice notes). */
(function(){
"use strict";
if(!window.TA||!window.TitviCalls)return;
const {h,icon,toast}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;const TC=window.TitviCalls;
const LS={get(k,d){try{const v=localStorage.getItem("titvi.cx."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.cx."+k,JSON.stringify(v))}catch(e){}}};
TU.addStrings({
 mr:{cxShare:"स्क्रीन शेअर",cxStopShare:"शेअर थांबवा",cxCC:"कॅप्शन्स",cxCCoff:"कॅप्शन्स बंद",cxNR:"नॉइज कमी",cxNRoff:"नॉइज चालू",cxNoShare:"या डिव्हाइसवर स्क्रीन शेअर उपलब्ध नाही",cxNeedVideo:"स्क्रीन शेअरसाठी व्हिडिओ कॉल सुरू करा",cxShareOn:"स्क्रीन शेअर चालू",cxShareOff:"स्क्रीन शेअर बंद",cxNoSR:"या डिव्हाइसवर कॅप्शन्स उपलब्ध नाहीत",cxCCon:"कॅप्शन्स चालू",cxNRon:"नॉइज कमी करणे चालू",cxNRo:"नॉइज कमी करणे बंद",cxPage:"कॉल आणि आवाज साधने",cxNRdesc:"कॉल आणि व्हॉइस मेसेजमधील पार्श्वआवाज कमी करा",cxCCdesc:"कॉलमध्ये बोललेल्या शब्दांचे लाईव्ह कॅप्शन्स (दोन्ही बाजूंना)",cxCCnote:"कॅप्शन्स प्रत्येकाचा स्वतःचा बोललेला आवाज ओळखून दुसऱ्याला दाखवतात. Chrome/Android मध्ये मायक्रोफोन शेअर करताना काही फोनवर चालत नाही."},
 hi:{cxShare:"स्क्रीन शेयर",cxStopShare:"शेयर रोकें",cxCC:"कैप्शन",cxCCoff:"कैप्शन बंद",cxNR:"शोर कम",cxNRoff:"शोर चालू",cxNoShare:"इस डिवाइस पर स्क्रीन शेयर उपलब्ध नहीं",cxNeedVideo:"स्क्रीन शेयर के लिए वीडियो कॉल शुरू करें",cxShareOn:"स्क्रीन शेयर चालू",cxShareOff:"स्क्रीन शेयर बंद",cxNoSR:"इस डिवाइस पर कैप्शन उपलब्ध नहीं",cxCCon:"कैप्शन चालू",cxNRon:"शोर कम करना चालू",cxNRo:"शोर कम करना बंद",cxPage:"कॉल और आवाज़ टूल्स",cxNRdesc:"कॉल और वॉइस मैसेज में पृष्ठभूमि का शोर कम करें",cxCCdesc:"कॉल में बोले गए शब्दों के लाइव कैप्शन (दोनों तरफ)",cxCCnote:"कैप्शन हर व्यक्ति की अपनी आवाज़ पहचानकर दूसरे को दिखाते हैं। कुछ फ़ोन पर कॉल के दौरान माइक साझा होने से काम नहीं करता।"},
 en:{cxShare:"Share screen",cxStopShare:"Stop sharing",cxCC:"Captions",cxCCoff:"Captions off",cxNR:"Noise cut",cxNRoff:"Noise on",cxNoShare:"Screen sharing isn't available on this device",cxNeedVideo:"Start a video call to share your screen",cxShareOn:"Screen sharing on",cxShareOff:"Screen sharing off",cxNoSR:"Captions aren't available on this device",cxCCon:"Captions on",cxNRon:"Noise reduction on",cxNRo:"Noise reduction off",cxPage:"Call & voice tools",cxNRdesc:"Reduce background noise in calls and voice messages",cxCCdesc:"Live captions of what is spoken in a call (for both sides)",cxCCnote:"Each person's own speech is recognised and shown to the other. On some phones this can't run while the call uses the microphone."}});
TU.addIcons({cc:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 10.2a2.2 2.2 0 100 3.6M16.5 10.2a2.2 2.2 0 100 3.6"/>',screen:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9 10l3-3 3 3M12 7v6"/>',wave:'<path d="M4 12h2M8 8v8M12 5v14M16 8v8M20 12h-2"/>'});
TU.addCSS(`
.cx-cc{position:absolute;left:12px;right:12px;bottom:150px;z-index:6;display:flex;flex-direction:column;gap:4px;pointer-events:none}
.cx-cc div{align-self:center;max-width:92%;padding:6px 12px;border-radius:12px;background:rgba(10,5,30,.72);color:#fff;font-size:15px;line-height:1.35;text-align:center}
.cx-cc .me{background:rgba(124,58,237,.78)}
.cx-ban{position:absolute;top:calc(10px + var(--sat));left:50%;transform:translateX(-50%);z-index:7;background:#E11D48;color:#fff;border-radius:99px;padding:5px 14px;font-size:13px;font-weight:600}
`,"cx-css");
/* ---------- noise reduction ---------- */
TA.audioConstraints=()=>LS.get("nr",true)?{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}:{echoCancellation:true,noiseSuppression:false,autoGainControl:false};
async function applyNR(c){
  if(!c||!c.local)return;
  for(const tr of c.local.getAudioTracks()){try{await tr.applyConstraints(TA.audioConstraints())}catch(e){}}}
/* ---------- screen share ---------- */
async function startShare(c){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia){toast(t("cxNoShare"));return}
  const sender=c.pc&&c.pc.getSenders().find(s=>s.track&&s.track.kind==="video");
  if(!sender){toast(t("cxNeedVideo"));return}
  let ds;try{ds=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:15},audio:false})}catch(e){return}
  const tr=ds.getVideoTracks()[0];if(!tr)return;
  c.sharing={tr,old:sender.track,sender};
  await sender.replaceTrack(tr);tr.onended=()=>stopShare(c);
  toast(t("cxShareOn"));banner(true);TC.repaint()}
async function stopShare(c){
  const sh=c&&c.sharing;if(!sh)return;c.sharing=null;
  try{sh.tr.onended=null;sh.tr.stop()}catch(e){}
  try{if(sh.old&&sh.old.readyState==="live")await sh.sender.replaceTrack(sh.old)}catch(e){}
  toast(t("cxShareOff"));banner(false);TC.repaint()}
function banner(on){const el=document.getElementById("callScreen");if(!el)return;let b=el.querySelector(".cx-ban");if(on&&!b){el.append(h("div",{class:"cx-ban",id:"cxBan"},t("cxShareOn")))}else if(!on&&b)b.remove()}
/* ---------- live captions ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let cc={on:false,sr:null,unsub:null,callId:null,box:null,last:0};
function ensureBox(){const el=document.getElementById("callScreen");if(!el)return null;let b=el.querySelector(".cx-cc");if(!b){b=h("div",{class:"cx-cc",id:"cxCC"});el.append(b)}return b}
function line(text,mine){const b=ensureBox();if(!b)return;const key=mine?"me":"peer";let d=b.querySelector("."+key);if(!d){d=h("div",{class:key==="me"?"me":"peer"});b.append(d)}d.textContent=text;clearTimeout(d._t);d._t=setTimeout(()=>d.remove(),5000)}
function startCC(c){
  if(!SR){toast(t("cxNoSR"));return}
  cc.on=true;cc.callId=c.id;LS.set("cc",true);
  const rec=new SR();rec.lang={mr:"mr-IN",hi:"hi-IN",en:"en-IN"}[TI.lang||"mr"];rec.continuous=true;rec.interimResults=true;
  rec.onresult=e=>{let s="";for(let i=e.resultIndex;i<e.results.length;i++)s+=e.results[i][0].transcript;s=s.trim();if(!s)return;line(s,true);
    const now=Date.now();if(now-cc.last>700||e.results[e.results.length-1].isFinal){cc.last=now;S.db.doc("calls/"+c.id+"/caps/"+S.myId).set({text:s.slice(0,300),ts:now}).catch(()=>{})}};
  rec.onend=()=>{if(cc.on&&cc.sr===rec){try{rec.start()}catch(e){}}};rec.onerror=()=>{};
  cc.sr=rec;try{rec.start()}catch(e){}
  cc.unsub=S.db.collection("calls/"+c.id+"/caps").limit(4).onSnapshot(s=>{s.docs.forEach(d=>{if(d.id!==S.myId){const v=d.data();if(Date.now()-(v.ts||0)<8000)line(v.text,false)}})});
  toast(t("cxCCon"))}
function stopCC(){cc.on=false;LS.set("cc",false);try{cc.sr&&cc.sr.stop()}catch(e){}cc.sr=null;try{cc.unsub&&cc.unsub()}catch(e){}cc.unsub=null;const b=document.querySelector(".cx-cc");b&&b.remove()}
setInterval(()=>{const c=TC.current();if(!c&&(cc.on||cc.sr)){stopCC()}if(c&&c.state==="active"&&LS.get("cc",false)&&!cc.on&&cc.callId!==c.id){startCC(c)}},1500);
/* ---------- call buttons ---------- */
TA.callExt=TA.callExt||[];
TA.callExt.push((c,ctrl,btn,video)=>{
  if(c.state!=="active")return;
  const repaint=()=>{try{TC.repaint()}catch(e){}};
  TA.callRepaint=repaint;
  const before=ctrl.querySelector("#hangupBtn");
  const add=b=>ctrl.insertBefore(b,before);
  if(video)add(btn("screen",c.sharing?t("cxStopShare"):t("cxShare"),()=>{c.sharing?stopShare(c).then(repaint):startShare(c)},"","shareBtn",!!c.sharing));
  add(btn("cc",cc.on?t("cxCCoff"):t("cxCC"),()=>{if(cc.on){stopCC()}else startCC(c);repaint()},"","ccBtn",cc.on));
  add(btn("wave",LS.get("nr",true)?t("cxNR"):t("cxNRoff"),async()=>{LS.set("nr",!LS.get("nr",true));await applyNR(c);toast(LS.get("nr",true)?t("cxNRon"):t("cxNRo"));repaint()},"","nrBtn",LS.get("nr",true)))});
/* ---------- settings page ---------- */
function open(){
  const sw=(k,def,fn)=>{const b=h("button",{type:"button",class:"sf-sw"+(LS.get(k,def)?" on":""),role:"switch",id:"cx_"+k,onclick:()=>{const v=!LS.get(k,def);LS.set(k,v);b.classList.toggle("on",v);fn&&fn(v)}},h("i"));return b};
  const row=(title,sub,b)=>h("div",{class:"sf-row"},h("div",{style:"flex:1"},h("b",{text:title}),h("div",{class:"sf-note",style:"padding:2px 0 0",text:sub})),b);
  const sc=TA.features.screen({id:"callsxScreen",title:t("cxPage")});sc.body.style.overflowY="auto";
  sc.body.append(h("div",{style:"padding:8px 14px"},row(t("cxNR"),t("cxNRdesc"),sw("nr",true)),row(t("cxCC"),t("cxCCdesc"),sw("cc",false)),h("p",{class:"sf-note",text:t("cxCCnote")})))}
TA.features.register({id:"callsx",menu:false,icon:"wave",titleKey:"cxPage",descKey:"cxPage",color:"#0369A1",strip:false,open});
window.__cx={startShare,stopShare,startCC,stopCC,state:()=>cc};
})();

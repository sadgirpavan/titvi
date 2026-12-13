/* Titvi safety: Hidden chats (own PIN), Screenshot alerts, Two-step verification, Spam & scam protection.
   NOTE: all of this is enforced by the client app (there is no server). It protects against casual access, not against a determined attacker. */
(function(){
"use strict";
if(!window.TA||!TA.chatExt)return;
const {h,icon,toast,actionSheet,sheet}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;const X=TA.chatExt;
const LS={get(k,d){try{const v=localStorage.getItem("titvi.sf."+(S.myId||"")+"."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.sf."+(S.myId||"")+"."+k,JSON.stringify(v))}catch(e){}}};
TU.addStrings({
 mr:{sfTitle:"प्रगत सुरक्षा",sfHidden:"लपवलेले चॅट",sfHideChat:"हे चॅट लपवा",sfUnhide:"चॅट पुन्हा दाखवा",sfSetPin:"लपवलेल्या चॅटसाठी PIN ठरवा",sfPinSub:"4 अंकी PIN",sfConfirm:"PIN पुन्हा टाका",sfNoMatch:"PIN जुळला नाही",sfWrong:"चुकीचा PIN",sfEnter:"PIN टाका",sfHiddenNone:"लपवलेले चॅट नाहीत",sfHiddenDone:"चॅट लपवले. 'लपवलेले चॅट' मधून उघडा.",sfOpen:"उघडा",sfChangePin:"PIN बदला",sfUnlocked:"दाखवले",
  sfShot:"स्क्रीनशॉट सूचना",sfShotSub:"कोणी स्क्रीनशॉट घेतल्यास चॅटमध्ये सूचना दाखवा",sys_screenshot:"{a} ने स्क्रीनशॉट घेतला",sfShotNote:"स्क्रीनशॉट ओळखणे फक्त Android ॲपमध्ये (native प्लगइनसह) आणि डेस्कटॉप PrintScreen वर चालते; वेब/iOS वर नाही.",
  sf2sv:"टू-स्टेप व्हेरिफिकेशन",sf2svSub:"नवीन डिव्हाइसवर लॉगिन करताना 6 अंकी PIN",sf2svOn:"चालू",sf2svOff:"बंद",sf2svSet:"6 अंकी PIN ठरवा",sf2svEnter:"टू-स्टेप PIN टाका",sf2svWrong:"चुकीचा PIN. पुन्हा प्रयत्न करा.",sf2svOK:"टू-स्टेप व्हेरिफिकेशन चालू केले",sf2svOffDone:"टू-स्टेप व्हेरिफिकेशन बंद केले",sf2svNote:"PIN विसरल्यास रीसेट करता येत नाही (सर्व्हर नाही) — लक्षात ठेवा.",sf2svSign:"PIN बरोबर नाही? साइन आउट करा",
  sfScam:"स्पॅम आणि स्कॅम संरक्षण",sfScamSub:"संशयास्पद संदेशांवर इशारा दाखवा",sfWarn:"⚠ संभाव्य स्कॅम/स्पॅम",sfWhy:"कारण: {r}",sfReport:"ब्लॉक करा",sfSafe:"सुरक्षित आहे",sfR_otp:"OTP/पासवर्ड मागितला",sfR_money:"पैसे मागणे/बक्षीस",sfR_link:"संशयास्पद लिंक",sfR_apk:"APK फाइल",sfR_flood:"खूप जलद संदेश",sfR_kyc:"बँक/KYC धमकी",sfBlockAsk:"{n} ला ब्लॉक करायचे?",sfProtect:"संरक्षण"},
 hi:{sfTitle:"उन्नत सुरक्षा",sfHidden:"छिपी चैट",sfHideChat:"यह चैट छिपाएँ",sfUnhide:"चैट फिर दिखाएँ",sfSetPin:"छिपी चैट के लिए PIN बनाएँ",sfPinSub:"4 अंकों का PIN",sfConfirm:"PIN दोबारा डालें",sfNoMatch:"PIN मेल नहीं खाया",sfWrong:"गलत PIN",sfEnter:"PIN डालें",sfHiddenNone:"कोई छिपी चैट नहीं",sfHiddenDone:"चैट छिपा दी। 'छिपी चैट' से खोलें।",sfOpen:"खोलें",sfChangePin:"PIN बदलें",sfUnlocked:"दिखाई गई",
  sfShot:"स्क्रीनशॉट सूचना",sfShotSub:"कोई स्क्रीनशॉट ले तो चैट में सूचना दिखाएँ",sys_screenshot:"{a} ने स्क्रीनशॉट लिया",sfShotNote:"स्क्रीनशॉट पहचान केवल Android ऐप (नेटिव प्लगइन के साथ) और डेस्कटॉप PrintScreen पर चलती है; वेब/iOS पर नहीं।",
  sf2sv:"टू-स्टेप वेरिफिकेशन",sf2svSub:"नए डिवाइस पर लॉगिन के लिए 6 अंकों का PIN",sf2svOn:"चालू",sf2svOff:"बंद",sf2svSet:"6 अंकों का PIN बनाएँ",sf2svEnter:"टू-स्टेप PIN डालें",sf2svWrong:"गलत PIN। फिर कोशिश करें।",sf2svOK:"टू-स्टेप वेरिफिकेशन चालू",sf2svOffDone:"टू-स्टेप वेरिफिकेशन बंद",sf2svNote:"PIN भूलने पर रीसेट नहीं हो सकता (सर्वर नहीं) — याद रखें।",sf2svSign:"PIN याद नहीं? साइन आउट करें",
  sfScam:"स्पैम और स्कैम सुरक्षा",sfScamSub:"संदिग्ध संदेशों पर चेतावनी दिखाएँ",sfWarn:"⚠ संभावित स्कैम/स्पैम",sfWhy:"कारण: {r}",sfReport:"ब्लॉक करें",sfSafe:"सुरक्षित है",sfR_otp:"OTP/पासवर्ड माँगा गया",sfR_money:"पैसे माँगना/इनाम",sfR_link:"संदिग्ध लिंक",sfR_apk:"APK फ़ाइल",sfR_flood:"बहुत तेज़ संदेश",sfR_kyc:"बैंक/KYC धमकी",sfBlockAsk:"{n} को ब्लॉक करें?",sfProtect:"सुरक्षा"},
 en:{sfTitle:"Advanced security",sfHidden:"Hidden chats",sfHideChat:"Hide this chat",sfUnhide:"Unhide chat",sfSetPin:"Set a PIN for hidden chats",sfPinSub:"4-digit PIN",sfConfirm:"Re-enter the PIN",sfNoMatch:"PINs don't match",sfWrong:"Wrong PIN",sfEnter:"Enter PIN",sfHiddenNone:"No hidden chats",sfHiddenDone:"Chat hidden. Open it from 'Hidden chats'.",sfOpen:"Open",sfChangePin:"Change PIN",sfUnlocked:"Unhidden",
  sfShot:"Screenshot alerts",sfShotSub:"Show a notice in the chat when someone takes a screenshot",sys_screenshot:"{a} took a screenshot",sfShotNote:"Screenshot detection works only in the Android app (with the native plugin) and on desktop PrintScreen; not on web/iOS.",
  sf2sv:"Two-step verification",sf2svSub:"6-digit PIN when signing in on a new device",sf2svOn:"On",sf2svOff:"Off",sf2svSet:"Set a 6-digit PIN",sf2svEnter:"Enter your two-step PIN",sf2svWrong:"Wrong PIN. Try again.",sf2svOK:"Two-step verification is on",sf2svOffDone:"Two-step verification is off",sf2svNote:"A forgotten PIN can't be reset (there is no server) — remember it.",sf2svSign:"Forgot PIN? Sign out",
  sfScam:"Spam & scam protection",sfScamSub:"Warn about suspicious messages",sfWarn:"⚠ Possible scam/spam",sfWhy:"Reason: {r}",sfReport:"Block",sfSafe:"Looks safe",sfR_otp:"asks for OTP/password",sfR_money:"asks for money / prize",sfR_link:"suspicious link",sfR_apk:"APK file",sfR_flood:"messages too fast",sfR_kyc:"bank/KYC threat",sfBlockAsk:"Block {n}?",sfProtect:"Protection"}});
TU.addIcons({shield:'<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',eyeoff:'<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM4 4l16 16"/>'});
TU.addCSS(`
.sf-warn{margin:6px 0 2px;padding:8px 10px;border-radius:10px;background:rgba(245,158,11,.18);border:1px solid rgba(245,158,11,.5);font-size:12.5px;line-height:1.35;color:inherit}
.sf-warn b{display:block}.sf-warn .a{display:flex;gap:10px;margin-top:6px}.sf-warn button{font-weight:600;background:none;color:#B45309;font-size:12.5px;text-decoration:underline}
.sf-pin{display:flex;flex-direction:column;gap:10px;align-items:center;padding:8px 0}
.sf-pin input{font-size:28px;letter-spacing:.5em;text-align:center;width:11em;padding:10px;border-radius:14px;border:2px solid var(--line);background:var(--bg);color:var(--text)}
.sf-pin .err{color:var(--danger);min-height:18px;font-size:13px}
.sf-gate{position:fixed;inset:0;z-index:99999;background:var(--bg);display:grid;place-items:center;padding:24px}
.sf-row{display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid var(--line);justify-content:space-between}
.sf-sw{width:48px;height:28px;border-radius:99px;background:var(--line);position:relative;flex:none}.sf-sw i{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:left .15s;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.sf-sw.on{background:var(--accent)}.sf-sw.on i{left:23px}
.sf-note{font-size:12.5px;color:var(--muted);padding:8px 4px}
`,"sf-css");
/* ---------- hashing / pin dialog ---------- */
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function hashPin(pin,salt){
  try{const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(pin),"PBKDF2",false,["deriveBits"]);
    return hex(await crypto.subtle.deriveBits({name:"PBKDF2",salt:new TextEncoder().encode(salt),iterations:60000,hash:"SHA-256"},k,256))}
  catch(e){let x=5381;const s=salt+pin;for(let r=0;r<2000;r++)for(let i=0;i<s.length;i++)x=((x<<5)+x+s.charCodeAt(i))|0;return "f"+x}}
const rsalt=()=>hex(crypto.getRandomValues(new Uint8Array(12)));
/* modal pin entry. opts:{title,sub,len,verify(pin)->true|string error,cancelable,gate} → resolves pin or null */
function askPin(o){
  return new Promise(res=>{
    const len=o.len||4,err=h("div",{class:"err",id:"sfErr"}),inp=h("input",{type:"password",inputmode:"numeric",autocomplete:"off",maxlength:len,id:"sfPin","aria-label":o.title,placeholder:"•".repeat(len)});
    let done=false;const fin=v=>{if(done)return;done=true;if(o.gate)box.remove();else sh.close();res(v)};
    const box=h("div",{class:o.gate?"sf-gate":""},h("div",{class:"sf-pin"},icon("shield",34),h("h3",{text:o.title}),o.sub?h("p",{class:"sf-note",text:o.sub}):null,inp,err,
      h("button",{type:"button",class:"btn lg",id:"sfOk",onclick:submit},t("ok")),o.extra||null));
    async function submit(){const v=inp.value.trim();if(v.length!==len||!/^\d+$/.test(v)){err.textContent=o.sub||"";return}
      if(o.verify){const r=await o.verify(v);if(r!==true){err.textContent=r||t("sfWrong");inp.value="";return}}fin(v)}
    inp.addEventListener("keydown",e=>{if(e.key==="Enter")submit()});
    let sh=null;if(o.gate)document.body.append(box);else sh=sheet({title:false,body:box,onClose:()=>{if(!done){done=true;res(null)}}});
    setTimeout(()=>inp.focus(),250)})}
/* ---------- hidden chats ---------- */
const hidden=()=>LS.get("hidden",[]);
let unlockedUntil=0;
TA.hideFilter=c=>hidden().includes(c.id)&&Date.now()>=unlockedUntil&&!TA._showHidden;
async function ensureHiddenPin(){
  let st=LS.get("hpin",null);if(st)return true;
  const a=await askPin({title:t("sfSetPin"),sub:t("sfPinSub"),len:4,cancelable:true});if(!a)return false;
  const b=await askPin({title:t("sfConfirm"),sub:t("sfPinSub"),len:4,cancelable:true,verify:async v=>v===a?true:t("sfNoMatch")});if(!b)return false;
  const salt=rsalt();LS.set("hpin",{salt,hash:await hashPin(a,salt)});return true}
async function verifyHidden(){
  const st=LS.get("hpin",null);if(!st)return true;
  return !!await askPin({title:t("sfEnter"),sub:t("sfPinSub"),len:4,cancelable:true,verify:async v=>(await hashPin(v,st.salt))===st.hash?true:t("sfWrong")})}
async function hideChat(c){
  if(!await ensureHiddenPin())return;
  const l=hidden();if(!l.includes(c.id)){l.push(c.id);LS.set("hidden",l)}
  toast(t("sfHiddenDone"));const st=TA.chatCur&&TA.chatCur();TA.refresh();
  const b=document.getElementById("chBack");if(b)b.click()}
async function openHiddenList(){
  if(!await verifyHidden())return;
  const box=h("div",{id:"sfHidList"});
  const paint=()=>{box.textContent="";const l=hidden().map(id=>TA.chatById(id)).filter(Boolean);
    if(!l.length)box.append(h("p",{class:"bg-msg",text:t("sfHiddenNone")}));
    l.forEach(c=>box.append(h("div",{class:"sf-row"},h("div",{style:"flex:1;min-width:0"},h("b",{text:TA.chatTitle(c)})),
      h("button",{type:"button",class:"btn ghost","data-open":c.id,onclick:()=>{sh.close();TA._showHidden=true;setTimeout(()=>{TA.openChat(c.id);setTimeout(()=>{TA._showHidden=false},400)},120)}},t("sfOpen")),
      h("button",{type:"button",class:"btn ghost","data-unhide":c.id,onclick:()=>{LS.set("hidden",hidden().filter(x=>x!==c.id));toast(t("sfUnlocked"));TA.refresh();paint()}},t("sfUnhide")))))};
  paint();
  const sh=sheet({title:t("sfHidden"),body:box})}
TA.features.register({id:"hidden",menu:false,icon:"eyeoff",titleKey:"sfHidden",descKey:"sfHidden",color:"#475569",strip:false,open:openHiddenList});
X.menuItems.push(c=>({icon:"eyeoff",label:t("sfHideChat"),fn:()=>hideChat(c)}));
/* ---------- settings page (drawer entry) ---------- */
function sw(on,fn,id){const b=h("button",{type:"button",class:"sf-sw"+(on?" on":""),role:"switch","aria-checked":String(!!on),id:id||null,onclick:()=>{fn(b)}},h("i"));return b}
const tsvKey=()=>"userdata/"+S.myId+"/private/tsv";
let tsvState=null; // {salt,hash}|null
async function loadTsv(){try{const d=await S.db.doc(tsvKey()).get();tsvState=d.exists?d.data():null}catch(e){tsvState=null}return tsvState}
async function tsvToggle(btn){
  if(tsvState&&tsvState.hash){
    const ok=await askPin({title:t("sf2svEnter"),len:6,cancelable:true,verify:async v=>(await hashPin(v,tsvState.salt))===tsvState.hash?true:t("sf2svWrong")});if(!ok)return;
    try{await S.db.doc(tsvKey()).delete()}catch(e){}tsvState=null;localStorage.removeItem("titvi.sf.tsvok."+S.myId);btn.classList.remove("on");toast(t("sf2svOffDone"));return}
  const a=await askPin({title:t("sf2svSet"),sub:t("sf2svNote"),len:6,cancelable:true});if(!a)return;
  const b=await askPin({title:t("sfConfirm"),len:6,cancelable:true,verify:async v=>v===a?true:t("sfNoMatch")});if(!b)return;
  const salt=rsalt(),hash=await hashPin(a,salt);
  try{await S.db.doc(tsvKey()).set({salt,hash,ts:Date.now()});tsvState={salt,hash};localStorage.setItem("titvi.sf.tsvok."+S.myId,hash);btn.classList.add("on");toast(t("sf2svOK"))}catch(e){TA.handleErr(e)}}
async function openSecurity(){
  await loadTsv();
  const body=h("div",{id:"sfPage"});
  const row=(title,sub,btn,id)=>h("div",{class:"sf-row",id:id||null},h("div",{style:"flex:1"},h("b",{text:title}),h("div",{class:"sf-note",style:"padding:2px 0 0",text:sub})),btn);
  const shotBtn=sw(LS.get("shot",true),b=>{const v=!LS.get("shot",true);LS.set("shot",v);b.classList.toggle("on",v)},"sfShotSw");
  const scamBtn=sw(LS.get("scam",true),b=>{const v=!LS.get("scam",true);LS.set("scam",v);b.classList.toggle("on",v);TA.chatRedraw&&TA.chatRedraw()},"sfScamSw");
  const tsvBtn=sw(!!(tsvState&&tsvState.hash),tsvToggle,"sf2svSw");
  body.append(row(t("sf2sv"),t("sf2svSub"),tsvBtn,"sfRow2sv"),row(t("sfScam"),t("sfScamSub"),scamBtn),row(t("sfShot"),t("sfShotSub"),shotBtn),h("p",{class:"sf-note",text:t("sfShotNote")}),
    row(t("sfHidden"),t("sfPinSub"),h("button",{type:"button",class:"btn ghost",id:"sfOpenHidden",onclick:openHiddenList},t("sfOpen"))));
  const sc=TA.features.screen({id:"safeScreen",title:t("sfTitle")});sc.body.style.overflowY="auto";sc.body.append(body)}
TA.features.register({id:"safe",menu:false,icon:"shield",titleKey:"sfTitle",descKey:"sfTitle",color:"#0F766E",strip:false,open:openSecurity});
/* ---------- two-step gate on new device ---------- */
async function gate(){
  const st=await loadTsv();if(!st||!st.hash)return;
  const ok=localStorage.getItem("titvi.sf.tsvok."+S.myId);
  const stamp=+localStorage.getItem("titvi.sf.tsvat."+S.myId)||0;
  const weekly=Date.now()-stamp>7*864e5;
  if(ok===st.hash&&!weekly)return;
  const extra=h("button",{type:"button",class:"s-link",id:"sfSignOut",style:"background:none;color:var(--accent);margin-top:8px",onclick:()=>{try{S.B.auth.logout()}catch(e){location.reload()}}},t("sf2svSign"));
  await askPin({title:t("sf2svEnter"),len:6,gate:true,extra,verify:async v=>(await hashPin(v,st.salt))===st.hash?true:t("sf2svWrong")});
  localStorage.setItem("titvi.sf.tsvok."+S.myId,st.hash);localStorage.setItem("titvi.sf.tsvat."+S.myId,String(Date.now()))}
TA.mod({sessionStarted(){gate()}});
/* ---------- screenshot alerts ---------- */
async function reportShot(){
  if(!LS.get("shot",true))return;const c=TA.chatCur&&TA.chatCur();if(!c||!TA.canWrite())return;
  const ch=TA.chatById(c.id);if(!ch)return;
  try{const ts=Date.now();await S.db.collection("chats/"+ch.id+"/msgs").doc().set({by:S.myId,ts,kind:"sys",ev:"screenshot"})}catch(e){}}
window.addEventListener("keyup",e=>{if(e.key==="PrintScreen"||(e.metaKey&&e.shiftKey&&["3","4","5","s","S"].includes(e.key))||(e.key==="s"&&e.shiftKey&&e.metaKey))reportShot()});
window.addEventListener("titviScreenshot",reportShot); // fired by the native Android plugin (see docs/NATIVE.md)
TA.safe={reportShot};
/* ---------- spam & scam ---------- */
const RULES=[
 ["otp",/(\botp\b|one.?time.?password|verification code|\bcvv\b|\bpin\b.*(share|send|tell)|पासवर्ड|ओटीपी|कोड शेअर|कोड बताएँ)/i],
 ["money",/(lottery|jackpot|you (have )?won|prize|gift ?card|processing fee|send (me )?money|paytm|phonepe|upi.*(collect|request)|लॉटरी|बक्षीस|इनाम|जिंकले|पैसे पाठव|पैसे भेज|रिचार्ज फ्री|free recharge|crypto double|investment.*guarantee)/i],
 ["kyc",/(kyc|account.*(blocked|suspend|freez|close)|खाते.*(बंद|ब्लॉक)|खाता.*(बंद|ब्लॉक)|पॅन.*अपडेट|pan.*update|aadhaar.*link|आधार.*लिंक|sim.*(block|band)|electricity.*(cut|disconnect)|वीज.*कट)/i],
 ["apk",/\.apk\b/i],
 ["link",/(bit\.ly|tinyurl|t\.co\/|cutt\.ly|rb\.gy|shorturl|is\.gd|wa\.me\/\+?\d{6,}.*(join|earn)|https?:\/\/\d{1,3}(\.\d{1,3}){3}|\.(xyz|top|click|work|loan|win)\b\/)/i]];
const recent={};
function scamCheck(m){
  if(m.kind!=="text"||!m.text||m.by===S.myId)return [];
  const r=[];for(const [k,re] of RULES)if(re.test(m.text))r.push(k);
  return r}
X.decorate.push((b,m,c)=>{
  if(!LS.get("scam",true)||m.by===S.myId)return;
  let r=scamCheck(m);
  if(c&&c.type==="dm"&&!r.length){ // flood: >=6 messages in 10s from the same person
    const arr=TA.chatMsgs().filter(x=>x.by===m.by&&x.ts<=m.ts&&m.ts-x.ts<10000);if(arr.length>=6)r=["flood"]}
  if(!r.length||(LS.get("safeIds",[])||[]).includes(m.id))return;
  const w=h("div",{class:"sf-warn","data-scam":m.id},h("b",{text:t("sfWarn")}),h("span",{text:t("sfWhy",{r:r.map(x=>t("sfR_"+x)).join(", ")})}),
    h("div",{class:"a"},h("button",{type:"button","data-block":m.by,onclick:async e=>{e.stopPropagation();if(await TU.confirm({title:t("sfBlockAsk",{n:TA.nm(m.by)}),ok:t("sfReport"),danger:true}))TA.block(m.by)}},t("sfReport")),
      h("button",{type:"button",onclick:e=>{e.stopPropagation();const l=LS.get("safeIds",[]);l.push(m.id);LS.set("safeIds",l.slice(-300));w.remove()}},t("sfSafe"))));
  const meta=b.querySelector(".meta");b.insertBefore(w,meta)});
window.__safe={scamCheck,hashPin,reportShot};
})();

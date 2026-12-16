/* Titvi Serverless Cloud Messaging: offline outbox (queue + auto-send), connection status page, and new-message
   notifications while the app is in the background. No own server is needed: messages go straight through Firestore. */
(function(){
"use strict";
if(!window.TA||!TA.features||!TA.chatExt)return;
const {h,icon,toast}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;
TU.addStrings({
 mr:{cmsTitle:"क्लाउड मेसेजिंग",cmsDesc:"सर्व्हरशिवाय संदेश, ऑफलाइन रांग",cmsQueued:"इंटरनेट नाही. संदेश रांगेत ठेवला; नेट आल्यावर आपोआप जाईल",cmsFlushed:"रांगेतील {n} संदेश पाठवले",cmsOnline:"ऑनलाइन",cmsOffline:"ऑफलाइन",cmsPending:"रांगेतील संदेश",cmsBackend:"कनेक्शन",cmsNotif:"नवीन संदेश सूचना",cmsNotifSub:"ॲप बॅकग्राउंडमध्ये असताना सूचना दाखवा",cmsNotifDenied:"सूचनांना परवानगी दिली नाही",cmsSend:"आता पाठवा",cmsServerless:"टिटवी संदेश थेट Firebase (Firestore) मधून जातात; वेगळा सर्व्हर लागत नाही. ॲप बंद असताना पुश (FCM) साठी Android ॲप आणि Cloud Function लागते (docs/SERVERLESS.md).",cmsNew:"नवीन संदेश",cmsClear:"रांग रिकामी करा"},
 hi:{cmsTitle:"क्लाउड मैसेजिंग",cmsDesc:"बिना सर्वर संदेश, ऑफ़लाइन कतार",cmsQueued:"इंटरनेट नहीं। संदेश कतार में रखा; नेट आने पर अपने आप जाएगा",cmsFlushed:"कतार के {n} संदेश भेजे गए",cmsOnline:"ऑनलाइन",cmsOffline:"ऑफ़लाइन",cmsPending:"कतार में संदेश",cmsBackend:"कनेक्शन",cmsNotif:"नए संदेश की सूचना",cmsNotifSub:"ऐप बैकग्राउंड में हो तब सूचना दिखाएँ",cmsNotifDenied:"सूचना की अनुमति नहीं मिली",cmsSend:"अभी भेजें",cmsServerless:"टिटवी संदेश सीधे Firebase (Firestore) से जाते हैं; अलग सर्वर नहीं चाहिए। ऐप बंद होने पर पुश (FCM) के लिए Android ऐप और Cloud Function चाहिए (docs/SERVERLESS.md)।",cmsNew:"नया संदेश",cmsClear:"कतार खाली करें"},
 en:{cmsTitle:"Cloud messaging",cmsDesc:"Serverless messages, offline queue",cmsQueued:"You're offline. Message queued; it will send when you're back online",cmsFlushed:"Sent {n} queued message(s)",cmsOnline:"Online",cmsOffline:"Offline",cmsPending:"Queued messages",cmsBackend:"Connection",cmsNotif:"New-message alerts",cmsNotifSub:"Show a notification while the app is in the background",cmsNotifDenied:"Notification permission was not granted",cmsSend:"Send now",cmsServerless:"Titvi messages go straight through Firebase (Firestore); no server of your own is needed. Push while the app is closed (FCM) needs the Android app and a Cloud Function (docs/SERVERLESS.md).",cmsNew:"New message",cmsClear:"Clear queue"}});
TU.addIcons({cloud:'<path d="M7 18a4.500 4.500 0 0 1-.5-9A6 6 0 0 1 18 9.500 4 4 0 0 1 17.500 18z"/>'});
const KEY="titvi.outbox";
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"[]").filter(x=>x.u===S.myId)}catch(e){return[]}};
const saveAll=(mine)=>{try{let all=JSON.parse(localStorage.getItem(KEY)||"[]").filter(x=>x.u!==S.myId);localStorage.setItem(KEY,JSON.stringify(all.concat(mine)))}catch(e){}};
let flushing=false;
async function flush(){
  if(flushing||!S.myId||!navigator.onLine)return 0;flushing=true;let sent=0;
  try{let q=load();
    for(const it of q.slice()){
      try{await S.db.collection("chats/"+it.chat+"/msgs").doc().set(it.doc);
        await S.db.doc("chats/"+it.chat).update({lastAt:it.doc.ts,lastText:it.doc.text||"",lastKind:"text",lastBy:S.myId});
        q=q.filter(x=>x!==it&&x.id!==it.id);saveAll(q);sent++}catch(e){break}}
  }finally{flushing=false}
  if(sent){toast(t("cmsFlushed",{n:sent}));window.__cmsRefresh&&window.__cmsRefresh()}
  return sent}
/* queue plain-text sends while offline (media would be too large for localStorage) */
TA.chatExt.beforeSend.push((doc,c)=>{
  if(navigator.onLine||doc.kind!=="text")return;
  const q=load();q.push({u:S.myId,id:"o"+Date.now(),chat:c.id,doc});saveAll(q);toast(t("cmsQueued"));
  window.__cmsRefresh&&window.__cmsRefresh();return false});
window.addEventListener("online",()=>{setTimeout(flush,800);window.__cmsRefresh&&window.__cmsRefresh()});
window.addEventListener("offline",()=>window.__cmsRefresh&&window.__cmsRefresh());
/* background notifications */
const pref=()=>{try{return localStorage.getItem("titvi.notif")==="1"}catch(e){return false}};
const seen={};let primed=false;
function watch(){
  try{S.db.collection("chats").where("members","array-contains",S.myId).onSnapshot(s=>{
    s.docs.forEach(d=>{const c=d.data(),prev=seen[d.id];seen[d.id]=c.lastAt||0;
      if(!primed||!prev||!c.lastAt||c.lastAt<=prev||c.lastBy===S.myId||c.lastBy==="bot"&&false)return;
      if(document.hidden&&pref()&&"Notification" in window&&Notification.permission==="granted"){
        try{const n=new Notification(t("cmsNew"),{body:(c.name?c.name+": ":"")+(c.lastText||""),tag:"titvi-"+d.id});n.onclick=()=>{try{window.focus();TA.openChat(d.id)}catch(e){}}}catch(e){}}});
    primed=true})}catch(e){}}
TA.mod({sessionStarted(){watch();setTimeout(flush,1500)}});
/* status page */
function openPage(){
  const sc=TA.features.screen({id:"cmsScreen",title:t("cmsTitle")});
  const body=h("div",{style:"padding:14px 16px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:12px"});sc.body.append(body);
  const paint=()=>{body.textContent="";const q=load(),on=navigator.onLine;
    body.append(h("div",{class:"cmu-row",id:"cmsState"},h("b",{text:on?"● "+t("cmsOnline"):"○ "+t("cmsOffline"),style:"color:"+(on?"#16a34a":"#dc2626")}),h("span",{class:"grow"}),h("small",{text:t("cmsBackend")+": "+(S.B&&S.B.kind||"-")})));
    body.append(h("div",{class:"cmu-row",id:"cmsPend"},h("span",{class:"grow",text:t("cmsPending")}),h("b",{text:String(q.length)})));
    if(q.length)body.append(h("div",{style:"display:flex;gap:10px"},h("button",{type:"button",class:"btn",id:"cmsFlush",onclick:async()=>{await flush();paint()}},t("cmsSend")),h("button",{type:"button",class:"btn ghost",id:"cmsClear",onclick:()=>{saveAll([]);paint()}},t("cmsClear"))));
    const cb=h("input",{type:"checkbox",id:"cmsNotif",checked:pref()?true:null,onchange:async()=>{
      if(cb.checked){let p="denied";try{p="Notification" in window?(Notification.permission==="granted"?"granted":await Notification.requestPermission()):"denied"}catch(e){}
        if(p!=="granted"){cb.checked=false;toast(t("cmsNotifDenied"));return}try{localStorage.setItem("titvi.notif","1")}catch(e){}}
      else{try{localStorage.setItem("titvi.notif","0")}catch(e){}}}});
    body.append(h("label",{class:"cmu-row",style:"gap:12px"},h("span",{class:"grow"},h("b",{text:t("cmsNotif")}),h("div",{style:"font-size:12px;color:var(--muted)",text:t("cmsNotifSub")})),cb));
    body.append(h("p",{style:"font-size:13px;color:var(--muted);line-height:1.5",text:t("cmsServerless")}))};
  window.__cmsRefresh=paint;paint()}
TA.features.register({id:"cloudmsg",menu:false,icon:"cloud",titleKey:"cmsTitle",descKey:"cmsDesc",color:"#2563EB",strip:false,open:openPage});
window.__cms={flush,load};
})();

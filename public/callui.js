/* Titvi calls UI (v2): dark Calls home, contact search, history (filter / delete / block), permission
   explanation, outgoing-ringing, incoming, voice + video call screens (uses calls.js = WebRTC engine). */
(function(){
"use strict";
const {h,icon,toast,actionSheet}=TU;
const t=(k,v)=>TI.t(k,v);
const S=TA.S;
let ui=null,tick=0;
const LS={get(k,d){try{const v=localStorage.getItem("titvi.call."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.call."+k,JSON.stringify(v))}catch(e){}}};

TU.addIcons({
  volumeoff:'<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/>',
  signal:'<path d="M4 20v-3M10 20v-7M16 20V9M22 20V4"/>',
  fullscreen:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  fsexit:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'});

TU.addStrings({
 mr:{cl_setT:"कॉल सेटिंग्ज",cl_turnT:"TURN सर्व्हर (वेगळ्या नेटवर्कवरील कॉलसाठी)",cl_turnB:"मोबाइल डेटा किंवा वेगळ्या वाय-फायवरून कॉल जुळण्यासाठी TURN सर्व्हर लागतो. Metered.ca सारख्या सेवेवरून मोफत खाते घेऊन URL, युजरनेम आणि पासवर्ड इथे टाका. रिकामे ठेवल्यास सार्वजनिक मोफत रिले वापरले जाते (कमी विश्वासार्ह).",cl_turnUrl:"TURN URL (उदा. turn:xyz.metered.live:443)",cl_turnUser:"युजरनेम",cl_turnPass:"पासवर्ड",cl_turnSave:"सेव्ह",cl_turnClear:"काढा",cl_turnTest:"टेस्ट करा",cl_turnOk:"सर्व्हर चालतो: रिले पत्ता मिळाला",cl_turnBad:"सर्व्हरशी जोडता आले नाही. URL/युजरनेम/पासवर्ड तपासा",cl_turnSaved:"सेव्ह केले",cl_turnPub:"सध्या: सार्वजनिक मोफत रिले",cl_turnOwn:"सध्या: तुमचा स्वतःचा TURN",cl_all:"सर्व",cl_in:"आलेले",cl_out:"केलेले",cl_missed:"मिस्ड",cl_search:"संपर्क शोधा",cl_contacts:"संपर्क",cl_recent:"अलीकडील कॉल्स",cl_none:"या यादीत कॉल नाही",cl_noContacts:"असा संपर्क सापडला नाही",
  cl_more:"अधिक",cl_blocked:"ब्लॉक केलेले संपर्क",cl_blockedNone:"कोणताही संपर्क ब्लॉक केलेला नाही",cl_clearAll:"सर्व कॉल हिस्ट्री पुसा",cl_clearAskT:"कॉल हिस्ट्री पुसायची?",cl_clearAskB:"फक्त तुमच्या फोनमधील यादी पुसली जाईल. समोरच्याची यादी तशीच राहील.",cl_clearOne:"ही नोंद पुसा",cl_cleared:"कॉल हिस्ट्री पुसली",
  cl_hold:"होल्ड",cl_resume:"सुरू करा",cl_speaker:"स्पीकर",cl_speakerOff:"स्पीकर बंद",cl_fs:"फुल स्क्रीन",cl_fsExit:"फुल स्क्रीन बंद",cl_ringing:"रिंग वाजत आहे…",cl_calling:"कॉल करत आहे…",cl_connecting:"जोडणी होत आहे…",
  cl_peerHold:"समोरच्याने कॉल होल्डवर ठेवला आहे",cl_youHold:"तुम्ही कॉल होल्डवर ठेवला आहे",cl_net3:"चांगले नेटवर्क",cl_net2:"कमजोर नेटवर्क",cl_net1:"खूप कमजोर नेटवर्क",cl_net0:"इंटरनेट नाही",cl_netWait:"नेटवर्क तपासत आहे…",
  cl_enc:"एन्क्रिप्टेड",cl_secT:"सुरक्षित कॉल",cl_secB:"आवाज आणि व्हिडिओ दोन फोनमध्येच एन्क्रिप्ट होतो (WebRTC DTLS-SRTP). खाली दिलेला कोड दोघांच्या फोनवर सारखा दिसला पाहिजे. वेगळा दिसला तर कॉल मधे कोणीतरी आहे — कॉल बंद करा.",cl_secCode:"सुरक्षा कोड",cl_secWait:"कॉल जुळल्यावर कोड दिसेल",
  cl_permT:"परवानग्या हव्या आहेत",cl_permV:"कॉलसाठी मायक्रोफोन वापरावा लागेल. मिस्ड कॉलची सूचना देण्यासाठी नोटिफिकेशनची परवानगीही विचारली जाईल. पुढे फोन/ब्राउझर परवानगी विचारेल.",cl_permVid:"कॉलसाठी मायक्रोफोन आणि कॅमेरा वापरावा लागेल. मिस्ड कॉलची सूचना देण्यासाठी नोटिफिकेशनची परवानगीही विचारली जाईल. पुढे फोन/ब्राउझर परवानगी विचारेल.",cl_permOk:"पुढे जा",cl_permHelp:"परवानगी नाकारली आहे. फोन/ब्राउझर सेटिंगमध्ये मायक्रोफोन/कॅमेरा चालू करा.",
  cl_offline:"इंटरनेट नाही. कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.",cl_notAllowed:"या व्यक्तीला कॉल करता येणार नाही",cl_missedFrom:"{name} चा मिस्ड कॉल",cl_incomingFrom:"{name} कॉल करत आहे",cl_lowNetAudio:"नेटवर्क कमजोर आहे, आवाज टिकवण्यासाठी व्हिडिओ तात्पुरता बंद केला",cl_goOffline:"इंटरनेट गेले आहे…",cl_callBack:"पुन्हा कॉल",cl_msg:"मेसेज",cl_viaVideo:"व्हिडिओ",cl_viaVoice:"व्हॉइस"},
 hi:{cl_setT:"कॉल सेटिंग्स",cl_turnT:"TURN सर्वर (दूसरे नेटवर्क के कॉल के लिए)",cl_turnB:"मोबाइल डेटा या दूसरे वाई-फाई से कॉल जुड़ने के लिए TURN सर्वर चाहिए। Metered.ca जैसी सेवा से मुफ्त खाता लेकर URL, यूज़रनेम और पासवर्ड यहां डालें। खाली छोड़ने पर सार्वजनिक मुफ्त रिले इस्तेमाल होता है (कम भरोसेमंद)।",cl_turnUrl:"TURN URL (जैसे turn:xyz.metered.live:443)",cl_turnUser:"यूज़रनेम",cl_turnPass:"पासवर्ड",cl_turnSave:"सेव",cl_turnClear:"हटाएं",cl_turnTest:"टेस्ट करें",cl_turnOk:"सर्वर चलता है: रिले पता मिला",cl_turnBad:"सर्वर से जुड़ नहीं पाया। URL/यूज़रनेम/पासवर्ड जांचें",cl_turnSaved:"सेव हुआ",cl_turnPub:"अभी: सार्वजनिक मुफ्त रिले",cl_turnOwn:"अभी: आपका अपना TURN",cl_all:"सभी",cl_in:"आए हुए",cl_out:"किए हुए",cl_missed:"मिस्ड",cl_search:"संपर्क खोजें",cl_contacts:"संपर्क",cl_recent:"हाल के कॉल",cl_none:"इस सूची में कोई कॉल नहीं",cl_noContacts:"ऐसा कोई संपर्क नहीं मिला",
  cl_more:"और",cl_blocked:"ब्लॉक किए संपर्क",cl_blockedNone:"कोई संपर्क ब्लॉक नहीं है",cl_clearAll:"सारी कॉल हिस्ट्री मिटाएं",cl_clearAskT:"कॉल हिस्ट्री मिटानी है?",cl_clearAskB:"सिर्फ आपके फोन की सूची मिटेगी। सामने वाले की सूची वैसी ही रहेगी।",cl_clearOne:"यह एंट्री मिटाएं",cl_cleared:"कॉल हिस्ट्री मिटाई गई",
  cl_hold:"होल्ड",cl_resume:"फिर शुरू करें",cl_speaker:"स्पीकर",cl_speakerOff:"स्पीकर बंद",cl_fs:"फुल स्क्रीन",cl_fsExit:"फुल स्क्रीन बंद",cl_ringing:"रिंग बज रही है…",cl_calling:"कॉल कर रहे हैं…",cl_connecting:"जुड़ रहा है…",
  cl_peerHold:"सामने वाले ने कॉल होल्ड पर रखा है",cl_youHold:"आपने कॉल होल्ड पर रखा है",cl_net3:"अच्छा नेटवर्क",cl_net2:"कमजोर नेटवर्क",cl_net1:"बहुत कमजोर नेटवर्क",cl_net0:"इंटरनेट नहीं",cl_netWait:"नेटवर्क जांच रहे हैं…",
  cl_enc:"एन्क्रिप्टेड",cl_secT:"सुरक्षित कॉल",cl_secB:"आवाज़ और वीडियो सिर्फ दोनों फोन के बीच एन्क्रिप्ट होते हैं (WebRTC DTLS-SRTP)। नीचे का कोड दोनों फोन पर एक जैसा दिखना चाहिए। अलग दिखे तो बीच में कोई है — कॉल काट दें।",cl_secCode:"सुरक्षा कोड",cl_secWait:"कॉल जुड़ने पर कोड दिखेगा",
  cl_permT:"अनुमतियां चाहिए",cl_permV:"कॉल के लिए माइक्रोफोन चाहिए। मिस्ड कॉल की सूचना के लिए नोटिफिकेशन की अनुमति भी मांगी जाएगी। आगे फोन/ब्राउज़र अनुमति पूछेगा।",cl_permVid:"कॉल के लिए माइक्रोफोन और कैमरा चाहिए। मिस्ड कॉल की सूचना के लिए नोटिफिकेशन की अनुमति भी मांगी जाएगी। आगे फोन/ब्राउज़र अनुमति पूछेगा।",cl_permOk:"आगे बढ़ें",cl_permHelp:"अनुमति नहीं मिली। फोन/ब्राउज़र सेटिंग में माइक्रोफोन/कैमरा चालू करें।",
  cl_offline:"इंटरनेट नहीं है। कनेक्शन जांचकर फिर कोशिश करें।",cl_notAllowed:"इस व्यक्ति को कॉल नहीं कर सकते",cl_missedFrom:"{name} का मिस्ड कॉल",cl_incomingFrom:"{name} कॉल कर रहे हैं",cl_lowNetAudio:"नेटवर्क कमजोर है, आवाज़ बचाने के लिए वीडियो अस्थायी रूप से बंद किया",cl_goOffline:"इंटरनेट चला गया…",cl_callBack:"फिर कॉल करें",cl_msg:"मैसेज",cl_viaVideo:"वीडियो",cl_viaVoice:"वॉइस"},
 en:{cl_setT:"Call settings",cl_turnT:"TURN server (for calls across different networks)",cl_turnB:"Calls over mobile data or a different Wi-Fi need a TURN server. Get a free account from a service such as Metered.ca and paste the URL, username and password here. Left empty, a public free relay is used (less reliable).",cl_turnUrl:"TURN URL (e.g. turn:xyz.metered.live:443)",cl_turnUser:"Username",cl_turnPass:"Password",cl_turnSave:"Save",cl_turnClear:"Remove",cl_turnTest:"Test",cl_turnOk:"Server works: got a relay address",cl_turnBad:"Could not reach the server. Check URL, username and password",cl_turnSaved:"Saved",cl_turnPub:"Now using: public free relay",cl_turnOwn:"Now using: your own TURN",cl_all:"All",cl_in:"Incoming",cl_out:"Outgoing",cl_missed:"Missed",cl_search:"Search contacts",cl_contacts:"Contacts",cl_recent:"Recent calls",cl_none:"No calls in this list",cl_noContacts:"No such contact",
  cl_more:"More",cl_blocked:"Blocked contacts",cl_blockedNone:"No blocked contacts",cl_clearAll:"Delete all call history",cl_clearAskT:"Delete call history?",cl_clearAskB:"Only the list on this phone is cleared. The other person's list stays.",cl_clearOne:"Delete this record",cl_cleared:"Call history deleted",
  cl_hold:"Hold",cl_resume:"Resume",cl_speaker:"Speaker",cl_speakerOff:"Speaker off",cl_fs:"Full screen",cl_fsExit:"Exit full screen",cl_ringing:"Ringing…",cl_calling:"Calling…",cl_connecting:"Connecting…",
  cl_peerHold:"The other person put the call on hold",cl_youHold:"You put the call on hold",cl_net3:"Good connection",cl_net2:"Weak connection",cl_net1:"Very weak connection",cl_net0:"No internet",cl_netWait:"Checking network…",
  cl_enc:"Encrypted",cl_secT:"Secure call",cl_secB:"Voice and video are encrypted between the two phones only (WebRTC DTLS-SRTP). The code below must be the same on both phones. If it differs, someone is in the middle: end the call.",cl_secCode:"Security code",cl_secWait:"The code appears once the call connects",
  cl_permT:"Permissions needed",cl_permV:"Calls use your microphone. You will also be asked for notification permission so we can tell you about missed calls. Your phone or browser asks next.",cl_permVid:"Calls use your microphone and camera. You will also be asked for notification permission so we can tell you about missed calls. Your phone or browser asks next.",cl_permOk:"Continue",cl_permHelp:"Permission was denied. Turn on microphone/camera in your phone or browser settings.",
  cl_offline:"No internet. Check your connection and try again.",cl_notAllowed:"You can't call this person",cl_missedFrom:"Missed call from {name}",cl_incomingFrom:"{name} is calling",cl_lowNetAudio:"Weak network: video paused to keep the voice clear",cl_goOffline:"Internet lost…",cl_callBack:"Call back",cl_msg:"Message",cl_viaVideo:"Video",cl_viaVoice:"Voice"}});

TU.addStrings({
 mr:{delAccT:"खाते कायमचे डिलीट करायचे?",delAccB:"तुमचे प्रोफाइल, संपर्क माहिती, खाजगी सेटिंग्ज, तुमच्या रील्स आणि स्टेटस आणि लॉगिन कायमचे पुसले जाईल. हे परत करता येणार नाही. तुम्ही आधी पाठवलेले मेसेज समोरच्यांच्या चॅटमध्ये राहतील.",delAcc:"खाते डिलीट करा",delAccDone:"खाते डिलीट केले",delAccRecent:"सुरक्षेसाठी आधी लॉगआउट करून पुन्हा लॉगिन करा, मग खाते डिलीट करा"},
 hi:{delAccT:"खाता हमेशा के लिए डिलीट करें?",delAccB:"आपकी प्रोफाइल, संपर्क जानकारी, निजी सेटिंग्स, आपकी रील्स और स्टेटस और लॉगिन हमेशा के लिए मिट जाएंगे। इसे वापस नहीं किया जा सकता। आपके पहले भेजे मैसेज दूसरों की चैट में रहेंगे।",delAcc:"खाता डिलीट करें",delAccDone:"खाता डिलीट किया गया",delAccRecent:"सुरक्षा के लिए पहले लॉगआउट करके फिर से लॉगिन करें, फिर खाता डिलीट करें"},
 en:{delAccT:"Delete account permanently?",delAccB:"Your profile, contact info, private settings, your reels and statuses, and your login will be erased for good. This cannot be undone. Messages you already sent stay in other people's chats.",delAcc:"Delete account",delAccDone:"Account deleted",delAccRecent:"For safety, log out and log in again, then delete the account"}});

TA.mod({reset(){endUi();hideLoaded=false;hide={ids:[],all:0}},langChanged(){if(ui){sig="";paint()}}});

/* noise suppression / echo cancel always on for calls and voice notes */
TA.audioConstraints=()=>({echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1});

/* ===================== history storage (per phone) ===================== */
let hide={ids:[],all:0},hideLoaded=false;
const hideKey=()=>TA.priv("callhide");
function loadHide(){
  if(hideLoaded||!S.db||!S.myId)return;hideLoaded=true;
  S.db.doc(hideKey()).get().then(d=>{if(d.exists){const v=d.data()||{};hide={ids:v.ids||[],all:v.all||0};if(S.tab==="calls")TA.renderList()}}).catch(()=>{})}
async function saveHide(){try{await S.db.doc(hideKey()).set(hide)}catch(e){}}
const isHidden=d=>(d.ts||0)<=hide.all||hide.ids.includes(d.id);
TA.callsVisible=()=>(S.calls||[]).filter(d=>!isHidden(d));

/* ===================== Calls home ===================== */
const st={filter:"all",q:""};
const KIND_ICON={out:"dout",in:"din",missed:"din",noanswer:"dout",declined:"dout",rejected:"din",busy:"dout"};
const dirOf=k=>k==="missed"?"missed":(k==="in"||k==="rejected")?"in":"out";
const stamp=ts=>ts?TU.dayLabel(ts)+" · "+TU.tm(ts):"";
function contactsFor(q){
  if(!q)return [];
  return Object.keys(S.users||{}).filter(id=>id!==S.myId&&id!=="bot"&&!TA.isBlocked(id)&&TA.nm(id).toLowerCase().includes(q)).slice(0,8)}
TA.renderCallList=function(box,q0){
  loadHide();
  box.classList.remove("leafy");
  const wrap=h("div",{class:"cl-home",id:"callsHome"});
  const chips=h("div",{class:"cl-chips",role:"tablist"});
  const body=h("div",{class:"cl-body",id:"clBody"});
  const input=h("input",{class:"cl-in",id:"clSearch",type:"search",placeholder:t("cl_search"),autocomplete:"off","aria-label":t("cl_search")});
  input.value=st.q;
  const paintChips=()=>{chips.textContent="";
    [["all","cl_all"],["in","cl_in"],["out","cl_out"],["missed","cl_missed"]].forEach(([k,lb])=>chips.append(
      h("button",{type:"button",class:"cl-chip"+(st.filter===k?" on":""),id:"clf_"+k,role:"tab","aria-selected":String(st.filter===k),onclick:()=>{st.filter=k;paintChips();paintBody()}},t(lb))))};
  const q=()=>(st.q||q0||"").trim().toLowerCase();
  function paintBody(){
    body.textContent="";const qq=q();
    const people=contactsFor(qq);
    if(qq){
      body.append(h("div",{class:"cl-h"},t("cl_contacts")));
      if(!people.length)body.append(h("div",{class:"cl-empty small",id:"clNoContacts"},t("cl_noContacts")));
      people.forEach(id=>body.append(h("div",{class:"cl-row cl-contact","data-contact":id},
        h("span",{class:"cl-av"},TA.av(id,50)),
        h("span",{class:"cl-tx"},h("b",{text:TA.nm(id)}),h("small",{text:TA.seenText(id)||" "})),
        TA.canWrite()?h("span",{class:"cl-acts"},
          h("button",{type:"button",class:"cl-ib","data-vc":id,"aria-label":t("voiceCall"),onclick:()=>TA.placeCall(id,"voice")},icon("phone",20)),
          h("button",{type:"button",class:"cl-ib","data-vd":id,"aria-label":t("videoCall"),onclick:()=>TA.placeCall(id,"video")},icon("video",20))):null)))}
    const all=TA.callsVisible().filter(d=>!TA.isBlocked(TitviCalls.describe(d).peer));
    const rows=all.filter(d=>{const x=TitviCalls.describe(d);
      if(st.filter!=="all"&&dirOf(x.kind)!==st.filter)return false;
      return !qq||TA.nm(x.peer).toLowerCase().includes(qq)});
    body.append(h("div",{class:"cl-h"},t("cl_recent")));
    if(!rows.length){
      body.append(h("div",{class:"cl-empty",id:"clEmpty"},h("div",{class:"cl-empty-ic"},icon("phone",34)),h("b",{text:all.length?t("cl_none"):t("noCalls")}),h("small",{text:all.length?"":t("noCallsBody")}),
        !all.length&&TA.canWrite()?h("button",{type:"button",class:"cl-cta",onclick:()=>TA.pickNewCall()},icon("phone",18)," ",t("newCall")):null));
      return}
    for(const d of rows){
      const x=TitviCalls.describe(d),bad=x.kind==="missed";
      body.append(h("div",{class:"cl-row"+(bad?" missed":""),"data-call":d.id,"data-dir":dirOf(x.kind),role:"button",tabindex:"0",onclick:()=>rowSheet(d,x)},
        h("span",{class:"cl-av"},TA.av(x.peer,50)),
        h("span",{class:"cl-tx"},h("b",{text:TA.nm(x.peer)}),
          h("span",{class:"cl-meta"},h("span",{class:"cl-dir "+dirOf(x.kind)},icon(KIND_ICON[x.kind]||"dout",14,2.6)),
            h("span",{text:t("ck_"+x.kind)+(x.dur?" · "+TU.dur(x.dur):"")}),h("span",{class:"cl-type"},icon(x.type==="video"?"video":"phone",13,2.2))),
          h("small",{class:"cl-time",text:stamp(x.ts)})),
        TA.canWrite()?h("button",{type:"button",class:"cl-ib acc","aria-label":t(x.type==="video"?"videoCall":"voiceCall"),"data-callback":x.peer,onclick:e=>{e.stopPropagation();TA.placeCall(x.peer,x.type)}},icon(x.type==="video"?"video":"phone",20)):null))}}
  input.oninput=()=>{st.q=input.value;paintBody()};
  const more=h("button",{type:"button",class:"cl-ib",id:"clMore","aria-label":t("cl_more"),onclick:moreSheet},icon("dots",22));
  wrap.append(h("div",{class:"cl-top"},chips,more),h("div",{class:"cl-sbox"},icon("search",18),input),body);
  paintChips();paintBody();box.append(wrap)};
function rowSheet(d,x){
  const items=[];
  if(TA.canWrite()){
    items.push({icon:"phone",label:t("voiceCall"),fn:()=>TA.placeCall(x.peer,"voice")},{icon:"video",label:t("videoCall"),fn:()=>TA.placeCall(x.peer,"video")});
  }
  items.push({icon:"user",label:t("contactInfo"),fn:()=>TA.openContact(x.peer)},
    {icon:"block",label:t(TA.isBlocked(x.peer)?"unblock":"block"),danger:!TA.isBlocked(x.peer),fn:async()=>{if(TA.isBlocked(x.peer))await TA.unblock(x.peer);else if(await TU.confirm({title:t("blockAsk",{name:TA.nm(x.peer)}),body:t("blockBody"),ok:t("block"),danger:true}))await TA.block(x.peer)}},
    {icon:"trash",label:t("cl_clearOne"),danger:true,fn:async()=>{hide.ids=[...new Set([...hide.ids,d.id])];await saveHide();TA.renderList()}});
  actionSheet(TA.nm(x.peer),items)}
function moreSheet(){
  actionSheet(t("calls"),[
    {icon:"gear",label:t("cl_setT"),fn:TA.callSettings},
    {icon:"block",label:t("cl_blocked")+(S.blocks.length?" ("+S.blocks.length+")":""),fn:blockedScreen},
    {icon:"trash",label:t("cl_clearAll"),danger:true,fn:async()=>{
      if(await TU.confirm({title:t("cl_clearAskT"),body:t("cl_clearAskB"),ok:t("delete"),danger:true})){
        hide={ids:[],all:Date.now()};await saveHide();toast(t("cl_cleared"));TA.renderList()}}}])}
function blockedScreen(){
  const list=h("div",{class:"cl-bl-list",id:"clBlockedList"});
  const scr=TA.pushScreen(h("section",{class:"sc",id:"blockedScreen"},TA.header({title:t("cl_blocked"),backId:"blBack",onBack:()=>scr.close()}),h("div",{class:"body"},list)));
  const paint=()=>{list.textContent="";
    if(!S.blocks.length){list.append(h("div",{class:"cl-bl-none",id:"clBlockedNone",text:t("cl_blockedNone")}));return}
    S.blocks.forEach(id=>list.append(h("div",{class:"cl-bl-row","data-blocked":id},TA.av(id,44),h("b",{text:TA.nm(id)}),
      h("button",{type:"button",class:"btn ghost","data-unblock":id,onclick:async()=>{await TA.unblock(id);paint()}},t("unblock")))))};
  paint()}
TA.pickNewCall=function(){
  if(!TA.canWrite())return;
  TA.pickPeople({title:t("newCall"),onDone:ids=>{const u=ids[0];
    actionSheet(TA.nm(u),[{icon:"phone",label:t("voiceCall"),fn:()=>TA.placeCall(u,"voice")},{icon:"video",label:t("videoCall"),fn:()=>TA.placeCall(u,"video")}])}})};

/* ===================== call settings: TURN ===================== */
TA.callSettings=function(){
  const cur=TitviCalls.getTurn()||{};
  const f=(id,ph,v,type)=>h("input",{id,class:"inp",type:type||"text",placeholder:ph,value:v||"",autocomplete:"off",autocapitalize:"off",spellcheck:"false"});
  const url=f("turnUrl",t("cl_turnUrl"),cur.url),user=f("turnUser",t("cl_turnUser"),cur.user),pass=f("turnPass",t("cl_turnPass"),cur.pass,"password");
  const state=h("p",{class:"sf-note",id:"turnState"}),res=h("p",{class:"sf-note",id:"turnRes"});
  const paintState=()=>{state.textContent=t(TitviCalls.getTurn()?"cl_turnOwn":"cl_turnPub")};
  const val=()=>({url:url.value.trim(),user:user.value.trim(),pass:pass.value});
  const scr=TA.pushScreen(h("section",{class:"sc",id:"callSettingsScreen"},TA.header({title:t("cl_setT"),backId:"csBack",onBack:()=>scr.close()}),
    h("div",{class:"body",style:"padding:14px;display:flex;flex-direction:column;gap:10px"},
      h("b",{text:t("cl_turnT")}),h("p",{class:"sf-note",text:t("cl_turnB")}),url,user,pass,state,res,
      h("div",{style:"display:flex;gap:8px;flex-wrap:wrap"},
        h("button",{type:"button",class:"btn",id:"turnSave",onclick:()=>{const v=val();if(!v.url){TitviCalls.setTurn(null)}else TitviCalls.setTurn(v);paintState();toast(t("cl_turnSaved"))}},t("cl_turnSave")),
        h("button",{type:"button",class:"btn ghost",id:"turnTest",onclick:async()=>{const v=val();res.textContent="…";
          const list=v.url?[{urls:v.url.split(/[\s,]+/).filter(Boolean),username:v.user,credential:v.pass}]:TitviCalls.iceList().filter(x=>[].concat(x.urls).some(u=>/^turns?:/i.test(u)));
          const ok=await TitviCalls.testTurn(list);res.textContent=t(ok?"cl_turnOk":"cl_turnBad")}},t("cl_turnTest")),
        h("button",{type:"button",class:"btn ghost",id:"turnClear",onclick:()=>{TitviCalls.setTurn(null);url.value=user.value=pass.value="";paintState();res.textContent=""}},t("cl_turnClear"))))));
  paintState()};

/* ===================== permissions + placing ===================== */
async function permState(name){try{const r=await navigator.permissions.query({name});return r.state}catch(e){return "prompt"}}
async function ensurePerms(type){
  if(!LS.get("permOk",false)){
    const ok=await TU.confirm({title:t("cl_permT"),body:t(type==="video"?"cl_permVid":"cl_permV"),ok:t("cl_permOk")});
    if(!ok)return false;
    LS.set("permOk",true);
    try{if("Notification" in window&&Notification.permission==="default")Notification.requestPermission().catch(()=>{})}catch(e){}}
  const mic=await permState("microphone"),cam=type==="video"?await permState("camera"):"granted";
  if(mic==="denied"||cam==="denied"){toast(t("cl_permHelp"));return false}
  return true}
function failToast(e,type){const c=e&&e.code;
  toast(t(c==="permission"?(type==="video"?"camDenied":"micDenied"):c==="nodevice"?"noDevice":c==="busy"?"callBusyNow":c==="offline"?"cl_offline":c==="notallowed"?"cl_notAllowed":"callFail"))}
TA.placeCall=async function(uid,type){
  if(!TA.canWrite())return;
  if(!TitviCalls.supported()){toast(t(S.B.caps.rtc?"callsNoBrowser":"callsNotHere"));return}
  if(TA.isBlocked(uid)){toast(t("youBlocked"));return}
  if(navigator.onLine===false){toast(t("cl_offline"));return}
  if(TitviCalls.current()){toast(t("callBusyNow"));return}
  if(!await ensurePerms(type))return;
  try{await TitviCalls.start(uid,type)}catch(e){failToast(e,type)}};

/* ===================== notifications ===================== */
function notify(title,body,tag){
  try{if(document.hidden&&"Notification" in window&&Notification.permission==="granted"){
    const n=new Notification(title,{body,tag,renotify:true});n.onclick=()=>{try{window.focus();n.close()}catch(e){}}}}catch(e){}}

/* ===================== call screen ===================== */
TA.onCallChange=function(call){
  if(call.state==="incoming"&&TA.isBlocked(call.peer)){TitviCalls.decline();return}
  if(!ui||ui.id!==call.id){buildUi(call);if(call.state==="incoming")notify(t("cl_incomingFrom",{name:TA.nm(call.peer)}),t(call.type==="video"?"incomingVideo":"incomingVoice"),"titvi-call")}
  ui.call=call;paint()};
TA.onCallEnd=function(call,why){
  const had=ui&&ui.id===call.id;
  if(had)endUi();
  const missedHere=call.role==="callee"&&(why==="missed"||why==="cancelled")&&call.answered!==true&&!call.connectedAt;
  if(missedHere){TU.endtone();toast(t("cl_missedFrom",{name:TA.nm(call.peer)}));notify(t("cl_missedFrom",{name:TA.nm(call.peer)}),stamp(Date.now()),"titvi-missed-"+call.id);return}
  if(!had&&why!=="remote_ended"&&why!=="cancelled"&&why!=="missed")return;
  TU.endtone();
  const m={declined:"callDeclined",busy:"callBusy",remote_ended:"callEnded",ended:"callEnded",lost:"callLost",failed:"callLost",error:"callFail",missed:"callNoAnswer",cancelled:"callEnded"}[why];
  if(m&&(had||why==="remote_ended"))toast(t(m))};
window.addEventListener("offline",()=>{if(ui)paint()});window.addEventListener("online",()=>{if(ui)paint()});

let sig="";
function buildUi(call){
  endUi(true);sig="";
  const video=h("video",{class:"c-remote",id:"remoteVideo",autoplay:true,playsinline:true});
  const local=h("video",{class:"c-local",id:"localVideo",autoplay:true,playsinline:true,muted:true});local.muted=true;
  const av=h("div",{class:"c-av"}),name=h("h2",{id:"callName"}),status=h("p",{id:"callStatus"}),sub=h("p",{class:"c-sub",id:"callSub"});
  const net=h("button",{type:"button",class:"c-chip",id:"netChip","data-level":"-1",onclick:()=>toast(netText(ui&&ui.call))},icon("signal",14,2.4),h("span"));
  const enc=h("button",{type:"button",class:"c-chip",id:"encChip",onclick:()=>secSheet()},icon("lock",14,2.4),h("span",{text:t("cl_enc")}));
  const banner=h("div",{class:"c-banner",id:"callBanner",hidden:true});
  const ctrl=h("div",{class:"c-ctrl",id:"callCtrl"});
  const el=h("section",{class:"screen callscreen",id:"callScreen","data-state":call.state},video,local,
    h("div",{class:"c-bar"},net,enc),h("div",{class:"c-top"},av,name,status,sub),banner,ctrl);
  el.addEventListener("click",e=>{if(e.target===video||e.target===el)el.classList.toggle("ui-off")});
  ui={id:call.id,el,video,local,av,name,status,sub,net,enc,banner,ctrl,call,speaker:true,fs:false};
  document.querySelector(".app").append(el);
  applySpeaker();
  clearInterval(tick);tick=setInterval(()=>{if(ui&&ui.call.state==="active")paintTime()},500)}
function endUi(){
  clearInterval(tick);TU.ring.stop();TU.dialtone.stop();
  try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
  if(ui){try{ui.video.srcObject=null;ui.local.srcObject=null}catch(e){}ui.el.remove();ui=null}}
function btn(ic,label,fn,cls,id,on){return h("button",{type:"button",class:"c-btn "+(cls||"")+(on?" on":""),id,"aria-label":label,"aria-pressed":on?"true":"false",onclick:fn},h("span",null,icon(ic,26,2)),h("small",{text:label}))}
function netText(c){const q=c&&c.q;if(!q)return t("cl_netWait");return t("cl_net"+q.level)+(q.rtt?" · "+q.rtt+" ms":"")+(q.kbps?" · "+q.kbps+" kbps":"")}
function applySpeaker(){
  if(!ui)return;const on=ui.speaker;
  ui.video.volume=on?1:.3;
  if(ui.video.setSinkId&&navigator.mediaDevices.enumerateDevices){
    navigator.mediaDevices.enumerateDevices().then(ds=>{
      const ear=ds.find(d=>d.kind==="audiooutput"&&/earpiece|receiver|communications/i.test(d.label));
      ui&&ui.video.setSinkId(on||!ear?"":ear.deviceId).catch(()=>{})}).catch(()=>{})}}
function paintTime(){
  const c=ui.call,st=c.doc&&c.doc.startedAt;
  const tm=TU.dur(st?(Date.now()-st)/1000:(c.connectedAt?(Date.now()-c.connectedAt)/1000:0));
  ui.status.textContent=c.reconnecting?t("reconnecting"):tm;ui.status.dataset.time=tm}
async function secSheet(){
  const c=ui&&ui.call;
  const codeEl=h("div",{class:"sec-code",id:"secCode",text:t("cl_secWait")});
  const body=h("div",{class:"sec-body"},h("div",{class:"sec-ic"},icon("shield",34)),h("p",{text:t("cl_secB")}),h("small",{text:t("cl_secCode")}),codeEl);
  TU.sheet({title:t("cl_secT"),body});
  const code=await TitviCalls.securityCode(c);
  if(code){codeEl.textContent=code;ui&&(ui.code=code)}}
function banner(txt,warn){ui.banner.hidden=!txt;ui.banner.textContent=txt||"";ui.banner.classList.toggle("warn",!!warn)}
function paint(){
  if(!ui)return;const c=ui.call,video=c.type==="video";
  ui.el.dataset.state=c.state;ui.el.classList.toggle("is-video",video);
  ui.name.textContent=TA.nm(c.peer);
  if(ui.avFor!==c.peer){ui.av.textContent="";ui.av.append(TA.av(c.peer,120));ui.avFor=c.peer}
  if(c.remote&&ui.video.srcObject!==c.remote)ui.video.srcObject=c.remote;
  if(c.local&&ui.local.srcObject!==c.local)ui.local.srcObject=c.local;
  ui.local.hidden=!(video&&c.local&&c.state!=="incoming");
  ui.el.classList.toggle("cam-off",!!c.camOff);
  const hasRemoteVideo=video&&c.remote&&c.remote.getVideoTracks().length>0&&c.state==="active";
  const peerHeld=TitviCalls.peerHeld(c);
  ui.el.classList.toggle("remote-on",!!hasRemoteVideo&&!peerHeld);
  /* network chip */
  const off=navigator.onLine===false,lv=off?0:(c.q?c.q.level:-1);
  ui.net.dataset.level=String(lv);ui.net.lastChild.textContent=lv<0?t("cl_netWait"):t("cl_net"+lv);
  ui.enc.hidden=c.state==="incoming";
  /* banners */
  if(off)banner(t("cl_offline"),true);
  else if(c.reconnecting)banner(t("reconnecting"),true);
  else if(c.held)banner(t("cl_youHold"));
  else if(peerHeld)banner(t("cl_peerHold"));
  else if(c.notice)banner(t(c.notice),true);
  else banner("");
  ui.sub.textContent="";
  /* state texts */
  if(c.state==="incoming"){ui.status.textContent=t(video?"incomingVideo":"incomingVoice")}
  else if(c.state==="calling"){ui.status.textContent=off?t("cl_offline"):(c.doc&&c.doc.rang)||(c.rang)?t("cl_ringing"):t("cl_calling")}
  else if(c.state==="connecting")ui.status.textContent=t("cl_connecting");
  else paintTime();
  /* ringtones: only restart on state change */
  const ringSig=c.state;
  if(ui.ringSig!==ringSig){ui.ringSig=ringSig;TU.ring.stop();TU.dialtone.stop();
    if(c.state==="incoming"&&TS.pref("callRing")&&!TS.pref("dnd"))TU.ring.start(TS.pref("vibrate"));
    if(c.state==="calling")TU.dialtone.start()}
  /* remote audio is muted while the other side holds */
  ui.video.muted=!!peerHeld;
  /* controls: rebuilt only when the set of buttons changes */
  const s2=[c.state,c.type,!!c.muted,!!c.camOff,!!c.held,ui.speaker,ui.fs].join("|");
  if(s2===sig)return;sig=s2;
  ui.ctrl.textContent="";
  if(c.state==="incoming"){
    ui.ctrl.append(btn("phoneoff",t("decline"),()=>TitviCalls.decline(),"red big","declineBtn"),
      btn(video?"video":"phone",t("accept"),async()=>{
        if(!await ensurePerms(c.type))return;
        try{await TitviCalls.accept()}catch(e){failToast(e,c.type)}},"green big","acceptBtn"))}
  else if(c.state==="calling"){
    ui.ctrl.append(btn("phoneoff",t("cancel"),()=>TitviCalls.hangup(),"red big","hangupBtn"))}
  else{
    const row1=h("div",{class:"c-row"}),row2=h("div",{class:"c-row"});
    row1.append(btn(c.muted?"micoff":"mic",t(c.muted?"unmuteMic":"muteMic"),()=>TitviCalls.toggleMute(),"","muteBtn",c.muted));
    if(video)row1.append(btn(c.camOff?"videooff":"video",t(c.camOff?"camOn":"camOff"),()=>TitviCalls.toggleCamera(),"","camBtn",c.camOff),btn("flip",t("flip"),()=>TitviCalls.flip(),"","flipBtn"));
    row1.append(btn(ui.speaker?"volume":"volumeoff",t(ui.speaker?"cl_speaker":"cl_speakerOff"),()=>{ui.speaker=!ui.speaker;applySpeaker();sig="";paint()},"","speakerBtn",ui.speaker));
    if(!video)row1.append(btn("pause",t(c.held?"cl_resume":"cl_hold"),()=>TitviCalls.toggleHold(),"","holdBtn",c.held));
    if(video)row2.append(btn(ui.fs?"fsexit":"fullscreen",t(ui.fs?"cl_fsExit":"cl_fs"),()=>{
      ui.fs=!ui.fs;ui.el.classList.toggle("fs",ui.fs);
      try{if(ui.fs&&ui.el.requestFullscreen)ui.el.requestFullscreen().catch(()=>{});else if(!ui.fs&&document.fullscreenElement)document.exitFullscreen()}catch(e){}
      sig="";paint()},"","fsBtn",ui.fs));
    row2.append(btn("phoneoff",t("endCall"),()=>TitviCalls.hangup(),"red big","hangupBtn"));
    ui.ctrl.append(row1,row2)}}
})();

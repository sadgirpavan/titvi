/* Titvi chat AI tools: auto translation, tone changer / grammar fix (writing tools), smart quick replies, voice-note text, chat summary.
   Uses TA.ai (online AI when configured) and falls back to small offline helpers; every fallback says so honestly. */
(function(){
"use strict";
if(!window.TA||!TA.chatExt||!TA.ai)return;
const {h,icon,toast,actionSheet,sheet}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;const X=TA.chatExt;
const LS={get(k,d){try{const v=localStorage.getItem("titvi.cai."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.cai."+k,JSON.stringify(v))}catch(e){}}};
const LN={mr:"Marathi",hi:"Hindi",en:"English"};
const dev=s=>(String(s).match(/[ऀ-ॿ]/g)||[]).length;
const lat=s=>(String(s).match(/[A-Za-z]/g)||[]).length;
TU.addStrings({
 mr:{caiWrite:"लेखन साधने",caiFix:"व्याकरण/स्पेलिंग दुरुस्त करा",caiFormal:"औपचारिक",caiFriendly:"मैत्रीपूर्ण",caiPolite:"नम्र",caiFunny:"गमतीदार",caiShort:"थोडक्यात",caiTrTo:"भाषांतर: {l}",caiWorking:"काम सुरू आहे…",caiTyp:"आधी संदेश लिहा",caiOfflineNote:"(ऑफलाइन मर्यादित मोड — पूर्ण निकालासाठी AI जोडा)",caiTranslate:"भाषांतर करा",caiShowOrig:"मूळ दाखवा",caiTrFail:"भाषांतर झाले नाही",caiAutoOn:"आपोआप भाषांतर: चालू",caiAutoOff:"आपोआप भाषांतर: बंद",caiAutoItem:"आपोआप भाषांतर",caiSummary:"चॅटचा सारांश",caiSumTitle:"चॅट सारांश",caiNoMsgs:"सारांशासाठी पुरेसे संदेश नाहीत",caiVoiceText:"मजकूर दाखवा",caiVoiceHide:"मजकूर लपवा",caiVoiceNone:"या व्हॉइस मेसेजचा मजकूर उपलब्ध नाही (फक्त नवीन रेकॉर्ड केलेल्यांसाठी)",caiApply:"वापरा",caiOrig:"मूळ",caiRes:"निकाल",caiStats:"{n} संदेश, {p} सहभागी",caiTopics:"प्रमुख शब्द: {w}",caiQs:"न उत्तरलेले प्रश्न:",caiLast:"शेवटचे संदेश:"},
 hi:{caiWrite:"लेखन टूल्स",caiFix:"व्याकरण/स्पेलिंग सुधारें",caiFormal:"औपचारिक",caiFriendly:"दोस्ताना",caiPolite:"विनम्र",caiFunny:"मज़ेदार",caiShort:"संक्षेप में",caiTrTo:"अनुवाद: {l}",caiWorking:"काम चल रहा है…",caiTyp:"पहले संदेश लिखें",caiOfflineNote:"(ऑफ़लाइन सीमित मोड — पूरे नतीजे के लिए AI जोड़ें)",caiTranslate:"अनुवाद करें",caiShowOrig:"मूल दिखाएँ",caiTrFail:"अनुवाद नहीं हुआ",caiAutoOn:"ऑटो अनुवाद: चालू",caiAutoOff:"ऑटो अनुवाद: बंद",caiAutoItem:"ऑटो अनुवाद",caiSummary:"चैट का सार",caiSumTitle:"चैट सार",caiNoMsgs:"सार के लिए पर्याप्त संदेश नहीं",caiVoiceText:"टेक्स्ट दिखाएँ",caiVoiceHide:"टेक्स्ट छिपाएँ",caiVoiceNone:"इस वॉइस मैसेज का टेक्स्ट उपलब्ध नहीं (केवल नई रिकॉर्डिंग के लिए)",caiApply:"उपयोग करें",caiOrig:"मूल",caiRes:"नतीजा",caiStats:"{n} संदेश, {p} सदस्य",caiTopics:"मुख्य शब्द: {w}",caiQs:"बिना जवाब के सवाल:",caiLast:"आख़िरी संदेश:"},
 en:{caiWrite:"Writing tools",caiFix:"Fix grammar & spelling",caiFormal:"Formal",caiFriendly:"Friendly",caiPolite:"Polite",caiFunny:"Funny",caiShort:"Shorter",caiTrTo:"Translate: {l}",caiWorking:"Working…",caiTyp:"Type a message first",caiOfflineNote:"(limited offline mode — connect AI for full results)",caiTranslate:"Translate",caiShowOrig:"Show original",caiTrFail:"Couldn't translate",caiAutoOn:"Auto-translate: on",caiAutoOff:"Auto-translate: off",caiAutoItem:"Auto-translate",caiSummary:"Summarize chat",caiSumTitle:"Chat summary",caiNoMsgs:"Not enough messages to summarize",caiVoiceText:"Show text",caiVoiceHide:"Hide text",caiVoiceNone:"No text for this voice message (only newly recorded ones get text)",caiApply:"Use",caiOrig:"Original",caiRes:"Result",caiStats:"{n} messages, {p} people",caiTopics:"Key words: {w}",caiQs:"Unanswered questions:",caiLast:"Latest messages:"}});
TU.addIcons({wand:'<path d="M5 19L17 7M14.5 4.5l1-2 1 2 2 1-2 1-1 2-1-2-2-1zM18 12l.7-1.4L20 10l-1.3-.6L18 8l-.7 1.4L16 10l1.3.6z"/>',lang2:'<path d="M4 6h9M8.5 4v2M6 6c.5 3 2.5 5.5 5.5 7M12 6c-.5 3-3 6-7 7.5M13 20l4-9 4 9M14.5 17h5"/>'});
TU.addCSS(`
.cai-tr{margin-top:6px;padding-top:6px;border-top:1px dashed rgba(127,100,200,.4);font-size:14px;opacity:.95;font-style:italic}
.cai-tools{display:flex;flex-direction:column;gap:6px}
.cai-box{padding:10px 12px;border-radius:12px;background:var(--soft);margin:6px 0;white-space:pre-wrap;line-height:1.45}
.cai-qr{display:flex;gap:8px;overflow-x:auto;padding:6px 10px 2px;scrollbar-width:none;flex:none;background:var(--surface)}
.cai-qr button{white-space:nowrap;padding:7px 14px;border-radius:99px;background:var(--soft);color:var(--accent);font-weight:600;border:1px solid var(--line);font-size:14px}
.cai-vt{margin-top:6px;font-size:13.5px;font-style:italic}.cai-vb{font-size:12px;color:var(--accent);font-weight:600;background:none;padding:2px 0}
.cai-note{font-size:12px;color:var(--muted);margin-top:6px}
`,"cai-css");
const NOAI=e=>e&&e.message==="noai";
/* ---------- offline helpers ---------- */
const PHR=[["how are you","तू कसा आहेस","आप कैसे हैं"],["good morning","शुभ सकाळ","सुप्रभात"],["good night","शुभ रात्री","शुभ रात्रि"],["thank you","धन्यवाद","धन्यवाद"],["thanks","आभार","शुक्रिया"],["welcome","स्वागत आहे","स्वागत है"],["yes","हो","हाँ"],["no","नाही","नहीं"],["ok","ठीक आहे","ठीक है"],["hello","नमस्कार","नमस्ते"],["hi","नमस्कार","नमस्ते"],["bye","पुन्हा भेटू","फिर मिलेंगे"],["where are you","तू कुठे आहेस","तुम कहाँ हो"],["what are you doing","काय करतोयस","क्या कर रहे हो"],["i am fine","मी ठीक आहे","मैं ठीक हूँ"],["call me","मला फोन कर","मुझे फोन करो"],["sorry","माफ करा","माफ़ कीजिए"],["please","कृपया","कृपया"],["i love you","माझं तुझ्यावर प्रेम आहे","मुझे तुमसे प्यार है"],["congratulations","अभिनंदन","बधाई हो"],["happy birthday","वाढदिवसाच्या शुभेच्छा","जन्मदिन मुबारक"],["see you soon","लवकरच भेटू","जल्द मिलेंगे"],["come fast","लवकर ये","जल्दी आओ"],["what happened","काय झालं","क्या हुआ"],["i am coming","मी येतोय","मैं आ रहा हूँ"],["have you eaten","जेवलास का","खाना खाया"],["good afternoon","शुभ दुपार","शुभ दोपहर"],["take care","काळजी घे","ध्यान रखना"]];
const norm=s=>String(s).toLowerCase().replace(/[.!?,।]+$/g,"").trim();
function offlineTranslate(text,to){
  const n=norm(text);
  for(const [en,mr,hi] of PHR){
    const arr={en,mr,hi};
    for(const k of ["en","mr","hi"])if(norm(arr[k])===n&&k!==to)return arr[to]}
  return null}
function offlineFix(text){
  let s=text.replace(/\s{2,}/g," ").replace(/\s+([,.!?;:।])/g,"$1").replace(/([!?.])\1{2,}/g,"$1$1$1").trim();
  const typos={teh:"the",recieve:"receive",definately:"definitely",wierd:"weird",becuase:"because",thier:"their",adn:"and",seperate:"separate",occured:"occurred",tommorow:"tomorrow",untill:"until",wich:"which",alot:"a lot",goin:"going",im:"I'm",dont:"don't",cant:"can't",wont:"won't",ur:"your",u:"you",pls:"please",thx:"thanks"};
  s=s.replace(/\b[A-Za-z']+\b/g,w=>typos[w.toLowerCase()]!=null?(w==="u"||w==="ur"?typos[w.toLowerCase()]:typos[w.toLowerCase()]):w);
  s=s.replace(/\bi\b/g,"I");
  if(/^[a-z]/.test(s))s=s[0].toUpperCase()+s.slice(1);
  if(lat(s)>dev(s)&&/[A-Za-z0-9]$/.test(s)&&s.split(" ").length>3)s+=".";
  return s}
function offlineTone(text,tone){
  const mr=dev(text)>lat(text);let s=text.trim();
  if(tone==="short")return s.replace(/\b(please|kindly|actually|basically|really|very|just|कृपया|खरं तर)\b\s*/gi,"").replace(/\s{2,}/g," ").trim();
  if(tone==="formal"||tone==="polite")return mr?"कृपया "+s.replace(/[.!]+$/,"")+". धन्यवाद.":"Dear Sir/Madam, "+s.charAt(0).toLowerCase()+s.slice(1).replace(/[.!]+$/,"")+". Thank you.";
  if(tone==="friendly")return mr?s.replace(/[.]+$/,"")+" 😊":"Hey! "+s+" 😊";
  if(tone==="funny")return s+" 😂😜";
  return s}
/* ---------- AI wrappers ---------- */
async function ask(sys,prompt){return (await TA.ai.complete([{role:"user",content:prompt}],{system:sys})).trim()}
async function translate(text,to){
  try{return {text:await ask("You are a translator. Output only the translation, no quotes or notes.","Translate into "+LN[to]+":\n"+text)}}
  catch(e){const o=offlineTranslate(text,to);if(o)return {text:o,offline:true};throw e}}
TA.translate=translate;
/* ---------- writing tools (composer) ---------- */
function writingTools(ta,api){
  const text=ta.value.trim();if(!text){toast(t("caiTyp"));return}
  const run=async(label,fn)=>{
    const box=h("div",{class:"cai-box",id:"caiRes",text:t("caiWorking")});let out="";
    const sh=sheet({title:label,body:h("div",null,h("div",{class:"cai-note",text:t("caiOrig")}),h("div",{class:"cai-box",text:text}),h("div",{class:"cai-note",text:t("caiRes")}),box,h("div",{style:"display:flex;gap:8px"},
      h("button",{type:"button",class:"btn",id:"caiApply",onclick:()=>{if(out){ta.value=out;ta.dispatchEvent(new Event("input"));ta.focus()}sh.close()}},t("caiApply"))))});
    try{const r=await fn();out=r.text||r;box.textContent=out+(r.offline?"\n"+t("caiOfflineNote"):"")}
    catch(e){if(NOAI(e)){out="";box.textContent=t("caiTrFail")+" "+t("caiOfflineNote")}else box.textContent=t("caiTrFail")}};
  const tone=(name,key)=>async()=>{
    try{return {text:await ask("You rewrite chat messages. Keep the same language and meaning. Output only the rewritten message.","Rewrite in a "+name+" tone:\n"+text)}}
    catch(e){if(NOAI(e))return {text:offlineTone(text,key),offline:true};throw e}};
  const items=[
   {icon:"check",label:t("caiFix"),fn:()=>run(t("caiFix"),async()=>{try{return {text:await ask("You fix grammar and spelling. Keep language, meaning and style. Output only the corrected text.","Fix:\n"+text)}}catch(e){if(NOAI(e))return {text:offlineFix(text),offline:true};throw e}})},
   {icon:"wand",label:t("caiFormal"),fn:()=>run(t("caiFormal"),tone("formal, professional","formal"))},
   {icon:"wand",label:t("caiFriendly"),fn:()=>run(t("caiFriendly"),tone("friendly, warm","friendly"))},
   {icon:"wand",label:t("caiPolite"),fn:()=>run(t("caiPolite"),tone("very polite and respectful","polite"))},
   {icon:"wand",label:t("caiFunny"),fn:()=>run(t("caiFunny"),tone("funny, light-hearted","funny"))},
   {icon:"wand",label:t("caiShort"),fn:()=>run(t("caiShort"),tone("short and concise","short"))}];
  ["mr","hi","en"].forEach(l=>items.push({icon:"lang2",label:t("caiTrTo",{l:{mr:"मराठी",hi:"हिन्दी",en:"English"}[l]}),fn:()=>run(t("caiTrTo",{l:LN[l]}),()=>translate(text,l))}));
  actionSheet(t("caiWrite"),items)}
/* ---------- smart quick replies ---------- */
const QR={mr:{q:["हो","नाही","नंतर सांगतो"],greet:["नमस्कार!","कसा आहेस?","बोल"],thanks:["स्वागत आहे","काही नाही","😊"],time:["येतो","5 मिनिटांत","आत्ता नाही"],def:["ठीक आहे","👍","बघतो"]},
 hi:{q:["हाँ","नहीं","बाद में बताता हूँ"],greet:["नमस्ते!","कैसे हो?","बोलो"],thanks:["स्वागत है","कोई बात नहीं","😊"],time:["आता हूँ","5 मिनट में","अभी नहीं"],def:["ठीक है","👍","देखता हूँ"]},
 en:{q:["Yes","No","Will tell you later"],greet:["Hello!","How are you?","Tell me"],thanks:["You're welcome","No problem","😊"],time:["Coming","In 5 minutes","Not now"],def:["Okay","👍","Will check"]}};
function ruleReplies(m){
  const L=TI.base||"mr",s=(m.text||"").toLowerCase(),pack=QR[L]||QR.en;
  if(/\?|का\b|कसा|कसे|काय|कुठे|कधी|क्या|कहाँ|कब|कैसे/.test(s)){if(/(when|कधी|कब|time|वेळ|वाजता)/.test(s))return pack.time;return pack.q}
  if(/(thank|आभार|धन्यवाद|शुक्रिया)/.test(s))return pack.thanks;
  if(/^(hi|hello|hey|नमस्कार|नमस्ते|हाय|good morning|शुभ)/.test(s))return pack.greet;
  return pack.def}
function quickReplies(st,ta,c,api){
  if(!st.comp||(st.caiBar&&st.caiBar.isConnected))return;
  const bar=h("div",{class:"cai-qr",id:"caiQr",hidden:true});st.comp.parentNode.insertBefore(bar,st.comp);st.caiBar=bar;
  st.caiApi=api}
function paintQR(st,msgs){
  const bar=st.caiBar;if(!bar||!TA.canWrite())return;
  const last=[...msgs].reverse().find(m=>m.kind!=="system");
  if(!last||last.by===S.myId||last.kind==="image"||last.kind==="audio"||Date.now()-(last.ts||0)>20*60000){bar.hidden=true;return}
  if(bar.dataset.mid===last.id)return;bar.dataset.mid=last.id;
  const show=list=>{bar.textContent="";list.slice(0,3).forEach(x=>bar.append(h("button",{type:"button",class:"cai-q",onclick:()=>{TA.chatSend({kind:"text",text:x});bar.hidden=true}},x)));bar.hidden=!list.length};
  show(ruleReplies(last));
  TA.ai.mode().then(async md=>{if(md==="offline")return;
    try{const r=await TA.ai.json('Chat message: "'+last.text+'"\nSuggest 3 very short natural reply options (max 5 words each) in the same language as the message. JSON array of 3 strings.',{system:"You suggest quick chat replies."});
      if(Array.isArray(r)&&r.length&&bar.dataset.mid===last.id)show(r.map(String))}catch(e){}})}
/* ---------- translation of messages ---------- */
const trCache=LS.get("tr",{});
const autoOn=cid=>!!LS.get("auto",{})[cid];
function needs(text,to){ // does the text look like a different language/script than 'to'?
  if(to==="en")return dev(text)>0&&dev(text)>=lat(text)*.5;
  return lat(text)>=4&&lat(text)>dev(text)}
async function trMsg(m,box,force){
  const to=TI.base||"mr";
  if(trCache[m.id]){showTr(box,trCache[m.id]);return}
  try{const r=await translate(m.text,to);trCache[m.id]=r.text;LS.set("tr",trCache);showTr(box,r.text)}catch(e){if(force)toast(t("caiTrFail"))}}
function showTr(box,text){let e=box.querySelector(".cai-tr");if(!e){e=h("div",{class:"cai-tr"});const meta=box.querySelector(".meta");box.insertBefore(e,meta)}e.textContent=text}
/* ---------- voice note text ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let sr=null,srText="";
function startSR(){stopSR();if(!SR)return;srText="";try{sr=new SR();sr.lang=TI.tr?TI.tr.locale():({mr:"mr-IN",hi:"hi-IN",en:"en-IN"}[TI.lang||"mr"]);sr.continuous=true;sr.interimResults=true;
  sr.onresult=e=>{let s="";for(const r of e.results)s+=r[0].transcript;srText=s.trim()};sr.onend=()=>{};sr.onerror=()=>{};sr.start()}catch(e){sr=null}}
function stopSR(){try{sr&&sr.stop()}catch(e){}sr=null}
/* ---------- chat summary ---------- */
async function summarize(c){
  const msgs=TA.chatMsgs().filter(m=>m.kind==="text"&&m.text).slice(-80);
  if(msgs.length<3){toast(t("caiNoMsgs"));return}
  const box=h("div",{class:"cai-box",id:"caiSum",text:t("caiWorking")});
  sheet({title:t("caiSumTitle"),body:box});
  const lines=msgs.map(m=>TA.nm(m.by)+": "+m.text).join("\n").slice(-6000);
  try{box.textContent=await ask("You summarize chat conversations in 4-6 short bullet points. Use the language most used in the chat.","Summarize this chat:\n"+lines)}
  catch(e){
    const ppl=new Set(msgs.map(m=>m.by));const words={};
    msgs.forEach(m=>(m.text.toLowerCase().match(/[\p{L}ऀ-ॿ]{4,}/gu)||[]).forEach(w=>words[w]=(words[w]||0)+1));
    const top=Object.entries(words).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]).join(", ");
    const qs=msgs.filter((m,i)=>/\?/.test(m.text)&&!msgs.slice(i+1).some(n=>n.by!==m.by)).slice(-3).map(m=>"• "+TA.nm(m.by)+": "+m.text);
    box.textContent=[t("caiStats",{n:msgs.length,p:ppl.size}),top?t("caiTopics",{w:top}):"",qs.length?t("caiQs")+"\n"+qs.join("\n"):"",t("caiLast"),...msgs.slice(-3).map(m=>"• "+TA.nm(m.by)+": "+m.text.slice(0,80)),"",t("caiOfflineNote")].filter(x=>x!=="").join("\n")}}
/* ---------- hooks ---------- */
X.composer.push((st,ta,c,api)=>{
  const btn=h("button",{type:"button",class:"ib",id:"caiWriteBtn","aria-label":t("caiWrite"),onclick:()=>writingTools(ta,api)},icon("wand",22));
  const clip=st.comp.querySelector("#clipBtn");if(clip)st.comp.insertBefore(btn,clip);
  quickReplies(st,ta,c,api);
  const act=st.comp.querySelector("#sendBtn");if(act)act.addEventListener("click",()=>{if(act.dataset.mode==="mic")startSR()},true)});
X.onMsgs.push((msgs,c)=>{const st=TA.chatCur&&TA.chatCur();if(st)paintQR(st,msgs)});
X.onClose.push(()=>stopSR());
X.menuItems.push(c=>({icon:"lang2",label:t("caiAutoItem")+": "+(autoOn(c.id)?t("caiAutoOn"):t("caiAutoOff")).split(": ")[1],fn:()=>{const a=LS.get("auto",{});a[c.id]=!a[c.id];LS.set("auto",a);toast(a[c.id]?t("caiAutoOn"):t("caiAutoOff"));TA.chatRedraw()}}));
X.menuItems.push(c=>({icon:"wand",label:t("caiSummary"),fn:()=>summarize(c)}));
X.msgItems.push((m,c)=>m.kind==="text"&&m.text?{icon:"lang2",label:t("caiTranslate"),fn:()=>{const b=document.querySelector('[data-mid="'+m.id+'"]');if(b)trMsg(m,b,true)}}:null);
X.beforeSend.push(async(doc)=>{if(doc.kind==="audio"){stopSR();if(srText){doc=Object.assign({},doc,{tr:srText.slice(0,600)});srText="";return doc}}});
X.decorate.push((b,m,c)=>{
  if(m.kind==="text"&&m.text&&m.by!==S.myId&&c&&(autoOn(c.id)||trCache[m.id])&&needs(m.text,TI.base||"mr"))trMsg(m,b,false);
  if(m.kind==="audio"){
    const vb=h("button",{type:"button",class:"cai-vb","data-vt":m.id,onclick:e=>{e.stopPropagation();let e2=b.querySelector(".cai-vt");
      if(e2){e2.remove();vb.textContent=t("caiVoiceText");return}
      e2=h("div",{class:"cai-vt",text:m.tr||t("caiVoiceNone")});b.insertBefore(e2,b.querySelector(".meta"));vb.textContent=t("caiVoiceHide")}},t("caiVoiceText"));
    b.insertBefore(vb,b.querySelector(".meta"))}});
window.__cai={offlineFix,offlineTone,offlineTranslate,ruleReplies,needs};
})();

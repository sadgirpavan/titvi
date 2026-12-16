/* Titvi AI: assistant chat (text, voice, image) + shared engine TA.ai for other modules (translate, summary, tone...).
   Engine layers: 1) claude.ai "sample" capability (when published as artifact)  2) window.TITVI_AI_ENDPOINT (free Cloudflare Worker, see server/ai-worker.js)  3) offline rule-based assistant. */
(function(){
"use strict";
if(!window.TA||!TA.features)return;
const {h,icon,toast}=TU;const t=(k,v)=>TI.t(k,v);
const LS={get(k,d){try{const v=localStorage.getItem("titvi.ai."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.ai."+k,JSON.stringify(v))}catch(e){}}};
const LANGN={mr:"Marathi",hi:"Hindi",en:"English"};
const SYS=()=>"You are Titvi AI, a friendly, concise assistant inside the Titvi messenger app. Reply in the same language the user writes in (default "+(LANGN[TI.lang]||(TI.tr&&TI.tr.by(TI.lang)&&TI.tr.by(TI.lang).en)||"English")+"). Keep answers short and clear. For images, describe and answer questions about them.";
/* ---------- engine ---------- */
let sampleNS;
async function getSample(){
  if(sampleNS!==undefined)return sampleNS;
  try{sampleNS=window.claude&&window.claude.use?await window.claude.use("sample"):null}catch(e){sampleNS=null}
  return sampleNS||null}
function blobFromDataUrl(u){const [m,b]=u.split(",");const bin=atob(b),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:(m.match(/:(.*?);/)||[])[1]||"image/jpeg"})}
async function viaSample(messages,opt){
  const s=await getSample();if(!s)throw new Error("nosample");
  const o={cache:false};
  if(opt.image){try{const lim=await s.limits();if(lim&&lim.images)o.images=[blobFromDataUrl(opt.image)]}catch(e){}}
  if(opt.onText)o.onText=x=>opt.onText(x.text);
  const input=messages.length===1?messages[0].content:messages;
  const sys=opt.system||SYS();
  const first=Array.isArray(input)?input.slice():[{role:"user",content:input}];
  first[0]={role:"user",content:"[Instructions: "+sys+"]\n\n"+first[0].content};
  const r=await s(first,o);return r.text}
async function viaEndpoint(messages,opt){
  const url=window.TITVI_AI_ENDPOINT||LS.get("endpoint","");if(!url)throw new Error("noendpoint");
  const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),30000);
  try{const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({system:opt.system||SYS(),messages,image:opt.image||null,lang:TI.lang}),signal:ctl.signal});
    if(!r.ok)throw new Error("http "+r.status);const j=await r.json();if(!j.text)throw new Error("empty");return j.text}finally{clearTimeout(to)}}
const eng={
  async mode(){if(await getSample())return "sample";if(window.TITVI_AI_ENDPOINT||LS.get("endpoint",""))return "endpoint";return "offline"},
  /* returns text; throws Error("noai") when only offline mode exists (callers decide a fallback) */
  async complete(messages,opt){
    opt=opt||{};if(typeof messages==="string")messages=[{role:"user",content:messages}];
    const m=await eng.mode();
    if(m==="sample")return await viaSample(messages,opt);
    if(m==="endpoint")return await viaEndpoint(messages,opt);
    throw new Error("noai")},
  async json(prompt,opt){const x=await eng.complete(prompt+"\nReturn ONLY valid JSON, no markdown.",opt);const m=x.match(/[\[{][\s\S]*[\]}]/);return JSON.parse(m?m[0]:x)},
  offline:null};
TA.ai=eng;
TA.aiExt=TA.aiExt||{tools:[],intercept:null};
/* ---------- offline assistant ---------- */
const DEV="०१२३४५६७८९";
const norm=s=>String(s).replace(/[०-९]/g,c=>DEV.indexOf(c)).replace(/×/g,"*").replace(/(\d)\s*[xX]\s*(?=\d)/g,"$1*").replace(/÷/g,"/");
function calc(src){
  const s=norm(src).replace(/\s+/g,"").replace(/,/g,"");let i=0;
  const peek=()=>s[i];
  function num(){const m=/^\d+(\.\d+)?/.exec(s.slice(i));if(!m)throw 0;i+=m[0].length;return parseFloat(m[0])}
  function atom(){if(peek()==="("){i++;const v=expr();if(peek()!==")")throw 0;i++;return v}
    if(s.startsWith("sqrt(",i)||s.startsWith("√(",i)){i+=s[i]==="√"?2:5;const v=expr();if(peek()!==")")throw 0;i++;return Math.sqrt(v)}
    if(s[i]==="√"){i++;return Math.sqrt(atom())}
    return num()}
  function pow(){let b=atom();while(peek()==="^"){i++;b=Math.pow(b,factor())}if(peek()==="%"&&!/^%[\d(]/.test(s.slice(i))){i++;b/=100}return b}
  function factor(){if(peek()==="-"){i++;return -factor()}if(peek()==="+"){i++}return pow()}
  function term(){let v=factor();while(peek()==="*"||peek()==="/"||peek()==="%"){const o=s[i++];const r=factor();v=o==="*"?v*r:o==="/"?v/r:v%r}return v}
  function expr(){let v=term();while(peek()==="+"||peek()==="-"){const o=s[i++];const r=term();v=o==="+"?v+r:v-r}return v}
  const v=expr();if(i!==s.length||!isFinite(v))throw 0;return v}
const fmtN=v=>String(Math.round(v*1e8)/1e8);
const JOKES={mr:["शिक्षक: 'तुझ्या वहीत काहीच लिहिलेले नाही?' विद्यार्थी: 'सर, मी अदृश्य शाईने लिहिलंय!'","बायको: 'मी आणि तुझा मोबाइल, दोघांत कोण जास्त आवडतं?' नवरा: 'अर्थातच तू… चार्जिंग संपेपर्यंत.'","पप्पू: 'आई, परीक्षेत मला शून्य मिळाला.' आई: 'छान, काहीतरी तर मिळाले!'"],hi:["टीचर: 'तुम्हारी कॉपी खाली क्यों है?' स्टूडेंट: 'सर, मैंने अदृश्य स्याही से लिखा है!'","पत्नी: 'मैं या तुम्हारा मोबाइल?' पति: 'तुम… जब तक चार्जिंग खत्म न हो।'"],en:["Why did the phone go to school? To get smarter!","I told my phone I need space, so it opened a new tab.","Why don't programmers like nature? Too many bugs."]};
const PROV=[["आधी पोटोबा मग विठोबा","आधी पोटपूजा, मग देवपूजा."],["असेल माझा हरी तर देईल खाटल्यावरी","देवावर पूर्ण विश्वास असेल तर तो सर्व काही देतो (पण प्रयत्न तरी करावे)."],["उचलली जीभ लावली टाळ्याला","विचार न करता बोलणे."],["गरजेल तो पडेल काय","जो नुसता मोठ्याने बोलतो तो कृती करत नाही."],["जेवढी चादर तेवढेच पाय पसरावे","आपल्या कुवतीप्रमाणे खर्च करावा."],["थेंबे थेंबे तळे साचे","थोडे थोडे साठवत गेले की मोठा साठा होतो."],["नाचता येईना अंगण वाकडे","स्वतःचा दोष दुसऱ्यावर ढकलणे."],["बडा घर पोकळ वासा","बाहेरून मोठेपणा, आतून रिकामे."]];
const FAQ=[
 [/group|ग्रुप|समूह/i,{mr:"नवीन ग्रुप: 'ग्रुप्स' टॅब → + बटण → सदस्य निवडा → नाव द्या.",hi:"नया ग्रुप: 'ग्रुप्स' टैब → + बटन → सदस्य चुनें → नाम दें।",en:"New group: Groups tab → + button → pick members → name it."}],
 [/status|स्टेटस/i,{mr:"स्टेटस: 'स्टेटस' टॅब → + → फोटो/व्हिडिओ/मजकूर निवडा. 24 तासांत आपोआप जातो.",hi:"स्टेटस: 'स्टेटस' टैब → + → फोटो/वीडियो/टेक्स्ट चुनें। 24 घंटे में अपने आप हट जाता है।",en:"Status: Status tab → + → photo/video/text. It disappears after 24 hours."}],
 [/call|कॉल|फोन/i,{mr:"कॉल: चॅट उघडा → वरच्या कोपऱ्यातील फोन/कॅमेरा चिन्ह दाबा.",hi:"कॉल: चैट खोलें → ऊपर फ़ोन/कैमरा आइकन दबाएँ।",en:"Calls: open a chat → tap the phone/camera icon at the top."}],
 [/game|गेम|खेळ|खेल/i,{mr:"गेम्स: चॅट्स टॅबवरील 'गेम्स' कार्ड दाबा — बॉटसोबत, एकाच फोनवर किंवा ऑनलाइन मित्रांसोबत खेळा.",hi:"गेम्स: चैट्स टैब पर 'गेम्स' कार्ड दबाएँ — बॉट, एक फ़ोन या ऑनलाइन दोस्तों के साथ खेलें।",en:"Games: tap the Games card on the Chats tab — play vs bot, same phone or online with friends."}],
 [/theme|थीम|वॉलपेपर|wallpaper|dark/i,{mr:"थीम/वॉलपेपर: मेनू → सेटिंग्ज → थीम / वॉलपेपर.",hi:"थीम/वॉलपेपर: मेनू → सेटिंग्स → थीम / वॉलपेपर।",en:"Theme/wallpaper: Menu → Settings → Theme / Wallpaper."}]];
function offlineReply(text,hasImage){
  const L=TI.base||"mr",q=text.trim(),lq=q.toLowerCase();
  const T=(mr,hi,en)=>({mr,hi,en}[L]);
  if(hasImage&&!q)return null;
  // math
  const pm=/(\d+(?:\.\d+)?)\s*%\s*(?:of|चे|चा|च्या|का|की|ची)\s*(\d+(?:\.\d+)?)/i.exec(norm(q));
  if(pm)return fmtN(pm[1]*pm[2]/100);
  const mathy=norm(q).replace(/(what is|calculate|किती|काय|आहे|बरोबर|=|\?|इतके|है)/gi,"").trim();
  if(/\d/.test(mathy)&&/^[\d\s+\-*/().%^√,]*(sqrt\([\d\s+\-*/().]*\))?[\d\s+\-*/().%^√,]*$/.test(mathy)&&/[+\-*/^%√]/.test(mathy)){try{return mathy.replace(/\s/g,"")+" = "+fmtN(calc(mathy))}catch(e){}}
  // time/date
  if(/^(what('?s| is) the )?(time|वेळ|समय|टाइम)|किती वाजले|कितने बजे|what time/i.test(lq)){return new Date().toLocaleTimeString(L==="en"?"en-IN":L+"-IN",{hour:"2-digit",minute:"2-digit"})}
  if(/(today|date|आज|तारीख|दिनांक|तिथी)/i.test(lq)&&/(date|तारीख|दिनांक|today|आज)/i.test(lq)&&q.length<40){return new Date().toLocaleDateString(L==="en"?"en-IN":L+"-IN",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}
  if(/^(hi|hello|hey|नमस्कार|नमस्ते|हाय|हॅलो|हेलो)\b/i.test(lq))return T("नमस्कार! मी टिटवी AI. मला काहीही विचारा.","नमस्ते! मैं टिटवी AI हूँ। कुछ भी पूछिए।","Hello! I'm Titvi AI. Ask me anything.");
  if(/(who are you|तू कोण|तुम कौन|तुझे नाव|तुम्हारा नाम|your name)/i.test(lq))return T("मी टिटवी AI — टिटवी मेसेंजरमधील तुमचा सहाय्यक.","मैं टिटवी AI हूँ — टिटवी मैसेंजर का आपका सहायक।","I'm Titvi AI, your assistant inside the Titvi messenger.");
  if(/(joke|विनोद|जोक|चुटकुला)/i.test(lq)){const a=JOKES[L]||JOKES.en;return a[Math.floor(Math.random()*a.length)]}
  if(/(म्हण|proverb|कहावत)/i.test(lq)){const p=PROV[Math.floor(Math.random()*PROV.length)];return p[0]+" — "+p[1]}
  for(const [re,ans] of FAQ)if(re.test(lq)&&/(how|कसा|कसे|कशी|कैसे|कर|बनव|करू|create|make|use)/i.test(lq))return ans[L];
  // quiz-bank knowledge
  if(window.__quiz){
    const words=lq.replace(/[?.,!]/g," ").split(/\s+/).filter(w=>w.length>2);
    let best=null,bs=0;
    for(const x of __quiz.QUES){const qt=(x.q[L]+" "+x.q.en).toLowerCase();let s=0;for(const w of words)if(qt.includes(w))s++;if(s>bs){bs=s;best=x}}
    if(best&&bs>=2&&bs>=words.length*.6)return best.q[L]+"\n→ "+best.o[0][L]}
  return null}
/* ---------- image helpers ---------- */
function fileToDataUrl(file,max){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,(max||1024)/Math.max(im.width,im.height));const c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);res({url:c.toDataURL("image/jpeg",.82),canvas:c})};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
function describeOffline({canvas}){
  const w=canvas.width,hh=canvas.height,d=canvas.getContext("2d").getImageData(0,0,w,hh).data;let r=0,g=0,b=0,n=0;
  for(let i=0;i<d.length;i+=40){r+=d[i];g+=d[i+1];b+=d[i+2];n++}r/=n;g/=n;b/=n;
  const lum=(r+g+b)/3,dom=r>g*1.15&&r>b*1.15?t("aiRed"):g>r*1.1&&g>b*1.1?t("aiGreen"):b>r*1.1&&b>g*1.1?t("aiBlue"):lum>170?t("aiLight"):lum<80?t("aiDark"):t("aiMixed");
  return t("aiImgOffline",{w,h:hh,c:dom})}
window.__ai={calc,offlineReply};
/* ---------- strings / css ---------- */
TU.addStrings({
 mr:{aiTitle:"टिटवी AI",aiHello:"नमस्कार! मी टिटवी AI. प्रश्न विचारा, फोटो दाखवा किंवा बोलून संवाद साधा.",aiPh:"प्रश्न लिहा…",aiMicOn:"ऐकत आहे…",aiNoMic:"या डिव्हाइसवर आवाज ओळख उपलब्ध नाही",aiClear:"संभाषण पुसायचे?",aiClearOk:"पुसा",aiThinking:"विचार करत आहे…",aiOnline:"ऑनलाइन AI",aiOffline:"ऑफलाइन बेसिक मोड",aiOffNote:"ऑफलाइन मोडमध्ये गणित, वेळ/तारीख, सामान्य ज्ञान, म्हणी आणि ॲप मदत चालते. सध्या फक्त हीच मर्यादित उत्तरे मिळतात.",aiNoAnswer:"हे ऑफलाइन मोडमध्ये सांगता येत नाही. पूर्ण AI जोडल्यावर मी उत्तर देऊ शकेन.",aiErr:"AI शी संपर्क झाला नाही. पुन्हा प्रयत्न करा.",aiVoiceOn:"आवाजी संवाद चालू",aiVoiceOff:"आवाजी संवाद बंद",aiS1:"महाराष्ट्राची राजधानी कोणती?",aiS2:"25 × 48 किती?",aiS3:"एखादी मराठी म्हण सांगा",aiS4:"ग्रुप कसा बनवायचा?",aiS5:"एक विनोद सांगा",aiAttach:"फोटो जोडा",aiImgOffline:"फोटो {w}×{h}. प्रमुख रंगसंगती: {c}. फोटोतील वस्तू ओळखण्यासाठी ऑनलाइन AI लागेल.",aiRed:"लालसर",aiGreen:"हिरवट",aiBlue:"निळसर",aiLight:"फिकट/उजळ",aiDark:"गडद",aiMixed:"मिश्र",aiPhoto:"📷 फोटो",aiAskImg:"या फोटोबद्दल सांगा"},
 hi:{aiTitle:"टिटवी AI",aiHello:"नमस्ते! मैं टिटवी AI हूँ। सवाल पूछें, फोटो दिखाएँ या बोलकर बात करें।",aiPh:"सवाल लिखें…",aiMicOn:"सुन रहा हूँ…",aiNoMic:"इस डिवाइस पर आवाज़ पहचान उपलब्ध नहीं",aiClear:"बातचीत मिटाएँ?",aiClearOk:"मिटाएँ",aiThinking:"सोच रहा हूँ…",aiOnline:"ऑनलाइन AI",aiOffline:"ऑफ़लाइन बेसिक मोड",aiOffNote:"ऑफ़लाइन मोड में गणित, समय/तारीख, सामान्य ज्ञान, कहावतें और ऐप मदद चलती है। अभी केवल यही सीमित उत्तर मिलते हैं।",aiNoAnswer:"यह ऑफ़लाइन मोड में नहीं बता सकता। पूर्ण AI जुड़ने पर जवाब दे पाऊँगा।",aiErr:"AI से संपर्क नहीं हुआ। फिर कोशिश करें।",aiVoiceOn:"आवाज़ी बातचीत चालू",aiVoiceOff:"आवाज़ी बातचीत बंद",aiS1:"महाराष्ट्र की राजधानी कौन सी है?",aiS2:"25 × 48 कितना?",aiS3:"कोई कहावत सुनाओ",aiS4:"ग्रुप कैसे बनाएँ?",aiS5:"एक चुटकुला सुनाओ",aiAttach:"फोटो जोड़ें",aiImgOffline:"फोटो {w}×{h}. मुख्य रंग: {c}. फोटो में चीज़ें पहचानने के लिए ऑनलाइन AI चाहिए।",aiRed:"लालिमा",aiGreen:"हरा",aiBlue:"नीला",aiLight:"हल्का/उजला",aiDark:"गहरा",aiMixed:"मिश्रित",aiPhoto:"📷 फोटो",aiAskImg:"इस फोटो के बारे में बताओ"},
 en:{aiTitle:"Titvi AI",aiHello:"Hello! I'm Titvi AI. Ask a question, show a photo or talk to me.",aiPh:"Type a question…",aiMicOn:"Listening…",aiNoMic:"Voice recognition isn't available on this device",aiClear:"Clear this conversation?",aiClearOk:"Clear",aiThinking:"Thinking…",aiOnline:"Online AI",aiOffline:"Offline basic mode",aiOffNote:"Offline mode handles maths, time/date, general knowledge, proverbs and app help. Only these limited answers are available right now.",aiNoAnswer:"I can't answer that in offline mode. Once the full AI is connected I can.",aiErr:"Couldn't reach the AI. Try again.",aiVoiceOn:"Voice chat on",aiVoiceOff:"Voice chat off",aiS1:"What is the capital of Maharashtra?",aiS2:"What is 25 × 48?",aiS3:"Tell me a Marathi proverb",aiS4:"How do I create a group?",aiS5:"Tell me a joke",aiAttach:"Add photo",aiImgOffline:"Photo {w}×{h}. Dominant tone: {c}. Recognising objects needs online AI.",aiRed:"reddish",aiGreen:"greenish",aiBlue:"bluish",aiLight:"light/bright",aiDark:"dark",aiMixed:"mixed",aiPhoto:"📷 Photo",aiAskImg:"Tell me about this photo"}});
TU.addCSS(`
.ai-msgs{flex:1;overflow-y:auto;padding:12px 12px 6px;display:flex;flex-direction:column;gap:8px;min-height:0}
.ai-b{max-width:84%;padding:10px 13px;border-radius:18px;line-height:1.45;white-space:pre-wrap;word-break:break-word;font-size:15px}
.ai-b.bot{align-self:flex-start;background:var(--soft);color:var(--text);border-bottom-left-radius:6px}
.ai-b.me{align-self:flex-end;background:var(--grad);color:#fff;border-bottom-right-radius:6px}
.ai-b img{display:block;max-width:100%;border-radius:12px;margin-bottom:6px}
.ai-b.typing{opacity:.7}
.ai-sug{display:flex;gap:8px;flex-wrap:wrap;padding:6px 12px}
.ai-sug button{padding:8px 13px;border-radius:99px;background:var(--surface);border:1px solid var(--line);font-size:13.5px;color:var(--accent);font-weight:500}
.ai-mode{padding:6px 14px;font-size:12px;color:var(--muted);display:flex;gap:6px;align-items:center;flex:none}
.ai-mode i{width:8px;height:8px;border-radius:50%;background:#1F9D63;display:inline-block}.ai-mode.off i{background:#F59E0B}
.ai-comp{display:flex;gap:8px;align-items:flex-end;padding:8px 10px calc(10px + var(--sab));border-top:1px solid var(--line);background:var(--surface);flex:none}
.ai-comp textarea{flex:1;border:1px solid var(--line);border-radius:20px;padding:10px 14px;font:inherit;resize:none;max-height:110px;background:var(--bg);color:var(--text);outline:none}
.ai-comp .rb{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--accent);flex:none}
.ai-comp .rb.go{background:var(--grad);color:#fff}
.ai-comp .rb.rec{background:#E11D48;color:#fff;animation:nwPulse 1s infinite}
.ai-prev{padding:6px 12px 0;display:flex;gap:8px;align-items:center}
.ai-prev img{height:56px;border-radius:10px}
`,"ai-css");
TU.addIcons({ai_img:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>'});
/* ---------- speech ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const rl=()=>TI.tr?TI.tr.locale():({mr:"mr-IN",hi:"hi-IN",en:"en-IN"}[TI.lang||"mr"]);
function speak(text,done){
  try{if(!window.speechSynthesis){done&&done();return}
    speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replace(/[\u{1F300}-\u{1FAFF}]/gu,""));u.lang=rl();
    const vs=speechSynthesis.getVoices();const v=vs.find(x=>x.lang===u.lang)||vs.find(x=>x.lang.startsWith(u.lang.slice(0,2)))||vs.find(x=>x.lang.startsWith("hi"));if(v)u.voice=v;
    u.onend=u.onerror=()=>done&&done();speechSynthesis.speak(u)}catch(e){done&&done()}}
/* ---------- ui ---------- */
function open(){
  let hist=LS.get("hist",[]);let img=null,busy=false,voice=false,rec=null,mode="offline";
  const sc=TA.features.screen({id:"aiScreen",title:t("aiTitle"),sub:t("fx_aiD"),
    right:[h("button",{type:"button",class:"ib",id:"aiVoice","aria-label":"Voice assistant",onclick:toggleVoice},icon("volume",22)),h("button",{type:"button",class:"ib",id:"aiClear","aria-label":"clear",onclick:clear},icon("trash",21))],
    onClose:()=>{try{rec&&rec.abort()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}});
  const modeEl=h("div",{class:"ai-mode",id:"aiMode"});
  const msgs=h("div",{class:"ai-msgs",id:"aiMsgs"});
  const ta=h("textarea",{id:"aiInput",rows:1,placeholder:t("aiPh"),oninput:()=>{ta.style.height="auto";ta.style.height=Math.min(110,ta.scrollHeight)+"px";upd()},onkeydown:e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}}});
  const file=h("input",{type:"file",accept:"image/*",hidden:true,id:"aiFile",onchange:async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;try{img=await fileToDataUrl(f,1024);preview()}catch(x){}}});
  const prev=h("div",{class:"ai-prev",id:"aiPrev",hidden:true});
  const attach=h("button",{type:"button",class:"rb",id:"aiAttach","aria-label":t("aiAttach"),onclick:()=>file.click()},icon("ai_img",22));
  const mic=h("button",{type:"button",class:"rb",id:"aiMic","aria-label":"mic",onclick:()=>listen()},icon("mic",22));
  const sendB=h("button",{type:"button",class:"rb go",id:"aiSend","aria-label":"send",onclick:()=>send()},icon("send",21));
  const api={bubble:(...a)=>bubble(...a),speak:(x,d)=>speak(x,d),hist:()=>hist,pushHist:(r,tx)=>{hist.push({r,t:tx});hist=hist.slice(-60);LS.set("hist",hist.map(m=>({r:m.r,t:m.t,i:null})))},mode:()=>mode,scroll:()=>{msgs.scrollTop=msgs.scrollHeight},voice:()=>voice,listen:()=>listen(),lang:()=>rl()};
  const toolsEl=h("div",{class:"ai-tools",id:"aiTools"},(TA.aiExt.tools||[]).map(tl=>h("button",{type:"button",class:"ai-tool",id:"aiTool_"+tl.id,onclick:()=>tl.run(api)},icon(tl.icon,18),h("span",{text:tl.label()}))));
  sc.body.append(modeEl,toolsEl,msgs,prev,file,h("div",{class:"ai-comp"},attach,ta,mic,sendB));
  function upd(){}
  function preview(){prev.textContent="";prev.hidden=!img;if(img){prev.append(h("img",{src:img.url,alt:""}),h("button",{type:"button",class:"ib",onclick:()=>{img=null;preview()}},icon("close",18)))}}
  function bubble(role,text,imgUrl){const b=h("div",{class:"ai-b "+role},imgUrl?h("img",{src:imgUrl,alt:""}):null,text);msgs.append(b);msgs.scrollTop=msgs.scrollHeight;return b}
  function draw(){
    msgs.textContent="";bubble("bot",t("aiHello"));
    hist.forEach(m=>bubble(m.r==="u"?"me":"bot",m.t,m.i));
    if(!hist.length){const sg=h("div",{class:"ai-sug",id:"aiSug"},["aiS1","aiS2","aiS3","aiS4","aiS5"].map(k=>h("button",{type:"button",onclick:()=>{ta.value=t(k);send()}},t(k))));msgs.append(sg)}
    msgs.scrollTop=msgs.scrollHeight}
  async function refreshMode(){mode=await eng.mode();modeEl.textContent="";modeEl.classList.toggle("off",mode==="offline");modeEl.append(h("i"),h("span",{text:mode==="offline"?t("aiOffline")+" — "+t("aiOffNote"):t("aiOnline")}))}
  async function clear(){if(await TU.confirm({title:t("aiClear"),ok:t("aiClearOk")})){hist=[];LS.set("hist",[]);draw()}}
  function toggleVoice(){voice=!voice;document.getElementById("aiVoice").style.color=voice?"var(--accent)":"";toast(voice?t("aiVoiceOn"):t("aiVoiceOff"));if(!voice){try{speechSynthesis.cancel();rec&&rec.abort()}catch(e){}}else listen()}
  function listen(){
    if(!SR){toast(t("aiNoMic"));return}
    if(rec){try{rec.stop()}catch(e){}return}
    rec=new SR();rec.lang=rl();rec.interimResults=true;rec.continuous=false;mic.classList.add("rec");ta.placeholder=t("aiMicOn");
    let finalT="";
    rec.onresult=e=>{let s="";for(const r of e.results){s+=r[0].transcript;if(r.isFinal)finalT=s}ta.value=s};
    const end=()=>{rec=null;mic.classList.remove("rec");ta.placeholder=t("aiPh");const v=finalT||ta.value;if(v.trim()&&(finalT||voice)){ta.value=v;send()}};
    rec.onend=end;rec.onerror=()=>{};
    try{rec.start()}catch(e){rec=null;mic.classList.remove("rec")}}
  async function send(){
    const text=ta.value.trim();if((!text&&!img)||busy)return;
    const im=img;ta.value="";ta.style.height="auto";img=null;preview();busy=true;
    const q=text||t("aiAskImg");
    hist.push({r:"u",t:(im?t("aiPhoto")+" ":"")+q,i:im?im.url:null});
    bubble("me",(im?t("aiPhoto")+" ":"")+q,im&&im.url);document.getElementById("aiSug")&&document.getElementById("aiSug").remove();
    if(TA.aiExt.intercept){let hd=false;try{hd=await TA.aiExt.intercept(q,im,api)}catch(e){console.error(e)}
      if(hd){busy=false;if(voice)api.listen();return}}
    const bb=bubble("bot typing",t("aiThinking"));
    let ans=null;
    try{
      if(mode!=="offline"){
        const ctxMsgs=hist.slice(-12).map(m=>({role:m.r==="u"?"user":"assistant",content:m.t}));
        ctxMsgs[ctxMsgs.length-1].content=q;
        ans=await eng.complete(ctxMsgs,{image:im&&im.url,onText:x=>{bb.classList.remove("typing");bb.textContent=x;msgs.scrollTop=msgs.scrollHeight}})}
      else{
        ans=offlineReply(q,!!im);
        if(im)ans=(ans?ans+"\n\n":"")+describeOffline(im);
        if(!ans)ans=t("aiNoAnswer")}
    }catch(e){
      ans=mode!=="offline"?(offlineReply(q,false)||t("aiErr")):t("aiErr")}
    bb.classList.remove("typing");bb.textContent=ans;msgs.scrollTop=msgs.scrollHeight;
    hist.push({r:"b",t:ans});hist=hist.slice(-60);LS.set("hist",hist.map(m=>({r:m.r,t:m.t,i:null})));
    busy=false;
    if(voice)speak(ans,()=>{if(voice)listen()})}
  draw();refreshMode();
  window.__aiCtx={send:s=>{ta.value=s;return send()},hist:()=>hist,mode:()=>mode};
}
TA.features.register({id:"ai",icon:"ai",titleKey:"fx_ai",descKey:"fx_aiD",color:"#7C3AED",open});
})();

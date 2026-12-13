/* Titvi AI tools: image generation, image editing by instruction, translation, and spoken/typed intent routing.
   Online (Cloudflare worker) = real image model. Offline = generative art made on your phone from the words. */
(function(){
"use strict";
if(!window.TA||!TA.aiExt)return;
const {h,icon,toast,sheet}=TU;const t=(k,v)=>TI.t(k,v);
TU.addStrings({
 mr:{atImg:"चित्र बनवा",atEdit:"फोटो एडिट",atTr:"भाषांतर",atImgTitle:"AI चित्र",atImgPh:"काय बनवायचे? उदा. समुद्रावर सूर्यास्त",atMake:"बनवा",atMaking:"चित्र बनवत आहे…",atOffArt:"ऑफलाइन कलाकृती (शब्दांवरून तयार). खरे फोटोसारखे चित्र ऑनलाइन AI सर्व्हरने मिळते.",atOnArt:"AI ने बनवलेले चित्र",atSave:"सेव्ह",atShare:"शेअर",atAgain:"पुन्हा",atStudio:"स्टुडिओत उघडा",atEditTitle:"फोटो एडिट",atPick:"फोटो निवडा",atInstr:"काय बदल करायचा? उदा. काळा-पांढरा कर, उजळ कर, फिरव",atApply:"लागू करा",atNoOps:"हा बदल समजला नाही. उदा.: काळा-पांढरा, सेपिया, उजळ, गडद, कॉन्ट्रास्ट, ब्लर, शार्प, फिरव, फ्लिप, चौरस, पिक्सेल, व्हिग्नेट, मजकूर: नमस्कार",atEdited:"एडिट झाले: {o}",atUndo:"मागे",atTrTitle:"भाषांतर",atTrPh:"भाषांतर करायचा मजकूर",atTo:"कोणत्या भाषेत",atGo:"भाषांतर करा",atCopy:"कॉपी",atSpeak:"ऐका",atTrNeed:"ही भाषा ऑनलाइन AI शिवाय येत नाही. मराठी, हिंदी, इंग्रजी ऑफलाइन चालते.",atTrFail:"भाषांतर करता आले नाही. ऑफलाइन मोडमध्ये फक्त सामान्य वाक्ये येतात; पूर्ण भाषांतरासाठी ऑनलाइन AI जोडा.",atNeedPhoto:"आधी फोटो निवडा",atDone:"तयार"},
 hi:{atImg:"चित्र बनाएँ",atEdit:"फ़ोटो एडिट",atTr:"अनुवाद",atImgTitle:"AI चित्र",atImgPh:"क्या बनाना है? जैसे समुद्र पर सूर्यास्त",atMake:"बनाएँ",atMaking:"चित्र बन रहा है…",atOffArt:"ऑफ़लाइन कलाकृति (शब्दों से बनी)। असली फ़ोटो जैसा चित्र ऑनलाइन AI सर्वर से मिलता है।",atOnArt:"AI से बना चित्र",atSave:"सेव",atShare:"शेयर",atAgain:"फिर से",atStudio:"स्टूडियो में खोलें",atEditTitle:"फ़ोटो एडिट",atPick:"फ़ोटो चुनें",atInstr:"क्या बदलना है? जैसे ब्लैक-व्हाइट करो, चमकाओ, घुमाओ",atApply:"लागू करें",atNoOps:"यह बदलाव समझ नहीं आया। जैसे: ब्लैक-व्हाइट, सेपिया, ब्राइट, डार्क, कॉन्ट्रास्ट, ब्लर, शार्प, घुमाओ, फ्लिप, चौकोर, पिक्सेल, विग्नेट, टेक्स्ट: नमस्ते",atEdited:"एडिट हुआ: {o}",atUndo:"वापस",atTrTitle:"अनुवाद",atTrPh:"अनुवाद करने का टेक्स्ट",atTo:"किस भाषा में",atGo:"अनुवाद करें",atCopy:"कॉपी",atSpeak:"सुनें",atTrNeed:"यह भाषा ऑनलाइन AI के बिना नहीं आती। मराठी, हिंदी, अंग्रेज़ी ऑफ़लाइन चलती हैं।",atTrFail:"अनुवाद नहीं हो सका। ऑफ़लाइन में केवल आम वाक्य आते हैं; पूरे अनुवाद के लिए ऑनलाइन AI जोड़ें।",atNeedPhoto:"पहले फ़ोटो चुनें",atDone:"तैयार"},
 en:{atImg:"Create image",atEdit:"Edit photo",atTr:"Translate",atImgTitle:"AI image",atImgPh:"What should I make? e.g. sunset over the sea",atMake:"Create",atMaking:"Making your picture…",atOffArt:"Offline artwork made from your words. Photo-like images need the online AI server.",atOnArt:"Image made by AI",atSave:"Save",atShare:"Share",atAgain:"Again",atStudio:"Open in studio",atEditTitle:"Edit photo",atPick:"Choose photo",atInstr:"What to change? e.g. make it black and white, brighten, rotate",atApply:"Apply",atNoOps:"I didn't understand that edit. Try: black and white, sepia, brighten, darken, contrast, blur, sharpen, rotate, flip, square, pixelate, vignette, text: Hello",atEdited:"Edited: {o}",atUndo:"Undo",atTrTitle:"Translate",atTrPh:"Text to translate",atTo:"Translate to",atGo:"Translate",atCopy:"Copy",atSpeak:"Listen",atTrNeed:"This language needs the online AI. Marathi, Hindi and English work offline.",atTrFail:"Couldn't translate. Offline mode only knows common phrases; connect the online AI for full translation.",atNeedPhoto:"Choose a photo first",atDone:"Done"}});
const LS={get(k,d){try{const v=localStorage.getItem("titvi.aitool."+k);return v?JSON.parse(v):d}catch(e){return d}}};
/* ================= image generation ================= */
function hash(s){let x=2166136261;for(const c of s){x^=c.codePointAt(0);x=Math.imul(x,16777619)}return x>>>0}
function rng(seed){let a=seed||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const K={
 night:/night|moon|star|dark|रात्र|रात|चंद्र|चांद|तारे|तारा/i,sunset:/sunset|sunrise|dusk|dawn|evening|सूर्यास्त|सूर्योदय|संध्याकाळ|शाम/i,sea:/sea|ocean|beach|wave|water|समुद्र|सागर|लाट|किनारा|पाणी/i,
 mountain:/mountain|hill|peak|valley|डोंगर|पर्वत|पहाड|दरी/i,forest:/forest|tree|jungle|green|nature|जंगल|झाड|वन|हिरव/i,flower:/flower|garden|rose|lotus|फूल|फुल|बाग|गुलाब|कमळ/i,
 city:/city|building|town|street|skyline|शहर|इमारत|नगर/i,rain:/rain|storm|cloud|monsoon|पाऊस|पावसाळा|ढग|बारिश|बादल/i,snow:/snow|winter|ice|बर्फ|हिवाळा|सर्दी/i,desert:/desert|sand|camel|वाळवंट|रेगिस्तान/i,sun:/sun|day|bright|सूर्य|सूरज|दिवस/i};
const themeOf=p=>{const o={};for(const k in K)o[k]=K[k].test(p);return o};
function art(prompt,W,Hh){
  const cv=document.createElement("canvas");cv.width=W=W||640;cv.height=Hh=Hh||640;const g=cv.getContext("2d");
  const th=themeOf(prompt),R=rng(hash(prompt)),pk=(a)=>a[Math.floor(R()*a.length)];
  const any=Object.values(th).some(Boolean);if(!any){th[pk(["sunset","mountain","sea","forest","night","flower"])]=true}
  let sky;
  if(th.night)sky=["#0b1026","#1c2b5a","#3b2f73"];else if(th.sunset)sky=["#2b1055","#d4506a","#ffb347"];else if(th.snow)sky=["#9fb4cc","#dbe7f3","#f4f8fc"];else if(th.rain)sky=["#3b4658","#66758b","#9aa6b8"];else if(th.desert)sky=["#f6a35a","#f9cf86","#fde9b5"];else sky=["#4aa3ff","#86c8ff","#d7efff"];
  const sg=g.createLinearGradient(0,0,0,Hh*.75);sky.forEach((c,i)=>sg.addColorStop(i/(sky.length-1),c));g.fillStyle=sg;g.fillRect(0,0,W,Hh);
  if(th.night||th.sunset&&R()>.5){const n=th.night?140:30;for(let i=0;i<n;i++){g.globalAlpha=.4+R()*.6;g.fillStyle="#fff";g.beginPath();g.arc(R()*W,R()*Hh*.55,R()*1.8+.4,0,7);g.fill()}g.globalAlpha=1}
  const sx=W*(.25+R()*.5),sy=Hh*(th.sunset?.52:.2+R()*.12),sr=W*(th.night?.07:.09);
  if(th.night||th.sun||th.sunset||!th.rain){const gl=g.createRadialGradient(sx,sy,sr*.3,sx,sy,sr*3.2);const c=th.night?"220,230,255":th.sunset?"255,190,110":"255,244,190";gl.addColorStop(0,"rgba("+c+",.9)");gl.addColorStop(1,"rgba("+c+",0)");g.fillStyle=gl;g.fillRect(0,0,W,Hh);g.fillStyle=th.night?"#f4f6ff":th.sunset?"#ffd27a":"#fff6c8";g.beginPath();g.arc(sx,sy,sr,0,7);g.fill();if(th.night){g.fillStyle=sky[0];g.beginPath();g.arc(sx+sr*.35,sy-sr*.1,sr*.9,0,7);g.fill()}}
  if(th.rain||th.snow||R()>.4){for(let i=0;i<6;i++){const cx=R()*W,cy=Hh*(.06+R()*.3),s=W*(.12+R()*.14);const c=th.rain?"70,80,100":th.sunset?"255,200,190":"255,255,255";for(let k=0;k<7;k++){const px=cx+(k-3)*s*.3,py=cy+Math.sin(k*1.3)*s*.1,pr=s*(.38+R()*.22);const rg=g.createRadialGradient(px,py,0,px,py,pr);rg.addColorStop(0,"rgba("+c+","+(th.rain?.55:.5)+")");rg.addColorStop(1,"rgba("+c+",0)");g.fillStyle=rg;g.fillRect(px-pr,py-pr,pr*2,pr*2)}}}
  const base=Hh*.62;
  const ridge=(col,amp,y,rough)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,Hh);let yy=y;for(let x=0;x<=W;x+=12){yy=y-Math.abs(Math.sin(x*rough+R()*.4))*amp-R()*amp*.25;g.lineTo(x,yy)}g.lineTo(W,Hh);g.closePath();g.fill()};
  if(th.mountain||th.snow||(!th.sea&&!th.city&&!th.desert)){const cols=th.snow?["#c8d6e6","#a9bdd3","#8aa3be"]:th.night?["#1b2146","#141a38","#0d1229"]:th.sunset?["#6a3a6e","#4c2a5c","#341c48"]:["#6f8fb5","#4f7a60","#34634a"];cols.forEach((c,i)=>ridge(c,Hh*(.28-i*.05),base+i*Hh*.06,.012+i*.004))}
  if(th.desert){["#e0974a","#d1823a","#b56b2c"].forEach((c,i)=>ridge(c,Hh*.1,base+i*Hh*.09,.008))}
  if(th.sea){const sea=g.createLinearGradient(0,base,0,Hh);sea.addColorStop(0,th.night?"#12306b":th.sunset?"#e07a5f":"#2a8fd6");sea.addColorStop(1,th.night?"#050d26":th.sunset?"#4a2a62":"#0b4a8a");g.fillStyle=sea;g.fillRect(0,base,W,Hh-base);g.fillStyle="rgba(255,255,255,.35)";for(let i=0;i<70;i++){const y=base+R()*(Hh-base),x=R()*W;g.fillRect(x,y,12+R()*40*(y-base)/(Hh-base),2)}
    const rf=g.createLinearGradient(sx-sr,base,sx+sr,Hh);g.fillStyle=th.sunset?"rgba(255,200,120,.35)":"rgba(255,255,255,.25)";g.fillRect(sx-sr*.6,base,sr*1.2,Hh-base)}
  if(th.city){const cols=th.night?["#0d1130","#161b44"]:["#566a8a","#3c4d6b"];for(let L=0;L<2;L++){let x=-10;while(x<W){const bw=30+R()*50,bh=Hh*(.18+R()*.3)*(L?1:.75);g.fillStyle=cols[L];g.fillRect(x,base+Hh*.1-bh+L*30,bw,bh+Hh);if(th.night||L){g.fillStyle="rgba(255,226,140,.85)";for(let wy=base+Hh*.1-bh+L*30+8;wy<Hh;wy+=14)for(let wx=x+5;wx<x+bw-6;wx+=11)if(R()>.55)g.fillRect(wx,wy,5,7)}x+=bw+2}}}
  if(!th.sea&&!th.city&&!th.desert){const gg=g.createLinearGradient(0,base+Hh*.05,0,Hh);gg.addColorStop(0,th.snow?"#f2f6fb":"#4c9a4a");gg.addColorStop(1,th.snow?"#cfdaea":"#1f5a30");g.fillStyle=gg;g.fillRect(0,base+Hh*.06,W,Hh)}
  if(th.forest||(!th.sea&&!th.city&&!th.desert&&R()>.3)){const n=14;for(let i=0;i<n;i++){const x=R()*W,y=base+Hh*.08+R()*Hh*.3,s=Hh*(.07+R()*.1);g.fillStyle="#3b2615";g.fillRect(x-s*.06,y,s*.12,s*.5);g.fillStyle=th.snow?"#e8f0f6":pk(["#1f7a3a","#2a9150","#17652f"]);g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s*.45,y+s*.1);g.lineTo(x-s*.45,y+s*.1);g.fill();g.beginPath();g.moveTo(x,y-s*.65);g.lineTo(x+s*.55,y+s*.35);g.lineTo(x-s*.55,y+s*.35);g.fill()}}
  if(th.flower){const cols=["#ff5d8f","#ffb703","#ff7ac8","#ffffff","#b388ff","#ff6b35"];for(let i=0;i<46;i++){const x=R()*W,y=Hh*.7+R()*Hh*.3,s=6+(y-Hh*.7)/Hh*40;g.strokeStyle="#2f7d3a";g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+s*2);g.stroke();const c=pk(cols);g.fillStyle=c;for(let p=0;p<6;p++){g.beginPath();g.ellipse(x+Math.cos(p*1.047)*s*.55,y+Math.sin(p*1.047)*s*.55,s*.45,s*.28,p*1.047,0,7);g.fill()}g.fillStyle="#ffd23f";g.beginPath();g.arc(x,y,s*.28,0,7);g.fill()}}
  if(th.rain){g.strokeStyle="rgba(210,225,255,.6)";g.lineWidth=1.4;for(let i=0;i<260;i++){const x=R()*W,y=R()*Hh;g.beginPath();g.moveTo(x,y);g.lineTo(x-5,y+16);g.stroke()}}
  if(th.snow){g.fillStyle="#fff";for(let i=0;i<150;i++){g.globalAlpha=.5+R()*.5;g.beginPath();g.arc(R()*W,R()*Hh,1+R()*2.6,0,7);g.fill()}g.globalAlpha=1}
  const vg=g.createRadialGradient(W/2,Hh/2,W*.35,W/2,Hh/2,W*.78);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.28)");g.fillStyle=vg;g.fillRect(0,0,W,Hh);
  return cv}
async function enPrompt(p){/* help the offline engine understand Marathi/Hindi through the online AI if present */
  if(!/[^\x00-\x7F]/.test(p))return p;try{const m=await TA.ai.mode();if(m==="offline")return p;return p+" "+await TA.ai.complete("Give 3 to 6 English keywords for a landscape picture described as: "+p+" . Output only keywords.")}catch(e){return p}}
async function generate(prompt){
  const url=window.TITVI_AI_ENDPOINT||LS.get("endpoint","");const m=await TA.ai.mode();
  if(url&&m!=="offline"){try{const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),60000);
    const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({task:"image",prompt}),signal:ctl.signal});clearTimeout(to);
    if(r.ok){const j=await r.json();if(j.image)return {url:j.image,online:true}}}catch(e){}}
  const cv=art(await enPrompt(prompt));return {url:cv.toDataURL("image/jpeg",.9),online:false}}
const dl=(url,name)=>{const a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove()};
async function shareImg(url,name){try{const b=await (await fetch(url)).blob();const f=new File([b],name,{type:b.type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){}dl(url,name)}
function resultBubble(api,url,caption,again,edit){
  const b=api.bubble("bot",caption,url);
  const row=h("div",{class:"at-acts"},
    h("button",{type:"button",class:"at-b","data-act":"save",onclick:()=>dl(url,"titvi-ai.jpg")},icon("download",16)," "+t("atSave")),
    h("button",{type:"button",class:"at-b","data-act":"share",onclick:()=>shareImg(url,"titvi-ai.jpg")},icon("share",16)," "+t("atShare")),
    again?h("button",{type:"button",class:"at-b","data-act":"again",onclick:again},icon("refresh",16)," "+t("atAgain")):null,
    h("button",{type:"button",class:"at-b","data-act":"studio",onclick:()=>{TA.studio&&TA.studio.editor({mode:"photo",src:url,doneLabel:t("atSave"),onDone:u=>dl(u,"titvi-edit.jpg")})}},icon("studio",16)," "+t("atStudio")));
  b.append(row);api.scroll();return b}
async function makeImage(api,prompt){
  prompt=(prompt||"").trim();if(!prompt)return;
  const bb=api.bubble("bot typing",t("atMaking"));
  try{const r=await generate(prompt);bb.remove();
    resultBubble(api,r.url,(r.online?t("atOnArt"):t("atOffArt"))+"\n“"+prompt.slice(0,80)+"”",()=>makeImage(api,prompt));
    api.pushHist("b","🖼 "+prompt)}catch(e){bb.remove();api.bubble("bot",t("atTrFail"))}}
function imageSheet(api){
  const inp=h("textarea",{class:"field",id:"atImgPrompt",rows:3,maxlength:200,placeholder:t("atImgPh")});
  const sh=sheet({title:t("atImgTitle"),body:h("div",{style:"display:flex;flex-direction:column;gap:10px"},inp,h("button",{type:"button",class:"btn lg",id:"atImgGo",onclick:()=>{const v=inp.value.trim();if(!v)return;sh.close();api.bubble("me","🎨 "+v);makeImage(api,v)}},t("atMake")))})}
/* ================= image editing ================= */
const OPS=[
 ["gray",/black.?(and|&|n)?.?white|b\/?w|gr[ae]y|monochrome|काळा.?पांढरा|ब्लॅक.?(अँड|एंड)?.?व्हाइट|ब्लैक.?(एंड)?.?व्हाइट|काला.?सफ़?ेद|ग्रे/i],
 ["sepia",/sepia|old photo|सेपिया/i],["invert",/invert|negative|उलट रंग|इन्व्हर्ट|नेगेटिव/i],
 ["bright",/bright|lighten|lighter|उजळ|उजला|चमक|ब्राइट|ब्राईट/i],["dark",/darken|darker|dim|गडद|अंधार|डार्क/i],
 ["contrast",/contrast|कॉन्ट्रास्ट/i],["saturate",/saturat|vivid|colou?rful|vibrant|रंगीत|रंग वाढव|चटक/i],["desat",/desaturate|muted|faded|फिकट/i],
 ["blur",/blur|soft|ब्लर|धूसर/i],["sharp",/sharpen|sharp|clear|शार्प|स्पष्ट/i],["warm",/warm|golden|उबदार|गरम/i],["cool",/cool|cold|थंड|ठंडा/i],
 ["vintage",/vintage|retro|film|व्हिंटेज|विंटेज/i],["vignette",/vignette|व्हिग्नेट|विग्नेट/i],["pixel",/pixel|mosaic|पिक्सेल|पिक्सल/i],
 ["rot90",/rotate|turn|फिरव|घुमाओ|वळव|रोटेट/i],["flipH",/mirror|flip|आरसा|फ्लिप|मिरर|उलटव/i],["square",/square|crop|चौरस|चौकोर|क्रॉप/i],["half",/half size|smaller|resize|लहान कर|छोटा कर/i]];
function parseOps(s){
  const ops=[];const tx=/(?:text|caption|मजकूर|टेक्स्ट|लिहा|लिख)\s*[:\-]\s*(.+)$/i.exec(s);let rest=s;if(tx){ops.push({k:"text",v:tx[1].trim().slice(0,60)});rest=s.slice(0,tx.index)}
  OPS.forEach(([k,re])=>{if(re.test(rest))ops.unshift({k})});
  if(/180/.test(rest)){const i=ops.findIndex(o=>o.k==="rot90");if(i>=0)ops[i]={k:"rot180"}}
  if(/(counter|anti|left|डावी|बाएँ)/i.test(rest)){const i=ops.findIndex(o=>o.k==="rot90");if(i>=0)ops[i]={k:"rot270"}}
  if(/vertical|उभा|ऊर्ध्व/i.test(rest)){const i=ops.findIndex(o=>o.k==="flipH");if(i>=0)ops[i]={k:"flipV"}}
  return ops}
function pxMap(cv,fn){const g=cv.getContext("2d"),d=g.getImageData(0,0,cv.width,cv.height),a=d.data;for(let i=0;i<a.length;i+=4){const o=fn(a[i],a[i+1],a[i+2]);a[i]=o[0];a[i+1]=o[1];a[i+2]=o[2]}g.putImageData(d,0,0)}
const cl=v=>v<0?0:v>255?255:v;
function newCv(w,h2){const c=document.createElement("canvas");c.width=w;c.height=h2;return c}
function applyOp(cv,op){
  const w=cv.width,h2=cv.height;let g=cv.getContext("2d");
  switch(op.k){
   case"gray":pxMap(cv,(r,gg,b)=>{const y=.299*r+.587*gg+.114*b;return[y,y,y]});break;
   case"sepia":pxMap(cv,(r,gg,b)=>[cl(.393*r+.769*gg+.189*b),cl(.349*r+.686*gg+.168*b),cl(.272*r+.534*gg+.131*b)]);break;
   case"invert":pxMap(cv,(r,gg,b)=>[255-r,255-gg,255-b]);break;
   case"bright":pxMap(cv,(r,gg,b)=>[cl(r*1.25+12),cl(gg*1.25+12),cl(b*1.25+12)]);break;
   case"dark":pxMap(cv,(r,gg,b)=>[r*.72,gg*.72,b*.72]);break;
   case"contrast":pxMap(cv,(r,gg,b)=>[cl((r-128)*1.35+128),cl((gg-128)*1.35+128),cl((b-128)*1.35+128)]);break;
   case"saturate":pxMap(cv,(r,gg,b)=>{const y=.299*r+.587*gg+.114*b;return[cl(y+(r-y)*1.6),cl(y+(gg-y)*1.6),cl(y+(b-y)*1.6)]});break;
   case"desat":pxMap(cv,(r,gg,b)=>{const y=.299*r+.587*gg+.114*b;return[y+(r-y)*.45,y+(gg-y)*.45,y+(b-y)*.45]});break;
   case"warm":pxMap(cv,(r,gg,b)=>[cl(r*1.1+10),gg,cl(b*.88)]);break;
   case"cool":pxMap(cv,(r,gg,b)=>[cl(r*.88),gg,cl(b*1.12+10)]);break;
   case"vintage":applyOp(cv,{k:"sepia"});pxMap(cv,(r,gg,b)=>[cl((r-128)*.9+138),cl((gg-128)*.9+130),cl((b-128)*.9+118)]);applyOp(cv,{k:"vignette"});break;
   case"blur":{const t2=newCv(w,h2);const tg=t2.getContext("2d");tg.filter="blur("+Math.max(2,Math.round(w/180))+"px)";tg.drawImage(cv,0,0);g.clearRect(0,0,w,h2);g.drawImage(t2,0,0);break}
   case"sharp":{const src=g.getImageData(0,0,w,h2),o=g.createImageData(w,h2),s=src.data,d=o.data;
     for(let y=0;y<h2;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;for(let c=0;c<3;c++){const v=x>0&&y>0&&x<w-1&&y<h2-1?5*s[i+c]-s[i-4+c]-s[i+4+c]-s[i-w*4+c]-s[i+w*4+c]:s[i+c];d[i+c]=cl(v)}d[i+3]=255}g.putImageData(o,0,0);break}
   case"vignette":{const gr=g.createRadialGradient(w/2,h2/2,Math.min(w,h2)*.3,w/2,h2/2,Math.max(w,h2)*.75);gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(0,0,0,.6)");g.fillStyle=gr;g.fillRect(0,0,w,h2);break}
   case"pixel":{const s=Math.max(6,Math.round(w/60)),t2=newCv(Math.ceil(w/s),Math.ceil(h2/s));const tg=t2.getContext("2d");tg.drawImage(cv,0,0,t2.width,t2.height);g.imageSmoothingEnabled=false;g.clearRect(0,0,w,h2);g.drawImage(t2,0,0,t2.width*s,t2.height*s);g.imageSmoothingEnabled=true;break}
   case"rot90":case"rot180":case"rot270":{const q=op.k==="rot180"?2:op.k==="rot90"?1:3,sw=q!==2;const t2=newCv(sw?h2:w,sw?w:h2),tg=t2.getContext("2d");tg.translate(t2.width/2,t2.height/2);tg.rotate(q*Math.PI/2);tg.drawImage(cv,-w/2,-h2/2);cv.width=t2.width;cv.height=t2.height;cv.getContext("2d").drawImage(t2,0,0);break}
   case"flipH":case"flipV":{const t2=newCv(w,h2),tg=t2.getContext("2d");if(op.k==="flipH"){tg.translate(w,0);tg.scale(-1,1)}else{tg.translate(0,h2);tg.scale(1,-1)}tg.drawImage(cv,0,0);g.clearRect(0,0,w,h2);g.drawImage(t2,0,0);break}
   case"square":{const s=Math.min(w,h2),t2=newCv(s,s);t2.getContext("2d").drawImage(cv,(w-s)/2,(h2-s)/2,s,s,0,0,s,s);cv.width=s;cv.height=s;cv.getContext("2d").drawImage(t2,0,0);break}
   case"half":{const t2=newCv(Math.round(w/2),Math.round(h2/2));t2.getContext("2d").drawImage(cv,0,0,t2.width,t2.height);cv.width=t2.width;cv.height=t2.height;cv.getContext("2d").drawImage(t2,0,0);break}
   case"text":{const fs=Math.round(cv.width/12);g.font="800 "+fs+"px 'Plus Jakarta Sans',Mukta,sans-serif";g.textAlign="center";g.lineWidth=fs/9;g.strokeStyle="rgba(0,0,0,.65)";g.fillStyle="#fff";g.strokeText(op.v,cv.width/2,cv.height-fs*.7,cv.width*.92);g.fillText(op.v,cv.width/2,cv.height-fs*.7,cv.width*.92);break}}}
const loadImg=u=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u});
async function runEdit(api,imgUrl,instr){
  let ops=parseOps(instr);
  if(!ops.length){try{const m=await TA.ai.mode();if(m!=="offline"){const j=await TA.ai.json("Pick image edit operations for: \""+instr+"\". Allowed keys: gray,sepia,invert,bright,dark,contrast,saturate,desat,blur,sharp,warm,cool,vintage,vignette,pixel,rot90,rot180,rot270,flipH,flipV,square,half. Reply JSON array of keys, e.g. [\"gray\",\"bright\"]. Empty array if none.");if(Array.isArray(j))ops=j.filter(k=>OPS.some(o=>o[0]===k)||/^(rot180|rot270|flipV)$/.test(k)).map(k=>({k}))}}catch(e){}}
  if(!ops.length){api.bubble("bot",t("atNoOps"));return null}
  const im=await loadImg(imgUrl);const k=Math.min(1,1280/Math.max(im.width,im.height));const cv=newCv(Math.round(im.width*k),Math.round(im.height*k));cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);
  ops.forEach(o=>applyOp(cv,o));
  const out=cv.toDataURL("image/jpeg",.9);
  const b=resultBubble(api,out,t("atEdited",{o:ops.map(o=>o.k==="text"?"text":o.k).join(" + ")}),null);
  b.append(h("button",{type:"button",class:"at-b","data-act":"more",onclick:()=>{const nx=h("div");sheetEdit(api,out)}},icon("studio",16)," "+t("atEdit")));
  api.pushHist("b","✏️ "+ops.map(o=>o.k).join("+"));return out}
function sheetEdit(api,preUrl){
  let cur=preUrl||null;
  const prev=h("img",{id:"atEditPrev",style:"max-width:100%;max-height:200px;border-radius:14px;display:none;align-self:center"});
  const instr=h("input",{class:"field",id:"atEditInstr",placeholder:t("atInstr")});
  const setImg=u=>{cur=u;prev.src=u;prev.style.display="block"};if(cur)setImg(cur);
  const pick=h("button",{type:"button",class:"btn ghost lg",id:"atEditPick",onclick:async()=>{const f=await TU.pickFile("image/*");if(f)setImg(await TU.blobToData(f))}},icon("image",18)," "+t("atPick"));
  const sh=sheet({title:t("atEditTitle"),body:h("div",{style:"display:flex;flex-direction:column;gap:10px"},prev,pick,instr,h("button",{type:"button",class:"btn lg",id:"atEditGo",onclick:async()=>{if(!cur){toast(t("atNeedPhoto"));return}const v=instr.value.trim();if(!v)return;sh.close();api.bubble("me","✏️ "+v,cur);await runEdit(api,cur,v)}},t("atApply")))})}
/* ================= translation ================= */
const LANGS=[["mr","मराठी","Marathi"],["hi","हिन्दी","Hindi"],["en","English","English"],["gu","ગુજરાતી","Gujarati"],["bn","বাংলা","Bengali"],["ta","தமிழ்","Tamil"],["te","తెలుగు","Telugu"],["kn","ಕನ್ನಡ","Kannada"],["pa","ਪੰਜਾਬੀ","Punjabi"],["ur","اردو","Urdu"],["es","Español","Spanish"],["fr","Français","French"],["de","Deutsch","German"],["ar","العربية","Arabic"],["zh","中文","Chinese"],["ja","日本語","Japanese"]];
const BCP={mr:"mr-IN",hi:"hi-IN",en:"en-IN",gu:"gu-IN",bn:"bn-IN",ta:"ta-IN",te:"te-IN",kn:"kn-IN",pa:"pa-IN",ur:"ur-IN",es:"es-ES",fr:"fr-FR",de:"de-DE",ar:"ar-SA",zh:"zh-CN",ja:"ja-JP"};
async function doTranslate(text,to){
  const name=(LANGS.find(l=>l[0]===to)||[0,0,to])[2];
  try{const m=await TA.ai.mode();if(m!=="offline")return {text:(await TA.ai.complete([{role:"user",content:"Translate into "+name+". Output only the translation, no quotes or notes:\n"+text}],{system:"You are a precise translator."})).trim()}}catch(e){}
  if(["mr","hi","en"].includes(to)&&TA.translate){const r=await TA.translate(text,to);return {text:r.text,offline:true}}
  throw new Error("needonline")}
function transCard(api,text,to){
  const wrap=api.bubble("bot typing",t("caiWorking")||"…");
  return doTranslate(text,to).then(r=>{wrap.classList.remove("typing");wrap.textContent=r.text;
    wrap.append(h("div",{class:"at-acts"},
      h("button",{type:"button",class:"at-b","data-act":"copy",onclick:()=>{try{navigator.clipboard.writeText(r.text);toast(t("copied"))}catch(e){}}},icon("copy",16)," "+t("atCopy")),
      h("button",{type:"button",class:"at-b","data-act":"speak",onclick:()=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(r.text);u.lang=BCP[to]||"en-IN";speechSynthesis.speak(u)}catch(e){}}},icon("volume",16)," "+t("atSpeak"))));
    api.pushHist("b",r.text);api.scroll();return r.text}).catch(e=>{wrap.classList.remove("typing");wrap.textContent=e.message==="needonline"?t("atTrNeed"):t("atTrFail");return null})}
function transSheet(api){
  let to=TI.lang==="en"?"mr":"en";
  const inp=h("textarea",{class:"field",id:"atTrText",rows:4,maxlength:1500,placeholder:t("atTrPh")});
  const chips=h("div",{class:"at-langs"});const paint=()=>{chips.textContent="";LANGS.forEach(([c,n])=>chips.append(h("button",{type:"button",id:"atTo_"+c,class:"s-chip"+(to===c?" on":""),"aria-pressed":String(to===c),style:"flex:none",onclick:()=>{to=c;paint()}},n)))};paint();
  const sh=sheet({title:t("atTrTitle"),body:h("div",{style:"display:flex;flex-direction:column;gap:10px"},inp,h("div",{class:"s-sub",text:t("atTo")}),chips,h("button",{type:"button",class:"btn lg",id:"atTrGo",onclick:()=>{const v=inp.value.trim();if(!v)return;sh.close();api.bubble("me","🌐 "+v);transCard(api,v,to)}},t("atGo")))})}
/* ================= intent routing (typed or spoken) ================= */
const LN2={marathi:"mr",मराठी:"mr",मराठीत:"mr",hindi:"hi",हिंदी:"hi",हिन्दी:"hi",हिंदीत:"hi",english:"en",इंग्रजी:"en",इंग्रजीत:"en",अंग्रेज़ी:"en",अंग्रेजी:"en",gujarati:"gu",bengali:"bn",tamil:"ta",telugu:"te",kannada:"kn",punjabi:"pa",urdu:"ur",spanish:"es",french:"fr",german:"de",arabic:"ar",chinese:"zh",japanese:"ja"};
async function intercept(q,im,api){
  let m;
  if(im&&parseOps(q).length){await runEdit(api,im.url,q);return true}
  if(im&&/\b(edit|filter|enhance)\b|एडिट|फिल्टर/i.test(q)){await runEdit(api,im.url,q);return true}
  if((m=/^\s*(?:please\s+)?(?:generate|create|make|draw|paint|design)\s+(?:me\s+)?(?:an?\s+)?(?:image|picture|photo|art|drawing|wallpaper)\s*(?:of|for|about|:)?\s*(.+)$/i.exec(q))||(m=/^\s*(.+?)\s*(?:चे|ची|चा|चं)?\s*(?:चित्र|फोटो|इमेज|तस्वीर|पेंटिंग)\s*(?:बनव|बनवा|तयार करा|काढ|काढा|बनाओ|बनाइए|बना दो|बनाओ)\s*$/i.exec(q))||(m=/^\s*(?:चित्र|फोटो|इमेज|तस्वीर)\s+(?:बनव|बनवा|काढ|काढा|बनाओ)\s*[:\-]?\s*(.+)$/i.exec(q))){await makeImage(api,m[1]);return true}
  if((m=/^\s*translate\s+(.+?)\s+(?:to|into|in)\s+([a-zA-Z]+)\s*$/i.exec(q))){const c=LN2[m[2].toLowerCase()];if(c){await transCard(api,m[1].replace(/^["“]|["”]$/g,""),c);return true}}
  if((m=/^\s*(.+?)\s+(?:चे|चा|ची)?\s*(मराठीत|हिंदीत|इंग्रजीत|हिन्दीत)\s*(?:भाषांतर|अनुवाद|translate)?\s*(?:कर|करा|करो)?\s*$/i.exec(q))&&LN2[m[2]]){await transCard(api,m[1],LN2[m[2]]);return true}
  return false}
TA.aiExt.tools.push({id:"img",icon:"ai_img",label:()=>t("atImg"),run:imageSheet},{id:"edit",icon:"studio",label:()=>t("atEdit"),run:api=>sheetEdit(api)},{id:"tr",icon:"lang2",label:()=>t("atTr"),run:transSheet});
TA.aiExt.intercept=intercept;
TU.addCSS(`.ai-tools{display:flex;gap:8px;padding:6px 12px 2px;overflow-x:auto;scrollbar-width:none}
.ai-tool{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;background:var(--glass,var(--soft));border:1px solid var(--line);color:var(--accent);font-weight:700;font-size:13px;white-space:nowrap;flex:none}
.ai-tool:active{transform:scale(.96)}
.at-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.at-b{display:inline-flex;align-items:center;gap:4px;padding:6px 11px;border-radius:12px;background:var(--soft);color:var(--accent);font-size:12.5px;font-weight:700}
.at-langs{display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow-y:auto}.ai-b img{max-width:100%;border-radius:14px;display:block;margin-bottom:6px}`,"at-css");
window.__aiTools={art,parseOps,applyOp,generate,runEdit,doTranslate,intercept,themeOf};
})();

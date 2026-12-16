/* Titvi Theme & Colors studio: full-app colour control (background, header, footer, nav, top menu, chat box,
   bubbles, buttons, icons, text, border, gradients), modes, presets, custom picker, live preview, saved themes.
   Everything is driven by CSS variables, so a change shows in every screen at once and survives restart. */
(function(){
"use strict";
if(!window.TA||!TA.features)return;
const {h,icon,toast}=TU;const t=(k,v)=>TI.t(k,v);
TU.addStrings({
 mr:{tsAurora:"अरोरा",tsSunset:"सूर्यास्त",tsOcean:"महासागर",tsTitle:"थीम आणि रंग",tsDesc:"संपूर्ण ॲपचे रंग बदला",tsPreview:"लाइव्ह प्रिव्ह्यू",tsMode:"थीम मोड",tsLight:"लाइट",tsDark:"डार्क",tsAmoled:"AMOLED ब्लॅक",tsCustom:"कस्टम",tsColors:"रंग निवडा",tsGrad:"ग्रेडियंट रंग",tsGradSub:"2 ते 5 रंग; बटणे, हेडर शब्द आणि बबल्समध्ये वापरले जातात",tsAdd:"रंग जोडा",tsPickAny:"कोणताही रंग",tsEl:"प्रत्येक घटकाचा रंग",tsAuto:"आपोआप",tsBg:"ॲप बॅकग्राउंड",tsHdr:"हेडर",tsFoot:"फूटर / मेसेज बॉक्स",tsNav:"बॉटम नेव्हिगेशन",tsTop:"टॉप मेनू (ड्रॉवर)",tsChat:"चॅट बॉक्स बॅकग्राउंड",tsOut:"माझा मेसेज बबल",tsIn:"समोरचा मेसेज बबल",tsBtn:"बटण आणि ॲक्सेंट",tsIcon:"आयकॉन",tsText:"मजकूर / फॉन्ट",tsBorder:"बॉर्डर",tsApply:"थीम लागू करा",tsApplied:"थीम लागू झाली",tsReset:"डिफॉल्ट थीम",tsResetDone:"डिफॉल्ट थीम परत आली",tsSave:"माझी थीम सेव्ह करा",tsName:"थीमचे नाव",tsSaved:"थीम सेव्ह झाली",tsMine:"माझ्या थीम्स",tsNone:"अजून सेव्ह केलेली थीम नाही",tsUse:"वापरा",tsDel:"हटवा",tsFixed:"काही रंग वाचता यावेत म्हणून आपोआप सुधारले",tsUnsaved:"न लागू केलेले बदल रद्द झाले",tsHead:"हेडर",tsMsgIn:"नमस्कार!",tsMsgOut:"कसे आहात? 🙂",tsRainbow:"इंद्रधनुष्य",tsBlack:"काळा",tsWhite:"पांढरा",tsBlue:"निळा",tsPurple:"जांभळा",tsGreen:"हिरवा",tsRed:"लाल",tsPink:"गुलाबी",tsGold:"सोनेरी",tsOrange:"केशरी"},
 hi:{tsAurora:"अरोरा",tsSunset:"सूर्यास्त",tsOcean:"महासागर",tsTitle:"थीम और रंग",tsDesc:"पूरे ऐप के रंग बदलें",tsPreview:"लाइव प्रीव्यू",tsMode:"थीम मोड",tsLight:"लाइट",tsDark:"डार्क",tsAmoled:"AMOLED ब्लैक",tsCustom:"कस्टम",tsColors:"रंग चुनें",tsGrad:"ग्रेडिएंट रंग",tsGradSub:"2 से 5 रंग; बटन, हेडर शब्द और बबल में इस्तेमाल",tsAdd:"रंग जोड़ें",tsPickAny:"कोई भी रंग",tsEl:"हर हिस्से का रंग",tsAuto:"अपने आप",tsBg:"ऐप बैकग्राउंड",tsHdr:"हेडर",tsFoot:"फुटर / मैसेज बॉक्स",tsNav:"बॉटम नेविगेशन",tsTop:"टॉप मेनू (ड्रॉअर)",tsChat:"चैट बॉक्स बैकग्राउंड",tsOut:"मेरा मैसेज बबल",tsIn:"सामने वाले का बबल",tsBtn:"बटन और एक्सेंट",tsIcon:"आइकन",tsText:"टेक्स्ट / फ़ॉन्ट",tsBorder:"बॉर्डर",tsApply:"थीम लागू करें",tsApplied:"थीम लागू हो गई",tsReset:"डिफ़ॉल्ट थीम",tsResetDone:"डिफ़ॉल्ट थीम वापस आई",tsSave:"मेरी थीम सेव करें",tsName:"थीम का नाम",tsSaved:"थीम सेव हो गई",tsMine:"मेरी थीम्स",tsNone:"अभी कोई सेव थीम नहीं",tsUse:"उपयोग करें",tsDel:"हटाएँ",tsFixed:"पढ़ने योग्य बनाने के लिए कुछ रंग अपने आप ठीक किए गए",tsUnsaved:"लागू न किए बदलाव रद्द हुए",tsHead:"हेडर",tsMsgIn:"नमस्ते!",tsMsgOut:"कैसे हैं? 🙂",tsRainbow:"इंद्रधनुष",tsBlack:"काला",tsWhite:"सफ़ेद",tsBlue:"नीला",tsPurple:"बैंगनी",tsGreen:"हरा",tsRed:"लाल",tsPink:"गुलाबी",tsGold:"सुनहरा",tsOrange:"नारंगी"},
 en:{tsAurora:"Aurora",tsSunset:"Sunset",tsOcean:"Ocean",tsTitle:"Theme & Colors",tsDesc:"Change the colours of the whole app",tsPreview:"Live preview",tsMode:"Theme mode",tsLight:"Light",tsDark:"Dark",tsAmoled:"AMOLED Black",tsCustom:"Custom",tsColors:"Pick a colour",tsGrad:"Gradient colours",tsGradSub:"2 to 5 colours; used for buttons, header word and bubbles",tsAdd:"Add colour",tsPickAny:"Any colour",tsEl:"Colour of each part",tsAuto:"Auto",tsBg:"App background",tsHdr:"Header",tsFoot:"Footer / message box",tsNav:"Bottom navigation",tsTop:"Top menu (drawer)",tsChat:"Chat box background",tsOut:"My message bubble",tsIn:"Received bubble",tsBtn:"Buttons & accent",tsIcon:"Icons",tsText:"Text / font",tsBorder:"Border",tsApply:"Apply theme",tsApplied:"Theme applied",tsReset:"Reset default theme",tsResetDone:"Default theme restored",tsSave:"Save my theme",tsName:"Theme name",tsSaved:"Theme saved",tsMine:"My themes",tsNone:"No saved themes yet",tsUse:"Use",tsDel:"Delete",tsFixed:"Some colours were adjusted automatically so text stays readable",tsUnsaved:"Unapplied changes were discarded",tsHead:"Header",tsMsgIn:"Hello!",tsMsgOut:"How are you? 🙂",tsRainbow:"Rainbow",tsBlack:"Black",tsWhite:"White",tsBlue:"Blue",tsPurple:"Purple",tsGreen:"Green",tsRed:"Red",tsPink:"Pink",tsGold:"Gold",tsOrange:"Orange"}});
/* ---------- colour maths ---------- */
const HEX=/^#[0-9a-f]{6}$/i;
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const toHex=a=>"#"+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");
const mix=(a,b,k)=>{const A=rgb(a),B=rgb(b);return toHex(A.map((v,i)=>v*(1-k)+B[i]*k))};
const lum=c=>{const [r,g,b]=rgb(c).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const ink=(...bgs)=>{const sc=f=>Math.min(...bgs.map(b=>ratio(f,b)));return sc("#FFFFFF")>=sc("#14101F")?"#FFFFFF":"#14101F"};
const rgba=(c,a)=>{const r=rgb(c);return "rgba("+r[0]+","+r[1]+","+r[2]+","+a+")"};
let fixedNote=false;
const readable=(fg,bg,min)=>{if(ratio(fg,bg)>=min)return fg;fixedNote=true;return ink(bg)};
/* ---------- presets ---------- */
const PRE={
 black:{n:"tsBlack",a:"#2B2B33",s:["#2B2B33","#0B0B0F"]},white:{n:"tsWhite",a:"#6B7280",s:["#FFFFFF","#D9DCE3"]},
 blue:{n:"tsBlue",a:"#2563EB",s:["#3B82F6","#1E3A8A"]},purple:{n:"tsPurple",a:"#6D3FD6",s:["#7A4BE0","#4B21A8"]},
 green:{n:"tsGreen",a:"#16A34A",s:["#22C55E","#166534"]},red:{n:"tsRed",a:"#DC2626",s:["#EF4444","#991B1B"]},
 pink:{n:"tsPink",a:"#DB2777",s:["#F472B6","#BE185D"]},gold:{n:"tsGold",a:"#D97706",s:["#FBBF24","#B45309"]},
 orange:{n:"tsOrange",a:"#EA580C",s:["#FB923C","#C2410C"]},
 aurora:{n:"tsAurora",a:"#0EA5A4",s:["#2DD4BF","#6366F1"],p:1},sunset:{n:"tsSunset",a:"#E11D48",s:["#FB7185","#F59E0B"],p:1},ocean:{n:"tsOcean",a:"#0369A1",s:["#38BDF8","#1E3A8A"],p:1},rainbow:{n:"tsRainbow",a:"#7C3AED",s:["#EF4444","#F59E0B","#22C55E","#3B82F6","#8B5CF6"]}};
const KEYS=["bg","hdr","foot","nav","top","chat","out","in","btn","icon","text","border"];
const LBL={bg:"tsBg",hdr:"tsHdr",foot:"tsFoot",nav:"tsNav",top:"tsTop",chat:"tsChat",out:"tsOut","in":"tsIn",btn:"tsBtn",icon:"tsIcon",text:"tsText",border:"tsBorder"};
const DEFAULT={on:false,mode:"light",preset:"purple",stops:PRE.purple.s.slice(),c:{}};
const clone=o=>JSON.parse(JSON.stringify(o));
const LS={get(k,d){try{const v=localStorage.getItem("titvi.ts."+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.ts."+k,JSON.stringify(v))}catch(e){}}};
let applied=Object.assign(clone(DEFAULT),LS.get("applied",{}));
let draft=null;/* what is currently painted on screen */
const OWN=["--hdr","--hdr-ink","--foot","--foot-ink","--nav","--nav-ink","--top","--top-ink","--chatbg","--bubOut","--bubIn","--bubIn-ink","--icon","--glass","--glass-line","--hdr-on"];
/* ---------- compute css variables from a theme ---------- */
function compute(T){
  fixedNote=false;
  const stops=(T.stops&&T.stops.length>=2?T.stops:PRE.purple.s).filter(c=>HEX.test(c));
  const s0=stops[0],s1=stops[stops.length-1],acc0=T.c.btn&&HEX.test(T.c.btn)?T.c.btn:(PRE[T.preset]?PRE[T.preset].a:s1);
  let base;const M=T.mode;
  const dk=M==="dark"||M==="amoled"||(M==="custom"&&T.c.bg&&HEX.test(T.c.bg)&&lum(T.c.bg)<.25);
  if(M==="amoled")base={bg:"#000000",surf:"#0B0B0E",text:"#F3F2F7",line:"#26242E",soft:"#1A1823",inb:"#17161C"};
  else if(dk)base={bg:mix("#121016",acc0,.06),surf:mix("#1B1920",acc0,.08),text:"#F1EEFA",line:mix("#2A2733",acc0,.12),soft:mix("#1B1920",acc0,.26),inb:mix("#24212C",acc0,.1)};
  else base={bg:"#FFFFFF",surf:"#FFFFFF",text:"#1B1230",line:mix("#FFFFFF",acc0,.16),soft:mix("#FFFFFF",acc0,.1),inb:"#FFFFFF"};
  const C=T.c,pick=(k,d)=>C[k]&&HEX.test(C[k])?C[k]:d;
  const bg=pick("bg",base.bg);let surf=C.bg&&HEX.test(C.bg)?mix(bg,dk?"#FFFFFF":"#FFFFFF",dk?.05:.55):base.surf;
  if(M==="amoled"&&!C.bg)surf=base.surf;
  const text=readable(pick("text",base.text),bg,4.5),text2=readable(text,surf,4.5);
  const line=pick("border",C.bg&&HEX.test(C.bg)?mix(bg,text,.14):base.line);
  const soft=C.bg&&HEX.test(C.bg)?mix(bg,acc0,dk?.24:.1):base.soft;
  const muted=readable(mix(text,bg,.42),bg,3.2);
  const accent=dk?(lum(acc0)<.18?mix(acc0,"#FFFFFF",.5):mix(acc0,"#FFFFFF",.22)):(lum(acc0)>.7?mix(acc0,"#000000",.45):acc0);
  const accUse=C.btn&&HEX.test(C.btn)?C.btn:accent;
  const gradStops=C.btn&&HEX.test(C.btn)?[C.btn,mix(C.btn,"#000000",.4)]:stops;
  const grad="linear-gradient(135deg,"+gradStops.join(",")+")";
  const outBg=pick("out",null);
  const outGrad=outBg?"linear-gradient("+135+"deg,"+outBg+","+mix(outBg,"#000000",.25)+")":grad;
  const outInk=outBg?ink(outBg,mix(outBg,"#000000",.25)):ink(...gradStops);
  const inBg=pick("in",base.inb),inInk=readable(text,inBg,4.5);
  const chat=pick("chat",dk?mix(bg,acc0,.1):mix("#FFFFFF",s1,.12));
  const hdr=pick("hdr",null),foot=pick("foot",null),nav=pick("nav",null),top=pick("top",null),icon=pick("icon",null);
  const V={"--bg":bg,"--surface":surf,"--text":text2,"--muted":muted,"--line":line,"--soft":soft,"--in":inBg,"--tint":mix(bg,acc0,dk?.14:.07),"--wp":chat,
   "--accent":accUse,"--accent-ink":ink(accUse),"--g1":gradStops[0],"--g2":gradStops[gradStops.length-1],"--grad":grad,"--out-ink":ink(...gradStops),
   "--chatbg":chat,"--bubOut":outGrad,"--bubIn":inBg,"--bubIn-ink":inInk,"--glass":rgba(surf,dk?.7:.74),"--glass-line":dk?"rgba(255,255,255,.09)":rgba("#FFFFFF",.65)};
  V["--bubOut-ink"]=outInk;
  if(hdr){V["--hdr"]=hdr;V["--hdr-ink"]=ink(hdr);V["--hdr-on"]="1"}
  if(foot){V["--foot"]=foot;V["--foot-ink"]=ink(foot)}
  if(nav){V["--nav"]=nav;V["--nav-ink"]=ink(nav)}
  if(top){V["--top"]=top;V["--top-ink"]=ink(top)}
  if(icon){V["--icon"]=readable(icon,surf,3)}
  return {V,dark:dk,bg,fixed:fixedNote};
}
function paint(T){
  const r=document.documentElement.style;
  OWN.forEach(k=>r.removeProperty(k));
  const o=compute(T);Object.keys(o.V).forEach(k=>r.setProperty(k,o.V[k]));
  document.documentElement.dataset.dark=o.dark?"1":"0";document.documentElement.dataset.studio="1";
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=o.bg;
  draft=T;return o}
function clearStudio(){
  const r=document.documentElement.style;OWN.forEach(k=>r.removeProperty(k));delete document.documentElement.dataset.studio;draft=null}
/* called by settings.js after its own theme is applied */
window.TitviStudioApply=function(){if(draft){paint(draft);return}if(applied.on)paint(applied);else clearStudio()};
if(applied.on)paint(applied);
/* ---------- CSS hooks so every screen follows the variables ---------- */
TU.addCSS(`
html[data-studio] .top,html[data-studio] .hd:not(.dark){background:var(--hdr,transparent);color:var(--hdr-ink,var(--text))}
html[data-studio] .chat-hd{background:var(--hdr,var(--glass));color:var(--hdr-ink,var(--text))}
html[data-studio] .hd .ib,html[data-studio] .top .ib{color:var(--icon,var(--hdr-ink,var(--text)))}
html[data-studio] .hd-tx p,html[data-studio] .hd-tx h2{color:inherit}
html[data-studio] .wordmark{${""}}
html[data-hdr-on] .wordmark{background:none;color:var(--hdr-ink)}
html[data-studio] .bnav{background:var(--nav,var(--glass))}
html[data-studio] .bn{color:var(--nav-ink,var(--muted))}
html[data-studio] .bn.on{color:var(--out-ink)}
html[data-studio] .composer,html[data-studio] .replybar,html[data-studio] .recbar{background:var(--foot,var(--glass));color:var(--foot-ink,var(--text))}
html[data-studio] .composer textarea{color:inherit}
html[data-studio] .composer .ib{color:var(--icon,var(--foot-ink,var(--muted)))}
html[data-studio] .stream{background-color:var(--chatbg)}
html[data-studio] .bubble.out{background:var(--bubOut,var(--grad));color:var(--bubOut-ink,var(--out-ink))}
html[data-studio] .bubble.in{background:var(--bubIn,var(--glass));color:var(--bubIn-ink,var(--text))}
html[data-studio] .dr-head{background:var(--top,var(--grad));color:var(--top-ink,#fff)}
html[data-studio] .dr-head small{color:inherit}
html[data-studio] .ib.acc,html[data-studio] .s-ic,html[data-studio] .dr-ic,html[data-studio] .sh-ic{color:var(--icon,var(--accent))}
html[data-studio] .btn:not(.ghost):not(.danger):not(.dangerline){color:var(--out-ink)}
html[data-studio] .pill.on{color:var(--out-ink)}
.ts-prev{border-radius:24px;overflow:hidden;border:1px solid var(--line);margin:6px 0 4px;background:var(--p-bg);box-shadow:0 10px 30px rgba(0,0,0,.12)}
.ts-prev .ph{padding:12px 16px;background:var(--p-hdr);color:var(--p-hdrink);font-weight:800;display:flex;justify-content:space-between;align-items:center}
.ts-prev .pc{padding:14px;background:var(--p-chat);display:flex;flex-direction:column;gap:8px;min-height:110px}
.ts-prev .pi{align-self:flex-start;background:var(--p-in);color:var(--p-inink);padding:8px 14px;border-radius:18px 18px 18px 6px;border:1px solid var(--p-line)}
.ts-prev .po{align-self:flex-end;background:var(--p-out);color:var(--p-outink);padding:8px 14px;border-radius:18px 18px 6px 18px}
.ts-prev .pb{display:flex;justify-content:space-around;padding:10px;background:var(--p-nav);color:var(--p-navink);border-top:1px solid var(--p-line)}
.ts-prev .pb i{font-style:normal;padding:6px 14px;border-radius:14px}.ts-prev .pb i.on{background:var(--p-grad);color:var(--p-outink)}
.ts-prev .pm{display:flex;gap:8px;align-items:center;padding:8px 12px;background:var(--p-foot);color:var(--p-footink)}
.ts-prev .pm span{flex:1;opacity:.7}.ts-prev .pm b{background:var(--p-grad);color:var(--p-outink);border-radius:12px;padding:5px 14px}
.ts-sw{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;padding:14px}
.ts-sw button{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:600}
.ts-sw i{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#fff;border:3px solid var(--surface);box-shadow:0 0 0 2px var(--line)}
.ts-sw .on i{box-shadow:0 0 0 3px var(--accent)}
.ts-grad{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:12px 14px}
.ts-grad input[type=color],.ts-el input[type=color]{width:44px;height:44px;border:0;padding:0;background:none;border-radius:14px}
.ts-bar{height:18px;border-radius:9px;margin:0 14px 12px}
.ts-el{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid var(--line)}.ts-el:last-child{border:0}
.ts-el b{flex:1;font-weight:600;font-size:14px}.ts-el button.auto{font-size:12px;color:var(--accent);font-weight:700;padding:6px 8px}
.ts-apply{position:sticky;bottom:10px;z-index:5;margin-top:16px;box-shadow:0 12px 28px rgba(0,0,0,.3)}
.ts-sec{font-weight:700;margin:16px 4px 6px}
.ts-saved{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--line)}.ts-saved .dot{width:34px;height:34px;border-radius:12px;flex:none}.ts-saved b{flex:1}
`,"ts-css");
/* ---------- the page ---------- */
function open(){
  let T=clone(applied.on?applied:Object.assign(clone(DEFAULT),{on:true}));
  if(!applied.on){T.mode=(document.documentElement.dataset.dark==="1")?"dark":"light"}
  let dirty=false,done=false;
  const sc=TA.features.screen({id:"tsScreen",title:t("tsTitle"),onClose:()=>{if(!done&&dirty){revert();toast(t("tsUnsaved"))}}});
  const body=h("div",{class:"body",style:"padding-bottom:30px"});sc.body.append(body);
  const revert=()=>{draft=null;if(applied.on)paint(applied);else{clearStudio();window.TitviBaseTheme&&window.TitviBaseTheme()}};
  const live=()=>{dirty=true;const o=paint(T);document.documentElement.toggleAttribute("data-hdr-on",!!T.c.hdr);paintPrev(o);const n=body.querySelector("#tsFixed");if(n)n.hidden=!o.fixed};
  const prev=h("div",{class:"ts-prev",id:"tsPrev"},h("div",{class:"ph"},h("span",{text:"Titvi"}),h("span",{text:"⋮"})),h("div",{class:"pc"},h("span",{class:"pi",text:t("tsMsgIn")}),h("span",{class:"po",text:t("tsMsgOut")})),h("div",{class:"pm"},h("span",{text:"…"}),h("b",{text:"➤"})),h("div",{class:"pb"},h("i",{class:"on",text:"Chats"}),h("i",{text:"Groups"}),h("i",{text:"Calls"})));
  function paintPrev(o){const V=o.V,P=(k,v)=>prev.style.setProperty(k,v);
    P("--p-bg",V["--bg"]);P("--p-hdr",V["--hdr"]||V["--bg"]);P("--p-hdrink",V["--hdr-ink"]||V["--text"]);P("--p-chat",V["--chatbg"]);P("--p-in",V["--bubIn"]);P("--p-inink",V["--bubIn-ink"]);
    P("--p-out",V["--bubOut"]);P("--p-outink",V["--bubOut-ink"]);P("--p-nav",V["--nav"]||V["--surface"]);P("--p-navink",V["--nav-ink"]||V["--muted"]);P("--p-foot",V["--foot"]||V["--surface"]);P("--p-footink",V["--foot-ink"]||V["--text"]);P("--p-line",V["--line"]);P("--p-grad",V["--grad"])}
  const seg=h("div",{class:"s-segs"});
  const MODES=[["light","tsLight"],["dark","tsDark"],["amoled","tsAmoled"],["custom","tsCustom"]];
  const sw=h("div",{class:"ts-sw"});const gradBox=h("div");const elBox=h("div");const mine=h("div");
  function draw(){
    seg.textContent="";MODES.forEach(([m,k])=>seg.append(h("button",{type:"button",class:"s-seg"+(T.mode===m?" on":""),id:"tsMode_"+m,"aria-pressed":String(T.mode===m),onclick:()=>{T.mode=m;if(m!=="custom"){/* keep colours, change base */}draw();live()}},t(k))));
    sw.textContent="";Object.keys(PRE).forEach(id=>{const p=PRE[id];if(p.p&&!(window.TitviPremium&&TitviPremium.enabled()))return;const bgc=id==="rainbow"?"conic-gradient(#EF4444,#F59E0B,#EAB308,#22C55E,#3B82F6,#8B5CF6,#EF4444)":"linear-gradient(135deg,"+p.s.join(",")+")";
      sw.append(h("button",{type:"button",id:"tsP_"+id,class:T.preset===id&&!T.cust?"on":"","aria-pressed":String(T.preset===id),onclick:()=>{if(p.p&&!(window.TitviPremium&&TitviPremium.active())){if(window.TitviPremium)TitviPremium.open();return}T.preset=id;T.stops=p.s.slice();T.cust=false;delete T.c.btn;draw();live()}},h("i",{style:"background:"+bgc},T.preset===id?icon("check",18):null),h("span",{text:t(p.n)}),p.p?h("small",{class:"ts-prem"},"★"):null))});
    gradBox.textContent="";const row=h("div",{class:"ts-grad"});
    T.stops.forEach((c,i)=>{const inp=h("input",{type:"color",value:c,id:"tsStop_"+i,"aria-label":t("tsGrad")+" "+(i+1),oninput:()=>{T.stops[i]=inp.value;T.cust=true;bar.style.background="linear-gradient(90deg,"+T.stops.join(",")+")";live()}});
      row.append(inp);if(T.stops.length>2)row.append(h("button",{type:"button",class:"ib",id:"tsDelStop_"+i,"aria-label":t("tsDel"),style:"width:30px;height:30px",onclick:()=>{T.stops.splice(i,1);T.cust=true;draw();live()}},icon("close",16)))});
    if(T.stops.length<5)row.append(h("button",{type:"button",class:"btn ghost",id:"tsAddStop",onclick:()=>{T.stops.push("#FFB703");T.cust=true;draw();live()}},icon("plus",16)," ",t("tsAdd")));
    const bar=h("div",{class:"ts-bar",style:"background:linear-gradient(90deg,"+T.stops.join(",")+")"});
    gradBox.append(row,bar,h("div",{class:"s-note",style:"margin:0 14px 10px",text:t("tsGradSub")}));
    elBox.textContent="";
    if(T.mode==="custom")KEYS.forEach(k=>{const cur=T.c[k]&&HEX.test(T.c[k])?T.c[k]:"#"+"888888";
      const inp=h("input",{type:"color",value:T.c[k]||compute(Object.assign(clone(T),{c:{}})).V[{bg:"--bg",hdr:"--bg",foot:"--surface",nav:"--surface",top:"--g1",chat:"--chatbg",out:"--g1","in":"--in",btn:"--accent",icon:"--accent",text:"--text",border:"--line"}[k]],id:"tsC_"+k,"aria-label":t(LBL[k]),oninput:()=>{T.c[k]=inp.value;live()}});
      elBox.append(h("div",{class:"ts-el"},inp,h("b",{text:t(LBL[k])}),T.c[k]?h("button",{type:"button",class:"auto",id:"tsAuto_"+k,onclick:()=>{delete T.c[k];draw();live()}},t("tsAuto")):h("small",{style:"color:var(--muted)",text:t("tsAuto")})))});
    mine.textContent="";const sv=LS.get("saved",[]);
    if(!sv.length)mine.append(h("div",{class:"s-note",text:t("tsNone")}));
    sv.forEach((s,i)=>mine.append(h("div",{class:"ts-saved","data-i":i},h("span",{class:"dot",style:"background:linear-gradient(135deg,"+s.t.stops.join(",")+")"}),h("b",{text:s.name}),h("button",{type:"button",class:"btn ghost",onclick:()=>{T=Object.assign(clone(DEFAULT),clone(s.t),{on:true});draw();live()}},t("tsUse")),h("button",{type:"button",class:"ib",style:"width:36px;height:36px","aria-label":t("tsDel"),onclick:()=>{sv.splice(i,1);LS.set("saved",sv);draw()}},icon("trash",18)))))}
  body.append(h("div",{class:"ts-sec",text:t("tsPreview")}),prev,h("div",{class:"s-note",id:"tsFixed",hidden:true,text:t("tsFixed")}),
   h("div",{class:"ts-sec",text:t("tsMode")}),seg,
   h("div",{class:"ts-sec",text:t("tsColors")}),h("div",{class:"s-card"},sw),
   h("div",{class:"ts-sec",text:t("tsGrad")}),h("div",{class:"s-card"},gradBox),
   h("div",{class:"ts-sec",text:t("tsEl")}),h("div",{class:"s-card"},elBox),
   h("button",{type:"button",class:"btn lg ts-apply",id:"tsApply",onclick:()=>{applied=clone(T);applied.on=true;LS.set("applied",applied);dirty=false;done=true;draft=null;paint(applied);draft=null;toast(t("tsApplied"))}},icon("check",18)," ",t("tsApply")),
   h("button",{type:"button",class:"btn ghost lg",id:"tsSave",style:"margin-top:10px",onclick:()=>{const name=window.prompt(t("tsName"),"My theme "+(LS.get("saved",[]).length+1));if(!name)return;const sv=LS.get("saved",[]);sv.push({name:name.slice(0,30),t:clone(T)});LS.set("saved",sv);draw();toast(t("tsSaved"))}},icon("heart",18)," ",t("tsSave")),
   h("div",{class:"ts-sec",text:t("tsMine")}),h("div",{class:"s-card"},mine),
   h("button",{type:"button",class:"btn ghost lg",id:"tsReset",style:"margin-top:14px",onclick:()=>{applied=clone(DEFAULT);LS.set("applied",applied);T=clone(DEFAULT);T.on=true;dirty=false;done=true;clearStudio();window.TitviBaseTheme&&window.TitviBaseTheme();draw();paintPrev(compute(T));toast(t("tsResetDone"))}},t("tsReset")));
  draw();paintPrev(compute(T));
}
window.TitviStudioOff=function(){applied=clone(DEFAULT);LS.set("applied",applied);clearStudio();document.documentElement.removeAttribute("data-hdr-on")};
window.TitviStudio={open,compute,get:()=>applied};
/* html data-hdr-on is kept in sync on startup */
if(applied.on&&applied.c&&applied.c.hdr)document.documentElement.setAttribute("data-hdr-on","");
TA.features.register({id:"themestudio",menu:false,icon:"palette",titleKey:"tsTitle",descKey:"tsDesc",color:"#7C3AED",strip:false,open});
})();

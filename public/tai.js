/* Titvi AI bridge: the small part of Titvi's helper code (TU, TI, TA) that Titvi AI (ai.js + ai_tools.js) needs,
   so Titvi AI runs unchanged inside the new Titvi app. */
(function(){
"use strict";
const TU=window.TU={};const NS="http://www.w3.org/2000/svg";
function add(e,c){if(c==null||c===false)return;if(Array.isArray(c))c.forEach(x=>add(e,x));else e.append(c.nodeType?c:document.createTextNode(String(c)))}
TU.h=function(tag,attrs){const e=document.createElement(tag);
  if(attrs)for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;
    if(k==="class")e.className=v;else if(k==="text")e.textContent=v;else if(k==="style"&&typeof v==="object")Object.assign(e.style,v);
    else if(k.startsWith("on")&&typeof v==="function")e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?"":v)}
  for(let i=2;i<arguments.length;i++)add(e,arguments[i]);return e};
const h=TU.h;
const P={
menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
chat:'<path d="M20 12a8 8 0 01-11.6 7.1L4 20l1-4A8 8 0 1120 12z"/>',
chatplus:'<path d="M20 12a8 8 0 01-11.6 7.1L4 20l1-4A8 8 0 1120 12z"/><path d="M12 9v6M9 12h6"/>',
users:'<circle cx="9" cy="8.5" r="3.3"/><path d="M3 19.5c.6-3.4 3-5 6-5s5.4 1.6 6 5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M16.5 14.6c2.6.1 4.3 1.7 4.8 4.4"/>',
userplus:'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c.6-3.8 3.2-5.5 6.5-5.5s5.9 1.7 6.5 5.5M19 8v6M16 11h6"/>',
userminus:'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c.6-3.8 3.2-5.5 6.5-5.5s5.9 1.7 6.5 5.5M16 11h6"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 20.5c.8-4 4-6 8-6s7.2 2 8 6"/>',
status:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="3.6 2.6"/><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/>',
phone:'<path d="M6 3.5h3l1.8 4.6-2.3 1.4a10.5 10.5 0 005.9 5.9l1.4-2.3 4.6 1.8v3a2.5 2.5 0 01-2.7 2.5A16.5 16.5 0 013.5 6.2 2.5 2.5 0 016 3.5z"/>',
phoneoff:'<path d="M4 4l16 16"/><path d="M8.5 9.5a10.5 10.5 0 005.9 5.9l1.4-2.3 4.6 1.8v3a2.5 2.5 0 01-2.7 2.5A16.5 16.5 0 013.5 6.2 2.5 2.5 0 016 3.5h3l1.2 3"/>',
video:'<rect x="3" y="6.5" width="12" height="11" rx="3"/><path d="M15 10.5l5.5-3v9l-5.5-3"/>',
videooff:'<rect x="3" y="6.5" width="12" height="11" rx="3"/><path d="M15 10.5l5.5-3v9l-5.5-3M3 3l18 18"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3"/>',
micoff:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3M3 3l18 18"/>',
send:'<path d="M4 12l16-8-6 16-2.6-6.4z" fill="currentColor"/>',
camera:'<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3V19H4z"/><circle cx="12" cy="13.5" r="3.4"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
clip:'<path d="M20 11l-8.5 8.5a5 5 0 01-7-7L13 4a3.3 3.3 0 014.7 4.7l-8.5 8.5a1.7 1.7 0 01-2.4-2.4L14 7"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14a4.5 4.5 0 008 0M9 9.5h.01M15 9.5h.01"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
chev:'<path d="M9 5l7 7-7 7"/>',
down:'<path d="M5 9l7 7 7-7"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
checks:'<path d="M2 12.5l4.5 4.5L15 8M10 14l2 2.5L21 8"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
close:'<path d="M6 6l12 12M18 6L6 18"/>',
dots:'<circle cx="12" cy="5.5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="18.5" r="1.6" fill="currentColor" stroke="none"/>',
lock:'<path d="M7 11V8a5 5 0 0110 0v3"/><rect x="5.5" y="11" width="13" height="9.5" rx="2.5"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
palette:'<path d="M12 3a9 9 0 100 18c1.6 0 2-1 1.4-2-.6-1 0-2.5 1.6-2.5H17a4 4 0 004-4c0-5-4-9.5-9-9.5z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="11" r="1"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 004 0"/>',
belloff:'<path d="M6 16V11a6 6 0 019-5.2M18 11v5l1.5 2h-15M10 20.5a2.2 2.2 0 004 0M3 3l18 18"/>',
db:'<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
logout:'<path d="M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',
edit:'<path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',
reply:'<path d="M9 7L4 12l5 5M4 12h9a7 7 0 017 7"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
folder:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',refresh:'<path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/>',
eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.2A9.8 9.8 0 0 1 12 5c5 0 8.5 4 9.5 7a11.7 11.7 0 0 1-2.6 4M6.5 6.8C4.5 8.2 3.2 10.2 2.5 12c1 3 4.5 7 9.5 7 1.5 0 2.8-.3 4-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.6 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',
din:'<path d="M17 7L7 17M7 17h7M7 17v-7"/>',
dout:'<path d="M7 17L17 7M17 7h-7M17 7v7"/>',
flip:'<path d="M4 9h13l-3-3M20 15H7l3 3"/>',
play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
pause:'<path d="M8 5v14M16 5v14" stroke-width="3.2"/>',
share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
block:'<circle cx="12" cy="12" r="9"/><path d="M5.7 5.7l12.6 12.6"/>',
pin:'<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>',
timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
finger:'<path d="M6 11a6 6 0 0112 0v2M9 21c-1-2-1-4-1-6a4 4 0 018 0c0 2 .3 4 1 6M12 12v3c0 2 .3 4 1 6M6 15c0 2 .3 4 1 6"/>',
del:'<path d="M3 12l6-7h12v14H9z"/><path d="M13 9l5 6M18 9l-5 6"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
dial:'<circle cx="6" cy="5" r="1.4"/><circle cx="12" cy="5" r="1.4"/><circle cx="18" cy="5" r="1.4"/><circle cx="6" cy="11" r="1.4"/><circle cx="12" cy="11" r="1.4"/><circle cx="18" cy="11" r="1.4"/><circle cx="6" cy="17" r="1.4"/><circle cx="12" cy="17" r="1.4"/><circle cx="18" cy="17" r="1.4"/><circle cx="12" cy="22" r="1.4"/>',
phoneplus:'<path d="M6 3.5h3l1.8 4.6-2.3 1.4a10.5 10.5 0 005.9 5.9l1.4-2.3 4.6 1.8v3a2.5 2.5 0 01-2.7 2.5A16.5 16.5 0 013.5 6.2 2.5 2.5 0 016 3.5z"/><path d="M17 3v5M14.5 5.5h5"/>',
text:'<path d="M5 6h14M12 6v13M9 19h6"/>',
volume:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/>',
star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
moon:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',
download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
sticker:'<path d="M5 4h14a1 1 0 011 1v9l-6 6H5a1 1 0 01-1-1V5a1 1 0 011-1z"/><path d="M14 20v-5a1 1 0 011-1h5M8.5 9h.01M15.5 9h.01M8.5 13.2a4 4 0 003 1.3"/>',
group:'<circle cx="12" cy="8" r="3.2"/><circle cx="5.5" cy="10" r="2.4"/><circle cx="18.5" cy="10" r="2.4"/><path d="M6.5 19c.5-3 2.6-4.6 5.5-4.6s5 1.6 5.5 4.6M1.5 18c.2-2.2 1.7-3.4 4-3.5M22.5 18c-.2-2.2-1.7-3.4-4-3.5"/>'
};

TU.icon=function(n,size,sw){const s=document.createElementNS(NS,"svg");s.setAttribute("viewBox","0 0 24 24");
  s.setAttribute("width",size||22);s.setAttribute("height",size||22);s.setAttribute("fill","none");s.setAttribute("stroke","currentColor");
  s.setAttribute("stroke-width",sw||1.9);s.setAttribute("stroke-linecap","round");s.setAttribute("stroke-linejoin","round");s.setAttribute("aria-hidden","true");
  s.innerHTML=P[n]||"";return s};
TU.hasIcon=n=>!!P[n];TU.addIcons=o=>Object.assign(P,o);
TU.addIcons({studio:'<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>'});
let toastEl=null,toastT=0;
TU.toast=function(msg){if(!msg)return;if(!toastEl||!toastEl.isConnected){toastEl=h("div",{class:"tai-toast",role:"status"});document.body.append(toastEl)}
  toastEl.textContent=msg;toastEl.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>toastEl.hidden=true,3000)};
/* open layers (screens, sheets, dialogs): the phone's back button closes the top one (window.taiBack) */
const stack=[];window.taiBack=()=>{const e=stack.pop();if(!e)return false;e(true);return true};
const drop=f=>{const i=stack.indexOf(f);if(i>=0)stack.splice(i,1)};
TU.sheet=function(o){o=o||{};const wrap=h("div",{class:"tai-shw"}),box=h("div",{class:"tai-sh",role:"dialog","aria-modal":"true"});let closed=false;
  function close(){if(closed)return;closed=true;drop(close);wrap.remove();o.onClose&&o.onClose()}
  if(o.title!==false)box.append(h("div",{class:"tai-shh"},h("h3",{text:o.title||""}),h("button",{type:"button",class:"ib","aria-label":TI.t("close"),onclick:()=>close()},TU.icon("close",20))));
  const body=h("div",{class:"tai-shb"});add(body,o.body);box.append(body);
  if(o.footer){const f=h("div",{class:"tai-shf"});add(f,o.footer);box.append(f)}
  wrap.addEventListener("click",e=>{if(e.target===wrap)close()});wrap.append(box);document.body.append(wrap);stack.push(close);
  return {el:box,body,close,wrap}};
TU.confirm=function(o){return new Promise(res=>{const wrap=h("div",{class:"tai-shw tai-dw"});
  const close=v=>{drop(back);wrap.remove();res(v)},back=()=>close(false);
  wrap.append(h("div",{class:"tai-dlg",role:"alertdialog","aria-modal":"true"},h("h3",{text:o.title||""}),o.body?h("p",{text:o.body}):null,
    h("div",{class:"tai-da"},h("button",{type:"button",class:"tai-btn ghost",onclick:()=>close(false)},o.cancel||TI.t("cancel")),h("button",{type:"button",class:"tai-btn",onclick:()=>close(true)},o.ok||TI.t("ok")))));
  document.body.append(wrap);stack.push(back)})};
TU.pickFile=function(accept,capture){return new Promise(res=>{const i=h("input",{type:"file",accept,hidden:true});if(capture)i.setAttribute("capture",capture);
  let done=false;i.addEventListener("change",()=>{done=true;res(i.files&&i.files[0]||null);i.remove()});i.addEventListener("cancel",()=>{if(!done){done=true;res(null);i.remove()}});document.body.append(i);i.click()})};
TU.blobToData=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(b)});
TU.dataToBlob=function(d){const m=/^data:([^;,]+)[^,]*,(.*)$/.exec(d);if(!m)return null;const bin=atob(m[2]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:m[1]})};
TU.addCSS=function(css,id){const e=document.createElement("style");if(id)e.id=id;e.textContent=css;document.head.append(e)};
/* language: follows the app (window.gappLang: mr or en) */
const DICT={mr:{close:"बंद",cancel:"रद्द",ok:"ठीक",save:"सेव्ह",copied:"कॉपी केले"},hi:{close:"बंद",cancel:"रद्द",ok:"ठीक",save:"सेव",copied:"कॉपी किया"},en:{close:"Close",cancel:"Cancel",ok:"OK",save:"Save",copied:"Copied"}};
const TI=window.TI={dict:DICT,get lang(){return window.gappLang==="en"?"en":"mr"},get base(){return this.lang},
  t(k,v){const l=this.lang;let s=(DICT[l]&&DICT[l][k])||DICT.en[k]||k;if(v)for(const x in v)s=s.split("{"+x+"}").join(v[x]);return s}};
TU.addStrings=function(o){for(const l of["mr","hi","en"])if(o[l])Object.assign(DICT[l],o[l])};
/* features: Titvi AI opens as a full screen of its own */
const reg=[];
const TA=window.TA={features:{register(f){if(!reg.find(x=>x.id===f.id))reg.push(f)},list:()=>reg.slice(),open(id){const f=reg.find(x=>x.id===id);if(f)f.open()},
  screen(o){const body=h("div",{class:"tai-body"}),api={body};const sc=h("section",{class:"tai-sc",id:o.id||null});let closed=false;
    const close=()=>{if(closed)return;closed=true;drop(close);sc.remove();o.onClose&&o.onClose();window.taiClosed&&window.taiClosed()};
    const back=h("button",{type:"button",class:"ib tai-back",id:(o.id||"fx")+"Back","aria-label":TI.t("close"),onclick:()=>close()},"‹");
    sc.append(h("header",{class:"tai-hd"},back,h("div",{class:"tai-tt"},h("b",{text:o.title||""}),o.sub?h("small",{text:o.sub}):null),...(o.right||[])),body);
    document.body.append(sc);stack.push(close);api.close=close;return api}}};
TU.addIcons({
 news:'<rect x="3" y="4" width="15" height="16" rx="2.5"/><path d="M18 8h2.5a.5.5 0 01.5.5V18a2 2 0 01-2 2M7 8h7M7 12h7M7 16h4"/>',
 ai:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
 reels:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M10 9.5v5l4.2-2.5z"/>',
 games:'<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7.5 10.5v4M5.5 12.5h4M15.5 11h.01M18 13.5h.01"/>',
 send:'<path d="M4 12l16-8-6 16-2.5-6.5z"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/>',
 comment:'<path d="M4 5h16v11H9l-5 4z"/>',share:'<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4"/>',
 refresh:'<path d="M20 5v5h-5M4 19v-5h5"/><path d="M18.5 10A7 7 0 006 7.5M5.5 14A7 7 0 0018 16.5"/>',
 live:'<circle cx="12" cy="12" r="2.2"/><path d="M7.5 7.5a6.4 6.4 0 000 9M16.5 7.5a6.4 6.4 0 010 9M4.5 4.5a10.6 10.6 0 000 15M19.5 4.5a10.6 10.6 0 010 15"/>',
 bolt:'<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',trophy:'<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4.5a3 3 0 003.5 4M16 6h3.5A3 3 0 0116 10M12 13v4M8.5 20h7M10 17h4"/>',
 pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="M8 5l11 7-11 7z"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
 users2:'<circle cx="9" cy="9" r="3.2"/><path d="M3 19c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5M16 6.5a3 3 0 010 5.5M18 14.8c1.8.6 3 2 3.4 4"/>',
 bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>',external:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
 volume:'<path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M16.5 9a4 4 0 010 6"/>',mute:'<path d="M4 9.5v5h4l5 4v-13l-5 4zM16 9.5l5 5M21 9.5l-5 5"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>'
});
TU.addStrings({
 mr:{fx_news:"बातम्या",fx_ai:"टिटवी AI",fx_reels:"रील्स",fx_games:"गेम्स",fx_newsD:"ताज्या बातम्या",fx_aiD:"प्रश्न विचारा",fx_reelsD:"छोटे व्हिडिओ",fx_gamesD:"खेळा आणि जिंका",fx_explore:"एक्सप्लोर"},
 hi:{fx_news:"समाचार",fx_ai:"टिटवी AI",fx_reels:"रील्स",fx_games:"गेम्स",fx_newsD:"ताज़ा खबरें",fx_aiD:"सवाल पूछें",fx_reelsD:"छोटे वीडियो",fx_gamesD:"खेलें और जीतें",fx_explore:"एक्सप्लोर"},
 en:{fx_news:"News",fx_ai:"Titvi AI",fx_reels:"Reels",fx_games:"Games",fx_newsD:"Latest headlines",fx_aiD:"Ask anything",fx_reelsD:"Short videos",fx_gamesD:"Play & win",fx_explore:"Explore"}});
TU.addCSS(`
.tai-sc{position:fixed;inset:0;z-index:7;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);--text:var(--ink);--surface:var(--card,#fff);--line:color-mix(in srgb,var(--p) 22%,transparent);--accent:var(--p);--muted:color-mix(in srgb,var(--ink) 62%,transparent);--soft:color-mix(in srgb,var(--p) 14%,var(--card,#fff))}
.tai-hd{display:flex;align-items:center;gap:6px;padding:calc(6px + var(--sat,0px)) 8px 6px;background:var(--grad);color:#fff;flex:none}.tai-hd .ib{color:#fff}.tai-back{font-size:30px;line-height:1}
.tai-tt{flex:1;display:grid}.tai-tt b{font-size:19px}.tai-tt small{opacity:.85;font-size:12.5px}
.tai-body{flex:1;display:flex;flex-direction:column;min-height:0}
.tai-shw{position:fixed;inset:0;z-index:20;background:#0007;display:flex;align-items:flex-end}.tai-dw{align-items:center;justify-content:center}
.tai-sh{width:100%;max-height:88vh;overflow:auto;background:var(--card,#fff);color:var(--ink);border-radius:22px 22px 0 0;padding:6px 14px calc(14px + var(--sab,0px))}
.tai-shh{display:flex;align-items:center;justify-content:space-between}.tai-shh h3{font-size:18px}.tai-shb{display:grid;gap:10px}.tai-shf{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}
.tai-dlg{width:min(92vw,380px);background:var(--card,#fff);color:var(--ink);border-radius:20px;padding:18px}.tai-da{display:flex;gap:8px;justify-content:flex-end;margin-top:14px}
.tai-btn{padding:8px 18px;border-radius:14px;background:var(--grad);color:#fff;font-weight:700}.tai-btn.ghost{background:none;color:var(--p)}
.tai-toast{position:fixed;left:50%;bottom:calc(90px + var(--sab,0px));transform:translateX(-50%);z-index:30;background:#222;color:#fff;padding:10px 16px;border-radius:14px;max-width:90vw;font-weight:600}
.tai-sc .ai-comp .rb.go{background:var(--grad);color:#fff}
.tai-sc .ai-comp{padding:8px 8px calc(12px + var(--sab,0px))!important;gap:6px!important}.tai-sc .ai-comp textarea{min-width:0;width:0;flex:1 1 auto}.tai-sc .ai-comp .rb{width:40px!important;height:40px!important;min-height:40px;flex:none}
.tai-sc .ai-tools{flex:none}.tai-sc .ai-mode{flex:none}
`,"taiBridge");
})();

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

/* Titvi AI server address. After deploying the Cloudflare worker (see README-ai.md),
   put its address between the quotes, e.g. window.TITVI_AI_ENDPOINT="https://titvi-ai.yourname.workers.dev"; */
window.TITVI_AI_ENDPOINT="";

/* Titvi Premium (Google Play subscriptions). Fill this in after you deploy server/premium-worker.js (see README-premium.md).
   Until "endpoint" is set, nobody can become Premium: purchases are verified on that server only. */
/* Premium is switched off for now: set enabled:true when Play Store subscriptions and the verification server are ready. */
window.TITVI_PREMIUM={enabled:false,endpoint:"",package:"com.titvi.app",monthly:{product:"titvi_premium",plan:"monthly"},yearly:{product:"titvi_premium",plan:"yearly"}};
window.TITVI_SITE="https://sadgirpavan.github.io/titvi/";

/* Titvi AI: three online engines, tried in this order, falling to the next if one fails:
   1) Titvi's Cloudflare server (window.TITVI_AI_ENDPOINT or Settings → AI server address)
   2) Google Gemini with the user's own free key (Google AI Studio)
   3) OpenAI GPT-6 Astra with the user's own key.
   Keys live only on this phone (window.taiKeys comes from the app's settings). */
(function(){
"use strict";
if(!window.TA||!TA.ai)return;
const E=TA.ai,mode0=E.mode,complete0=E.complete;
const keys=()=>{try{return (window.taiKeys&&window.taiKeys())||{}}catch(e){return {}}};
const SYSD=()=>"You are Titvi AI, a friendly, concise assistant inside the Titvi messenger app. Reply in the same language the user writes in (default "+(TI.lang==="en"?"English":"Marathi")+"). Keep answers short and clear.";
const J=async r=>{const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error((j.error&&j.error.message)||("HTTP "+r.status));e.status=r.status;throw e}return j};
const split=u=>{const m=/^data:([^;,]+);base64,(.*)$/.exec(u||"");return m?{mime:m[1],data:m[2]}:null};
async function gemini(k,messages,opt){
  const base={systemInstruction:{parts:[{text:opt.system||SYSD()}]},contents:messages.map((m,i)=>{const parts=[{text:String(m.content)}];if(opt.image&&i===messages.length-1){const s=split(opt.image);if(s)parts.unshift({inlineData:{mimeType:s.mime,data:s.data}})}return {role:m.role==="assistant"?"model":"user",parts}})};
  /* stream the answer (words appear as they come), think little so it answers fast; stop waiting after 30 s and try the next model */
  async function once(model,think){const ac=new AbortController();let tm=setTimeout(()=>ac.abort(),30000);
    const body=Object.assign({},base,think?{generationConfig:{thinkingConfig:{thinkingLevel:"low"}}}:{});
    try{const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":streamGenerateContent?alt=sse",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":k},body:JSON.stringify(body),signal:ac.signal});
      if(!r.ok){const j=await r.json().catch(()=>({}));const e=new Error((j.error&&j.error.message)||("HTTP "+r.status));e.status=r.status;throw e}
      const rd=r.body.getReader(),dec=new TextDecoder();let buf="",out="";
      for(;;){const {done,value}=await rd.read();if(done)break;clearTimeout(tm);tm=setTimeout(()=>ac.abort(),30000);buf+=dec.decode(value,{stream:true});let i;
        while((i=buf.indexOf("\n"))>=0){const line=buf.slice(0,i).trim();buf=buf.slice(i+1);if(!line.startsWith("data:"))continue;
          try{const j=JSON.parse(line.slice(5));const p=(j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts)||[];const tx=p.filter(x=>!x.thought).map(x=>x.text||"").join("");if(tx){out+=tx;opt.onText&&opt.onText(out)}}catch(e){}}}
      if(!out)throw new Error("empty");return out}
    catch(e){if(e.name==="AbortError"){const x=new Error("timeout");x.status=408;throw x}throw e}
    finally{clearTimeout(tm)}}
  let last;for(const m of["gemini-3.8-flash","gemini-4-hydrogen","gemini-3.5-flash-lite"]){
    for(const think of[true,false]){try{return await once(m,think)}catch(e){last=e;if(e.status===400&&think)continue;break}}
    if(!(last.status===404||last.status===400||last.status===408||last.status===429||last.status===503||last.message==="empty"))break}
  throw last}
async function astra(k,messages,opt){
  const msgs=[{role:"system",content:opt.system||SYSD()}].concat(messages.map((m,i)=>({role:m.role==="assistant"?"assistant":"user",content:opt.image&&i===messages.length-1?[{type:"text",text:String(m.content)},{type:"image_url",image_url:{url:opt.image}}]:String(m.content)})));
  const j=await J(await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+k},body:JSON.stringify({model:"gpt-6.3-astra",messages:msgs})}));
  const tx=j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content;if(!tx)throw new Error("empty");return tx}
E.mode=async function(){const m=await mode0();if(m!=="offline")return m;const k=keys();return (k.gm||k.oa)?"keys":"offline"};
E.complete=async function(messages,opt){
  opt=opt||{};if(typeof messages==="string")messages=[{role:"user",content:messages}];
  const m=await mode0(),k=keys(),tries=[];
  if(m!=="offline")tries.push(()=>complete0(messages,opt));
  if(k.gm)tries.push(()=>gemini(k.gm,messages,opt));
  if(k.oa)tries.push(()=>astra(k.oa,messages,opt));
  if(!tries.length)throw new Error("noai");
  let last;for(const f of tries){try{const tx=await f();if(opt.onText)try{opt.onText(tx)}catch(e){}return tx}catch(e){last=e}}
  throw last};
})();

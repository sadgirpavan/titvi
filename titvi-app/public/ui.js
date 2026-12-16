/* Titvi UI helpers: DOM builder, icons, avatars, sheets, dialogs, sounds, images, navigation (back button). */
(function(){
"use strict";
const TU=window.TU={};
const NS="http://www.w3.org/2000/svg";

/* ---------- DOM ---------- */
function add(e,c){if(c==null||c===false)return;if(Array.isArray(c))c.forEach(x=>add(e,x));else e.append(c.nodeType?c:document.createTextNode(String(c)))}
TU.h=function(tag,attrs){
  const e=document.createElement(tag);
  if(attrs)for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;
    if(k==="class")e.className=v;else if(k==="text")e.textContent=v;
    else if(k==="style"&&typeof v==="object")Object.assign(e.style,v);
    else if(k.startsWith("on")&&typeof v==="function")e.addEventListener(k.slice(2),v);
    else e.setAttribute(k,v===true?"":v)}
  for(let i=2;i<arguments.length;i++)add(e,arguments[i]);
  return e};
const h=TU.h;
TU.$=(s,r)=>(r||document).querySelector(s);
TU.sleep=ms=>new Promise(r=>setTimeout(r,ms));
TU.clone=o=>JSON.parse(JSON.stringify(o));

/* ---------- icons (24x24, stroke) ---------- */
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
TU.icon=function(n,size,sw){
  const s=document.createElementNS(NS,"svg");s.setAttribute("viewBox","0 0 24 24");
  s.setAttribute("width",size||22);s.setAttribute("height",size||22);s.setAttribute("fill","none");s.setAttribute("stroke","currentColor");
  s.setAttribute("stroke-width",sw||1.9);s.setAttribute("stroke-linecap","round");s.setAttribute("stroke-linejoin","round");s.setAttribute("aria-hidden","true");
  s.innerHTML=P[n]||"";return s};
TU.hasIcon=n=>!!P[n];
TU.addIcons=o=>Object.assign(P,o);

/* Titvi bird logo (kept from the original design) */
TU.logo=function(size,opts){
  opts=opts||{};
  const s=document.createElementNS(NS,"svg");s.setAttribute("viewBox","0 0 32 32");s.setAttribute("width",size||32);s.setAttribute("height",size||32);s.setAttribute("aria-hidden","true");
  const body=opts.body||"currentColor",eye=opts.eye||"var(--accent)",legs=opts.legs||"#F2B544";
  s.innerHTML='<path d="M5 21c3-6 9-9 16-8l5-3-1.5 5.5C24 21 19 25 12 25H5z" fill="'+body+'"/><circle cx="21.5" cy="10.5" r="4.2" fill="'+body+'"/><path d="M18.5 7.5L13 4" stroke="'+body+'" stroke-width="1.8" stroke-linecap="round"/><circle cx="25" cy="11.2" r="1.5" fill="'+eye+'"/><path d="M12 25v4.5M16 25v4.5" stroke="'+legs+'" stroke-width="1.8" stroke-linecap="round"/>';
  return s};

/* ---------- avatars ---------- */
const PAL=["#7C4DDB","#C2571A","#2E7D6B","#B23A6B","#2F6FED","#A9711C","#5B4B8A","#1F8A9E"];
TU.colorFor=function(id){let k=0;for(const c of String(id||"?"))k=(k*31+c.charCodeAt(0))>>>0;return PAL[k%PAL.length]};
TU.avatar=function(o){
  o=o||{};const s=o.size||48;
  const a=h("div",{class:"av"+(o.group?" grp":"")+(o.cls?" "+o.cls:""),style:{width:s+"px",height:s+"px",fontSize:Math.round(s*.4)+"px"}});
  if(o.photo){const i=h("img",{alt:"",src:o.photo,draggable:"false"});a.append(i)}
  else if(o.group){a.style.background="linear-gradient(135deg,"+TU.colorFor(o.id)+",#4B2A9E)";a.append(TU.icon("group",Math.round(s*.55)))}
  else{a.style.background=TU.colorFor(o.id||o.name);a.append(((o.name||"?").trim().charAt(0)||"?").toUpperCase())}
  return a};

/* ---------- locale / time ---------- */
TU.loc=()=>({mr:"mr-IN",hi:"hi-IN",en:"en-IN"})[window.TI.lang]||"en-IN";
TU.dkey=ts=>{const d=new Date(ts);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()};
TU.tm=ts=>{try{return new Date(ts).toLocaleTimeString(TU.loc(),{hour:"numeric",minute:"2-digit"})}catch(e){return ""}};
TU.dayLabel=ts=>{const t=window.TI.t,n=Date.now();if(TU.dkey(ts)===TU.dkey(n))return t("today");if(TU.dkey(ts)===TU.dkey(n-864e5))return t("yesterday");
  try{return new Date(ts).toLocaleDateString(TU.loc(),{day:"numeric",month:"short",year:"numeric"})}catch(e){return ""}};
TU.when=ts=>{if(!ts)return "";return TU.dkey(ts)===TU.dkey(Date.now())?TU.tm(ts):TU.dayLabel(ts)};
TU.ago=ts=>{const t=window.TI.t,m=Math.floor((Date.now()-ts)/60000);if(m<1)return t("agoNow");if(m<60)return t("agoM",{n:m});const hr=Math.floor(m/60);if(hr<24)return t("agoH",{n:hr});return t("agoD",{n:Math.floor(hr/24)})};
TU.dur=s=>{s=Math.max(0,Math.round(s));const m=Math.floor(s/60),x=s%60;return m+":"+String(x).padStart(2,"0")};
TU.bytes=n=>{if(n<1024)return n+" B";if(n<1048576)return (n/1024).toFixed(1)+" KB";return (n/1048576).toFixed(1)+" MB"};

/* ---------- toast ---------- */
let toastEl=null,toastT=0;
TU.toast=function(msg){if(!msg)return;const root=TU.root||document.body;
  if(!toastEl||!toastEl.isConnected){toastEl=h("div",{class:"toast",role:"status"});root.append(toastEl)}
  toastEl.textContent=msg;toastEl.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>toastEl.hidden=true,3000)};

/* ---------- navigation / hardware back ---------- */
const nav=TU.nav={enabled:false,stack:[]};
/* every open screen / sheet owns one browser-history entry so the phone's back button closes the top one.
   History changes run one at a time: a back() must finish before the next pushState. */
const hq=[];let hbusy=false,hTimer=0;
function pump(){
  if(hbusy)return;const op=hq.shift();if(!op)return;
  if(op==="push"){try{history.pushState({t:1},"")}catch(x){}pump();return}
  hbusy=true;clearTimeout(hTimer);hTimer=setTimeout(()=>{hbusy=false;pump()},500);
  try{history.back()}catch(x){hbusy=false;clearTimeout(hTimer);pump()}}
nav.push=function(fn){
  const e={fn};nav.stack.push(e);
  if(nav.enabled){hq.push("push");pump()}
  return e};
nav.close=function(e){ // closed from the UI (not by the hardware back button)
  const i=nav.stack.indexOf(e);if(i<0)return;
  nav.stack.splice(i,1);
  if(nav.enabled){hq.push("back");pump()}};
window.addEventListener("popstate",()=>{
  if(hbusy){hbusy=false;clearTimeout(hTimer);pump();return}
  const e=nav.stack.pop();if(e&&e.fn)e.fn()});

/* ---------- sheets / dialogs ---------- */
function layer(){return TU.layer||TU.root||document.body}
TU.sheet=function(o){
  o=o||{};
  const wrap=h("div",{class:"sh-wrap"});
  const box=h("div",{class:"sh",role:"dialog","aria-modal":"true"});
  let closed=false,entry=null;
  function close(fromBack){if(closed)return;closed=true;wrap.classList.add("out");setTimeout(()=>wrap.remove(),180);if(!fromBack)nav.close(entry);o.onClose&&o.onClose()}
  box.append(h("div",{class:"sh-grab"}));
  if(o.title!==false)box.append(h("div",{class:"sh-head"},h("h3",{text:o.title||""}),h("button",{type:"button",class:"ib","aria-label":window.TI.t("close"),onclick:()=>close()},TU.icon("close",20))));
  const body=h("div",{class:"sh-body"});add(body,o.body);box.append(body);
  if(o.footer){const f=h("div",{class:"sh-foot"});add(f,o.footer);box.append(f)}
  wrap.addEventListener("click",e=>{if(e.target===wrap)close()});
  wrap.append(box);layer().append(wrap);
  entry=nav.push(()=>close(true));
  return {el:box,body,close,wrap}};
TU.actionSheet=function(title,items){
  let sh;const list=h("div",{class:"sh-list"});
  items.filter(Boolean).forEach(it=>{
    list.append(h("button",{type:"button",class:"sh-item"+(it.danger?" danger":""),disabled:it.disabled?true:null,onclick:()=>{sh.close();setTimeout(()=>it.fn&&it.fn(),0)}},
      it.icon?h("span",{class:"sh-ic"},TU.icon(it.icon,20)):null,h("span",{class:"sh-tx"},h("b",null,it.label),it.sub?h("small",null,it.sub):null)))});
  sh=TU.sheet({title,body:list});return sh};
TU.confirm=function(o){
  const t=window.TI.t;
  return new Promise(res=>{
    let done=false;const fin=v=>{if(done)return;done=true;res(v)};
    const wrap=h("div",{class:"dlg-wrap"});let entry=null;
    const close=(v,fromBack)=>{wrap.classList.add("out");setTimeout(()=>wrap.remove(),150);if(!fromBack)nav.close(entry);fin(v)};
    const box=h("div",{class:"dlg",role:"alertdialog","aria-modal":"true"},
      h("h3",{text:o.title||""}),o.body?h("p",{text:o.body}):null,
      h("div",{class:"dlg-act"},h("button",{type:"button",class:"btn ghost",onclick:()=>close(false)},o.cancel||t("cancel")),
        h("button",{type:"button",class:"btn"+(o.danger?" danger":""),onclick:()=>close(true)},o.ok||t("ok"))));
    wrap.append(box);layer().append(wrap);entry=nav.push(()=>close(false,true))})};
TU.prompt=function(o){
  const t=window.TI.t;
  return new Promise(res=>{
    let done=false;const fin=v=>{if(done)return;done=true;res(v)};
    const inp=h("input",{class:"field",id:"promptIn",maxlength:o.max||60,value:o.value||"",placeholder:o.placeholder||"","aria-label":o.title||""});
    const wrap=h("div",{class:"dlg-wrap"});let entry=null;
    const close=(v,fromBack)=>{wrap.classList.add("out");setTimeout(()=>wrap.remove(),150);if(!fromBack)nav.close(entry);fin(v)};
    const ok=()=>{const v=inp.value.trim();if(!v&&!o.allowEmpty){inp.focus();return}close(v)};
    inp.addEventListener("keydown",e=>{if(e.key==="Enter")ok()});
    wrap.append(h("div",{class:"dlg"},h("h3",{text:o.title||""}),o.body?h("p",{text:o.body}):null,inp,
      h("div",{class:"dlg-act"},h("button",{type:"button",class:"btn ghost",onclick:()=>close(null)},t("cancel")),h("button",{type:"button",class:"btn",onclick:ok},o.ok||t("save")))));
    layer().append(wrap);entry=nav.push(()=>close(null,true));setTimeout(()=>inp.focus(),50)})};

/* ---------- images / files ---------- */
function loadImg(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const i=new Image();i.onload=()=>{URL.revokeObjectURL(u);res(i)};i.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("bad"))};i.src=u})}
TU.imageToData=async function(file,maxDim,q){
  if(!file||!/^image\//.test(file.type))throw new Error("bad");
  const img=await loadImg(file),k=Math.min(1,maxDim/Math.max(img.width,img.height));
  const c=document.createElement("canvas");c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);return c.toDataURL("image/jpeg",q||.72)};
TU.squareToData=async function(file,size,q){
  if(!file||!/^image\//.test(file.type))throw new Error("bad");
  const img=await loadImg(file),m=Math.min(img.width,img.height),c=document.createElement("canvas");c.width=c.height=size;
  c.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,size,size);return c.toDataURL("image/jpeg",q||.8)};
TU.pickFile=function(accept,capture){
  return new Promise(res=>{
    const i=h("input",{type:"file",accept:accept,hidden:true});if(capture)i.setAttribute("capture",capture);
    let settled=false;i.addEventListener("change",()=>{settled=true;res(i.files&&i.files[0]||null);i.remove()});
    i.addEventListener("cancel",()=>{if(!settled){settled=true;res(null);i.remove()}});
    layer().append(i);i.click()})};
TU.blobToData=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(b)});
TU.dataToBlob=function(d){const m=/^data:([^;,]+)[^,]*,(.*)$/.exec(d);if(!m)return null;const bin=atob(m[2]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:m[1]})};

/* ---------- sounds / vibration ---------- */
let ac=null;
function ctx(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();return ac}catch(e){return null}}
function tone(f,t0,d,v,type){const c=ctx();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type||"sine";o.frequency.value=f;
  g.gain.setValueAtTime(0,c.currentTime+t0);g.gain.linearRampToValueAtTime(v||.15,c.currentTime+t0+.02);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+t0+d);
  o.connect(g);g.connect(c.destination);o.start(c.currentTime+t0);o.stop(c.currentTime+t0+d+.05)}
TU.sfx={
  msg(){tone(880,0,.12,.12);tone(1175,.1,.16,.1)},
  sent(){tone(660,0,.08,.07)},
  vibrate(p){try{navigator.vibrate&&navigator.vibrate(p||40)}catch(e){}}
};
let ringT=0;
TU.ring={start(vib){this.stop();const once=()=>{tone(523,0,.35,.14);tone(659,.4,.35,.14);tone(784,.8,.5,.14);if(vib)TU.sfx.vibrate([300,150,300])};once();ringT=setInterval(once,2600)},
  stop(){clearInterval(ringT);ringT=0;try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}}};
TU.dialtone={start(){this.stop();const once=()=>{tone(425,0,.9,.06)};once();this._t=setInterval(once,3000)},stop(){clearInterval(this._t)}};
TU.endtone=()=>{tone(480,0,.18,.1);tone(380,.2,.3,.1)};
})();

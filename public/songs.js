/* Online songs for statuses: search the free Audius catalogue (artists' own uploads, free to stream), pick one, it plays while the status is viewed. */
(function(){
"use strict";
const {h,icon,toast}=TU,t=(k,v)=>TI.t(k,v);
(o=>{for(const l of ["mr","hi","en"])Object.assign(TI.dict[l],o[l])})({
  mr:{sgAdd:"गाणे जोडा",sgTitle:"ऑनलाइन गाणे",sgSearch:"गाण्याचे किंवा कलाकाराचे नाव",sgGo:"शोधा",sgNone:"गाणे सापडले नाही",sgFail:"गाणी मिळवता आली नाहीत. इंटरनेट तपासा.",sgUse:"वापरा",sgRemove:"गाणे काढा",sgNote:"गाणी Audius या मोफत संगीत सेवेवरून येतात."},
  hi:{sgAdd:"गाना जोड़ें",sgTitle:"ऑनलाइन गाना",sgSearch:"गाने या कलाकार का नाम",sgGo:"खोजें",sgNone:"गाना नहीं मिला",sgFail:"गाने नहीं मिल सके। इंटरनेट जाँचें।",sgUse:"चुनें",sgRemove:"गाना हटाएँ",sgNote:"गाने Audius नामक मुफ़्त संगीत सेवा से आते हैं।"},
  en:{sgAdd:"Add song",sgTitle:"Online songs",sgSearch:"Song or artist name",sgGo:"Search",sgNone:"No songs found",sgFail:"Could not load songs. Check your internet.",sgUse:"Use",sgRemove:"Remove song",sgNote:"Songs come from Audius, a free music service."}});
const APP="Titvi";let host=null;
async function getHost(){
  if(host)return host;
  const r=await fetch("https://api.audius.co",{cache:"no-store"});const j=await r.json();
  const hs=(j&&j.data)||[];host=hs[Math.floor(Math.random()*hs.length)]||null;if(!host)throw new Error("nohost");return host}
async function search(q){
  let hh=await getHost();
  let r;try{r=await fetch(hh+"/v1/tracks/search?query="+encodeURIComponent(q)+"&limit=15&app_name="+APP)}catch(e){host=null;hh=await getHost();r=await fetch(hh+"/v1/tracks/search?query="+encodeURIComponent(q)+"&limit=15&app_name="+APP)}
  const j=await r.json();
  return ((j&&j.data)||[]).map(x=>({id:x.id,title:String(x.title||"").slice(0,80),artist:String((x.user&&x.user.name)||"").slice(0,60),dur:x.duration|0,url:hh+"/v1/tracks/"+x.id+"/stream?app_name="+APP}))}
function pick(){return new Promise(res=>{
  let audio=null,done=false;
  const stop=()=>{if(audio){try{audio.pause()}catch(e){}audio=null}};
  const fin=v=>{if(done)return;done=true;stop();res(v)};
  const q=h("input",{class:"field",id:"sgQ",maxlength:60,placeholder:t("sgSearch"),"aria-label":t("sgSearch")});
  const list=h("div",{class:"sg-list",id:"sgList"});
  const msg=h("p",{class:"note",id:"sgMsg"});
  const go=h("button",{type:"button",class:"btn lg",id:"sgGo"},t("sgGo"));
  const run=async()=>{const v=q.value.trim();if(!v)return;list.textContent="";msg.textContent="";go.disabled=true;
    try{const rs=await search(v);if(!rs.length)msg.textContent=t("sgNone");
      rs.forEach(s=>{
        const pl=h("button",{type:"button",class:"ib sg-pl","aria-label":"play"},icon("play",18));
        pl.onclick=()=>{if(audio&&audio.dataset.id===String(s.id)){stop();pl.textContent="";pl.append(icon("play",18));return}
          stop();list.querySelectorAll(".sg-pl").forEach(b=>{b.textContent="";b.append(icon("play",18))});
          audio=new Audio(s.url);audio.dataset.id=String(s.id);audio.play().catch(()=>toast(t("sgFail")));pl.textContent="";pl.append(icon("pause",18))};
        list.append(h("div",{class:"sg-row"},pl,h("div",{class:"sg-t"},h("b",{text:s.title}),h("small",{text:s.artist})),
          h("button",{type:"button",class:"btn-soft sg-use"},t("sgUse"))));
        list.lastChild.querySelector(".sg-use").onclick=()=>{fin({t:s.title,a:s.artist,u:s.url});sh.close()}})
    }catch(e){msg.textContent=t("sgFail")}go.disabled=false};
  go.onclick=run;q.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();run()}});
  const sh=TU.sheet({title:t("sgTitle"),body:h("div",{style:"display:flex;flex-direction:column;gap:10px"},q,go,msg,list,h("small",{class:"note",text:t("sgNote")})),onClose:()=>fin(null)});
  setTimeout(()=>q.focus(),200)})}
/* attach a song button to a status composer: returns {button, get()} */
function control(){
  let song=null;
  const b=h("button",{type:"button",class:"ib",id:"stSong","aria-label":t("sgAdd")},icon("music",24));
  const paint=()=>{b.classList.toggle("on",!!song);b.title=song?song.t:t("sgAdd")};
  b.onclick=async()=>{if(song){song=null;paint();toast(t("sgRemove"));return}const s=await pick();if(s){song=s;paint();toast("🎵 "+s.t)}};
  return {button:b,get:()=>song}}
const ok=s=>s&&typeof s.u==="string"&&/^https:\/\/[^\s]+$/.test(s.u)&&s.u.length<400;
TA.songs={pick,control,ok};
})();

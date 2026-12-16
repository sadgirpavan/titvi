/* Titvi News: Marathi / Hindi / English headlines from public RSS feeds. Layered fetching + offline cache, breaking, live, categories, saved, share. */
(function(){
"use strict";
if(!window.TA||!TA.features)return;
const {h,icon,toast}=TU;const t=(k,v)=>TI.t(k,v);
const LS={get(k,d){try{const v=localStorage.getItem("titvi.news."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.news."+k,JSON.stringify(v))}catch(e){}}};
/* ---- sources (public RSS; each fails independently) ---- */
const B="https://feeds.bbci.co.uk/";
const SRC={
 en:[["BBC News",B+"news/rss.xml","top"],["BBC India",B+"news/world/asia/india/rss.xml","india"],["BBC World",B+"news/world/rss.xml","world"],["BBC Sport",B+"sport/rss.xml","sports"],["BBC Business",B+"news/business/rss.xml","business"],["BBC Tech",B+"news/technology/rss.xml","tech"],["BBC Entertainment",B+"news/entertainment_and_arts/rss.xml","entertainment"],["The Hindu","https://www.thehindu.com/news/national/feeder/default.rss","india"],["Times of India","https://timesofindia.indiatimes.com/rssfeedstopstories.cms","top"],["TOI Mumbai","https://timesofindia.indiatimes.com/rssfeeds/-2128838597.cms","maharashtra"],["TOI Pune","https://timesofindia.indiatimes.com/rssfeeds/-2128821153.cms","maharashtra"]],
 hi:[["BBC हिंदी",B+"hindi/rss.xml","top"],["नवभारत टाइम्स","https://navbharattimes.indiatimes.com/rssfeedstopstories.cms","top"],["NDTV खबर","https://khabar.ndtv.com/rss","top"],["ABP Live","https://www.abplive.com/home/feed","top"]],
 mr:[["BBC मराठी",B+"marathi/rss.xml","top"],["महाराष्ट्र टाइम्स","https://maharashtratimes.com/rssfeedstopstories.cms","top"],["लोकसत्ता","https://www.loksatta.com/feed/","top"],["ABP माझा","https://marathi.abplive.com/home/feed","top"],["TV9 मराठी","https://www.tv9marathi.com/feed","top"]]};
const CATS=["top","maharashtra","india","world","sports","business","tech","entertainment"];
const KW={
 maharashtra:/maharashtra|mumbai|pune|nagpur|nashik|kolhapur|thane|aurangabad|sambhajinagar|महाराष्ट्र|मुंबई|पुणे|नागपूर|नाशिक|कोल्हापूर|ठाणे|संभाजीनगर|औरंगाबाद|सातारा|सोलापूर/i,
 sports:/cricket|ipl|football|hockey|kabaddi|olympic|tennis|wicket|क्रिकेट|सामना|सामन्य|कबड्डी|हॉकी|ऑलिंपिक|फुटबॉल|खेल|खेळ|विकेट|टी-?20/i,
 business:/sensex|nifty|share market|stock|rupee|budget|gdp|economy|inflation|rbi|सेन्सेक्स|निफ्टी|शेअर|बाजार|रुपया|रुपये|अर्थ|बजेट|महागाई|सोने|सोना/i,
 tech:/\bai\b|smartphone|google|apple|microsoft|software|internet|tech|मोबाइल|मोबाईल|तंत्रज्ञान|टेक|इंटरनेट|स्मार्टफोन/i,
 entertainment:/bollywood|film|movie|actor|actress|cinema|web series|बॉलिवूड|बॉलीवुड|चित्रपट|सिनेमा|अभिनेत|फिल्म|मालिका/i,
 world:/\bus\b|china|pakistan|ukraine|russia|trump|gaza|israel|war|united nations|अमेरिका|चीन|पाकिस्तान|रशिया|रूस|युक्रेन|इस्रायल|युद्ध|ट्रम्प/i,
 india:/india|modi|parliament|delhi|supreme court|भारत|मोदी|संसद|दिल्ली|सर्वोच्च न्यायालय|सुप्रीम कोर्ट/i};
const BREAK=/breaking|live updates|ब्रेकिंग|बड़ी खबर|मोठी बातमी|लाइव अपडेट|लाईव्ह|live:/i;
/* ---- strings & css ---- */
TU.addStrings({
 mr:{nwTitle:"बातम्या",nwSaved:"जतन केलेल्या",nwLive:"लाईव्ह",nwBreaking:"ब्रेकिंग",nwTop:"ताज्या",nwMaharashtra:"महाराष्ट्र",nwIndia:"भारत",nwWorld:"जग",nwSports:"खेळ",nwBusiness:"व्यापार",nwTech:"तंत्रज्ञान",nwEntertainment:"मनोरंजन",nwUpdated:"अपडेट: {t}",nwOffline:"ऑफलाइन — जतन केलेल्या बातम्या",nwNone:"बातम्या मिळाल्या नाहीत. इंटरनेट तपासा आणि रिफ्रेश करा.",nwNoSaved:"अजून काहीही जतन केलेले नाही",nwRead:"संपूर्ण बातमी वाचा",nwShare:"शेअर",nwSave:"जतन करा",nwUnsave:"जतन रद्द",nwSrc:"स्रोत",nwNow:"आत्ताच",nwMin:"{n} मि.",nwHr:"{n} तास",nwDay:"{n} दिवस",nwLoading:"बातम्या आणत आहे…",nwSrcOk:"{a}/{b} स्रोत चालू",nwLiveNote:"दर मिनिटाला आपोआप नवीन बातम्या",nwSaved1:"जतन केले",nwNoDesc:"संपूर्ण बातमी स्रोताच्या वेबसाइटवर वाचा.",nwLangs:"भाषा"},
 hi:{nwTitle:"समाचार",nwSaved:"सहेजे गए",nwLive:"लाइव",nwBreaking:"ब्रेकिंग",nwTop:"ताज़ा",nwMaharashtra:"महाराष्ट्र",nwIndia:"भारत",nwWorld:"दुनिया",nwSports:"खेल",nwBusiness:"कारोबार",nwTech:"टेक",nwEntertainment:"मनोरंजन",nwUpdated:"अपडेट: {t}",nwOffline:"ऑफ़लाइन — सहेजी गई खबरें",nwNone:"खबरें नहीं मिलीं। इंटरनेट जाँचें और रिफ्रेश करें।",nwNoSaved:"अभी कुछ सहेजा नहीं गया",nwRead:"पूरी खबर पढ़ें",nwShare:"शेयर",nwSave:"सहेजें",nwUnsave:"हटाएँ",nwSrc:"स्रोत",nwNow:"अभी",nwMin:"{n} मिनट",nwHr:"{n} घंटे",nwDay:"{n} दिन",nwLoading:"खबरें ला रहे हैं…",nwSrcOk:"{a}/{b} स्रोत चालू",nwLiveNote:"हर मिनट अपने आप नई खबरें",nwSaved1:"सहेज लिया",nwNoDesc:"पूरी खबर स्रोत की वेबसाइट पर पढ़ें।",nwLangs:"भाषा"},
 en:{nwTitle:"News",nwSaved:"Saved",nwLive:"Live",nwBreaking:"Breaking",nwTop:"Top",nwMaharashtra:"Maharashtra",nwIndia:"India",nwWorld:"World",nwSports:"Sports",nwBusiness:"Business",nwTech:"Tech",nwEntertainment:"Entertainment",nwUpdated:"Updated {t}",nwOffline:"Offline — showing saved news",nwNone:"No news found. Check your internet and refresh.",nwNoSaved:"Nothing saved yet",nwRead:"Read full story",nwShare:"Share",nwSave:"Save",nwUnsave:"Remove",nwSrc:"Source",nwNow:"just now",nwMin:"{n}m",nwHr:"{n}h",nwDay:"{n}d",nwLoading:"Loading news…",nwSrcOk:"{a}/{b} sources online",nwLiveNote:"New stories appear automatically every minute",nwSaved1:"Saved",nwNoDesc:"Read the full story on the source website.",nwLangs:"Language"}});
TU.addCSS(`
.nw-langs{display:flex;gap:8px;padding:8px 14px 0;flex:none}
.nw-langs button{flex:1;text-align:center;padding:8px 0;border-radius:12px;background:var(--tint);border:1px solid var(--line);font-weight:600;color:var(--text)}
.nw-langs button.on{background:var(--text);color:#fff;border-color:transparent}
.nw-status{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 16px;font-size:12.5px;color:var(--muted);flex:none}
.nw-status.off{color:#B45309}
.nw-dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#E11D48;margin-right:6px;animation:nwPulse 1.2s infinite}
@keyframes nwPulse{50%{opacity:.25;transform:scale(1.4)}}
.nw-brk{margin:6px 14px;padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,#E11D48,#7C3AED);color:#fff;display:flex;gap:10px;align-items:flex-start;box-shadow:0 6px 18px rgba(124,58,237,.3);text-align:left}
.nw-brk em{font-style:normal;font-size:11px;font-weight:800;letter-spacing:.06em;background:rgba(255,255,255,.22);padding:3px 8px;border-radius:99px;flex:none}
.nw-brk span{font-weight:600;line-height:1.35;font-size:14.5px}
.nw-hero{display:block;margin:8px 14px;border-radius:20px;overflow:hidden;background:var(--surface);border:1px solid var(--line);box-shadow:0 6px 18px rgba(75,33,168,.1);text-align:left;width:calc(100% - 28px);padding:0}
.nw-hero .im{height:170px;background:var(--soft)}.nw-hero .im img,.nw-card .im img{width:100%;height:100%;object-fit:cover;display:block}
.nw-hero .tx{padding:12px 14px}
.nw-card{display:flex;gap:12px;padding:12px 14px;margin:0 14px;border-bottom:1px solid var(--line);text-align:left;width:calc(100% - 28px);background:none;align-items:flex-start}
.nw-card .im{width:92px;height:76px;border-radius:12px;background:var(--soft);overflow:hidden;flex:none}
.nw-card .tx{flex:1;min-width:0}
.nw-t{font-weight:600;line-height:1.35;font-size:15px;color:var(--text);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.nw-m{margin-top:5px;font-size:12px;color:var(--muted);display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.nw-m b{color:var(--accent);font-weight:600}
.nw-empty{padding:40px 24px;text-align:center;color:var(--muted)}
.nw-skel{height:76px;margin:12px 14px;border-radius:14px;background:linear-gradient(90deg,var(--tint),var(--soft),var(--tint));background-size:200% 100%;animation:nwSk 1.2s infinite}
@keyframes nwSk{to{background-position:-200% 0}}
.nw-art{padding:0 0 24px;overflow-y:auto}
.nw-art .im{height:220px;background:var(--soft) center/cover no-repeat}
.nw-art h2{margin:14px 16px 6px;font-size:21px;line-height:1.3}
.nw-art p{margin:8px 16px;line-height:1.6;color:var(--text)}
.nw-art .acts{display:flex;gap:10px;padding:12px 16px;flex-wrap:wrap}
.nw-bm svg{fill:none}.nw-bm.on svg{fill:var(--accent);color:var(--accent)}
`,"nw-css");
/* ---- fetching ---- */
const abortable=(p,ms)=>new Promise((res,rej)=>{const to=setTimeout(()=>rej(new Error("timeout")),ms);p.then(v=>{clearTimeout(to);res(v)},e=>{clearTimeout(to);rej(e)})});
const strip=html=>{try{const d=new DOMParser().parseFromString(String(html||""),"text/html");return (d.body.textContent||"").replace(/\s+/g," ").trim()}catch(e){return ""}};
const safeUrl=u=>{try{const x=new URL(String(u).trim(),location.href);if(x.protocol==="http:")x.protocol="https:";return x.protocol==="https:"?x.href:""}catch(e){return ""}};
function firstImg(html){try{const d=new DOMParser().parseFromString(String(html||""),"text/html");const i=d.querySelector("img");return i?i.getAttribute("src")||"":""}catch(e){return ""}}
function parseXML(text){
  const doc=new DOMParser().parseFromString(text,"text/xml");
  if(doc.querySelector("parsererror"))throw new Error("bad xml");
  const out=[];const nodes=[...doc.getElementsByTagName("item")].concat([...doc.getElementsByTagName("entry")]);
  const tx=(n,tag)=>{const e=n.getElementsByTagName(tag)[0];return e?e.textContent:""};
  const ns=(n,tag)=>{const e=n.getElementsByTagNameNS("*",tag)[0];return e};
  for(const n of nodes){
    let link=tx(n,"link");if(!link){const l=n.getElementsByTagName("link")[0];link=l&&l.getAttribute("href")||""}
    const desc=tx(n,"description")||tx(n,"summary")||(ns(n,"encoded")||{}).textContent||tx(n,"content");
    let img="";const th=ns(n,"thumbnail")||ns(n,"content");if(th&&th.getAttribute("url"))img=th.getAttribute("url");
    if(!img){const en=n.getElementsByTagName("enclosure")[0];if(en&&/image/.test(en.getAttribute("type")||"image"))img=en.getAttribute("url")||""}
    if(!img)img=firstImg(desc);
    const d=tx(n,"pubDate")||tx(n,"published")||tx(n,"updated")||(ns(n,"date")||{}).textContent;
    out.push({title:strip(tx(n,"title")),link:safeUrl(link),desc:strip(desc).slice(0,400),img:safeUrl(img),ts:Date.parse(d)||0})}
  return out}
async function fetchFeed(url){
  const enc=encodeURIComponent(url);
  const tries=[
   async()=>{const r=await abortable(fetch(url,{cache:"no-store"}),8000);if(!r.ok)throw new Error("http "+r.status);return parseXML(await r.text())},
   async()=>{const r=await abortable(fetch("https://api.rss2json.com/v1/api.json?rss_url="+enc),9000);if(!r.ok)throw new Error("http "+r.status);const j=await r.json();if(j.status!=="ok")throw new Error("rss2json");
     return j.items.map(i=>({title:strip(i.title),link:safeUrl(i.link),desc:strip(i.description||i.content).slice(0,400),img:safeUrl(i.thumbnail||(i.enclosure&&i.enclosure.link)||firstImg(i.description)),ts:Date.parse((i.pubDate||"").replace(" ","T")+"Z")||Date.parse(i.pubDate)||0}))},
   async()=>{const r=await abortable(fetch("https://api.allorigins.win/raw?url="+enc),10000);if(!r.ok)throw new Error("http "+r.status);return parseXML(await r.text())}];
  let last;for(const f of tries){try{const items=await f();if(items.length)return items}catch(e){last=e}}
  throw last||new Error("no data")}
const guess=it=>{const s=it.title+" "+it.desc;const c=new Set();for(const k in KW)if(KW[k].test(s))c.add(k);return c};
async function loadLang(lang){
  const srcs=SRC[lang]||SRC.en;let ok=0;const all=[];
  await Promise.all(srcs.map(async([name,url,cat])=>{
    try{const items=await fetchFeed(url);ok++;items.slice(0,25).forEach(i=>{if(!i.title||!i.link)return;i.src=name;const c=guess(i);c.add(cat);i.cats=[...c];all.push(i)})}catch(e){}}));
  const seen=new Set(),out=[];
  all.sort((a,b)=>b.ts-a.ts).forEach(i=>{const k=i.link||i.title;const k2=i.title.toLowerCase().slice(0,60);if(seen.has(k)||seen.has(k2))return;seen.add(k);seen.add(k2);out.push(i)});
  return {items:out.slice(0,120),ok,total:srcs.length,ts:Date.now()}}
window.__news={parseXML,guess,loadLang,fetchFeed,SRC};
/* ---- ui ---- */
const ago=ts=>{if(!ts)return "";const m=Math.max(0,Math.round((Date.now()-ts)/60000));return m<1?t("nwNow"):m<60?t("nwMin",{n:m}):m<1440?t("nwHr",{n:Math.round(m/60)}):t("nwDay",{n:Math.round(m/1440)})};
const bmKey=i=>i.link;
function imEl(i){if(!i.img)return null;const d=document.createElement("div");d.className="im";const g=document.createElement("img");g.alt="";g.loading="lazy";g.decoding="async";g.referrerPolicy="no-referrer";g.onerror=()=>d.remove();g.onload=()=>{if(g.naturalWidth<40)d.remove()};g.src=i.img;d.append(g);return d}
function open(){
  let lang=LS.get("lang",TI.lang||"mr");if(!SRC[lang])lang="mr";
  let cat="top",data=null,loading=false,liveT=null,brkT=null,brkI=0,offline=false;
  const sc=TA.features.screen({id:"newsScreen",title:t("nwTitle"),sub:t("nwLangs")+": "+({mr:"मराठी",hi:"हिन्दी",en:"English"}[lang]),
   right:[h("button",{type:"button",class:"ib",id:"nwRefresh","aria-label":"refresh",onclick:()=>refresh(true)},icon("refresh",22))],
   onClose:()=>{clearInterval(liveT);clearInterval(brkT)}});
  const langBox=h("div",{class:"nw-langs",id:"nwLangs"},[["mr","मराठी"],["hi","हिन्दी"],["en","English"]].map(([k,n])=>h("button",{type:"button",id:"nwl_"+k,class:k===lang?"on":"",onclick:()=>{lang=k;LS.set("lang",k);{const sp=document.querySelector("#newsScreen .hd-tx p");if(sp)sp.textContent=t("nwLangs")+": "+({mr:"मराठी",hi:"हिन्दी",en:"English"}[k])}langBox.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.id==="nwl_"+k));load()}},n)));
  const tabs=h("div",{class:"fx-tabs",id:"nwTabs"});
  const status=h("div",{class:"nw-status",id:"nwStatus"});
  const scroll=h("div",{class:"fx-scroll",id:"nwList"});
  sc.body.append(langBox,tabs,status,scroll);
  const tabList=()=>[["live",t("nwLive")]].concat(CATS.map(c=>[c,t("nw"+c[0].toUpperCase()+c.slice(1))])).concat([["saved",t("nwSaved")]]);
  function drawTabs(){tabs.textContent="";tabList().forEach(([k,n])=>tabs.append(h("button",{type:"button",id:"nwt_"+k,class:"fx-tab"+(k===cat?" on":""),onclick:()=>{cat=k;drawTabs();draw();manageLive()}},k==="live"?h("span",{class:"nw-dot"}):null,n)))}
  const bms=()=>LS.get("bm",[]);
  const isBm=i=>bms().some(b=>bmKey(b)===bmKey(i));
  function toggleBm(i){let a=bms();if(isBm(i))a=a.filter(b=>bmKey(b)!==bmKey(i));else{a.unshift({title:i.title,link:i.link,desc:i.desc,img:i.img,ts:i.ts,src:i.src,cats:i.cats});toast(t("nwSaved1"))}LS.set("bm",a.slice(0,200))}
  function pick(){
    if(cat==="saved")return bms();
    if(!data)return [];
    if(cat==="live")return data.items.slice(0,40);
    if(cat==="top")return data.items;
    return data.items.filter(i=>i.cats.includes(cat))}
  function article(i){
    const a=TA.features.screen({id:"newsArt",title:i.src||t("nwTitle"),sub:ago(i.ts)});
    const bm=h("button",{type:"button",class:"btn ghost nw-bm"+(isBm(i)?" on":""),id:"nwArtSave",onclick:()=>{toggleBm(i);bm.classList.toggle("on",isBm(i));if(cat==="saved")draw()}},icon("bookmark",18)," ",t("nwSave"));
    a.body.append(h("div",{class:"nw-art"},imEl(i),h("h2",{text:i.title}),h("p",{text:i.desc||t("nwNoDesc")}),
      h("div",{class:"acts"},
        h("button",{type:"button",class:"btn",id:"nwArtOpen",onclick:()=>{window.open(i.link,"_blank","noopener")}},icon("external",18)," ",t("nwRead")),
        h("button",{type:"button",class:"btn ghost",id:"nwArtShare",onclick:()=>TA.shareText(i.title+"\n"+i.link,t("nwShare"))},icon("share",18)," ",t("nwShare")),bm)))}
  function card(i,hero){
    const bg=i.img?`background-image:url('${i.img.replace(/'/g,"%27")}')`:"";
    const meta=h("div",{class:"nw-m"},h("b",{text:i.src||""}),h("span",{text:ago(i.ts)}));
    if(hero)return h("button",{type:"button",class:"nw-hero","data-n":"hero",onclick:()=>article(i)},imEl(i),h("div",{class:"tx"},h("div",{class:"nw-t",style:"font-size:17px",text:i.title}),meta));
    return h("button",{type:"button",class:"nw-card",onclick:()=>article(i)},imEl(i),h("div",{class:"tx"},h("div",{class:"nw-t",text:i.title}),meta))}
  function draw(){
    scroll.textContent="";clearInterval(brkT);
    status.textContent="";status.classList.toggle("off",offline);
    if(loading&&!data){for(let k=0;k<6;k++)scroll.append(h("div",{class:"nw-skel"}));status.textContent=t("nwLoading");return}
    if(data){status.append(h("span",{text:offline?t("nwOffline"):t("nwUpdated",{t:ago(data.ts)})}),h("span",{text:t("nwSrcOk",{a:data.ok,b:data.total})}))}
    const items=pick();
    if(!items.length){scroll.append(h("div",{class:"nw-empty",id:"nwEmpty",text:cat==="saved"?t("nwNoSaved"):t("nwNone")}));return}
    if(cat==="live")scroll.append(h("p",{class:"nw-status",style:"padding:6px 16px",text:t("nwLiveNote")}));
    if(cat==="top"&&data){
      const brk=data.items.filter(i=>i.ts&&(Date.now()-i.ts<90*60000||BREAK.test(i.title))).slice(0,4);
      if(brk.length){const em=h("em",{text:t("nwBreaking")}),tx=h("span",{id:"nwBrkTx"}),box=h("button",{type:"button",class:"nw-brk",id:"nwBrk"},em,tx);
        const show=()=>{const i=brk[brkI%brk.length];tx.textContent=i.title;box.onclick=()=>article(i)};show();
        brkT=setInterval(()=>{brkI++;show()},4500);scroll.append(box)}}
    items.forEach((i,k)=>scroll.append(card(i,cat==="top"&&k===0&&!!i.img)));
    scroll.append(h("div",{style:"height:24px"}))}
  async function load(force){
    const cached=LS.get("c."+lang,null);
    if(cached){data=cached;offline=false;draw()}else{data=null}
    const stale=!cached||Date.now()-cached.ts>8*60000;
    if(force||stale)await refresh(false)}
  async function refresh(manual){
    if(loading)return;loading=true;if(!data)draw();
    const L=lang;let r=null;
    try{r=await loadLang(L)}catch(e){}
    loading=false;if(L!==lang)return;
    if(r&&r.items.length){data=r;offline=false;LS.set("c."+L,r)}
    else{const c=LS.get("c."+L,null);if(c){data=c;offline=true}else data={items:[],ok:0,total:(SRC[L]||[]).length,ts:Date.now()};offline=true}
    draw();if(manual&&offline)toast(t("nwOffline"))}
  function manageLive(){clearInterval(liveT);if(cat==="live")liveT=setInterval(()=>refresh(false),60000)}
  drawTabs();load();
  window.__newsCtx={state:()=>({lang,cat,data}),setCat:c=>{cat=c;drawTabs();draw()},load:()=>load(true)};
}
TA.features.register({id:"news",icon:"news",titleKey:"fx_news",descKey:"fx_newsD",color:"#E11D48",open});
})();

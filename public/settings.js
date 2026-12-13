/* Titvi Settings: app lock (PIN + fingerprint), privacy & security, themes, wallpaper, language,
   notifications, storage & data, help, about. Plain script: window.TitviSettings.init({shell,ctx}). */
(function(){
"use strict";
const KEY="titvi.settings.v1";
const {h,icon}=TU;
const clone=o=>JSON.parse(JSON.stringify(o));
const DEF={lock:{on:false,bio:false,timeout:60,pinLen:4,hash:"",salt:"",credId:"",fails:0,until:0},
  theme:{preset:"purple",custom:"#6D3FD6",mode:"light"},
  wallpaper:{global:{type:"none",id:"",dim:0},chats:{}},
  privacy:{hidePreview:false,locked:[]},
  prefs:{sound:true,vibrate:true,inapp:true,dnd:false,groupSound:true,callRing:true,hidePreviewNotif:false,dataSaver:false,muted:[],pinned:[]}};
const PRESETS=[["purple","#6D3FD6"],["blue","#2F6FED"],["green","#1F9D63"],["black","#111114"]];
const MORE=[["lavender","#8E7CC3"],["orchid","#B5389E"],["indigo","#3F51B5"],["teal","#0E7C86"],["lapwing","#B8352A"],["amber","#B7791F"],["forest","#2E7D4F"]];
const ALLP=PRESETS.concat(MORE);
const WP=[["lav","#EDE7FA"],["mist","#E6EEF5"],["mint","#E3F3EA"],["sand","#F4ECDD"],["ink","#1B1730"],
  ["dusk","linear-gradient(160deg,#6D3FD6,#2B1B5E)"],["rose","linear-gradient(160deg,#F7C7E4,#B58AF0)"],["sky","linear-gradient(160deg,#BFE3FF,#8E7CC3)"]];
const hex2=c=>{c=String(c).replace("#","");if(c.length===3)c=c.split("").map(x=>x+x).join("");const n=parseInt(c,16);return [(n>>16)&255,(n>>8)&255,n&255]};
const rgb2=a=>"#"+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");
const mix=(a,b,t)=>{const A=hex2(a),B=hex2(b);return rgb2(A.map((v,i)=>v*(1-t)+B[i]*t))};
const lum=c=>{const [r,g,b]=hex2(c).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const inkFor=c=>lum(c)>0.42?"#1B1230":"#FFFFFF";
const validHex=v=>/^#?[0-9a-fA-F]{6}$/.test(v||"");
const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const store=k=>{try{return localStorage.getItem(k)}catch(e){return null}};

function init(opt){
  const shell=opt.shell,ctx=opt.ctx;
  const T=(k,v)=>ctx.t(k,v),toast=m=>ctx.toast(m);
  let S;
  try{S=JSON.parse(store(KEY)||"{}");for(const k of Object.keys(DEF))S[k]=Object.assign(clone(DEF[k]),S[k]||{})}catch(e){S=clone(DEF)}
  if(!store(KEY)){const old=store("titvi.theme");if(old==="dark"||old==="light"||old==="system")S.theme.mode=old}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}};
  const unlocked=new Set();
  const pages=[];

  /* ---------- prefs ---------- */
  const pref=k=>S.prefs[k]!==undefined?S.prefs[k]:DEF.prefs[k];
  const setPref=(k,v)=>{S.prefs[k]=v;save()};
  const togglePref=(k,id)=>{const a=S.prefs[k]||[],i=a.indexOf(id);if(i<0)a.push(id);else a.splice(i,1);S.prefs[k]=a;save();return i<0};

  /* ---------- theme ---------- */
  const mql=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;
  const isBlack=()=>S.theme.preset==="black";
  const isDark=()=>isBlack()||S.theme.mode==="dark"||(S.theme.mode==="system"&&!!mql&&mql.matches);
  function accentHex(){const p=ALLP.find(x=>x[0]===S.theme.preset);if(p&&p[0]!=="black")return p[1];return validHex(S.theme.custom)&&S.theme.preset==="custom"?"#"+S.theme.custom.replace("#",""):(p&&p[0]==="black"?"#A78BFA":"#6D3FD6")}
  function applyTheme(){
    const a=accentHex(),dark=isDark(),black=isBlack(),r=document.documentElement.style;
    let acc,g1,g2,bg,surf,text,muted,line,soft,inb;
    if(black){acc="#A78BFA";g1="#7C4DDB";g2="#4B2A9E";bg="#000000";surf="#0F0F12";text="#F3F2F7";muted="#9C98AB";line="#25232D";soft="#1C1A26";inb="#1C1B22"}
    else if(dark){acc=mix(a,"#FFFFFF",.28);g1=mix(a,"#FFFFFF",.02);g2=mix(a,"#000000",.4);bg=mix("#121016",a,.06);surf=mix("#1B1920",a,.08);text="#F1EEFA";muted="#A49FB5";line=mix("#2A2733",a,.12);soft=mix("#1B1920",a,.28);inb=mix("#24212C",a,.1)}
    else{acc=a;g1=mix(a,"#FFFFFF",.06);g2=mix(a,"#1A0A50",.38);bg="#FFFFFF";surf="#FFFFFF";text="#1B1230";muted="#6F6885";line=mix("#FFFFFF",a,.14);soft=mix("#FFFFFF",a,.1);inb="#FFFFFF"}
    const set=(k,v)=>r.setProperty(k,v);
    set("--accent",acc);set("--accent-ink",inkFor(acc));set("--g1",g1);set("--g2",g2);set("--grad","linear-gradient(135deg,"+g1+","+g2+")");
    set("--out-ink",lum(g1)>.5?"#1B1230":"#FFFFFF");
    set("--bg",bg);set("--surface",surf);set("--text",text);set("--muted",muted);set("--line",line);set("--soft",soft);set("--in",inb);
    set("--wp",dark?mix(bg,acc,.1):mix("#FFFFFF",a,.1));set("--doodle",dark?"%23ffffff":"%237C5CD6");
    set("--tint",dark?mix(bg,acc,.14):mix("#FFFFFF",a,.07));
    document.documentElement.dataset.dark=dark?"1":"0";
    const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=bg;
    try{window.TitviStudioApply&&window.TitviStudioApply()}catch(e){console.error(e)}
  }
  window.TitviBaseTheme=()=>applyTheme();
  try{mql&&mql.addEventListener("change",()=>{if(S.theme.mode==="system")applyTheme()})}catch(e){}
  applyTheme();

  /* ---------- wallpaper ---------- */
  const imgCache={};
  const imgKey=s=>"titvi.wpimg."+s;
  function getImg(scope){if(imgCache[scope]!==undefined)return imgCache[scope];return imgCache[scope]=store(imgKey(scope))}
  function setImg(scope,data){try{if(data)localStorage.setItem(imgKey(scope),data);else localStorage.removeItem(imgKey(scope))}catch(e){return false}imgCache[scope]=data||null;return true}
  const specFor=id=>(id&&S.wallpaper.chats[id])||S.wallpaper.global;
  function paintBox(el,spec,scope){
    const dim=Math.max(0,Math.min(.7,(spec.dim||0)/100));
    const layer=dim?"linear-gradient(rgba(0,0,0,"+dim+"),rgba(0,0,0,"+dim+"))":"";
    let main="";
    if(spec.type==="preset"){const p=WP.find(x=>x[0]===spec.id);if(p)main=p[1]}
    else if(spec.type==="image"){const d=getImg(scope);if(d)main="url("+d+")"}
    el.classList.toggle("wp-doodle",!main);
    if(!main){el.style.backgroundImage=layer||"";el.style.backgroundColor="";el.style.backgroundSize="";el.style.backgroundPosition="";return}
    const solid=/^#/.test(main);
    el.style.backgroundImage=[layer,solid?"":main].filter(Boolean).join(",")||"none";
    el.style.backgroundColor=solid?main:"";el.style.backgroundSize="cover";el.style.backgroundPosition="center";el.style.backgroundRepeat="no-repeat"}
  function applyWallpaper(chatId,el){if(!el)return;const own=chatId&&S.wallpaper.chats[chatId];paintBox(el,specFor(chatId),own?chatId:"global")}
  function wpPicker(scope,onChange){
    const isChat=scope!=="global";
    const cur=()=>isChat?(S.wallpaper.chats[scope]||null):S.wallpaper.global;
    const root=h("div",{class:"s-wp"});
    const render=()=>{
      root.textContent="";const spec=cur();
      const eff=spec||S.wallpaper.global,effScope=spec?scope:"global";
      const prev=h("div",{class:"s-wpprev"},h("div",{class:"bubble in",style:"align-self:flex-start;max-width:70%"},T("sampleIn")),h("div",{class:"bubble out",style:"align-self:flex-end;max-width:70%"},T("sampleOut")));
      paintBox(prev,eff,effScope);root.append(prev);
      const sw=h("div",{class:"s-swgrid"});
      const mk=(css,label,active,fn)=>{const b=h("button",{type:"button",class:"s-sw"+(active?" on":""),"aria-label":label,"aria-pressed":String(!!active),onclick:fn});if(css)b.style.background=css;else b.classList.add("def");return b};
      if(isChat)sw.append(mk("",T("wpUseAll"),!spec,()=>{delete S.wallpaper.chats[scope];setImg(scope,null);commit()}));
      sw.append(mk("",T("wpDefault"),spec&&spec.type==="none"||(!isChat&&spec.type==="none"),()=>set({type:"none",id:"",dim:0})));
      for(const [id,css] of WP)sw.append(mk(css,id,spec&&spec.type==="preset"&&spec.id===id,()=>set({type:"preset",id,dim:(spec&&spec.dim)||0})));
      root.append(h("div",{class:"s-sub"},T("wpColors")),sw);
      const gal=h("button",{type:"button",class:"btn ghost s-btn",id:"wpGallery_"+scope,onclick:async()=>{
        const f=await TU.pickFile("image/*");if(!f)return;
        let data;try{data=await TU.imageToData(f,1280,.72)}catch(e){toast(T("wpBad"));return}
        if(!setImg(isChat?scope:"global",data)){toast(T("wpFull"));return}
        set({type:"image",id:"",dim:(spec&&spec.dim)||0})}},icon("image",18)," ",T("wpGallery"));
      root.append(gal);
      if(spec&&spec.type!=="none"){
        const sl=h("input",{type:"range",min:"0",max:"60",value:String(spec.dim||0),id:"wpDim_"+scope,"aria-label":T("wpDim")});
        sl.addEventListener("input",()=>{const s=cur();if(!s)return;s.dim=+sl.value;paintBox(prev,s,scope);ctx.applyWallpaperNow&&ctx.applyWallpaperNow()});
        sl.addEventListener("change",()=>save());
        root.append(h("label",{class:"s-slider",for:"wpDim_"+scope},h("span",null,T("wpDim")),sl));
        root.append(h("button",{type:"button",class:"btn ghost s-btn",id:"wpRemove_"+scope,onclick:()=>{if(isChat)delete S.wallpaper.chats[scope];else S.wallpaper.global={type:"none",id:"",dim:0};setImg(scope,null);commit()}},T("wpRemove")))}
    };
    const set=spec=>{if(isChat)S.wallpaper.chats[scope]=spec;else S.wallpaper.global=spec;commit()};
    const commit=()=>{save();ctx.applyWallpaperNow&&ctx.applyWallpaperNow();render();onChange&&onChange()};
    render();return root}

  /* ---------- PIN + biometrics ---------- */
  const hasPin=()=>!!S.lock.hash;
  async function derive(pin,saltB64){
    const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(pin),"PBKDF2",false,["deriveBits"]);
    return b64(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:unb64(saltB64),iterations:150000},key,256))}
  const cryptoOK=()=>!!(window.crypto&&crypto.subtle);
  async function storePin(pin){const salt=b64(crypto.getRandomValues(new Uint8Array(16)));S.lock.salt=salt;S.lock.hash=await derive(pin,salt);S.lock.pinLen=pin.length;S.lock.fails=0;S.lock.until=0;save()}
  const waitLeft=()=>Math.max(0,Math.ceil((S.lock.until-Date.now())/1000));
  async function checkPin(pin){
    if(waitLeft()>0)return "wait";
    const ok=(await derive(pin,S.lock.salt))===S.lock.hash;
    if(ok){S.lock.fails=0;S.lock.until=0;save();return true}
    S.lock.fails++;if(S.lock.fails%5===0)S.lock.until=Date.now()+Math.min(30*Math.pow(2,S.lock.fails/5-1),3600)*1000;save();return false}
  const NB=opt.nativeBio||window.TitviNativeBio||null;
  const bio={
    async available(){try{
      if(NB){const r=await NB.checkBiometry();return !!(r&&r.strongBiometryIsAvailable)}
      if(window.PublicKeyCredential&&PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable)return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    }catch(e){}return false},
    async auth(reason){try{
      if(NB){await NB.authenticate({reason,cancelTitle:T("cancel"),allowDeviceCredential:false,androidTitle:"Titvi",androidSubtitle:reason,androidConfirmationRequired:false,androidBiometryStrength:(window.TitviBioStrong!==undefined?window.TitviBioStrong:1)});return true}
      if(S.lock.credId){const r=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:"public-key",id:unb64(S.lock.credId)}],userVerification:"required",timeout:60000}});return !!r}
    }catch(e){}return false},
    async enroll(reason){try{
      if(NB)return await this.auth(reason);
      const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:"Titvi"},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:"titvi",displayName:"Titvi"},
        pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"discouraged"},timeout:60000}});
      if(!c)return false;S.lock.credId=b64(c.rawId);save();return true}catch(e){}return false}};
  const bioUsable=()=>S.lock.bio&&(NB||S.lock.credId);

  function askPin(o){
    return new Promise(resolve=>{
      const len=o.len||4;let val="",busy=false,timer=null;
      const dots=h("div",{class:"s-dots",role:"img","aria-label":"PIN"});
      const err=h("div",{class:"s-err",role:"alert"});
      const upd=()=>{dots.textContent="";for(let i=0;i<len;i++)dots.append(h("i",{class:i<val.length?"f":""}))};
      const done=v=>{clearInterval(timer);document.removeEventListener("keydown",onkey,true);ov.classList.add("out");setTimeout(()=>ov.remove(),160);resolve(v)};
      async function submit(){
        busy=true;
        if(o.verify){const r=await o.verify(val);
          if(r===true){busy=false;return done(val)}
          val="";upd();ov.classList.remove("shake");void ov.offsetWidth;ov.classList.add("shake");
          if(r==="wait"||waitLeft()>0)startWait();else err.textContent=T("wrong");busy=false;return}
        busy=false;done(val)}
      function startWait(){clearInterval(timer);const tick=()=>{const s=waitLeft();if(s<=0){clearInterval(timer);err.textContent="";return}err.textContent=T("tooMany",{s})};tick();timer=setInterval(tick,500)}
      const press=d=>{if(busy||(o.verify&&waitLeft()>0))return;err.textContent="";if(val.length<len){val+=d;upd();if(val.length===len)submit()}};
      const back=()=>{if(busy)return;val=val.slice(0,-1);upd()};
      function onkey(e){if(/^\d$/.test(e.key)){press(e.key);e.preventDefault();e.stopPropagation()}else if(e.key==="Backspace"){back();e.stopPropagation()}else if(e.key==="Escape"&&o.cancelable){done(null);e.stopPropagation()}}
      const pad=h("div",{class:"s-pad"});
      for(const d of ["1","2","3","4","5","6","7","8","9"])pad.append(h("button",{type:"button",class:"s-key","data-k":d,onclick:()=>press(d)},d));
      const bioBtn=o.bio?h("button",{type:"button",class:"s-key ico",id:"pinBio","aria-label":T("useBioBtn"),onclick:async()=>{if(busy)return;busy=true;const ok=await bio.auth(o.bioReason||T("bioPrompt"));busy=false;if(ok)done("bio");else err.textContent=T("bioFail")}},icon("finger",26)):h("span");
      pad.append(bioBtn,h("button",{type:"button",class:"s-key","data-k":"0",onclick:()=>press("0")},"0"),h("button",{type:"button",class:"s-key ico","aria-label":"backspace",onclick:back},icon("del",24)));
      const ov=h("section",{class:"s-pin",role:"dialog","aria-modal":"true"},
        h("div",{class:"s-pinbox"},h("div",{class:"s-pinlogo"},icon("lock",30)),h("h2",{text:o.title}),o.sub?h("p",{text:o.sub}):null,dots,err,pad,
          o.cancelable?h("button",{type:"button",class:"s-link",id:"pinCancel",onclick:()=>done(null)},T("cancel")):null));
      shell.append(ov);upd();document.addEventListener("keydown",onkey,true);
      if(o.verify&&waitLeft()>0)startWait();
      if(o.bio&&!(o.verify&&waitLeft()>0))setTimeout(()=>{if(ov.isConnected&&!busy)bioBtn.click()},350)})}
  async function verifyFlow(title,sub,cancelable=true){
    if(!hasPin())return true;
    const r=await askPin({title,sub,len:S.lock.pinLen,cancelable,verify:checkPin,bio:bioUsable(),bioReason:title});
    return r!==null}
  async function setupPin(){
    if(!cryptoOK()){toast(T("noCrypto"));return false}
    const pick=await new Promise(res=>{
      const mk=n=>h("button",{type:"button",class:"s-seg",id:"pinLen"+n,onclick:()=>{ov.remove();res(n)}},n+" "+T("digits"));
      const ov=h("section",{class:"s-pin",role:"dialog","aria-modal":"true"},h("div",{class:"s-pinbox"},h("div",{class:"s-pinlogo"},icon("lock",30)),h("h2",{text:T("setPin")}),h("p",{text:T("pinLen")}),
        h("div",{class:"s-segs"},mk(4),mk(6)),h("p",{class:"s-warn",text:T("pinWarn")}),h("button",{type:"button",class:"s-link",onclick:()=>{ov.remove();res(0)}},T("cancel"))));
      shell.append(ov)});
    if(!pick)return false;const len=pick;
    for(;;){
      const a=await askPin({title:T("setPin"),sub:T("enterPin"),len,cancelable:true});if(a===null)return false;
      const b=await askPin({title:T("confirmPin"),len,cancelable:true});if(b===null)return false;
      if(a===b){await storePin(a);toast(T("pinSaved"));return true}
      toast(T("mismatch"))}}

  /* ---------- app lock ---------- */
  let hiddenAt=0,locking=false;
  const cover=h("div",{class:"s-cover",hidden:true},h("div",{class:"s-pinlogo"},icon("lock",30)));
  shell.append(cover);
  async function lockApp(){
    if(locking||!S.lock.on||!hasPin())return;locking=true;unlocked.clear();ctx.onLocked&&ctx.onLocked();
    const p=askPin({title:T("unlockTitle"),len:S.lock.pinLen,cancelable:false,verify:checkPin,bio:bioUsable(),bioReason:T("bioPrompt")});
    cover.hidden=true;await p;locking=false}
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){hiddenAt=Date.now();if(S.lock.on)cover.hidden=false;return}
    cover.hidden=true;if(!hiddenAt)return;
    const away=Date.now()-hiddenAt;hiddenAt=0;
    if(away>=S.lock.timeout*1000){
      if(S.lock.on)lockApp();
      for(const id of [...unlocked]){unlocked.delete(id);ctx.leaveChat(id)}}});
  if(S.lock.on&&hasPin()){cover.hidden=false;setTimeout(lockApp,0)}
  async function toggleLock(){
    if(S.lock.on){if(!(await verifyFlow(T("turnOff"),null)))return;S.lock.on=false;maybeClearPin();save();redraw();return}
    if(!hasPin()&&!(await setupPin()))return;S.lock.on=true;save();redraw()}

  /* ---------- privacy lock ---------- */
  const isLocked=id=>S.privacy.locked.includes(id);
  async function unlockChat(id){
    if(!isLocked(id)||unlocked.has(id))return true;
    const ok=await verifyFlow(T("unlockChat"),ctx.chatTitle(id));
    if(ok)unlocked.add(id);return ok}
  async function setChatLocked(id,on){
    if(on){if(!hasPin()&&!(await setupPin()))return false;if(!isLocked(id))S.privacy.locked.push(id);unlocked.add(id);save();ctx.refreshList();redraw();return true}
    if(!(await verifyFlow(T("removeLock"),ctx.chatTitle(id))))return false;
    S.privacy.locked=S.privacy.locked.filter(x=>x!==id);unlocked.delete(id);maybeClearPin();save();ctx.refreshList();redraw();return true}
  function maybeClearPin(){if(!S.lock.on&&!S.privacy.locked.length){S.lock.hash="";S.lock.salt="";S.lock.bio=false;S.lock.credId="";S.lock.fails=0;S.lock.until=0}}
  const maskPreview=(id,text)=>(text&&(S.privacy.hidePreview||isLocked(id)))?"🔒 "+T(isLocked(id)?"hidden":"hiddenPrev"):text;

  /* ---------- UI helpers ---------- */
  const sw=(on,fn,label)=>h("button",{type:"button",class:"sw"+(on?" on":""),role:"switch","aria-checked":String(!!on),"aria-label":label||"",onclick:e=>{e.stopPropagation();fn(e)}},h("i"));
  const row=(ic,title,sub,right,fn,id)=>{if(!fn&&right&&right.classList&&right.classList.contains("sw"))fn=()=>right.click();return h(fn?"button":"div",{type:fn?"button":null,id:id||null,class:"s-row"+(fn?" tap":""),onclick:fn},
    h("span",{class:"s-ic"},icon(ic,20)),h("span",{class:"s-tx"},h("b",null,title),sub?h("small",null,sub):null),right||null)};
  const chev=()=>h("span",{class:"s-chev"},icon("chev",18));
  const card=(...k)=>h("div",{class:"s-card"},k);
  const group=(t,...k)=>[t?h("div",{class:"s-glabel"},t):null,card(...k)];
  const note=(txt,id)=>h("p",{class:"s-note",id:id||null},txt);
  const LANGS=[["mr","मराठी","Marathi"],["hi","हिन्दी","Hindi"],["en","English","English"]];
  const TIMEOUTS=[[0,"now"],[30,"s30"],[60,"m1"],[300,"m5"],[900,"m15"]];
  const langName=()=>(LANGS.find(x=>x[0]===ctx.getLang())||LANGS[2])[1];
  const presetName=()=>S.theme.preset==="custom"?T("custom"):T("p_"+S.theme.preset);
  const prefRow=(ic,k,title,sub,id)=>row(ic,title,sub,sw(pref(k),()=>{setPref(k,!pref(k));redraw()},title),null,id);

  /* ---------- pages ---------- */
  function homePage(){
    const F=id=>()=>{try{TA.features.open(id)}catch(e){toast(T("err"))}};
    return [
      h("button",{type:"button",class:"s-hero",id:"sHero",onclick:()=>open("about")},h("span",{class:"s-herologo"},TU.logo(52,{body:"#2A1458",eye:"#fff"})),
        h("span",{class:"s-tx"},h("b",null,"Titvi"),h("small",null,"v1.0.0"),h("small",null,T("tagline2"))),chev()),
      ...group(T("gAccount"),
        row("gear",T("accountSettings"),null,chev(),()=>open("account"),"sAccount")),
      ...group(null,
        row("shield",T("privacySecurity"),null,chev(),()=>open("privacy"),"sPrivacy")),
      ...group(T("gAppearance"),
        window.TitviStudio?row("palette",T("tsTitle"),null,h("i",{class:"s-dot",style:"background:"+accentHex()}),()=>window.TitviStudio.open(),"sThemeStudio"):row("palette",T("themes"),null,h("i",{class:"s-dot",style:"background:"+accentHex()}),()=>open("theme"),"sTheme"),
        row("image",T("wallpaper"),null,chev(),()=>open("wallpaper"),"sWallpaper"),
        row("globe",T("changeLanguage"),null,h("span",{class:"s-val",id:"sLangVal"},langName(),icon("down",16)),langMenu,"sLanguage")),
      ...group(null,
        row("bell",T("notifSettings"),null,chev(),()=>open("notifications"),"sNotif")),
      ...group(null,
        row("phone",T("cl_setT"),null,chev(),()=>TA.callSettings(),"sCallSet")),
      ...group(null,
        row("db",T("storageData"),null,chev(),()=>open("storage"),"sStorage"),
        TA.features.list().some(f=>f.id==="cloudmsg")?row("cloud",T("cmsTitle"),null,chev(),F("cloudmsg"),"sCloud"):null),
      ...group(T("gOthers"),
        row("info",T("aboutUs"),null,chev(),()=>open("about"),"sAbout"),
        row("help",T("helpSupport"),null,chev(),()=>open("help"),"sHelp"),
        S.lock.on?row("timer",T("lockNow"),null,null,()=>lockApp(),"sLockNow"):null)]}
  function langMenu(){
    TU.actionSheet(T("changeLanguage"),LANGS.map(([id,name,en])=>({icon:ctx.getLang()===id?"check":"globe",label:name,sub:en,fn:()=>ctx.setLang(id)})))}
  function accountPage(){
    const a=ctx.account(),p=ctx.profile();
    return [
      h("div",{class:"s-prof"},h("div",{class:"s-profav"},TU.avatar({name:p.name,photo:p.photo,id:p.id,size:64})),h("div",{class:"s-tx"},h("b",null,p.name||a.name),h("small",null,p.sub||""))),
      ...group(null,
        row("user",T("myProfile"),T("editProfile"),chev(),()=>ctx.openProfile(),"aProfile"),
        row("mail",T("email"),a.email||"—",null,null),
        row("phone",T("phone"),a.phone||"—",null,null),
        row("globe",T("language"),langName(),chev(),()=>open("language"),"aLanguage"),
        ctx.backend().kind==="firebase"?row("key",T("changePassword"),T("changePasswordSub"),chev(),async()=>{toast(await ctx.changePassword()?T("aResetSent"):T("err"))},"aPass"):null),
      ctx.canLogout()?h("button",{type:"button",class:"btn lg dangerline",id:"aLogout",onclick:()=>ctx.logout()},icon("logout",20)," ",T("logout")):null,
      ctx.canDeleteAccount&&ctx.canDeleteAccount()?h("button",{type:"button",class:"btn lg dangerline",id:"aDelete",onclick:()=>ctx.deleteAccount()},icon("trash",20)," ",T("delAcc")):null]}
  function lockPage(){
    const out=[];
    const bsw=sw(!!S.lock.bio,async()=>{
      if(S.lock.bio){S.lock.bio=false;S.lock.credId="";save();return redraw()}
      if(!hasPin()){toast(T("bioNeedPin"));return}
      if(!(await bio.available())){toast(T("bioNA"));return}
      if(await bio.enroll(T("bioPrompt"))){S.lock.bio=true;save();redraw()}else toast(T("bioFail"))},T("useBio"));
    out.push(...group(null,row("lock",T("lockEnable"),T("lockEnableSub"),sw(S.lock.on,toggleLock,T("lockEnable")),null,"lkEnable"),row("finger",T("useBio"),T("bioSub"),bsw,null,"lkBio")));
    const na=note("","bioNote");out.push(na);bio.available().then(a=>{na.textContent=a?"":T("bioNA")});
    if(S.lock.on)out.push(...group(T("autoLock"),note(T("autoLockSub")),
      h("div",{class:"s-chips"},TIMEOUTS.map(([s,k])=>h("button",{type:"button",class:"s-chip"+(S.lock.timeout===s?" on":""),"aria-pressed":String(S.lock.timeout===s),onclick:()=>{S.lock.timeout=s;save();redraw()}},T(k))))));
    if(hasPin())out.push(...group(null,row("key",T("changePin"),null,chev(),async()=>{if(!(await verifyFlow(T("currentPin"),null)))return;await setupPin();redraw()},"lkChange")));
    out.push(note(T("lockNote")));return out}
  function privacyPage(){
    const f=ctx.flags();
    const out=[...group(T("gSecurity"),
      row("lock",T("appLock"),S.lock.on?T("on"):T("off"),chev(),()=>open("lock"),"pvLock"),
      TA.features.list().some(f=>f.id==="safe")?row("shield",T("sfTitle"),null,chev(),()=>TA.features.open("safe"),"pvSafe"):null,
      TA.features.list().some(f=>f.id==="hidden")?row("eyeoff",T("sfHidden"),null,chev(),()=>TA.features.open("hidden"),"pvHidden"):null,
      row("eye",T("hidePrev"),T("hidePrevSub"),sw(S.privacy.hidePreview,()=>{S.privacy.hidePreview=!S.privacy.hidePreview;save();ctx.refreshList();redraw()},T("hidePrev")))),
      ...group(T("gWhoSees"),
        row("eye",T("lastSeenShow"),T("lastSeenShowSub"),sw(!f.hideSeen,async()=>{await ctx.setFlag("hideSeen",!f.hideSeen);redraw()},T("lastSeenShow")),null,"pvSeen"),
        row("user",T("photoShow"),T("photoShowSub"),sw(!f.hidePhoto,async()=>{await ctx.setFlag("hidePhoto",!f.hidePhoto);redraw()},T("photoShow")),null,"pvPhoto"),
        row("checks",T("receipts"),T("receiptsSub"),sw(!f.noReceipts,async()=>{await ctx.setFlag("noReceipts",!f.noReceipts);redraw()},T("receipts")),null,"pvReceipts"))];
    out.push(h("div",{class:"s-glabel"},T("lockedChats")));
    if(!S.privacy.locked.length)out.push(card(note(T("noLocked"))));
    else out.push(card(...S.privacy.locked.map(id=>row("lock",ctx.chatTitle(id)||T("chat"),T("lockedSub"),h("button",{type:"button",class:"s-link",onclick:e=>{e.stopPropagation();setChatLocked(id,false)}},T("removeLock")),null))));
    out.push(h("div",{class:"s-glabel"},T("blockedList")));
    const bl=ctx.blocked();
    if(!bl.length)out.push(card(note(T("noBlocked"))));
    else out.push(card(...bl.map(b=>h("div",{class:"s-row"},h("span",{class:"s-ic"},TU.avatar({name:b.name,photo:b.photo,id:b.id,size:36})),h("span",{class:"s-tx"},h("b",null,b.name)),
      h("button",{type:"button",class:"s-link","data-unblock":b.id,onclick:async()=>{await ctx.unblock(b.id);redraw()}},T("unblock"))))));
    out.push(note(T("privNote")));return out}
  const studioOff=()=>{try{window.TitviStudioOff&&window.TitviStudioOff()}catch(e){}};
  function themePage(){
    const mode=S.theme.mode,black=isBlack();
    const pv=h("div",{class:"s-themeprev"},h("div",{class:"s-pvbar"},h("b",null,"Titvi")),h("div",{class:"s-pvbody"},h("span",{class:"s-pvin"},T("sampleIn")),h("span",{class:"s-pvout"},T("sampleOut"))),h("div",{class:"s-pvfab"},"+"));
    const pick=id=>{S.theme.preset=id;studioOff();save();applyTheme();redraw()};
    const sq=(id,c)=>h("button",{type:"button",class:"s-preset"+(S.theme.preset===id?" on":""),id:"th_"+id,"aria-pressed":String(S.theme.preset===id),onclick:()=>pick(id)},
      h("i",{style:"background:"+(id==="black"?"#000;box-shadow:inset 0 0 0 2px #A78BFA":c)},S.theme.preset===id?icon("check",18):null),h("span",null,T("p_"+id)));
    const color=h("input",{type:"color",id:"customColor",value:accentHex(),"aria-label":T("custom")});
    const hexIn=h("input",{type:"text",id:"customHex",class:"field",maxlength:"7",value:accentHex().toUpperCase(),"aria-label":T("hex"),autocomplete:"off"});
    const setCustom=v=>{S.theme.preset="custom";S.theme.custom=v;studioOff();save();applyTheme();document.querySelectorAll(".s-preset").forEach(b=>{b.classList.remove("on");b.setAttribute("aria-pressed","false")})};
    color.addEventListener("input",()=>{hexIn.value=color.value.toUpperCase();setCustom(color.value)});
    hexIn.addEventListener("input",()=>{if(validHex(hexIn.value)){const v="#"+hexIn.value.replace("#","");color.value=v.toLowerCase();setCustom(v)}});
    return [pv,
      h("div",{class:"s-glabel"},T("presets")),card(h("div",{class:"s-presets"},PRESETS.map(([id,c])=>sq(id,c)))),
      h("div",{class:"s-glabel"},T("moreColors")),card(h("div",{class:"s-presets"},MORE.map(([id,c])=>sq(id,c)))),
      ...(black?[note(T("blackNote"))]:group(T("mode"),h("div",{class:"s-segs"},["light","dark","system"].map(m=>h("button",{type:"button",class:"s-seg"+(mode===m?" on":""),id:"mode_"+m,"aria-pressed":String(mode===m),onclick:()=>{S.theme.mode=m;studioOff();save();applyTheme();redraw()}},T(m)))))),
      h("div",{class:"s-glabel"},T("custom")),card(h("div",{class:"s-custom"},color,h("div",{class:"s-tx"},h("b",null,T("custom")),h("small",null,T("customSub"))),hexIn)),
      h("button",{type:"button",class:"btn ghost s-btn",id:"themeReset",onclick:()=>{S.theme.preset="purple";S.theme.mode="light";studioOff();save();applyTheme();redraw()}},T("resetTheme"))]}
  function wallpaperPage(){
    const n=Object.keys(S.wallpaper.chats).length;
    const out=[h("div",{class:"s-glabel"},T("wpAll")),card(wpPicker("global",()=>{})),note(T("wpCount",{n}))];
    if(n)out.push(h("button",{type:"button",class:"btn ghost s-btn",id:"wpResetAll",onclick:()=>{for(const id of Object.keys(S.wallpaper.chats))setImg(id,null);S.wallpaper.chats={};save();redraw()}},T("wpResetAll")));
    return out}
  function languagePage(){
    return [...group(null,...LANGS.map(([id,name,en])=>h("button",{type:"button",class:"s-row tap s-lang"+(ctx.getLang()===id?" on":""),id:"lang_"+id,"aria-pressed":String(ctx.getLang()===id),onclick:()=>ctx.setLang(id)},
      h("span",{class:"s-ic s-lg"},name.charAt(0)),h("span",{class:"s-tx"},h("b",null,name),h("small",null,en)),ctx.getLang()===id?h("span",{class:"s-chev ok"},icon("check",20)):null))),
      note(T("langNote"))]}
  function notifPage(){
    const muted=S.prefs.muted||[];
    return [...group(null,
      prefRow("volume","sound",T("nSound"),T("nSoundSub"),"nSound"),
      prefRow("phone","vibrate",T("nVibrate"),T("nVibrateSub"),"nVibrate"),
      prefRow("bell","inapp",T("nInapp"),T("nInappSub"),"nInapp"),
      prefRow("users","groupSound",T("nGroup"),T("nGroupSub"),"nGroup"),
      prefRow("phone","callRing",T("nCall"),T("nCallSub"),"nCall"),
      prefRow("eye","hidePreviewNotif",T("nHide"),T("nHideSub"),"nHide")),
      ...group(null,prefRow("belloff","dnd",T("nDnd"),T("nDndSub"),"nDnd")),
      ...group(T("nMuted"),muted.length?muted.map(id=>row("belloff",ctx.chatTitle(id)||T("chat"),null,h("button",{type:"button",class:"s-link",onclick:e=>{e.stopPropagation();togglePref("muted",id);ctx.refreshList();redraw()}},T("unmute")),null)):note(T("nNoMuted"))),
      h("button",{type:"button",class:"btn ghost s-btn",id:"nTest",onclick:()=>{if(pref("sound"))TU.sfx.msg();if(pref("vibrate"))TU.sfx.vibrate(80);toast(T("nTestMsg"))}},icon("bell",18)," ",T("nTest"))]}
  function wpBytes(){let n=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("titvi.wpimg."))n+=(localStorage.getItem(k)||"").length}}catch(e){}return n}
  function allBytes(){let n=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("titvi."))n+=k.length+(localStorage.getItem(k)||"").length}}catch(e){}return n}
  function storagePage(){
    const w=wpBytes(),all=allBytes(),db=ctx.dbBytes();
    const bar=n=>h("div",{class:"s-bar"},h("i",{style:"width:"+Math.max(2,Math.min(100,n/Math.max(1,all+db)*100))+"%"}));
    return [...group(T("sUsage"),
      h("div",{class:"s-row"},h("span",{class:"s-ic"},icon("db",20)),h("span",{class:"s-tx"},h("b",null,T("sTotal")),h("small",{id:"sTotalV"},TU.bytes(all+db)))),
      h("div",{class:"s-row"},h("span",{class:"s-ic"},icon("image",20)),h("span",{class:"s-tx"},h("b",null,T("sWall")),h("small",{id:"sWallV"},TU.bytes(w)),bar(w)))),
      ...group(T("sData"),prefRow("download","dataSaver",T("sSaver"),T("sSaverSub"),"sSaver")),
      ...group(T("sClean"),
        row("image",T("sClearWall"),T("sClearWallSub"),null,async()=>{
          if(!(await TU.confirm({title:T("sClearWall"),body:T("sClearWallSub"),ok:T("clear")})))return;
          for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith("titvi.wpimg."))localStorage.removeItem(k)}
          for(const k in imgCache)delete imgCache[k];S.wallpaper={global:{type:"none",id:"",dim:0},chats:{}};save();ctx.applyWallpaperNow&&ctx.applyWallpaperNow();toast(T("sCleared"));redraw()},"sClearWall"),
        row("status",T("sClearSeen"),T("sClearSeenSub"),null,()=>{ctx.statusSeenClear();toast(T("sCleared"));redraw()},"sClearSeen"),
        ctx.backend().kind==="local"?row("trash",T("sWipe"),T("sWipeSub"),null,async()=>{
          if(!(await TU.confirm({title:T("sWipe"),body:T("sWipeSub"),ok:T("clear"),danger:true})))return;ctx.wipeLocal();location.reload()},"sWipe"):null)]}
  const FAQ=[1,2,3,4,5,6,7];
  function helpPage(){
    const ta=h("textarea",{class:"field",id:"fbText",rows:"4",maxlength:"600",placeholder:T("fbPh"),"aria-label":T("fbTitle")});
    const send=h("button",{type:"button",class:"btn lg",id:"fbSend",onclick:async()=>{
      const v=ta.value.trim();if(!v){ta.focus();return}send.disabled=true;
      try{await ctx.feedback(v);ta.value="";toast(T("fbThanks"))}catch(e){toast(T("err"))}send.disabled=false}},icon("send",18)," ",T("fbSend"));
    return [...group(T("faq"),...FAQ.map(n=>{const d=h("details",{class:"s-faq"},h("summary",null,T("faq"+n+"q"),icon("down",16)),h("p",null,T("faq"+n+"a")));return d})),
      h("div",{class:"s-glabel"},T("fbTitle")),card(h("div",{class:"s-fb"},ta,send)),
      ...group(null,row("share",T("inviteTitle"),T("inviteSub"),chev(),()=>ctx.invite(),"hInvite"))]}
  function aboutPage(){
    return [h("div",{class:"s-about"},h("div",{class:"s-aboutlogo"},TU.logo(84,{body:"#2A1458",eye:"#fff"})),h("h2",null,"Titvi"),h("p",{class:"v"},"v1.0.0"),h("p",{class:"tg"},T("tagline2"))),
      ...group(null,h("div",{class:"s-row"},h("p",{class:"s-para"},T("aboutBody")))),
      ...group(T("aboutFeat"),...["f1","f2","f3","f4","f5"].map((k,i)=>row(["chat","status","phone","lock","palette"][i],T("about_"+k),null,null,null))),
      ...group(null,row("share",T("inviteTitle"),null,chev(),()=>ctx.invite(),"abInvite"),row("help",T("helpSupport"),null,chev(),()=>open("help"),"abHelp")),
      note(T("madeIn"))]}
  const PAGES={home:["settings",homePage],account:["accountSettings",accountPage],lock:["appLock",lockPage],privacy:["privacySecurity",privacyPage],theme:["themes",themePage],
    wallpaper:["wallpaper",wallpaperPage],language:["language",languagePage],notifications:["notifSettings",notifPage],storage:["storageData",storagePage],help:["helpSupport",helpPage],about:["aboutTitvi",aboutPage]};
  function open(name){
    const def=PAGES[name||"home"]||PAGES.home;name=PAGES[name]?name:"home";
    const body=h("div",{class:"body s-body"});let scr=null;
    const hd=TA.header({title:T(def[0]),backId:"sBack_"+name,onBack:()=>scr.close()});
    const rec={name,render(){hd.querySelector("h2").textContent=T(def[0]);const y=body.scrollTop;body.textContent="";body.append(...def[1]().flat(2).filter(Boolean));body.scrollTop=y}};
    scr=TA.pushScreen(h("section",{class:"sc s-page","data-page":name,id:"sPage_"+name},hd,body),{onClose:()=>{const i=pages.indexOf(rec);if(i>=0)pages.splice(i,1)}});
    pages.push(rec);rec.render();return scr}
  function redraw(){pages.forEach(p=>p.render())}
  function chatOptions(id){
    const wrap=h("div",{class:"s-copt"});
    const render=()=>{wrap.textContent="";wrap.append(card(row("lock",T("lockChat"),T("lockChatSub"),sw(isLocked(id),async()=>{await setChatLocked(id,!isLocked(id));render()},T("lockChat")),null,"coLock")),
      h("div",{class:"s-glabel"},T("wpThis")),card(wpPicker(id,()=>{})))};
    render();return TU.sheet({title:T("chatOpts"),body:wrap})}

  return {open,chatOptions,pref,setPref,togglePref,isChatLocked:isLocked,unlockChat,setChatLocked,relockChat:id=>unlocked.delete(id),applyWallpaper,wpPicker,maskPreview,
    lockNow:()=>lockApp(),langChanged(){redraw()},hidePreviews:()=>S.privacy.hidePreview,dataSaver:()=>!!S.prefs.dataSaver,applyTheme,redraw,_state:()=>S,_bio:bio};
}
window.TitviSettings={init};
})();

/* Titvi Games Zone: hub, game registry, modes (solo / vs computer / same phone / online room), results, best scores.
   A game module calls TA.games.register(def). def:
     {id, nameKey, descKey, icon, color, cat:"board"|"puzzle"|"arcade"|"offline",
      modes:["solo"|"bot"|"local"|"online"], minPlayers, maxPlayers, start(ctx)}
   ctx (given to start):
     mount     DOM element to render into (fills the screen below the header, position:relative, overflow hidden)
     mode      "solo" | "bot" | "local" | "online"
     players   [{id,name,bot:boolean}]  (solo: 1 player. bot: you + computer(s). local: all humans. online: room players)
     seat      my index in players (online: my seat; otherwise 0)
     room      online only: {state, push(obj), onState(fn(state,fromMe)), players, code, host}
               state objects must be plain JSON (no undefined, no nested arrays-of-arrays: Firestore! use objects or flat arrays)
     t(k,v), toast(msg), best() -> number|null, setBest(n, higherIsBetter=true) -> true if new record
     over({title,body,score,win:boolean}) shows the result card (Play again / Exit); score optional
     onExit(fn) register cleanup (timers, listeners, rAF) - called when screen closes
     exit()    close the game screen
     restart() start the same game again with same settings
   Everything works offline except mode "online". */
(function(){
"use strict";
const {h,icon,toast}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;
const REG=[];
const KEY="titvi.games.v1";
let store={};try{store=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
const G=TA.games={
  register(d){if(!REG.find(x=>x.id===d.id))REG.push(d)},list:()=>REG.slice(),get:id=>REG.find(x=>x.id===id),
  best:id=>(store.best&&store.best[id])??null,
  launch(id,mode,opts){TA.lazy("games").then(()=>{const d=G.get(id);if(d)start(d,mode,opts||{})})}
};
TU.addIcons({
 chess:'<path d="M8 20h8M9 20c0-3 .5-4 1.5-6M15 20c0-3-.5-4-1.5-6M10.5 14h3M12 4v3M10.5 5.5h3M9.5 9.5h5a2 2 0 01-1 3.5h-3a2 2 0 01-1-3.5z"/>',
 grid:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
 cards:'<rect x="4" y="5" width="10" height="14" rx="2"/><path d="M14 8l5 1.5-3 10.5-4-1"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>',
 puzzle:'<path d="M9 4h4v2.5a1.5 1.5 0 003 0V4h4v5h-2.5a1.5 1.5 0 000 3H20v8H4v-5h2.5a1.5 1.5 0 000-3H4V4z"/>',
 bot:'<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5"/>',
 wifioff:'<path d="M3 3l18 18M8.5 12.5a6 6 0 017 0M5 9.5a10 10 0 015-2.5M12 17h.01"/>'
});
/* the ten games of Titvi, in hub order */
const ORDER=["chess","ludo","snakes","cricket","carrace","bikerace","g2048","tictactoe","carrom","sudoku"];
TU.addStrings({
 mr:{gNewGame:"नवीन खेळ",gNewGameAsk:"सध्याचा खेळ बंद करून नवा सुरू करायचा?",gResumed:"आधीचा खेळ पुन्हा सुरू केला",gTen:"१० भन्नाट गेम्स, एकाच ॲपमध्ये",gs_chess:"बुद्धिबळ",gs_ludo:"लुडो",gs_snakes:"सापशिडी",gs_cricket:"क्रिकेट",gs_carrace:"कार रेसिंग",gs_bikerace:"बाईक रेसिंग",gs_g2048:"नंबर पझल",gs_tictactoe:"X O गेम",gs_carrom:"कॅरम",gs_sudoku:"सुडोकू",fx_gamesT:"गेम्स झोन",gPlay:"खेळा",gChooseMode:"कसे खेळायचे?",
  gSolo:"एकटे",gSoloD:"स्वतःशी स्पर्धा",gBot:"मोबाइल विरुद्ध",gBotD:"कॉम्प्युटरशी खेळा",gLocal:"एका फोनवर मित्रांसोबत",gLocalD:"आळीपाळीने खेळा",gOnline:"ऑनलाइन मित्रांसोबत",gOnlineD:"रूम बनवा किंवा कोड टाका",
  gPlayers:"खेळाडू",gYou:"तुम्ही",gComputer:"कॉम्प्युटर",gPlayerN:"खेळाडू {n}",gBest:"सर्वोत्तम",gPlayAgain:"पुन्हा खेळा",gExit:"बाहेर पडा",gYouWin:"तुम्ही जिंकलात! 🎉",gYouLose:"हार झाली",gDraw:"बरोबरी",
  gRoom:"गेम रूम",gCreate:"रूम बनवा",gJoin:"कोडने सामील व्हा",gCode:"रूम कोड",gEnterCode:"५ अक्षरी कोड",gShareInvite:"चॅटमध्ये बोलवा",gWaiting:"खेळाडूंची वाट पाहतोय…",gStart:"खेळ सुरू करा",gNeedMore:"आणखी खेळाडू हवेत",
  gNoRoom:"ही रूम सापडली नाही",gRoomFull:"रूम भरली आहे",gStarted:"खेळ आधीच सुरू झाला",gInviteText:"🎮 {g} खेळूया! Titvi → गेम्स → {g} → ऑनलाइन → कोड: {c}",gLeaveAsk:"खेळ सोडायचा?",gLeaveBody:"खेळ अर्धवट राहील.",gOnlineNeedNet:"ऑनलाइनसाठी लॉगिन आणि इंटरनेट लागते.",gTurn:"{n} ची पाळी",gYourTurn:"तुमची पाळी",gOffBadge:"ऑफलाइन चालते",gPlayersCount:"{a}–{b} खेळाडू",gPlayersOne:"{a} खेळाडू",gScore:"गुण",gHow:"कसे खेळायचे"},
 hi:{gNewGame:"नया खेल",gNewGameAsk:"मौजूदा खेल बंद करके नया शुरू करें?",gResumed:"पिछला खेल फिर शुरू किया",gTen:"10 शानदार गेम्स, एक ऐप में",gs_chess:"शतरंज",gs_ludo:"लूडो",gs_snakes:"साँप-सीढ़ी",gs_cricket:"क्रिकेट",gs_carrace:"कार रेसिंग",gs_bikerace:"बाइक रेसिंग",gs_g2048:"नंबर पज़ल",gs_tictactoe:"X O गेम",gs_carrom:"कैरम",gs_sudoku:"सुडोकू",fx_gamesT:"गेम्स ज़ोन",gPlay:"खेलें",gChooseMode:"कैसे खेलना है?",
  gSolo:"अकेले",gSoloD:"खुद से मुकाबला",gBot:"कंप्यूटर के खिलाफ",gBotD:"कंप्यूटर से खेलें",gLocal:"एक फ़ोन पर दोस्तों के साथ",gLocalD:"बारी-बारी से खेलें",gOnline:"ऑनलाइन दोस्तों के साथ",gOnlineD:"रूम बनाएँ या कोड डालें",
  gPlayers:"खिलाड़ी",gYou:"आप",gComputer:"कंप्यूटर",gPlayerN:"खिलाड़ी {n}",gBest:"सर्वश्रेष्ठ",gPlayAgain:"फिर खेलें",gExit:"बाहर निकलें",gYouWin:"आप जीत गए! 🎉",gYouLose:"हार गए",gDraw:"बराबरी",
  gRoom:"गेम रूम",gCreate:"रूम बनाएँ",gJoin:"कोड से जुड़ें",gCode:"रूम कोड",gEnterCode:"5 अक्षर का कोड",gShareInvite:"चैट में बुलाएँ",gWaiting:"खिलाड़ियों का इंतज़ार…",gStart:"खेल शुरू करें",gNeedMore:"और खिलाड़ी चाहिए",
  gNoRoom:"यह रूम नहीं मिली",gRoomFull:"रूम भरी है",gStarted:"खेल शुरू हो चुका",gInviteText:"🎮 {g} खेलते हैं! Titvi → गेम्स → {g} → ऑनलाइन → कोड: {c}",gLeaveAsk:"खेल छोड़ें?",gLeaveBody:"खेल अधूरा रह जाएगा।",gOnlineNeedNet:"ऑनलाइन के लिए लॉगिन और इंटरनेट चाहिए।",gTurn:"{n} की बारी",gYourTurn:"आपकी बारी",gOffBadge:"ऑफ़लाइन चलता है",gPlayersCount:"{a}–{b} खिलाड़ी",gPlayersOne:"{a} खिलाड़ी",gScore:"स्कोर",gHow:"कैसे खेलें"},
 en:{gNewGame:"New game",gNewGameAsk:"Discard the current game and start a new one?",gResumed:"Resumed your saved game",gTen:"10 Amazing Games in One App",gs_chess:"Strategy",gs_ludo:"Dice classic",gs_snakes:"Roll & climb",gs_cricket:"Bat & win",gs_carrace:"Speed rush",gs_bikerace:"Dodge & ride",gs_g2048:"Number puzzle",gs_tictactoe:"X O game",gs_carrom:"Flick & pot",gs_sudoku:"Logic puzzle",fx_gamesT:"Games Zone",gPlay:"Play",gChooseMode:"How do you want to play?",
  gSolo:"Solo",gSoloD:"Beat your own score",gBot:"Vs computer",gBotD:"Play against the phone",gLocal:"Same phone, friends",gLocalD:"Take turns",gOnline:"Online with friends",gOnlineD:"Create a room or enter a code",
  gPlayers:"Players",gYou:"You",gComputer:"Computer",gPlayerN:"Player {n}",gBest:"Best",gPlayAgain:"Play again",gExit:"Exit",gYouWin:"You win! 🎉",gYouLose:"You lost",gDraw:"Draw",
  gRoom:"Game room",gCreate:"Create room",gJoin:"Join with code",gCode:"Room code",gEnterCode:"5-letter code",gShareInvite:"Invite via chat",gWaiting:"Waiting for players…",gStart:"Start game",gNeedMore:"More players needed",
  gNoRoom:"Room not found",gRoomFull:"Room is full",gStarted:"Game already started",gInviteText:"🎮 Let's play {g}! Titvi → Games → {g} → Online → code: {c}",gLeaveAsk:"Leave the game?",gLeaveBody:"The game will be left unfinished.",gOnlineNeedNet:"Online play needs login and internet.",gTurn:"{n}'s turn",gYourTurn:"Your turn",gOffBadge:"Works offline",gPlayersCount:"{a}–{b} players",gPlayersOne:"{a} player",gScore:"Score",gHow:"How to play"}});

TA.features.register({id:"games",icon:"games",titleKey:"fx_games",descKey:"fx_gamesD",color:"#7C3AED",open(){TA.lazy("games").then(openHub).catch(()=>toast(t("err")))}});

const ENG={chess:"Chess",ludo:"Ludo",snakes:"Snakes & Ladders",cricket:"Cricket",carrace:"Car Racing",bikerace:"Bike Racing",g2048:"2048",tictactoe:"Tic Tac Toe",carrom:"Carrom",sudoku:"Sudoku"};
const NEON={chess:"#f5b82e",ludo:"#22c55e",snakes:"#fb7c1e",cricket:"#3b82f6",carrace:"#ec4899",bikerace:"#2fd24b",g2048:"#a855f7",tictactoe:"#06c6e8",carrom:"#f59e0b",sudoku:"#84cc16"};
function openHub(){
  const grid=h("div",{class:"gz-grid",id:"gzGrid"});
  const hero=h("div",{class:"gz-hero"},
    h("div",{class:"gz-brand"},h("span",{class:"gz-logo"},TU.logo(46,{body:"#fff",eye:"#2A1458"})),
      h("div",{},h("b",{text:"Titvi"}),h("small",{text:"Play • Enjoy • Relax"}))),
    h("div",{class:"gz-banner"},h("span",{class:"gz-bic"},icon("games",24,1.8)),h("b",{text:t("fx_gamesT")}),h("em",{text:t("gTen")+" ★"})));
  const scroll=h("div",{class:"gz-scroll"},hero,grid);
  const paint=()=>{
    grid.textContent="";
    REG.slice().sort((x,y)=>ORDER.indexOf(x.id)-ORDER.indexOf(y.id)).filter(d=>ORDER.includes(d.id)).forEach((d,i)=>{
      const b=G.best(d.id),art=h("div",{class:"gz-art"});art.innerHTML=(TA.gameArt&&TA.gameArt[d.id])||"";
      const col=NEON[d.id]||d.color;
      grid.append(h("div",{class:"gz-card",id:"game_"+d.id,"data-game":d.id,role:"button",tabindex:"0",style:"--c:"+col+";--i:"+i,onclick:()=>chooseMode(d),onkeydown:e=>{if(e.key==="Enter")chooseMode(d)}},
        art,b!=null?h("em",{class:"gz-best",text:"★ "+b}):null,
        h("div",{class:"gz-name"},h("b",{text:ENG[d.id]||t(d.nameKey)}),h("small",{text:t("gs_"+d.id)})),
        h("button",{type:"button",class:"gz-play",id:"play_"+d.id,onclick:e=>{e.stopPropagation();chooseMode(d)}},icon("play",16,2.4),h("span",{text:t("gPlay")}))))});
  };
  const sc=TA.features.screen({id:"gamesScreen",title:t("fx_gamesT")});
  sc.body.classList.add("gz-dark");sc.body.append(scroll);paint();
}

function chooseMode(d){
  const items=[];
  const add=(m,ic,k)=>{if(d.modes.includes(m))items.push({icon:ic,label:t(k),sub:t(k+"D"),fn:()=>pickMode(d,m)})};
  add("solo","user","gSolo");add("bot","bot","gBot");add("local","users","gLocal");
  if(d.modes.includes("online"))items.push({icon:"wifioff",label:t("gOnline"),sub:t("gOnlineD"),fn:()=>onlineLobby(d)});
  if(items.length===1)return items[0].fn();
  TU.actionSheet(t(d.nameKey)+" · "+t("gChooseMode"),items)}

function pickMode(d,m){
  if((m==="local"||m==="bot")&&d.maxPlayers>2){
    const lo=d.minPlayers||2,hi=d.maxPlayers,row=h("div",{class:"gz-count"});
    const sh=TU.sheet({title:t("gPlayers"),body:row});
    for(let n=lo;n<=hi;n++)row.append(h("button",{type:"button",class:"btn lg",id:"gCount"+n,onclick:()=>{sh.close();setTimeout(()=>begin(d,m,n),0)}},String(n)));
    return}
  begin(d,m,m==="solo"?1:2)}

function mkPlayers(m,n){
  const me=TA.realName(S.myId)||t("gYou");
  if(m==="solo")return [{id:S.myId,name:me,bot:false}];
  if(m==="bot")return [{id:S.myId,name:me,bot:false},...Array.from({length:n-1},(_,i)=>({id:"bot"+i,name:t("gComputer")+(n>2?" "+(i+1):""),bot:true}))];
  return Array.from({length:n},(_,i)=>({id:"p"+i,name:t("gPlayerN",{n:i+1}),bot:false}));
}
function begin(d,m,n,extra){start(d,m,Object.assign({players:mkPlayers(m,n)},extra||{}))}

/* ---------- game screen ---------- */
/* saved progress (bot / same-phone games): one slot per game + mode + player count */
const saveKey=(id,mode,n)=>"titvi.save."+id+"."+mode+"."+n;
function clearSave(id,mode,n){try{localStorage.removeItem(saveKey(id,mode,n))}catch(e){}}
G.loadSave=ctx=>{try{const v=JSON.parse(localStorage.getItem(saveKey(ctx.gid,ctx.mode,ctx.players.length))||"null");return v&&typeof v==="object"?v:null}catch(e){return null}};
G.writeSave=(ctx,st)=>{try{const k=saveKey(ctx.gid,ctx.mode,ctx.players.length);if(!st||(st.win!==undefined&&st.win!==-1)||st.over)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(st))}catch(e){}};
function start(d,mode,opts){
  const cleanups=[];let closed=false,overEl=null;
  const mount=h("div",{class:"gz-mount",id:"gzMount"});
  const api={body:null};
  const newBtn=h("button",{type:"button",class:"ib",id:"gzNew","aria-label":t("gNewGame"),onclick:async()=>{if(await TU.confirm({title:t("gNewGame"),body:t("gNewGameAsk"),ok:t("gNewGame")}))ctx.restart()}},icon("refresh",22));
  const sc=TA.features.screen({id:"gameScreen",title:t(d.nameKey),right:mode==="online"?[]:[newBtn],onClose(){closed=true;cleanups.splice(0).forEach(f=>{try{f()}catch(e){}});opts.room&&opts.room.leave&&opts.room.leave()},
    onBack(a){leave()}});
  const leave=async()=>{if(await TU.confirm({title:t("gLeaveAsk"),body:t("gLeaveBody"),ok:t("gExit")}))sc.close()};
  sc.body.append(mount);
  const players=opts.players||mkPlayers(mode,1);
  const ctx={gid:d.id,mount,mode,players,seat:opts.seat||0,room:opts.room||null,t,toast,
    best:()=>G.best(d.id),
    setBest(n,higher=true){store.best=store.best||{};const cur=store.best[d.id];if(cur==null||(higher?n>cur:n<cur)){store.best[d.id]=n;save();return true}return false},
    onExit(f){cleanups.push(f)},exit(){sc.close()},
    restart(){clearSave(d.id,mode,players.length);if(overEl){overEl.remove();overEl=null}cleanups.splice(0).forEach(f=>{try{f()}catch(e){}});mount.textContent="";d.start(ctx)},
    over(r){
      if(closed)return;if(overEl)overEl.remove();
      const win=r.win===true,lose=r.win===false;
      overEl=h("div",{class:"gz-over",id:"gzOver"},h("div",{class:"gz-over-c"},
        h("div",{class:"gz-over-ic"},icon(win?"trophy":"games",40,1.8)),
        h("h2",{text:r.title||(win?t("gYouWin"):lose?t("gYouLose"):t("gDraw"))}),r.body?h("p",{text:r.body}):null,
        r.score!=null?h("div",{class:"gz-over-score"},t("gScore")+": ",h("b",{text:String(r.score)})):null,
        h("div",{class:"gz-over-act"},
          mode==="online"?null:h("button",{type:"button",class:"btn lg",id:"gzAgain",onclick:()=>ctx.restart()},t("gPlayAgain")),
          h("button",{type:"button",class:"btn ghost lg",id:"gzExit",onclick:()=>sc.close()},t("gExit")))));
      mount.append(overEl)}};
  requestAnimationFrame(()=>{try{d.start(ctx)}catch(e){console.error(e);toast(t("err"))}});
  return ctx}

/* ---------- online rooms ---------- */
function code5(){const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let s="";for(let i=0;i<5;i++)s+=A[Math.floor(Math.random()*A.length)];return s}
function onlineLobby(d){
  if(!TA.canWrite()||!S.myId){toast(t("gOnlineNeedNet"));return}
  const input=h("input",{class:"field",id:"gCodeIn",maxlength:5,placeholder:t("gEnterCode"),autocapitalize:"characters",autocomplete:"off","aria-label":t("gCode"),style:"text-transform:uppercase;text-align:center;letter-spacing:.3em;font-weight:700"});
  const sh=TU.sheet({title:t("gRoom")+" · "+t(d.nameKey),body:h("div",{class:"gz-lobby"},
    h("button",{type:"button",class:"btn lg",id:"gCreate",onclick:()=>{sh.close();setTimeout(()=>createRoom(d),0)}},t("gCreate")),
    h("div",{class:"gz-or",text:"—"}),input,
    h("button",{type:"button",class:"btn ghost lg",id:"gJoin",onclick:()=>{const c=input.value.trim().toUpperCase();if(c.length<3)return;sh.close();setTimeout(()=>joinRoom(d,c),0)}},t("gJoin")))})}
const rPath=c=>"gameRooms/"+c;
async function createRoom(d){
  const code=code5(),me={uid:S.myId,name:TA.realName(S.myId)};
  const room={game:d.id,host:S.myId,max:d.maxPlayers,min:d.minPlayers||2,players:[me],playerUids:[S.myId],status:"waiting",rev:0,state:"",createdAt:Date.now()};
  try{await S.db.doc(rPath(code)).set(room)}catch(e){TA.handleErr(e);return}
  waitRoom(d,code)}
async function joinRoom(d,code){
  try{
    const snap=await S.db.doc(rPath(code)).get();
    if(!snap.exists||snap.data().game!==d.id){toast(t("gNoRoom"));return}
    const r=snap.data();
    if(!r.players.find(p=>p.uid===S.myId)){
      if(r.status!=="waiting"){toast(t("gStarted"));return}
      if(r.players.length>=r.max){toast(t("gRoomFull"));return}
      await S.db.doc(rPath(code)).update({players:[...r.players,{uid:S.myId,name:TA.realName(S.myId)}],playerUids:[...(r.playerUids||r.players.map(p=>p.uid)),S.myId]})}
    waitRoom(d,code)}catch(e){TA.handleErr(e)}}
function waitRoom(d,code){
  let unsub=null,started=false;
  const list=h("div",{class:"gz-plist"}),msg=h("p",{class:"gz-wait",text:t("gWaiting")});
  const startBtn=h("button",{type:"button",class:"btn lg",id:"gStart",hidden:true,onclick:async()=>{startBtn.disabled=true;try{await S.db.doc(rPath(code)).update({status:"playing"})}catch(e){TA.handleErr(e);startBtn.disabled=false}}},t("gStart"));
  const sc=TA.features.screen({id:"roomScreen",title:t("gRoom")+" · "+t(d.nameKey),onClose(){if(unsub)unsub()}});
  sc.body.append(h("div",{class:"gz-roomwrap"},
    h("div",{class:"gz-code",id:"gzCode",text:code}),
    h("button",{type:"button",class:"btn ghost",id:"gInvite",onclick:()=>TA.shareText(t("gInviteText",{g:t(d.nameKey),c:code}))},icon("share",18)," ",t("gShareInvite")),
    list,msg,startBtn));
  unsub=S.db.doc(rPath(code)).onSnapshot?S.db.doc(rPath(code)).onSnapshot(snapHandler):null;
  /* docs may lack onSnapshot on some backends: poll */
  let poll=null;if(!unsub){poll=setInterval(async()=>{const s=await S.db.doc(rPath(code)).get();if(s.exists)snapHandler(s)},1500);unsub=()=>clearInterval(poll)}
  function snapHandler(s){
    if(started||!s.exists)return;const r=s.data();
    list.textContent="";r.players.forEach((p,i)=>list.append(h("div",{class:"gz-prow"},h("span",{class:"gz-pn",text:String(i+1)}),h("b",{text:p.name}),p.uid===r.host?h("small",{text:"★"}):null)));
    const isHost=r.host===S.myId,ok=r.players.length>=r.min;
    startBtn.hidden=!isHost;startBtn.disabled=!ok;msg.textContent=ok?(isHost?"":t("gWaiting")):t("gNeedMore");
    if(r.status==="playing"){started=true;if(unsub)unsub();sc.close();setTimeout(()=>runOnline(d,code,r),200)}}
}
function runOnline(d,code,r){
  const seat=r.players.findIndex(p=>p.uid===S.myId);if(seat<0)return;
  const subs=new Set();let last=r.rev||0,cur=r.state?JSON.parse(r.state):null,unsub=null;
  const room={code,host:r.host,players:r.players.map(p=>({id:p.uid,name:p.name,bot:false})),get state(){return cur},
    async push(obj){cur=obj;last=(last||0)+1;try{await S.db.doc(rPath(code)).update({state:JSON.stringify(obj),rev:last,by:S.myId})}catch(e){TA.handleErr(e)}},
    onState(f){subs.add(f)},leave(){if(unsub)unsub()}};
  const handler=s=>{if(!s.exists)return;const x=s.data();if(x.rev>last||(x.rev===last&&x.by!==S.myId&&x.state&&JSON.stringify(cur)!==x.state)){last=x.rev;cur=x.state?JSON.parse(x.state):null;subs.forEach(f=>f(cur,x.by===S.myId))}};
  unsub=S.db.doc(rPath(code)).onSnapshot?S.db.doc(rPath(code)).onSnapshot(handler):null;
  if(!unsub){const p=setInterval(async()=>handler(await S.db.doc(rPath(code)).get()),1200);unsub=()=>clearInterval(p)}
  start(d,"online",{players:room.players,seat,room});
}
})();

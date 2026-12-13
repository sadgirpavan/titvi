/* Titvi board games 2: Chess (full rules, bot, same phone, online). Carrom is appended below by a later section. */
(function(){
"use strict";
if(!window.TA||!TA.games)return;
const {h,icon}=TU;const t=(k,v)=>TI.t(k,v);
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const seedP=new URLSearchParams(location.search).get("seed");
const baseRnd=seedP!=null?mulberry((+seedP||1)+7):Math.random;
const R=()=>(window.__rng?window.__rng():baseRnd());
const sfx=n=>{try{TU.sfx[n]&&TU.sfx[n]()}catch(e){}};
const online=ctx=>ctx.mode==="online";
const isBot=(ctx,p)=>!!(ctx.players[p]&&ctx.players[p].bot);
const mine=(ctx,p)=>online(ctx)?p===ctx.seat:!isBot(ctx,p);
const driver=(ctx,p)=>online(ctx)?p===ctx.seat:true;
TU.addIcons({crown:'<path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z"/><path d="M5 21h14"/>'});
TU.addStrings({
 mr:{g_chess:"बुद्धिबळ",gd_chess:"राजा-वजीर-हत्ती-घोडा",chCheck:"राजावर शह!",chMate:"मात! {n} जिंकला",chStale:"पॅट — बरोबरी",chDraw:"बरोबरी",chThink:"कॉम्प्युटर विचार करतोय…",chWhite:"पांढरा",chBlack:"काळा",chYouWhite:"तुम्ही पांढरे",chResign:"हार मान",chResignAsk:"हार मानायची?",chEasy:"सोपे",chMed:"मध्यम",chHard:"कठीण",chWinsRes:"{n} जिंकला (हार मानली)",chPromo:"प्यादे बढती",chLevel:"पातळी"},
 hi:{g_chess:"शतरंज",gd_chess:"राजा-वज़ीर-हाथी-घोड़ा",chCheck:"राजा पर शह!",chMate:"मात! {n} जीता",chStale:"पैट — बराबरी",chDraw:"बराबरी",chThink:"कंप्यूटर सोच रहा है…",chWhite:"सफेद",chBlack:"काला",chYouWhite:"आप सफेद हैं",chResign:"हार मानें",chResignAsk:"हार मान लें?",chEasy:"आसान",chMed:"मध्यम",chHard:"कठिन",chWinsRes:"{n} जीता (हार मानी)",chPromo:"प्यादे की तरक्की",chLevel:"स्तर"},
 en:{g_chess:"Chess",gd_chess:"The royal game",chCheck:"Check!",chMate:"Checkmate! {n} wins",chStale:"Stalemate — draw",chDraw:"Draw",chThink:"Computer is thinking…",chWhite:"White",chBlack:"Black",chYouWhite:"You are White",chResign:"Resign",chResignAsk:"Resign this game?",chEasy:"Easy",chMed:"Medium",chHard:"Hard",chWinsRes:"{n} wins (resignation)",chPromo:"Promote pawn",chLevel:"Level"}});
TU.addCSS(`
.ch-board{width:min(96vw,62vh);aspect-ratio:1;margin:auto;display:grid;grid-template-columns:repeat(8,1fr);grid-auto-rows:1fr;border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(75,33,168,.25);border:3px solid #4B21A8}
.ch-sq{position:relative;aspect-ratio:1;min-width:0;display:grid;place-items:center;font-size:min(10.5vw,6.6vh);line-height:1;padding:0;border:0;background:#EDE7FB;user-select:none}
.ch-sq.d{background:#9F86E0}
.ch-sq.last::before{content:"";position:absolute;inset:0;background:rgba(255,214,10,.45)}
.ch-sq.sel::before{content:"";position:absolute;inset:0;background:rgba(124,58,237,.55)}
.ch-sq.chk::before{content:"";position:absolute;inset:0;background:radial-gradient(circle,rgba(229,57,53,.85),rgba(229,57,53,0) 75%)}
.ch-sq.mv::after{content:"";position:absolute;width:30%;height:30%;border-radius:50%;background:rgba(75,33,168,.45)}
.ch-sq.cap::after{content:"";position:absolute;inset:4%;border-radius:50%;border:4px solid rgba(75,33,168,.55)}
.ch-sq b{position:relative;font-weight:400;z-index:1}
.ch-sq b.w{color:#fff;text-shadow:0 0 2px #000,0 0 2px #000,0 0 1px #000,0 1px 2px rgba(0,0,0,.6)}
.ch-sq b.k{color:#1b1033;text-shadow:0 0 1px rgba(255,255,255,.5)}
.ch-lv{display:flex;gap:8px;justify-content:center;padding:8px}
.ch-lv button{padding:8px 16px;border-radius:99px;background:var(--surface);border:1px solid var(--line);font-weight:600;color:var(--text)}
.ch-lv button.on{background:var(--grad);color:#fff;border-color:transparent}
.ch-promo{display:flex;gap:10px;justify-content:center;padding:6px}
.ch-promo button{width:56px;height:56px;border-radius:14px;background:var(--surface);border:2px solid var(--accent);font-size:34px}
`,"ch-css");
/* ================= engine ================= */
const START="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
const isW=p=>p!=="."&&p>="A"&&p<="Z";
const own=(p,w)=>p!=="."&&isW(p)===w;
function fen(f,turn,cs,ep){
  const b=f.split("/").map(r=>r.replace(/\d/g,d=>".".repeat(+d))).join("");
  return {b,turn:turn||0,cs:cs==null?"KQkq":cs,ep:ep==null?-1:ep,hm:0}}
const N_OFF=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const K_OFF=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
const B_DIR=[[-1,-1],[-1,1],[1,-1],[1,1]],R_DIR=[[-1,0],[1,0],[0,-1],[0,1]];
function attacked(B,sq,byW){
  const r=(sq/8)|0,c=sq%8;
  const pr=byW?r+1:r-1;
  if(pr>=0&&pr<8)for(const dc of[-1,1]){const cc=c+dc;if(cc>=0&&cc<8&&B[pr*8+cc]===(byW?"P":"p"))return true}
  for(const[dr,dc]of N_OFF){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<8&&cc>=0&&cc<8&&B[rr*8+cc]===(byW?"N":"n"))return true}
  for(const[dr,dc]of K_OFF){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<8&&cc>=0&&cc<8&&B[rr*8+cc]===(byW?"K":"k"))return true}
  const q=byW?"Q":"q",bb=byW?"B":"b",rk=byW?"R":"r";
  for(const[dr,dc]of B_DIR){let rr=r+dr,cc=c+dc;while(rr>=0&&rr<8&&cc>=0&&cc<8){const p=B[rr*8+cc];if(p!=="."){if(p===q||p===bb)return true;break}rr+=dr;cc+=dc}}
  for(const[dr,dc]of R_DIR){let rr=r+dr,cc=c+dc;while(rr>=0&&rr<8&&cc>=0&&cc<8){const p=B[rr*8+cc];if(p!=="."){if(p===q||p===rk)return true;break}rr+=dr;cc+=dc}}
  return false}
function pseudo(st){
  const B=st.b.split(""),w=st.turn===0,out=[];
  for(let s=0;s<64;s++){
    const p=B[s];if(!own(p,w))continue;const r=(s/8)|0,c=s%8,lp=p.toLowerCase();
    const add=(t,x)=>out.push(Object.assign({f:s,t},x||{}));
    if(lp==="p"){
      const dir=w?-1:1,start=w?6:1,last=w?0:7,nr=r+dir;
      if(nr<0||nr>7)continue;
      if(B[nr*8+c]==="."){add(nr*8+c,{pr:nr===last});if(r===start&&B[(r+2*dir)*8+c]===".")add((r+2*dir)*8+c,{dp:true})}
      for(const dc of[-1,1]){const cc=c+dc;if(cc<0||cc>7)continue;const t=nr*8+cc;
        if(B[t]!=="."&&!own(B[t],w))add(t,{pr:nr===last});
        else if(t===st.ep&&B[t]==="."){add(t,{ep:true})}}
    }else if(lp==="n"||lp==="k"){
      for(const[dr,dc]of(lp==="n"?N_OFF:K_OFF)){const rr=r+dr,cc=c+dc;if(rr<0||rr>7||cc<0||cc>7)continue;const t=rr*8+cc;if(!own(B[t],w))add(t)}
      if(lp==="k"){
        const hr=w?7:0;
        if(s===hr*8+4&&!attacked(B,s,!w)){
          if(st.cs.includes(w?"K":"k")&&B[hr*8+5]==="."&&B[hr*8+6]==="."&&B[hr*8+7]===(w?"R":"r")&&!attacked(B,hr*8+5,!w)&&!attacked(B,hr*8+6,!w))add(hr*8+6,{cs:1});
          if(st.cs.includes(w?"Q":"q")&&B[hr*8+3]==="."&&B[hr*8+2]==="."&&B[hr*8+1]==="."&&B[hr*8]===(w?"R":"r")&&!attacked(B,hr*8+3,!w)&&!attacked(B,hr*8+2,!w))add(hr*8+2,{cs:2})}
      }
    }else{
      const dirs=lp==="b"?B_DIR:lp==="r"?R_DIR:B_DIR.concat(R_DIR);
      for(const[dr,dc]of dirs){let rr=r+dr,cc=c+dc;while(rr>=0&&rr<8&&cc>=0&&cc<8){const t=rr*8+cc;if(own(B[t],w))break;add(t);if(B[t]!==".")break;rr+=dr;cc+=dc}}
    }
  }
  return out}
function apply(st,m,promo){
  const B=st.b.split(""),w=st.turn===0,p=B[m.f];let cs=st.cs,ep=-1,hm=st.hm+1;
  const cap=B[m.t]!==".";
  if(p.toLowerCase()==="p"||cap)hm=0;
  B[m.t]=p;B[m.f]=".";
  if(m.ep){B[m.t+(w?8:-8)]="."}
  if(m.dp)ep=(m.f+m.t)/2;
  if(m.cs===1){B[m.f+1]=B[m.f+3];B[m.f+3]="."}
  if(m.cs===2){B[m.f-1]=B[m.f-4];B[m.f-4]="."}
  if(m.pr)B[m.t]=w?(promo||"Q").toUpperCase():(promo||"q").toLowerCase();
  const rm=ch=>{cs=cs.replace(ch,"")};
  if(p==="K"){rm("K");rm("Q")}if(p==="k"){rm("k");rm("q")}
  if(m.f===63||m.t===63)rm("K");if(m.f===56||m.t===56)rm("Q");if(m.f===7||m.t===7)rm("k");if(m.f===0||m.t===0)rm("q");
  return {b:B.join(""),turn:1-st.turn,cs,ep,hm}}
function kingSq(b,w){return b.indexOf(w?"K":"k")}
function inCheck(st,w){const B=st.b.split("");const k=B.indexOf(w?"K":"k");return k>=0&&attacked(B,k,!w)}
function legal(st){
  const w=st.turn===0;
  return pseudo(st).filter(m=>{const ns=apply(st,m);const k=ns.b.indexOf(w?"K":"k");return k>=0&&!attacked(ns.b.split(""),k,!w)})}
function perft(st,d){if(d===0)return 1;const ms=legal(st);if(d===1)return ms.reduce((a,m)=>a+(m.pr?4:1),0);let n=0;for(const m of ms){if(m.pr){for(const q of["Q","R","B","N"])n+=perft(apply(st,m,q),d-1)}else n+=perft(apply(st,m),d-1)}return n}
function insufficient(b){
  const ps=b.replace(/[.kK]/g,"");if(!ps.length)return true;
  if(ps.length===1&&/[nNbB]/.test(ps))return true;return false}
function status(st){
  const ms=legal(st);
  if(!ms.length)return inCheck(st,st.turn===0)?"mate":"stale";
  if(st.hm>=100||insufficient(st.b))return "draw";
  return ""}
/* ---- bot ---- */
const VAL={p:100,n:320,b:330,r:500,q:900,k:0};
function evalB(b){
  let s=0;
  for(let i=0;i<64;i++){const p=b[i];if(p===".")continue;const lp=p.toLowerCase(),r=(i/8)|0,c=i%8;
    let v=VAL[lp];const cen=3.5-Math.max(Math.abs(r-3.5),Math.abs(c-3.5));
    if(lp==="p"){const adv=isW(p)?6-r:r-1;v+=adv*6+(c>1&&c<6?cen*2:0)}
    else if(lp==="n"||lp==="b")v+=cen*8;
    else if(lp==="q")v+=cen*2;
    s+=isW(p)?v:-v}
  return s}
const ORD=m=>0;
function search(st,d,a,b){ // negamax from side to move; pseudo-legal, king capture = loss
  if(d===0){const e=evalB(st.b.split(""));return st.turn===0?e:-e}
  const ms=pseudo(st);if(!ms.length)return 0;
  const B=st.b;
  ms.forEach(m=>{m.o=B[m.t]!=="."?VAL[B[m.t].toLowerCase()]*10-VAL[B[m.f].toLowerCase()]:0});
  ms.sort((x,y)=>y.o-x.o);
  let best=-1e9;
  for(const m of ms){
    if(B[m.t]==="k"||B[m.t]==="K")return 100000+d;
    const ns=apply(st,m);const s=-search(ns,d-1,-b,-a);
    if(s>best)best=s;if(best>a)a=best;if(a>=b)break}
  return best}
function botMove(st,level){
  const ms=legal(st);if(!ms.length)return null;
  if(level===0&&R()<.35)return ms[Math.floor(R()*ms.length)];
  const depth=level>=2?3:level===1?2:1;
  let best=-1e9,pick=[];
  ms.forEach(m=>{m.o=st.b[m.t]!=="."?1:0});ms.sort((x,y)=>y.o-x.o);
  for(const m of ms){
    const ns=apply(st,m,m.pr?(st.turn===0?"Q":"q"):null);
    let s=-search(ns,depth-1,-1e9,1e9);
    if(inCheck(ns,ns.turn===0)&&!legal(ns).length)s=1e6;
    s+=R()*(level===0?60:2);
    if(s>best+1e-9){best=s;pick=[m]}else if(Math.abs(s-best)<=1e-9)pick.push(m)}
  return pick[Math.floor(R()*pick.length)]}
window.__chess={fen,legal,perft,apply,status,botMove,START,inCheck};
/* ================= UI ================= */
const GLY={K:"♚",Q:"♛",R:"♜",B:"♝",N:"♞",P:"♟",k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"};
TA.games.register({id:"chess",nameKey:"g_chess",descKey:"gd_chess",icon:"crown",color:"#7C3AED",cat:"board",modes:["bot","local","online"],minPlayers:2,maxPlayers:2,
 start(ctx){
  let timer=null,level=2,sel=-1,targets=[],S=null,promoPending=null,picked=false;
  ctx.onExit(()=>clearTimeout(timer));
  const wrap=h("div",{class:"bg-wrap"});ctx.mount.append(wrap);
  const init=()=>Object.assign(fen(START),{win:-1,why:"",last:[-1,-1]});
  const set=s=>{S=s;if(online(ctx))ctx.room.push(s);else TA.games.writeSave(ctx,s);render()};
  if(online(ctx)){S=ctx.room.state;ctx.room.onState(s=>{S=s;sel=-1;targets=[];render()});if(!S&&ctx.seat===0){S=init();ctx.room.push(S)}}
  else{S=init();const sv=TA.games.loadSave(ctx);if(sv&&sv.win===-1&&typeof sv.b===typeof S.b&&sv.b.length===S.b.length){S=sv;setTimeout(()=>ctx.toast(t("gResumed")),400)}}
  const flip=()=>online(ctx)?ctx.seat===1:ctx.mode==="bot"?false:false;
  function render(){
    clearTimeout(timer);wrap.textContent="";if(!S)return;
    if(ctx.mode==="bot"&&!picked&&S.b===fen(START).b&&S.last[0]<0){
      const mk=(l,k)=>h("button",{type:"button",class:level===l?"on":"",id:"chLv"+l,onclick:()=>{level=l;picked=true;render()}},t(k));
      wrap.append(h("div",{class:"ch-lv"},mk(0,"chEasy"),mk(1,"chMed"),mk(2,"chHard")),h("p",{class:"bg-msg",text:t("chYouWhite")}))}
    const over=S.win!==-1;
    const chk=!over&&inCheck(S,S.turn===0);
    const turnName=ctx.players[S.turn].name;
    wrap.append(h("div",{class:"bg-chips"},
      [0,1].map(i=>h("span",{class:"gz-chip"+(S.turn===i&&!over?" turn":"")},h("i",{style:"background:"+(i===0?"#fff;border:1px solid #888":"#1b1033")}),ctx.players[i].name+" · "+t(i===0?"chWhite":"chBlack")))));
    let msg;
    if(over)msg=S.why==="mate"?t("chMate",{n:ctx.players[S.win].name}):S.why==="res"?t("chWinsRes",{n:ctx.players[S.win].name}):S.why==="stale"?t("chStale"):t("chDraw");
    else if(chk)msg=t("chCheck")+" "+(mine(ctx,S.turn)?t("gYourTurn"):"");
    else msg=isBot(ctx,S.turn)?t("chThink"):mine(ctx,S.turn)?t("gYourTurn"):(online(ctx)?t("bgWait"):t("gTurn",{n:turnName}));
    wrap.append(h("div",{class:"bg-msg",id:"chMsg",text:msg}));
    const f=flip(),board=h("div",{class:"ch-board",id:"chBoard"});
    const ksq=chk?kingSq(S.b,S.turn===0):-1;
    for(let vi=0;vi<64;vi++){
      const i=f?63-vi:vi,r=(i/8)|0,c=i%8,p=S.b[i];
      const cls="ch-sq"+((r+c)%2?" d":"")+(S.last[0]===i||S.last[1]===i?" last":"")+(sel===i?" sel":"")+(i===ksq?" chk":"")+(targets.includes(i)?(p!=="."?" cap":" mv"):"");
      board.append(h("button",{type:"button",class:cls,"data-i":i,"aria-label":(p!=="."?p+" ":"")+"abcdefgh"[c]+(8-r),onclick:()=>tap(i)},p!=="."?h("b",{class:isW(p)?"w":"k",text:GLY[p]}):null))}
    wrap.append(h("div",{class:"bg-board"},board));
    if(promoPending){wrap.append(h("p",{class:"bg-msg",text:t("chPromo")}),h("div",{class:"ch-promo",id:"chPromo"},["Q","R","B","N"].map(q=>h("button",{type:"button","data-p":q,onclick:()=>finish(promoPending,q)},GLY[S.turn===0?q:q.toLowerCase()]))))}
    if(!over&&!(online(ctx)?false:false))wrap.append(h("div",{class:"bg-dock"},h("button",{type:"button",class:"btn ghost",id:"chResign",onclick:resign},t("chResign"))));
    if(over){ctx.over({win:online(ctx)?S.win===ctx.seat:(S.win===0?true:ctx.mode==="bot"?false:true),title:msg,body:""})}
    else if(isBot(ctx,S.turn)&&driver(ctx,S.turn)){timer=setTimeout(()=>{const m=botMove(S,level);if(m)finish(m,m.pr?"q":null,true)},650)}
  }
  function tap(i){
    if(S.win!==-1||promoPending||!mine(ctx,S.turn))return;
    const w=S.turn===0,p=S.b[i];
    const mv=targets.includes(i)?legal(S).find(m=>m.f===sel&&m.t===i):null;
    if(mv){if(mv.pr){promoPending=mv;render();return}finish(mv);return}
    if(p!=="."&&own(p,w)){sel=i;targets=legal(S).filter(m=>m.f===i).map(m=>m.t);sfx("sent")}else{sel=-1;targets=[]}
    render()}
  function finish(m,promo,bot){
    promoPending=null;const cap=S.b[m.t]!=="."||m.ep;
    const ns=Object.assign(apply(S,m,promo),{win:-1,why:"",last:[m.f,m.t]});
    sfx(cap?"endtone":"sent");
    const st=status(ns);
    if(st==="mate"){ns.win=S.turn;ns.why="mate"}else if(st==="stale"||st==="draw"){ns.win=-2;ns.why=st}
    sel=-1;targets=[];set(ns)}
  async function resign(){
    if(!await TU.confirm({title:t("chResignAsk"),ok:t("chResign")}))return;
    const loser=online(ctx)?ctx.seat:(ctx.mode==="bot"?0:S.turn);
    set(Object.assign({},S,{win:1-loser,why:"res"}))}
  render();
  window.__chessCtx={tap,state:()=>S,move:(f,t,p)=>{const m=legal(S).find(x=>x.f===f&&x.t===t);if(m)finish(m,p)}};
 }});
})();

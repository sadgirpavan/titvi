/* Titvi board games: Tic Tac Toe, Snakes & Ladders (सापशिडी), Ludo. Modes: bot / local (same phone) / online (room). */
(function(){
"use strict";
if(!window.TA||!TA.games)return;
const {h,icon}=TU;const t=(k,v)=>TI.t(k,v);
const COL=["#E53935","#43A047","#FBC02D","#1E88E5"];
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const seedP=new URLSearchParams(location.search).get("seed");
const baseRnd=seedP!=null?mulberry(+seedP||1):Math.random;
const R=()=>(window.__rng?window.__rng():baseRnd());
TU.addCSS(`
.bg-wrap{flex:1;min-height:0;display:flex;flex-direction:column}
.bg-chips{display:flex;gap:8px;padding:10px 12px 4px;flex-wrap:wrap;justify-content:center}
.bg-chips .gz-chip{border-width:2px}
.bg-chips .gz-chip i{width:12px;height:12px;border-radius:50%;display:inline-block}
.bg-chips .gz-chip.turn{box-shadow:0 4px 12px rgba(75,33,168,.3)}
.bg-msg{text-align:center;color:var(--muted);min-height:20px;font-size:14px;padding:2px 12px}
.bg-board{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:4px 10px}
.bg-board svg{width:100%;max-width:min(100%,62vh);height:auto;touch-action:manipulation;border-radius:18px;box-shadow:0 8px 24px rgba(75,33,168,.18);background:#fff}
.bg-dock{display:flex;align-items:center;justify-content:center;gap:14px;padding:8px 14px calc(14px + var(--sab))}
.bg-dice{width:64px;height:64px;border-radius:18px;background:var(--surface);border:2px solid var(--accent);font-size:30px;font-weight:700;color:var(--accent);display:grid;place-items:center;box-shadow:0 6px 16px rgba(75,33,168,.2)}
.bg-dice.go{background:var(--grad);color:#fff;animation:bgPulse 1s infinite}
.bg-dice.roll{animation:bgShake .12s infinite}
.bg-dice:disabled{opacity:.55;animation:none}
@keyframes bgPulse{50%{transform:scale(1.07)}}@keyframes bgShake{25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}
.bg-roll{padding:12px 24px}
.ttt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(86vw,60vh);margin:auto;position:relative}
.ttt button{aspect-ratio:1;border-radius:20px;background:var(--surface);border:2px solid var(--line);font-size:min(16vw,10vh);font-weight:700;line-height:1;display:grid;place-items:center;box-shadow:0 4px 12px rgba(75,33,168,.1)}
.ttt button.x{color:var(--accent)}.ttt button.o{color:#E11D74}
.ttt button.win{background:var(--soft);border-color:var(--accent);animation:bgPulse .8s 2}
.ttt-sc{display:flex;justify-content:center;gap:10px;padding:10px}
.ttt-lv{display:flex;gap:8px;justify-content:center;padding:8px}
.ttt-lv button{padding:8px 16px;border-radius:99px;background:var(--surface);border:1px solid var(--line);font-weight:600;color:var(--text)}
.ttt-lv button.on{background:var(--grad);color:#fff;border-color:transparent}
`,"bg-css");
/* ---- strings ---- */
TU.addStrings({
 mr:{g_ttt:"टिक टॅक टो",g_snakes:"सापशिडी",g_ludo:"लुडो",gd_ttt:"X आणि O",gd_snakes:"सापशिडी",gd_ludo:"लुडो",
  bgRoll:"फासा टाका",bgEasy:"सोपे",bgHard:"कठीण",bgRound:"फेरी",bgDraw:"बरोबरी",bgWins:"{n} जिंकला!",bgNext:"पुढची फेरी",bgYouX:"तुम्ही X",
  bgSnakeHow:"फासा टाका. शिडी चढा, सापापासून सांभाळा. 100 वर अचूक पोहोचा. 6 आला तर पुन्हा डाव.",bgLudoHow:"6 आल्यावर सोंगटी बाहेर काढा. प्रतिस्पर्ध्याची सोंगटी कापा. चारही सोंगटी घरी न्या.",
  bgRolled:"{n} आला",bgPass:"चाल नाही",bgSixAgain:"6! पुन्हा फासा टाका",bgCut:"सोंगटी कापली!",bgPick:"हलवण्यासाठी सोंगटी निवडा",bgWait:"दुसऱ्याची वाट पाहा",bgSnake:"साप चावला! 🐍",bgLadder:"शिडी! 🪜",bgOver:"100 पेक्षा जास्त, थांबा",bgThree:"तीन वेळा 6 — चाल गेली"},
 hi:{g_ttt:"टिक टैक टो",g_snakes:"साँप-सीढ़ी",g_ludo:"लूडो",gd_ttt:"X और O",gd_snakes:"साँप-सीढ़ी",gd_ludo:"लूडो",
  bgRoll:"पासा फेंकें",bgEasy:"आसान",bgHard:"कठिन",bgRound:"राउंड",bgDraw:"बराबरी",bgWins:"{n} जीता!",bgNext:"अगला राउंड",bgYouX:"आप X हैं",
  bgSnakeHow:"पासा फेंकें। सीढ़ी चढ़ें, साँप से बचें। 100 पर ठीक पहुँचें। 6 आए तो दोबारा चाल।",bgLudoHow:"6 आने पर गोटी बाहर निकालें। दूसरे की गोटी काटें। चारों गोटी घर ले जाएँ।",
  bgRolled:"{n} आया",bgPass:"चाल नहीं",bgSixAgain:"6! फिर पासा फेंकें",bgCut:"गोटी कट गई!",bgPick:"चलाने के लिए गोटी चुनें",bgWait:"दूसरे का इंतज़ार",bgSnake:"साँप ने काटा! 🐍",bgLadder:"सीढ़ी! 🪜",bgOver:"100 से ज़्यादा, रुकें",bgThree:"तीन बार 6 — चाल गई"},
 en:{g_ttt:"Tic Tac Toe",g_snakes:"Snakes & Ladders",g_ludo:"Ludo",gd_ttt:"X and O",gd_snakes:"Saap Shidi",gd_ludo:"Classic Ludo",
  bgRoll:"Roll dice",bgEasy:"Easy",bgHard:"Hard",bgRound:"Round",bgDraw:"Draw",bgWins:"{n} wins!",bgNext:"Next round",bgYouX:"You are X",
  bgSnakeHow:"Roll the dice. Climb ladders, beware of snakes. Reach 100 exactly. A 6 gives another turn.",bgLudoHow:"Roll a 6 to bring a token out. Capture rivals. Take all four tokens home.",
  bgRolled:"Rolled {n}",bgPass:"No move",bgSixAgain:"A 6! Roll again",bgCut:"Token captured!",bgPick:"Tap a token to move",bgWait:"Waiting for the other player",bgSnake:"Snake bite! 🐍",bgLadder:"Ladder! 🪜",bgOver:"Over 100, stay",bgThree:"Three 6s — turn lost"}});

/* ---- shared helpers ---- */
const online=ctx=>ctx.mode==="online";
/* state sync: single source of truth; online pushes to the room */
function mkSync(ctx,init,render){
  let st=null,render_=render;
  const persist=s=>{if(!online(ctx)&&TA.games.writeSave)TA.games.writeSave(ctx,s)};
  const api={get:()=>st,set(s){st=s;if(online(ctx))ctx.room.push(s);else persist(s);render_(st)},local(s){st=s;persist(s);render_(st)}};
  if(online(ctx)){
    st=ctx.room.state;
    ctx.room.onState(s=>{st=s;render_(st)});
    if(!st&&ctx.seat===0){st=init();ctx.room.push(st)}
  }else{
    st=init();
    const sv=TA.games.loadSave&&TA.games.loadSave(ctx);
    if(sv&&sv.win===-1&&Array.isArray(sv.seats)===Array.isArray(st.seats)&&Object.keys(st).every(k=>k in sv)){st=sv;setTimeout(()=>ctx.toast&&ctx.toast(t("gResumed")),400)}
  }
  api.start=()=>{if(st)render_(st)};
  return api;
}
const isBot=(ctx,p)=>!!(ctx.players[p]&&ctx.players[p].bot);
/* is it this device's job to act for player p? */
function mine(ctx,p){return online(ctx)?p===ctx.seat:!isBot(ctx,p)}
/* does this client run automatic steps (bots, auto moves, passes)? */
function driver(ctx,p){return online(ctx)?p===ctx.seat:true}
function chips(ctx,st,cols){
  const box=h("div",{class:"bg-chips",id:"bgChips"});
  ctx.players.forEach((p,i)=>{
    if(st.seats&&st.seats[i]==null)return;
    box.append(h("span",{class:"gz-chip"+(st.turn===i&&st.win<0?" turn":""),style:cols?"border-color:"+cols(i):""},h("i",{style:"background:"+(cols?cols(i):"var(--accent)")}),p.name+(st.sc?" · "+st.sc[i]:"")));
  });return box}
const PIPS={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
const CUBE_ROT={1:"rotateX(0) rotateY(0)",2:"rotateY(-90deg)",3:"rotateX(-90deg)",4:"rotateX(90deg)",5:"rotateY(90deg)",6:"rotateY(180deg)"};
function diceBtn(ctx,onRoll,val,enabled){
  const cube=h("span",{class:"cube",style:"transform:rotateX(-24deg) rotateY(-32deg) "+(CUBE_ROT[val||1])});
  for(let f=1;f<=6;f++){const face=h("i",{class:"f"+f+(f===1?" red":"")});(PIPS[f]).forEach(p=>face.append(h("b",{style:"grid-area:"+Math.ceil(p/3)+"/"+(((p-1)%3)+1)})));cube.append(face)}
  const b=h("button",{type:"button",class:"bg-dice"+(enabled?" go":""),id:"bgDice","data-v":val||0,"aria-label":t("bgRoll")+(val?" ("+val+")":""),disabled:enabled?null:true,onclick:()=>onRoll(b)},cube);
  return b}
function rollAnim(btn,done){
  btn.classList.add("roll");btn.disabled=true;
  setTimeout(()=>{btn.classList.remove("roll");done()},640)}
const sfx=n=>{try{TU.sfx[n]&&TU.sfx[n]()}catch(e){}};

TA.boardKit={mkSync,online,mine,driver,chips,isBot,sfx,R,diceBtn};
/* ================= TIC TAC TOE ================= */
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function tttWinner(b){for(const l of LINES){const [a,c,d]=l;if(b[a]&&b[a]===b[c]&&b[a]===b[d])return {w:b[a],l}}return b.every(x=>x)?{w:"-",l:null}:null}
function tttMinimax(b,me,turn,depth){
  const r=tttWinner(b);if(r){if(r.w==="-")return 0;return r.w===me?10-depth:depth-10}
  let best=turn===me?-99:99;
  for(let i=0;i<9;i++)if(!b[i]){b[i]=turn;const s=tttMinimax(b,me,turn==="X"?"O":"X",depth+1);b[i]="";best=turn===me?Math.max(best,s):Math.min(best,s)}
  return best}
function tttBot(b,sym,hard){
  const free=[];for(let i=0;i<9;i++)if(!b[i])free.push(i);
  if(!hard){ // easy: win/block sometimes, otherwise random
    if(R()<.5)return free[Math.floor(R()*free.length)]}
  let best=-99,mv=[];
  for(const i of free){b[i]=sym;const s=tttMinimax(b,sym,sym==="X"?"O":"X",1);b[i]="";if(s>best){best=s;mv=[i]}else if(s===best)mv.push(i)}
  return mv[Math.floor(R()*mv.length)]}
window.__ttt={winner:tttWinner,bot:tttBot};
TA.games.register({id:"tictactoe",nameKey:"g_ttt",descKey:"gd_ttt",icon:"grid",color:"#8B5CF6",cat:"board",modes:["bot","local","online"],minPlayers:2,maxPlayers:2,
 start(ctx){
  let hard=true,timer=null;
  ctx.onExit(()=>clearTimeout(timer));
  const wrap=h("div",{class:"bg-wrap"});ctx.mount.append(wrap);
  const init=()=>({b:Array(9).fill(""),turn:0,win:-1,line:[],sc:[0,0],round:1,seats:[0,1],first:0});
  const sym=p=>p===0?"X":"O";
  let S;
  const render=st=>{
    clearTimeout(timer);wrap.textContent="";
    if(ctx.mode==="bot"&&!st.started&&st.round===1&&st.b.every(x=>!x)&&!ctx._lvPicked){
      const mk=(k,v)=>h("button",{type:"button",class:hard===v?"on":"",id:"ttt_"+k,onclick:()=>{hard=v;ctx._lvPicked=true;render(S.get())}},t(k==="easy"?"bgEasy":"bgHard"));
      wrap.append(h("div",{class:"ttt-lv"},mk("easy",false),mk("hard",true)),h("p",{class:"bg-msg",text:t("bgYouX")}));
    }
    wrap.append(chips(ctx,st,i=>i===0?"#6D3FD6":"#E11D74"));
    const over=st.win>=0||st.win===-2;
    wrap.append(h("div",{class:"bg-msg",id:"tttMsg",text:over?(st.win===-2?t("bgDraw"):t("bgWins",{n:ctx.players[st.win].name})):(mine(ctx,st.turn)?t("gYourTurn"):(online(ctx)?t("bgWait"):t("gTurn",{n:ctx.players[st.turn].name})))}));
    const grid=h("div",{class:"ttt",id:"tttGrid"});
    st.b.forEach((v,i)=>grid.append(h("button",{type:"button",class:(v?v.toLowerCase():"")+(st.line.includes(i)?" win":""),"data-i":i,"aria-label":"cell "+(i+1),disabled:v||over||!mine(ctx,st.turn)?true:null,onclick:()=>play(i)},v)));
    wrap.append(h("div",{class:"bg-board"},grid));
    if(over){
      wrap.append(h("div",{class:"bg-dock"},h("button",{type:"button",class:"btn lg",id:"tttNext",onclick:nextRound,disabled:online(ctx)&&ctx.seat!==0?true:null},t("bgNext"))));
      if(!online(ctx)||ctx.seat===0){/* allow ending the session */}
    }else if(!st.b.some(x=>x)&&false){}
    else if(isBot(ctx,st.turn)&&driver(ctx,st.turn)){timer=setTimeout(()=>{const b=st.b.slice(),i=tttBot(b,sym(st.turn),hard);play(i,true)},550)}
  };
  function play(i,bot){
    const st=S.get();if(st.win!==-1||st.b[i]||(!bot&&!mine(ctx,st.turn)))return;
    const b=st.b.slice();b[i]=sym(st.turn);sfx("sent");
    const r=tttWinner(b);const ns=Object.assign({},st,{b,started:true});
    if(r){if(r.w==="-"){ns.win=-2}else{ns.win=st.turn;ns.sc=st.sc.slice();ns.sc[st.turn]++;ns.line=r.l}}
    else ns.turn=1-st.turn;
    S.set(ns);
  }
  function nextRound(){
    const st=S.get();const first=1-st.first;
    S.set({b:Array(9).fill(""),turn:first,win:-1,line:[],sc:st.sc,round:st.round+1,seats:[0,1],first,started:false});
  }
  S=mkSync(ctx,init,render);S.start();
  window.__tttCtx={play:i=>play(i),state:()=>S.get()};
 }});

/* ---- 3D pawn (SVG: ground shadow + shaded cone body + glossy sphere head) ---- */
const mixHex=(hex,k)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=k<0?0:255,q=Math.abs(k);return "rgb("+Math.round(r+(f-r)*q)+","+Math.round(g+(f-g)*q)+","+Math.round(b+(f-b)*q)+")"};
function pawnDefs(svg,el,cols){
  const d=el("defs",{});
  cols.forEach((c,i)=>{
    const g=el("radialGradient",{id:"pw"+i,cx:".35",cy:".3",r:".85"});g.append(el("stop",{offset:"0","stop-color":mixHex(c,.6)}),el("stop",{offset:"1","stop-color":mixHex(c,-.35)}));d.append(g);
    const l=el("linearGradient",{id:"pb"+i,x1:"0",x2:"1",y1:"0",y2:"0"});l.append(el("stop",{offset:"0","stop-color":mixHex(c,.25)}),el("stop",{offset:".5","stop-color":c}),el("stop",{offset:"1","stop-color":mixHex(c,-.5)}));d.append(l)});
  svg.append(d)}
function pawn(el,ci,sc){
  const g=el("g",{});
  g.append(el("ellipse",{cx:0,cy:.34,rx:.4,ry:.14,fill:"#000",opacity:.35}),
    el("path",{d:"M-.36 .34Q-.3 -.02 -.1 -.16L.1 -.16Q.3 -.02 .36 .34Z",fill:"url(#pb"+ci+")",stroke:"rgba(0,0,0,.35)","stroke-width":.03}),
    el("ellipse",{cx:0,cy:.33,rx:.38,ry:.08,fill:"#000",opacity:.25}),
    el("circle",{cx:0,cy:-.3,r:.26,fill:"url(#pw"+ci+")",stroke:"rgba(0,0,0,.35)","stroke-width":.03}),
    el("circle",{cx:-.08,cy:-.38,r:.07,fill:"#fff",opacity:.85}));
  g.setAttribute("transform","translate(0 -.08) scale("+(sc||1)+")");return g}
/* ================= SNAKES & LADDERS ================= */
const LAD={4:14,9:31,20:38,28:84,40:59,51:67,63:81,71:91};
const SNK={17:7,54:34,62:19,64:60,87:24,93:73,95:75,99:78};
function cellXY(n){ // n 1..100 -> col,row (row 0 = top)
  const i=n-1,rowB=Math.floor(i/10),colI=i%10,col=rowB%2===0?colI:9-colI;return [col,9-rowB]}
function snakeStep(pos,d){ // returns {pos,ev}
  let np=pos+d,ev="";
  if(np>100)return {pos,ev:"over"};
  if(LAD[np]){np=LAD[np];ev="ladder"}else if(SNK[np]){np=SNK[np];ev="snake"}
  return {pos:np,ev}}
window.__snake={step:snakeStep,LAD,SNK};
TA.games.register({id:"snakes",nameKey:"g_snakes",descKey:"gd_snakes",icon:"dice",color:"#16A34A",cat:"board",modes:["bot","local","online"],minPlayers:2,maxPlayers:4,
 start(ctx){
  let timer=null,busy=false;ctx.onExit(()=>clearTimeout(timer));
  const wrap=h("div",{class:"bg-wrap"});ctx.mount.append(wrap);
  const n=ctx.players.length;
  const init=()=>({pos:Array(n).fill(0),turn:0,win:-1,last:0,msg:"",seats:Array.from({length:n},(_,i)=>i)});
  let S;ctx.toast(t("bgSnakeHow"));
  const NS="http://www.w3.org/2000/svg";
  const el=(tag,a,...k)=>{const e=document.createElementNS(NS,tag);for(const x in a)e.setAttribute(x,a[x]);k.forEach(c=>e.append(c));return e};
  function boardSvg(st){
    const svg=el("svg",{viewBox:"0 0 100 100",id:"snBoard"});pawnDefs(svg,el,COL);
    for(let k=1;k<=100;k++){const [c,r]=cellXY(k);
      svg.append(el("rect",{x:c*10,y:r*10,width:10,height:10,fill:(c+r)%2?"#F3EDFD":"#FFFFFF",stroke:"#E4DAF8","stroke-width":.3}));
      const tx=el("text",{x:c*10+1,y:r*10+3.4,"font-size":2.7,fill:"#9B8BC4"});tx.textContent=k;svg.append(tx)}
    const ctr=k=>{const [c,r]=cellXY(k);return [c*10+5,r*10+5]};
    for(const a in LAD){const [x1,y1]=ctr(+a),[x2,y2]=ctr(LAD[a]);const dx=y2-y1,dy=x1-x2,L=Math.hypot(dx,dy)||1,ox=dx/L*1.6,oy=dy/L*1.6;
      svg.append(el("line",{x1:x1+ox,y1:y1+oy,x2:x2+ox,y2:y2+oy,stroke:"#B7791F","stroke-width":.9,"stroke-linecap":"round"}),el("line",{x1:x1-ox,y1:y1-oy,x2:x2-ox,y2:y2-oy,stroke:"#B7791F","stroke-width":.9,"stroke-linecap":"round"}));
      for(let s=.12;s<.95;s+=.14){const mx=x1+(x2-x1)*s,my=y1+(y2-y1)*s;svg.append(el("line",{x1:mx+ox,y1:my+oy,x2:mx-ox,y2:my-oy,stroke:"#D9A441","stroke-width":.7,"stroke-linecap":"round"}))}}
    for(const a in SNK){const [x1,y1]=ctr(+a),[x2,y2]=ctr(SNK[a]);const mx=(x1+x2)/2+(x1<x2?-6:6),my=(y1+y2)/2;
      svg.append(el("path",{d:`M${x1} ${y1} Q${mx} ${my-6} ${(x1+x2)/2} ${my} T${x2} ${y2}`,fill:"none",stroke:"#DC2626","stroke-width":2.2,"stroke-linecap":"round",opacity:.9}),
        el("path",{d:`M${x1} ${y1} Q${mx} ${my-6} ${(x1+x2)/2} ${my} T${x2} ${y2}`,fill:"none",stroke:"#FCA5A5","stroke-width":.7,"stroke-dasharray":"1.2 1.6","stroke-linecap":"round"}),
        el("circle",{cx:x1,cy:y1,r:2.2,fill:"#B91C1C"}),el("circle",{cx:x1-.7,cy:y1-.5,r:.5,fill:"#fff"}),el("circle",{cx:x1+.7,cy:y1-.5,r:.5,fill:"#fff"}))}
    st.pos.forEach((p,i)=>{
      const [c,r]=p>0?cellXY(p):[-0.6+i*0.9,10.3];const off=((i%2)*2.2-1.1)+0,offy=(Math.floor(i/2)*2.2-1.1);
      const x=p>0?c*10+5+off:c*10+5,y=p>0?r*10+5+offy:r*10+5;
      const g=el("g",{style:"transition:transform .35s",transform:"translate("+x+" "+y+") scale(4.6)"});g.dataset.p=i;g.append(pawn(el,i,1));svg.append(g)});
    svg.setAttribute("viewBox","0 0 100 106");
    const bar=el("text",{x:2,y:104,"font-size":3.2,fill:"#6F6885"});bar.textContent="▶ 1";svg.append(bar);
    return svg}
  const render=st=>{
    clearTimeout(timer);wrap.textContent="";
    const cur=st.turn,over=st.win>=0;
    wrap.append(chips(ctx,st,i=>COL[i]));
    wrap.append(h("div",{class:"bg-msg",id:"snMsg",text:over?t("bgWins",{n:ctx.players[st.win].name}):st.msg||(mine(ctx,cur)?t("gYourTurn"):(online(ctx)?t("bgWait"):t("gTurn",{n:ctx.players[cur].name})))}));
    wrap.append(h("div",{class:"bg-board"},boardSvg(st)));
    const canRoll=!over&&mine(ctx,cur)&&!busy;
    wrap.append(h("div",{class:"bg-dock"},diceBtn(ctx,btn=>roll(btn),st.last,canRoll),h("span",{class:"bg-msg",text:canRoll?t("bgRoll"):""})));
    if(over){ctx.over({win:ctx.mode==="solo"?true:(isBot(ctx,st.win)?false:true),title:t("bgWins",{n:ctx.players[st.win].name}),body:""});return}
    if(!over&&isBot(ctx,cur)&&driver(ctx,cur))timer=setTimeout(()=>roll(null),800);
  };
  function roll(btn){
    const st=S.get();if(st.win>=0||busy)return;if(btn&&!mine(ctx,st.turn))return;
    busy=true;
    const go=()=>{
      const d=1+Math.floor(R()*6);const cur=st.turn;
      const r=snakeStep(st.pos[cur],d);const pos=st.pos.slice();pos[cur]=r.pos;
      let msg=t("bgRolled",{n:d});if(r.ev==="snake")msg+=" · "+t("bgSnake");if(r.ev==="ladder")msg+=" · "+t("bgLadder");if(r.ev==="over")msg+=" · "+t("bgOver");
      const ns=Object.assign({},st,{pos,last:d,msg});
      if(r.pos===100)ns.win=cur;
      else if(d===6){ns.msg=msg+" · "+t("bgSixAgain")}
      else ns.turn=(cur+1)%n;
      busy=false;sfx(r.ev==="snake"?"endtone":"sent");S.set(ns)};
    const b=btn||document.getElementById("bgDice");
    if(b)rollAnim(b,go);else setTimeout(go,300);
  }
  S=mkSync(ctx,init,render);S.start();
  window.__snCtx={roll:()=>roll(null),state:()=>S.get()};
 }});

/* ================= LUDO ================= */
const TRACK=(()=>{const a=[];const add=(c,r)=>a.push([c,r]);
  for(let c=1;c<=5;c++)add(c,6);for(let r=5;r>=0;r--)add(6,r);add(7,0);add(8,0);
  for(let r=1;r<=5;r++)add(8,r);for(let c=9;c<=14;c++)add(c,6);add(14,7);add(14,8);
  for(let c=13;c>=9;c--)add(c,8);for(let r=9;r<=14;r++)add(8,r);add(7,14);add(6,14);
  for(let r=13;r>=9;r--)add(6,r);for(let c=5;c>=0;c--)add(c,8);add(0,7);add(0,6);return a})();
const START=[0,13,26,39];
const HOMECOL=[[[1,7],[2,7],[3,7],[4,7],[5,7]],[[7,1],[7,2],[7,3],[7,4],[7,5]],[[13,7],[12,7],[11,7],[10,7],[9,7]],[[7,13],[7,12],[7,11],[7,10],[7,9]]];
const QUAD=[[0,0],[9,0],[9,9],[0,9]];
const SAFE=new Set([0,8,13,21,26,34,39,47]);
const absOf=(c,rel)=>(START[c]+rel)%52;
function ludoXY(c,rel,k){ // c colour index, rel position (-1 yard), k token idx
  if(rel<0){const [qx,qy]=QUAD[c];return [qx+1.5+(k%2)*3+.5,qy+1.5+Math.floor(k/2)*3+.5]}
  if(rel<=50){const [x,y]=TRACK[absOf(c,rel)];return [x+.5,y+.5]}
  if(rel<56){const [x,y]=HOMECOL[c][rel-51];return [x+.5,y+.5]}
  const o=[[-.9,-.5],[.9,-.5],[-.9,.5],[.9,.5]][k];return [7.5+o[0]*.6+(c===0?-.7:c===2?.7:0),7.5+o[1]*.6+(c===1?-.7:c===3?.7:0)]}
function ludoMovable(st,p,d,colors){
  const out=[];for(let k=0;k<4;k++){const r=st.tok[p*4+k];
    if(r===56)continue;if(r===-1){if(d===6)out.push(k)}else if(r+d<=56)out.push(k)}
  return out}
function ludoApply(st,p,k,d,colors){
  const tok=st.tok.slice();const c=colors[p];let r=tok[p*4+k];const nr=r===-1?0:r+d;tok[p*4+k]=nr;let cut=false;
  if(nr<=50){const a=absOf(c,nr);if(!SAFE.has(a)){
    for(let q=0;q<colors.length;q++){if(q===p)continue;for(let j=0;j<4;j++){const rr=tok[q*4+j];if(rr>=0&&rr<=50&&absOf(colors[q],rr)===a){tok[q*4+j]=-1;cut=true}}}}}
  return {tok,cut,finished:nr===56}}
function ludoScore(st,p,k,d,colors){
  const c=colors[p];const r=st.tok[p*4+k];const nr=r===-1?0:r+d;const res=ludoApply(st,p,k,d,colors);
  let s=nr; if(res.cut)s+=100;if(nr===56)s+=80;if(r===-1)s+=50;if(r<=50&&nr>50)s+=30;if(nr<=50&&SAFE.has(absOf(c,nr)))s+=15;
  // danger: leaving a safe cell is slightly bad
  if(r>=0&&r<=50&&SAFE.has(absOf(c,r)))s-=8;
  return s}
window.__ludo={ludoMovable,ludoApply,TRACK,SAFE,absOf};
TA.games.register({id:"ludo",nameKey:"g_ludo",descKey:"gd_ludo",icon:"dice",color:"#EF4444",cat:"board",modes:["bot","local","online"],minPlayers:2,maxPlayers:4,
 start(ctx){
  let timer=null,busy=false;ctx.onExit(()=>clearTimeout(timer));
  const wrap=h("div",{class:"bg-wrap"});ctx.mount.append(wrap);
  const n=ctx.players.length;
  const colors=n===2?[0,2]:n===3?[0,1,2]:[0,1,2,3];
  const init=()=>({tok:Array(n*4).fill(-1),turn:0,dice:0,sixes:0,win:-1,msg:"",seats:colors.slice()});
  let S;ctx.toast(t("bgLudoHow"));
  const NS="http://www.w3.org/2000/svg";
  const el=(tag,a,...k)=>{const e=document.createElementNS(NS,tag);for(const x in a)e.setAttribute(x,a[x]);k.forEach(c=>e.append(c));return e};
  const LIGHT=["#FFCDD2","#C8E6C9","#FFF59D","#BBDEFB"];
  function boardSvg(st,movable){
    const svg=el("svg",{viewBox:"0 0 15 15",id:"ludoBoard"});pawnDefs(svg,el,COL);
    svg.append(el("rect",{x:0,y:0,width:15,height:15,fill:"#fff"}));
    QUAD.forEach((q,i)=>{svg.append(el("rect",{x:q[0],y:q[1],width:6,height:6,fill:COL[i]}),el("rect",{x:q[0]+.9,y:q[1]+.9,width:4.2,height:4.2,rx:.6,fill:"#fff",opacity:.92}));
      for(let k=0;k<4;k++){const [x,y]=ludoXY(i,-1,k);svg.append(el("circle",{cx:x,cy:y,r:.7,fill:LIGHT[i],stroke:COL[i],"stroke-width":.1}))}});
    TRACK.forEach(([x,y],i)=>{let fill="#fff";const si=START.indexOf(i);if(si>=0)fill=COL[si];
      svg.append(el("rect",{x,y,width:1,height:1,fill,stroke:"#D9D2EE","stroke-width":.06}));
      if(SAFE.has(i)&&si<0){const s=el("text",{x:x+.5,y:y+.78,"font-size":.8,"text-anchor":"middle",fill:"#9B8BC4"});s.textContent="★";svg.append(s)}});
    HOMECOL.forEach((cells,i)=>cells.forEach(([x,y])=>svg.append(el("rect",{x,y,width:1,height:1,fill:LIGHT[i],stroke:COL[i],"stroke-width":.08}))));
    svg.append(el("polygon",{points:"6,6 7.5,7.5 6,9",fill:COL[0]}),el("polygon",{points:"6,6 7.5,7.5 9,6",fill:COL[1]}),el("polygon",{points:"9,6 7.5,7.5 9,9",fill:COL[2]}),el("polygon",{points:"6,9 7.5,7.5 9,9",fill:COL[3]}));
    // tokens
    const items=[];
    for(let p=0;p<n;p++)for(let k=0;k<4;k++){const c=colors[p],r=st.tok[p*4+k];const [x,y]=ludoXY(c,r,k);items.push({p,k,c,r,x,y})}
    items.sort((a,b)=>(movable.some(m=>m.p===a.p&&m.k===a.k)?1:0)-(movable.some(m=>m.p===b.p&&m.k===b.k)?1:0));
    items.forEach(it=>{
      const can=movable.some(m=>m.p===it.p&&m.k===it.k);
      const g=el("g",{class:"tk","data-p":it.p,"data-k":it.k,style:"transition:transform .3s;cursor:"+(can?"pointer":"default")});
      g.setAttribute("transform",`translate(${it.x} ${it.y})`);
      if(can)g.append(el("circle",{r:.62,fill:"none",stroke:"#6D3FD6","stroke-width":.12,"stroke-dasharray":".25 .2"}));
      g.append(pawn(el,it.c,1.1));
      if(can){g.addEventListener("click",()=>pickMove(it.p,it.k));g.firstChild.animate([{r:.5},{r:.7},{r:.5}],{duration:900,iterations:Infinity})}
      svg.append(g)});
    return svg}
  const cols=i=>COL[colors[i]];
  const render=st=>{
    clearTimeout(timer);wrap.textContent="";
    const cur=st.turn,over=st.win>=0;
    const mv=(!over&&st.dice)?ludoMovable(st,cur,st.dice,colors).map(k=>({p:cur,k})):[];
    const humanPick=mv.length>1&&mine(ctx,cur);
    wrap.append(chips(ctx,st,cols));
    wrap.append(h("div",{class:"bg-msg",id:"ldMsg",text:over?t("bgWins",{n:ctx.players[st.win].name}):st.msg||(mine(ctx,cur)?t("gYourTurn"):(online(ctx)?t("bgWait"):t("gTurn",{n:ctx.players[cur].name})))}));
    wrap.append(h("div",{class:"bg-board"},boardSvg(st,humanPick?mv:[])));
    const canRoll=!over&&!st.dice&&mine(ctx,cur)&&!busy;
    wrap.append(h("div",{class:"bg-dock"},diceBtn(ctx,btn=>roll(btn),st.dice,canRoll),h("span",{class:"bg-msg",text:humanPick?t("bgPick"):(canRoll?t("bgRoll"):"")})));
    if(over){ctx.over({win:isBot(ctx,st.win)?false:true,title:t("bgWins",{n:ctx.players[st.win].name}),body:""});return}
    if(!driver(ctx,cur))return;
    if(!st.dice){if(isBot(ctx,cur))timer=setTimeout(()=>roll(null),800);return}
    if(!mv.length){timer=setTimeout(()=>pass(st,t("bgPass")),900);return}
    if(mv.length===1&&!(mine(ctx,cur)&&!isBot(ctx,cur)&&false)){timer=setTimeout(()=>doMove(cur,mv[0].k),isBot(ctx,cur)?700:450);return}
    if(isBot(ctx,cur)){timer=setTimeout(()=>{let best=-1e9,bk=mv[0].k;for(const m of mv){const s=ludoScore(st,cur,m.k,st.dice,colors)+R();if(s>best){best=s;bk=m.k}}doMove(cur,bk)},800)}
  };
  function pass(st,msg){const ns=Object.assign({},st,{dice:0,sixes:0,turn:(st.turn+1)%n,msg});S.set(ns)}
  function roll(btn){
    const st=S.get();if(st.win>=0||st.dice||busy)return;if(btn&&!mine(ctx,st.turn))return;
    busy=true;
    const go=()=>{busy=false;const d=1+Math.floor(R()*6);const s2=d===6?st.sixes+1:0;
      if(s2>=3){S.set(Object.assign({},st,{dice:0,sixes:0,turn:(st.turn+1)%n,msg:t("bgThree")}));return}
      sfx("sent");S.set(Object.assign({},st,{dice:d,sixes:s2,msg:t("bgRolled",{n:d})}))};
    const b=btn||document.getElementById("bgDice");
    if(b)rollAnim(b,go);else setTimeout(go,300)}
  function pickMove(p,k){const st=S.get();if(!st.dice||st.turn!==p||!mine(ctx,p))return;if(!ludoMovable(st,p,st.dice,colors).includes(k))return;doMove(p,k)}
  function doMove(p,k){
    const st=S.get();if(st.turn!==p||!st.dice)return;
    const d=st.dice;const r=ludoApply(st,p,k,d,colors);
    const ns=Object.assign({},st,{tok:r.tok,dice:0,msg:r.cut?t("bgCut"):""});
    let done=true;for(let j=0;j<4;j++)if(r.tok[p*4+j]!==56)done=false;
    if(done)ns.win=p;else if(d===6){ns.msg=(r.cut?t("bgCut")+" · ":"")+t("bgSixAgain")}else{ns.turn=(p+1)%n;ns.sixes=0}
    sfx(r.cut?"endtone":"sent");S.set(ns)}
  S=mkSync(ctx,init,render);S.start();
  window.__ludoCtx={roll:()=>roll(null),state:()=>S.get(),set:s=>S.local(s),colors};
 }});
})();

/* Titvi Carrom: physics canvas, 2 players (bot / same phone / online). Shooter's device simulates, final positions are synced. */
(function(){
"use strict";
if(!window.TA||!TA.games)return;
const {h,icon}=TU;const t=(k,v)=>TI.t(k,v);
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const seedP=new URLSearchParams(location.search).get("seed");
const baseRnd=seedP!=null?mulberry((+seedP||1)+31):Math.random;
const R=()=>(window.__rng?window.__rng():baseRnd());
const sfx=n=>{try{TU.sfx[n]&&TU.sfx[n]()}catch(e){}};
const online=ctx=>ctx.mode==="online";
const isBot=(ctx,p)=>!!(ctx.players[p]&&ctx.players[p].bot);
const mine=(ctx,p)=>online(ctx)?p===ctx.seat:!isBot(ctx,p);
const driver=(ctx,p)=>online(ctx)?p===ctx.seat:true;
TU.addStrings({
 mr:{g_carrom:"कॅरम",gd_carrom:"स्ट्रायकर मारा, कॉईन्स पॉकेट करा",crAim:"स्ट्रायकर मागे ओढा आणि सोडा",crPlace:"स्ट्रायकर सरकवा",crFoul:"फाऊल! स्ट्रायकर पॉकेटमध्ये",crQueen:"राणी पॉकेट! आता स्वतःचा कॉईन टाका",crQBack:"राणी परत मध्यावर",crWins:"{n} जिंकला! 🏆",crWhite:"पांढरे",crBlack:"काळे",crLeft:"शिल्लक",crRunning:"कॉईन्स हलत आहेत…",crQDone:"राणी मिळाली +3"},
 hi:{g_carrom:"कैरम",gd_carrom:"स्ट्राइकर मारें, गोटियाँ पॉकेट करें",crAim:"स्ट्राइकर को पीछे खींचें और छोड़ें",crPlace:"स्ट्राइकर सरकाएँ",crFoul:"फ़ाउल! स्ट्राइकर पॉकेट में",crQueen:"रानी पॉकेट! अब अपनी गोटी डालें",crQBack:"रानी वापस बीच में",crWins:"{n} जीता! 🏆",crWhite:"सफेद",crBlack:"काली",crLeft:"बाकी",crRunning:"गोटियाँ चल रही हैं…",crQDone:"रानी मिली +3"},
 en:{g_carrom:"Carrom",gd_carrom:"Flick the striker, pocket coins",crAim:"Pull the striker back and release",crPlace:"Slide the striker",crFoul:"Foul! Striker pocketed",crQueen:"Queen pocketed! Now cover it with your coin",crQBack:"Queen goes back to centre",crWins:"{n} wins! 🏆",crWhite:"White",crBlack:"Black",crLeft:"Left",crRunning:"Coins are moving…",crQDone:"Queen won +3"}});
TU.addCSS(`
.cr-board{width:min(96vw,60vh);aspect-ratio:1;margin:auto;display:block;touch-action:none;border-radius:16px;box-shadow:0 8px 24px rgba(75,33,168,.3)}
.cr-slide{padding:6px 22px;display:flex;align-items:center;gap:10px}
.cr-slide input{flex:1;accent-color:#7C3AED}
`,"cr-css");
/* ---- physics ---- */
const WALL=25,PR=50,RC=21,RS=29,FR=0.982;
const POCK=[[50,50],[950,50],[50,950],[950,950]];
function startState(){
  const x=[500],y=[500],types=[0];
  const ring=(n,rad,off,first)=>{for(let i=0;i<n;i++){const a=off+i*2*Math.PI/n;x.push(500+rad*Math.cos(a));y.push(500+rad*Math.sin(a))}};
  ring(6,RC*2+1,Math.PI/6,1);ring(12,RC*4+2,0,1);
  // assign colours alternately: index1..6 inner, 7..18 outer -> white 1..9, black 10..18 interleaved
  const col=[];for(let i=1;i<=18;i++)col.push(i%2?0:1);
  // reorder so ids 1..9 are white, 10..18 black
  const wi=[],bi=[];col.forEach((c,k)=>(c===0?wi:bi).push(k+1));
  const X=[500],Y=[500];
  wi.forEach(k=>{X.push(x[k]);Y.push(y[k])});bi.forEach(k=>{X.push(x[k]);Y.push(y[k])});
  return {x:X.map(Math.round),y:Y.map(Math.round),a:Array(19).fill(1),t:0,sc:[0,0],q:-1,qp:-1,win:-1,msg:"",n:0}}
function world(S,sx,sy,vx,vy){
  const b=[];
  for(let i=0;i<19;i++)if(S.a[i])b.push({id:i,x:S.x[i],y:S.y[i],vx:0,vy:0,r:RC,m:1});
  const st={id:99,x:sx,y:sy,vx,vy,r:RS,m:2.4};b.push(st);
  const W={b,st,pocketed:[],stIn:false,hits:0,
   tick(){
    let mv=0;for(const o of W.b)mv=Math.max(mv,Math.hypot(o.vx,o.vy));
    if(mv<0.12){for(const o of W.b)o.vx=o.vy=0;return false}
    const sub=Math.max(1,Math.ceil(mv/7));
    for(let s=0;s<sub;s++){
      for(const o of W.b){o.x+=o.vx/sub;o.y+=o.vy/sub;
        if(o.x<WALL+o.r){o.x=WALL+o.r;o.vx=Math.abs(o.vx)*.8}else if(o.x>1000-WALL-o.r){o.x=1000-WALL-o.r;o.vx=-Math.abs(o.vx)*.8}
        if(o.y<WALL+o.r){o.y=WALL+o.r;o.vy=Math.abs(o.vy)*.8}else if(o.y>1000-WALL-o.r){o.y=1000-WALL-o.r;o.vy=-Math.abs(o.vy)*.8}}
      for(let i=0;i<W.b.length;i++)for(let j=i+1;j<W.b.length;j++){
        const A=W.b[i],B=W.b[j],dx=B.x-A.x,dy=B.y-A.y,d=A.r+B.r,d2=dx*dx+dy*dy;
        if(d2>=d*d||d2===0)continue;
        const dist=Math.sqrt(d2),nx=dx/dist,ny=dy/dist,ov=d-dist,tm=A.m+B.m;
        A.x-=nx*ov*B.m/tm;A.y-=ny*ov*B.m/tm;B.x+=nx*ov*A.m/tm;B.y+=ny*ov*A.m/tm;
        const rv=(B.vx-A.vx)*nx+(B.vy-A.vy)*ny;
        if(rv<0){const j2=-(1+.92)*rv/(1/A.m+1/B.m);A.vx-=j2*nx/A.m;A.vy-=j2*ny/A.m;B.vx+=j2*nx/B.m;B.vy+=j2*ny/B.m;W.hits++}}
      for(let i=W.b.length-1;i>=0;i--){const o=W.b[i];
        for(const[px,py]of POCK){if(Math.hypot(o.x-px,o.y-py)<PR-5){if(o.id===99)W.stIn=true;else W.pocketed.push(o.id);W.b.splice(i,1);break}}}
    }
    for(const o of W.b){o.vx*=FR;o.vy*=FR}
    return true}};
  return W}
function runAll(W){let n=0;while(W.tick()&&n++<2500);return W}
function applyWorld(S,W){
  const x=S.x.slice(),y=S.y.slice(),a=S.a.slice();
  for(let i=0;i<19;i++)if(S.a[i]){const o=W.b.find(q=>q.id===i);if(!o)a[i]=0;else{x[i]=Math.round(o.x*10)/10;y[i]=Math.round(o.y*10)/10}}
  return {x,y,a}}
const owns=(p,i)=>p===0?(i>=1&&i<=9):(i>=10&&i<=18);
const BASE=p=>p===0?830:170;
function centerFree(S){ // find a free spot near centre
  for(const [dx,dy] of [[0,0],[0,50],[0,-50],[50,0],[-50,0],[50,50],[-50,-50],[0,100],[0,-100]]){
    let ok=true;for(let i=1;i<19;i++)if(S.a[i]&&Math.hypot(S.x[i]-500-dx,S.y[i]-500-dy)<RC*2+2){ok=false;break}
    if(ok)return [500+dx,500+dy]}
  return [500,500]}
/* rules: returns new state after a shot by p */
function resolve(S,W,p){
  const ap=applyWorld(S,W);let ns=Object.assign({},S,ap);ns.sc=S.sc.slice();ns.n=S.n+1;
  const pk=W.pocketed;let ownIn=0,oppIn=0,queenIn=false,msg="";
  pk.forEach(i=>{if(i===0)queenIn=true;else if(owns(p,i))ownIn++;else oppIn++});
  ns.sc[p]+=ownIn;ns.sc[1-p]+=oppIn;
  let again=ownIn>0&&!W.stIn;
  const placeBack=i=>{const [cx,cy]=centerFree(ns);ns.x[i]=cx;ns.y[i]=cy;ns.a[i]=1};
  // pending queen cover from previous shot
  if(S.qp===p){
    if(ownIn>0&&!W.stIn){ns.q=p;ns.sc[p]+=3;ns.qp=-1;msg=t("crQDone")}
    else{ns.qp=-1;placeBack(0);msg=t("crQBack");again=false}
  }
  if(queenIn){
    if(S.qp===p){placeBack(0);ns.qp=-1}
    else if(ownIn>0&&!W.stIn){ns.q=p;ns.sc[p]+=3;msg=t("crQDone")}
    else if(W.stIn){placeBack(0);msg=t("crFoul")}
    else{ns.qp=p;again=true;msg=t("crQueen")}}
  if(W.stIn){
    msg=t("crFoul");again=false;
    // return one own pocketed coin
    const own=[];for(let i=1;i<19;i++)if(!ns.a[i]&&owns(p,i)&&!pk.includes(i))own.push(i);
    if(!own.length)for(let i=1;i<19;i++)if(!ns.a[i]&&owns(p,i))own.push(i);
    if(own.length){const i=own[0];placeBack(i);if(ns.sc[p]>0)ns.sc[p]--}
    if(ns.qp===p){ns.qp=-1;if(!ns.a[0])placeBack(0)}}
  ns.t=again?p:1-p;
  ns.msg=msg;
  // win check
  const done=q=>{for(let i=1;i<19;i++)if(owns(q,i)&&ns.a[i])return false;return !ns.a[0]&&ns.qp===-1};
  const order=[p,1-p];
  for(const q of order)if(done(q)){ns.win=q;break}
  if(ns.win<0){let any=false;for(let i=0;i<19;i++)if(ns.a[i])any=true;if(!any)ns.win=ns.sc[0]>=ns.sc[1]?0:1}
  return ns}
/* ---- bot ---- */
function botShot(S,p,easy){
  const cands=[];const by=BASE(p);
  const own=[];for(let i=1;i<19;i++)if(S.a[i]&&owns(p,i))own.push(i);
  if(S.a[0])own.push(0);
  if(S.qp===p&&!own.length&&S.a[0]){}
  const xs=[200,340,500,660,800];
  for(const i of own)for(const pk of POCK){
    const dx=pk[0]-S.x[i],dy=pk[1]-S.y[i],dl=Math.hypot(dx,dy)||1;
    const gx=S.x[i]-dx/dl*(RC+RS-2),gy=S.y[i]-dy/dl*(RC+RS-2);
    for(const sx of xs){
      const ax=gx-sx,ay=gy-by,al=Math.hypot(ax,ay);if(al<30)continue;
      if(p===0&&ay>-10)continue;if(p===1&&ay<10)continue;
      // cut angle penalty
      const cut=Math.abs((ax/al)*(dx/dl)+(ay/al)*(dy/dl));
      if(cut<.35)continue;
      cands.push({i,sx,ang:Math.atan2(ay,ax),dist:al+Math.hypot(dx,dy),cut})}}
  cands.sort((a,b)=>(a.dist/Math.max(.4,a.cut))-(b.dist/Math.max(.4,b.cut)));
  let best=null,bs=-1e9;const top=cands.slice(0,easy?14:34);const res=[];
  for(const c of top){
    for(const pw of(easy?[.6]:[.5,.75])){
      const ang=c.ang+(easy?(R()-.5)*.12:(R()-.5)*.01),v=5+29*pw;
      const W=runAll(world(S,c.sx,by,Math.cos(ang)*v,Math.sin(ang)*v));
      let s=0;W.pocketed.forEach(k=>{if(k===0)s+=4;else if(owns(p,k))s+=10;else s-=8});if(W.stIn)s-=15;
      s+=R()*.5;res.push({s,c,ang,v});if(s>bs){bs=s;best=res[res.length-1]}}}
  if(!best||bs<=0.6){ // fallback: aim at nearest own coin
    const i=own[0]!=null?own[Math.floor(R()*own.length)]:1,sx=xs[Math.floor(R()*5)];
    const ang=Math.atan2(S.y[i]-by,S.x[i]-sx);return {sx,ang,v:5+29*.55}}
  return {sx:best.c.sx,ang:best.ang,v:best.v}}
window.__carrom={startState,world,runAll,resolve,botShot,applyWorld};
/* ---- game ---- */
TA.games.register({id:"carrom",nameKey:"g_carrom",descKey:"gd_carrom",icon:"carrom",color:"#B45309",cat:"board",modes:["bot","local","online"],minPlayers:2,maxPlayers:2,
 start(ctx){
  let S=null,sx=500,raf=0,anim=null,drag=null,timer=null,easy=false;
  ctx.onExit(()=>{cancelAnimationFrame(raf);clearTimeout(timer)});
  const wrap=h("div",{class:"bg-wrap"});ctx.mount.append(wrap);
  const canvas=h("canvas",{class:"cr-board",id:"crBoard",width:700,height:700});
  const chipsEl=h("div",{class:"bg-chips"}),msgEl=h("div",{class:"bg-msg",id:"crMsg"});
  const slide=h("input",{type:"range",min:180,max:820,value:500,id:"crSlide","aria-label":t("crPlace"),oninput:e=>{sx=+e.target.value;draw()}});
  const slideBox=h("div",{class:"cr-slide"},icon("arrow_left",18),slide,icon("arrow_right",18));
  wrap.append(chipsEl,msgEl,h("div",{class:"bg-board"},canvas),slideBox);
  const cx=canvas.getContext("2d");
  const set=s=>{S=s;if(online(ctx))ctx.room.push(s);sync()};
  const init=()=>startState();
  if(online(ctx)){S=ctx.room.state;ctx.room.onState(s=>{if(anim)return;S=s;sync()});if(!S&&ctx.seat===0){S=init();ctx.room.push(S)}}else{S=init();const sv=TA.games.loadSave(ctx);if(sv&&sv.win===-1&&sv.a&&sv.a.length===S.a.length){S=sv;setTimeout(()=>ctx.toast(t("gResumed")),400)}}
  const k=700/1000;
  function draw(){
    cx.setTransform(k,0,0,k,0,0);cx.clearRect(0,0,1000,1000);
    {const fg=cx.createLinearGradient(0,0,1000,1000);fg.addColorStop(0,"#9a5b2a");fg.addColorStop(.5,"#6b3a14");fg.addColorStop(1,"#8a4f22");cx.fillStyle=fg;cx.fillRect(0,0,1000,1000);
    cx.fillStyle="rgba(255,255,255,.12)";cx.fillRect(0,0,1000,6);cx.fillRect(0,0,6,1000);}
    {const bg=cx.createRadialGradient(500,420,80,500,500,720);bg.addColorStop(0,"#fff4d6");bg.addColorStop(1,"#efd29a");cx.fillStyle=bg;cx.beginPath();cx.roundRect(WALL,WALL,1000-2*WALL,1000-2*WALL,14);cx.fill();
    cx.strokeStyle="rgba(0,0,0,.35)";cx.lineWidth=6;cx.stroke();}
    cx.strokeStyle="#b5532e";cx.lineWidth=4;cx.beginPath();cx.arc(500,500,160,0,7);cx.stroke();cx.beginPath();cx.arc(500,500,28,0,7);cx.stroke();
    for(const p of[0,1]){const y=BASE(p);cx.beginPath();cx.moveTo(180,y-33);cx.lineTo(820,y-33);cx.moveTo(180,y+33);cx.lineTo(820,y+33);cx.stroke();
      cx.fillStyle="#E11D74";[180,820].forEach(x=>{cx.beginPath();cx.arc(x,y,33,0,7);cx.stroke()})}
    for(const[px,py]of POCK){const pg=cx.createRadialGradient(px,py,PR*.2,px,py,PR);pg.addColorStop(0,"#000");pg.addColorStop(1,"#2a1a10");cx.fillStyle=pg;cx.beginPath();cx.arc(px,py,PR,0,7);cx.fill();cx.strokeStyle="rgba(255,255,255,.25)";cx.lineWidth=3;cx.stroke()}
    const bodies=anim?anim.W.b:null;
    const coin=(x,y,i)=>{
      const base=i===0?"#E11D74":i<=9?"#F7F1E4":"#2B1B57",edge=i===0?"#7a0e41":i<=9?"#b9ad92":"#07030f";
      cx.beginPath();cx.arc(x+4,y+9,RC,0,7);cx.fillStyle="rgba(0,0,0,.35)";cx.fill();
      cx.beginPath();cx.arc(x,y+5,RC,0,7);cx.fillStyle=edge;cx.fill();
      const g=cx.createRadialGradient(x-RC*.35,y-RC*.4,RC*.1,x,y,RC);g.addColorStop(0,i===0?"#ff6aa8":i<=9?"#ffffff":"#5a42a8");g.addColorStop(1,base);
      cx.beginPath();cx.arc(x,y,RC,0,7);cx.fillStyle=g;cx.fill();cx.lineWidth=2.5;cx.strokeStyle=edge;cx.stroke();
      cx.beginPath();cx.arc(x,y,RC*.55,0,7);cx.strokeStyle=i<=9&&i>0?"rgba(120,100,70,.45)":"rgba(255,255,255,.3)";cx.lineWidth=2;cx.stroke()};
    if(bodies){for(const o of bodies)if(o.id!==99)coin(o.x,o.y,o.id)}else for(let i=0;i<19;i++)if(S.a[i])coin(S.x[i],S.y[i],i);
    // striker
    let st=null;if(anim)st=anim.W.b.find(o=>o.id===99);else if(S.win<0&&S.qp!==undefined)st={x:sx,y:BASE(S.t)};
    if(st){cx.beginPath();cx.arc(st.x+5,st.y+11,RS,0,7);cx.fillStyle="rgba(0,0,0,.35)";cx.fill();cx.beginPath();cx.arc(st.x,st.y+6,RS,0,7);cx.fillStyle="#3b1485";cx.fill();
      const sg=cx.createRadialGradient(st.x-RS*.35,st.y-RS*.4,RS*.1,st.x,st.y,RS);sg.addColorStop(0,"#c9a8ff");sg.addColorStop(1,"#6d28d9");cx.beginPath();cx.arc(st.x,st.y,RS,0,7);cx.fillStyle=sg;cx.fill();cx.lineWidth=5;cx.strokeStyle="#fff";cx.stroke();cx.beginPath();cx.arc(st.x,st.y,RS*.45,0,7);cx.fillStyle="rgba(255,255,255,.55)";cx.fill()}
    if(drag&&!anim){
      const by=BASE(S.t),dx=drag.x-sx,dy=drag.y-by,l=Math.min(Math.hypot(dx,dy),220);
      if(l>8){const a=Math.atan2(-dy,-dx);cx.strokeStyle="rgba(124,58,237,.75)";cx.lineWidth=5;cx.setLineDash([14,12]);cx.beginPath();cx.moveTo(sx,by);cx.lineTo(sx+Math.cos(a)*(120+l*3),by+Math.sin(a)*(120+l*3));cx.stroke();cx.setLineDash([]);
        cx.strokeStyle="#E11D74";cx.lineWidth=8;cx.beginPath();cx.moveTo(sx,by);cx.lineTo(sx-Math.cos(a)*l*.8,by-Math.sin(a)*l*.8);cx.stroke()}}}
  function sync(){
    if(!S)return;clearTimeout(timer);if(!online(ctx)&&!anim)TA.games.writeSave(ctx,S);
    chipsEl.textContent="";
    [0,1].forEach(i=>chipsEl.append(h("span",{class:"gz-chip"+(S.t===i&&S.win<0?" turn":""),id:"crChip"+i},h("i",{style:"background:"+(i===0?"#fff;border:1px solid #888":"#2B1B57")}),ctx.players[i].name+" · "+S.sc[i])));
    const over=S.win>=0;
    msgEl.textContent=over?t("crWins",{n:ctx.players[S.win].name}):anim?t("crRunning"):S.msg?S.msg+" · "+(mine(ctx,S.t)?t("gYourTurn"):""):mine(ctx,S.t)?t("gYourTurn")+" · "+t("crAim"):(online(ctx)?t("bgWait"):t("gTurn",{n:ctx.players[S.t].name}));
    slideBox.hidden=over||anim||!mine(ctx,S.t);
    slide.value=sx;
    draw();
    if(over){ctx.over({win:online(ctx)?S.win===ctx.seat:S.win===0||ctx.mode!=="bot",title:t("crWins",{n:ctx.players[S.win].name}),body:S.sc[0]+" – "+S.sc[1]});return}
    if(isBot(ctx,S.t)&&driver(ctx,S.t)&&!anim)timer=setTimeout(()=>{const s=botShot(S,S.t,easy);sx=s.sx;shoot(s.sx,s.ang,s.v)},900)}
  function shoot(x,ang,v){
    if(anim)return;const p=S.t;const W=world(S,x,BASE(p),Math.cos(ang)*v,Math.sin(ang)*v);
    anim={W,p};sync();sfx("sent");
    const frame=()=>{let moving=true;for(let i=0;i<2&&moving;i++)moving=W.tick();draw();
      if(moving){raf=requestAnimationFrame(frame);return}
      const ns=resolve(S,W,p);anim=null;sx=500;set(ns)};
    raf=requestAnimationFrame(frame)}
  const pt=e=>{const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*1000,y:(e.clientY-r.top)/r.height*1000}};
  canvas.addEventListener("pointerdown",e=>{if(anim||S.win>=0||!mine(ctx,S.t))return;canvas.setPointerCapture(e.pointerId);drag=pt(e);draw()});
  canvas.addEventListener("pointermove",e=>{if(!drag)return;drag=pt(e);draw()});
  const up=e=>{if(!drag)return;const d=pt(e);drag=null;const by=BASE(S.t),dx=d.x-sx,dy=d.y-by,l=Math.hypot(dx,dy);
    if(l<18){draw();return}
    const pw=Math.min(l,220)/220;shoot(sx,Math.atan2(-dy,-dx),5+29*pw)};
  canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",()=>{drag=null;draw()});
  sync();
  window.__carromCtx={state:()=>S,shoot:(x,a,v)=>{sx=x;shoot(x,a,v)},busy:()=>!!anim};
 }});
TU.addIcons({carrom:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="12" r="3"/><circle cx="7" cy="7" r="1.2"/><circle cx="17" cy="7" r="1.2"/><circle cx="7" cy="17" r="1.2"/><circle cx="17" cy="17" r="1.2"/>',arrow_left:'<path d="M15 6l-6 6 6 6"/>',arrow_right:'<path d="M9 6l6 6-6 6"/>'});
})();

/* Titvi Cricket: pseudo-3D batting game (behind-the-batsman view) on the shared arena framework.
   You bat, the computer bowls. Chase a target in 2 or 5 overs with limited wickets.
   Controls: tap = straight drive, swipe left/right = side shots, swipe up = lofted shot. Timing decides the result.
   Test hooks: window.__arcade.cricket (state, pick, bowl, swing, forceOutcome, ...). */
(function(){
"use strict";
if(!window.TA||!TA.games||!TA.arcade)return;
const {h}=TU;const t=(k,v)=>TI.t(k,v);
const K=TA.arcade;
const {SND,tone,noise,rrect,clamp,lerp,TAU,vib}=K;

TU.addIcons({cricket:'<path d="M14.5 3.5l6 6-8.5 8.5-3-3zM9 15l-4.5 4.5M3.5 20.5l2-2"/><circle cx="18" cy="18" r="2.4"/>'});
TU.addStrings({
 mr:{g_cricket:"क्रिकेट",gd_cricket:"चेंडू टोलवा, लक्ष्य गाठा",
  ckHint:"तुम्ही फलंदाज आहात. येणारा चेंडू योग्य वेळी टोलवा. स्क्रीनवर टॅप = सरळ फटका, डावीकडे/उजवीकडे स्वाइप = बाजूचे फटके, वर स्वाइप = उंच फटका (षटकार). वेळ अचूक साधा; खूप लवकर किंवा उशिरा मारल्यास चेंडू हुकतो. यष्टींवर येणारा चेंडू सोडू नका, तो बोल्ड करतो!",
  ckPick:"सामना निवडा",ckOvers:"{n} षटके",ckWkts:"{n} विकेट",ckTarget:"लक्ष्य {n}",ckNeed:"{r} धावा हव्यात, {b} चेंडू",ckOv:"षट. {o}",
  ckSix:"षटकार!",ckFour:"चौकार!",ckOne:"१ धाव",ckTwo:"२ धावा",ckDot:"निर्धाव",ckBowled:"त्रिफळाचीत!",ckLbw:"पायचीत!",ckCaught:"झेलबाद!",ckWide:"वाइड +१",
  ckLeave:"सोडला",ckMiss:"हुकला",ckPerfect:"अचूक वेळ!",ckGood:"छान वेळ",ckEarly:"लवकर",ckLate:"उशिरा",ckTooEarly:"खूप लवकर",ckTooLate:"खूप उशिरा",
  ckWin:"विजय! लक्ष्य गाठले",ckLoss:"लक्ष्य हुकले",ckResult:"{r}/{w} · लक्ष्य {t}",ckSwipe:"स्वाइप / टॅप करा",ckLevel:"पातळी {n}"},
 hi:{g_cricket:"क्रिकेट",gd_cricket:"गेंद घुमाएँ, लक्ष्य पाएँ",
  ckHint:"आप बल्लेबाज़ हैं। आती गेंद को सही समय पर मारें। टैप = सीधा शॉट, बाएँ/दाएँ स्वाइप = साइड शॉट, ऊपर स्वाइप = ऊँचा शॉट (छक्का)। टाइमिंग सही रखें; बहुत जल्दी या देर से मारने पर गेंद छूट जाती है। स्टंप पर आती गेंद न छोड़ें, वरना बोल्ड!",
  ckPick:"मैच चुनें",ckOvers:"{n} ओवर",ckWkts:"{n} विकेट",ckTarget:"लक्ष्य {n}",ckNeed:"{r} रन चाहिए, {b} गेंद",ckOv:"ओवर {o}",
  ckSix:"छक्का!",ckFour:"चौका!",ckOne:"1 रन",ckTwo:"2 रन",ckDot:"डॉट बॉल",ckBowled:"बोल्ड!",ckLbw:"एलबीडब्ल्यू!",ckCaught:"कैच आउट!",ckWide:"वाइड +1",
  ckLeave:"छोड़ दी",ckMiss:"चूक गए",ckPerfect:"सटीक टाइमिंग!",ckGood:"अच्छी टाइमिंग",ckEarly:"जल्दी",ckLate:"देर से",ckTooEarly:"बहुत जल्दी",ckTooLate:"बहुत देर",
  ckWin:"जीत! लक्ष्य पूरा",ckLoss:"लक्ष्य चूका",ckResult:"{r}/{w} · लक्ष्य {t}",ckSwipe:"स्वाइप / टैप करें",ckLevel:"स्तर {n}"},
 en:{g_cricket:"Cricket",gd_cricket:"Hit the ball, chase the target",
  ckHint:"You are the batsman. Hit each ball with good timing. Tap = straight drive, swipe left/right = side shots, swipe up = lofted shot (sixes!). Time it right: too early or too late and you miss. Don't leave balls that are heading for the stumps, they will bowl you!",
  ckPick:"Choose your match",ckOvers:"{n} overs",ckWkts:"{n} wickets",ckTarget:"Target {n}",ckNeed:"Need {r} off {b}",ckOv:"Ov {o}",
  ckSix:"SIX!",ckFour:"FOUR!",ckOne:"1 run",ckTwo:"2 runs",ckDot:"Dot ball",ckBowled:"BOWLED!",ckLbw:"LBW!",ckCaught:"CAUGHT!",ckWide:"Wide +1",
  ckLeave:"Left alone",ckMiss:"Missed",ckPerfect:"Perfect timing!",ckGood:"Good timing",ckEarly:"Early",ckLate:"Late",ckTooEarly:"Too early",ckTooLate:"Too late",
  ckWin:"Won! Target chased",ckLoss:"Target missed",ckResult:"{r}/{w} · target {t}",ckSwipe:"Swipe / tap to hit",ckLevel:"Level {n}"}
});

/* ---------------- constants ---------------- */
const STUMP_H=.5,STUMP_HALF=.115,PITCH_HALF=.22,BAT_LANE=-.42;
const DL={tap:0,up:0,left:-.5,right:.5};
const FIELD=[[-1.45,.35],[-1.15,1.3],[-.55,2.2],[.1,2.65],[.65,2.3],[1.15,1.4],[1.5,.4],[-.7,.75],[.8,.9]];
const NOM={tap:[0,1.7],up:[.05,2.4],left:[-1.2,1.1],right:[1.2,1.1]};
const BALLS_PER_OVER=6;
const LSKEY="titvi.cricket.lvl",OVKEY="titvi.cricket.overs";
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:+v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}};
const dG=gd=>1+1.4*gd;           /* field depth -> camera distance */
const dZ=z=>1+3*(1-z);           /* pitch position -> camera distance */

function cricketGame(env){
  const rnd=env.rnd,ctx=env.ctx;
  let W=0,H=0,cx=0,yH=0,yN=0,Hu=0,Wp=0,bg=null;
  let PX=0,PY=0,PS=1;
  const proj=(lane,d,hgt)=>{PS=1/d;PX=cx+lane*Wp*PS;PY=yH+(yN-yH)*PS-hgt*Hu*PS};

  /* match state */
  let level=clamp(ls.get(LSKEY,1),1,10),overs=0,totalBalls=0,maxW=3,target=0,runs=0,wkts=0,balls=0,hist=[],phase="pick",over=false;
  let pendingForce=null,lastKind="",lastRuns=0,wides=0;
  /* delivery */
  let T=1.4,bt=0,pt=0,l0=0,l1=0,bz=.65,h0=.9,hc=.3,hop=.15,swingAmt=0,dType="normal";
  let swung=false,swDir="tap",swT=-1,swE=0,swQ=3,contactAt=0,contactDone=false,swStart=0;
  let bx=0,by=0,bsx=0,bsy=0,bz2=0;           /* screen position of ball (+shadow) */
  const trail=new Float32Array(20),TL=10;let trN=0,trAcc=0;
  /* flight after contact */
  let ftk="",ft=0,fdur=1,gx0=0,gd0=0,h0f=0,tx=0,ty=0,peak=0,ground=true,fOut=null,ballShow=true,ballFade=1;
  /* stumps */
  let stumpHit=false,stumpT=0;
  /* input */
  let armed=false,ax0=0,ay0=0,aT=0,picks=[];
  /* commentary */
  let cmT=0,cmText="",cmSub="",cmCol="#fff",resT=0,resKind="";
  const api={};

  /* ------------ geometry baking ------------ */
  function bake(){
    const d=env.dpr||1;bg=document.createElement("canvas");bg.width=Math.max(2,Math.round(W*d));bg.height=Math.max(2,Math.round(H*d));
    const g=bg.getContext("2d");g.setTransform(d,0,0,d,0,0);
    const sk=g.createLinearGradient(0,0,0,yH);sk.addColorStop(0,"#07031a");sk.addColorStop(.6,"#1d0b45");sk.addColorStop(1,"#4a1d99");g.fillStyle=sk;g.fillRect(0,0,W,yH+2);
    /* stands + crowd */
    const sTop=yH-H*.2;const st=g.createLinearGradient(0,sTop,0,yH);st.addColorStop(0,"#20103f");st.addColorStop(1,"#3a1c72");g.fillStyle=st;g.fillRect(0,sTop,W,yH-sTop+1);
    const pal=["#ff4dd8","#38e1ff","#ffd93d","#a78bfa","#ffffff","#7CFC9A"];let seed=7;const rr=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
    const rows=8,rh=(yH-sTop)/rows;
    for(let r=0;r<rows;r++){const y=sTop+r*rh+rh*.55,sz=1.6+r*.28;for(let x=3+rr()*4;x<W;x+=sz*2.5+2){g.globalAlpha=.45+rr()*.5;g.fillStyle=pal[Math.floor(rr()*pal.length)];g.beginPath();g.arc(x,y+rr()*2,sz,0,TAU);g.fill()}}
    g.globalAlpha=1;
    g.fillStyle="rgba(10,4,30,.55)";g.fillRect(0,yH-3,W,5);
    /* floodlight glows */
    g.globalCompositeOperation="lighter";
    [[.06,.02],[.94,.02],[.3,0],[.7,0]].forEach(p=>{const gl=g.createRadialGradient(W*p[0],H*p[1],0,W*p[0],H*p[1],H*.32);gl.addColorStop(0,"rgba(190,160,255,.55)");gl.addColorStop(.4,"rgba(120,70,255,.18)");gl.addColorStop(1,"rgba(120,70,255,0)");g.fillStyle=gl;g.fillRect(0,0,W,yH+H*.1)});
    g.globalCompositeOperation="source-over";
    /* grass stripes (perspective bands) */
    const gr=g.createLinearGradient(0,yH,0,H);gr.addColorStop(0,"#0c4d33");gr.addColorStop(1,"#17804f");g.fillStyle=gr;g.fillRect(0,yH,W,H-yH);
    let dd=14,k=0;
    while(dd>.4){const d2=dd*.84,y1=yH+(yN-yH)/dd,y2=yH+(yN-yH)/d2;if(k%2===0){g.fillStyle="rgba(255,255,255,.055)";g.fillRect(0,y1,W,Math.min(H,y2)-y1+1)}dd=d2;k++}
    /* boundary rope (ellipse on the ground) */
    const ring=(lw,col)=>{g.beginPath();for(let i=0;i<=64;i++){const a=Math.PI*i/64,gx=1.78*Math.cos(a),gd=2.95*Math.sin(a);proj(gx,dG(gd),0);if(i===0)g.moveTo(PX,PY);else g.lineTo(PX,PY)}g.lineWidth=lw;g.strokeStyle=col;g.stroke()};
    ring(7,"rgba(160,110,255,.28)");ring(3,"rgba(255,255,255,.88)");
    /* 30-yard circle (dashed) */
    g.setLineDash([6,8]);g.beginPath();for(let i=0;i<=48;i++){const a=Math.PI*i/48,gx=1.1*Math.cos(a),gd=1.7*Math.sin(a);proj(gx,dG(gd),0);if(i===0)g.moveTo(PX,PY);else g.lineTo(PX,PY)}g.lineWidth=1.4;g.strokeStyle="rgba(255,255,255,.3)";g.stroke();g.setLineDash([]);
    /* pitch */
    const pz=(z,half)=>{proj(half,dZ(z),0);return[PX,PY]};
    const a=pz(-.12,-PITCH_HALF),b=pz(-.12,PITCH_HALF),c=pz(1.12,PITCH_HALF),e=pz(1.12,-PITCH_HALF);
    const pg=g.createLinearGradient(0,a[1],0,e[1]);pg.addColorStop(0,"#c9a66b");pg.addColorStop(1,"#e6c88d");
    g.fillStyle=pg;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(e[0],e[1]);g.closePath();g.fill();
    g.strokeStyle="rgba(90,60,20,.35)";g.lineWidth=1.2;g.stroke();
    g.strokeStyle="rgba(255,255,255,.9)";[0,1].forEach(z=>{const p=pz(z,-PITCH_HALF-.05),q=pz(z,PITCH_HALF+.05);g.lineWidth=Math.max(1.5,3/dZ(z));g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()});
    /* vignette */
    const vg=g.createRadialGradient(W/2,H*.55,H*.25,W/2,H*.55,H*.85);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(8,2,26,.6)");g.fillStyle=vg;g.fillRect(0,0,W,H);
  }

  /* ------------ match flow ------------ */
  const ovStr=()=>Math.floor(balls/BALLS_PER_OVER)+"."+(balls%BALLS_PER_OVER);
  function hud(){env.hud(runs+"/"+wkts,t("ckOv",{o:ovStr()}),t("arLv",{n:level}))}
  function pick(n){
    if(phase!=="pick")return;overs=n;totalBalls=n*BALLS_PER_OVER;maxW=n>=5?4:3;ls.set(OVKEY,n);
    target=Math.max(6,Math.round(totalBalls*(1.15+.13*level)));runs=0;wkts=0;balls=0;hist=[];over=false;hud();SND.click&&SND.click();startRun()}
  function makeDelivery(){
    const r=rnd(),lv=level;
    dType=r<.2?"fast":r<.4?"slow":r<.55?"yorker":r<.7?"bouncer":"normal";
    const base=lerp(1.55,1.0,clamp((lv-1)/9,0,1));
    T=base*(dType==="fast"?.8:dType==="slow"?1.25:dType==="yorker"?.92:1);
    l0=(rnd()-.5)*.3;
    const onT=rnd()<.62;l1=onT?(rnd()-.5)*.36:(rnd()<.5?-1:1)*(.3+rnd()*.5);
    bz=dType==="yorker"?.86+rnd()*.04:dType==="bouncer"?.42+rnd()*.08:.6+rnd()*.14;
    hc=dType==="yorker"?.05:dType==="bouncer"?.85+rnd()*.25:.18+rnd()*.2;
    h0=.9;hop=.12+rnd()*.1;swingAmt=(rnd()-.5)*.5*(.35+lv*.09);
  }
  const laneAt=z=>lerp(l0,l1,Math.min(z,1))+swingAmt*Math.sin(Math.PI*clamp(z,0,1))*(z>bz?1:.35)+(z>1?(l1-l0)*(z-1)*.8:0);
  const hAt=z=>{if(z<bz)return h0*(1-Math.pow(z/bz,1.25));if(z>1)return Math.max(0,hc*(1+(z-1)*1.2));const u=(z-bz)/(1-bz);return hc*u+hop*4*u*(1-u)};
  function startRun(){
    phase="run";pt=0;makeDelivery();swung=false;swT=-1;contactDone=false;stumpHit=false;stumpT=0;ballShow=false;ballFade=1;trN=0;ftk="";fOut=null;cmSub="";resT=0}
  function release(){phase="ball";bt=0;ballShow=true;trN=0;SND.click&&SND.click();tone(260,.12,"triangle",.05,160)}
  const ballZ=()=>bt/T;
  function setBallScreen(lane,d,hgt){proj(lane,d,hgt);bx=PX;by=PY;proj(lane,d,0);bsx=PX;bsy=PY;bz2=PS}
  function pushTrail(){trAcc++;if(trAcc%2)return;if(trN<TL){trail[trN*2]=bx;trail[trN*2+1]=by;trN++}else{trail.copyWithin(0,2);trail[(TL-1)*2]=bx;trail[(TL-1)*2+1]=by}}

  /* swing handling */
  function triggerSwing(dir,forceE){
    if(over||swT>=0&&swT<.45)return false;
    swDir=dir;swT=0;swStart=bt;swE=NaN;
    if(phase!=="ball"||swung){SND.click&&SND.click();return true}
    swung=true;contactDone=false;contactAt=bt+.09;
    if(forceE!=null){swE=forceE;contactAt=bt;resolveHit();}
    return true}
  function qualityOf(e){const a=Math.abs(e);const lvk=1-clamp((level-1)/9,0,1)*.25;return a<=.07*lvk?0:a<=.13*lvk?1:a<=.2?2:3}
  function pickForced(){const f=pendingForce;pendingForce=null;return f}
  function resolveHit(){
    contactDone=true;const z=ballZ(),L=laneAt(Math.min(z,1.02));
    const e=isNaN(swE)?T-bt:swE;swE=e;
    let q=qualityOf(e);const dir=swDir,dl=Math.abs(L-DL[dir]);
    if(dl>.62)q=3;else if(dl>.34)q=Math.min(3,q+1);
    if(hc>.7&&dir!=="up")q=Math.min(3,q+1);if(hc<.1&&dir==="up")q=Math.min(3,q+1);
    const r=rnd();let kind;const f=pickForced();
    if(f){kind=f==="bowled"||f==="lbw"||f==="wide"?"miss":f;if(f==="bowled"||f==="lbw"||f==="wide")q=3,pendingForce=f}
    else if(q===3)kind="miss";
    else if(dir!=="up"){kind=q===0?(r<.7?"four":r<.9?"two":"one"):q===1?(r<.2?"four":r<.55?"two":"one"):(r<.12?"caught":r<.55?"one":"dot")}
    else{kind=q===0?(r<.75?"six":"four"):q===1?(r<.3?"six":r<.6?"four":r<.75?"two":"caught"):(r<.55?"caught":r<.8?"one":"dot")}
    swQ=q;
    const lab=q===0?t("ckPerfect"):q===1?t("ckGood"):q===2?(e>0?t("ckEarly"):t("ckLate")):(e>0?t("ckTooEarly"):t("ckTooLate"));
    cmSub=lab;
    if(kind==="miss"){tone(240,.1,"sawtooth",.05,-80);return}      /* ball carries on; resolved at the stumps */
    SND.thud&&SND.thud();tone(1700,.05,"square",.06,-700);noise(.06,.2,3200);vib(kind==="six"?[40,30,80]:35);
    /* flight set-up */
    const gd0z=Math.max(-.6,(1-z)*3/1.4);
    gx0=L;gd0=gd0z;h0f=hAt(Math.min(z,1.1));
    const nom=NOM[dir],j=(rnd()-.5)*.25;
    fOut={kind,runs:0,wicket:false};ground=true;peak=0;
    if(kind==="six"){fOut.runs=6;tx=nom[0]*1.5+j;ty=nom[1]*1.5+(dir==="up"?.9:0);if(dir==="up"){tx=nom[0]+j*.8;ty=3.7}else{tx=nom[0]*1.55;ty=nom[1]*1.9}ground=false;peak=1.9;fdur=1.45}
    else if(kind==="four"){fOut.runs=4;if(dir==="up"){tx=nom[0]+j;ty=2.9}else{tx=nom[0]*1.45+j;ty=nom[1]*1.5}if(dir==="tap"){tx=(rnd()<.5?-.6:.6)+j*.5;ty=2.7}fdur=1.0}
    else if(kind==="caught"){fOut.wicket=true;let bi=0,bd=1e9;for(let i=0;i<FIELD.length;i++){const d2=Math.hypot(FIELD[i][0]-nom[0],FIELD[i][1]-nom[1]);if(d2<bd){bd=d2;bi=i}}tx=FIELD[bi][0];ty=FIELD[bi][1];ground=false;peak=1.1;fdur=1.15;fOut.fielder=bi}
    else if(kind==="two"){fOut.runs=2;tx=nom[0]*.9+j;ty=nom[1]*.9;fdur=1.3}
    else if(kind==="one"){fOut.runs=1;tx=nom[0]*.55+j;ty=nom[1]*.5;fdur=1.0}
    else {tx=nom[0]*.12+j*.3;ty=.35+rnd()*.2;fdur=.55}
    ftk="hit";ft=0;phase="fly";
  }
  function resolveNoHit(){
    /* ball reached the batsman's end without being hit */
    const L=laneAt(1),onStump=Math.abs(L)<STUMP_HALF+.02&&hc<STUMP_H;
    const f=pickForced()||(pendingForce&&(()=>{const p=pendingForce;pendingForce=null;return p})());
    let kind;
    if(f==="bowled"||f==="lbw")kind=f;else if(f==="wide"&&!swung)kind="wide";else if(f==="dot"||f==="miss")kind=swung?"missed":"leave";
    else if(onStump)kind=(swung&&hc<.3&&rnd()<.4)?"lbw":"bowled";
    else if(!swung&&Math.abs(L)>.5)kind="wide";
    else kind=swung?"missed":"leave";
    if(!swung||swQ===3){/* keep */}
    fOut={kind,runs:kind==="wide"?1:0,wicket:kind==="bowled"||kind==="lbw"};
    if(fOut.wicket){stumpHit=true;stumpT=0;ftk="stumps";ft=0;phase="fly";fdur=.55;ballFade=1;SND.over&&SND.over();noise(.3,.25,500);vib(120);env.shake=12}
    else{ftk="pass";ft=0;phase="fly";fdur=.45;gx0=L;gd0=-.1}
  }
  function finishBall(){
    const o=fOut;let txt,col,sub=cmSub;
    const wide=o.kind==="wide";
    if(!wide){balls++;hist.push(o.wicket?"W":o.runs===0?"•":String(o.runs));if(hist.length>BALLS_PER_OVER)hist.shift()}
    runs+=o.runs;if(o.wicket)wkts++;
    lastKind=o.kind;lastRuns=o.runs;if(wide)wides++;
    switch(o.kind){
      case"six":txt=t("ckSix");col="#ffd93d";break;case"four":txt=t("ckFour");col="#5cf2ff";break;
      case"one":txt=t("ckOne");col="#ffffff";break;case"two":txt=t("ckTwo");col="#ffffff";break;
      case"bowled":txt=t("ckBowled");col="#ff5c8a";break;case"lbw":txt=t("ckLbw");col="#ff5c8a";break;case"caught":txt=t("ckCaught");col="#ff5c8a";break;
      case"wide":txt=t("ckWide");col="#ffb020";sub="";break;case"leave":txt=t("ckLeave");col="#c9b8ff";sub="";break;case"missed":txt=t("ckMiss");col="#c9b8ff";break;
      default:txt=t("ckDot");col="#c9b8ff"}
    cmText=txt;cmSub=sub;cmCol=col;cmT=1.25;resKind=o.kind;resT=0;phase="res";
    if(o.kind==="six"||o.kind==="four"){cheer(o.kind==="six"?1.6:1);env.burst(W/2,H*.4,col,o.kind==="six"?36:22,260,4,300,1)}
    else if(o.wicket){cheer(.5)}
    else if(o.runs>0)cheer(.35);
    hud();
  }
  function cheer(k){noise(.5*k+.2,.1*k+.05,1100);[523,659,784].forEach((f,i)=>tone(f*(k>1?1.25:1),.16,"triangle",.05,0,i*.07))}
  function checkEnd(){
    if(runs>=target)return end(true);
    if(wkts>=maxW||balls>=totalBalls)return end(false);
    return false}
  function end(win){
    over=true;phase="over";let score=runs,body=t("ckResult",{r:runs,w:wkts,t:target});
    if(win){score+=(maxW-wkts)*5+level*5;ls.set(LSKEY,Math.min(10,level+1))}
    cmText=win?t("ckWin"):t("ckLoss");cmCol=win?"#ffd93d":"#ff5c8a";cmSub="";cmT=2;
    env.finish({score,title:win?t("gYouWin"):t("gYouLose"),body,delay:900});return true}

  /* ------------ per-frame update ------------ */
  api.pick=pick;
  api.state=()=>({phase,runs,wkts,balls,overs:ovStr(),totalBalls,target,level,maxW,lastKind,lastRuns,T,bt,z:ballZ(),lane:l1,hc,dType,over,swung,hist:hist.slice(),wides,flight:ftk});
  api.bowl=()=>{if(phase==="run")release();return phase};
  api.swing=(dir,e)=>triggerSwing(dir||"tap",e==null?0:e);
  api.forceOutcome=k=>{pendingForce=k};
  api.setTarget=n=>{target=n};
  api.setBall=o=>{if(o.lane!=null)l1=o.lane;if(o.l0!=null)l0=o.l0;if(o.hc!=null)hc=o.hc;if(o.bz!=null)bz=o.bz;if(o.T!=null)T=o.T;if(o.sw!=null)swingAmt=o.sw};
  api.skipRes=()=>{if(phase==="res")resT=9};
  api.fielders=()=>FIELD;
  api.ball=()=>({x:bx,y:by,z:ballZ(),lane:laneAt(ballZ()),h:hAt(ballZ())});
  api.buttons=()=>picks.slice();

  function step(dt){
    if(cmT>0)cmT-=dt;
    if(swT>=0){swT+=dt;if(swT>.9)swT=-1}
    if(stumpHit)stumpT+=dt;
    if(armed&&env.time-aT>.085){armed=false;triggerSwing("tap")}
    if(phase==="run"){pt+=dt;if(pt>=1.05)release()}
    else if(phase==="ball"){
      bt+=dt;const z=ballZ();
      setBallScreen(laneAt(Math.min(z,1.4)),dZ(Math.min(z,1.4)),hAt(z));pushTrail();
      if(swung&&!contactDone&&bt>=contactAt)resolveHit();
      if(phase==="ball"&&bt>=T+.13&&(!swung||contactDone||swQ===3||true)&&phase==="ball"){
        if(!(swung&&!contactDone))resolveNoHit();else resolveNoHit()}
    }
    else if(phase==="fly"){
      ft+=dt;const u=clamp(ft/fdur,0,1);
      if(ftk==="hit"){
        const e=ground?1-Math.pow(1-u,1.8):u;
        const gx=lerp(gx0,tx,e),gd=lerp(gd0,ty,e);
        const hh=ground?Math.abs(Math.sin(u*Math.PI*(fOut.kind==="four"?3.5:2.5)))*.14*(1-u)+h0f*(1-u)*.5:peak*4*u*(1-u)+h0f*(1-u);
        setBallScreen(gx,dG(gd),hh);pushTrail();
        if(fOut.kind==="six"&&u>.8)ballFade=clamp((1-u)*5,0,1);
        if(fOut.kind==="four"&&u>.92)ballFade=clamp((1-u)*12,0,1);
        if(u>=1){ballFade=1;finishBall()}
      }else if(ftk==="pass"){
        const z=1+u*.35;setBallScreen(laneAt(z),dZ(z),hAt(z)*.8);ballFade=1-u;
        if(u>=1){ballFade=1;finishBall()}
      }else{ /* stumps */
        const z=1+u*.06;setBallScreen(laneAt(1),dZ(z),hc*(1-u*.5));ballFade=1-u*.9;
        if(u===0||ft<dt*1.5)env.burst(cx+laneAt(1)*Wp,yN-STUMP_H*Hu*.5,"#ffe4a3",18,240,3,400,.7);
        if(u>=1){ballFade=1;finishBall()}
      }
    }
    else if(phase==="res"){
      resT+=dt;if(resT>=1.2){if(!checkEnd())startRun()}
    }
  }

  /* ------------ drawing ------------ */
  const tmp=[0,0];
  function person(g,lane,d,hgt0,scale,jersey,helmet,leg){
    proj(lane,d,0);const u=Hu*PS*scale,x=PX,y=PY;
    g.fillStyle="rgba(0,0,0,.28)";g.beginPath();g.ellipse(x,y,u*.2,u*.05,0,0,TAU);g.fill();
    g.fillStyle=leg;g.fillRect(x-u*.1,y-u*.46,u*.075,u*.46);g.fillRect(x+u*.025,y-u*.46,u*.075,u*.46);
    g.fillStyle=jersey;rrect(g,x-u*.16,y-u*.88,u*.32,u*.46,u*.07);g.fill();
    g.fillStyle="#f1d3b0";g.beginPath();g.arc(x,y-u*.98,u*.075,0,TAU);g.fill();
    g.fillStyle=helmet;g.beginPath();g.arc(x,y-u*1.0,u*.085,Math.PI,0);g.fill();
    return u}
  function drawStumps(g,lane,d,tilt){
    proj(lane,d,0);const u=Hu*PS,x=PX,y=PY,sw=Math.max(1.6,u*.018);
    for(let i=-1;i<=1;i++){
      g.save();g.translate(x+i*u*.07,y);
      if(tilt){g.rotate((i*.55+(i===0?.25:0))*Math.min(1,stumpT*3)*(i===0?-1:1)+ (i-.2)*.1);g.translate(0,-Math.min(1,stumpT*4)*u*.02*i)}
      g.fillStyle="#f8efd7";g.fillRect(-sw/2,-STUMP_H*u,sw,STUMP_H*u);g.restore()}
    if(!tilt){g.fillStyle="#ffd93d";g.fillRect(x-u*.095,y-STUMP_H*u-sw,u*.085,sw);g.fillRect(x+u*.01,y-STUMP_H*u-sw,u*.085,sw)}
    else{const k=Math.min(1,stumpT*2.4);g.fillStyle="#ffd93d";g.fillRect(x-u*.09-u*.2*k,y-STUMP_H*u-sw-u*.35*k*(1-k*.6),u*.085,sw);g.fillRect(x+u*.02+u*.22*k,y-STUMP_H*u-sw-u*.3*k*(1-k*.6),u*.085,sw)}}
  function drawBowler(g){
    let z=-.05,arm=-1.2;
    if(phase==="run"){z=-.38+.33*clamp(pt/1.05,0,1);arm=pt>.8?-1.2+(pt-.8)/.25*Math.PI*2:-1.2}
    else if(phase==="ball"&&bt<.25){arm=Math.PI*2*(1-bt/.25)-1.2+Math.PI*2}
    const d=dZ(z);const u=person(g,-.02,d,0,.92,"#ff4dd8","#ffffff","#2b1b5a");
    proj(-.02,d,0);const x=PX,y=PY;g.strokeStyle="#f1d3b0";g.lineWidth=Math.max(1.2,u*.05);g.beginPath();g.moveTo(x+u*.12,y-u*.8);g.lineTo(x+u*.12+Math.cos(arm)*u*.32,y-u*.8+Math.sin(arm)*u*.32);g.stroke()}
  function drawBatsman(g){
    const wasD=1;const u0=Hu*.82;
    proj(BAT_LANE,wasD,0);const x=PX,y=PY;
    const sk=swT>=0?swT:-1;
    g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.ellipse(x,y+2,u0*.22,u0*.06,0,0,TAU);g.fill();
    /* legs + pads */
    g.fillStyle="#f4f0ff";g.fillRect(x-u0*.12,y-u0*.5,u0*.095,u0*.5);g.fillRect(x+u0*.025,y-u0*.5,u0*.095,u0*.5);
    g.fillStyle="#2b1b5a";g.fillRect(x-u0*.125,y-u0*.05,u0*.105,u0*.05);g.fillRect(x+u0*.02,y-u0*.05,u0*.105,u0*.05);
    /* torso */
    const tg=g.createLinearGradient(x-u0*.2,0,x+u0*.2,0);tg.addColorStop(0,"#5b2bd6");tg.addColorStop(.5,"#8b5cf6");tg.addColorStop(1,"#5b2bd6");
    g.fillStyle=tg;rrect(g,x-u0*.19,y-u0*.98,u0*.38,u0*.52,u0*.09);g.fill();
    g.fillStyle="#38e1ff";g.fillRect(x-u0*.19,y-u0*.74,u0*.38,u0*.03);
    g.fillStyle="rgba(255,255,255,.9)";g.font="800 "+Math.round(u0*.15)+"px system-ui";g.textAlign="center";g.textBaseline="middle";g.fillText("7",x,y-u0*.6);
    /* head + helmet */
    g.fillStyle="#f1d3b0";g.beginPath();g.arc(x,y-u0*1.08,u0*.08,0,TAU);g.fill();
    g.fillStyle="#38e1ff";g.beginPath();g.arc(x,y-u0*1.1,u0*.098,Math.PI*.95,Math.PI*2.05);g.fill();
    /* bat */
    const hx=x+u0*.2,hy=y-u0*.66;
    let ang=-2.15;
    if(sk>=0){const aEnd=swDir==="left"?2.5:swDir==="right"?.25:swDir==="up"?-.55:.95;
      const k=sk<.2?1-Math.pow(1-sk/.2,2):sk<.5?1:1-clamp((sk-.5)/.4,0,1);
      ang=lerp(-2.15,aEnd,k)}
    else if(phase==="ball"){ang=-2.15+Math.sin(env.time*5)*.05}
    const bl=u0*.56;
    g.strokeStyle="#f1d3b0";g.lineWidth=Math.max(2,u0*.05);g.lineCap="round";g.beginPath();g.moveTo(x+u0*.1,y-u0*.8);g.lineTo(hx,hy);g.stroke();
    g.save();g.translate(hx,hy);g.rotate(ang);
    g.fillStyle="#5a3a1c";g.fillRect(0,-u0*.02,bl*.28,u0*.04);
    const bg2=g.createLinearGradient(0,-u0*.06,0,u0*.06);bg2.addColorStop(0,"#f3d79a");bg2.addColorStop(1,"#c89a55");g.fillStyle=bg2;rrect(g,bl*.26,-u0*.065,bl*.74,u0*.13,u0*.03);g.fill();
    if(sk>=0&&sk<.3){g.globalAlpha=.35*(1-sk/.3);g.strokeStyle="#ffffff";g.lineWidth=u0*.05;g.beginPath();g.arc(0,0,bl*.85,-.6,.6);g.stroke();g.globalAlpha=1}
    g.restore()}
  function drawFielders(g){
    for(let i=0;i<FIELD.length;i++){
      const f=FIELD[i];let jump=0;
      if(phase==="res"&&resKind==="caught"&&fOut&&fOut.fielder===i)jump=Math.abs(Math.sin(resT*7))*.12*Math.max(0,1-resT);
      proj(f[0],dG(f[1]),jump);const u=Hu*PS*.7,x=PX,y=PY;
      g.fillStyle="rgba(0,0,0,.28)";g.beginPath();g.ellipse(x,y+jump*Hu*PS,u*.2,u*.05,0,0,TAU);g.fill();
      g.fillStyle=i%2?"#38e1ff":"#ffd93d";rrect(g,x-u*.13,y-u*.8,u*.26,u*.52,u*.07);g.fill();
      g.fillStyle="#2b1b5a";g.fillRect(x-u*.1,y-u*.3,u*.08,u*.3);g.fillRect(x+u*.02,y-u*.3,u*.08,u*.3);
      g.fillStyle="#f1d3b0";g.beginPath();g.arc(x,y-u*.9,u*.1,0,TAU);g.fill();
      if(phase==="res"&&resKind==="caught"&&fOut&&fOut.fielder===i){g.strokeStyle="#ff5c8a";g.lineWidth=2;g.beginPath();g.arc(x,y-u*.55,u*.55+resT*u*.4,0,TAU);g.stroke()}}}
  function drawBall(g){
    if(!ballShow||(phase!=="ball"&&phase!=="fly"))return;
    const r=Math.max(2.6,.052*Hu*bz2);
    if(trN>1){for(let i=0;i<trN-1;i++){g.globalAlpha=(i+1)/trN*.45*ballFade;g.strokeStyle="#fff";g.lineWidth=Math.max(1.2,r*.9*(i+1)/trN);g.beginPath();g.moveTo(trail[i*2],trail[i*2+1]);g.lineTo(trail[i*2+2],trail[i*2+3]);g.stroke()}g.globalAlpha=1}
    g.globalAlpha=.3*ballFade;g.fillStyle="#000";g.beginPath();g.ellipse(bsx,bsy,r*1.2,r*.45,0,0,TAU);g.fill();g.globalAlpha=ballFade;
    const gr=g.createRadialGradient(bx-r*.35,by-r*.35,r*.1,bx,by,r);gr.addColorStop(0,"#ff8a8a");gr.addColorStop(.55,"#d4202a");gr.addColorStop(1,"#7a0b14");
    g.fillStyle=gr;g.beginPath();g.arc(bx,by,r,0,TAU);g.fill();
    g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=Math.max(.8,r*.12);g.beginPath();g.arc(bx,by,r*.62,-.9,.9);g.stroke();
    g.globalAlpha=1}
  function drawCue(g){
    if(phase!=="ball"||swung)return;
    const z=ballZ();if(z<.45)return;
    const e=T-bt-.09,k=clamp(e/(T*.45),0,1);
    proj(laneAt(1),1,hc);const good=Math.abs(e)<.08*(1-clamp((level-1)/9,0,1)*.25);
    g.globalAlpha=clamp((z-.45)*3,0,.9);g.lineWidth=3;g.strokeStyle=good?"#7CFC9A":"rgba(255,255,255,.65)";
    g.beginPath();g.arc(PX,PY,12+k*46,0,TAU);g.stroke();
    g.fillStyle=good?"rgba(124,252,154,.3)":"rgba(255,255,255,.1)";g.beginPath();g.arc(PX,PY,12,0,TAU);g.fill();g.globalAlpha=1}
  function drawPanel(g){
    const pw=W-16,ph=58,x=8,y=6;
    g.fillStyle="rgba(14,6,40,.72)";rrect(g,x,y,pw,ph,16);g.fill();g.strokeStyle="rgba(167,139,250,.55)";g.lineWidth=1.5;g.stroke();
    g.textBaseline="middle";g.textAlign="left";g.fillStyle="#fff";g.font="800 24px system-ui,sans-serif";g.fillText(runs+"/"+wkts,x+14,y+22);
    g.fillStyle="#c9b8ff";g.font="600 12px system-ui,sans-serif";g.fillText(t("ckOv",{o:ovStr()})+" / "+overs+"  ·  "+t("ckTarget",{n:target}),x+14,y+44);
    g.textAlign="right";const need=Math.max(0,target-runs),left=totalBalls-balls;
    g.fillStyle=need<=0?"#7CFC9A":"#ffd93d";K.fitText(g,t("ckNeed",{r:need,b:left}),pw*.5,14,"800");g.fillText(t("ckNeed",{r:need,b:left}),x+pw-14,y+20);
    /* last balls */
    for(let i=0;i<BALLS_PER_OVER;i++){const v=hist.length>=BALLS_PER_OVER-i?hist[hist.length-(BALLS_PER_OVER-i)]:null;
      const cxp=x+pw-14-(BALLS_PER_OVER-1-i)*21-9,cyp=y+43;
      g.beginPath();g.arc(cxp,cyp,9,0,TAU);g.fillStyle=v==null?"rgba(255,255,255,.1)":v==="W"?"#e11d48":v==="6"?"#f59e0b":v==="4"?"#0ea5e9":v==="•"?"rgba(255,255,255,.22)":"#7c3aed";g.fill();
      if(v!=null){g.fillStyle="#fff";g.font="800 10px system-ui";g.textAlign="center";g.fillText(v,cxp,cyp+.5)}}
  }
  function drawComment(g){
    if(cmT<=0||!cmText)return;
    const a=clamp(cmT*2.2,0,1),pop=1+Math.max(0,cmT-1.0)*1.2;
    g.globalAlpha=a;g.textAlign="center";g.textBaseline="middle";
    const sz=Math.round(Math.min(58,W*.15)*pop);g.font="900 "+sz+"px system-ui,sans-serif";g.lineWidth=7;g.strokeStyle="rgba(25,6,70,.85)";g.lineJoin="round";
    g.strokeText(cmText,W/2,H*.4);g.fillStyle=cmCol;g.fillText(cmText,W/2,H*.4);
    if(cmSub){g.font="700 "+Math.round(Math.min(20,W*.05))+"px system-ui,sans-serif";g.lineWidth=4;g.strokeText(cmSub,W/2,H*.4+sz*.7);g.fillStyle="#fff";g.fillText(cmSub,W/2,H*.4+sz*.7)}
    g.globalAlpha=1}
  function drawPicker(g){
    g.fillStyle="rgba(10,3,30,.7)";g.fillRect(0,0,W,H);
    const pw=Math.min(W-40,340),px0=(W-pw)/2,py0=H*.2,ph=H*.46;
    const pg=g.createLinearGradient(0,py0,0,py0+ph);pg.addColorStop(0,"#34187a");pg.addColorStop(1,"#1d0d4a");
    g.fillStyle=pg;rrect(g,px0,py0,pw,ph,26);g.fill();g.strokeStyle="rgba(167,139,250,.7)";g.lineWidth=2;g.stroke();
    g.textAlign="center";g.textBaseline="middle";g.fillStyle="#fff";g.font="800 22px system-ui";g.fillText(t("g_cricket"),W/2,py0+34);
    g.fillStyle="#c9b8ff";g.font="600 14px system-ui";g.fillText(t("ckPick")+" · "+t("ckLevel",{n:level}),W/2,py0+62);
    picks.length=0;const opts=[2,5];
    for(let i=0;i<2;i++){const bh=ph*.28,by0=py0+84+i*(bh+14),bx0=px0+20,bw=pw-40;
      const gr=g.createLinearGradient(bx0,by0,bx0+bw,by0);gr.addColorStop(0,i?"#ec4899":"#7c3aed");gr.addColorStop(1,i?"#f97316":"#38bdf8");
      g.fillStyle=gr;rrect(g,bx0,by0,bw,bh,20);g.fill();
      g.fillStyle="#fff";g.font="800 22px system-ui";g.fillText(t("ckOvers",{n:opts[i]}),W/2,by0+bh*.4);
      g.font="600 13px system-ui";g.fillText(t("ckWkts",{n:opts[i]>=5?4:3})+" · "+t("ckTarget",{n:Math.max(6,Math.round(opts[i]*6*(1.15+.13*level)))}),W/2,by0+bh*.74);
      picks.push({n:opts[i],x:bx0,y:by0,w:bw,h:bh})}
  }
  function draw(g,w,hh){
    if(bg)g.drawImage(bg,0,0,w,hh);
    drawFielders(g);
    proj(0,dZ(0),0);const far=PS;void far;drawStumps(g,0,dZ(0),false);
    drawBowler(g);
    drawStumps(g,0,.82,stumpHit);
    drawBatsman(g);
    drawBall(g);drawCue(g);
    drawPanel(g);drawComment(g);
    if(phase==="pick")drawPicker(g);
    if(phase==="run"&&pt<.9){g.globalAlpha=.8;g.fillStyle="#fff";g.font="700 15px system-ui";g.textAlign="center";g.textBaseline="middle";g.fillText(t("ckSwipe"),w/2,hh*.92);g.globalAlpha=1}
  }

  /* ------------ input ------------ */
  function hitPick(x,y){for(const p of picks){if(x>=p.x&&x<=p.x+p.w&&y>=p.y&&y<=p.y+p.h){pick(p.n);return true}}return false}
  function down(x,y){
    if(phase==="pick"){hitPick(x,y);return}
    if(phase==="over"||over)return;
    armed=true;ax0=x;ay0=y;aT=env.time}
  function move(x,y){
    if(!armed)return;const dx=x-ax0,dy=y-ay0;
    if(Math.hypot(dx,dy)>26){armed=false;const dir=Math.abs(dy)>Math.abs(dx)*.8&&dy<0?"up":Math.abs(dx)>=Math.abs(dy)*.6?(dx<0?"left":"right"):"tap";triggerSwing(dir)}}
  function up(){if(armed){armed=false;triggerSwing("tap")}}
  function key(e){
    if(phase==="pick"){if(e.key==="1"||e.key==="2"){pick(2);return true}if(e.key==="5"){pick(5);return true}return false}
    const m={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up"," ":"tap",Enter:"tap"};
    if(m[e.key]){triggerSwing(m[e.key]);return true}return false}
  function resize(w,hh){W=w;H=hh;cx=w/2;yH=hh*.3;yN=hh*.8;Hu=hh*.4;Wp=w*.26;bake()}
  const saved=ls.get(OVKEY,0);void saved;
  env.hud("0/0",t("ckOv",{o:"0.0"}),t("arLv",{n:level}));
  return{api,step,draw,down,move,up,key,resize};
}

TA.games.register({id:"cricket",nameKey:"g_cricket",descKey:"gd_cricket",icon:"cricket",color:"#2563eb",cat:"sports",modes:["solo"],minPlayers:1,maxPlayers:1,
  start(ctx){K.arena(ctx,"cricket",{name:"g_cricket",hint:"ckHint",icon:"cricket"},env=>{
    const gm=cricketGame(env);if(env.W&&gm.resize)gm.resize(env.W,env.H);
    window.__arcade.cricket=gm.api;window.__arcade.cur=gm.api;return gm})}});
})();

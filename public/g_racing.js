/* Titvi racing games (lazy group "games"): Car Racing + Bike Racing.
   OutRun-style pseudo-3D: projected road segments with curves and hills, perspective-scaled traffic and scenery.
   One parameterised engine drives both games. Test hooks: window.__arcade.carrace / .bikerace */
(function(){
"use strict";
if(!window.TA||!TA.games||!TA.arcade)return;
const {h,icon}=TU;const t=(k,v)=>TI.t(k,v);
const K=TA.arcade;const {SND,rrect,clamp,lerp,TAU,shade}=K;
const AR=window.__arcade=window.__arcade||{};

TU.addIcons({
 ar_car2:'<path d="M4 16v-4l2-5h12l2 5v4M4 16h16M4 16v2.5M20 16v2.5M7.5 13h.01M16.5 13h.01M8 7l-1 3h10l-1-3"/>',
 ar_bike:'<circle cx="6" cy="16" r="3"/><circle cx="18" cy="16" r="3"/><path d="M6 16l4-7h5l3 7M10 9L8.5 6.5H6.5M14.5 9l1-3h2"/>'
});
TU.addStrings({
 mr:{g_car:"कार रेसिंग",gd_car:"३ फेऱ्या, ६ गाड्या",g_bike:"बाइक रेसिंग",gd_bike:"ट्रॅफिक चुकवा, नाणी घ्या",
  rcHintCar:"बोट डावीकडे/उजवीकडे ठेवून गाडी वळवा. गाडी आपोआप पळते. नायट्रो बटण दाबून धरल्यास वेग वाढतो, ब्रेक बटणाने थांबा. ३ फेऱ्या पूर्ण करा आणि पहिला या!",
  rcHintBike:"बोट डावीकडे/उजवीकडे ठेवून बाइक वळवा. गाड्यांना धडकू नका (३ जीव). नाणी घ्या, नायट्रो वापरा आणि ३ फेऱ्या पूर्ण करा.",
  rcNitro:"नायट्रो",rcBrake:"ब्रेक",rcGo:"चला!",rcRank:"{n}/{m} क्रमांक",rcWin:"पहिला क्रमांक! 🏆",rcCrash:"अपघात!",rcLapOf:"फेरी {a}/{b}",
  rcKmh:"किमी/तास",rcLevelUp:"पातळी {n} उघडली!",rcLevel:"पातळी {n}",rcTime:"वेळ {s}",rcFinished:"शर्यत पूर्ण!",rcCoins:"नाणी {n}"},
 hi:{g_car:"कार रेसिंग",gd_car:"3 चक्कर, 6 गाड़ियाँ",g_bike:"बाइक रेसिंग",gd_bike:"ट्रैफ़िक बचाएँ, सिक्के लें",
  rcHintCar:"उंगली बाएँ/दाएँ रखकर गाड़ी मोड़ें। गाड़ी अपने-आप दौड़ती है। नाइट्रो बटन दबाए रखें तो रफ़्तार बढ़ती है, ब्रेक बटन से रुकें। 3 चक्कर पूरे करें और पहले आएँ!",
  rcHintBike:"उंगली बाएँ/दाएँ रखकर बाइक मोड़ें। गाड़ियों से न टकराएँ (3 जान)। सिक्के लें, नाइट्रो चलाएँ और 3 चक्कर पूरे करें।",
  rcNitro:"नाइट्रो",rcBrake:"ब्रेक",rcGo:"चलो!",rcRank:"{n}/{m} स्थान",rcWin:"पहला स्थान! 🏆",rcCrash:"दुर्घटना!",rcLapOf:"चक्कर {a}/{b}",
  rcKmh:"किमी/घंटा",rcLevelUp:"स्तर {n} खुला!",rcLevel:"स्तर {n}",rcTime:"समय {s}",rcFinished:"रेस पूरी!",rcCoins:"सिक्के {n}"},
 en:{g_car:"Car Racing",gd_car:"3 laps, 6 cars",g_bike:"Bike Racing",gd_bike:"Dodge traffic, grab coins",
  rcHintCar:"Hold your finger left or right to steer. The car accelerates by itself. Hold NITRO for a speed boost and BRAKE to slow down. Finish 3 laps and come first!",
  rcHintBike:"Hold your finger left or right to steer. Don't hit the traffic (3 lives). Grab coins, use nitro and finish 3 laps.",
  rcNitro:"NITRO",rcBrake:"BRAKE",rcGo:"GO!",rcRank:"Place {n}/{m}",rcWin:"First place! 🏆",rcCrash:"Crashed!",rcLapOf:"Lap {a}/{b}",
  rcKmh:"km/h",rcLevelUp:"Level {n} unlocked!",rcLevel:"Level {n}",rcTime:"Time {s}",rcFinished:"Race finished!",rcCoins:"Coins {n}"}
});

/* ---------------- themes ---------------- */
const THEMES={
 dusk:{sky:["#080418","#25104f","#6d1f9c","#e03c9a","#ff9e6b"],fog:"#7a2aa8",gA:"#150a33",gB:"#1d0f45",rA:"#2b2850",rB:"#34305c",
  rumA:"#ff2d95",rumB:"#2de2ff",lane:"#efeaff",tA:"#173a63",tB:"#0f2a4a",tC:"#2de2ff",trunk:"#241447",lamp:"#2de2ff",stars:1,sun:1,city:1,cityA:"#160a38",cityB:"#0d0626"},
 day:{sky:["#2f94f5","#68baff","#a9dcff","#e6f6ff"],fog:"#d9f0ff",gA:"#2f9d4d",gB:"#37ad57",rA:"#5a5e72",rB:"#646980",
  rumA:"#ffffff",rumB:"#e5384c",lane:"#ffffff",tA:"#1f7a3a",tB:"#16632f",tC:"#44c866",trunk:"#6a4426",lamp:"#ffd23d",clouds:1,hills:1,hillA:"#7fc3a0",hillB:"#4fa27a"}
};
const SEG=200,DRAW=90,ROADW=2000,CAMH=3300,CD=.84,ZB=840,TOTAL_FOG=.6;
const eIn=(a,b,p)=>a+(b-a)*p*p,eIO=(a,b,p)=>a+(b-a)*(-Math.cos(p*Math.PI)/2+.5);

function buildTrack(level){
  const cs=Math.min(1.7,.75+.13*level),curve=[],ys=[];let lastY=0;
  const add=(c,y)=>{curve.push(c);ys.push(lastY);lastY=y};
  const road=(en,ho,le,c,dy)=>{const sy=lastY,ey=sy+dy*SEG,tot=en+ho+le;
    for(let n=0;n<en;n++)add(eIn(0,c,n/en),eIO(sy,ey,n/tot));
    for(let n=0;n<ho;n++)add(c,eIO(sy,ey,(en+n)/tot));
    for(let n=0;n<le;n++)add(eIO(c,0,n/le),eIO(sy,ey,(en+ho+n)/tot))};
  [[10,30,10,0,0],[25,25,25,3,9],[20,40,20,-4,-6],[10,24,10,0,0],[30,30,30,5,10],[15,20,15,-3,-9],[20,60,20,-6,0],[10,30,10,0,7],
   [25,25,25,4,-7],[20,30,20,-2,10],[15,40,15,6,-12],[20,40,20,-5,0],[10,50,10,0,6],[25,25,25,3,-6],[30,30,30,-4,4]].forEach(a=>road(a[0],a[1],a[2],a[3]*cs,a[4]));
  road(10,20,10,0,-lastY/SEG);
  ys.push(lastY);
  return {n:curve.length,curve:Float32Array.from(curve),ys:Float32Array.from(ys)}}

/* ---------------- drawing bits ---------------- */
function quad(g,x1,y1,x2,y2,x3,y3,x4,y4){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineTo(x3,y3);g.lineTo(x4,y4);g.closePath();g.fill()}
function drawCarRear(g,cx,by,w,col,brake,flame){
  g.fillStyle="rgba(0,0,0,.38)";g.beginPath();g.ellipse(cx,by,w*.58,w*.1,0,0,TAU);g.fill();
  if(w<14){g.fillStyle=col;g.fillRect(cx-w/2,by-w*.55,w,w*.55);g.fillStyle="#ff3355";g.fillRect(cx-w*.4,by-w*.35,w*.2,w*.1);g.fillRect(cx+w*.2,by-w*.35,w*.2,w*.1);return}
  const hg=w*.62;
  g.fillStyle="#0b0a12";rrect(g,cx-w*.5,by-w*.26,w*.16,w*.26,w*.03);g.fill();rrect(g,cx+w*.34,by-w*.26,w*.16,w*.26,w*.03);g.fill();
  if(flame){const fl=w*(.28+Math.random()*.14);g.fillStyle="rgba(80,190,255,.9)";g.beginPath();g.moveTo(cx-w*.3,by-w*.16);g.lineTo(cx-w*.22,by-w*.16-fl);g.lineTo(cx-w*.14,by-w*.16);g.fill();
    g.beginPath();g.moveTo(cx+w*.14,by-w*.16);g.lineTo(cx+w*.22,by-w*.16-fl);g.lineTo(cx+w*.3,by-w*.16);g.fill();
    g.fillStyle="rgba(255,255,255,.9)";g.beginPath();g.moveTo(cx-w*.26,by-w*.16);g.lineTo(cx-w*.22,by-w*.16-fl*.55);g.lineTo(cx-w*.18,by-w*.16);g.fill();g.beginPath();g.moveTo(cx+w*.18,by-w*.16);g.lineTo(cx+w*.22,by-w*.16-fl*.55);g.lineTo(cx+w*.26,by-w*.16);g.fill()}
  /* cabin */
  g.fillStyle=shade(col,-.28);
  quad(g,cx-w*.31,by-hg,cx+w*.31,by-hg,cx+w*.42,by-hg*.58,cx-w*.42,by-hg*.58);
  const gl=g.createLinearGradient(0,by-hg*.97,0,by-hg*.6);gl.addColorStop(0,"#9fd4ff");gl.addColorStop(.45,"#27365f");gl.addColorStop(1,"#0f1430");
  g.fillStyle=gl;quad(g,cx-w*.26,by-hg*.93,cx+w*.26,by-hg*.93,cx+w*.35,by-hg*.62,cx-w*.35,by-hg*.62);
  g.fillStyle="rgba(255,255,255,.16)";quad(g,cx-w*.2,by-hg*.93,cx-w*.06,by-hg*.93,cx-w*.18,by-hg*.62,cx-w*.31,by-hg*.62);
  /* body */
  const bg=g.createLinearGradient(0,by-hg*.66,0,by-hg*.1);bg.addColorStop(0,shade(col,.3));bg.addColorStop(.35,col);bg.addColorStop(1,shade(col,-.45));
  g.fillStyle=bg;rrect(g,cx-w*.49,by-hg*.66,w*.98,hg*.54,w*.09);g.fill();
  g.fillStyle="rgba(255,255,255,.2)";rrect(g,cx-w*.45,by-hg*.64,w*.9,hg*.06,w*.03);g.fill();
  /* spoiler */
  g.fillStyle=shade(col,-.5);g.fillRect(cx-w*.34,by-hg*.78,w*.05,hg*.14);g.fillRect(cx+w*.29,by-hg*.78,w*.05,hg*.14);
  g.fillStyle=shade(col,-.2);rrect(g,cx-w*.5,by-hg*.84,w,hg*.08,w*.02);g.fill();
  /* tail lights */
  const tl=brake?"#ff6a7d":"#d3153a";
  g.fillStyle="rgba(255,40,80,"+(brake?.5:.22)+")";g.fillRect(cx-w*.5,by-hg*.58,w*.36,hg*.2);g.fillRect(cx+w*.14,by-hg*.58,w*.36,hg*.2);
  g.fillStyle=tl;rrect(g,cx-w*.46,by-hg*.54,w*.3,hg*.11,w*.02);g.fill();rrect(g,cx+w*.16,by-hg*.54,w*.3,hg*.11,w*.02);g.fill();
  /* bumper + plate */
  g.fillStyle="#15121f";rrect(g,cx-w*.46,by-hg*.28,w*.92,hg*.16,w*.04);g.fill();
  g.fillStyle="#f4f0ff";g.fillRect(cx-w*.12,by-hg*.37,w*.24,hg*.09)}

function drawBikeRear(g,cx,by,w,lean,pitch,flame,blink){
  g.fillStyle="rgba(0,0,0,.35)";g.beginPath();g.ellipse(cx,by,w*.52,w*.09,0,0,TAU);g.fill();
  g.save();g.translate(cx,by);g.rotate(lean+pitch);
  if(flame){const fl=w*(.5+Math.random()*.25);g.fillStyle="rgba(80,190,255,.9)";g.beginPath();g.moveTo(-w*.14,-w*.18);g.lineTo(-w*.1,-w*.18+fl);g.lineTo(-w*.04,-w*.18);g.fill();g.beginPath();g.moveTo(w*.04,-w*.18);g.lineTo(w*.1,-w*.18+fl);g.lineTo(w*.14,-w*.18);g.fill()}
  if(blink&&Math.floor(blink*12)%2)g.globalAlpha=.45;
  /* rear tyre + fender */
  g.fillStyle="#0b0a12";rrect(g,-w*.1,-w*.62,w*.2,w*.62,w*.06);g.fill();
  g.fillStyle="#3a3a52";rrect(g,-w*.07,-w*.58,w*.14,w*.1,w*.03);g.fill();
  g.fillStyle="#b81d2e";rrect(g,-w*.2,-w*.82,w*.4,w*.3,w*.08);g.fill();
  g.fillStyle="#ff4d63";rrect(g,-w*.14,-w*.78,w*.28,w*.05,w*.02);g.fill();
  g.fillStyle="#ff2a4a";rrect(g,-w*.12,-w*.55,w*.24,w*.07,w*.02);g.fill();
  /* rider */
  const jg=g.createLinearGradient(-w*.3,0,w*.3,0);jg.addColorStop(0,"#7a35e8");jg.addColorStop(.5,"#a874ff");jg.addColorStop(1,"#5a22b8");
  g.fillStyle=jg;rrect(g,-w*.28,-w*1.28,w*.56,w*.54,w*.13);g.fill();
  g.fillStyle="#2a1760";g.fillRect(-w*.05,-w*1.24,w*.1,w*.46);
  g.strokeStyle="#7a35e8";g.lineWidth=Math.max(2,w*.1);g.lineCap="round";g.beginPath();g.moveTo(-w*.26,-w*1.2);g.lineTo(-w*.46,-w*1.02);g.moveTo(w*.26,-w*1.2);g.lineTo(w*.46,-w*1.02);g.stroke();
  g.fillStyle="#111";g.fillRect(-w*.54,-w*1.06,w*.14,w*.05);g.fillRect(w*.4,-w*1.06,w*.14,w*.05);
  g.fillStyle="#241447";g.beginPath();g.arc(0,-w*1.46,w*.17,0,TAU);g.fill();
  g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.arc(-w*.06,-w*1.5,w*.06,0,TAU);g.fill();
  g.restore();g.globalAlpha=1}

function drawPine(g,sx,by,w,hg,TH){
  g.fillStyle=TH.trunk;g.fillRect(sx-w*.07,by-hg*.2,w*.14,hg*.2);
  const small=w<16;
  for(let i=0;i<3;i++){const b=by-hg*(.14+i*.26),hw=w*(.5-.1*i),tp=b-hg*.36;
    g.fillStyle=TH.tA;g.beginPath();g.moveTo(sx-hw,b);g.lineTo(sx,tp);g.lineTo(sx+hw,b);g.closePath();g.fill();
    if(!small){g.fillStyle=TH.tB;g.beginPath();g.moveTo(sx,tp);g.lineTo(sx+hw,b);g.lineTo(sx,b);g.closePath();g.fill()}}}
function drawRound(g,sx,by,w,hg,TH){
  g.fillStyle=TH.trunk;g.fillRect(sx-w*.06,by-hg*.35,w*.12,hg*.35);
  g.fillStyle=TH.tB;g.beginPath();g.arc(sx,by-hg*.6,w*.46,0,TAU);g.fill();
  g.fillStyle=TH.tA;g.beginPath();g.arc(sx-w*.08,by-hg*.66,w*.36,0,TAU);g.fill();
  if(w>16){g.fillStyle=TH.tC;g.globalAlpha=.55;g.beginPath();g.arc(sx-w*.16,by-hg*.74,w*.15,0,TAU);g.fill();g.globalAlpha=1}}
function drawLamp(g,sx,by,w,hg,TH,side){
  g.fillStyle="#1a1530";g.fillRect(sx-w*.025,by-hg,w*.05,hg);
  const lx=sx-side*w*.18,ly=by-hg;g.fillRect(Math.min(sx,lx),ly-w*.02,Math.abs(lx-sx)+1,w*.04);
  g.fillStyle=TH.lamp;g.globalAlpha=.25;g.beginPath();g.arc(lx,ly+w*.04,w*.28,0,TAU);g.fill();g.globalAlpha=.9;g.beginPath();g.arc(lx,ly+w*.04,w*.1,0,TAU);g.fill();g.globalAlpha=1}
function drawBoard(g,sx,by,w,hg,txt){
  g.fillStyle="#1a1530";g.fillRect(sx-w*.38,by-hg*.7,w*.05,hg*.7);g.fillRect(sx+w*.33,by-hg*.7,w*.05,hg*.7);
  const y0=by-hg,pw=w*.9,ph=hg*.42;
  g.fillStyle="#12082c";rrect(g,sx-pw/2,y0,pw,ph,w*.04);g.fill();
  g.lineWidth=Math.max(1.5,w*.03);g.strokeStyle="#ff2d95";rrect(g,sx-pw/2,y0,pw,ph,w*.04);g.stroke();
  if(w>50){g.fillStyle="#2de2ff";g.font="800 "+Math.round(ph*.55)+"px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(txt,sx,y0+ph*.54)}}
function drawGantry(g,cx,by,wd,hg){
  g.fillStyle="#2a2450";g.fillRect(cx-wd*1.16,by-hg,wd*.12,hg);g.fillRect(cx+wd*1.04,by-hg,wd*.12,hg);
  const bh=hg*.2,bx=cx-wd*1.16,bw=wd*2.32,n=14,cw=bw/n;
  for(let i=0;i<n;i++){for(let r=0;r<2;r++){g.fillStyle=((i+r)&1)?"#111":"#fff";g.fillRect(bx+i*cw,by-hg+r*bh/2,cw+.5,bh/2+.5)}}
  if(bw>90){g.fillStyle="#fff";g.font="800 "+Math.round(bh*.6)+"px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText("TITVI",cx,by-hg+bh*1.75)}}

/* ======================================================================
   engine
   ====================================================================== */
function engine(env,cfg){
  const rnd=env.rnd,bike=cfg.kind==="bike",TH=THEMES[cfg.theme];
  const LVK="titvi.race.lv."+cfg.id;let level=1;try{level=Math.max(1,parseInt(localStorage.getItem(LVK)||"1",10)||1)}catch(e){}
  const trk=buildTrack(level),N=trk.n,curve=trk.curve,ys=trk.ys,LAP=N*SEG,LAPS=cfg.laps,TOT=LAPS*LAP;
  const MAXS=cfg.maxSpeed,ACC=MAXS/(bike?4:5),BRK=MAXS/1.4,CENT=bike?.2:.24,STEER=bike?1.3:1.0;
  const CARW=1100,BIKEW=620,PW=bike?BIKEW:CARW;
  /* scenery */
  const scn=new Int8Array(N),scnO=new Float32Array(N);
  let sd=12345;const lr=()=>(sd=(sd*1664525+1013904223)>>>0)/4294967296;
  for(let i=0;i<N;i++){
    if(i%3===0){const side=((i/3)&1)?1:-1;scn[i]=lr()<.55?1:2;scnO[i]=side*(1.7+lr()*1.7)}
    if(i%24===12){scn[i]=3;scnO[i]=((i/24)&1)?1.28:-1.28}
    if(TH.sun&&i%110===55){scn[i]=4;scnO[i]=(i%220===55)?2.6:-2.6}}
  scn[3]=9;scnO[3]=0;
  let W=0,H=0,hy=0,k=0,skyG=null,fogG=null,sunG=null;
  const X=new Float32Array(DRAW+2),Y=new Float32Array(DRAW+2),WD=new Float32Array(DRAW+2),S=new Float32Array(DRAW+2),vis=new Uint8Array(DRAW+2);
  const chead=new Int16Array(DRAW+2),cnext=new Int16Array(64),cohead=new Int16Array(DRAW+2),conext=new Int16Array(400);
  const skyline=new Float32Array(64);for(let i=0;i<64;i++)skyline[i]=.15+((i*37)%11)/11*.85;
  const stars=[];for(let i=0;i<46;i++)stars.push([(i*97)%100/100,((i*53)%100)/100,.6+(i%3)*.5]);
  /* state */
  let P=0,spd=0,px=0,steer=0,steerIn=0,nitroE=1,phase="count",cd=3.4,time=0,done=false,lives=3,coins=0,inv=0,cool=0,rankNow=1,skyX=0,lean=0,pitch=0,brakeOn=false,nitroOn=false,hudT=0,frame=0,doneT=0,lastCurveShift=0,finishInfo=null;
  const ptr=new Map();let kL=false,kR=false,kN=false,kB=false,fSteer=null,fNit=null,fBrk=null;
  const cars=[];
  const COLS=["#ffd23d","#2de2ff","#5dff8a","#ff8a3d","#c06bff","#f4f0ff","#ff7ac0","#7cf0d0"];
  const coinZ=[],coinX=[],coinT=[];
  function reset(){
    P=0;spd=0;px=0;cars.length=0;
    if(!bike){const n=5,ml=Math.min(.97,.6+.04*level);
      for(let i=0;i<n;i++)cars.push({z:600+i*420,x:(i%2?.45:-.45),s:0,max:MAXS*(ml-.03*i+rnd()*.08),col:COLS[i],off:rnd()*6,lane:(i%2?.45:-.45)})}
    else{for(let i=0;i<9;i++)cars.push({z:2600+i*2300,x:0,s:MAXS*(.22+rnd()*.14),max:0,col:COLS[Math.floor(rnd()*COLS.length)],lane:0,off:0});
      let lastLane=0;cars.forEach((c,i)=>{const l=[-.62,0,.62][Math.floor(rnd()*3)];c.lane=c.x=l;lastLane=l});
      coinZ.length=0;coinX.length=0;coinT.length=0;
      for(let lap=0;lap<LAPS;lap++)for(let gI=0;gI<12;gI++){const base=lap*LAP+3000+gI*(LAP-4000)/12,ln=[-.62,0,.62][(gI+lap)%3];
        for(let j=0;j<5;j++){coinZ.push(base+j*320);coinX.push(ln);coinT.push(0)}}}
    phase="count";cd=3.4;time=0;done=false;lives=3;coins=0;inv=0;cool=0;nitroE=1;steer=0;lean=0;doneT=0;finishInfo=null}
  reset();
  /* ----- input ----- */
  const cv=env.cv;
  const rect=()=>cv.getBoundingClientRect();
  const loc=e=>{const r=rect();return[(e.clientX-r.left)*(W/(r.width||1)),(e.clientY-r.top)*(H/(r.height||1))]};
  const btn={nx:0,ny:0,bx:0,by:0,r:0};
  const inBtn=(x,y,cx,cy)=>(x-cx)*(x-cx)+(y-cy)*(y-cy)<=(btn.r*1.25)*(btn.r*1.25);
  function role(x,y){return inBtn(x,y,btn.nx,btn.ny)?"n":inBtn(x,y,btn.bx,btn.by)?"b":"s"}
  function recompute(){let s=null,n=false,b=false;ptr.forEach(p=>{if(p.role==="s")s=clamp((p.x-W/2)/(W*.3),-1,1);else if(p.role==="n")n=true;else b=true});
    steerIn=s==null?0:s;nitroOn=n;brakeOn=b}
  const pd=e=>{const[x,y]=loc(e);ptr.set(e.pointerId,{x,y,role:role(x,y)});recompute()};
  const pm=e=>{const p=ptr.get(e.pointerId);if(!p)return;const[x,y]=loc(e);p.x=x;p.y=y;recompute()};
  const pu=e=>{ptr.delete(e.pointerId);recompute()};
  cv.addEventListener("pointerdown",pd);cv.addEventListener("pointermove",pm);cv.addEventListener("pointerup",pu);cv.addEventListener("pointercancel",pu);
  const kd=e=>{const k2=e.key;if(k2==="ArrowLeft"||k2==="a")kL=true;else if(k2==="ArrowRight"||k2==="d")kR=true;else if(k2===" "||k2==="ArrowUp"||k2==="w")kN=true;else if(k2==="ArrowDown"||k2==="s")kB=true;else return;e.preventDefault()};
  const ku=e=>{const k2=e.key;if(k2==="ArrowLeft"||k2==="a")kL=false;else if(k2==="ArrowRight"||k2==="d")kR=false;else if(k2===" "||k2==="ArrowUp"||k2==="w")kN=false;else if(k2==="ArrowDown"||k2==="s")kB=false};
  document.addEventListener("keydown",kd);document.addEventListener("keyup",ku);
  /* ----- helpers ----- */
  const segAt=z=>((Math.floor(z/SEG)%N)+N)%N;
  function rankOf(){let r=1;for(let i=0;i<cars.length;i++)if(cars[i].z>P)r++;return r}
  function kmh(){return Math.round(spd/MAXS*(bike?240:200))}
  function fmtT(s){const m=Math.floor(s/60);return m+":"+(s-m*60).toFixed(1).padStart(4,"0")}
  function hit(c,why){
    if(cool>0||done)return;cool=.7;SND.thud&&SND.thud();env.shake=14;env.burst(W/2,H*.82,"#ffb020",18,260,4,300,.7);K.vib([60]);
    if(bike&&inv<=0){lives--;inv=1.9;spd*=.35;env.float(W/2,H*.55,"−❤","#ff4d63",26);if(lives<=0){endRace(false)}}
    else if(!bike){spd=Math.min(spd,c?c.s*.7:spd*.3)}}
  function endRace(ok){
    if(done)return;done=true;phase="done";doneT=0;const T=time;
    let score,title,body;
    if(!bike){const rk=rankOf(),pts=[1000,700,500,350,200,100][Math.min(5,rk-1)];
      score=Math.round(pts+Math.max(0,75-T)*10+level*100);title=rk===1?t("rcWin"):t("rcRank",{n:rk,m:cars.length+1});
      body=t("rcRank",{n:rk,m:cars.length+1})+" · "+t("rcTime",{s:fmtT(T)});
      if(rk<=3){const nl=level+1;try{localStorage.setItem(LVK,String(nl))}catch(e){}body+="\n"+t("rcLevelUp",{n:nl})}
      finishInfo={rank:rk,score,time:T}}
    else if(ok){score=Math.round(coins*25+lives*150+Math.max(0,80-T)*10+level*100);title=t("rcFinished");
      body=t("rcCoins",{n:coins})+" · ❤"+lives+" · "+t("rcTime",{s:fmtT(T)});const nl=level+1;try{localStorage.setItem(LVK,String(nl))}catch(e){}body+="\n"+t("rcLevelUp",{n:nl});finishInfo={score,time:T}}
    else{score=Math.round(coins*25+Math.floor(P/100));title=t("rcCrash");body=t("rcCoins",{n:coins})+" · "+Math.floor(P/LAP*100)+"%";finishInfo={score,time:T,crash:true}}
    env.finish({score,title,body,delay:ok||!bike?900:700})}
  function updateCars(dt){
    for(let i=0;i<cars.length;i++){const c=cars[i];
      if(bike){c.z+=c.s*dt;if(c.z-P<-1600){/* respawn ahead */
          let mz=P+1800;for(let j=0;j<cars.length;j++)if(cars[j].z>mz)mz=cars[j].z;
          c.z=Math.max(P+DRAW*SEG*.8,mz+1100+rnd()*900);let l=[-.62,0,.62][Math.floor(rnd()*3)];c.x=c.lane=l;c.s=MAXS*(.22+rnd()*.14);c.col=COLS[Math.floor(rnd()*COLS.length)]}
        continue}
      const sg=segAt(c.z),cv2=Math.abs(curve[sg]);let tgt=c.max*(1-.1*cv2/6);
      const gap=c.z-P;if(gap<-5000)tgt*=1.1;else if(gap>7000)tgt*=.9;
      c.s+=(tgt-c.s)*Math.min(1,dt*.8);if(phase==="count")c.s=0;
      /* avoidance */
      let dir=0,blocked=false;
      for(let j=-1;j<cars.length;j++){if(j===i)continue;const oz=j<0?P:cars[j].z,ox=j<0?px:cars[j].x,os=j<0?spd:cars[j].s,dz=oz-c.z;
        if(dz>0&&dz<1500&&Math.abs(ox-c.x)<.62){dir=(c.x<ox)?-1:1;if(c.x>.7)dir=-1;else if(c.x<-.7)dir=1;if(dz<420&&Math.abs(ox-c.x)<.5){blocked=true;c.s=Math.min(c.s,os*.99)}}}
      if(dir)c.x+=dir*dt*.95*(c.s/MAXS+.2);else c.x+=(c.lane+Math.sin(time*.6+c.off)*.15-c.x)*Math.min(1,dt*.9);
      c.x=clamp(c.x,-.85,.85);c.z+=c.s*dt}}
  const api={
    state(){return{P,spd,speedPct:spd/MAXS,x:px,lap:Math.min(LAPS,Math.floor(P/LAP)+1),rank:rankOf(),nitro:nitroE,nitroOn:nitroOn||kN||fNit===true,lives,coins,done,phase,cd,time,level,steer,kmh:kmh(),inv,cars:cars.length,total:TOT,finish:finishInfo,laps:LAPS}},
    steer(v){fSteer=v},nitro(on){fNit=on},brake(on){fBrk=on},skipCountdown(){cd=0;phase="race"},setPos(z){P=z},setSpeed(v){spd=v},
    cars:()=>cars,coinsList:()=>({z:coinZ,x:coinX,t:coinT}),setX(v){px=v},
    forceCollision(){if(bike){cars[0].z=P+160;cars[0].x=cars[0].lane=px}else{cars[0].z=P+170;cars[0].x=cars[0].lane=px;cars[0].s=0;cars[0].max=0}},
    finishNow(){P=TOT-300},addCoinAhead(){coinZ.push(P+420);coinX.push(px);coinT.push(0)},track:()=>({N,LAP,level}),
    snapshotPx:()=>({W,H,hy,k})};
  /* ----- step ----- */
  function step(dt){
    frame++;
    if(phase==="count"){cd-=dt;if(cd<=0){phase="race";cd=0;SND.go&&SND.go();env.float(W/2,H*.4,t("rcGo"),"#fde047",44)}else if(Math.ceil(cd+.2)!==Math.ceil(cd+.2+dt)&&Math.ceil(cd)<=3)SND.tick&&SND.tick();
      updateCars(dt);lean+=(0-lean)*Math.min(1,dt*6);return}
    if(phase==="race")time+=dt;
    if(inv>0)inv-=dt;if(cool>0)cool-=dt;
    const live=phase==="race";
    const sI=fSteer!=null?fSteer:(kL?-1:0)+(kR?1:0)||steerIn;
    const nWant=live&&((fNit!=null?fNit:(nitroOn||kN))),bWant=live&&((fBrk!=null?fBrk:(brakeOn||kB)));
    steer+=(sI-steer)*Math.min(1,dt*(bike?11:8));
    const sp=spd/MAXS,sg=segAt(P),seg=curve[sg];
    const useN=nWant&&nitroE>.02&&spd>MAXS*.2;
    nitroE=clamp(nitroE+(useN?-.26:.05)*dt,0,1);
    const cap=(useN?1.35:1)*MAXS,offroad=Math.abs(px)>1.05;
    if(live){
      if(bWant)spd-=BRK*dt;else spd+=ACC*(useN?2.4:1)*dt;
      if(spd>cap)spd=Math.max(cap,spd-ACC*dt*1.5)
      if(offroad&&spd>MAXS*.28)spd-=MAXS*.7*dt;
      spd=clamp(spd,0,MAXS*1.4)}
    else{spd*=Math.pow(.2,dt)}
    const dx=dt*2*sp*STEER;
    if(live||phase==="done"){px+=steer*dx-dx*sp*seg*CENT;px=clamp(px,-2.6,2.6)}
    P+=spd*dt;
    skyX+=seg*sp*dt*38;
    lean+=((steer*(bike?.4:.12))-lean)*Math.min(1,dt*10);
    pitch+=(((useN&&bike)?-.3:0)-pitch)*Math.min(1,dt*8);
    if(live){
      updateCars(dt);
      /* collisions with traffic / opponents */
      for(let i=0;i<cars.length;i++){const c=cars[i],dz=c.z-P;
        if(dz>-160&&dz<200&&Math.abs(c.x-px)<(PW+CARW)/2/ROADW*1.0){
          if(bike){if(inv<=0&&cool<=0){hit(c);c.z=P-3000;if(done)return}else if(inv>0){}}
          else if(cool<=0){hit(c);P=Math.min(P,c.z-190);px+=(px<c.x?-1:1)*.12}}}
      /* scenery collision off-road */
      if(Math.abs(px)>1.3&&cool<=0){const a=sg,b=(sg+1)%N;for(const q of[a,b]){const ty=scn[q];if((ty===1||ty===2||ty===3)&&Math.abs(scnO[q]-px)<.32){
          if(bike&&inv<=0){hit(null)}else if(!bike){hit(null);spd=Math.min(spd,MAXS*.2)}px+=(px<scnO[q]?-.35:.35);break}}}
      /* coins */
      if(bike){for(let i=0;i<coinZ.length;i++){if(coinT[i])continue;const dz=coinZ[i]-P;if(dz>-150&&dz<220&&Math.abs(coinX[i]-px)<.34){coinT[i]=1;coins++;nitroE=Math.min(1,nitroE+.04);SND.point&&SND.point();env.float(W/2,H*.62,"+25","#ffd93d",20)}}}
      /* finish */
      if(P>=TOT)endRace(true);
    }
    if(phase==="done"&&doneT>=0)doneT+=dt;
    /* offroad dust */
    if(offroad&&sp>.1&&frame%4===0&&!done){env.burst(W/2+(rnd()-.5)*W*.2,H*.9,TH.gA==="#150a33"?"#5b3aa8":"#8bc26a",2,120,3,200,.5)}
    /* HUD */
    if(!(hudT++%5)){const r=rankOf();rankNow=r;const lap=Math.min(LAPS,Math.floor(P/LAP)+1);
      if(!bike)env.hud(t("rcRank",{n:r,m:cars.length+1}),t("rcLapOf",{a:lap,b:LAPS}),kmh()+" "+t("rcKmh"));
      else env.hud("❤".repeat(Math.max(0,lives))+"  🪙"+coins,t("rcLapOf",{a:lap,b:LAPS}),kmh()+" "+t("rcKmh"))}
  }
  /* ----- resize / cache ----- */
  function resize(w,hh){
    W=w;H=hh;hy=hh*.4;k=w*.272;
    btn.r=Math.max(30,Math.min(w,hh)*.095);btn.nx=w-btn.r-14;btn.ny=hh-btn.r-18;btn.bx=btn.r+14;btn.by=hh-btn.r-18;
    const g=env.g;skyG=g.createLinearGradient(0,0,0,hy);const st=TH.sky;st.forEach((c,i)=>skyG.addColorStop(i/(st.length-1),c));
    fogG=g.createLinearGradient(0,hy-hh*.05,0,hy+hh*.2);fogG.addColorStop(0,TH.fog);fogG.addColorStop(.35,TH.fog);fogG.addColorStop(1,"rgba(0,0,0,0)");
    sunG=g.createLinearGradient(0,0,0,1);sunG.addColorStop(0,"#fff0a0");sunG.addColorStop(.5,"#ff9a5a");sunG.addColorStop(1,"#ff2d95")}
  /* ----- draw ----- */
  function drawBackdrop(g,w){
    g.fillStyle=skyG;g.fillRect(0,0,w,hy+2);
    if(TH.stars){g.fillStyle="#fff";for(let i=0;i<stars.length;i++){const s=stars[i];g.globalAlpha=.4+.4*Math.sin(time*2+i);g.fillRect(((s[0]*w+skyX*.05)%w+w)%w,s[1]*hy*.7,s[2],s[2])}g.globalAlpha=1}
    if(TH.sun){const r=w*.2,cx=w*.5-(skyX*.03%w),sx=((cx%w)+w)%w;
      g.save();g.beginPath();g.rect(0,0,w,hy);g.clip();g.translate(sx,hy-r*.55);g.scale(1,1);
      const sg=g.createLinearGradient(0,-r,0,r);sg.addColorStop(0,"#fff0a0");sg.addColorStop(.5,"#ff9a5a");sg.addColorStop(1,"#ff2d95");g.fillStyle=sg;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
      g.fillStyle="rgba(37,16,79,.85)";for(let i=0;i<5;i++){const yy=r*.05+i*r*.17;g.fillRect(-r,yy,r*2,r*.03+i*r*.025)}g.restore()}
    if(TH.clouds){g.fillStyle="rgba(255,255,255,.85)";for(let i=0;i<5;i++){const cx=((i*w*.27-skyX*.12)%(w*1.4)+w*1.4)%(w*1.4)-w*.2,cy=hy*(.2+(i%3)*.16);
      g.beginPath();g.ellipse(cx,cy,w*.1,hy*.05,0,0,TAU);g.ellipse(cx+w*.07,cy+hy*.01,w*.08,hy*.045,0,0,TAU);g.ellipse(cx-w*.06,cy+hy*.015,w*.07,hy*.04,0,0,TAU);g.fill()}}
    if(TH.hills){for(let L=0;L<2;L++){g.fillStyle=L?TH.hillB:TH.hillA;g.beginPath();g.moveTo(0,hy+1);
      for(let x=0;x<=w+16;x+=16){const o=x+skyX*(L?.5:.25);g.lineTo(x,hy-hy*(.1+.07*L)*(.6+.4*Math.sin(o*.011+L*2)+.25*Math.sin(o*.027+L)))}
      g.lineTo(w,hy+1);g.closePath();g.fill()}}
    if(TH.city){for(let L=0;L<2;L++){g.fillStyle=L?TH.cityB:TH.cityA;const bw=w/10;
      for(let i=-1;i<12;i++){const o=Math.floor((i*bw+skyX*(L?.6:.3))/bw),idx=((o%64)+64)%64,hh2=hy*(L?.18:.28)*(.4+skyline[idx]*.9),x=i*bw-((skyX*(L?.6:.3))%bw);
        g.fillRect(x,hy-hh2,bw*.86,hh2+1);if(!L&&idx%3===0){g.fillStyle="#ff2d95";g.fillRect(x+bw*.1,hy-hh2,bw*.66,2);g.fillStyle=TH.cityA}}}}
  }
  function drawWorld(g,w,hh){
    g.fillStyle=TH.gA;g.fillRect(0,hy,w,hh-hy);
    const base=Math.floor(P/SEG),frac=P-base*SEG,b0=base%N,pct=frac/SEG;
    const camY=CAMH+lerp(ys[b0],ys[b0+1],pct);
    let xo=0,dxo=-(curve[b0]*pct),maxY=hh+2;
    for(let n=0;n<=DRAW;n++){const i=(base+n)%N,z=n*SEG-frac+ZB,sc=CD/z;
      S[n]=sc;X[n]=w/2+sc*(xo-px*ROADW)*k;Y[n]=hy-sc*(ys[i]-camY)*k;WD[n]=sc*ROADW*k;xo+=dxo;dxo+=curve[i]}
    for(let n=0;n<DRAW;n++){const ok=Y[n+1]<Y[n]&&Y[n+1]<maxY;vis[n]=ok?1:0;if(ok)maxY=Y[n]}
    /* bucket cars + coins */
    chead.fill(-1,0,DRAW+1);cohead.fill(-1,0,DRAW+1);
    for(let i=0;i<cars.length;i++){const dz=cars[i].z-P+frac;if(dz<-420||dz>=DRAW*SEG)continue;let n=Math.floor(dz/SEG);if(n<0)n=0;cnext[i]=chead[n];chead[n]=i}
    if(bike){for(let i=0;i<coinZ.length&&i<400;i++){if(coinT[i])continue;const dz=coinZ[i]-P+frac;if(dz<0||dz>=DRAW*SEG*.9)continue;const n=Math.floor(dz/SEG);conext[i]=cohead[n];cohead[n]=i}}
    const sw=Math.floor(frame*0+0);void sw;
    for(let n=DRAW-1;n>=0;n--){
      if(!vis[n])continue;
      const gi=base+n,i=gi%N,x1=X[n],y1=Math.ceil(Y[n])+1,x2=X[n+1],y2=Math.floor(Y[n+1]),w1=WD[n],w2=WD[n+1],alt=((gi/3)|0)&1;
      g.fillStyle=alt?TH.gB:TH.gA;g.fillRect(0,y2,w,y1-y2);
      const r1=w1*.14,r2=w2*.14;
      g.fillStyle=alt?TH.rumA:TH.rumB;
      quad(g,x1-w1-r1,y1,x1-w1,y1,x2-w2,y2,x2-w2-r2,y2);quad(g,x1+w1,y1,x1+w1+r1,y1,x2+w2+r2,y2,x2+w2,y2);
      if(i===2){for(let c=0;c<10;c++){g.fillStyle=((c)&1)?"#111":"#fff";const a1=x1-w1+w1*.2*c,a2=x2-w2+w2*.2*c;quad(g,a1,y1,a1+w1*.2,y1,a2+w2*.2,y2,a2,y2)}}
      else{g.fillStyle=alt?TH.rA:TH.rB;quad(g,x1-w1,y1,x1+w1,y1,x2+w2,y2,x2-w2,y2);
        if(!alt){g.fillStyle=TH.lane;const l1=w1*.025,l2=w2*.025;quad(g,x1-w1/3-l1,y1,x1-w1/3+l1,y1,x2-w2/3+l2,y2,x2-w2/3-l2,y2);quad(g,x1+w1/3-l1,y1,x1+w1/3+l1,y1,x2+w2/3+l2,y2,x2+w2/3-l2,y2)}}
      /* scenery */
      const ty=scn[i];
      if(ty){const sc=S[n]*k,sx=x1+w1*scnO[i],by=Y[n];
        if(ty===1)drawPine(g,sx,by,2600*sc,5400*sc,TH);else if(ty===2)drawRound(g,sx,by,3000*sc,4600*sc,TH);
        else if(ty===3)drawLamp(g,sx,by,3200*sc,5400*sc,TH,scnO[i]>0?1:-1);else if(ty===4)drawBoard(g,sx,by,6400*sc,6600*sc,"TITVI");
        else if(ty===9)drawGantry(g,x1,by,w1,6500*sc)}
      /* coins */
      for(let c=cohead[n];c>=0;c=conext[c]){const dz=coinZ[c]-P+frac,pc=(dz-n*SEG)/SEG,s2=lerp(S[n],S[n+1],pc)*k,cx=lerp(x1,x2,pc)+lerp(w1,w2,pc)*coinX[c],cy=lerp(Y[n],Y[n+1],pc);
        const r=520*s2,sq=Math.abs(Math.cos(time*5+c));g.fillStyle="#b8860b";g.beginPath();g.ellipse(cx,cy-r*1.4,r*(.25+.75*sq),r,0,0,TAU);g.fill();g.fillStyle="#ffd93d";g.beginPath();g.ellipse(cx,cy-r*1.4,r*(.18+.55*sq),r*.8,0,0,TAU);g.fill()}
      /* cars */
      for(let c=chead[n];c>=0;c=cnext[c]){const cr=cars[c],dz=cr.z-P+frac,pc=(dz-n*SEG)/SEG,s2=lerp(S[n],S[n+1],pc)*k,cx=lerp(x1,x2,pc)+lerp(w1,w2,pc)*cr.x,cy=lerp(Y[n],Y[n+1],pc);
        drawCarRear(g,cx,cy,CARW*s2,cr.col,bike?false:(cr.s<cr.max*.9&&phase==="race"),false)}
    }
    /* fog */
    g.fillStyle=fogG;g.fillRect(0,hy-hh*.05,w,hh*.25+hh*.05);
  }
  function drawPlayer(g,w,hh){
    const sp=spd/MAXS,pyS=hy+(CD/ZB)*CAMH*k,bob=Math.sin(P*.012)*1.6*sp,wpx=PW*(CD/ZB)*k,sway=steer*w*.012;
    const by=pyS+bob;
    if(bike){const bw=wpx*1.35;drawBikeRear(g,w/2+sway,by,bw,lean,pitch,nitroOn||kN||fNit===true?nitroE>.02:false,inv>0?inv:0)}
    else{const flick=inv>0;drawCarRear(g,w/2+sway,by,wpx,"#ff2d5f",brakeOn||kB||fBrk===true,(nitroOn||kN||fNit===true)&&nitroE>.02&&spd>MAXS*.2);void flick}}
  function drawHud(g,w,hh){
    /* race progress strip */
    const x0=w*.12,x1=w*.88,yy=10;g.fillStyle="rgba(255,255,255,.18)";rrect(g,x0,yy-3,x1-x0,6,3);g.fill();
    const pr=clamp(P/TOT,0,1);g.fillStyle="#a47bff";rrect(g,x0,yy-3,(x1-x0)*pr,6,3);g.fill();
    if(!bike){for(let i=0;i<cars.length;i++){g.fillStyle=cars[i].col;g.beginPath();g.arc(x0+(x1-x0)*clamp(cars[i].z/TOT,0,1),yy,3,0,TAU);g.fill()}}
    g.fillStyle="#fff";g.beginPath();g.arc(x0+(x1-x0)*pr,yy,4.5,0,TAU);g.fill();
    /* nitro bar */
    const bx=btn.nx-btn.r-12,bh=btn.r*2,bw=8,by0=btn.ny+btn.r-bh;
    g.fillStyle="rgba(255,255,255,.2)";rrect(g,bx-bw/2,by0,bw,bh,4);g.fill();
    const ng=g.createLinearGradient(0,by0+bh,0,by0);ng.addColorStop(0,"#2de2ff");ng.addColorStop(1,"#a47bff");g.fillStyle=ng;
    const fh=bh*nitroE;rrect(g,bx-bw/2,by0+bh-fh,bw,Math.max(0,fh),4);g.fill();
    /* buttons */
    const nOn=nitroOn||kN||fNit===true,bOn=brakeOn||kB||fBrk===true;
    drawBtn(g,btn.nx,btn.ny,btn.r,nOn,"#7b3cff","#2de2ff",t("rcNitro"),"bolt");
    drawBtn(g,btn.bx,btn.by,btn.r,bOn,"#d42a4e","#ff8a5c",t("rcBrake"),"stop");
    /* countdown */
    if(phase==="count"){const num=Math.ceil(cd);if(num>=1&&num<=3){g.fillStyle="rgba(10,4,30,.45)";g.fillRect(0,hh*.25,w,hh*.2);g.fillStyle="#fde047";g.font="900 "+Math.round(hh*.13)+"px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(String(num),w/2,hh*.35)}}
    if(inv>0&&bike){g.fillStyle="rgba(255,60,90,"+(.1+.1*Math.sin(time*20))+")";g.fillRect(0,0,w,hh)}
    /* speed lines on nitro */
    if(nOn&&nitroE>.02&&spd>MAXS*.5){g.strokeStyle="rgba(190,230,255,.5)";g.lineWidth=2;g.beginPath();for(let i=0;i<14;i++){const a=(i/14)*TAU+time,r0=w*.3+((time*3+i*.37)%1)*w*.2;g.moveTo(w/2+Math.cos(a)*r0,hy+Math.sin(a)*r0*.8);g.lineTo(w/2+Math.cos(a)*(r0+w*.12),hy+Math.sin(a)*(r0+w*.12)*.8)}g.stroke()}
  }
  function drawBtn(g,cx,cy,r,on,c1,c2,label,ic){
    const gr=g.createLinearGradient(cx,cy-r,cx,cy+r);gr.addColorStop(0,on?c2:c1);gr.addColorStop(1,on?c1:shade(c1,-.35));
    g.globalAlpha=.9;g.fillStyle="rgba(10,4,30,.5)";g.beginPath();g.arc(cx,cy+3,r+2,0,TAU);g.fill();g.fillStyle=gr;g.beginPath();g.arc(cx,cy,r,0,TAU);g.fill();
    g.lineWidth=3;g.strokeStyle=on?"#fff":c2;g.beginPath();g.arc(cx,cy,r-3,0,TAU);g.stroke();g.globalAlpha=1;
    g.fillStyle="#fff";g.beginPath();
    if(ic==="bolt"){g.moveTo(cx+r*.12,cy-r*.5);g.lineTo(cx-r*.28,cy+r*.06);g.lineTo(cx-r*.02,cy+r*.06);g.lineTo(cx-r*.14,cy+r*.5);g.lineTo(cx+r*.3,cy-r*.08);g.lineTo(cx+r*.04,cy-r*.08);g.closePath();g.fill()}
    else{rrect(g,cx-r*.3,cy-r*.3,r*.6,r*.6,r*.1);g.fill()}
    g.font="800 "+Math.max(10,Math.round(r*.3))+"px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle="#fff";g.fillText(label,cx,cy-r-9)}
  function draw(g,w,hh){
    drawBackdrop(g,w);drawWorld(g,w,hh);drawPlayer(g,w,hh);drawHud(g,w,hh)}
  function destroy(){cv.removeEventListener("pointerdown",pd);cv.removeEventListener("pointermove",pm);cv.removeEventListener("pointerup",pu);cv.removeEventListener("pointercancel",pu);
    document.removeEventListener("keydown",kd);document.removeEventListener("keyup",ku)}
  return{api,resize,step,draw,destroy}
}

function reg(id,nameKey,descKey,hintKey,ic,color,cfg){
  TA.games.register({id,nameKey,descKey,icon:ic,color,cat:"racing",modes:["solo"],minPlayers:1,maxPlayers:1,
    start(ctx){K.arena(ctx,id,{name:nameKey,hint:hintKey,icon:ic},env=>{const gm=engine(env,cfg);if(env.W&&gm.resize)gm.resize(env.W,env.H);AR[id]=gm.api;AR.cur=gm.api;return gm})}})}
reg("carrace","g_car","gd_car","rcHintCar","ar_car2","#ec4899",{id:"carrace",kind:"car",theme:"dusk",maxSpeed:12000,laps:3});
reg("bikerace","g_bike","gd_bike","rcHintBike","ar_bike","#22c55e",{id:"bikerace",kind:"bike",theme:"day",maxSpeed:12500,laps:3});
})();

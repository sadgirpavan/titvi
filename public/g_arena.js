/* Titvi game arena framework (canvas, fixed timestep, touch-first).
   Shared arena framework (canvas + HUD + loop + particles + hint) used by Car Racing, Bike Racing and Cricket.
   Test hooks: window.__arcade (frames, running, bubble/ninja/... controllers). ?seed=NN makes the games deterministic. */
(function(){
"use strict";
if(!window.TA||!TA.games)return;
const {h,icon}=TU;const t=(k,v)=>TI.t(k,v);
const TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k;
const qs=(()=>{try{return new URLSearchParams(location.search)}catch(e){return{get:()=>null}}})();
const SEED=qs.get("seed");
function mkRng(seed){let a=0;const s=String(seed);for(let i=0;i<s.length;i++)a=(a*31+s.charCodeAt(i))>>>0;a=a||1;
  return()=>{a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const rngFor=()=>(SEED!=null&&SEED!=="")?mkRng(SEED):Math.random;
const A=window.__arcade={frames:0,running:false,env:null,game:null};

/* ---------- strings / icons ---------- */
TU.addIcons({
 ar_snd:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>',
 ar_mute:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',
 ar_q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01"/>',
 ar_swap:'<path d="M5 9h12l-3-3M19 15H7l3 3"/>'
});
TU.addStrings({
 mr:{arOk:"समजले",arSound:"आवाज",arLevel:"पातळी {n}",arLv:"प. {n}",arCombo:"कॉम्बो ×{n}",arGameOver:"खेळ संपला",arNewBest:"नवा विक्रम! 🏆",arLevelClear:"पातळी पूर्ण!",arBestN:"सर्वोत्तम: {n}",arWait:"थांबा…",arTap:"आता टॅप करा!",arTooSoon:"खूप लवकर! पुन्हा",arTapStart:"सुरू करण्यासाठी टॅप करा",arRound:"फेरी {a}/{b}",arAvg:"सरासरी: {n} ms",arTimeUp:"वेळ संपली!",arPerfect:"परफेक्ट!",arSwipeStart:"स्वाइप करून सुरू करा",arTapFlap:"टॅप करून उडवा",arMs:"{n} ms",arRounds:"फेऱ्या: {l}",arScoreN:"गुण: {n}",arDropIn:"{n} शॉट्सनंतर ओळ येईल",arWhacked:"ठोकले: {n}",arTapStack:"टॅप करा",arMiss:"चुकले",arTime:"{n} से"},
 hi:{arOk:"समझ गया",arSound:"आवाज़",arLevel:"स्तर {n}",arLv:"स्त. {n}",arCombo:"कॉम्बो ×{n}",arGameOver:"खेल खत्म",arNewBest:"नया रिकॉर्ड! 🏆",arLevelClear:"स्तर पूरा!",arBestN:"सर्वश्रेष्ठ: {n}",arWait:"रुकिए…",arTap:"अब टैप करें!",arTooSoon:"बहुत जल्दी! फिर से",arTapStart:"शुरू करने के लिए टैप करें",arRound:"राउंड {a}/{b}",arAvg:"औसत: {n} ms",arTimeUp:"समय खत्म!",arPerfect:"परफेक्ट!",arSwipeStart:"स्वाइप करके शुरू करें",arTapFlap:"टैप करके उड़ाएँ",arMs:"{n} ms",arRounds:"राउंड: {l}",arScoreN:"स्कोर: {n}",arDropIn:"{n} शॉट बाद पंक्ति आएगी",arWhacked:"ठोके: {n}",arTapStack:"टैप करें",arMiss:"चूके",arTime:"{n} से"},
 en:{arOk:"Got it",arSound:"Sound",arLevel:"Level {n}",arLv:"Lv {n}",arCombo:"Combo ×{n}",arGameOver:"Game over",arNewBest:"New record! 🏆",arLevelClear:"Level clear!",arBestN:"Best: {n}",arWait:"Wait…",arTap:"Tap now!",arTooSoon:"Too soon! Again",arTapStart:"Tap to start",arRound:"Round {a}/{b}",arAvg:"Average: {n} ms",arTimeUp:"Time's up!",arPerfect:"Perfect!",arSwipeStart:"Swipe to start",arTapFlap:"Tap to flap",arMs:"{n} ms",arRounds:"Rounds: {l}",arScoreN:"Score: {n}",arDropIn:"Ceiling drops in {n} shots",arWhacked:"Whacked: {n}",arTapStack:"Tap",arMiss:"Miss",arTime:"{n}s"}});

TU.addCSS(`
.ar-wrap{position:absolute;inset:0;display:flex;flex-direction:column;background:#150a2e;padding-bottom:var(--sab,0px);overflow:hidden}
.ar-hud{flex:none;display:flex;align-items:center;gap:6px;padding:8px 10px;background:linear-gradient(#2e1766,#1f0f48);color:#fff;z-index:5}
.ar-chips{flex:1;min-width:0;display:flex;gap:6px;align-items:center;overflow:hidden}
.ar-chip{display:inline-flex;align-items:center;gap:4px;padding:5px 10px;border-radius:99px;background:rgba(255,255,255,.13);font-weight:700;font-size:13px;white-space:nowrap;font-variant-numeric:tabular-nums}
.ar-chip:empty{display:none}.ar-chip.hot{background:linear-gradient(135deg,#a47bff,#6d3fd6)}
.ar-btn{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.14);color:#fff;border:0}
.ar-btn:active{transform:scale(.92)}
.ar-stage{flex:1;min-height:0;position:relative;overflow:hidden}
.ar-cv{position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none;display:block}
.ar-hint{position:absolute;inset:0;z-index:15;display:grid;place-items:center;background:rgba(21,10,46,.74);animation:sFade .2s}
.ar-hint-c{width:min(320px,86%);background:var(--surface);color:var(--text);border-radius:26px;padding:22px 20px;text-align:center;display:flex;flex-direction:column;gap:10px;align-items:center;box-shadow:0 12px 40px rgba(0,0,0,.35)}
.ar-hint-ic{width:60px;height:60px;border-radius:20px;background:var(--grad);color:#fff;display:grid;place-items:center}
.ar-hint-c h3{margin:2px 0 0;font-size:19px}.ar-hint-c p{margin:0;color:var(--muted);font-size:14.5px;line-height:1.5}
.ar-hint-c .btn{width:100%;margin-top:6px}`);

/* ---------- audio ---------- */
let AC=null,muted=false;try{muted=localStorage.getItem("titvi.arc.mute")==="1"}catch(e){}
function actx(){if(AC)return AC;try{const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}catch(e){}return AC}
function tone(f,d,type,v,slide,delay){
  if(muted)return;const a=actx();if(!a)return;
  try{if(a.state==="suspended")a.resume();const o=a.createOscillator(),g=a.createGain(),t0=a.currentTime+(delay||0);
    o.type=type||"sine";o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(40,f+slide),t0+d);
    g.gain.setValueAtTime(v==null?.1:v,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+d+.03)}catch(e){}}
function noise(d,v,hp){
  if(muted)return;const a=actx();if(!a)return;
  try{const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);
    const s=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter();f.type="highpass";f.frequency.value=hp||800;s.buffer=b;g.gain.value=v||.15;s.connect(f);f.connect(g);g.connect(a.destination);s.start()}catch(e){}}
const SND={
 pop(i){tone(420+(i||0)*55,.12,"sine",.12,380)},shoot(){tone(300,.1,"triangle",.1,500)},swap(){tone(520,.06,"square",.04,200)},
 thud(){tone(150,.12,"sine",.14,-60)},slice(){noise(.12,.13,2500);tone(900,.08,"triangle",.05,-500)},bomb(){noise(.5,.3,100);tone(90,.4,"sawtooth",.15,-50)},
 flap(){tone(380,.09,"triangle",.07,260)},point(){tone(880,.07,"square",.05);tone(1320,.09,"square",.05,0,.07)},
 over(){tone(330,.18,"sawtooth",.1,-120);tone(220,.3,"sawtooth",.1,-100,.16)},win(){[523,659,784,1047].forEach((f,i)=>tone(f,.14,"triangle",.1,0,i*.09))},
 eat(){tone(600,.07,"square",.06,400)},tick(){tone(1000,.03,"square",.04)},go(){tone(880,.15,"triangle",.14)},perfect(n){tone(660+Math.min(n||0,8)*70,.14,"triangle",.1,200)},
 miss(){tone(200,.15,"sawtooth",.08,-80)},click(){tone(700,.04,"square",.04)}
};
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ---------- drawing helpers ---------- */
function rrect(g,x,y,w,hh,r){r=Math.min(r,w/2,hh/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+hh,r);g.arcTo(x+w,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let k=l>1e-9?((px-ax)*dx+(py-ay)*dy)/l:0;k=clamp(k,0,1);const x=ax+dx*k-px,y=ay+dy*k-py;return Math.sqrt(x*x+y*y)}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,gg=n>>8&255,b=n&255;const f=k<0?0:255,p=Math.abs(k);r=Math.round(lerp(r,f,p));gg=Math.round(lerp(gg,f,p));b=Math.round(lerp(b,f,p));return"rgb("+r+","+gg+","+b+")"}
function fitText(g,s,maxW,size,weight){let z=size;g.font=(weight||"700")+" "+z+"px system-ui,sans-serif";while(g.measureText(s).width>maxW&&z>10){z-=1;g.font=(weight||"700")+" "+z+"px system-ui,sans-serif"}return z}

/* ---------- arena: canvas + HUD + loop + particles + hint ---------- */
function arena(ctx,id,o,init){
  o=o||{};const rnd=rngFor();const STEP=1/60;
  const cv=h("canvas",{class:"ar-cv",id:"arCanvas"});
  const stage=h("div",{class:"ar-stage"},cv);
  const chips=[0,1,2].map(i=>h("span",{class:"ar-chip",id:"arChip"+i}));
  const sndB=h("button",{type:"button",class:"ar-btn",id:"arSnd","aria-label":t("arSound"),onclick:()=>{muted=!muted;try{localStorage.setItem("titvi.arc.mute",muted?"1":"0")}catch(e){}paintSnd();SND.click()}});
  const helpB=h("button",{type:"button",class:"ar-btn",id:"arHelp","aria-label":t("gHow"),onclick:()=>showHint()},icon("ar_q",18,2));
  const wrap=h("div",{class:"ar-wrap",id:"arWrap"},h("div",{class:"ar-hud"},h("div",{class:"ar-chips"},chips),helpB,sndB),stage);
  ctx.mount.append(wrap);
  const paintSnd=()=>{sndB.textContent="";sndB.append(icon(muted?"ar_mute":"ar_snd",18,2));sndB.setAttribute("aria-pressed",muted?"true":"false")};paintSnd();
  const env={ctx,rnd,cv,g:cv.getContext("2d"),W:0,H:0,dpr:1,paused:false,ended:false,time:0,frames:0,parts:[],floats:[],shake:0,
    hud(a,b,c){[a,b,c].forEach((v,i)=>{if(v!==undefined&&chips[i].textContent!==String(v==null?"":v))chips[i].textContent=v==null?"":String(v)})},
    chip:(i,cls)=>chips[i].className="ar-chip"+(cls?" "+cls:""),
    burst(x,y,color,n,sp,size,grav,life){for(let i=0;i<n;i++){const a=rnd()*TAU,s=sp*(.35+rnd()*.65);env.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-sp*.25,life:(life||.7)*(.6+rnd()*.6),max:(life||.7),size:size*(.5+rnd()*.8),color,g:grav==null?600:grav})}},
    float(x,y,text,color,size){env.floats.push({x,y,text,color:color||"#fff",size:size||20,life:1.1})},
    ring(x,y,color,r){env.parts.push({x,y,vx:0,vy:0,life:.4,max:.4,size:r||30,color,g:0,ring:true})},
    sfx:SND,vib,
    finish(r){ /* r:{score,title,body,lower,extra} */
      if(env.ended)return;env.ended=true;
      const rec=r.score!=null&&r.score!==0&&ctx.setBest(r.score,!r.lower);
      if(rec)SND.win();else SND.over();vib(rec?[40,40,80]:90);
      setTimeout(()=>{ctx.over({title:rec?t("arNewBest"):(r.title||t("arGameOver")),body:(rec&&r.title?r.title+(r.body?" · ":""):"")+(r.body||""),score:r.score,win:rec?true:false})},r.delay==null?650:r.delay)}};
  A.env=env;A.game=id;
  const bestStr=()=>{const b=ctx.best();return b==null?"":"★ "+b};env.bestStr=bestStr;
  let game=null,raf=0,dead=false,last=0,acc=0,hidden=!!document.hidden,hintEl=null;
  function showHint(){
    if(hintEl||!o.hint)return;env.paused=true;
    hintEl=h("div",{class:"ar-hint",id:"arHint"},h("div",{class:"ar-hint-c"},h("div",{class:"ar-hint-ic"},icon(o.icon||"games",30,1.9)),h("h3",{text:t(o.name)}),h("p",{text:t(o.hint)}),
      h("button",{type:"button",class:"btn lg",id:"arHintOk",onclick:()=>{hintEl.remove();hintEl=null;env.paused=false;last=0;try{localStorage.setItem("titvi.arc.hint."+id,"1")}catch(e){}}},t("arOk"))));
    wrap.append(hintEl)}
  env.showHint=showHint;
  let seen=false;try{seen=localStorage.getItem("titvi.arc.hint."+id)==="1"}catch(e){}
  if(!seen&&!(SEED!=null&&SEED!==""))showHint();
  const fit=()=>{const w=stage.clientWidth,hh=stage.clientHeight;if(!w||!hh)return false;
    const d=Math.min(window.devicePixelRatio||1,2.5),pw=Math.round(w*d),ph=Math.round(hh*d);
    const ch=cv.width!==pw||cv.height!==ph||w!==env.W||hh!==env.H;
    if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
    env.W=w;env.H=hh;env.dpr=d;if(ch&&game&&game.resize)game.resize(w,hh);return true};
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*(env.W/(r.width||1)),(e.clientY-r.top)*(env.H/(r.height||1))]};
  let down=false;
  const pd=e=>{actx();if(env.paused||!game)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}down=true;const p=pos(e);game.down&&game.down(p[0],p[1],e);e.preventDefault()};
  const pm=e=>{if(!down||env.paused||!game)return;const p=pos(e);game.move&&game.move(p[0],p[1],e);e.preventDefault()};
  const pu=e=>{if(!down)return;down=false;if(game&&game.up&&!env.paused){const p=pos(e);game.up(p[0],p[1],e)}};
  cv.addEventListener("pointerdown",pd);cv.addEventListener("pointermove",pm);cv.addEventListener("pointerup",pu);cv.addEventListener("pointercancel",pu);
  cv.addEventListener("contextmenu",e=>e.preventDefault());
  const key=e=>{if(game&&game.key&&!env.paused){if(game.key(e))e.preventDefault()}};
  document.addEventListener("keydown",key);
  const vis=()=>{hidden=!!document.hidden;last=0;acc=0};document.addEventListener("visibilitychange",vis);
  let ro=null;try{if(window.ResizeObserver){ro=new ResizeObserver(()=>fit());ro.observe(stage)}}catch(e){}
  window.addEventListener("resize",fit);
  function stepParts(dt){
    const P=env.parts;for(let i=P.length-1;i>=0;i--){const p=P[i];p.life-=dt;if(p.life<=0){P[i]=P[P.length-1];P.pop();continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
    const F=env.floats;for(let i=F.length-1;i>=0;i--){const f=F[i];f.life-=dt;f.y-=36*dt;if(f.life<=0)F.splice(i,1)}
    if(env.shake>0)env.shake=Math.max(0,env.shake-dt*30)}
  function drawParts(g){
    for(const p of env.parts){const k=clamp(p.life/p.max,0,1);g.globalAlpha=k;
      if(p.ring){g.strokeStyle=p.color;g.lineWidth=3*k+1;g.beginPath();g.arc(p.x,p.y,p.size*(1.2-k),0,TAU);g.stroke()}
      else{g.fillStyle=p.color;g.beginPath();g.arc(p.x,p.y,Math.max(.6,p.size*(.4+k*.6)),0,TAU);g.fill()}}
    g.globalAlpha=1;g.textAlign="center";g.textBaseline="middle";
    for(const f of env.floats){g.globalAlpha=clamp(f.life*1.6,0,1);g.font="800 "+f.size+"px system-ui,sans-serif";g.lineWidth=4;g.strokeStyle="rgba(30,10,70,.7)";g.strokeText(f.text,f.x,f.y);g.fillStyle=f.color;g.fillText(f.text,f.x,f.y)}
    g.globalAlpha=1}
  env.drawParts=drawParts;
  function frame(now){
    if(dead)return;raf=requestAnimationFrame(frame);
    if(hidden)return;
    if(!game){if(!fit())return;try{game=init(env);A.ctl=game}catch(e){console.error(e);return}}
    if(!last)last=now;let dt=(now-last)/1000;last=now;if(!(dt>=0))dt=0;if(dt>.1)dt=.1;acc+=dt;let n=0;
    while(acc>=STEP&&n<6){if(!env.paused){env.time+=STEP;game.step(STEP);stepParts(STEP)}acc-=STEP;n++}
    if(n>=6)acc=0;
    if((env.frames&31)===0)fit();
    const g=env.g;g.setTransform(env.dpr,0,0,env.dpr,0,0);
    g.save();if(env.shake>0)g.translate((rnd()-.5)*env.shake,(rnd()-.5)*env.shake);
    game.draw(g,env.W,env.H);drawParts(g);g.restore();
    env.frames++;A.frames++}
  A.running=true;raf=requestAnimationFrame(frame);
  ctx.onExit(()=>{dead=true;A.running=false;cancelAnimationFrame(raf);
    cv.removeEventListener("pointerdown",pd);cv.removeEventListener("pointermove",pm);cv.removeEventListener("pointerup",pu);cv.removeEventListener("pointercancel",pu);
    document.removeEventListener("keydown",key);document.removeEventListener("visibilitychange",vis);window.removeEventListener("resize",fit);
    if(ro)try{ro.disconnect()}catch(e){}if(game&&game.destroy)try{game.destroy()}catch(e){}});
  return env}

TA.arcade={arena,SND,tone,noise,rrect,clamp,lerp,TAU,shade,fitText,rngFor,vib};
})();

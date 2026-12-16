/* Titvi puzzle games: Sudoku and 2048 (offline). */
(function(){
"use strict";
if(!window.TA||!TA.games)return;
const {h,icon}=TU;const t=(k,v)=>TI.t(k,v);
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const seedP=new URLSearchParams(location.search).get("seed");
const baseRnd=seedP!=null?mulberry((+seedP||1)+99):Math.random;
const R=()=>(window.__rng?window.__rng():baseRnd());
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sfx=n=>{try{TU.sfx[n]&&TU.sfx[n]()}catch(e){}};
const LS={get(k,d){try{const v=localStorage.getItem("titvi.pz."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.pz."+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem("titvi.pz."+k)}catch(e){}}};
TU.addCSS(`
.pz-wrap{flex:1;min-height:0;display:flex;flex-direction:column;overflow-y:auto}
.pz-top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 14px;flex:none}
.pz-top .gz-chip b{font-variant-numeric:tabular-nums}
.pz-pick{display:flex;flex-direction:column;gap:10px;padding:18px;margin:auto 0;width:100%}
.pz-pick h3{margin:0 0 4px;text-align:center}
.pz-pick .btn{width:100%}
.pz-center{display:flex;justify-content:center;padding:0 10px}
.sd-grid{display:grid;grid-template-columns:repeat(9,1fr);width:min(94vw,52vh);aspect-ratio:1;background:var(--text);gap:1px;border:2px solid var(--text);border-radius:10px;overflow:hidden;margin:2px auto}
.sd-c{position:relative;background:var(--surface);display:grid;place-items:center;font-size:min(5.6vw,3.6vh);font-weight:600;color:var(--accent);padding:0}
.sd-c.g{color:var(--text);font-weight:700}
.sd-c.sel{background:#DDD0FB}.sd-c.rel{background:var(--tint)}.sd-c.same{background:#C7B2F7}
.sd-c.bad{color:var(--danger)!important}
.sd-c.bx{border-right:2px solid var(--text)}.sd-c.by{border-bottom:2px solid var(--text)}
.sd-n{position:absolute;inset:1px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);font-size:min(2.3vw,1.5vh);font-weight:500;color:var(--muted);line-height:1}
.sd-n i{font-style:normal;display:grid;place-items:center}
.sd-pad{display:grid;grid-template-columns:repeat(9,1fr);gap:5px;padding:10px 10px 4px}
.sd-pad button{padding:10px 0;border-radius:12px;background:var(--surface);border:1px solid var(--line);font-size:20px;font-weight:700;color:var(--accent)}
.sd-pad button:disabled{opacity:.3}
.sd-tools{display:flex;justify-content:center;gap:8px;padding:6px 10px calc(14px + var(--sab))}
.sd-tools button{display:flex;align-items:center;gap:6px;padding:9px 14px;border-radius:99px;background:var(--surface);border:1px solid var(--line);font-weight:600;color:var(--text)}
.sd-tools button.on{background:var(--grad);color:#fff;border-color:transparent}
.g48{position:relative;width:min(94vw,56vh);aspect-ratio:1;margin:auto;background:#BBA9E8;border-radius:16px;padding:8px;touch-action:none}
.g48 .bgc{position:absolute;width:calc((100% - 16px - 24px)/4);height:calc((100% - 16px - 24px)/4);background:rgba(255,255,255,.35);border-radius:10px}
.g48 .tl{position:absolute;width:calc((100% - 16px - 24px)/4);height:calc((100% - 16px - 24px)/4);border-radius:10px;display:grid;place-items:center;font-weight:800;font-size:min(8vw,5vh);transition:transform .12s ease;color:#fff}
.g48 .tl.pop{animation:g48pop .18s}
@keyframes g48pop{0%{scale:.4}60%{scale:1.15}100%{scale:1}}
`,"pz-css");
/* ---- strings ---- */
const A={mr:{},hi:{},en:{}};
const add=(k,mr,hi,en)=>{A.mr[k]=mr;A.hi[k]=hi;A.en[k]=en};
add("g_sudoku","सुडोकू","सुडोकू","Sudoku");add("gd_sudoku","अंकांचे कोडे","अंकों की पहेली","Number puzzle");
add("g_g2048","2048","2048","2048");add("gd_g2048","टाइल्स जोडा","टाइल्स जोड़ें","Merge tiles");
add("pzEasy","सोपे","आसान","Easy");add("pzMed","मध्यम","मध्यम","Medium");add("pzHard","कठीण","कठिन","Hard");add("pzLevel","पातळी निवडा","स्तर चुनें","Choose level");
add("pzTime","वेळ","समय","Time");add("pzMist","चुका","गलतियाँ","Mistakes");add("pzNotes","नोट्स","नोट्स","Notes");add("pzErase","खोडा","मिटाएँ","Erase");add("pzUndo","मागे","पीछे","Undo");add("pzHint","सूचना","संकेत","Hint");
add("pzResume","आधीचा खेळ सुरू ठेवा","पिछला खेल जारी रखें","Resume saved game");add("pzNew","नवीन खेळ","नया खेल","New game");
add("pzSolved","कोडे सुटले! 🎉","पहेली हल! 🎉","Puzzle solved! 🎉");add("pzSolvedB","वेळ {s}, चुका {m}","समय {s}, गलतियाँ {m}","Time {s}, mistakes {m}");
add("g48Score","गुण","स्कोर","Score");add("g48Best","सर्वोत्तम","सर्वश्रेष्ठ","Best");add("g48Over","खेळ संपला","खेल खत्म","Game over");add("g48Win","2048 झाले! 🎉","2048 हो गया! 🎉","You reached 2048! 🎉");add("g48Keep","पुढे खेळा","आगे खेलें","Keep going");add("g48Swipe","टाइल्स जोडण्यासाठी स्वाइप करा","टाइल्स जोड़ने के लिए स्वाइप करें","Swipe to merge tiles");
TU.addStrings(A);
const fmtT=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
const bar=(l,r)=>h("div",{class:"pz-top"},l,r);
const chip=(txt,id)=>h("span",{class:"gz-chip",id:id||null},txt);
function levelPick(ctx,wrap,labels,onPick,extra){
  wrap.textContent="";
  const box=h("div",{class:"pz-pick"},h("h3",{text:t(extra||"pzLevel")}));
  labels.forEach(([k,lab,id])=>box.append(h("button",{type:"button",class:"btn lg",id:id||null,onclick:()=>onPick(k)},lab)));
  wrap.append(box)}

/* ================= SUDOKU ================= */
function sdSolve(g,limit){ // count solutions up to limit
  let count=0;const rows=Array(9).fill(0),cols=Array(9).fill(0),box=Array(9).fill(0);
  for(let i=0;i<81;i++)if(g[i]){const r=(i/9)|0,c=i%9,b=((r/3)|0)*3+((c/3)|0),m=1<<g[i];rows[r]|=m;cols[c]|=m;box[b]|=m}
  const a=g.slice();
  (function rec(){
    if(count>=limit)return;
    let best=-1,bm=0,bc=10;
    for(let i=0;i<81;i++)if(!a[i]){const r=(i/9)|0,c=i%9,b=((r/3)|0)*3+((c/3)|0),used=rows[r]|cols[c]|box[b];let n=0;for(let d=1;d<=9;d++)if(!(used&(1<<d)))n++;if(n<bc){bc=n;best=i;bm=used;if(n<=1)break}}
    if(best<0){count++;return}
    const r=(best/9)|0,c=best%9,b=((r/3)|0)*3+((c/3)|0);
    for(let d=1;d<=9;d++)if(!(bm&(1<<d))){a[best]=d;rows[r]|=1<<d;cols[c]|=1<<d;box[b]|=1<<d;rec();rows[r]&=~(1<<d);cols[c]&=~(1<<d);box[b]&=~(1<<d);a[best]=0;if(count>=limit)return}
  })();
  return count}
function sdFull(){
  const g=Array(81).fill(0);
  (function rec(i){
    if(i===81)return true;
    const r=(i/9)|0,c=i%9;const ds=shuffle([1,2,3,4,5,6,7,8,9]);
    for(const d of ds){let ok=true;for(let k=0;k<9&&ok;k++){if(g[r*9+k]===d||g[k*9+c]===d)ok=false}
      const br=r-r%3,bc=c-c%3;for(let a=0;a<3&&ok;a++)for(let b=0;b<3;b++)if(g[(br+a)*9+bc+b]===d){ok=false;break}
      if(ok){g[i]=d;if(rec(i+1))return true;g[i]=0}}
    return false})(0);
  return g}
function sdMake(clues){
  const sol=sdFull(),p=sol.slice();let order=shuffle([...Array(81).keys()]),left=81;
  for(const i of order){if(left<=clues)break;const v=p[i];p[i]=0;if(sdSolve(p,2)!==1)p[i]=v;else left--}
  return {puz:p,sol}}
window.__sudoku={make:sdMake,count:sdSolve};
TA.games.register({id:"sudoku",nameKey:"g_sudoku",descKey:"gd_sudoku",icon:"grid",color:"#0EA5E9",cat:"puzzle",modes:["solo"],minPlayers:1,maxPlayers:1,
 start(ctx){
  let timer=null;ctx.onExit(()=>clearInterval(timer));
  const wrap=h("div",{class:"pz-wrap"});ctx.mount.append(wrap);
  const saved=LS.get("sudoku",null);
  const begin=lvl=>{const clues={easy:40,med:32,hard:27}[lvl];wrap.textContent="";wrap.append(h("div",{class:"pz-pick"},h("p",{class:"bg-msg",text:"…"})));
    setTimeout(()=>{const g=sdMake(clues);play({lvl,puz:g.puz,sol:g.sol,grid:g.puz.slice(),notes:Array(81).fill(0),mist:0,secs:0,hist:[],hints:0})},30)};
  const menu=()=>{
    const items=[["easy",t("pzEasy"),"sdEasy"],["med",t("pzMed"),"sdMed"],["hard",t("pzHard"),"sdHard"]];
    if(saved&&!saved.done)items.unshift(["resume",t("pzResume"),"sdResume"]);
    levelPick(ctx,wrap,items,k=>{if(k==="resume")play(saved);else begin(k)})};
  function play(S){
    let sel=-1,notesOn=false;clearInterval(timer);
    const cells=[];const gridEl=h("div",{class:"sd-grid",id:"sdGrid"});
    for(let i=0;i<81;i++){const r=(i/9)|0,c=i%9;const e=h("button",{type:"button",class:"sd-c"+(c%3===2&&c<8?" bx":"")+(r%3===2&&r<8?" by":""),"data-i":i,"aria-label":"r"+(r+1)+"c"+(c+1),onclick:()=>{sel=i;paint()}});cells.push(e);gridEl.append(e)}
    const timeChip=chip(fmtT(S.secs),"sdTime"),mChip=chip(t("pzMist")+": "+S.mist,"sdMist");
    const pad=h("div",{class:"sd-pad",id:"sdPad"});
    for(let d=1;d<=9;d++)pad.append(h("button",{type:"button","data-d":d,onclick:()=>put(d)},String(d)));
    const nb=h("button",{type:"button",id:"sdNotes",onclick:()=>{notesOn=!notesOn;nb.classList.toggle("on",notesOn)}},icon("edit",18),t("pzNotes"));
    const tools=h("div",{class:"sd-tools"},nb,
      h("button",{type:"button",id:"sdErase",onclick:()=>put(0)},icon("trash",18),t("pzErase")),
      h("button",{type:"button",id:"sdUndo",onclick:undo},icon("reply",18),t("pzUndo")),
      h("button",{type:"button",id:"sdHint",onclick:hint},icon("bolt",18),t("pzHint")));
    wrap.textContent="";wrap.append(bar(timeChip,mChip),h("div",{class:"pz-center"},gridEl),pad,tools);
    timer=setInterval(()=>{S.secs++;timeChip.textContent=fmtT(S.secs);if(S.secs%5===0)save()},1000);
    const save=()=>LS.set("sudoku",S);
    function paint(){
      const sv=sel>=0?S.grid[sel]:0;
      cells.forEach((e,i)=>{
        const v=S.grid[i],given=S.puz[i]>0;
        let cls=e.className.split(" ").filter(c=>c==="sd-c"||c==="bx"||c==="by");
        if(given)cls.push("g");
        if(sel>=0){const r=(i/9)|0,c=i%9,sr=(sel/9)|0,sc=sel%9;if(i===sel)cls.push("sel");else if(r===sr||c===sc||(((r/3)|0)===((sr/3)|0)&&((c/3)|0)===((sc/3)|0)))cls.push("rel");if(sv&&v===sv&&i!==sel)cls.push("same")}
        if(v&&!given&&v!==S.sol[i])cls.push("bad");
        e.className=cls.join(" ");e.textContent="";
        if(v)e.textContent=String(v);
        else if(S.notes[i]){const n=h("div",{class:"sd-n"});for(let d=1;d<=9;d++)n.append(h("i",{text:S.notes[i]&(1<<d)?String(d):""}));e.append(n)}});
      const cnt=Array(10).fill(0);S.grid.forEach(v=>{if(v)cnt[v]++});
      pad.querySelectorAll("button").forEach(b=>b.disabled=cnt[+b.dataset.d]>=9);
      mChip.textContent=t("pzMist")+": "+S.mist}
    function put(d){
      if(sel<0||S.puz[sel])return;
      S.hist.push({i:sel,v:S.grid[sel],n:S.notes[sel]});if(S.hist.length>200)S.hist.shift();
      if(d===0){S.grid[sel]=0;S.notes[sel]=0}
      else if(notesOn){if(S.grid[sel]){paint();return}S.notes[sel]^=(1<<d)}
      else{S.grid[sel]=d;S.notes[sel]=0;if(d!==S.sol[sel]){S.mist++;sfx("endtone")}else{sfx("sent");clearNotesFor(sel,d)}}
      paint();save();check()}
    function clearNotesFor(i,d){const r=(i/9)|0,c=i%9;for(let k=0;k<81;k++){const kr=(k/9)|0,kc=k%9;if(kr===r||kc===c||(((kr/3)|0)===((r/3)|0)&&((kc/3)|0)===((c/3)|0)))S.notes[k]&=~(1<<d)}}
    function undo(){const x=S.hist.pop();if(!x)return;S.grid[x.i]=x.v;S.notes[x.i]=x.n;sel=x.i;paint();save()}
    function hint(){
      let i=sel>=0&&!S.puz[sel]&&S.grid[sel]!==S.sol[sel]?sel:-1;
      if(i<0){const bad=[];for(let k=0;k<81;k++)if(S.grid[k]!==S.sol[k])bad.push(k);if(!bad.length)return;i=bad[Math.floor(R()*bad.length)]}
      S.hist.push({i,v:S.grid[i],n:S.notes[i]});S.grid[i]=S.sol[i];S.notes[i]=0;S.hints++;sel=i;clearNotesFor(i,S.sol[i]);paint();save();check()}
    function check(){
      for(let i=0;i<81;i++)if(S.grid[i]!==S.sol[i])return;
      clearInterval(timer);S.done=true;LS.set("sudoku",S);
      const rec=ctx.setBest(S.secs,false);
      ctx.over({win:true,title:t("pzSolved"),body:t("pzSolvedB",{s:fmtT(S.secs),m:S.mist})+(rec?" ★":""),score:fmtT(S.secs)})}
    paint();
    window.__sdCtx={S,put:(i,d)=>{sel=i;put(d)},sel:i=>{sel=i;paint()},hint};
  }
  ctx.over0=null;
  menu();
 }});

/* ================= 2048 ================= */
const T48=["#CDBFF0","#EEE4DA","#EDE0C8","#F2B179","#F59563","#F67C5F","#F65E3B","#EDCF72","#EDCC61","#EDC850","#EDC53F","#EDC22E"];
const col48=v=>v<=0?"transparent":T48[Math.min(T48.length-1,Math.log2(v)|0)];
function slideRow(row){ // returns {row,score,moved}
  const a=row.filter(x=>x);let score=0;const out=[];
  for(let i=0;i<a.length;i++){if(a[i]===a[i+1]){out.push(a[i]*2);score+=a[i]*2;i++}else out.push(a[i])}
  while(out.length<4)out.push(0);
  return {row:out,score,moved:out.some((v,i)=>v!==row[i])}}
window.__g48={slideRow};
TA.games.register({id:"g2048",nameKey:"g_g2048",descKey:"gd_g2048",icon:"grid",color:"#F97316",cat:"puzzle",modes:["solo"],minPlayers:1,maxPlayers:1,
 start(ctx){
  const wrap=h("div",{class:"pz-wrap"});ctx.mount.append(wrap);
  let S=LS.get("g2048",null);
  if(!S||S.over)S={g:Array(16).fill(0),score:0,undo:[],won:false,keep:false,over:false,u:3};
  if(!S.g.some(v=>v)){addTile();addTile()}
  function addTile(){const e=S.g.map((v,i)=>v?-1:i).filter(i=>i>=0);if(!e.length)return -1;const i=e[Math.floor(R()*e.length)];S.g[i]=R()<.9?2:4;return i}
  const sc=chip("","g48sc"),bs=chip("","g48bs");
  const ub=h("button",{type:"button",class:"btn ghost",id:"g48Undo",onclick:undo},icon("reply",18)," ",t("pzUndo"));
  const nb=h("button",{type:"button",class:"btn ghost",id:"g48New",onclick:()=>{S={g:Array(16).fill(0),score:0,undo:[],won:false,keep:false,over:false,u:3};addTile();addTile();draw();LS.set("g2048",S)}},icon("refresh",18)," ",t("pzNew"));
  const board=h("div",{class:"g48",id:"g48"});
  wrap.append(bar(sc,bs),h("p",{class:"bg-msg",text:t("g48Swipe")}),h("div",{class:"pz-center",style:"flex:1;align-items:center"},board),h("div",{class:"sd-tools"},ub,nb));
  const pos=i=>{const r=(i/4)|0,c=i%4;return `translate(calc(${c} * (100% + 8px)),calc(${r} * (100% + 8px)))`};
  function draw(newIdx){
    sc.textContent=t("g48Score")+": "+S.score;const best=Math.max(ctx.best()||0,S.score);bs.textContent=t("g48Best")+": "+best;ub.disabled=!S.undo.length||S.u<=0;
    board.textContent="";
    for(let i=0;i<16;i++){const b=h("div",{class:"bgc"});b.style.left=`calc(8px + ${i%4} * ((100% - 16px - 24px)/4 + 8px))`;b.style.top=`calc(8px + ${(i/4)|0} * ((100% - 16px - 24px)/4 + 8px))`;board.append(b)}
    S.g.forEach((v,i)=>{if(!v)return;const tl=h("div",{class:"tl"+(i===newIdx?" pop":""),"data-v":v,text:String(v)});tl.style.background=col48(v);tl.style.color=v<=4?"#5B4B8A":"#fff";if(v>=1024)tl.style.fontSize="min(6vw,3.8vh)";
      tl.style.left=`calc(8px + ${i%4} * ((100% - 16px - 24px)/4 + 8px))`;tl.style.top=`calc(8px + ${(i/4)|0} * ((100% - 16px - 24px)/4 + 8px))`;board.append(tl)})}
  function move(dir){ // 0 left 1 up 2 right 3 down
    if(S.over)return;
    const g=S.g.slice(),before=S.g.slice();let gain=0,moved=false;const ng=Array(16).fill(0);
    for(let k=0;k<4;k++){
      const idx=[0,1,2,3].map(j=>dir===0?k*4+j:dir===2?k*4+3-j:dir===1?j*4+k:(3-j)*4+k);
      const r=slideRow(idx.map(i=>g[i]));gain+=r.score;if(r.moved)moved=true;idx.forEach((i,j)=>ng[i]=r.row[j])}
    if(!moved)return;
    S.undo.push({g:before,score:S.score});if(S.undo.length>3)S.undo.shift();
    S.g=ng;S.score+=gain;sfx(gain?"sent":"sent");const ni=addTile();draw(ni);LS.set("g2048",S);
    if(!S.won&&!S.keep&&S.g.some(v=>v>=2048)){S.won=true;ctx.setBest(S.score);TU.confirm({title:t("g48Win"),body:t("g48Score")+": "+S.score,ok:t("g48Keep"),cancel:t("gExit")}).then(k=>{if(k){S.keep=true}else ctx.exit()})}
    if(!canMove()){S.over=true;LS.set("g2048",S);const rec=ctx.setBest(S.score);ctx.over({win:false,title:t("g48Over"),body:rec?"★":"",score:S.score})}}
  function canMove(){for(let i=0;i<16;i++){if(!S.g[i])return true;const r=(i/4)|0,c=i%4;if(c<3&&S.g[i]===S.g[i+1])return true;if(r<3&&S.g[i]===S.g[i+4])return true}return false}
  function undo(){const u=S.undo.pop();if(!u||S.u<=0)return;S.u--;S.g=u.g;S.score=u.score;S.over=false;draw();LS.set("g2048",S)}
  const key=e=>{const m={ArrowLeft:0,ArrowUp:1,ArrowRight:2,ArrowDown:3}[e.key];if(m!=null){e.preventDefault();move(m)}};
  document.addEventListener("keydown",key);ctx.onExit(()=>document.removeEventListener("keydown",key));
  let tx=0,ty=0,tr=false;
  board.addEventListener("touchstart",e=>{const p=e.touches[0];tx=p.clientX;ty=p.clientY;tr=true},{passive:true});
  board.addEventListener("touchend",e=>{if(!tr)return;tr=false;const p=e.changedTouches[0],dx=p.clientX-tx,dy=p.clientY-ty;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;move(Math.abs(dx)>Math.abs(dy)?(dx<0?0:2):(dy<0?1:3))},{passive:true});
  let mx=0,my=0,md=false;
  board.addEventListener("mousedown",e=>{mx=e.clientX;my=e.clientY;md=true});
  window.addEventListener("mouseup",function up(e){if(!md)return;md=false;const dx=e.clientX-mx,dy=e.clientY-my;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;move(Math.abs(dx)>Math.abs(dy)?(dx<0?0:2):(dy<0?1:3))});
  ctx.onExit(()=>{});
  draw();
  window.__g48Ctx={move,state:()=>S,set:(g)=>{S.g=g;draw()}};
 }});
})();

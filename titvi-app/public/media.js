/* Titvi Creative Studio: Photo editor, Custom sticker maker, Profile designer (shared canvas editor). Reel creator lives in reelmaker.js. */
(function(){
"use strict";
if(!window.TA||!TA.features)return;
const {h,icon,toast,actionSheet,sheet}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;
const LS={get(k,d){try{const v=localStorage.getItem("titvi.md."+(S.myId||"")+"."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.md."+(S.myId||"")+"."+k,JSON.stringify(v))}catch(e){}}};
TU.addStrings({
 mr:{mdStudio:"क्रिएटिव्ह स्टुडिओ",mdPhoto:"फोटो एडिटर",mdPhotoD:"फिल्टर, क्रॉप, मजकूर, चित्र",mdSticker:"स्टिकर मेकर",mdStickerD:"स्वतःचे स्टिकर बनवा",mdProfile:"प्रोफाइल डिझायनर",mdProfileD:"प्रोफाइल फोटोला फ्रेम आणि रंग",mdReel:"रील क्रिएटर",mdReelD:"फोटो/व्हिडिओतून रील बनवा",
  mdPick:"फोटो निवडा",mdFilters:"फिल्टर",mdAdjust:"समायोजन",mdCrop:"क्रॉप",mdText:"मजकूर",mdDraw:"चित्र",mdEmoji:"इमोजी",mdBright:"ब्राइटनेस",mdContrast:"कॉन्ट्रास्ट",mdSat:"रंगछटा",mdRotL:"डावीकडे फिरवा",mdRotR:"उजवीकडे फिरवा",mdFlip:"उलटा",mdFree:"मूळ",mdAdd:"जोडा",mdUndo:"मागे",mdDone:"पूर्ण",mdSend:"पाठवा",mdSave:"जतन",mdTypeText:"मजकूर लिहा",mdNone:"नाही",mdBW:"काळा-पांढरा",mdSepia:"सेपिया",mdWarm:"उबदार",mdCool:"थंड",mdVivid:"गडद रंग",mdFade:"फिकट",mdNoir:"नॉयर",mdShape:"आकार",mdCircle:"गोल",mdRound:"गोलसर",mdSquare:"चौरस",mdOutline:"पांढरी किनार",mdMyStk:"माझे स्टिकर्स",mdMake:"नवीन बनवा",mdStkSaved:"स्टिकर जतन झाले",mdNoStk:"अजून स्टिकर नाहीत",mdFrame:"फ्रेम",mdBg:"पार्श्वभूमी",mdApply:"प्रोफाइलला लावा",mdApplied:"प्रोफाइल फोटो बदलला",mdSaveGal:"फोन मध्ये जतन करा",mdEditSend:"फोटो एडिट करून पाठवा",mdDel:"हटवा",mdPhotoUse:"वापरा"},
 hi:{mdStudio:"क्रिएटिव स्टूडियो",mdPhoto:"फोटो एडिटर",mdPhotoD:"फ़िल्टर, क्रॉप, टेक्स्ट, ड्रॉइंग",mdSticker:"स्टिकर मेकर",mdStickerD:"अपने स्टिकर बनाएँ",mdProfile:"प्रोफ़ाइल डिज़ाइनर",mdProfileD:"प्रोफ़ाइल फोटो पर फ़्रेम और रंग",mdReel:"रील क्रिएटर",mdReelD:"फोटो/वीडियो से रील बनाएँ",
  mdPick:"फोटो चुनें",mdFilters:"फ़िल्टर",mdAdjust:"समायोजन",mdCrop:"क्रॉप",mdText:"टेक्स्ट",mdDraw:"ड्रॉ",mdEmoji:"इमोजी",mdBright:"ब्राइटनेस",mdContrast:"कॉन्ट्रास्ट",mdSat:"संतृप्ति",mdRotL:"बाएँ घुमाएँ",mdRotR:"दाएँ घुमाएँ",mdFlip:"पलटें",mdFree:"मूल",mdAdd:"जोड़ें",mdUndo:"पीछे",mdDone:"पूरा",mdSend:"भेजें",mdSave:"सहेजें",mdTypeText:"टेक्स्ट लिखें",mdNone:"कोई नहीं",mdBW:"ब्लैक-व्हाइट",mdSepia:"सेपिया",mdWarm:"गर्म",mdCool:"ठंडा",mdVivid:"गहरे रंग",mdFade:"फीका",mdNoir:"नॉयर",mdShape:"आकार",mdCircle:"गोल",mdRound:"गोलाकार",mdSquare:"चौकोर",mdOutline:"सफेद किनारा",mdMyStk:"मेरे स्टिकर",mdMake:"नया बनाएँ",mdStkSaved:"स्टिकर सहेजा",mdNoStk:"अभी कोई स्टिकर नहीं",mdFrame:"फ़्रेम",mdBg:"पृष्ठभूमि",mdApply:"प्रोफ़ाइल पर लगाएँ",mdApplied:"प्रोफ़ाइल फोटो बदला",mdSaveGal:"फ़ोन में सहेजें",mdEditSend:"फोटो एडिट करके भेजें",mdDel:"हटाएँ",mdPhotoUse:"उपयोग करें"},
 en:{mdStudio:"Creative studio",mdPhoto:"Photo editor",mdPhotoD:"Filters, crop, text, drawing",mdSticker:"Sticker maker",mdStickerD:"Make your own stickers",mdProfile:"Profile designer",mdProfileD:"Frames and colours for your photo",mdReel:"Reel creator",mdReelD:"Make a reel from photos/video",
  mdPick:"Pick a photo",mdFilters:"Filters",mdAdjust:"Adjust",mdCrop:"Crop",mdText:"Text",mdDraw:"Draw",mdEmoji:"Emoji",mdBright:"Brightness",mdContrast:"Contrast",mdSat:"Saturation",mdRotL:"Rotate left",mdRotR:"Rotate right",mdFlip:"Flip",mdFree:"Original",mdAdd:"Add",mdUndo:"Undo",mdDone:"Done",mdSend:"Send",mdSave:"Save",mdTypeText:"Type text",mdNone:"None",mdBW:"B&W",mdSepia:"Sepia",mdWarm:"Warm",mdCool:"Cool",mdVivid:"Vivid",mdFade:"Fade",mdNoir:"Noir",mdShape:"Shape",mdCircle:"Circle",mdRound:"Rounded",mdSquare:"Square",mdOutline:"White outline",mdMyStk:"My stickers",mdMake:"Create new",mdStkSaved:"Sticker saved",mdNoStk:"No stickers yet",mdFrame:"Frame",mdBg:"Background",mdApply:"Set as profile photo",mdApplied:"Profile photo updated",mdSaveGal:"Save to phone",mdEditSend:"Edit photo & send",mdDel:"Delete",mdPhotoUse:"Use"}});
TU.addIcons({palette:'<path d="M12 3a9 9 0 100 18c1.4 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 004-4c0-5-4-9.5-9-9.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',crop:'<path d="M7 3v14h14M3 7h14v14"/>',type:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',pen:'<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',studio:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9.5" r="1.6"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4 3.5"/>'});
TU.addCSS(`
.md-wrap{display:flex;flex-direction:column;flex:1;min-height:0;background:#120A2B}
.md-stage{flex:1;min-height:0;display:grid;place-items:center;padding:8px;overflow:hidden}
.md-stage canvas{max-width:100%;max-height:100%;border-radius:10px;touch-action:none;background:repeating-conic-gradient(#2a1f4d 0 25%,#1d1440 0 50%) 50%/16px 16px}
.md-tabs{display:flex;gap:6px;padding:6px 10px;overflow-x:auto;background:#1B1140;scrollbar-width:none;flex:none}
.md-tabs button{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:62px;padding:6px 8px;border-radius:12px;color:#cbb8ff;background:none;font-size:11.5px}
.md-tabs button.on{background:#3b2a7a;color:#fff}
.md-panel{background:#1B1140;color:#fff;padding:8px 12px calc(12px + var(--sab));min-height:88px;flex:none;display:flex;flex-direction:column;gap:8px}
.md-row{display:flex;gap:8px;overflow-x:auto;align-items:center;scrollbar-width:none;padding-bottom:2px}
.md-row button{white-space:nowrap;padding:8px 14px;border-radius:99px;background:#2d1f66;color:#fff;font-size:13.5px;border:1.5px solid transparent;flex:none}
.md-row button.on{border-color:#a78bfa;background:#4b2fb0}
.md-sw{width:30px;height:30px;border-radius:50%!important;padding:0!important;border:2px solid #fff!important}
.md-sw.on{outline:3px solid #a78bfa}
.md-sl{display:grid;grid-template-columns:90px 1fr;align-items:center;gap:8px;font-size:13px}
.md-sl input{width:100%;accent-color:#a78bfa}
.md-panel input[type=text]{flex:1;padding:9px 12px;border-radius:12px;border:0;background:#2d1f66;color:#fff;font:inherit}
.md-emo button{font-size:24px;padding:4px 8px!important;background:none!important}
.md-hub{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:16px}
.md-card{display:flex;flex-direction:column;gap:6px;padding:16px;border-radius:20px;background:var(--tint);border:1px solid var(--line);text-align:left;color:var(--text)}
.md-card .fx-ic{width:48px;height:48px}.md-card small{color:var(--muted)}
.md-stk{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-height:46vh;overflow-y:auto}
.md-stk button{aspect-ratio:1;border-radius:12px;background:var(--soft);padding:4px;position:relative}.md-stk img{width:100%;height:100%;object-fit:contain}
.md-stk .del{position:absolute;top:2px;right:2px;width:20px;height:20px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;font-size:12px;line-height:20px;text-align:center}
.md-simg{display:block;width:150px;height:150px;object-fit:contain}
`,"md-css");
/* ---------- helpers ---------- */
const FILTERS={none:"",bw:"grayscale(1)",sepia:"sepia(.85)",warm:"sepia(.35) saturate(1.3) hue-rotate(-12deg)",cool:"saturate(1.1) hue-rotate(18deg) brightness(1.03)",vivid:"saturate(1.7) contrast(1.1)",fade:"contrast(.85) brightness(1.12) saturate(.8)",noir:"grayscale(1) contrast(1.4) brightness(.9)"};
const FNAMES={none:"mdNone",bw:"mdBW",sepia:"mdSepia",warm:"mdWarm",cool:"mdCool",vivid:"mdVivid",fade:"mdFade",noir:"mdNoir"};
const COLORS=["#FFFFFF","#000000","#EF4444","#F59E0B","#22C55E","#3B82F6","#8B5CF6","#EC4899"];
const EMOJI="😀 😂 😍 🥰 😎 🤩 🥳 😭 👍 🙏 🔥 ❤️ 🎉 ✨ 🌸 🌈 ⭐ 🎂 🪔 🚩 🦚 🍰 🏏 🎶".split(" ");
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
const fileToUrl=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)});
function initialsCanvas(name,size){const c=document.createElement("canvas");c.width=c.height=size;const x=c.getContext("2d");const g=x.createLinearGradient(0,0,size,size);g.addColorStop(0,"#7A4BE0");g.addColorStop(1,"#4B21A8");x.fillStyle=g;x.fillRect(0,0,size,size);x.fillStyle="#fff";x.font="700 "+size*.42+"px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText((name||"T").trim().slice(0,1).toUpperCase(),size/2,size/2+size*.03);return c}
/* ---------- editor ---------- */
async function editor(o){ // o:{mode:'photo'|'sticker'|'profile', src(dataurl|canvas|img), doneLabel, onDone(dataUrl)}
  const mode=o.mode||"photo";
  let base=o.src instanceof HTMLElement?o.src:await loadImg(o.src);
  const st={rot:0,flip:false,filter:"none",b:100,c:100,s:100,ratio:mode==="photo"?"free":"1:1",over:[],strokes:[],tab:"filters",color:"#FFFFFF",size:8,shape:"circle",outline:true,frame:0,bg:0,drawing:null};
  const W=()=>base.naturalWidth||base.width,H=()=>base.naturalHeight||base.height;
  const view=document.createElement("canvas");view.id="mdCanvas";
  const sc=TA.features.screen({id:"mdScreen",title:t(mode==="photo"?"mdPhoto":mode==="sticker"?"mdSticker":"mdProfile"),
    right:[h("button",{type:"button",class:"btn",id:"mdDone",style:"padding:8px 16px",onclick:finish},t(o.doneLabel||"mdDone"))]});
  const stage=h("div",{class:"md-stage"},view),panel=h("div",{class:"md-panel",id:"mdPanel"}),tabs=h("div",{class:"md-tabs",id:"mdTabs"});
  sc.body.append(h("div",{class:"md-wrap"},stage,tabs,panel));
  const TAB=mode==="photo"?[["filters","palette","mdFilters"],["adjust","bolt","mdAdjust"],["crop","crop","mdCrop"],["text","type","mdText"],["draw","pen","mdDraw"],["emoji","bolt","mdEmoji"]]
    :mode==="sticker"?[["filters","palette","mdFilters"],["shape","crop","mdShape"],["text","type","mdText"],["emoji","bolt","mdEmoji"]]
    :[["filters","palette","mdFilters"],["frame","crop","mdFrame"],["emoji","bolt","mdEmoji"]];
  st.tab=TAB[0][0];
  /* geometry: source rect after rotate/crop, output size */
  function srcRect(){ // returns {sw,sh,sx,sy} in rotated-space and the output aspect
    const rw=st.rot%2?H():W(),rh=st.rot%2?W():H();
    let ar=rw/rh;if(st.ratio!=="free"){const [a,b]=st.ratio.split(":").map(Number);ar=a/b}
    let sw=rw,sh=rw/ar;if(sh>rh){sh=rh;sw=rh*ar}
    return {rw,rh,sw,sh,sx:(rw-sw)/2,sy:(rh-sh)/2,ar:sw/sh}}
  function draw(ctx,cw,ch){
    const r=srcRect();ctx.clearRect(0,0,cw,ch);
    ctx.save();ctx.filter=(FILTERS[st.filter]||"")+" brightness("+st.b+"%) contrast("+st.c+"%) saturate("+st.s+"%)";
    const k=cw/r.sw;ctx.scale(k,k);ctx.translate(-r.sx,-r.sy);
    ctx.translate(r.rw/2,r.rh/2);ctx.rotate(st.rot*Math.PI/2);if(st.flip)ctx.scale(-1,1);ctx.drawImage(base,-W()/2,-H()/2);ctx.restore();
    ctx.save();ctx.lineCap="round";ctx.lineJoin="round";
    for(const s of st.strokes){ctx.strokeStyle=s.color;ctx.lineWidth=s.w*cw/360;ctx.beginPath();s.pts.forEach((p,i)=>i?ctx.lineTo(p[0]*cw,p[1]*ch):ctx.moveTo(p[0]*cw,p[1]*ch));if(s.pts.length===1)ctx.lineTo(s.pts[0][0]*cw+.1,s.pts[0][1]*ch);ctx.stroke()}
    ctx.restore();
    for(const v of st.over){ctx.save();ctx.textAlign="center";ctx.textBaseline="middle";const fs=v.size*cw/360;ctx.font=(v.emoji?"":"700 ")+fs+"px sans-serif";
      if(!v.emoji){ctx.lineWidth=fs/6;ctx.strokeStyle=v.color==="#000000"?"#fff":"#000";ctx.strokeText(v.text,v.x*cw,v.y*ch)}ctx.fillStyle=v.color;ctx.fillText(v.text,v.x*cw,v.y*ch);ctx.restore()}}
  function paint(){
    const r=srcRect(),maxW=Math.min(stage.clientWidth-16||340,420),maxH=(stage.clientHeight-16)||460;
    let cw=maxW,ch=cw/r.ar;if(ch>maxH){ch=maxH;cw=ch*r.ar}
    view.width=Math.round(cw);view.height=Math.round(ch);view.style.width=cw+"px";view.style.height=ch+"px";
    const x=view.getContext("2d");draw(x,view.width,view.height);
    if(mode!=="photo")shapeMask(x,view.width,view.height,true)}
  function shapeMask(x,w,hh,preview){ // sticker: clip to shape + outline; profile handled in export
    if(mode!=="sticker")return;
    const tmp=document.createElement("canvas");tmp.width=w;tmp.height=hh;tmp.getContext("2d").drawImage(x.canvas,0,0);
    x.clearRect(0,0,w,hh);x.save();const pad=st.outline?w*.04:0;
    path(x,w,hh,pad);x.clip();x.drawImage(tmp,0,0);x.restore();
    if(st.outline){x.save();path(x,w,hh,pad);x.lineWidth=w*.04;x.strokeStyle="#fff";x.stroke();x.restore()}}
  function path(x,w,hh,pad){x.beginPath();if(st.shape==="circle")x.arc(w/2,hh/2,Math.min(w,hh)/2-pad,0,7);else if(st.shape==="round")x.roundRect(pad,pad,w-2*pad,hh-2*pad,w*.2);else x.rect(pad,pad,w-2*pad,hh-2*pad)}
  /* panels */
  const sl=(label,key,min,max)=>{const i=h("input",{type:"range",min,max,value:st[key],"data-k":key,oninput:e=>{st[key]=+e.target.value;paint()}});return h("div",{class:"md-sl"},h("span",{text:label}),i)};
  const chipRow=(items,cur,fn,id)=>h("div",{class:"md-row"},items.map(([k,label])=>h("button",{type:"button",class:k===cur?"on":"","data-v":k,onclick:()=>fn(k)},label)));
  const colorRow=(cur,fn)=>h("div",{class:"md-row"},COLORS.map(c=>h("button",{type:"button",class:"md-sw"+(c===cur?" on":""),style:"background:"+c,"aria-label":c,onclick:()=>fn(c)})));
  function drawTabs(){tabs.textContent="";TAB.forEach(([k,ic,lb])=>tabs.append(h("button",{type:"button",id:"mdt_"+k,class:k===st.tab?"on":"",onclick:()=>{st.tab=k;drawTabs();drawPanel()}},icon(ic,22),t(lb))))}
  const GRADS=[["#7A4BE0","#4B21A8"],["#F472B6","#8B5CF6"],["#F59E0B","#EF4444"],["#10B981","#3B82F6"],["#0EA5E9","#6366F1"],["#111827","#6D28D9"]];
  const FRAMES=["#FFFFFF","#F59E0B","#EC4899","#22C55E","#3B82F6","gradient"];
  function drawPanel(){
    panel.textContent="";const tb=st.tab;
    if(tb==="filters")panel.append(chipRow(Object.keys(FILTERS).map(k=>[k,t(FNAMES[k])]),st.filter,k=>{st.filter=k;paint();drawPanel()}),mode==="photo"?null:null);
    else if(tb==="adjust")panel.append(sl(t("mdBright"),"b",50,150),sl(t("mdContrast"),"c",50,150),sl(t("mdSat"),"s",0,200));
    else if(tb==="crop")panel.append(h("div",{class:"md-row"},h("button",{type:"button",id:"mdRotL",onclick:()=>{st.rot=(st.rot+3)%4;paint()}},t("mdRotL")),h("button",{type:"button",id:"mdRotR",onclick:()=>{st.rot=(st.rot+1)%4;paint()}},t("mdRotR")),h("button",{type:"button",id:"mdFlip",onclick:()=>{st.flip=!st.flip;paint()}},t("mdFlip"))),
      chipRow([["free",t("mdFree")],["1:1","1:1"],["4:3","4:3"],["3:4","3:4"],["16:9","16:9"],["9:16","9:16"]],st.ratio,k=>{st.ratio=k;paint();drawPanel()}));
    else if(tb==="text"){const inp=h("input",{type:"text",id:"mdTextIn",placeholder:t("mdTypeText"),maxlength:40});panel.append(colorRow(st.color,c=>{st.color=c;drawPanel()}),h("div",{class:"md-row"},inp,h("button",{type:"button",id:"mdTextAdd",onclick:()=>{const v=inp.value.trim();if(!v)return;st.over.push({text:v,x:.5,y:.5,color:st.color,size:36});inp.value="";paint()}},t("mdAdd")),h("button",{type:"button",onclick:()=>{st.over.pop();paint()}},t("mdUndo"))))}
    else if(tb==="draw")panel.append(colorRow(st.color,c=>{st.color=c;drawPanel()}),h("div",{class:"md-sl"},h("span",{text:"✏"}),h("input",{type:"range",min:3,max:24,value:st.size,oninput:e=>st.size=+e.target.value})),h("div",{class:"md-row"},h("button",{type:"button",id:"mdDrawUndo",onclick:()=>{st.strokes.pop();paint()}},t("mdUndo"))));
    else if(tb==="emoji")panel.append(h("div",{class:"md-row md-emo"},EMOJI.map(e=>h("button",{type:"button","data-e":e,onclick:()=>{st.over.push({text:e,emoji:true,x:.5,y:.5,color:"#fff",size:64});paint()}},e))),h("div",{class:"md-row"},h("button",{type:"button",onclick:()=>{st.over.pop();paint()}},t("mdUndo"))));
    else if(tb==="shape")panel.append(chipRow([["circle",t("mdCircle")],["round",t("mdRound")],["square",t("mdSquare")]],st.shape,k=>{st.shape=k;paint();drawPanel()}),h("div",{class:"md-row"},h("button",{type:"button",class:st.outline?"on":"",id:"mdOutline",onclick:()=>{st.outline=!st.outline;paint();drawPanel()}},t("mdOutline"))));
    else if(tb==="frame")panel.append(h("div",{class:"md-row"},FRAMES.map((f,i)=>h("button",{type:"button",class:"md-sw"+(i===st.frame?" on":""),style:"background:"+(f==="gradient"?"linear-gradient(135deg,#F472B6,#8B5CF6)":f),onclick:()=>{st.frame=i;paint();drawPanel()}}))),
      h("div",{class:"md-row"},GRADS.map((g,i)=>h("button",{type:"button",class:"md-sw"+(i===st.bg?" on":""),style:"background:linear-gradient(135deg,"+g[0]+","+g[1]+")",onclick:()=>{st.bg=i;paint();drawPanel()}}))))}
  /* drag overlays / draw strokes */
  let drag=null;
  const pt=e=>{const r=view.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
  view.addEventListener("pointerdown",e=>{view.setPointerCapture(e.pointerId);const p=pt(e);
    if(st.tab==="draw"){st.drawing={color:st.color,w:st.size,pts:[p]};st.strokes.push(st.drawing);paint();return}
    let best=-1,bd=.08;st.over.forEach((v,i)=>{const d=Math.hypot(v.x-p[0],v.y-p[1]);if(d<bd){bd=d;best=i}});if(best>=0)drag={i:best,dx:st.over[best].x-p[0],dy:st.over[best].y-p[1]}});
  view.addEventListener("pointermove",e=>{const p=pt(e);if(st.drawing){st.drawing.pts.push(p);paint();return}if(drag){const v=st.over[drag.i];v.x=p[0]+drag.dx;v.y=p[1]+drag.dy;paint()}});
  const up=()=>{st.drawing=null;drag=null};view.addEventListener("pointerup",up);view.addEventListener("pointercancel",up);
  /* export */
  function exportUrl(){
    const r=srcRect();const maxD=mode==="photo"?Math.min(1280,S.B.limits.img||1024):256;
    let cw=r.ar>=1?maxD:Math.round(maxD*r.ar),ch=r.ar>=1?Math.round(maxD/r.ar):maxD;
    const c=document.createElement("canvas");c.width=cw;c.height=ch;const x=c.getContext("2d");
    if(mode==="profile"){
      const g=GRADS[st.bg],gr=x.createLinearGradient(0,0,cw,ch);gr.addColorStop(0,g[0]);gr.addColorStop(1,g[1]);x.fillStyle=gr;x.fillRect(0,0,cw,ch);
      const inset=cw*.12,tmp=document.createElement("canvas");tmp.width=tmp.height=Math.round(cw-2*inset);draw(tmp.getContext("2d"),tmp.width,tmp.height);
      x.save();x.beginPath();x.arc(cw/2,ch/2,tmp.width/2,0,7);x.clip();x.drawImage(tmp,inset,inset);x.restore();
      x.lineWidth=cw*.045;const f=FRAMES[st.frame];if(f==="gradient"){const g2=x.createLinearGradient(0,0,cw,ch);g2.addColorStop(0,"#F472B6");g2.addColorStop(1,"#8B5CF6");x.strokeStyle=g2}else x.strokeStyle=f;
      x.beginPath();x.arc(cw/2,ch/2,tmp.width/2+x.lineWidth/2,0,7);x.stroke();return c.toDataURL("image/jpeg",.85)}
    draw(x,cw,ch);if(mode==="sticker"){shapeMask(x,cw,ch);return c.toDataURL("image/webp",.85)}
    return c.toDataURL("image/jpeg",.85)}
  async function finish(){try{const u=exportUrl();sc.close();await o.onDone(u)}catch(e){console.error(e);toast(t("err"))}}
  drawTabs();drawPanel();setTimeout(paint,60);window.addEventListener("resize",paint);
  window.__mdEd={st,paint,exportUrl,finish}}
/* ---------- pickers & flows ---------- */
async function pickImage(){const f=await TU.pickFile("image/*");if(!f)return null;try{return await fileToUrl(f)}catch(e){toast(t("photoBad"));return null}}
async function photoFlow(sendCtx){
  const u=await pickImage();if(!u)return;
  editor({mode:"photo",src:u,doneLabel:sendCtx?"mdSend":"mdSave",onDone:async out=>{
    if(sendCtx){TA.chatSend({kind:"image",text:"",img:out})}
    else{const a=h("a",{href:out,download:"titvi-edit.jpg"});document.body.append(a);a.click();a.remove();toast(t("mdSave"))}}})}
const stickers=()=>LS.get("stk",[]);
async function stickerFlow(after){
  const u=await pickImage();if(!u)return;
  editor({mode:"sticker",src:u,doneLabel:"mdSave",onDone:async out=>{const l=stickers();l.unshift(out);LS.set("stk",l.slice(0,40));toast(t("mdStkSaved"));after&&after()}})}
function myStickers(){
  const grid=h("div",{class:"md-stk",id:"mdStkGrid"});
  const paint=()=>{grid.textContent="";const l=stickers();if(!l.length)grid.append(h("p",{class:"bg-msg",style:"grid-column:1/-1",text:t("mdNoStk")}));
    l.forEach((u,i)=>grid.append(h("button",{type:"button","data-i":i,onclick:()=>{sh.close();TA.chatSend({kind:"stkimg",text:"🖼",img:u})}},h("img",{src:u,alt:"sticker"}),h("span",{class:"del",onclick:e=>{e.stopPropagation();const a=stickers();a.splice(i,1);LS.set("stk",a);paint()}},"×"))))};
  paint();
  const sh=sheet({title:t("mdMyStk"),body:h("div",null,grid,h("button",{type:"button",class:"btn lg",id:"mdStkNew",style:"margin-top:10px;width:100%",onclick:()=>{sh.close();stickerFlow(()=>setTimeout(myStickers,200))}},icon("plus",18)," ",t("mdMake")))})}
async function profileFlow(){
  const cur=TA.photo(S.myId);
  let src=cur||initialsCanvas(TA.realName(S.myId),512);
  const u=await new Promise(async res=>{
    actionSheet(t("mdProfile"),[{icon:"image",label:t("mdPick"),fn:async()=>res(await pickImage())},{icon:"user",label:TA.realName(S.myId),fn:()=>res(initialsCanvas(TA.realName(S.myId),512))}]);
    setTimeout(()=>{},0)});
  if(!u)return;
  editor({mode:"profile",src:u,doneLabel:"mdApply",onDone:async out=>{
    try{await S.db.doc("users/"+S.myId).update({photo:out});S.me=Object.assign({},S.me||{},{photo:out});S.users[S.myId]=Object.assign({},S.users[S.myId]||{},{photo:out});TA.refresh();toast(t("mdApplied"))}catch(e){TA.handleErr(e)}}})}
/* ---------- hub + hooks ---------- */
function hub(){
  const card=(ic,c,title,sub,fn,id)=>h("button",{type:"button",class:"md-card",id,onclick:fn},h("span",{class:"fx-ic",style:"--c:"+c},icon(ic,26)),h("b",{text:title}),h("small",{text:sub}));
  const sc=TA.features.screen({id:"studioScreen",title:t("mdStudio")});
  sc.body.append(h("div",{class:"md-hub"},
    card("studio","#7C3AED",t("mdPhoto"),t("mdPhotoD"),()=>photoFlow(false),"mdc_photo"),
    card("sticker","#EC4899",t("mdSticker"),t("mdStickerD"),()=>stickerFlow(),"mdc_sticker"),
    card("user","#0EA5E9",t("mdProfile"),t("mdProfileD"),profileFlow,"mdc_profile"),
    card("reels","#E11D74",t("mdReel"),t("mdReelD"),()=>TA.reelMaker?TA.reelMaker.open():toast(t("err")),"mdc_reel")))}
TA.features.register({id:"studio",icon:"studio",titleKey:"mdStudio",descKey:"mdStudio",color:"#7C3AED",strip:false,open:hub});
if(TA.chatExt){
  TA.chatExt.attachItems.push(c=>({icon:"studio",label:t("mdEditSend"),fn:()=>photoFlow(true)}));
  TA.chatExt.attachItems.push(c=>({icon:"sticker",label:t("mdMyStk"),fn:myStickers}));
  TA.chatExt.kinds.stkimg=(m,b)=>{b.append(h("img",{class:"md-simg",src:m.img,alt:"sticker",loading:"lazy"}))}}
TA.studio={editor,photoFlow,stickerFlow,profileFlow,myStickers};
window.__md={editor,initialsCanvas};
})();

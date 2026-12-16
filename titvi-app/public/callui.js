/* Titvi call screens: history tab, new call, outgoing / incoming / in-call UI (uses calls.js). */
(function(){
"use strict";
const {h,icon,toast,actionSheet}=TU;
const t=(k,v)=>TI.t(k,v);
const S=TA.S;
let ui=null,tick=0;
TA.mod({reset(){endUi()},langChanged(){if(ui)paint()}});

/* ---------- history ---------- */
const KIND_ICON={out:"dout",in:"din",missed:"din",noanswer:"dout",declined:"dout",rejected:"din",busy:"dout"};
TA.renderCallList=function(box,q){
  box.classList.remove("leafy");
  const rows=(S.calls||[]).filter(d=>{const p=TitviCalls.describe(d).peer;return !TA.isBlocked(p)&&(!q||TA.nm(p).toLowerCase().includes(q))});
  if(!rows.length){
    box.append(TA.empty({illus:TA.illus("phone"),title:t("noCalls"),body:t("noCallsBody"),btn:TA.canWrite()?{label:t("newCall"),icon:"phone",fn:()=>TA.pickNewCall()}:null}));
    box.classList.add("leafy");return}
  for(const d of rows){
    const x=TitviCalls.describe(d),bad=x.kind==="missed";
    box.append(h("div",{class:"li call-row"+(bad?" missed":""),"data-call":d.id,onclick:()=>TA.openContact(x.peer)},
      h("span",{class:"li-av"},TA.av(x.peer,52)),
      h("span",{class:"li-tx"},h("b",{text:TA.nm(x.peer)}),
        h("span",{class:"li-sub"},h("span",{class:"ci"+(bad?" red":"")},icon(KIND_ICON[x.kind]||"dout",14,2.4)),
          t("ck_"+x.kind)+(x.dur?" · "+TU.dur(x.dur):"")+" · "+TU.when(x.ts))),
      TA.canWrite()?h("button",{type:"button",class:"ib acc","aria-label":t(x.type==="video"?"videoCall":"voiceCall"),"data-callback":x.peer,onclick:e=>{e.stopPropagation();TA.placeCall(x.peer,x.type)}},icon(x.type==="video"?"video":"phone",22)):null))}};
TA.pickNewCall=function(){
  if(!TA.canWrite())return;
  TA.pickPeople({title:t("newCall"),onDone:ids=>{const u=ids[0];
    actionSheet(TA.nm(u),[{icon:"phone",label:t("voiceCall"),fn:()=>TA.placeCall(u,"voice")},{icon:"video",label:t("videoCall"),fn:()=>TA.placeCall(u,"video")}])}})};

/* ---------- placing a call ---------- */
TA.placeCall=async function(uid,type){
  if(!TA.canWrite())return;
  if(!TitviCalls.supported()){toast(t(S.B.caps.rtc?"callsNoBrowser":"callsNotHere"));return}
  if(TA.isBlocked(uid)){toast(t("youBlocked"));return}
  if(TitviCalls.current()){toast(t("callBusyNow"));return}
  try{await TitviCalls.start(uid,type)}
  catch(e){const c=e&&e.code;toast(t(c==="permission"?(type==="video"?"camDenied":"micDenied"):c==="nodevice"?"noDevice":c==="busy"?"callBusyNow":"callFail"))}};

/* ---------- call screen ---------- */
TA.onCallChange=function(call){
  if(call.state==="incoming"&&TA.isBlocked(call.peer)){TitviCalls.decline();return}
  if(!ui||ui.id!==call.id)buildUi(call);
  ui.call=call;paint()};
TA.onCallEnd=function(call,why){
  const had=ui&&ui.id===call.id;
  if(had)endUi();
  if(!had&&why!=="remote_ended"&&why!=="cancelled"&&why!=="missed")return;
  TU.endtone();
  const m={declined:"callDeclined",busy:"callBusy",remote_ended:"callEnded",ended:"callEnded",lost:"callLost",failed:"callLost",error:"callFail",missed:"callNoAnswer",cancelled:"callEnded"}[why];
  if(m&&(had||why==="remote_ended"))toast(t(m))};

function buildUi(call){
  endUi(true);
  const video=h("video",{class:"c-remote",id:"remoteVideo",autoplay:true,playsinline:true});
  const local=h("video",{class:"c-local",id:"localVideo",autoplay:true,playsinline:true,muted:true});local.muted=true;
  const av=h("div",{class:"c-av"}),name=h("h2",{id:"callName"}),status=h("p",{id:"callStatus"});
  const ctrl=h("div",{class:"c-ctrl"});
  const el=h("section",{class:"screen callscreen",id:"callScreen","data-state":call.state},video,local,
    h("div",{class:"c-top"},av,name,status),ctrl);
  ui={id:call.id,el,video,local,av,name,status,ctrl,call,ringing:null};
  document.querySelector(".app").append(el);
  clearInterval(tick);tick=setInterval(()=>{if(ui&&ui.call.state==="active")paintTime()},500)}
function endUi(silent){
  clearInterval(tick);TU.ring.stop();TU.dialtone.stop();
  if(ui){try{ui.video.srcObject=null;ui.local.srcObject=null}catch(e){}ui.el.remove();ui=null}}
function btn(ic,label,fn,cls,id,on){return h("button",{type:"button",class:"c-btn "+(cls||"")+(on?" on":""),id,"aria-label":label,onclick:fn},h("span",null,icon(ic,28,2)),h("small",{text:label}))}
function paintTime(){
  const c=ui.call,st=c.doc&&c.doc.startedAt;
  ui.status.textContent=c.reconnecting?t("reconnecting"):TU.dur(st?(Date.now()-st)/1000:(c.connectedAt?(Date.now()-c.connectedAt)/1000:0))}
function paint(){
  if(!ui)return;const c=ui.call,video=c.type==="video";
  ui.el.dataset.state=c.state;ui.el.classList.toggle("is-video",video);
  ui.name.textContent=TA.nm(c.peer);
  ui.av.textContent="";ui.av.append(TA.av(c.peer,120));
  if(c.remote&&ui.video.srcObject!==c.remote)ui.video.srcObject=c.remote;
  if(c.local&&ui.local.srcObject!==c.local){ui.local.srcObject=c.local}
  ui.local.hidden=!(video&&c.local&&c.state!=="incoming");
  ui.el.classList.toggle("cam-off",!!c.camOff);
  const hasRemoteVideo=video&&c.remote&&c.remote.getVideoTracks().length>0&&c.state==="active";
  ui.el.classList.toggle("remote-on",!!hasRemoteVideo);
  TU.ring.stop();TU.dialtone.stop();
  ui.ctrl.textContent="";
  if(c.state==="incoming"){
    ui.status.textContent=t(video?"incomingVideo":"incomingVoice");
    if(TS.pref("callRing")&&!TS.pref("dnd"))TU.ring.start(TS.pref("vibrate"));
    ui.ctrl.append(btn("phoneoff",t("decline"),()=>TitviCalls.decline(),"red","declineBtn"),
      btn(video?"video":"phone",t("accept"),async()=>{try{await TitviCalls.accept()}catch(e){toast(t(e&&e.code==="permission"?(video?"camDenied":"micDenied"):"callFail"))}},"green","acceptBtn"))}
  else if(c.state==="calling"){
    ui.status.textContent=t("calling");TU.dialtone.start();
    ui.ctrl.append(btn("phoneoff",t("cancel"),()=>TitviCalls.hangup(),"red","hangupBtn"))}
  else{
    if(c.state==="connecting")ui.status.textContent=t("connecting");else paintTime();
    ui.ctrl.append(btn(c.muted?"micoff":"mic",t(c.muted?"unmuteMic":"muteMic"),()=>TitviCalls.toggleMute(),"","muteBtn",c.muted));
    if(video)ui.ctrl.append(btn(c.camOff?"videooff":"video",t(c.camOff?"camOn":"camOff"),()=>TitviCalls.toggleCamera(),"","camBtn",c.camOff),btn("flip",t("flip"),()=>TitviCalls.flip(),"","flipBtn"));
    if(window.TA&&TA.callExt)TA.callExt.forEach(f=>{try{f(c,ui.ctrl,btn,video)}catch(e){console.error(e)}});
    ui.ctrl.append(btn("phoneoff",t("endCall"),()=>TitviCalls.hangup(),"red","hangupBtn"))}}
})();

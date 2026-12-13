/* Titvi calls: 1-to-1 voice and video over WebRTC. Signalling goes through the app database:
   calls/{id}            offer, answer, state
   calls/{id}/ice/{n}    ICE candidates of both sides
   The UI lives in core.js; this module only manages the call itself. */
(function(){
"use strict";
const TC=window.TitviCalls={};
let cfg=null,cur=null,unsub=null,history=[];
const handled=new Set();
const TERMINAL=["ended","declined","missed","cancelled","busy"];

function err(code,m){const e=new Error(m||code);e.code=code;return e}
function mediaErr(e){const n=e&&e.name;
  if(n==="NotAllowedError"||n==="SecurityError")return err("permission");
  if(n==="NotFoundError"||n==="OverconstrainedError")return err("nodevice");
  return err("media",e&&e.message)}
const me=()=>cfg.myId();
const D=()=>cfg.db;

TC.supported=()=>!!(cfg&&cfg.enabled&&typeof RTCPeerConnection!=="undefined"&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);
TC.current=()=>cur;TC.repaint=()=>{if(cur)cfg.onChange(cur)};
TC.history=()=>history;

TC.init=function(o){
  cfg=o;TC.stop();
  history=[];handled.clear();
  unsub=D().collection("calls").where("members","array-contains",me()).limit(200).onSnapshot(snap=>{
    history=snap.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>(b.ts||0)-(a.ts||0));
    cfg.onHistory&&cfg.onHistory(history);
    drive(history);
  },()=>{});
};
TC.stop=function(){if(unsub){unsub();unsub=null}if(cur)teardown(cur);cur=null};

function drive(list){
  if(cur){
    const d=list.find(x=>x.id===cur.id);
    if(d){
      cur.doc=d;
      if(cur.role==="caller"&&d.answer&&!cur.answered&&cur.pc){
        cur.answered=true;cur.state="connecting";cfg.onChange(cur);
        cur.pc.setRemoteDescription(d.answer).then(()=>flushIce(cur)).catch(()=>finish(cur,"ended",true,"error"));
      }
      if(TERMINAL.includes(d.state)&&cur.state!=="ended"){remoteEnded(cur,d);return}
      if(cur.role==="callee"&&d.re&&d.re.n>(cur.reN||0)&&cur.pc&&cur.state!=="incoming"){answerRestart(cur,d.re)}
      if(cur.role==="caller"&&d.reA&&d.reA.n===cur.reN&&!cur.reDone&&cur.pc){cur.reDone=true;cur.pc.setRemoteDescription(d.reA.answer).then(()=>flushIce(cur)).catch(()=>{})}
      cfg.onChange(cur);
    }
  }
  for(const d of list){
    if(d.state!=="ringing"||d.callee!==me()||handled.has(d.id))continue;
    handled.add(d.id);
    if(Date.now()-(d.ts||0)>120000)continue;
    /* only a real caller of this chat-partner kind may ring: not me, not blocked, doc well-formed */
    if(d.caller===me()||!d.members||d.members.length!==2||!d.members.includes(d.caller)||(cfg.allow&&!cfg.allow(d.caller)))continue;
    if(cur||!TC.supported()){D().doc("calls/"+d.id).update({state:"busy",endedAt:Date.now()}).catch(()=>{});continue}
    cur={id:d.id,peer:d.caller,type:d.type,role:"callee",state:"incoming",offer:d.offer,doc:d,muted:false,camOff:false,facing:"user",iceQueue:[],iceIds:[],reN:0};
    D().doc("calls/"+d.id).update({rang:Date.now()}).catch(()=>{});
    cfg.onChange(cur);
  }
}

function getMedia(type,facing){
  return navigator.mediaDevices.getUserMedia({audio:(window.TA&&TA.audioConstraints)?TA.audioConstraints():{echoCancellation:true,noiseSuppression:true},
    video:type==="video"?{facingMode:facing||"user",width:{ideal:1280,min:320},height:{ideal:720,min:240},frameRate:{ideal:30,max:30}}:false});
}
function capAudio(pc){for(const s of pc.getSenders()){if(s.track&&s.track.kind==="audio"){try{const p=s.getParameters();if(!p.encodings||!p.encodings.length)p.encodings=[{}];p.encodings[0].maxBitrate=40000;s.setParameters(p).catch(()=>{})}catch(e){}}}}
function makePC(call){
  const pc=new RTCPeerConnection({iceServers:TC.iceList()});
  call.pc=pc;call.remote=new MediaStream();call.iceQueue=call.iceQueue||[];call.iceIds=call.iceIds||[];
  pc.ontrack=e=>{if(!call.remote.getTracks().includes(e.track))call.remote.addTrack(e.track);cfg.onChange(call)};
  pc.onicecandidate=e=>{
    if(!e.candidate)return;
    const r=D().collection("calls/"+call.id+"/ice").doc();call.iceIds.push(r.id);
    r.set({from:me(),c:JSON.stringify(e.candidate),ts:Date.now()}).catch(()=>{});
  };
  pc.onconnectionstatechange=()=>{
    const s=pc.connectionState;if(cur!==call)return;
    if(s==="connected"){clearTimeout(call.lostT);call.reconnecting=false;call.restarts=0;if(call.state!=="active"){call.state="active";call.connectedAt=Date.now();startStats(call)}cfg.onChange(call)}
    else if(s==="disconnected"){call.reconnecting=true;cfg.onChange(call);restartIce(call);clearTimeout(call.lostT);call.lostT=setTimeout(()=>{if(cur===call&&pc.connectionState!=="connected")finish(call,"ended",true,"lost")},25000)}
    else if(s==="failed"){call.reconnecting=true;cfg.onChange(call);if(!restartIce(call)){finish(call,"ended",true,"failed")}}
  };
  call.local.getTracks().forEach(t=>pc.addTrack(t,call.local));
  return pc;
}
/* ---- STUN / TURN: backend list + STUN default + the person's own TURN (Calls settings) or a public relay as fallback ---- */
const isTurn=x=>[].concat(x.urls||[]).some(u=>/^turns?:/i.test(u));
TC.getTurn=()=>{try{return JSON.parse(localStorage.getItem("titvi.turn")||"null")}catch(e){return null}};
TC.setTurn=v=>{try{if(v)localStorage.setItem("titvi.turn",JSON.stringify(v));else localStorage.removeItem("titvi.turn")}catch(e){}};
TC.iceList=function(){
  const l=((cfg&&cfg.ice)||[]).slice();
  if(!l.some(x=>!isTurn(x)))l.push({urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]});
  const c=TC.getTurn();
  if(c&&c.url){const u=c.url.split(/[\s,]+/).filter(Boolean);if(u.length)l.push({urls:u,username:c.user||"",credential:c.pass||""})}
  else if(!l.some(isTurn))l.push({urls:["turn:openrelay.metered.ca:80","turn:openrelay.metered.ca:443","turn:openrelay.metered.ca:443?transport=tcp"],username:"openrelayproject",credential:"openrelayproject"});
  return l};
/* checks that the configured TURN really hands out a relay address */
TC.testTurn=function(list){
  return new Promise(res=>{
    let pc,done=false;const fin=v=>{if(done)return;done=true;try{pc.close()}catch(e){}res(v)};
    try{pc=new RTCPeerConnection({iceServers:list,iceTransportPolicy:"relay"})}catch(e){return res(false)}
    pc.createDataChannel("t");
    pc.onicecandidate=e=>{if(e.candidate&&/ typ relay /.test(e.candidate.candidate))fin(true)};
    pc.createOffer().then(o=>pc.setLocalDescription(o)).catch(()=>fin(false));
    setTimeout(()=>fin(false),8000)})};
/* ---- ICE restart (flaky mobile network): caller re-offers, callee answers, through the same call doc ---- */
function restartIce(call){
  if(call.role!=="caller"||!call.pc||(call.restarts||0)>=4)return call.role!=="caller";
  call.restarts=(call.restarts||0)+1;call.reDone=false;
  const n=(call.reN||0)+1;call.reN=n;
  call.pc.createOffer({iceRestart:true}).then(o=>call.pc.setLocalDescription(o).then(()=>
    D().doc("calls/"+call.id).update({re:{n,offer:{type:o.type,sdp:o.sdp}}}))).catch(()=>{});
  return true}
async function answerRestart(call,re){
  call.reN=re.n;
  try{await call.pc.setRemoteDescription(re.offer);flushIce(call);const a=await call.pc.createAnswer();await call.pc.setLocalDescription(a);
    await D().doc("calls/"+call.id).update({reA:{n:re.n,answer:{type:a.type,sdp:a.sdp}}})}catch(e){}}
TC.restartNow=()=>{const c=cur;if(c&&c.role==="caller"){c.restarts=0;return restartIce(c)}return false};
/* ---- link quality + automatic adaptation to a weak connection ---- */
function startStats(call){
  clearInterval(call.statT);call.q={level:3,rtt:0,loss:0,kbps:0};let prev=null,bad=0,good=0;
  call.statT=setInterval(async()=>{
    if(cur!==call||!call.pc)return clearInterval(call.statT);
    let rtt=0,lost=0,recv=0,bytes=0,ts=0;
    try{(await call.pc.getStats()).forEach(r=>{
      if(r.type==="candidate-pair"&&(r.nominated||r.selected)&&r.state==="succeeded"&&r.currentRoundTripTime)rtt=r.currentRoundTripTime*1000;
      if(r.type==="inbound-rtp"){lost+=r.packetsLost||0;recv+=r.packetsReceived||0;bytes+=r.bytesReceived||0;ts=r.timestamp}})}catch(e){return}
    let loss=0,kbps=0;
    if(prev&&ts>prev.ts){const dl=lost-prev.lost,dr=recv-prev.recv;loss=dl+dr>0?Math.max(0,dl)/(dl+dr):0;kbps=Math.round((bytes-prev.bytes)*8/(ts-prev.ts))}
    prev={lost,recv,bytes,ts};
    const off=typeof navigator.onLine==="boolean"&&!navigator.onLine;
    let lv=off?0:(rtt>900||loss>.2)?1:(rtt>350||loss>.07)?2:3;
    call.q={level:lv,rtt:Math.round(rtt),loss:Math.round(loss*100),kbps,offline:off};
    adapt(call,lv);cfg.onChange(call)},2000)}
async function setVideoCap(call,kbps,scale,fps){
  for(const s of call.pc.getSenders()){
    if(!s.track||s.track.kind!=="video")continue;
    try{const p=s.getParameters();if(!p.encodings||!p.encodings.length)p.encodings=[{}];
      p.encodings[0].maxBitrate=kbps*1000;p.encodings[0].scaleResolutionDownBy=scale;p.encodings[0].maxFramerate=fps;await s.setParameters(p)}catch(e){}}}
function adapt(call,lv){
  if(call.type!=="video")return;
  if(call.lastLv!==lv){call.lastLv=lv;
    if(lv>=3)setVideoCap(call,1500,1,30);else if(lv===2)setVideoCap(call,450,1.5,20);else setVideoCap(call,120,3,10)}
  /* a long run of bad quality → drop to audio so the voice stays clear */
  if(lv<=1&&!call.camOff&&!call.autoAudio){call.badN=(call.badN||0)+1;
    if(call.badN>=3){call.autoAudio=true;call.camOff=true;call.local.getVideoTracks().forEach(t=>t.enabled=false);call.notice="lowNetAudio"}}
  else if(lv<=1)call.badN=call.badN||0;else call.badN=0;
  if(lv>=3&&call.autoAudio){call.goodN=(call.goodN||0)+1;if(call.goodN>=5){call.autoAudio=false;call.goodN=0;call.camOff=false;call.local.getVideoTracks().forEach(t=>t.enabled=true);call.notice=null}}
}
/* ---- hold ---- */
TC.toggleHold=function(){const c=cur;if(!c||c.state!=="active")return false;
  c.held=!c.held;
  c.local.getTracks().forEach(t=>t.enabled=c.held?false:(t.kind==="audio"?!c.muted:!c.camOff));
  D().doc("calls/"+c.id).update({["hold_"+me()]:c.held}).catch(()=>{});cfg.onChange(c);return c.held};
TC.peerHeld=c=>!!(c&&c.doc&&c.doc["hold_"+c.peer]);
/* ---- security code: both phones compute the same digits from the two DTLS fingerprints ---- */
TC.securityCode=async function(c){
  c=c||cur;if(!c||!c.pc||!c.pc.localDescription||!c.pc.remoteDescription)return "";
  const fp=d=>((d.sdp||"").match(/a=fingerprint:\S+ ([0-9A-Fa-f:]+)/)||[])[1]||"";
  const a=[fp(c.pc.localDescription),fp(c.pc.remoteDescription)].sort().join("|");
  let n;
  try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(a));const v=new Uint8Array(b);n=Array.from(v.slice(0,12)).map(x=>String(x%10)).join("")}
  catch(e){let x=5381;for(const ch of a)x=((x<<5)+x+ch.charCodeAt(0))>>>0;n=String(x).padStart(12,"7").slice(0,12)}
  return n.replace(/(\d{4})(?=\d)/g,"$1 ")};
function watchIce(call){
  call.iceUnsub=D().collection("calls/"+call.id+"/ice").onSnapshot(s=>{
    for(const d of s.docs){
      const v=d.data();if(!v||v.from===me()||call.seen&&call.seen.has(d.id))continue;
      (call.seen=call.seen||new Set()).add(d.id);
      let c;try{c=JSON.parse(v.c)}catch(e){continue}
      if(call.pc&&call.pc.remoteDescription)call.pc.addIceCandidate(c).catch(()=>{});else call.iceQueue.push(c);
    }
  },()=>{});
}
function flushIce(call){while(call.iceQueue.length){const c=call.iceQueue.shift();call.pc.addIceCandidate(c).catch(()=>{})}}

TC.start=async function(peer,type){
  if(!TC.supported())throw err("unsupported");
  if(cur)throw err("busy");
  if(typeof navigator.onLine==="boolean"&&!navigator.onLine)throw err("offline");
  if(peer===me()||(cfg.allow&&!cfg.allow(peer)))throw err("notallowed");
  const id=D().collection("calls").doc().id;
  const call=cur={id,peer,type,role:"caller",state:"calling",muted:false,camOff:false,facing:"user",createdAt:Date.now(),iceQueue:[],iceIds:[]};
  cfg.onChange(call);
  try{call.local=await getMedia(type)}catch(e){cur=null;cfg.onEnd(call,"error");throw mediaErr(e)}
  if(cur!==call){call.local.getTracks().forEach(t=>t.stop());return}
  try{
    const pc=makePC(call);
    const offer=await pc.createOffer();await pc.setLocalDescription(offer);capAudio(pc);
    await D().doc("calls/"+id).set({caller:me(),callee:peer,members:[me(),peer],type,state:"ringing",ts:Date.now(),offer:{type:offer.type,sdp:offer.sdp}});
    watchIce(call);
    call.ringT=setTimeout(()=>{if(cur===call&&call.state==="calling")finish(call,"missed",true)},45000);
  }catch(e){teardown(call);cur=null;cfg.onEnd(call,"error");throw err(e&&e.code||"media",e&&e.message)}
  return call;
};
TC.accept=async function(){
  const call=cur;if(!call||call.state!=="incoming")return;
  call.state="connecting";cfg.onChange(call);
  try{call.local=await getMedia(call.type)}
  catch(e){await D().doc("calls/"+call.id).update({state:"declined",endedAt:Date.now()}).catch(()=>{});teardown(call);cur=null;cfg.onEnd(call,"error");throw mediaErr(e)}
  if(cur!==call){call.local.getTracks().forEach(t=>t.stop());return}
  try{
    const pc=makePC(call);watchIce(call);
    await pc.setRemoteDescription(call.offer);flushIce(call);
    const ans=await pc.createAnswer();await pc.setLocalDescription(ans);capAudio(pc);
    await D().doc("calls/"+call.id).update({answer:{type:ans.type,sdp:ans.sdp},state:"active",startedAt:Date.now()});
  }catch(e){finish(call,"ended",true,"error")}
};
TC.current=()=>cur;
TC.decline=function(){const c=cur;if(!c||c.state!=="incoming")return;finish(c,"declined",true)};
TC.hangup=function(){
  const c=cur;if(!c)return;
  if(c.role==="caller"&&(c.state==="calling"||!c.answered))finish(c,"cancelled",true);else finish(c,"ended",true);
};
TC.toggleMute=function(){const c=cur;if(!c||!c.local)return false;c.muted=!c.muted;c.local.getAudioTracks().forEach(t=>t.enabled=!c.muted);cfg.onChange(c);return c.muted};
TC.toggleCamera=function(){const c=cur;if(!c||!c.local||c.type!=="video")return false;c.camOff=!c.camOff;c.local.getVideoTracks().forEach(t=>t.enabled=!c.camOff);cfg.onChange(c);return c.camOff};
TC.flip=async function(){
  const c=cur;if(!c||!c.local||c.type!=="video"||!c.pc)return;
  const next=c.facing==="user"?"environment":"user";
  try{
    const s=await getMedia("video",next),nt=s.getVideoTracks()[0];
    const sender=c.pc.getSenders().find(x=>x.track&&x.track.kind==="video");
    if(sender)await sender.replaceTrack(nt);
    c.local.getVideoTracks().forEach(t=>{t.stop();c.local.removeTrack(t)});c.local.addTrack(nt);
    nt.enabled=!c.camOff;c.facing=next;cfg.onChange(c);
  }catch(e){}
};

function secs(c){const st=c.doc&&c.doc.startedAt;return st?Math.max(0,Math.round((Date.now()-st)/1000)):0}
function finish(call,state,write,why){
  if(call.state==="ended")return;
  const dur=state==="ended"?secs(call):0;
  if(write)D().doc("calls/"+call.id).update({state,endedAt:Date.now(),dur}).catch(()=>{});
  teardown(call);call.state="ended";
  if(cur===call)cur=null;
  cfg.onEnd(call,why||state);
}
function remoteEnded(call,d){
  teardown(call);call.state="ended";if(cur===call)cur=null;
  cfg.onEnd(call,d.state==="ended"?"remote_ended":d.state);
}
function teardown(call){
  clearTimeout(call.ringT);clearTimeout(call.lostT);clearInterval(call.statT);
  if(call.iceUnsub){call.iceUnsub();call.iceUnsub=null}
  if(call.local)call.local.getTracks().forEach(t=>{try{t.stop()}catch(e){}});
  if(call.pc){try{call.pc.ontrack=call.pc.onicecandidate=call.pc.onconnectionstatechange=null;call.pc.close()}catch(e){}}
  (call.iceIds||[]).forEach(id=>D().doc("calls/"+call.id+"/ice/"+id).delete().catch(()=>{}));
  call.iceIds=[];
}
/* how a history row should be described for me: out|in|missed|declined|busy|cancelled  + completed flag */
TC.describe=function(d){
  const mineOut=d.caller===me();
  let kind=mineOut?"out":"in";
  const age=Date.now()-(d.ts||0);
  let st=d.state;if(st==="ringing"&&age>90000)st="missed";
  if(st==="missed"||st==="cancelled")kind=mineOut?"noanswer":"missed";
  else if(st==="declined")kind=mineOut?"declined":"rejected";
  else if(st==="busy")kind=mineOut?"busy":"missed";
  else if(st==="ringing")kind=mineOut?"out":"in";
  return {kind,dur:d.dur||0,peer:mineOut?d.callee:d.caller,out:mineOut,type:d.type,ts:d.ts};
};
})();

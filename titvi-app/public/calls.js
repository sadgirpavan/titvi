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
    }
  }
  for(const d of list){
    if(d.state!=="ringing"||d.callee!==me()||handled.has(d.id))continue;
    handled.add(d.id);
    if(Date.now()-(d.ts||0)>120000)continue;
    if(cur||!TC.supported()){D().doc("calls/"+d.id).update({state:"busy",endedAt:Date.now()}).catch(()=>{});continue}
    cur={id:d.id,peer:d.caller,type:d.type,role:"callee",state:"incoming",offer:d.offer,doc:d,muted:false,camOff:false,facing:"user",iceQueue:[],iceIds:[]};
    cfg.onChange(cur);
  }
}

function getMedia(type,facing){
  return navigator.mediaDevices.getUserMedia({audio:(window.TA&&TA.audioConstraints)?TA.audioConstraints():{echoCancellation:true,noiseSuppression:true},
    video:type==="video"?{facingMode:facing||"user",width:{ideal:640},height:{ideal:480}}:false});
}
function makePC(call){
  const pc=new RTCPeerConnection({iceServers:cfg.ice||[]});
  call.pc=pc;call.remote=new MediaStream();call.iceQueue=call.iceQueue||[];call.iceIds=call.iceIds||[];
  pc.ontrack=e=>{if(!call.remote.getTracks().includes(e.track))call.remote.addTrack(e.track);cfg.onChange(call)};
  pc.onicecandidate=e=>{
    if(!e.candidate)return;
    const r=D().collection("calls/"+call.id+"/ice").doc();call.iceIds.push(r.id);
    r.set({from:me(),c:JSON.stringify(e.candidate),ts:Date.now()}).catch(()=>{});
  };
  pc.onconnectionstatechange=()=>{
    const s=pc.connectionState;if(cur!==call)return;
    if(s==="connected"){clearTimeout(call.lostT);call.reconnecting=false;if(call.state!=="active"){call.state="active";call.connectedAt=Date.now()}cfg.onChange(call)}
    else if(s==="disconnected"){call.reconnecting=true;cfg.onChange(call);clearTimeout(call.lostT);call.lostT=setTimeout(()=>{if(cur===call&&pc.connectionState!=="connected")finish(call,"ended",true,"lost")},12000)}
    else if(s==="failed"){finish(call,"ended",true,"failed")}
  };
  call.local.getTracks().forEach(t=>pc.addTrack(t,call.local));
  return pc;
}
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
  const id=D().collection("calls").doc().id;
  const call=cur={id,peer,type,role:"caller",state:"calling",muted:false,camOff:false,facing:"user",createdAt:Date.now(),iceQueue:[],iceIds:[]};
  cfg.onChange(call);
  try{call.local=await getMedia(type)}catch(e){cur=null;cfg.onEnd(call,"error");throw mediaErr(e)}
  if(cur!==call){call.local.getTracks().forEach(t=>t.stop());return}
  try{
    const pc=makePC(call);
    const offer=await pc.createOffer();await pc.setLocalDescription(offer);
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
    const ans=await pc.createAnswer();await pc.setLocalDescription(ans);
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
  clearTimeout(call.ringT);clearTimeout(call.lostT);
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

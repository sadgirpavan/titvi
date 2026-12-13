/* claude.ai backend: uses the artifact's shared database and the viewer's identity.
   If it is not available (not signed in, opened as a plain file) the local demo backend is used instead. */
(function(){
"use strict";
window.TitviBackendReady=(async function(){
  try{
    if(window.claude&&window.claude.use){
      const db=await window.claude.use("db"),user=await window.claude.use("user");
      let id=null,canWrite=null,me=null;
      try{if(user){id=await user.id();canWrite=await user.can("data.write");me=await user.me()}}catch(e){}
      if(db&&id){
        const mapErr=e=>{const c=e&&e.code,er=new Error(e&&e.message);
          er.code=c==="invalid_argument"?"permission_denied":c==="quota_exceeded"?"quota_exceeded":c==="resource_exhausted"?"resource_exhausted":c==="unavailable"?"offline":(c||"unknown");return er};
        const wrapRef=r=>({id:r.id,path:r.path,
          get:async()=>{try{return await r.get()}catch(e){throw mapErr(e)}},
          set:async v=>{try{await r.set(v)}catch(e){throw mapErr(e)}},
          update:async v=>{try{await r.update(v)}catch(e){throw mapErr(e)}},
          delete:async()=>{try{await r.delete()}catch(e){throw mapErr(e)}}});
        const wrapQ=q=>({
          where:(f,o,v)=>wrapQ(q.where(f,o,v)),orderBy:(f,d)=>wrapQ(q.orderBy(f,d)),limit:n=>wrapQ(q.limit(n)),
          doc:i=>wrapRef(q.doc(i)),
          onSnapshot:(cb,er)=>q.onSnapshot(s=>cb({metadata:s.metadata,docs:s.docs.map(d=>({id:d.id,data:()=>d.data(),metadata:d.metadata}))}),e=>er&&er(mapErr(e)))});
        const wdb={collection:p=>wrapQ(db.collection(p)),doc:p=>wrapRef(db.doc(p))};
        return {kind:"claude",db:wdb,uid:id,
          auth:{onUser(cb){setTimeout(()=>cb({uid:id,email:(me&&me.email)||"",displayName:(me&&me.name)||"",emailVerified:true}),0);return()=>{}},logout:null,googleAvailable:false},
          priv:(u,name)=>"data/users/"+u+"/"+name,
          caps:{rtc:false,media:false,logout:false,readOnly:canWrite===false,push:false},
          limits:{img:640,imgQ:.6,avatar:160,docChars:190000,vidBytes:1e6,vidSec:15},
          ice:[],label:"claude.ai",seed(){},wipe(){},usageBytes(){return 0}};
      }
    }
  }catch(e){}
  const L=window.TitviLocalBackend({});
  L.limits={img:640,imgQ:.6,avatar:160,docChars:190000,vidBytes:1e6,vidSec:15};
  L.caps.logout=false;
  if(new URLSearchParams(location.search).get("rtc")==="1"){L.caps.rtc=true;L.caps.media=true}
  return L;
})();
})();

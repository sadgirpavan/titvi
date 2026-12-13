/* Local backend: same API as the Firebase / claude.ai backends, stored in this browser.
   Used for the offline demo and for tests. Several tabs of one browser share the data (storage events),
   so two tabs opened with ?u=alice and ?u=bob behave like two different users. */
(function(){
"use strict";
window.TitviLocalBackend=function(opts){
  opts=opts||{};
  const KEY="titvi.local.v3";
  let data={};try{data=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
  const subs=new Set();
  const params=new URLSearchParams(location.search);
  const uid=opts.uid||params.get("u")||"me";
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){const er=new Error("quota");er.code="quota_exceeded";throw er}};
  const fire=()=>setTimeout(()=>subs.forEach(f=>{try{f()}catch(e){console.error(e)}}),0);
  window.addEventListener("storage",e=>{if(e.key===KEY){try{data=JSON.parse(e.newValue||"{}")}catch(x){data={}}fire()}});
  const col=p=>data[p]||(data[p]={});
  const split=p=>{const i=p.lastIndexOf("/");return [p.slice(0,i),p.slice(i+1)]};
  const merge=(a,b)=>{const o=Object.assign({},a);for(const k of Object.keys(b)){o[k]=(b[k]&&typeof b[k]==="object"&&!Array.isArray(b[k])&&o[k]&&typeof o[k]==="object"&&!Array.isArray(o[k]))?merge(o[k],b[k]):b[k]}return o};
  const rid=()=>"d"+Date.now().toString(36)+Math.random().toString(36).slice(2,9);
  const J=v=>JSON.parse(JSON.stringify(v));
  function docRef(path){const [c,id]=split(path);return{id,path,
    async get(){const d=col(c)[id];return{id,exists:d!==undefined,data:()=>d===undefined?undefined:J(d)}},
    async set(v){col(c)[id]=J(v);save();fire()},
    async update(v){if(col(c)[id]===undefined){const e=new Error("not found");e.code="not_found";throw e}col(c)[id]=merge(col(c)[id],J(v));save();fire()},
    async delete(){delete col(c)[id];save();fire()}}}
  function query(path,cons){return{
    where(f,op,v){return query(path,[...cons,{w:[f,op,v]}])},orderBy(f,d){return query(path,[...cons,{o:[f,d]}])},limit(n){return query(path,[...cons,{l:n}])},
    doc(id){return docRef(path+"/"+(id||rid()))},
    onSnapshot(cb){
      const run=()=>{let rows=Object.entries(col(path)).map(([id,d])=>({id,d}));
        for(const c of cons)if(c.w){const [f,op,v]=c.w;rows=rows.filter(r=>{const x=r.d[f];
          if(op==="array-contains")return Array.isArray(x)&&x.includes(v);if(op==="==")return x===v;if(op===">")return x>v;if(op==="<")return x<v;return true})}
        for(const c of cons)if(c.o){const [f,dir]=c.o;rows.sort((a,b)=>(dir==="desc"?-1:1)*((a.d[f]||0)-(b.d[f]||0)))}
        for(const c of cons)if(c.l)rows=rows.slice(0,c.l);
        cb({metadata:{fromCache:false},docs:rows.map(r=>({id:r.id,data:()=>J(r.d),metadata:{hasPendingWrites:false}}))})};
      subs.add(run);run();return()=>subs.delete(run)}}}
  const db={collection:p=>query(p,[]),doc:p=>docRef(p)};
  const user={uid,email:uid+"@local.test",displayName:"",emailVerified:true};
  const B={kind:"local",db,uid,
    auth:{onUser(cb){setTimeout(()=>cb(user),0);return()=>{}},logout:null,googleAvailable:false},
    priv:(u,name)=>"data/users/"+u+"/"+name,
    caps:{rtc:true,media:true,logout:false,readOnly:false,push:false},
    limits:{img:1024,imgQ:.72,avatar:256,docChars:900000,vidBytes:3e6,vidSec:30},
    ice:[{urls:"stun:stun.l.google.com:19302"}],
    label:"demo",
    /* demo seed: one friendly bot chat so a fresh install is not empty */
    seed(t){
      if(opts.bot===false||params.get("bot")==="0"||(data.users&&data.users[uid]))return;
      const now=Date.now();
      data.users=data.users||{};data.users[uid]={name:"",about:"",share:false,joinedAt:now};
      data.users.bot=data.users.bot||{name:t("botName"),about:"demo",joinedAt:now,lastSeen:now};
      data.chats=data.chats||{};data.chats["dm_bot_"+uid]={type:"dm",members:["bot",uid],createdAt:now,lastAt:now,lastText:t("botHi"),lastBy:"bot",read:{},unread:{[uid]:1}};
      data["chats/dm_bot_"+uid+"/msgs"]={m1:{by:"bot",text:t("botHi"),ts:now,kind:"text"}};
      try{save()}catch(e){}
    },
    wipe(){data={};try{localStorage.removeItem(KEY)}catch(e){}fire()},
    usageBytes(){try{return (localStorage.getItem(KEY)||"").length*2}catch(e){return 0}}
  };
  return B;
};
})();

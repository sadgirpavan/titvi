/* Titvi groups: create, group profile, add / remove members, admins, leave. */
(function(){
"use strict";
const {h,icon,toast,actionSheet,confirm,avatar}=TU;
const t=(k,v)=>TI.t(k,v);
const S=TA.S;
let info=null;
TA.mod({reset(){info=null},chatsChanged(){if(info)info.render()},usersChanged(){if(info)info.render()},langChanged(){if(info)info.render()}});

TA.newGroup=function(){
  if(!TA.canWrite())return;
  TA.pickPeople({title:t("newGroup"),multi:true,invite:true,ctaLabel:t("next"),onDone:ids=>nameStep(ids)})};

function nameStep(ids){
  let photo=null;
  const avBox=h("div",{class:"pf-av"});
  const nameIn=h("input",{class:"field",id:"gName",maxlength:40,placeholder:t("groupName"),"aria-label":t("groupName"),autocomplete:"off"});
  const aboutIn=h("input",{class:"field",id:"gAbout",maxlength:80,placeholder:t("groupAboutPh"),"aria-label":t("about"),autocomplete:"off"});
  const paint=()=>{avBox.textContent="";avBox.append(avatar({name:nameIn.value,photo,id:"newgroup",group:!photo,size:104}),
    h("button",{type:"button",class:"pf-cam",id:"gPhoto","aria-label":t("changePhoto"),onclick:pickPhoto},icon("camera",18)))};
  async function pickPhoto(){const f=await TU.pickFile("image/*");if(!f)return;try{photo=await TU.squareToData(f,S.B.limits.avatar,.8);paint()}catch(e){toast(t("photoBad"))}}
  const go=h("button",{type:"button",class:"btn lg",id:"gCreate",onclick:async()=>{
    const name=nameIn.value.trim();if(!name){toast(t("needGroupName"));nameIn.focus();return}
    go.disabled=true;
    const id="g_"+Date.now().toString(36)+Math.random().toString(36).slice(2,7),now=Date.now();
    try{
      const doc={type:"group",name,about:aboutIn.value.trim(),members:[S.myId,...ids],admins:[S.myId],createdBy:S.myId,createdAt:now,lastAt:now,lastText:"",lastBy:null,read:{},unread:{}};
      if(photo)doc.photo=photo;
      await S.db.doc("chats/"+id).set(doc);
      await S.db.collection("chats/"+id+"/msgs").doc().set({by:S.myId,ts:now,kind:"sys",ev:"created",text:name});
      scr.close();TA.setTab("groups");TA.openChat(id)}catch(e){go.disabled=false;TA.handleErr(e)}}},t("createGroup"));
  nameIn.addEventListener("input",()=>{if(!photo)paint()});
  const chips=h("div",{class:"chips"},ids.map(id=>h("span",{class:"chip"},TA.av(id,24),TA.nm(id))));
  const scr=TA.pushScreen(h("section",{class:"sc",id:"newGroupScreen"},TA.header({title:t("newGroup"),backId:"gBack",onBack:()=>scr.close()}),
    h("div",{class:"body form"},avBox,h("label",{for:"gName",text:t("groupName")}),nameIn,h("label",{for:"gAbout",text:t("about")}),aboutIn,
      h("label",null,t("members")+" ("+(ids.length+1)+")"),chips,go)));
  paint();setTimeout(()=>nameIn.focus(),120)}

async function sys(chatId,ev,target){
  try{await S.db.collection("chats/"+chatId+"/msgs").doc().set({by:S.myId,ts:Date.now(),kind:"sys",ev,target:target||null})}catch(e){}}

TA.groupInfo=function(id){
  if(info)info.scr.close();
  const body=h("div",{class:"body gi"});
  const rec={id,render(){
    const c=TA.chatById(id);if(!c){rec.scr.close();return}
    const admin=(c.admins||[]).includes(S.myId),canW=TA.canWrite();
    body.textContent="";
    const avw=h("div",{class:"ci-av"},TA.chatAv(c,120));
    if(admin&&canW)avw.append(h("button",{type:"button",class:"pf-cam",id:"giPhoto","aria-label":t("changePhoto"),onclick:()=>changePhoto(c)},icon("camera",18)));
    const nameRow=h("div",{class:"gi-name"},h("h2",{id:"giName",text:c.name||""}),admin&&canW?h("button",{type:"button",class:"ib",id:"giEditName","aria-label":t("edit"),onclick:()=>editName(c)},icon("edit",18)):null);
    body.append(avw,nameRow,h("p",{class:"gi-sub",text:t("groupBy",{n:(c.members||[]).length})}));
    const about=h("div",{class:"card"},h("div",{class:"kv"},h("small",{text:t("about")}),h("b",{id:"giAbout",text:c.about||t("noAbout")}),admin&&canW?h("button",{type:"button",class:"link",id:"giEditAbout",onclick:()=>editAbout(c)},t("edit")):null));
    body.append(about);
    body.append(h("div",{class:"sec-t"},h("span",{text:t("members")+" ("+(c.members||[]).length+")"})));
    if(admin&&canW)body.append(h("button",{type:"button",class:"li pick",id:"giAdd",onclick:()=>addMembers(c)},h("span",{class:"li-av"},h("span",{class:"addic"},icon("userplus",22))),h("span",{class:"li-tx"},h("b",{text:t("addMembers")}))));
    const mem=h("div",{class:"card flush"});
    [...(c.members||[])].sort((a,b)=>((c.admins||[]).includes(b)?1:0)-((c.admins||[]).includes(a)?1:0)).forEach(u=>{
      const isA=(c.admins||[]).includes(u);
      const row=h("div",{class:"li mem","data-member":u},h("span",{class:"li-av",onclick:()=>u!==S.myId&&TA.openContact(u)},TA.av(u,44)),
        h("span",{class:"li-tx"},h("b",{text:TA.nm(u)}),h("span",{class:"li-sub",text:(S.users[u]&&S.users[u].about)||""})),
        isA?h("span",{class:"tag",text:t("admin")}):null);
      if(u!==S.myId&&admin&&canW)row.append(h("button",{type:"button",class:"ib","aria-label":t("menu"),"data-mm":u,onclick:()=>memberMenu(c,u)},icon("dots",20)));
      mem.append(row)});
    body.append(mem);
    if(canW)body.append(h("button",{type:"button",class:"btn ghost wide dangerline",id:"giLeave",onclick:()=>leave(c)},icon("logout",18)," ",t("leaveGroup")))}};
  const scr=TA.pushScreen(h("section",{class:"sc",id:"groupInfo"},TA.header({title:t("groupInfo"),backId:"giBack",onBack:()=>scr.close()}),body),{onClose:()=>{info=null}});
  rec.scr=scr;info=rec;rec.render()};

async function upd(c,data){try{await S.db.doc("chats/"+c.id).update(data);return true}catch(e){TA.handleErr(e);return false}}
async function editName(c){const v=await TU.prompt({title:t("groupName"),value:c.name,max:40});if(v&&v!==c.name)upd(c,{name:v})}
async function editAbout(c){const v=await TU.prompt({title:t("about"),value:c.about||"",max:80,allowEmpty:true});if(v!==null&&v!==(c.about||""))upd(c,{about:v})}
async function changePhoto(c){
  actionSheet(t("changePhoto"),[{icon:"image",label:t("fromGallery"),fn:async()=>{const f=await TU.pickFile("image/*");if(!f)return;try{upd(c,{photo:await TU.squareToData(f,S.B.limits.avatar,.8)})}catch(e){toast(t("photoBad"))}}},
    c.photo?{icon:"trash",label:t("removePhoto"),danger:true,fn:()=>upd(c,{photo:null})}:null])}
function addMembers(c){
  TA.pickPeople({title:t("addMembers"),multi:true,invite:true,exclude:c.members||[],ctaLabel:t("add"),onDone:async ids=>{
    const members=[...new Set([...(c.members||[]),...ids])];
    if(await upd(c,{members}))for(const u of ids)await sys(c.id,"added",u)}})}
function memberMenu(c,u){
  const isA=(c.admins||[]).includes(u);
  actionSheet(TA.nm(u),[
    {icon:"chat",label:t("message"),fn:()=>{if(info)info.scr.close();TA.startDM(u)}},
    {icon:"star",label:isA?t("removeAdmin"):t("makeAdmin"),fn:()=>upd(c,{admins:isA?(c.admins||[]).filter(x=>x!==u):[...(c.admins||[]),u]})},
    {icon:"userminus",label:t("removeMember"),danger:true,fn:async()=>{
      if(!(await confirm({title:t("removeMemberAsk",{name:TA.nm(u)}),ok:t("remove"),danger:true})))return;
      if(await upd(c,{members:(c.members||[]).filter(x=>x!==u),admins:(c.admins||[]).filter(x=>x!==u)}))sys(c.id,"removed",u)}}])}
async function leave(c){
  if(!(await confirm({title:t("leaveGroup"),body:t("leaveBody"),ok:t("leave"),danger:true})))return;
  const rest=(c.members||[]).filter(x=>x!==S.myId);
  let admins=(c.admins||[]).filter(x=>x!==S.myId);if(!admins.length&&rest.length)admins=[rest[0]];
  try{
    if(rest.length)await sys(c.id,"left");
    if(rest.length)await S.db.doc("chats/"+c.id).update({members:rest,admins});else await S.db.doc("chats/"+c.id).delete();
    if(info)info.scr.close();TA.closeChat();toast(t("leftGroup"))}catch(e){TA.handleErr(e)}}
})();

/* Titvi Communities: a space that groups several of your groups, with an admin-only announcement channel and invite codes. */
(function(){
"use strict";
if(!window.TA||!TA.features)return;
const {h,icon,toast,actionSheet,sheet}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;
TU.addStrings({
 mr:{cmTitle:"कम्युनिटीज",cmDesc:"ग्रुप्सचे समूह",cmNew:"नवीन कम्युनिटी",cmJoin:"कोडने सामील व्हा",cmName:"कम्युनिटीचे नाव",cmAbout:"माहिती (पर्यायी)",cmCreate:"तयार करा",cmNone:"अजून कम्युनिटी नाही. नवीन बनवा किंवा कोडने सामील व्हा.",cmMembers:"सदस्य",cmGroups:"ग्रुप्स",cmAnn:"घोषणा",cmPostPh:"घोषणा लिहा…",cmPost:"पोस्ट",cmOnlyAdmin:"फक्त ॲडमिन घोषणा करू शकतात",cmAddGroup:"ग्रुप जोडा",cmNoGroups:"अजून ग्रुप जोडलेला नाही",cmPickGroup:"जोडण्यासाठी ग्रुप निवडा (तुम्ही ॲडमिन असलेले)",cmNoAdminGroups:"तुम्ही ॲडमिन असलेला कोणताही ग्रुप उपलब्ध नाही",cmInvite:"आमंत्रण कोड शेअर करा",cmCode:"कोड",cmJoinPh:"कम्युनिटी कोड टाका",cmJoined:"सामील झालात",cmBad:"कोड चुकीचा",cmLeave:"कम्युनिटी सोडा",cmLeaveAsk:"कम्युनिटी सोडायची?",cmDelete:"कम्युनिटी हटवा",cmDelAsk:"ही कम्युनिटी हटवायची?",cmDone:"झाले",cmInviteTxt:"टिटवीवर माझ्या कम्युनिटी '{n}' मध्ये सामील व्हा. कोड: {c}",cmOpen:"उघडा",cmRemove:"काढा",cmPin:"पिन",cmN:"{n} सदस्य · {g} ग्रुप",cmAlready:"आधीच सदस्य आहात",cmAdmin:"ॲडमिन",cmDelPost:"हटवा",cmMakeAdmin:"ॲडमिन करा"},
 hi:{cmTitle:"कम्युनिटीज़",cmDesc:"ग्रुप्स का समूह",cmNew:"नई कम्युनिटी",cmJoin:"कोड से जुड़ें",cmName:"कम्युनिटी का नाम",cmAbout:"जानकारी (वैकल्पिक)",cmCreate:"बनाएँ",cmNone:"अभी कोई कम्युनिटी नहीं। नई बनाएँ या कोड से जुड़ें।",cmMembers:"सदस्य",cmGroups:"ग्रुप्स",cmAnn:"घोषणाएँ",cmPostPh:"घोषणा लिखें…",cmPost:"पोस्ट",cmOnlyAdmin:"केवल एडमिन घोषणा कर सकते हैं",cmAddGroup:"ग्रुप जोड़ें",cmNoGroups:"अभी कोई ग्रुप नहीं जुड़ा",cmPickGroup:"जोड़ने के लिए ग्रुप चुनें (जिनमें आप एडमिन हैं)",cmNoAdminGroups:"कोई ऐसा ग्रुप नहीं जिसमें आप एडमिन हों",cmInvite:"आमंत्रण कोड शेयर करें",cmCode:"कोड",cmJoinPh:"कम्युनिटी कोड डालें",cmJoined:"जुड़ गए",cmBad:"कोड गलत है",cmLeave:"कम्युनिटी छोड़ें",cmLeaveAsk:"कम्युनिटी छोड़ें?",cmDelete:"कम्युनिटी हटाएँ",cmDelAsk:"यह कम्युनिटी हटाएँ?",cmDone:"हो गया",cmInviteTxt:"टिटवी पर मेरी कम्युनिटी '{n}' से जुड़ें। कोड: {c}",cmOpen:"खोलें",cmRemove:"हटाएँ",cmPin:"पिन",cmN:"{n} सदस्य · {g} ग्रुप",cmAlready:"आप पहले से सदस्य हैं",cmAdmin:"एडमिन",cmDelPost:"हटाएँ",cmMakeAdmin:"एडमिन बनाएँ"},
 en:{cmTitle:"Communities",cmDesc:"Groups under one roof",cmNew:"New community",cmJoin:"Join with code",cmName:"Community name",cmAbout:"About (optional)",cmCreate:"Create",cmNone:"No communities yet. Create one or join with a code.",cmMembers:"Members",cmGroups:"Groups",cmAnn:"Announcements",cmPostPh:"Write an announcement…",cmPost:"Post",cmOnlyAdmin:"Only admins can post announcements",cmAddGroup:"Add group",cmNoGroups:"No groups added yet",cmPickGroup:"Pick a group to add (groups you administer)",cmNoAdminGroups:"You don't administer any group that can be added",cmInvite:"Share invite code",cmCode:"Code",cmJoinPh:"Enter community code",cmJoined:"You joined",cmBad:"Invalid code",cmLeave:"Leave community",cmLeaveAsk:"Leave this community?",cmDelete:"Delete community",cmDelAsk:"Delete this community?",cmDone:"Done",cmInviteTxt:"Join my community '{n}' on Titvi. Code: {c}",cmOpen:"Open",cmRemove:"Remove",cmPin:"Pin",cmN:"{n} members · {g} groups",cmAlready:"You're already a member",cmAdmin:"Admin",cmDelPost:"Delete",cmMakeAdmin:"Make admin"}});
TU.addIcons({community:'<circle cx="12" cy="8" r="3"/><circle cx="5.5" cy="10" r="2.2"/><circle cx="18.5" cy="10" r="2.2"/><path d="M6.5 19c.5-3 2.7-4.7 5.5-4.7s5 1.700 5.500 4.700M2 18c.2-2 1.500-3.200 3.500-3.500M22 18c-.2-2-1.500-3.200-3.500-3.500"/>'});
TU.addCSS(`
.cmu-card{display:flex;gap:12px;align-items:center;padding:12px 14px;margin:8px 14px;border-radius:18px;background:var(--surface);border:1px solid var(--line);box-shadow:0 4px 14px rgba(75,33,168,.08);width:calc(100% - 28px);text-align:left;color:var(--text)}
.cmu-ic{width:50px;height:50px;border-radius:16px;display:grid;place-items:center;color:#fff;background:var(--grad);flex:none;font-weight:700;font-size:20px}
.cmu-bar{display:flex;gap:10px;padding:10px 14px}.cmu-bar .btn{flex:1}
.cmu-sec{padding:12px 16px 4px;font-weight:700;color:var(--muted);font-size:13px;text-transform:uppercase;letter-spacing:.04em}
.cmu-post{margin:6px 14px;padding:12px 14px;border-radius:16px;background:var(--soft)}
.cmu-post small{color:var(--muted);display:flex;justify-content:space-between;margin-bottom:4px}
.cmu-row{display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:1px solid var(--line)}
.cmu-row .grow{flex:1;min-width:0}
.cmu-banner{display:flex;align-items:center;gap:10px;margin:2px 16px 8px;padding:10px 14px;border-radius:16px;background:var(--tint);border:1px solid var(--line);width:calc(100% - 32px);text-align:left;color:var(--text);font-weight:600}
.cmu-banner[hidden]{display:none}
`,"cmu-css");
const code=id=>id.slice(0,8).toUpperCase();
const mk=()=>S.db.collection("communities").doc().id;
let list=[];
function subscribe(){
  try{S.db.collection("communities").where("members","array-contains",S.myId).limit(100).onSnapshot(s=>{list=s.docs.map(d=>Object.assign({id:d.id},d.data()));paintBanner();window.__cmuRefresh&&window.__cmuRefresh()})}catch(e){}}
/* ---------- groups tab banner ---------- */
let banner=null;
function paintBanner(){
  if(!banner){banner=h("button",{type:"button",class:"cmu-banner",id:"cmuBanner",onclick:openHub},icon("community",22),h("span",{class:"grow",style:"flex:1"}),h("span",{class:"cmu-n"}),icon("chev",16));
    const l=document.getElementById("list");if(l&&l.parentNode)l.parentNode.insertBefore(banner,l)}
  banner.querySelector(".grow").textContent=t("cmTitle");
  banner.querySelector(".cmu-n").textContent=list.length?String(list.length):"";
  banner.hidden=TA.S.tab!=="groups"}
TA.mod({sessionStarted(){subscribe();paintBanner()},tabChanged(k){paintBanner()},langChanged(){paintBanner()}});
/* ---------- hub ---------- */
function openHub(){
  const body=h("div",{id:"cmuList",style:"overflow-y:auto;flex:1"});
  const sc=TA.features.screen({id:"cmuScreen",title:t("cmTitle")});
  const bar=h("div",{class:"cmu-bar"},h("button",{type:"button",class:"btn",id:"cmuNew",onclick:newCommunity},icon("plus",18)," ",t("cmNew")),h("button",{type:"button",class:"btn ghost",id:"cmuJoin",onclick:joinCode},t("cmJoin")));
  sc.body.append(bar,body);
  const paint=()=>{body.textContent="";if(!list.length)body.append(h("p",{class:"bg-msg",style:"padding:30px",text:t("cmNone")}));
    list.slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).forEach(c=>body.append(h("button",{type:"button",class:"cmu-card","data-cid":c.id,onclick:()=>openCommunity(c.id)},h("span",{class:"cmu-ic",text:(c.name||"?").slice(0,1).toUpperCase()}),h("div",{style:"flex:1;min-width:0"},h("b",{text:c.name}),h("div",{style:"color:var(--muted);font-size:13px",text:t("cmN",{n:(c.members||[]).length,g:(c.groups||[]).length})})),icon("chev",16))))};
  window.__cmuRefresh=paint;paint()}
function newCommunity(){
  const name=h("input",{class:"field",id:"cmuName",maxlength:50,placeholder:t("cmName")}),about=h("input",{class:"field",id:"cmuAbout",maxlength:140,placeholder:t("cmAbout")});
  const sh=sheet({title:t("cmNew"),body:h("div",{style:"display:flex;flex-direction:column;gap:10px"},name,about,h("button",{type:"button",class:"btn lg",id:"cmuCreate",onclick:async()=>{
    const n=name.value.trim();if(!n||!TA.canWrite())return;const id=mk();
    try{await S.db.doc("communities/"+id).set({name:n,about:about.value.trim(),owner:S.myId,admins:[S.myId],members:[S.myId],groups:[],ts:Date.now()});sh.close();setTimeout(()=>openCommunity(id),300)}catch(e){TA.handleErr(e)}}},t("cmCreate")))})}
function joinCode(){
  const inp=h("input",{class:"field",id:"cmuCode",maxlength:40,placeholder:t("cmJoinPh"),});
  const sh=sheet({title:t("cmJoin"),body:h("div",{style:"display:flex;flex-direction:column;gap:10px"},inp,h("button",{type:"button",class:"btn lg",id:"cmuJoinGo",onclick:async()=>{
    const c=inp.value.trim();if(c.length<6)return;
    try{const d0=await S.db.doc("communities/"+c).get();const d=d0.exists?d0:null;
      if(!d){toast(t("cmBad"));return}
      const data=d.data();if((data.members||[]).includes(S.myId)){toast(t("cmAlready"));sh.close();return}
      await S.db.doc("communities/"+d.id).update({members:[...(data.members||[]),S.myId]});toast(t("cmJoined"));sh.close();if(!list.find(x=>x.id===d.id))list.push(Object.assign({id:d.id},data,{members:[...(data.members||[]),S.myId]}));setTimeout(()=>openCommunity(d.id),100)}catch(e){TA.handleErr(e)}}},t("cmJoin")))})}
/* ---------- community page ---------- */
function openCommunity(id){
  let c=list.find(x=>x.id===id);if(!c)return;let posts=[];let unsub=null;
  const isAdmin=()=>(c.admins||[]).includes(S.myId);
  const body=h("div",{style:"overflow-y:auto;flex:1;padding-bottom:20px",id:"cmuPage"});
  const sc=TA.features.screen({id:"cmuView",title:c.name,sub:t("cmN",{n:(c.members||[]).length,g:(c.groups||[]).length}),
    right:[h("button",{type:"button",class:"ib",id:"cmuMenu","aria-label":"menu",onclick:menu},icon("more",22))],onClose:()=>{unsub&&unsub();window.__cmuRefresh&&window.__cmuRefresh()}});
  sc.body.append(body);
  function menu(){
    actionSheet(c.name,[{icon:"share",label:t("cmInvite"),fn:()=>TA.shareText(t("cmInviteTxt",{n:c.name,c:id}),t("cmInvite"))},{icon:"copy",label:t("cmCode")+": "+id,fn:()=>{try{navigator.clipboard.writeText(id);toast(t("copied"))}catch(e){}}},
      c.owner===S.myId?{icon:"trash",label:t("cmDelete"),danger:true,fn:async()=>{if(await TU.confirm({title:t("cmDelAsk"),ok:t("cmDelete"),danger:true})){try{await S.db.doc("communities/"+id).delete();sc.close()}catch(e){TA.handleErr(e)}}}}
        :{icon:"logout",label:t("cmLeave"),danger:true,fn:async()=>{if(await TU.confirm({title:t("cmLeaveAsk"),ok:t("cmLeave"),danger:true})){try{await S.db.doc("communities/"+id).update({members:(c.members||[]).filter(x=>x!==S.myId),admins:(c.admins||[]).filter(x=>x!==S.myId)});sc.close()}catch(e){TA.handleErr(e)}}}}])}
  function draw(){
    c=list.find(x=>x.id===id)||c;body.textContent="";
    if(c.about)body.append(h("p",{style:"padding:8px 16px;color:var(--muted)",text:c.about}));
    /* announcements */
    body.append(h("div",{class:"cmu-sec",text:t("cmAnn")}));
    if(isAdmin()){const inp=h("input",{class:"field",id:"cmuPostIn",maxlength:500,placeholder:t("cmPostPh")});
      body.append(h("div",{class:"cmu-bar"},inp,h("button",{type:"button",class:"btn",id:"cmuPostGo",onclick:async()=>{const v=inp.value.trim();if(!v)return;inp.value="";try{await S.db.collection("communities/"+id+"/posts").doc().set({by:S.myId,ts:Date.now(),text:v})}catch(e){TA.handleErr(e)}}},t("cmPost"))))}
    else body.append(h("p",{class:"bg-msg",text:t("cmOnlyAdmin")}));
    posts.forEach(p=>body.append(h("div",{class:"cmu-post","data-post":p.id},h("small",null,h("b",{text:TA.nm(p.by)}),h("span",{text:TU.when?TU.when(p.ts):new Date(p.ts).toLocaleString()})),h("div",{style:"white-space:pre-wrap",text:p.text}),
      isAdmin()?h("button",{type:"button",style:"background:none;color:var(--danger);font-size:12px;margin-top:4px",onclick:()=>S.db.doc("communities/"+id+"/posts/"+p.id).delete().catch(TA.handleErr)},t("cmDelPost")):null)));
    /* groups */
    body.append(h("div",{class:"cmu-sec",text:t("cmGroups")}));
    const gs=(c.groups||[]).map(g=>TA.chatById(g)||{id:g,name:"…",type:"group",_unknown:true});
    if(!gs.length)body.append(h("p",{class:"bg-msg",text:t("cmNoGroups")}));
    gs.forEach(g=>body.append(h("div",{class:"cmu-row"},h("span",{class:"grow"},h("b",{text:g._unknown?g.name:TA.chatTitle(g)})),
      !g._unknown&&(g.members||[]).includes(S.myId)?h("button",{type:"button",class:"btn ghost","data-open":g.id,onclick:()=>TA.openChat(g.id)},t("cmOpen")):null,
      isAdmin()?h("button",{type:"button",class:"btn ghost",onclick:async()=>{try{await S.db.doc("communities/"+id).update({groups:(c.groups||[]).filter(x=>x!==g.id)})}catch(e){TA.handleErr(e)}}},t("cmRemove")):null)));
    if(isAdmin())body.append(h("div",{class:"cmu-bar"},h("button",{type:"button",class:"btn",id:"cmuAddGroup",onclick:addGroup},icon("plus",18)," ",t("cmAddGroup"))));
    /* members */
    body.append(h("div",{class:"cmu-sec",text:t("cmMembers")+" · "+(c.members||[]).length}));
    (c.members||[]).forEach(u=>body.append(h("div",{class:"cmu-row"},TA.av(u,38),h("span",{class:"grow"},h("b",{text:TA.nm(u)}),(c.admins||[]).includes(u)?h("small",{style:"color:var(--accent);margin-left:8px",text:t("cmAdmin")}):null),
      c.owner===S.myId&&u!==S.myId&&!(c.admins||[]).includes(u)?h("button",{type:"button",class:"btn ghost",onclick:()=>S.db.doc("communities/"+id).update({admins:[...(c.admins||[]),u]}).catch(TA.handleErr)},t("cmMakeAdmin")):null)))}
  function addGroup(){
    const mine=TA.visibleChats().filter(g=>g.type==="group"&&(g.admins||[]).includes(S.myId)&&!(c.groups||[]).includes(g.id));
    if(!mine.length){toast(t("cmNoAdminGroups"));return}
    actionSheet(t("cmPickGroup"),mine.map(g=>({icon:"users",label:TA.chatTitle(g),fn:async()=>{try{await S.db.doc("communities/"+id).update({groups:[...(c.groups||[]),g.id]})}catch(e){TA.handleErr(e)}}})))}
  window.__cmuRefresh=()=>{draw();sc.body.parentNode&&0};
  unsub=S.db.collection("communities/"+id+"/posts").orderBy("ts","desc").limit(50).onSnapshot(s=>{posts=s.docs.map(d=>Object.assign({id:d.id},d.data()));draw()});
  draw()}
TA.features.register({id:"community",icon:"community",titleKey:"cmTitle",descKey:"cmDesc",color:"#0891B2",strip:false,open:openHub});
window.__cmu={list:()=>list};
})();

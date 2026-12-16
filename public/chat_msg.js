/* Titvi chat message features: scheduled messages, disappearing messages, edit history, polls & voting. */
(function(){
"use strict";
if(!window.TA||!TA.chatExt)return;
const {h,icon,toast,actionSheet,sheet}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;const X=TA.chatExt;
const LS={get(k,d){try{const v=localStorage.getItem("titvi.cm."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("titvi.cm."+k,JSON.stringify(v))}catch(e){}}};
TU.addStrings({
 mr:{cmSched:"संदेश शेड्यूल करा",cmSchedList:"शेड्यूल केलेले संदेश",cmWhen:"केव्हा पाठवायचा",cmMsgPh:"संदेश लिहा",cmSet:"शेड्यूल करा",cmSchedOk:"शेड्यूल केले: {t}",cmPast:"भविष्यातील वेळ निवडा",cmNoSched:"शेड्यूल केलेले संदेश नाहीत",cmCancel:"रद्द करा",cmSchedNote:"ॲप उघडे असताना किंवा पुन्हा उघडल्यावर पाठवला जाईल",cmSentSched:"शेड्यूल केलेला संदेश पाठवला",
  cmDis:"गायब होणारे संदेश",cmOff:"बंद",cmH1:"1 तास",cmD1:"24 तास",cmD7:"7 दिवस",cmDisSet:"गायब होणारे संदेश: {v}",cmDisNote:"नवीन संदेश निवडलेल्या वेळेनंतर आपोआप हटतील",
  cmEdit:"संदेश संपादित करा",cmEdited:"संपादित",cmHistory:"संपादन इतिहास",cmSave:"जतन करा",cmCurrent:"सध्याचे",cmOrig:"मूळ",cmNoEdit:"फक्त स्वतःचे मजकूर संदेश संपादित करता येतात",
  cmPoll:"पोल",cmPollQ:"प्रश्न",cmPollOpt:"पर्याय {n}",cmAddOpt:"पर्याय जोडा",cmMulti:"एकापेक्षा जास्त निवड",cmSend:"पाठवा",cmVotes:"{n} मते",cmVote:"{n} मत",cmClose:"पोल बंद करा",cmClosed:"पोल बंद",cmNeed:"प्रश्न आणि किमान 2 पर्याय लागतात",cmWho:"मतदार",cmTotal:"एकूण {n} मतदार"},
 hi:{cmSched:"संदेश शेड्यूल करें",cmSchedList:"शेड्यूल किए संदेश",cmWhen:"कब भेजना है",cmMsgPh:"संदेश लिखें",cmSet:"शेड्यूल करें",cmSchedOk:"शेड्यूल हुआ: {t}",cmPast:"भविष्य का समय चुनें",cmNoSched:"कोई शेड्यूल संदेश नहीं",cmCancel:"रद्द करें",cmSchedNote:"ऐप खुला होने पर या दोबारा खुलने पर भेजा जाएगा",cmSentSched:"शेड्यूल संदेश भेजा गया",
  cmDis:"गायब होने वाले संदेश",cmOff:"बंद",cmH1:"1 घंटा",cmD1:"24 घंटे",cmD7:"7 दिन",cmDisSet:"गायब होने वाले संदेश: {v}",cmDisNote:"नए संदेश चुने गए समय के बाद अपने आप हट जाएँगे",
  cmEdit:"संदेश संपादित करें",cmEdited:"संपादित",cmHistory:"संपादन इतिहास",cmSave:"सहेजें",cmCurrent:"मौजूदा",cmOrig:"मूल",cmNoEdit:"केवल अपने टेक्स्ट संदेश संपादित कर सकते हैं",
  cmPoll:"पोल",cmPollQ:"सवाल",cmPollOpt:"विकल्प {n}",cmAddOpt:"विकल्प जोड़ें",cmMulti:"एक से ज़्यादा चुनें",cmSend:"भेजें",cmVotes:"{n} वोट",cmVote:"{n} वोट",cmClose:"पोल बंद करें",cmClosed:"पोल बंद",cmNeed:"सवाल और कम से कम 2 विकल्प चाहिए",cmWho:"मतदाता",cmTotal:"कुल {n} मतदाता"},
 en:{cmSched:"Schedule message",cmSchedList:"Scheduled messages",cmWhen:"When to send",cmMsgPh:"Type the message",cmSet:"Schedule",cmSchedOk:"Scheduled: {t}",cmPast:"Pick a future time",cmNoSched:"No scheduled messages",cmCancel:"Cancel",cmSchedNote:"Sent while the app is open, or when you next open it",cmSentSched:"Scheduled message sent",
  cmDis:"Disappearing messages",cmOff:"Off",cmH1:"1 hour",cmD1:"24 hours",cmD7:"7 days",cmDisSet:"Disappearing messages: {v}",cmDisNote:"New messages vanish after the chosen time",
  cmEdit:"Edit message",cmEdited:"edited",cmHistory:"Edit history",cmSave:"Save",cmCurrent:"Current",cmOrig:"Original",cmNoEdit:"You can only edit your own text messages",
  cmPoll:"Poll",cmPollQ:"Question",cmPollOpt:"Option {n}",cmAddOpt:"Add option",cmMulti:"Allow multiple answers",cmSend:"Send",cmVotes:"{n} votes",cmVote:"{n} vote",cmClose:"Close poll",cmClosed:"Poll closed",cmNeed:"A question and at least 2 options are required",cmWho:"Voters",cmTotal:"{n} voters"}});
TU.addIcons({clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',edit2:'<path d="M5 19l1-4 10-10 3 3-10 10zM14 6l3 3"/>',poll:'<path d="M5 20V10M12 20V4M19 20v-7"/>',timer:'<circle cx="12" cy="13.5" r="6.5"/><path d="M12 10.5v3l2 1.5M9.5 3.5h5"/>'});
TU.addCSS(`
.cm-poll{min-width:230px}
.cm-poll h4{margin:0 0 8px;font-size:15.5px}
.cm-opt{position:relative;display:flex;justify-content:space-between;gap:10px;align-items:center;width:100%;padding:9px 12px;margin:5px 0;border-radius:12px;background:rgba(127,100,200,.14);overflow:hidden;text-align:left;color:inherit;font-size:14.5px}
.cm-opt i{position:absolute;left:0;top:0;bottom:0;background:rgba(124,58,237,.28);transition:width .3s}
.cm-opt span,.cm-opt b{position:relative}.cm-opt.me{outline:2px solid var(--accent)}
.cm-pm{font-size:12px;opacity:.8;margin-top:4px;display:flex;justify-content:space-between;gap:8px}
.cm-pm button{font-size:12px;color:inherit;text-decoration:underline;background:none}
.cm-ed{font-size:11px;opacity:.75;margin-left:6px;font-style:italic;background:none;color:inherit}
.cm-dis{font-size:11px;opacity:.7;margin-left:4px}
.cm-form{display:flex;flex-direction:column;gap:8px}
.cm-hist{padding:8px 10px;border-radius:10px;background:var(--soft);margin:5px 0;white-space:pre-wrap}.cm-hist small{display:block;color:var(--muted);margin-bottom:2px}
.cm-row{display:flex;align-items:center;gap:8px;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)}
`,"cm-css");
const chatById=id=>TA.chatById(id);
/* ---------- raw send (for scheduled messages into any chat) ---------- */
async function sendRaw(c,doc){
  const ts=Date.now();doc=Object.assign({by:S.myId,ts,kind:"text"},doc);
  const dis=c.disap||0;if(dis&&doc.kind!=="system")doc.exp=ts+dis;
  const unread={};(c.members||[]).forEach(u=>{if(u!==S.myId)unread[u]=((c.unread&&c.unread[u])||0)+1});
  await S.db.collection("chats/"+c.id+"/msgs").doc().set(doc);
  await S.db.doc("chats/"+c.id).update({lastAt:ts,lastText:doc.text,lastKind:doc.kind,lastBy:S.myId,unread,read:{[S.myId]:ts}})}
/* ---------- scheduled ---------- */
const queue=()=>LS.get("q",[]).filter(x=>x.by===S.myId);
const saveQ=q=>LS.set("q",q);
async function pump(){
  if(document.hidden||!S.myId||!TA.canWrite())return;
  const all=LS.get("q",[]),now=Date.now(),due=all.filter(x=>x.by===S.myId&&x.at<=now);
  if(!due.length)return;
  saveQ(all.filter(x=>!due.includes(x)));
  for(const x of due){const c=chatById(x.cid);if(!c)continue;try{await sendRaw(c,{text:x.text});toast(t("cmSentSched"))}catch(e){saveQ(LS.get("q",[]).concat([x]))}}}
setInterval(pump,15000);TA.mod({sessionStarted(){setTimeout(pump,1500)}});
const pad=n=>String(n).padStart(2,"0");
const localIso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())+"T"+pad(d.getHours())+":"+pad(d.getMinutes());
function scheduleSheet(c,preset){
  const ta=h("textarea",{class:"field",id:"cmSchText",rows:3,placeholder:t("cmMsgPh"),maxlength:2000});ta.value=preset||"";
  const d=new Date(Date.now()+3600000);d.setSeconds(0);
  const when=h("input",{type:"datetime-local",class:"field",id:"cmSchWhen",value:localIso(d),min:localIso(new Date())});
  const sh=sheet({title:t("cmSched"),body:h("div",{class:"cm-form"},ta,h("label",{text:t("cmWhen")}),when,h("p",{class:"cai-note",style:"font-size:12px;color:var(--muted);margin:0",text:t("cmSchedNote")}),
    h("button",{type:"button",class:"btn lg",id:"cmSchGo",onclick:()=>{
      const text=ta.value.trim(),at=new Date(when.value).getTime();
      if(!text)return;if(!(at>Date.now()+5000)){toast(t("cmPast"));return}
      const q=LS.get("q",[]);q.push({id:"s"+Date.now(),cid:c.id,text,at,by:S.myId});saveQ(q);sh.close();toast(t("cmSchedOk",{t:new Date(at).toLocaleString()}))}},t("cmSet")))})}
function schedList(c){
  const box=h("div",{id:"cmSchList"});
  const paint=()=>{box.textContent="";const q=queue().filter(x=>x.cid===c.id).sort((a,b)=>a.at-b.at);
    if(!q.length)box.append(h("p",{class:"bg-msg",text:t("cmNoSched")}));
    q.forEach(x=>box.append(h("div",{class:"cm-row"},h("div",null,h("b",{text:new Date(x.at).toLocaleString()}),h("div",{text:x.text.slice(0,80)})),h("button",{type:"button",class:"btn ghost","data-id":x.id,onclick:()=>{saveQ(LS.get("q",[]).filter(y=>y.id!==x.id));paint()}},t("cmCancel")))))};
  paint();sheet({title:t("cmSchedList"),body:box})}
/* ---------- disappearing ---------- */
const DIS=[[0,"cmOff"],[3600000,"cmH1"],[86400000,"cmD1"],[604800000,"cmD7"]];
function disSheet(c){
  actionSheet(t("cmDis"),DIS.map(([v,k])=>({icon:(c.disap||0)===v?"check":"timer",label:t(k),fn:async()=>{
    try{await S.db.doc("chats/"+c.id).update({disap:v});toast(t("cmDisSet",{v:t(k)}))}catch(e){TA.handleErr(e)}}})))}
let sweeping=false;
async function sweep(msgs,c){
  if(sweeping||!c)return;const now=Date.now();
  const mine=msgs.filter(m=>m.exp&&m.exp<now&&m.by===S.myId);if(!mine.length)return;
  sweeping=true;try{for(const m of mine)await S.db.doc("chats/"+c.id+"/msgs/"+m.id).delete()}catch(e){}sweeping=false}
/* ---------- edit history ---------- */
function editSheet(m,c){
  const ta=h("textarea",{class:"field",id:"cmEditText",rows:4,maxlength:2000});ta.value=m.text;
  const sh=sheet({title:t("cmEdit"),body:h("div",{class:"cm-form"},ta,h("button",{type:"button",class:"btn lg",id:"cmEditSave",onclick:async()=>{
    const v=ta.value.trim();if(!v||v===m.text){sh.close();return}
    const hist=(m.hist||[]).concat([{t:m.text,ts:m.editedAt||m.ts}]).slice(-20);
    try{await S.db.doc("chats/"+c.id+"/msgs/"+m.id).update({text:v,edited:true,editedAt:Date.now(),hist});
      const last=TA.chatMsgs().slice(-1)[0];if(last&&last.id===m.id)await S.db.doc("chats/"+c.id).update({lastText:v});sh.close()}catch(e){TA.handleErr(e)}}},t("cmSave")))})}
function histSheet(m){
  const cur=h("div",{class:"cm-hist"},h("small",{text:t("cmCurrent")+" · "+new Date(m.editedAt||m.ts).toLocaleString()}),m.text);
  sheet({title:t("cmHistory"),body:h("div",{id:"cmHist"},cur,(m.hist||[]).slice().reverse().map((x,i,a)=>h("div",{class:"cm-hist"},h("small",{text:(i===a.length-1?t("cmOrig"):"")+" · "+new Date(x.ts).toLocaleString()}),x.t)))})}
/* ---------- polls ---------- */
function pollSheet(c){
  const q=h("input",{class:"field",id:"cmPollQ",maxlength:150,placeholder:t("cmPollQ")});
  const opts=h("div",{class:"cm-form",id:"cmPollOpts"});const inputs=[];
  const addOpt=()=>{if(inputs.length>=6)return;const i=h("input",{class:"field",maxlength:80,placeholder:t("cmPollOpt",{n:inputs.length+1}),"data-o":inputs.length});inputs.push(i);opts.append(i)};
  addOpt();addOpt();
  const multi=h("input",{type:"checkbox",id:"cmPollMulti"});
  const sh=sheet({title:t("cmPoll"),body:h("div",{class:"cm-form"},q,opts,h("button",{type:"button",class:"btn ghost",id:"cmPollAdd",onclick:addOpt},icon("plus",18)," ",t("cmAddOpt")),h("label",{style:"display:flex;gap:8px;align-items:center"},multi,t("cmMulti")),
    h("button",{type:"button",class:"btn lg",id:"cmPollSend",onclick:()=>{
      const o=inputs.map(i=>i.value.trim()).filter(Boolean);if(!q.value.trim()||o.length<2){toast(t("cmNeed"));return}
      sh.close();TA.chatSend({kind:"poll",text:"📊 "+q.value.trim(),poll:{q:q.value.trim(),o,multi:multi.checked},votes:{}})}},t("cmSend")))})}
function renderPoll(m,b,c){
  const p=m.poll||{q:"",o:[]},votes=m.votes||{},mine=votes[S.myId]||[];
  const counts=p.o.map((_,i)=>Object.values(votes).filter(v=>Array.isArray(v)&&v.includes(i)).length);
  const voters=Object.values(votes).filter(v=>Array.isArray(v)&&v.length).length,max=Math.max(1,...counts);
  const box=h("div",{class:"cm-poll","data-poll":m.id},h("h4",{text:"📊 "+p.q}));
  p.o.forEach((o,i)=>box.append(h("button",{type:"button",class:"cm-opt"+(mine.includes(i)?" me":""),"data-i":i,disabled:m.closed?true:null,onclick:()=>vote(m,c,i)},
    h("i",{style:"width:"+(voters?counts[i]/voters*100:0)+"%"}),h("span",{text:(mine.includes(i)?"✓ ":"")+o}),h("b",{text:String(counts[i])}))));
  const meta=h("div",{class:"cm-pm"},h("span",{text:m.closed?t("cmClosed"):t("cmTotal",{n:voters})}),
    h("button",{type:"button",onclick:()=>whoVoted(m,p)},t("cmWho")));
  box.append(meta);
  if(m.by===S.myId&&!m.closed)box.append(h("div",{class:"cm-pm"},h("span"),h("button",{type:"button",id:"cmPollClose",onclick:()=>S.db.doc("chats/"+c.id+"/msgs/"+m.id).update({closed:true}).catch(TA.handleErr)},t("cmClose"))));
  b.append(box)}
async function vote(m,c,i){
  if(m.closed||!TA.canWrite())return;
  const cur=(m.votes&&m.votes[S.myId])||[];let next;
  if(m.poll.multi)next=cur.includes(i)?cur.filter(x=>x!==i):cur.concat([i]);else next=cur.includes(i)?[]:[i];
  try{await S.db.doc("chats/"+c.id+"/msgs/"+m.id).update({votes:{[S.myId]:next}})}catch(e){TA.handleErr(e)}}
function whoVoted(m,p){
  const rows=p.o.map((o,i)=>{const names=Object.entries(m.votes||{}).filter(([u,v])=>Array.isArray(v)&&v.includes(i)).map(([u])=>TA.nm(u));
    return h("div",{class:"cm-hist"},h("small",{text:o+" · "+names.length}),names.join(", ")||"—")});
  sheet({title:t("cmWho"),body:h("div",null,rows)})}
/* ---------- hooks ---------- */
X.attachItems.push(c=>({icon:"poll",label:t("cmPoll"),fn:()=>pollSheet(c)}));
X.attachItems.push(c=>({icon:"clock",label:t("cmSched"),fn:()=>{const ta=document.querySelector("#msgIn");scheduleSheet(c,ta?ta.value.trim():"")}}));
X.menuItems.push(c=>({icon:"clock",label:t("cmSchedList"),fn:()=>schedList(c)}));
X.menuItems.push(c=>({icon:"timer",label:t("cmDis")+": "+t((DIS.find(d=>d[0]===(c.disap||0))||DIS[0])[1]),fn:()=>disSheet(c)}));
X.kinds.poll=renderPoll;
X.beforeSend.push((doc,c)=>{const d=c&&(c.disap||(window.TS&&TS.pref("autoDel"))||0);if(c&&d&&doc.kind!=="system")return Object.assign({},doc,{exp:Date.now()+d})});
X.filter.push(list=>{const now=Date.now();return list.filter(m=>!(m.exp&&m.exp<now))});
X.onMsgs.push((msgs,c)=>sweep(msgs,c));
setInterval(()=>{if(document.hidden)return;const c=TA.chatCur&&TA.chatCur();if(c){sweep(TA.chatMsgs(),TA.chatById(c.id));TA.chatRedraw()}},30000);
X.msgItems.push((m,c)=>m.by===S.myId&&m.kind==="text"&&!m.exp?{icon:"edit2",label:t("cmEdit"),fn:()=>editSheet(m,c)}:(m.by===S.myId&&m.kind==="text"?{icon:"edit2",label:t("cmEdit"),fn:()=>editSheet(m,c)}:null));
X.decorate.push((b,m,c)=>{
  const meta=b.querySelector(".meta");if(!meta)return;
  if(m.edited){const e=h("button",{type:"button",class:"cm-ed","data-hist":m.id,onclick:ev=>{ev.stopPropagation();histSheet(m)}},t("cmEdited"));meta.insertBefore(e,meta.firstChild)}
  if(m.exp){meta.insertBefore(h("span",{class:"cm-dis",title:new Date(m.exp).toLocaleString()},"⏱"),meta.firstChild)}});
window.__cm={pump,queue};
})();

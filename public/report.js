/* Report abuse (Play Store requirement for apps with user content): messages, people, groups, reels. */
(function(){
"use strict";
if(!window.TA||!TA.chatExt)return;
const {h,icon,toast,actionSheet}=TU;const t=(k,v)=>TI.t(k,v);const S=TA.S;const X=TA.chatExt;
TU.addIcons({flag:'<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>'});
TU.addStrings({
 mr:{rpReport:"तक्रार करा",rpUser:"या व्यक्तीची तक्रार",rpGroup:"या ग्रुपची तक्रार",rpMsg:"हा मेसेज रिपोर्ट करा",rpReel:"ही रील रिपोर्ट करा",rpWhy:"कारण निवडा",rpSpam:"स्पॅम",rpAbuse:"शिवीगाळ / त्रास",rpSex:"अश्लील मजकूर",rpViolence:"हिंसा / धमकी",rpScam:"फसवणूक",rpOther:"इतर",rpDone:"धन्यवाद. तक्रार नोंदवली गेली",rpBlockAsk:"या व्यक्तीला ब्लॉकही करायचे?",rpFail:"तक्रार पाठवता आली नाही"},
 hi:{rpReport:"शिकायत करें",rpUser:"इस व्यक्ति की शिकायत",rpGroup:"इस ग्रुप की शिकायत",rpMsg:"यह मैसेज रिपोर्ट करें",rpReel:"यह रील रिपोर्ट करें",rpWhy:"कारण चुनें",rpSpam:"स्पैम",rpAbuse:"गाली-गलौज / परेशानी",rpSex:"अश्लील सामग्री",rpViolence:"हिंसा / धमकी",rpScam:"धोखाधड़ी",rpOther:"अन्य",rpDone:"धन्यवाद। शिकायत दर्ज हो गई",rpBlockAsk:"इस व्यक्ति को ब्लॉक भी करना है?",rpFail:"शिकायत भेजी नहीं जा सकी"},
 en:{rpReport:"Report",rpUser:"Report this person",rpGroup:"Report this group",rpMsg:"Report this message",rpReel:"Report this reel",rpWhy:"Choose a reason",rpSpam:"Spam",rpAbuse:"Abuse / harassment",rpSex:"Nudity or sexual content",rpViolence:"Violence or threats",rpScam:"Scam or fraud",rpOther:"Something else",rpDone:"Thanks. Your report was sent",rpBlockAsk:"Also block this person?",rpFail:"Could not send the report"}});
const REASONS=[["spam","rpSpam"],["abuse","rpAbuse"],["sexual","rpSex"],["violence","rpViolence"],["scam","rpScam"],["other","rpOther"]];
/* r = {kind:"message|user|group|reel", target:id, owner:uid, chat:chatId, text:snippet} */
TA.report=function(r){
  if(!TA.canWrite())return;
  actionSheet(t("rpWhy"),REASONS.map(([k,lb])=>({icon:"flag",label:t(lb),fn:async()=>{
    try{
      await S.db.collection("reports").doc().set({by:S.myId,kind:r.kind,target:r.target||"",owner:r.owner||"",chat:r.chat||"",text:(r.text||"").slice(0,300),reason:k,ts:Date.now()});
      toast(t("rpDone"));
      if(r.owner&&r.owner!==S.myId&&!TA.isBlocked(r.owner)&&r.kind!=="group"){
        if(await TU.confirm({title:t("rpBlockAsk"),body:TA.nm(r.owner),ok:t("block"),danger:true}))await TA.block(r.owner)}
    }catch(e){toast(t("rpFail"))}}})))};
X.msgItems.push((m,c)=>m.by!==S.myId&&m.by&&m.kind!=="system"&&TA.canWrite()?{icon:"flag",label:t("rpMsg"),danger:true,fn:()=>TA.report({kind:"message",target:m.id,owner:m.by,chat:c&&c.id,text:m.kind==="text"?m.text:"["+m.kind+"]"})}:null);
X.menuItems.push(c=>{
  if(!c||!TA.canWrite())return null;
  if(c.type==="dm"){const o=TA.other(c);return o?{icon:"flag",label:t("rpUser"),danger:true,fn:()=>TA.report({kind:"user",target:o,owner:o,chat:c.id})}:null}
  return {icon:"flag",label:t("rpGroup"),danger:true,fn:()=>TA.report({kind:"group",target:c.id,chat:c.id,text:c.name||""})}});
})();

/* Titvi Settings, part 2: audience choices, auto-delete default, chat folders, backup & restore, Titvi Premium.
   Registered as an extension of settings.js (window.TitviSettingsExt), so it adds pages and rows without touching the rest. */
(function(){
"use strict";
(o=>{for(const l of ["mr","hi","en"])Object.assign(TI.dict[l],o[l])})({
mr:{
 au_all:"सर्वजण",au_contacts:"माझे संपर्क",au_none:"कोणीही नाही",au_phone:"माझा फोन नंबर",au_phoneSub:"प्रोफाइलमध्ये नंबर शेअर केला असेल तरच लागू",
 au_invite:"ग्रुपमध्ये कोण जोडू शकते",au_inviteSub:"तुम्हाला ग्रुपमध्ये टाकण्याची परवानगी",
 au_note:"\"माझे संपर्क\" म्हणजे ज्यांच्याशी तुमचे वैयक्तिक चॅट आहे. हा नियम Titvi ॲपमध्ये लागू होतो.",
 ad_title:"मेसेज आपोआप डिलीट",ad_row:"मेसेज आपोआप डिलीट",ad_off:"बंद",ad_h1:"१ तास",ad_d1:"२४ तास",ad_d7:"७ दिवस",ad_d30:"३० दिवस",
 ad_note:"तुम्ही यापुढे पाठवलेले मेसेज या वेळेनंतर डिलीट होतात. ज्या चॅटचा स्वतःचा टायमर आहे तिथे तोच लागतो. जुने मेसेज बदलत नाहीत. डिलीट चॅट उघडल्यावर होते.",
 fl_title:"चॅट फोल्डर",fl_new:"नवीन फोल्डर",fl_name:"फोल्डरचे नाव",fl_all:"सर्व",fl_none:"अजून फोल्डर नाही. \"नवीन फोल्डर\" दाबून बनवा.",fl_count:"{n} चॅट",
 fl_edit:"फोल्डर बदला",fl_rename:"नाव बदला",fl_del:"फोल्डर काढा",fl_delAsk:"हे फोल्डर काढायचे? चॅट डिलीट होत नाहीत.",fl_save:"सेव्ह करा",fl_pick:"चॅट निवडा",fl_max:"जास्तीत जास्त ८ फोल्डर",fl_noChats:"अजून चॅट नाहीत",
 fl_note:"फोल्डर या फोनवर साठतात. चॅट्स आणि ग्रुप्स यादीच्या वर फोल्डरचे बटण दिसते.",
 bk_title:"बॅकअप आणि रिस्टोअर",bk_what:"काय सेव्ह होते",bk_whatBody:"थीम आणि रंग, वॉलपेपर, चॅट फोल्डर, पिन केलेले आणि म्यूट केलेले चॅट, सर्व सेटिंग्ज. ॲप लॉकचा पिन आणि फिंगरप्रिंट सेव्ह होत नाहीत. चॅट मेसेज तुमच्या खात्यात ऑनलाइन आधीच साठलेले असतात.",
 bk_export:"बॅकअप फाईल बनवा",bk_copy:"बॅकअप मजकूर कॉपी करा",bk_file:"फाईलमधून रिस्टोअर करा",bk_paste:"मजकूर पेस्ट करून रिस्टोअर",bk_pasteHint:"इथे बॅकअप मजकूर पेस्ट करा",bk_restore:"रिस्टोअर करा",
 bk_done:"बॅकअप तयार झाला",bk_copied:"बॅकअप कॉपी केला",bk_bad:"ही Titvi ची बॅकअप फाईल नाही",bk_ask:"सेटिंग्ज या बॅकअपमधून बदलायच्या? ॲप पुन्हा सुरू होईल.",bk_ok:"रिस्टोअर झाले. ॲप पुन्हा सुरू होत आहे…",bk_noCopy:"कॉपी करता आले नाही",
 pm_title:"Titvi Premium",pm_row:"Titvi Premium",pm_free:"फ्री सदस्यत्व",pm_active:"Premium चालू",pm_until:"{d} पर्यंत",pm_renews:"नूतनीकरण: {d}",pm_endsOn:"संपणार: {d}",
 pm_badge:"Premium सदस्य",pm_compare:"फ्री आणि Premium",pm_feat:"सुविधा",pm_f_chat:"चॅट, ग्रुप, कॉल, गेम्स, रील्स, बातम्या",pm_f_badge:"Premium बॅज",pm_f_themes:"खास थीम (३ अतिरिक्त)",pm_f_more:"अधिक क्लाऊड जागा, Premium स्टिकर्स, जास्त AI सुविधा",pm_soon:"लवकरच",
 pm_planNote:"आज Premium मध्ये बॅज आणि खास थीम मिळतात. \"लवकरच\" असलेल्या सुविधा अजून तयार नाहीत.",
 pm_monthly:"मासिक",pm_yearly:"वार्षिक",pm_perMonth:"दर महिन्याला",pm_perYear:"दर वर्षाला",pm_priceByPlay:"किंमत Google Play वर खरेदीपूर्वी दिसते",pm_buy:"Premium घ्या",pm_current:"सध्याचा प्लॅन",
 pm_terms1:"खरेदीपूर्वी वाचा:",pm_terms2:"सदस्यत्व निवडलेल्या कालावधीनुसार आपोआप नूतनीकरण होते आणि पैसे तुमच्या Google Play खात्यातून कापले जातात. नूतनीकरणाच्या २४ तास आधीपर्यंत Google Play → Payments & subscriptions → Subscriptions मधून कधीही रद्द करता येते. रद्द केल्यावर चालू कालावधी संपेपर्यंत Premium चालू राहते. कार्डचा तपशील Titvi कडे साठवला जात नाही.",
 pm_confirmT:"Premium खरेदी करायची?",pm_confirm_monthly:"मासिक सदस्यत्व. दर महिन्याला आपोआप नूतनीकरण. किंमत पुढच्या Google Play स्क्रीनवर दिसेल.",pm_confirm_yearly:"वार्षिक सदस्यत्व. दर वर्षी आपोआप नूतनीकरण. किंमत पुढच्या Google Play स्क्रीनवर दिसेल.",pm_continue:"पुढे जा",
 pm_webOnly:"खरेदी फक्त Android ॲपमध्ये (Play Store वरून) करता येते",pm_noServer:"Premium पडताळणी सर्व्हर अजून जोडलेला नाही",pm_needLogin:"आधी लॉगिन करा",pm_checking:"पडताळणी सुरू आहे…",
 pm_okBuy:"Premium चालू झाले. धन्यवाद!",pm_failVerify:"पडताळणी झाली नाही. पैसे कापले असतील तर \"खरेदी पुन्हा मिळवा\" दाबा.",pm_cancelled:"खरेदी रद्द केली",pm_err:"काही चुकले. पुन्हा प्रयत्न करा",
 pm_restore:"खरेदी पुन्हा मिळवा",pm_restoreNone:"पुन्हा मिळवण्यासारखी खरेदी सापडली नाही",pm_manage:"सदस्यत्व सांभाळा किंवा रद्द करा",pm_manageSub:"Google Play मध्ये उघडते",
 pm_history:"खरेदीचा इतिहास",pm_noHist:"अजून खरेदी नाही",pm_termsRow:"अटी आणि शर्ती",pm_privRow:"गोपनीयता धोरण",pm_status:"स्थिती",
 pm_s_active:"चालू",pm_s_grace:"पेमेंट अडले, तात्पुरते चालू",pm_s_canceled:"रद्द केले, कालावधी संपेपर्यंत चालू",pm_s_expired:"संपले",pm_s_hold:"पेमेंट अडले",pm_s_free:"फ्री"
},
hi:{
 au_all:"सब",au_contacts:"मेरे संपर्क",au_none:"कोई नहीं",au_phone:"मेरा फोन नंबर",au_phoneSub:"प्रोफाइल में नंबर शेयर किया हो तभी लागू",
 au_invite:"ग्रुप में कौन जोड़ सकता है",au_inviteSub:"आपको ग्रुप में जोड़ने की अनुमति",
 au_note:"\"मेरे संपर्क\" यानी जिनसे आपकी निजी चैट है। यह नियम Titvi ऐप में लागू होता है।",
 ad_title:"मैसेज अपने आप डिलीट",ad_row:"मैसेज अपने आप डिलीट",ad_off:"बंद",ad_h1:"1 घंटा",ad_d1:"24 घंटे",ad_d7:"7 दिन",ad_d30:"30 दिन",
 ad_note:"आगे से भेजे गए मैसेज इस समय के बाद डिलीट होंगे। जिस चैट का अपना टाइमर है वहाँ वही लगेगा। पुराने मैसेज नहीं बदलते। डिलीट चैट खुलने पर होता है।",
 fl_title:"चैट फोल्डर",fl_new:"नया फोल्डर",fl_name:"फोल्डर का नाम",fl_all:"सभी",fl_none:"अभी कोई फोल्डर नहीं। \"नया फोल्डर\" दबाकर बनाएँ।",fl_count:"{n} चैट",
 fl_edit:"फोल्डर बदलें",fl_rename:"नाम बदलें",fl_del:"फोल्डर हटाएँ",fl_delAsk:"यह फोल्डर हटाएँ? चैट डिलीट नहीं होतीं।",fl_save:"सेव करें",fl_pick:"चैट चुनें",fl_max:"अधिकतम 8 फोल्डर",fl_noChats:"अभी चैट नहीं हैं",
 fl_note:"फोल्डर इसी फोन पर सेव होते हैं। चैट और ग्रुप की सूची के ऊपर फोल्डर बटन दिखते हैं।",
 bk_title:"बैकअप और रिस्टोर",bk_what:"क्या सेव होता है",bk_whatBody:"थीम और रंग, वॉलपेपर, चैट फोल्डर, पिन और म्यूट की गई चैट, सभी सेटिंग्स। ऐप लॉक का पिन और फिंगरप्रिंट सेव नहीं होते। चैट मैसेज आपके खाते में पहले से ऑनलाइन सुरक्षित हैं।",
 bk_export:"बैकअप फाइल बनाएँ",bk_copy:"बैकअप टेक्स्ट कॉपी करें",bk_file:"फाइल से रिस्टोर करें",bk_paste:"टेक्स्ट पेस्ट करके रिस्टोर",bk_pasteHint:"यहाँ बैकअप टेक्स्ट पेस्ट करें",bk_restore:"रिस्टोर करें",
 bk_done:"बैकअप तैयार",bk_copied:"बैकअप कॉपी हुआ",bk_bad:"यह Titvi की बैकअप फाइल नहीं है",bk_ask:"सेटिंग्स इस बैकअप से बदलें? ऐप फिर से शुरू होगा।",bk_ok:"रिस्टोर हुआ। ऐप फिर से शुरू हो रहा है…",bk_noCopy:"कॉपी नहीं हो सका",
 pm_title:"Titvi Premium",pm_row:"Titvi Premium",pm_free:"फ्री सदस्यता",pm_active:"Premium चालू",pm_until:"{d} तक",pm_renews:"नवीनीकरण: {d}",pm_endsOn:"समाप्त: {d}",
 pm_badge:"Premium सदस्य",pm_compare:"फ्री और Premium",pm_feat:"सुविधा",pm_f_chat:"चैट, ग्रुप, कॉल, गेम्स, रील्स, खबरें",pm_f_badge:"Premium बैज",pm_f_themes:"खास थीम (3 अतिरिक्त)",pm_f_more:"ज्यादा क्लाउड जगह, Premium स्टिकर, ज्यादा AI सुविधाएँ",pm_soon:"जल्द",
 pm_planNote:"आज Premium में बैज और खास थीम मिलती हैं। \"जल्द\" वाली सुविधाएँ अभी तैयार नहीं हैं।",
 pm_monthly:"मासिक",pm_yearly:"वार्षिक",pm_perMonth:"हर महीने",pm_perYear:"हर साल",pm_priceByPlay:"कीमत खरीदने से पहले Google Play पर दिखती है",pm_buy:"Premium लें",pm_current:"मौजूदा प्लान",
 pm_terms1:"खरीदने से पहले पढ़ें:",pm_terms2:"सदस्यता चुनी हुई अवधि के अनुसार अपने आप नवीनीकृत होती है और पैसे आपके Google Play खाते से कटते हैं। नवीनीकरण से 24 घंटे पहले तक Google Play → Payments & subscriptions → Subscriptions से कभी भी रद्द कर सकते हैं। रद्द करने पर चालू अवधि खत्म होने तक Premium चालू रहता है। कार्ड की जानकारी Titvi के पास सेव नहीं होती।",
 pm_confirmT:"Premium खरीदें?",pm_confirm_monthly:"मासिक सदस्यता। हर महीने अपने आप नवीनीकरण। कीमत अगली Google Play स्क्रीन पर दिखेगी।",pm_confirm_yearly:"वार्षिक सदस्यता। हर साल अपने आप नवीनीकरण। कीमत अगली Google Play स्क्रीन पर दिखेगी।",pm_continue:"आगे बढ़ें",
 pm_webOnly:"खरीदारी सिर्फ Android ऐप (Play Store) में होती है",pm_noServer:"Premium जाँच सर्वर अभी जुड़ा नहीं है",pm_needLogin:"पहले लॉगिन करें",pm_checking:"जाँच हो रही है…",
 pm_okBuy:"Premium चालू हो गया। धन्यवाद!",pm_failVerify:"जाँच नहीं हो सकी। पैसे कटे हों तो \"खरीदारी वापस पाएँ\" दबाएँ।",pm_cancelled:"खरीदारी रद्द की",pm_err:"कुछ गड़बड़ हुई। फिर कोशिश करें",
 pm_restore:"खरीदारी वापस पाएँ",pm_restoreNone:"वापस पाने लायक खरीदारी नहीं मिली",pm_manage:"सदस्यता संभालें या रद्द करें",pm_manageSub:"Google Play में खुलता है",
 pm_history:"खरीदारी का इतिहास",pm_noHist:"अभी कोई खरीदारी नहीं",pm_termsRow:"नियम और शर्तें",pm_privRow:"गोपनीयता नीति",pm_status:"स्थिति",
 pm_s_active:"चालू",pm_s_grace:"भुगतान अटका, अस्थायी रूप से चालू",pm_s_canceled:"रद्द, अवधि खत्म होने तक चालू",pm_s_expired:"समाप्त",pm_s_hold:"भुगतान अटका",pm_s_free:"फ्री"
},
en:{
 au_all:"Everyone",au_contacts:"My contacts",au_none:"Nobody",au_phone:"My phone number",au_phoneSub:"Only applies if you share your number on your profile",
 au_invite:"Who can add me to groups",au_inviteSub:"Who is allowed to put you in a group",
 au_note:"\"My contacts\" means people you have a one-to-one chat with. This rule is applied inside the Titvi app.",
 ad_title:"Auto-delete messages",ad_row:"Auto-delete messages",ad_off:"Off",ad_h1:"1 hour",ad_d1:"24 hours",ad_d7:"7 days",ad_d30:"30 days",
 ad_note:"Messages you send from now on are deleted after this time. A chat with its own timer keeps that timer. Older messages are not changed. Deletion happens when the chat is opened.",
 fl_title:"Chat folders",fl_new:"New folder",fl_name:"Folder name",fl_all:"All",fl_none:"No folders yet. Tap \"New folder\" to make one.",fl_count:"{n} chats",
 fl_edit:"Edit folder",fl_rename:"Rename",fl_del:"Delete folder",fl_delAsk:"Delete this folder? Chats are not deleted.",fl_save:"Save",fl_pick:"Choose chats",fl_max:"At most 8 folders",fl_noChats:"No chats yet",
 fl_note:"Folders are stored on this phone. Folder buttons appear above your chat and group lists.",
 bk_title:"Backup & restore",bk_what:"What is saved",bk_whatBody:"Theme and colours, wallpaper, chat folders, pinned and muted chats, and all settings. The app-lock PIN and fingerprint are not saved. Your chat messages are already stored online in your account.",
 bk_export:"Create backup file",bk_copy:"Copy backup text",bk_file:"Restore from a file",bk_paste:"Restore from pasted text",bk_pasteHint:"Paste the backup text here",bk_restore:"Restore",
 bk_done:"Backup created",bk_copied:"Backup copied",bk_bad:"This is not a Titvi backup",bk_ask:"Replace your settings with this backup? The app will restart.",bk_ok:"Restored. Restarting the app…",bk_noCopy:"Could not copy",
 pm_title:"Titvi Premium",pm_row:"Titvi Premium",pm_free:"Free membership",pm_active:"Premium active",pm_until:"until {d}",pm_renews:"Renews on {d}",pm_endsOn:"Ends on {d}",
 pm_badge:"Premium member",pm_compare:"Free and Premium",pm_feat:"Feature",pm_f_chat:"Chats, groups, calls, games, reels, news",pm_f_badge:"Premium badge",pm_f_themes:"Exclusive themes (3 extra)",pm_f_more:"More cloud storage, Premium stickers, more AI features",pm_soon:"Planned",
 pm_planNote:"Today Premium gives you the badge and exclusive themes. Features marked \"Planned\" are not built yet.",
 pm_monthly:"Monthly",pm_yearly:"Yearly",pm_perMonth:"every month",pm_perYear:"every year",pm_priceByPlay:"The price is shown by Google Play before you pay",pm_buy:"Get Premium",pm_current:"Current plan",
 pm_terms1:"Before you buy:",pm_terms2:"The subscription renews automatically for the period you pick and is charged to your Google Play account. You can cancel any time (at least 24 hours before renewal) in Google Play → Payments & subscriptions → Subscriptions. After cancelling, Premium stays on until the paid period ends. Titvi never stores your card details.",
 pm_confirmT:"Buy Premium?",pm_confirm_monthly:"Monthly subscription. Renews every month. The price is shown on the next Google Play screen.",pm_confirm_yearly:"Yearly subscription. Renews every year. The price is shown on the next Google Play screen.",pm_continue:"Continue",
 pm_webOnly:"Purchases work only in the Android app (from Play Store)",pm_noServer:"The Premium verification server is not connected yet",pm_needLogin:"Please log in first",pm_checking:"Verifying…",
 pm_okBuy:"Premium is on. Thank you!",pm_failVerify:"Could not verify. If you were charged, tap \"Restore purchases\".",pm_cancelled:"Purchase cancelled",pm_err:"Something went wrong. Try again",
 pm_restore:"Restore purchases",pm_restoreNone:"No purchase found to restore",pm_manage:"Manage or cancel subscription",pm_manageSub:"Opens in Google Play",
 pm_history:"Purchase history",pm_noHist:"No purchases yet",pm_termsRow:"Terms and conditions",pm_privRow:"Privacy policy",pm_status:"Status",
 pm_s_active:"Active",pm_s_grace:"Payment problem, temporarily on",pm_s_canceled:"Cancelled, on until the period ends",pm_s_expired:"Expired",pm_s_hold:"Payment on hold",pm_s_free:"Free"
}});

const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}};
const SITE=()=>window.TITVI_SITE||"https://sadgirpavan.github.io/titvi/";
const fmtDate=ts=>{try{return new Date(ts).toLocaleDateString(TI.lang==="mr"?"mr-IN":TI.lang==="hi"?"hi-IN":"en-IN",{day:"numeric",month:"short",year:"numeric"})}catch(e){return new Date(ts).toDateString()}};

(window.TitviSettingsExt=window.TitviSettingsExt||[]).push(function(api){
const {h,icon,T,toast,ctx,row,card,group,note,chev,pref,setPref,open,redraw,PAGES,HOME,TU}=api;
const chips=(id,opts,cur,on)=>h("div",{class:"s-chips",id},opts.map(([v,k])=>h("button",{type:"button",id:id+"_"+v,class:"s-chip"+(String(cur)===String(v)?" on":""),"aria-pressed":String(String(cur)===String(v)),onclick:()=>on(v)},T(k))));

/* ================= auto-delete default ================= */
const AD=[[0,"ad_off"],[3600000,"ad_h1"],[86400000,"ad_d1"],[604800000,"ad_d7"],[2592000000,"ad_d30"]];
const adLabel=()=>T((AD.find(a=>a[0]===(pref("autoDel")||0))||AD[0])[1]);
PAGES.autodel=["ad_title",()=>[
  ...group(null,chips("adSet",AD,pref("autoDel")||0,v=>{setPref("autoDel",v);redraw()})),
  note(T("ad_note"))]];

/* ================= chat folders ================= */
const getF=()=>{const f=pref("folders");return Array.isArray(f)?f:[]};
const setF=f=>setPref("folders",f);
const chatsAll=()=>{try{return (ctx.chatList()||[]).filter(c=>c&&(c.type==="dm"||c.type==="group"))}catch(e){return[]}};
function editFolder(fid){
  const f=getF().find(x=>x.id===fid);if(!f)return;
  const chosen=new Set(f.ids||[]);let name=f.name;
  const list=h("div",{class:"s-card fl-list",id:"flPick"});
  const draw=()=>{list.textContent="";const cs=chatsAll();
    if(!cs.length){list.append(h("p",{class:"s-note"},T("fl_noChats")));return}
    cs.forEach(c=>list.append(h("button",{type:"button",class:"s-row tap fl-pick"+(chosen.has(c.id)?" on":""),"data-chat":c.id,"aria-pressed":String(chosen.has(c.id)),
      onclick:()=>{chosen.has(c.id)?chosen.delete(c.id):chosen.add(c.id);draw()}},
      h("span",{class:"s-ic"},TA.chatAv(c,36)),h("span",{class:"s-tx"},h("b",null,TA.chatTitle(c))),
      h("span",{class:"fl-tick"},chosen.has(c.id)?icon("check",18):null))))};
  draw();
  const sh=TU.sheet({title:T("fl_edit")+" · "+f.name,body:h("div",{class:"fl-edit"},
    h("div",{class:"s-glabel"},T("fl_pick")),list,
    h("div",{class:"fl-acts"},
      h("button",{type:"button",class:"btn ghost",id:"flRename",onclick:async()=>{const v=await TU.prompt({title:T("fl_name"),value:name,max:20});if(v){name=v;sh.close();setF(getF().map(x=>x.id===fid?Object.assign({},x,{name:v,ids:[...chosen]}):x));redraw();TA.renderList&&TA.renderList()}}},T("fl_rename")),
      h("button",{type:"button",class:"btn ghost danger",id:"flDel",onclick:async()=>{if(await TU.confirm({title:T("fl_del"),body:T("fl_delAsk"),ok:T("fl_del"),danger:true})){sh.close();setF(getF().filter(x=>x.id!==fid));if(TA._flSel===fid)TA._flSel=null;redraw();TA.renderList&&TA.renderList()}}},T("fl_del")),
      h("button",{type:"button",class:"btn",id:"flSave",onclick:()=>{sh.close();setF(getF().map(x=>x.id===fid?Object.assign({},x,{name,ids:[...chosen]}):x));redraw();TA.renderList&&TA.renderList()}},T("fl_save"))))})}
PAGES.folders=["fl_title",()=>{
  const fs=getF();
  return [
    fs.length?card(...fs.map(f=>row("folder",f.name,T("fl_count",{n:(f.ids||[]).length}),chev(),()=>editFolder(f.id),"fl_"+f.id)))
             :h("div",{class:"s-card"},h("p",{class:"s-note",id:"flNone"},T("fl_none"))),
    h("div",{class:"s-glabel"}),
    h("button",{type:"button",class:"btn lg",id:"flNew",onclick:async()=>{
      if(getF().length>=8){toast(T("fl_max"));return}
      const v=await TU.prompt({title:T("fl_name"),max:20});if(!v)return;
      const id="f"+Date.now().toString(36);setF(getF().concat([{id,name:v,ids:[]}]));redraw();editFolder(id)}},T("fl_new")),
    note(T("fl_note"))]}];
TA.folderBar=function(listEl){
  const fs=getF();if(!fs.length){TA._flSel=null;return null}
  if(TA._flSel&&!fs.some(f=>f.id===TA._flSel))TA._flSel=null;
  const sel=TA._flSel;
  const bar=h("div",{class:"fl-bar",id:"flBar",role:"tablist"},
    h("button",{type:"button",id:"fl_all",class:"fl-chip"+(!sel?" on":""),"aria-pressed":String(!sel),onclick:()=>{TA._flSel=null;TA.renderList()}},T("fl_all")),
    fs.map(f=>h("button",{type:"button",id:"fl_c_"+f.id,class:"fl-chip"+(sel===f.id?" on":""),"aria-pressed":String(sel===f.id),onclick:()=>{TA._flSel=f.id;TA.renderList()}},f.name)));
  listEl.append(bar);
  if(!sel)return null;const cur=fs.find(f=>f.id===sel),ids=new Set(cur.ids||[]);return c=>ids.has(c.id)};

/* ================= backup & restore ================= */
const SKEY="titvi.settings.v1";
function collect(){
  let st={};try{st=JSON.parse(localStorage.getItem(SKEY)||"{}")}catch(e){}
  delete st.lock; /* never export the PIN hash, salt or fingerprint id */
  const studio={};
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&/^titvi\.ts\.[A-Za-z0-9_]+$/.test(k)){const v=localStorage.getItem(k);if(v&&v.length<200000)studio[k]=v}}}catch(e){}
  return {app:"titvi",v:1,ts:Date.now(),settings:st,studio};
}
function applyBackup(txt){
  let b;try{b=JSON.parse(txt)}catch(e){return false}
  if(!b||b.app!=="titvi"||b.v!==1||typeof b.settings!=="object"||!b.settings||Array.isArray(b.settings))return false;
  let cur={};try{cur=JSON.parse(localStorage.getItem(SKEY)||"{}")}catch(e){}
  const next=Object.assign({},cur,b.settings);if(cur.lock)next.lock=cur.lock; /* keep this phone's own lock */
  try{
    localStorage.setItem(SKEY,JSON.stringify(next));
    if(b.studio&&typeof b.studio==="object")for(const [k,v] of Object.entries(b.studio)){if(/^titvi\.ts\.[A-Za-z0-9_]+$/.test(k)&&typeof v==="string"&&v.length<200000)localStorage.setItem(k,v)}
  }catch(e){return false}
  return true}
async function doRestore(txt){
  let ok=false;try{const b=JSON.parse(txt);ok=!!(b&&b.app==="titvi"&&b.v===1)}catch(e){}
  if(!ok){toast(T("bk_bad"));return}
  if(!(await TU.confirm({title:T("bk_title"),body:T("bk_ask"),ok:T("bk_restore"),danger:true})))return;
  if(applyBackup(txt)){toast(T("bk_ok"));setTimeout(()=>location.reload(),700)}else toast(T("bk_bad"))}
PAGES.backup=["bk_title",()=>{
  const ta=h("textarea",{class:"field",id:"bkText",rows:4,placeholder:T("bk_pasteHint"),"aria-label":T("bk_pasteHint")});
  const file=h("input",{type:"file",accept:".json,application/json,text/plain",id:"bkPick",hidden:true,onchange:async e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(!f)return;if(f.size>2e6){toast(T("bk_bad"));return}try{doRestore(await f.text())}catch(x){toast(T("bk_bad"))}}});
  return [
    h("div",{class:"s-glabel"},T("bk_what")),h("div",{class:"s-card"},h("p",{class:"s-para",id:"bkWhat"},T("bk_whatBody"))),
    ...group(null,
      row("download",T("bk_export"),null,chev(),()=>{
        try{const d=new Date(),n="titvi-backup-"+d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0")+".json";
          const blob=new Blob([JSON.stringify(collect(),null,1)],{type:"application/json"});const a=h("a",{href:URL.createObjectURL(blob),download:n});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast(T("bk_done"))}catch(e){toast(T("err"))}},"bkExport"),
      row("copy",T("bk_copy"),null,chev(),async()=>{try{await navigator.clipboard.writeText(JSON.stringify(collect()));toast(T("bk_copied"))}catch(e){toast(T("bk_noCopy"))}},"bkCopy"),
      row("upload",T("bk_file"),null,chev(),()=>file.click(),"bkFile")),
    h("div",{class:"s-glabel"},T("bk_paste")),
    h("div",{class:"s-card bk-paste"},ta,h("button",{type:"button",class:"btn",id:"bkRestore",onclick:()=>{const v=ta.value.trim();if(!v){ta.focus();return}doRestore(v)}},T("bk_restore"))),
    file]}];

/* ================= Titvi Premium ================= */
const PCFG=()=>window.TITVI_PREMIUM||{};
const enabled=()=>PCFG().enabled===true;
let ent=null,entTried=false,products={},busy=false;
const active=()=>!!(ent&&(ent.status==="active"||ent.status==="grace")&&Number(ent.expiresAt)>Date.now());
async function loadEnt(){
  try{const id=ctx.myId();if(!id)return ent;const d=await ctx.db().doc("entitlements/"+id).get();ent=d&&d.exists?d.data():null;entTried=true}catch(e){}
  return ent}
const plugin=()=>{try{const C=window.Capacitor;if(!C||!(C.isNativePlatform&&C.isNativePlatform()))return null;return C.registerPlugin?C.registerPlugin("NativePurchases"):null}catch(e){return null}};
async function server(path,body){
  const cfg=PCFG();if(!cfg.endpoint)throw new Error("noServer");
  const tok=await ctx.idToken();if(!tok)throw new Error("login");
  const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),25000);
  try{const r=await fetch(cfg.endpoint.replace(/\/$/,"")+path,{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+tok},body:JSON.stringify(body||{}),signal:ac.signal});
    const j=await r.json().catch(()=>({}));return Object.assign({http:r.status},j)}finally{clearTimeout(tm)}}
const planOf=k=>PCFG()[k]||null;
async function loadProducts(){
  const np=plugin(),cfg=PCFG();if(!np||!cfg.monthly)return;
  try{const r=await np.getProducts({productIdentifiers:[cfg.monthly.product],productType:"subs"});
    for(const k of ["monthly","yearly"]){const p=(r.products||[]).find(x=>x.identifier===cfg[k].plan);if(p&&p.priceString)products[k]=p.priceString}}catch(e){}}
async function verifyToken(token,productId){
  const r=await server("/verify",{purchaseToken:token,productId});
  if(r.ok&&(r.status==="active"||r.status==="grace")){await loadEnt();return true}return false}
async function buy(k){
  if(busy)return;const cfg=PCFG(),p=planOf(k),np=plugin();
  if(!np){toast(T("pm_webOnly"));return}
  if(!cfg.endpoint||!p){toast(T("pm_noServer"));return}
  if(!(await TU.confirm({title:T("pm_confirmT"),body:T("pm_confirm_"+k),ok:T("pm_continue")})))return;
  busy=true;redraw();
  try{
    const tx=await np.purchaseProduct({productIdentifier:p.product,planIdentifier:p.plan,productType:"subs",quantity:1});
    const token=tx&&tx.purchaseToken;if(!token)throw new Error("noToken");
    toast(T("pm_checking"));
    const ok=await verifyToken(token,p.product);
    toast(T(ok?"pm_okBuy":"pm_failVerify"));
  }catch(e){const m=String((e&&e.message)||e);
    if(/cancel/i.test(m))toast(T("pm_cancelled"));else if(m==="login")toast(T("pm_needLogin"));else if(m==="noServer")toast(T("pm_noServer"));else toast(T("pm_failVerify"))}
  busy=false;redraw()}
async function restore(){
  if(busy)return;const np=plugin(),p=planOf("monthly");
  if(!np){toast(T("pm_webOnly"));return}
  if(!PCFG().endpoint||!p){toast(T("pm_noServer"));return}
  busy=true;redraw();let found=false;
  try{
    try{await np.restorePurchases()}catch(e){}
    const r=await np.getPurchases({productType:"subs"});
    for(const x of (r&&r.purchases)||[]){if(x&&x.purchaseToken&&await verifyToken(x.purchaseToken,x.productIdentifier||p.product)){found=true;break}}
    toast(T(found?"pm_okBuy":"pm_restoreNone"))
  }catch(e){toast(T(String(e&&e.message)==="login"?"pm_needLogin":"pm_err"))}
  busy=false;redraw()}
async function refreshIfNeeded(){
  try{if(ent&&ent.purchaseToken&&PCFG().endpoint&&Number(ent.expiresAt)<Date.now()+864e5){const r=await server("/refresh",{});if(r.ok){await loadEnt();redraw()}}}catch(e){}}
const manageUrl=()=>{const p=planOf("monthly");return "https://play.google.com/store/account/subscriptions"+(p?"?sku="+encodeURIComponent(p.product)+"&package="+encodeURIComponent(PCFG().package||"com.titvi.app"):"")};
const statusKey=()=>!ent?"pm_s_free":"pm_s_"+({active:"active",grace:"grace",canceled:"canceled",expired:"expired",hold:"hold"}[ent.status]||"expired");
function premiumPage(){
  if(!entTried)loadEnt().then(()=>{redraw();refreshIfNeeded()});
  loadProducts().then(()=>{if(products.monthly||products.yearly)redraw()});
  const on=active(),np=plugin();
  const hero=h("div",{class:"pm-hero"+(on?" on":""),id:"pmHero","data-active":String(on)},
    h("div",{class:"pm-crown"},icon("star",30)),
    h("div",{class:"pm-ht"},h("b",{id:"pmState"},T(on?"pm_active":"pm_free")),
      on?h("small",{id:"pmUntil"},ent.autoRenew&&ent.status==="active"?T("pm_renews",{d:fmtDate(ent.expiresAt)}):T("pm_endsOn",{d:fmtDate(ent.expiresAt)})):h("small",null,T("pm_status")+": "+T("pm_s_free")),
      on?h("span",{class:"pm-badge",id:"pmBadge"},icon("star",14)," ",T("pm_badge")):null));
  const tick=h("span",{class:"pm-y"},icon("check",16)),dash=()=>h("span",{class:"pm-n"},"–");
  const cmp=h("div",{class:"s-card pm-cmp",id:"pmCompare"},
    h("div",{class:"pm-r pm-h"},h("span",null,T("pm_feat")),h("span",null,T("pm_s_free")),h("span",null,"Premium")),
    h("div",{class:"pm-r"},h("span",null,T("pm_f_chat")),tick.cloneNode(true),tick.cloneNode(true)),
    h("div",{class:"pm-r"},h("span",null,T("pm_f_badge")),dash(),tick.cloneNode(true)),
    h("div",{class:"pm-r"},h("span",null,T("pm_f_themes")),dash(),tick.cloneNode(true)),
    h("div",{class:"pm-r"},h("span",null,T("pm_f_more")),dash(),h("span",{class:"pm-soon"},T("pm_soon"))));
  const plan=k=>{
    const cur=on&&ent.plan===k;
    return h("div",{class:"pm-plan"+(cur?" cur":""),id:"pmPlan_"+k},
      h("div",{class:"pm-pt"},h("b",null,T("pm_"+k)),h("small",null,T(k==="monthly"?"pm_perMonth":"pm_perYear"))),
      h("div",{class:"pm-price",id:"pmPrice_"+k},products[k]||T("pm_priceByPlay")),
      h("button",{type:"button",class:"btn"+(np?"":" ghost"),id:"pmBuy_"+k,"aria-disabled":String(!np||busy||cur),disabled:busy||cur,onclick:()=>buy(k)},cur?T("pm_current"):T("pm_buy")))};
  const hist=(ent&&Array.isArray(ent.history)?ent.history:[]).slice().reverse();
  return [
    hero,
    h("div",{class:"s-glabel"},T("pm_compare")),cmp,note(T("pm_planNote"),"pmNote"),
    h("div",{class:"s-glabel"},T("pm_title")),
    h("div",{class:"pm-plans"},plan("monthly"),plan("yearly")),
    h("div",{class:"s-card pm-terms",id:"pmTerms"},h("b",null,T("pm_terms1")),h("p",null,T("pm_terms2"))),
    !np?note(T("pm_webOnly"),"pmWebOnly"):null,
    ...group(null,
      row("refresh",T("pm_restore"),null,chev(),restore,"pmRestore"),
      row("gear",T("pm_manage"),T("pm_manageSub"),chev(),()=>{try{window.open(manageUrl(),"_blank")}catch(e){location.href=manageUrl()}},"pmManage")),
    h("div",{class:"s-glabel"},T("pm_history")),
    h("div",{class:"s-card",id:"pmHist"},hist.length?hist.map(x=>h("div",{class:"s-row pm-hrow"},h("span",{class:"s-tx"},h("b",null,T(x.plan==="yearly"?"pm_yearly":"pm_monthly")),h("small",null,fmtDate(x.ts)+(x.orderId?" · "+String(x.orderId).slice(-10):"")))))
                                      :h("p",{class:"s-note",id:"pmNoHist"},T("pm_noHist"))),
    ...group(null,
      row("info",T("pm_termsRow"),null,chev(),()=>{try{window.open(SITE()+"terms.html","_blank")}catch(e){}},"pmTermsRow"),
      row("shield",T("pm_privRow"),null,chev(),()=>{try{window.open(SITE()+"privacy.html","_blank")}catch(e){}},"pmPrivRow"))]}
PAGES.premium=["pm_title",premiumPage];
window.TitviPremium={enabled,active,load:loadEnt,open:()=>open("premium"),_ent:()=>ent,_set:e=>{ent=e;entTried=true}};

/* ================= home rows ================= */
HOME.top.push(()=>!enabled()?[]:group(null,h("button",{type:"button",class:"s-row tap pm-row"+(active()?" on":""),id:"sPremium",onclick:()=>open("premium")},
  h("span",{class:"s-ic pm-ic"},icon("star",20)),h("span",{class:"s-tx"},h("b",null,T("pm_row")),h("small",null,T(active()?"pm_active":"pm_free"))),chev())));
HOME.chats.push(()=>row("folder",T("fl_title"),null,h("small",{class:"s-val"},String(getF().length)),()=>open("folders"),"sFolders"));
HOME.chats.push(()=>row("timer",T("ad_row"),null,h("small",{class:"s-val"},adLabel()),()=>open("autodel"),"sAutoDel"));
HOME.data.push(()=>row("db",T("bk_title"),null,chev(),()=>open("backup"),"sBackup"));
setTimeout(()=>{loadEnt().then(()=>refreshIfNeeded())},4000);
});
})();
